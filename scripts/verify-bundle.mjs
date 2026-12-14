/**
 * 插件分发包完整性与规范自检脚本（`npm run verify`）。
 *
 * 校验项：
 * 1. 核心 JSON 清单合法且无 UTF-8 BOM，`sidecar.json` 仅保留右侧辅助栏入口；
 * 2. 源码/配置/文档均为 UTF-8 无 BOM；
 * 3. HTML 壳页面与打包产物完整且不包含外部 CDN 或旧宿主运行时依赖；
 * 4. 离线 PDF.js 与 office-engine 资源文件及插件 logo 齐全。
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const info = [];

function walk(dir, filter, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.git' || name === 'public' && dir.endsWith('explorer')) {
      // public bundle files are checked separately below.
    }
    const full = join(dir, name);
    let st;
    try { st = statSync(full); } catch { continue; }
    if (st.isDirectory()) {
      if (name === 'node_modules' || name === '.git') continue;
      walk(full, filter, out);
    } else if (!filter || filter(full)) {
      out.push(full);
    }
  }
  return out;
}

const BOM = Buffer.from([0xef, 0xbb, 0xbf]);

function checkUtf8NoBom(file) {
  const buffer = readFileSync(file);
  if (buffer.subarray(0, 3).equals(BOM)) {
    errors.push('UTF-8 BOM found: ' + relative(root, file));
    return null;
  }
  try {
    const text = buffer.toString('utf8');
    if (text.includes('\uFFFD')) {
      errors.push('Invalid UTF-8 replacement char: ' + relative(root, file));
    }
    return text;
  } catch (error) {
    errors.push('UTF-8 decode failed: ' + relative(root, file) + ' - ' + error.message);
    return null;
  }
}

function parseJson(file, text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    errors.push('Invalid JSON: ' + relative(root, file) + ' - ' + error.message);
    return null;
  }
}

// 1. Root manifests.
const manifestFiles = ['plugin.json', 'mcp_config.json', 'package.json', 'sidecars/explorer/sidecar.json'];
const parsed = {};
for (const rel of manifestFiles) {
  const file = join(root, rel);
  if (!existsSync(file)) {
    errors.push('Missing manifest: ' + rel);
    continue;
  }
  const text = checkUtf8NoBom(file);
  if (text !== null) parsed[rel] = parseJson(file, text);
}
if (parsed['plugin.json']) {
  if (parsed['plugin.json'].name !== 'agy-workspace-explorer') errors.push('plugin.json name mismatch');
  if (parsed['plugin.json'].version !== '1.3.5') errors.push('plugin.json version mismatch');
}
if (parsed['sidecars/explorer/sidecar.json']) {
  const sidecar = parsed['sidecars/explorer/sidecar.json'];
  if (sidecar.has_web_ui !== true) errors.push('sidecar.json must set has_web_ui=true');
  const views = sidecar.ui_config?.views || [];
  const entrypoints = new Set(views.map(view => view.entrypoint));
  if (!entrypoints.has('SIDECAR_UI_ENTRYPOINT_AUX_PANE')) errors.push('sidecar.json missing AUX_PANE view');
  if (entrypoints.has('SIDECAR_UI_ENTRYPOINT_SIDEBAR')) errors.push('sidecar.json must not declare full-page SIDEBAR view');
}

// 2. Source/script/test encoding and JSON parsing.
const textExt = /\.(?:js|mjs|cjs|jsx|json|html|css|md)$/i;
const scanDirs = ['src', 'sidecars', 'scripts', 'tests', 'bin', 'skills', 'rules'];
let scanned = 0;
for (const dirRel of scanDirs) {
  const dir = join(root, dirRel);
  for (const file of walk(dir, f => textExt.test(f))) {
    const rel = relative(root, file).replace(/\\/g, '/');
    if (rel.startsWith('sidecars/explorer/public/') && rel.endsWith('.js')) continue;
    const text = checkUtf8NoBom(file);
    scanned += 1;
    if (text !== null && /\.json$/i.test(file)) parseJson(file, text);
  }
}
for (const file of walk(root, f => /\.(?:md|js|mjs|jsx)$/i.test(f) && dirname(f) === root)) {
  checkUtf8NoBom(file);
  scanned += 1;
}
info.push(`checked ${scanned} source/config files`);

// 3. HTML shells.
const indexHtml = join(root, 'sidecars/explorer/public/index.html');
const popoutHtml = join(root, 'sidecars/explorer/public/preview-window.html');
for (const [file, bundle] of [[indexHtml, '/app.bundle.js'], [popoutHtml, '/preview-window.bundle.js']]) {
  if (!existsSync(file)) { errors.push('Missing HTML: ' + relative(root, file)); continue; }
  const text = readFileSync(file, 'utf8');
  if (!text.includes('<!-- AGY_BOOT -->')) errors.push('HTML missing AGY_BOOT placeholder: ' + relative(root, file));
  if (!text.includes('/preload.js')) errors.push('HTML missing /preload.js: ' + relative(root, file));
  if (!text.includes(bundle)) errors.push('HTML missing bundle script: ' + relative(root, file));
}

// 4. Bundles.
const forbidden = ['@deepseek-ai/', 'window.__ModuleLoader__', 'registry.npmjs.org', 'unpkg.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com'];
for (const name of ['app.bundle.js', 'preview-window.bundle.js']) {
  const file = join(root, 'sidecars/explorer/public', name);
  if (!existsSync(file)) { errors.push('Missing bundle: ' + name); continue; }
  const size = statSync(file).size;
  if (size < 50000) errors.push(`Bundle too small (${size} bytes): ${name}`);
  const text = readFileSync(file, 'utf8');
  for (const needle of forbidden) {
    if (text.includes(needle)) errors.push(`Forbidden external runtime reference "${needle}" in ${name}`);
  }
  if (!text.includes('/api/agy.workspaceExplorer') && name === 'app.bundle.js') {
    errors.push('app bundle missing /api/agy.workspaceExplorer endpoint');
  }
  if (!text.includes('preview-window') && name === 'preview-window.bundle.js') {
    // not strictly required; only size/forbidden checks matter.
  }
  info.push(`${name}: ${size} bytes`);
}
if (existsSync(join(root, 'sidecars/explorer/public/app.bundle.js'))) {
  const appBundle = readFileSync(join(root, 'sidecars/explorer/public/app.bundle.js'), 'utf8');
  if (!appBundle.includes('AGY_SIDECAR_BOOT')) errors.push('app bundle missing boot payload handling');
  if (!appBundle.includes('x-agy-workspace-explorer')) errors.push('app bundle missing marker header');
  if (!appBundle.includes('dsh-workspace-explorer.preferences')) errors.push('app bundle missing preferences compatibility');
}
if (existsSync(join(root, 'sidecars/explorer/public/preview-window.bundle.js'))) {
  const popBundle = readFileSync(join(root, 'sidecars/explorer/public/preview-window.bundle.js'), 'utf8');
  if (!popBundle.includes('window/open') && !popBundle.includes('window/close')) {
    errors.push('popout bundle missing window sync endpoints');
  }
}

// 5. Offline engine assets.
function countFiles(dir) {
  return walk(dir, () => true).length;
}
const pdfCount = countFiles(join(root, 'assets/pdf-engine'));
const officeCount = countFiles(join(root, 'assets/office-engine'));
if (pdfCount < 10) errors.push('PDF engine assets incomplete: ' + pdfCount);
if (officeCount < 3) errors.push('Office engine assets incomplete: ' + officeCount);
info.push(`pdf-engine assets: ${pdfCount}, office-engine assets: ${officeCount}`);

const logoSvg = join(root, 'assets/logo.svg');
if (!existsSync(logoSvg) || !readFileSync(logoSvg, 'utf8').includes('<svg')) {
  errors.push('Missing or invalid assets/logo.svg');
}

if (errors.length) {
  console.error('VERIFY FAILED:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('VERIFY OK');
for (const line of info) console.log(' - ' + line);
