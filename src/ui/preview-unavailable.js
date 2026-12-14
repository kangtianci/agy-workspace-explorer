const h = react.createElement;

export function PreviewUnavailable({ standalone = false } = {}) {
  return h('p', { className: 'dwe-preview-hint dwe-preview-unavailable', role: 'status' },
    standalone ? '无法在此预览此文件，可返回文件管理器右击选择“使用本机程序运行”。'
      : '无法预览此文件，可在右键菜单选择“使用本机程序运行”');
}
