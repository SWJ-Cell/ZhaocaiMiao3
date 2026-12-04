# 招财喵 3.0 — Codex 项目指令
先读 README-开始.md、DESIGN-3.0.md、HANDOFF.md、升级说明.md、AGENTS-2.0-history.md，检查实际代码和 references/reference.webp。旧文档是历史资料；与新版需求冲突时以本文件和 DESIGN-3.0.md 为准。当前源码为 2.0 基线，不是已完成的 3.0。

## 工程约束
- 在当前项目根目录运行，不使用历史文档中的绝对路径。Windows PowerShell 路径加引号。
- app/index.html 是原型真源；ui.template.html 是捕获模板；figma-plugin/code.js 是原生导入逻辑。不要手改生成的 ui.html 和 index-online.html。
- 保持插件离线、manifest 网络限制、内嵌脚本转义、字体回退、组件变体异常隔离。使用 addText；不调用 figma.createPage()，使用当前 Page 的 Section。
- 15 屏、6 张图、19 组组件及旧 ZIP 大小不是新版上限；新增状态时同步更新捕获、跳转映射、组件和构建脚本。检查脚本是否支持新增素材格式。
- 先验证 Figma MCP 连接、写入权限与工具能力；使用官方 Figma Skills。无写权限时保留本地 Dev Plugin 交付路线。未经授权不要覆盖已有设计。
- 每阶段实际修改并运行测试，记录证据及未完成事项。不要用静态截图、Toast 或点击跳转冒充真实功能或滑动。
- 构建：python build_ui.py；node --check figma-plugin/code.js；必要时运行 python gen_online.py（生成不等于发布）。重新打包插件时 manifest.json 必须位于 ZIP 根目录。
