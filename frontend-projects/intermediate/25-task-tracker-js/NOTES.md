# 25 · Task Tracker — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [24 Custom Dropdown](../24-custom-dropdown/NOTES.md) 练的是开/关/选中；本题练 **数组当数据源**：增删改先改 `tasks`，再整表重画。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。可直接双击 `index.html`，或 `npx serve .`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新 API 对齐硬锁：**先官方文档体，再本题对照**（`replaceChildren`、`dataset`、表单 `submit` / `preventDefault`）。  
> `closest` 详见 [24 NOTES §6](../24-custom-dropdown/NOTES.md)。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样（对照 mockup）](#2-成品长什么样对照-mockup)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：数据在数组里，界面是投影](#4-核心数据在数组里界面是投影)
5. [核心：`form` 的 `submit` 与 `preventDefault`](#5-核心form-的-submit-与-preventdefault)
6. [核心：`replaceChildren` 与 `textContent`](#6-核心replacechildren-与-textcontent)
7. [核心：`dataset` 与 `Number`](#7-核心dataset-与-number)
8. [完成项为什么会沉到底](#8-完成项为什么会沉到底)
9. [脚本流程拆解](#9-脚本流程拆解)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个 **待办清单**：

1. 输入框打字，按 **Enter**（或点右边 ↵）→ 新任务出现  
2. 点左边方框 → 完成：文字变灰、加删除线，并 **移到列表最下面**  
3. 再点一次 → 取消完成，回到上面的待办区  
4. 点垃圾桶 → 删掉这条  

官方 Hint：任务放在 **对象数组**里；每次改完数组，调用 `renderTasks`，把 DOM 里的任务清掉，再按数组重新画。

`localStorage` 题面没要求，本题没做；刷新页面任务会丢。

---

## 2. 成品长什么样（对照 mockup）

官方图 [mockup.png](mockup.png)：

```text
Task Tracker

┌─────────────────────────────────────────┐
│ Start writing and press enter…     [↵] │
└─────────────────────────────────────────┘

☐  未完成任务文案                      🗑
☐  另一条                              🗑
─────────────────────────────────────────
☑  已完成（灰字 + 删除线）              🗑
☑  另一条完成                          🗑
```

空列表时本题会显示一行提示：「No tasks yet. Add one above.」

---

## 3. 文件从哪开始读

```text
25-task-tracker-js/
├── index.html    ← 表单 + 空的 <ul>
├── style.css     ← 卡片、删除线、勾选框
├── script.js     ← tasks[]、renderTasks、增删改
├── mockup.png
├── README.md / NOTES.md
```

`script` 用了 `defer`：等 HTML 解析完再跑，才能 `getElementById`。

建议顺序：先看 `tasks` 长什么样 → 再看 `renderTasks` 怎么造每一行 → 最后看三个事件。

---

## 4. 核心：数据在数组里，界面是投影

### 是什么

以前你可能直接改页面上的 `<li>`。任务一多、还要「完成的排到底」，DOM 会乱。

本题约定：

```text
真相  =  JS 数组 tasks
画面  =  根据 tasks 画出来的列表
```

生活类比：仓库货架是数组；橱窗只是按货架摆出来的。改橱窗不如改货架，再重新摆。

每一项是一个对象：

```js
{ id: 1, description: '买牛奶', completed: false }
```

| 字段 | 含义 |
| --- | --- |
| `id` | 唯一编号，勾选/删除时用来找回这一条 |
| `description` | 用户输入的文字 |
| `completed` | `true` 已完成，`false` 待办 |

**官方 Hint 原意**：增、删、改完成状态，都先改这个数组，再 `renderTasks`。

---

## 5. 核心：`form` 的 `submit` 与 `preventDefault`

> 结构对齐 MDN：[HTMLFormElement](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLFormElement) · [`preventDefault()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Event/preventDefault)

### 5.1 概述

**是什么：表单提交**——在 `<form>` 里的输入框按 Enter，或点 `type="submit"` 的按钮，浏览器会触发 `submit` 事件。这正是 mockup 说的「press enter to create task」。

**是什么：`preventDefault`**——告诉浏览器：**别做这件事的默认动作**。表单默认会「提交并刷新/跳转整页」。单页练习里我们要拦下来，改成自己的 JS 去加任务。

### 5.2 Reference

```js
form.addEventListener('submit', (e) => {
  e.preventDefault()
})
```

| | |
| --- | --- |
| 监听对象 | `<form>`，不是只听按钮 click |
| `e.preventDefault()` | 取消默认提交行为 |
| 输入值 | `input.value`（字符串） |

### 5.3 Caveats

1. 若只听按钮 `click`，输入框里按 Enter **可能**不触发（取决于浏览器/结构）；听 `submit` 更稳。  
2. 空格、空字符串：本题 `trim()` 后若为空就 `return`，不添加。  
3. `preventDefault` **不会**阻止冒泡；本题表单也不需要 `stopPropagation`。

### 5.4 Usage（与待办无关的最小例子）

```html
<form id="f">
  <input id="name" />
  <button type="submit">Go</button>
</form>
```

```js
document.getElementById('f').addEventListener('submit', (e) => {
  e.preventDefault()
  console.log(document.getElementById('name').value)
})
```

### 5.5 本题对照

| 概念 | 本题 |
| --- | --- |
| 表单 | `#task-form` |
| 输入 | `#task-input` |
| 提交 | `submit` → `addTask` → 清空输入并 `focus` |

```js
form.addEventListener('submit', (e) => {
  e.preventDefault()
  const description = input.value.trim()
  if (!description) return
  addTask(description)
  input.value = ''
  input.focus()
})
```

---

## 6. 核心：`replaceChildren` 与 `textContent`

> 结构对齐 MDN：[`Element.replaceChildren()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/replaceChildren) · [`Node.textContent`](https://developer.mozilla.org/zh-CN/docs/Web/API/Node/textContent)

### 6.1 概述

**`replaceChildren`**：**是什么**——把这个元素里现有的子节点全部拿掉，再（可选）塞进新的子节点。本题用来：**清空任务列表**，然后 `renderTasks` 再一个个 `append` 新的 `<li>`。

生活类比：把白板擦干净，再按名单重写。

**`textContent`**：**是什么**——读写元素里的**纯文字**。用户打的内容用它显示，浏览器会当成普通字，不当 HTML。

对比 **`innerHTML`**：会解析标签。若任务写成 `<img onerror=...>`，可能变成安全问题。本题禁止用 `innerHTML` 塞任务文案。

### 6.2 Reference

```js
list.replaceChildren()           // 子节点清空
span.textContent = task.description
```

`replaceChildren()` 不传参数 = 删光子节点。

### 6.3 Caveats

1. 清空之后，以前绑在**某一个** `li` 上的监听也会一起没掉。所以本题把勾选/删除监听挂在 **`ul#task-list` 上**（事件委托），而不是每次渲染再给每个按钮 `addEventListener`。  
2. `textContent` 会把 `<b>hi</b>` 显示成这六个字符本身，这是我们想要的。

### 6.4 Usage

```js
const ul = document.querySelector('ul')
ul.replaceChildren()
const li = document.createElement('li')
li.textContent = '新的一行'
ul.append(li)
```

### 6.5 本题对照

```js
function renderTasks() {
  list.replaceChildren()
  // … forEach 里 createElement，span.textContent = task.description
}
```

---

## 7. 核心：`dataset` 与 `Number`

> 结构对齐 MDN：[HTMLElement.dataset](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement/dataset)

### 7.1 概述

**是什么**：HTML 可以写自定义属性 `data-id="3"`。JS 用 `元素.dataset.id` 读出来。

用来在「点到的那一行 DOM」和「数组里的那条任务」之间对上号。

### 7.2 Reference

```js
li.dataset.id = String(task.id)     // 写进 DOM，一定是字符串
const id = Number(li.dataset.id)    // 读出来再转回数字
```

### 7.3 Caveats

`dataset` 读出来永远是 **字符串**。数组里 `id` 是数字。  
`"3" === 3` 是 `false`。不转的话 `find` / `filter` 会找不到，勾了没反应、删不掉。

### 7.4 Usage

```html
<li data-id="7">牛奶</li>
```

```js
const li = document.querySelector('li')
console.log(li.dataset.id)        // "7"
console.log(Number(li.dataset.id)) // 7
```

### 7.5 本题对照

渲染时：`li.dataset.id = String(task.id)`。  
勾选/删除时：`toggleTask(Number(li.dataset.id))`。

---

## 8. 完成项为什么会沉到底

`sortedTasks()` 并不改原数组顺序，只在**显示前**排一份：

```text
pending = completed 为 false 的（保持原相对顺序）
done    = completed 为 true 的
显示    = pending 后面接 done
```

所以勾选一条：它的 `completed` 变成 `true` → 下次渲染掉进 `done` → 出现在最下面，并带上 class `is-completed`（CSS 删除线）。  
取消勾选：回到 `pending`，删除线消失。

```css
.task-item.is-completed .task-text {
  color: #9a9a9a;
  text-decoration: line-through;
}
```

`text-decoration: line-through`：**是什么**——给文字画一条删除线。

---

## 9. 脚本流程拆解

```text
页面加载
  → renderTasks()（空数组 → 显示空提示）

提交表单
  → preventDefault
  → trim，空则停
  → tasks.push 新对象
  → renderTasks

勾选框 change（委托在 ul 上）
  → closest('.task-item')
  → toggleTask(id) 把 completed 取反
  → renderTasks（排序 + 删除线）

点垃圾桶（委托在 ul 上）
  → closest('.btn-delete') 再 closest('.task-item')
  → tasks = filter 掉这个 id
  → renderTasks
```

勾选为什么用 `change` 而不是 `click`：勾选框状态变了才会触发 `change`，和「勾上了没有」一致。

删除为什么用 `click`：按钮没有 `change`。

---

## 10. 踩坑合集

### 坑 1：Enter 后整页闪一下

- **现象**：任务没加上，页面刷新了。  
- **原因**：表单默认提交；忘了 `e.preventDefault()`。  
- **改法**：在 `submit` 回调第一行拦住。

### 坑 2：勾选没反应

- **现象**：方框能点，列表不变。  
- **原因**：`dataset.id` 是 `"1"`，数组 `id` 是 `1`，`===` 对不上。  
- **改法**：`Number(li.dataset.id)`。

### 坑 3：只改 DOM，不改数组

- **现象**：勾上了出现删除线，再添加一条，旧状态乱掉。  
- **原因**：重绘时仍按旧的 `tasks` 画。  
- **改法**：任何变更先改 `tasks`，再 `renderTasks()`。

### 坑 4：每次 render 给每个按钮重新绑监听

- **现象**：点一次删两次，或内存越积越多。  
- **原因**：`replaceChildren` 之后又对每个新按钮 `addEventListener`，若旧节点没清干净或绑到委托外。  
- **改法**：监听只绑一次，挂在 `#task-list` 上，用 `closest` 找回行。

### 坑 5：用 `innerHTML` 显示任务

- **现象**：用户输入 `<b>x</b>` 变成粗体，更糟时可能执行脚本。  
- **原因**：`innerHTML` 会解析 HTML。  
- **改法**：`span.textContent = task.description`。

---

## 11. 读完自检

你应该能回答：

1. 为什么官方 Hint 要「先改数组，再 `renderTasks`」，而不是只改某一个 `<li>`？  
2. `submit` 时不写 `preventDefault` 会怎样？  
3. `replaceChildren()` 之后，为什么监听要写在 `ul` 上？  
4. `li.dataset.id` 读出来是数字还是字符串？本题怎么转？  
5. 完成的任务如何排到列表末尾？原数组一定要物理排序吗？  
6. `textContent` 和 `innerHTML` 显示用户输入时差在哪？  
7. 勾选用 `change`、删除用 `click`，各图什么？

做完对照：添加两条 → 勾选第一条 → 它应出现在第二条下面且有删除线 → 删除它 → 只剩另一条。

---

## 12. 参考资料

- 题目：<https://roadmap.sh/projects/task-tracker-js>  
- Mockup：本目录 [mockup.png](mockup.png)  
- MDN `preventDefault`：<https://developer.mozilla.org/zh-CN/docs/Web/API/Event/preventDefault>  
- MDN `replaceChildren`：<https://developer.mozilla.org/zh-CN/docs/Web/API/Element/replaceChildren>  
- MDN `textContent`：<https://developer.mozilla.org/zh-CN/docs/Web/API/Node/textContent>  
- MDN `dataset`：<https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement/dataset>  
- `closest` 复习：[24 NOTES §6](../24-custom-dropdown/NOTES.md)
