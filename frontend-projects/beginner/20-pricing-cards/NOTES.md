# 20 · Pricing Cards — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [19 Photo Showcase](../19-photo-showcase/NOTES.md) 之后，本题回到 **HTML + CSS**：用 **Flexbox + 盒模型 + 交互态** 做一排可复用的定价卡。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新概念写法对齐硬锁：**先官方文档体，再本题对照**（见规则 `roadmap-notes-zero-basis`；范例 15 NOTES §5）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：Flex 行等高 + 卡内按钮沉底（先官方，再对照本题）](#4-核心flex-行等高--卡内按钮沉底先官方再对照本题)
5. [核心：`gap` 与 padding（盒模型要点）](#5-核心gap-与-padding盒模型要点)
6. [核心：`:hover` / `:focus-visible`（先官方，再对照本题）](#6-核心hover--focus-visible先官方再对照本题)
7. [推荐卡 `.is-featured`](#7-推荐卡-is-featured)
8. [字号层级与语义 HTML](#8-字号层级与语义-html)
9. [踩坑合集](#9-踩坑合集)
10. [读完自检](#10-读完自检)
11. [参考资料](#11-参考资料)

---

## 1. 用大白话说：这题在干什么

做营销页常见的 **三列定价卡**：Basic / Pro / Business。

官方目标：

- 只用 **HTML + CSS**（无 JS；月/年切换以后再加）
- 练 **盒模型、Flexbox、交互态**
- 三卡 **等高**，按钮在底部对齐
- 中间 **推荐款** 更醒目
- 按钮 hover / focus 清楚，**不能只靠换色**

和 [16 Pricing Comparison Table](../16-pricing-comparison-table/) 比：16 是 **表格**比参数；本题是 **卡片行**推转化。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
┌──────────┐  ┌─Most popular─┐  ┌──────────┐
│ Basic    │  │ Pro          │  │ Business │
│ $9 /mo   │  │ $19 /mo（强调）│  │ $49 /mo  │
│ tagline  │  │ tagline      │  │ tagline  │
│ ───      │  │ ───          │  │ ───      │
│ ✓ …      │  │ ✓ …          │  │ ✓ …      │
│ [Choose] │  │ [Choose Pro] │  │ [Choose] │
└──────────┘  └──────────────┘  └──────────┘
```

| 块 | 类名 / 标签 |
| --- | --- |
| 行容器 | `main.container` |
| 单卡 | `article.pricing-card` |
| 推荐卡 | 再加 `.is-featured` |
| 徽章 | `.badge` |
| 功能列表 | `ul.features` |
| 按钮 | `a.button`（`.button-muted` / `.button-accent`） |

---

## 3. 文件从哪开始读

```text
20-pricing-cards/
├── index.html
├── style.css
├── circle-check.png   ← 功能行勾图标
├── mockup.png
├── README.md
└── NOTES.md
```

打开：双击或本目录 `npx serve .`。

---

## 4. 核心：Flex 行等高 + 卡内按钮沉底（先官方，再对照本题）

> 结构对齐 MDN：  
> [Flexbox 概念](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox) ·  
> [`align-items`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/align-items) ·  
> [`flex`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/flex) ·  
> [`flex-direction`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/flex-direction)

### 4.1 概述

**问题（屏幕上你看到什么）**：三张卡功能条数若不同，矮的那张按钮会「浮」在半截，三张卡底不齐。

**Flex 怎么帮忙**：

1. **横排容器**把三张卡当 flex 项目 → 默认 **`align-items: stretch`**，在交叉轴上拉成 **同一高度**。  
2. **每一张卡自己再开一列 flex** → 中间的功能列表 `flex: 1` **吃掉多余空白** → 按钮被推到卡底。

生活类比：三本厚度不同的书立在同一层书架上（等高外壳）；书套里面用弹簧把目录页撑开，封底按钮永远贴在最下面。

```text
.container (flex 行, stretch)
┌─ card (column flex) ─────────┐
│ 标题 价格 标语 hr            │
│ features  (flex: 1 撑开)     │
│ …空白被列表区域吃掉…         │
│ [按钮]  ← 沉底               │
└──────────────────────────────┘
```

---

### 4.2 Reference

| 属性 | 写在谁身上 | 作用 |
| --- | --- | --- |
| `display: flex` | `.container` | 子元素变 flex 项目，可横排 |
| `align-items: stretch` | `.container` | 交叉轴拉齐高度（默认就是 stretch，写出更醒目） |
| `gap` | `.container` | 卡与卡之间的间距 |
| `flex-direction: column` | `.pricing-card` | 卡内从上到下排 |
| `flex: 1` | `.features` | 在列方向吃掉剩余高度 |

`flex: 1` 是简写，常见等价于「可增长、可收缩、基准约 0」——列表区域变高，把按钮顶下去。

另一种沉底写法：按钮 `margin-top: auto`（本题用 `features { flex: 1 }`，效果同类）。

---

### 4.3 Caveats / 注意

- **注意**：只给外层 flex、卡内仍是普通块流 → 卡可能等高了，但 **按钮不会自动沉底**。要两层配合。  
- **注意**：不要用 `order` 把中间 Pro 在 DOM 里挪到别处再视觉居中——**Tab 顺序会乱**（作品集 a11y 硬锁）。  
- **建议**：窄屏改 `flex-direction: column` 堆叠时，同样保持 DOM：Basic → Pro → Business。

---

### 4.4 Usage · 与业务无关的最小例子

```html
<div class="row">
  <div class="card"><ul class="list"><li>a</li></ul><button>Go</button></div>
  <div class="card"><ul class="list"><li>a</li><li>b</li><li>c</li></ul><button>Go</button></div>
</div>
```

```css
.row {
  display: flex;
  align-items: stretch;
  gap: 1rem;
}
.card {
  display: flex;
  flex-direction: column;
  width: 200px;
  border: 1px solid #000;
}
.list {
  flex: 1;
  margin: 0;
}
```

两卡外壳同高，按钮贴底对齐。

---

### 4.5 本题对照

| 官方 / 概念 | 本项目 |
| --- | --- |
| 行容器 | `.container`：`display: flex; gap: 1.5rem; align-items: stretch` |
| 列向卡 | `.pricing-card`：`flex-direction: column` |
| 吃高度 | `.features { flex: 1; }` |
| 三卡 DOM 顺序 | Basic → Pro → Business（Pro 仅加 class，不用 order） |

改掉 `.features` 的 `flex: 1` → 功能少的卡按钮会贴在列表正下方，三卡按钮不再齐线。

---

## 5. 核心：`gap` 与 padding（盒模型要点）

> 对齐 MDN：[`gap`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/gap) · [盒模型](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/CSS_layout/Introduction_to_CSS_layout)

### 是什么

- **padding**：盒子 **内部** 内容和边框之间的空白（卡内留白）。  
- **gap**：flex/grid 容器里 **子项与子项之间** 的间距（卡与卡之间）。

官方提醒：卡内用 padding；卡间用行上的 gap；**少把 margin 和 gap 混着**撑同一层兄弟间距（难算、易叠）。

### 本题对照

```css
.pricing-card {
  padding: 1.75rem 1.5rem 1.5rem; /* 内 */
}
.container {
  gap: 1.5rem; /* 卡与卡 */
}
```

`* { box-sizing: border-box; }`：宽高含边框和内边距，设 `width`/`flex` 时更好控。

---

## 6. 核心：`:hover` / `:focus-visible`（先官方，再对照本题）

> 结构对齐 MDN：  
> [`:hover`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:hover) ·  
> [`:focus-visible`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:focus-visible)

### 6.1 概述

- **`:hover`**：鼠标指针停在元素上时的样式。  
- **`:focus-visible`**：键盘等导航导致焦点时，浏览器认为「应该显示焦点环」时的样式（比裸 `:focus` 更少在鼠标点击时乱闪环）。

官方要求：按钮交互态要清楚，**不要只靠颜色**——色觉不便的人可能看不出「蓝变深蓝」。可同时改背景 **并** 加阴影、位移等。

---

### 6.2 Reference

| 选择器 | 典型触发 |
| --- | --- |
| `:hover` | 鼠标悬停 |
| `:focus-visible` | 常为 Tab 聚焦到该控件 |

伪类可叠在同一规则或分开写：

```css
.button-muted:hover { … }
.button:focus-visible { … }
```

---

### 6.3 Caveats / 注意

- **注意**：只改 `color` / `background` 一点点 → 可能不达标。  
- **注意**：`:focus { outline: none }` 且不补别的焦点样式 → 键盘用户迷路。  
- **建议**：用 `outline` + `outline-offset` 做焦点环，再叠加 `box-shadow`。

---

### 6.4 Usage · 最小例子

```css
.btn:hover {
  background: #ccc;
  box-shadow: 0 4px 0 rgba(0, 0, 0, 0.12);
}
.btn:focus-visible {
  outline: 3px solid #000;
  outline-offset: 3px;
}
```

---

### 6.5 本题对照

| 类 | hover | focus-visible |
| --- | --- | --- |
| `.button-muted` | 背景略深 + 阴影 | 共用 `.button:focus-visible` 描边 |
| `.button-accent` | 更深珊瑚红 + 阴影 | 同上 |

用键盘 Tab 依次经过三个「Choose …」链接，应能看见焦点环。

---

## 7. 推荐卡 `.is-featured`

### 是什么

中间 Pro 是 recommended plan：略大、阴影、强调色价格与按钮、顶上 **Most popular** 徽章。

### 本题怎么做

| 手段 | CSS / HTML |
| --- | --- |
| 修饰 class | `article.pricing-card.is-featured` |
| 略放大 | `transform: scale(1.03)`（窄屏关掉以免横向溢出） |
| 阴影 | `box-shadow: 8px 8px 0 …` |
| 价格色 | `.is-featured .price { color: var(--accent); }` |
| 徽章 | `.badge`：`position: absolute` 贴在卡顶 |

**注意**：放大用 `scale` 不占文档流额外布局时，可能轻微重叠邻居——本题加了 `z-index: 1`。若重叠难受，可改「更大 padding / 更粗边」代替 scale。

---

## 8. 字号层级与语义 HTML

官方：**价格最抢眼**。

| 元素 | 大约字号角色 |
| --- | --- |
| `.price` | 最大（`3rem` + 粗） |
| `.plan-name` | 次之（`h2`） |
| `.tagline` / `.features` | 更小、灰色标语 |

语义：

- 每卡 `article`  
- 套餐名 `h2`（别三个裸 `p` 同级硬撑字号）  
- 功能 `ul`/`li`  
- CTA 用 `<a class="button">`（可 Tab；`href="#"` 占位）  
- 勾图 `alt=""`（装饰，复习 19）

---

## 9. 踩坑合集

### 坑 1：三卡等高了但按钮不齐

- **现象**：矮卡按钮贴在列表下，高卡按钮在更下面。  
- **原因**：卡内没有列 flex + 中间区域 `flex: 1`。  
- **改法**：`.pricing-card { flex-direction: column }` + `.features { flex: 1 }`。

### 坑 2：用 margin 左中右硬撑卡间距

- **现象**：和 `gap` 叠在一起，间距难算。  
- **原因**：官方建议兄弟间距交给容器 `gap`。  
- **改法**：删卡上的左右 margin，只留 `.container { gap: … }`。

### 坑 3：hover 只改颜色

- **现象**：对比度/色觉下几乎看不出。  
- **原因**：单一通道变化。  
- **改法**：背景 + `box-shadow`（本题写法）。

### 坑 4：`outline: none` 不补焦点样式

- **现象**：键盘 Tab 看不见在哪。  
- **原因**：去掉默认环。  
- **改法**：`:focus-visible` 自绘描边。

### 坑 5：用 `order` 把 Pro 视觉挪到中间

- **现象**：画面 Basic 在左，Tab 却先落到 Pro。  
- **原因**：视觉与 DOM 不一致。  
- **改法**：HTML 就按 Basic → Pro → Business 写；样式只加 `.is-featured`。

### 坑 6：窄屏横向溢出

- **现象**：375 出现左右拖动。  
- **原因**：`scale` + 固定宽 + 不换行。  
- **改法**：`flex-wrap` / 小屏 `flex-direction: column`；小屏取消 scale。

---

## 10. 读完自检

### 关于 Flex 沉底 / 交互（请务必能答）

1. 为什么外层 `stretch` 还不够，还要卡内 `column` + `flex: 1`？  
2. `gap` 和卡内 `padding` 各管哪一层空白？  
3. 为什么 hover 不能只改颜色？`:focus-visible` 主要服务谁？  
4. 为什么推荐中间卡时不要用 `order`？

### 关于本题功能

5. 三卡是否同高、按钮是否齐底？  
6. Pro 是否有徽章、强调色价格与按钮？  
7. Tab 三个 CTA，焦点环是否可见？375 是否还顺？

### 做完对照

- [ ] 能默画「行 stretch + 列 flex:1」ASCII  
- [ ] 能给任意按钮补 hover（背景+阴影）和 focus-visible  
- [ ] 能说明本题与 16 表格定价的分工  

---

## 11. 参考资料

- [MDN: Flexbox 基本概念](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox)
- [MDN: `gap`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/gap)
- [MDN: `:hover`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:hover) · [`:focus-visible`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:focus-visible)
- [MDN: `flex`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/flex)
- 官方题面：<https://roadmap.sh/projects/pricing-cards>
