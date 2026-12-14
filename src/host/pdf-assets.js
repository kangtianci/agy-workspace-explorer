/**
 * 离线 PDF.js 引擎静态资源分发器。
 *
 * 仅放行严格匹配白名单正则的 `build/`、`cmaps/`、`standard_fonts/`、`wasm/` 资源，
 * 并附带 MIME 类型、`nosniff` 与同源资源策略响应头。
 */

import { readFile } from 'node:fs/promises';
import { pdfAssetsPath } from '../document-types.js';

const bundledAssets = new URL('../../assets/pdf-engine/', import.meta.url);
const assetName = /^(?:build\/pdf(?:\.worker)?\.min\.mjs|cmaps\/[\w.-]+\.bcmap|standard_fonts\/[\w.-]+\.(?:pfb|ttf)|wasm\/[\w.-]+\.(?:wasm|js))$/;

/**
 * 读取并返回单个经过路径白名单校验的 PDF.js 离线资源。
 */
export async function handlePdfAssetRequest(request) {
  const file = new URL(request.url, 'http://127.0.0.1').searchParams.get('file');
  if (!file || !assetName.test(file)) return new Response(null, { status: 404 });
  try {
    const data = await readFile(new URL(file, bundledAssets));
    const contentType = file.endsWith('.wasm') ? 'application/wasm'
      : /\.m?js$/.test(file) ? 'text/javascript' : 'application/octet-stream';
    return new Response(data, { headers: {
      'content-type': contentType, 'x-content-type-options': 'nosniff', 'cache-control': 'private, max-age=3600',
      'cross-origin-resource-policy': 'same-origin',
    } });
  } catch {
    return new Response(null, { status: 404 });
  }
}

export function registerPdfAssets(ctx) {
  ctx.connection.fetch.register({
    path: pdfAssetsPath,
    methods: ['GET'],
    requestBody: 'buffered',
    async fetch(request) {
      return handlePdfAssetRequest(request);
    },
  });
}
