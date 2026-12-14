---
name: workspace-explorer
description: 使用 Workspace Explorer（Antigravity Sidecar 插件）浏览本机/工作区文件、离线预览 PDF/Office/Markdown/媒体/3D/压缩包，并通过配套 MCP 工具在侧栏定位或打开文件。
---

# Workspace Explorer

Workspace Explorer 是适配 Google Antigravity 的跨平台本地资源管理器与离线预览工作台，侧栏入口由 `sidecars/explorer/sidecar.json` 注册：

- 辅助面板入口：`SIDECAR_UI_ENTRYPOINT_AUX_PANE` → `/`（仅在右侧辅助面板打开，不再注册全页覆盖视图）
- 侧栏链接格式：`sidecar://agy-workspace-explorer/explorer/?file=<URL 编码的本地绝对路径>`

## 侧栏与文件直达链接

- 打开工作台：`[在 Workspace Explorer 中预览](sidecar://agy-workspace-explorer/explorer/)`
- 直达文件（文档、表格、演示文稿、PDF、Markdown、HTML、文本/代码、图片、音视频、3D、压缩包等）：
  `[在 Workspace Explorer 中打开 <文件名>](sidecar://agy-workspace-explorer/explorer/?file=<URL 编码后的本地绝对路径>)`
- 路径统一使用正斜杠 `/`，对空格 (`%20`)、`(` (`%28`)、`)` (`%29`)、`#` (`%23`) 做 percent-encoding。
- 交付 1–3 个可预览文件时逐个附链接；超过 3 个文件时附主文件链接和 `[在 Workspace Explorer 中预览](sidecar://agy-workspace-explorer/explorer/)`。

## 主要能力

- 多标签文件浏览、双栏分屏、收藏夹、目录搜索、复制/剪切/粘贴/重命名/回收站、右键手势。
- 内置离线预览：PDF（PDF.js 5.6.205 + WASM/CMap/字体）、Office（office-engine 0.14.2）、Markdown（含本地图片与划词引用）、文本/代码（行号、大文件窗口读取）、图片、音视频（音乐胶囊）、3D 模型（STL/OBJ/PLY/GLTF/GLB）、压缩包、字体、字幕、KiCad、VCD、固件、谱图等。
- 预览展示方式：底部内联预览、右侧栏停靠预览、内部浮动小窗、最大化预览、侧列快捷预览，以及基于 `--app` 系统浏览器的独立预览窗口；弹窗与主界面通过 SSE 同步 PDF 阅读位置和媒体播放进度，并支持「停靠归位」。
- 划词引用：Markdown/Office 选中文本或单元格后，通过 `sidecar.ui.addArtifactComment` 写入 Antigravity 对话框待发送评论；在外部浏览器环境自动降级为复制到剪贴板。
- 状态持久化：偏好设置、标签/预览布局、阅读位置、收藏夹等保存到插件数据目录的 `explorer-state.json`。

## 配套 MCP 工具（`bin/mcp-server.mjs`）

MCP 服务通过 `--data-dir=${PLUGIN_DATA}` 或 `~/.gemini/antigravity/agy-workspace-explorer-sidecar.json` 发现正在运行的 Sidecar 服务，提供：

| 工具 | 作用 |
| :--- | :--- |
| `explorer_open_path` | 在资源管理器中定位并打开本地文件或目录；支持 `mode`: `reveal` / `dock` / `float` / `maximized` / `native` |
| `explorer_preview_file` | 用内置离线预览器打开文件，默认 `dock` 到右侧栏预览，支持 `line` 行号 |
| `explorer_get_active_state` | 获取当前工作区、活动标签路径、预览文件/模式、已打开预览、快捷预览和独立窗口 |

## 使用提示

- 打开 PDF/Word/Excel/PPT/Markdown 等文件时，可在资源管理器单击内联预览、双击或使用预览栏按钮切换到侧栏/小窗/最大化/独立预览窗口。
- 默认双击行为为智能打开：文档、文本、图片、音视频、压缩包等可预览文件直接进入右侧栏预览；`.exe`、`.bat`、`.cmd`、`.msi`、`.lnk` 等可执行或启动器文件使用本机默认程序打开。可在设置中改为小窗/侧栏/最大化/快捷键/本机打开等模式。
- 独立预览窗口按钮使用本机 Chrome/Edge 的 `--app=<loopback URL>` 模式打开无地址栏窗口；若本机缺少 Chromium 浏览器，将回退到系统默认浏览器或 `xdg-open`。
- 所有预览引擎（PDF.js、office-engine、图标与 WASM/字体）均随插件离线打包，不访问外部 CDN。
