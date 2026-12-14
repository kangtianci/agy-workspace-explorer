import assert from 'node:assert/strict';
import test from 'node:test';
import { fileExtension, isNativeOpenFile, resolveDoubleClickAction } from '../src/ui/file-open-policy.js';

test('可执行与启动器文件识别为本机打开，文档与文本走预览', () => {
  for (const name of ['setup.exe', 'RUN.BAT', 'script.cmd', 'installer.msi', 'app.lnk', 'start.url', 'tool.vbs', 'Launcher.appimage']) {
    assert.equal(isNativeOpenFile(name), true, name);
  }
  for (const name of ['report5.pptx', '计划.docx', '预算.xlsx', '说明.txt', 'README.md', 'data.json', 'photo.png', 'archive.zip', '.gitignore', 'Makefile', 'noext']) {
    assert.equal(isNativeOpenFile(name), false, name);
  }
  assert.equal(fileExtension('C:\\tmp\\archive.tar.gz'), 'gz');
  assert.equal(fileExtension('.env'), '');
});

test('智能双击让可预览文件进入侧栏预览，可执行文件用本机程序打开', () => {
  assert.equal(resolveDoubleClickAction('smart', 'report5.pptx'), 'sidebar');
  assert.equal(resolveDoubleClickAction('smart', 'notes.txt'), 'sidebar');
  assert.equal(resolveDoubleClickAction('smart', 'README.md'), 'sidebar');
  assert.equal(resolveDoubleClickAction('smart', 'setup.exe'), 'native');
  assert.equal(resolveDoubleClickAction('smart', 'run.bat'), 'native');
  assert.equal(resolveDoubleClickAction(undefined, 'doc.docx'), 'sidebar');
  assert.equal(resolveDoubleClickAction('preview', 'setup.exe'), 'preview');
  assert.equal(resolveDoubleClickAction('native', 'notes.txt'), 'native');
});
