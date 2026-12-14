/**
 * Antigravity 插件前端打包脚本。
 *
 * 执行流程：
 * 1. 先调用 `make-interface-icons.mjs` 将 `assets/interface-icons/*.svg` 生成界面图标模块；
 * 2. 使用 esbuild 将 `boot.js` 与 `popout-boot.js` 分别打包为浏览器可直接加载的 IIFE bundle
 *    （输出至 `sidecars/explorer/public/`，注入 react/react-dom 与基础原语垫片）。
 */

import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outdir = resolve(root, 'sidecars', 'explorer', 'public');

execFileSync(process.execPath, [resolve(root, 'scripts', 'make-interface-icons.mjs')], {
  cwd: root,
  stdio: 'inherit',
});

const inject = resolve(root, 'src', 'agy-bridge', 'inject-globals.js');

const result = await build({
  absWorkingDir: root,
  entryPoints: {
    'app.bundle': 'src/agy-bridge/boot.js',
    'preview-window.bundle': 'src/agy-bridge/popout-boot.js',
  },
  outdir,
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome110'],
  inject: [inject],
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  minify: false,
  sourcemap: false,
  legalComments: 'none',
  logLevel: 'info',
});

if (result.errors.length) {
  console.error(result.errors);
  process.exit(1);
}

for (const name of ['app.bundle.js', 'preview-window.bundle.js']) {
  const file = resolve(outdir, name);
  const info = statSync(file);
  console.log(`[build-agy] ${name}: ${info.size} bytes`);
}
console.log('[build-agy] done');
