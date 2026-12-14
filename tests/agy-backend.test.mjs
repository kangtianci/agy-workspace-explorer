import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createExplorerServer } from '../sidecars/explorer/server.mjs';
import { PreviewSessionHub } from '../src/host/preview-session-hub.js';
import { StateStore } from '../src/host/state-store.js';
import { buildStandaloneWindowPlan, launchStandaloneWindow } from '../src/host/standalone-window.js';
import { uriToPath, pathToFileUri, parseResourceAddress, getRequestedTarget } from '../src/agy-bridge/host-adapter.js';
import { resolveSidecarUrl, sidecarFetch } from '../src/ui/workspace.js';
import { createQuoteBridge } from '../src/agy-bridge/quote-bridge.js';
import { handleRpc, parseArgs, TOOLS } from '../bin/mcp-server.mjs';

const TOKEN = 'test-secret-token';
const PNG_PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAFgwJ/lw7pAAAAAElFTkSuQmCC', 'base64');

function makeFixture() {
  const root = mkdtempSync(join(tmpdir(), 'agy-we-test-'));
  const workspace = join(root, 'workspace');
  mkdirSync(join(workspace, 'sub'), { recursive: true });
  const dataDir = join(root, 'data');
  mkdirSync(dataDir, { recursive: true });
  const textPath = join(workspace, 'hello.txt');
  writeFileSync(textPath, 'hello world\nsecond line\n', 'utf8');
  const mdPath = join(workspace, 'doc.md');
  writeFileSync(mdPath, '# Title\n\nbody text\n', 'utf8');
  const pngPath = join(workspace, 'pixel.png');
  writeFileSync(pngPath, PNG_PIXEL);
  const outsidePath = join(root, 'outside.txt');
  writeFileSync(outsidePath, 'outside', 'utf8');
  return { root, workspace, dataDir, textPath, mdPath, pngPath, outsidePath };
}

async function startTestServer(fixture, extra = {}) {
  const instance = createExplorerServer({
    port: 0,
    token: TOKEN,
    dataDir: fixture.dataDir,
    dryRunWindows: true,
    writeDiscovery: false,
    ...extra,
  });
  const { port } = await instance.listen(0);
  const base = `http://127.0.0.1:${port}`;
  async function api(body, { token = TOKEN, marker = true } = {}) {
    const headers = { 'content-type': 'application/json' };
    if (token) headers['x-sidecar-token'] = token;
    if (marker) headers['x-agy-workspace-explorer'] = '1';
    const response = await fetch(base + '/api/agy.workspaceExplorer', {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    const text = await response.text();
    let parsed;
    try { parsed = JSON.parse(text); } catch { parsed = text; }
    return { status: response.status, body: parsed, headers: response.headers };
  }
  function cleanupFixture() {
    try { rmSync(fixture.root, { recursive: true, force: true }); } catch {}
  }
  return { instance, base, port, api, cleanupFixture };
}

test('Sidecar 服务鉴权、状态持久化、HTML 引导与离线资产路由', async () => {
  const fixture = makeFixture();
  const { instance, base, port, cleanupFixture } = await startTestServer(fixture);
  try {
    const health = await (await fetch(base + '/api/agy.workspaceExplorer/health')).json();
    assert.equal(health.ok, true);
    assert.equal(health.name, 'agy-workspace-explorer');
    assert.equal(health.version, '1.3.5');
    assert.equal(health.port, port);

    const noToken = await fetch(base + '/api/agy.workspaceExplorer/state', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ key: 'preferences', value: { motionEnabled: false } }),
    });
    assert.equal(noToken.status, 401);
    const wrongToken = await fetch(base + '/api/agy.workspaceExplorer/state', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': 'bad' },
      body: JSON.stringify({ key: 'preferences', value: { motionEnabled: false } }),
    });
    assert.equal(wrongToken.status, 401);
    const writeState = await fetch(base + '/api/agy.workspaceExplorer/state', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': TOKEN },
      body: JSON.stringify({ key: 'preferences', value: { fileDoubleClick: 'sidebar', motionEnabled: false } }),
    });
    assert.equal(writeState.status, 200);
    const state = await (await fetch(base + '/api/agy.workspaceExplorer/state')).json();
    assert.equal(state.state.preferences.fileDoubleClick, 'sidebar');
    const stateFile = join(fixture.dataDir, 'explorer-state.json');
    assert.equal(existsSync(stateFile), true);
    assert.equal(JSON.parse(readFileSync(stateFile, 'utf8')).preferences.motionEnabled, false);
    assert.deepEqual(readdirSync(fixture.dataDir).filter(name => name.endsWith('.tmp')), []);
    assert.equal(existsSync(join(fixture.dataDir, 'sidecar-info.json')), true);

    const indexRes = await fetch(base + '/');
    assert.equal(indexRes.status, 200);
    assert.match(indexRes.headers.get('content-type') || '', /text\/html/);
    const indexHtml = await indexRes.text();
    assert.ok(indexHtml.includes('window.__AGY_SIDECAR_BOOT__'));
    assert.ok(indexHtml.includes('/preload.js'));
    assert.ok(indexHtml.includes('/app.bundle.js'));
    assert.ok(indexHtml.includes(`"baseUrl":"http://127.0.0.1:${port}"`));
    assert.ok(!indexHtml.includes('<!-- AGY_BOOT -->'));

    const fullHtml = await (await fetch(base + '/full')).text();
    assert.ok(fullHtml.includes('"view":"sidebar"'));
    const auxHtml = await (await fetch(base + '/')).text();
    assert.ok(auxHtml.includes('"view":"auxpane"'));

    const popHtml = await (await fetch(base + '/preview-window?winId=w1&winTicket=invalid')).text();
    assert.ok(popHtml.includes('__AGY_SIDECAR_BOOT__'));
    assert.ok(popHtml.includes('preview-window.bundle.js'));
    assert.ok(popHtml.includes('"winId":"w1"'));
    assert.ok(popHtml.includes('"winTicket":""'));

    const appBundle = await fetch(base + '/app.bundle.js');
    assert.equal(appBundle.status, 200);
    const appJs = await appBundle.text();
    assert.ok(appJs.length > 500_000);
    assert.ok(appJs.includes('/api/agy.workspaceExplorer'));
    const popBundle = await fetch(base + '/preview-window.bundle.js');
    assert.equal(popBundle.status, 200);
    assert.ok((await popBundle.text()).length > 500_000);
    const logo = await (await fetch(base + '/assets/logo.svg')).text();
    assert.ok(logo.includes('<svg'));
    const preload = await (await fetch(base + '/preload.js')).text();
    assert.ok(preload.length > 1000);
    assert.ok(preload.includes('window.sidecar'));

    const pdfRes = await fetch(base + '/api/agy.workspaceExplorer/pdf?file=build/pdf.min.mjs');
    assert.equal(pdfRes.status, 200);
    assert.ok((await pdfRes.arrayBuffer()).byteLength > 100_000);
    const pdfTraversal = await fetch(base + '/api/agy.workspaceExplorer/pdf?file=../package.json');
    assert.ok([400, 403, 404].includes(pdfTraversal.status));

    const officeHtmlRes = await fetch(base + '/api/agy.workspaceExplorer/office?file=viewer');
    assert.equal(officeHtmlRes.status, 200);
    const officeHtml = await officeHtmlRes.text();
    assert.ok(officeHtml.toLowerCase().includes('<html') || officeHtml.includes('<!doctype'));
    const officeJs = await (await fetch(base + '/api/agy.workspaceExplorer/office?file=client')).text();
    assert.ok(officeJs.includes('/api/agy.workspaceExplorer/thumbnail'));
    const officeEngine = await fetch(base + '/api/agy.workspaceExplorer/office?file=engine');
    assert.equal(officeEngine.status, 200);
    assert.ok((await officeEngine.arrayBuffer()).byteLength > 100_000);

    const legacy = await fetch(base + '/api/dsh.workspaceExplorer/health');
    assert.equal(legacy.status, 200);
    assert.equal((await legacy.json()).name, 'agy-workspace-explorer');
  } finally {
    await instance.close();
    cleanupFixture();
  }
});

test('本机文件 API 浏览、文本/字节、缩略图 Range、文件管理与工作区越界保护', async () => {
  const fixture = makeFixture();
  const { instance, base, api, cleanupFixture } = await startTestServer(fixture);
  try {
    const unauth = await api({ operation: 'list', path: fixture.workspace }, { token: '' });
    assert.equal(unauth.status, 401);

    const list = await api({ operation: 'list', path: fixture.workspace });
    assert.equal(list.status, 200);
    const names = list.body.entries.map(entry => entry.name).sort();
    assert.deepEqual(names, ['doc.md', 'hello.txt', 'pixel.png', 'sub']);

    const locate = await api({ operation: 'locate', path: fixture.textPath });
    assert.equal(locate.status, 200);
    assert.equal(locate.body.type, 'file');
    assert.equal(locate.body.name, 'hello.txt');
    assert.equal(locate.body.size, 24);
    assert.equal(locate.body.path.toLowerCase(), fixture.textPath.toLowerCase());

    const text = await api({ operation: 'text', path: fixture.textPath });
    assert.equal(text.status, 200);
    assert.equal(text.body.text, 'hello world\nsecond line\n');
    assert.equal(text.body.eof, true);

    const bytesRes = await fetch(base + '/api/agy.workspaceExplorer', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-sidecar-token': TOKEN,
        'x-agy-workspace-explorer': '1',
      },
      body: JSON.stringify({ operation: 'bytes', path: fixture.textPath }),
    });
    assert.equal(bytesRes.status, 200);
    assert.equal(Buffer.from(await bytesRes.arrayBuffer()).toString('utf8'), 'hello world\nsecond line\n');

    const search = await api({ operation: 'search', path: fixture.workspace, query: 'hello' });
    assert.equal(search.status, 200);
    assert.equal(search.body.matches.length, 1);
    assert.equal(search.body.matches[0].name, 'hello.txt');
    assert.equal(search.body.matches[0].relative, 'hello.txt');

    const thumb = await api({ operation: 'thumbnail', path: fixture.pngPath });
    assert.equal(thumb.status, 200);
    assert.match(thumb.body.url, /^\/api\/agy\.workspaceExplorer\/thumbnail\?ticket=/);
    const thumbRes = await fetch(base + thumb.body.url, { headers: { Range: 'bytes=0-15' } });
    assert.equal(thumbRes.status, 206);
    assert.match(thumbRes.headers.get('content-range') || '', /^bytes 0-15\//);
    assert.equal((await thumbRes.arrayBuffer()).byteLength, 16);

    const created = await api({ operation: 'create-folder', path: fixture.workspace });
    assert.equal(created.status, 201);
    assert.ok(created.body.name);
    assert.equal(existsSync(created.body.path), true);
    assert.equal(statSync(created.body.path).isDirectory(), true);

    const renamed = await api({ operation: 'rename', path: fixture.textPath, name: 'renamed.txt' });
    assert.equal(renamed.status, 200);
    const renamedPath = join(fixture.workspace, 'renamed.txt');
    assert.equal(existsSync(renamedPath), true);
    assert.equal(existsSync(fixture.textPath), false);

    const staged = await api({ operation: 'copy', path: renamedPath });
    assert.equal(staged.status, 200);
    const pasted = await api({ operation: 'paste', path: join(fixture.workspace, 'sub') });
    assert.equal(pasted.status, 200);
    assert.equal(pasted.body.completed, 1);
    assert.equal(pasted.body.failed, 0);
    const pastedPath = join(fixture.workspace, 'sub', 'renamed.txt');
    assert.equal(existsSync(pastedPath), true);

    if (process.platform === 'win32') {
      const recycled = await api({ operation: 'recycle', path: pastedPath });
      assert.equal(recycled.status, 200);
      assert.equal(recycled.body.completed, 1);
      assert.equal(existsSync(pastedPath), false);
    }

    const escapeList = await api({ operation: 'list', path: fixture.root, workspace: fixture.workspace });
    assert.equal(escapeList.status, 403);
    const escapeLocate = await api({ operation: 'locate', path: fixture.outsidePath, workspace: fixture.workspace });
    assert.equal(escapeLocate.status, 403);
  } finally {
    await instance.close();
    cleanupFixture();
  }
});

test('预览同步中心 SSE 广播、独立窗口票据与任务队列', async () => {
  const hub = new PreviewSessionHub({ heartbeatMs: 60_000 });
  function fakeClient({ clientId, role = 'main', fileKey = '', winId = '' }) {
    const req = {
      handlers: {},
      on(event, callback) { this.handlers[event] = callback; },
    };
    const res = {
      chunks: [],
      writableEnded: false,
      writeHead(status, headers) { this.status = status; this.headers = headers; },
      write(text) { this.chunks.push(String(text)); },
      end() { this.writableEnded = true; },
      on() {},
    };
    const sub = hub.subscribe(req, res, { clientId, role, fileKey, winId });
    function events() {
      const parsed = [];
      for (const chunk of res.chunks) {
        for (const frame of chunk.split('\n\n')) {
          let event = 'message';
          const data = [];
          for (const line of frame.split(/\r?\n/)) {
            if (line.startsWith('event:')) event = line.slice(6).trim();
            else if (line.startsWith('data:')) data.push(line.slice(5).trim());
          }
          if (!data.length) continue;
          try { parsed.push({ event, data: JSON.parse(data.join('\n')) }); } catch {}
        }
      }
      return parsed;
    }
    return { req, res, sub, events };
  }
  try {
    hub.registerWindow({ winId: 'w-1', fileKey: 'C:/docs/a.pdf', path: 'C:/docs/a.pdf', name: 'a.pdf', mode: 'app' });
    const main = fakeClient({ clientId: 'main-1', role: 'main', fileKey: 'C:/docs/a.pdf' });
    assert.ok(main.events().some(item => item.event === 'hello'));
    const popout = fakeClient({ clientId: 'pop-1', role: 'popout', fileKey: 'C:/docs/a.pdf', winId: 'w-1' });
    hub.publishState({
      fileKey: 'C:/docs/a.pdf',
      path: 'C:/docs/a.pdf',
      name: 'a.pdf',
      state: { pdfPosition: { page: 4, zoom: 1.5 } },
      previewMode: 'popout',
      sourceId: 'pop-1',
    });
    assert.ok(main.events().some(item => item.event === 'preview-state' && item.data.state.pdfPosition.page === 4));
    assert.equal(popout.events().some(item => item.event === 'preview-state'), false);
    assert.equal(hub.getState('C:/docs/a.pdf').state.pdfPosition.page, 4);

    hub.updateContext({ activePath: 'C:/docs' });
    assert.ok(main.events().some(item => item.event === 'context-update' && item.data.activePath === 'C:/docs'));

    const dispatched = hub.dispatchAgentCommand({ action: 'open-path', path: 'C:/docs/b.md' });
    assert.equal(dispatched.queued, false);
    assert.equal(dispatched.delivered, 1);
    assert.ok(main.events().some(item => item.event === 'agent-command' && item.data.path === 'C:/docs/b.md'));

    const hub2 = new PreviewSessionHub({ heartbeatMs: 60_000 });
    const queued = hub2.dispatchAgentCommand({ action: 'preview-file', path: 'C:/docs/c.txt' });
    assert.equal(queued.queued, true);
    const lateReq = { on() {} };
    const lateRes = { chunks: [], writableEnded: false, writeHead() {}, write(text) { this.chunks.push(String(text)); }, end() {}, on() {} };
    hub2.subscribe(lateReq, lateRes, { clientId: 'main-late', role: 'main' });
    assert.ok(lateRes.chunks.join('').includes('event: agent-command'));
    assert.ok(lateRes.chunks.join('').includes('C:/docs/c.txt'));
    hub2.closeAll();

    hub.closeWindow('w-1', 'docked');
    assert.ok(main.events().some(item => item.event === 'popout-close' && item.data.reason === 'docked'));
    assert.equal(hub.listWindows().length, 0);
    assert.equal(popout.res.writableEnded, false);
  } finally {
    hub.closeAll();
  }
});

test('HTTP 独立窗口打开/同步/关闭与 Agent 指令', async () => {
  const fixture = makeFixture();
  const { instance, base, cleanupFixture } = await startTestServer(fixture);
  try {
    const noToken = await fetch(base + '/api/agy.workspaceExplorer/window/open', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: fixture.mdPath, name: 'doc.md' }),
    });
    assert.equal(noToken.status, 401);

    const openRes = await fetch(base + '/api/agy.workspaceExplorer/window/open', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': TOKEN },
      body: JSON.stringify({
        fileKey: fixture.mdPath.toLowerCase(),
        path: fixture.mdPath,
        name: 'doc.md',
        state: { previewMode: 'popout', pdfPosition: { page: 2 }, media: { currentTime: 3, paused: true } },
        sourceId: 'main-client',
      }),
    });
    assert.equal(openRes.status, 200);
    const openBody = await openRes.json();
    assert.equal(openBody.ok, true);
    assert.ok(openBody.winId);
    assert.ok(openBody.url.includes('/preview-window?winId=' + openBody.winId));
    assert.ok(openBody.url.includes('winTicket='));
    assert.equal(openBody.state.state.pdfPosition.page, 2);

    const list = await (await fetch(base + '/api/agy.workspaceExplorer/window/list')).json();
    assert.equal(list.windows.length, 1);
    assert.equal(list.states.length, 1);

    const syncRes = await fetch(base + '/api/agy.workspaceExplorer/sync', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': TOKEN },
      body: JSON.stringify({
        fileKey: fixture.mdPath.toLowerCase(),
        path: fixture.mdPath,
        name: 'doc.md',
        state: { pdfPosition: { page: 6 }, media: { currentTime: 9, paused: false } },
        previewMode: 'popout',
        sourceId: 'popout-client',
      }),
    });
    assert.equal(syncRes.status, 200);
    const syncBody = await syncRes.json();
    assert.equal(syncBody.entry.state.pdfPosition.page, 6);
    assert.equal(syncBody.entry.state.media.currentTime, 9);

    const queuedRes = await fetch(base + '/api/agy.workspaceExplorer/agent', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': TOKEN },
      body: JSON.stringify({ action: 'preview-file', path: fixture.mdPath, mode: 'dock' }),
    });
    assert.equal(queuedRes.status, 200);
    const queuedBody = await queuedRes.json();
    assert.equal(queuedBody.ok, true);
    assert.equal(queuedBody.queued, true);

    const contextRes = await fetch(base + '/api/agy.workspaceExplorer/agent', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': TOKEN },
      body: JSON.stringify({ action: 'context' }),
    });
    assert.equal(contextRes.status, 200);
    const contextBody = await contextRes.json();
    assert.equal(contextBody.ok, true);
    assert.ok(Array.isArray(contextBody.windows));

    const closeRes = await fetch(base + '/api/agy.workspaceExplorer/window/close', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': TOKEN },
      body: JSON.stringify({ winId: openBody.winId, reason: 'docked' }),
    });
    assert.equal(closeRes.status, 200);
    assert.equal((await closeRes.json()).ok, true);
    const afterClose = await (await fetch(base + '/api/agy.workspaceExplorer/window/list')).json();
    assert.equal(afterClose.windows.length, 0);
  } finally {
    await instance.close();
    cleanupFixture();
  }
});

test('独立窗口启动计划覆盖 Windows、macOS、Linux', () => {
  const url = 'http://127.0.0.1:12345/preview-window?winId=w1&winTicket=t';
  const winExe = 'C:\\Fake\\msedge.exe';
  const winPlan = buildStandaloneWindowPlan({
    url,
    winId: 'w1',
    dataDir: join(tmpdir(), 'agy-plan-data'),
    width: 1280,
    height: 800,
    platform: 'win32',
    env: { AGY_BROWSER_EXE: winExe },
    exists: candidate => candidate === winExe,
  });
  assert.equal(winPlan.mode, 'app');
  assert.equal(winPlan.command, winExe);
  assert.ok(winPlan.args.includes('--app=' + url));
  assert.ok(winPlan.args.includes('--window-size=1280,800'));
  assert.ok(winPlan.args.some(arg => arg.startsWith('--user-data-dir=') && arg.includes('popout-profile')));
  assert.ok(winPlan.profileDir.includes('popout-profile'));

  const winFallback = buildStandaloneWindowPlan({
    url, winId: 'w1', dataDir: join(tmpdir(), 'agy-plan-data'), platform: 'win32', env: {}, exists: () => false,
  });
  assert.equal(winFallback.mode, 'browser-fallback');
  assert.equal(winFallback.command, 'cmd.exe');
  assert.deepEqual(winFallback.args, ['/c', 'start', '', url]);

  const macFallback = buildStandaloneWindowPlan({
    url, winId: 'w1', dataDir: join(tmpdir(), 'agy-plan-data'), platform: 'darwin', env: {}, exists: () => false,
  });
  assert.equal(macFallback.mode, 'browser-fallback');
  assert.equal(macFallback.command, 'open');
  assert.deepEqual(macFallback.args, [url]);

  const linuxFallback = buildStandaloneWindowPlan({
    url, winId: 'w1', dataDir: join(tmpdir(), 'agy-plan-data'), platform: 'linux', env: {}, exists: () => false,
  });
  assert.equal(linuxFallback.mode, 'browser-fallback');
  assert.equal(linuxFallback.command, 'xdg-open');
  assert.deepEqual(linuxFallback.args, [url]);

  let spawned = null;
  const dataDir = mkdtempSync(join(tmpdir(), 'agy-plan-'));
  try {
    const dry = launchStandaloneWindow({
      url, winId: 'w1', dataDir, platform: 'win32', env: { AGY_BROWSER_EXE: winExe },
      exists: candidate => candidate === winExe,
      spawnFn: () => { throw new Error('should not spawn'); },
      dryRun: true,
    });
    assert.equal(dry.dryRun, true);
    assert.equal(dry.mode, 'app');
    assert.equal(dry.pid, null);

    const real = launchStandaloneWindow({
      url, winId: 'w2', dataDir, platform: 'win32', env: { AGY_BROWSER_EXE: winExe },
      exists: candidate => candidate === winExe,
      spawnFn: (command, args) => {
        spawned = { command, args };
        return { pid: 4321, unref() {} };
      },
    });
    assert.equal(real.pid, 4321);
    assert.equal(spawned.command, winExe);
    assert.ok(spawned.args.includes('--app=' + url));
  } finally {
    try { rmSync(dataDir, { recursive: true, force: true }); } catch {}
  }
});

test('宿主适配路径/UUID 转换、查询参数与引用桥接', async () => {
  assert.equal(uriToPath('file:///C:/Users/Test/a%20b.pdf'), 'C:\\Users\\Test\\a b.pdf');
  assert.equal(uriToPath('file:///home/user/a%20b.md'), '/home/user/a b.md');
  assert.equal(pathToFileUri('C:\\Users\\Test\\a b.pdf'), 'file:///C:/Users/Test/a%20b.pdf');
  assert.equal(pathToFileUri('/home/user/a b.md'), 'file:///home/user/a%20b.md');
  assert.equal(parseResourceAddress('dsh-resource://file/absolute/C:/foo/bar.pdf'), 'C:\\foo\\bar.pdf');
  assert.equal(parseResourceAddress('dsh-resource://file/absolute/home/u/x.txt'), '/home/u/x.txt');
  assert.equal(parseResourceAddress('dsh-resource://file/session/sess1/home/u/x.txt'), '/home/u/x.txt');

  const oldPluginLocation = globalThis.location;
  const oldPluginSidecar = globalThis.sidecar;
  let forwarded = null;
  try {
    globalThis.location = { protocol: 'plugin:', hostname: 'abc123', href: 'plugin://abc123/' };
    globalThis.sidecar = {
      fetch(url, options) {
        forwarded = { url, options };
        return Promise.resolve({ ok: true });
      },
    };
    assert.equal(resolveSidecarUrl('/api/agy.workspaceExplorer/pdf?file=x'), 'plugin://abc123/api/agy.workspaceExplorer/pdf?file=x');
    await sidecarFetch('/api/agy.workspaceExplorer/state', { method: 'GET' });
    assert.equal(forwarded.url, '/api/agy.workspaceExplorer/state');
    assert.equal(forwarded.options.method, 'GET');
  } finally {
    if (oldPluginLocation === undefined) delete globalThis.location;
    else globalThis.location = oldPluginLocation;
    if (oldPluginSidecar === undefined) delete globalThis.sidecar;
    else globalThis.sidecar = oldPluginSidecar;
  }

  const oldLocation = globalThis.location;
  try {
    globalThis.location = { search: '?file=' + encodeURIComponent('C:\\tmp\\a.md') + '&line=12&mode=dock' };
    const requested = getRequestedTarget();
    assert.equal(requested.path, 'C:\\tmp\\a.md');
    assert.equal(requested.line, 12);
    assert.equal(requested.mode, 'dock');
  } finally {
    if (oldLocation === undefined) delete globalThis.location;
    else globalThis.location = oldLocation;
  }

  const oldSidecar = globalThis.sidecar;
  const captured = [];
  const notices = [];
  try {
    let removedListener = null;
    globalThis.sidecar = {
      conversationId: 'conv-1',
      ui: {
        addArtifactComment(payload) { captured.push(payload); },
        onArtifactCommentRemoved(listener) { removedListener = listener; return () => { removedListener = null; }; },
      },
    };
    const bridge = createQuoteBridge({ notify: (type, message) => notices.push({ type, message }) });
    const input = bridge.getInput('conv-1');
    const message = 'Explorer 引用 (42)\n文件：C:\\tmp\\a.md\n位置：第 2 行\n原文：\nhello world\nExplorer 引用结束';
    assert.equal(input.insertQuote(message, { label: 'hello…', title: 'a.md', detail: '第 2 行' }), true);
    assert.equal(captured.length, 1);
    assert.match(captured[0].id, /^dwe-quote-/);
    assert.equal(captured[0].uri, 'file:///C:/tmp/a.md');
    assert.equal(captured[0].comment, message);
    assert.equal(captured[0].pageTitle, 'a.md');
    assert.ok(captured[0].sidecarViewLink.startsWith('sidecar://agy-workspace-explorer/explorer/?file='));
    assert.equal(captured[0].selection, '第 2 行');
    assert.equal(captured[0].fallbackConversationId, 'conv-1');
    assert.equal(notices.at(-1).type, 'info');

    await input.insertComposerItems([{ path: 'C:\\tmp\\a b.md', name: 'a b.md' }], 'reference');
    assert.equal(captured.length, 2);
    assert.ok(captured[1].comment.includes('@"C:/tmp/a b.md"'));
    await input.insertComposerItems([{ path: 'C:\\tmp\\a.md', name: 'a.md' }], 'attachment');
    assert.equal(captured.length, 3);
    assert.equal(notices.at(-1).message, '已以路径引用形式添加到对话框');
    assert.equal(typeof removedListener, 'function');
  } finally {
    if (oldSidecar === undefined) delete globalThis.sidecar;
    else globalThis.sidecar = oldSidecar;
  }
});

test('MCP 服务协议与工具调用转发到 Sidecar', async () => {
  assert.deepEqual(TOOLS.map(tool => tool.name), ['explorer_open_path', 'explorer_preview_file', 'explorer_get_active_state']);
  assert.deepEqual(parseArgs(['--data-dir=foo', '--sidecar-info', 'x.json']), {
    dataDir: join(process.cwd(), 'foo'),
    sidecarInfoPath: join(process.cwd(), 'x.json'),
  });

  const init = await handleRpc({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } },
  });
  assert.equal(init.result.protocolVersion, '2025-06-18');
  assert.equal(init.result.serverInfo.name, 'agy-workspace-explorer');
  assert.ok(init.result.capabilities.tools);

  const listed = await handleRpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.equal(listed.result.tools.length, 3);
  const unknownMethod = await handleRpc({ jsonrpc: '2.0', id: 3, method: 'nope/nope' });
  assert.equal(unknownMethod.error.code, -32601);
  const unknownTool = await handleRpc({
    jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'not_a_tool', arguments: {} },
  });
  assert.equal(unknownTool.result.isError, true);

  const fixture = makeFixture();
  const { instance, cleanupFixture } = await startTestServer(fixture);
  try {
    const options = { dataDir: fixture.dataDir };
    const openResult = await handleRpc({
      jsonrpc: '2.0', id: 5, method: 'tools/call',
      params: { name: 'explorer_open_path', arguments: { path: fixture.mdPath, mode: 'float', line: 3 } },
    }, options);
    const openPayload = JSON.parse(openResult.result.content[0].text);
    assert.equal(openPayload.ok, true);
    assert.equal(openPayload.mode, 'float');
    assert.equal(openPayload.queued, true);

    const previewResult = await handleRpc({
      jsonrpc: '2.0', id: 6, method: 'tools/call',
      params: { name: 'explorer_preview_file', arguments: { path: fixture.mdPath } },
    }, options);
    const previewPayload = JSON.parse(previewResult.result.content[0].text);
    assert.equal(previewPayload.ok, true);
    assert.equal(previewPayload.mode, 'dock');

    const stateResult = await handleRpc({
      jsonrpc: '2.0', id: 7, method: 'tools/call',
      params: { name: 'explorer_get_active_state', arguments: {} },
    }, options);
    const statePayload = JSON.parse(stateResult.result.content[0].text);
    assert.equal(statePayload.ok, true);
    assert.ok('context' in statePayload);
    assert.ok(Array.isArray(statePayload.windows));
  } finally {
    await instance.close();
    cleanupFixture();
  }
});

test('PreviewSessionHub 短轮询、SSE 并发回收与 HTTP /poll 接口', async () => {
  const hub = new PreviewSessionHub({ heartbeatMs: 60_000, maxMainSseClients: 2 });
  function makeSse(clientId, role = 'main') {
    const req = { handlers: {}, on(event, cb) { this.handlers[event] = cb; } };
    const res = {
      chunks: [],
      writableEnded: false,
      writeHead() {},
      write(text) { this.chunks.push(String(text)); },
      end() { this.writableEnded = true; },
      on() {},
    };
    hub.subscribe(req, res, { clientId, role });
    return { req, res };
  }
  try {
    const c1 = makeSse('m1');
    const c2 = makeSse('m2');
    const c3 = makeSse('m3');
    const c4 = makeSse('m4');
    assert.equal(c1.res.writableEnded, true);
    assert.equal(c2.res.writableEnded, true);
    assert.equal(c3.res.writableEnded, false);
    assert.equal(c4.res.writableEnded, false);
    assert.equal(hub.clients.size, 2);

    hub.closeAll();

    const p0 = hub.poll({ clientId: 'poll-main-1', role: 'main', cursor: -1, visible: true });
    assert.equal(p0.ok, true);
    assert.equal(p0.events.length, 0);

    hub.publishState({
      fileKey: 'c:/a.md',
      path: 'C:\\a.md',
      name: 'a.md',
      state: { pdfPosition: { page: 3 } },
      previewMode: 'popout',
      sourceId: 'poll-main-1',
    });
    hub.publishState({
      fileKey: 'c:/b.md',
      path: 'C:\\b.md',
      name: 'b.md',
      state: { pdfPosition: { page: 7 } },
      previewMode: 'popout',
      sourceId: 'popout-9',
    });
    const cmdRes = hub.dispatchAgentCommand({ action: 'preview-file', path: 'C:\\b.md', mode: 'dock' });
    assert.equal(cmdRes.queued, false);
    assert.equal(cmdRes.delivered, 1);

    const p1 = hub.poll({ clientId: 'poll-main-1', role: 'main', cursor: p0.cursor, visible: true });
    assert.equal(p1.events.some(e => e.event === 'preview-state' && e.data.name === 'a.md'), false);
    assert.equal(p1.events.some(e => e.event === 'preview-state' && e.data.name === 'b.md'), true);
    assert.equal(p1.events.filter(e => e.event === 'agent-command').length, 1);

    const p2 = hub.poll({ clientId: 'poll-main-1', role: 'main', cursor: p1.cursor, visible: true });
    assert.equal(p2.events.length, 0);
  } finally {
    hub.closeAll();
  }

  const fixture = makeFixture();
  const { instance, base, cleanupFixture } = await startTestServer(fixture);
  try {
    const unauth = await fetch(base + '/api/agy.workspaceExplorer/poll');
    assert.equal(unauth.status, 401);

    const first = await fetch(base + '/api/agy.workspaceExplorer/poll?clientId=http-main&role=main&cursor=-1&visible=1', {
      headers: { 'x-sidecar-token': TOKEN },
    });
    assert.equal(first.status, 200);
    const firstBody = await first.json();
    assert.equal(firstBody.ok, true);

    await fetch(base + '/api/agy.workspaceExplorer/agent', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sidecar-token': TOKEN },
      body: JSON.stringify({ action: 'preview-file', path: fixture.mdPath, mode: 'dock' }),
    });

    const second = await fetch(base + `/api/agy.workspaceExplorer/poll?clientId=http-main&role=main&cursor=${firstBody.cursor}&visible=1`, {
      headers: { 'x-sidecar-token': TOKEN },
    });
    assert.equal(second.status, 200);
    const secondBody = await second.json();
    assert.equal(secondBody.events.some(item => item.event === 'agent-command' && item.data.path === fixture.mdPath), true);
  } finally {
    await instance.close();
    cleanupFixture();
  }

  const oldLocation = globalThis.location;
  const oldSearch = globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__;
  try {
    globalThis.location = { search: '' };
    globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__ = '?uri=' + encodeURIComponent('file:///C:/Users/Test/hello%20world.md') + '&mode=dock';
    const requested = getRequestedTarget();
    assert.equal(requested.path, 'C:\\Users\\Test\\hello world.md');
    assert.equal(requested.mode, 'dock');
  } finally {
    if (oldLocation === undefined) delete globalThis.location;
    else globalThis.location = oldLocation;
    if (oldSearch === undefined) delete globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__;
    else globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__ = oldSearch;
  }
});

test('Office viewer 响应头允许宿主跨源嵌入并兼容跨源 postMessage 握手', async () => {
  const fixture = makeFixture();
  const { instance, base, cleanupFixture } = await startTestServer(fixture);
  try {
    const viewerRes = await fetch(base + '/api/agy.workspaceExplorer/office?file=viewer');
    assert.equal(viewerRes.status, 200);
    const csp = viewerRes.headers.get('content-security-policy') || '';
    assert.equal(csp.includes('frame-ancestors'), false);
    assert.equal(csp.includes('plugin:'), true);
    assert.equal(csp.includes('http://127.0.0.1:*'), true);
    assert.equal(viewerRes.headers.get('cross-origin-resource-policy'), 'cross-origin');

    const clientRes = await fetch(base + '/api/agy.workspaceExplorer/office?file=client');
    assert.equal(clientRes.status, 200);
    const clientCode = await clientRes.text();
    assert.equal(clientCode.includes("parent.postMessage({ type: 'dwe-office-state', state }, location.origin)"), false);
    assert.equal(clientCode.includes('isSameOriginParent'), true);
  } finally {
    await instance.close();
    cleanupFixture();
  }
});
