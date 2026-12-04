# 招财喵 3.1 / 3.2 视觉验收样板

[Figma 样板分区](https://www.figma.com/design/OZnVU78LueSnYazDZA95f9?node-id=25-403)

这是视觉验收阶段。13 个状态覆盖启动、三步互动引导、账单、衣帽间、小屋、我的，以及试穿、摸猫、体验账单和家具开关反馈。目标为标准款 iPhone 17 的 402 × 874 逻辑点，GitHub `main` 与 Figma 的 3.0 分区作为基线保留。

## 视觉

六套原画分别为草莓烘焙师、抹茶园丁、海盐水手、芋紫观星员、蜜桃滑轮手和朱红鼓手。圆耳、黑褐毛色、弯尾及腮红沿用黑猫识别特征，服装、道具、表情和动作按场景拆开设计。色板补充草莓粉、抹茶绿、海盐蓝、芋紫和蜜桃橙，继续使用米纸、褐墨和朱红。截图位于 `shots/3.2-sample/`。

Figma 文件包含六个装扮组件及五个代表性状态切换。上传通道返回 403，因此 Figma 内另行生成同设定原画。浏览器原型和离线 Dev Plugin 使用同一套带透明通道的原画，适用于画面一致性复核。

## 运行和测试

- 原型入口为 `app/index.html`。离线单文件为 `app/index-online.html`。
- 在根目录执行 `python build_ui.py`、`python gen_online.py` 和 `node --check figma-plugin/code.js`。
- 用 `python -m http.server 3000` 提供预览。安装 Playwright 与 Chromium 后运行 `node tests/sample-32.cjs` 和 `node tests/smoke.cjs`。
- 本地账本沿用 3.0 存储键。样板装扮和小屋状态保存在可选的 `look32` 字段，进入时映射旧装扮，导出及恢复沿用原有账本入口。引导里的 ¥6.50 体验记录只存在于引导内存。
- 在已有 3.0 画板的 Figma Design 文件运行离线插件，可把全部样板以原生图层加入独立分区，并复用原本的二级页面。空文件导入时，指向旧版二级页面的入口需要补充目的画板。
- 确认视觉方向后，再扩展到全部装扮、原创图标、表情、动作、场景和全站逐屏验收。
