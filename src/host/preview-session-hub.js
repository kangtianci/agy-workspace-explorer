/**
 * 跨视图与跨窗口预览会话同步中心。
 *
 * 协调三类通道与事件：
 * 1. 主工作台短轮询（`poll`）：为避免宿主缓存多个 iframe 实例占用满 Chromium 单源 6 条 HTTP/1.1 并发连接，
 *    主工作台通过有界事件环形缓冲 + 游标增量拉取状态更新与 MCP/Agent 指令。
 * 2. 独立预览窗口 SSE（`subscribe`）：系统级独立浏览器窗口使用持久化 SSE 接收实时状态推送并保持心跳。
 * 3. 状态与窗口注册表：缓存各文件阅读/播放进度、已打开弹窗元数据及待消费的 Agent 指令队列。
 */

import { randomUUID } from 'node:crypto';

const MAX_CLIENTS = 64;             // 全局允许的最大并发 SSE 客户端数
const MAX_MAIN_SSE_CLIENTS = 2;     // 主工作台允许保留的最大并发 SSE 连接数（超出按 FIFO 回收）
const MAX_STATES = 128;             // 内存缓存的文件同步状态 LRU 上限
const MAX_WINDOWS = 32;             // 登记的独立预览窗口数量上限
const MAX_EVENTS = 256;             // 供增量轮询回放的环形事件日志容量
const POLL_CLIENT_TTL_MS = 15_000;  // 轮询客户端活跃超时阈值
const VISIBLE_CLIENT_TTL_MS = 5_000;// 判定主工作台处于可见态的最近心跳阈值
const HEARTBEAT_MS = 15_000;        // SSE 心跳保活间隔

/**
 * 维护预览状态、独立窗口与 Agent 指令分发的核心会话中心。
 */
export class PreviewSessionHub {
  constructor({
    heartbeatMs = HEARTBEAT_MS,
    maxMainSseClients = MAX_MAIN_SSE_CLIENTS,
    maxClients = MAX_CLIENTS,
  } = {}) {
    this.heartbeatMs = heartbeatMs;
    this.maxMainSseClients = maxMainSseClients;
    this.maxClients = maxClients;
    this.clients = new Map();
    this.states = new Map();
    this.windows = new Map();
    this.pendingCommands = [];
    this.lastContext = null;
    this._heartbeat = null;
    this.eventSeq = 0;
    this.eventLog = [];
    this.pollClients = new Map();
  }

  _ensureHeartbeat() {
    if (this._heartbeat || this.clients.size === 0) return;
    this._heartbeat = setInterval(() => {
      this.broadcastRaw('ping', { ts: Date.now() });
    }, this.heartbeatMs);
    this._heartbeat.unref?.();
  }

  _stopHeartbeatIfIdle() {
    if (this.clients.size === 0 && this._heartbeat) {
      clearInterval(this._heartbeat);
      this._heartbeat = null;
    }
  }

  /**
   * 为增量短轮询记录一条带递增序列号的不可变事件，并裁剪超出容量的旧记录。
   */
  _recordEvent(event, payload, meta = {}) {
    const entry = {
      seq: ++this.eventSeq,
      event,
      payload: payload && typeof payload === 'object' ? structuredClone(payload) : payload,
      ...meta,
    };
    this.eventLog.push(entry);
    while (this.eventLog.length > MAX_EVENTS) {
      this.eventLog.shift();
    }
    return entry;
  }

  /**
   * 主动断开并清理指定 SSE 客户端连接，释放底层响应流。
   */
  _evictSseClient(client) {
    if (!client) return;
    if (this.clients.get(client.id) === client) {
      this.clients.delete(client.id);
    }
    try {
      if (!client.res.writableEnded) client.res.end();
    } catch {}
  }

  /**
   * 清理超过活跃超时时间未上送心跳的轮询客户端记录。
   */
  _prunePollClients(now = Date.now()) {
    for (const [id, client] of this.pollClients) {
      if (!client || now - client.lastSeen > POLL_CLIENT_TTL_MS) {
        this.pollClients.delete(id);
      }
    }
  }

  /**
   * 注册并初始化一条 SSE 事件流；同 `clientId` 重连或超出并发上限时主动回收旧流。
   */
  subscribe(req, res, { clientId, fileKey = '', role = 'main', winId = '' } = {}) {
    const id = clientId || randomUUID();
    const existing = this.clients.get(id);
    if (existing) this._evictSseClient(existing);
    if (role === 'main') {
      const mainClients = [...this.clients.values()].filter(item => item.role === 'main');
      while (mainClients.length >= this.maxMainSseClients) {
        this._evictSseClient(mainClients.shift());
      }
    }
    while (this.clients.size >= this.maxClients) {
      const oldest = this.clients.values().next().value;
      if (!oldest) break;
      this._evictSseClient(oldest);
    }
    res.writeHead(200, {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-transform',
      connection: 'keep-alive',
      'x-accel-buffering': 'no',
    });
    res.write(': connected\n\n');
    const client = { id, res, fileKey, role, winId };
    this.clients.set(id, client);
    this._ensureHeartbeat();

    const helloPayload = {
      clientId: id,
      state: fileKey ? this.getState(fileKey) : null,
      states: this.listStates(),
      windows: this.listWindows(),
      context: this.lastContext,
    };
    this._sendTo(client, 'hello', helloPayload);

    if (role === 'main' && this.pendingCommands.length) {
      const commands = this.pendingCommands.splice(0);
      for (const command of commands) this._sendTo(client, 'agent-command', command);
    }

    const cleanup = () => {
      if (this.clients.get(id) !== client) return;
      this.clients.delete(id);
      if (role === 'popout' && winId) {
        this.windows.delete(winId);
        this._recordEvent('popout-closed', { winId }, { excludeWinId: winId });
        this.broadcast('popout-closed', { winId });
      }
      this._stopHeartbeatIfIdle();
    };
    req.on('close', cleanup);
    req.on('aborted', cleanup);
    res.on('close', cleanup);
    res.on('error', cleanup);
    return { id, cleanup };
  }

  /**
   * 向单个 SSE 客户端写入一条指定事件名与 JSON 载荷的消息帧。
   */
  _sendTo(client, event, payload) {
    try {
      if (client.res.writableEnded) return;
      client.res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
    } catch {
      this.clients.delete(client.id);
    }
  }

  broadcastRaw(event, payload) {
    for (const client of [...this.clients.values()]) {
      this._sendTo(client, event, payload);
    }
  }

  broadcast(event, payload, filter = null) {
    let delivered = 0;
    for (const client of [...this.clients.values()]) {
      if (filter && !filter(client)) continue;
      this._sendTo(client, event, payload);
      delivered += 1;
    }
    return delivered;
  }

  /**
   * 发布指定文件的最新预览进度，更新 LRU 状态表并同步通知订阅客户端与增量事件日志。
   */
  publishState({ fileKey, path = '', name = '', state = null, previewMode = '', sourceId = '' } = {}) {
    const key = String(fileKey || path || '').trim();
    if (!key) return null;
    const entry = {
      fileKey: key,
      path,
      name,
      state: state && typeof state === 'object' ? structuredClone(state) : null,
      previewMode,
      sourceId,
      updatedAt: Date.now(),
    };
    this.states.delete(key);
    this.states.set(key, entry);
    while (this.states.size > MAX_STATES) {
      this.states.delete(this.states.keys().next().value);
    }
    this._recordEvent('preview-state', entry, { fileKey: key, sourceId });
    this.broadcast('preview-state', entry, client => {
      if (client.sourceId === sourceId || client.id === sourceId) return false;
      if (!client.fileKey) return true;
      return client.fileKey === key;
    });
    return entry;
  }

  getState(fileKey) {
    return this.states.get(fileKey) ?? null;
  }

  listStates() {
    return [...this.states.values()];
  }

  /**
   * 登记新打开的独立预览窗口并广播弹窗开启事件。
   */
  registerWindow({ winId, fileKey = '', path = '', name = '', mode = 'app', pid = null, url = '' }) {
    const entry = {
      winId,
      fileKey,
      path,
      name,
      mode,
      pid,
      url,
      launchedAt: Date.now(),
    };
    this.windows.set(winId, entry);
    while (this.windows.size > MAX_WINDOWS) {
      this.windows.delete(this.windows.keys().next().value);
    }
    this._recordEvent('popout-opened', entry, { winId });
    this.broadcast('popout-opened', entry);
    return entry;
  }

  /**
   * 关闭指定独立预览窗口记录，并分别向主工作台与目标弹窗下发停靠/关闭事件。
   */
  closeWindow(winId, reason = 'docked') {
    const win = this.windows.get(winId);
    if (!win) return { ok: false, reason: 'not-found' };
    this.windows.delete(winId);
    this._recordEvent('popout-close', { winId, reason }, { winId, targetMain: true });
    this._recordEvent('popout-closed', { winId, reason }, { excludeWinId: winId });
    this.broadcast('popout-close', { winId, reason }, client => client.winId === winId || client.role === 'main');
    this.broadcast('popout-closed', { winId, reason }, client => client.winId !== winId);
    return { ok: true, win };
  }

  listWindows() {
    return [...this.windows.values()];
  }

  updateContext(context) {
    this.lastContext = context && typeof context === 'object' ? structuredClone(context) : null;
    this._recordEvent('context-update', this.lastContext);
    this.broadcast('context-update', this.lastContext);
    return this.lastContext;
  }

  /**
   * 无阻塞增量轮询入口。
   * - `cursor < 0`（首次建连或缺省）仅返回当前游标与最新快照，不重放历史日志；
   * - `cursor >= 0` 返回所有 `seq > cursor` 的增量事件；
   * - 待执行的 `agent-command` 优先投递给处于可见态的主客户端且单次消费即清空。
   */
  poll({ clientId = '', fileKey = '', role = 'main', winId = '', cursor = -1, visible = true } = {}) {
    const now = Date.now();
    const id = clientId || randomUUID();
    const hasCursor = cursor !== undefined && cursor !== null && cursor !== '';
    const numericCursor = hasCursor ? Number(cursor) : -1;
    const since = Number.isFinite(numericCursor) && numericCursor >= 0 ? numericCursor : null;
    const isVisible = visible !== false;
    this._prunePollClients(now);
    this.pollClients.set(id, { id, fileKey, role, winId, visible: isVisible, lastSeen: now });

    const events = [];
    if (since !== null) {
      for (const entry of this.eventLog) {
        if (entry.seq <= since) continue;
        if (entry.event === 'preview-state') {
          if (entry.sourceId && entry.sourceId === id) continue;
          if (fileKey && entry.fileKey !== fileKey) continue;
        } else if (entry.event === 'popout-close') {
          const allowed = role === 'main' || (winId && entry.winId === winId);
          if (!allowed) continue;
        } else if (entry.event === 'popout-closed') {
          if (winId && entry.excludeWinId === winId) continue;
        }
        events.push({ seq: entry.seq, event: entry.event, data: entry.payload });
      }
    }

    if (role === 'main' && this.pendingCommands.length) {
      const hasOtherVisibleMain =
        [...this.clients.values()].some(c => c.role === 'main' && c.id !== id) ||
        [...this.pollClients.values()].some(
          c => c.role === 'main' && c.id !== id && c.visible && now - c.lastSeen <= VISIBLE_CLIENT_TTL_MS,
        );
      if (isVisible || !hasOtherVisibleMain) {
        const commands = this.pendingCommands.splice(0);
        for (const cmd of commands) {
          events.push({ seq: this.eventSeq, event: 'agent-command', data: cmd });
        }
      }
    }

    return {
      ok: true,
      clientId: id,
      cursor: this.eventSeq,
      events,
      state: fileKey ? this.getState(fileKey) : null,
      states: this.listStates(),
      windows: this.listWindows(),
      context: this.lastContext,
    };
  }

  /**
   * 分发来自 MCP/Agent 的指令：若有活跃 SSE 主客户端则直推，否则入队等待轮询主客户端提取。
   */
  dispatchAgentCommand(command) {
    const payload = { id: randomUUID(), createdAt: Date.now(), ...command };
    const mainClients = [...this.clients.values()].filter(c => c.role === 'main');
    if (mainClients.length) {
      for (const client of mainClients) this._sendTo(client, 'agent-command', payload);
      return { ok: true, queued: false, delivered: mainClients.length, command: payload };
    }
    if (this.pendingCommands.length >= 32) this.pendingCommands.shift();
    this.pendingCommands.push(payload);
    this._prunePollClients();
    const activePollMains = [...this.pollClients.values()].filter(c => c.role === 'main').length;
    if (activePollMains > 0) {
      return { ok: true, queued: false, delivered: activePollMains, command: payload };
    }
    return { ok: true, queued: true, command: payload };
  }

  closeAll() {
    if (this._heartbeat) {
      clearInterval(this._heartbeat);
      this._heartbeat = null;
    }
    for (const client of this.clients.values()) {
      try { client.res.end(); } catch {}
    }
    this.clients.clear();
    this.pollClients.clear();
  }
}
