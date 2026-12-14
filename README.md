# Workspace Explorer for Google Antigravity

将 `tm5452/dsh-workspace-explorer` v1.3.5 移植到 Google Antigravity 的跨平台本地资源管理器与离线预览插件。支持 Windows、macOS 和 Linux，提供多标签/分屏文件浏览、内置离线 PDF/Office/Markdown/媒体/3D/压缩包预览、侧栏/小窗/最大化/系统级独立预览窗口、划词引用到对话以及配套 MCP 工具。

## 安装

### 方式一：通过 Git 克隆或手动放入 Antigravity 全局插件目录

可直接克隆本仓库至全局插件目录：

```powershell
# Windows (PowerShell)
git clone https://github.com/kangtianci/agy-workspace-explorer.git "$env:USERPROFILE\.gemini\config\plugins\agy-workspace-explorer"
```

```bash
# macOS / Linux
git clone https://github.com/kangtianci/agy-workspace-explorer.git ~/.gemini/config/plugins/agy-workspace-explorer
```

或手动下载后将整个插件目录复制到上述路径，确保包含 `plugin.json`、`mcp_config.json`、`sidecars/explorer/`（及其 `public/` 中的打包产物）、`assets/`、`src/`、`bin/`、`skills/`、`rules/`。运行时不需要 `node_modules/`（`bin/mcp-server.mjs` 与所有 Sidecar 服务均为零依赖 ESM，前端已打包到 `sidecars/explorer/public/`）。

### 方式二：在本仓库工作区内使用/开发

```powershell
cd agy-workspace-explorer-port
npm install --registry=https://registry.npmmirror.com --no-audit --no-fund
npm run build
npm run verify
npm test
```

`npm run build` 会重新生成界面 SVG 图标资源，并用 esbuild 打包：

- `sidecars/explorer/public/app.bundle.js`（侧栏/全页工作台）
- `sidecars/explorer/public/preview-window.bundle.js`（独立预览窗口）

## 架构说明

- `plugin.json`：插件元数据、图标与建议提示词。
- `sidecars/explorer/sidecar.json`：Sidecar Web UI 声明，仅注册 `SIDECAR_UI_ENTRYPOINT_AUX_PANE`（`/`，右侧辅助栏主工作台）并声明可预览的 `file_extensions`。
- `sidecars/explorer/server.mjs`：零依赖 Node HTTP 服务，绑定 `127.0.0.1:ANTIGRAVITY_SIDECAR_WEB_PORT`，提供：
  - 静态页面、`/preload.js`、打包脚本与 logo
  - `/api/agy.workspaceExplorer`（兼容旧 `/api/dsh.workspaceExplorer` 前缀）：本机文件列表、定位、读写/文本窗口、文件管理（复制/粘贴/重命名/删除到回收站/搜索）
  - `/thumbnail`（支持 Range 分段读取）、`/pdf`（PDF.js 及 WASM/CMap/字体）、`/office`（office-engine 查看器与资源）
  - `/state` 状态持久化、`/poll` 主工作台无阻塞增量轮询、`/events` SSE 实时同步（独立窗口）、`/sync` 跨窗口预览状态、`/context` 活动上下文、`/window/open|close|list` 独立窗口管理、`/agent` Agent/MCP 指令
- `src/host/`：跨平台文件访问（`files.js`）、PDF 资产（`pdf-assets.js`）、状态存储（`state-store.js`）、预览同步中心（`preview-session-hub.js`）、独立窗口启动器（`standalone-window.js`，支持 Windows Edge/Chrome `--app`、macOS、Linux）。
- `src/agy-bridge/`：前端桥接层，负责注入 React 全局、适配 Sidecar 宿主与状态持久化、主题变量、SSE 同步、引用桥接、工作台与独立窗口 UI。
- `src/ui/`、`src/vendor/`、`src/client/`、`src/extensions/`、`assets/`：复用并适配自上游的界面组件、图标、PDF.js 与 office-engine 离线资源。
- `bin/mcp-server.mjs`：零依赖 stdio MCP 服务，提供：
  - `explorer_open_path`
  - `explorer_preview_file`
  - `explorer_get_active_state`
- `skills/workspace-explorer/SKILL.md` 与 `rules/AGENTS.md`：供 Antigravity Agent 使用的技能与规则说明。

## 功能清单

- 多标签文件浏览、双栏分屏、路径导航、后退/前进/上级、地址栏输入、收藏夹。
- 全量文件查看接管：作为 Antigravity 中唯一的文件浏览与预览插件，注册 `.docx`/`.xlsx`/`.pptx`/`.pdf`/`.md`/`.html`/`.htm` 及常见文本代码、图片、音视频、压缩包、3D、字体、字幕等扩展名；交付文件统一使用 `sidecar://agy-workspace-explorer/explorer/?file=...` 预览链接。
- 智能双击：PPT/Word/Excel/PDF/TXT/Markdown/图片/音视频/压缩包等可预览文件双击后直接进入右侧栏预览；`.exe`、`.bat`、`.cmd`、`.msi`、`.lnk` 等可执行/启动器文件双击后使用本机程序打开。
- 右键菜单与手势（后退/前进/返回上级）、复制/剪切/粘贴/新建文件夹/重命名/删除到回收站、文本搜索。
- 预览模式：底部内联预览、右侧栏停靠预览、内部浮动小窗（可拖动/缩放）、最大化预览、侧列快捷预览栏、系统级独立预览窗口。
- 独立预览窗口同步：`/window/open` 签发一次性窗口票据并启动独立浏览器窗口，窗口通过 SSE 与主界面同步 PDF 阅读位置、音视频播放进度，并支持「停靠归位」。
- 离线预览引擎：
  - PDF.js 5.6.205（含 worker、WASM、CMap、标准字体）
  - office-engine 0.14.2（Word/Excel/PPT）
  - Markdown（本地图片解析、代码块、表格、划词引用）
  - 文本/代码、图片、视频、音频（含音乐胶囊）、3D 模型、压缩包、字体、字幕、KiCad、VCD、固件、谱图等
- 划词引用：Markdown/Office 选中文本后通过 `sidecar.ui.addArtifactComment` 注入对话框待发送评论；独立浏览器环境降级为复制引用文本。
- 设置持久化：4 套文件打开预设、双击文件动作、内联预览方式、手势映射、收藏夹、标签与预览布局保存在 `explorer-state.json`。

## 验证

```powershell
npm run build
npm run verify
npm test
```

`npm run verify` 会校验：

- `plugin.json`、`mcp_config.json`、`package.json`、`sidecar.json` 为合法 UTF-8（无 BOM）JSON，且 Sidecar 入口配置完整
- 所有源码/配置/脚本/测试/文档为 UTF-8（无 BOM）
- HTML 模板包含启动占位符、`/preload.js` 与打包脚本
- 打包产物存在且不包含 `@deepseek-ai/`、`window.__ModuleLoader__`、unpkg/CDN 等外部运行时依赖
- PDF/Office 离线资源完整

## 许可与致谢

移植自 `tm5452/dsh-workspace-explorer`（MIT License），并保留其 `LICENSE`、`LICENSE-preview-extra` 及第三方资源许可文件。
