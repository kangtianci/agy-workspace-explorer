/**
 * Sidecar 本地状态持久化存储。
 *
 * 负责将工作台布局（`workbench`）、客户端本地键值快照（`kv`）及兼容旧版字段
 * 通过「写临时文件 + renameSync 原子替换」方式保存到 `explorer-state.json`，避免崩溃写坏状态。
 */

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

/**
 * 按环境变量优先级解析持久化数据目录，缺省回退至系统临时目录。
 */
export function resolveDataDir(customDir) {
  if (customDir) return customDir;
  if (process.env.ANTIGRAVITY_EXECUTABLE_DATA_DIR) return process.env.ANTIGRAVITY_EXECUTABLE_DATA_DIR;
  if (process.env.SIDECAR_DATA_DIR) return process.env.SIDECAR_DATA_DIR;
  if (process.env.AGY_DATA_DIR) return process.env.AGY_DATA_DIR;
  return join(tmpdir(), 'agy-workspace-explorer');
}

/**
 * 封装 `explorer-state.json` 的内存读取、按键更新、批量补丁与原子写盘操作。
 */
export class StateStore {
  constructor({ dataDir, filePath } = {}) {
    this.dataDir = resolveDataDir(dataDir);
    this.filePath = filePath || join(this.dataDir, 'explorer-state.json');
    this.state = {};
    this.writeQueue = Promise.resolve();
    this.load();
  }

  load() {
    try {
      if (existsSync(this.filePath)) {
        const parsed = JSON.parse(readFileSync(this.filePath, 'utf8'));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          this.state = parsed;
        }
      }
    } catch {
      this.state = {};
    }
    return this.state;
  }

  getAll() {
    return structuredClone(this.state);
  }

  get(key) {
    if (key === undefined) return this.getAll();
    return structuredClone(this.state[key]);
  }

  persistSync() {
    mkdirSync(dirname(this.filePath), { recursive: true });
    const tmp = `${this.filePath}.${process.pid}.${Date.now()}.tmp`;
    writeFileSync(tmp, JSON.stringify(this.state, null, 2), 'utf8');
    renameSync(tmp, this.filePath);
  }

  set(key, value) {
    if (typeof key !== 'string' || !key.trim() || key.length > 128) {
      throw new Error('无效的状态键名');
    }
    if (value === undefined) delete this.state[key];
    else this.state[key] = structuredClone(value);
    this.persistSync();
    return this.get(key);
  }

  patch(values) {
    if (!values || typeof values !== 'object' || Array.isArray(values)) {
      throw new Error('无效的状态补丁');
    }
    for (const [key, value] of Object.entries(values)) {
      if (typeof key !== 'string' || !key.trim() || key.length > 128) continue;
      if (value === undefined) delete this.state[key];
      else this.state[key] = structuredClone(value);
    }
    this.persistSync();
    return this.getAll();
  }

  flush() {
    return this.writeQueue;
  }
}
