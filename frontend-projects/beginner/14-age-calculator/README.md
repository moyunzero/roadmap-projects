# 14 · Age Calculator

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · JavaScript · DOM Manipulation · Package Management |
| 项目网址 | <https://roadmap.sh/projects/age-calculator> |
| 状态 | ✅ 已完成 |

**原文题目**：Create an age calculator using HTML, CSS, and JavaScript  
（页面标题：Build an Age Calculator App with JavaScript）

**题意**：做一个年龄计算器——用 **JavaScript 日期选择器**选生日（不要用浏览器默认的 `<input type="date">`），用 **Luxon** 算出精确年龄（年 / 月 / 日），提交后在**同一页**显示结果，并做基本校验。顺便练 **npm 引入外部包**。

## 目标

官方对练习重点的描述：

> The goal of this project is to help you learn how to use external packages using **npm**. The user inputs their birthdate via a **JavaScript Datepicker**, and the app calculates and displays their exact age, including years and months, using **Luxon**.

也就是说：

| 要做 | 不必纠结 |
| --- | --- |
| 表单 + **JS 日期选择器**选生日 | 只用原生 `<input type="date">` 当唯一选日方式（官方要求 avoid） |
| 用 **Luxon** 算年龄：**years + months + days** | 自己手搓闰年/跨月日历算法当主方案 |
| 点 Calculate / 提交后，**同页**显示结果 | 跳到新页面、必须后端 |
| 基本校验：日期合法（如不能是未来、不能空） | 像素级抄死圆角 |
| 简单好看、窄屏可用 | 必须上 React / 完整日历组件库（可用轻量 datepicker，也可在 06 静态 UI 上接 JS） |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Age Calculator 参考图：标题、生日输入、Calculate 按钮、下方年龄文案](mockup.png)

从图里能拆出这些块：

```text
              Age Calculator

Enter your birth date:
┌─────────────────────────────────────┐
│ 21/11/2002                      📅  │  ← 日期输入行（右侧日历图标）
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│            Calculate                │  ← 深灰圆角按钮
└─────────────────────────────────────┘

You are 21 years 10 months old          ← 同页结果（mockup 示意）
```

| 区域 | 内容 | 要点 |
| --- | --- | --- |
| 标题 | Age Calculator | 居中即可 |
| 标签 | Enter your birth date: | 有可见 `<label>` |
| 选日 | 显示日期 + 右侧日历图标 | **不要**把原生 `type="date"` 当官方要求的 Datepicker；用 JS 打开的日历（可参考 [06 Datepicker UI](../06-datepicker-ui/) 再加交互，或引入轻量 datepicker 包） |
| 按钮 | Calculate | 提交表单 / 触发计算 |
| 结果 | `You are … years … months … old` | mockup 只写了年+月；**官方要求还要 days** → 建议显示年、月、日，例如 `You are 21 years, 10 months and 3 days old` |

> 原图地址：<https://assets.roadmap.sh/guest/age-calculator-do1un.png>

## 官方要求（汇总）

页面 Requirements 原文要点：

1. 表单里用 **JavaScript datepicker** 输入生日（**avoid the default HTML date picker**）。
2. 用 **Luxon** 计算精确年龄：**years, months, and days**。
3. 用户提交后，在**同一页**展示结果。
4. **基本校验**：生日合法（空值、格式错、未来日期等要拦住并提示）。
5. 简单样式，视觉可用、**responsive**。

练习收获（官方）：日期时间用 Luxon 处理、datepicker 收用户输入、日期运算、简单 UI；并熟悉 **npm 装外部包**。

> ⚠️ 下面「验收」是**我们自己补的**。高度动画等非必须。

## 提示

- **Luxon**：用 npm 安装（如 `luxon`），在脚本里 `DateTime.from…` 与 `diff` / `Interval` 之类算出年、月、日差。本地可用 Vite / 简单 bundler，或官方文档推荐的引入方式；**不要**假装用了 Luxon 却只写原生 `Date` 减法应付验收。
- **Datepicker**：官方明确避开默认 HTML date picker。可选路径：  
  - 在 06 的静态月历上接 JS（换月、点日、写入输入框）；  
  - 或 npm 装一个轻量 datepicker，再和 Luxon 配合。  
  输入框建议 `type="text"` + `readonly`（或等价），由选择器写入 `dd/mm/yyyy` 这类展示。
- **校验**：未选日期 → 提示；选了未来日期 → 提示；非法日期（若允许手改）→ 提示。可用一段可见错误文案 + `aria-live` / `aria-invalid`（作品集建议）。
- **结果**：提交后更新同一页的结果节点；未计算前可空白或占位。
- **表单**：`<form>` + `preventDefault`，避免整页刷新；Calculate 用 `<button type="submit">`。
- **无障碍**：可见 label；日历按钮可键盘操作；`:focus-visible`；不要用 `order` 打乱焦点顺序。
- **文件**：至少 `index.html` + `style.css` + 入口 JS；有 npm 时保留 `package.json`。运行：`npm install` 后按你选的工具启动 / `npx serve`（若产物是静态文件）。

## 实现

- 入口：`index.html`（或 bundler 约定入口）
- 样式：`style.css`
- 脚本：需 JS + **Luxon**（npm）
- 技术：HTML + CSS + 原生 JavaScript + Luxon；JS Datepicker（自写或库）
- 运行方式：按所选工具（`npm install` → dev/build）；纯静态时也可 CDN 引入 Luxon——但官方目标是练 **npm**，**建议走 npm**

## 验收（自定，非官方）

- [x] 有标题、生日输入（带日历交互）、Calculate、同页结果区
- [x] **未使用**「仅靠原生 `<input type="date">`」作为官方要求的 Datepicker 方案
- [x] 使用 **Luxon** 计算年龄，结果含 **years、months、days**
- [x] 提交后同页显示（不整页跳转）；表单有基本校验（空 / 非法 / 未来等）
- [x] 视觉接近 mockup：居中卡片感、输入行、深色 Calculate 按钮、下方一句结果
- [x] 通过 npm 安装依赖（有 `package.json`）；console 无报错；375 无横向滚动条
- [x] 建议：可见 label、键盘可完成选日与提交、错误提示可读
- [x] HTML 过 W3C Nu（脚本打包进页面时以最终 HTML 为准）

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **跑法**：本目录 `npm install` → `npm run dev`（不要双击 html）。
- **选日**：`flatpickr` + `type="text"`；`disableMobile: true`；避开原生 `type="date"`。
- **算年龄**：Luxon `today.diff(birth, ["years","months","days"]).toObject()`，再 `Math.floor`。
- **提交**：`preventDefault`；无日期 / 非法 / 未来 → `#error`；成功 → `#result`。
- **图标**：`.birth-field` relative + `.calendar-icon` absolute；`pointer-events: none`。
- **Git**：忽略 `node_modules/`、`dist/`（见本目录 `.gitignore`）。
- **复习**：事件 / DOM 见 10；表单反馈见 12。
