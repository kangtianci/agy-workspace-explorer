const endpoint = '/api/agy.workspaceExplorer';
const fileSelection = paths => paths.length === 1 ? paths[0] : paths;

export function getSidecarToken() {
  try {
    const rawSearch = typeof globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__ === 'string' && globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__
      ? globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__
      : (globalThis.location?.search || '');
    return globalThis.__AGY_SIDECAR_BOOT__?.token
      || globalThis.__ANTIGRAVITY_SIDECAR_CONFIG__?.token
      || new URLSearchParams(rawSearch).get('token')
      || globalThis.__AGY_SIDECAR_TOKEN__
      || '';
  } catch {
    return '';
  }
}

export function getWinTicket() {
  try {
    return globalThis.__AGY_SIDECAR_BOOT__?.winTicket
      || new URLSearchParams(globalThis.location?.search || '').get('winTicket')
      || '';
  } catch {
    return '';
  }
}

export function resolveSidecarUrl(path) {
  const raw = String(path || '');
  const loc = globalThis.location;
  if (loc && (loc.protocol === 'http:' || loc.protocol === 'https:' || loc.protocol === 'plugin:')) {
    try {
      return new URL(raw, loc.href).href;
    } catch {}
  }
  const base = globalThis.__AGY_SIDECAR_BASE__ || globalThis.__AGY_SIDECAR_BOOT__?.baseUrl;
  if (base) {
    try {
      return new URL(raw, base).href;
    } catch {}
  }
  return raw;
}

export function sidecarFetch(url, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = getSidecarToken();
  if (token && !headers.has('x-sidecar-token')) headers.set('x-sidecar-token', token);
  const winTicket = getWinTicket();
  if (winTicket && !headers.has('x-agy-win-ticket')) headers.set('x-agy-win-ticket', winTicket);
  if (globalThis.sidecar && typeof globalThis.sidecar.fetch === 'function') {
    // Antigravity loads Sidecar UIs from plugin://<authority>/ and proxies
    // same-origin relative requests to the local Sidecar server. An absolute
    // http://127.0.0.1:<port> URL would be cross-origin and fail CORS.
    return globalThis.sidecar.fetch(url, { ...options, headers });
  }
  return fetch(resolveSidecarUrl(url), { ...options, headers });
}

async function request(operation, path, signal, workspace, fields) {
  const options = {
    method: 'POST',
    cache: 'no-store',
    keepalive: operation === 'release-preview',
    headers: {
      'content-type': 'application/json',
      'x-agy-workspace-explorer': '1',
    },
    body: JSON.stringify({ operation, path, workspace: workspace ?? undefined, ...fields }),
  };
  if (signal) options.signal = signal;
  const response = await sidecarFetch(endpoint, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const error = new Error(body?.error || '本机文件服务不可用（' + response.status + '）');
    error.status = response.status;
    throw error;
  }
  return operation === 'bytes'
    ? new Uint8Array(await response.arrayBuffer()) : response.json();
}

export const disks = {
  list: (path, signal, root) => request('list', path, signal, root),
  locate: (path, signal, root) => request('locate', path, signal, root),
  openBatch: (path, root) => request('open-batch', path, undefined, root),
  openLocal: (path, action, signal, root) => request('open-local', path, signal, root, { action }),
  read: (path, signal, root) => request('text', path, signal, root),
  readTextWindow: (path, signal, root, cursor, line) => request('text-window', path, signal, root, { cursor, line }),
  readBytes: (path, signal, root) => request('bytes', path, signal, root),
  documentPreview: (path, signal, root) => request('document-preview', path, signal, root),
  officePreview: (path, signal, root) => request('office-preview', path, signal, root),
  imagePreview: (path, signal, root) => request('image-preview', path, signal, root),
  releasePreview: ticket => request('release-preview', ticket).catch(() => {}),
  thumbnail: (path, signal, root) => request('thumbnail', path, signal, root),
  playback: (path, signal, root) => request('playback', path, signal, root),
  stage: (paths, cut, root) => request(cut ? 'cut' : 'copy', fileSelection(paths), undefined, root),
  paste: (path, root) => request('paste', path, undefined, root),
  createFolder: (path, root) => request('create-folder', path, undefined, root),
  rename: (path, name, root) => request('rename', path, undefined, root, { name }),
  recycle: (paths, root) => request('recycle', fileSelection(paths), undefined, root),
  search: (root, query, signal) => request('search', root, undefined, signal, { query }),
};
