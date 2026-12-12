# 10 · Tabs

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · JavaScript · DOM Manipulation |
| 项目网址 | <https://roadmap.sh/projects/simple-tabs> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a simple tabs component using HTML, CSS, and JavaScript

**题意**：用 **HTML + CSS + JavaScript** 做简单的**标签页（Tabs）**：点某个 Tab，只显示对应内容，其它内容藏起来。默认打开**第一个** Tab。

> 这是 beginner 线路里较早要求上 **JS** 的题（前面 01–09 多数是静态 HTML/CSS）。重点是：**选元素、听点击、改 DOM 显隐/样式**。

## 目标

官方开篇：

> This project is designed to introduce you to basic **DOM manipulation** and **event handling** in JavaScript.

成品要求大意：

> … create a simple tab functionality using HTML, CSS, and basic JavaScript. The page will have **four tabs**, with the **first tab being active by default**. When the user clicks on another tab, the content of the current tab will be **hidden**, and the content of the selected tab will be **displayed**.

也就是说：

| 要做 | 不必纠结 |
| --- | --- |
| 四个 Tab；默认第一个为当前 | 必须用框架（React 等） |
| 点击后：隐藏其它内容，显示当前内容 | 复杂路由 / URL 同步 |
| 练 `querySelector` / 事件监听 / 改 class 或 style | 像素级抄死 mockup 字体 |
| 内容可用占位文案 | 真·无障碍键盘方案（**建议**做，见下方提示） |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Tabs 参考图：四个标签，默认 First Tab 激活，下方黑底内容区](mockup.png)

从图与说明文字能拆出这些块：

```text
┌──────────────────────────────────────────────┐
│  First Tab   Second Tab   Third Tab   Fourth │  ← 当前项：黑字 + 粗下划线
│  ─────────                                   │
│  Clicking each tab should hide the content…  │  ← 说明（可保留在页上，也可只当需求）
│  By default, enable the first tab.           │
│  ┌────────────────────────────────────────┐  │
│  │                                        │  │
│  │   First Tab content to be displayed    │  │  ← 黑底圆角内容区
│  │   here.                                │  │
│  │                                        │  │
│  └────────────────────────────────────────┘  │
│  Add some dummy content or just add a…       │  ← 提示：内容可写死占位
└──────────────────────────────────────────────┘
```

| 区域 | 内容 | 要点 |
| --- | --- | --- |
| Tab 栏 | First / Second / Third / Fourth Tab | 横排；**当前**黑字 + 底边粗线；未选中偏灰 |
| 说明句 | mockup 上的英文说明 | 可选：留在页面当提示，或只写进 README |
| 内容区 | 如 `First Tab content to be displayed here.` | 大块黑底白字圆角；随选中 Tab 切换文案 |
| 默认态 | 第一个 Tab 激活 | 刷新页面就应看到 First 的内容和样式 |

> 原图地址：<https://assets.roadmap.sh/guest/simple-tabs-8e6gy.png>

## 官方要求（汇总）

这题**没有**像 01–03 那样的提交 checklist，页面上主要是：

1. 使用 **HTML + CSS + 基础 JavaScript**。
2. **四个** Tab；**默认第一个**为激活状态。
3. 点击其它 Tab：隐藏当前内容，显示被点中的内容。
4. 练习：用 JS **选中元素**、监听 **click**、操作 DOM **显示/隐藏**相关内容。

> ⚠️ 下面「验收」是**我们自己补的**，不是官方硬性清单。无障碍相关为**建议**（作品集习惯），官方正文未强制 ARIA。

## 提示

- **结构建议**：一排按钮/可点击项当 Tab；下面若干块面板（panel）。可用 `data-tab="1"` 把「按钮」和「面板」配对，点击时按 id 切换。
- **显示/隐藏**：常见两种——给面板加/删 `.is-hidden { display: none; }`，或只给当前面板加 `.is-active`、其余隐藏。同时给当前 Tab 加 `.is-active`（黑字 + `border-bottom`），去掉其它 Tab 的激活样式。
- **默认态**：HTML 里就让第一项带上激活 class，或在 JS 开头调用一次「选中第 0 个」；避免刷新后四个全亮或全空。
- **事件**：`querySelectorAll` 取出所有 Tab，`forEach` + `addEventListener('click', …)`；在回调里先清掉全部激活，再激活被点的那一个。
- **内容**：按 mockup 写四句占位即可（`First Tab content…` / `Second…`）；不必接真数据。
- **建议（无障碍，进阶）**：用 `role="tablist"` / `role="tab"` / `role="tabpanel"`，当前 Tab `aria-selected="true"`，面板用 `aria-labelledby` 关联；左右方向键切换 Tab（[WAI-ARIA Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)）。官方未写死，作品集想加分可做；先完成点击切换也完全达标。
- **注意**：不要用 `order` 重排可聚焦 Tab 的视觉顺序；`:focus-visible` 给键盘用户清楚焦点。
- 窄屏：Tab 可换行或横向滚动，内容区 `width: 100%`，避免 375px 横向撑破。
- 文件可拆：`index.html` + `style.css` + `script.js`（或脚本写在 HTML 底部；注意加载顺序）。

## 实现

- 入口：`index.html`
- 样式：`style.css`（名称与引用一致即可）
- 脚本：`script.js`（或等价；**需要 JS**）
- 技术：HTML + CSS + 原生 JavaScript（DOM）
- 运行方式：直接双击打开 / `npx serve .`（若用 `file://` 注意个别浏览器对模块脚本的限制；普通 `<script src>` 一般没问题）

## 验收（自定，非官方）

- [x] 页面上有 **四个** Tab（文案可与 mockup 一致：First–Fourth Tab）
- [x] **默认**第一个 Tab 为激活样式，并显示对应内容
- [x] 点击其它 Tab：只有对应内容可见；激活下划线/字色跟着变
- [x] 用 **JavaScript** 完成切换（不是四个页面跳转，也不是纯 CSS `:target` 凑合——本题目标是练 DOM）
- [x] 浏览器 console 无报错
- [x] 375 / 桌面布局可接受，无横向滚动条（或 Tab 行自洽滚动）
- [x] 建议：Tab 可键盘聚焦；有 `:focus-visible`；进阶可加 ARIA + 方向键
- [x] HTML 过 W3C Nu（脚本语法另用 console / 本地检查）

## 笔记

完整讲解见 [NOTES.md](NOTES.md)（零基础向；含 **`data-tab` 配对为何用、不用时的替代方案**）。一页纸速查：

- **配对**：按钮和面板写同一个 `data-tab`；JS 用 `dataset.tab` 查找另一半。好处是不依赖 DOM 顺序、意图清楚。
- **不用 data-tab 时**：① 按下标 `index` 配对（怕改顺序）；② 只用 `id` + `aria-controls` 查找面板；③ 纯 CSS `:target`（不练 DOM，本题不推荐）。
- **切换**：先清再点亮；`classList` +（本项目）`hidden` / `aria-selected` / roving `tabindex`。
- **脚本**：`defer` 或放 `</body>` 前，避免 DOM 未就绪。
- **键盘**：←→ 循环切换并 `focus`；Home / End 到两端。
- **复习**：`:focus-visible`、布局见 03 / 09 NOTES。
