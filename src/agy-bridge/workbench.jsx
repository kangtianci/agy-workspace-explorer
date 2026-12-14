/**
 * Workspace Explorer 主工作台组件（运行于 Antigravity 右侧辅助栏 WebView）。
 *
 * 职责概览：
 * 1. 维护多标签文件浏览器、双栏分屏、鼠标手势、偏好设置与快捷预览列表的完整工作台状态。
 * 2. 通过 `PreviewManager` 协调内联、右侧栏停靠、内部浮动小窗、最大化四种预览态的 DOM 表面复用与停放回收，
 *    在关闭非固定标签或超出 LRU 上限时及时释放重型预览实例以防止内存与连接积压。
 * 3. 通过 `openEventPoll` 无阻塞短轮询接收来自独立窗口的同步状态与 MCP/Agent 导航指令。
 */

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Explorer, ExplorerTitle } from '../ui/explorer.js';
import { Preview, PreviewBoundary } from '../ui/preview.js';
import { FilePreviewTab } from '../ui/preview-tab.js';
import { ExplorerPreferences } from '../ui/preferences.js';
import { MusicCapsule } from '../ui/music-preview.js';
import { explorerCss } from '../ui/styles.js';
import { movePreview } from '../ui/preview-surface.js';
import { createPreferences } from '../client/preferences.js';
import { installMouseGestures } from '../client/mouse-gestures.js';
import { icon } from '../ui/interface-icon.js';
import { fileIcon } from '../ui/file-icon.js';
import { disks } from '../ui/workspace.js';
import { localPath, pathKey, pathName, samePath, renamePath, underPath, resourceAddress } from '../ui/navigation.js';
import { insertPreviewQuote } from '../ui/preview-quote.js';
import { sendComposerFiles } from '../ui/composer-drop.js';
import { audioType } from '../audio-types.js';
import { readMusicPlayback, seekMusicPlayback } from '../ui/music-player.js';
import {
  clientId, getBoot, getClientId, getSessionId, getWorkspacePaths, subscribeWorkspacePaths,
  getWorkbenchState, saveWorkbenchState, syncPreferencesToKv, applyMotionPreference,
  openLocal, openDocument, publishPreviewState, openPopoutWindow, closePopoutWindow,
  postContext, openEventPoll, getRequestedTarget, parseResourceAddress,
} from './host-adapter.js';
import { createQuoteBridge } from './quote-bridge.js';
import { adapterCss } from './adapter-css.js';

let stylesInjected = false;
/**
 * 仅注入一次工作台与宿主适配层的全量样式表。
 */
export function ensureStyles() {
  if (stylesInjected || typeof document === 'undefined') return;
  stylesInjected = true;
  const style = document.createElement('style');
  style.id = 'agy-workspace-explorer-styles';
  style.textContent = explorerCss + '\n' + adapterCss;
  document.head.appendChild(style);
}

function makeId(prefix = 'id') {
  return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}

/**
 * 深拷贝工作台状态并将 `Set` 对象编码为可 JSON 持久化的 `__agySet` 标记结构。
 */
function safeClone(value) {
  try {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value, (_key, item) => item instanceof Set ? { __agySet: Array.from(item) } : item));
  } catch { return undefined; }
}

/**
 * 从持久化状态恢复运行时结构，将 `__agySet` 标记还原为 `Set` 实例。
 */
function reviveStored(value) {
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(reviveStored);
  if (Object.keys(value).length === 1 && Array.isArray(value.__agySet)) return new Set(value.__agySet);
  const out = {};
  for (const [key, item] of Object.entries(value)) out[key] = reviveStored(item);
  if (out.selection && typeof out.selection === 'object' && !(out.selection.names instanceof Set)) {
    const rawNames = out.selection.names;
    const names = Array.isArray(rawNames)
      ? rawNames
      : (rawNames && typeof rawNames === 'object' ? Object.keys(rawNames) : []);
    out.selection = { ...out.selection, names: new Set(names) };
  }
  return out;
}

function toFileRecord(file) {
  if (!file || !file.absolute) return null;
  const absolute = localPath(file.absolute) || file.absolute;
  const record = {
    absolute,
    name: file.name || pathName(absolute) || absolute,
    address: file.address || resourceAddress(absolute),
  };
  if (file.size !== undefined) record.size = file.size;
  if (Number.isSafeInteger(file.line) && file.line > 0) record.line = file.line;
  if (typeof file.origin === 'string') record.origin = file.origin;
  if (file.originFolder !== undefined) record.originFolder = file.originFolder;
  if (file.originWorkspace !== undefined) record.originWorkspace = file.originWorkspace;
  if (file.originOutsideFolder !== undefined) record.originOutsideFolder = file.originOutsideFolder;
  return record;
}

function normalizeFile(file, root = null) {
  const absolute = localPath(file?.absolute) || localPath(file?.path);
  if (!absolute) return null;
  const scope = root && underPath(absolute, localPath(root)) ? localPath(root) : null;
  return {
    file: {
      ...toFileRecord({ ...file, absolute }),
      name: file?.name || pathName(absolute) || absolute,
    },
    root: scope,
  };
}

function keyForFile(file) {
  const absolute = localPath(file?.absolute) || file?.absolute || '';
  return pathKey(absolute) || absolute;
}

function stackItemForSurface(surface) {
  return surface?.inline?.item || surface?.item;
}

function readMediaState(host) {
  if (!host) return undefined;
  const media = host.querySelector('video, audio');
  if (!media) return undefined;
  return {
    currentTime: Number.isFinite(media.currentTime) ? media.currentTime : 0,
    paused: Boolean(media.paused),
    muted: Boolean(media.muted),
    volume: Number.isFinite(media.volume) ? media.volume : 1,
  };
}

function pauseMediaInHost(host) {
  if (!host) return;
  const media = host.querySelector('video, audio');
  if (media && !media.paused) {
    try { media.pause(); } catch {}
  }
}

function applyMediaState(host, state, { seek = true } = {}) {
  if (!state || typeof state !== 'object') return;
  if (seek && state.music) seekMusicPlayback(state.music);
  if (!host) return;
  const media = host.querySelector('video, audio');
  if (!media) return;
  try {
    if (typeof state.muted === 'boolean') media.muted = state.muted;
    if (Number.isFinite(state.volume)) media.volume = state.volume;
    if (seek && Number.isFinite(state.currentTime) && Math.abs(media.currentTime - state.currentTime) > 0.15) {
      media.currentTime = state.currentTime;
    }
    if (state.paused === false) media.play?.().catch(() => {});
    else if (state.paused === true) media.pause?.();
  } catch {}
}

/**
 * 预览表面生命周期与多态挂载管理器。
 *
 * 为每个常规预览及 `inline::` 内联预览维护独立 DOM 宿主容器与 PDF 阅读位置，
 * 支持关闭时立即销毁（`disposeSurface`）以及停放态按 LRU 上限自动裁剪（`pruneParked`，跳过正在播放的媒体）。
 */
class PreviewManager {
  constructor(pdfPositions) {
    this.surfaces = new Map();
    this.pdfPositions = pdfPositions instanceof Map ? pdfPositions : new Map();
    this.listeners = new Set();
    this.snapshot = { entries: [], version: 0 };
    this.scheduled = false;
  }

  subscribe = listener => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };

  getSnapshot = () => this.snapshot;

  emit() {
    const entries = [];
    for (const surface of this.surfaces.values()) {
      const item = stackItemForSurface(surface);
      if (!item) continue;
      entries.push({ key: surface.key, surface, item, inline: surface.inline || null });
    }
    this.snapshot = { entries, version: this.snapshot.version + 1 };
    for (const listener of [...this.listeners]) {
      try { listener(); } catch {}
    }
  }

  emitLater() {
    if (this.scheduled) return;
    this.scheduled = true;
    queueMicrotask(() => {
      this.scheduled = false;
      this.emit();
    });
  }

  surfaceFor(item, scope = '') {
    if (!item?.file?.absolute) return undefined;
    const baseKey = keyForFile(item.file);
    if (!baseKey) return undefined;
    const prefix = scope === 'inline' ? 'inline::' : '';
    const key = prefix + baseKey;
    let surface = this.surfaces.get(key);
    let changed = false;
    if (!surface) {
      const host = document.createElement('div');
      host.className = 'dwe-preview-surface';
      const isPdf = /\.pdf$/i.test(item.file.name || item.file.absolute || '');
      let pdfPosition = item.pdfPosition;
      if (isPdf && !pdfPosition) {
        pdfPosition = this.pdfPositions.get(baseKey) || {};
        this.pdfPositions.set(baseKey, pdfPosition);
      }
      surface = {
        host, key, baseKey, scope, openedAt: Date.now(), pdfPosition, item, inline: null, ready: false, parked: false,
      };
      this.surfaces.set(key, surface);
      changed = true;
    } else {
      if (surface.item !== item) {
        surface.item = item;
        changed = true;
      }
      surface.openedAt = Date.now();
      if (item.pdfPosition && surface.pdfPosition !== item.pdfPosition) {
        surface.pdfPosition = item.pdfPosition;
        this.pdfPositions.set(baseKey, surface.pdfPosition);
        changed = true;
      }
      if (surface.pdfPosition && this.pdfPositions.get(baseKey) !== surface.pdfPosition) {
        this.pdfPositions.set(baseKey, surface.pdfPosition);
      }
    }
    if (changed) this.emitLater();
    return surface;
  }

  bindInlinePreview({ item, root, onConfirm }, parking = null) {
    const surface = this.surfaceFor(item, 'inline');
    if (!surface) return () => {};
    surface.inline = { item, root: root ?? null, onConfirm };
    surface.item = item;
    this.emitLater();
    return () => {
      if (surface.inline?.item === item) {
        surface.inline = null;
        const parent = surface.host.parentNode;
        const hostedElsewhere = Boolean(parent?.closest?.('.agy-we-dock, .agy-we-float, .agy-we-max'));
        if (!hostedElsewhere && parent !== parking && surface.host.isConnected && parking) this.park(surface, parking);
        this.pruneParked({ maxParkedInline: 2 });
        this.emitLater();
      }
    };
  }

  disposeSurface(key) {
    const surface = this.surfaces.get(key);
    if (!surface) return false;
    this.surfaces.delete(key);
    try { surface.host.remove(); } catch {}
    this.emitLater();
    return true;
  }

  pruneParked({ keepKeys = new Set(), maxParkedRegular = 6, maxParkedInline = 2 } = {}) {
    const regular = [];
    const inline = [];
    for (const surface of this.surfaces.values()) {
      if (!surface.parked || surface.inline) continue;
      if (keepKeys.has(surface.key) || keepKeys.has(surface.baseKey)) continue;
      const media = surface.host?.querySelector?.('video, audio');
      if (media && !media.paused) continue;
      if (surface.scope === 'inline') inline.push(surface);
      else regular.push(surface);
    }
    let removed = false;
    const evictOverflow = (list, limit) => {
      if (list.length <= limit) return;
      list.sort((a, b) => (a.openedAt || 0) - (b.openedAt || 0));
      const excess = list.length - limit;
      for (let i = 0; i < excess; i++) {
        const target = list[i];
        this.surfaces.delete(target.key);
        try { target.host.remove(); } catch {}
        removed = true;
      }
    };
    evictOverflow(regular, maxParkedRegular);
    evictOverflow(inline, maxParkedInline);
    if (removed) this.emitLater();
  }

  park(surface, parking) {
    if (!surface) return;
    if (!surface.inline) {
      const rect = surface.host.getBoundingClientRect();
      if (rect.width && rect.height) {
        surface.host.style.setProperty('--dwe-parked-width', rect.width + 'px');
        surface.host.style.setProperty('--dwe-parked-height', rect.height + 'px');
      }
    }
    if (parking) movePreview(surface.host, parking);
    surface.parked = true;
  }

  updateItem(item) {
    if (!item?.file?.absolute) return;
    const surface = this.surfaces.get(keyForFile(item.file));
    if (!surface) return;
    if (surface.item !== item) {
      surface.item = item;
      this.emitLater();
    }
  }

  updatePdfPosition(key, pdfPosition) {
    if (!key || !pdfPosition || typeof pdfPosition !== 'object') return;
    const normalizedKey = pathKey(localPath(key) || key) || key;
    let stored = this.pdfPositions.get(normalizedKey);
    if (!stored) {
      stored = {};
      this.pdfPositions.set(normalizedKey, stored);
    }
    for (const [k, v] of Object.entries(pdfPosition)) stored[k] = v;
    for (const surfaceKey of [normalizedKey, 'inline::' + normalizedKey]) {
      const surface = this.surfaces.get(surfaceKey);
      if (!surface) continue;
      if (!surface.pdfPosition) surface.pdfPosition = stored;
      else if (surface.pdfPosition !== stored) {
        for (const [k, v] of Object.entries(pdfPosition)) surface.pdfPosition[k] = v;
      }
    }
  }

  renamePath(oldPath, newPath) {
    const oldAbsolute = localPath(oldPath) || oldPath;
    const newAbsolute = localPath(newPath) || newPath;
    if (!oldAbsolute || !newAbsolute) return;
    const oldKey = pathKey(oldAbsolute) || oldAbsolute;
    const newKey = pathKey(newAbsolute) || newAbsolute;
    for (const prefix of ['', 'inline::']) {
      const surface = this.surfaces.get(prefix + oldKey);
      if (!surface) continue;
      this.surfaces.delete(prefix + oldKey);
      surface.key = prefix + newKey;
      surface.baseKey = newKey;
      const item = stackItemForSurface(surface);
      if (item?.file) {
        const updatedItem = { ...item, file: { ...item.file, absolute: newAbsolute, name: pathName(newAbsolute), address: resourceAddress(newAbsolute) } };
        if (surface.inline) surface.inline = { ...surface.inline, item: updatedItem };
        surface.item = updatedItem;
      }
      this.surfaces.set(prefix + newKey, surface);
    }
    const pos = this.pdfPositions.get(oldKey);
    if (pos) {
      this.pdfPositions.delete(oldKey);
      this.pdfPositions.set(newKey, pos);
    }
    this.emitLater();
  }
}

function PreviewSurfaceView({ entry, quoteBridge, sessionId, onRestore }) {
  const { surface, inline } = entry;
  const file = inline?.item?.file || entry.item?.file || surface.item?.file;
  const root = inline ? inline.root : (entry.item?.root ?? null);
  const confirmed = inline ? (inline.item?.confirmed ?? entry.item?.confirmed ?? true) : true;
  const beforePresent = useCallback(async () => {}, []);
  const onReady = useCallback(() => { surface.ready = true; }, [surface]);
  const onMediaSize = useCallback((width, height) => {
    if (width && height) surface.mediaAspect = width / height;
  }, [surface]);
  const sendQuote = useCallback((targetFile, selection) => {
    if (!targetFile || !selection) return false;
    try {
      return insertPreviewQuote(quoteBridge.getInput(sessionId), targetFile, selection);
    } catch {
      return false;
    }
  }, [quoteBridge, sessionId]);
  const restore = useCallback(() => { onRestore?.(file, root); }, [onRestore, file, root]);

  useLayoutEffect(() => () => {
    try { surface.host.remove(); } catch {}
  }, [surface]);

  if (!file) return null;
  return createPortal(
    <PreviewBoundary standalone={!inline} onReady={onReady}>
      <Preview
        file={file}
        root={root}
        openImmediately={!inline}
        confirmed={!inline || confirmed}
        sendQuote={sendQuote}
        pdfPosition={surface.pdfPosition}
        onConfirm={inline?.onConfirm}
        onRestore={restore}
        beforePresent={beforePresent}
        onReady={onReady}
        onMediaSize={onMediaSize}
      />
    </PreviewBoundary>,
    surface.host,
  );
}

function PreviewSurfaces({ manager, quoteBridge, sessionId, onRestore }) {
  const snapshot = useSyncExternalStore(manager.subscribe, manager.getSnapshot);
  return (
    <>
      {snapshot.entries.map(entry => (
        <PreviewSurfaceView
          key={entry.key}
          entry={entry}
          quoteBridge={quoteBridge}
          sessionId={sessionId}
          onRestore={onRestore}
        />
      ))}
    </>
  );
}

function HostMover({ surface, targetRef, park }) {
  useLayoutEffect(() => {
    const target = targetRef.current;
    if (!surface || !target) return;
    movePreview(surface.host, target);
    surface.parked = false;
    return () => {
      if (surface.host.parentNode === target) park(surface);
    };
  }, [surface, targetRef, park]);
  return null;
}

/**
 * 单个文件标签列的浏览面板包装器，负责绑定 `Explorer` 与工作台分栏动作回调。
 */
function ExplorerPane({
  tabId, holder, hidden, order, flex, workspacePath, initialPath, sessionId, preferences, prefs,
  registerFileActions, updatePath, saveLayouts, openLocalFn, openDocumentFn, openFolderTab,
  openPreviewFiles, refreshDirectories, updateRenamedPath, getInput, inlineSurfaceFor, parkSurface,
  bindInlinePreview, openInlinePreviewAs, subscribePreviewShortcuts, previewShortcutStatus,
  claimInlineMedia, promotePreview, floatPreview, fullscreenPreview,
}) {
  const previewPane = useMemo(() => {
    const el = document.createElement('div');
    el.className = 'dwe-preview-pane-host';
    return el;
  }, []);
  const bindFileActions = useCallback(actions => registerFileActions(tabId, actions), [registerFileActions, tabId]);
  const onPath = useCallback((path, root) => updatePath(tabId, path, root), [updatePath, tabId]);
  const saveLayout = useCallback(() => saveLayouts(), [saveLayouts]);
  const getTarget = useCallback(() => ({ sessionId, paneId: tabId, isFloating: false }), [sessionId, tabId]);
  return (
    <div
      className="agy-we-pane"
      data-rightbar-col=""
      data-agy-explorer-id={tabId}
      hidden={hidden}
      style={{ order, flex: hidden ? undefined : flex }}
    >
      <Explorer
        cwd={workspacePath}
        sessionId={sessionId}
        followWorkspace
        saved={holder}
        initialPath={initialPath}
        initialPreviewOpen={Boolean(preferences.get().newTabPreviewOpen)}
        favoritesDisplay={prefs.favoritesDisplay}
        workspaceButtonDisplay={prefs.workspaceButtonDisplay}
        bindFileActions={bindFileActions}
        getTarget={getTarget}
        onPath={onPath}
        openLocal={openLocalFn}
        openDocument={openDocumentFn}
        openFolderTab={openFolderTab}
        openPreviewFiles={openPreviewFiles}
        refreshDirectories={refreshDirectories}
        updateRenamedPath={updateRenamedPath}
        getInput={getInput}
        preferences={preferences}
        previewPane={previewPane}
        promotePreview={promotePreview}
        floatPreview={floatPreview}
        fullscreenPreview={fullscreenPreview}
        saveLayout={saveLayout}
        surfaceFor={inlineSurfaceFor}
        parkSurface={parkSurface}
        bindInlinePreview={bindInlinePreview}
        openInlinePreviewAs={openInlinePreviewAs}
        subscribePreviewShortcuts={subscribePreviewShortcuts}
        previewShortcutStatus={previewShortcutStatus}
        claimInlineMedia={claimInlineMedia}
      />
    </div>
  );
}

function defaultFloatRect() {
  const width = Math.min(920, Math.max(420, Math.round((globalThis.innerWidth || 1280) * 0.62)));
  const height = Math.min(680, Math.max(320, Math.round((globalThis.innerHeight || 800) * 0.62)));
  const left = Math.max(20, Math.round(((globalThis.innerWidth || 1280) - width) * 0.58));
  const top = Math.max(50, Math.round(((globalThis.innerHeight || 800) - height) * 0.42));
  return { left, top, width, height };
}

/**
 * Antigravity Sidecar 主工作台顶层 React 组件。
 */
export function Workbench({ initialWorkspaces = [] }) {
  ensureStyles();

  const boot = useMemo(() => getBoot(), []);
  const sessionId = useMemo(() => getSessionId(), []);
  const [preferences] = useState(() => createPreferences());
  const prefs = useSyncExternalStore(preferences.subscribe, preferences.get);
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;

  const initialRef = useRef(null);
  if (!initialRef.current) {
    const stored = getWorkbenchState();
    const savedTabs = Array.isArray(stored?.tabs) && stored.tabs.length
      ? stored.tabs.map(tab => ({
          id: typeof tab?.id === 'string' && tab.id ? tab.id : makeId('tab'),
          savedState: reviveStored(tab?.savedState),
          initialPath: typeof tab?.initialPath === 'string' ? tab.initialPath : null,
        }))
      : [{ id: makeId('tab'), savedState: undefined, initialPath: null }];
    const activeTabId = savedTabs.some(t => t.id === stored?.activeTabId) ? stored.activeTabId : savedTabs[0].id;
    const savedStackTabs = Array.isArray(stored?.previewStack?.tabs)
      ? stored.previewStack.tabs.map(entry => {
          const normalized = normalizeFile(entry?.file, entry?.root ?? null);
          if (!normalized) return null;
          return {
            id: Number.isFinite(entry?.id) ? entry.id : 1,
            file: normalized.file,
            root: normalized.root,
            confirmed: entry?.confirmed !== false,
          };
        }).filter(Boolean)
      : [];
    let stackActive = stored?.previewStack?.active;
    if (!savedStackTabs.some(t => t.id === stackActive)) {
      stackActive = savedStackTabs.length ? savedStackTabs[savedStackTabs.length - 1].id : null;
    }
    const nextId = Math.max(0, ...savedStackTabs.map(t => Number(t.id) || 0)) + 1;
    const workspacePath = typeof stored?.workspacePath === 'string' && stored.workspacePath
      ? stored.workspacePath
      : (Array.isArray(initialWorkspaces) && initialWorkspaces.length ? initialWorkspaces[0] : null);
    const floatId = savedStackTabs.some(t => t.id === stored?.floatId) ? stored.floatId : null;
    const maxId = savedStackTabs.some(t => t.id === stored?.maxId) ? stored.maxId : null;
    const savedShortcuts = Array.isArray(stored?.shortcutItems)
      ? stored.shortcutItems.map(entry => {
          const normalized = normalizeFile(entry?.file, entry?.root ?? null);
          return normalized ? { ...normalized } : null;
        }).filter(Boolean)
      : [];
    initialRef.current = {
      stored,
      tabs: savedTabs,
      activeTabId,
      stack: { tabs: savedStackTabs, active: stackActive, nextId },
      shortcuts: savedShortcuts,
      splitMode: stored?.splitMode === 'two' ? 'two' : 'none',
      splitTabId: typeof stored?.splitTabId === 'string' ? stored.splitTabId : null,
      dockOpen: Boolean(stored?.dockOpen),
      floatId,
      maxId,
      floatRect: stored?.floatRect && typeof stored.floatRect === 'object' ? stored.floatRect : null,
      dockWidth: Number.isFinite(stored?.dockWidth) ? stored.dockWidth : 42,
      workspacePath,
      pdfPositions: new Map(Object.entries(stored?.pdfPositions && typeof stored.pdfPositions === 'object' ? stored.pdfPositions : {})),
      shortcutsStore: { items: savedShortcuts, listeners: new Set() },
    };
  }

  const initial = initialRef.current;
  const [workspacePaths, setWorkspacePaths] = useState(() => Array.isArray(initialWorkspaces) ? initialWorkspaces : []);
  const [workspacePath, setWorkspacePath] = useState(() => initial.workspacePath);
  const [tabs, setTabs] = useState(() => initial.tabs);
  const [activeTabId, setActiveTabId] = useState(() => initial.activeTabId);
  const [tabMeta, setTabMeta] = useState({});
  const [stack, setStack] = useState(() => initial.stack);
  const [shortcuts, setShortcuts] = useState(() => initial.shortcuts);
  const [splitMode, setSplitMode] = useState(() => initial.splitMode);
  const [splitTabId, setSplitTabId] = useState(() => initial.splitTabId);
  const [splitRatio, setSplitRatio] = useState(0.5);
  const [dockOpen, setDockOpen] = useState(() => initial.dockOpen);
  const [dockWidth, setDockWidth] = useState(() => initial.dockWidth);
  const [floatId, setFloatId] = useState(() => initial.floatId);
  const [maxId, setMaxId] = useState(() => initial.maxId);
  const [floatRect, setFloatRect] = useState(() => initial.floatRect);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [sseStatus, setSseStatus] = useState('connecting');
  const [popoutWindows, setPopoutWindows] = useState({});

  const toastTimerRef = useRef(null);
  const notifyToast = useCallback(message => {
    if (!message) return;
    setToast(String(message));
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  }, []);

  const quoteBridge = useMemo(() => createQuoteBridge({ notify: (_type, message) => notifyToast(message) }), [notifyToast]);
  const manager = useMemo(() => new PreviewManager(initial.pdfPositions), [initial]);
  const parkingRef = useRef(null);
  const holdersRef = useRef(new Map());
  const fileActionsRef = useRef(new Map());
  const stackRef = useRef(stack);
  const stackCounterRef = useRef(stack.nextId);
  const tabsRef = useRef(tabs);
  const activeTabIdRef = useRef(activeTabId);
  const shortcutsRef = useRef(shortcuts);
  const splitModeRef = useRef(splitMode);
  const splitTabIdRef = useRef(splitTabId);
  const dockOpenRef = useRef(dockOpen);
  const floatIdRef = useRef(floatId);
  const maxIdRef = useRef(maxId);
  const floatRectRef = useRef(floatRect);
  const dockWidthRef = useRef(dockWidth);
  const workspacePathRef = useRef(workspacePath);
  const workspacePathsRef = useRef(workspacePaths);
  const popoutMetaRef = useRef(new Map());
  const latestPopoutStatesRef = useRef(new Map());
  const popoutSnapshotRef = useRef(new Map());
  const requestedHandledRef = useRef(false);
  const floatAnchorRef = useRef(null);
  const maxAnchorRef = useRef(null);
  const popoutWindowsRef = useRef(popoutWindows);
  const shortcutStoreRef = useRef(initial.shortcutsStore);

  stackRef.current = stack;
  tabsRef.current = tabs;
  activeTabIdRef.current = activeTabId;
  shortcutsRef.current = shortcuts;
  splitModeRef.current = splitMode;
  splitTabIdRef.current = splitTabId;
  dockOpenRef.current = dockOpen;
  floatIdRef.current = floatId;
  maxIdRef.current = maxId;
  floatRectRef.current = floatRect;
  dockWidthRef.current = dockWidth;
  workspacePathRef.current = workspacePath;
  workspacePathsRef.current = workspacePaths;
  popoutWindowsRef.current = popoutWindows;

  useEffect(() => {
    console.debug('[agy-workspace-explorer] ready', { version: boot.version, sessionId, clientId });
  }, [boot.version, sessionId]);

  useEffect(() => subscribeWorkspacePaths(paths => {
    setWorkspacePaths(paths);
    if (paths.length && !workspacePathRef.current) setWorkspacePath(paths[0]);
  }), []);

  useEffect(() => {
    let cancelled = false;
    void getWorkspacePaths().then(paths => {
      if (cancelled) return;
      setWorkspacePaths(paths);
      if (paths.length && !workspacePathRef.current) setWorkspacePath(paths[0]);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    applyMotionPreference(prefs.motionEnabled);
    syncPreferencesToKv(preferences);
  }, [prefs, preferences]);

  useEffect(() => {
    if (!prefs.gesturesEnabled) return undefined;
    return installMouseGestures(
      target => {
        const row = target.closest?.('.agy-we-pane[data-rightbar-col]');
        if (!row) return undefined;
        return action => {
          const actions = fileActionsRef.current.get(row.dataset.agyExplorerId || activeTabIdRef.current)
            || fileActionsRef.current.get(activeTabIdRef.current)
            || [...fileActionsRef.current.values()][0];
          if (!actions) return;
          if (action === 'back') actions.historyStep?.(-1);
          else if (action === 'forward') actions.historyStep?.(1);
          else if (action === 'up') actions.goUp?.();
        };
      },
      () => {
        const rect = document.querySelector('.agy-we-pane:not([hidden])')?.getBoundingClientRect();
        return rect ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : null;
      },
      direction => prefsRef.current?.gestures?.[direction] || 'none',
    );
  }, [prefs.gesturesEnabled]);

  const holderFor = useCallback(tab => {
    let holder = holdersRef.current.get(tab.id);
    if (!holder) {
      holder = { state: tab.savedState, checkPath: false };
      holdersRef.current.set(tab.id, holder);
    }
    return holder;
  }, []);

  const buildWorkbenchPayload = useCallback(() => {
    const safeStackTabs = stackRef.current.tabs.map(item => {
      const file = toFileRecord(item.file);
      if (!file) return null;
      return { id: item.id, file, root: item.root ?? null, confirmed: item.confirmed !== false };
    }).filter(Boolean);
    const savedShortcuts = shortcutsRef.current.map(entry => {
      const file = toFileRecord(entry.file);
      return file ? { file, root: entry.root ?? null } : null;
    }).filter(Boolean);
    const savedTabs = tabsRef.current.map(tab => ({
      id: tab.id,
      initialPath: tab.initialPath ?? null,
      savedState: safeClone(holdersRef.current.get(tab.id)?.state ?? tab.savedState),
    }));
    return {
      version: 1,
      workspacePath: workspacePathRef.current,
      tabs: savedTabs,
      activeTabId: activeTabIdRef.current,
      splitMode: splitModeRef.current,
      splitTabId: splitTabIdRef.current,
      dockOpen: dockOpenRef.current,
      dockWidth: Math.round(dockWidthRef.current),
      previewStack: { tabs: safeStackTabs, active: stackRef.current.active },
      shortcutItems: savedShortcuts,
      floatId: floatIdRef.current,
      maxId: maxIdRef.current,
      floatRect: floatRectRef.current,
      pdfPositions: Object.fromEntries(manager.pdfPositions.entries()),
    };
  }, [manager]);

  const persistWorkbench = useCallback(() => {
    saveWorkbenchState(buildWorkbenchPayload());
  }, [buildWorkbenchPayload]);

  useEffect(() => {
    const timer = setTimeout(() => persistWorkbench(), 80);
    return () => clearTimeout(timer);
  }, [tabs, activeTabId, splitMode, splitTabId, dockOpen, dockWidth, stack, shortcuts, floatId, maxId, floatRect, workspacePath, persistWorkbench]);

  useEffect(() => {
    if (floatId && !stack.tabs.some(item => item.id === floatId)) setFloatId(null);
    if (maxId && !stack.tabs.some(item => item.id === maxId)) setMaxId(null);
  }, [stack, floatId, maxId]);

  useEffect(() => {
    for (const item of stack.tabs) {
      if (manager.surfaces.has(keyForFile(item.file))) manager.updateItem(item);
    }
    const keepKeys = new Set();
    const activeDock = dockOpen ? stack.tabs.find(item => item.id === stack.active) : null;
    const activeFloat = floatId ? stack.tabs.find(item => item.id === floatId) : null;
    const activeMax = maxId ? stack.tabs.find(item => item.id === maxId) : null;
    for (const item of [activeDock, activeFloat, activeMax]) {
      if (item?.file?.absolute) keepKeys.add(keyForFile(item.file));
    }
    for (const entry of shortcuts) {
      if (entry?.file?.absolute) keepKeys.add(keyForFile(entry.file));
    }
    manager.pruneParked({ keepKeys, maxParkedRegular: 6, maxParkedInline: 2 });
  }, [stack, shortcuts, dockOpen, floatId, maxId, manager]);

  const commitStack = useCallback(nextStack => {
    stackRef.current = nextStack;
    setStack(nextStack);
    if (nextStack.nextId > stackCounterRef.current) stackCounterRef.current = nextStack.nextId;
    return nextStack;
  }, []);

  const addStackFiles = useCallback((files, root, { activate = true } = {}) => {
    const normalizedEntries = (Array.isArray(files) ? files : [files])
      .map(file => normalizeFile(file, root))
      .filter(Boolean);
    if (!normalizedEntries.length) return [];
    const prev = stackRef.current;
    const tabsNext = [...prev.tabs];
    let nextId = Math.max(stackCounterRef.current, prev.nextId || 1);
    let active = prev.active;
    const added = [];
    for (const normalized of normalizedEntries) {
      const existing = tabsNext.find(item => samePath(item.file.absolute, normalized.file.absolute));
      if (existing) {
        added.push(existing);
        if (activate) active = existing.id;
        continue;
      }
      const item = { id: nextId++, file: normalized.file, root: normalized.root, confirmed: true };
      tabsNext.push(item);
      added.push(item);
      if (activate) active = item.id;
    }
    stackCounterRef.current = nextId;
    commitStack({ tabs: tabsNext, active, nextId });
    return added;
  }, [commitStack]);

  const removeStackTab = useCallback(tabId => {
    const prev = stackRef.current;
    const index = prev.tabs.findIndex(item => item.id === tabId);
    if (index < 0) return;
    const removed = prev.tabs[index];
    const tabsNext = prev.tabs.filter(item => item.id !== tabId);
    let active = prev.active;
    if (active === tabId) {
      const adjacent = tabsNext[index] || tabsNext[index - 1] || null;
      active = adjacent?.id ?? null;
    }
    commitStack({ ...prev, tabs: tabsNext, active });
    if (removed?.file?.absolute && !shortcutsRef.current.some(entry => samePath(entry.file.absolute, removed.file.absolute))) {
      manager.disposeSurface(keyForFile(removed.file));
    }
    if (!tabsNext.length) {
      setDockOpen(false);
      setFloatId(null);
      setMaxId(null);
    }
    if (floatIdRef.current === tabId) setFloatId(null);
    if (maxIdRef.current === tabId) setMaxId(null);
  }, [commitStack, manager]);

  const surfaceFor = useCallback(item => manager.surfaceFor(item), [manager]);
  const inlineSurfaceFor = useCallback(item => manager.surfaceFor(item, 'inline'), [manager]);
  const parkSurface = useCallback(surface => manager.park(surface, parkingRef.current), [manager]);
  const bindInlinePreview = useCallback(binding => manager.bindInlinePreview(binding, parkingRef.current), [manager]);

  const openPreviewFiles = useCallback((files, root) => {
    const entries = addStackFiles(files, root, { activate: true });
    if (!entries.length) return false;
    setDockOpen(true);
    setFloatId(null);
    setMaxId(null);
    return true;
  }, [addStackFiles]);

  const promotePreview = useCallback((file, root) => {
    const entries = addStackFiles([file], root, { activate: true });
    if (!entries.length) return false;
    setDockOpen(true);
    setFloatId(null);
    setMaxId(null);
    return true;
  }, [addStackFiles]);

  const floatPreview = useCallback((file, root) => {
    const entries = addStackFiles([file], root, { activate: false });
    if (!entries.length) return false;
    setFloatId(entries[0].id);
    setMaxId(null);
    setDockOpen(false);
    return true;
  }, [addStackFiles]);

  const fullscreenPreview = useCallback((file, root) => {
    const entries = addStackFiles([file], root, { activate: false });
    if (!entries.length) return false;
    setMaxId(entries[0].id);
    setFloatId(null);
    setDockOpen(false);
    return true;
  }, [addStackFiles]);

  const addShortcut = useCallback((file, root) => {
    const normalized = normalizeFile(file, root);
    if (!normalized) return false;
    if (shortcutsRef.current.some(entry => samePath(entry.file.absolute, normalized.file.absolute))) return true;
    const next = [...shortcutsRef.current, normalized];
    shortcutsRef.current = next;
    setShortcuts(next);
    return true;
  }, []);

  const removeShortcut = useCallback(absolute => {
    const next = shortcutsRef.current.filter(entry => !samePath(entry.file.absolute, absolute));
    shortcutsRef.current = next;
    setShortcuts(next);
  }, []);

  useEffect(() => {
    const store = shortcutStoreRef.current;
    store.items = shortcuts;
    for (const listener of [...store.listeners]) {
      try { listener(); } catch {}
    }
  }, [shortcuts]);

  const subscribePreviewShortcuts = useCallback(listener => {
    const store = shortcutStoreRef.current;
    store.listeners.add(listener);
    return () => { store.listeners.delete(listener); };
  }, []);

  const previewShortcutStatus = useCallback(file => {
    const items = shortcutStoreRef.current.items || [];
    return items.some(entry => samePath(entry.file.absolute, file?.absolute)) ? 'pinned' : undefined;
  }, []);

  const claimInlineMedia = useCallback(() => undefined, []);

  const openInlinePreviewAs = useCallback((file, root, mode) => {
    if (mode === 'minimized') return addShortcut(file, root);
    if (mode === 'sidebar') return promotePreview(file, root);
    if (mode === 'maximized') return fullscreenPreview(file, root);
    return floatPreview(file, root);
  }, [addShortcut, promotePreview, fullscreenPreview, floatPreview]);

  const openFolderTab = useCallback((targetPath) => {
    const id = makeId('tab');
    const initialPath = localPath(targetPath) || targetPath || null;
    const newTab = { id, savedState: undefined, initialPath };
    const nextTabs = [...tabsRef.current, newTab];
    tabsRef.current = nextTabs;
    setTabs(nextTabs);
    activeTabIdRef.current = id;
    setActiveTabId(id);
    return true;
  }, []);

  const openPathInApp = useCallback(async (targetPath, { line, mode = '', preferReveal = true } = {}) => {
    try {
      const located = await disks.locate(targetPath, undefined, null);
      const abs = localPath(located?.path || targetPath) || located?.path || targetPath;
      if (!abs) return;
      if (located?.type === 'directory') {
        openFolderTab(abs);
        return;
      }
      const name = located?.name || pathName(abs) || abs;
      const file = { absolute: abs, name, size: located?.size, line };
      const normalized = normalizeFile(file, null);
      if (!normalized) return;
      const normalizedMode = String(mode || '').toLowerCase();
      if (normalizedMode === 'native') {
        await openLocal(abs).catch(error => notifyToast('无法打开本机程序 · ' + (error?.message || error)));
        return;
      }
      const actions = fileActionsRef.current.get(activeTabIdRef.current) || [...fileActionsRef.current.values()][0];
      const wantsDock = normalizedMode === 'dock' || normalizedMode === 'sidebar' || normalizedMode === 'full' || normalizedMode === 'preview';
      const wantsFloat = normalizedMode === 'float' || normalizedMode === 'window';
      const wantsMax = normalizedMode === 'max' || normalizedMode === 'maximized' || normalizedMode === 'fullscreen';
      if (actions?.locate) actions.locate(normalized.file.absolute, normalized.file.name);
      else actions?.reveal?.(normalized.file.absolute, normalized.file.name, normalized.file.size, line);
      if (preferReveal && !wantsDock && !wantsFloat && !wantsMax) return;
      if (wantsFloat) floatPreview(normalized.file, null);
      else if (wantsMax) fullscreenPreview(normalized.file, null);
      else promotePreview(normalized.file, null);
    } catch (error) {
      notifyToast('无法打开路径 · ' + (error?.message || error));
    }
  }, [openFolderTab, promotePreview, floatPreview, fullscreenPreview, notifyToast]);

  const registerFileActions = useCallback((tabId, actions) => {
    fileActionsRef.current.set(tabId, actions);
    if (!requestedHandledRef.current) {
      const requested = getRequestedTarget();
      if (requested) {
        requestedHandledRef.current = true;
        queueMicrotask(() => {
          void openPathInApp(requested.path, { line: requested.line, mode: requested.mode || 'dock', preferReveal: false });
        });
      }
    }
    return () => {
      if (fileActionsRef.current.get(tabId) === actions) fileActionsRef.current.delete(tabId);
    };
  }, [openPathInApp]);

  const updatePath = useCallback((tabId, path, root) => {
    setTabMeta(prev => {
      const existing = prev[tabId];
      if (existing && existing.path === path && existing.root === root) return prev;
      return { ...prev, [tabId]: { path: path ?? null, root: root ?? null } };
    });
  }, []);

  const saveLayouts = useCallback(() => { persistWorkbench(); }, [persistWorkbench]);

  const refreshDirectories = useCallback(() => {
    for (const actions of fileActionsRef.current.values()) {
      try { actions.refresh?.(); } catch {}
    }
  }, []);

  const updateRenamedPath = useCallback((oldPath, newPath) => {
    if (!oldPath || !newPath) return;
    manager.renamePath(oldPath, newPath);
    const renameFile = file => {
      if (!file?.absolute) return file;
      const absolute = renamePath(file.absolute, oldPath, newPath);
      if (absolute === file.absolute) return file;
      return { ...file, absolute, name: pathName(absolute), address: resourceAddress(absolute) };
    };
    const nextStack = {
      ...stackRef.current,
      tabs: stackRef.current.tabs.map(item => {
        const nextFile = renameFile(item.file);
        return nextFile === item.file ? item : { ...item, file: nextFile };
      }),
    };
    commitStack(nextStack);
    const nextShortcuts = shortcutsRef.current.map(entry => {
      const nextFile = renameFile(entry.file);
      return nextFile === entry.file ? entry : { ...entry, file: nextFile };
    });
    shortcutsRef.current = nextShortcuts;
    setShortcuts(nextShortcuts);
  }, [manager, commitStack]);

  const openNativeDocument = useCallback(file => {
    const address = resourceAddress(file.absolute, sessionId);
    const ok = openDocument(address, { params: file.line ? { line: file.line } : undefined });
    if (!ok) return openLocal(file.absolute).catch(() => {});
    return true;
  }, [sessionId]);

  const proxyOpenDocument = useCallback((address, options) => {
    const ok = openDocument(address, options);
    if (ok) return true;
    const absolute = parseResourceAddress(address);
    if (absolute) void openLocal(absolute).catch(() => {});
    return false;
  }, []);

  const sendFromPreview = useCallback((items, mode, root) => {
    return sendComposerFiles(sessionId, quoteBridge.getInput, items, mode, root);
  }, [sessionId, quoteBridge]);

  const restoreFromMusic = useCallback((file, root) => {
    const actions = fileActionsRef.current.get(activeTabIdRef.current) || [...fileActionsRef.current.values()][0];
    if (actions && file?.absolute) {
      actions.reveal?.(file.absolute, file.name, file.size, file.line);
      return;
    }
    if (file?.absolute) void openPathInApp(file.absolute, { line: file.line, mode: 'dock', preferReveal: false });
  }, [openPathInApp]);

  const openStandalone = useCallback(async item => {
    const fileInput = item?.file?.absolute ? item.file : item;
    const rootInput = item?.file ? (item.root ?? null) : null;
    if (!fileInput?.absolute) {
      notifyToast('当前没有可打开的预览文件');
      return;
    }
    const normalized = normalizeFile(fileInput, rootInput);
    if (!normalized) {
      notifyToast('文件路径无效');
      return;
    }
    const surfaceItem = item?.file?.absolute ? item : { file: normalized.file, root: normalized.root };
    const surface = manager.surfaceFor(surfaceItem);
    const key = keyForFile(normalized.file);
    const isAudio = Boolean(audioType(normalized.file.name));
    const media = readMediaState(surface?.host) || (isAudio ? { music: readMusicPlayback() } : undefined);
    pauseMediaInHost(surface?.host);
    const payloadState = {
      previewMode: 'popout',
      file: toFileRecord(normalized.file),
      pdfPosition: surface?.pdfPosition || undefined,
      media,
    };
    try {
      const result = await openPopoutWindow({
        fileKey: key,
        path: normalized.file.absolute,
        name: normalized.file.name,
        state: payloadState,
        sourceId: getClientId(),
      });
      if (result?.winId) {
        popoutMetaRef.current.set(result.winId, { file: normalized.file, root: normalized.root });
        setPopoutWindows(prev => ({
          ...prev,
          [result.winId]: {
            winId: result.winId, fileKey: key, path: normalized.file.absolute, name: normalized.file.name,
            mode: result.mode, url: result.url,
          },
        }));
        notifyToast(result.mode === 'dry-run' ? '已准备独立预览窗口（预演模式）' : '已在独立窗口打开：' + normalized.file.name);
      } else {
        notifyToast('已请求打开独立窗口');
      }
    } catch (error) {
      notifyToast('无法打开独立窗口 · ' + (error?.message || error));
    }
  }, [manager, notifyToast]);

  const popoutActionsRef = useRef({});
  popoutActionsRef.current = { openPathInApp, notifyToast, promotePreview, floatPreview, fullscreenPreview };

  useEffect(() => {
    return openEventPoll({
      role: 'main',
      onStatus: status => setSseStatus(status === 'connecting' || status === 'open' ? status : 'error'),
      onEvent: (eventName, payload) => {
        if (eventName === 'hello') {
          if (Array.isArray(payload?.windows)) {
            const next = {};
            for (const w of payload.windows) {
              if (w?.winId) next[w.winId] = w;
            }
            setPopoutWindows(next);
          }
          return;
        }
        if (eventName === 'agent-command') {
          const action = String(payload?.action || payload?.command || payload?.type || '');
          const targetPath = payload?.path || payload?.file || payload?.absolute;
          if (action === 'preview-file' && targetPath) {
            void popoutActionsRef.current.openPathInApp(targetPath, { line: payload?.line, mode: payload?.mode || 'dock', preferReveal: false });
          } else if ((action === 'open-path' || action === 'open' || action === 'reveal') && targetPath) {
            void popoutActionsRef.current.openPathInApp(targetPath, { line: payload?.line, mode: payload?.mode || '', preferReveal: action !== 'open-path' && !payload?.mode });
          } else if (action === 'close-popout' && payload?.winId) {
            void closePopoutWindow(payload.winId, 'closed');
          }
          return;
        }
        if (eventName === 'preview-state' && payload?.fileKey) {
          latestPopoutStatesRef.current.set(payload.fileKey, payload);
          if (payload.state?.pdfPosition) manager.updatePdfPosition(payload.fileKey, payload.state.pdfPosition);
          return;
        }
        if (eventName === 'popout-opened' && payload?.winId) {
          setPopoutWindows(prev => ({ ...prev, [payload.winId]: payload }));
          return;
        }
        if (eventName === 'popout-close' && payload?.winId) {
          const meta = popoutMetaRef.current.get(payload.winId);
          const winInfo = popoutWindowsRef.current[payload.winId];
          const fileKey = meta ? keyForFile(meta.file) : (winInfo?.fileKey || [...latestPopoutStatesRef.current.keys()].at(-1));
          const latest = fileKey ? latestPopoutStatesRef.current.get(fileKey) : null;
          const savedFile = meta?.file || latest?.state?.file;
          if (payload.reason === 'docked' && savedFile?.absolute) {
            popoutActionsRef.current.promotePreview(savedFile, meta?.root ?? null);
            setTimeout(() => {
              if (fileKey && latest?.state?.pdfPosition) manager.updatePdfPosition(fileKey, latest.state.pdfPosition);
              const item = stackRef.current.tabs.find(entry => samePath(entry.file.absolute, savedFile.absolute));
              const surface = item ? manager.surfaceFor(item) : manager.surfaces.get(fileKey);
              if (surface?.host && latest?.state?.media) applyMediaState(surface.host, latest.state.media, { seek: true });
            }, 180);
            popoutActionsRef.current.notifyToast('独立预览已停靠回侧栏');
          }
          popoutMetaRef.current.delete(payload.winId);
          setPopoutWindows(prev => {
            if (!prev[payload.winId]) return prev;
            const next = { ...prev };
            delete next[payload.winId];
            return next;
          });
          return;
        }
        if (eventName === 'popout-closed' && payload?.winId) {
          const meta = popoutMetaRef.current.get(payload.winId);
          if (payload.reason === 'docked' && meta?.file?.absolute) {
            popoutActionsRef.current.promotePreview(meta.file, meta.root ?? null);
          }
          popoutMetaRef.current.delete(payload.winId);
          setPopoutWindows(prev => {
            if (!prev[payload.winId]) return prev;
            const next = { ...prev };
            delete next[payload.winId];
            return next;
          });
        }
      },
    });
  }, [manager]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const activeItem = dockOpenRef.current
        ? stackRef.current.tabs.find(item => item.id === stackRef.current.active)
        : (stackRef.current.tabs.find(item => item.id === floatIdRef.current)
          || stackRef.current.tabs.find(item => item.id === maxIdRef.current));
      const activeMeta = tabMeta[activeTabId] || {};
      void postContext({
        sessionId,
        workspacePath: workspacePathRef.current,
        workspaces: workspacePathsRef.current,
        activeTabId: activeTabIdRef.current,
        activePath: activeMeta.path ?? null,
        activeRoot: activeMeta.root ?? null,
        previewFile: activeItem ? toFileRecord(activeItem.file) : null,
        previewMode: maxIdRef.current ? 'maximized' : floatIdRef.current ? 'window' : dockOpenRef.current ? 'sidebar' : '',
        openPreviews: stackRef.current.tabs.map(item => ({ id: item.id, file: toFileRecord(item.file), root: item.root ?? null })),
        shortcuts: shortcutsRef.current.map(entry => toFileRecord(entry.file)),
        popoutWindows: Object.values(popoutWindowsRef.current || {}),
        updatedAt: Date.now(),
      });
    }, 220);
    return () => clearTimeout(timer);
  }, [tabMeta, activeTabId, stack, shortcuts, dockOpen, floatId, maxId, workspacePath, workspacePaths, popoutWindows, sessionId]);

  useEffect(() => {
    if (!Object.keys(popoutWindows).length) return undefined;
    const timer = setInterval(() => {
      for (const [winId, winInfo] of Object.entries(popoutWindowsRef.current || {})) {
        const fileKey = winInfo?.fileKey;
        if (!fileKey) continue;
        const surface = manager.surfaces.get(fileKey);
        if (!surface) continue;
        const snapshot = {
          previewMode: 'popout',
          file: toFileRecord(stackItemForSurface(surface)?.file),
          pdfPosition: surface.pdfPosition || undefined,
          media: readMediaState(surface.host),
        };
        const serialized = JSON.stringify({ pdfPosition: snapshot.pdfPosition, media: snapshot.media });
        if (popoutSnapshotRef.current.get(winId) === serialized) continue;
        popoutSnapshotRef.current.set(winId, serialized);
        void publishPreviewState({
          fileKey,
          path: snapshot.file?.absolute || '',
          name: snapshot.file?.name || '',
          state: snapshot,
          previewMode: 'popout',
          sourceId: getClientId(),
        }).catch(() => {});
      }
    }, 800);
    return () => clearInterval(timer);
  }, [popoutWindows, manager]);

  const selectTab = useCallback(tabId => {
    if (tabId === activeTabIdRef.current) return;
    if (splitModeRef.current === 'two' && tabId === splitTabIdRef.current) {
      const previous = activeTabIdRef.current;
      activeTabIdRef.current = tabId;
      splitTabIdRef.current = previous;
      setActiveTabId(tabId);
      setSplitTabId(previous);
      return;
    }
    activeTabIdRef.current = tabId;
    setActiveTabId(tabId);
  }, []);

  const addTab = useCallback(() => {
    const id = makeId('tab');
    const tab = { id, savedState: undefined, initialPath: workspacePathRef.current || null };
    const next = [...tabsRef.current, tab];
    tabsRef.current = next;
    setTabs(next);
    activeTabIdRef.current = id;
    setActiveTabId(id);
  }, []);

  const closeTab = useCallback((tabId, event) => {
    event?.stopPropagation?.();
    const prev = tabsRef.current;
    if (prev.length <= 1) return;
    const index = prev.findIndex(tab => tab.id === tabId);
    if (index < 0) return;
    const next = prev.filter(tab => tab.id !== tabId);
    tabsRef.current = next;
    holdersRef.current.delete(tabId);
    fileActionsRef.current.delete(tabId);
    setTabs(next);
    setTabMeta(current => {
      if (!(tabId in current)) return current;
      const copy = { ...current };
      delete copy[tabId];
      return copy;
    });
    if (splitTabIdRef.current === tabId) {
      splitTabIdRef.current = null;
      setSplitTabId(null);
      if (splitModeRef.current === 'two') {
        splitModeRef.current = 'none';
        setSplitMode('none');
      }
    }
    if (activeTabIdRef.current === tabId) {
      const adjacent = next[index] || next[index - 1] || next[0];
      activeTabIdRef.current = adjacent.id;
      setActiveTabId(adjacent.id);
    }
  }, []);

  const toggleSplit = useCallback(() => {
    if (splitModeRef.current === 'two') {
      splitModeRef.current = 'none';
      setSplitMode('none');
      splitTabIdRef.current = null;
      setSplitTabId(null);
      return;
    }
    let other = tabsRef.current.find(tab => tab.id !== activeTabIdRef.current)?.id;
    if (!other) {
      const id = makeId('tab');
      const tab = { id, savedState: undefined, initialPath: workspacePathRef.current || null };
      const next = [...tabsRef.current, tab];
      tabsRef.current = next;
      setTabs(next);
      other = id;
    }
    splitModeRef.current = 'two';
    splitTabIdRef.current = other;
    setSplitMode('two');
    setSplitTabId(other);
  }, []);

  const startSplitDrag = useCallback(event => {
    event.preventDefault();
    const startX = event.clientX;
    const startRatio = splitRatio;
    const total = document.querySelector('.agy-we-main')?.getBoundingClientRect().width || window.innerWidth;
    const move = e => {
      const dockPx = dockOpenRef.current ? total * (dockWidthRef.current / 100) : 0;
      const usable = Math.max(200, total - dockPx);
      const next = Math.min(0.78, Math.max(0.22, startRatio + (e.clientX - startX) / usable));
      setSplitRatio(next);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }, [splitRatio]);

  const startDockDrag = useCallback(event => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = dockWidthRef.current;
    const total = document.querySelector('.agy-we-main')?.getBoundingClientRect().width || window.innerWidth;
    const move = e => {
      const next = Math.min(72, Math.max(24, startWidth - ((e.clientX - startX) / total) * 100));
      setDockWidth(next);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }, []);

  const activeItem = stack.tabs.find(item => item.id === (maxId || floatId || stack.active)) || null;
  const floatItem = floatId ? stack.tabs.find(item => item.id === floatId) : null;
  const maxItem = maxId ? stack.tabs.find(item => item.id === maxId) : null;
  const dockItem = stack.tabs.find(item => item.id === stack.active) || null;
  const floatSurface = floatItem ? manager.surfaceFor(floatItem) : null;
  const maxSurface = maxItem ? manager.surfaceFor(maxItem) : null;
  const floatBox = floatRect || defaultFloatRect();
  const splitTab = splitMode === 'two' && splitTabId !== activeTabId
    ? tabs.find(tab => tab.id === splitTabId) || null
    : null;

  const startFloatDrag = event => {
    if (event.button !== 0) return;
    if (event.target.closest?.('button')) return;
    event.preventDefault();
    const startX = event.clientX;
    const startY = event.clientY;
    const start = floatBox;
    const move = e => {
      const maxLeft = Math.max(0, (globalThis.innerWidth || 1280) - 120);
      const maxTop = Math.max(0, (globalThis.innerHeight || 800) - 60);
      const next = {
        ...start,
        left: Math.min(maxLeft, Math.max(0, start.left + (e.clientX - startX))),
        top: Math.min(maxTop, Math.max(0, start.top + (e.clientY - startY))),
      };
      floatRectRef.current = next;
      setFloatRect(next);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const startFloatResize = event => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const startX = event.clientX;
    const startY = event.clientY;
    const start = floatBox;
    const move = e => {
      const next = {
        ...start,
        width: Math.min((globalThis.innerWidth || 1280) - start.left - 8, Math.max(320, start.width + (e.clientX - startX))),
        height: Math.min((globalThis.innerHeight || 800) - start.top - 8, Math.max(240, start.height + (e.clientY - startY))),
      };
      floatRectRef.current = next;
      setFloatRect(next);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const closeDockItem = useCallback(() => {
    const active = stackRef.current.active;
    if (active) removeStackTab(active);
    else setDockOpen(false);
  }, [removeStackTab]);

  const minimizeDockItem = useCallback(() => {
    const item = stackRef.current.tabs.find(entry => entry.id === stackRef.current.active);
    if (item) addShortcut(item.file, item.root);
    setDockOpen(false);
  }, [addShortcut]);

  const stableExplorerProps = {
    registerFileActions,
    updatePath,
    saveLayouts,
    openLocalFn: openLocal,
    openDocumentFn: proxyOpenDocument,
    openFolderTab,
    openPreviewFiles,
    refreshDirectories,
    updateRenamedPath,
    getInput: quoteBridge.getInput,
    inlineSurfaceFor,
    parkSurface,
    bindInlinePreview,
    openInlinePreviewAs,
    subscribePreviewShortcuts,
    previewShortcutStatus,
    claimInlineMedia,
    promotePreview,
    floatPreview,
    fullscreenPreview,
    sessionId,
    preferences,
    prefs,
  };

  const popoutList = Object.values(popoutWindows);

  return (
    <div className="agy-we-root" style={{ position: 'relative' }}>
      <header className="agy-we-topbar">
        <div className="agy-we-brand">
          <img src="/assets/logo.svg" alt="" />
          <span>Workspace Explorer</span>
        </div>
        <select
          className="agy-we-workspace"
          aria-label="选择工作区"
          value={workspacePath || ''}
          onChange={event => {
            const value = event.target.value || null;
            workspacePathRef.current = value;
            setWorkspacePath(value);
          }}
        >
          <option value="">本机位置（自动）</option>
          {workspacePaths.map(path => <option key={path} value={path}>{path}</option>)}
        </select>
        <button
          type="button"
          className="agy-we-btn"
          title="在新标签页打开所选工作区"
          disabled={!workspacePath}
          onClick={() => workspacePath && openFolderTab(workspacePath)}
        >打开</button>
        <div className="agy-we-tabs" role="tablist" aria-label="文件浏览标签">
          {tabs.map(tab => {
            const meta = tabMeta[tab.id];
            const path = meta?.path ?? tab.initialPath ?? workspacePath ?? null;
            const isActive = tab.id === activeTabId;
            return (
              <div
                key={tab.id}
                className="agy-we-tab"
                role="tab"
                aria-selected={isActive}
                data-active={isActive ? '' : undefined}
                title={path || '本机位置'}
                onClick={() => selectTab(tab.id)}
              >
                <span className="agy-we-tab-title">
                  <ExplorerTitle path={path} workspaceMode={Boolean(meta?.root)} autoCollapse={prefs.workspaceTabsAutoCollapse} />
                </span>
                {tabs.length > 1 && (
                  <button
                    type="button"
                    className="agy-we-tab-close"
                    title="关闭标签页"
                    aria-label="关闭标签页"
                    onClick={event => closeTab(tab.id, event)}
                  >{icon('close', 12)}</button>
                )}
              </div>
            );
          })}
          <button type="button" className="agy-we-btn" title="新建文件浏览标签页" aria-label="新建标签页" onClick={addTab}>+</button>
        </div>
        <div className="agy-we-actions">
          <button
            type="button"
            className="agy-we-btn"
            data-active={splitMode === 'two' ? '' : undefined}
            title="双栏浏览"
            onClick={toggleSplit}
          >双栏</button>
          <button
            type="button"
            className="agy-we-btn"
            data-active={dockOpen ? '' : undefined}
            title="切换右侧栏预览"
            onClick={() => setDockOpen(open => !open)}
          >预览</button>
          <button
            type="button"
            className="agy-we-btn"
            title="在独立窗口中打开当前预览"
            disabled={!activeItem}
            onClick={() => activeItem && void openStandalone(activeItem)}
          >独立窗口</button>
          {popoutList.length > 0 && (
            <span className="agy-we-status-chip" title={popoutList.map(w => w.name || w.path).join('\n')}>
              独立窗口 {popoutList.length}
            </span>
          )}
          <button
            type="button"
            className="agy-we-btn"
            data-active={settingsOpen ? '' : undefined}
            title="设置"
            aria-label="设置"
            onClick={() => setSettingsOpen(open => !open)}
          >{icon('settings-explorer', 14)}</button>
          <span className="agy-we-status-chip" title="预览状态同步连接">
            <span className="agy-we-status-dot" data-state={sseStatus} />
            <span>v{boot.version || '1.3.5'}</span>
          </span>
        </div>
      </header>

      <div className="agy-we-main">
        {tabs.map(tab => {
          const isActive = tab.id === activeTabId;
          const isSplit = splitMode === 'two' && splitTab && splitTab.id === tab.id && !isActive;
          const hidden = !isActive && !isSplit;
          let flex = '1 1 0';
          if (!hidden && splitMode === 'two' && splitTab) {
            flex = isActive ? `${splitRatio} 1 0%` : `${1 - splitRatio} 1 0%`;
          }
          const order = hidden ? 0 : isActive ? 1 : isSplit ? 3 : 0;
          return (
            <ExplorerPane
              key={tab.id}
              tabId={tab.id}
              holder={holderFor(tab)}
              hidden={hidden}
              order={order}
              flex={hidden ? undefined : flex}
              workspacePath={workspacePath}
              initialPath={tab.initialPath}
              {...stableExplorerProps}
            />
          );
        })}
        {splitTab && (
          <div className="agy-we-split-divider" style={{ order: 2 }} onPointerDown={startSplitDrag} aria-hidden="true" />
        )}
        {dockOpen && (
          <div className="agy-we-split-divider" style={{ order: 4 }} onPointerDown={startDockDrag} aria-hidden="true" />
        )}
        {dockOpen && (
          <section className="agy-we-dock" style={{ order: 5, '--agy-we-dock-width': dockWidth + '%' }}>
            <div className="agy-we-dock-header">
              <span className="agy-we-dock-title" title={dockItem?.file?.absolute || ''}>
                {dockItem ? dockItem.file.name : '侧栏预览'}
              </span>
              <button
                type="button"
                className="agy-we-btn"
                disabled={!dockItem}
                onClick={() => dockItem && void openStandalone(dockItem)}
              >独立窗口</button>
              <button
                type="button"
                className="agy-we-btn"
                disabled={!dockItem}
                onClick={() => dockItem && fullscreenPreview(dockItem.file, dockItem.root)}
              >最大化</button>
              <button
                type="button"
                className="agy-we-btn"
                title="关闭预览栏"
                onClick={() => setDockOpen(false)}
              >关闭</button>
            </div>
            {stack.tabs.length > 0 ? (
              <FilePreviewTab
                sessionId={sessionId}
                address="sidebar://agy-workspace-explorer-preview"
                paneId="agy-preview"
                stack={stack}
                ready
                visible
                floating={false}
                surfaceFor={surfaceFor}
                parkSurface={parkSurface}
                openFloat={() => dockItem && floatPreview(dockItem.file, dockItem.root)}
                returnInline={undefined}
                openLocal={openLocal}
                openNative={openNativeDocument}
                send={sendFromPreview}
                renamed={updateRenamedPath}
                preferences={preferences}
                minimizeSidebar={minimizeDockItem}
                maximizeSidebar={() => dockItem && fullscreenPreview(dockItem.file, dockItem.root)}
                closeSidebar={closeDockItem}
                labelInFlight={false}
              />
            ) : (
              <div className="agy-we-empty-dock">
                选中文件后点击“预览窗格”按钮，或双击文件打开右侧栏预览。
              </div>
            )}
          </section>
        )}
      </div>

      {shortcuts.length > 0 && (
        <div className="agy-we-rail" role="toolbar" aria-label="侧列预览快捷键">
          <span className="agy-we-rail-label">快捷预览</span>
          {shortcuts.map(entry => {
            const key = keyForFile(entry.file);
            const active = floatItem && samePath(floatItem.file.absolute, entry.file.absolute);
            const popoutOpen = popoutList.some(w => w.fileKey === key);
            return (
              <div
                key={key}
                className="agy-we-rail-item"
                data-active={active ? '' : undefined}
                title={(popoutOpen ? '独立窗口已打开 · ' : '') + entry.file.absolute}
              >
                <button
                  type="button"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, border: 0, background: 'transparent', color: 'inherit', cursor: 'default', padding: 0, minWidth: 0 }}
                  onClick={() => {
                    if (active) setFloatId(null);
                    else floatPreview(entry.file, entry.root);
                  }}
                >
                  {fileIcon(entry.file.name)}
                  <span>{entry.file.name}</span>
                </button>
                <button
                  type="button"
                  className="agy-we-rail-close"
                  title="移除快捷预览"
                  aria-label="移除快捷预览"
                  onClick={() => removeShortcut(entry.file.absolute)}
                >×</button>
              </div>
            );
          })}
        </div>
      )}

      {floatItem && floatSurface && (
        <section
          className="agy-we-float dwe dwe-preview-collection"
          style={{ left: floatBox.left, top: floatBox.top, width: floatBox.width, height: floatBox.height }}
        >
          <header className="agy-we-float-header" onPointerDown={startFloatDrag}>
            <span className="agy-we-float-title">
              {fileIcon(floatItem.file.name)}
              <span>{floatItem.file.name}</span>
            </span>
            <button type="button" className="agy-we-btn" onClick={() => void openStandalone(floatItem)}>独立窗口</button>
            <button type="button" className="agy-we-btn" onClick={() => promotePreview(floatItem.file, floatItem.root)}>停靠侧栏</button>
            <button type="button" className="agy-we-btn" onClick={() => fullscreenPreview(floatItem.file, floatItem.root)}>最大化</button>
            <button type="button" className="agy-we-btn" onClick={() => setFloatId(null)}>关闭</button>
          </header>
          <div className="agy-we-float-body">
            <div className="dwe-preview-anchor" ref={floatAnchorRef} />
          </div>
          <div className="agy-we-float-resize" onPointerDown={startFloatResize} aria-hidden="true" />
          <HostMover surface={floatSurface} targetRef={floatAnchorRef} park={parkSurface} />
        </section>
      )}

      {maxItem && maxSurface && (
        <div className="agy-we-max">
          <header className="agy-we-max-header" style={{ cursor: 'default' }}>
            <span className="agy-we-max-title">
              {fileIcon(maxItem.file.name)}
              <span>{maxItem.file.name}</span>
            </span>
            <button type="button" className="agy-we-btn" onClick={() => void openStandalone(maxItem)}>独立窗口</button>
            <button type="button" className="agy-we-btn" onClick={() => floatPreview(maxItem.file, maxItem.root)}>还原小窗</button>
            <button type="button" className="agy-we-btn" onClick={() => promotePreview(maxItem.file, maxItem.root)}>停靠侧栏</button>
            <button type="button" className="agy-we-btn" onClick={() => setMaxId(null)}>关闭</button>
          </header>
          <div className="agy-we-max-body">
            <div className="dwe-preview-anchor" ref={maxAnchorRef} />
          </div>
          <HostMover surface={maxSurface} targetRef={maxAnchorRef} park={parkSurface} />
        </div>
      )}

      {settingsOpen && (
        <div className="agy-we-settings" role="dialog" aria-label="Workspace Explorer 设置">
          <div className="agy-we-settings-header">
            <span>Workspace Explorer 设置</span>
            <button type="button" className="agy-we-btn" onClick={() => setSettingsOpen(false)}>关闭</button>
          </div>
          <div className="agy-we-settings-body">
            <ExplorerPreferences preferences={preferences} />
            <p style={{ fontSize: 12, opacity: 0.7, lineHeight: 1.6 }}>
              独立预览窗口与状态持久化由 Antigravity Sidecar 服务提供；版本 {boot.version || '1.3.5'}，会话 {sessionId}。
            </p>
          </div>
        </div>
      )}

      <PreviewSurfaces manager={manager} quoteBridge={quoteBridge} sessionId={sessionId} onRestore={restoreFromMusic} />
      <MusicCapsule sessionId={sessionId} />
      <div ref={parkingRef} className="dwe-parked-preview-surfaces" aria-hidden="true" />
      {toast && <div className="agy-we-toast" role="status">{toast}</div>}
    </div>
  );
}

/**
 * 将 Workspace Explorer 主工作台挂载到指定根 DOM 节点。
 */
export function mountWorkbench(element, options = {}) {
  ensureStyles();
  const root = createRoot(element);
  root.render(<Workbench initialWorkspaces={options.initialWorkspaces || []} />);
  return root;
}
