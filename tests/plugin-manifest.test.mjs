import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('Sidecar UI 清单全量接管文件查看扩展名', () => {
  const manifest = JSON.parse(readFileSync(new URL('../sidecars/explorer/sidecar.json', import.meta.url), 'utf8'));
  const view = manifest.ui_config.views.find(item => item.entrypoint === 'SIDECAR_UI_ENTRYPOINT_AUX_PANE');
  assert.ok(view);
  assert.equal(manifest.ui_config.views.every(item => item.entrypoint === 'SIDECAR_UI_ENTRYPOINT_AUX_PANE'), true);
  assert.equal(manifest.ui_config.views.some(item => item.entrypoint === 'SIDECAR_UI_ENTRYPOINT_SIDEBAR'), false);
  const extensions = view.file_extensions;
  assert.equal(new Set(extensions).size, extensions.length);
  for (const ext of [
    '.docx', '.xlsx', '.xls', '.csv', '.pptx', '.pdf', '.md', '.html', '.htm',
    '.txt', '.json', '.yaml', '.js', '.ts', '.py', '.css', '.xml',
    '.png', '.jpg', '.jpeg', '.webp', '.svg', '.mp4', '.mp3', '.wav',
    '.zip', '.tar', '.gz', '.stl', '.gltf', '.ttf', '.srt', '.kicad_pcb', '.vcd',
  ]) {
    assert.equal(extensions.includes(ext), true, ext);
  }
});
