# 08 · Image Grid Layout — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。先讲屏幕上会看到什么，再讲代码。读完应能看懂本目录实现，不必再翻官方长文。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[mockup.jpg](mockup.jpg)，一边对照。
>
> **标记**：
> - **是什么**：本题真正新练的概念
> - **建议** / **注意**
> - **复习**：前面项目已讲过 → 点到为止，并贴本项目代码
>
> 上一题：[07 · Accessible Form UI](../07-accessible-form-ui/NOTES.md)。本题换成「纯 CSS Grid 做不规则图片墙」。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [HTML 结构](#4-html-结构)
5. [复习：Grid 容器、gap、object-fit](#5-复习grid-容器gapobject-fit)
6. [核心：用 areas 画「高低错落」棋盘](#6-核心用-areas-画高低错落棋盘)
7. [为什么要给 Grid 定高度？min-height: 0？](#7-为什么要给-grid-定高度min-height-0)
8. [等价写法：span（了解）](#8-等价写法span了解)
9. [窄屏：换棋盘，不要死守总高度](#9-窄屏换棋盘不要死守总高度)
10. [和「瀑布流」有什么不一样](#10-和瀑布流有什么不一样)
11. [踩坑合集](#11-踩坑合集)
12. [读完自检](#12-读完自检)
13. [参考资料](#13-参考资料)

---

## 1. 用大白话说：这题在干什么

### 是什么：Image Grid（图片网格）

把好几张照片排在一个矩形里，中间留白缝，有的高、有的矮——像杂志拼贴，不是六张一样大的「九宫格」。

官方要你练的是 **CSS Grid**：

1. **Grid Structure**：容器、行、列、把图放到指定位置（含跨格）  
2. **Responsive Design**：屏幕变窄时列数/排布跟着变  
3. **Alignment and Spacing**：间距干净（本题用 `gap`）

| 要做 | 不必做 |
| --- | --- |
| 六图接近 mockup 的高低关系 | 像素级抄死 |
| 纯 HTML + CSS | JS 瀑布流库 |
| 宽屏 / 平板 / 手机都好看 | 真·Pinterest 无限加载 |

---

## 2. 成品长什么样

对照 [mockup.jpg](mockup.jpg)，宽屏可以想成 **3 列 × 3 行** 的棋盘：

```text
列 →     beach      food/door      apt/coast
行 ↓
  1    ┌─────────┬──────────┬─────────┐
       │         │  food    │         │
  2    │  beach  ├──────────┤   apt   │
       │  (高)   │  door    │  (高)   │
  3    ├─────────┤  (高)    ├─────────┤
       │ living  │          │  coast  │
       └─────────┴──────────┴─────────┘
```

| 区域 | 图 | 占位 |
| --- | --- | --- |
| `beach` | 雾中海滩 | 左列，跨两行（高） |
| `food` | 餐桌 | 中上，一行（矮） |
| `apt` | 公寓 | 右列，跨两行（高） |
| `living` | 客厅 | 左下，一行（矮） |
| `door` | 红门 | 中列，跨两行（高） |
| `coast` | 海岸 | 右下，一行（矮） |

---

## 3. 文件从哪开始读

```text
08-image-grid/
├── index.html
├── style.css
├── mockup.jpg
├── images/
│   ├── 01-foggy-beach.jpg
│   ├── 02-living-room.jpg
│   ├── 03-food-table.jpg      ← Unsplash+ 预览可能有水印
│   ├── 04-red-door.jpg
│   ├── 05-apartments.jpg
│   └── 06-coast-hill.jpg      ← 同上，可换成自备图
├── README.md
└── NOTES.md
```

打开：双击 `index.html`，或本目录 `npx serve .`。

---

## 4. HTML 结构

```html
<main class="container">
  <div class="image-grid">
    <div class="image-item beach">
      <img src="./images/01-foggy-beach.jpg" alt="A foggy beach with a large rock formation">
    </div>
    <!-- living / food / door / apt / coast 同理 -->
  </div>
</main>
```

| 写法 | 为什么 |
| --- | --- |
| `.image-grid` | Grid **容器**（棋盘） |
| `.image-item` + `.beach` 等 | 每个格子；第二个 class 对应 areas 里的名字 |
| 有意义的 `alt` | 读屏能知道图在说什么；不要写泛泛的 `alt="image"` |
| 外包一层再放 `img` | 方便 `overflow: hidden` + 让 `img` 用 `object-fit` 铺满 |

**注意**：每个 `.image-item` 必须正确开闭。曾出现过 `</div>` 关太早、`img` 掉到外面，整页结构会乱。

DOM 顺序不必和视觉完全一致（本题用 `grid-area` 指定位置）；但仍建议别故意用 `order` 打乱——养成好习惯。

---

## 5. 复习：Grid 容器、gap、object-fit

### 5.1 `display: grid` + `gap`（05、06 用过）

```css
.image-grid {
  display: grid;
  gap: 12px;
}
```

- `display: grid`：子元素进入网格布局  
- `gap`：行缝、列缝一起控制（mockup 里的白缝）

更细的 Grid 七列日期见 [06 NOTES](../06-datepicker-ui/NOTES.md)；画廊多列见 [05 NOTES](../05-testimonial-cards/NOTES.md)。

### 5.2 `object-fit: cover`（05 讲过）

```css
.image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

| 属性 | 干什么 |
| --- | --- |
| `width/height: 100%` | 图片伸展到格子一样大 |
| `object-fit: cover` | **保持比例**，多出来的裁掉，填满格子（不压扁） |
| `display: block` | 去掉图片底下那条「行内空隙」 |

**注意**：`object-fit` 必须写在 **`img`** 上，写在外包 `div` 上无效（div 不是替换元素）。

---

## 6. 核心：用 areas 画「高低错落」棋盘

这是本题最重要的新技能。

### 是什么：`grid-template-areas`

用**单词拼出一张地图**：每一行字符串 = 棋盘的一行；同一个单词上下（或左右）连在一起，就表示这个区域**跨多格**。

```css
.image-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  grid-template-areas:
    "beach food  apt"
    "beach door  apt"
    "living door coast";
  gap: 12px;
  height: min(85vh, 900px);
}
```

读法：

1. 第一行：`beach` | `food` | `apt`  
2. 第二行：`beach` 还在 → 海滩跨了两行；中间换成 `door`；右边 `apt` 也跨两行  
3. 第三行：`living` | `door`（门继续跨）| `coast`

### 是什么：`grid-area`

告诉某个子元素：「你去地图上叫这个名字的地方」。

```css
.beach  { grid-area: beach; }
.food   { grid-area: food; }
.apt    { grid-area: apt; }
.living { grid-area: living; }
.door   { grid-area: door; }
.coast  { grid-area: coast; }
```

改 `grid-template-areas` 里的拼图，刷新后站位就变；这六个规则通常**不用删**。

### 改哪，页面会怎样

| 你改 | 效果 |
| --- | --- |
| areas 里把 `beach` 只留一行 | 海滩变矮 |
| `gap: 24px` | 白缝变宽 |
| `repeat(3, 1fr)` 改成 `1fr 1.2fr 1fr` | 三行高度不再均分 |

---

## 7. 为什么要给 Grid 定高度？`min-height: 0`？

### 7.1 `1fr` 行需要「总分」

`grid-template-rows: repeat(3, 1fr)` 的意思是：三行**平分容器的高度**。

若容器高度是「跟着内容撑开（auto）」，而内容高度又在等行高——容易循环，行会扁掉或表现怪异。

本题宽屏写法：

```css
height: min(85vh, 900px);
```

先给棋盘一个明确高度，`1fr` 才有东西可分。占两行的图自然 ≈ 2/3 高，占一行的 ≈ 1/3 高。

### 是什么：`min()`

`min(85vh, 900px)` = 取「视口高度的 85%」和「900px」里**较小**的那个，避免超大屏上网格高得夸张。

### 7.2 网格子项的 `min-height: 0`

```css
.image-item {
  min-height: 0;
  overflow: hidden;
}
```

Flex/Grid 子项默认 `min-height: auto`，有时会被内容（大图）撑破轨道。设成 `0` 并 `overflow: hidden`，让图片在格子里裁切，布局更稳。

（`min-width: 0` 在横轴 Flex 里同理，03 讲过。）

---

## 8. 等价写法：span（了解）

不用 areas，也可以：

```css
.beach  { grid-column: 1; grid-row: 1 / span 2; }
.food   { grid-column: 2; grid-row: 1; }
.apt    { grid-column: 3; grid-row: 1 / span 2; }
.living { grid-column: 1; grid-row: 3; }
.door   { grid-column: 2; grid-row: 2 / span 2; }
.coast  { grid-column: 3; grid-row: 3; }
```

### 是什么：`span`

`grid-row: 1 / span 2` = 从第 1 条行线开始，**跨 2 行**。

和 areas 里同一个词写两行是一回事。本题用 areas 更直观；维护时选一种即可，不必两套都写。

---

## 9. 窄屏：换棋盘，不要死守总高度

### 复习：`@media`（03、05）

视口宽度跨过阈值时，换一套规则。

### 9.1 平板（≤900px）：两列

```css
@media (max-width: 900px) {
  .image-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: repeat(4, 1fr);
    grid-template-areas:
      "beach food"
      "beach door"
      "living door"
      "apt   coast";
    height: min(90vh, 1100px);
  }
}
```

列数变了，**必须重画** `grid-template-areas`；旧的三列地图会对不齐。

### 9.2 手机（≤560px）：一列 + `height: auto`

```css
@media (max-width: 560px) {
  .image-grid {
    grid-template-columns: 1fr;
    grid-template-rows: none;
    grid-auto-rows: minmax(200px, 28vh);
    grid-template-areas:
      "beach"
      "food"
      "apt"
      "living"
      "door"
      "coast";
    height: auto;
  }
}
```

| 写法 | 为什么 |
| --- | --- |
| 一列六个名字 | 上下堆叠，好滑 |
| `height: auto` | 别再把六行塞进一屏，否则每张都扁 |
| `grid-auto-rows: minmax(200px, 28vh)` | 每行至少约 200px，又不超过视口一点比例 |

### 是什么：`minmax()`

`minmax(最小, 最大)`：轨道尺寸夹在两者之间。这里保证矮屏上单张也不至于只有几十像素高。

### 是什么：`grid-auto-rows`

没有在 `grid-template-rows` 里写死的「后来多出来的行」用什么高度。手机改成 `height: auto` 后，用它控制每一行的基本高度。

---

## 10. 和「瀑布流」有什么不一样

| | 本题（固定 mockup） | 真瀑布流（很多图、高度随机） |
| --- | --- | --- |
| 谁决定布局 | 你画 areas / span | 算法往「当前最矮列」塞 |
| 图数量 | 固定 6 张 | 很多、还增加 |
| 合适工具 | **CSS Grid areas** ✅ | `column-count`、短 JS、或库；不是手写 areas |

生产环境里：设计稿级 bento/错落用 Grid；海量不规则图墙多用多列或 JS。本题官方目标是练 Grid，用 areas 就对了。

---

## 11. 踩坑合集

### 坑 1：HTML 里 `</div>` 关太早

- **现象**：缺图、结构错乱、样式对不上。  
- **原因**：`.image-item` 写成 `<div class="image-item"></div>` 再把 `img` 放外面。  
- **改法**：`<div class="image-item">…<img>…</div>`，并关掉 `.image-grid`。

### 坑 2：`object-fit` 写在 div 上

- **现象**：图被拉扁或撑破，cover 不生效。  
- **原因**：`object-fit` 只作用于 `img` 等替换元素。  
- **改法**：写在 `.image-item img` 上。

### 坑 3：宽屏有 areas，但图都挤成一条

- **现象**：三行几乎没有高度。  
- **原因**：用了 `1fr` 行却没给容器明确高度。  
- **改法**：宽屏/平板设 `height: min(…)`；或改用固定 `px` 行高。

### 坑 4：手机仍用 `85vh` 总高度 + 六行 `1fr`

- **现象**：六张都扁成带子。  
- **原因**：一屏高度被六等分。  
- **改法**：窄屏 `height: auto` + `grid-auto-rows: minmax(…)`。

### 坑 5：只改列数，不改 areas

- **现象**：布局错乱、重叠或空白异常。  
- **原因**：三列地图不能直接用在两列/一列上。  
- **改法**：每个断点重写 `grid-template-areas`（和需要的 rows）。

### 坑 6：`alt="image"`

- **现象**：读屏只听到「图像」，不知道内容。  
- **原因**：替代文本没有信息。  
- **改法**：用每张图自己的简短描述（本题已按官方文案写）。

---

## 12. 读完自检

1. 为什么海滩比餐桌高？areas 里哪两行写了 `beach`？  
2. `grid-area: door` 和地图上的 `door` 单词必须怎样对应？  
3. 为什么宽屏要 `height: min(85vh, 900px)`？  
4. `object-fit: cover` 为什么要写在 `img` 上？  
5. 手机为什么改成 `height: auto`？  
6. 本题 Grid areas 和 Pinterest 瀑布流的差别是什么？

做完对照：

- [ ] 宽屏三列错落，接近 mockup  
- [ ] `gap` 白缝稳定  
- [ ] 图 cover 填满、不明显变形  
- [ ] 六张都有合适 `alt`  
- [ ] 平板两列、手机一列，375 无横向滚动条  

---

## 13. 参考资料

日常以本文 + 本目录代码为准。

- [MDN: CSS Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout)
- [MDN: `grid-template-areas`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-areas)
- [MDN: `grid-area`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-area)
- [MDN: `object-fit`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit)
- [MDN: `minmax()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/minmax)
- [MDN: `grid-auto-rows`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-rows)

相关前作：[05 · object-fit / Grid 画廊](../05-testimonial-cards/NOTES.md) · [06 · Grid 七列](../06-datepicker-ui/NOTES.md) · [03 · 响应式与 order](../03-portfolio-website/NOTES.md)
