/**
 * 系统级独立预览窗口前端主组件。
 *
 * 职责：
 * 1. 通过 `winId` / `winTicket` 拉取对应文件的阅读/播放快照并加载离线预览器。
 * 2. 通过 `openEventStream`（SSE）接收主工作台状态变更与关闭指令，同时定时上报本窗口最新进度。
 * 3. 提供「停靠归位」能力：先推送最终进度再通知后端关闭弹窗登记，使主侧栏无缝接管并恢复进度。
 */

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { Preview, PreviewBoundary } from '../ui/preview.js';
import { explorerCss } from '../ui/styles.js';
import { createPreferences } from '../client/preferences.js';
import { fileIcon } from '../ui/file-icon.js';
import { localPath, pathKey, pathName, samePath } from '../ui/navigation.js';
import { insertPreviewQuote } from '../ui/preview-quote.js';
import { readMusicPlayback, seekMusicPlayback } from '../ui/music-player.js';
import {
  getBoot, getClientId, getSessionId, listWindows, openEventStream,
  publishPreviewState, closePopoutWindow, sidecarFetch, applyMotionPreference,
} from './host-adapter.js';
import { createQuoteBridge } from './quote-bridge.js';
import { adapterCss } from './adapter-css.js';

let popoutStylesInjected = false;
function ensurePopoutStyles() {
  if (popoutStylesInjected || typeof document === 'undefined') return;
  popoutStylesInjected = true;
  const style = document.createElement('style');
  style.id = 'agy-workspace-explorer-popout-styles';
  style.textContent = explorerCss + '\n' + adapterCss;
  document.head.appendChild(style);
}

function keyForFile(file) {
  const absolute = localPath(file?.absolute) || file?.absolute || '';
  return pathKey(absolute) || absolute;
}

function snapshotFromFile(file) {
  if (!file?.absolute) return null;
  const absolute = localPath(file.absolute) || file.absolute;
  return {
    absolute,
    name: file.name || pathName(absolute) || absolute,
    address: file.address || '',
    ...(file.size !== undefined ? { size: file.size } : {}),
    ...(Number.isSafeInteger(file.line) && file.line > 0 ? { line: file.line } : {}),
  };
}

/**
 * 采集当前独立窗口中的原生音视频元素及 MusicCapsule 播放进度快照。
 */
function readMediaSnapshot(host) {
  const result = {};
  if (host) {
    const media = host.querySelector('video, audio');
    if (media) {
      result.currentTime = Number.isFinite(media.currentTime) ? media.currentTime : 0;
      result.paused = Boolean(media.paused);
      result.muted = Boolean(media.muted);
      result.volume = Number.isFinite(media.volume) ? media.volume : 1;
    }
  }
  const music = readMusicPlayback();
  if (music?.track) {
    result.music = music;
  }
  return Object.keys(result).length ? result : undefined;
}

function applyMediaSnapshot(host, state, options = {}) {
  if (!state || typeof state !== 'object') return;
  if (host) {
    const media = host.querySelector('video, audio');
    if (media) {
      try {
        if (typeof state.muted === 'boolean') media.muted = state.muted;
        if (Number.isFinite(state.volume)) media.volume = state.volume;
        if (options.seek && Number.isFinite(state.currentTime)) {
          const applyTime = () => {
            try { media.currentTime = state.currentTime; } catch {}
          };
          if (media.readyState >= 1) applyTime();
          else media.addEventListener('loadedmetadata', applyTime, { once: true });
        }
        if (state.paused === false) media.play?.().catch(() => {});
        else if (state.paused === true) media.pause?.();
      } catch {}
    }
  }
  if (options.seek && state.music) {
    seekMusicPlayback(state.music);
  }
}

/**
 * 独立预览窗口顶层 React 应用：负责初始化会话快照、SSE 同步、停靠归位与划词引用。
 */
function PopoutApp() {
  ensurePopoutStyles();
  const boot = useMemo(() => getBoot(), []);
  const query = useMemo(() => new URLSearchParams(globalThis.location?.search || ''), []);
  const winId = boot.winId || query.get('winId') || '';
  const sessionId = useMemo(() => getSessionId(), []);
  const [preferences] = useState(() => createPreferences());
  const prefs = useSyncExternalStore(preferences.subscribe, preferences.get);
  const [file, setFile] = useState(null);
  const [fileKey, setFileKey] = useState('');
  const [root, setRoot] = useState(null);
  const [pdfPosition, setPdfPosition] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('connecting');
  const [toast, setToast] = useState('');

  const toastTimerRef = useRef(null);
  const notifyToast = useCallback(message => {
    if (!message) return;
    setToast(String(message));
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  }, []);
  const quoteBridge = useMemo(() => createQuoteBridge({ notify: (_t, message) => notifyToast(message) }), [notifyToast]);

  const previewHostRef = useRef(null);
  const pdfPositionRef = useRef(undefined);
  const mediaRestoreRef = useRef(undefined);
  const mediaAppliedRef = useRef(false);
  const fileRef = useRef(null);
  const fileKeyRef = useRef('');
  const closingRef = useRef(false);
  const notifiedCloseRef = useRef(false);
  const lastSyncRef = useRef('');

  fileRef.current = file;
  fileKeyRef.current = fileKey;

  useEffect(() => {
    applyMotionPreference(prefs.motionEnabled);
  }, [prefs.motionEnabled]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const listing = await listWindows();
        if (cancelled) return;
        const windows = Array.isArray(listing?.windows) ? listing.windows : [];
        const states = Array.isArray(listing?.states) ? listing.states : [];
        const win = windows.find(entry => entry.winId === winId) || null;
        const key = win?.fileKey || '';
        const entry = (key && states.find(item => item.fileKey === key)) || null;
        const state = entry?.state && typeof entry.state === 'object' ? entry.state : {};
        const savedFile = snapshotFromFile(state.file) || snapshotFromFile({
          absolute: win?.path || query.get('path') || '',
          name: win?.name || query.get('name') || '',
        });
        if (!savedFile) {
          setError('未找到预览会话信息，请返回侧栏重新打开独立预览。');
          setLoading(false);
          return;
        }
        const normalizedKey = key || keyForFile(savedFile);
        setFile(savedFile);
        setFileKey(normalizedKey);
        fileKeyRef.current = normalizedKey;
        fileRef.current = savedFile;
        setRoot(null);
        const isPdf = /\.pdf$/i.test(savedFile.name || savedFile.absolute || '');
        const nextPdfPosition = isPdf
          ? (state.pdfPosition && typeof state.pdfPosition === 'object' ? { ...state.pdfPosition } : {})
          : undefined;
        pdfPositionRef.current = nextPdfPosition;
        setPdfPosition(nextPdfPosition);
        mediaRestoreRef.current = state.media && typeof state.media === 'object' ? state.media : undefined;
        mediaAppliedRef.current = false;
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        setError('加载预览失败：' + (err?.message || err));
        setLoading(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [winId, query]);

  useEffect(() => {
    if (!fileKey) return undefined;
    return openEventStream({
      role: 'popout',
      fileKey,
      winId,
      onStatus: next => setStatus(next === 'connecting' || next === 'open' ? next : 'error'),
      onEvent: (eventName, payload) => {
        if (eventName === 'hello' && payload?.state) {
          const state = payload.state.state;
          if (state?.pdfPosition && pdfPositionRef.current) {
            Object.assign(pdfPositionRef.current, state.pdfPosition);
          }
          return;
        }
        if (eventName === 'preview-state' && payload?.fileKey === fileKey) {
          if (payload.sourceId === getClientId()) return;
          const state = payload.state;
          if (!state) return;
          if (state.pdfPosition && typeof state.pdfPosition === 'object' && pdfPositionRef.current) {
            Object.assign(pdfPositionRef.current, state.pdfPosition);
          }
          if (state.media && previewHostRef.current) {
            applyMediaSnapshot(previewHostRef.current, state.media, { seek: false });
          }
          return;
        }
        if (eventName === 'popout-close' && payload?.winId === winId) {
          closingRef.current = true;
          notifiedCloseRef.current = true;
          try { window.close(); } catch {}
          if (payload.reason !== 'docked') notifyToast('主窗口已关闭该独立预览');
          return;
        }
        if (eventName === 'agent-command') {
          const action = String(payload?.action || payload?.command || payload?.type || '');
          if ((action === 'close-popout' || action === 'close-window') && (!payload?.winId || payload.winId === winId)) {
            closingRef.current = true;
            notifiedCloseRef.current = true;
            try { window.close(); } catch {}
          }
        }
      },
    });
  }, [fileKey, winId, notifyToast]);

  const handleReady = useCallback(() => {
    if (mediaAppliedRef.current) return;
    const restore = mediaRestoreRef.current;
    if (!restore) return;
    const host = previewHostRef.current;
    const needsDom = typeof restore.currentTime === 'number' || typeof restore.paused === 'boolean' || typeof restore.muted === 'boolean';
    const domReady = !needsDom || Boolean(host?.querySelector('video, audio'));
    const musicReady = !restore.music || Boolean(readMusicPlayback());
    if (!domReady || !musicReady) return;
    mediaAppliedRef.current = true;
    applyMediaSnapshot(host, restore, { seek: true });
  }, []);

  useEffect(() => {
    if (!file || mediaAppliedRef.current || !mediaRestoreRef.current) return undefined;
    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      handleReady();
      if (mediaAppliedRef.current || attempts > 40) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, [file, handleReady]);

  useEffect(() => {
    if (!file || !fileKey) return undefined;
    const timer = setInterval(() => {
      const current = fileRef.current;
      if (!current) return;
      const snapshot = {
        previewMode: 'popout',
        file: snapshotFromFile(current),
        pdfPosition: /\.pdf$/i.test(current.name || current.absolute || '') ? pdfPositionRef.current : undefined,
        media: readMediaSnapshot(previewHostRef.current),
      };
      const serialized = JSON.stringify({ pdfPosition: snapshot.pdfPosition, media: snapshot.media });
      if (lastSyncRef.current === serialized) return;
      const hadPrevious = Boolean(lastSyncRef.current);
      lastSyncRef.current = serialized;
      if (!hadPrevious && !snapshot.media && !snapshot.pdfPosition) return;
      void publishPreviewState({
        fileKey: fileKeyRef.current,
        path: current.absolute,
        name: current.name,
        state: snapshot,
        previewMode: 'popout',
        sourceId: getClientId(),
      }).catch(() => {});
    }, 600);
    return () => clearInterval(timer);
  }, [file, fileKey]);

  useEffect(() => {
    const onPageHide = () => {
      if (notifiedCloseRef.current || !fileKeyRef.current) return;
      notifiedCloseRef.current = true;
      try {
        void sidecarFetch('/api/agy.workspaceExplorer/window/close', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ winId, reason: 'closed' }),
          keepalive: true,
        }).catch(() => {});
      } catch {}
    };
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('beforeunload', onPageHide);
    return () => {
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('beforeunload', onPageHide);
    };
  }, [winId]);

  const sendFinalState = useCallback(async () => {
    const current = fileRef.current;
    if (!current) return;
    try {
      await publishPreviewState({
        fileKey: fileKeyRef.current,
        path: current.absolute,
        name: current.name,
        state: {
          previewMode: 'popout',
          file: snapshotFromFile(current),
          pdfPosition: /\.pdf$/i.test(current.name || current.absolute || '') ? pdfPositionRef.current : undefined,
          media: readMediaSnapshot(previewHostRef.current),
        },
        previewMode: 'popout',
        sourceId: getClientId(),
      });
    } catch {}
  }, []);

  const dockBack = useCallback(async () => {
    if (closingRef.current) return;
    closingRef.current = true;
    notifiedCloseRef.current = true;
    try {
      await sendFinalState();
      await closePopoutWindow(winId, 'docked');
      try { window.close(); } catch {}
      notifyToast('已停靠回侧栏预览，可关闭此独立窗口');
    } catch (err) {
      closingRef.current = false;
      notifiedCloseRef.current = false;
      notifyToast('停靠归位失败 · ' + (err?.message || err));
    }
  }, [winId, sendFinalState, notifyToast]);

  const closeWindow = useCallback(async () => {
    if (closingRef.current) return;
    closingRef.current = true;
    notifiedCloseRef.current = true;
    try {
      await sendFinalState();
      await closePopoutWindow(winId, 'closed');
    } catch {}
    try { window.close(); } catch {}
  }, [winId, sendFinalState]);

  const sendQuote = useCallback((targetFile, selection) => {
    if (!targetFile || !selection) return false;
    try {
      return insertPreviewQuote(quoteBridge.getInput(sessionId), targetFile, selection);
    } catch {
      return false;
    }
  }, [quoteBridge, sessionId]);

  return (
    <div className="agy-we-root" style={{ position: 'relative' }}>
      <header className="agy-we-popout-header">
        <span className="agy-we-popout-title">
          {file ? fileIcon(file.name) : null}
          <span>{file ? file.name : '独立预览窗口'}</span>
        </span>
        <span className="agy-we-status-chip" title="预览状态同步连接">
          <span className="agy-we-status-dot" data-state={status} />
          <span>{winId ? '独立窗口' : '预览'}</span>
        </span>
        <button type="button" className="agy-we-btn" onClick={dockBack}>停靠归位</button>
        <button type="button" className="agy-we-btn" onClick={closeWindow}>关闭</button>
      </header>
      <div className="agy-we-popout-body" ref={previewHostRef}>
        {loading ? (
          <div className="agy-we-loading">正在加载预览…</div>
        ) : error ? (
          <div className="agy-we-loading">{error}</div>
        ) : file ? (
          <div className="dwe-preview-surface">
            <PreviewBoundary onReady={handleReady}>
              <Preview
                file={file}
                root={root}
                openImmediately
                confirmed
                sendQuote={sendQuote}
                pdfPosition={pdfPosition}
                beforePresent={async () => {}}
                onReady={handleReady}
                onMediaSize={() => {}}
                onRestore={() => {}}
              />
            </PreviewBoundary>
          </div>
        ) : (
          <div className="agy-we-loading">没有可预览的文件</div>
        )}
      </div>
      {toast && <div className="agy-we-toast" role="status">{toast}</div>}
    </div>
  );
}

/**
 * 将独立预览窗口应用挂载到指定 DOM 容器节点。
 */
export function mountPopout(element) {
  ensurePopoutStyles();
  const root = createRoot(element);
  root.render(<PopoutApp />);
  return root;
}
