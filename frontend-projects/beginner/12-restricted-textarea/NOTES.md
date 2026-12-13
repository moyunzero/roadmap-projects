# 12 · Restricted Textarea — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [10](../10-simple-tabs/NOTES.md) / [11](../11-cookie-consent/NOTES.md) 之后，本题继续练 **输入事件** 和 **实时反馈**。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品三种状态](#2-成品三种状态)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [HTML：label、textarea、计数](#4-htmllabeltextarea计数)
5. [CSS：框内右下角计数 + 达限变红](#5-css框内右下角计数--达限变红)
6. [核心：input 事件与实时字数](#6-核心input-事件与实时字数)
7. [核心：如何拦住超过 250 的输入](#7-核心如何拦住超过-250-的输入)
8. [达限样式：为什么要用 >= 和 class](#8-达限样式为什么要用--和-class)
9. [一点点无障碍](#9-一点点无障碍)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个「留言框」：

- 旁边（本题在框内右下）一直显示 **已经打了多少字 / 最多多少字**  
- 到了上限（mockup 是 **250**）就不能再打  
- 到上限时边框变红（mockup 里字和计数也变红），提醒「满了」

练的是：听用户输入、读 `value.length`、改页面上的数字和 class。

---

## 2. 成品三种状态

对照 [mockup.png](mockup.png)：

| 状态 | 你看到什么 |
| --- | --- |
| 空 | 占位 `Start typing...`，计数 `0 / 250`，黑边 |
| 输入中 | 字数往上加，例如 `91 / 250`，仍黑边 |
| 满 250 | 不能再输入；边框红、正文红、计数红，`250 / 250` |

---

## 3. 文件从哪开始读

```text
12-restricted-textarea/
├── index.html
├── style.css
├── script.js
├── mockup.png
├── README.md
└── NOTES.md
```

---

## 4. HTML：label、textarea、计数

```html
<main class="container">
  <h1>Write your Message</h1>
  <div class="textarea-container">
    <label class="label" for="message">Your message</label>
    <textarea
      id="message"
      class="textarea"
      placeholder="Start typing..."
      maxlength="250"
      aria-describedby="count"
    ></textarea>
    <p class="count" id="count" aria-live="polite">0 / 250</p>
  </div>
</main>
```

| 写法 | 为什么 |
| --- | --- |
| `<label for="message">` | 点文字也能聚焦输入框；读屏有名字（不要只靠 placeholder） |
| `<textarea>` | 多行输入 |
| `maxlength="250"` | 浏览器原生尽量拦住超长输入 |
| `aria-describedby="count"` | 说明「还有一个计数和你有关」 |
| `aria-live="polite"` | 计数变化时，读屏可以播报（不抢话） |

**复习**：`defer` 见 10 NOTES。

---

## 5. CSS：框内右下角计数 + 达限变红

```css
.textarea-container {
  position: relative; /* 计数绝对定位的锚点 */
}

.textarea {
  padding: 0.85rem 0.85rem 2rem; /* 底部留空，字别顶到计数 */
  border: 2px solid #111;
}

.count {
  position: absolute;
  right: 0.75rem;
  bottom: 0.65rem;
  pointer-events: none; /* 点到计数区域仍算点输入框 */
}

.textarea.is-limit {
  border-color: #b91c1c;
  color: #b91c1c;
}

.count.is-limit {
  color: #b91c1c;
}
```

### 是什么：叠在框里的计数

父级 `relative`，计数 `absolute` 贴右下——和 09 tooltip、11 弹层一样的定位思路，只是用途变成「角标」。

`pointer-events: none`：计数不拦截鼠标，避免点右下角点不中输入框。

达限不靠 JS 写 `element.style.borderColor`，而靠加/删 **`.is-limit`**，样式集中在 CSS，更好改、也好同时改计数颜色。

---

## 6. 核心：`input` 事件与实时字数

### 是什么：`input` 事件

用户改输入内容时触发：打字、删除、粘贴、语音输入等都会，比只听 `keyup` 更全。

```js
textarea.addEventListener("input", updateCount);
```

### 更新计数

```js
const len = textarea.value.length;
count.textContent = `${len} / ${MAX}`;
```

| 写法 | 干什么 |
| --- | --- |
| `textarea.value` | 当前框里的字符串 |
| `.length` | 字符个数（本题按「一个码元算一个」，对练习够用） |
| `textContent = …` | 改页面上显示的 `91 / 250` |

进页调用一次 `updateCount()`：防止以后有自动填充时数字还停在 `0 / 250`。

---

## 7. 核心：如何拦住超过 250 的输入

本题两道防线：

### 1）HTML：`maxlength="250"`

浏览器在多数输入路径上直接不让超过。简单、可靠。

### 2）JS 兜底截断

```js
if (len > MAX) {
  textarea.value = textarea.value.slice(0, MAX);
  len = MAX;
}
```

有 `maxlength` 时，正常打字往往进不了这个分支；粘贴或极端情况仍可当保险。

**注意**：前端限制都能被改 HTML 绕过，真业务还要后端校验。本题练的是交互体验。

---

## 8. 达限样式：为什么要用 `>=` 和 class

### 坑：写成 `length > 250`

若同时有 `maxlength="250"`，长度到不了 251，`> 250` **永远假**，红框不会出现。

正确：满格就红：

```js
const atLimit = len >= MAX; // 250 时为 true
textarea.classList.toggle("is-limit", atLimit);
count.classList.toggle("is-limit", atLimit);
```

### 是什么：`classList.toggle(名, 条件)`

第二个参数为 `true` → 确保有这个 class；`false` → 去掉。  
比手写 `if/else` + `add/remove` 短，也比改内联 `style` 干净。

---

## 9. 一点点无障碍

| 做法 | 作用 |
| --- | --- |
| 可见 `label` | 不只靠 placeholder |
| `aria-describedby` | 把计数挂到输入框说明上 |
| `aria-live="polite"` | 字数变化可被播报 |
| `aria-invalid="true"`（达限时） | 提示当前状态有问题（满了） |
| `:focus-visible` | 键盘能看见焦点；**不要**写 `outline: none` 又不管替代样式 |

达限变红是视觉信号；再加上 `aria-invalid`，就不只靠颜色。

---

## 10. 踩坑合集

### 坑 1：`> 250` 导致永不红框

- **现象**：打满 250 边框仍灰/黑。  
- **原因**：有 `maxlength` 时长度到不了 251。  
- **改法**：用 `>= 250`。

### 坑 2：只有边框变红，计数不变

- **现象**：和 mockup 差一截。  
- **原因**：只改了 textarea 的样式。  
- **改法**：计数也 `toggle("is-limit")`。

### 坑 3：字和 `250 / 250` 重叠

- **现象**：右下角糊在一起。  
- **原因**：textarea 底部 padding 不够。  
- **改法**：加大 `padding-bottom`；计数 `pointer-events: none`。

### 坑 4：掐掉 outline

- **现象**：Tab 进框看不见焦点。  
- **改法**：用可见的 `:focus-visible`，达限时可改成红色 outline。

### 坑 5：改了 textarea 的 `id`，JS 还在用旧 id

- **现象**：计数不更新，控制台报 `null`。  
- **改法**：`getElementById` 与 HTML `id` 一致（本题为 `message`）。

---

## 11. 读完自检

1. `input` 事件和 `keyup` 比，为什么本题更适合 `input`？  
2. 为什么有 `maxlength` 时还要用 `>=` 判断变红？  
3. `classList.toggle("is-limit", atLimit)` 在满/未满时各做什么？  
4. 计数为什么要 `position: absolute` + 父级 `relative`？  
5. `aria-live="polite"` 想解决什么？

做完对照：

- [ ] 实时 `n / 250`  
- [ ] 满 250 无法再输入  
- [ ] 满时边框+字+计数红；删字后恢复  
- [ ] 有 label；焦点可见；console 无报错  

---

## 12. 参考资料

- [MDN: `<textarea>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea)
- [MDN: `maxlength`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/maxlength)
- [MDN: `input` event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event)
- [MDN: `aria-live`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live)
- [MDN: `aria-invalid`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid)

相关前作：[10 · 事件与 classList](../10-simple-tabs/NOTES.md) · [07 · aria-invalid](../07-accessible-form-ui/NOTES.md) · [09 · absolute 叠层](../09-tooltip-ui/NOTES.md)
