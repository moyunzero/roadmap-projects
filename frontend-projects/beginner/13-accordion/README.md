# 13 · Accordion

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · JavaScript · DOM Manipulation |
| 项目网址 | <https://roadmap.sh/projects/accordion> |
| 状态 | ✅ 已完成 |

**原文题目**：Create an accordion component using HTML, CSS, and JavaScript  
（页面标题：Build an Accordion Component with JavaScript）

**题意**：做「手风琴 / FAQ」组件——一排问题标题，点开一个，展开对应答案；**同时只开一项**，点新的会收起原来打开的那项。

## 目标

官方对成品的描述：

> … create an accordion component that displays a list of **questions or headings**. When a user clicks on a question, its corresponding answer or content section will **expand** while **collapsing any previously opened section**. This allows **only one section to be open at a time**, keeping the UI clean and organized.

练习重点：

> … practice **DOM manipulation**, **event handling**, and implementing responsive design patterns using JavaScript.

也就是说：

| 要做 | 不必纠结 |
| --- | --- |
| 多段「标题 + 可展开内容」 | 必须用框架 / 组件库 |
| 点击展开；**同时只开一个**（开新的要关掉旧的） | 必须多项同时展开（那是另一种模式） |
| 练选元素、点事件、改 class / 显隐 | 像素级抄死圆角半径 |
| 建议：键盘可用、`aria-expanded` | 官方正文未强制 ARIA（作品集建议做） |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Accordion 参考图：FAQ 列表，第一项展开，其余黑条收起](mockup.png)

从图里能拆出这些块：

```text
Frequently Asked Questions
Here are some of the frequently asked questions

┌─────────────────────────────────────────┐
│ What is roadmap.sh?                   v │  ← 黑底白字标题行 + 右侧箭头
├─────────────────────────────────────────┤
│ roadmap.sh is a community effort to…    │  ← 白底黑边展开区（仅当前项）
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ What are the plans for roadmap.sh?    v │  ← 收起：只有黑条
└─────────────────────────────────────────┘
…（共约 6 条，样式同上）
```

| 区域 | 内容 | 要点 |
| --- | --- | --- |
| 页头 | 大标题 FAQ + 一行副标题 | 普通排版即可 |
| 每一项 | 黑底圆角标题条 + 右侧 `v` / chevron | 整条可点（建议用 `<button>`） |
| 展开态 | 标题条下方白底、细黑边、圆角内容区 | 显示该题答案 |
| 收起态 | 只见黑条 | 内容隐藏 |
| 默认 | mockup 画的是**第一项已展开** | 刷新后也可默认全收起，二选一写清即可；建议默认展开第一项以贴图 |
| 交互规则 | 点另一项 → 展开它并收起当前打开的 | **互斥**（accordion 经典行为） |

Mockup 中的问题文案（可原样用，也可自拟同等数量）：

1. What is roadmap.sh?  
2. What are the plans for roadmap.sh?  
3. How is roadmap.sh built?  
4. Can I use roadmap.sh in my team?  
5. How can I create custom roadmaps?  
6. Is roadmap.sh really 7th most starred project on GitHub?  

> 原图地址：<https://assets.roadmap.sh/guest/accordion-rbvpo.png>

## 官方要求（汇总）

这题**没有**像 01–03 那样的提交 checklist，页面上主要是：

1. 使用 **HTML + CSS + JavaScript**。
2. 列表式问答 / 标题手风琴。
3. 点击展开对应内容，并**收起其它已打开项**（同时只开一个）。
4. 练习：DOM、事件；注意窄屏可用。

> ⚠️ 下面「验收」是**我们自己补的**。高度动画与 ARIA 为建议项。

## 提示

- **结构**：每项一个容器（如 `.accordion-item`），内含 `<button class="accordion-trigger">` + 面板 `.accordion-panel`。按钮与面板可用 `aria-controls` / `id` 配对（类似 10 的 tabs）。
- **互斥逻辑**：点击时先给**全部**项去掉打开 class / 把 `aria-expanded="false"`，再只给当前项设为打开；或：若点的是已打开项，则全部收起（可选「再点一次关闭」）。
- **显隐**：用 `.is-open` 控制面板 `display` / `grid-template-rows` / `max-height`；**建议**做一点展开高度过渡（`grid-template-rows: 0fr → 1fr` 或谨慎使用 `max-height`）。
- **箭头**：右侧 chevron；打开时可 `rotate(180deg)` 表示方向变化。
- **无障碍（建议）**：触发器用 `<button type="button">`；`aria-expanded="true|false"`；面板 `role="region"` + `aria-labelledby` 指向按钮 id。不要用可聚焦的 `<div onclick>` 当唯一控件。
- **焦点**：`:focus-visible`；不要用 `order` 打乱多个按钮的视觉/Tab 顺序。
- 样式贴近 mockup：黑条白字、项与项之间留缝、内容区白底描边。
- 文件：`index.html` + `style.css` + `script.js`（`defer`）。

## 实现

- 入口：`index.html`
- 样式：`style.css`
- 脚本：`script.js`（**需要 JS** 做展开/互斥）
- 技术：HTML + CSS + 原生 JavaScript
- 运行方式：直接双击打开 / `npx serve .`

## 验收（自定，非官方）

- [x] 有多段手风琴项（建议 ≥3，贴 mockup 可用 6 题）
- [x] 点击标题可展开对应内容
- [x] **同时最多一项打开**：打开新项时旧项收起
- [x] 视觉接近 mockup：黑标题条 + 展开白内容区；有展开指示（箭头等）
- [x] 用 JS 切换（不是六个永远全开的静态页）
- [x] 建议：`<button>` + `aria-expanded`；可键盘聚焦；可选高度动画
- [x] 浏览器 console 无报错；375 无横向滚动条
- [x] HTML 过 W3C Nu

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **结构**：每项 `.accordion-item` → 整条 `<button class="accordion-trigger">` + `.accordion-panel`（问题文字在按钮里，不要拆成 h2 + 只包箭头的小按钮）。
- **互斥**：点击时先记下当前是否已开 → 全部 `remove("is-open")` + `aria-expanded="false"` → 若刚才是关的再给当前项加 `is-open`。
- **显隐**：`.accordion-item:not(.is-open) .accordion-panel { display: none }`；不要用未同步的 `hidden` 属性打架。
- **箭头**：`chevron-down` / `chevron-up` 两张图，CSS 按 `is-open` 显隐（不必改 `src`，也不必 `rotate`）。
- **a11y**：`type="button"`、`aria-expanded`、`aria-controls`、面板 `role="region"` + `aria-labelledby`；`:focus-visible`；装饰图 `alt=""`。
- **复习**：事件 / classList / defer 见 10 NOTES。
