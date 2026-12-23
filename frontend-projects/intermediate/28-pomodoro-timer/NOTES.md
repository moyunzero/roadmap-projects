# 28 · Pomodoro Timer — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [27 Temperature Converter](../27-temperature-converter/NOTES.md) 是原生表单；本题回到框架，用 **React** 做会自己走秒的番茄钟。React / JSX / `useState` 若还不熟，请先读 [15 Flash Cards NOTES §4–§5](../../beginner/15-flash-cards/NOTES.md)。
>
> **怎么用**：一边打开 [src/App.jsx](src/App.jsx)、[src/App.css](src/App.css)、[src/index.css](src/index.css)、[index.html](index.html)，一边对照。  
> **不要双击** `index.html`。在本目录执行：`npm install` → `npm run dev`，再用浏览器打开终端里给出的地址（常见是 `http://localhost:5173/`）。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 本题第一次重点引入的 API：`useEffect`、`useRef`、用时间戳算剩余时间、`AudioContext`。写法对齐硬锁：**先官方文档体，再本题对照**。官方没有提供 mockup 图；界面可对照 [time.fyi](https://time.fyi/pomodoro) 和 [Pomofocus](https://pomofocus.io/)，不必像素级抄。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读 / 怎么跑](#3-文件从哪开始读--怎么跑)
4. [复习：React 与 `useState`](#4-复习react-与-usestate)
5. [核心：`useEffect`](#5-核心useeffect)
6. [核心：`useRef`](#6-核心useref)
7. [核心：不要每秒减 1，要用时间戳](#7-核心不要每秒减-1要用时间戳)
8. [核心：`AudioContext` 提示音](#8-核心audiocontext-提示音)
9. [阶段状态机：Work / Short Break / Long Break](#9-阶段状态机work--short-break--long-break)
10. [设置时长：草稿、保存、暂停中改默认值](#10-设置时长草稿保存暂停中改默认值)
11. [HTML / CSS 逐块拆解](#11-html--css-逐块拆解)
12. [脚本流程拆解](#12-脚本流程拆解)
13. [踩坑合集](#13-踩坑合集)
14. [读完自检](#14-读完自检)
15. [参考资料](#15-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个 **番茄钟**（Pomodoro Timer）。

番茄工作法的意思很朴素：

1. 先专心工作一段时间（默认 **25 分钟**）  
2. 响一声，换成短休息（默认 **5 分钟**）  
3. 再工作、再短休息……  
4. 每完成 **4 轮工作**，换成更长的休息（默认 **15 分钟**）

你要让页面做到：

- 能 **开始 / 暂停 / 继续**。官方英文写的是 start / stop / resume。本作品集把 stop 做成 **Pause**：停住但记住还剩多少时间，而不是把整段清零。  
- 能改 25 / 5 / 15 这三项默认时长。  
- 屏幕上能看出当前是 **Work**、**Short Break** 还是 **Long Break**。  
- 能看到已经完成了几轮工作。  
- 一段结束要响一声。  
- 电脑和手机都能用；键盘也能点到按钮，读屏能知道剩余时间和当前阶段。

和 27 比：27 是「点一下，算出一个结果」；本题是「时间在走，界面跟着变」。和 15 比：15 已经会用 `useState` 记住「第几张卡」；本题还要处理 **浏览器自己的闹钟**（`setInterval`）和 **喇叭**（Web Audio），这些东西 React 管不到，所以要新学 `useEffect` 和 `useRef`。

---

## 2. 成品长什么样

官方没有 `mockup.png`。本作品集做成一张「书桌计时器」：

```text
                 POMODORO
               Desk timer

                 [ Work ]          ← 当前阶段，圆角小标签

              ╭───────────╮
              │           │
              │   25:00   │        ← 大圆盘，中间是剩余时间
              │           │
              ╰───────────╯

                [ Start ]          ← 走秒后变成 Pause；暂停后变成 Resume

            Work sessions: 0

     Durations (minutes)
     Work    Short Break    Long Break
     [25]       [5]           [15]
          [ Save durations ]
```

| 操作 | 你看到什么 |
| --- | --- |
| 打开页面 | Work、`25:00`、Start、三个输入框 `25 / 5 / 15` |
| 点 Start | 数字开始减少；按钮变 Pause；三个输入框和 Save 变灰，点不了 |
| 点 Pause | 数字停住；按钮变 Resume |
| 点 Resume | 从停下的剩余时间继续减 |
| 把 Work 改成 `1` 再 Save（此时还停在完整的 25:00） | 圆盘立刻变成 `01:00` |
| 工作倒计时走到 `00:00` | 响一声；阶段变成 Short Break；`Work sessions` 加 1；下一阶段停在满时长，等你再点 Start |
| 短休息结束 | 阶段回到 Work，轮数不变 |
| 第 4、8、12… 轮工作结束 | 进入 Long Break，圆盘边框变成蓝色 |
| 短休息进行中 | 圆盘边框变成绿色 |

圆盘三种样子：

```text
Work          Short Break       Long Break
红边圆盘       绿边圆盘           蓝边圆盘
.dial         .dial-short       .dial-long
```

---

## 3. 文件从哪开始读 / 怎么跑

```text
28-pomodoro-timer/
├── index.html          ← 页面标题、字体、#root
├── package.json
├── src/
│   ├── main.jsx        ← 把 <App /> 挂到 #root
│   ├── App.jsx         ← 状态、倒计时、阶段、提示音、界面（本题核心）
│   ├── App.css         ← 圆盘、按钮、设置区
│   └── index.css       ← 纸色背景和颜色变量
├── README.md
└── NOTES.md
```

**怎么跑**：

```bash
cd frontend-projects/intermediate/28-pomodoro-timer
npm install
npm run dev
```

**复习**：npm / Vite / 不要提交 `node_modules` → 见 [14 NOTES](../../beginner/14-age-calculator/NOTES.md) 和 [15 NOTES](../../beginner/15-flash-cards/NOTES.md)。

`src/main.jsx` 外面套了一层 `<StrictMode>`。这是 React 开发时的「体检模式」：开发环境里会故意把组件函数多跑一遍、把 Effect 的安装/清理多走一轮，用来抓「少写了清理」这类 bug。上线后的正式包不会这样重复。看到开发时 Effect 好像跑了两次，先别慌，先检查有没有 `return () => clearInterval(id)`。

---

## 4. 复习：React 与 `useState`

若下面这些词已经陌生，请先读 15 NOTES，这里只做本题对照。

| 词 | 白话 |
| --- | --- |
| 组件 | 一个会返回界面的函数。本题几乎全在 `function App()` 里 |
| JSX | 在 JS 文件里写的、长得像 HTML 的标签。`class` 要写成 `className` |
| state | 组件要记住、而且一变屏幕就要重画的数据 |
| `useState` | 创建一份 state，返回 `[当前值, 修改函数]` |

本题用了 6 份 state：

```jsx
const [settings, setSettings] = useState(DEFAULT_SETTINGS)
const [draft, setDraft] = useState(DEFAULT_SETTINGS)
const [mode, setMode] = useState('work')
const [remainingMs, setRemainingMs] = useState(minutesToMs(DEFAULT_SETTINGS.work))
const [isRunning, setIsRunning] = useState(false)
const [completedWork, setCompletedWork] = useState(0)
```

| 名字 | 记住什么 | 屏幕上对应什么 |
| --- | --- | --- |
| `settings` | 已经保存的 25 / 5 / 15 | Save 之后真正生效的时长 |
| `draft` | 输入框里正在改、还没保存的字 | 三个 number 输入框 |
| `mode` | `'work'` / `'short'` / `'long'` | 上面的 Work 标签、圆盘颜色 |
| `remainingMs` | 还剩多少毫秒 | 中间的 `25:00` |
| `isRunning` | 现在是不是在走秒 | Start / Pause / Resume，以及输入框能不能改 |
| `completedWork` | 完成了几轮工作 | `Work sessions: 0` |

**注意**：`useState` 只能写在组件函数顶层，不能写进 `if`。改值必须用 `setXxx`，不能 `remainingMs = 0`。`set` 之后，**同一函数里马上再读**，常常还是旧值。完整说明书见 15 NOTES §5。

能当场算出来的，就不必再存一份 state。本题的按钮文字就是算出来的：

```jsx
const fullDuration = durationFor(mode, settings)
const buttonText = isRunning
  ? 'Pause'
  : remainingMs === fullDuration
    ? 'Start'
    : 'Resume'
```

---

## 5. 核心：`useEffect`

> 结构对齐官方文档 [react.dev → useEffect](https://react.dev/reference/react/useEffect) 与 [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)：  
> **概述 → Reference → Caveats → Usage（与本题无关的最小例子）→ 本题对照**。

### 5.1 概述

React 组件每次渲染，都应该像数学公式：同样的 state，画出同样的界面。但有些事情 **不是在算界面**，而是在跟 React 外面的世界打交道，例如：

- 跟服务器保持连接  
- 听窗口大小变化  
- **向浏览器要一个闹钟**：每隔一会儿叫你一次  

这些叫 **副作用（side effect）**。它们不能随手写在组件函数身体里——因为组件函数可能被 React 反复调用。`useEffect` 的意思是：

> 等这次界面画完之后，请帮我跟外面的系统同步一下。如果不再需要，请按我给的清理函数收尾。

生活类比：你把房间布置好（渲染），再去打开闹钟（Effect）；离开房间时把闹钟关掉（cleanup）。

### 5.2 Reference · 调用签名

```js
useEffect(setup, dependencies?)
```

| 参数 | 意思 |
| --- | --- |
| `setup` | 画完之后要执行的函数。它可以 `return` 另一个函数，那个函数叫 **cleanup（清理）** |
| `dependencies` | 可选。一个数组，列出 setup 里用到的、会变的值。React 用 `Object.is` 比较每一项：没变就不重跑 |

返回值：`undefined`。不要写 `const x = useEffect(...)` 指望拿到什么。

依赖数组三种写法，差别很大：

| 写法 | 什么时候跑 setup |
| --- | --- |
| 不传第二个参数 `useEffect(setup)` | **每一次**渲染之后都跑 |
| 传空数组 `useEffect(setup, [])` | 组件第一次出现在页面上时跑；卸掉时跑 cleanup |
| 传 `[a, b]` | 第一次会跑；之后只有 `a` 或 `b` 变了才再跑。重跑前会先用**旧值**跑 cleanup |

官方还规定了一次更新的顺序：

```text
依赖变了
  → 先 cleanup（清掉上一轮的闹钟/连接）
  → 再 setup（按新值重新接上）
组件从页面上消失
  → 再 cleanup 最后一次
```

### 5.3 Caveats（注意）

1. **Hook 只能写在组件顶层**，不能放进 `if` / 循环。要「有条件才开闹钟」，把条件写在 setup **里面**，不要包住整个 `useEffect`。  
2. **若你并不是在跟外部系统同步，多半不需要 Effect。** 只是「A 变了顺便改 B」时，优先在事件函数里一起 `set`，或直接在渲染时算出来。  
3. **开发环境的 Strict Mode** 会在真正 setup 之前，多做一轮 setup → cleanup → setup。清理函数必须能把 setup 做的事撤掉，否则你会看到两个闹钟同时走。  
4. 依赖里如果放了「每次渲染都新建的函数/对象」，Effect 可能跑得太勤。  
5. Effect 只在浏览器里跑，服务器渲染阶段不会跑。

### 5.4 Usage · 最小完整例子（与番茄钟无关）

下面这个计数器每秒加 1。重点不是计数，而是：**开闹钟** 和 **关闹钟** 必须成对出现。

```jsx
import { useEffect, useState } from 'react'

function TickingCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCount((current) => current + 1)
    }, 1000)

    return () => clearInterval(id)
  }, [])

  return <p>{count}</p>
}
```

逐步看：

1. 组件出现在页面上 → React 跑 setup → 浏览器开始每秒调用一次回调。  
2. 组件离开页面 → React 跑 cleanup → `clearInterval(id)`，闹钟停。  
3. 依赖是 `[]`，所以中途重渲染不会反复开关闹钟。

如果忘了 `return () => clearInterval(id)`：页面上看似还能用，但你每进出一次，旧闹钟还在后台加 1，数字会越走越快。

### 5.5 本题对照

本题有 **两个** Effect。

**第一个：只有正在走秒时，才向浏览器要闹钟。**

```jsx
useEffect(() => {
  if (!isRunning) return undefined

  const id = setInterval(() => {
    if (!endAtRef.current) return

    const next = Math.max(0, endAtRef.current - Date.now())
    setRemainingMs(next)

    if (next === 0) {
      endAtRef.current = 0
      setIsRunning(false)
      playChime()
    }
  }, 250)

  return () => clearInterval(id)
}, [isRunning])
```

| 官方概念 | 本题 |
| --- | --- |
| 外部系统 | 浏览器的 `setInterval` 闹钟 |
| setup | `isRunning` 为 true 时创建闹钟 |
| cleanup | `clearInterval(id)` |
| 依赖 | `[isRunning]`：只有开始/暂停/结束导致 `isRunning` 变化时，才重开或关掉闹钟 |
| 条件写在哪 | 写在 setup 里面：`if (!isRunning) return undefined`。没有把 `useEffect` 包进 `if` |

`isRunning` 从 `false` 变 `true`（你点了 Start / Resume）→ setup 开闹钟。  
`isRunning` 从 `true` 变 `false`（你点了 Pause，或倒计时到 0）→ 先 cleanup 关闹钟，再跑新的 setup；新 setup 看到 `!isRunning`，直接返回，不再开闹钟。

**第二个：倒计时到 0 且已经停住时，切换到下一阶段。**

```jsx
useEffect(() => {
  if (isRunning || remainingMs !== 0) return

  if (mode === 'work') {
    const nextCount = completedWork + 1
    setCompletedWork(nextCount)
    const nextMode = nextCount % 4 === 0 ? 'long' : 'short'
    setMode(nextMode)
    setRemainingMs(durationFor(nextMode, settings))
    return
  }

  setMode('work')
  setRemainingMs(durationFor('work', settings))
}, [remainingMs, isRunning, mode, completedWork, settings])
```

这个 Effect **没有**返回 cleanup，因为它没有向浏览器要长期资源，只是在改 React 自己的 state。官方也说：如果只是根据现有 state 再设另一份 state，要想一想能不能不用 Effect。本题把它写成 Effect，是因为「到 0」这件事发生在闹钟回调里，等界面已经变成 `remainingMs === 0` 之后，再统一切阶段，读起来是一条流水线。打开页面时 `remainingMs` 是完整的 25 分钟，不是 0，所以不会一进来就跳过 Work。

**注意**：在本目录执行 `npm run lint` 时，新版 `eslint-plugin-react-hooks` 可能报两件事：

1. 第二个 Effect 里直接 `setCompletedWork` / `setMode` / `setRemainingMs` → 规则 `set-state-in-effect`（不建议在 Effect 身体里同步改 state）。  
2. 第一个 Effect 调用了 `playChime`，但依赖数组只有 `[isRunning]` → `exhaustive-deps` 警告。

页面功能可以正常跑。若你以后想让 lint 变干净，更贴近官方建议的改法是：把「到 0 之后切阶段」放进闹钟回调（或 Start 那一类事件之后的计算）里，而不是再开一个专门改 state 的 Effect。本题整理时保持你已经跑通的写法。

---

## 6. 核心：`useRef`

> 结构对齐官方文档 [react.dev → useRef](https://react.dev/reference/react/useRef)：  
> **概述 → Reference → Caveats → Usage → 本题对照**。

### 6.1 概述

组件每次重渲染，函数里的普通变量都会重新来过：

```js
function App() {
  let n = 0
  n = n + 1
  // 下次渲染，n 又从 0 开始
}
```

`useState` 能跨渲染记住数据，但 **一改就会让屏幕重画**。  
有些数据需要跨渲染记住，可是 **变了也不该重画**，例如：

- 闹钟的编号  
- 「这一段应该在几点几分结束」这种内部记号  
- 已经创建好的音频上下文  

这种数据放进 **ref**。

### 6.2 Reference · 调用签名

```js
const ref = useRef(initialValue)
```

| | 意思 |
| --- | --- |
| 参数 `initialValue` | 第一次渲染时，放进盒子里的初始值。之后再渲染会忽略这个参数 |
| 返回值 | 一个对象，形状固定为 `{ current: ... }` |
| 之后再渲染 | `useRef` 返回 **同一个对象**，所以你改 `ref.current`，下次还能读到 |

要改里面的值，必须写 `ref.current = 新值`。没有 `setRef` 这种函数。

### 6.3 Caveats（注意）

1. **改 `ref.current` 不会触发重渲染。** 所以不要把「要显示在屏幕上的数字」只存在 ref 里——屏幕不会更新。  
2. 和 state 不同，ref 是可以原地改的普通对象。  
3. **不要在渲染过程中读写 `ref.current`**（初始化那种「如果是 null 就创建一次」的写法除外）。读写请放在事件函数或 Effect 里。  
4. Strict Mode 下组件函数可能跑两次，但 ref 对象最终仍是一份被留下的。组件函数保持纯粹即可。

state 和 ref 怎么选：

| 问题 | 用谁 |
| --- | --- |
| 这个值要出现在屏幕上吗？ | 要 → `useState` |
| 变了需要 React 重画吗？ | 要 → `useState` |
| 只是给稍后的回调当小本本？ | → `useRef` |

### 6.4 Usage · 最小完整例子（与番茄钟无关）

官方秒表示例的简化版：用 ref 记住闹钟编号，方便 Stop 时关掉。点击次数若只在 `alert` 里用、不显示在页面上，也可以放 ref。

```jsx
import { useRef, useState } from 'react'

function Stopwatch() {
  const [now, setNow] = useState(null)
  const intervalRef = useRef(null)

  function handleStart() {
    setNow(Date.now())
    intervalRef.current = setInterval(() => {
      setNow(Date.now())
    }, 100)
  }

  function handleStop() {
    clearInterval(intervalRef.current)
  }

  return (
    <>
      <button type="button" onClick={handleStart}>Start</button>
      <button type="button" onClick={handleStop}>Stop</button>
      <p>{now}</p>
    </>
  )
}
```

若你把 `{intervalRef.current}` 写进 JSX，点 Start 之后数字 **不会**自己变，因为改 ref 不会重渲染。要显示的时间必须放进 `now` 这份 state。

### 6.5 本题对照

```jsx
const endAtRef = useRef(0)
const audioRef = useRef(null)
```

| 官方概念 | 本题 |
| --- | --- |
| `initialValue` | `endAtRef` 用 `0`；`audioRef` 用 `null` |
| `ref.current` | `endAtRef.current` 存「这一段结束的时刻」；`audioRef.current` 存同一个 `AudioContext` |
| 为何不用 state | 结束时刻每 250ms 都要拿来减，但屏幕只需要显示减完之后的剩余时间；音频对象更不该引起重画 |
| 谁在读写 | Start / Resume 的点击函数写入 `endAtRef`；闹钟 Effect 读取它。创建音频发生在点击 Start 之后，不在渲染期间 |

点 Start 时：

```js
endAtRef.current = Date.now() + remainingMs
setIsRunning(true)
```

意思是：「从现在起，再过 `remainingMs` 毫秒，这一段就结束。」屏幕上的 `25:00` 仍由 `remainingMs` 这份 state 负责显示。

---

## 7. 核心：不要每秒减 1，要用时间戳

> 时间戳部分对齐 [MDN `Date.now()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now)；闹钟部分对齐 [MDN `setInterval`](https://developer.mozilla.org/en-US/docs/Web/API/setInterval) 与 [MDN `clearInterval`](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval)。

### 7.1 概述 · `Date.now()`

`Date.now()` 返回一个整数：从 1970-01-01 00:00:00 UTC 到现在，过了多少 **毫秒**。你不必关心 1970，只要记住：

```js
const start = Date.now()
// ……过一会儿……
const elapsed = Date.now() - start   // 中间过了多少毫秒
```

它像墙上的钟，不依赖「你的函数有没有被准时叫到」。

### 7.2 Reference · `Date.now()`

```js
Date.now()
```

- 参数：无  
- 返回值：毫秒时间戳（整数）  
- 注意：浏览器可能故意降低精度以防追踪；做番茄钟足够用。更精细的测量可用 `performance.now()`，本题不用。

### 7.3 概述 · `setInterval` / `clearInterval`

`setInterval(函数, 间隔毫秒)` 让浏览器 **反复**调用某个函数。它返回一个数字编号。`clearInterval(编号)` 按这个编号把闹钟停掉。

**注意（官方写明）**：两次调用之间的真实间隔 **可能比你写的 delay 更长**。标签页在后台时，浏览器常常把闹钟调得很懒。所以：

```js
// 不稳：每次被叫到就减 1 秒
remaining = remaining - 1000
```

如果后台 5 秒才叫到你一次，你只减了 1 秒，页面上的钟就慢了。

稳妥做法是每次被叫到时，都重新问墙上的钟：

```js
remaining = endAt - Date.now()
```

就算中间漏叫了几次，下一次叫到时，剩余时间仍按真实流逝计算。

### 7.4 Reference · 闹钟

| API | 签名 | 返回 |
| --- | --- | --- |
| `setInterval` | `setInterval(func, delay)` | 闹钟编号 |
| `clearInterval` | `clearInterval(intervalID)` | 无 |

第一次执行发生在 **等待 delay 之后**，不是立刻。本题 `delay` 是 `250` 毫秒：不是为了把剩余时间减 250，只是为了大约每秒刷新 4 次显示，看起来比较跟手。

### 7.5 Usage · 最小完整例子（与番茄钟无关）

煮 10 秒方便面：

```js
const endAt = Date.now() + 10_000

const id = setInterval(() => {
  const left = Math.max(0, endAt - Date.now())
  console.log(left)
  if (left === 0) clearInterval(id)
}, 250)
```

把页面切到后台再切回来，你应看到剩余时间已经按真实时间变少，而不是「少跳了几下所以还剩很多」。

### 7.6 本题对照

```text
点 Start / Resume
        │
        ▼
endAt = 现在 + 还剩的毫秒
        │
        ▼
每 250ms：remaining = max(0, endAt - 现在)
        │
        ▼
remaining 变成 0 → 停表、响铃、进入下一阶段（下一阶段先暂停）
```

对应代码：

```js
endAtRef.current = Date.now() + remainingMs
// ...
const next = Math.max(0, endAtRef.current - Date.now())
setRemainingMs(next)
```

暂停时 **不改** `remainingMs` 的计算方式：闹钟被 cleanup 清掉，数字停在最后一次刷新的值。再点 Resume，重新计算 `endAt = Date.now() + remainingMs`。

显示成 `mm:ss` 的函数：

```js
function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
```

| 写法 | 干什么 |
| --- | --- |
| `Math.ceil(ms / 1000)` | 还剩 100 毫秒时仍显示 `00:01`，避免提前变成 `00:00` 但阶段还没切 |
| `Math.max(0, …)` | 防止出现负数 |
| `padStart(2, '0')` | `5` 显示成 `05`，所以是 `05:09` 而不是 `5:9` |

---

## 8. 核心：`AudioContext` 提示音

> 结构对齐 [MDN `AudioContext`](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext)、[MDN `OscillatorNode`](https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode)、[MDN `createGain`](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/createGain)。

### 8.1 概述

浏览器可以不靠 mp3 文件，直接「合成」一小段声音。你需要：

1. 一个 **音频上下文** `AudioContext`：整条声音流水线的总开关。  
2. 一个 **振荡器** `OscillatorNode`：按某个频率发出纯音，像音叉。  
3. 一个 **音量节点** `GainNode`：控制大声小声，避免突然炸麦。  
4. 接到 `destination`：也就是扬声器。

```text
振荡器 osc  →  音量 gain  →  扬声器 destination
  发出 880Hz      从小到大再收回去
```

浏览器为了防止网页一打开就吵你，常常把新建的 `AudioContext` 放在 `suspended`（暂停）状态。必须在 **用户点过按钮之后** 调用 `resume()`，后面才能出声。这叫「先解锁音频」。

### 8.2 Reference

**创建上下文**

```js
const ctx = new AudioContext()
```

- 参数：无  
- 返回：一个 `AudioContext`  
- **建议**（MDN）：整个页面复用同一个，不要每次响铃都 `new` 一个。

**解锁**

```js
await ctx.resume()
```

- 若 `ctx.state === 'suspended'`，调用后才真正开始走音频时间。  
- 返回 Promise，所以本题写成 `async` 函数。

**振荡器**

```js
const osc = ctx.createOscillator()
osc.type = 'sine'
osc.frequency.setValueAtTime(880, now)
osc.start(now)
osc.stop(now + 0.5)
```

| 写法 | 意思 |
| --- | --- |
| `type = 'sine'` | 正弦波，听起来比较圆 |
| `frequency` 880 | 每秒振动 880 次，比默认的 440Hz 更高、更像提示音 |
| `start` / `stop` | 按音频时钟安排何时开始、何时结束。同一个振荡器只能 start 一次 |

**音量**

```js
const gain = ctx.createGain()
gain.gain.setValueAtTime(0.0001, now)
gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02)
gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)
```

`gain.gain` 是 0～1 附近的音量倍数。先几乎静音，20 毫秒内升到 0.18，再在结束前收回去，听起来像轻轻「叮」一声，而不是「啪」地切断。指数变化不能从真正的 0 开始，所以用 `0.0001`。

### 8.3 Caveats

1. 没有用户手势就创建并立刻播放，很多浏览器会保持静音。本题在 **第一次点 Start** 时 `unlockAudio()`。  
2. 振荡器 `stop` 之后不能再次 `start`，下次响铃要重新 `createOscillator()`。  
3. 页面关掉后，若还握着 AudioContext，可 `close()` 释放；本题页面一直开着，没有做关闭。  
4. 系统静音、浏览器自动播放策略，都会让你「代码没报错但听不见」。先确认电脑没静音，并且是你亲手点的 Start。

### 8.4 Usage · 最小完整例子（与番茄钟无关）

点一下按钮，响 0.2 秒：

```js
const button = document.querySelector('button')
let ctx

button.addEventListener('click', async () => {
  if (!ctx) ctx = new AudioContext()
  if (ctx.state === 'suspended') await ctx.resume()

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + 0.2)
})
```

### 8.5 本题对照

```js
function getAudioContext() {
  if (!audioRef.current) audioRef.current = new AudioContext()
  return audioRef.current
}

async function unlockAudio() {
  const ctx = getAudioContext()
  if (ctx.state === 'suspended') await ctx.resume()
}

function playChime() {
  const ctx = getAudioContext()
  // ... 创建 osc + gain，880Hz，约 0.5 秒
}
```

| 官方概念 | 本题 |
| --- | --- |
| 复用同一个 AudioContext | 放在 `audioRef.current`，没有就创建 |
| 用户手势后 resume | `handlePrimaryClick` 里，Start / Resume 前先 `await unlockAudio()` |
| 振荡器 + 音量 + 扬声器 | `playChime` |
| 何时播放 | 闹钟发现 `next === 0` 时 |

---

## 9. 阶段状态机：Work / Short Break / Long Break

官方没画流程图。本作品集按常见番茄钟：

```text
开局：Work，暂停，25:00，轮数 0

Work 结束
  → 轮数 +1
  → 若 轮数 能被 4 整除 → Long Break
  → 否则 → Short Break
  → 停在下一阶段的满时长，等你点 Start

Short Break 或 Long Break 结束
  → 回到 Work
  → 轮数不清零
  → 同样停住，等你点 Start
```

用数字走一遍（默认时长）：

```text
Work 完成 → 轮数 1 → Short Break
Work 完成 → 轮数 2 → Short Break
Work 完成 → 轮数 3 → Short Break
Work 完成 → 轮数 4 → Long Break
Long Break 完成 → 轮数仍是 4 → Work
Work 完成 → 轮数 5 → Short Break
…
Work 完成 → 轮数 8 → Long Break
```

`nextCount % 4 === 0` 的意思是：除以 4 余数为 0，也就是 4、8、12…

**注意**：长休息结束后 **不会**把 `Work sessions` 清成 0。官方只要求追踪完成了几轮工作，没有要求每 4 轮归零。若你希望显示 `1/4` 这种圈数，那是以后自己加的功能，本题没做。

界面上的英文来自这张表：

```js
const MODE_LABEL = {
  work: 'Work',
  short: 'Short Break',
  long: 'Long Break',
}
```

`durationFor(mode, settings)` 用 `settings[mode]` 取出对应分钟，再 `× 60 × 1000` 变成毫秒。所以 `mode` 必须刚好是 `'work' | 'short' | 'long'` 这三个字符串。

---

## 10. 设置时长：草稿、保存、暂停中改默认值

三个输入框 **没有**直接改 `settings`，而是先改 `draft`。你点 **Save durations** 才提交。这样你可以先改数字、还没想好时，圆盘不会跟着乱跳。

保存时会把数字夹紧到 1～60：

```js
function clampMinutes(value, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.min(60, Math.max(1, Math.round(number)))
}
```

| 你输入 | 结果 |
| --- | --- |
| `25` | 25 |
| `0` 或 `-3` | 变成 1 |
| `99` | 变成 60 |
| 空的或乱码 | 保持原来已保存的值 |

三条规则：

1. **正在走秒**：输入框和 Save 都 `disabled`，改不了。  
2. **停在完整的当前阶段时长**（刚打开，或刚进入下一阶段还没按 Start）：Save 之后，圆盘立刻换成新的当前阶段时长。  
3. **暂停在半中间**（例如 Work 还剩 12:03）：Save 只更新默认值；**当前剩余时间不变**。新时长要等进入 **下一段** 同类阶段才用上。

判断是不是「停在完整时长」：

```js
const idleAtFull = remainingMs === durationFor(mode, settings)
```

若暂停后你点 Save，却发现圆盘突然跳回 25:00，就是这条判断写反了，或暂停时剩余时间被重置了。

---

## 11. HTML / CSS 逐块拆解

### 11.1 `index.html`

```html
<title>Pomodoro Timer</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link
  href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=Fraunces:opsz,wght@9..144,500;9..144,700&display=swap"
  rel="stylesheet"
/>
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```

| 写法 | 干什么 |
| --- | --- |
| `<title>` | 浏览器标签上的名字 |
| `preconnect` | 提前跟字体网站握手，字体来得快一点 |
| Fraunces | 标题和圆盘数字用的衬线字 |
| Figtree | 正文用的无衬线字 |
| `#root` | React 把整个界面塞进这个空盒子 |
| `type="module"` | 让浏览器按模块加载 `main.jsx` |

页面目前 **没有**写 `<link rel="icon" href="/favicon.svg">`。所以浏览器仍可能去要 `/favicon.ico`，开发者工具里看到一条 404。这不影响计时逻辑。

### 11.2 `index.css`：颜色变量和浅色方案

```css
:root {
  color-scheme: light;
  --paper: #f3eadb;
  --ink: #1c1612;
  --muted: #6d5f52;
  --line: #d7c7b2;
  --cinnabar: #b4331a;
  --cinnabar-deep: #8c2614;
  --dial: #fffaf2;
}
```

| 属性 | 干什么 |
| --- | --- |
| `color-scheme: light` | 告诉浏览器：滚动条、数字输入框的上下箭头按浅色画。本题没有深色模式，但这一句仍要写 |
| `--paper` | 页面底色，像旧纸 |
| `--ink` | 正文接近墨黑 |
| `--muted` | 次要文字，比如 Work sessions |
| `--line` | 分割线、输入框边 |
| `--cinnabar` | 朱红，Work 圆盘边和主按钮 |
| `--cinnabar-deep` | 主按钮悬停时更深的红 |
| `--dial` | 圆盘和输入框的浅底 |

`body` 用了两层背景：上面一团从顶部散开的亮光，下面铺 `--paper`。`min-height: 100vh` 让纸色铺满窗口。

### 11.3 圆盘 `.dial`

```css
.dial {
  width: min(16.5rem, 78vw);
  aspect-ratio: 1;
  margin: 0 auto 28px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--dial);
  border: 10px solid var(--cinnabar);
  box-shadow:
    0 18px 40px rgba(28, 22, 18, 0.12),
    inset 0 0 0 1px rgba(255, 255, 255, 0.7);
}
```

| 属性 | 改了页面会怎样 |
| --- | --- |
| `width: min(16.5rem, 78vw)` | 宽不超过 16.5rem，窄屏时不超过窗口的 78%，避免圆盘撑出横滚 |
| `aspect-ratio: 1` | 高跟着宽走，永远是正方形。没有它，只设 width 的话高度由内容决定，圆会塌 |
| `margin: 0 auto 28px` | 左右 auto 让圆盘水平居中；下面留 28px |
| `display: grid` + `place-items: center` | 里面的时间在圆的正中央。`place-items: center` 等于上下、左右都居中 |
| `border-radius: 50%` | 正方形切成正圆。若宽高不是 1:1，会变成椭圆 |
| `border: 10px solid var(--cinnabar)` | 默认 Work 是红边 |
| `box-shadow` 第一层 | 圆盘下方一块软阴影，看起来离开纸面 |
| `box-shadow` 第二层 `inset` | 内侧一圈淡白，像高光 |

```css
.dial-short { border-color: #2f6f4e; }
.dial-long { border-color: #2c4a7c; }
```

JSX 里：

```jsx
<div className={`dial dial-${mode}`}>
```

`mode` 为 `short` 时，类名变成 `dial dial-short`，边框变绿。把 `.dial-short` 删掉，短休息时圆盘仍是红边。

### 11.4 时间数字 `.time`

```css
.time {
  margin: 0;
  font-family: Fraunces, serif;
  font-size: clamp(3.2rem, 14vw, 4.4rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
```

| 属性 | 干什么 |
| --- | --- |
| `clamp(最小, 理想, 最大)` | 字号跟着窗口变，但不会小于 3.2rem、也不会大于 4.4rem |
| `letter-spacing: -0.04em` | 数字稍微收紧 |
| `tabular-nums` | 每个数字一样宽。否则 `1` 比 `0` 窄，秒数跳动时整串字会左右抖 |

### 11.5 主按钮与焦点

```css
.btn-primary {
  min-width: 8.5rem;
  min-height: 48px;
  padding: 0 22px;
  border: 0;
  border-radius: 999px;
  background: var(--cinnabar);
  color: #fffaf2;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}
```

`min-height: 48px` 方便手指点。`:focus-visible` 是键盘 Tab 到按钮时出现的墨色圈；鼠标点击通常不显示这圈。把这圈删掉，键盘用户会不知道焦点在哪。

### 11.6 设置区与 375px

桌面时三个输入框排成一行：

```css
.settings-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
```

`minmax(0, 1fr)` 允许格子比内容更窄，避免长标签把网格撑破。

窄屏改成一列：

```css
@media (max-width: 375px) {
  .settings-grid {
    grid-template-columns: 1fr;
  }
}
```

本题 **没有**用 `order` 或 `row-reverse` 调换按钮位置，所以键盘 Tab 顺序和眼睛看到的顺序一致：Start → Work 输入 → Short Break 输入 → Long Break 输入 → Save。

---

## 12. 脚本流程拆解

把 [src/App.jsx](src/App.jsx) 从头到尾走一遍。

**开页**

1. 六份 state 按默认值出现。  
2. 两个 Effect 都跑：第一个看到 `isRunning === false`，不开闹钟；第二个看到 `remainingMs` 不是 0，不切阶段。  
3. 屏幕：Work、`25:00`、Start。

**点 Start**

1. `unlockAudio()`：必要时创建并唤醒 AudioContext。  
2. `endAtRef.current = Date.now() + remainingMs`。  
3. `setIsRunning(true)` → 重渲染 → 第一个 Effect 开 250ms 闹钟。  
4. 按钮变 Pause，输入框禁用。

**走秒中**

每隔约 250ms：用 `endAt - Date.now()` 更新 `remainingMs`。显示用 `formatTime`。

**点 Pause**

1. `setIsRunning(false)`。  
2. Effect cleanup 清掉闹钟。  
3. `remainingMs` 保持最后一次刷新的值。按钮变 Resume。

**点 Resume**

和 Start 类似，只是 `remainingMs` 已经不是满时长，所以结束时刻 = 现在 + 剩下的那一段。

**一段到 0**

1. 闹钟回调：`setRemainingMs(0)`、`endAtRef.current = 0`、`setIsRunning(false)`、`playChime()`。  
2. 重渲染后，第二个 Effect 看到「已停止且剩余为 0」。  
3. 若刚才是 Work：轮数 +1，进入短休息或长休息。  
4. 若刚才是休息：回到 Work。  
5. 下一阶段停在满时长，按钮回到 Start。

**点 Save durations**

1. `preventDefault`，避免表单刷新页面。  
2. 夹紧三个数字，写入 `settings` 和 `draft`。  
3. 若当前停在满时长，同步改圆盘上的剩余时间。

---

## 13. 踩坑合集

### 坑 1：每秒把剩余时间减 1

- **现象**：把标签页放到后台几分钟再回来，圆盘上的时间几乎没怎么走；或者越走越慢。  
- **原因**：`setInterval` 不保证准时。后台时浏览器可能几秒才叫你一次，你每次只减 1 秒，真实时间已经走了很多。  
- **改法**：保存结束时刻 `endAt`，每次用 `endAt - Date.now()` 重算剩余。闹钟只负责「提醒你刷新显示」。

### 坑 2：开了 `setInterval` 却不清理

- **现象**：点几次 Start / Pause 之后，数字跳得飞快；或已经 Pause 了还在减。开发时 Strict Mode 下更容易发现。  
- **原因**：每次 Effect 重跑都会再开一个闹钟，旧的还在。  
- **改法**：setup 里 `const id = setInterval(...)`，并 `return () => clearInterval(id)`。暂停时让 `isRunning` 变 false，依赖变化会触发 cleanup。

### 坑 3：把 `endAt` 放进 `useState`

- **现象**：也能做出来，但每 250ms 若误把 `endAt` 也 set 一次，会多余重渲染；或者你改了 ref 的思路，却在渲染期间读写。  
- **原因**：结束时刻不需要直接显示；显示的是减完后的剩余毫秒。  
- **改法**：`endAt` 放 `useRef`；剩余毫秒放 `useState`。事件函数和 Effect 里读写 ref，不要在 JSX 里读 `endAtRef.current` 来显示。

### 坑 4：第一次结束没有声音

- **现象**：倒计时到 0，阶段切换了，但没听到叮一声。Console 可能没有红字。  
- **原因**：`AudioContext` 还在 `suspended`。浏览器要求先有用户点击，才能出声。若你一打开页面就自动 Start，也会没声音。  
- **改法**：在 Start 的点击函数里 `await audioCtx.resume()`，并且复用同一个 context。同时检查系统音量。

### 坑 5：暂停之后剩余时间又自己走

- **现象**：点了 Pause，过两秒数字还在变。  
- **原因**：只改了按钮文字，没有把 `isRunning` 设回 false，闹钟 Effect 的 cleanup 没跑。  
- **改法**：Pause 必须 `setIsRunning(false)`。不要只 `clearInterval` 却让 `isRunning` 仍为 true，否则下一次渲染 Effect 又会把闹钟打开。

### 坑 6：工作刚结束，轮数加了 2

- **现象**：完成 1 轮，却看到 `Work sessions: 2`。  
- **原因**：切阶段的 Effect 在 `remainingMs === 0` 时执行；若切到下一阶段后没有把 `remainingMs` 设回新的满时长，这个条件仍成立，Effect 可能再次加一。Strict Mode 下若清理/依赖没想清楚，也更容易看花眼。  
- **改法**：进入下一阶段时立刻 `setRemainingMs(durationFor(nextMode, settings))`。本题代码在 `setMode` 之后做了这件事。打开页面时剩余不是 0，所以不会误触发。

### 坑 7：暂停中保存设置，圆盘跳回满时长

- **现象**：Work 还剩 12 分钟，改完默认时长点 Save，突然变回 25:00。  
- **原因**：保存时无条件 `setRemainingMs(新的满时长)`。  
- **改法**：只有 `remainingMs === durationFor(mode, settings)`（停在完整一段）时才刷新圆盘。半中间暂停只改 `settings`。

### 坑 8：375px 出现横向滚动条

- **现象**：手机宽度下页面能左右拖。  
- **原因**：三个时长输入框仍强制排成一行，总宽超过 375。  
- **改法**：默认三列网格，并在 `@media (max-width: 375px)` 里改成 `grid-template-columns: 1fr`。圆盘用 `min(16.5rem, 78vw)`，不要写死一个比屏幕还宽的像素。

### 坑 9：开发者工具里有 `favicon.ico` 404

- **现象**：Console 出现 `Failed to load resource: 404`，地址是 `/favicon.ico`。计时本身正常。  
- **原因**：浏览器习惯去要这个小图标；本题 `index.html` 没有声明 icon，`public/favicon.svg` 也就没被页面引用。  
- **改法**：在 `index.html` 的 `<head>` 里加上：

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

当前作品集代码还没加这一行。它不影响官方要求的计时、阶段和提示音。

### 坑 10：到 0 之后 leftover 闹钟又响一次或把剩余时间写成负数

- **现象**：偶发再进一次结束逻辑，或显示闪一下。  
- **原因**：`setIsRunning(false)` 之后，已经排队的最后一次间隔回调仍可能跑到。  
- **改法**：结束时立刻 `endAtRef.current = 0`；回调开头 `if (!endAtRef.current) return`。剩余时间再用 `Math.max(0, …)` 夹住。

---

## 14. 读完自检

### 关于 `useEffect`

1. `useEffect(setup, dependencies)` 的 setup 什么时候跑？cleanup 什么时候跑？  
2. 不传依赖、传 `[]`、传 `[isRunning]`，三种写法差别是什么？  
3. 为什么 `useEffect` 不能写在 `if (!isRunning)` 里面，但可以把 `if (!isRunning)` 写在 setup 里面？  
4. 本题第一个 Effect 的外部系统是什么？若删掉 `return () => clearInterval(id)`，Pause 之后可能看到什么？  
5. 开发时 Effect 好像执行了两次，应先检查什么？

### 关于 `useRef`

6. `useRef(0)` 返回的是什么？怎样读取、怎样修改？  
7. 修改 `ref.current` 之后，屏幕为什么不会自动更新？  
8. 本题为什么 `remainingMs` 用 state，而 `endAtRef` 用 ref？  
9. 为什么不要在组件渲染过程中随便改 `endAtRef.current`？

### 关于时间戳与声音

10. 为什么「每次减 1 秒」在后台标签页会不准？正确公式是什么？  
11. `setInterval(..., 250)` 是在每次减 250 毫秒吗？那 250 是干什么的？  
12. `AudioContext` 为什么常常要先 `resume()`？应该在什么时机调用？  
13. 振荡器、音量节点、扬声器的连接顺序是什么？

### 关于本题功能

14. 第 4 轮工作结束后进入哪一阶段？轮数会不会清零？  
15. 暂停在 12:03 时保存新的 Work 时长，圆盘应不应该立刻变成新时长？  
16. 按钮文字什么时候是 Start、Pause、Resume？  
17. `.dial` 为什么要同时写 `aspect-ratio: 1` 和 `border-radius: 50%`？

做完对照：

- [ ] 能独立写出 `useEffect` + `setInterval` + cleanup 的最小例子  
- [ ] 能独立写出 `useRef`，并说清它和 `useState` 的差别  
- [ ] Start / Pause / Resume 后，剩余时间行为正确  
- [ ] 工作结束轮数 +1，并进入 Short Break 或 Long Break  
- [ ] 能改 25 / 5 / 15；走秒中输入框不可用  
- [ ] 阶段结束能听到提示音（先亲手点过 Start）  
- [ ] `npm run dev` 可跑；键盘能 Tab 到 Start 和三个输入框  
- [ ] 能说明：`npm run lint` 若报 `set-state-in-effect`，是因为切阶段写在了第二个 Effect 里；功能仍可用，更干净的写法见 §5.5 注意

---

## 15. 参考资料

- [React：`useEffect`](https://react.dev/reference/react/useEffect)  
- [React：Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)  
- [React：`useRef`](https://react.dev/reference/react/useRef)  
- [React：`<StrictMode>`](https://react.dev/reference/react/StrictMode)  
- [React：`useState`](https://react.dev/reference/react/useState)（15 NOTES §5 已按官方结构讲过）  
- [MDN：`Date.now()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now)  
- [MDN：`setInterval`](https://developer.mozilla.org/en-US/docs/Web/API/setInterval)  
- [MDN：`clearInterval`](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval)  
- [MDN：`AudioContext`](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext)  
- [MDN：`OscillatorNode`](https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode)  
- [MDN：`aria-live`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live)  
- [MDN：`aria-label`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label)  
- [MDN：`aspect-ratio`](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio)  
- [MDN：`place-items`](https://developer.mozilla.org/en-US/docs/Web/CSS/place-items)  
- [MDN：`clamp()`](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)  
- [MDN：`font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)  
- [Vite 指南](https://vite.dev/guide/)  
- 官方题面：<https://roadmap.sh/projects/pomodoro-timer>  
- UI 参考：[time.fyi Pomodoro](https://time.fyi/pomodoro) · [Pomofocus](https://pomofocus.io/)  
- 相关前作：[15 · React / useState](../../beginner/15-flash-cards/NOTES.md) · [27 · 原生表单](../27-temperature-converter/NOTES.md)
