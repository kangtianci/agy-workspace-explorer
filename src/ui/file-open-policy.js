// 双击文件时的打开策略：可预览的文档/文本等进入预览，可执行文件交给本机程序启动。

export const nativeOpenExtensions = new Set([
  // Windows 可执行程序、安装包、快捷方式与系统脚本
  'exe', 'com', 'bat', 'cmd', 'msi', 'msp', 'scr', 'pif', 'cpl', 'lnk', 'url', 'reg', 'hta',
  'vbs', 'vbe', 'jse', 'wsf', 'wsh', 'msc', 'appref-ms',
  // macOS / Linux 启动器
  'command', 'workflow', 'action', 'app', 'desktop', 'appimage',
]);

export function fileExtension(name) {
  const base = String(name ?? '').split(/[\\/]/).pop() ?? '';
  const dot = base.lastIndexOf('.');
  if (dot <= 0 || dot === base.length - 1) return '';
  return base.slice(dot + 1).toLowerCase();
}

export function isNativeOpenFile(name) {
  return nativeOpenExtensions.has(fileExtension(name));
}

// smart：可预览文件用右侧栏预览，可执行文件用本机程序打开。
export function resolveDoubleClickAction(action, name) {
  if (action === 'smart' || !action) return isNativeOpenFile(name) ? 'native' : 'sidebar';
  return action;
}
