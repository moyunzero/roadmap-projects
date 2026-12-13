# 13 · Accordion — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [10 Tabs](../10-simple-tabs/NOTES.md) / [12 Textarea](../12-restricted-textarea/NOTES.md) 之后，本题继续练 **点击改 class**，重点是 **「同时只开一个」**。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [HTML：一整条按钮 + 答案面板](#4-html一整条按钮--答案面板)
5. [和 Tabs 比一比](#5-和-tabs-比一比)
6. [CSS：黑条、白面板、双箭头](#6-css黑条白面板双箭头)
7. [核心：用 is-open 管显隐](#7-核心用-is-open-管显隐)
8. [核心：JS 互斥开合](#8-核心js-互斥开合)
9. [一点点无障碍](#9-一点点无障碍)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

### 是什么：Accordion（手风琴）

想象一排 FAQ 问题，每条是一根 **黑条标题**。点某一条，下面弹出 **白底答案**；再点另一条，**刚才那条会自动收起来**——屏幕上 **同时最多只展开一项**。

像手风琴：拉开一格，其它格合上。

本题练的是：

- 用 HTML 把「可点的问题」和「答案」配对  
- 用 CSS 画黑条 / 白面板，并用 class 控制谁显示  
- 用 JS 听点击：关掉别人，只开当前（或再点一次全关）

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
Frequently Asked Questions
Here are some of the frequently asked questions

┌─────────────────────────────────────────┐
│ What is roadmap.sh?                   ^ │  ← 打开：黑条 + 向上箭头
├─────────────────────────────────────────┤
│ roadmap.sh is a community effort to…    │  ← 白底黑边答案（仅这一项）
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ What are the plans for roadmap.sh?    v │  ← 收起：只有黑条 + 向下箭头
└─────────────────────────────────────────┘
…（一共 6 条）
```

| 状态 | 你看到什么 |
| --- | --- |
| 默认 | 第 1 项展开（有 `is-open`），其余只见黑条 |
| 点另一项 | 旧项收起，新项展开；箭头跟着换图 |
| 再点当前已打开项 | 全部收起（本项目的可选行为） |

---

## 3. 文件从哪开始读

```text
13-accordion/
├── index.html         ← 6 项：button + panel
├── style.css          ← 黑条 / 白面板 / 箭头显隐
├── script.js          ← 互斥开合
├── chevron-down.png   ← 收起时箭头
├── chevron-up.png     ← 打开时箭头
├── mockup.png
├── README.md
└── NOTES.md
```

打开：双击 `index.html`，或本目录 `npx serve .`。

**复习**：`<script defer>` 见 [10 NOTES](../10-simple-tabs/NOTES.md)——等 HTML 解析完再跑脚本，这样 `querySelectorAll` 才能找到按钮。

---

## 4. HTML：一整条按钮 + 答案面板

### 是什么：触发器（trigger）

用户要点的那一整行（问题文字 + 箭头）应该是一个 **`<button>`**，不要拆成「外面一个 `h2`、里面一个只包箭头的小按钮」。否则点标题点不动，只有点小箭头才有反应。

简化关系（一项）：

```text
.accordion-item          ← 可加 is-open 表示「这一项开着」
├── button.accordion-trigger   ← 整条黑条
│     问题文字
│     img.icon-down
│     img.icon-up
└── .accordion-panel           ← 白底答案
      p …
```

本项目真实写法（第 1 项，默认打开）：

```html
<div class="accordion-item is-open">
  <button
    type="button"
    class="accordion-trigger"
    id="trigger-1"
    aria-expanded="true"
    aria-controls="panel-1"
  >
    What is roadmap.sh?
    <img class="icon-down" src="chevron-down.png" alt="" width="20" height="20">
    <img class="icon-up" src="chevron-up.png" alt="" width="20" height="20">
  </button>
  <div
    class="accordion-panel"
    id="panel-1"
    role="region"
    aria-labelledby="trigger-1"
  >
    <p>roadmap.sh is a community effort to…</p>
  </div>
</div>
```

| 写法 | 屏幕上 / 读屏上干什么 |
| --- | --- |
| `type="button"` | 声明「我是普通按钮」。以后若包进 `<form>`，不会被当成提交按钮乱提交 |
| `aria-expanded="true\|false"` | 告诉读屏：这一项现在是开还是关 |
| `aria-controls="panel-1"` | 按钮控制的是哪个面板（和面板 `id` 配对） |
| 面板 `id="panel-1"` | 被上面的 `aria-controls` 指到 |
| `role="region"` + `aria-labelledby="trigger-1"` | 答案区是一块有名字的区域，名字来自按钮 |
| 图片 `alt=""` | 箭头是装饰；问题文字已经在按钮里，读屏不必再念「箭头」 |
| 两张图都放进按钮 | CSS 按 `is-open` 只显示其中一张（见 §6） |

**注意**：六项结构要一样。少一块 `.accordion-panel`、少一对箭头，后面 CSS/JS 会对不齐。

---

## 5. 和 Tabs 比一比

你做过 [10 · Tabs](../10-simple-tabs/NOTES.md)。两者都是「点一个，显示对应内容」，但交互不一样：

| | Tabs（10） | Accordion（13） |
| --- | --- | --- |
| 外观 | 一排标签在上，下面一块内容区 | 竖着一叠：每项自带标题条 + 可展开内容 |
| 同时显示 | 通常 **正好一块** 面板 | 本题要求 **最多一项**；也可以做成「再点已开项 → 全关」（本项目就是） |
| 配对方式 | 常用 `data-tab` 或 `aria-controls` | 本题用 `aria-controls` + 面板 `id`；外层再加 `.is-open` |
| 典型场景 | 同一页切「首页 / 关于」 | FAQ、设置分组 |

记口诀：

- Tabs ≈ **横着的单选题**（总有一个被选中）  
- Accordion ≈ **竖着的手风琴**（拉开一格，其它合上；有的产品允许再点合上变成「一个都不开」）

---

## 6. CSS：黑条、白面板、双箭头

### 列表留缝

```css
.accordion {
  display: flex;
  flex-direction: column;
  gap: 0.75rem; /* 黑条和黑条之间的空隙 */
}

.accordion-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem; /* 黑条和下面白面板之间的小缝 */
}
```

改 `.accordion` 的 `gap`：项与项会更疏或更紧。改 `.accordion-item` 的 `gap`：只影响「标题条 ↔ 答案框」距离。

### 整条黑条 = 按钮

```css
.accordion-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between; /* 文字靠左，箭头靠右 */
  gap: 1rem;
  width: 100%;
  padding: 0.9rem 1rem;
  border: none;
  border-radius: 0.5rem;
  background: #111;
  color: #fff;
  font: inherit;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
```

| 属性 | 干什么 |
| --- | --- |
| `display: flex` | 文字和箭头排成一行 |
| `justify-content: space-between` | 两端对齐：问题在左、图标在右 |
| `width: 100%` | 黑条拉满容器宽（像 mockup） |
| `font: inherit` | 按钮别用浏览器默认丑字体，跟页面一致 |
| `text-align: left` | 有的浏览器按钮文字默认居中，改回左对齐 |
| `cursor: pointer` | 鼠标变手型，提示「可点」 |

### 是什么：用两张图切换箭头（不是旋转一张）

本目录有 `chevron-down.png` 和 `chevron-up.png`。做法是：**两张都写进 HTML，CSS 按开合只露出一张**。

```css
/* 默认收起：只显示向下 */
.accordion-trigger .icon-up {
  display: none;
}

/* 打开：藏向下，露向上 */
.accordion-item.is-open .accordion-trigger .icon-down {
  display: none;
}

.accordion-item.is-open .accordion-trigger .icon-up {
  display: block;
}
```

人话对照：

```text
没有 is-open → 看见 down，看不见 up
有了 is-open → 看见 up，看不见 down
```

**建议**：JS **不要**去改 `img.src`。只要切换父级的 `is-open`，箭头自动跟。一张图 + `rotate(180deg)` 也能做，但你既然有两张资源，用显隐更直观。

### 白底答案

```css
.accordion-panel {
  padding: 1rem 1.1rem;
  border: 1px solid #111;
  border-radius: 0.5rem;
  background: #fff;
  line-height: 1.5;
}
```

改 `border` / `padding`：答案框会更「框」或更松。这和黑条是两套样式——打开时两者叠在一起才像 mockup。

### 焦点环

```css
.accordion-trigger:focus-visible {
  outline: 2px solid #111;
  outline-offset: 3px;
}
```

**复习**：键盘 Tab 过来时要看得见焦点。不要写 `outline: none` 又不给替代样式（见作品集无障碍硬锁）。

---

## 7. 核心：用 `is-open` 管显隐

面板藏起来靠这一句：

```css
.accordion-item:not(.is-open) .accordion-panel {
  display: none;
}
```

### 是什么：`:not(.is-open)`

「选中 **没有** `is-open` 这个 class 的 `.accordion-item`，再选中它里面的 `.accordion-panel`，然后藏掉。」

```text
.accordion-item.is-open     → 里面的 panel 正常显示
.accordion-item（无 is-open）→ 里面的 panel display:none
```

所以 JS 的任务很单纯：**给谁加/删 `is-open`**。箭头和答案都会跟着变。

**注意：不要用 HTML 的 `hidden` 属性当「第二套显隐」又忘了同步。**  
浏览器对 `[hidden]` 会强制隐藏（相当于很强的 `display: none`）。如果你 HTML 写了 `hidden`，JS 只加了 `is-open` 却没去掉 `hidden`，面板会 **怎么点都不出来**。本项目最终方案：HTML **不写** `hidden`，只靠 `is-open` + 上面这条 CSS。

---

## 8. 核心：JS 互斥开合

完整脚本（与 [script.js](script.js) 一致）：

```js
const items = document.querySelectorAll(".accordion-item");

items.forEach((item) => {
  const trigger = item.querySelector(".accordion-trigger");

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    // 1. 先全部收起
    items.forEach((other) => {
      other.classList.remove("is-open");
      other
        .querySelector(".accordion-trigger")
        .setAttribute("aria-expanded", "false");
    });

    // 2. 若刚才是关的 → 打开这一项；若刚才是开的 → 保持全关
    if (!isOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});
```

### 逐步人话

1. **选出所有项** `querySelectorAll(".accordion-item")`  
2. **每一项**找到自己的按钮，挂上 `click`  
3. 一点击，先记下：`isOpen = 这一项现在有没有 is-open`  
   - **为什么要先记？** 因为下一步会把所有项的 `is-open` 都删掉。不先记，等会儿就分不清「刚才点的是开着的还是关着的」。  
4. **所有项**：`remove("is-open")`，`aria-expanded="false"` → 屏幕上暂时全收起  
5. 若 `!isOpen`（刚才是关的）：给当前项加回 `is-open`，并把这个按钮的 `aria-expanded` 设回 `"true"`  
6. 若刚才是开的：什么都不加 → **再点一次关闭**

互斥示意：

```text
点第 3 项（原先第 1 开着）
  → 记：第 3 刚才是关的
  → 全部去掉 is-open
  → 因为刚才是关的 → 给第 3 加上 is-open
结果：只有第 3 开
```

### 复习：`classList` / `forEach` / `addEventListener`

见 [10 NOTES](../10-simple-tabs/NOTES.md)。本题没有用到「多余的 `panel` 变量」——显隐全靠父级 class，JS 不必再 `querySelector(".accordion-panel")`。写了却不用，就是死变量，删掉即可。

---

## 9. 一点点无障碍

| 做法 | 作用 |
| --- | --- |
| 整条用 `<button type="button">` | 键盘可聚焦；Enter / 空格可激活（浏览器自带） |
| `aria-expanded` | 开合状态可读 |
| `aria-controls` + 面板 `id` | 按钮和面板配对 |
| 面板 `role="region"` + `aria-labelledby` | 答案区有名字 |
| 装饰图 `alt=""` | 不重复念箭头 |
| `:focus-visible` | 键盘用户看得见焦点 |
| DOM 顺序 = 视觉顺序 | 六个按钮从上到下，**不要**用 `order` 重排 |

本题没有做「方向键在项与项之间移动」（那是 Tabs 进阶那套）。FAQ 手风琴用 Tab 依次经过每个按钮就够用。

---

## 10. 踩坑合集

### 坑 1：标题点不了，只有箭头能点

- **现象**：点问题文字没反应，要点右侧小图标才开合。  
- **原因**：`h2` 在按钮外面，按钮里只有图片。  
- **改法**：问题文字放进同一个 `<button class="accordion-trigger">` 里。

### 坑 2：加了 `is-open` 面板仍不出现

- **现象**：class 变了，答案还是没有。  
- **原因**：面板上还留着 HTML `hidden`，和 class 两套规则打架。  
- **改法**：去掉 `hidden`，只保留 `.accordion-item:not(.is-open) .accordion-panel { display: none; }`。

### 坑 3：可以同时开好几项

- **现象**：点第 2 项时第 1 项还开着。  
- **原因**：只给当前项 `toggle`，没先关掉其它项。  
- **改法**：点击时先对 **全部** `items` 做 `remove("is-open")`，再决定要不要打开当前项。

### 坑 4：再点已打开项关不掉，或逻辑反了

- **现象**：想关却又开开，或永远关不上。  
- **原因**：在「全部收起」**之后**才去读 `classList.contains("is-open")`——那时一定是 `false`。  
- **改法**：在全部收起 **之前** 用 `const isOpen = …` 存好。

### 坑 5：箭头两张一起露，或永远是 down

- **现象**：上下箭头叠在一起，或打开了还是向下。  
- **原因**：缺 `.icon-up { display: none }` 默认规则，或打开态没写 `.is-open … .icon-down { display: none }`。  
- **改法**：对照 §6 三组规则：默认藏 up；打开时藏 down、显示 up。

### 坑 6：写了 `const panel = …` 却从来不用

- **现象**：编辑器提示未使用变量（或你自己看着别扭）。  
- **原因**：显隐已由父级 `is-open` + CSS 完成，不需要再操作 panel。  
- **改法**：删掉这行，保持脚本只动 `item` 和 `trigger`。

---

## 11. 读完自检

你应该能回答：

1. 为什么触发器要用整条 `<button>`，而不是 `h2` + 只包箭头的小按钮？  
2. `is-open` 同时影响了哪两件事（答案显隐、箭头）？  
3. 点击时为什么要 **先** `const isOpen = …`，再全部 `remove("is-open")`？  
4. 本题的「互斥」和 10 题 Tabs「始终有一个选中」有什么不同？  
5. 为什么本项目不用（或要小心）面板上的 `hidden` 属性？

做完对照：

- [ ] 6 项结构一致：每项都是 `button` + `panel` + 两张箭头图  
- [ ] 点开一项，其它项收起；再点当前项可全关  
- [ ] 打开时向上箭头，收起时向下箭头  
- [ ] Tab 能依次聚焦黑条；`:focus-visible` 看得见  
- [ ] console 无报错；窄屏无横向滚动条  

---

## 12. 参考资料

- [MDN: `<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)
- [MDN: `aria-expanded`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded)
- [MDN: `aria-controls`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-controls)
- [MDN: `:not()`](https://developer.mozilla.org/en-US/docs/Web/CSS/:not)
- [MDN: `Element.classList`](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
- [WAI-ARIA: Disclosure（手风琴常见基底）](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- [WAI-ARIA: Accordion Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)

相关前作：[10 · 事件、classList、ARIA 配对](../10-simple-tabs/NOTES.md) · [12 · input 与 class 反馈](../12-restricted-textarea/NOTES.md)
