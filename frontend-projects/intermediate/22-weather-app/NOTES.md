# 22 · Weather Web App — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [21 Quiz App](../21-quiz-app/NOTES.md) 练的是 Vue 里「多阶段状态」；本题换成 **调外部天气 API**，把网络数据画到页面上。
>
> **怎么用**：一边打开 [src/App.vue](src/App.vue)、[src/api/weather.js](src/api/weather.js)、[src/style.css](src/style.css)，一边对照。运行：`npm install` → `npm run dev`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新 API 写法对齐硬锁：**先官方文档体，再本题对照**（规则 `roadmap-notes-zero-basis`；范例 15 NOTES §5）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：`fetch`（先官方，再对照本题）](#4-核心fetch先官方再对照本题)
5. [是什么：Open-Meteo（地理编码 + 预报）](#5-是什么open-meteo地理编码--预报)
6. [并行数组 → 小时对象](#6-并行数组--小时对象)
7. [切出 past / future 各约 24 小时](#7-切出-past--future-各约-24-小时)
8. [App 里的 loading / error / 刷新](#8-app-里的-loading--error--刷新)
9. [布局：主卡 + 详情格 + 横滑 48h](#9-布局主卡--详情格--横滑-48h)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个浏览器 **天气查询页**：

1. 在输入框打城市名（如「北京」），点搜索  
2. 页面显示：**温度、风速、降雨概率、天气概况**（晴 / 多云 / 雨…）  
3. 下面有一条 **大约过去 24 小时 + 未来 24 小时** 的小时天气  
4. 点 **刷新** 用同一个城市再拉一次数据  

官方题面建议 Visual Crossing；本作品集改用 **Open-Meteo**（免 API Key、中文城市好用、国内一般能直连）。等价天气 API 是允许的。

和 21 比：21 的数据在本地 `questions.js`；本题数据在 **互联网另一台服务器** 上，要用 `fetch` 去取。

Stretch（动画库、默认定位）**本题未做**。

---

## 2. 成品长什么样

对照本目录 [mockup.png](mockup.png)（SkyCast 气质）：

```text
┌──────────────────────────────────────────────────────────┐
│  SkyCast    [ 🔍 输入城市… 搜索 ]              [刷新]   │
├────────────────────────────┬─────────────────────────────┤
│  📍 北京 · 中国            │  体感    │  风速            │
│  更新于 16:45              │  -9°     │  3 km/h 西南     │
│                            ├──────────┼──────────────────┤
│         -5°                │  降雨%   │  湿度            │
│         晴                 │  0%      │  32%             │
│  最高 -3° · 最低 -12°      │          │                  │
├────────────────────────────┴─────────────────────────────┤
│  48 小时天气走势     ●过去 24h   ●未来 24h               │
│  [← 横向滚动的小时格子：时间 / 温度 / 降雨% / 概况 →]   │
└──────────────────────────────────────────────────────────┘
```

宽屏：左主卡、右 2×2 详情、底下一整条 48h。  
窄屏：三块上下叠；**整页不要横滚**，只有小时条内部可以左右滑。

---

## 3. 文件从哪开始读

```text
22-weather-app/
├── index.html
├── package.json / vite.config.js
├── mockup.png
├── README.md / NOTES.md
└── src/
    ├── main.js           ← 挂载 App
    ├── App.vue           ← 搜索 / 状态 / 模板
    ├── style.css         ← SkyCast 样式
    ├── api/
    │   └── weather.js    ← Open-Meteo + 切片（本题核心）
    └── assets/           ← 搜索 / 刷新 / 定位图标
```

**建议阅读顺序**：`weather.js`（数据从哪来）→ `App.vue`（怎么显示）→ `style.css`（怎么排）。

**双击 html 不够**：必须 `npm run dev`。

---

## 4. 核心：`fetch`（先官方，再对照本题）

> 结构对齐 MDN：[Using the Fetch API](https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch) · [`fetch()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/fetch)

### 4.1 概述

**是什么**：`fetch` 是浏览器自带的函数，用来向某个网址发 HTTP 请求（最常见是 **GET**：去「拿」一份数据）。

生活类比：你给快递站发一条「请把 3 号柜的包裹给我」；过一会儿对方回一个纸箱。`fetch` 就是发请求；纸箱里的东西往往是 **JSON 文本**，还要再拆开（`res.json()`）。

它解决什么问题：页面自己的 JS **没有**北京现在的气温；气温在天气服务的服务器上。你必须用网络去取。

### 4.2 Reference

```js
const response = await fetch(url)
const data = await response.json()
```

| 部分 | 含义 |
| --- | --- |
| `url` | 完整网址字符串（可带 `?a=1&b=2` 查询参数） |
| 返回值 | **Promise**：异步结果的「欠条」，要用 `await` 或 `.then` 等它完成 |
| `response.ok` | 状态码是否在 200–299；**注意**：HTTP 404 时 `fetch` **不会自动 throw**，要自己看 `ok` |
| `response.json()` | 再返回一个 Promise，解析出 JS 对象 / 数组 |

本题用 **`async` 函数 + `await`**：

- **是什么**：写异步代码时可以「像同步一样一行行往下写」，不用层层嵌套 `.then`。  
- 函数前面加 `async`，里面才能 `await`。

### 4.3 Caveats / 注意

1. **网络失败**（断网、DNS 挂了）→ `fetch` 会 **reject**（进 `catch`）。  
2. **服务器回 400/404/500** → `fetch` 往往 **仍 resolve**，但 `res.ok === false`。必须自己检查。  
3. 跨域：对方服务器要允许浏览器跨站访问（CORS）。Open-Meteo 允许，所以前端可直接调。  
4. 不要把「找不到城市」只写成笼统的「请求失败」——把服务器返回的原因（或自己写的中文）抛给界面。

### 4.4 Usage（与天气无关的最小例子）

假设有一个公开 JSON：`https://httpbin.org/get`（仅作演示思路）：

```js
async function loadDemo() {
  const res = await fetch('https://httpbin.org/get')
  if (!res.ok) {
    throw new Error(`请求失败（${res.status}）`)
  }
  const data = await res.json()
  console.log(data)
}
```

### 4.5 本题对照

| 官方 / 概念 | 本题落点 |
| --- | --- |
| `fetch(url)` | [weather.js](src/api/weather.js) 里 `geocode`、`fetchWeather` |
| 查 `res.ok` | `if (!res.ok) throw new Error(...)` |
| `res.json()` | `const data = await res.json()` |
| 拼查询串 | `new URLSearchParams({ ... })` |
| UI 侧 await | [App.vue](src/App.vue) `onSearch` 里 `await fetchWeather(target)` |

```js
// weather.js · geocode 片段
const res = await fetch(`${GEO_URL}?${params}`)
if (!res.ok) throw new Error(`地理编码失败（${res.status}）`)
const data = await res.json()
```

改掉 `if (!res.ok)` 不检查：城市错了也可能不当成错误，后面读 `data.results` 会更难排查。

---

## 5. 是什么：Open-Meteo（地理编码 + 预报）

> 结构对齐 Open-Meteo 文档：[Forecast API](https://open-meteo.com/en/docs) · [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

### 5.1 概述

天气服务通常要 **经纬度**，不是「北京」三个汉字。  
所以本题走两步：

```text
「北京」──① Geocoding──► latitude / longitude / 中文地名
                │
                └──② Forecast──► 当前气温、小时序列、当日高低…
```

**Open-Meteo**：**是什么**——开源天气 API；非商业练习免 Key；数据许可 CC BY 4.0（页面要署名，本题底部有一行）。

### 5.2 Reference（本题用到的参数）

**① 地理编码**

```text
GET https://geocoding-api.open-meteo.com/v1/search
  ?name=北京
  &count=1
  &language=zh
```

| 参数 | 作用 |
| --- | --- |
| `name` | 城市名或邮编 |
| `count` | 返回几条候选；本题取 1 |
| `language` | 结果语言；`zh` 方便显示「中国」 |

成功时 `results[0]` 里有 `latitude`、`longitude`、`name`、`country` 等。

**② 预报**

```text
GET https://api.open-meteo.com/v1/forecast
  ?latitude=...
  &longitude=...
  &timezone=auto
  &past_days=1
  &forecast_days=2
  &current=temperature_2m,...
  &hourly=temperature_2m,...
  &daily=temperature_2m_max,temperature_2m_min,...
  &wind_speed_unit=kmh
```

| 参数 | 作用 |
| --- | --- |
| `past_days=1` | 多给「昨天」的小时数据 → 才能切 past 24h |
| `forecast_days=2` | 今天 + 明天 → 覆盖 future 24h |
| `current=...` | 当前这一刻的字段列表（逗号分隔） |
| `hourly=...` | 逐小时字段 |
| `daily=...` | 逐日最高/最低等 |
| `timezone=auto` | 按地点本地时区返回时间字符串 |

概况不是英文单词，而是 **WMO `weather_code` 数字**（0=晴，3=多云…）。本题用表 `WMO_ZH` 翻成中文。

### 5.3 Caveats

1. `name` 太怪 / 找不到 → `results` 空数组；本题主动 `throw`「找不到该地点」。  
2. `today` 的最高最低：`daily` 有多天，本题用索引 `[1]` 优先当「今天」（因为 `past_days=1` 时 `[0]` 是昨天）——见 `fetchWeather` 返回的 `today`。  
3. 署名：Open-Meteo 要求 attribution；模板里有 `.attribution`。

### 5.4 Usage（最小两步，与 UI 无关）

```js
async function demoBeijing() {
  const g = await fetch(
    'https://geocoding-api.open-meteo.com/v1/search?name=Beijing&count=1',
  ).then((r) => r.json())
  const { latitude, longitude } = g.results[0]

  const w = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`,
  ).then((r) => r.json())
  console.log(w.current.temperature_2m)
}
```

### 5.5 本题对照

| 概念 | 本题 |
| --- | --- |
| Geocoding | `geocode()` |
| Forecast | `fetchWeather()` 后半段 |
| 统一给 UI 的形状 | 返回值里的 `currentConditions` / `today` / `hours` |
| 中文概况 | `weatherCodeLabel` + `WMO_ZH` |

---

## 6. 并行数组 → 小时对象

### 是什么

Open-Meteo 的 `hourly` 长这样（简化）：

```text
hourly.time:                     ["14:00", "15:00", "16:00"]
hourly.temperature_2m:           [-3.1,   -3.7,   -4.9]
hourly.precipitation_probability:[0,      0,      0]
```

**同一下标**表示同一小时。这叫 **并行数组**（几列对齐的表格）。

界面更想要：

```js
{ time: '...', temp: -3.7, precipprob: 0, conditions: '晴', ... }
```

本题用 `map` 按索引拼对象：

```js
const hours = (hourly.time || []).map((time, i) => ({
  time,
  temp: hourly.temperature_2m?.[i],
  precipprob: hourly.precipitation_probability?.[i],
  // ...
  datetimeEpoch: Math.floor(new Date(time).getTime() / 1000),
}))
```

`?.`：**是什么**——可选链；左边是 `null/undefined` 就不往下读，避免报错。

`datetimeEpoch`：把时间变成「从 1970 起的秒数」，方便后面和「现在」比大小。

---

## 7. 切出 past / future 各约 24 小时

### 是什么

`hours` 里可能有昨天 0 点到明天 23 点，一共几十格。  
官方要的是：**现在之前约 24 格 + 现在起约 24 格**。

```text
hours:  [ ... 昨天 ... | 现在附近 | ... 明天 ... ]
                     ↑ idx
        past = slice(idx-24, idx)
        future = slice(idx, idx+24)
```

本题函数：`slicePastFuture24(hours, nowEpoch)`。

`App.vue` 里用 `computed` 包一层：

```js
const hourBands = computed(() => {
  if (!weather.value?.hours) return { past: [], future: [], all: [] }
  return slicePastFuture24(
    weather.value.hours,
    weather.value.currentConditions?.datetimeEpoch,
  )
})
```

**复习**：`computed` 详见 [21 NOTES §6](../21-quiz-app/NOTES.md)。这里：依赖的 `weather` 一变，过去/未来列表自动重算。

模板里两段 `v-for`：先画 `hourBands.past`（灰一点），再画 `hourBands.future`（第一格标「现在」）。

---

## 8. App 里的 loading / error / 刷新

### 是什么：三种页面状态

网络请求不是瞬间完成的。用户会经历：

| 状态 | 屏幕上 |
| --- | --- |
| 还没搜过 | 「输入城市后搜索…」 |
| 正在请求 | 「正在加载天气…」 |
| 失败 | 红色错误文案 |
| 成功 | 主卡 + 详情 + 48h |

对应 `ref`：

- `loading`：是否转圈中  
- `error`：错误字符串（空表示没有错）  
- `weather`：成功时的整包数据（`null` 表示没有）  
- `lastQuery`：上次成功搜索的城市，给 **刷新** 用  

```js
loading.value = true
error.value = ''
try {
  weather.value = await fetchWeather(target)
  lastQuery.value = target
  updatedAt.value = new Date()
} catch (err) {
  weather.value = null
  error.value = err?.message || '加载失败'
} finally {
  loading.value = false  // 无论成败都关掉「加载中」
}
```

`finally`：**是什么**——`try/catch` 之后**总会执行**的一块；适合关 loading。

刷新：

```js
async function onRefresh() {
  if (!lastQuery.value) {
    error.value = '请先搜索一个地点'
    return
  }
  query.value = lastQuery.value
  await onSearch()
}
```

表单用 `@submit.prevent="onSearch"`：按 Enter 也会搜；`.prevent` 阻止浏览器真的「提交表单整页刷新」。

---

## 9. 布局：主卡 + 详情格 + 横滑 48h

### 是什么：CSS Grid 两列

`.weather-main`：

```css
.weather-main {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 16px;
}
```

- **是什么**：把主区域划成两列网格；`1.1fr` / `1fr` 是两列的宽度比例。  
- `.hours-card { grid-column: 1 / -1; }`：**是什么**——这一块横跨从第一列到最后一列（整行宽）。

窄屏：

```css
@media (max-width: 760px) {
  .weather-main {
    grid-template-columns: 1fr; /* 变成一列 */
  }
}
```

### 是什么：横向滚动只在小时条里

```css
.hours-scroll {
  display: flex;
  overflow-x: auto; /* 内容太宽时，这一块出现左右滚动条 */
}
.hour-cell {
  flex: 0 0 78px; /* 每格固定宽，不被挤扁 */
}
```

**注意**：不要让整个 `body` 横溢出；只让 `.hours-scroll` 滚。

### 无障碍小点

- `.sr-only`：视觉隐藏、读屏仍可读的标题（「当前天气」「详细指标」）。  
- Tab 顺序：标题 → 搜索框 → 搜索按钮 → 刷新（**DOM 顺序**就是视觉顺序，没用 `order` 重排可聚焦控件）。  
- `color-scheme: light`：跟主题相关的系统控件渲染一致。

---

## 10. 踩坑合集

### 坑 1：以为 `fetch` 失败就会进 `catch`

- **现象**：HTTP 400，代码却继续 `res.json()`，逻辑怪。  
- **原因**：`fetch` 只在「网络层失败」时 reject；4xx/5xx 常常仍是成功的 Promise。  
- **改法**：先看 `if (!res.ok) throw ...`，再 `json()`。

### 坑 2：Visual Crossing 中文短地名 400

- **现象**：搜「北京」→ `Address is too short to be uniquely identified`（早期试 VC 时）。  
- **原因**：对方地理编码对短中文不友好；还要 Key、历史日期权限也折腾。  
- **改法**：本题改用 Open-Meteo Geocoding；`北京` 可直接搜。

### 坑 3：不关 `loading`

- **现象**：失败后按钮一直「搜索中…」。  
- **原因**：只在 `try` 成功路径写了 `loading = false`。  
- **改法**：放进 `finally`。

### 坑 4：刷新搜的是输入框里临时改过的字

- **现象**：搜完北京，输入框改成半截字，点刷新结果乱。  
- **原因**：刷新若直接读 `query`，可能和上次成功城市不一致。  
- **改法**：用 `lastQuery` 记住成功词，刷新时写回再 `onSearch`。

### 坑 5：整页跟着小时条横滚

- **现象**：手机宽度下页面左右晃。  
- **原因**：外层也跟着被撑宽，或没用内部 `overflow-x: auto`。  
- **改法**：`.app` 限制宽度；只给 `.hours-scroll` 开横向滚动；`hour-cell` 固定 `flex-basis`。

---

## 11. 读完自检

你应该能回答：

1. 为什么普通 `let temp = 1` 改了，Vue 页面不一定变？本题用什么记住天气数据？（**复习** `ref`，见 21）  
2. `fetch` 收到 404 时，会不会自动进 `catch`？本题怎么处理？  
3. 为什么要先 Geocoding 再 Forecast？只传「北京」给预报接口行不行？  
4. Open-Meteo 的 `hourly.time` 和 `hourly.temperature_2m` 为什么能用同一个下标 `i`？  
5. `slicePastFuture24` 的 `idx` 是怎么找的？`past` / `future` 各怎么 `slice`？  
6. `loading` 为什么要写在 `finally` 里？  
7. `.hours-card { grid-column: 1 / -1 }` 在两列网格里视觉上是什么效果？  
8. 本题为什么页面底部要写 Open-Meteo？

做完对照：打开 DevTools → Network，搜一次「上海」，应看到 **两条** 请求（geocoding + forecast），且主卡数字与 48h 条会更新。

---

## 12. 参考资料

- 题目：<https://roadmap.sh/projects/weather-app>  
- MDN `fetch`：<https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch>  
- Open-Meteo Forecast：<https://open-meteo.com/en/docs>  
- Open-Meteo Geocoding：<https://open-meteo.com/en/docs/geocoding-api>  
- Vue `ref` / `computed`：见 [21 NOTES](../21-quiz-app/NOTES.md)  
- WMO 天气码说明（Open-Meteo 文档内 weather_code 表）
