# 10 · Tabs — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。这是 beginner 里较早认真用上 **JavaScript** 的题——会把「选元素、听点击、改样子」讲透。读完应能看懂本目录代码，不必再翻官方长文。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：
> - **是什么**：新概念
> - **建议** / **注意**
> - **复习**：前面 CSS 题已讲过 → 从简
>
> 上一题：[09 · Tooltip UI](../09-tooltip-ui/NOTES.md)（纯 CSS 悬停）。本题开始用 JS 改页面。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [HTML 结构总览](#4-html-结构总览)
5. [核心：data-tab 配对 —— 为什么要用、不用还能怎样](#5-核心data-tab-配对--为什么要用不用还能怎样)
6. [CSS：用 class 控制「谁亮、谁显示」](#6-css用-class-控制谁亮谁显示)
7. [JS 基础：选元素、改 class、听点击](#7-js-基础选元素改-class听点击)
8. [脚本何时运行：defer](#8-脚本何时运行defer)
9. [进阶：ARIA Tabs + 方向键](#9-进阶aria-tabs--方向键)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

### 是什么：Tabs（标签页）

同一块区域里有好几个「标题按钮」。点其中一个，**只显示对应那一块内容**，其它内容藏起来。默认打开第一个。

官方要你练：

- 用 JS **选中**页面上的元素  
- 监听 **click**  
- **显示/隐藏**内容、切换激活样式  

本项目还加了（建议项）：ARIA 语义 + 左右方向键，方便键盘和读屏。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png) 的结构（文案可用 Home/About…，不必叫 First Tab）：

```text
┌─────────────────────────────────────┐
│  Home   About   Contact   Services  │  ← 当前项：黑字 + 下划线
│  ────                               │
│  （一句说明文字，可选）                │
│  ┌───────────────────────────────┐  │
│  │     Home content …            │  │  ← 黑底内容区，一次只显示一块
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

键盘（本项目已做）：

- Tab 键进到**当前**那一个标签  
- ← / → 切换标签并移动焦点  
- Home / End 到首 / 尾  

---

## 3. 文件从哪开始读

```text
10-simple-tabs/
├── index.html    ← 结构 + data-tab + ARIA
├── style.css     ← 激活样式、面板显隐
├── script.js     ← 点击 + 方向键切换
├── mockup.png
├── README.md
└── NOTES.md
```

打开：双击 `index.html`，或本目录 `npx serve .`。

---

## 4. HTML 结构总览

简化关系：

```text
.tabs
├── [role=tablist]
│     button[role=tab][data-tab=home][aria-controls=panel-home]
│     button[role=tab][data-tab=about] …
└── 面板们
      div[role=tabpanel][data-tab=home][id=panel-home]
      div[role=tabpanel][data-tab=about] …
```

按钮用 `<button type="button">`：表示「点了做页面内的事」，不是跳到新网址。比 `<a href="#">` 更合适（也不用 `preventDefault` 防跳顶）。

---

## 5. 核心：`data-tab` 配对 —— 为什么要用、不用还能怎样

这是本题最值得搞懂的设计点之一。

### 是什么：`data-*` 自定义属性

HTML 允许你自己加以 `data-` 开头的属性，专门给脚本读，例如：

```html
<button data-tab="home">Home</button>
<div data-tab="home">Home content…</div>
```

在 JS 里：

```js
btn.dataset.tab  // → "home"
```

`dataset.tab` 对应属性名 `data-tab`（中间的写法会转成驼峰）。

### 问题：点了按钮，怎么知道亮哪块内容？

页面上有 **4 个按钮** 和 **4 块面板**。点击 About 时，脚本必须回答：

> 「和 About **成对**的那一块面板是哪一个？」

如果没有约定，脚本只能瞎猜（比如「第 2 个按钮就显示第 2 块」）——能跑，但脆弱。

### 本题做法：两边写同一个 `data-tab`

```html
<button … data-tab="about" aria-controls="panel-about">About</button>
…
<div … id="panel-about" data-tab="about" hidden>…</div>
```

切换时：

```js
const tabId = btn.dataset.tab; // "about"
document.querySelector(`.tabs-nav-link[data-tab="${tabId}"]`);
document.querySelector(`.tabs-content-item[data-tab="${tabId}"]`);
// 或本项目用 [role="tab"] / [role="tabpanel"] + data-tab
```

```text
点击 About
    │
    ▼
读到 data-tab="about"
    │
    ├── 所有按钮：只有 data-tab="about" 的加 active / aria-selected
    └── 所有面板：只有 data-tab="about" 的显示，其它 hidden
```

### 为什么要用（好处）

| 好处 | 说明 |
| --- | --- |
| **意图清楚** | HTML 自己写明「这对是一对」，读代码的人一眼能懂 |
| **不依赖顺序** | 以后把 Services 按钮挪到最前，只要 `data-tab` 还对，逻辑不用改 |
| **查找简单** | 一个字符串就能 `querySelector` 找到另一半 |
| **和 ARIA 好配合** | 本题同时还用了 `id` / `aria-controls`；`data-tab` 专给「业务切换」用，职责干净 |

**注意**：`data-tab` 的值只是你自己约定的字符串，必须两边**完全一致**（包括大小写）。写错成 `About` / `about` 就配对失败。

### 如果不用 `data-tab`，别的方法是什么？

都能做 Tabs，只是权衡不同：

#### 方法 A：按下标配对（第 i 个按钮 ↔ 第 i 个面板）

```js
tabButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    // 激活 tabButtons[index] 和 tabPanels[index]
  });
});
```

| 优点 | 缺点 |
| --- | --- |
| 少写属性，代码短 | HTML 一改顺序就错位；中间插入一个 Tab 容易乱 |
| | 读 HTML 看不出「谁对应谁」 |

适合：演示、面板顺序永远锁死。本题更推荐具名配对。

#### 方法 B：只用 `id` + `aria-controls`（或 `href="#panel-about"`）

```html
<button aria-controls="panel-about">About</button>
<div id="panel-about">…</div>
```

```js
const panelId = btn.getAttribute("aria-controls");
document.getElementById(panelId);
```

| 优点 | 缺点 |
| --- | --- |
| 和无障碍属性合一，少一个 `data-tab` | `aria-controls` 本意是无障碍关联；有人更想保留「业务 id」和「无障碍」分开 |
| `getElementById` 很快 | 若暂时不做 ARIA，也得先编一套 id |

**完全可行**。本项目等于「`data-tab` 管切换 + `id`/`aria-*` 管读屏」双线；你也可以改成**只靠 `aria-controls` 找面板**，删掉 `data-tab`，逻辑仍成立。

#### 方法 C：把面板包在按钮附近 / 用更嵌套的 DOM

例如每个 Tab 和内容在同一个父级里。小 demo 可以，面板一多或要「上面一排按钮、下面一大块内容」（mockup 这样），结构会别扭，一般不这么做。

#### 方法 D：纯 CSS（`:target` 或 radio hack）

点链接改 URL 的 hash，用 CSS 显示对应块。

| 优点 | 缺点 |
| --- | --- |
| 可以不用 JS | **不是本题目标**（官方要练 DOM 和事件） |
| | 无障碍、默认态、方向键都更麻烦 |

#### 对照小结

| 方案 | 什么时候用 |
| --- | --- |
| **`data-tab` 两边同名**（本题） | 想表达清楚、不怕改顺序；和 ARIA id 可并存 |
| 下标 `index` | 极简原型，顺序保证不变 |
| **`aria-controls` / `id`  alone** | 想少一个自定义属性，无障碍和逻辑共用一套 id |
| 纯 CSS `:target` | 静态实验；别当本题交差 |

**一句话**：`data-tab` 不是语法强制，是一种**给按钮和面板起「共同暗号」**的办法；不用它时，你要用**下标**或**同一套 id** 回答「谁对应谁」。

---

## 6. CSS：用 class 控制「谁亮、谁显示」

复习：显示/隐藏不必写在 JS 的 `style.display` 里，更常见是改 class，样式留给 CSS。

```css
.tabs-nav-link {
  color: #999;
  border-bottom: 3px solid transparent;
}
.tabs-nav-link.active {
  color: #111;
  border-bottom-color: #111;
}

.tabs-content-item {
  display: none;
  /* 黑底内容区外观… */
}
.tabs-content-item.active {
  display: grid;
  place-items: center;
}
```

本项目非当前面板还有 HTML `hidden` 属性（JS 切换时增删），对辅助技术更稳。

`:focus-visible`、Flex/`gap`、圆角卡片等见前面 NOTES，此处不重复。

---

## 7. JS 基础：选元素、改 class、听点击

对照 [script.js](script.js)：

### 是什么：DOM

浏览器把 HTML 变成一棵可以查询、修改的对象树。JS 改的是这棵树，页面跟着变。

### 选出元素

```js
const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
```

| API | 干什么 |
| --- | --- |
| `querySelectorAll` | 找出**所有**匹配 CSS 选择器的元素 |
| `Array.from` | 变成真正数组（方便 `indexOf` 等） |

### 切换函数（核心）

```js
function activateTab(tabId, { focus = false } = {}) {
  tabButtons.forEach((btn) => {
    const selected = btn.dataset.tab === tabId;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-selected", selected ? "true" : "false");
    btn.tabIndex = selected ? 0 : -1;
    if (selected && focus) btn.focus();
  });

  tabPanels.forEach((panel) => {
    const selected = panel.dataset.tab === tabId;
    panel.classList.toggle("active", selected);
    if (selected) panel.removeAttribute("hidden");
    else panel.setAttribute("hidden", "");
  });
}
```

| 写法 | 人话 |
| --- | --- |
| `dataset.tab === tabId` | 是不是我们要激活的那一个 |
| `classList.toggle("active", selected)` | selected 为真就加上 active，否则去掉 |
| `aria-selected` | 读屏：是否选中 |
| `tabIndex = 0 / -1` | 谁能被 Tab 键停住（见下一节） |
| `hidden` | 原生隐藏面板 |

### 听点击

```js
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activateTab(btn.dataset.tab);
  });
});
```

### 是什么：事件监听

`addEventListener("click", 函数)` = 「这件事发生时，请执行这个函数」。用户点按钮 → 读出暗号 `data-tab` → 调用 `activateTab`。

---

## 8. 脚本何时运行：`defer`

```html
<script src="script.js" defer></script>
```

### 是什么：`defer`

告诉浏览器：脚本**下载可以并行**，但等到 HTML **解析完**再执行。

若把脚本放在 `<head>` 且没有 `defer`/`async`，一执行时下面的按钮可能还不存在，`querySelectorAll` 得到空列表，点击怎么都没反应。

也可以把 `<script>` 放到 `</body>` 前，效果类似「先有 DOM 再跑」。

---

## 9. 进阶：ARIA Tabs + 方向键

官方未强制；本项目已实现，方便作品集。

### 是什么：这几个 role / aria

| 属性 | 干什么 |
| --- | --- |
| `role="tablist"` | 一排标签的容器 |
| `role="tab"` | 单个标签按钮 |
| `role="tabpanel"` | 对应内容面板 |
| `role="presentation"`（在 `li` 上） | 让列表项别抢语义，真正有意义的是里面的 tab |
| `aria-selected` | 是否当前选中 |
| `aria-controls` / `aria-labelledby` | 按钮 ↔ 面板互相指认（无障碍用的 id 线） |
| `aria-label`（在 tablist） | 给这组标签起个可听到的名字 |

注意：这里的 **`id` / `aria-controls` 线** 和 **`data-tab` 线**可以同时存在——一个偏辅助技术，一个偏你自己的切换逻辑（见第 5 节）。

### 是什么：Roving tabindex

| tabindex | 含义 |
| --- | --- |
| `0` | 按键盘 Tab 键时可以停在这里 |
| `-1` | 程序可以 `.focus()`，但普通 Tab 键不会停 |

只让**当前选中的 tab** 为 `0`，其它为 `-1` → 用户按一次 Tab 进入标签栏，再用方向键移动，而不是 Tab 四次才能走完四个标签。

### 方向键

```js
case "ArrowRight":
  nextIndex = (currentIndex + 1) % tabButtons.length;
case "ArrowLeft":
  nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
case "Home": nextIndex = 0;
case "End":  nextIndex = tabButtons.length - 1;
```

`% length`：到最后一个再按右，回到第一个（循环）。

`activateTab(nextTabId, { focus: true })`：切换选中，并让焦点跟到新按钮上。

`event.preventDefault()`：避免方向键滚动页面等默认行为。

模式说明：本题是「按方向键就**立刻切换**内容」（自动激活）。另一种是「方向键只移动焦点，空格/回车才切换」（手动激活）。入门用自动激活更直观。

---

## 10. 踩坑合集

### 坑 1：JS 写了但点击没反应

- **现象**：控制台也可能没报错。  
- **原因**：脚本在 head 过早执行，当时还没有按钮；或选择器写错。  
- **改法**：`defer` 或脚本放 body 底；在控制台打印 `tabButtons.length` 是否为 4。

### 坑 2：`data-tab` 两边不一致

- **现象**：点了按钮，下划线变了但内容空白，或内容不对。  
- **原因**：按钮 `about`、面板写成 `About` 或拼写错误。  
- **改法**：两边字符串完全一致；用开发者工具看 DOM。

### 坑 3：只改了按钮的 active，忘了面板

- **现象**：下划线在动，下面仍显示旧内容或全显示。  
- **原因**：激活函数只处理了一半。  
- **改法**：按钮和面板在同一次 `activateTab` 里一起更新；非当前加 `hidden`。

### 坑 4：四个面板都能被 Tab 键聚焦到「里面」

- **现象**：隐藏面板里的链接仍进焦点顺序（若有链接时）。  
- **原因**：只用 `display:none` 通常还好；若只用 `visibility`/`opacity` 藏，焦点可能还在。  
- **改法**：本题用 `hidden` + 非 active 不显示，较稳。

### 坑 5：方向键能切但焦点没跟上

- **现象**：内容换了，黑框还在旧按钮上。  
- **原因**：调用 `activateTab` 时没传 `{ focus: true }`。  
- **改法**：键盘分支里 `activateTab(id, { focus: true })`。

### 坑 6：用下标配对，一改 HTML 顺序就乱

- **现象**：按钮和内容错位。  
- **原因**：依赖「第 i 个」。  
- **改法**：改回 `data-tab` 或 `aria-controls` 具名配对。

---

## 11. 读完自检

1. 用自己的话说明：点击 About 之后，JS 怎样找到 About 面板？  
2. `data-tab` 和 `aria-controls` 各解决什么问题？可以只用其中一个吗？  
3. 按下标配对的主要风险是什么？  
4. `defer` 防止什么事故？  
5. 为什么非当前 tab 要 `tabindex="-1"`？  
6. `ArrowRight` 在最后一个 tab 上按下去会发生什么？

做完对照：

- [ ] 四个 Tab，默认第一个激活且内容正确  
- [ ] 点击切换内容与下划线  
- [ ] `data-tab`（或你选的配对方式）工作正常  
- [ ] ←→ / Home / End 可用，焦点跟随  
- [ ] console 无报错；HTML 过 W3C Nu  

---

## 12. 参考资料

日常以本文 + 本目录代码为准。

- [MDN: Document.querySelectorAll](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll)
- [MDN: Element.dataset](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset)
- [MDN: Element.classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
- [MDN: EventTarget.addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [MDN: script defer](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#defer)
- [WAI-ARIA APG: Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- [MDN: Using the aria-selected attribute](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-selected)

相关前作：[09 · focus-within / 显隐](../09-tooltip-ui/NOTES.md) · [03 · focus-visible](../03-portfolio-website/NOTES.md)
