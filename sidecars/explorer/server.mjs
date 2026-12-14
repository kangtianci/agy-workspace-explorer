/**
 * Google Antigravity Sidecar 本地 HTTP 后端服务入口。
 *
 * 职责概览：
 * 1. 绑定回环地址 `127.0.0.1`（端口由 `ANTIGRAVITY_SIDECAR_WEB_PORT` 指定或系统随机分配），
 *    并通过 `ANTIGRAVITY_SIDECAR_UI_TOKEN` 与独立窗口一次性票据（`winTicket`）校验写接口与实时接口。
 * 2. 提供前端壳页面、`/preload.js`、esbuild 打包产物、文件管理与预览流 `/api/agy.workspaceExplorer/*`
 *    （同时兼容旧前缀 `/api/dsh.workspaceExplorer/*`）、状态持久化 `/state`、主工作台短轮询 `/poll`、
 *    独立窗口 SSE `/events`、跨窗口状态同步 `/sync`、活动上下文 `/context`、独立窗口 `/window/*` 与 Agent 指令 `/agent`。
 * 3. 启动后向 `~/.gemini/antigravity/agy-workspace-explorer-sidecar.json` 及数据目录写入服务发现文件，
 *    供 MCP 服务进程跨进程定位端口与鉴权 Token。
 */

import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createWorkspaceExplorerBackend } from '../../src/host/files.js';
import { PreviewSessionHub } from '../../src/host/preview-session-hub.js';
import { launchStandaloneWindow } from '../../src/host/standalone-window.js';
import { StateStore, resolveDataDir } from '../../src/host/state-store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PLUGIN_ROOT = resolve(__dirname, '..', '..');
const PUBLIC_DIR = join(__dirname, 'public');
const ASSETS_DIR = join(PLUGIN_ROOT, 'assets');
const VERSION = '1.3.5';

const STATIC_MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.wasm': 'application/wasm',
  '.bcmap': 'application/octet-stream',
  '.pfb': 'application/octet-stream',
  '.ttf': 'font/ttf',
};

/**
 * 使用恒定时间比较校验令牌字符串，防止时序侧信道泄露。
 */
function safeEqual(a, b) {
  const left = Buffer.from(String(a ?? ''), 'utf8');
  const right = Buffer.from(String(b ?? ''), 'utf8');
  if (!left.length || left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/**
 * 读取 Antigravity Sidecar preload 脚本，优先使用宿主注入目录中的官方版本。
 */
function readPreloadJs() {
  const candidates = [
    join(homedir(), '.gemini', 'antigravity', 'lib', 'node_modules', 'sidecar_sdk', 'preload.js'),
    join(__dirname, 'preload.js'),
  ];
  for (const candidate of candidates) {
    try {
      if (existsSync(candidate)) return readFileSync(candidate, 'utf8');
    } catch {}
  }
  return '';
}

/**
 * 写入供 MCP stdio 服务发现 Sidecar 地址与 Token 的本地 JSON 文件（权限设为仅当前用户可读）。
 */
function writeDiscoveryFile(info) {
  const homePath = join(homedir(), '.gemini', 'antigravity', 'agy-workspace-explorer-sidecar.json');
  const targets = new Set([homePath]);
  if (process.env.AGY_PLUGIN_DATA) targets.add(join(process.env.AGY_PLUGIN_DATA, 'sidecar-info.json'));
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, JSON.stringify(info, null, 2), { encoding: 'utf8', mode: 0o600 });
      try { chmodSync(target, 0o600); } catch {}
    } catch {}
  }
  return homePath;
}

/**
 * 服务关闭时清理先前写入的服务发现文件，避免残留过期端口信息。
 */
function removeDiscoveryFile(info) {
  if (!info) return;
  const targets = new Set([info.homePath]);
  if (process.env.AGY_PLUGIN_DATA) targets.add(join(process.env.AGY_PLUGIN_DATA, 'sidecar-info.json'));
  if (info.dataDir) targets.add(join(info.dataDir, 'sidecar-info.json'));
  for (const target of targets) {
    if (!target) continue;
    try { unlinkSync(target); } catch {}
  }
}

/**
 * 序列化内嵌于 HTML `<script>` 的启动载荷，转义敏感字符防止 XSS 与标签提前闭合。
 */
function escapeJsonForScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

/**
 * 流式读取并限制请求体最大字节数，超出上限立即中止连接并返回 413。
 */
function readRequestBody(req, limit = 1024 * 1024) {
  return new Promise((resolveBody, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', chunk => {
      total += chunk.length;
      if (total > limit) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolveBody(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/**
 * 将 Node.js `IncomingMessage` 转换为标准 Web Fetch `Request`，便于复用后端 Fetch 处理器。
 */
function toFetchRequest(req, url, bodyBuffer = null, signal = null) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) headers.append(key, item);
    } else {
      headers.set(key, value);
    }
  }
  const init = { method: req.method, headers };
  if (signal) init.signal = signal;
  if (bodyBuffer && bodyBuffer.length > 0) init.body = bodyBuffer;
  return new Request(new URL(url, `http://${req.headers.host || '127.0.0.1'}`).href, init);
}

/**
 * 将后端返回的 Web `Response` 以支持背压与客户端断连取消的方式流式写回 Node `ServerResponse`。
 */
async function sendWebResponse(res, webResponse, method = 'GET') {
  const headers = {};
  webResponse.headers.forEach((value, key) => {
    headers[key] = value;
  });
  res.writeHead(webResponse.status, headers);
  if (method === 'HEAD' || !webResponse.body || webResponse.status === 204 || webResponse.status === 304) {
    res.end();
    return;
  }
  const reader = webResponse.body.getReader();
  let closed = false;
  res.on('close', () => {
    closed = true;
    try { void reader.cancel(); } catch {}
  });
  try {
    while (!closed) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!res.write(value)) {
        await new Promise(resolveDrain => {
          const doneDrain = () => { res.off('drain', doneDrain); res.off('close', doneDrain); resolveDrain(); };
          res.once('drain', doneDrain);
          res.once('close', doneDrain);
        });
      }
    }
  } catch {
    // Client disconnect or upstream abort.
  } finally {
    try { await reader.cancel(); } catch {}
    if (!res.writableEnded) res.end();
  }
}

function sendJson(res, value, status = 200) {
  const payload = JSON.stringify(value);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  res.end(payload);
}

function serveFile(res, filePath, contentType, { cacheControl = 'no-store' } = {}) {
  try {
    if (!existsSync(filePath)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const st = statSync(filePath);
    if (!st.isFile()) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'content-type': contentType,
      'content-length': String(st.size),
      'cache-control': cacheControl,
      'x-content-type-options': 'nosniff',
    });
    res.end(readFileSync(filePath));
  } catch {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Failed to read file');
  }
}

/**
 * 创建并配置 Workspace Explorer Sidecar HTTP 服务实例。
 *
 * @param {object} [options] 服务覆盖选项（端口、Token、数据目录等，常用于单测与独立启动）
 * @returns {object} 含 `listen()` / `close()` 控制方法及内部组件引用的服务对象
 */
export function createExplorerServer(options = {}) {
  const port = options.port ?? (process.env.ANTIGRAVITY_SIDECAR_WEB_PORT ? Number(process.env.ANTIGRAVITY_SIDECAR_WEB_PORT) : 0);
  const host = '127.0.0.1';
  const token = options.token ?? process.env.ANTIGRAVITY_SIDECAR_UI_TOKEN ?? '';
  const allowUnauthenticated = options.allowUnauthenticated === true;
  const dataDir = resolveDataDir(options.dataDir);
  const stateStore = new StateStore({ dataDir });
  const sessionHub = new PreviewSessionHub();
  const backend = createWorkspaceExplorerBackend();
  const preloadJs = readPreloadJs();
  const popoutTickets = new Map();
  const dryRunWindows = options.dryRunWindows ?? process.env.AGY_WINDOW_DRY_RUN === '1';
  const writeDiscovery = options.writeDiscovery !== false;
  let discoveryInfo = null;
  let boundPort = port;
  let clientCount = 0;

  /**
   * 校验请求方是否携带合法 Sidecar UI Token 或尚未过期的独立弹窗一次性票据。
   */
  function validateToken(req, url, { requireWhenNoToken = false } = {}) {
    if (!token) return !requireWhenNoToken || allowUnauthenticated;
    const header = req.headers['x-sidecar-token'];
    const query = url.searchParams.get('token');
    const winTicket = req.headers['x-agy-win-ticket'] || url.searchParams.get('winTicket');
    if (winTicket && popoutTickets.has(String(winTicket))) {
      const entry = popoutTickets.get(String(winTicket));
      if (entry && entry.expires > Date.now()) return true;
      popoutTickets.delete(String(winTicket));
    }
    const provided = header || query;
    if (!provided) return false;
    return safeEqual(provided, token);
  }

  /**
   * 为新开独立预览窗口签发 6 小时有效的一次性随机票据，同时清理过期票据。
   */
  function issuePopoutTicket(winId) {
    const now = Date.now();
    for (const [key, value] of popoutTickets) {
      if (value.expires <= now) popoutTickets.delete(key);
    }
    const ticket = randomBytes(24).toString('hex');
    popoutTickets.set(ticket, { winId, expires: now + 6 * 60 * 60 * 1000 });
    return ticket;
  }

  /**
   * 读取 HTML 模板并注入 `window.__AGY_SIDECAR_BOOT__` 运行时启动上下文。
   */
  function serveHtmlWithBoot(res, htmlPath, bootPayload) {
    try {
      let html = readFileSync(htmlPath, 'utf8');
      const bootScript = `<script>window.__AGY_SIDECAR_BOOT__ = ${escapeJsonForScript(bootPayload)};</script>`;
      html = html.replace('<!-- AGY_BOOT -->', bootScript);
      res.writeHead(200, {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      });
      res.end(html);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Page not found');
    }
  }

  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
      const pathname = url.pathname;
      const method = req.method || 'GET';

      // 1. Preload script (no auth required, matches SidecarApp)
      if ((method === 'GET' || method === 'HEAD') && pathname === '/preload.js') {
        res.writeHead(200, {
          'content-type': 'text/javascript; charset=utf-8',
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
        });
        res.end(method === 'HEAD' ? undefined : preloadJs);
        return;
      }

      // 2. HTML pages
      // 兼容传统 `/full` 路由访问，但实际 UI 入口已在 sidecar.json 中统一为右侧辅助栏。
      if ((method === 'GET' || method === 'HEAD') && (pathname === '/' || pathname === '/index.html' || pathname === '/full' || pathname === '/full/')) {
        const isFull = pathname.startsWith('/full');
        serveHtmlWithBoot(res, join(PUBLIC_DIR, 'index.html'), {
          view: isFull ? 'sidebar' : 'auxpane',
          version: VERSION,
          platform: process.platform,
          dataDir,
          baseUrl: `http://127.0.0.1:${boundPort}`,
        });
        return;
      }

      if ((method === 'GET' || method === 'HEAD') && (pathname === '/preview-window' || pathname === '/preview-window.html')) {
        const winId = url.searchParams.get('winId') || '';
        const winTicket = url.searchParams.get('winTicket') || '';
        const validTicket = winTicket && popoutTickets.has(winTicket) && popoutTickets.get(winTicket).expires > Date.now();
        serveHtmlWithBoot(res, join(PUBLIC_DIR, 'preview-window.html'), {
          popout: true,
          winId: validTicket ? (popoutTickets.get(winTicket).winId || winId) : winId,
          winTicket: validTicket ? winTicket : '',
          version: VERSION,
          platform: process.platform,
          baseUrl: `http://127.0.0.1:${boundPort}`,
        });
        return;
      }

      // 3. Static public frontend files
      if ((method === 'GET' || method === 'HEAD') && (pathname.startsWith('/public/') || pathname === '/app.bundle.js' || pathname === '/preview-window.bundle.js' || pathname === '/favicon.ico')) {
        if (pathname === '/favicon.ico') {
          res.writeHead(204);
          res.end();
          return;
        }
        const rel = pathname.startsWith('/public/') ? pathname.slice('/public/'.length) : pathname.slice(1);
        if (!/^[\w.-]+\.(?:js|css|mjs)$/.test(rel)) {
          res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
          res.end('Not found');
          return;
        }
        const filePath = join(PUBLIC_DIR, rel);
        serveFile(res, filePath, STATIC_MIME[extname(filePath).toLowerCase()] || 'application/octet-stream');
        return;
      }

      if ((method === 'GET' || method === 'HEAD') && (pathname === '/assets/logo.svg' || pathname === '/logo.svg')) {
        serveFile(res, join(ASSETS_DIR, 'logo.svg'), 'image/svg+xml', { cacheControl: 'public, max-age=3600' });
        return;
      }

      // Normalize legacy DSH API prefix to agy prefix for compatibility.
      const normalizedPathname = pathname.startsWith('/api/dsh.workspaceExplorer')
        ? '/api/agy.workspaceExplorer' + pathname.slice('/api/dsh.workspaceExplorer'.length)
        : pathname;

      // 4. API endpoints
      if (normalizedPathname === '/api/agy.workspaceExplorer/health' && method === 'GET') {
        sendJson(res, {
          ok: true,
          name: 'agy-workspace-explorer',
          version: VERSION,
          platform: process.platform,
          port: boundPort,
          uptime: Math.round(process.uptime()),
        });
        return;
      }

      if (normalizedPathname === '/api/agy.workspaceExplorer/thumbnail' && (method === 'GET' || method === 'HEAD')) {
        const controller = new AbortController();
        res.on('close', () => controller.abort());
        const webReq = toFetchRequest(req, url.href, null, controller.signal);
        const webRes = await backend.handleThumbnail(webReq);
        await sendWebResponse(res, webRes, method);
        return;
      }

      if (normalizedPathname === '/api/agy.workspaceExplorer/pdf' && (method === 'GET' || method === 'HEAD')) {
        const webRes = await backend.handlePdfAsset(toFetchRequest(req, url.href));
        await sendWebResponse(res, webRes, method);
        return;
      }

      if (normalizedPathname === '/api/agy.workspaceExplorer/office' && (method === 'GET' || method === 'HEAD')) {
        const webRes = await backend.handleOfficeAsset(toFetchRequest(req, url.href));
        await sendWebResponse(res, webRes, method);
        return;
      }

      if (normalizedPathname === '/api/agy.workspaceExplorer' && method === 'POST') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        const controller = new AbortController();
        res.on('close', () => controller.abort());
        const raw = await readRequestBody(req, 512 * 1024);
        const webReq = toFetchRequest(req, url.href, raw, controller.signal);
        const webRes = await backend.handleApi(webReq);
        await sendWebResponse(res, webRes, method);
        return;
      }

      // SSE event stream
      if (normalizedPathname === '/api/agy.workspaceExplorer/events' && method === 'GET') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        sessionHub.subscribe(req, res, {
          clientId: url.searchParams.get('clientId') || '',
          fileKey: url.searchParams.get('fileKey') || '',
          role: url.searchParams.get('role') || 'main',
          winId: url.searchParams.get('winId') || '',
        });
        return;
      }

      // Non-blocking incremental poll (prevents HTTP/1.1 connection pool exhaustion across cached frames)
      if (normalizedPathname === '/api/agy.workspaceExplorer/poll' && method === 'GET') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        const result = sessionHub.poll({
          clientId: url.searchParams.get('clientId') || '',
          fileKey: url.searchParams.get('fileKey') || '',
          role: url.searchParams.get('role') || 'main',
          winId: url.searchParams.get('winId') || '',
          cursor: url.searchParams.get('cursor') ?? -1,
          visible: url.searchParams.get('visible') !== '0',
        });
        sendJson(res, result);
        return;
      }

      // State persistence endpoints
      if (normalizedPathname === '/api/agy.workspaceExplorer/state') {
        if (method === 'GET') {
          const key = url.searchParams.get('key');
          if (key) sendJson(res, { key, value: stateStore.get(key) ?? null });
          else sendJson(res, { state: stateStore.getAll() });
          return;
        }
        if (method === 'POST') {
          if (!validateToken(req, url)) {
            sendJson(res, { error: 'unauthorized' }, 401);
            return;
          }
          const raw = await readRequestBody(req, 2 * 1024 * 1024);
          const body = JSON.parse(raw.toString('utf8') || '{}');
          if (body && body.patch && typeof body.patch === 'object') {
            const state = stateStore.patch(body.patch);
            sendJson(res, { ok: true, state });
            return;
          }
          if (body && typeof body.key === 'string') {
            const value = stateStore.set(body.key, body.value);
            sendJson(res, { ok: true, key: body.key, value });
            return;
          }
          sendJson(res, { error: '无效的状态写入请求' }, 400);
          return;
        }
      }

      // Cross-view preview sync
      if (normalizedPathname === '/api/agy.workspaceExplorer/sync' && method === 'POST') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        const raw = await readRequestBody(req, 256 * 1024);
        const body = JSON.parse(raw.toString('utf8') || '{}');
        const entry = sessionHub.publishState({
          fileKey: body.fileKey || body.path || '',
          path: body.path || '',
          name: body.name || '',
          state: body.state || null,
          previewMode: body.previewMode || '',
          sourceId: body.sourceId || '',
        });
        sendJson(res, { ok: true, entry });
        return;
      }

      // Update active UI context for MCP/agent queries
      if (normalizedPathname === '/api/agy.workspaceExplorer/context' && method === 'POST') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        const raw = await readRequestBody(req, 256 * 1024);
        const body = JSON.parse(raw.toString('utf8') || '{}');
        const context = sessionHub.updateContext(body);
        sendJson(res, { ok: true, context });
        return;
      }

      // Standalone pop-out window management
      if (normalizedPathname === '/api/agy.workspaceExplorer/window/open' && method === 'POST') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        const raw = await readRequestBody(req, 256 * 1024);
        const body = JSON.parse(raw.toString('utf8') || '{}');
        const fileKey = String(body.fileKey || body.path || '');
        if (fileKey && body.state) {
          sessionHub.publishState({
            fileKey,
            path: body.path || '',
            name: body.name || '',
            state: body.state,
            previewMode: 'popout',
            sourceId: body.sourceId || 'main',
          });
        }
        const winId = randomUUID();
        const winTicket = issuePopoutTicket(winId);
        const popUrl = new URL(`http://127.0.0.1:${boundPort}/preview-window`);
        popUrl.searchParams.set('winId', winId);
        popUrl.searchParams.set('winTicket', winTicket);
        const launch = launchStandaloneWindow({
          url: popUrl.href,
          winId,
          width: body.width || 1080,
          height: body.height || 760,
          dataDir,
          dryRun: dryRunWindows,
        });
        const win = sessionHub.registerWindow({
          winId,
          fileKey,
          path: body.path || '',
          name: body.name || '',
          mode: launch.mode,
          pid: launch.pid,
          url: popUrl.href,
        });
        sendJson(res, {
          ok: true,
          winId,
          mode: launch.mode,
          executable: launch.executable,
          pid: launch.pid,
          url: popUrl.href,
          window: win,
          state: sessionHub.getState(fileKey),
        });
        return;
      }

      if (normalizedPathname === '/api/agy.workspaceExplorer/window/close' && method === 'POST') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        const raw = await readRequestBody(req, 64 * 1024);
        const body = JSON.parse(raw.toString('utf8') || '{}');
        const result = sessionHub.closeWindow(body.winId || '', body.reason || 'docked');
        sendJson(res, result);
        return;
      }

      if (normalizedPathname === '/api/agy.workspaceExplorer/window/list' && method === 'GET') {
        sendJson(res, { windows: sessionHub.listWindows(), states: sessionHub.listStates() });
        return;
      }

      // Agent / MCP bridge commands
      if (normalizedPathname === '/api/agy.workspaceExplorer/agent' && method === 'POST') {
        if (!validateToken(req, url)) {
          sendJson(res, { error: 'unauthorized' }, 401);
          return;
        }
        const raw = await readRequestBody(req, 128 * 1024);
        const body = JSON.parse(raw.toString('utf8') || '{}');
        if (body.action === 'context') {
          sendJson(res, {
            ok: true,
            context: sessionHub.lastContext,
            states: sessionHub.listStates(),
            windows: sessionHub.listWindows(),
          });
          return;
        }
        const result = sessionHub.dispatchAgentCommand(body);
        sendJson(res, result);
        return;
      }

      // Fallback: proxy unknown /api/* as 404 JSON
      if (pathname.startsWith('/api/')) {
        sendJson(res, { error: 'Not found' }, 404);
        return;
      }

      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    } catch (error) {
      if (res.headersSent) {
        try { res.end(); } catch {}
        return;
      }
      const status = Number.isInteger(error?.status) ? error.status : (error instanceof SyntaxError ? 400 : 500);
      sendJson(res, { error: error?.message || 'Internal Server Error' }, status);
    }
  });

  return {
    server,
    token,
    dataDir,
    stateStore,
    sessionHub,
    backend,
    get port() { return boundPort; },
    listen(listenPort = port) {
      return new Promise((resolveListen, rejectListen) => {
        server.once('error', rejectListen);
        server.listen(listenPort, host, () => {
          boundPort = server.address().port;
          discoveryInfo = {
            port: boundPort,
            host,
            token,
            pid: process.pid,
            version: VERSION,
            startedAt: Date.now(),
            dataDir,
            homePath: writeDiscovery
              ? writeDiscoveryFile({
                  port: boundPort,
                  host,
                  token,
                  pid: process.pid,
                  version: VERSION,
                  startedAt: Date.now(),
                  dataDir,
                })
              : join(dataDir, 'sidecar-info.json'),
          };
          try {
            mkdirSync(dataDir, { recursive: true });
            writeFileSync(join(dataDir, 'sidecar-info.json'), JSON.stringify(discoveryInfo, null, 2), 'utf8');
          } catch {}
          resolveListen({ port: boundPort, host });
        });
      });
    },
    close() {
      return new Promise(resolveClose => {
        sessionHub.closeAll();
        backend.dispose();
        removeDiscoveryFile(discoveryInfo);
        if (!server.listening) {
          resolveClose();
          return;
        }
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(forceTimer);
          resolveClose();
        };
        const forceTimer = setTimeout(() => {
          try { server.closeAllConnections?.(); } catch {}
          finish();
        }, 1500);
        forceTimer.unref?.();
        server.close(finish);
        try { server.closeIdleConnections?.(); } catch {}
      });
    },
  };
}

/**
 * 创建并启动 Sidecar HTTP 服务，监听完成后返回服务实例。
 */
export async function startServer(options = {}) {
  const instance = createExplorerServer(options);
  await instance.listen(options.port);
  return instance;
}

const isMain = process.argv[1] && resolve(process.argv[1]).toLowerCase() === __filename.toLowerCase();
if (isMain) {
  process.env.AGY_WORKSPACE_EXPLORER_MODE = 'sidecar';
  const instance = await startServer();
  console.log(`[agy-workspace-explorer] listening on 127.0.0.1:${instance.port} (v${VERSION})`);
  const shutdown = async () => {
    await instance.close();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
