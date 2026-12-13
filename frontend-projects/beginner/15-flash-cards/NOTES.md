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
5. [核心：useState 从零讲透](#5-核心usestate-从零讲透) ← **本题最重要，第一次用请精读**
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

## 5. 核心：`useState` 从零讲透

> 这是本题（也是你作品集里）**第一次**正经用的 React Hook。看不懂后面进度条都没关系，**先把这一节啃透**。

### 5.1 它解决什么问题？

卡片应用里有两样东西会变：

1. **现在是第几张**（0、1、2…）  
2. **现在看的是问题还是答案**（关 / 开）  

你希望：一点 Next，数字变了，**进度条、卡片文字、按钮是否禁用**一起变。  
若用普通变量：

```js
let currentIndex = 0;
currentIndex = 1; // 数字变了，但页面不会自动更新！
```

浏览器不知道你改了变量，也就不会重画。  
**`useState` 就是：让 React 盯着这个值；你一改，它就重画。**

### 5.2 怎么「请」进来？

文件最上面（[App.jsx](src/App.jsx) 第 1 行）：

```jsx
import { useState } from "react";
```

人话：从 `react` 这个包里，拿出名叫 `useState` 的工具。  
不 import 就用不了（会报 `useState is not defined`）。

### 5.3 标准写法长什么样？

本项目第一行状态：

```jsx
const [currentIndex, setCurrentIndex] = useState(0);
```

拆成三截看：

```text
const [ 读出来的值 , 用来改的函数 ] = useState( 初始值 );
      └─currentIndex─┘ └setCurrentIndex┘          └─ 0 ─┘
```

| 部分 | 本题例子 | 你要记住的 |
| --- | --- | --- |
| `useState(0)` | 括号里的 `0` | **第一次**打开页面时，盒子里是几 |
| 左边第一个 | `currentIndex` | **读**：现在是多少（用在 JSX、if、计算里） |
| 左边第二个 | `setCurrentIndex` | **写**：想改的时候只能喊它，例如 `setCurrentIndex(2)` |
| `[ a, b ] = ...` | 数组解构 | `useState` 固定返回「两个元素的数组」，你给它们起名 |

名字是你取的，习惯叫：

- 值：`xxx`  
- 设置函数：`setXxx`（set + 首字母大写）

### 5.4 第二个状态：开关

```jsx
const [showAnswer, setShowAnswer] = useState(false);
```

| | 含义（本题） |
| --- | --- |
| 初始 `false` | 一进来先看 **问题** |
| `showAnswer === true` | 正在看 **答案** |
| `setShowAnswer(true)` | 变成看答案 |
| `setShowAnswer(false)` | 变回看问题 |
| `setShowAnswer(!showAnswer)` | 在 true/false 之间翻转（Show/Hide 按钮用这个） |

两个 `useState` **互不干扰**：改 index 不会自动改 showAnswer，所以切卡时要 **自己**再 `setShowAnswer(false)`（见 §7）。

### 5.5 什么时候会「重新渲染」？

```text
用户点击 Next
    → 运行 goNext()
    → 调用 setCurrentIndex(currentIndex + 1)
    → React：噢，state 变了
    → 再执行一遍 function App()
    → 用新的 currentIndex 算出新的 card、percent
    → 按 return 里的 JSX 更新屏幕
```

所以：**读 state → 写在 return 的 JSX 里**；**改 state → 只在事件函数里用 setXxx**。

### 5.6 正确用法 vs 错误用法

#### ✅ 正确：用 set 函数改

```jsx
setCurrentIndex(currentIndex + 1);
setShowAnswer(false);
setShowAnswer(!showAnswer);
```

#### ❌ 错误：像普通变量那样赋值

```jsx
currentIndex = currentIndex + 1; // 没用！React 不会因此更新界面
showAnswer = true;               // 同样没用
```

#### ❌ 错误：在组件「顶层」随便 set（一加载就调）

```jsx
function App() {
  const [n, setN] = useState(0);
  setN(n + 1); // 危险：每次渲染都 set → 可能死循环狂刷
  return <p>{n}</p>;
}
```

**建议**：`setXxx` 放在 **点击 / 提交** 等事件函数里（本题的 `goNext`、`toggleAnswer`），不要写在 `return` 外面裸奔。

#### ❌ 错误：把 Hooks 写进 if 里

```jsx
if (something) {
  const [x, setX] = useState(0); // 禁止！Hook 必须在组件顶层按固定顺序调用
}
```

本题两个 `useState` 都写在 `function App()` **一进来就执行的位置**，不要包在 if 里。

### 5.7 在 JSX 里「读」state：花括号 `{ }`

### 是什么：`{ }`

JSX 标签里，想插入 JS 的值或算式，用一对花括号。

```jsx
<span>{percent}%</span>
<span>{currentIndex + 1} of {total}</span>
```

屏幕上会变成类似 `20%`、`1 of 5`。

三元运算（二选一）也是常用读法：

```jsx
{showAnswer ? card.answer : card.question}
```

人话：

```text
showAnswer 是 true 吗？
  是 → 显示 card.answer
  否 → 显示 card.question
```

按钮文字：

```jsx
{showAnswer ? "Hide Answer" : "Show Answer"}
```

`disabled` 也可以读 state：

```jsx
disabled={currentIndex === 0}
```

第一张时 `currentIndex` 为 `0` → `disabled={true}` → Previous 点不了。

### 5.8 点击时「写」state：`onClick`

```jsx
<button type="button" onClick={goNext}>
  Next &gt;
</button>
```

| 写法 | 意思 |
| --- | --- |
| `onClick={goNext}` | 点击时调用 `goNext` 函数（**不要**写成 `onClick={goNext()}`，那样会立刻执行） |
| `onClick={toggleAnswer}` | 点击时翻转答案 |

`goNext` 里面再去 `setCurrentIndex`——**点 → 函数 → set → 重画**，这就是闭环。

### 5.9 对照本题：两行 state 各自管什么

打开 [App.jsx](src/App.jsx)：

```jsx
const [currentIndex, setCurrentIndex] = useState(0);
const [showAnswer, setShowAnswer] = useState(false);
```

```text
currentIndex 影响：
  · cards[currentIndex] → 哪一题
  · percent、灰条宽度、「n of total」
  · Previous / Next 能不能点

showAnswer 影响：
  · 卡片里显示 question 还是 answer
  · 中间按钮是 Show Answer 还是 Hide Answer
```

### 5.10 迷你练习（脑子里走一遍）

假设现在 `currentIndex === 0`，`showAnswer === false`。

1. 点 **Show Answer** → `toggleAnswer` → `setShowAnswer(true)` → 卡片变答案，按钮变 Hide。  
2. 再点 **Next** → `setCurrentIndex(1)` 且 `setShowAnswer(false)` → 第 2 题的**问题**，进度约 40%。  
3. 若第 2 步忘了 `setShowAnswer(false)` → 会直接看到第 2 题的**答案**（坑，见 §10）。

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

1. 为什么 `let x = 0; x = 1` 改页面没用，而 `setX(1)` 有用？  
2. `const [a, setA] = useState(0)` 里，`0`、`a`、`setA` 各是什么？  
3. `onClick={goNext}` 和 `onClick={goNext()}` 差在哪？  
4. 本题为什么要两个 `useState`，而不是一个？`percent` 为什么不用 `useState`？  
5. 用自己的话讲一遍：点 Next 之后，从 `setCurrentIndex` 到屏幕变化，中间发生了什么？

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
