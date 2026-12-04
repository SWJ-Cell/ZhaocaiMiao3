# 开始制作招财喵 3.0
1. 将本压缩包解压到 Windows 桌面，打开其中「招财喵3.0」文件夹。
2. 在 Codex 打开该文件夹作为项目工作区；不要只打开单个 HTML。
3. 在 Codex 安装并授权 Figma 官方插件（或 CLI 配置远程 MCP：`codex mcp add figma --url https://mcp.figma.com/mcp`，按提示授权）。具体入口随版本变化。
4. 在 Figma 新建可编辑 Design 文件，复制链接。若账户没有 MCP 写入权限，使用本地插件路线。
5. 把 `CODEX-启动指令.txt` 的内容发给 Codex，并替换末尾的 Figma 链接。

## 文件说明
- AGENTS.md：新版自动读取指令；DESIGN-3.0.md：完整改版需求。
- references/reference.webp：用户提供的主要视觉参考。
- app/、figma-plugin/、构建脚本：2.0 源码基础。
- baseline/：2.0 可运行离线 HTML 和插件 ZIP，供对照。
- HANDOFF.md、AGENTS-2.0-history.md、shots/、doc/、deliver/：历史交接和设计材料，不是 3.0 验收依据。

本包是开发准备包，不是已实现的 3.0。尚未连接你的 Figma，也未执行新版设计和客户端测试。
