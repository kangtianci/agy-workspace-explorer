/**
 * Antigravity Sidecar 主工作台前端入口（打包目标：`sidecars/explorer/public/app.bundle.js`）。
 *
 * 初始化顺序：获取宿主工作区路径 → 从 `/state` 拉取持久化状态 → 安装主题与存储桥接 → 挂载 Workbench。
 */

import { bootstrapState, getWorkspacePaths, setupHostBridge } from './host-adapter.js';

async function start() {
  let initialWorkspaces = [];
  try { initialWorkspaces = await getWorkspacePaths(); } catch {}
  try { await bootstrapState(); } catch {}
  setupHostBridge();
  const { mountWorkbench } = await import('./workbench.jsx');
  const rootEl = document.getElementById('root');
  if (rootEl) mountWorkbench(rootEl, { initialWorkspaces });
}

void start();
