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
4. [是什么：React 和 useState](#4-是什么react-和-usestate)
5. [数据：预置 cards 数组](#5-数据预置-cards-数组)
6. [核心：三块状态怎么联动](#6-核心三块状态怎么联动)
7. [进度条：百分比跟着灰条走](#7-进度条百分比跟着灰条走)
8. [CSS：面板与按钮](#8-css面板与按钮)
9. [踩坑合集](#9-踩坑合集)
10. [读完自检](#10-读完自检)
11. [参考资料](#11-参考资料)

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

## 4. 是什么：React 和 `useState`

### 是什么：React

一种写界面的库：你用 **JSX**（长得像 HTML 的 JavaScript）描述「现在该长什么样」，用 **state** 记住会变的数据。state 一变，React 重新根据你的描述更新页面。

### 是什么：`useState`

「给组件一个会变的小盒子」。

```jsx
const [currentIndex, setCurrentIndex] = useState(0);
```

| 名字 | 干什么 |
| --- | --- |
| `currentIndex` | 现在的值（第几张，从 0 起） |
| `setCurrentIndex(...)` | **改**这个值 → 触发重新渲染 |
| `useState(0)` | 初始值是 0 |

**注意**：不要写 `currentIndex = 1` 这种直接赋值，界面不会按你想的更新；一定要用 `setCurrentIndex(1)`。

本题还有第二个盒子：

```jsx
const [showAnswer, setShowAnswer] = useState(false);
```

`false` = 显示问题；`true` = 显示答案。

### 是什么：JSX 里的 `{ }`

花括号里写 JavaScript。例如：

```jsx
{showAnswer ? card.answer : card.question}
```

人话：若正在看答案，就渲染 `answer`，否则渲染 `question`。

按钮文案同理：

```jsx
{showAnswer ? "Hide Answer" : "Show Answer"}
```

---

## 5. 数据：预置 `cards` 数组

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

## 6. 核心：三块状态怎么联动

### 进度数字

```js
const percent = Math.round(((currentIndex + 1) / total) * 100);
```

第 1 张（index `0`）→ `(0+1)/5 → 20%`；第 5 张 → `100%`。  
和 mockup「`5 of 20` → `25%`」同一公式：`序号 / 总数`。

### 上一张 / 下一张

```js
function goPrev() {
  if (currentIndex === 0) return;
  setCurrentIndex(currentIndex - 1);
  setShowAnswer(false); // 换题时回到问题面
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

### 翻转答案

```js
function toggleAnswer() {
  setShowAnswer(!showAnswer);
}
```

---

## 7. 进度条：百分比跟着灰条走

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

## 8. CSS：面板与按钮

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

## 9. 踩坑合集

### 坑 1：Vite 脚手架盖掉题面 README

- **现象**：`README.md` 变成 React + Vite 模板说明。  
- **原因**：在非空目录选 Ignore files and continue 时覆盖了同名文件。  
- **改法**：从 git / 备份恢复作品集 README；脚手架后检查题面还在。

### 坑 2：百分比浮在进度条上方

- **现象**：和 mockup 不平行。  
- **原因**：`position: absolute` + 负 `margin-top`。  
- **改法**：灰条和 `%` 做 flex 同行（`.progress-side`）。

### 坑 3：100% 时和 `5 of 5` 叠字

- **现象**：最后一张看不清。  
- **原因**：`width: 100%` 的灰条占满，百分比被挤到计数上。  
- **改法**：`.progress-fill { max-width: calc(100% - 3.5rem); }`。

### 坑 4：换题后还停在答案

- **现象**：点 Next 直接看到下一题的答案。  
- **原因**：只改了 `currentIndex`，没改 `showAnswer`。  
- **改法**：`goPrev` / `goNext` 里 `setShowAnswer(false)`。

### 坑 5：双击 html 打不开 React 页

- **现象**：空白或模块错误。  
- **原因**：需要 Vite 处理 JSX / 依赖。  
- **改法**：`npm run dev`。

---

## 10. 读完自检

你应该能回答：

1. `useState` 返回的两个东西各干什么？为什么不能直接 `currentIndex = 1`？  
2. 为什么切卡要 `setShowAnswer(false)`？  
3. 进度百分比公式是什么？和 `n of total` 怎么对应？  
4. 为什么百分比要和灰条放在同一个 flex 行里？  
5. `max-width: calc(100% - 3.5rem)` 解决了什么重叠问题？

做完对照：

- [ ] Show / Hide、Prev / Next 行为正确  
- [ ] 百分比与灰条同行并随进度移动；100% 不与 `n of total` 重叠  
- [ ] 用的是 React + 预置 `cards`；`npm run dev` 可跑  
- [ ] console 无报错  

---

## 11. 参考资料

- [React: Quick Start](https://react.dev/learn)
- [React: `useState`](https://react.dev/reference/react/useState)
- [Vite: Getting Started](https://vite.dev/guide/)
- [MDN: ARIA progressbar](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role)

相关前作：[14 · npm / Vite](../14-age-calculator/NOTES.md) · [10 · 状态切换思维（原生）](../10-simple-tabs/NOTES.md) · [13 · 互斥与 class](../13-accordion/NOTES.md)
