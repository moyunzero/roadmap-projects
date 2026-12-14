# 21 · Quiz App — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 beginner 段结束之后，本题进入 **intermediate**：用 **Vue 3** 做「阶段更多」的测验 App（和 [15 Flash Cards](../../beginner/15-flash-cards/NOTES.md) 的 React `useState` 对照着看更香）。
>
> **怎么用**：一边打开 [src/App.vue](src/App.vue)、[src/questions.js](src/questions.js)、[src/style.css](src/style.css)，一边对照。运行：`npm install` → `npm run dev`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新 API 写法对齐硬锁：**先官方文档体，再本题对照**（见规则 `roadmap-notes-zero-basis`；范例 15 NOTES §5）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [是什么：Vue 3 与 `<script setup>`](#4-是什么vue-3-与-script-setup)
5. [核心：`ref`（先官方，再对照本题）](#5-核心ref先官方再对照本题)
6. [核心：`computed`（先官方，再对照本题）](#6-核心computed先官方再对照本题)
7. [阶段状态机：intro → question → results](#7-阶段状态机intro--question--results)
8. [选题、锁定、红绿反馈](#8-选题锁定红绿反馈)
9. [题库数据](#9-题库数据)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做浏览器 **选择题测验**：

1. 先看说明，点 **Start**  
2. 一题一题选；选完立刻 **绿/红**，并标出正确答案  
3. 答对加分；全部结束后看 **总分 + 逐题回顾**  
4. 可以 **再玩一次**

官方目标：练用前端框架管 **较复杂的状态**。本作品集用 **Vue 3 + Vite**（未做可选的每题 1 分钟计时）。

和 15 比：15 是「一张卡翻面 + 换题」；本题多了 **阶段**（介绍 / 答题 / 结果）和 **对错反馈、计分、回顾**。

---

## 2. 成品长什么样

官方无单独 mockup。本页三块界面（同一时刻只显示一块）：

```text
[ intro ]
  标题 + 说明 + [Start]

[ question ]  ← 答题卡
  第 n / 总数 · 得分
  题干
  [选项按钮…]     ← 锁定后：正解绿 / 选错红
  [下一题] 或 [查看结果]  ← 仅锁定后出现

[ results ]
  最终得分 score / total
  逐题：你的答案 · 对错 ·（错则正解）
  [再玩一次]
```

---

## 3. 文件从哪开始读

```text
21-quiz-app/
├── index.html
├── package.json
├── vite.config.js
├── README.md / NOTES.md
└── src/
    ├── main.js          ← 挂载 App
    ├── App.vue          ← 几乎全部逻辑（本题核心）
    ├── questions.js     ← 题库
    └── style.css
```

**双击 html 不够**：必须 `npm run dev`（和 15 一样）。

---

## 4. 是什么：Vue 3 与 `<script setup>`

### 是什么：Vue

**Vue** 是一个前端框架：你改「数据」，它帮你更新「画面」。  
生活类比：冰箱贴便签（数据）改了，电子门牌（界面）自动跟着变。

### 是什么：单文件组件 `.vue`

一个 `.vue` 文件通常三块：

- `<script setup>`：逻辑（状态、函数）  
- `<template>`：HTML 结构  
- （可选）`<style>`：样式；本题样式在独立的 `style.css`

`<script setup>`：**是什么**：Vue 3 推荐的写法——里面声明的变量/函数，模板里可以直接用，少写很多样板代码。

本题 `App.vue` 就是一个大组件扛完整测验（入门够用；以后可再拆子组件）。

---

## 5. 核心：`ref`（先官方，再对照本题）

> 结构对齐 Vue 官方文档：[`ref()`](https://cn.vuejs.org/api/reactivity-core.html#ref)

### 5.1 概述

**是什么**：`ref` 创建一个 **响应式的盒子**，盒子里装着你的值。  
值变了，用到这个值的模板会自动更新。

生活类比：墙上的数字翻牌器——你不能只在小本本上改数字指望墙跟着变；要去拧翻牌器（改 `ref`），观众席（界面）才看得到。

它解决什么问题：普通 `let score = 0; score++`，Vue **不知道**你改了，屏幕不更新。

```js
import { ref } from 'vue'
```

---

### 5.2 Reference

**调用签名：**

```js
const count = ref(0)
```

| | 说明 |
| --- | --- |
| 参数 | 初始值（任意类型：数字、字符串、布尔、`null`、数组…） |
| 返回值 | 一个 **ref 对象**，真实值在 `.value` 里 |

**读 / 写（在 script 里）：**

```js
console.log(count.value) // 读
count.value = 1          // 写
count.value++            // 改
```

**在 template 里：** 自动解包，写 `{{ count }}`，**不要**写 `count.value`。

---

### 5.3 Caveats / 注意

- **注意**：script 里忘了 `.value` → 改的是整个 ref 对象引用或读到对象，逻辑会 silently 错。  
- **注意**：模板里却写了 `.value` → 有时反而出问题；模板交给 Vue 解包。  
- **建议**：名字用业务含义：`phase`、`score`、`locked`，不要全叫 `data1`。

---

### 5.4 Usage · 与业务无关的最小例子

```vue
<script setup>
import { ref } from 'vue'
const n = ref(0)
const bump = () => {
  n.value += 1
}
</script>

<template>
  <p>{{ n }}</p>
  <button type="button" @click="bump">+1</button>
</template>
```

---

### 5.5 本题对照

| 官方概念 | 本项目 `App.vue` |
| --- | --- |
| 阶段 | `phase = ref('intro')` |
| 题号 | `currentIndex = ref(0)` |
| 得分 | `score = ref(0)` |
| 当前所选 | `selectedIndex = ref(null)` |
| 是否锁定 | `locked = ref(false)` |
| 回顾列表 | `answers = ref([])` |

改 `phase.value = 'question'` → 模板 `v-if` 切换到答题卡。

---

## 6. 核心：`computed`（先官方，再对照本题）

> 结构对齐 Vue 官方文档：[`computed()`](https://cn.vuejs.org/api/reactivity-core.html#computed)

### 6.1 概述

**是什么**：根据 **已有的响应式数据** 算出来的值；依赖变了，它自动重算。  
你一般 **只读** 它，不直接赋值。

生活类比：购物车里有单价和数量（`ref`）；「小计 = 单价 × 数量」贴在收据上——单价一改，小计自己变。小计不该手写死，否则容易和真数据不一致。

---

### 6.2 Reference

```js
import { computed } from 'vue'

const double = computed(() => count.value * 2)
```

| | 说明 |
| --- | --- |
| 参数 | 一个 **getter 函数**，返回计算结果 |
| 返回值 | 计算属性 ref；script 里用 `double.value`，模板里用 `double` |

---

### 6.3 Caveats / 注意

- **注意**：不要把「会随 index 变的当前题」做成 **只赋值一次的 `ref(questions[0])`**——index 变了题不会变。用 `computed`。  
- **注意**：在 computed 的 getter 里 **改别的状态**（有副作用）→ 难查的 bug；计算只负责「算」。  
- **建议**：纯派生（当前题、是否最后一题）优先 `computed`。

---

### 6.4 Usage · 最小例子

```js
const firstName = ref('Ada')
const lastName = ref('Lovelace')
const fullName = computed(
  () => `${firstName.value} ${lastName.value}`,
)
```

---

### 6.5 本题对照

```js
const currentQuestion = computed(() => questions[currentIndex.value])
const isLastQuestion = computed(
  () => currentIndex.value === questions.length - 1,
)
```

| 派生值 | 依赖 | 用途 |
| --- | --- | --- |
| `currentQuestion` | `currentIndex` + 题库 | 题干、选项、`correctIndex` |
| `isLastQuestion` | `currentIndex` | 按钮文案「下一题」vs「查看结果」 |

---

## 7. 阶段状态机：intro → question → results

```text
intro --Start--> question --答完最后一题--> results
  ^                                            |
  +------------- 再玩一次 restart --------------+
```

| 函数 | 做什么 |
| --- | --- |
| `startQuiz` | `phase = 'question'` |
| `goNext` | 还有题：`currentIndex++`，清空 `selectedIndex`/`locked`；否则 `phase = 'results'` |
| `restart` | 所有状态恢复初始，`phase = 'intro'` |

模板用 `v-if` / `v-else-if` 三块互斥，保证同一时间只显示一屏。

**注意**：换题时若不重置 `locked`，下一题会一开始就不能点。

---

## 8. 选题、锁定、红绿反馈

### `selectOption(index)` 顺序

1. 若已 `locked` → `return`（防连点、防重复加分）  
2. 记下 `selectedIndex`，`locked = true`  
3. 对了 → `score++`  
4. `answers.push({…})` 留下结束页素材  

### `optionClass(index)`

| 条件 | class |
| --- | --- |
| 未锁定 | `''` |
| 锁定且是正解 | `is-correct`（绿） |
| 锁定且是你选的错项 | `is-wrong`（红） |

官方要求：错的时候也要标出正解 → 所以锁定后 **正解永远绿**。

选项按钮：`:disabled="locked"`，键盘与鼠标都不能再改。

---

## 9. 题库数据

[src/questions.js](src/questions.js)：`export default [ … ]`

每题形状：

```js
{
  id: 1,
  question: '…',
  options: ['A', 'B', 'C', 'D'],
  correctIndex: 1, // 从 0 起
}
```

App 里：`import questions from './questions'`（default 导出，无花括号）。

本题约 20 道常识题；换题库只需改这个文件。

---

## 10. 踩坑合集

### 坑 1：script 里改 ref 忘了 `.value`

- **现象**：点了没反应 / phase 不变。  
- **原因**：改错了层次。  
- **改法**：`phase.value = 'question'`。

### 坑 2：`currentQuestion` 用一次性 ref

- **现象**：第二题还是第一题文案。  
- **原因**：没有依赖 `currentIndex`。  
- **改法**：`computed(() => questions[currentIndex.value])`。

### 坑 3：`@click=startQuiz` 少引号

- **现象**：Start 点了没反应或编译告警。  
- **原因**：Vue 模板属性值应加引号。  
- **改法**：`@click="startQuiz"`。

### 坑 4：换题不清 `locked`

- **现象**：下一题按钮全 disabled 或还带着红绿。  
- **原因**：`goNext` 漏重置。  
- **改法**：`selectedIndex = null`，`locked = false`。

### 坑 5：`answers` 只 push 一个数字

- **现象**：结果页没法显示题干和选项文案。  
- **原因**：信息不够。  
- **改法**：push 对象（含 `question`、`options`、`isCorrect` 等）。

### 坑 6：双击 html 当 React/Vue 页

- **现象**：白屏。  
- **原因**：要走 Vite。  
- **改法**：`npm run dev`。

---

## 11. 读完自检

### 关于 `ref` / `computed`（请务必能答）

1. 为什么普通变量改了界面不更新？`ref` 在 script / template 里读写有何不同？  
2. 什么时候用 `computed` 而不是再开一个 `ref` 手同步？  
3. 本题为什么 `currentQuestion` 必须是 computed？

### 关于本题功能

4. `phase` 有哪几个值？谁负责切换？  
5. 选错时为什么正解也会变绿？`locked` 防止什么？  
6. `goNext` 与 `restart` 各重置了什么？

### 做完对照

- [ ] 能默画 intro → question → results  
- [ ] 能独立写一个 `ref` + 按钮改值的最小例子  
- [ ] 能说明本题与 15 React `useState` 的相似点（都是「改数据 → 重画」）  

---

## 12. 参考资料

- [Vue: `ref`](https://cn.vuejs.org/api/reactivity-core.html#ref)
- [Vue: `computed`](https://cn.vuejs.org/api/reactivity-core.html#computed)
- [Vue: `<script setup>`](https://cn.vuejs.org/api/sfc-script-setup.html)
- [Vite 指南](https://cn.vitejs.dev/guide/)
- 15 NOTES §5：`useState`（React 对照）
- 官方题面：<https://roadmap.sh/projects/quiz-app>
