# 招财喵 3.0 交接

[打开 Figma 设计、组件和原型](https://www.figma.com/design/OZnVU78LueSnYazDZA95f9)

## 运行与文件

- `app/index.html` 是可直接双击打开的单文件原型真源。账单、预算、目标、挑战、收藏和个人资料由同一个本地账本驱动。
- `VISUAL-3.0.md` 是视觉与插画规范，包含角色标准、品牌色、辅助色和排版。黑猫和配件为可继续替换的统一临时矢量，2.0 图片保留供对照。
- `shots/3.0/` 是 402 × 874 下的 47 张页面和交互状态截图。历史截图及 2.0 基线留在原目录。
- `figma-plugin/` 是原生导入插件源码和生成的离线 UI。`deliver/招财喵3.0-Figma插件.zip` 可以解压后导入。
- `app/index-online.html` 是当前同源的可托管单文件。仓库更新不改变旧 2.0 外链。

## HTML 原型

第一次打开进入启动和三步引导。可以跳到初次设置，也可以沿用示例。从第二次起直接进入账单。五个底栏页面均有点击与左右滑动。账单侧滑、周期横滑、横向卡片和边缘返回按局部优先级处理。记账弹层打开期间暂停底层导航，支持拖动和放弃草稿确认。

金额以整数分保存。月度预算使用选定周期的支出扣减，账单详情、编辑、删除和撤销均更新同一个账本。实际收藏、挑战、虚拟元宝、攒钱存入、设置和 JSON 导出恢复使用同一版本化存储。演示数据以打开页面时的本地日期为准。选择隐藏金额不会加密备份中的数据。提醒为原型内设置，暂不接入系统通知。

## Figma

Figma 页面按视觉规范、组件库、启动和主导航、二级和交互状态、低保真流程分区。画板采用独立 Frame、Text 和 Vector，颜色使用局部变量，操作按钮和五个底栏项使用组件变体及实例。按钮文案可作为文字属性编辑。一级页面及长内容使用独立滚动容器，卡片轨道使用横向滚动。HTML 的方向锁定、表单校验、持久化、按实体变化的金额和动态奖励在浏览器里运行。Figma 播放的是代表性状态及连接。点击返回使用 Figma 的历史，边缘拖动返回预设上一级。

## 构建与测试

在仓库根目录执行：

```sh
python build_ui.py
python gen_online.py
node --check figma-plugin/code.js
python -m http.server 3000
```

安装 Node Playwright 和 Chromium 后，在服务器运行时执行 `node tests/smoke.cjs`。可用 `CHROMIUM_PATH` 指定 Chromium，用 `ZCM_URL` 指定 HTML 原型地址。测试使用 402 × 874，覆盖鼠标与 Chromium 模拟触摸、账本联动、撤销、卡片横滚、预算纵滚、详情边缘返回、月切换、收藏、挑战、愿望、备份和恢复。

截图已经逐屏复核并修正网格拉伸、主操作比例和插画位置。Figma 画布已截图复核，服务端确认 47 个高保真画板、14 个低保真画板、289 条点击反应和 59 条拖动反应，连线目标无缺失。Figma 客户端播放和 iPhone 17 实机 Safari 仍需验收。

## 3.3 参考图版

[进入统一 Figma 演示](https://www.figma.com/proto/OZnVU78LueSnYazDZA95f9?node-id=53-543) · [查看可编辑设计分区](https://www.figma.com/design/OZnVU78LueSnYazDZA95f9?node-id=53-542) · [HTML 单文件及逐屏截图](https://github.com/SWJ-Cell/ZhaocaiMiao3/tree/review/3.3-reference-screens/shots/3.3-reference-review)

- 正式分区沿用既有画板，旧版分区仍可访问。62 个既有状态替换为原生图层，新增入账后的日历、预算和魔法装扮小屋。验收用的空账单、超支、空收藏和金额校验通过同分区的边界状态板查看。
- Figma 的记账为预设演示。收据示例为食堂午饭 ¥12.00，成功页可进入新增账单后的日期列表与余额 ¥1,876.80 的预算。紫色魔法装扮试穿可进入小屋预览。HTML 中金额、日期贴纸、预算和保存的装扮来自同一份本地状态。
- Figma 实际截图确认预算入账后为 ¥123.20 和 6.2%。对照图中的财务卡渐变仍需补入。账单、票据、日历、预算、衣帽间、试穿和小屋沿用原参考构图及独立矢量，画面细节仍有差异。
- 现有素材主要沿用六套样板装扮。36 套装扮、60 个原创图标、24 个独立场景、12 种表情、16 种动作、全套低保真及每个控件的交互动效还未验收。未执行真机 Safari 或全量 Figma 播放验收。

### 构建与可复核结果

```sh
python design/3.3/build_sample.py
python gen_online.py
node --check figma-plugin/reference-motion/code.js
python -m http.server 3036
```

使用 Chromium 与 Playwright 运行 `ZCM_URL=http://127.0.0.1:3036/app/ node tests/motion-33.cjs`。已覆盖实际保存、日历贴纸、账单余额、预算、鼠标悬停、保存穿搭和小屋开灯。

### Figma Dev Plugin 补充

Figma Starter 的 MCP 调用达到上限后，财务卡渐变和快速记账的原生悬停、95% 按压状态留在 `figma-plugin/reference-motion/`。旧版离线导入插件仍可单独使用。在可编辑的 Figma 桌面版中，通过「插件 → 开发 → 从清单导入插件」选择该目录下的 `manifest.json`，选中正式分区的「账单」画板再运行。补充插件已通过 JavaScript 语法检查，尚未在 Figma 桌面版实际运行。

## 3.3 校园记账体验

[从 Figma 账单首页进入示例](https://www.figma.com/proto/OZnVU78LueSnYazDZA95f9?node-id=53-987) · [查看校园账本画板](https://www.figma.com/design/OZnVU78LueSnYazDZA95f9?node-id=107-1365)

HTML 原型的食堂、奶茶和公交按钮预填账户、备注和分类，确认保存才入账。首页和预算使用同一个生活费周期计算日均额度。到账日默认每月 1 日，可调为 1–28 日。原月度分类预算仍按自然月统计。已超出的分类会显示建议减少的后续日均支出。

旅行纪念物从实际存入推导。已保存的愿望不会重置。新示例账本自 24% 开始，便于演示首次存入后解锁。宿舍 AA 将本人份额在同一保存操作中计入餐饮账单，室友收款状态可逐人编辑，收齐即为结清。分摊移除后保留独立账单，原有分摊记录按其已收人数兼容显示。

Figma 提供预设样例画板，日期、币值计算、存入和收款持久化由 HTML 实现。执行 `node tests/campus-flow.cjs` 可复核快捷入账、预算更新、两个里程碑、室友结清及重新加载后的数据。

## 3.3 校园手账美术

封面改用邮票与校园窗景，账单首页以日均可用额度和三张校园票根为视觉锚点，最近账单归在一张连续票纸上。柠檬窗边小屋沿用封面窗外的教学楼、春花和树影，晴空阁楼仍独立。两处窗景由同一个 `design/3.3/sample/assets/campus-landscape.svg` 派生。室内背景、猫咪、星灯、手账和里程碑道具分别叠放，沿用原有触控目标。Figma 保留旧图层，新的窗景、票纸与标签可以继续编辑。

[新版三屏浏览](shots/3.3-campus-art/preview.png) · [Figma 启动画板](https://www.figma.com/design/OZnVU78LueSnYazDZA95f9?node-id=53-543)
