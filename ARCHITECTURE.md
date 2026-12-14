# Workspace Explorer 插件架构与逐文件说明（面向 AI 模型协作）

> 适用版本：`agy-workspace-explorer` v1.3.5（移植自 `tm5452/dsh-workspace-explorer` v1.3.5）
> 开发源目录：`<repo-root>`（例如 `agy-workspace-explorer-port`）
> 已安装目录：`%USERPROFILE%\.gemini\config\plugins\agy-workspace-explorer`（macOS / Linux 为 `~/.gemini/config/plugins/agy-workspace-explorer`）
> 文档定位：让后续接手项目的模型在尽量少读源码的前提下，理解插件边界、每个文件的职责、运行链路、修改入口、验证方式与已知坑位。

---

## 0. 一句话理解

Workspace Explorer 是一个 **Google Antigravity Sidecar 插件**：它通过自带的零依赖 Node HTTP 服务访问本机磁盘与离线预览资源，前端以 React 单页工作台形式嵌入 Antigravity 侧栏/全页视图，同时提供系统级独立预览窗口、跨窗口 SSE 状态同步、划词引用到对话，以及一个负责让 Agent 打开/定位文件的 stdio MCP Server。

插件运行时 **不需要 `node_modules`**：服务端和 MCP 都是纯 Node ESM，前端已由 esbuild 打包进 `sidecars/explorer/public/`，PDF.js / office-engine / 图标等资源全部离线随插件分发，不访问外部 CDN。

---

## 1. 关键事实速查

| 项目 | 值 |
| :--- | :--- |
| 插件 ID / 显示名 | `agy-workspace-explorer` / `Workspace Explorer` |
| 版本 | `1.3.5` |
| Sidecar 启动入口 | `sidecars/explorer/server.mjs`（`sidecar.json` 指定 `node --max-old-space-size=512 server.mjs`） |
| MCP 启动入口 | `bin/mcp-server.mjs`（`mcp_config.json` 指定 `node ${PLUGIN_ROOT}/bin/mcp-server.mjs --data-dir=${PLUGIN_DATA}`） |
| UI 入口 | `/`（`SIDECAR_UI_ENTRYPOINT_AUX_PANE`，右侧栏主工作台，已移除全页 `SIDEBAR` 入口）；`/preview-window`（独立预览窗口） |
| 文件查看直达链接 | `sidecar://agy-workspace-explorer/explorer/?file=<URL 编码绝对路径>` |
| 声明的 `file_extensions` | 146 个扩展名（见 `sidecars/explorer/sidecar.json`） |
| 前端构建产物 | `sidecars/explorer/public/app.bundle.js`、`preview-window.bundle.js`（IIFE，约 1.2 MB / 1.0 MB） |
| 构建依赖 | `esbuild`、`react@18.3.1`、`react-dom@18.3.1`（仅 devDependencies） |
| 服务监听 | 仅 `127.0.0.1`，端口取 `ANTIGRAVITY_SIDECAR_WEB_PORT` 或参数 |
| 发现文件（供 MCP/调试） | `~/.gemini/antigravity/agy-workspace-explorer-sidecar.json`；另写 `${AGY_PLUGIN_DATA}/sidecar-info.json` 与 `${dataDir}/sidecar-info.json` |
| 状态持久化 | `${dataDir}/explorer-state.json`（实际数据目录由宿主环境变量决定，见 §5.4） |
| 默认双击行为 | `smart`：文档/文本等可预览文件进右侧栏预览；`.exe`/`.bat`/`.cmd`/`.msi`/`.lnk` 等用本机程序打开 |
| 离线引擎 | PDF.js 5.6.205；office-engine（README 标注 0.14.2）；自研 Markdown/文本/音视频/3D/压缩包/固件/谱图/电路等 |
| 测试 | `node --test tests/*.test.mjs`（18 个测试文件；Windows 上 2 个平台专属用例 skip） |

---

## 2. 总体架构与数据流

### 2.1 进程/模块关系

```
Antigravity Host
 ├─ 读取 plugin.json / sidecar.json / mcp_config.json
 ├─ 启动 Sidecar: node sidecars/explorer/server.mjs
 │    ├─ 静态页面 + /preload.js + /app.bundle.js + /preview-window.bundle.js
 │    ├─ /api/agy.workspaceExplorer/*（本机文件 API、状态、同步、窗口、Agent 指令、SSE）
 │    ├─ /api/agy.workspaceExplorer/{thumbnail,pdf,office}（受控票据/离线资源）
 │    └─ 写 discovery JSON、写 explorer-state.json
 ├─ 在 plugin://<authority>/ 的 iframe/侧栏中加载 UI
 │    ├─ 主工作台 bundle: src/agy-bridge/boot.js → workbench.jsx
 │    └─ 独立预览 bundle: src/agy-bridge/popout-boot.js → popout-client.jsx
 └─ 拉起 MCP stdio: node bin/mcp-server.mjs --data-dir=...
      └─ 读取 discovery JSON → POST /api/agy.workspaceExplorer/agent
           └─ PreviewSessionHub → SSE agent-command → 主工作台执行打开/预览

独立预览窗口（Edge/Chrome --app=loopback URL）
 └─ /preview-window?winId=...&winTicket=... → preview-window.bundle.js
      └─ SSE role=popout ↔ PreviewSessionHub ↔ 主工作台（PDF 位置 / 媒体进度同步）
```

### 2.2 启动链路

1. Antigravity 根据 `sidecars/explorer/sidecar.json` 启动 `server.mjs`，注入 `ANTIGRAVITY_SIDECAR_WEB_PORT`、`ANTIGRAVITY_SIDECAR_UI_TOKEN`、数据目录等环境变量。
2. `server.mjs` 绑定 `127.0.0.1`，创建 `StateStore`、`PreviewSessionHub`、`createWorkspaceExplorerBackend()`，并写出 discovery 文件（含 `port/host/token/pid/version/startedAt/dataDir`，权限 `0600`）。
3. 宿主打开 `/` 或 `/full` 时，服务器读取 `public/index.html`，把 `<!-- AGY_BOOT -->` 替换为 `window.__AGY_SIDECAR_BOOT__ = {...}`（`view`、`version`、`platform`、`dataDir`、`baseUrl`）。
   - 注意：boot payload 本身不含 token；token 通常由宿主通过 `window.__ANTIGRAVITY_SIDECAR_CONFIG__.token` 注入，或由 URL `?token=` 提供（`src/ui/workspace.js::getSidecarToken` 按顺序读取）。
4. HTML 加载 `/preload.js`（优先读取宿主 SDK 的 `~/.gemini/antigravity/lib/node_modules/sidecar_sdk/preload.js`，不存在时回退到插件自带 `sidecars/explorer/preload.js`），随后加载打包脚本。
5. `boot.js` 依次：读取工作区路径 → `bootstrapState()` 拉取并同步服务端状态到 localStorage → `setupHostBridge()`（主题监听、KV 定时同步、beforeunload/pagehide 刷盘）→ `mountWorkbench()`。

### 2.3 鉴权与请求路径

- 所有改变状态或执行本机操作的服务端入口要求 `x-sidecar-token` 请求头或 `?token=` 查询参数；浏览器端统一通过 `sidecarFetch()` 发送。
- `sidecarFetch()` 在 Antigravity 环境优先调用 `window.sidecar.fetch(相对 URL, ...)`，由宿主把 `plugin://` 页面发起的相对路径请求代理到本机 Sidecar 服务；**不要用绝对 `http://127.0.0.1:<port>` 发前端请求**，否则会被视为跨源导致 `Failed to fetch`。独立窗口（http 页面）或无 `window.sidecar` 时回退到 `fetch(resolveSidecarUrl(url))`。
- `/api/agy.workspaceExplorer` 文件 API 还有一层 `x-agy-workspace-explorer: 1` 标记头（旧版兼容 `x-dsh-workspace-explorer: 1`），由 `src/ui/workspace.js::disks` 统一附加；后端会拒绝没有标记的请求。
- 独立窗口使用 `winTicket`（`x-agy-win-ticket` 头或 `?winTicket=` 查询参数），服务器签发 6 小时有效的票据并记录在内存 Map 中。
- 缩略图/媒体流使用短期 ticket URL：`/api/agy.workspaceExplorer/thumbnail?ticket=...`，适用于无法附带自定义头的 `<img>`/`<video>`/`fetch` 流式请求；PDF/Office 的预览 ticket 有效期为 2 小时（`previewTicketLifetime`）。

### 2.4 状态持久化

- 服务端 `StateStore` 把状态保存到 `${dataDir}/explorer-state.json`，写入使用临时文件 + `renameSync` 原子替换。
- 常见顶层键：
  - `kv`：客户端 `dsh-workspace-explorer.*` localStorage 快照（包括偏好 `dsh-workspace-explorer.preferences`、收藏夹等）。
  - `workbench`：`workbench.jsx` 持久化的工作台结构，见 §6.4。
  - 兼容旧版 `preferences` / `favorites` 顶层键（`bootstrapState` 会映射回 kv）。
- 客户端同步策略：`setKvValue`/`syncPreferencesToKv` 400ms 防抖写入 `/state`；`saveWorkbenchState` 320ms 防抖；`flushState(keepalive=true)` 在 `beforeunload`/`pagehide` 强制刷盘；`syncLocalStorageSnapshot` 每 1.5s 把宿主/旧页面写入的 localStorage 变更同步回服务端。
- `resolveDataDir` 优先级：显式参数 > `ANTIGRAVITY_EXECUTABLE_DATA_DIR` > `SIDECAR_DATA_DIR` > `AGY_DATA_DIR` > `os.tmpdir()/agy-workspace-explorer`。实机 Antigravity 中通常落到 `%USERPROFILE%\.gemini\antigravity\sidecar_data\agy-workspace-explorer\explorer\data\explorer-state.json`。

---

## 3. 目录结构总览

```
agy-workspace-explorer-port/
├─ plugin.json                  Antigravity 插件元数据
├─ mcp_config.json              MCP Server 注册
├─ package.json                 构建/校验/测试脚本与 devDependencies
├─ README.md / CHANGELOG.md / CONTRIBUTING.md / LICENSE* / TASK.md
├─ assets/
│  ├─ logo.svg / card-icon.svg / my-pc.svg
│  ├─ interface-icons/          67 个界面 SVG 源文件（构建时生成 interface-icon-assets.js）
│  ├─ pdf-engine/               PDF.js 5.6.205（build/cmaps/standard_fonts/wasm，共 198 文件）
│  └─ office-engine/            office-engine 查看器（5 文件）
├─ bin/mcp-server.mjs           零依赖 stdio MCP 服务
├─ rules/AGENTS.md              Antigravity Agent 文件查看约定
├─ skills/workspace-explorer/SKILL.md
├─ scripts/
│  ├─ build-agy.mjs             esbuild 打包入口
│  ├─ make-interface-icons.mjs  从 SVG 生成图标资源模块
│  └─ verify-bundle.mjs         清单/编码/产物/资源校验
├─ sidecars/explorer/
│  ├─ sidecar.json              Sidecar UI 声明与扩展名路由
│  ├─ server.mjs                HTTP + SSE + 窗口 + Agent 服务
│  ├─ preload.js                宿主 Sidecar SDK 前端预加载桥（回退副本）
│  └─ public/                   index.html、preview-window.html、两个 bundle
├─ src/
│  ├─ audio-types.js / thumbnail-types.js / document-types.js / desktop-capability.js
│  ├─ agy-bridge/               Antigravity 前端桥接与工作台（9 文件）
│  ├─ host/                     本机文件/平台 Shell/状态/会话/独立窗口（10 文件）
│  ├─ ui/                       Explorer 与预览器组件、样式、图标（47 文件）
│  ├─ client/                   偏好、手势、拖放 + 上游 DSH 宿主适配（20 文件）
│  ├─ extensions/               扩展注册表（2 文件）
│  └─ vendor/                   离线预览引擎实现（archive/formats/model/ui/motion-spring）
└─ tests/                       18 个 node:test 测试文件
```

---

## 4. 根目录与插件清单文件

| 文件 | 作用与注意点 |
| :--- | :--- |
| `plugin.json` | Antigravity 插件清单：`name: agy-workspace-explorer`、`displayName`、`version: 1.3.5`、作者/主页（上游仓库）、`logo: assets/logo.svg`、3 条 `suggestedPrompts`。`verify-bundle.mjs` 强制 name/version 匹配。 |
| `mcp_config.json` | 注册 MCP Server `agy-workspace-explorer`：`node ${PLUGIN_ROOT}/bin/mcp-server.mjs --data-dir=${PLUGIN_DATA}`。 |
| `package.json` | `type: module`、`private: true`、`license: MIT`、`main: sidecars/explorer/server.mjs`；脚本 `build`/`verify`/`test`；devDependencies 仅 `esbuild`、`react`、`react-dom`。运行时不需要 node_modules。 |
| `sidecars/explorer/sidecar.json` | 声明 `has_web_ui: true`、`command/args`、`restart_policy: always`、`agent_permissions.allows_user_interactions: true`、`ui_config.views`：仅声明 `/`（`AUX_PANE`）及 146 个 `file_extensions`。扩展名列表无重复由 `tests/plugin-manifest.test.mjs` 校验。 |
| `README.md` | 安装方式、架构简要、功能清单、构建/校验说明、许可。 |
| `CHANGELOG.md` | 上游 DSH 版本变更记录（43 KB，最新 `v1.3.5`）。 |
| `CONTRIBUTING.md` | 上游贡献指南。 |
| `LICENSE` / `LICENSE-preview-extra` | MIT 主许可与预览扩展代码许可；另保留 `assets/pdf-engine/*`、`assets/office-engine/*`、`src/vendor/motion-spring/LICENSE.md` 等第三方许可。 |
| `TASK.md` | 移植工程方案/任务单，以及每次迭代追加的 `## 执行回执（AGY）`。修改后按约定继续追加回执。 |
| `.gitignore` | `node_modules/`、`.DS_Store`、`Thumbs.db`、`GEMINI_TASK.md`。 |
| `package-lock.json` | 构建依赖的锁文件。 |

---

## 5. 服务端与宿主服务（sidecars/explorer + src/host）

### 5.1 `sidecars/explorer/server.mjs`

零依赖 Node HTTP 服务，导出 `createExplorerServer(options)` 与 `startServer(options)`；作为主模块运行时设置 `AGY_WORKSPACE_EXPLORER_MODE=sidecar` 并监听 `SIGINT/SIGTERM` 优雅关闭。

**HTTP 路由一览**

| 方法/路径 | 鉴权 | 功能 |
| :--- | :--- | :--- |
| `GET /`、`/index.html` | 无 | 返回 `public/index.html`，注入 `view:"auxpane"` 的 boot payload |
| `GET /full`、`/full/` | 无 | 同上，`view:"sidebar"` |
| `GET /preview-window`、`/preview-window.html` | 无（票据校验后注入有效 `winId/winTicket`） | 返回 `preview-window.html`，注入 `popout:true` |
| `GET /preload.js` | 无 | 返回宿主 SDK preload 或本地 `preload.js` 回退 |
| `GET /public/<name>`、`/app.bundle.js`、`/preview-window.bundle.js` | 无 | 仅允许 `^[\w.-]+\.(js|css|mjs)$` 的静态文件；`/favicon.ico` 返回 204 |
| `GET /assets/logo.svg`、`/logo.svg` | 无 | 返回插件 logo（缓存 1 小时） |
| `GET /api/agy.workspaceExplorer/health` | 无 | `{ok,name,version,platform,port,uptime}` |
| `GET/HEAD /api/agy.workspaceExplorer/thumbnail` | 后端票据 | 代理 `backend.handleThumbnail`（Range 流式读取，支持图片/视频/音频/预览 ticket） |
| `GET/HEAD /api/agy.workspaceExplorer/pdf` | 无（路径白名单） | 代理 `backend.handlePdfAsset`（PDF.js 运行时/CMap/字体/WASM） |
| `GET/HEAD /api/agy.workspaceExplorer/office` | 无（后端跨源检查 + ticket 参数） | 代理 `backend.handleOfficeAsset`（`viewer`/`client`/`engine`） |
| `POST /api/agy.workspaceExplorer` | token | 代理 `backend.handleApi`（本机文件操作总入口，见 §5.4） |
| `GET /api/agy.workspaceExplorer/events` | token | SSE 长连接（`clientId`/`fileKey`/`role`/`winId`），由 `PreviewSessionHub` 管理并发上限并回收旧连接 |
| `GET /api/agy.workspaceExplorer/poll` | token | 主工作台无阻塞增量轮询（`clientId`/`fileKey`/`role`/`winId`/`cursor`/`visible`），不占用长连接 |
| `GET /api/agy.workspaceExplorer/state` | 无 | 无 `key` 返回 `{state}`，有 `key` 返回 `{key,value}` |
| `POST /api/agy.workspaceExplorer/state` | token | `{patch:...}` 批量更新或 `{key,value}` 单键更新（请求体上限 2 MB） |
| `POST /api/agy.workspaceExplorer/sync` | token | 发布跨窗口预览状态（`fileKey/path/name/state/previewMode/sourceId`） |
| `POST /api/agy.workspaceExplorer/context` | token | 更新当前活动上下文（工作区、标签、预览文件/模式、快捷预览、独立窗口） |
| `POST /api/agy.workspaceExplorer/window/open` | token | 发布初始状态、生成 `winId`+票据、调用 `launchStandaloneWindow`、登记窗口并返回 `{winId,mode,executable,pid,url,window,state}` |
| `POST /api/agy.workspaceExplorer/window/close` | token | 关闭登记窗口并广播 `popout-close`/`popout-closed` |
| `GET /api/agy.workspaceExplorer/window/list` | 无 | 返回 `{windows, states}` |
| `POST /api/agy.workspaceExplorer/agent` | token | `{action:'context'}` 返回上下文/状态/窗口；其他动作交给 `sessionHub.dispatchAgentCommand` |
| 任意 `/api/dsh.workspaceExplorer/*` | 同上 | 兼容旧前缀，内部归一化为 `/api/agy.workspaceExplorer/*` |
| 未知 `/api/*` | 无 | 404 JSON；其余 404 文本 |

其他要点：
- `escapeJsonForScript` 把 boot payload 中的 `< > &` 转义为 Unicode，防止脚本注入。
- 请求体大小：通用 API 512 KB、state 2 MB、sync/context/window-open 256 KB、window-close 64 KB、agent 128 KB；超限抛 413。
- `validateToken` 先检查 `winTicket` 是否有效，再检查 token；`safeEqual` 使用 `timingSafeEqual`。
- 启动/关闭时维护 discovery 文件；关闭时 `sessionHub.closeAll()`、`backend.dispose()`、移除 discovery 文件，并带 1.5s 强制 `closeAllConnections` 兜底。

### 5.2 `sidecars/explorer/preload.js`

宿主 Sidecar SDK 前端预加载桥的本机副本（约 857 行），运行时会优先读取宿主安装的最新版，只在缺失时使用本文件。核心职责：
- 从 `window.__ANTIGRAVITY_SIDECAR_CONFIG__` 或 URL 查询参数读取 `token`、`conversationId`、`remoteHost`。
- 注入 `window.sidecar`：
  - `fetch(url, options)`：自动加 `Content-Type: application/json` 与 `X-Sidecar-Token`。
  - `getWorkspaceUris()` / `onWorkspaceChange(listener)`：等待宿主首次推送 `workspace-change` 消息；直接浏览器打开时返回 `[]`。
  - `agent.sendMessage/startConversation/getConversationMetadata`：调用宿主 `/_sidecar/*` 接口。
  - `ui.toggleAuxPane/toggleConversation/closeConversation`。
  - `ui.addArtifactComment/replaceArtifactComment/removeArtifactComment/onArtifactCommentRemoved`：划词引用注入对话框评论的关键 API。
  - `ui.setTabTitle`、`auth.requestCredentialRefresh`。
- 监听 `theme-change`（写 CSS 变量到 `documentElement`）、`workspace-change`、`artifact-comment-removed`。
- 同源样式表加载失败时按 500/1500/3000ms 重试（支持 `http:`/`https:`/`plugin:` 协议）。
- 将全局快捷键（Ctrl/Cmd/Alt 组合）转发给父窗口（跳过可编辑元素和原生剪贴板组合键），并应用宿主同步的 keybindings。

### 5.3 `sidecars/explorer/public/`

| 文件 | 说明 |
| :--- | :--- |
| `index.html` | 工作台壳页：`<div id="root">`、`/preload.js`、`<!-- AGY_BOOT -->`、`/app.bundle.js`。 |
| `preview-window.html` | 独立预览壳页：同结构，加载 `/preview-window.bundle.js`。 |
| `app.bundle.js` | esbuild 打包的主工作台（`boot.js` 入口，含 React、全部 UI、vendor 预览引擎）。**不要手改**，改源码后重新 build。 |
| `preview-window.bundle.js` | esbuild 打包的独立预览窗口（`popout-boot.js` 入口）。 |

### 5.4 `src/host/` 逐个文件

| 文件 | 职责 |
| :--- | :--- |
| `files.js`（约 1071 行） | 后端核心：`createWorkspaceExplorerBackend()` 返回 `handleApi`、`handleThumbnail`、`handlePdfAsset`、`handleOfficeAsset`、`dispose`。实现路径规范化与校验（`normalizeLocalPath`）、Windows 盘符扫描与缓存（30s）、工作区范围校验（拒绝 `../`、符号链接/目录联接越界）、目录列表（最多 2000 项，32 并发元数据）、工作区文件名搜索（最多 300 匹配，防符号链接替换）、文本读取（2 MB 上限；`text-window` 128 KB 窗口、UTF-8/GB18030 探测、Python encoding cookie、行号定位、文件版本冲突 409）、字节读取（32 MB 上限）、缩略图/媒体 Range 流式响应、文件管理（复制/剪切/粘贴/重命名/回收站/新建文件夹，写操作串行化，单次最多 128 项）、`openLocalPath`（Windows `Invoke-Item -LiteralPath` / `explorer.exe /select,`；macOS `open`/`open -R`；Linux `xdg-open`）、Windows `open-batch`（仅 `.bat/.cmd`，经 `windowsFileOperation` 调 `ExplorerShell.OpenBatch`）、预览 ticket 管理（document/image/office 2 小时；thumbnail 30s；playback 2 小时；`release-preview` 手动释放）、PDF/Office 静态资源路由与 CSP、`crossSiteRequest`（Sidecar 模式或带标记头时跳过跨站判断，但仍保留 origin/host 检查逻辑）。还导出旧宿主用的 `isDesktopHost`/`isAntigravitySidecarHost`/`registerDesktopFiles`/`handleOfficeAssetRequest`。 |
| `shell-files.js` | Windows 原生文件操作桥：启动常驻 PowerShell `-STA -EncodedCommand` worker，加载 `ExplorerShell.cs`，逐行 JSON 收发 `stage`（写系统剪贴板文件列表与 `Preferred DropEffect` 复制/剪切）、`clipboard`、`clearCut`、`transfer`、`rename`、`openBatch`、`recycle`。`transfer/recycle/openBatch` 超时 300s，其余 15s；空闲 60s 自动退出；`stopWindowsFileOperation()` 在 backend dispose 时结束进程（测试不挂起的关键）。 |
| `ExplorerShell.cs` | C# 辅助类（P/Invoke/COM）：`ClipboardIsCut`、`Rename`（`MoveFileEx`）、`OpenBatch`（`ShellExecuteExW`，异步禁用、显示窗口）、`ClearClipboardIfUnchanged`、`Transfer`（`IFileOperation` Copy/Move，启用 keep-both/撤销/静默标志）、`Recycle`（`IFileOperation` 回收站，带 `RecycleOnly` sink 确保真正进入回收站）。 |
| `mac-files.js` | macOS 文件操作入口：`execFile('/usr/bin/osascript', ['-l','JavaScript', mac-files.jxa.js])`，把请求 JSON 写入 stdin，读取 stdout JSON；失败包装为 `DWE_MAC_OPERATION` 错误。 |
| `mac-files.jxa.js` | macOS JXA 脚本：`stage`（NSPasteboard 写入文件 URL 与自定义 `com.dsh.workspace-explorer.transfer` token）、`clipboard`（读取并 3 次校验 changeCount）、`rename`（仅大小写改名走 `renamex_np(RENAME_EXCL)`，其余 `moveItem`）、`transfer`（复制时先放临时目录再避让冲突 `name (1).ext`；剪切 `moveItem`）、`recycle`（`trashItemAtURL`）。 |
| `linux-files.js` | Linux 实现：`scanLinuxRoots` 读取 `/proc/self/mounts`（过滤伪文件系统，补充个人文件夹、`/`、`/mnt` `/media` `/run/media` 用户挂载）；`createLinuxFileOperations` 提供 `stage`（剪切时用 `O_PATH` fd 锁定 inode 防替换）、`paste`（同设备 `mv -nT`，跨设备 `cp` 后删除；保留符号链接；不覆盖同名）、`rename`（`mv -nT`）、`recycle`（写入 `~/.local/share/Trash/info/*.trashinfo` 与 `files/`，跨设备回退 `gio trash`）。 |
| `pdf-assets.js` | 用严格正则白名单从 `assets/pdf-engine/` 读取 `build/pdf(.worker).min.mjs`、`cmaps/*.bcmap`、`standard_fonts/*.pfb|ttf`、`wasm/*.wasm|js`，设置 MIME、`nosniff`、缓存 1 小时；导出 `registerPdfAssets`（旧宿主注册用）。 |
| `state-store.js` | `resolveDataDir` 与 `StateStore`：启动读取 `explorer-state.json`；`get/getAll/set/patch` 使用 `structuredClone` 隔离引用；写入临时文件后 rename 原子替换；`set` 校验 key 非空且长度 ≤128。 |
| `preview-session-hub.js` | 实时会话与跨窗口中心：SSE 客户端注册/清理（上限 64 客户端、15s 心跳 `ping`）、`hello` 事件回放当前 fileKey 状态/全部状态/窗口/上下文并补发排队命令；`publishState`（最多 128 条 LRU，向同 fileKey 或未指定 fileKey 的客户端广播 `preview-state`，排除 `sourceId`）；窗口登记/关闭（最多 32 窗口，广播 `popout-opened`、`popout-close`、`popout-closed`）；`updateContext` 广播 `context-update`；`dispatchAgentCommand` 发给所有 `role=main` 客户端，无主客户端时排队（最多 32 条）等待下次连接。 |
| `standalone-window.js` | 系统级独立窗口启动器：`findBrowserAppExecutable` 按平台找浏览器（Windows 优先 `AGY_BROWSER_EXE`、Edge、Chrome；macOS Chrome/Edge/Chromium/Brave；Linux PATH 中 chrome/chromium/edge）；`buildStandaloneWindowPlan` 生成 Chromium `--app=<url> --window-size --user-data-dir=<dataDir>/popout-profile/<winId> --no-first-run --no-default-browser-check --disable-features=TranslateUI --window-name=...`；无浏览器时回退 `cmd /c start`（Windows）、`open`（macOS）、`xdg-open`（Linux）。`launchStandaloneWindow` detached spawn 并 `unref`；支持 `dryRun`（环境变量 `AGY_WINDOW_DRY_RUN=1`）用于测试。 |

**文件 API operation 一览（POST `/api/agy.workspaceExplorer` 请求体 `{operation, path, workspace, ...}`）**

| operation | 说明 |
| :--- | :--- |
| `list` | 列目录/磁盘根；`path:null` 时返回平台根列表（Windows 盘符、macOS 个人/根/卷、Linux 挂载点） |
| `search` | 在 `workspace` 范围内按文件名递归搜索 |
| `locate` | 校验路径存在并返回 `{path,nativePath,type,name?,size?}` |
| `open-local` | 用本机默认程序/文件管理器打开或定位（`action:'open'|'reveal'`） |
| `open-batch` | 仅 Windows：启动 `.bat`/`.cmd` |
| `create-folder` | 新建“新建文件夹 / 新建文件夹 (n)”并返回路径与变更目录 |
| `copy` / `cut` | `stage` 文件或目录到系统剪贴板（记录剪切序列） |
| `paste` | 从系统剪贴板粘贴到目标目录，返回 `completed/failed/changed/moved` |
| `rename` | 重命名（同名冲突/权限错误映射为 409/403） |
| `recycle` | 移入回收站/废纸篓（Linux 为 XDG Trash） |
| `text` | 读取 ≤2 MB 文本（自动 UTF-8/GB18030，Python 按编码声明） |
| `text-window` | 读取 128 KB 分页文本窗口，返回 `text/firstLine/firstColumn/next` 游标 |
| `bytes` | 读取 ≤32 MB 原始字节（供 HTML/vendor 预览/复制附件） |
| `document-preview` / `image-preview` / `office-preview` | 为 PDF / 图片 / Office 文件签发短期预览 ticket URL |
| `thumbnail` / `playback` | 为图片/视频缩略图或音频/视频播放签发临时 ticket URL |
| `release-preview` | 删除指定预览 ticket |

---

## 6. 前端桥接层（src/agy-bridge）

### 6.1 入口与构建垫片

| 文件 | 职责 |
| :--- | :--- |
| `inject-globals.js` | esbuild `inject` 注入文件：导出 `react`、`reactDom`、`reactDomClient`、`primitives`，让上游无 import 的 UI 模块能直接引用全局 `react` 等。 |
| `primitives-shim.js` | 提供 `Button` 与 `primitives = {Button}`，替代上游 `@deepseek-ai/dsh-client-ui-primitives`。 |
| `boot.js` | 主工作台启动：读取工作区 → `bootstrapState()` → `setupHostBridge()` → 动态 import `workbench.jsx` → `mountWorkbench(#root)`。 |
| `popout-boot.js` | 独立窗口启动：`bootstrapState()` → `applyThemeFromDocument()` → 监听系统深浅色 → 动态 import `popout-client.jsx` → `mountPopout(#root)`。 |
| `adapter-css.js` | 导出 `adapterCss`：把宿主 CSS 变量（`--background/--surface/--foreground` 等）映射为 `--dsw-alias-*`；定义工作台整体布局类：`.agy-we-root/topbar/tabs/main/pane/dock/float/max/rail/settings/toast/status-chip/popout-*`，以及被 `movePreview` 停放的 `.dwe-parked-preview-surfaces`。 |

### 6.2 `host-adapter.js`

Antigravity 宿主适配核心（约 522 行），导出：
- 环境与标识：`clientId`（随机 `agy-we-*`）、`getBoot()`（读取 `window.__AGY_SIDECAR_BOOT__`）、`getClientId()`、`getSessionId()`（`sidecar.conversationId` → boot.conversationId → `'agy-local'`）。
- 路径/URI 转换：`uriToPath`（处理 `file://`、Windows 盘符、UNC、`plugin:` 等）、`pathToFileUri`、`parseResourceAddress`（解析 `dsh-resource://file/absolute/...` 与 `session/<id>/...`）、`getRequestedTarget()`（读取 URL `?file=`/`?path=`、`?line=`、`?mode=` 并解码）。
- 工作区：`getWorkspaceUris`、`getWorkspacePaths`、`subscribeWorkspacePaths`（优先 `sidecar.getWorkspaceUris/onWorkspaceChange`，回退 `message` 事件与 boot.workspaceUris）。
- 主题/动效：`applyThemeFromDocument()`（解析背景亮度/OKLCH，决定 `body[data-ds-dark-theme]`）、`applyMotionPreference(enabled)`（设置 `data-dwe-motion-off`）。
- 状态与 KV：`getKv`、`setKvValue`、`syncLocalStorageSnapshot`、`scheduleKvFlush`、`syncPreferencesToKv`、`getCachedState`、`getWorkbenchState`、`saveWorkbenchState`（320ms 防抖）、`flushState`、`bootstrapState`（GET `/state`，回填 `cachedState`/`kvSnapshot` 到 localStorage，首轮把本地已有 kv 补偿上传）、`setupHostBridge`（主题变化监听、1.5s 轮询 localStorage、beforeunload/pagehide 刷盘）。
- 宿主联动：`openLocal`（转发 `disks.openLocal`）、`openDocument`（把资源地址包装成 `toggle-aux-pane` 消息请求宿主打开原生文件视图，失败返回 false）。
- 网络与同步：`publishPreviewState`（POST `/sync`）、`openPopoutWindow`（POST `/window/open`）、`closePopoutWindow`（POST `/window/close`）、`listWindows`（GET `/window/list`）、`postContext`（POST `/context`）、`openEventStream({fileKey,role,winId,onEvent,onStatus})`（fetch SSE 流手动解析 `event:/data:` 帧，断线 1.5s 重连，返回停止函数）。
- 末尾重导出 `sidecarFetch`、`resolveSidecarUrl`、`getSidecarToken`、`getWinTicket`、`disks`。

### 6.3 `quote-bridge.js`

把预览选中内容写到对话输入框的桥：
- `createQuoteBridge({notify})` 返回 `getInput(sessionId)`、`addArtifactComment(comment,file,selection)`、`revealPendingQuotes(listener)`。
- 生成 `dwe-quote-*` 随机 id，构造 payload：`uri`（`file://`）、`comment`、`selection`、`pageTitle`、`sidecarViewLink = sidecar://agy-workspace-explorer/explorer/?file=<encodeURIComponent(abs)>`、`fallbackConversationId`。
- 宿主存在 `window.sidecar.ui.addArtifactComment` 时注入待发送评论并提示“已添加到对话框待发送评论”；否则降级复制到剪贴板并提示“引用内容已复制到剪贴板”。
- 监听 `onArtifactCommentRemoved` 清理 pending 状态。
- `getInput()` 实现上游 `insertQuote`（解析 `文件：/位置：/原文：...Explorer 引用结束`）、`insertText`、`addFiles`、`insertComposerItems(items, mode)`（`reference`/`attachment` 都转成 `@path` 路径引用，带空格路径加引号，提示已以路径引用形式添加）、`notify/focus/persistDraft`。
- 需要注意：`src/agy-bridge/workbench.jsx` 通过它构造 `getInput` 并传给 Explorer/预览组件；因此 `composer-drop` 在 Antigravity 中实际走 `insertComposerItems` 路径，不走旧 DSH 的 DOM 拖放流程。

### 6.4 `workbench.jsx`（约 1661 行，核心工作台）

**关键对象与组件**
- `PreviewManager`：管理所有持久化预览表面（surface）。
  - `surfaces: Map<key, surface>`，`surface = {host, key, baseKey, scope, openedAt, pdfPosition, item, inline, ready, parked}`；`host` 是 `document.createElement('div')`。
  - **表面分离**：`surfaceFor(item, scope='')` 中普通模式 key = `pathKey(path)`，内联模式 key = `'inline::' + pathKey(path)`。同一文件同时出现在内联与侧栏时各自持有独立 host，避免 React/iframe 抢占同一 DOM 节点。`updatePdfPosition` 与 `renamePath` 都同时遍历 `['', 'inline::']`。
  - `bindInlinePreview({item, root, onConfirm}, parking)` 将内联预览绑定到 `scope='inline'` 表面，返回解绑清理函数；若 host 仍连接且不在 dock/float/max 中则停到 parking。
  - `park(surface, parking)` 记录停靠尺寸并移动 host 到隐藏容器；`emit/emitLater` 通知 `useSyncExternalStore` 订阅者；`updateItem` 更新表面上的条目。
- `PreviewSurfaceView`：用 `createPortal(<PreviewBoundary><Preview .../></PreviewBoundary>, surface.host)` 把 React 预览内容渲染到表面宿主；卸载时移除 host；透传 `sendQuote`、`pdfPosition`、`onRestore`、`onReady`、`onMediaSize`。
- `PreviewSurfaces`：订阅 `PreviewManager` 快照并渲染所有表面。
- `HostMover`：在 `useLayoutEffect` 中把指定 surface.host 移动到浮窗/最大化锚点，卸载时 park。
- `ExplorerPane`：为每个标签渲染一个 `<Explorer>`，传入 `inlineSurfaceFor`、`parkSurface`、`bindInlinePreview`、`openInlinePreviewAs` 等；`getTarget` 返回 `{sessionId,paneId:tabId,isFloating:false}`。

**Workbench 状态与持久化**
- 状态：`workspacePaths/workspacePath`、`tabs/activeTabId/tabMeta`、`stack`（预览栈 `{tabs,active,nextId}`）、`shortcuts`（侧列快捷预览）、`splitMode/splitTabId/splitRatio`、`dockOpen/dockWidth`（默认 42%）、`floatId/maxId/floatRect`、`settingsOpen`、`toast`、`sseStatus`、`popoutWindows`。
- 从 `getWorkbenchState()` 恢复：tabs、activeTabId、previewStack、shortcutItems、splitMode/splitTabId、dockOpen/dockWidth、floatId/maxId/floatRect、workspacePath、pdfPositions（Map）。
- `buildWorkbenchPayload()` 输出：`version:1, workspacePath, tabs[{id,initialPath,savedState}], activeTabId, splitMode, splitTabId, dockOpen, dockWidth, previewStack:{tabs[{id,file,root,confirmed}],active}, shortcutItems, floatId, maxId, floatRect, pdfPositions`。状态变化后 80ms 触发 `persistWorkbench` → `saveWorkbenchState`（内部再 320ms 防抖）。
- `savedState` 序列化用 `safeClone` 把 `Set` 转成 `{__agySet:[...]}`；`reviveStored` 恢复为 `Set`，并兼容旧版 `selection.names` 对象。
- 鼠标手势：当 `prefs.gesturesEnabled` 时 `installMouseGestures` 作用于 `.agy-we-pane[data-rightbar-col]`，根据 `prefs.gestures`（left/right/up/down → back/forward/up/none）调用当前标签的 `historyStep(-1/+1)` 或 `goUp()`。

**主要动作函数**
- 预览栈：`addStackFiles`（按路径去重、追加/激活）、`removeStackTab`、`openPreviewFiles`（加文件并打开右侧栏）、`promotePreview`（停靠右侧栏）、`floatPreview`（小窗）、`fullscreenPreview`（最大化）、`openInlinePreviewAs(file, root, mode)`（`minimized`→加侧列快捷；`sidebar`→停靠；`maximized`→最大化；否则小窗）、`claimInlineMedia`（AGY 中直接返回 undefined）。
- 侧列快捷：`addShortcut`/`removeShortcut`/`subscribePreviewShortcuts`/`previewShortcutStatus`。
- 标签与目录：`openFolderTab`、`addTab`、`closeTab`、`toggleSplit`、`selectTab`、`updatePath`、`refreshDirectories`、`updateRenamedPath`（同步更新 PreviewManager、预览栈、快捷预览中的路径）。
- `openPathInApp(targetPath, {line, mode, preferReveal})`：
  1. `disks.locate(targetPath, undefined, null)` 验证路径；目录则 `openFolderTab`。
  2. `mode==='native'` → `openLocal(abs)`。
  3. 通过当前标签的 `fileActions` 调用 `actions.locate(abs,name)` 只做“定位选中”（无 locate 时回退 `reveal`）。
  4. `mode` 映射：`dock/sidebar/full/preview` → 侧栏；`float/window` → 小窗；`max/maximized/fullscreen` → 最大化。若 `preferReveal && !wantsDock && !wantsFloat && !wantsMax` 则只定位不打开预览。
  5. 注意：启动时 `registerFileActions` 检测到 `?file=`/`?path=` 目标会调用 `openPathInApp(requested.path, {mode: requested.mode || 'dock', preferReveal:false})`，因此直达链接默认会打开右侧栏预览，但不会在底部再重复打开内联预览。
- `openNativeDocument`/`proxyOpenDocument`：尝试通过宿主 `toggle-aux-pane` 打开原生文档视图，失败则回退本机打开。
- `sendFromPreview`：调用 `sendComposerFiles(sessionId, quoteBridge.getInput, ...)`；`restoreFromMusic`：音乐胶囊恢复时定位并打开文件。
- `openStandalone(item)`：从 surface 读取媒体/PDF 状态、暂停主窗口媒体、POST `/window/open`，登记 `popoutMetaRef` 与 `popoutWindows`；独立窗口会保存 `file`/`pdfPosition`/`media` 初始状态。

**SSE 事件处理（role=main）**
- `agent-command`：`preview-file` → `openPathInApp(path,{line,mode:mode||'dock',preferReveal:false})`；`open-path/open/reveal` → `openPathInApp(path,{line,mode:mode||'',preferReveal: action!=='open-path' && !mode})`；`close-popout` → `closePopoutWindow(winId,'closed')`。
- `preview-state`：记录 `latestPopoutStatesRef`；若有 `pdfPosition` 同步给 `manager.updatePdfPosition(fileKey, ...)`。
- `popout-opened`：加入 `popoutWindows`。
- `popout-close`：若 `reason==='docked'`，把保存的文件 `promotePreview` 回侧栏，并在 180ms 后应用最新 `pdfPosition` 与 `media` 状态并提示“独立预览已停靠回侧栏”；随后清理 `popoutWindows`。
- `popout-closed`：清理记录；若 reason 为 docked 则停靠文件。
- 主窗口每 800ms 把每个已打开独立窗口对应 surface 的 `pdfPosition/media` 发布到 `/sync`（以 JSON 比较去重）。
- 每 220ms 防抖把活动上下文 POST `/context`：`sessionId, workspacePath, workspaces, activeTabId, activePath, activeRoot, previewFile, previewMode(maximized/window/sidebar), openPreviews, shortcuts, popoutWindows, updatedAt`。

**布局与交互渲染**
- 顶栏：品牌/logo、工作区下拉选择（本机位置或宿主工作区列表）、打开按钮、多标签栏（新增/关闭/切换）、双栏开关、预览栏开关、独立窗口按钮、独立窗口数量 chip、设置按钮、SSE 状态点 + 版本号。
- 主区域：双栏布局（可拖分隔条 22%–78%）、右侧 dock（可拖宽度 24%–72%，内部渲染 `FilePreviewTab`）、多标签隐藏/排序。
- 浮窗：可拖动（限制在视口内）、右下角可缩放（最小 320×240）、标题栏按钮（独立窗口/停靠侧栏/最大化/关闭）、`HostMover` 挂载表面。
- 最大化：全屏覆盖层，按钮（独立窗口/还原小窗/停靠侧栏/关闭）。
- 侧列快捷预览栏：快捷项点击切换小窗/关闭，支持移除；显示独立窗口已打开提示。
- 设置弹层：内嵌 `ExplorerPreferences` 与版本/会话信息。
- 底部固定渲染 `PreviewSurfaces`、`MusicCapsule`、parking 容器与 toast。

### 6.5 `popout-client.jsx`（约 402 行）

独立预览窗口应用：
- `PopoutApp` 通过 `boot.winId`/URL `?winId=` 确定窗口；启动调用 `listWindows()` 找到该 `winId` 对应记录与 `states` 中 `fileKey` 的状态，恢复 `file/pdfPosition/media`；找不到文件时报错提示回侧栏重开。
- 打开 SSE（`role:'popout', fileKey, winId`）：
  - `hello`：合并服务端最新 `pdfPosition`。
  - `preview-state`（忽略自身的 `sourceId`）：合并 `pdfPosition`，`applyMediaSnapshot(host, media, {seek:false})`。
  - `popout-close`：窗口被主端关闭/停靠时 `window.close()`。
  - `agent-command`：`close-popout`/`close-window` 关闭窗口。
- 每 600ms 把 `previewMode:'popout', file, pdfPosition, media` 发布到 `/sync`（JSON 去重；首次仅在确有媒体/PDF 状态时才发）。
- `pagehide`/`beforeunload`：`keepalive` 调用 `/window/close`，reason `'closed'`。
- 顶部按钮：`停靠归位`（发送最终状态 → `/window/close` reason `'docked'` → `window.close()`）、`关闭`（发送最终状态 → reason `'closed'` → 关闭）。
- 媒体恢复：`handleReady` + 250ms 轮询（最多 40 次）等待 video/audio 或音乐播放器就绪后恢复播放位置。
- 渲染：标题栏（文件图标/名称、同步状态点、按钮）+ `PreviewBoundary`/`Preview`，沙箱/主题样式同主工作台。

---

## 7. 前端 UI 层 `src/ui/`（47 个文件）

> 标记说明：`打包` 表示能从 `app.bundle.js` 或 `preview-window.bundle.js` 的入口依赖图到达；`旧宿主` 表示只被上游 DSH `src/client/main.js` 等引用，Antigravity 构建未打包（但仍保留且部分有单测，不要误以为改它会生效）。

### 7.1 核心浏览与预览模块

| 文件 | 状态 | 职责 |
| :--- | :--- | :--- |
| `explorer.js` | 打包 | 资源管理器核心 React 组件（约 991 行）：面包屑/历史前进后退/上级、工作区范围模式与本机模式切换、地址栏双击编辑与路径校验、列表/网格视图（localStorage 按路径记忆）、名称/修改时间排序、Ctrl/Shift 多选、单击文件即打开底部内联预览、双击按 `fileDoubleClick` 策略调用 `activate`、Enter 强制 `smart`、右键菜单（复制/剪切/粘贴/重命名/删除/新建文件夹/在文件管理器显示/复制路径/打开预览/使用本机程序运行/引用到对话框）、工作区内搜索（220ms 防抖）、收藏夹下拉、拖拽到对话框/标签/预览页、底部可拖拽内联预览分栏（16%–86%）、`bindFileActions` 暴露 `refresh/rename/reveal/locate/historyStep/goUp/clearPreviewFile`。导出 `Explorer` 与 `ExplorerTitle`。 |
| `preview.js` | 打包/独立 | 预览路由 `Preview`、文件级 `FilePreview`、错误边界 `PreviewBoundary`、`PreviewCover`、`ImagePreview`。按扩展名/MIME 分派：视频 → `VideoPreview`；音频 → `MusicPreview`；Markdown → `MarkdownFilePreview`；Office → `OfficePreview`；PDF → `PdfPreview`；HTML/HTM → `readBytes` 后 Blob `text/html` 沙箱 iframe（`sandbox="allow-scripts"`，直接渲染，不弹封面按钮）；图片 → `ImagePreview`（ticket URL + 缩放平移）；vendor `previewBodies`（模型/压缩包/字体/字幕/TOML/HEX/JCamp/VCD/KiCad/DFU）→ 通用正文（内联首次未确认时显示“查看/解压预览”封面按钮，点击后 `confirmed=true`）；其余 → `TextFilePreview`。 |
| `preview-tab.js` | 打包 | 侧栏/停靠/既有浮窗使用的 `FilePreviewTab`：渲染预览头（`PreviewFileLabel`、窗口按钮）、`dwe-preview-anchor` 并 `movePreview(surface.host, anchor)`、右键菜单、空状态提示、扩展按钮。`readLegacyPreviewAddress` 兼容旧地址。 |
| `preview-tabs.js` | 打包 | `PreviewFileLabel`（预览标签标题，支持拖出/右键菜单/位置回调）与 `headerBackdrop`。 |
| `preview-stack.js` | 打包 | 内联预览栈纯函数：`emptyPreviewStack`、`appendStackPreview`（按路径去重）、`previewInScope`、`openInlinePreview`（替换为单文件栈并保留 confirmed/surface）、`confirmStackPreview`、`removeStackPreviews`。 |
| `preview-surface.js` | 打包/独立 | `isPlaybackFile`、`movePreview(host,destination)`（优先 `moveBefore` 保留 iframe/视频状态，派发 `dwe-preview-will-move`/`dwe-preview-moved` 事件）、`openNativePreview`。 |
| `preview-zoom.js` | 打包/独立 | PDF 与图片缩放/平移：`usePreviewZoom`（Ctrl/Cmd+滚轮缩放 0.25–6、放大后可拖拽平移、缩放锚点保持）、`previewTopInset`（顶部栏遮挡高度计算）、`useMediaViewport`（图片/视频适配窗口、滚轮缩放、拖拽平移、ResizeObserver/move 事件重算）。 |
| `preview-unavailable.js` | 打包/独立 | 不可预览提示，按 `standalone` 区分是否提示“返回文件管理器右击使用本机程序运行”。 |
| `preview-quote.js` | 打包/独立 | `insertPreviewQuote(input,file,{text,location})`（生成引用文本并交给 `input.insertQuote`）、`selectionElement`/`selectionOffset`、`usePreviewQuote`（监听选区，在选区上方/下方定位「引用到对话」浮动按钮，支持 iframe 内选区）。 |
| `quote-message.js` | 打包/独立 | 引用文本格式与摘要：`quoteExcerpt`（截断）、`quoteMessage(file,location,text)`（含 `文件：/位置：/原文：/Explorer 引用结束`）、`quoteNodeId/quoteRule/MessageQuote`（旧宿主消息渲染）。 |
| `pdf-preview.js` | 打包/独立 | PDF.js 集成：从 `/api/.../pdf?file=...` 拉取 `pdf.min.mjs`/`pdf.worker.min.mjs` Blob 后动态 import（避开自定义协议 worker 跨源问题）；`PDFDataRangeTransport` 通过 ticket URL 发 HTTP Range 请求（严格校验 206 与 `content-range`）；按 24 页一批 + IntersectionObserver 懒渲染到 canvas；记录/恢复 `position.page/offset/atTop/horizontal/zoom`；禁用 XFA/eval；失败显示不可预览。 |
| `office-preview.js` | 打包/独立 | Office 查看器：请求 `office-preview` ticket → iframe 加载 `/api/.../office?file=viewer&ticket&name&theme&inset&outlineTop`（`sandbox="allow-scripts allow-same-origin"`）；与 viewer 通过 postMessage 同步 `dwe-office-appearance`（主题/顶部 inset）与 `dwe-office-state`（ready/loaded/failed）；15s 启动超时；选区引用支持 Word 表格/段落字符位置、PPT 幻灯片/对象、Excel 单元格文字与网格区域（触发 copy 事件取文本）。 |
| `markdown.js` | 打包/独立 | 零依赖 CommonMark/GFM 子集解析器：`markdownExtensions = {md, markdown, mdown, mkd}`、`isMarkdownFile`（注意不含 `mdx`）、`resolveMarkdownAsset`（仅解析本地相对/绝对图片路径，拒绝 http/https/data/协议路径，防远程请求）、`parseMarkdown`（标题/段落/围栏代码/缩进代码/引用/列表/任务项/表格/分隔线/硬换行）、`parseInline`（强调/删除线/行内代码/链接/图片/换行/转义，原始 HTML 按纯文本保留防注入）。 |
| `markdown-preview.js` | 打包/独立 | `MarkdownDocument`/`MarkdownFilePreview`：通过 `disks.read` 读取 ≤2 MB 文本，渲染上限 512 KB（超出提示看源码）；本地图片用 `disks.imagePreview` ticket 加载；支持“预览/源码”切换并按文件记忆；支持 `file.line` 定位到源码行对应块；划词引用带行号范围（`第 x 行 至 第 y 行`）。 |
| `text-preview.js` | 打包/独立 | 虚拟化文本查看器：`TextFilePreview` 调用 `disks.readTextWindow` 分页（128 KB/段，支持上/下一段），`TextPreview` 按 2048 字符/32 行分块虚拟滚动并动态测量高度；支持 `file.line` 滚动定位；选区引用计算行列号（`第 x 行第 y 列`）；大文件未读完提示。 |
| `video-preview.js` | 打包/独立 | 视频预览：先生成缩略图/海报（`makeThumbnail`，6s 超时）；首次显示播放按钮，点击后 `onConfirm` 并建立媒体源；优先 `disks.playback` 流式 ticket URL，遇到错误/无法 seek 时 `bufferMediaSource` 读入 Blob 并恢复进度；播放控制条（播放/暂停/重播、进度条、拖拽 seek）、尺寸/宽高比适配。 |
| `music-preview.js` | 打包/独立 | 音频预览卡片 `MusicPreview` 与全局最小化音乐胶囊 `MusicCapsule`：封面、标题/艺术家（`readAudioTags` 解析 ID3/FLAC 封面）、进度条、播放/暂停、最小化/恢复。 |
| `music-player.js` | 打包/独立 | 全局单例音乐播放器 store：`tracks` 引用计数缓存、`retainTrack/releaseTrack/primeMusic/toggleMusic/seekMusic/stopMusic/minimizeMusic/restoreMusic/leaveMusicPreview`、`subscribeMusic/musicSnapshot/subscribeMusicProgress/musicProgress`、`readMusicPlayback/seekMusicPlayback`（供独立窗口同步）、`trackKey` 按小写路径归一化；≤32 MB 音频优先整段读取 Blob，否则流式 + 失败回退。 |
| `audio-tags.js` | 打包/独立 | 解析 MP3 ID3v2/ID3v1 与 FLAC 元数据（标题/艺术家/专辑/封面图片），对封面尺寸限制与 MIME 规范化。 |
| `media-controls.js` | 打包/独立 | 媒体控制 SVG 图标/按钮/进度条组件（`mediaIcon/mediaButton/MediaProgress`）。 |
| `media-source.js` | 打包/独立 | 媒体源打开策略：`openMediaSource` 优先 `disks.playback` ticket，失败回退 `disks.readBytes` Blob；`bufferMediaSource` 整段拉取 Blob；`mediaCanSeek` 检查可寻址区间；`releaseMediaSource` 释放 blob URL。 |
| `thumbnail.js` | 打包/独立 | `makeThumbnail`（用 `disks.thumbnail` ticket URL 加载图片并并发限制 3）与 `Thumbnail` 组件。 |
| `preview-float-dock.js` | 打包 | 预览窗口操作按钮 `PreviewWindowButtons`（侧栏打开/小窗打开/最大化/添加侧列快捷/最小化/返回预览窗/关闭，依据 `preferredPreviewMode` 排序）、`PreviewFloatControls`、以及上游风格的 `PreviewFloatDock`（侧列快捷槽位拖拽排序、按速度释放/弹簧动画、批量关闭菜单）。AGY 工作台主要用 `PreviewWindowButtons`。 |
| `preview-shortcut-drop.js` | 打包 | 侧列快捷栏拖拽落点判定纯函数 `shortcutDropTarget`。 |
| `preview-shortcut-rail-motion.js` | 打包 | `createShortcutRailMotion`：侧列快捷栏 FLIP/折叠/关闭动画与槽位测量。 |
| `preview-shortcut-release.js` | 打包 | 快捷项拖拽释放的速度采样、弹簧动画和到达动画：`shortcutReleaseVelocity/shortcutReleaseImpulse/createShortcutSpring/animateShortcutArrival/releaseShortcut`。 |
| `file-menu.js` | 打包 | 通用右键菜单 `FileMenu`、删除确认 `DeleteDialog`、重命名输入 `RenameDialog`（支持键盘/焦点管理）。 |
| `preview-file-menu.js` | 打包 | `usePreviewFileMenu`：预览标签右键菜单（本机打开、在文件管理器显示、重命名、发送到对话、复制路径等）。 |
| `favorites.js` | 打包 | 收藏夹 localStorage store（键 `dsh-workspace-explorer.favorites`）：`useFavorites`、`add/toggle/remove/clear/rename` 与 `Favorites` 下拉面板（支持拖拽排序/收藏）。 |
| `extension-controls.js` | 打包 | 扩展按钮渲染：`IconButton`、`folderExtensionContext`、`previewExtensionContext`、`ExtensionButtons`、`PreviewExtensionButtons`；当前扩展注册表为空，所以工具栏/预览区默认无额外扩展按钮。 |
| `composer-drop.js` | 打包 | 拖拽与发送到对话：`beginPreviewTabDrag`、`insertPaths`、`installConversationPathDrop`（旧 DSH DOM 拖放）、`sendComposerFiles`（有宿主 `insertComposerItems` 时走引用桥，否则模拟 paste/drop）、`useComposerDrop`（文件/文件夹/预览标签拖往侧栏标签、预览页、对话输入框）。AGY 中主要用其 `useComposerDrop` 的 `startDrag`/`send` 与 `sendComposerFiles` 桥接路径。 |
| `drag-icon.js` | 打包 | 拖拽跟随图标 `createDragIcon/cloneTabIcon/createTabDragIcon`。 |
| `drop-overlay.js` | 打包 | 拖放高亮覆盖层 `createDropOverlay/createDropFrame/createSidebarDropOverlay`。 |
| `file-open-policy.js` | 打包 | 智能双击策略：`nativeOpenExtensions`（`exe/com/bat/cmd/msi/msp/scr/pif/cpl/lnk/url/reg/hta/vbs/vbe/jse/wsf/wsh/msc/appref-ms`，以及 `command/workflow/action/app/desktop/appimage`）、`fileExtension`、`isNativeOpenFile`、`resolveDoubleClickAction(action,name)`（`smart`/空 → 原生类返回 `native`，其余 `sidebar`；显式动作原样返回）。 |
| `file-icon.js` | 打包/独立 | 按扩展名映射图标（archive/code/document/html/image/markdown/pdf/presentation/spreadsheet/video/audio/folder/drive/default；README/CHANGELOG/CONTRIBUTING 视为 Markdown）；`fileIcon(name,kind,size)`，可选宿主 `primitives.FileTypeIcon` 装饰。 |
| `interface-icon.js` | 打包/独立 | 把 `interface-icon-assets.js` 中的 SVG 字符串转为 React 图标：`icon(name,size,child)`、`mountIcon`；对 SVG 内 `id` 做唯一前缀避免冲突。 |
| `interface-icon-assets.js` | 打包/独立 | **自动生成**（`scripts/make-interface-icons.mjs`），包含 67 个界面图标的 viewBox/markup。不要手改，改 `assets/interface-icons/*.svg` 后运行 build。 |
| `file-size.js` | 打包/独立 | `formatSize(bytes)`。 |
| `platform.js` | 打包/独立 | 由 `navigator.platform` 判断 `isMac/isLinux/supportedPlatform`，提供 `localHomeLabel/fileManagerLabel/trashLabel/pathPlaceholder/selectionModifier`。 |
| `workspace.js` | 打包/独立 | 前端 Sidecar 访问层：`getSidecarToken/getWinTicket/resolveSidecarUrl/sidecarFetch`（优先 `window.sidecar.fetch` 相对路径）；`disks` 封装所有文件 API：`list/locate/openBatch/openLocal/read/readTextWindow/readBytes/documentPreview/officePreview/imagePreview/releasePreview/thumbnail/playback/stage/paste/createFolder/rename/recycle/search`，自动附加 `x-agy-workspace-explorer: 1`。 |
| `preferences.js` | 打包 | `ExplorerPreferences` 设置界面：使用 `client/preferences.js` 的 schema 渲染下拉/开关，分组展示标签页作用域、文件打开预设、双击动作、内联预览方式、小窗尺寸、手势开关与方向映射、动效、收藏/工作区按钮显示等。 |
| `styles.js` | 打包/独立 | 约 1863 行的 `explorerCss` 字符串：所有 `dwe-*` 组件样式、明暗主题变量、预览布局、动画、Markdown/文本/PDF/Office/视频/音乐胶囊/右键菜单/对话拖拽样式等。 |

### 7.2 仅上游 DSH 使用的 UI 文件（未进 AGY bundle）

| 文件 | 职责（上游保留） |
| :--- | :--- |
| `card-icon.js` / `my-pc-icon.js` | 自动生成的内联 SVG 图标（来自 `assets/card-icon.svg`、`assets/my-pc.svg`），仅旧版 guide card 使用。 |
| `horizontal-wheel.js` | 把垂直滚轮转横向滚动（旧侧栏标签栏用）。 |
| `preview-pin.js` | `HiddenPreviewTabs`：旧 DSH 侧栏隐藏预览标签条。 |

---

## 8. 客户端宿主兼容层 `src/client/`（20 个文件）

> 该目录混合了两类代码：Antigravity 构建实际引用的 4 个模块，以及从上游 DSH 迁移保留、但 **未进入 AGY bundle** 的 DSH 宿主适配模块。修改前先确认 `app.bundle.js` 依赖图（见 §13.4）。

| 文件 | 是否进 AGY bundle | 职责 |
| :--- | :--- | :--- |
| `preferences.js` | 是 | 偏好 schema/默认值/持久化：`tabScopes`、`buttonDisplays`、`conversationFileViews`、`fileDoubleClickActions`（含 `smart` 与“始终使用本机程序打开”）、`inlinePreviewActions`、`fileOpenPresets`（浏览后细看/会话旁阅读/窗口阅读/全屏阅读）、`quickFloatMinimizeActions`、`gestureDirections/gestureActions`；`preferencesVersion = 2`；`normalize` 含 v1→v2 迁移（旧默认 `native` 迁移为 `smart`，v2 显式 `native` 保留）；`createPreferences(registry)` 读写 localStorage `dsh-workspace-explorer.preferences`，支持订阅、跨窗口 storage 事件。 |
| `mouse-gestures.js` | 是 | 鼠标手势识别：右键拖拽（含直线度/曲率判断、阈值 6px、采样 2px、长按菜单 650ms、方向反馈），返回卸载函数；输出方向映射给工作台调用历史/上级。 |
| `preview-drop.js` | 是 | 桌面文件拖入预览页辅助：`previewPageAt/visiblePreviewPage/createPreviewPageOverlay/isDesktopFileDrag/installDesktopPreviewDrop`；被 `composer-drop.js` 与工作台拖放逻辑引用。 |
| `preview-float-size.js` | 是 | 小窗尺寸与模糊覆盖计算：`previewFloatSize`、`previewFloatCenter`、`placePreviewFloat`、`translatePreviewFloat`、`previewFloatBlurPercent = 40`；被偏好默认值与旧浮窗逻辑引用。 |
| `main.js` | 否 | 上游 DSH 插件主入口 `apply(ctx)`（约 2182 行）：注册设置、侧栏标签、`createPreviewCollections`、浮窗/快捷键、原生文件打开、扩展效果等。**Antigravity 构建不会加载它**；仅用于保留上游能力与部分测试参考。 |
| `conversation-drop.js` | 否 | 旧 DSH 会话文件按钮拖拽到资源管理器/预览（`changedFileButton/installConversationDrop`）。 |
| `native-file-open.js` | 否 | 旧 DSH 原生文件打开服务探测（`createNativeFileOpener`，按 `remote.*` 命名空间注册；有单测覆盖）。 |
| `preview-collections.js` | 否 | 旧 DSH 预览标签集合状态机（`createPreviewCollections`：持久化、恢复、停靠/浮窗/快捷迁移、路径重命名、关闭清理）；有多个单测覆盖。 |
| `preview-float-backdrop.js` | 否 | 旧 DSH 浮窗覆盖侧栏模糊/遮罩逻辑（`exceedsPreviewFloatCoverage/installPreviewFloatBackdrop`）；有单测。 |
| `preview-float-dock.js` | 否 | 旧 DSH 浮窗停靠控制器（`createPreviewFloatDock`：动画、折叠、快捷键飞行、释放）；注意 UI 层同名 `src/ui/preview-float-dock.js` 才是部分打包的。 |
| `preview-shortcut-motion.js` | 否 | 旧 DSH 快捷项打开/关闭的 FLIP 动画（`createPreviewShortcutMotion`）。 |
| `preview-windows.js` | 否 | 旧 DSH 浮窗/停靠窗格识别与拖动（`isFloatingPane` 及位置捕获/恢复）；有单测。 |
| `sidebar-close.js` | 否 | 旧 DSH 侧栏关闭保护、空侧栏恢复、引导页保护（有单测）。 |
| `sidebar-fade.js` | 否 | 旧 DSH 折叠/展开侧栏淡入淡出。 |
| `sidebar-header-controls.js` | 否 | 旧 DSH 侧栏头部按钮注入与布局（约 418 行）。 |
| `sidebar-layout-state.js` | 否 | 旧 DSH 侧栏布局 localStorage 读写 `dsh-workspace-explorer.layout:*`；有单测。 |
| `sidebar-motion.js` | 否 | 旧 DSH 侧栏打开/关闭交叉淡入与网格动画（有单测）。 |
| `sidebar-split.js` | 否 | 旧 DSH 双栏分屏合并/拆分控制。 |
| `sidebar-tab-drag.js` | 否 | 旧 DSH 侧栏标签拖拽交互。 |
| `sidebar-width.js` | 否 | 旧 DSH 侧栏宽度拖拽调整。 |

---

## 9. 扩展机制与顶层常量

### 9.1 `src/extensions/`

- `index.js`：当前 `export const extensions = createExtensionRegistry([]);`（空扩展列表；新增扩展按注释在此导入并加入数组）。
- `registry.js`：
  - 区域 `extensionAreas`：`sidebar-shortcuts`、`preview-actions`、`file-footer`、`file-toolbar`。
  - `createExtensionRegistry(definitions)`：校验 feature `id`/setting label/options/default、按钮 id/area/icon/label/run，生成按区域索引的冻结注册表，提供 `features`、`buttons(area)`、`read(id,values)`、`accepts(id,value)`。
  - `reportExtensionError(id,error)` 统一记录错误。
  - `installExtensionEffects(preferences)`：根据偏好变化启停带 `activate(value)` 的副作用，处理 cleanup 和错误隔离（目前无 feature，返回空卸载函数；单测验证机制）。

### 9.2 `src/` 根目录常量

| 文件 | 职责 |
| :--- | :--- |
| `audio-types.js` | `audioTypes` 映射（mp3/wav/ogg/oga/m4a/aac/flac/opus → MIME）、`audioType(path)`、`isAudioFile(path)`（额外识别 ac3/aiff/alac/amr/ape/wma 等仅用于图标判断）。 |
| `thumbnail-types.js` | 图片/视频扩展名到 MIME 映射：`thumbnailType(path)`（png/jpg/jpeg/webp/gif/bmp/ico/avif/apng/jfif/heic/heif/tif/tiff；mp4/m4v/webm/mov/mkv/ogv/avi/wmv/mpeg/mpg/3gp）。 |
| `document-types.js` | `officeExtensions = Set(['doc','docx','xls','xlsx','ppt','pptx'])`、`officeAssetsPath`、`pdfAssetsPath`、`previewTicketLifetime = 2h`。 |
| `desktop-capability.js` | 旧 DSH 页面能力探测（`__DSH_WORKSPACE_EXPLORER_LOCAL_FILES__`、`dsh-app:` 协议、loopback）；AGY bundle 未引用，`main.js` 旧路径使用。 |

---

## 10. 离线预览引擎与 `src/vendor/`

### 10.1 预览注册与 UI 引擎（`src/vendor/ui/`）

- `views.js`（约 2322 行）：`dsh-preview-extra` 的浏览器端预览集合。导出 `previewNamespace`、`PREVIEW_IDS`（model/archive/media/font/subtitle + `extra-views` 的 id）、`previewLocales`（中英文案）、`previewDefinitions`（格式定义）、`previewCss`、`previewBodies`（id → React 组件）。
  - `ModelPreviewBody`：解析 3D 模型并用 Canvas2D 软件渲染（交互：拖拽旋转、滚轮缩放、右键/Shift 拖拽平移、双击复位、线框开关、自动抽样）。
  - `ArchivePreviewBody`：压缩包条目树/列表、按需读取条目并预览文本（≤200 KB）或图片、防 zip bomb 提示、最多渲染 2000 行。
  - `MediaPreviewBody`：备用媒体预览（AGY 主路径实际走 `video-preview.js`/`music-preview.js`）。
  - `FontPreviewBody`：FontFace 加载字体，展示样张、字母/数字/字号阶梯，提示扩展名与内容格式不匹配。
  - `SubtitlePreviewBody`：解析 SRT/VTT/ASS/SSA（≤1 MB、最多 3000 条），列表/原文切换。
  - 引入 `extraDefinitions` 扩展 TOML / Intel HEX / JCAMP-DX / VCD / KiCad / DFU。
- `extra-views.js`（约 913 行）：上述 6 种扩展格式定义、中文/英文案、样式与正文：
  - `TomlPreviewBody`（TOML 解析为表格）
  - `HexPreviewBody`（Intel HEX 记录、地址范围、入口、十六进制视图）
  - `JcampPreviewBody`（JCAMP-DX 谱图解析 + Canvas 绘制，保峰抽样）
  - `VcdPreviewBody`（IEEE 1364 VCD 时间刻度/信号波形 Canvas 绘制）
  - `KicadPreviewBody`（KiCad 6+ `.kicad_sch`/`.kicad_pcb` S 表达式解析 + 原理图/电路板绘制、缩放平移）
  - `DfuPreviewBody`（USB DFU / ST DfuSe 容器信息、CRC 校验）

### 10.2 压缩包解析 `src/vendor/archive/`（7 文件）

| 文件 | 职责 |
| :--- | :--- |
| `index.js` | 统一 API：`listArchive/readEntry/readEntryText/buildTree/detect/formatBytes/...`；限额 `maxEntries: 5000`、`maxEntryBytes: 32MB`、`maxTotalBytes: 128MB`，用 WeakMap 跟踪累计解压预算；输出 `truncated/notes/hint`，不抛未知格式错误。 |
| `detect.js` | 魔数优先 + 扩展名兜底识别；**实际支持 `zip` / `tar` / `gzip` / `tar.gz`(.tgz)**；`7z`/`rar`/`xz`/`bz2` 明确返回 `supported:false` 和用户提示（虽然 `previewDefinitions` 列出了这些扩展名，引擎会显示不支持说明）。 |
| `zip.js` | ZIP 解析：EOCD（含最小 ZIP64 支持）、中央目录、extra fields、UTF-8/GBK/latin1 文件名解码、条目读取（stored/deflate，加密条目返回 `ENCRYPTED`）。 |
| `tar.js` | tar 解析：ustar（含 prefix）、GNU 长名 `L/K`、PAX `x/g`、按偏移读取条目。 |
| `gzip.js` | gzip 头解析与 `DecompressionStream('gzip')` 解压（带缓存与字节上限）。 |
| `inflate.js` | 基于浏览器标准 DecompressionStream 的字节解压与能力检测。 |
| `util.js` | 字节工具、U16/U32/U64（LE/BE）、CRC32、文件名规范化、文本解码/分类（UTF-8/GBK/latin1）、`ArchiveError`。 |

### 10.3 专用格式解析 `src/vendor/formats/`（8 文件）

| 文件 | 支持格式/职责 |
| :--- | :--- |
| `toml.js` | TOML v1.0 子集解析（键/表/表数组/数组/内联表/日期时间等），输出表格章节。 |
| `ihex.js` | Intel HEX 记录解析、地址范围/入口计算、`formatHexDump`。 |
| `jcamp.js` | JCAMP-DX（`.jdx`/`.dx`）谱图解析与行解码。 |
| `vcd.js` | IEEE 1364 Value Change Dump 解析：时间刻度、作用域、信号跳变。 |
| `kicad.js` | KiCad 6+ S 表达式解析，`.kicad_sch` 原理图与 `.kicad_pcb` 电路板几何数据。 |
| `dfu.js` | USB DFU 后缀与 ST DfuSe（`DfuSe` + Target）多镜像解析、CRC32。 |
| `gltf.js` | glTF 2.0 / GLB 解析，输出三角形汤给 3D 渲染器。 |
| `text.js` | 文本格式共用 `toBytes`/`decodeUtf8`。 |

### 10.4 3D 模型 `src/vendor/model/`（7 文件，含 `package.json`）

| 文件 | 职责 |
| :--- | :--- |
| `detect3d.js` | 统一入口 `parseModel(filename,bytes)` 与内容嗅探；**支持 `stl/obj/ply/gltf/glb`**；对 3mf/3ds/fbx/dae/off/amf/step/iges/x3d/wrl 明确返回不支持提示。 |
| `stl.js` / `obj.js` / `ply.js` | STL（二进制/ASCII）、Wavefront OBJ、PLY（ASCII/`binary_little_endian`）解析。 |
| `common.js` | 字节/文本工具、包围盒、面法线、网格收尾。 |
| `renderer.js` | 无依赖 Canvas2D 软件 3D 渲染器：场景构建、相机、投影、可见三角形裁剪/深度排序、着色批次、鼠标交互视图（`createModelView`）。 |
| `package.json` | vendor 模型子目录元数据（上游保留）。 |

### 10.5 其它 vendor

- `src/vendor/motion-spring/index.js`（+LICENSE.md/README.md）：MIT 许可的弹簧物理生成器 `spring`，被旧浮窗/快捷释放动画与打包依赖引用。
- `src/ui/interface-icon-assets.js` 由 `scripts/make-interface-icons.mjs` 根据 `assets/interface-icons/*.svg` 生成；图标脚本会拒绝含 `<script>`/`<foreignObject>`/`<image>`/`<style>`/`on*`/外链的 SVG，并替换颜色为 CSS 变量/currentColor。

### 10.6 `assets/` 静态资源

| 路径 | 内容 |
| :--- | :--- |
| `assets/logo.svg` | 插件 logo（`/assets/logo.svg` 与 `plugin.json` 使用）。 |
| `assets/card-icon.svg`、`my-pc.svg` | 旧 DSH guide card 图标源（已生成到 `src/ui/card-icon.js`、`my-pc-icon.js`）。 |
| `assets/interface-icons/` | 67 个界面 SVG 源文件；构建时重写 `src/ui/interface-icon-assets.js`。 |
| `assets/pdf-engine/` | 共 198 个文件：`LICENSE`、`build/pdf.min.mjs`、`build/pdf.worker.min.mjs`（PDF.js 5.6.205）、`cmaps/` 169 个 `.bcmap`、`standard_fonts/` 16 个 Foxit/Liberation 字体 + 许可、`wasm/` 10 个文件（jbig2/openjpeg/qcms wasm、openjpeg fallback js、许可）。 |
| `assets/office-engine/` | 5 个文件：`viewer.html`、`viewer.js`、`office-engine.embed.js`（README 标注 office-engine 0.14.2）、`LICENSE`、`THIRD_PARTY_LICENSES.txt`。viewer 从查询参数读取 `ticket`/`name`/`theme`/`inset`/`outlineTop`，通过 postMessage 与父页面通信。 |

---

## 11. 功能专题说明

### 11.1 格式预览路由表

| 文件类型/扩展名 | 识别入口 | 预览组件/引擎 | 备注 |
| :--- | :--- | :--- | :--- |
| MP4/M4V/WebM/MOV/MKV/OGV/AVI/WMV/MPEG/MPG/3GP | `thumbnailType` → video | `VideoPreview` | 流式 ticket + Range；失败回退 Blob；先显示封面/播放入口 |
| MP3/WAV/OGG/OGA/M4A/AAC/FLAC/OPUS | `audioType` | `MusicPreview` + `MusicCapsule` | 全局播放器、ID3/FLAC 封面、音乐胶囊 |
| PNG/JPG/JPEG/WEBP/GIF/BMP/ICO/AVIF/APNG/JFIF/HEIC/HEIF/TIF/TIFF | `thumbnailType` → image | `ImagePreview` / vendor Media | 图片预览 ticket；缩放/拖拽平移；浏览器不支持的解码格式会失败提示 |
| PDF | `extension === 'pdf'` | `PdfPreview` | PDF.js 5.6.205 + Range 分页 + CMap/标准字体/WASM |
| DOC/DOCX/XLS/XLSX/PPT/PPTX | `officeExtensions` | `OfficePreview`（office-engine iframe） | 主题/inset 同步；划词引用（Word 表格/段落、PPT 幻灯片、Excel 单元格/区域）；启动 15s 超时 |
| HTML/HTM | `extension === 'html'|'htm'` | Blob URL + `<iframe sandbox="allow-scripts">` | 自动渲染，不要求先点封面；不加载外部资源策略由浏览器执行 |
| Markdown：`.md/.markdown/.mdown/.mkd` | `isMarkdownFile` | `MarkdownFilePreview` | 本地图片解析（远程图片不请求）；512KB 渲染上限；预览/源码切换；行号引用；注意 `.mdx` 不在此集合，走文本预览 |
| 3D：STL/OBJ/PLY/GLTF/GLB | `previewDefinitions` model | `ModelPreviewBody` + `vendor/model` | Canvas2D 软件渲染；大模型自动抽样 |
| 压缩包：ZIP/JAR/WAR/APK/TAR/GZ/TGZ | archive | `ArchivePreviewBody` + `vendor/archive` | 实际支持 zip/tar/gzip/tar.gz；`7z/rar/xz/bz2/zst` 会提示暂不支持 |
| 字体：TTF/OTF/WOFF/WOFF2 | font | `FontPreviewBody` | FontFace 样张 |
| 字幕：SRT/VTT/ASS/SSA | subtitle | `SubtitlePreviewBody` | 解析条目，≤1MB/3000 条 |
| TOML | `extraDefinitions` toml | `TomlPreviewBody` | 解析为键/表视图 |
| HEX | ihex | `HexPreviewBody` | Intel HEX 记录/地址范围/入口 |
| JDX/DX | jcamp | `JcampPreviewBody` | JCAMP-DX 谱图 |
| VCD | vcd | `VcdPreviewBody` | 数字波形 |
| KiCad：`.kicad_sch`/`.kicad_pcb` | kicad | `KicadPreviewBody` | 原理图/PCB 绘制 |
| DFU | dfu | `DfuPreviewBody` | USB DFU / DfuSe |
| 其他文本/代码/JSON/YAML/CSV/日志等 | 兜底 | `TextFilePreview` | 128KB 分页、UTF-8/GB18030、虚拟滚动、行号引用 |

### 11.2 预览展示形态

1. **底部内联预览**：`Explorer` 单击文件写入 `previewStack`（`openInlinePreview`），底部 `dwe-preview-mount` 挂载 `inline::` 表面；可拖拽分隔条。
2. **右侧栏停靠（dock）**：`promotePreview` 将文件加入工作台 `stack` 并打开 `.agy-we-dock`，通过 `FilePreviewTab` 挂载普通表面。
3. **内部浮动小窗（float）**：`floatPreview`，自由拖动/缩放，标题栏可停靠/最大化/独立窗口/关闭。
4. **最大化（max）**：`fullscreenPreview` 覆盖工作区。
5. **侧列快捷预览（rail）**：`addShortcut` 把文件加入快捷栏，可一键浮窗切换/移除；可由“添加到侧列快捷键”模式产生。
6. **系统级独立预览窗口（popout）**：`openStandalone` → 服务端签发票据 → Edge/Chrome `--app` 窗口加载 `/preview-window`；通过 SSE 与主界面同步 PDF 位置、视频/音频播放状态，支持「停靠归位」。

### 11.3 智能双击与本机打开

- 偏好 `fileDoubleClick` 默认 `smart`（`fileOpenPresets` 第一个预设“浏览后细看”）。
- `resolveDoubleClickAction`：
  - `smart`/空 → 若扩展名在 `nativeOpenExtensions` 返回 `native`（右侧栏不打开）；否则 `sidebar`。
  - 显式 `preview`（小窗）/`sidebar`（侧栏）/`fullscreen`（最大化）/`shortcut`（加侧列快捷）/`reveal`（文件管理器显示）/`native`（本机程序）。
- `nativeOpenExtensions`：`exe com bat cmd msi msp scr pif cpl lnk url reg hta vbs vbe jse wsf wsh msc appref-ms command workflow action app desktop appimage`。
- 本机打开链路：`Explorer.openWithSystem` → `.bat/.cmd`（Windows）走 `disks.openBatch` → `/api/.../open-batch` → PowerShell worker → `ExplorerShell.OpenBatch`（`ShellExecuteExW`），以正确窗口方式启动批处理；其余走 `disks.openLocal` → `/api/.../open-local` → `openLocalPath`：Windows 用 PowerShell `Invoke-Item -LiteralPath '...'`（失败返回 409 `Windows 无法使用默认程序打开此文件`），`reveal` 用 `explorer.exe /select,<path>`；macOS `open`/`open -R`；Linux `xdg-open`。
- Enter 键始终强制 `smart`；右键菜单可随时“使用本机程序运行”。

### 11.4 划词引用到对话

1. 预览组件（Markdown、Text、Office）通过 `usePreviewQuote` 监听选区并弹出「引用到对话」按钮；Office 在 iframe 内通过 `sandbox="allow-scripts allow-same-origin"` 共享同源可访问 `contentDocument`（注意宿主为 `plugin://` 时 `location.origin` 可能为 `"null"`，代码有降级）。
2. 点击后 `insertPreviewQuote` 生成 `quoteMessage(file, location, text)`，调用 `quoteBridge.getInput(sessionId).insertQuote` → `addArtifactComment`。
3. `sidecar.ui.addArtifactComment` 向 Antigravity 对话框添加待发送评论；`sidecarViewLink` 指向 `sidecar://agy-workspace-explorer/explorer/?file=...`；独立浏览器环境降级为复制剪贴板。
4. `rules/AGENTS.md` 与 `skills/workspace-explorer/SKILL.md` 要求 Agent 交付文件时自动附上该协议链接（1–3 个逐个附；>3 个主文件 + 总链接；路径用正斜杠并对空格/括号/`#` 做 percent-encoding）。

### 11.5 文件管理与跨平台

- 浏览：盘符/根目录、面包屑、前进/后退/上级、地址栏直接输入路径、收藏夹、列表/网格、修改时间/名称排序、工作区范围模式（限制越界）。
- 操作：复制/剪切/粘贴（系统剪贴板级联，支持与系统文件管理器互通）、新建文件夹、重命名、删除到回收站/废纸篓、属性搜索、在系统文件管理器中显示、复制路径。
- 安全边界：服务端对工作区模式启用 `underPath` + `realpath` 校验，路径穿越/符号链接跳出返回 403；拒绝删除/操作工作区根目录或磁盘根目录；写操作串行；禁止跟随符号链接复制/回收（要求在本机文件管理器处理）。

### 11.6 独立窗口同步协议（SSE）

事件列表：
- `hello`：连接建立后推送 `{clientId,state,states,windows,context}`；role=main 还会补发排队 `agent-command`。
- `ping`：15s 心跳。
- `preview-state`：`{fileKey,path,name,state:{previewMode,file,pdfPosition,media},previewMode,sourceId,updatedAt}`；同文件广播、排除来源。
- `context-update`：主窗口活动上下文。
- `agent-command`：`{id,createdAt,action,path,line,mode,winId,...}`。
- `popout-opened` / `popout-close` / `popout-closed`：窗口列表维护与停靠/关闭触发。
- 状态同步内容：PDF 阅读位置（`pdfPosition`）、音视频当前时间/暂停/静音/音量（`media`）、音频音乐胶囊状态（`media.music`）。

### 11.7 设置与偏好

- 偏好存储键：`dsh-workspace-explorer.preferences`（同时同步到服务端 `kv`）。
- 关键默认值（`preferencesVersion: 2`）：
  - `tabScope: 'global'`；`conversationFileView: 'split'`；`previewFloatPercent: 40`；
  - `fileDoubleClick: 'smart'`；`inlinePreviewAction: 'window'`；`newTabPreviewOpen: true`；
  - `quickFloatMinimize: 'composer'`；`motionEnabled: true`；`initialSidebarPercent: 30`；
  - `workspaceTabsAutoCollapse: true`；`favoritesDisplay: 'auto'`；`workspaceButtonDisplay: 'auto'`；
  - `gesturesEnabled: true`；`gestures: {left:'back', right:'forward', up:'up', down:'none'}`；`extensions: {}`。
- 4 个文件打开预设（`fileOpenPresets`）：浏览后细看（默认，双击 smart）、会话旁阅读（全部侧栏）、窗口阅读（全部小窗）、全屏阅读（全部最大化）。
- 历史迁移：v1（无 `preferencesVersion`）中默认写入的 `native` 会自动迁移为 `smart`；v2 显式保存的 `native` 会保留。

### 11.8 MCP 工具与 Agent 指令

`bin/mcp-server.mjs` 提供 stdio JSON-RPC MCP 服务（支持 `initialize`、`ping`、`tools/list`、`resources/list`、`prompts/list`、`tools/call`、通知忽略）：
- `explorer_open_path`：`{path, line?, mode?}`，`mode ∈ reveal|dock|float|maximized|native`；映射到 Sidecar action `open-path`。
- `explorer_preview_file`：`{path, line?, mode?}`，`mode ∈ dock|float|maximized`，默认 `dock`；映射到 action `preview-file`。
- `explorer_get_active_state`：`{includeStates?, includeWindows?}`，映射到 action `context`，返回 `context/windows/stateCount` 及可选 `states/windows`。
- 发现 Sidecar：`--sidecar-info` → `<dataDir>/sidecar-info.json` → `AGY_PLUGIN_DATA` → `AGY_DATA_DIR` → `~/.gemini/antigravity/agy-workspace-explorer-sidecar.json` → `<tmpdir>/agy-workspace-explorer/sidecar-info.json`；请求带 `x-sidecar-token`，超时 6s。
- 若无主工作台 SSE 客户端连接，指令在 `PreviewSessionHub` 排队（最多 32 条），待主界面连接后自动执行，工具返回 `queued:true`。
- 主工作台执行 `open-path`/`preview-file`（见 §6.4 `openPathInApp` 与 SSE 事件处理）。

---

## 12. 构建、校验、测试与运维

### 12.1 npm 脚本

| 命令 | 实际行为 |
| :--- | :--- |
| `npm run build` | 运行 `scripts/build-agy.mjs`：先执行 `make-interface-icons.mjs` 重新生成 `src/ui/interface-icon-assets.js`，再用 esbuild 打包两个 IIFE（`platform: browser`, `target: chrome110`, `inject: inject-globals.js`, `NODE_ENV=production`, 不压缩、无 sourcemap、`legalComments: none`）。输出 `app.bundle.js`（入口 `src/agy-bridge/boot.js`）与 `preview-window.bundle.js`（入口 `src/agy-bridge/popout-boot.js`）。 |
| `npm run verify` | 运行 `scripts/verify-bundle.mjs`：检查 4 个清单 JSON 合法且无 BOM、name/version、sidecar `has_web_ui=true` 与双入口；扫描 `src/sidecars/scripts/tests/bin/skills/rules` 下 js/mjs/jsx/json/html/css/md 及根目录 md/js/mjs/jsx 的 UTF-8 无 BOM；检查 HTML placeholder/`/preload.js`/bundle 引用；检查 bundle 大小/不含 `@deepseek-ai/`、`__ModuleLoader__`、npm/unpkg/jsdelivr/cdnjs 等外链、包含 `/api/agy.workspaceExplorer`、`AGY_SIDECAR_BOOT`、标记头与偏好键、popout 包含窗口同步端点；检查 PDF/Office 资源数量与 logo。 |
| `npm test` | `node --test tests/*.test.mjs`。当前 77 个测试，Windows 上 75 pass / 2 skipped（Linux desktop routes、macOS JXA 需对应平台）；无 fail。 |

### 12.2 测试文件说明

| 测试文件 | 覆盖内容 |
| :--- | :--- |
| `tests/agy-backend.test.mjs` | Sidecar 鉴权/状态/HTML 引导/离线资产/旧前缀；文件 API 浏览/文本/字节/Range/文件管理/越界；PreviewSessionHub SSE 广播/票据/队列；HTTP 窗口开关同步与 Agent 指令；跨平台独立窗口计划；宿主路径/URI/查询参数/引用桥；MCP JSON-RPC 与工具转发。 |
| `tests/plugin-manifest.test.mjs` | `sidecar.json` 扩展名无重复并包含全量文件查看关键扩展名。 |
| `tests/file-open-policy.test.mjs` | `isNativeOpenFile`/`resolveDoubleClickAction` 智能双击规则。 |
| `tests/file-open-preferences.test.mjs` | 默认 smart 预设、v1 native→v2 smart 迁移、显式 v2 native 保留、预设匹配。 |
| `tests/extensions.test.mjs` | 扩展 registry 校验、toggle 持久化与副作用启停清理。 |
| `tests/markdown.test.mjs` | Markdown 识别/解析（标题/表格/代码/列表/引用/内联/安全 HTML/本地图片解析等）。 |
| `tests/pdf-assets.test.mjs` | PDF 资源路由与资产可用性。 |
| `tests/native-file-open.test.mjs` | 旧 DSH 原生文件打开器服务优先级与错误处理。 |
| `tests/linux-files.test.mjs` | Linux 桌面路由、暂存剪切、工作区边界（Windows 上 skip）。 |
| `tests/macos-files.test.mjs` | macOS JXA 临时目录复制、缺失重命名（Windows 上 skip）。 |
| `tests/platform-paths.test.mjs` | POSIX/Windows 路径操作、预览集合路径规范化、布局状态、音频 trackKey。 |
| `tests/preview-float-backdrop.test.mjs` | 浮窗覆盖率/模糊逻辑与偏好组合。 |
| `tests/preview-float-placement.test.mjs` | 浮窗/停靠识别与预览集合放置。 |
| `tests/preview-float-size.test.mjs` | 浮窗尺寸计算（普通/竖屏/宽屏）。 |
| `tests/preview-shortcut-drop.test.mjs` | 快捷拖拽落点、释放速度、弹簧与动画关键帧。 |
| `tests/preview-tabs.test.mjs` | 预览集合持久化/恢复/固定/转移/重命名与布局存储。 |
| `tests/sidebar-motion.test.mjs` | 旧 DSH 侧栏开关/交叉淡入/减少动效逻辑。 |
| `tests/sidebar-recovery.test.mjs` | 旧 DSH 空侧栏恢复、引导保护、固定预览恢复。 |

### 12.3 安装与同步

- 开发源目录：`<repo-root>`（所有修改在此进行并运行 build/verify/test）。
- 已安装目录：`%USERPROFILE%\.gemini\config\plugins\agy-workspace-explorer`（macOS / Linux 为 `~/.gemini/config/plugins/agy-workspace-explorer`），为运行副本、不含 `node_modules`。修改后需把变更文件（含新增文件/构建产物/文档）同步过去，并在安装目录运行 `node scripts/verify-bundle.mjs`。
- **后端变更**（`src/host/*.js`、`sidecars/explorer/server.mjs`、`bin/mcp-server.mjs`）需要重启 Sidecar 才能生效：从 discovery JSON 读取当前 `pid`，结束进程后 Antigravity 宿主会自动以新端口/新 token 重启并重写 discovery 文件；随后重新读取 discovery JSON。**前端/静态资源变更**重新加载页面即可。
- 独立窗口调试：`AGY_WINDOW_DRY_RUN=1` 时仅返回启动计划不真正拉起；`AGY_BROWSER_EXE` 可指定 Chromium 可执行文件路径。
- 状态文件调试：可用 `POST /api/agy.workspaceExplorer/state`（带 `x-sidecar-token`）写 `{key,value}`；面板仍打开时直接改文件可能被后续状态同步覆盖。

---

## 13. 已知坑位、约束与修改指南

### 13.1 必须遵守的约束

1. **UTF-8 无 BOM**：所有源文件、JSON、Markdown 必须 UTF-8 无 BOM；`npm run verify` 会扫描根目录 md 与源码目录。
2. **不要手改 bundle**：`sidecars/explorer/public/*.bundle.js` 由 `npm run build` 生成；改源码后重新构建并同步产物。
3. **Antigravity 与上游 DSH 入口不同**：AGY 走 `src/agy-bridge/boot.js`/`workbench.jsx`；`src/client/main.js` 与 `src/client/sidebar-*` 等未进 AGY bundle，改它们不会影响 AGY 界面。
4. **相对 URL 优先**：前端请求必须经 `sidecarFetch()`/`window.sidecar.fetch` 发相对路径，不能硬编码 `http://127.0.0.1:<port>`（`plugin://` 下会跨源失败）。
5. **同一文件的 inline 与 dock 表面分离**：`PreviewManager` 的内联 key 带 `inline::` 前缀；改 surface 相关逻辑时同时处理普通 key 与 `inline::` key（特别是 `updatePdfPosition`、`renamePath`）。
6. **直接链接行为**：`openPathInApp` 通过 `actions.locate` 仅选中定位（不再调用会打开内联预览的 `reveal`）；无显式 `mode` 时 `?file=` 默认 `dock` 打开右栏预览，不要再叠加底部预览，除非需求明确要求。
7. **HTML 预览自动渲染**：`waiting` 条件只对带 vendor `Body` 的格式生效，HTML/HTM 不走封面确认；修改 `preview.js` 时保留此行为。
8. **Windows 本机打开**：`openLocalPath` 用 `Invoke-Item -LiteralPath`（PowerShell 5.1 不支持 `Start-Process -LiteralPath`）；`.bat/.cmd` 通过 `open-batch` 的 `ShellExecuteExW` 启动。不要把这两个混用。
9. **偏好迁移**：`preferencesVersion=2`；v1 的 `native` 默认会自动变 `smart`，显式 v2 `native` 必须保留；插件默认预设是“浏览后细看”（smart）。
10. **不要手动改 `~/.gemini/config/config.json`**：卸载旧插件使用 AGY Market 官方 CLI；旧 `antigravity-sidecar-studio` 已卸载，旧 `config.json` 中的 stale sidecars 条目保留但无害；所有文件查看统一由本插件接管。
11. **不执行 `git commit`**；工作区根目录其他无关目录（`blindspot_seg/`、`report*.pptx`、`antigravity-api-patch/`、`image/`、根 `GEMINI_TASK.md` 等）不要改动。
12. **完成后追加回执**：在 `TASK.md` 末尾追加 `## 执行回执（AGY）` 记录修改文件、偏离与校验结果。

### 13.2 容易误判的格式边界

- `.mdx` 在 sidecar 扩展名列表中，但 `markdownExtensions` 只含 `md/markdown/mdown/mkd`，因此 `.mdx` 实际走文本预览。
- 压缩包 UI 定义列出 `7z/rar/xz/bz2/zst`，但 `vendor/archive/detect.js` 明确对 `7z/rar/xz/bz2` 返回不支持提示；实际可解压预览的是 `zip/jar/war/apk`、`tar`、`gzip`、`tar.gz/tgz`。不要向用户宣称支持 7z/RAR 解压。
- 3D 仅支持 `stl/obj/ply/gltf/glb`；其他格式（3mf/fbx/step 等）返回可读的暂不支持提示。
- 图片/视频支持取决于浏览器原生解码器；HEIC/HEIF/AVI/MKV 等可能无法在 Chromium 中解码，会显示不可预览或播放失败提示。
- Office 支持六个扩展名（doc/docx/xls/xlsx/ppt/pptx）均路由到 office-engine；复杂遗留格式/宏文档的实际渲染能力以 office-engine 为准，当前实机验证以 PPTX 为主。
- PDF/Office 离线资源没有 CDN 回退；缺资源会直接失败，`verify` 会检查 PDF/Office 资源数量。

### 13.3 常见需求的修改入口

| 需求 | 主要修改文件 |
| :--- | :--- |
| 新增可预览格式 | `src/vendor/ui/extra-views.js`（新 Body/定义）或 `views.js`；接入 `src/ui/preview.js`；若走直接图片/PDF/Office 则扩展 `thumbnail-types.js`/`document-types.js`；`sidecars/explorer/sidecar.json` 增加扩展名；`tests/plugin-manifest.test.mjs` 补必要断言；重新 build/verify/test。 |
| 调整双击/本机打开策略 | `src/ui/file-open-policy.js`、`src/ui/explorer.js`（`activate/openWithSystem`）、`src/client/preferences.js`（动作枚举/默认/预设/迁移）、`src/host/files.js`（`openLocalPath`/`open-batch`）、`src/host/ExplorerShell.cs`/`shell-files.js`；对应单测。 |
| 修改工作台布局/预览四态 | `src/agy-bridge/workbench.jsx`、`src/agy-bridge/adapter-css.js`、`src/ui/preview-tab.js`、`src/ui/preview-tabs.js`、`src/ui/preview-float-dock.js`、`src/ui/styles.js`。 |
| 修改本机文件 API/安全边界 | `sidecars/explorer/server.mjs`、`src/host/files.js`、`src/ui/workspace.js`、`src/agy-bridge/host-adapter.js`；对应 `tests/agy-backend.test.mjs`。 |
| 修改独立窗口/同步 | `sidecars/explorer/server.mjs`（window 路由）、`src/host/standalone-window.js`、`src/host/preview-session-hub.js`、`src/agy-bridge/popout-client.jsx`、`workbench.jsx`（SSE/popout 分支）。 |
| 修改 MCP 工具 | `bin/mcp-server.mjs`（TOOLS/schema/调用）、`mcp_config.json`、`src/agy-bridge/workbench.jsx`（agent-command 分支）、`rules/AGENTS.md`、`skills/workspace-explorer/SKILL.md`；`tests/agy-backend.test.mjs`。 |
| 添加扩展按钮/功能 | `src/extensions/index.js`（注册 definitions）、`src/extensions/registry.js`（校验/副作用）、`src/ui/extension-controls.js`（槽位渲染）；偏好设置中的 `extensions` 自动读写。 |
| 修改 Agent 文件交付规范 | `rules/AGENTS.md`、`skills/workspace-explorer/SKILL.md`；保持链接前缀 `sidecar://agy-workspace-explorer/explorer/`。 |
| 调整界面图标 | 修改 `assets/interface-icons/<name>.svg`，运行 `npm run build` 自动更新 `src/ui/interface-icon-assets.js`。 |

### 13.4 快速确认某文件是否进 AGY 包的方法

- 入口：`src/agy-bridge/boot.js`（主包）与 `src/agy-bridge/popout-boot.js`（独立窗口包）。
- 从入口做静态 relative import 递归（忽略 type-only 动态字符串）即可得到依赖图。当前实测：
  - **主包依赖**包含：`agy-bridge/{adapter-css,boot,host-adapter,quote-bridge,workbench}`、`client/{mouse-gestures,preferences,preview-drop,preview-float-size}`、`extensions/{index,registry}`、`ui/` 中除 `card-icon/horizontal-wheel/my-pc-icon/preview-pin` 外的大部分文件、以及 `vendor/{archive,formats,model,motion-spring,ui}` 全部。
  - **独立窗口包依赖**包含：`agy-bridge/{adapter-css,host-adapter,popout-boot,popout-client,quote-bridge}`、`client/{preferences,preview-float-size}`、`extensions/{index,registry}`、预览核心 `ui`（pdf/office/markdown/text/video/music/media/thumbnail/zoom/quote/workspace 等）与 `vendor/` 全部。
  - **不进任何 bundle**：`src/client/main.js`、`conversation-drop.js`、`native-file-open.js`、`preview-collections.js`、`preview-float-backdrop.js`、`preview-float-dock.js`、`preview-shortcut-motion.js`、`preview-windows.js`、`sidebar-*.js`、`src/desktop-capability.js`、`src/ui/{card-icon,horizontal-wheel,my-pc-icon,preview-pin}.js`、`src/host/*`（服务端运行时使用）、`sidecars/explorer/server.mjs`、`preload.js`、`bin/mcp-server.mjs`。

---

## 14. 修改后的标准自检清单

```powershell
cd <repo-root>
npm run build
npm run verify
npm test
```

1. 确认构建成功且 bundle 大小正常；`verify` 输出 `VERIFY OK`（含 UTF-8 无 BOM、PDF/Office 资源数量）。
2. 确认 `npm test` 无新增失败（Windows 预期 2 skipped：Linux/macOS 用例）。
3. 若改前端：同步 `sidecars/explorer/public/*` 与源码到已安装插件目录，重新加载 Antigravity 插件页面，检查控制台无 `ConsoleErrors`/失败网络请求；预览、双击、侧栏/独立窗口关键路径抽测。
4. 若改后端：同步到安装目录后在安装目录运行 `node scripts/verify-bundle.mjs`；重启 Sidecar（读 discovery JSON 的 pid → 结束进程 → 等宿主自动重启 → 重读 discovery JSON 获取新端口/token）；验证健康接口/状态持久化/文件 API。
5. 若改 MCP：重启 Sidecar 并重载 MCP 进程，验证 `tools/list` 与工具调用转发。
6. 清理测试临时文件与状态测试残留；仅保留用户原有工作台状态。
7. 在 `TASK.md` 末尾追加 `## 执行回执（AGY）`（修改文件列表、方案偏离、本地校验结果，如实说明未验证项）。
