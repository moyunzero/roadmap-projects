# 08 · Image Grid Layout

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · CSS Grid · Responsive Design |
| 项目网址 | <https://roadmap.sh/projects/image-grid> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a grid layout of images using HTML and CSS

**题意**：用 HTML + CSS 把 **6 张图**排成和 mockup 类似的**不规则图片网格**；重点练 **CSS Grid**，并做到**响应式**（窄屏也能好看）。

## 目标

> The goal of this project is to give you hands-on experience with CSS Grid, allowing you to create complex layouts with ease.

官方还写明：

> … six images that need to be arranged in a grid pattern based on the provided mockup. The primary focus of this project is to help you learn and practice the **CSS Grid** layout technique…

> You can use the same images provided in the mockup or replace them with your own images. The grid layout should be **responsive**…

也就是说：

| 要做 | 不必纠结 |
| --- | --- |
| 六图按 mockup 的疏密/大小关系排布 | 像素级抄死官方每一毫米 |
| 用 **CSS Grid**（行列、跨格、间距） | 硬用一堆 float / 绝对定位拼凑 |
| 换窄屏时列数或排布要适配 | 必须上 JS / 瀑布流库 |
| 图可用官方 Unsplash，也可换成自己的 | 一定要联网热链（可下载到本地） |

参考 mockup（官方原图已存为本目录的 [mockup.jpg](mockup.jpg)）：

![Image Grid 参考图：六张比例不同的照片组成带白缝的不规则网格](mockup.jpg)

从图里能大致拆成「三列、高低错落」的构图（白缝分隔）：

```text
┌──────────┬────────────┬────────────────┐
│          │  餐桌食物   │                │
│  雾中海滩 │  （偏矮）   │  白楼公寓      │
│  （偏高） │────────────│  （偏大）      │
│          │  黄墙木门   │────────────────│
├──────────┤  （偏高）   │  海岸草地      │
│ 白客厅    │            │  （偏宽）      │
│ （偏宽）  │            │                │
└──────────┴────────────┴────────────────┘
```

| 区域（对照 mockup） | 内容（官方配图文案） | 布局直觉 |
| --- | --- | --- |
| 左上 | 雾中海滩礁石 | 竖向偏高 |
| 左下 | 白沙发圆窗客厅 | 横向偏宽 |
| 中上 | 餐桌碗盘食物 | 相对较矮 |
| 中下 | 黄墙红门（树影） | 竖向偏高 |
| 右上 | 一排白色公寓楼 | 块面较大 |
| 右下 | 山顶俯瞰海岸 | 横向偏宽 |

> 原图地址：<https://assets.roadmap.sh/guest/image-grid.jpg>

官方六张图已下载到本目录 `images/`（实现里用相对路径即可）：

| # | 本地文件 | 说明 | 来源 |
| --- | --- | --- | --- |
| 1 | [images/01-foggy-beach.jpg](images/01-foggy-beach.jpg) | 雾中海滩礁石 | <https://unsplash.com/photos/TTExgxV06KA> |
| 2 | [images/02-living-room.jpg](images/02-living-room.jpg) | 白沙发圆窗客厅 | <https://unsplash.com/photos/Wuu6H3mI7UA> |
| 3 | [images/03-food-table.jpg](images/03-food-table.jpg) | 餐桌碗盘食物 | <https://unsplash.com/photos/zx8_8jwZ5m8>（**Unsplash+**，预览带水印；可换成自备图） |
| 4 | [images/04-red-door.jpg](images/04-red-door.jpg) | 黄墙红门（树影） | <https://unsplash.com/photos/uTd-kylh7bE> |
| 5 | [images/05-apartments.jpg](images/05-apartments.jpg) | 白色公寓楼 | <https://unsplash.com/photos/f1PzRPbqt0M> |
| 6 | [images/06-coast-hill.jpg](images/06-coast-hill.jpg) | 山顶俯瞰海岸 | <https://unsplash.com/photos/SAyIShcE5rs>（**Unsplash+**，预览带水印；可换成自备图） |

## 官方学习目标（必看）

官方单独列了 Key learning objectives：

1. **Grid Structure**：搞清 Grid 容器、行、列，以及如何把格子放到指定位置（含跨行/跨列）。
2. **Responsive Design**：视口变窄时，列数或排布要跟着变，整体仍然整齐好看。
3. **Alignment and Spacing**：对齐与间距（`gap` 等），做出干净、舒服的白缝分隔。

## 官方要求（汇总）

这题**没有**像 01–03 那样的提交 checklist，页面上主要是：

1. 只用 **HTML + CSS** 做图片网格。
2. **六张图**按 mockup 的网格关系排布（可用官方图或自备图）。
3. 重点练 **CSS Grid**；布局要 **responsive**。
4. 对齐与间距要干净（图与图之间有稳定的缝）。

> ⚠️ 下面「验收」是**我们自己补的**，不是官方硬性清单。

## 提示

- 外层一个 Grid 容器，例如 `.image-grid { display: grid; gap: …; }`；用 `grid-template-columns` / `grid-template-rows`（或 `grid-template-areas`）定义骨架，再用 `grid-column` / `grid-row`（或 `span`）让每张图占不同格数 —— 这才对得上 mockup 的「有的高、有的宽」。
- 图片建议：容器设好宽高（或靠行列轨道撑开），`img { width: 100%; height: 100%; object-fit: cover; }`，避免原图比例把格子撑乱、或被压扁。
- 每张图写有意义的 `alt`（官方那几句英文说明可以直接当 alt 参考）；若整页只是装饰拼贴、旁边另有标题，再另议；默认当内容图处理更稳妥。
- 响应式：**建议**宽屏保持接近 mockup 的多列错落；窄屏改成更少列（例如 2 列或 1 列），可用 `@media` 改 `grid-template-*` 或简化 `span`。**不要**用 `order` 去重排以后可能出现的可聚焦控件（本题若只有图片，风险较小，但仍建议 DOM 顺序与阅读顺序一致）。
- `box-sizing: border-box`；容器 `width: min(100%, …)` + `padding`，避免 375px 横向滚动条。
- 图可热链 Unsplash，也可下载进本目录（提交作品集时本地图更稳，不依赖外网）。
- 配色/外层装饰官方没锁死；**网格关系**对齐 mockup 即可。

## 实现

- 入口：`index.html`
- 样式：`style.css`（或 `styles.css`，与 HTML 引用一致即可）
- 技术：纯 HTML + CSS（练 Grid；无强制 JS）
- 运行方式：直接双击打开 / `npx serve .`

## 验收（自定，非官方）

- [x] 页面上有 **6** 张图，排布关系接近 mockup（高低/大小有变化，不是六张一样大的匀质宫格）
- [x] 主体布局用 **CSS Grid**（能指得出容器、轨道、跨格写法）
- [x] 图与图之间有稳定间距（如 `gap`），整体干净
- [x] 图片用 `object-fit: cover`（或等价手段）填满格子且不明显变形
- [x] 每张图有合适的 `alt`
- [x] 宽屏 / 平板 / 375 窄屏都可接受；无横向滚动条
- [x] HTML 过 W3C Nu；浏览器 console 无报错

## 笔记

完整讲解见 [NOTES.md](NOTES.md)（零基础向；读完应不必再翻官方长文）。下面是一页纸速查：

- **棋盘**：`grid-template-columns/rows` + `grid-template-areas` 画出谁高谁矮；子项用 `grid-area: 名字` 入座。
- **高度**：宽屏行用 `1fr` 时，容器要有明确 `height`（如 `min(85vh, 900px)`），否则行会扁。
- **图片**：`object-fit: cover` 写在 **`img`** 上；格子 `min-height: 0` + `overflow: hidden` 更稳。
- **窄屏**：断点里**重画** areas（两列/一列）；手机用 `height: auto` + `grid-auto-rows: minmax(…)`，别把六行塞进一屏。
- **不是瀑布流**：固定 6 张构图用 areas；海量随机高度图墙另议（多列 / JS）。
- **复习**：`gap`、`@media`、`object-fit` 详见 05 / 06 / 03 NOTES。
