# 23 · GitHub Random Repository — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [22 Weather](../22-weather-app/NOTES.md) 练的是「天气 API + 列表切片」；本题换成 **GitHub Search API**：选语言 → 搜一页仓库 → **随机展示一个**，并管好 loading / empty / error。
>
> **怎么用**：一边打开 [src/App.vue](src/App.vue)、[src/api/github.js](src/api/github.js)、[src/style.css](src/style.css)，一边对照。运行：`npm install` → `npm run dev`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新 API：**先官方文档体，再本题对照**。`fetch` 基础详见 [22 NOTES §4](../22-weather-app/NOTES.md)；本题重点讲 **GitHub Search** 与 **UI 状态**。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：GitHub Search repositories（先官方，再对照）](#4-核心github-search-repositories先官方再对照)
5. [语言下拉从哪来](#5-语言下拉从哪来)
6. [随机挑一个：`pickRandom`](#6-随机挑一个pickrandom)
7. [UI 状态：loading / empty / error / 成功](#7-ui-状态loading--empty--error--成功)
8. [`onMounted`：页面一打开就拉语言](#8-onmounted页面一打开就拉语言)
9. [踩坑合集](#9-踩坑合集)
10. [读完自检](#10-读完自检)
11. [参考资料](#11-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个 **随机 GitHub 仓库发现器**：

1. 下拉框选一门编程语言（如 JavaScript）  
2. 点 Search → 向 GitHub 搜索「这种语言的仓库」  
3. 从返回的一页结果里 **随机抽一个** 展示：名字、描述、stars、forks、open issues  
4. 点 Refresh → 再搜 / 再随机一个  
5. 加载中、没有结果、出错，都要有明确提示  

官方目标：练 **外部 API + 异步请求 + 多种 UI 状态**。本作品集用 **Vue 3 + Vite**。

和 22 比：22 是天气两步（地理编码→预报）；本题是 **Search 一次拿列表再随机**。`fetch` / `try/finally` 套路很像。

---

## 2. 成品长什么样

```text
┌─────────────────────────────────────┐
│  Github Random Repo                 │
│  [ Select a language ▼ ] [Search]   │
│                                     │
│  （状态文案：加载中 / 错误 / 空…）    │
│                                     │
│  ┌───────────────────────────────┐  │
│  │ owner/repo-name   ← 可点开    │  │
│  │ description…                  │  │
│  │ [语言] [★ n] [Forks] [Issues] │  │
│  │ [Refresh]                     │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

成功后才出现卡片和 Refresh；没搜过时只显示引导文案。

---

## 3. 文件从哪开始读

```text
23-github-random-repo/
├── index.html
├── package.json / vite.config.js
├── README.md / NOTES.md
└── src/
    ├── main.js
    ├── App.vue          ← 下拉、状态、卡片
    ├── style.css
    └── api/
        └── github.js    ← 语言列表 + Search + 随机
```

**建议顺序**：`github.js` → `App.vue` → `style.css`。

---

## 4. 核心：GitHub Search repositories（先官方，再对照）

> 结构对齐 GitHub Docs：[Search repositories](https://docs.github.com/en/rest/search/search#search-repositories)

### 4.1 概述

**是什么**：GitHub 提供的「仓库搜索」HTTP 接口。你给它一句查询（query），它返回匹配的仓库列表。

生活类比：在 GitHub 网站搜索框打 `language:Python`，点搜索——API 做的是同一件事，只是结果变成 JSON，给你的程序读。

本题只要「某语言的仓库」，查询写成：`language:JavaScript`。

### 4.2 Reference

```text
GET https://api.github.com/search/repositories
```

常用 Query 参数：

| 参数 | 含义 | 本题取值 |
| --- | --- | --- |
| `q` | 搜索语句（必填） | `language:${language}` |
| `sort` | 排序字段 | `stars` |
| `order` | 升/降序 | `desc` |
| `per_page` | 每页条数（最多 100） | `30` |

请求头（建议）：

```text
Accept: application/vnd.github+json
```

成功时 JSON 大致：

```js
{
  total_count: 123456,
  incomplete_results: false,
  items: [
    {
      full_name: 'vuejs/core',
      description: '...',
      html_url: 'https://github.com/...',
      language: 'TypeScript',
      stargazers_count: 1,
      forks_count: 2,
      open_issues_count: 3,
      // ...
    },
    // ...
  ]
}
```

| 页面要显示的 | 字段名 |
| --- | --- |
| 仓库名 | `full_name`（或 `name`） |
| 描述 | `description`（可能为 `null`） |
| stars | `stargazers_count` |
| forks | `forks_count` |
| open issues | `open_issues_count` |
| 链接 | `html_url` |

### 4.3 Caveats / 注意

1. **未认证限流很严**：大约每小时几十次；超了常见 **403**。本题在 `searchRepos` 里单独提示「限流」。  
2. **`fetch` 不会因 403 自动 throw**：要自己看 `res.status` / `res.ok`（复习 22）。  
3. `q` 里的语言名含 `C++`、`C#` 时，放进 `URLSearchParams` 会自动编码，一般不用手写 `%2B`。  
4. Search 最多返回一定页数；本题只拿一页 30 条再随机，**不是**全站真随机，练习够用。

### 4.4 Usage（与本题 UI 无关的最小例子）

```js
async function demoSearch() {
  const params = new URLSearchParams({
    q: 'language:Go',
    sort: 'stars',
    order: 'desc',
    per_page: '5',
  })
  const res = await fetch(
    `https://api.github.com/search/repositories?${params}`,
    { headers: { Accept: 'application/vnd.github+json' } },
  )
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  console.log(data.items[0].full_name)
}
```

### 4.5 本题对照

| 官方概念 | 本题 |
| --- | --- |
| Search API | [github.js](src/api/github.js) `searchRepos` |
| `q=language:…` | `` `language:${language}` `` |
| `items` | `pickRandom(data.items)` |
| 字段映射 | [App.vue](src/App.vue) 模板里 `repo.full_name` 等 |

```js
// github.js 片段
const q = `language:${language}`
const params = new URLSearchParams({
  q,
  sort: 'stars',
  order: 'desc',
  per_page: '30',
})
const res = await fetch(
  `https://api.github.com/search/repositories?${params}`,
  { headers: { Accept: 'application/vnd.github+json' } },
)
```

把 `per_page` 改成 `'1'`：每次几乎总是「最热那一个」，Refresh 很少换样——所以本题用 30 再随机。

---

## 5. 语言下拉从哪来

### 是什么

下拉选项需要一份「语言名字列表」。官方题面链到旧的 `kamranahmedse/githunt/.../language-data.js`，**已 404**。

本题改用 [nilbuild/githunt](https://github.com/nilbuild/githunt) 的：

```text
https://cdn.jsdelivr.net/gh/nilbuild/githunt@master/src/data/language-colors.json
```

这是一个对象：`{ "JavaScript": "#f1e05a", "Python": "#3572A5", ... }`。  
**语言名是 key**，颜色是 value。我们只要名字：

```js
const all = Object.keys(colors)
```

全表有几百项，下拉会很难选。本题用 `POPULAR` 数组筛常用语言；若筛空（CDN 异常），退回 `all.slice(0, 40)`。

---

## 6. 随机挑一个：`pickRandom`

### 是什么

从数组里均匀随机取一项。

```js
export function pickRandom(items = []) {
  if (!items.length) return null
  const i = Math.floor(Math.random() * items.length)
  return items[i]
}
```

- `Math.random()`：`[0, 1)` 的小数  
- `* length` 再 `floor`：得到合法下标 `0 … length-1`  
- 空数组返回 `null` → App 里设 `empty = true`

---

## 7. UI 状态：loading / empty / error / 成功

### 是什么

网络请求期间，屏幕不能假装「已经有仓库了」。本题用几个 `ref`：

| ref | 含义 |
| --- | --- |
| `loading` | 正在请求 |
| `error` | 出错文案（空字符串 = 没错误） |
| `empty` | 请求成功但 `items` 空 |
| `repo` | 当前展示的仓库对象；`null` = 还没有 |

模板用 `v-if` / `v-else-if` **互斥**显示一种状态，避免「错误和卡片同时出现」：

```vue
<p v-if="error" …>{{ error }}</p>
<p v-else-if="loading" …>Fetching…</p>
<p v-else-if="empty" …>No repositories…</p>
<p v-else-if="!repo" …>Pick a language…</p>
<div v-if="repo" class="repo-info">…</div>
```

`loadRandomRepo` 里：

```js
loading.value = true
error.value = ''
empty.value = false
try {
  // …
} catch (err) {
  repo.value = null
  error.value = err?.message || '搜索失败'
} finally {
  loading.value = false
}
```

Refresh 与 Search 共用 `loadRandomRepo`：同一语言再请求 + 再随机。

成功后卡片里的 Refresh 才出现（包在 `v-if="repo"` 里）——符合题面「成功后再给刷新」。

---

## 8. `onMounted`：页面一打开就拉语言

> 结构对齐 Vue 文档：[onMounted](https://cn.vuejs.org/api/composition-api-lifecycle.html#onmounted)

### 概述

**是什么**：组件挂到页面上**之后**跑一次的钩子。适合「首屏需要拉的数据」。

生活类比：屋子装修好了（组件挂载），再去邮局取邮箱名录（拉语言列表）。

### Reference（简）

```js
import { onMounted } from 'vue'

onMounted(() => {
  // 组件已出现在 DOM 后执行
})
```

也可传 `async` 回调（本题如此）。

### Caveats

- 不要在 `setup` 顶层无保护地 `await fetch` 却不管失败——本题在 `onMounted` 的 `try/catch` 里。  
- 语言列表失败时仍可显示错误；用户暂时没法选语言。

### 本题对照

```js
onMounted(async () => {
  try {
    languages.value = await fetchLanguages()
  } catch (err) {
    error.value = err?.message || '加载语言失败'
  }
})
```

`<select v-model="selected">` + `v-for="lang in languages"` 生成选项。

---

## 9. 踩坑合集

### 坑 1：官方 Programming Language Data 404

- **现象**：题面旧链接打不开。  
- **原因**：githunt 仓库迁移 / 路径变更。  
- **改法**：用 nilbuild 的 `language-colors.json`（CDN），`Object.keys` 当语言名。

### 坑 2：GitHub 403 限流

- **现象**：搜几次后突然失败。  
- **原因**：未带 Token 时 Search 配额很低。  
- **改法**：提示稍后再试；进阶可把 Token 放 `.env` 的 `VITE_` 变量（**不要提交真实 Token**）。本题未强制 Token。

### 坑 3：只取 `items[0]`

- **现象**：Refresh 几乎总是同一个仓库。  
- **原因**：按 stars 排序后第一个总是最热。  
- **改法**：`per_page` 大一点 + `pickRandom`。

### 坑 4：`description` 为 null

- **现象**：页面上出现空白或字面量 `null`。  
- **原因**：很多仓库没写描述。  
- **改法**：`repo.description || 'No description'`。

### 坑 5：loading 不关

- **现象**：按钮一直 Loading…  
- **原因**：只在成功路径关 `loading`。  
- **改法**：`finally { loading.value = false }`。

---

## 10. 读完自检

你应该能回答：

1. Search API 的 `q` 写成什么才能只要 Python 仓库？  
2. 为什么 403 时要自己 `throw`，而不能指望 `fetch` 自动进 `catch`？（复习 22）  
3. `language-colors.json` 里语言名在 key 还是 value？  
4. `pickRandom` 在空数组时返回什么？App 如何表现？  
5. 为什么 Refresh 放在 `v-if="repo"` 里面？  
6. `onMounted` 和「用户点 Search」各适合加载什么数据？  
7. `stargazers_count` / `forks_count` / `open_issues_count` 各对应页面哪一块？

做完对照：DevTools → Network，点 Search，应看到对 `api.github.com/search/repositories` 的请求；点 Refresh 再出现一次（或同逻辑再请求）。

---

## 11. 参考资料

- 题目：<https://roadmap.sh/projects/github-random-repo>  
- GitHub Search repositories：<https://docs.github.com/en/rest/search/search#search-repositories>  
- 语言数据（替代官方 404）：<https://cdn.jsdelivr.net/gh/nilbuild/githunt@master/src/data/language-colors.json>  
- Vue `onMounted`：<https://cn.vuejs.org/api/composition-api-lifecycle.html#onmounted>  
- `fetch` 复习：[22 NOTES §4](../22-weather-app/NOTES.md)
