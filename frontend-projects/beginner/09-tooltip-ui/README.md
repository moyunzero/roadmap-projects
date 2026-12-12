# 09 · Tooltip UI

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · Positioning · Hover Effects |
| 项目网址 | <https://roadmap.sh/projects/tooltip-ui> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a tooltip for navigation items using only HTML and CSS

**题意**：只用 **HTML + CSS**（不要 JS）给导航项做 **tooltip**：鼠标悬停时，在条目**上方**弹出一小段说明。

## 目标

> The goal of this project is to help you understand how to use CSS for dynamic UI effects. You will learn how to position elements relative to each other, create smooth transitions, and make your navigation more interactive and user-friendly.

官方对成品的描述：

> … create a tooltip that appears **above** navigation items when **hovered**, using only HTML and CSS. A tooltip is a small pop-up box that provides additional information about a navigation item when a user hovers over it. This project will focus on mastering **CSS positioning**, **hover effects**, and creating visually appealing tooltips **without relying on JavaScript**.

也就是说：

| 要做 | 不要做 |
| --- | --- |
| 导航项悬停时上方出现气泡说明 | 用 JS 控制显示/隐藏 |
| 练 `position`（relative + absolute）与 `:hover` | 做成完整站点 / 路由跳转 |
| 样子接近 mockup（可自定配色字体） | 必须像素级抄死 |
| **加分**：fade-in / slide-in / scale-in 等动画 | 官方硬性要求动画（加分项） |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Tooltip UI 参考图：悬停 Projects 时上方出现带尖角的黑底白字气泡](mockup.png)

从图与标注能拆出这些块：

```text
        ┌─────────────────────────────────┐
        │  Here is everything I have built │  ← 黑底白字气泡
        └───────────────▼─────────────────┘      下方小三角指向导航项
              Home  ·  Projects  ·  Blog
                         ↑ 当前悬停
```

| 区域 | 内容 | 布局 / 交互要点 |
| --- | --- | --- |
| 外层卡片 | 浅底、圆角、细边框，内容居中 | 页面展示用；样式可挂在组件容器上 |
| 导航行 | `Home` · `Projects` · `Blog`（中间用小圆点分隔） | 横排；每一项是可悬停的触发器 |
| Tooltip | 文案示例：`Here is everything I have built` | **在条目上方**；黑底、白字、圆角；底部有向下尖角对准该条目 |
| 触发 | 悬停（mockup 画的是 Projects） | **纯 CSS**；建议同时照顾键盘 `:focus-visible` |

> 原图地址：<https://assets.roadmap.sh/guest/tooltip-zh8gm.png>

官方加分：

> Bonus points for different animations for the tooltip, such as fade-in, slide-in, or scale-in effects.

## 官方要求（汇总）

这题**没有**像 01–03 那样的提交 checklist，页面上主要是：

1. 只用 **HTML + CSS** 做导航 tooltip（**无 JavaScript**）。
2. 悬停时气泡出现在导航项**上方**。
3. 重点练 **positioning**、**hover effects**。
4. 动画（fade / slide / scale）为 **bonus**，鼓励做，不是硬门槛。

> ⚠️ 下面「验收」是**我们自己补的**，不是官方硬性清单。

## 提示

- 每个导航项外包一层（如 `.nav-item`），设 `position: relative`；tooltip 用子元素或 `::before` / `::after` 做 `position: absolute`，用 `bottom: 100%` + `left: 50%` + `transform: translateX(-50%)` 居中挂在上方（尖角可用第二个伪元素或 border 三角，05 气泡尖角同类手法）。
- 默认隐藏：`opacity: 0` / `visibility: hidden`（或 `scale(0.95)`）；`.nav-item:hover .tooltip`（以及 `:focus-within`）再显示。纯用 `display: none` ↔ `block` 时 **transition 往往无效**，要动画更宜用 opacity/visibility/transform。
- **建议**键盘也能看到：链接可聚焦时用 `:focus-visible` 或父级 `:focus-within` 显示同一套 tooltip，避免只有鼠标能用。
- 文案：Projects 可用 mockup 那句；Home / Blog 可各写一句简短说明，方便演示「每项不同内容」。
- 分隔圆点：可用中间字符 `·`、伪元素，或很小的 `<span>`；别误伤点击热区。
- `pointer-events`：隐藏的气泡不要挡住下面的点击；显示时注意不要一移开就「够不着」。
- 窄屏：气泡别撑出横向滚动条；过长文案可 `max-width` + 换行。
- **禁止引入 JS**（题面：only HTML and CSS）。

## 实现

- 入口：`index.html`
- 样式：`style.css`（或 `styles.css`，与 HTML 引用一致即可）
- 技术：纯 HTML + CSS（无 JS）
- 运行方式：直接双击打开 / `npx serve .`

## 验收（自定，非官方）

- [x] 有横向导航：至少含 Home / Projects / Blog（或等价三项）
- [x] 悬停某一项时，**上方**出现 tooltip（含可读文案）
- [x] 气泡有指向该条目的尖角（或等价视觉锚点）；水平大致居中于该条目
- [x] **无 JavaScript**；用 CSS positioning + `:hover`（等）完成
- [x] 建议：键盘聚焦时也能看到 tooltip（`:focus-visible` / `:focus-within`）
- [x] 建议：至少一种出现动画（opacity / transform transition）
- [x] 375 / 桌面无横向滚动条；气泡不严重裁切或可接受换行
- [x] HTML 过 W3C Nu；浏览器 console 无报错

## 笔记

完整讲解见 [NOTES.md](NOTES.md)（零基础向；读完应不必再翻官方长文）。下面是一页纸速查：

- **锚点**：`.navigation-item { position: relative }`，气泡 `position: absolute`。
- **上方**：用 `bottom: 100%`（不是 `top: 100%`）+ `left: 50%` + `translateX(-50%)` 居中；`margin-bottom` 给尖角留缝。
- **尖角**：`.tooltip::after` + 透明 border，只留 `border-top-color` 与气泡同色。
- **显隐**：`opacity` + `visibility`（可 transition）；避免 `display: none`。悬停用 `:hover`，键盘用 `:focus-within`。
- **动画**：同一条 `transform` 里写 `translateX(-50%) translateY(…)`，别写两行互相覆盖。
- **复习**：relative/absolute、border 三角、`:focus-visible` 见 04 / 05 / 06 NOTES。
