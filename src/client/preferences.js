import { extensions } from '../extensions/index.js';
import { fileManagerLabel } from '../ui/platform.js';
import { previewFloatBlurPercent } from './preview-float-size.js';

const preferenceKey = 'dsh-workspace-explorer.preferences';

export const tabScopes = {
  global: '完全独立',
  workspace: '按工作区切换',
  session: '按会话切换',
};

export const buttonDisplays = {
  expanded: '常态展开',
  auto: '自动折叠',
  collapsed: '常态折叠',
};

export const conversationFileViews = {
  split: '定位文件并在底部预览',
  full: '在右侧栏阅读',
  window: '使用小窗打开',
  maximized: '最大化预览',
};

export const fileDoubleClickActions = {
  smart: '智能打开（文档等可预览文件预览，可执行文件用本机程序打开）',
  preview: '使用小窗打开',
  sidebar: '使用右侧栏打开',
  fullscreen: '最大化预览',
  shortcut: '添加到侧列快捷键',
  reveal: '在' + fileManagerLabel + '中显示',
  native: '始终使用本机程序打开',
};

export const inlinePreviewActions = {
  window: '小窗打开',
  sidebar: '侧栏打开',
  maximized: '最大化预览',
};

const browseFileOpenSettings = {
  conversationFileView: 'split', fileDoubleClick: 'smart', inlinePreviewAction: 'window', newTabPreviewOpen: true,
};

export const fileOpenPresets = [
  {
    label: '浏览后细看',
    description: '点会话文件定位到目录，双击列表文件智能预览（可执行文件用本机程序打开）。',
    settings: browseFileOpenSettings,
  },
  {
    label: '会话旁阅读',
    description: '点会话文件或双击列表文件，都在右侧栏阅读。',
    settings: { conversationFileView: 'full', fileDoubleClick: 'sidebar', inlinePreviewAction: 'sidebar', newTabPreviewOpen: true },
  },
  {
    label: '窗口阅读',
    description: '点会话文件或双击列表文件，都用小窗打开。',
    settings: { conversationFileView: 'window', fileDoubleClick: 'preview', inlinePreviewAction: 'window', newTabPreviewOpen: false },
  },
  {
    label: '全屏阅读',
    description: '点会话文件或双击列表文件，都直接最大化预览。',
    settings: { conversationFileView: 'maximized', fileDoubleClick: 'fullscreen', inlinePreviewAction: 'maximized', newTabPreviewOpen: true },
  },
];

export function matchingFileOpenPreset(state) {
  return fileOpenPresets.find(({ settings }) => Object.entries(settings).every(([key, value]) => state[key] === value));
}

export const quickFloatMinimizeActions = {
  anywhere: '任意区域三击',
  composer: '对话框双击',
  none: '无',
};

export const gestureDirections = [
  ['left', '向左'],
  ['right', '向右'],
  ['up', '向上'],
  ['down', '向下'],
];

export const gestureActions = {
  back: '后退',
  forward: '前进',
  up: '返回上一级',
  none: '无',
};

const preferencesVersion = 2;
const defaultGestures = { left: 'back', right: 'forward', up: 'up', down: 'none' };

function normalize(value) {
  const legacy = !Number.isInteger(value?.preferencesVersion) || value.preferencesVersion < preferencesVersion;
  const rawDoubleClick = Object.hasOwn(fileDoubleClickActions, value?.fileDoubleClick) ? value.fileDoubleClick : undefined;
  // v1 曾把默认的 native 自动写入存储；升级后迁移到 smart，显式保存的 native 保留。
  const savedDoubleClick = legacy && rawDoubleClick === 'native' ? 'smart' : rawDoubleClick;
  const fileDoubleClick = savedDoubleClick ?? browseFileOpenSettings.fileDoubleClick;
  const oldInlineAction = rawDoubleClick === undefined ? browseFileOpenSettings.inlinePreviewAction
    : rawDoubleClick === 'preview' ? 'window' : rawDoubleClick === 'fullscreen' ? 'maximized' : 'sidebar';
  const previewFloatPercent = Number(value?.previewFloatPercent);
  return {
    preferencesVersion,
    tabScope: Object.hasOwn(tabScopes, value?.tabScope) ? value.tabScope : 'global',
    conversationFileView: Object.hasOwn(conversationFileViews, value?.conversationFileView) ? value.conversationFileView : 'split',
    previewFloatPercent: Number.isInteger(previewFloatPercent) && previewFloatPercent >= 10 && previewFloatPercent <= 100
      ? previewFloatPercent : previewFloatBlurPercent,
    fileDoubleClick,
    inlinePreviewAction: Object.hasOwn(inlinePreviewActions, value?.inlinePreviewAction)
      ? value.inlinePreviewAction : oldInlineAction,
    quickFloatMinimize: Object.hasOwn(quickFloatMinimizeActions, value?.quickFloatMinimize) ? value.quickFloatMinimize : 'composer',
    motionEnabled: value?.motionEnabled !== false,
    initialSidebarPercent: Number.isInteger(Number(value?.initialSidebarPercent)) && Number(value.initialSidebarPercent) >= 15 && Number(value.initialSidebarPercent) <= 80
      ? Number(value.initialSidebarPercent) : 30,
    newTabPreviewOpen: value?.newTabPreviewOpen !== false,
    workspaceTabsAutoCollapse: value?.workspaceTabsAutoCollapse !== false,
    favoritesDisplay: Object.hasOwn(buttonDisplays, value?.favoritesDisplay) ? value.favoritesDisplay : 'auto',
    workspaceButtonDisplay: Object.hasOwn(buttonDisplays, value?.workspaceButtonDisplay) ? value.workspaceButtonDisplay : 'auto',
    gesturesEnabled: value?.gesturesEnabled !== false,
    extensions: Object.freeze(Object.fromEntries(Object.entries(value?.extensions ?? {}).filter(
      ([id, option]) => /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id) && (typeof option === 'boolean' || typeof option === 'string'),
    ))),
    gestures: Object.fromEntries(gestureDirections.map(([direction]) => {
      const action = value?.gestures?.[direction];
      return [direction, Object.hasOwn(gestureActions, action) ? action : defaultGestures[direction]];
    })),
  };
}

function decode(raw) {
  try { return normalize(JSON.parse(raw)); }
  catch { return normalize(null); }
}

export function createPreferences(registry = extensions) {
  let raw;
  try { raw = localStorage.getItem(preferenceKey); } catch { /* Storage may be unavailable. */ }
  let value = decode(raw);
  const listeners = new Set();

  function replace(next) {
    value = next;
    for (const listener of listeners) listener();
  }

  function update(patch) {
    const next = normalize({ ...value, ...patch });
    try { localStorage.setItem(preferenceKey, JSON.stringify(next)); }
    catch { /* Keep the choice for this window. */ }
    replace(next);
  }

  return {
    registry,
    get: () => value,
    subscribe(listener) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    update,
    setExtension(id, option) {
      if (!registry.accepts(id, option)) return false;
      update({ extensions: { ...value.extensions, [id]: option } });
      return true;
    },
    onStorage(event) {
      if (event.storageArea === localStorage && event.key === preferenceKey) replace(decode(event.newValue));
    },
  };
}
