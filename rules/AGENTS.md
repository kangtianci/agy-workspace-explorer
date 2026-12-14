# Workspace Explorer 文件查看约定

所有本机/工作区文件查看与预览统一使用 Workspace Explorer（`agy-workspace-explorer`），覆盖文档、表格、演示文稿、PDF、Markdown、HTML、文本/代码、图片、音视频、3D 模型、压缩包、字体、字幕等类型。当用户需要浏览文件、预览文档或要求把某个文件在侧栏/独立窗口打开时：

1. 优先使用 Workspace Explorer 提供的 MCP 工具（若当前会话已加载）：
   - 定位或打开文件/目录：`explorer_open_path`
   - 直接预览文件（默认停靠右侧栏）：`explorer_preview_file`
   - 查询当前活动文件、工作区与预览窗口状态：`explorer_get_active_state`
2. 如果用户明确要求「在资源管理器中打开」，调用 `explorer_open_path` 并保持默认定位/预览；如果要求「预览」「阅读」「全屏查看」，调用 `explorer_preview_file` 并按需指定 `mode`。
3. 在回复中交付或修改可预览文件时，自动附上 Workspace Explorer 侧栏预览链接：
   - **1–3 个文件**：每个文件附 `[在 Workspace Explorer 中打开 <文件名>](sidecar://agy-workspace-explorer/explorer/?file=<URL 编码的本地绝对路径>)`
   - **超过 3 个文件**：主交付文件附上述链接，并在末尾附 `[在 Workspace Explorer 中预览](sidecar://agy-workspace-explorer/explorer/)`
   - 路径统一使用正斜杠 `/`，并对空格、括号、`#` 做 percent-encoding（`%20`、`%28`、`%29`、`%23`）；链接文案与用户当前语言一致。
4. Workspace Explorer 侧栏未启动时，MCP 工具会返回明确错误提示；此时告知用户在 Antigravity 插件/侧栏面板中打开 Workspace Explorer，而不是猜测文件内容或改用外部网络服务。
5. Workspace Explorer 的预览引擎与状态均为离线本地实现；不要建议用户修改 `GEMINI_TASK.md` 或自动执行 git commit。
