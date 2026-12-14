/**
 * Antigravity Sidecar 宿主环境适配层。
 *
 * 主要职责：
 * 1. 读取宿主注入的启动载荷（`__AGY_SIDECAR_BOOT__`）、会话 ID 与直达跳转参数（`__ANTIGRAVITY_SIDECAR_SEARCH__` / `?file=` / `?uri=`）。
 * 2. 将工作区 `file://` URI 与本地路径双向转换，并对 `sidecar.getWorkspaceUris` 施加 800ms 超时兜底。
 * 3. 与 Sidecar `/state` 接口双向同步 `kv` 键值及 `workbench` 工作台状态（防抖落盘 + 页面隐藏/卸载前强制刷盘）。
 * 4. 提供双模式跨视图同步通道：`openEventPoll`（主工作台无阻塞增量短轮询，避免占满单源 6 并发连接）
 *    与 `openEventStream`（独立窗口持久化 SSE）。
 */

import { disks, getSidecarToken, getWinTicket, resolveSidecarUrl, sidecarFetch } from '../ui/workspace.js';
import { localPath } from '../ui/navigation.js';

const KV_PREFIX = 'dsh-workspace-explorer';
const BOOT_KEY = '__AGY_SIDECAR_BOOT__';

let cachedState = {};
let kvSnapshot = {};
let flushTimer = null;
let flushPromise = null;
let flushQueued = false;
let workbenchSaveTimer = null;
let pendingWorkbenchValue;
let storageInterval = null;
let bridgeInitialized = false;

export const clientId = 'agy-we-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function getBoot() {
  return (typeof window !== 'undefined' && window[BOOT_KEY] && typeof window[BOOT_KEY] === 'object') ? window[BOOT_KEY] : {};
}

export function getClientId() {
  return clientId;
}

export function getSessionId() {
  try {
    const conv = globalThis.sidecar?.conversationId;
    if (typeof conv === 'string' && conv.trim()) return conv;
    const bootConv = getBoot().conversationId;
    if (typeof bootConv === 'string' && bootConv.trim()) return bootConv;
  } catch {}
  return 'agy-local';
}

export function uriToPath(uri) {
  if (typeof uri !== 'string' || !uri.trim()) return null;
  const value = uri.trim();
  if (!value.startsWith('file://')) return localPath(value) || value;
  let raw = value.slice('file://'.length);
  try { raw = decodeURIComponent(raw); } catch {}
  if (/^\/[A-Za-z]:[\\/]/.test(raw)) return localPath(raw.slice(1)) || raw.slice(1).replace(/\//g, '\\');
  if (raw.startsWith('//')) return '\\\\' + raw.slice(2).replace(/\//g, '\\');
  if (raw.startsWith('/')) return localPath(raw) || raw;
  return '\\\\' + raw.replace(/\//g, '\\');
}

export function pathToFileUri(target) {
  if (!target) return '';
  let value = String(target).replace(/\\/g, '/');
  if (!value.startsWith('/')) value = '/' + value;
  const encoded = value.split('/').map((segment, index) => {
    if (!segment) return '';
    if (index === 1 && /^[A-Za-z]:$/.test(segment)) return segment;
    return encodeURIComponent(segment);
  }).join('/');
  return 'file://' + encoded;
}

export function parseResourceAddress(address) {
  if (!address) return null;
  const raw = String(address);
  if (!raw.startsWith('dsh-resource://')) return localPath(raw);
  const match = /^dsh-resource:\/\/file\/(?:absolute|session\/[^/]+)\/(.+)$/.exec(raw);
  if (!match) return null;
  let decoded = match[1].split('/').map(segment => {
    try { return decodeURIComponent(segment); } catch { return segment; }
  }).join('/');
  if (!/^[A-Za-z]:[\\/]/.test(decoded) && !decoded.startsWith('/')) decoded = '/' + decoded;
  return localPath(decoded) || decoded;
}

/**
 * 获取当前窗口/工作区 URI 列表，带 800ms 超时兜底并在失败时回退至启动载荷。
 */
export function getWorkspaceUris(timeoutMs = 800) {
  try {
    if (typeof globalThis.sidecar?.getWorkspaceUris === 'function') {
      const pending = Promise.resolve(globalThis.sidecar.getWorkspaceUris()).catch(() => []);
      if (!(Number.isFinite(timeoutMs) && timeoutMs > 0)) return pending;
      let timer = null;
      return Promise.race([
        pending.finally(() => { if (timer) clearTimeout(timer); }),
        new Promise(resolve => {
          timer = setTimeout(() => {
            timer = null;
            resolve([]);
          }, timeoutMs);
        }),
      ]);
    }
  } catch {}
  const bootUris = getBoot().workspaceUris;
  return Promise.resolve(Array.isArray(bootUris) ? bootUris : []);
}

export async function getWorkspacePaths() {
  const uris = await getWorkspaceUris();
  const paths = [];
  for (const uri of uris) {
    const p = uriToPath(uri);
    if (p && !paths.includes(p)) paths.push(p);
  }
  return paths;
}

export function subscribeWorkspacePaths(listener) {
  if (!listener) return () => {};
  try {
    if (typeof globalThis.sidecar?.onWorkspaceChange === 'function') {
      const off = globalThis.sidecar.onWorkspaceChange(uris => {
        const paths = [];
        for (const uri of Array.isArray(uris) ? uris : []) {
          const p = uriToPath(uri);
          if (p && !paths.includes(p)) paths.push(p);
        }
        listener(paths);
      });
      return typeof off === 'function' ? off : () => {};
    }
  } catch {}
  const handler = event => {
    if (event.data?.type !== 'workspace-change') return;
    const uris = event.data.payload?.workspaceUris;
    const paths = [];
    for (const uri of Array.isArray(uris) ? uris : []) {
      const p = uriToPath(uri);
      if (p && !paths.includes(p)) paths.push(p);
    }
    listener(paths);
  };
  window.addEventListener('message', handler);
  return () => window.removeEventListener('message', handler);
}

/**
 * 解析当前页面 URL 或宿主注入 `__ANTIGRAVITY_SIDECAR_SEARCH__` 中的直达目标（`?file=` / `?path=` / `?uri=`）。
 */
export function getRequestedTarget() {
  try {
    const rawSearch = typeof globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__ === 'string' && globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__
      ? globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__
      : (globalThis.location?.search || '');
    const params = new URLSearchParams(rawSearch);
    const rawPath = params.get('path') || params.get('file') || params.get('uri');
    if (!rawPath) return null;
    let decoded = rawPath;
    try { decoded = decodeURIComponent(rawPath); } catch {}
    const normalized = uriToPath(decoded);
    if (!normalized) return null;
    const line = Number(params.get('line'));
    return {
      path: normalized,
      line: Number.isSafeInteger(line) && line > 0 ? line : undefined,
      mode: params.get('mode') || '',
    };
  } catch {
    return null;
  }
}

function parseColorLuminance(value) {
  const text = String(value || '').trim().toLowerCase();
  if (!text || text === 'transparent' || text === 'canvas' || text === 'canvastext') return null;
  const rgb = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(text);
  if (rgb) return (Number(rgb[1]) * 0.2126 + Number(rgb[2]) * 0.7152 + Number(rgb[3]) * 0.0722) / 255;
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(text);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].split('').map(ch => ch + ch).join('') : hex[1];
    return (parseInt(h.slice(0, 2), 16) * 0.2126 + parseInt(h.slice(2, 4), 16) * 0.7152 + parseInt(h.slice(4, 6), 16) * 0.0722) / 255;
  }
  const oklch = /oklch\(\s*([\d.]+%?)\s+[\d.]+\s+/.exec(text);
  if (oklch) {
    const raw = oklch[1];
    const lightness = raw.endsWith('%') ? Number(raw.slice(0, -1)) / 100 : Number(raw);
    return Number.isFinite(lightness) ? lightness : null;
  }
  return null;
}

export function applyThemeFromDocument() {
  if (typeof document === 'undefined' || !document.body) return;
  const rootStyle = getComputedStyle(document.documentElement);
  const bodyStyle = getComputedStyle(document.body);
  const candidates = [
    rootStyle.getPropertyValue('--background'),
    rootStyle.getPropertyValue('--surface'),
    rootStyle.getPropertyValue('--background-primary'),
    bodyStyle.backgroundColor,
  ];
  let luminance = null;
  for (const candidate of candidates) {
    const parsed = parseColorLuminance(candidate);
    if (parsed !== null) { luminance = parsed; break; }
  }
  let dark;
  if (luminance !== null) dark = luminance < 0.5;
  else dark = Boolean(matchMedia?.('(prefers-color-scheme: dark)')?.matches);
  if (dark) document.body.setAttribute('data-ds-dark-theme', '');
  else document.body.removeAttribute('data-ds-dark-theme');
}

export function applyMotionPreference(enabled) {
  if (typeof document === 'undefined') return;
  if (enabled === false) document.documentElement.setAttribute('data-dwe-motion-off', '');
  else document.documentElement.removeAttribute('data-dwe-motion-off');
}

function readLocalKv() {
  const result = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(KV_PREFIX)) continue;
      const value = localStorage.getItem(key);
      if (typeof value === 'string') result[key] = value;
    }
  } catch {}
  return result;
}

export function getKv() {
  return kvSnapshot;
}

export function setKvValue(key, value) {
  if (!key) return;
  const text = value === undefined || value === null ? undefined : String(value);
  if (text === undefined) delete kvSnapshot[key];
  else kvSnapshot[key] = text;
  scheduleKvFlush();
}

export function syncLocalStorageSnapshot() {
  const current = readLocalKv();
  let changed = false;
  for (const [key, value] of Object.entries(current)) {
    if (kvSnapshot[key] !== value) {
      kvSnapshot[key] = value;
      changed = true;
    }
  }
  if (changed) scheduleKvFlush();
  return changed;
}

async function flushKvNow(keepalive = false) {
  if (flushPromise) {
    flushQueued = true;
    return flushPromise;
  }
  const payload = { ...kvSnapshot };
  flushPromise = (async () => {
    try {
      const res = await sidecarFetch('/api/agy.workspaceExplorer/state', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ key: 'kv', value: payload }),
        keepalive,
      });
      if (res.ok) cachedState.kv = payload;
    } catch {}
    finally {
      flushPromise = null;
      if (flushQueued) {
        flushQueued = false;
        scheduleKvFlush();
      }
    }
  })();
  return flushPromise;
}

export function scheduleKvFlush(delay = 400) {
  if (flushTimer) clearTimeout(flushTimer);
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flushKvNow();
  }, delay);
}

export function syncPreferencesToKv(preferences) {
  try {
    const value = JSON.stringify(preferences.get());
    kvSnapshot['dsh-workspace-explorer.preferences'] = value;
    try { localStorage.setItem('dsh-workspace-explorer.preferences', value); } catch {}
    scheduleKvFlush();
  } catch {}
}

export function getCachedState() {
  return cachedState;
}

export function getWorkbenchState() {
  const stored = cachedState.workbench;
  return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : null;
}

export function saveWorkbenchState(value) {
  cachedState.workbench = value;
  pendingWorkbenchValue = value;
  if (workbenchSaveTimer) clearTimeout(workbenchSaveTimer);
  workbenchSaveTimer = setTimeout(() => {
    workbenchSaveTimer = null;
    const payload = pendingWorkbenchValue;
    pendingWorkbenchValue = undefined;
    if (payload === undefined) return;
    void sidecarFetch('/api/agy.workspaceExplorer/state', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ key: 'workbench', value: payload }),
    }).catch(() => {});
  }, 320);
}

export function flushState(keepalive = true) {
  try { syncLocalStorageSnapshot(); } catch {}
  if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
  if (workbenchSaveTimer) {
    clearTimeout(workbenchSaveTimer);
    workbenchSaveTimer = null;
    if (pendingWorkbenchValue !== undefined) {
      const payload = pendingWorkbenchValue;
      pendingWorkbenchValue = undefined;
      void sidecarFetch('/api/agy.workspaceExplorer/state', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ key: 'workbench', value: payload }),
        keepalive,
      }).catch(() => {});
    }
  }
  return flushKvNow(keepalive);
}

/**
 * 从 Sidecar `/state` 拉取持久化基线（带 4 秒超时保护）并回填本地键值快照。
 */
export async function bootstrapState() {
  const boot = getBoot();
  if (boot.baseUrl) {
    try { globalThis.__AGY_SIDECAR_BASE__ = boot.baseUrl; } catch {}
  }
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => { try { controller.abort(); } catch {} }, 4000) : null;
  try {
    const res = await sidecarFetch('/api/agy.workspaceExplorer/state', {
      method: 'GET',
      cache: 'no-store',
      ...(controller ? { signal: controller.signal } : {}),
    });
    if (res.ok) {
      const data = await res.json();
      cachedState = data?.state && typeof data.state === 'object' && !Array.isArray(data.state) ? data.state : {};
    }
  } catch {
    cachedState = {};
  } finally {
    if (timer) clearTimeout(timer);
  }
  kvSnapshot = cachedState.kv && typeof cachedState.kv === 'object' && !Array.isArray(cachedState.kv)
    ? { ...cachedState.kv } : {};
  if (cachedState.preferences && typeof cachedState.preferences === 'object' && !kvSnapshot['dsh-workspace-explorer.preferences']) {
    kvSnapshot['dsh-workspace-explorer.preferences'] = JSON.stringify(cachedState.preferences);
  }
  if (Array.isArray(cachedState.favorites) && !kvSnapshot['dsh-workspace-explorer.favorites']) {
    kvSnapshot['dsh-workspace-explorer.favorites'] = JSON.stringify(cachedState.favorites);
  }
  let applied = 0;
  for (const [key, value] of Object.entries(kvSnapshot)) {
    if (!key.startsWith(KV_PREFIX) || value === undefined || value === null) continue;
    try {
      localStorage.setItem(key, String(value));
      applied += 1;
    } catch {}
  }
  if (!cachedState.kv || applied === 0) {
    const current = readLocalKv();
    for (const [key, value] of Object.entries(current)) {
      if (kvSnapshot[key] === undefined) kvSnapshot[key] = value;
    }
    if (Object.keys(kvSnapshot).length) scheduleKvFlush(120);
  }
  return cachedState;
}

/**
 * 安装宿主事件监听与生命周期钩子：响应主题切换、定期同步本地键值并在隐藏/卸载前立即刷盘。
 */
export function setupHostBridge() {
  if (bridgeInitialized || typeof window === 'undefined') return;
  bridgeInitialized = true;
  applyThemeFromDocument();
  const applyLater = () => setTimeout(applyThemeFromDocument, 0);
  window.addEventListener('message', event => {
    if (event.data?.type === 'theme-change') applyLater();
  });
  try {
    matchMedia?.('(prefers-color-scheme: dark)')?.addEventListener?.('change', applyLater);
  } catch {}
  storageInterval = setInterval(() => {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    syncLocalStorageSnapshot();
  }, 1500);
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') syncLocalStorageSnapshot();
    });
  }
  window.addEventListener('beforeunload', () => {
    try { flushState(true); } catch {}
  });
  window.addEventListener('pagehide', () => {
    if (storageInterval) { clearInterval(storageInterval); storageInterval = null; }
    try { flushState(true); } catch {}
  });
}

export function openLocal(targetPath, action, signal) {
  return disks.openLocal(targetPath, action, signal);
}

export function openDocument(address, options = {}) {
  const absolute = parseResourceAddress(address);
  if (!absolute) return false;
  const uri = pathToFileUri(absolute);
  const request = { tabType: 'fileView', uri };
  if (options?.params?.line) request.line = options.params.line;
  try {
    if (typeof globalThis.sidecar?.ui?.toggleAuxPane === 'function') {
      globalThis.sidecar.ui.toggleAuxPane(request);
      return true;
    }
  } catch {}
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'toggle-aux-pane', payload: request }, '*');
      return true;
    }
  } catch {}
  return false;
}

export async function publishPreviewState(payload) {
  const res = await sidecarFetch('/api/agy.workspaceExplorer/sync', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...payload, sourceId: payload?.sourceId || clientId }),
  });
  if (!res.ok) throw new Error('同步预览状态失败（' + res.status + '）');
  return res.json();
}

export async function openPopoutWindow(payload) {
  const res = await sidecarFetch('/api/agy.workspaceExplorer/window/open', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...payload, sourceId: payload?.sourceId || clientId }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error || '无法打开独立预览窗口（' + res.status + '）');
  }
  return res.json();
}

export async function closePopoutWindow(winId, reason = 'docked', extra = {}) {
  const res = await sidecarFetch('/api/agy.workspaceExplorer/window/close', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ winId, reason, ...extra }),
  });
  if (!res.ok) return null;
  return res.json().catch(() => null);
}

export async function listWindows() {
  try {
    const res = await sidecarFetch('/api/agy.workspaceExplorer/window/list', { method: 'GET', cache: 'no-store' });
    if (!res.ok) return { windows: [], states: [] };
    return await res.json();
  } catch {
    return { windows: [], states: [] };
  }
}

export async function postContext(context) {
  try {
    const res = await sidecarFetch('/api/agy.workspaceExplorer/context', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(context || {}),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/**
 * 打开独立预览窗口使用的持久化 SSE 事件流（页面卸载时自动中止，断线 1.5s 后重连）。
 */
export function openEventStream({ fileKey = '', role = 'main', winId = '', onEvent, onStatus } = {}) {
  const controller = new AbortController();
  let stopped = false;
  let retryTimer = null;

  const stopOnUnload = () => {
    stopped = true;
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
    try { controller.abort(); } catch {}
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', stopOnUnload);
    window.addEventListener('beforeunload', stopOnUnload);
  }

  async function connect() {
    if (stopped) return;
    const params = new URLSearchParams({ clientId, role });
    if (fileKey) params.set('fileKey', fileKey);
    if (winId) params.set('winId', winId);
    const url = '/api/agy.workspaceExplorer/events?' + params.toString();
    try {
      onStatus?.('connecting');
      const res = await sidecarFetch(url, {
        method: 'GET',
        headers: { accept: 'text/event-stream' },
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error('SSE ' + res.status);
      onStatus?.('open');
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      while (!stopped) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let boundary;
        while ((boundary = buffer.indexOf('\n\n')) >= 0) {
          const frame = buffer.slice(0, boundary);
          buffer = buffer.slice(boundary + 2);
          let eventName = 'message';
          const dataLines = [];
          for (const line of frame.split(/\r?\n/)) {
            if (line.startsWith('event:')) eventName = line.slice(6).trim();
            else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
          }
          if (!dataLines.length) continue;
          let payload;
          try { payload = JSON.parse(dataLines.join('\n')); } catch { continue; }
          try { onEvent?.(eventName, payload); } catch {}
        }
      }
    } catch (error) {
      if (!stopped && !controller.signal.aborted) onStatus?.('error', error);
    }
    if (!stopped) {
      retryTimer = setTimeout(() => { void connect(); }, 1500);
    }
  }

  void connect();
  return () => {
    stopped = true;
    if (retryTimer) clearTimeout(retryTimer);
    if (typeof window !== 'undefined') {
      window.removeEventListener('pagehide', stopOnUnload);
      window.removeEventListener('beforeunload', stopOnUnload);
    }
    controller.abort();
  };
}

/**
 * 主工作台专用无阻塞增量短轮询通道。
 *
 * 为避免宿主缓存多个 iframe 实例后占满 Chromium 单源 6 条 HTTP/1.1 并发连接，
 * 改以定时短请求（可见 1s / 隐藏 15s）拉取游标增量事件与待消费 MCP/Agent 指令。
 */
export function openEventPoll({
  fileKey = '',
  role = 'main',
  winId = '',
  onEvent,
  onStatus,
  activeIntervalMs = 1000,
  hiddenIntervalMs = 15000,
} = {}) {
  let stopped = false;
  let cursor = -1;
  let initialized = false;
  let timer = null;
  let inFlightController = null;

  const scheduleNext = () => {
    if (stopped) return;
    if (timer) clearTimeout(timer);
    const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';
    const delay = hidden ? hiddenIntervalMs : activeIntervalMs;
    timer = setTimeout(() => {
      timer = null;
      void pollOnce();
    }, delay);
  };

  async function pollOnce() {
    if (stopped || inFlightController) return;
    const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';
    const params = new URLSearchParams({
      clientId,
      role,
      cursor: String(cursor),
      visible: hidden ? '0' : '1',
    });
    if (fileKey) params.set('fileKey', fileKey);
    if (winId) params.set('winId', winId);
    const url = '/api/agy.workspaceExplorer/poll?' + params.toString();
    const controller = new AbortController();
    inFlightController = controller;
    const timeout = setTimeout(() => { try { controller.abort(); } catch {} }, 5000);
    try {
      if (!initialized) onStatus?.('connecting');
      const res = await sidecarFetch(url, {
        method: 'GET',
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok) throw new Error('POLL ' + res.status);
      const data = await res.json();
      if (stopped) return;
      if (Number.isFinite(Number(data?.cursor))) {
        cursor = Number(data.cursor);
      }
      if (!initialized) {
        initialized = true;
        onStatus?.('open');
        try { onEvent?.('hello', data); } catch {}
      } else {
        onStatus?.('open');
      }
      if (Array.isArray(data?.events)) {
        for (const item of data.events) {
          if (!item || !item.event) continue;
          try { onEvent?.(item.event, item.data); } catch {}
        }
      }
    } catch (error) {
      if (!stopped && !controller.signal.aborted) onStatus?.('error', error);
    } finally {
      clearTimeout(timeout);
      if (inFlightController === controller) inFlightController = null;
      scheduleNext();
    }
  }

  const onVisibilityChange = () => {
    if (stopped) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'visible' && !inFlightController) {
      if (timer) { clearTimeout(timer); timer = null; }
      void pollOnce();
    }
  };

  const stopOnUnload = () => {
    stopped = true;
    if (timer) { clearTimeout(timer); timer = null; }
    if (inFlightController) {
      try { inFlightController.abort(); } catch {}
      inFlightController = null;
    }
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange);
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', stopOnUnload);
    window.addEventListener('beforeunload', stopOnUnload);
  }

  void pollOnce();
  return () => {
    stopOnUnload();
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('pagehide', stopOnUnload);
      window.removeEventListener('beforeunload', stopOnUnload);
    }
  };
}

export { sidecarFetch, resolveSidecarUrl, getSidecarToken, getWinTicket, disks };
