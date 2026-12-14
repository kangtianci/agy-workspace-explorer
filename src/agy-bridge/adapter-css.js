/**
 * Antigravity Sidecar 主题变量与工作台布局适配样式表。
 *
 * 将宿主注入的 `--background` / `--surface` / `--foreground` 等 CSS 变量映射至上游组件使用的
 * `--dsw-alias-*` 令牌，并定义右侧辅助栏工作台、预览四态容器、独立弹窗顶栏及禁用动效样式。
 */

export const adapterCss = `
:root {
  color-scheme: light dark;
}
html, body, #root {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
body {
  --dsw-alias-bg-base: var(--background, #fafafa);
  --dsw-alias-bg-layer-1: var(--surface, #ffffff);
  --dsw-alias-label-primary: var(--foreground, #212529);
  --dsw-alias-label-secondary: color-mix(in srgb, var(--foreground, #212529) 72%, transparent);
  --dsw-alias-label-tertiary: color-mix(in srgb, var(--foreground, #212529) 54%, transparent);
  --dsw-alias-border-l1: color-mix(in srgb, var(--foreground, #212529) 6%, transparent);
  --dsw-alias-border-l2: color-mix(in srgb, var(--foreground, #212529) 10%, transparent);
  --dsw-alias-border-l3: color-mix(in srgb, var(--foreground, #212529) 15%, transparent);
  --dsw-alias-border-l4: color-mix(in srgb, var(--foreground, #212529) 22%, transparent);
  --dsw-alias-button-info-fill: #4176E6;
  --dsw-alias-button-info-hover: #5686FE;
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--foreground, #212529) 7%, transparent);
  --dsw-alias-interactive-bg-active: color-mix(in srgb, var(--foreground, #212529) 11%, transparent);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
body[data-ds-dark-theme] {
  --dsw-alias-bg-base: var(--background, #151517);
  --dsw-alias-bg-layer-1: var(--surface, #1e1e21);
  --dsw-alias-label-primary: var(--foreground, #eeeeec);
  --dsw-alias-label-secondary: color-mix(in srgb, var(--foreground, #eeeeec) 72%, transparent);
  --dsw-alias-label-tertiary: color-mix(in srgb, var(--foreground, #eeeeec) 52%, transparent);
  --dsw-alias-border-l1: color-mix(in srgb, var(--foreground, #eeeeec) 7%, transparent);
  --dsw-alias-border-l2: color-mix(in srgb, var(--foreground, #eeeeec) 11%, transparent);
  --dsw-alias-border-l3: color-mix(in srgb, var(--foreground, #eeeeec) 17%, transparent);
  --dsw-alias-border-l4: color-mix(in srgb, var(--foreground, #eeeeec) 25%, transparent);
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--foreground, #eeeeec) 9%, transparent);
  --dsw-alias-interactive-bg-active: color-mix(in srgb, var(--foreground, #eeeeec) 14%, transparent);
}
.agy-we-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  min-height: 0;
  min-width: 0;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", Roboto, sans-serif;
  font-size: 13px;
}
.agy-we-topbar {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
}
.agy-we-brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  white-space: nowrap;
  flex: none;
}
.agy-we-brand img { width: 20px; height: 20px; }
.agy-we-workspace {
  min-width: 90px;
  max-width: 240px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  padding: 0 6px;
  font: inherit;
}
.agy-we-tabs {
  display: flex;
  align-items: center;
  gap: 3px;
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.agy-we-tab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  max-width: 180px;
  padding: 0 6px 0 9px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  cursor: default;
  white-space: nowrap;
}
.agy-we-tab[data-active] {
  background: var(--dsw-alias-interactive-bg-active);
  border-color: var(--dsw-alias-border-l3);
}
.agy-we-tab-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.agy-we-tab-close {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  display: inline-grid;
  place-items: center;
  border: 0;
  background: transparent;
  color: inherit;
  opacity: .62;
  cursor: default;
}
.agy-we-tab-close:hover { opacity: 1; background: var(--dsw-alias-interactive-bg-hover); }
.agy-we-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.agy-we-btn {
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
  cursor: default;
  white-space: nowrap;
}
.agy-we-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.agy-we-btn[data-active] { background: var(--dsw-alias-interactive-bg-active); border-color: var(--dsw-alias-border-l4); }
.agy-we-btn[disabled] { opacity: .45; }
.agy-we-main {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  position: relative;
}
.agy-we-pane {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.agy-we-pane[hidden] { display: none !important; }
.agy-we-pane[data-rightbar-col] { position: relative; }
.agy-we-split-divider {
  flex: none;
  width: 5px;
  cursor: col-resize;
  background: transparent;
  position: relative;
}
.agy-we-split-divider::after {
  content: "";
  position: absolute;
  inset: 0 2px;
  background: var(--dsw-alias-border-l3);
}
.agy-we-dock {
  display: flex;
  flex-direction: column;
  flex: none;
  width: var(--agy-we-dock-width, 42%);
  min-width: 280px;
  max-width: 72%;
  min-height: 0;
  border-left: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  position: relative;
  overflow: hidden;
}
.agy-we-dock > .dwe { height: auto; flex: 1 1 auto; min-height: 0; }
.agy-we-dock-header {
  display: flex;
  flex: none;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
}
.agy-we-dock-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.agy-we-empty-dock {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: var(--dsw-alias-label-tertiary);
  text-align: center;
}
.agy-we-float {
  position: fixed;
  z-index: 70;
  display: flex;
  flex-direction: column;
  min-width: 320px;
  min-height: 240px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l4);
  background: var(--dsw-alias-bg-base);
  box-shadow: 0 12px 42px rgb(0 0 0 / 28%);
}
.agy-we-float-header, .agy-we-max-header, .agy-we-popout-header {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  user-select: none;
  cursor: move;
  min-width: 0;
}
.agy-we-popout-header { cursor: default; }
.agy-we-float-title, .agy-we-max-title, .agy-we-popout-title {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}
.agy-we-float-body, .agy-we-max-body {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}
.agy-we-float-body > .dwe-preview-anchor,
.agy-we-max-body > .dwe-preview-anchor {
  display: block;
  flex: 1 1 auto;
  height: auto;
  min-height: 0;
  position: relative;
  overflow: hidden;
}
.agy-we-float-resize {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 16px;
  height: 16px;
  cursor: nwse-resize;
  z-index: 5;
}
.agy-we-float-resize::after {
  content: "";
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--dsw-alias-label-tertiary);
  border-bottom: 2px solid var(--dsw-alias-label-tertiary);
  border-radius: 0 0 2px 0;
}
.agy-we-max {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base);
}
.agy-we-rail {
  display: flex;
  flex: none;
  flex-direction: row;
  gap: 4px;
  padding: 4px 8px;
  border-top: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
  overflow-x: auto;
  scrollbar-width: none;
  align-items: center;
}
.agy-we-rail-label {
  flex: none;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  padding-inline: 2px;
}
.agy-we-rail-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 6px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
  cursor: default;
  white-space: nowrap;
  max-width: 180px;
}
.agy-we-rail-item[data-active] { border-color: var(--dsw-alias-button-info-fill); }
.agy-we-rail-item span { overflow: hidden; text-overflow: ellipsis; }
.agy-we-rail-close {
  border: 0;
  background: transparent;
  color: inherit;
  opacity: .6;
  padding: 0 2px;
  cursor: default;
}
.agy-we-settings {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(440px, 92%);
  z-index: 60;
  background: var(--dsw-alias-bg-base);
  border-left: 1px solid var(--dsw-alias-border-l3);
  box-shadow: -10px 0 32px rgb(0 0 0 / 20%);
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.agy-we-settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  font-weight: 600;
  flex: none;
}
.agy-we-settings-body {
  flex: 1 1 auto;
  overflow: auto;
  padding: 10px;
  min-height: 0;
}
.agy-we-toast {
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  z-index: 120;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: 8px;
  padding: 7px 14px;
  box-shadow: 0 6px 24px rgb(0 0 0 / 24%);
  font-size: 12px;
  max-width: 80vw;
  pointer-events: none;
}
.agy-we-status-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
  flex: none;
}
.agy-we-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
}
.agy-we-status-dot[data-state="open"] { background: #35b36b; }
.agy-we-status-dot[data-state="error"] { background: #e05252; }
.agy-we-popout-body {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
.agy-we-popout-body > .dwe {
  height: 100%;
  flex: 1 1 auto;
}
.agy-we-popout-body > .dwe-preview-surface { flex: 1 1 auto; height: 100%; }
.agy-we-loading {
  display: grid;
  place-items: center;
  height: 100%;
  color: var(--dsw-alias-label-tertiary);
}
.dwe-parked-preview-surfaces {
  position: fixed !important;
  left: -10000px !important;
  top: 0 !important;
  width: var(--dwe-parked-width, 600px) !important;
  height: var(--dwe-parked-height, 480px) !important;
  overflow: hidden !important;
  pointer-events: none !important;
  visibility: hidden;
}
`;
