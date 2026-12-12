# 09 · Tooltip UI — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。先讲屏幕上会看到什么，再讲代码。读完应能看懂本目录实现，不必再翻官方长文。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：
> - **是什么**：本题新练或真正用起来的概念
> - **建议** / **注意**
> - **复习**：前面项目已讲过 → 从简，并贴本项目代码
>
> 上一题：[08 · Image Grid](../08-image-grid/NOTES.md)。本题换成「纯 CSS 做导航悬停气泡」。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [HTML 结构](#4-html-结构)
5. [复习：relative + absolute 锚点](#5-复习relative--absolute-锚点)
6. [核心：气泡挂在条目「上方」](#6-核心气泡挂在条目上方)
7. [核心：尖角怎么画](#7-核心尖角怎么画)
8. [核心：纯 CSS 显隐 + 动画（不要 display:none）](#8-核心纯-css-显隐--动画不要-displaynone)
9. [键盘也能看到：focus-within](#9-键盘也能看到focus-within)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

### 是什么：Tooltip（工具提示 / 气泡说明）

鼠标移到某个导航文字上时，旁边（本题是**上方**）弹出一小块说明，移开又消失。不用点开新页面，就能多看一句介绍。

官方要求：

> 只用 HTML + CSS；悬停时出现在导航项**上方**；练 **positioning** 和 **hover**；**不要 JS**。

加分：fade-in、slide-in、scale-in 等出现动画。

| 要做 | 不要做 |
| --- | --- |
| 悬停（建议含键盘聚焦）出气泡 | `onclick` / JS 控制显示 |
| 气泡在条目上方 + 尖角指向它 | 做成完整多页网站 |
| 纯 CSS | 必须用浏览器原生 `title` 属性凑合（不好看、不好控） |

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
        ┌─────────────────────────────────┐
        │  Here is everything I have built │
        └───────────────▼─────────────────┘
              Home  ·  Projects  ·  Blog
                         ↑ 悬停在这里
```

| 块 | 样子 |
| --- | --- |
| 外层卡片 | 浅底、黑边、圆角，整块居中 |
| 导航 | `Home · Projects · Blog` |
| 气泡 | 黑底白字、圆角；底边中间有向下小三角 |

本项目给三项各写了一句不同文案；Projects 与 mockup 一致。

---

## 3. 文件从哪开始读

```text
09-tooltip-ui/
├── index.html
├── style.css
├── mockup.png
├── README.md
└── NOTES.md
```

打开：双击 `index.html`，或本目录 `npx serve .`。

---

## 4. HTML 结构

```html
<main class="container">
  <nav class="navigation" aria-label="Main">
    <div class="navigation-item">
      <a href="#">Projects</a>
      <span class="tooltip" role="tooltip">Here is everything I have built</span>
    </div>
    <span class="dot" aria-hidden="true">·</span>
    <!-- Home / Blog 同理 -->
  </nav>
</main>
```

| 写法 | 为什么 |
| --- | --- |
| `<nav aria-label="Main">` | 标明主导航（02 用过同类写法） |
| `.navigation-item` 包住链接 + 气泡 | 父级当定位锚点；悬停区域清楚 |
| 真实的 `.tooltip` 子元素 | 每项文案不同；比伪元素 `content: '…'` 好维护，也方便 transition |
| `role="tooltip"` | 语义上标明这是提示气泡 |
| `.dot` + `aria-hidden="true"` | 圆点只是装饰，读屏可跳过 |

**另一种做法（了解）**：不写 `<span class="tooltip">`，而用 `data-tooltip="…"` + `::before { content: attr(data-tooltip); }`。本题选子元素方案。

**注意**：不要用链接的原生 `title="…"` 当本题成品——样式几乎无法定制，也对不齐 mockup。

---

## 5. 复习：relative + absolute 锚点

详解见 [04](../04-changelog-component/NOTES.md) / [06](../06-datepicker-ui/NOTES.md)。本题只需记住：

```css
.navigation-item {
  position: relative; /* 锚点 */
}

.tooltip {
  position: absolute; /* 相对最近的 relative 祖先定位 */
}
```

改 `.navigation-item` 的位置，气泡跟着走；不要把 `absolute` 写在没有 `relative` 祖先的情况下指望「贴着 Home」。

---

## 6. 核心：气泡挂在条目「上方」

### 是什么：`bottom: 100%`

百分比相对**包含块（锚点）**的高度。

- `top: 100%` → 元素的顶边贴在锚点的**底边** → 气泡在**下面**  
- `bottom: 100%` → 元素的底边贴在锚点的**顶边** → 气泡在**上面**

```text
        ┌ tooltip ┐
        └─────────┘
              ↑ bottom: 100% 对齐到这里（锚点顶边）
           Projects   ← .navigation-item
```

本题关键代码：

```css
.tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%); /* 水平居中：先移到中线，再向左挪自身一半宽 */
  margin-bottom: 0.65rem;     /* 和文字留缝，尖角才放得下 */
  /* …颜色、圆角、padding… */
  white-space: nowrap;
  pointer-events: none;
}
```

| 属性 | 干什么 |
| --- | --- |
| `bottom: 100%` | 整块气泡在条目上方 |
| `left: 50%` + `translateX(-50%)` | 水平居中于该条目 |
| `margin-bottom` | 气泡和链接之间的空隙（尖角占一部分） |
| `white-space: nowrap` | 文案先不换行（过长可改 `max-width` + 正常换行） |
| `pointer-events: none` | 鼠标事件穿透气泡，避免「移向气泡就离开了 :hover」之类别扭 |

**注意**：若同时写了两行 `transform`，后面的会**整段覆盖**前面的。居中 + 上浮动画要写在同一条里，例如 `translateX(-50%) translateY(6px)`。

---

## 7. 核心：尖角怎么画

### 复习：border 三角（05 气泡尖角）

四边 border 里只给一边颜色、其余透明，看起来就像三角形。本题尖角在气泡**下方**、尖朝下，所以给 **`border-top-color`**（颜色朝上的那条边会围成朝下的尖——和「尖指向哪」对照着调即可）。

```css
.tooltip::after {
  content: "";
  position: absolute;
  top: 100%;                 /* 贴在气泡下沿 */
  left: 50%;
  transform: translateX(-50%);
  border: 7px solid transparent;
  border-top-color: #111;    /* 必须和气泡背景同色 */
}
```

```text
┌──────────┐
│  文案     │
└────┬─────┘
     ▼  ← ::after
```

| 改什么 | 效果 |
| --- | --- |
| `border` 的 `7px` | 尖角大小 |
| `border-top-color` | 必须跟 `.tooltip` 的 `background` 一致 |
| `top: 100%` | 三角顶在气泡底边（可微调重叠 1px 去缝） |

更完整的 border 三角原理见 [05 NOTES §5.4](../05-testimonial-cards/NOTES.md)。

---

## 8. 核心：纯 CSS 显隐 + 动画（不要 `display:none`）

### 是什么：用 opacity / visibility 做显隐

| 做法 | 能不能加 transition | 本题 |
| --- | --- | --- |
| `display: none` ↔ `block` | 基本不能平滑过渡 | ❌ 不推荐 |
| `opacity` + `visibility` | 可以 | ✅ |

```css
.tooltip {
  opacity: 0;
  visibility: hidden;
  transform: translateX(-50%) translateY(6px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease,
    visibility 0.2s;
}

.navigation-item:hover .tooltip,
.navigation-item:focus-within .tooltip {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}
```

读法：

1. 默认：看不见（`opacity: 0`），且 `visibility: hidden`（一般不参与指针命中；再加 `pointer-events: none` 更稳）  
2. 出现：不透明度到 1，同时从略偏下（`translateY(6px)`）移到 0 → **fade + 轻微上浮**（官方 bonus）

### 是什么：`visibility`

- `hidden`：看不见，但仍占布局（本题用 absolute，本来就不占文档流）  
- 和 `opacity` 一起过渡时，常把 `visibility` 也写进 `transition`，避免「透明了但仍挡住」的边缘情况  

**为什么还要 `visibility`，不单靠 `opacity: 0`？**  
仅透明时，有的场景下元素仍可能被聚焦或影响命中测试；两者一起更常见、更稳。

### 是什么：`transition`

指定「哪些属性变化时要动画、多久、什么曲线」。悬停时改 `opacity` / `transform`，浏览器平滑过渡，而不是瞬间跳变。

---

## 9. 键盘也能看到：`:focus-within`

### 复习：`:focus-visible`（03、06）

链接自己的焦点圈：

```css
.navigation-item a:focus-visible {
  outline: 2px solid #111;
  outline-offset: 3px;
}
```

### 是什么：`:focus-within`（06 输入行用过）

**自己或内部任一后代**获得焦点时匹配。

本题：Tab 进 `<a>` 时，父级 `.navigation-item:focus-within` 成立，于是气泡同样显示——**不只鼠标能看说明**。

```css
.navigation-item:hover .tooltip,
.navigation-item:focus-within .tooltip { … }
```

**建议**：可聚焦控件的说明型 UI，尽量同时支持悬停和聚焦。

---

## 10. 踩坑合集

### 坑 1：气泡出现在下方

- **现象**：悬停后提示在链接底下。  
- **原因**：写了 `top: 100%`。  
- **改法**：改成 `bottom: 100%`，并用 `margin-bottom` 留缝。

### 坑 2：写了 `display: relative`

- **现象**：无效或被别的 `display` 盖掉。  
- **原因**：没有这个值；定位要用 `position: relative`。  
- **改法**：删掉错误写法，只保留 `position: relative`。

### 坑 3：三项悬停都是同一句 "Tooltip"

- **现象**：文案不随导航项变化。  
- **原因**：伪元素写死 `content: 'Tooltip'`。  
- **改法**：每项一个 `.tooltip` 子元素（或 `data-tooltip` + `attr()`）。

### 坑 4：有 `opacity` 动画却完全不 ped 滑

- **现象**：出现/消失是闪一下。  
- **原因**：用 `display: none` 切换；或只在 `:hover` 时才创建伪元素（没有「从有到有」的可过渡状态）。  
- **改法**：气泡默认就在 DOM/样式里，用 opacity/visibility/transform 切换。

### 坑 5：`transform` 居中丢了

- **现象**：一加动画，气泡不再水平居中。  
- **原因**：后面的 `transform: translateY(…)` 覆盖了前面的 `translateX(-50%)`。  
- **改法**：写成 `transform: translateX(-50%) translateY(6px)`（显示时 Y 改为 0）。

### 坑 6：尖角色和气泡不一致

- **现象**：三角边缘有别的色或像缝。  
- **原因**：`border-top-color` 和 `background` 不是同一色。  
- **改法**：都用 `#111`（或都改成同一变量）。

### 坑 7：移向气泡时闪烁（若未设 pointer-events）

- **现象**：鼠标往上移想「碰到」气泡，hover 断了。  
- **原因**：离开链接热区就取消 `:hover`。  
- **改法**：本题气泡本就不需点击，用 `pointer-events: none`；热区够用即可。

---

## 11. 读完自检

1. `bottom: 100%` 和 `top: 100%` 在屏幕上差在哪？  
2. 为什么尖角要用 `::after`，还要和气泡同色？  
3. 为什么显隐更推荐 `opacity` + `visibility`，而不是 `display: none`？  
4. `:focus-within` 解决了谁的问题？  
5. 两条 `transform` 写成两行会怎样？应怎么写？

做完对照：

- [ ] Home · Projects · Blog，悬停上方出气泡  
- [ ] Projects 文案接近 mockup；有尖角且大致居中  
- [ ] 无 JS；有 fade/上浮一类过渡  
- [ ] Tab 到链接也能看到气泡和焦点圈  
- [ ] 窄屏无明显横向滚动条  

---

## 12. 参考资料

日常以本文 + 本目录代码为准。

- [MDN: `position`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position)
- [MDN: `:hover`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:hover)
- [MDN: `:focus-within`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-within)
- [MDN: `:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible)
- [MDN: `opacity`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/opacity)
- [MDN: `visibility`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility)
- [MDN: `transition`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition)
- [MDN: `pointer-events`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/pointer-events)

相关前作：[05 · 伪元素尖角](../05-testimonial-cards/NOTES.md) · [06 · relative/absolute 与 focus-within](../06-datepicker-ui/NOTES.md) · [03 · focus-visible](../03-portfolio-website/NOTES.md)
