# 26 · Reddit Client — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [25 Task Tracker](../25-task-tracker-js/NOTES.md) 练的是「数组当真相，再整表重画」；本题把同一习惯用到 **多条泳道 + 网络请求**。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。请用本地服务打开（如 `npx serve .`），不要依赖双击 `file://`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新概念对齐硬锁：**先官方文档体，再本题对照**（`async`/`await`、`URLSearchParams`、`<dialog>`）。  
> `fetch` 详见 [22 NOTES §4](../22-weather-app/NOTES.md)；`closest` 详见 [24 NOTES §6](../24-custom-dropdown/NOTES.md)；`preventDefault` / `textContent` 详见 [25 NOTES](../25-task-tracker-js/NOTES.md)。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样（对照 mockup）](#2-成品长什么样对照-mockup)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [为什么没用官方 JSON 地址](#4-为什么没用官方-json-地址)
5. [核心：`async` / `await`](#5-核心async--await)
6. [核心：`URLSearchParams`](#6-核心urlsearchparams)
7. [核心：`<dialog>` 与 `showModal`](#7-核心dialog-与-showmodal)
8. [数据：`lanes` 数组 + `renderLanes`](#8-数据lanes-数组--renderlanes)
9. [加泳道：先校验，再拉帖](#9-加泳道先校验再拉帖)
10. [菜单：Refresh / Delete](#10-菜单refresh--delete)
11. [踩坑合集](#11-踩坑合集)
12. [读完自检](#12-读完自检)
13. [参考资料](#13-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个 **多栏 Reddit 阅读器**：

1. 页面上并排几条 **泳道**，每条对应一个板块，比如 `/r/javascript`  
2. 点右边 `+`，输入板块名 → 先确认这个板块存在 → 再拉帖子，新开一条泳道  
3. 每条帖子显示：**票数、标题、作者**；点标题去 Reddit 原帖  
4. 泳道右上角 `⋮`：Refresh 重拉这一栏；Delete 删掉这一栏  
5. 拉数时显示 Loading；失败或板块不存在要有文字提示  

`localStorage` 题面写的是「You can」，**本题未做**；刷新后会回到默认的两条泳道。

---

## 2. 成品长什么样（对照 mockup）

官方图 [mockup.png](mockup.png)：

```text
┌ /r/learnprogramming  ⋮ ┐ ┌ /r/javascript  ⋮ ┐  (+)
│  431  标题              │ │  Refresh         │
│  312  另一条            │ │  Delete          │
└─────────────────────────┘ └──────────────────┘
                              点 + 弹出输入框
```

本题在 mockup 的票数 + 标题之外，按官方正文补了 **作者**。帖子数据来自归档接口，标题不会和 mockup 里的假句子一样。

---

## 3. 文件从哪开始读

```text
26-reddit-client/
├── index.html    ← 空的泳道容器 + 加号 + 弹层
├── style.css     ← 横排泳道、帖子格子、菜单
├── script.js     ← lanes[]、fetch、renderLanes、菜单
├── mockup.png
├── README.md / NOTES.md
```

`script` 用了 `defer`：等 HTML 解析完再跑。

建议顺序：先看 `lanes` 长什么样 → `renderLanes` 怎么画 → `loadLane` 怎么改状态再重画。

---

## 4. 为什么没用官方 JSON 地址

官方写的是：

```text
https://www.reddit.com/r/{subreddit}.json
```

**是什么：CORS**——浏览器有一条规矩：你的页面在 `http://127.0.0.1`，却去拿 `https://www.reddit.com` 的数据，对方必须明确说「允许这个网站来读」。不允许时，`fetch` 会失败，控制台出现 CORS 报错。

动手时实测：

- 浏览器直接 `fetch` 官方 JSON：被 CORS 拦住  
- 本机再访问官方 `.json`：常见 **403**（未登录不给结构化数据）

所以本题改用免 Key 的归档接口 **Arctic Shift**（功能等价：按板块取帖、能判断板块在不在）。数据可能比 Reddit 首页晚几天。

| 用途 | 地址 |
| --- | --- |
| 拉帖 | `https://arctic-shift.photon-reddit.com/api/posts/search?subreddit=javascript&limit=10&sort=desc` |
| 校验板块 | `https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit=javascript` |

成功时帖子在返回对象的 `data` 数组里，每项常用字段：`title`、`author`、`score`、`permalink`。

校验时：板块存在 → `data` 里有一项；不存在 → `data` 是空数组 `[]`。  
**注意**：不要用「帖子列表为空」判断板块不存在——板块可能存在但暂时没帖。

---

## 5. 核心：`async` / `await`

> 结构对齐 MDN：[`async function`](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function) · [`await`](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await)

### 5.1 概述

**是什么**：向服务器要数据需要等。`async`/`await` 让你用「看起来像从上到下」的写法去等，而不用把后续步骤全塞进层层 `.then`。

生活类比：你点了外卖，`await` 就是站在门口等餐到了再摆盘。餐没到之前，浏览器还可以干别的事（所以页面不会整页卡死）。

### 5.2 Reference

```js
async function load() {
  const res = await fetch(url)
  const data = await res.json()
  return data
}
```

| | |
| --- | --- |
| `async function` | 这个函数的返回值永远是 Promise |
| `await 某个Promise` | 等到它完成，拿出结果；失败则抛错，可被 `try/catch` 接住 |
| 普通函数里 | **不能**直接写 `await` |

### 5.3 Caveats

1. `await fetch` 之后仍要自己看 `res.ok`。HTTP 404/500 时 `fetch` 常常不算失败。  
2. `await` 只能写在 `async` 函数里（或模块顶层；本题脚本不是 module）。  
3. 两个泳道可以同时 `loadLane`，互不等待——本题就是这样并行拉默认两栏。

### 5.4 Usage（与 Reddit 无关的最小例子）

```js
async function ping() {
  const res = await fetch('https://httpbin.org/get')
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

ping()
  .then((data) => console.log(data))
  .catch((err) => console.error(err))
```

### 5.5 本题对照

| 概念 | 本题 |
| --- | --- |
| `async function fetchPosts` | 拉某一栏帖子 |
| `async function subredditExists` | 校验板块 |
| `async function loadLane` | 改 loading → await 拉帖 → 再 render |
| 表单 `submit` 回调也标了 `async` | 里面要 `await subredditExists` |

```js
async function loadLane(name) {
  const lane = lanes.find((item) => item.name === name)
  if (!lane) return
  lane.status = 'loading'
  renderLanes()
  try {
    lane.posts = await fetchPosts(name)
    lane.status = 'ready'
  } catch (err) {
    lane.status = 'error'
    lane.error = 'Failed to load posts.'
  }
  renderLanes()
}
```

改这一处的意义：先把这一栏画成 Loading，等网络回来再画帖子或错误。

---

## 6. 核心：`URLSearchParams`

> 结构对齐 MDN：[URLSearchParams](https://developer.mozilla.org/zh-CN/docs/Web/API/URLSearchParams)

### 6.1 概述

**是什么**：专门拼网址问号后面那一串参数的工具。  
`?subreddit=javascript&limit=10` 这种叫 **查询字符串**。自己用 `+` 拼接容易忘了编码；`URLSearchParams` 会帮你处理好。

### 6.2 Reference

```js
const params = new URLSearchParams({
  subreddit: 'javascript',
  limit: '10',
})
const url = `${POSTS_URL}?${params}`
```

`URLSearchParams` 转成字符串时，就是 `subreddit=javascript&limit=10`。

### 6.3 Caveats

值最好先变成字符串（本题 `limit: '10'`）。对象里的数字有时也能用，但统一成字符串更不容易踩坑。

### 6.4 Usage

```js
const q = new URLSearchParams({ city: '北京', days: '1' })
console.log(String(q))
// city=%E5%8C%97%E4%BA%AC&days=1
```

### 6.5 本题对照

```js
const params = new URLSearchParams({
  subreddit,
  limit: '10',
  sort: 'desc',
})
const res = await fetch(`${POSTS_URL}?${params}`)
```

`sort: 'desc'`：按时间从新到旧。

---

## 7. 核心：`<dialog>` 与 `showModal`

> 结构对齐 MDN：[`<dialog>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/dialog) · [`HTMLDialogElement.showModal()`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLDialogElement/showModal)

### 7.1 概述

**是什么**：浏览器自带的弹层标签。`showModal()` 打开后，背后变暗，焦点进弹层；按 Esc 通常能关。

生活类比：桌上弹出一张必须先处理的小卡片，处理完再回到原来的页面。

### 7.2 Reference

```js
dialog.showModal()  // 模态打开
dialog.close()      // 关闭
dialog.open         // 是否开着（布尔）
```

HTML 里：

```html
<dialog id="add-dialog">...</dialog>
```

### 7.3 Caveats

1. 若 `<form method="dialog">`，一点提交浏览器就关弹层。本题要先等网络校验，所以表单 **没有** `method="dialog"`，改由 JS 在成功后再 `dialog.close()`。  
2. 打开后应把焦点放到输入框：`input.focus()`。  
3. 失败时不要关弹层，把错误写在 `#add-error` 里。

### 7.4 Usage

```html
<dialog id="box">
  <p>Hello</p>
  <button type="button" id="close">Close</button>
</dialog>
```

```js
document.getElementById('box').showModal()
document.getElementById('close').addEventListener('click', () => {
  document.getElementById('box').close()
})
```

### 7.5 本题对照

| 概念 | 本题 |
| --- | --- |
| 弹层 | `#add-dialog` |
| 打开 | 点 `#btn-add` → `showModal()` |
| 关闭 | 添加成功 → `dialog.close()`；Esc 用浏览器默认 |

---

## 8. 数据：`lanes` 数组 + `renderLanes`

和 25 一样：**真相在数组，画面是投影**。

```js
{
  name: 'javascript',
  status: 'loading', // 或 'ready' / 'error'
  posts: [],
  error: '',
}
```

`renderLanes()` 每次：

```text
删掉页面上旧的 .lane
按 lanes 数组重新生成每一条
插到加号 .add-col 左边
```

`status === 'loading'` 时列表里放一句 `Loading…`；`'error'` 时放 `lane.error`；成功但没帖时放 `No posts found.`。

帖子标题用 `textContent`，链接用 `https://www.reddit.com` + `permalink`。`target="_blank"` 表示新开标签；`rel="noopener noreferrer"` 避免新页面乱碰原来的窗口。

`board.insertBefore(section, addCol)`：**是什么**——把新节点插到加号前面，所以 `+` 始终在最右边。

---

## 9. 加泳道：先校验，再拉帖

```text
提交表单
  → preventDefault
  → 把输入收成小写板块名（r/css、/r/css 都变成 css）
  → 空名字 / 已经打开过 → 弹层里报错
  → await 校验是否存在
  → 不存在 → Subreddit not found.
  → 存在 → lanes 里 push 一条 loading → 关弹层 → loadLane
```

`normalizeSubreddit` 用了正则：`.replace(/^\/?r\//i, '')`。  
白话：如果开头是 `r/` 或 `/r/`（大小写都行），就剥掉，只留后面的名字。

---

## 10. 菜单：Refresh / Delete

多记一份状态：`openMenu`。

- `''`：菜单全关  
- `'javascript'`：只打开 javascript 这一栏的菜单  

因为 `renderLanes` 会拆掉旧节点，点击听在 `#board` 上（事件委托），再用 `closest` 找回 `.lane`。

点页面空白处关闭时，要排除 `.btn-menu` 和 `.lane-menu`，否则刚打开菜单，同一次点击冒泡到 `document`，菜单会立刻关上。这和 24 的「点外面关闭」是同一类问题。

Refresh：再走一遍 `loadLane(name)`。  
Delete：`lanes = lanes.filter(...)` 后 `renderLanes()`。

---

## 11. 踩坑合集

### 坑 1：直接 fetch 官方 `.json`

- **现象**：控制台 CORS 红字，或 Network 里 403，泳道一直失败。  
- **原因**：浏览器跨域限制 + 官方未登录接口已不可用。  
- **改法**：本题改用 Arctic Shift；README 写明原因。

### 坑 2：不看 `res.ok`

- **现象**：接口挂了，代码却继续 `res.json()`，后面读 `data` 报错。  
- **原因**：HTTP 错误时 `fetch` 常常仍算成功拿到「一封回信」。  
- **改法**：`if (!res.ok) throw new Error(...)`。

### 坑 3：表单留着 `method="dialog"`

- **现象**：一点 Add，弹层马上关，校验失败你看不见。  
- **原因**：这种 form 的默认行为就是关闭 dialog。  
- **改法**：去掉 `method="dialog"`，成功后再 `dialog.close()`。

### 坑 4：只改 DOM，不改 `lanes`

- **现象**：Delete 好像删了，下一次 render 又回来。  
- **原因**：重画仍按旧数组。  
- **改法**：先改 `lanes`，再 `renderLanes()`。

### 坑 5：每次 render 给每个 ⋮ 重新绑监听

- **现象**：菜单要点两次，或行为叠在一起。  
- **原因**：节点被拆掉又新建，监听容易绑乱。  
- **改法**：只在 `#board` 上绑一次 click，用 `closest` 判断点到了谁。

### 坑 6：用帖子列表为空判断板块不存在

- **现象**：冷门板块被误报 not found。  
- **原因**：存在 ≠ 一定有帖。  
- **改法**：先打 `/api/subreddits/search`。

---

## 12. 读完自检

你应该能回答：

1. 为什么本题不直接 `fetch` 官方 `r/{name}.json`？CORS 是什么？  
2. `async` 函数里为什么要写 `await fetch`？`res.ok` 不看会怎样？  
3. `URLSearchParams` 帮你拼的是网址的哪一段？  
4. 为什么添加表单不能用 `method="dialog"`？  
5. `lanes` 里一条记录有哪几个字段？`status` 三种值各让画面变成什么样？  
6. 校验板块存在，为什么要单独打 subreddits 接口？  
7. `openMenu` 存的是什么？点空白处关闭时为什么要排除 `.btn-menu`？  
8. `localStorage` 本题做了没有？

做完对照：默认两栏出帖 → 加 `css` → 乱输入看到 not found → Refresh 一栏 → Delete 一栏。375 宽时整页不左右晃，泳道在中间横条里滑。

针对新 API：

- 写出一句带 `await fetch` 且检查 `res.ok` 的代码。  
- 说出 `dialog.showModal()` 和 `dialog.close()` 各干什么。

---

## 13. 参考资料

- 题目：<https://roadmap.sh/projects/reddit-client>  
- Mockup：本目录 [mockup.png](mockup.png)  
- Arctic Shift API：<https://github.com/ArthurHeitmann/arctic_shift/blob/master/api/README.md>  
- MDN `fetch`：<https://developer.mozilla.org/zh-CN/docs/Web/API/Window/fetch>  
- MDN `async function`：<https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function>  
- MDN `URLSearchParams`：<https://developer.mozilla.org/zh-CN/docs/Web/API/URLSearchParams>  
- MDN `<dialog>`：<https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/dialog>  
- CORS 复习：[22 NOTES §4](../22-weather-app/NOTES.md)  
- `closest` 复习：[24 NOTES §6](../24-custom-dropdown/NOTES.md)
