# 06 · Datepicker UI

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · Layout · CSS · Positioning · Grid |
| 项目网址 | <https://roadmap.sh/projects/datepicker-ui> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a simple datepicker UI using HTML and CSS

**题意**：用 HTML + CSS 做一个「日期选择器」的**界面**（看起来像能选日期，但这题先不做真交互）。

## 目标

> The goal of this project is to help you practice positioning, layout, and styling techniques in CSS. Below is a rough mockup showing the datepicker UI you need to create.

官方还明确说了两件关键的事：

> It will not be a functional datepicker, but a static UI component that you can later enhance with JavaScript.

> No JavaScript Involved, do it with HTML and CSS.

也就是说：**只练排版与定位**；日历可以「打开着」摆在输入框下面，**不用**真的能换月、选日期。以后若要可交互，再加 JS。

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Datepicker UI 参考图：输入框 + 日历图标按钮 + 下方绝对定位的月历网格](mockup.png)

从图与标注能拆出这些块：

| 区域 | 内容 | 布局要点 |
| --- | --- | --- |
| 输入行 | 占位文案 `dd / mm / yyyy` + 右侧日历图标按钮 | 一行里：输入框 + 按钮；可用 Flex，或把按钮叠在 input 右侧 |
| 月历面板 | 挂在输入框**下方** | mockup 标注：**absolutely positioned element**（相对外层 `relative` 容器定位） |
| 面板顶栏 | `‹` · `December 2022` · `›` | Flex 三栏：左右箭头、中间月份标题 |
| 星期行 | `S M T W T F S` | 7 列 |
| 日期格 | 1–31；月初前几天为空 | **CSS Grid `grid-template-columns: repeat(7, 1fr)`**；空格可用空格子占位 |

> 原图地址：<https://assets.roadmap.sh/guest/datepicker-ui-7l480.png>

官方还说：

> Feel free to customize the colors, fonts, and overall design to match your style.

所以：**配色字体可自由发挥**；结构上要对齐「输入行 + 下方月历」和 7 列网格。

## 官方要求

这题**没有提交 checklist**（和 04 / 05 一样），页面上主要是：

1. 只用 **HTML + CSS** 做 datepicker **UI**（静态组件）。
2. **不要**做成能换月/选日的完整功能（那是以后加 JS 的事）。
3. 重点练 **positioning、layout、styling**；可对照 mockup。
4. 颜色、字体、整体风格可自定义。

> ⚠️ 下面「验收」是**我们自己补的**，不是官方硬性清单。

## 提示

- 外层包一个 `.datepicker { position: relative; }`，月历用 `position: absolute; top: 100%; left: 0;`（或略加 `margin-top`）贴在输入框下方 —— 对应 mockup 的「absolutely positioned element」。
- 日期区用 **Grid 七列**：`display: grid; grid-template-columns: repeat(7, 1fr);`，星期行也可以同一套 7 列。
- 某月若 1 号不是周日：前面用**空的格子**（空 `<div>` / `<span>`）占位，别把 1 硬挤到第一格。
- 图标：可用内联 SVG、Unicode（📅）、或小图片；放在 `<button type="button">` 里更合适（即使这题点了不做事）。
- 输入框：`<input type="text" placeholder="dd / mm / yyyy" readonly>` 即可（静态 UI，不必真输入）；若用 `type="date"` 会冒出浏览器自带控件，和「自己画日历」目标不一致，**建议别用**。
- 箭头、按钮若可聚焦：加 `:focus-visible`；本页若几乎无可聚焦控件以外的交互，至少保证 Tab 顺序合理。
- **禁止引入 JS**（官方写明 No JavaScript）。
- 组件样式挂在 `.datepicker` 上，页面 `body` 只做居中展示，延续 04/05 的可嵌入习惯。
- 别忘 `box-sizing: border-box`；窄屏检查月历不要撑出横向滚动条。

## 实现

- 入口：`index.html`
- 样式：`style.css`（或 `styles.css`，与 HTML 引用一致即可）
- 技术：纯 HTML + CSS（无 JS）
- 运行方式：直接双击打开 / `npx serve .`

## 验收（自定，非官方）

- [x] 有输入行：占位 `dd / mm / yyyy` + 日历图标按钮
- [x] 有月历面板：月份标题、左右箭头、星期行、日期网格
- [x] 日期区为 **7 列** Grid；2026-12 月初 2 个空位，1–31 齐全
- [x] 月历相对输入框定位（`.datepicker` relative + `.calendar-container` absolute）
- [x] **无 JavaScript**
- [x] 组件 `width: min(100%, 20rem)` + body padding；截图未见横向溢出（建议本机再拖 375 确认）
- [x] 按钮有 `:focus-visible`；输入行有 `:focus-within`；Tab 顺序：输入 → 打开日历 → 上月 → 下月
- [x] HTML 过 W3C Nu（`messages: []`）；CSS 语法校验通过（csstree）
- [x] 浏览器 console 无报错（无 JS）

## 笔记

**完整零基础讲解见 [NOTES.md](NOTES.md)**（必读）：datepicker 是什么、为何只做静态 UI、`relative`/`absolute` 挂月历、7 列 Grid、月初空位、`focus-within`、踩坑三段式、读完自检。README 这里只留速查。

### 速查

| 点 | 一句话 |
| --- | --- |
| 目标 | 静态 datepicker UI，练定位与布局，**无 JS** |
| 结构 | `.datepicker` 包住输入行 + 月历（月历必须在里面） |
| 定位 | 外层 `relative`，月历 `absolute; top: calc(100% + …)` |
| 日期 | `grid-template-columns: repeat(7, 1fr)` + 月初 `is-empty` |
| 焦点 | 按钮 `:focus-visible`；输入行 `:focus-within` |
