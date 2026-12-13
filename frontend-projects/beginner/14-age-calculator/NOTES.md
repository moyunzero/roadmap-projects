# 14 · Age Calculator — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [13 Accordion](../13-accordion/NOTES.md) 之后，本题第一次认真练 **npm 装外部包**，并用 **Luxon** 算日期差。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[package.json](package.json)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [是什么：npm、package.json、Vite](#4-是什么npmpackagejsonvite)
5. [HTML：表单 + 输入框旁的日历图标](#5-html表单--输入框旁的日历图标)
6. [CSS：居中布局与图标定位](#6-css居中布局与图标定位)
7. [核心：JS Datepicker（flatpickr）](#7-核心js-datepickerflatpickr)
8. [核心：Luxon 的 diff 算年龄](#8-核心luxon-的-diff-算年龄)
9. [表单提交与校验](#9-表单提交与校验)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个年龄计算器：

1. 用户用 **日历** 选出生日（不是浏览器自带的那种日期框）  
2. 点 **Calculate**  
3. 同一页显示：你几岁、几个月、几天  
4. 空日期等要提示错误  

官方还希望你练：**用 npm 安装别人写好的库**（本题用 **flatpickr** 做日历、**Luxon** 算日期），再用 **Vite** 让浏览器能跑这些 `import`。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
              Age Calculator

Enter your birth date:
┌─────────────────────────────────────┐
│ 21/11/2002                      📅  │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│            Calculate                │
└─────────────────────────────────────┘

You are 21 years 10 months and 3 days old
```

| 状态 | 你看到什么 |
| --- | --- |
| 初始 | 输入框占位 `dd/mm/yyyy`，结果区空 |
| 点输入框 | 弹出 flatpickr 月历，选一天后框里出现日期 |
| 点 Calculate（已选日） | 下方一句年龄（含年、月、日） |
| 未选日就 Calculate | 红色错误提示 |

mockup 文案有时只写「年 + 月」；**官方要求还要 days**，所以本项目结果显示三段。

---

## 3. 文件从哪开始读

```text
14-age-calculator/
├── index.html
├── style.css
├── script.js          ← import flatpickr + luxon
├── package.json       ← 依赖清单
├── package-lock.json
├── .gitignore         ← 忽略 node_modules、dist
├── calendar-x.png
├── mockup.png
├── README.md
└── NOTES.md
```

**怎么跑**（不要双击 html）：

```bash
cd frontend-projects/beginner/14-age-calculator
npm install    # 第一次 / 换机器后
npm run dev    # 开 Vite，浏览器打开提示的地址
```

`node_modules/` 很大，已被 `.gitignore` 忽略，**不要提交进 Git**。别人克隆后自己 `npm install` 即可。

---

## 4. 是什么：npm、package.json、Vite

### 是什么：npm

**npm** 像「前端的应用商店客户端」：你声明需要哪些库，它下载到本机的 `node_modules/`。

### 是什么：package.json

项目说明书。本题里关键几行：

```json
{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "flatpickr": "^4.6.13",
    "luxon": "^3.5.0"
  },
  "devDependencies": {
    "vite": "^6.0.0"
  }
}
```

| 字段 | 干什么 |
| --- | --- |
| `dependencies` | **线上页面要用的库**（日历、算日期） |
| `devDependencies` | **开发时才要的工具**（Vite 打包/热更新） |
| `"type": "module"` | 允许用 `import` / `export` |
| `npm run dev` | 执行 `scripts.dev` → 启动 Vite |

### 是什么：Vite

浏览器 **不能** 直接理解 `import flatpickr from "flatpickr"`（这是给打包工具看的「包名」）。  
**Vite** 在开发时帮你：找到 `node_modules` 里的文件、处理 CSS import、热更新。

```text
你写：import flatpickr from "flatpickr"
        ↓ Vite
浏览器实际加载到可用的 JS + 样式
```

**注意**：官方要求的是「用 npm 装包」，不是「必须叫 Vite」。没有打包工具时，裸 `import "包名"` 通常会失败；Vite 是省事的一种做法。

**复习**：以前 01–13 双击 html 就行；本题开始用 `npm run dev`。

---

## 5. HTML：表单 + 输入框旁的日历图标

```html
<form class="form" id="age-form" novalidate>
  <label class="label" for="birth">Enter your birth date:</label>

  <div class="birth-field">
    <input
      type="text"
      id="birth"
      class="birth-input"
      placeholder="dd/mm/yyyy"
      readonly
      aria-describedby="error result"
    />
    <img src="/calendar-x.png" alt="" class="calendar-icon" width="20" height="20" />
  </div>

  <button type="submit" class="submit">Calculate</button>

  <p class="error" id="error" role="alert" aria-live="assertive"></p>
  <p class="result" id="result" aria-live="polite"></p>
</form>

<script type="module" src="/script.js"></script>
```

| 写法 | 为什么 |
| --- | --- |
| `type="text"` + `readonly` | **避开**原生 `<input type="date">`；日期由日历库写入 |
| `.birth-field` 包住 input + img | 才能把图标叠在框**右侧**（见 §6） |
| 图片 `alt=""` | 装饰图；已有 label，读屏不必再念 calendar |
| `novalidate` | 用我们自己的错误文案，不被浏览器默认气泡抢走 |
| `type="module"` | 入口才能 `import` flatpickr / luxon |
| `aria-live` | 错误 / 结果变化时可被读屏播报 |

---

## 6. CSS：居中布局与图标定位

整体：`body` flex 居中；`.container` 限宽。  
按钮深灰、输入黑边——贴近 mockup。

图标钉在框内右侧（和 [12](../12-restricted-textarea/NOTES.md) 计数右下角同思路：父级 `relative`，子级 `absolute`）：

```css
.birth-field {
  position: relative;
}

.birth-input {
  padding: 0.65rem 2.5rem 0.65rem 0.75rem; /* 右侧留空，字别顶到图标 */
}

.calendar-icon {
  position: absolute;
  right: 0.65rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none; /* 点图标 = 点到输入框，flatpickr 能打开 */
}
```

改 `right` / `padding-right`：图标会左右挪，或和文字抢空间。

**复习**：`:focus-visible` 见作品集无障碍习惯；不要掐掉 outline 又不给替代。

---

## 7. 核心：JS Datepicker（flatpickr）

### 是什么：JS Datepicker

用 **JavaScript 控制的月历**，界面由库（或你自己）画出来。  
**不是** `<input type="date">` 弹出的系统控件（Chrome / Safari 长得还不一样）。

本项目用 **flatpickr**：

```js
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

const picker = flatpickr(birthInput, {
  dateFormat: "d/m/Y", // 显示 21/11/2002
  maxDate: "today", // 不能选未来
  disableMobile: true, // 手机也不要换成原生 date
});
```

| 选项 | 干什么 |
| --- | --- |
| `dateFormat: "d/m/Y"` | 框里怎么显示日期（贴 mockup） |
| `maxDate: "today"` | 选不了明天以后 |
| `disableMobile: true` | 官方要 avoid 默认 HTML date picker；手机默认常会偷换成原生控件 |

选中后：`picker.selectedDates[0]` 是一个原生 JS `Date`，再交给 Luxon。

你做过的 [06 Datepicker UI](../06-datepicker-ui/) 是**静态**月历；本题用库省去「换月重算格子」的手写工作。

---

## 8. 核心：Luxon 的 `diff` 算年龄

### 是什么：Luxon

专门处理日期时间的库。本题只用到：把生日和今天变成 `DateTime`，再算差多少。

```js
const birth = DateTime.fromJSDate(selected).startOf("day");
const today = DateTime.now().startOf("day");

const diff = today.diff(birth, ["years", "months", "days"]).toObject();
const years = Math.floor(diff.years);
const months = Math.floor(diff.months);
const days = Math.floor(diff.days);
```

### 是什么：`diff`

「两个时间点相差多久」。

```text
today.diff(birth, ["years", "months", "days"])
  │      │              │
  │      │              └─ 用哪些单位拆（年→月→日级联）
  │      └─ 起点：生日
  └─ 终点：今天
     → Duration（一段时长）
.toObject() → { years, months, days }
```

人话例子：从 2002-11-21 活到某天 → `21` 年 + `10` 月 + `3` 天，而不是只给你一个「总毫秒数」让你自己除。

| 写法 | 作用 |
| --- | --- |
| `fromJSDate(selected)` | 把 flatpickr 的 `Date` 交给 Luxon |
| `startOf("day")` | 忽略时分秒，按「日历日」比，避免时区/时间搅乱年龄 |
| `["years","months","days"]` | 官方要的三段 |
| `Math.floor` | 展示用整数 |

结果文案示例：

```js
resultEl.innerHTML = `You are <strong>${plural(years, "year")} ${plural(
  months,
  "month"
)} and ${plural(days, "day")}</strong> old`;
```

---

## 9. 表单提交与校验

```js
form.addEventListener("submit", (event) => {
  event.preventDefault(); // 不整页刷新
  clearMessages();

  const selected = picker.selectedDates[0];
  if (!selected) {
    showError("Please select your birth date.");
    return;
  }
  // … isValid、未来日期 …
});
```

| 步骤 | 干什么 |
| --- | --- |
| `preventDefault` | 留在同页更新 `#result` |
| 没有 `selectedDates[0]` | 用户没选日 |
| `!birth.isValid` | Luxon 认为日期不合法 |
| `birth > today` | 未来生日（`maxDate` 已挡一层，这里再保险） |
| `aria-invalid` | 错误时给输入框一个状态标记 |

**复习**：`addEventListener`、取元素见 [10 NOTES](../10-simple-tabs/NOTES.md)。

---

## 10. 踩坑合集

### 坑 1：双击 index.html，`import` 全挂

- **现象**：Console 报 Failed to resolve / CORS / 模块错误。  
- **原因**：没有 Vite，浏览器解析不了 `from "flatpickr"`。  
- **改法**：在本目录 `npm run dev`，用它给出的地址打开。

### 坑 2：用了 `<input type="date">` 当「完成」

- **现象**：能选日，但不符合官方「avoid default HTML date picker」。  
- **原因**：那是浏览器原生控件，不是 JS Datepicker。  
- **改法**：`type="text"` + flatpickr（或自写月历 JS）；并设 `disableMobile: true`。

### 坑 3：日历图标跑到输入框下面

- **现象**：图标独占一行，不像 mockup。  
- **原因**：`img` 和 `input` 是兄弟块级排列，没有共同的 `relative` 父级。  
- **改法**：包进 `.birth-field`，图标 `position: absolute; right: …`。

### 坑 4：点图标没反应

- **现象**：点右边日历图打不开选择器。  
- **原因**：图标挡在输入框上，点击没落到挂了 flatpickr 的 input。  
- **改法**：图标 `pointer-events: none`（本项目做法）。

### 坑 5：把 `node_modules` 提交进 Git

- **现象**：仓库巨大、推送很慢或失败。  
- **原因**：依赖应本地 `npm install`，不应进版本库。  
- **改法**：`.gitignore` 写上 `node_modules/`、`dist/`（仓库根目录也已忽略）。

### 坑 6：年龄只有年、没有月日（或只有总天数）

- **现象**：和官方「years, months, and days」不符。  
- **原因**：`diff` 只传了一个单位，或没用 Luxon。  
- **改法**：`today.diff(birth, ["years", "months", "days"])`。

---

## 11. 读完自检

你应该能回答：

1. 为什么本题不能只靠双击 html，而要用 `npm run dev`？  
2. `package.json` 里 `dependencies` 和 `devDependencies` 有什么区别？  
3. JS Datepicker 和 `<input type="date">` 差在哪？`disableMobile` 防什么？  
4. `today.diff(birth, ["years","months","days"]).toObject()` 得到什么？为什么要 `Math.floor`？  
5. `.birth-field` + `position: absolute` 解决了图标的什么布局问题？

做完对照：

- [ ] `npm install` + `npm run dev` 能打开页面  
- [ ] 点输入框出 flatpickr；Calculate 后同页显示年/月/日  
- [ ] 未选日期有错误提示  
- [ ] 未使用原生 `type="date"` 作为方案  
- [ ] `node_modules` 未被 git 跟踪  

---

## 12. 参考资料

- [npm docs: package.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-json)
- [Vite Guide](https://vite.dev/guide/)
- [flatpickr Getting Started](https://flatpickr.js.org/getting-started/)
- [Luxon: DateTime#diff](https://moment.github.io/luxon/api-docs/index.html#datetimediff)
- [MDN: preventDefault](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
- [MDN: aria-live](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live)

相关前作：[06 · Datepicker 静态 UI](../06-datepicker-ui/) · [10 · 事件与 DOM](../10-simple-tabs/NOTES.md) · [12 · 表单反馈](../12-restricted-textarea/NOTES.md) · [13 · class 与互斥](../13-accordion/NOTES.md)
