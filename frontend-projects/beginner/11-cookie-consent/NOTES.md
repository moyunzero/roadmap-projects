# 11 · Cookie Consent — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [10 · Tabs](../10-simple-tabs/NOTES.md) 练过选元素和点击之后，本题继续用 JS，并第一次认真用上 **`localStorage`（本地持久化）**。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**（前面讲过的从简）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [HTML：弹层结构与无障碍](#4-html弹层结构与无障碍)
5. [CSS：固定在右下角的黑卡片](#5-css固定在右下角的黑卡片)
6. [核心：localStorage 记住用户选择](#6-核心localstorage-记住用户选择)
7. [本项目：接受 vs 关闭，存了什么](#7-本项目接受-vs-关闭存了什么)
8. [坑：为什么 img 写 color 不生效](#8-坑为什么-img-写-color-不生效)
9. [踩坑合集](#9-踩坑合集)
10. [读完自检](#10-读完自检)
11. [参考资料](#11-参考资料)

---

## 1. 用大白话说：这题在干什么

### 是什么：Cookie Consent（Cookie 同意提示）

很多网站一打开会在角落冒出一块提示：「我们会用 Cookie……」；你点同意（或关掉）后，提示消失。做得好的站点还会**记住**你的选择，下次进来不再烦你。

官方要你练：

- DOM：找到弹层、按钮  
- 事件：点击后隐藏  
- **加分（本题已做）**：用 `localStorage`（或 cookie）持久化  

本项目还做了：右下黑卡片贴近 mockup、简单 `role="dialog"`、出现时焦点落到主按钮。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
┌─────────────────────────────────────┐
│  Welcome…（普通页面内容）             │
│                                     │
│                  ┌────────────────┐ │
│                  │ 🍪         ×   │ │
│                  │ Cookie Consent │ │
│                  │ We use cookies…│ │
│                  │ [I like Cookies]│ │
│                  └────────────────┘ │
│                     ↑ 视口右下角      │
└─────────────────────────────────────┘
```

---

## 3. 文件从哪开始读

```text
11-cookie-consent/
├── index.html
├── style.css
├── script.js
├── cookie.png      ← 曲奇图标（深色图，CSS 里用滤镜变白）
├── mockup.png
├── README.md
└── NOTES.md
```

打开：双击 `index.html`，或本目录 `npx serve .`。

---

## 4. HTML：弹层结构与无障碍

```html
<div
  class="dialog"
  role="dialog"
  aria-modal="false"
  aria-labelledby="cookie-title"
  aria-describedby="cookie-desc"
>
  <div class="dialog-header">
    <img src="cookie.png" alt="" width="40" height="40">
    <button type="button" class="dialog-close" aria-label="Close cookie notice">×</button>
  </div>
  <div class="dialog-body">
    <h2 id="cookie-title" class="dialog-title">Cookie Consent</h2>
    <p id="cookie-desc">We use cookies to improve your user experience.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="dialog-accept">I like Cookies</button>
  </div>
</div>
```

| 写法 | 干什么 |
| --- | --- |
| `role="dialog"` | 标明这是对话框式提示 |
| `aria-labelledby` / `aria-describedby` | 标题、说明和弹层绑在一起 |
| `aria-modal="false"` | 本题不挡住整页操作（不是强制模态）；若做成必须先处理才能点后面，可改 `true` 并考虑焦点陷阱（进阶） |
| `alt=""` | 曲奇图当装饰，避免读屏多念一声 |
| `aria-label` 在关闭键 | 可见的是「×」，读屏需要完整名字 |
| `type="button"` | 不是表单提交 |

页面主体 `.main` 只是演示背景，不是重点。

**复习**：`defer` 见 [10 NOTES §8](../10-simple-tabs/NOTES.md)。

---

## 5. CSS：固定在右下角的黑卡片

### 是什么：`position: fixed`

相对**浏览器视口**定位，滚动页面时卡片仍钉在屏幕一角。

```css
.dialog {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 1000;
  width: min(20rem, calc(100% - 2.5rem));
  background: #111;
  color: #fff;
  /* … */
}
```

| 属性 | 干什么 |
| --- | --- |
| `right` + `bottom` | 贴右下（mockup 位置） |
| `z-index` | 盖在正文上面 |
| `min(20rem, calc(100% - 2.5rem))` | 大屏有上限，小屏左右留边，少横滚 |
| `.dialog.hidden { display: none }` | 和 JS 的 `classList.add("hidden")` 配合 |

正中弹出会写成 `top/left: 50%` + `translate(-50%, -50%)`；本题按 mockup 用右下，不要两套定位混用。

`:focus-visible`、Flex 等见前面项目。

---

## 6. 核心：`localStorage` 记住用户选择

### 是什么：`localStorage`

浏览器在本机给**这个网站**准备的一小块「记事本」：

- 存进去的字符串，**关掉标签再开还在**（同一浏览器、同一源）  
- 不是服务器数据库；清站点数据 / 换浏览器会没  

常用 API：

```js
localStorage.setItem("cookieConsent", "accepted"); // 存
localStorage.getItem("cookieConsent");             // 取；没有则 null
localStorage.removeItem("cookieConsent");          // 删（调试常用）
```

### 和 Cookie 的差别（了解）

| | `localStorage` | HTTP Cookie |
| --- | --- | --- |
| 谁自动带上请求 | 不会 | 会发给服务器 |
| 容量 | 更大（约数 MB 级，视浏览器） | 很小 |
| 本题 | ✅ 够用且简单 | 也能做官方说的 bonus |

官方写「cookies **or** local storage」——选 `localStorage` 完全合格。

### 基本流程（人话）

```text
打开页面
   │
   ├─ storage 里已是「接受过」？ ──是──→ 隐藏弹层，结束
   │
   └─ 否 → 显示弹层，焦点给主按钮
              │
              ├─ 点「I like Cookies」→ 写入接受 → 隐藏
              └─ 点 × → （本项目）写入拒绝 → 隐藏；下次是否再出现见下一节
```

---

## 7. 本项目：接受 vs 关闭，存了什么

对照 [script.js](script.js)：

```js
const STORAGE_KEY = "cookieConsent";

function hideBanner() {
  dialog.classList.add("hidden");
}

function acceptConsent() {
  localStorage.setItem(STORAGE_KEY, "accepted");
  hideBanner();
}

function rejectConsent() {
  localStorage.setItem(STORAGE_KEY, "rejected");
  hideBanner();
}

if (localStorage.getItem(STORAGE_KEY) === "accepted") {
  hideBanner();
} else {
  dialogAccept.focus();
}

dialogAccept.addEventListener("click", acceptConsent);
dialogClose.addEventListener("click", rejectConsent);
```

### 当前行为（请记清）

| 用户动作 | storage 里的值 | 立刻 | **刷新后再来** |
| --- | --- | --- | --- |
| 点「I like Cookies」 | `"accepted"` | 隐藏 | **不再显示** |
| 点 × | `"rejected"` | 隐藏 | **还会再显示**（因为进页只判断 `=== "accepted"`） |
| 从未点过 | `null` | 显示 | 显示 |

这是一种产品选择：**只有明确接受才永久关掉**；关掉只等于「这次先走开」，刷新还能再问。

### 若你想改成别的策略

| 目标 | 改法 |
| --- | --- |
| × 和接受一样，下次都不再弹 | 关闭也调用 `acceptConsent()`，或进页改成：只要 `getItem` 有值就 `hideBanner()` |
| × 只关这一次，连 `rejected` 都不存 | 关闭只 `hideBanner()`，不写 storage（或用 `sessionStorage`，关浏览器就忘） |

**建议**：选定一种，在 README/笔记里写死，避免自己都忘了「为什么刷新又出来了」。

### 进页焦点

```js
dialogAccept.focus();
```

弹层要出现时，把键盘焦点放到主按钮，Tab / 回车更好用。若已 `accepted` 并隐藏，就不要 focus 隐藏按钮。

---

## 8. 坑：为什么 `img` 写 `color` 不生效

### 现象

曲奇图标是深色 PNG，黑底上看不清。于是写：

```css
.dialog-header img {
  color: #fff; /* 无效 */
}
```

图标还是深色。

### 原因

`color` 管的是**文字颜色**，以及使用 `currentColor` 的 SVG 描边/填充。  
`<img src="….png">` 显示的是图片文件里的**像素**，不会被 `color` 染色。

### 改法（本题采用滤镜）

```css
.dialog-header img {
  filter: brightness(0) invert(1); /* 近似变成白色剪影 */
}
```

其它办法：换白色 PNG、改用内联 SVG（`fill="currentColor"` 再设 `color`）、或直接用 emoji 🍪。

---

## 9. 踩坑合集

### 坑 1：每次刷新弹层都在

- **现象**：点过接受仍出现。  
- **原因**：只 `classList.add("hidden")`，没 `setItem`；或键名写错；或进页没读 storage。  
- **改法**：接受时写入；进页 `getItem === "accepted"` 则隐藏。调试用 `removeItem` 再测。

### 坑 2：点了 × 刷新又出来，以为 bug

- **现象**：关闭后刷新又见弹层。  
- **原因**：本项目故意只认 `accepted`（见 §7）。  
- **改法**：若不想再问，改策略（上一节表格）。

### 坑 3：HTML 多写了 `</div>`

- **现象**：结构错乱，校验失败。  
- **原因**：`</main>` 后再多一个闭合。  
- **改法**：标签成对；用 W3C Nu 扫一眼。

### 坑 4：弹层在正中，和 mockup 不符

- **现象**：`top/left: 50%` 居中。  
- **改法**：`right` + `bottom` 的 `fixed`。

### 坑 5：`color` 改不了 PNG

- **现象**：见 §8。  
- **改法**：`filter` / 换图 / SVG。

### 坑 6：脚本太早执行

- **现象**：`querySelector` 为 `null`，一点就报错。  
- **改法**：`defer` 或脚本放 `</body>` 前（10 题同理）。

---

## 10. 读完自检

1. `localStorage.setItem` / `getItem` 各在什么时机调用？  
2. 本项目点 × 和点接受，刷新后的行为有何不同？为什么？  
3. `position: fixed` 和 `absolute` 差在哪（相对谁定位）？  
4. 为什么给 PNG 写 `color: #fff` 没用？`filter` 做了什么？  
5. `aria-label` 为什么要加在关闭按钮上？

做完对照：

- [ ] 首次出现右下黑卡片；接受后消失  
- [ ] 接受后刷新不再出现；可用 `removeItem` 恢复测试  
- [ ] 关闭行为符合你选的策略（并自知）  
- [ ] 图标在黑底上可见；按钮可键盘聚焦  

---

## 11. 参考资料

- [MDN: Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN: position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position)
- [MDN: filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/filter)
- [MDN: Using the dialog role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/dialog_role)
- [MDN: script defer](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#defer)

相关前作：[10 · DOM 与事件](../10-simple-tabs/NOTES.md) · [09 · 显隐与焦点](../09-tooltip-ui/NOTES.md)
