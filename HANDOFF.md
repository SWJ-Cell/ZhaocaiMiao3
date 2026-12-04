# 招财喵 · Figma 原型交付交接文档

> 给接手的编码 agent 看的。先读 `AGENTS.md` 拿硬约束和命令，本文给全貌。

## 1. 任务是什么

「招财喵」是给大学生用的记账省钱 APP，做一个**可演示的高保真原型**，交付两件东西：

1. **在线原型** — 单文件 HTML，能直接点，15 个界面都能走通
2. **Figma 原生稿** — 一个本地 dev 插件，跑一次就把原型重建成 Figma 原生图层（真文本、真矩形、真图片、真组件），并且自动写好原型连线

验收看三件事：能点通、图层可编辑、组件能复用。不是要一张静态截图，是要别人能在 Figma 里继续做设计。

## 2. 当前状态

- 原型：**已完成**。15 个界面，内容去重过两轮，交互齐全（分类单选、开关、收藏、打卡、Toast 反馈、弹层、二级页右滑进出）。
- 在线链接：`https://aka.doubaocdn.com/s/Abz7n9q2GO`（2026-12-02 验证可访问）
- 插件：**可用**。15 屏 + 自动连线（点击）+ 19 组组件库。最新 zip `招财喵-Figma导入插件.zip`（704,968 字节）
- 设计方案文档：飞书 `https://my.feishu.cn/docx/NHiTdc61DozncvxX2Trcl7hnnth`（documentId `NHiTdc61DozncvxX2Trcl7hnnth`），本轮未改动

用户最新诉求：**"我就做左右滑动"**。目前插件写的连线还是点击触发，横滑导航没落地。这是最高优先级待办。

## 3. 目录地图

```
new-chat/
├─ app/
│  ├─ index.html          原型唯一真源（15 states + 交互 + __UI_CAPTURE__）
│  ├─ index-online.html   产物：素材换公网 URL 的单文件版，用于上传
│  └─ assets/             6 张 jpg 插画
├─ figma-plugin/
│  ├─ manifest.json       api 1.0.0，main=code.js，ui=ui.html，networkAccess=["none"]
│  ├─ code.js             主线程：建图层 / 写 reactions / 建组件库
│  ├─ ui.html             产物（980 KB，离线内嵌），由 build_ui.py 生成，别手改
│  └─ 使用说明.md          给用户看的导入步骤
├─ ui.template.html       插件 UI 模板：隐藏 iframe 量测器 + hotspot() + dumpFrame()
├─ build_ui.py            把 index.html + 6 图 base64 内嵌 → ui.html
├─ gen_online.py          assets 换公网 URI → index-online.html
├─ 招财喵-Figma导入插件.zip  最终交付包
├─ doc/                   设计方案 Doc 的画布 HTML 与截图（与插件无关，别误改）
├─ deliver/               app-prompt.txt、upload-map.txt（历史交付材料）
└─ shots/                 上一轮 review 截图
```

`code.js` 里的行号会随改动漂移，**按函数名定位，不要按行号**。核心函数：

- `font(family, weight)` — 带候选回退的字体加载，失败返回 null
- `mkText / addText / mkRect / mkBox / mkSvg` — 造节点的小工具
- `makeNode(n, imgs)` — 把一条节点描述变成 Figma 节点
- `buildLibrary(page)` — 生成「组件库」画板，19 组组件集中在 `DEFS` 数组里
- `build(msg)` — 主流程：建 15 屏 → 写连线 → 建组件库 → 缩放视野

## 4. 架构：两段式管线

关键设计是**插件自己不解析 HTML**。它开一个隐藏 iframe 把原型渲染出来，让浏览器自己算布局，再把量测结果交给主线程重建图层。这样圆角、渐变、投影、文字行高都不用手写规则去猜。

流程：

1. `ui.html`（在插件窗口的隐藏 iframe 里）写入 `index.html` 全文，等待 1.2s
2. 逐个调用 `__UI_CAPTURE__.states[i].go()`，跳到对应界面，再 `dumpFrame()` 量一遍
3. `postMessage({type:'build', states, images})` 把结果发给 `code.js`
4. `code.js` 按描述重建节点、写 reactions、建组件库

### 节点数据契约（改 `dumpFrame` 就是改这个）

```js
// 矩形 / 卡片 / 任何有背景的盒子
{t:'rect', x,y,w,h, radius:[tl,tr,br,bl], bg:{r,g,b,a},
 gradient:{angle, colors:[{r,g,b,a}]} | null,
 stroke:{top:{w,c}, ...}, effect:{x,y,blur,c}|null, o, name, act}

// 文本（按 Range 量真实包围盒，所以不会和 CSS 行高错位）
{t:'text', x,y,w,h, text, size, weight, family, lh, ls, align, col, o, name, act}

// 图片
{t:'img', x,y,w,h, radius, src, o, name, act}

// 矢量图标（把 currentColor 替换成实际颜色后存 outerHTML）
{t:'svg', x,y,w,h, html, o, name, act}
```

`act` 是连线意图，三种取值：

- `{nav:'账单首页'}` — 跳到某个界面（值是界面的 label，必须精确匹配）
- `{back:true}` — 返回上一级
- `null` — 不连线（纯装饰或状态切换）

### 连线机制

`dumpFrame` 给每个热点起了语义名（`hotspot()` 负责），`build()` 里按 **「画板 id + 图层名」** 分组，每组挑一个代表图层（面积最大、且优先矩形，因为矩形带填充更好点中），把 reaction 写到它身上。目标屏找不到就静默跳过，不会报错。

所以：**改 `hotspot()` 的命名或改界面 label，等于改连线拓扑**。两边必须成对维护。

## 5. 15 个界面（顺序固定，label 是跳转锚点）

1. 账单首页 `home`
2. 记一笔弹层 `modal`
3. 预算页 `tab-budget`
4. 攒钱页 `tab-goal`
5. 省钱星球 `tab-planet`
6. 账单详情 `sub-bill`
7. 月度统计 `sub-stat`
8. 分类预算详情 `sub-budget-cat`
9. 新建攒钱目标 `sub-goal-new`
10. 目标详情 `sub-goal-detail`
11. 攻略详情 `sub-guide`
12. 消息中心 `sub-messages`
13. 我的 `sub-profile`
14. 设置 `sub-settings`
15. 记账成功 `sub-result`

前 4 个是底部 tab 主界面（加弹层），6–15 是二级页。每个画板 402×874。

## 6. 设计 token（改色必须同步两边）

| 用途 | 值 |
|---|---|
| 手账米黄底 | `#FBF1DC` |
| 纸面白 | `#FFFDF8` |
| 朱红（主色域） | `#E2482E` |
| 深朱红 | `#B93220` |
| 元宝金（CTA） | `#F6B93B` |
| 褐墨（正文） | `#2E1B12` |
| 分区色 | 蓝紫 `#6C6BD9`、薄荷 `#6FBF8F`、粉 `#F28AAE`、青 `#5BB8A6`、浅金 `#FBE7B8` |
| 圆角 | 外壳 30 / 卡片 20 / 控件 12 / 胶囊 999 |
| 字体 | Nunito + 中文回退 PingFang SC，字重 800 / 700 / 600 |
| 底部 tab 高 | 68px |

两个必须知道的坑：

- **白底上的薄荷绿文字不能用 `#6FBF8F`**，对比度只有 2.17:1，评审门会拦。要用 `#5DA078`。
- 首页 hero 是朱红渐变色块，上面压一块上浮白壳（`margin-top:-62px`），这个层次关系在 Figma 里是靠图层顺序 + 裁剪实现的，别拆散。

内容真值（改文案时对齐，别乱编）：今日支出 ¥22.40、今日收入 +¥0.00、待记 1 笔、连续打卡 12 天、本月预算剩余 ¥628.50 已用 68%、本月已存入 ¥360 / 目标 ¥500、目标「毕业去云南旅行」¥3,100/¥5,000、「降噪耳机」¥420/¥1,200。

## 7. 组件库：19 组

生成在 15 屏**正下方**的「组件库」画板上（`y = H + 120`，`x = 0`）。每组用 `figma.createComponent()` 建变体，命名 `状态=xxx`，再 `combineAsVariants` 合成组件集，最后加 VARIANT 属性「状态」。

- 分类胶囊 Chip（108×38）默认 / 选中
- 主按钮 Button（168×52）默认 / 已完成
- 收藏 Bookmark（52×52）未收藏 / 已收藏
- 开关 Switch（46×28）关 / 开
- 底部 Tab 项（64×64）未选中 / 选中
- 封面选择框 Cover（84×84）未选 / 已选
- 图标按钮（38×38）白底 / 虚线描边
- 悬浮 FAB（140×54）默认
- 流水行 Row（362×66）支出 / 收入
- 信息卡片 Card（362×120）容器
- 目标卡 Goal（362×262）进行中 / 已完成
- 攻略卡 Guide（362×186）未收藏 / 已收藏
- 成就徽章 Badge（108×112）已解锁 / 已锁定
- 统计小块 Stat（110×64）
- 备注输入框 Memo（362×48）
- 菜单行 Menu（362×60）带开关 / 带箭头
- 进度条 Progress（300×10）低进度 / 高进度
- 头像 Avatar（38×38）
- 搜索框 Search（362×48）

三个实现要点：

- 需要居中对齐的盒子用 **Frame**（`mkBox`），不能用 Rectangle — Rectangle 不支持 `layoutMode`。
- 带子节点的容器要 `layoutMode`，否则子节点会堆在 (0,0)。
- **本地生成的主组件只出现在画布上，不会自动进左侧 Assets 组件面板。** 想进面板必须选中后右键发布到库（Publish to library）。用户问过"没有组件"，多半是去面板里找了。

## 8. 已经踩过的坑（别重犯）

1. **`Failed to fetch`** — Starter 版插件默认不放行 CDN 请求。解法：全部离线，图片 base64 内嵌，`networkAccess:["none"]`。不要想着加白名单域名。
2. **插件窗口把 JS 源码当文字显示** — 原型里的 `</script>` 把插件内联脚本提前闭合了。解法：`build_ui.py` 里 `.replace("</", "<\\/")`。
3. **`Starter plan only 3 pages`** — 建页超限。解法：一切挂 `currentPage`。
4. **组件库一个都不出现** — 两个叠加原因：`mkText` 把 `font()` 返回的 null 直接赋给 `fontName` 抛 TypeError 中断全组；组件库 Frame 放在 x≈7350 的视野外，看起来像没生成。已修：字体兜底 + 逐变体 try/catch + 挪到首屏正下方 + 纳入视野缩放。
5. **分类胶囊排到画板外（561×38）** — 弹层里 `.chip-row` 是 `overflow-x:auto` 的横向滚动条，量测时所有 chip 都摆在一行，总宽 561 超了 402 的画板。**尚未修复**，见下节。

## 9. 未完成事项（按优先级）

### P0 · 左右滑动导航（用户明确点名"我就做左右滑动"）

Figma 原型面板里没有独立的 "Swipe" 触发项，等效做法是 **On drag + Slide 过渡**。对应 API：

```js
// 底部 4 个 tab 之间互滑
const t = { trigger: { type: 'ON_DRAG' },
            actions: [{ type: 'NAVIGATE', destination: destFrame,
                        transition: { type: 'SLIDE', direction: 'LEFT', duration: 0.3, easing: { type: 'EASE_OUT' } } }] };
```

要点：

- 向左滑 = 去下一屏 → `direction: 'LEFT'`；向右滑 = 回上一屏 → `direction: 'RIGHT'`
- `reactions` 是数组，同一个图层上可以同时放 `ON_CLICK` 和 `ON_DRAG` 两条，互不冲突。所以点击连线可以保留，拖动是新加的一条。
- 建议在 `build()` 里再补一个 `wireSwipe()`：tab 主界面 1→3→4→5 顺序层面互滑，二级页统一 `ON_DRAG + direction:'RIGHT' + BACK`。
- 二级页的 `BACK` 动作没有 `destination`，只有 transition。

### P1 · 横向 chip 溢出

`.chip-row` 的横向滚动在 Figma 里做不出来（Figma 原型不支持横滚）。两个方向：

- **推荐**：改 `app/index.html` 的 `.chip-row`，`flex-wrap:wrap` + 去掉 `overflow-x`，两行排布，视觉上也更好。改完重跑 `build_ui.py`。
- 备选：`dumpFrame` 里对超出父容器宽度的兄弟节点做裁剪，逻辑复杂，先不碰。

### P2 · 屏内图层换成组件实例

现在 15 屏是扁平图层堆叠，组件库是独立的。理想状态是屏里的 chip、tab、按钮用组件库的实例，改一处全稿同步。这是个较大的重构（要先建组件、再在屏内找位置替换），建议等 P0/P1 稳定后再做。

### P3 · 页面内滚动

Figma 里长内容滚动靠 Frame 的 Vertical Overflow Scrolling，对应 `frame.overflowDirection = 'VERTICAL'` + `clipsContent = true`。`build()` 里给每屏加这一行即可，但**没在真实客户端验证过**，改完要让用户确认。

## 10. 需要向用户确认的点

- "没有组件"到底指的是画布上没有组件库画板，还是左侧 Assets 面板里没有？后者不会再出现，因为本地插件主组件本来就不进面板，必须手动发布。
- 左右滑动要不要保留点击？保留更保险（演示时两种手势都能用）。

## 11. 给 Codex 的第一条指令（复制粘贴）

```
读 AGENTS.md 和 HANDOFF.md，了解这个 Figma 插件项目。
先做 HANDOFF.md 第 9 节的 P0：在 figma-plugin/code.js 的 build() 里新增 wireSwipe()，
把原型连线从纯点击升级成"点击 + 左右拖动滑动"双通道，具体 API 写法见文档里的代码片段。
改完跑 node --check，重跑 python build_ui.py，重新打 zip，把自检清单过一遍再告诉我。
不要动 manifest.json 的 networkAccess，不要新建 page。
```
