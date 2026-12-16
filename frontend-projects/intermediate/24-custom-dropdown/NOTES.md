# 24 · Custom Dropdown — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [23 GitHub Random Repo](../23-github-random-repo/NOTES.md) 练的是调 API；本题回到 **纯前端**：不用原生 `<select>`，自己用 HTML/CSS/JS 做下拉三态。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。可直接双击 `index.html`，或 `npx serve .`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新概念对齐硬锁：**先官方文档体，再本题对照**（`stopPropagation`、`closest`）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样（对照 mockup）](#2-成品长什么样对照-mockup)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [两份状态：开没开 × 选没选](#4-两份状态开没开--选没选)
5. [核心：事件冒泡与 `stopPropagation`](#5-核心事件冒泡与-stoppropagation)
6. [核心：`Element.closest`](#6-核心elementclosest)
7. [HTML / CSS 怎么配合 JS](#7-html--css-怎么配合-js)
8. [脚本流程拆解](#8-脚本流程拆解)
9. [踩坑合集](#9-踩坑合集)
10. [读完自检](#10-读完自检)
11. [参考资料](#11-参考资料)

---

## 1. 用大白话说：这题在干什么

浏览器自带的 `<select>` 也能选东西，但样子很难改。本题要求：

1. **默认**：按钮上写占位「Select an Item」，列表藏着  
2. **打开**：点按钮，下面弹出全部选项，箭头朝上  
3. **选中**：点某一项 → 列表关上 → 按钮显示该项文案；再打开时该项右侧有黑圆勾  

练的是：**DOM 查询、改 class / hidden、监听点击、理解事件冒泡**。

本题未做完整方向键选选项（只做了 **Esc 关闭**）；↑↓ Enter 可作以后加分。

---

## 2. 成品长什么样（对照 mockup）

官方图 [mockup.png](mockup.png) 四块：

```text
[ Select an Item          ▼ ]     ← 默认关、未选

[ Third Item              ▼ ]     ← 关着、已选

[ Select an Item          ▲ ]
┌───────────────────────────┐
│ First Item                │     ← 开着、未选
│ Second Item               │
│ …
└───────────────────────────┘

[ Third Item              ▲ ]
┌───────────────────────────┐
│ First Item                │
│ Third Item            ●✓  │     ← 开着、已选（勾在右侧）
│ …
└───────────────────────────┘
```

蓝字注释大意：点某一项会选中并关掉下拉。

---

## 3. 文件从哪开始读

```text
24-custom-dropdown/
├── index.html    ← 结构：trigger + menu + items
├── style.css     ← 圆角、箭头、勾、hidden
├── script.js     ← 开/关/选中/点外部关闭
├── mockup.png
├── README.md / NOTES.md
```

没有打包工具；`script` 用了 `defer`，等 HTML 解析完再跑，才能 `getElementById`。

---

## 4. 两份状态：开没开 × 选没选

| 状态 | 本题怎么表示 |
| --- | --- |
| 是否打开 | `menu.hidden` + `.dropdown.is-open`（箭头朝向）+ `aria-expanded` |
| 选了谁 | 某个 `.dropdown-item` 上的 `.is-selected`；按钮文字在 `#dropdown-label` |

```text
        未选                已选
关   占位 + 列表 hidden    文案变了 + 列表 hidden
开   列表可见              列表可见 + 该项有勾
```

JS 里用函数把「开/关」收成一套，避免漏改某一处：

- `open()`：`hidden=false`、加 `is-open`、`aria-expanded=true`  
- `close()`：反过来  
- `toggle()`：看 `isOpen()` 决定开或关  

---

## 5. 核心：事件冒泡与 `stopPropagation`

> 结构对齐 MDN：[Event.stopPropagation()](https://developer.mozilla.org/zh-CN/docs/Web/API/Event/stopPropagation) · [事件冒泡](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Scripting/Event_bubbling)

### 5.1 概述

**是什么：冒泡**——你在子元素上点一下，这个 `click` 会先在子元素触发，再传到父元素、祖父……一直到 `document`。

生活类比：教室里一声咳嗽，走廊也能听到。

**是什么：`stopPropagation`**——对这次事件喊停：别再往祖先传了。

### 5.2 Reference

```js
element.addEventListener('click', (e) => {
  e.stopPropagation()
})
```

- 调用对象：事件对象 `e`（监听回调的第一个参数）  
- 返回值：无  
- 作用范围：**这一次**事件，不是永久关掉冒泡  

### 5.3 Caveats

1. 和 `preventDefault()` 不同：后者阻止「浏览器默认行为」（如链接跳转），不负责冒泡。  
2. 若父级用**捕获**阶段监听，冒泡阶段的 `stopPropagation` 管不到捕获——本题都用冒泡默认即可。  
3. 乱停冒泡可能让外层统计点击失效；这里停是有意的。

### 5.4 Usage（与下拉无关的小例子）

```html
<div id="outer">
  <button id="inner">点我</button>
</div>
```

```js
outer.addEventListener('click', () => console.log('outer'))
inner.addEventListener('click', (e) => {
  e.stopPropagation()
  console.log('inner')
})
// 只打印 inner；若去掉 stopPropagation，会先 inner 再 outer
```

### 5.5 本题对照

本题 `document` 上有：一点击就 `close()`。  
若点按钮打开时**不** `stopPropagation`，同一下点击会冒泡到 `document`，刚打开又被关上。

| 概念 | 本题 |
| --- | --- |
| 冒泡到 document | `document.addEventListener('click', … close)` |
| 阻断 | `trigger` / `menu` 回调里 `e.stopPropagation()` |

```js
trigger.addEventListener('click', (e) => {
  e.stopPropagation()
  toggle()
})
```

---

## 6. 核心：`Element.closest`

> 结构对齐 MDN：[Element.closest()](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/closest)

### 6.1 概述

**是什么**：从当前元素出发，**自己 → 父 → 祖父…** 往上找，返回第一个符合 CSS 选择器的元素；没有则 `null`。

生活类比：站在商场里问「离我最近的、带电梯标识的入口」——先看脚下，再往外找。

### 6.2 Reference

```js
const el = startNode.closest(selectors)
```

| | |
| --- | --- |
| 参数 | 字符串选择器，如 `'.dropdown-item'` |
| 返回 | 匹配的 `Element` 或 `null` |
| 含自身 | 若自己就匹配，直接返回自己 |

### 6.3 Caveats

1. 起点必须是 **Element**；若 `e.target` 有时是文本节点，现代浏览器点文字多落在元素上；保险起见委托仍常用 `closest`。  
2. 方向是**向上**，不要和 `querySelector`（向下找子孙）搞反。

### 6.4 Usage

```js
document.body.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if (!btn) return
  console.log('点到了某个 button', btn)
})
```

### 6.5 本题对照

点击监听挂在整个 `ul#dropdown-menu` 上（**事件委托**）：不必给每个 `li` 单独 `addEventListener`。

```js
menu.addEventListener('click', (e) => {
  const item = e.target.closest('.dropdown-item')
  if (!item || !menu.contains(item)) return
  e.stopPropagation()
  selectItem(item)
})
```

| 概念 | 本题 |
| --- | --- |
| 委托根 | `#dropdown-menu` |
| 找回行 | `closest('.dropdown-item')` |
| 选中 | `selectItem` 改 class + label + `close()` |

---

## 7. HTML / CSS 怎么配合 JS

### `hidden`

HTML 布尔属性。JS：`menu.hidden = true/false`。  
CSS：`.dropdown-menu[hidden] { display: none; }` 保证藏起来。

### `.is-open` 与箭头

用 CSS 三角形画 chevron；开时：

```css
.dropdown.is-open .dropdown-chevron { /* 朝上 */ }
```

### `.is-selected::after`

选中项右侧黑圆勾，用伪元素画，**不用**额外 DOM：

```css
.dropdown-item.is-selected::after { content: "✓"; /* 圆 + 白勾 */ }
```

改 class 即可显示/隐藏勾。

### `aria-expanded` / `role`

- 按钮：`aria-haspopup="listbox"`、`aria-expanded`  
- 列表：`role="listbox"`；项：`role="option"`  

方便读屏知道开没开（完整键盘漫游未做）。

---

## 8. 脚本流程拆解

```text
点击 trigger
  → stopPropagation
  → toggle（开或关）

点击某个 item（经 menu 委托）
  → closest 找到 li
  → 所有 item 去掉 is-selected
  → 当前加 is-selected
  → label 文字 = 该项文案
  → close

点击页面其它地方
  → document 监听 → close

按下 Escape
  → close，焦点回到 trigger
```

`selectItem`：

```js
function selectItem(item) {
  items.forEach((el) => el.classList.remove('is-selected'))
  item.classList.add('is-selected')
  label.textContent = item.textContent.trim()
  close()
}
```

---

## 9. 踩坑合集

### 坑 1：一点开瞬间又关

- **现象**：按钮点了没反应或闪一下。  
- **原因**：点击冒泡到 `document` 的 `close`。  
- **改法**：trigger（和选 item）时 `e.stopPropagation()`。

### 坑 2：只给 `li` 绑点击，里面再加图标就失效

- **现象**：点到勾或子元素没选中。  
- **原因**：`e.target` 不是 `li`。  
- **改法**：在父级委托 + `closest('.dropdown-item')`。

### 坑 3：只用 class 藏列表，忘了 `hidden`

- **现象**：和 `aria` / 读屏不一致，或两套显示逻辑打架。  
- **原因**：显示状态分散。  
- **改法**：本题以 `hidden` + `is-open`（箭头）成对更新，写在 `open`/`close` 里。

### 坑 4：选中后不清别人的 `is-selected`

- **现象**：多个勾同时出现。  
- **原因**：只给当前加 class。  
- **改法**：先 `forEach` `remove`，再给当前 `add`。

---

## 10. 读完自检

你应该能回答：

1. 本题为什么不直接用 `<select>`？（外观/行为可控性）  
2. 「打开」和「选中」分别存在 DOM 的哪里？  
3. 若去掉 trigger 上的 `stopPropagation`，点按钮时会发生什么？  
4. `closest` 和 `querySelector` 查找方向有什么不同？  
5. 为什么监听写在 `menu` 上而不是每个 `li` 上？  
6. `.is-selected::after` 改的是 JS 还是 CSS？勾从哪来？  
7. Esc 关闭后为什么要 `trigger.focus()`？

做完对照：开 DevTools，点选 Third Item，看 `aria-expanded`、`hidden`、`is-selected`、`#dropdown-label` 是否一起变对。

---

## 11. 参考资料

- 题目：<https://roadmap.sh/projects/custom-dropdown>  
- Mockup：本目录 [mockup.png](mockup.png)（源：assets.roadmap.sh）  
- MDN 冒泡：<https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Scripting/Event_bubbling>  
- MDN `stopPropagation`：<https://developer.mozilla.org/zh-CN/docs/Web/API/Event/stopPropagation>  
- MDN `closest`：<https://developer.mozilla.org/zh-CN/docs/Web/API/Element/closest>  
- MDN `hidden`：<https://developer.mozilla.org/zh-CN/docs/Web/HTML/Global_attributes/hidden>
