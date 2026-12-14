#!/usr/bin/env node
/**
 * Workspace Explorer 零依赖 stdio MCP 服务入口。
 *
 * 通过读取本地 Sidecar 发现文件定位运行中的 HTTP 服务端口与鉴权 Token，
 * 向 Antigravity Agent 暴露以下 3 个文件浏览与离线预览控制工具：
 * - `explorer_open_path`：定位文件/文件夹或按指定模式打开预览
 * - `explorer_preview_file`：直接使用内置离线预览器打开文件
 * - `explorer_get_active_state`：查询当前工作台路径、活动预览状态与独立窗口列表
 */

import { existsSync, readFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const VERSION = '1.3.5';
const SERVER_NAME = 'agy-workspace-explorer';

export const TOOLS = [
  {
    name: 'explorer_open_path',
    description: '在 Workspace Explorer 中定位并打开本地文件或文件夹（默认在文件列表中定位并预览，可指定 dock/float/maximized/native 模式）。',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '本地绝对路径（Windows 如 C:\\\\path\\\\file.pdf，macOS/Linux 如 /path/file.pdf）' },
        line: { type: 'integer', minimum: 1, description: '可选：滚动定位到文本预览的行号' },
        mode: {
          type: 'string',
          enum: ['reveal', 'dock', 'float', 'maximized', 'native'],
          description: '打开方式：reveal 定位并内联预览；dock 右侧栏预览；float 浮动小窗；maximized 最大化；native 使用系统默认程序打开',
        },
      },
      required: ['path'],
      additionalProperties: false,
    },
  },
  {
    name: 'explorer_preview_file',
    description: '使用 Workspace Explorer 的离线预览器打开本地文件（PDF/Office/Markdown/文本/图片/音视频/3D/压缩包等），默认停靠到右侧栏预览。',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '本地绝对路径' },
        line: { type: 'integer', minimum: 1, description: '可选：文本预览定位行号' },
        mode: {
          type: 'string',
          enum: ['dock', 'float', 'maximized'],
          description: '预览展示方式，默认 dock（右侧栏）',
        },
      },
      required: ['path'],
      additionalProperties: false,
    },
  },
  {
    name: 'explorer_get_active_state',
    description: '获取 Workspace Explorer 当前活动状态：工作区、活动标签路径、当前预览文件与模式、已打开预览、固定快捷预览和独立预览窗口。',
    inputSchema: {
      type: 'object',
      properties: {
        includeStates: { type: 'boolean', description: '是否包含各文件跨窗口同步状态' },
        includeWindows: { type: 'boolean', description: '是否包含独立预览窗口列表' },
      },
      additionalProperties: false,
    },
  },
];

/**
 * 解析命令行参数中的自定义数据目录（`--data-dir`）与 Sidecar 发现文件路径（`--sidecar-info`）。
 */
export function parseArgs(argv = process.argv.slice(2)) {
  let dataDir = '';
  let sidecarInfoPath = '';
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--data-dir=')) dataDir = arg.slice('--data-dir='.length);
    else if (arg === '--data-dir') dataDir = argv[++i] || '';
    else if (arg.startsWith('--sidecar-info=')) sidecarInfoPath = arg.slice('--sidecar-info='.length);
    else if (arg === '--sidecar-info') sidecarInfoPath = argv[++i] || '';
  }
  return { dataDir: dataDir ? resolve(dataDir) : '', sidecarInfoPath: sidecarInfoPath ? resolve(sidecarInfoPath) : '' };
}

/**
 * 按优先级构造 Sidecar 服务发现文件候选路径列表并去重。
 */
export function discoveryCandidates(options = {}) {
  const candidates = [];
  if (options.sidecarInfoPath) candidates.push(options.sidecarInfoPath);
  if (options.dataDir) candidates.push(join(options.dataDir, 'sidecar-info.json'));
  if (process.env.AGY_PLUGIN_DATA) candidates.push(join(process.env.AGY_PLUGIN_DATA, 'sidecar-info.json'));
  if (process.env.AGY_DATA_DIR) candidates.push(join(process.env.AGY_DATA_DIR, 'sidecar-info.json'));
  candidates.push(join(homedir(), '.gemini', 'antigravity', 'agy-workspace-explorer-sidecar.json'));
  candidates.push(join(tmpdir(), 'agy-workspace-explorer', 'sidecar-info.json'));
  return [...new Set(candidates.filter(Boolean))];
}

/**
 * 依次尝试候选发现文件，返回首个包含有效监听端口的 Sidecar 连接信息。
 */
export function discoverSidecar(options = {}) {
  for (const candidate of discoveryCandidates(options)) {
    if (!existsSync(candidate)) continue;
    try {
      const info = JSON.parse(readFileSync(candidate, 'utf8'));
      const port = Number(info?.port);
      if (Number.isInteger(port) && port > 0 && port < 65536) {
        return {
          host: info.host || '127.0.0.1',
          port,
          token: typeof info.token === 'string' ? info.token : '',
          version: info.version || '',
          pid: info.pid ?? null,
          path: candidate,
        };
      }
    } catch {}
  }
  return null;
}

/**
 * 向运行中的 Sidecar `/api/agy.workspaceExplorer/agent` 接口发送带超时的指令请求。
 */
async function callSidecar(agentBody, options = {}, timeoutMs = 6000) {
  const info = discoverSidecar(options);
  if (!info) {
    throw new Error('未找到 Workspace Explorer Sidecar 服务。请先在 Antigravity 中打开 Workspace Explorer 侧栏面板。');
  }
  const url = `http://${info.host}:${info.port}/api/agy.workspaceExplorer/agent`;
  const headers = { 'content-type': 'application/json' };
  if (info.token) headers['x-sidecar-token'] = info.token;
  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(agentBody),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    throw new Error(`无法连接 Workspace Explorer Sidecar（${info.host}:${info.port}）：${error?.message || error}`);
  }
  const text = await response.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch {}
  if (!response.ok) {
    throw new Error(`Workspace Explorer 服务返回 ${response.status}${body?.error ? '：' + body.error : ''}`);
  }
  return { info, body };
}

/**
 * 构造符合 MCP 协议格式的文本工具返回载荷。
 */
function toolResult(payload, { isError = false } = {}) {
  const text = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
  return { content: [{ type: 'text', text }], ...(isError ? { isError: true } : {}) };
}

/**
 * 分发并执行单个 MCP 工具调用，将网络或参数异常包装为 `isError: true` 结果。
 */
export async function executeTool(name, args = {}, options = {}) {
  if (name === 'explorer_open_path' || name === 'explorer_preview_file') {
    const targetPath = String(args?.path || '').trim();
    if (!targetPath) return toolResult('缺少必填参数 path', { isError: true });
    const isPreview = name === 'explorer_preview_file';
    const agentBody = {
      action: isPreview ? 'preview-file' : 'open-path',
      path: targetPath,
    };
    if (Number.isSafeInteger(args?.line) && args.line > 0) agentBody.line = args.line;
    if (args?.mode) agentBody.mode = args.mode;
    else if (isPreview) agentBody.mode = 'dock';
    try {
      const { info, body } = await callSidecar(agentBody, options);
      const queued = Boolean(body?.queued);
      return toolResult({
        ok: true,
        tool: name,
        path: targetPath,
        mode: agentBody.mode || 'reveal',
        queued,
        delivered: body?.delivered ?? 0,
        sidecar: { host: info.host, port: info.port, version: info.version || VERSION },
        message: queued ? '已排队，Workspace Explorer 侧栏界面打开后将自动执行。' : '已发送到 Workspace Explorer 侧栏。',
        command: body?.command,
      });
    } catch (error) {
      return toolResult(error?.message || String(error), { isError: true });
    }
  }
  if (name === 'explorer_get_active_state') {
    try {
      const { info, body } = await callSidecar({ action: 'context' }, options);
      const result = {
        ok: true,
        sidecar: { host: info.host, port: info.port, version: info.version || VERSION },
        context: body?.context ?? null,
        windows: Array.isArray(body?.windows) ? body.windows : [],
        stateCount: Array.isArray(body?.states) ? body.states.length : 0,
      };
      if (args?.includeStates) result.states = Array.isArray(body?.states) ? body.states : [];
      if (args?.includeWindows) result.windows = Array.isArray(body?.windows) ? body.windows : [];
      return toolResult(result);
    } catch (error) {
      return toolResult(error?.message || String(error), { isError: true });
    }
  }
  return toolResult(`未知工具：${name}`, { isError: true });
}

/**
 * 处理单条 JSON-RPC 2.0 MCP 请求/通知消息，支持批量数组调用与常见生命周期方法。
 */
export async function handleRpc(message, options = {}) {
  if (!message || typeof message !== 'object' || Array.isArray(message)) {
    return { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request' } };
  }
  const { id, method, params } = message;
  const isNotification = id === undefined || id === null && method?.startsWith('notifications/');
  if (method === 'notifications/initialized' || method === 'notifications/cancelled') return null;
  if (method === 'exit') return null;
  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: typeof params?.protocolVersion === 'string' ? params.protocolVersion : '2024-11-05',
        capabilities: { tools: {}, resources: {}, prompts: {} },
        serverInfo: { name: SERVER_NAME, version: VERSION },
        instructions: 'Workspace Explorer 本地文件浏览与离线预览服务。使用 explorer_open_path 或 explorer_preview_file 在 Antigravity 侧栏中打开本地文件。',
      },
    };
  }
  if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
  if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
  if (method === 'resources/list') return { jsonrpc: '2.0', id, result: { resources: [] } };
  if (method === 'prompts/list') return { jsonrpc: '2.0', id, result: { prompts: [] } };
  if (method === 'tools/call') {
    const name = params?.name;
    const args = params?.arguments && typeof params.arguments === 'object' ? params.arguments : {};
    if (!TOOLS.some(tool => tool.name === name)) {
      return {
        jsonrpc: '2.0',
        id,
        result: toolResult(`未知工具：${name}`, { isError: true }),
      };
    }
    try {
      const result = await executeTool(name, args, options);
      return { jsonrpc: '2.0', id, result };
    } catch (error) {
      return { jsonrpc: '2.0', id, result: toolResult(error?.message || String(error), { isError: true }) };
    }
  }
  if (isNotification) return null;
  return { jsonrpc: '2.0', id: id ?? null, error: { code: -32601, message: `Method not found: ${method}` } };
}

/**
 * 启动基于标准输入输出（按行分隔 JSON-RPC）的 MCP stdio 事件循环。
 */
export function runStdioServer(options = {}) {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  const write = value => {
    if (value === null || value === undefined) return;
    process.stdout.write(JSON.stringify(value) + '\n');
  };
  rl.on('line', async line => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let message;
    try {
      message = JSON.parse(trimmed);
    } catch {
      write({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
      return;
    }
    if (Array.isArray(message)) {
      const responses = [];
      for (const item of message) {
        const response = await handleRpc(item, options);
        if (response) responses.push(response);
      }
      if (responses.length) makeWrite(write, responses);
      return;
    }
    try {
      const response = await handleRpc(message, options);
      if (response) write(response);
      if (message?.method === 'exit') rl.close();
    } catch (error) {
      write({ jsonrpc: '2.0', id: message?.id ?? null, error: { code: -32603, message: error?.message || 'Internal error' } });
    }
  });
  rl.on('close', () => process.exit(0));
}

function makeWrite(write, responses) {
  for (const response of responses) write(response);
}

const isMain = process.argv[1] && resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase();
if (isMain) {
  const options = parseArgs();
  runStdioServer(options);
}
