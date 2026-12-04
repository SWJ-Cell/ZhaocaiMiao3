# AGENTS.md

本文件给接手的编码 agent（Codex / GPT）自动读取用。动手之前先读完本文件，再看 `HANDOFF.md`。

## 这是什么

「招财喵」——大学生记账省钱 APP 的视觉与交互设计作业。核心交付两件东西：

1. 可运行的高保真原型 HTML（源在 `app/index.html`，另有公网在线版）
2. 可一键导入 Figma、把原型重建成原生图层的本地 dev 插件（打包成 zip）

用户现在要的是 Figma 原型交付：15 个画板、原型连线、可复用组件库。全部用 Figma 原生能力，不用第三方。

## 环境

- Windows + PowerShell 7（pwsh）。这台机器上 Bash 不可用，别写 bash 命令。
- 工作目录含中文和数字：`C:\Users\施汪杰\Doubao\chats\2026-11-30\new-chat`
  PowerShell 里路径一律加引号，文件操作用 `-LiteralPath`。
- Python 命令名是 `python`，不是 `python3`。
- 需要写含中文的 .ps1 时用 `pwsh -ExecutionPolicy Bypass -File xxx.ps1` 运行，避免编码问题。

## 文件角色（必须分清源和产物）

**源文件，可以改：**

- `app/index.html` — 原型的唯一真源。15 个界面状态、交互 JS、`__UI_CAPTURE__` 截图控制器都在这里。
- `app/assets/*.jpg` — 6 张插画素材。
- `ui.template.html` — 插件 UI 模板。里面有隐藏 iframe 量测器、`hotspot()` 热点映射、`dumpFrame()` 节点导出。
- `figma-plugin/code.js` — Figma 主线程。把节点清单重建成原生图层、写原型 reactions、生成组件库。
- `figma-plugin/manifest.json` — 已定稿，非必要不动。
- `gen_online.py`、`build_ui.py` — 构建脚本。

**产物，禁止手改（改了下一次构建就被覆盖）：**

- `figma-plugin/ui.html`（约 980 KB，离线内嵌版）← 由 `build_ui.py` 生成
- `app/index-online.html` ← 由 `gen_online.py` 生成
- `招财喵-Figma导入插件.zip` ← 由 Compress-Archive 打包

## 三条命令

改完 `app/index.html` 或 `ui.template.html` 之后必须重建：

```powershell
cd "C:\Users\施汪杰\Doubao\chats\2026-11-30\new-chat"
python build_ui.py
node --check "figma-plugin\code.js"
```

重新打包：

```powershell
Compress-Archive -Path "figma-plugin\*" -DestinationPath "招财喵-Figma导入插件.zip" -Force
```

zip 解压后根目录必须直接是 `manifest.json` / `code.js` / `ui.html` / `使用说明.md` 四个文件，**不能有外层文件夹**，否则 Figma 导入识别不到。

## 硬约束（破坏任何一条都会直接报错或白屏）

1. **不要 `figma.createPage()`。** Figma Starter 免费版只有 3 页，建第 4 页直接报错。所有画板、组件库一律挂 `figma.currentPage`。
2. **插件全程离线。** `manifest.json` 的 `networkAccess` 是 `["none"]`，不要加 CDN 域名、不要 `fetch` 外链。图片全部 base64 内嵌进 `ui.html`。
3. **内嵌 HTML 里的 `</` 必须转义成 `<\/`。** 原型自带 `</script>`，不转义会把插件自己的内联脚本提前截断，现象是"插件窗口里把 JS 源码当文字显示出来"。`build_ui.py` 已处理，不要绕开它手写 `ui.html`。
4. **字体加载必须有兜底。** `figma.loadFontAsync` 会失败，把 `null` 赋给 `fontName` 会抛 TypeError 并中断整段生成。`mkText()` 里已回退到 Inter Regular；新增文本一律用 `addText(parent, ...)`，不要直接 `figma.createText()`。
5. **每个组件变体单独 try/catch。** 一组组件抛错会中断整个组件库，现象是"画布上一个组件都没有"。现有代码已隔离，改动时保留。

## 改完自检清单

- `node --check figma-plugin\code.js` 通过
- `figma-plugin/ui.html` 里 `</script>` 只出现 1 次（出现多次说明脚本被截断）
- 15 个界面的 label 没有被改名（`code.js` 靠 label 精确匹配做跳转目标，改名等于断线）
- `python build_ui.py` 输出的图片数 = 6
- zip 大小在 690–710 KB 之间

## 发布限制（重要）

在线版原型托管在豆包 CDN，需要通过豆包侧的 `FileBatchUpload` 上传，**Codex 这边没有这个工具**。改完原型如果要更新在线链接，必须让用户手动上传 `app/index-online.html`，或者换一个你能访问的托管。不要假装已经发布。

## 现在的待办

见 `HANDOFF.md` 末尾「未完成事项」，优先级已排好。
