/**
 * 系统级独立预览窗口前端入口（打包目标：`sidecars/explorer/public/preview-window.bundle.js`）。
 *
 * 初始化持久化基线与暗色主题适配后，按需加载并挂载 `PopoutApp`。
 */

import { bootstrapState, applyThemeFromDocument } from './host-adapter.js';

async function start() {
  try { await bootstrapState(); } catch {}
  applyThemeFromDocument();
  try {
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyThemeFromDocument());
  } catch {}
  const { mountPopout } = await import('./popout-client.jsx');
  const rootEl = document.getElementById('root');
  if (rootEl) mountPopout(rootEl);
}

void start();
