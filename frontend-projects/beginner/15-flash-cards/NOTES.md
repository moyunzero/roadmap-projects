# 15 · Flash Cards — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [14 Age Calculator](../14-age-calculator/NOTES.md) 之后，本题第一次用 **React** 做「状态驱动的界面」。
>
> **怎么用**：一边打开 [src/App.jsx](src/App.jsx)、[src/cards.js](src/cards.js)、[src/App.css](src/App.css)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [是什么：React（先建立感觉）](#4-是什么react先建立感觉)
5. [核心：useState（先官方用法，再对照本题）](#5-核心usestate先官方用法再对照本题) ← **第一次用请精读**
6. [数据：预置 cards 数组](#6-数据预置-cards-数组)
7. [三块状态怎么联动](#7-三块状态怎么联动)
8. [进度条：百分比跟着灰条走](#8-进度条百分比跟着灰条走)
9. [CSS：面板与按钮](#9-css面板与按钮)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做记忆卡片（Flash Cards）：

- 预先写好很多「问题 ↔ 答案」  
- **一次只看一张**  
- 点 **Show Answer / Hide Answer** 在问题和答案之间切换  
- **Previous / Next** 换上一张、下一张  
- 顶上有 **进度条 + 百分比 + `n of total`**

官方要你用 **JavaScript 框架**练 **状态** 和 **组件**。本作品集选的是 **React + Vite**。

和 [10 Tabs](../10-simple-tabs/NOTES.md) / [13 Accordion](../13-accordion/NOTES.md) 比：以前是自己 `querySelector` + 改 class；本题是改 **state**，React 帮你重画该变的那一块。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
Flash Cards

┌────────────────────────────────────────────┐
│ ████ 25%                         5 of 20   │  ← 灰条与百分比同一行；计数在最右
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│                                            │
│   What is the difference between …?        │  ← 灰底大卡片
│                                            │
├────────────────────────────────────────────┤
│ < Previous     Show Answer          Next > │
└────────────────────────────────────────────┘
```

| 操作 | 你看到什么 |
| --- | --- |
| Show Answer | 卡片变成答案文案；按钮变 Hide Answer |
| Next | 下一题；进度变；答案面重置为问题 |
| 第一张 | Previous 禁用；最后一张 Next 禁用 |

本项目预置 **5** 张（mockup 画的是 20 张，算法一样：`(当前序号 / 总数) × 100`）。

---

## 3. 文件从哪开始读

```text
15-flash-cards/
├── index.html          ← 只有 #root，标题 Flash Cards
├── package.json
├── src/
│   ├── main.jsx        ← 把 <App /> 挂到页面上
│   ├── App.jsx         ← 状态 + 界面（本题核心）
│   ├── App.css
│   ├── cards.js        ← 预置问答数据
│   └── index.css
├── mockup.png
├── README.md
└── NOTES.md
```

**怎么跑**（不要双击 html）：

```bash
cd frontend-projects/beginner/15-flash-cards
npm install
npm run dev
```

**复习**：npm / Vite / 不要提交 `node_modules` → 见 [14 NOTES](../14-age-calculator/NOTES.md)。

---

## 4. 是什么：React（先建立感觉）

### 是什么：React

以前（10 / 13）你这样改页面：

1. `document.querySelector(...)` 找到元素  
2. 改它的 `textContent` / `classList`  

**React** 换了一种写法：

1. 你写一个 **函数组件**（本题就是 `function App() { ... }`）  
2. 函数 **return** 一段长得像 HTML 的东西（叫 **JSX**）——描述「**现在**页面该长什么样」  
3. 哪些会变的数，放进 **state**（用 `useState` 创建）  
4. 用户一点按钮 → 你调用 `setXxx(...)` 改 state → React **自动再跑一遍** `App`，按新数据画出新界面  

生活类比：

```text
以前：你亲手擦黑板、改粉笔字
现在：你只改「教案上的数字」，老师（React）负责把黑板擦掉重写
```

### 是什么：组件（component）

一个「带逻辑的界面积木」。本题几乎所有 UI 都在 `App` 这一个组件里。

### 是什么：JSX

在 `.jsx` 文件里，可以写类似标签的语法：

```jsx
<button type="button" onClick={goNext}>
  Next &gt;
</button>
```

和 HTML 很像，但注意：

| HTML | JSX（React） |
| --- | --- |
| `class="..."` | `className="..."`（因为 `class` 在 JS 里是关键字） |
| `onclick="..."` | `onClick={函数}`（驼峰；传的是函数，不是字符串） |
| 纯文字 | 要插入变量 / 表达式 → 用 `{ }`，见下一节 |

`main.jsx` 负责把 `<App />` 塞进 `index.html` 的 `<div id="root">`——你暂时当「插头」记即可。

---

## 5. 核心：`useState`（先官方用法，再对照本题）

> 结构刻意对齐官方文档 [react.dev → useState](https://react.dev/reference/react/useState)：  
> **概述 → Reference（签名 / 参数 / 返回值 / 注意）→ Usage（怎么用）→ 本题对照**。  
> 先当「说明书」读懂 API，再看 Flash Cards 里怎么落地。

---

### 5.1 概述（官方在说什么）

`useState` 是一个 **React Hook**（钩子：挂在组件上的专用函数）。

**作用（人话）**：让组件「记住」一份数据；这份数据变了，React 会 **重新渲染** 组件（再跑一遍你的函数，按新数据画界面）。

**为何需要它**：普通变量 `let x = 0; x = 1` 改了，React **不知道**，屏幕不会更新。`useState` 把值交给 React 保管，你用它返回的 **set 函数** 去改，React 才会更新界面。

```js
import { useState } from "react";
```

---

### 5.2 Reference · 调用签名

官方写法：

```js
const [state, setState] = useState(initialState);
```

习惯命名：

```js
const [something, setSomething] = useState(initialValue);
```

左边是 **数组解构**：`useState(...)` 固定返回一个 **恰好两个元素的数组**，你给这两个元素起名。

```text
useState(initialState)
        │
        ▼
   [ 当前值 , 更新函数 ]
        │         │
     用来读     用来改（并触发重渲染）
```

---

### 5.3 Reference · 参数 `initialState`

| | 官方含义 | 零基础说法 |
| --- | --- | --- |
| **是什么** | 你希望 state **一开始**是什么 | 第一次渲染时盒子里的默认值 |
| **类型** | 任意类型：数字、字符串、布尔、对象、数组… | 本题用了 `0`（数字）和 `false`（布尔） |
| **注意** | **只有首次渲染**会用这个初始值；之后再渲染会忽略它 | 刷新页面才会重新用初始值；点按钮改 state 不会回到初始值，除非你 `set` 回去 |

也可以传入「初始化函数」（高级，本题没用）：若传入函数，React 会调用它，用返回值当初始 state。初学先记「传一个具体值」即可。

---

### 5.4 Reference · 返回值

`useState` 返回数组，两项：

1. **当前 state**  
   - 第一次渲染时，等于你传入的 `initialState`。  
   - 之后等于你最近一次 `set` 进去的值。  
2. **set 函数**（如 `setState`）  
   - 用来把 state 改成新值，并 **触发一次重新渲染**。  
   - set 函数本身 **没有有用的返回值**（不要 `const x = setState(...)` 指望拿到什么）。

---

### 5.5 Reference · set 函数怎么调用

#### 方式 A：直接传入下一个值（本题主要用这个）

```js
setState(nextState);
```

`nextState`：你希望 state **变成**的那个值。

```js
setCount(5);
setOpen(true);
setIndex(index + 1);
```

#### 方式 B：传入「更新函数」（官方也常用，本题可先知道）

```js
setState((previousState) => nextState);
```

当你要根据 **旧值** 算新值，且担心连续多次更新时，用这个更稳。初学可先会方式 A。

#### 官方 Caveats（注意）你必须知道的几条

1. **只能在组件顶层调用 Hook**  
   不要写在 `if` / `for` / 普通嵌套函数里。要条件逻辑，把条件写在 set 的**外面**或**事件函数里**，而不是包住 `useState` 本身。  
2. **set 更新的是「下一次渲染」的值**  
   调用 `setState(1)` 之后，**同一函数里马上读 `state`，往往还是旧值**。屏幕上的新值出现在下一次渲染。  
3. **不要用赋值代替 set**  
   `state = 1` 无效；必须 `setState(1)`。  
4. **React 可能批量更新**  
   同一个事件处理函数里连续多次 `set`，通常合并成一次重渲染（性能优化）。  
5. **新值和旧值相同（`Object.is`）时，可能跳过重渲染**  
   例如已经是 `false` 再 `setFalse(false)`，界面可能不动。

---

### 5.6 Usage · 最小完整例子（与项目无关，先建立肌肉记忆）

```jsx
import { useState } from "react";

function Counter() {
  // 1. 声明：初始为 0
  const [count, setCount] = useState(0);

  // 2. 事件里更新
  function handleClick() {
    setCount(count + 1);
  }

  // 3. 渲染时读取
  return (
    <button type="button" onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
```

三步口诀（和官方 Usage 一致）：

1. **声明** `useState`  
2. **事件里** `set…`  
3. **JSX 里**读 state 显示出来  

`onClick={handleClick}` 传的是函数本身；**不要**写成 `onClick={handleClick()}`（那会在渲染时立刻执行）。

---

### 5.7 Usage · 在 JSX 里读取 state

JSX 中用 `{表达式}` 插入 JS 值：

```jsx
<p>{count}</p>
<p>{count === 0 ? "还没点" : "已经点过了"}</p>
<button disabled={count >= 10}>再点</button>
```

---

### 5.8 本题对照：Flash Cards 里怎么用

> 上面是通用说明书；下面全部对应 [src/App.jsx](src/App.jsx)。

#### （1）声明两个 state

```jsx
import { useState } from "react";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  // ...
}
```

对照官方签名 `const [state, setState] = useState(initialState)`：

| 官方概念 | 本题第 1 个 | 本题第 2 个 |
| --- | --- | --- |
| `initialState` | `0`（从第一张开始） | `false`（先显示问题） |
| 当前 state | `currentIndex` | `showAnswer` |
| set 函数 | `setCurrentIndex` | `setShowAnswer` |

为什么要 **两个** `useState`？  
因为「第几张」和「是否看答案」是两件独立的事。官方也常见「一个组件多个 state」。  
`percent` **没有**再用 `useState`：它每次渲染用 `currentIndex` **算出来**即可（能推导的就不必再存一份）。

```js
const percent = Math.round(((currentIndex + 1) / total) * 100);
```

#### （2）在事件里调用 set（方式 A：直接传下一个值）

```jsx
function goNext() {
  if (currentIndex === total - 1) return;
  setCurrentIndex(currentIndex + 1); // 下一张
  setShowAnswer(false);              // 同时把「是否看答案」重置
}

function toggleAnswer() {
  setShowAnswer(!showAnswer); // true↔false
}
```

对应官方：`setState(nextState)`。  
切卡时要 **两个 set 都调用**：只改 index、不改 `showAnswer`，就会带着上一题的「答案面」跑到下一题（见 §10 坑）。

#### （3）在 JSX 里读 state

```jsx
<span>{currentIndex + 1} of {total}</span>
<span>{percent}%</span>

<p>{showAnswer ? card.answer : card.question}</p>

<button onClick={toggleAnswer}>
  {showAnswer ? "Hide Answer" : "Show Answer"}
</button>

<button disabled={currentIndex === 0} onClick={goPrev}>
  &lt; Previous
</button>
```

| 读到的 state | 屏幕上干什么 |
| --- | --- |
| `currentIndex` | 决定 `cards[currentIndex]`、进度、`n of total`、Prev/Next 是否 `disabled` |
| `showAnswer` | 决定显示问题还是答案、按钮文案 Show/Hide |

#### （4）一次点击后的时间线（对照官方「触发 re-render」）

```text
点 Next
  → goNext()
  → setCurrentIndex(1)、setShowAnswer(false)
  → React 安排重新渲染
  → 再次执行 App()
  → currentIndex 已是 1，showAnswer 已是 false
  → 算出新的 card、percent
  → return 的 JSX 变成「第 2 题的问题 + 约 40% 进度」
```

#### （5）脑子里走两步

起始：`currentIndex === 0`，`showAnswer === false`。

1. Show Answer → `setShowAnswer(true)` → 看到答案，按钮变 Hide。  
2. Next → `setCurrentIndex(1)` + `setShowAnswer(false)` → 第 2 题**问题**，进度约 40%。  

---

## 6. 数据：预置 `cards` 数组

[src/cards.js](src/cards.js)：

```js
export const cards = [
  {
    question: "What is the difference between var, let, and const?",
    answer: "In JavaScript, var is function-scoped…",
  },
  // …
];
```

`App.jsx` 里：`import { cards } from "./cards"`。

当前张：

```js
const card = cards[currentIndex];
const total = cards.length;
```

想加题：只在 `cards.js` 里多推一个 `{ question, answer }`，进度会自动按新的 `total` 算。

---

## 7. 三块状态怎么联动

有了 §5 的 `useState`，这里看它们怎么串起来。

### 进度数字（读 `currentIndex`，不算新的 state）

```js
const percent = Math.round(((currentIndex + 1) / total) * 100);
```

`percent` **没有**再用一个 `useState`：它每次渲染时用当前的 `currentIndex` **算出来**就行。  
能算出来的，不必再开一个 state 盒子（少一个就少一次同步麻烦）。

第 1 张（index `0`）→ `(0+1)/5 → 20%`；第 5 张 → `100%`。  
和 mockup「`5 of 20` → `25%`」同一公式：`序号 / 总数`。

### 上一张 / 下一张（写两个 state）

```js
function goPrev() {
  if (currentIndex === 0) return;
  setCurrentIndex(currentIndex - 1); // 写盒子 1
  setShowAnswer(false);              // 写盒子 2：强制回问题面
}

function goNext() {
  if (currentIndex === total - 1) return;
  setCurrentIndex(currentIndex + 1);
  setShowAnswer(false);
}
```

**建议**：切卡一定重置 `showAnswer`，否则下一张还会停在「答案面」，很怪。

边界：本项目用 **禁用按钮**（到头不能再点），不用循环到另一端。

```jsx
<button disabled={currentIndex === 0}>…Previous…</button>
<button disabled={currentIndex === total - 1}>…Next…</button>
```

### 翻转答案（只写 `showAnswer`）

```js
function toggleAnswer() {
  setShowAnswer(!showAnswer);
}
```

`!` 表示取反：`true → false`，`false → true`。

---

## 8. 进度条：百分比跟着灰条走

mockup 要求：

```text
│ ████████ 25%                    5 of 20 │
│   ↑灰条  ↑紧跟末端、同一水平线     ↑最右固定 │
```

结构（[App.jsx](src/App.jsx)）：

```jsx
<div className="progress" role="progressbar" aria-valuenow={percent} …>
  <div className="progress-side">
    <div className="progress-fill" style={{ width: `${percent}%` }} />
    <span className="progress-percent">{percent}%</span>
  </div>
  <span className="progress-count">
    {currentIndex + 1} of {total}
  </span>
</div>
```

| 写法 | 干什么 |
| --- | --- |
| `.progress-side` 横向 flex | 灰条和 `%` **同一行**（不要把 `%` 绝对定位到条上方） |
| `width: ${percent}%` | 条变长，后面的 `%` 文字跟着右移 |
| `max-width: calc(100% - 3.5rem)` | 到 **100%** 时条留一点空，避免 `100%` 和 `5 of 5` **重叠** |
| `1 of 5` 在 `.progress-side` 外面 | 永远贴进度条容器最右侧 |

**注意**：不要把百分比 `position: absolute` 再 `margin-top` 抬到条上方——那会和 mockup「平行」不符。

---

## 9. CSS：面板与按钮

大卡片和底栏包在 `.panel` 里，中间一条分割线：

```text
┌─ .panel ───────────────────────┐
│ .card（灰底：问题/答案）         │
├────────────────────────────────┤
│ .controls：Prev · Toggle · Next │
└────────────────────────────────┘
```

问题加粗、答案常规：

```css
.card-text.is-question { font-weight: 700; }
.card-text.is-answer { font-weight: 400; }
```

按钮用透明底 + `:focus-visible`；`disabled` 降低透明度。

---

## 10. 踩坑合集

### 坑 1：把 state 当成普通变量直接赋值

- **现象**：`currentIndex = 1` 写了，页面完全不变。  
- **原因**：普通赋值不会通知 React。  
- **改法**：`setCurrentIndex(1)`。

### 坑 2：`onClick={goNext()}` 多写了括号

- **现象**：页面一加载就跳题 / 报错，或点了没反应。  
- **原因**：`goNext()` 会**立刻执行**；`onClick` 需要的是「以后再调用的函数」本身。  
- **改法**：`onClick={goNext}`（没有后面的 `()`）。

### 坑 3：换题后还停在答案

- **现象**：点 Next 直接看到下一题的答案。  
- **原因**：只 `setCurrentIndex`，没改 `showAnswer`。  
- **改法**：`goPrev` / `goNext` 里加上 `setShowAnswer(false)`。

### 坑 4：百分比浮在进度条上方

- **现象**：和 mockup 不平行。  
- **原因**：`position: absolute` + 负 `margin-top`。  
- **改法**：灰条和 `%` 做 flex 同行（`.progress-side`）。

### 坑 5：100% 时和 `5 of 5` 叠字

- **现象**：最后一张看不清。  
- **原因**：`width: 100%` 的灰条占满，百分比被挤到计数上。  
- **改法**：`.progress-fill { max-width: calc(100% - 3.5rem); }`。

### 坑 6：Vite 脚手架盖掉题面 README

- **现象**：`README.md` 变成 React + Vite 模板说明。  
- **原因**：非空目录选 Ignore files and continue 时覆盖了同名文件。  
- **改法**：恢复作品集 README；脚手架后检查题面还在。

### 坑 7：双击 html 打不开 React 页

- **现象**：空白或模块错误。  
- **原因**：需要 Vite 处理 JSX / 依赖。  
- **改法**：`npm run dev`。

---

## 11. 读完自检

### 关于 `useState`（请务必能答）

1. 官方签名 `const [state, setState] = useState(initialState)` 里三项各是什么？  
2. `initialState` 会在第几次渲染时被用到？之后呢？  
3. 为什么 `state = 1` 不行，必须 `setState(1)`？调用 set 后**同一函数里**立刻读 `state`，为什么常常还是旧值？  
4. Hook 为什么不能写在 `if` 里面？  
5. `onClick={goNext}` 和 `onClick={goNext()}` 差在哪？  
6. 本题为什么要两个 `useState`？`percent` 为什么不用 `useState`？  
7. 用自己的话讲：点 Next 后，从 `setCurrentIndex` 到屏幕变化发生了什么？

### 关于本题功能

6. 为什么切卡要 `setShowAnswer(false)`？  
7. 进度百分比公式是什么？  
8. 为什么 `%` 要和灰条同一 flex 行？`max-width: calc(100% - 3.5rem)` 防什么？

做完对照：

- [ ] 能独立写出一行 `useState`，并在按钮里用 `setXxx` 改它  
- [ ] Show / Hide、Prev / Next 行为正确  
- [ ] 百分比与灰条同行；100% 不与 `n of total` 重叠  
- [ ] `npm run dev` 可跑；console 无报错  

---

## 12. 参考资料

- [React: Quick Start](https://react.dev/learn)（官方入门，配图好）
- [React: `useState`](https://react.dev/reference/react/useState)
- [React: Responding to Events](https://react.dev/learn/responding-to-events)（`onClick`）
- [Vite: Getting Started](https://vite.dev/guide/)
- [MDN: ARIA progressbar](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role)

相关前作：[14 · npm / Vite](../14-age-calculator/NOTES.md) · [10 · 状态切换思维（原生）](../10-simple-tabs/NOTES.md) · [13 · 互斥与 class](../13-accordion/NOTES.md)
