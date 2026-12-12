# 11 · Cookie Consent

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · JavaScript · DOM Manipulation |
| 项目网址 | <https://roadmap.sh/projects/cookie-consent> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a simple cookie consent banner using JavaScript

**题意**：用 **HTML + CSS + JavaScript** 做网站常见的 **Cookie 同意弹层**：用户打开页面时出现提示；点同意后弹层消失。

## 目标

官方开篇：

> This project is designed to introduce you to basic **DOM manipulation** and **event handling** in JavaScript.

成品要求大意：

> Many websites display a cookie consent popup… create a simple cookie consent popup that appears when the user visits the page. The popup will include a **message** and a **button to accept** the consent. Once accepted, the popup will **disappear**.

加分项：

> Bonus points if you **persist** the user's consent using **cookies or local storage** and prevent the popup from appearing on **subsequent visits**.

也就是说：

| 要做 | 不必纠结 |
| --- | --- |
| 进页显示同意弹层（文案 + 接受按钮） | 真对接分析/广告 Cookie、CMP 合规全套 |
| 点接受后弹层消失 | 必须用后端存同意状态 |
| 练选元素、点事件、改 DOM 显隐 | 像素级抄死背景线框站 |
| **加分**：`localStorage` / cookie 记住选择，下次不再弹出 | 官方硬性要求持久化（强烈建议做） |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Cookie Consent 参考图：页面右下角黑底弹层，含曲奇图标、关闭、文案与白色同意按钮](mockup.png)

从图里能拆出这些块：

```text
┌────────────────────────────────────────────┐
│  （浅灰线框示意的普通网页，被弹层盖住一部分）   │
│                                            │
│                      ┌──────────────────┐  │
│                      │ 🍪            ✕  │  │  ← 图标 + 关闭
│                      │ We use cookies   │  │
│                      │ to improve your  │  │
│                      │ user experience. │  │
│                      │                  │  │
│                      │ [ I like Cookies ]│  │  ← 白底圆角主按钮
│                      └──────────────────┘  │
│                         ↑ 大致在视口右下角   │
└────────────────────────────────────────────┘
```

| 区域 | 内容 | 要点 |
| --- | --- | --- |
| 背景页 | mockup 用灰块示意整页 | 可做简单占位布局，或任意静态内容；重点是弹层 |
| 弹层卡片 | 黑底、白字、圆角、阴影感 | `position: fixed` 贴在右下（或底栏，按 mockup） |
| 曲奇图标 | 左上圆形图标 | 可用 emoji / SVG / 小图 |
| 关闭 ✕ | 右上角 | 点了也应关掉弹层（是否写入「已同意」可自定；建议与接受同样持久化，或仅本次关闭——NOTES 里写清你的选择） |
| 文案 | `We use cookies to improve your user experience.` | 可原样用 |
| 主按钮 | `I like Cookies` | 白底黑字；点击 → 隐藏弹层（+ 建议写入 storage） |

> 原图地址：<https://assets.roadmap.sh/guest/cookie-consent-banner-07etz.png>

## 官方要求（汇总）

这题**没有**像 01–03 那样的提交 checklist，页面上主要是：

1. 使用 **HTML + CSS + JavaScript**。
2. 访问页面时出现 **cookie consent 弹层**（说明文案 + 接受按钮）。
3. 用户接受后弹层 **消失**。
4. 练习：**DOM** 与 **事件**。
5. **Bonus**：用 cookie 或 **localStorage** 记住同意，再次访问不再弹出。

> ⚠️ 下面「验收」是**我们自己补的**；持久化与无障碍为强烈建议。

## 提示

- **结构**：页面主体随便；弹层单独一块（如 `.cookie-banner`），默认可用 class 控制显示，或由 JS 在「未同意」时再插入/显示。
- **定位**：`position: fixed; right: …; bottom: …; z-index` 提到上层，避免被正文盖住。
- **接受**：`button` 上 `click` → 给弹层加 `.is-hidden` / `hidden`，或 `remove()`。
- **持久化（建议）**：
  ```js
  localStorage.setItem("cookieConsent", "accepted");
  // 进页时：
  if (localStorage.getItem("cookieConsent") === "accepted") { /* 不显示 */ }
  ```
  调试时可在控制台 `localStorage.removeItem("cookieConsent")` 再刷新，弹层应回来。
- **关闭 ✕**：与「接受」同样写入 storage，或仅 `sessionStorage` / 仅关 UI 不持久——选定一种并在笔记里写明。
- **建议（无障碍）**：弹层可用 `role="dialog"` + `aria-labelledby` / `aria-describedby`；出现时把焦点移到弹层内（主按钮或关闭键）；关闭后把焦点还回触发前位置（进页场景可还回 `body` 或跳过链）。Trap 焦点是进阶，本 beginner 可不做完整焦点陷阱。
- `:focus-visible` 给按钮；窄屏弹层 `max-width: calc(100% - 2rem)`，避免横向滚动。
- 文件：`index.html` + `style.css` + `script.js`（`defer` 或放 body 底）。

## 实现

- 入口：`index.html`
- 样式：`style.css`
- 脚本：`script.js`（**需要 JS**）
- 技术：HTML + CSS + 原生 JavaScript（建议 `localStorage`）
- 运行方式：直接双击打开 / `npx serve .`

## 验收（自定，非官方）

- [x] 首次进入（无已存同意）时，出现同意弹层（文案 + 接受按钮）
- [x] 点击接受后弹层消失
- [x] **建议**：用 `localStorage`（或 cookie）记住同意；刷新 / 再打开不再出现
- [x] mockup 要素大致具备：右下（或等价）固定、黑卡片、主按钮；关闭键可选但建议有
- [x] 用 JS 控制显隐（不是纯 CSS 永远显示）
- [x] 浏览器 console 无报错；375 无横向滚动条
- [x] 建议：按钮可键盘操作；有 `:focus-visible`；弹层有合适的 dialog/aria 语义
- [x] HTML 过 W3C Nu

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **定位**：`position: fixed; right/bottom` + `z-index`；黑卡片 + 白主按钮。
- **持久化**：`localStorage.setItem/getItem`；进页若为 `accepted` 则加 `.hidden`。
- **本项目策略**：接受 → `accepted`（刷新不再弹）；关闭 × → `rejected`（本次藏，刷新还会再问）。想改策略见 NOTES §7。
- **PNG 不能靠 `color` 变白**：用 `filter: brightness(0) invert(1)` 或换图/SVG。
- **a11y**：`role="dialog"` + labelledby/describedby；关闭键 `aria-label`；出现时 `focus()` 主按钮。
- **复习**：`defer`、事件见 10 NOTES。
