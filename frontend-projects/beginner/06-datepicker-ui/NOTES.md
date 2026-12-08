# 06 · Datepicker UI — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。先讲屏幕上你会看到什么，再讲代码。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：
> - **是什么**：第一次出现的概念
> - **建议**：常见好做法（不是考试硬规定）
> - **注意**：容易踩的坑
>
> 上一题：[05 · Testimonial Cards](../05-testimonial-cards/NOTES.md)（多种卡片布局）。本题换成「输入框 + 挂在下面的月历」。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [整体 HTML 骨架](#4-整体-html-骨架)
5. [输入行：占位文字 + 日历按钮](#5-输入行占位文字--日历按钮)
6. [核心：relative + absolute 把月历挂在下面](#6-核心relative--absolute-把月历挂在下面)
7. [月历顶栏：箭头和月份](#7-月历顶栏箭头和月份)
8. [日期怎么排成一周七天：CSS Grid](#8-日期怎么排成一周七天css-grid)
9. [月初空位：为什么 1 号不在最左边](#9-月初空位为什么-1-号不在最左边)
10. [选中某一天](#10-选中某一天)
11. [焦点样式：focus-visible 和 focus-within](#11-焦点样式focus-visible-和-focus-within)
12. [踩坑合集（现象 → 原因 → 改法）](#12-踩坑合集现象--原因--改法)
13. [读完自检](#13-读完自检)
14. [参考资料](#14-参考资料)

---

## 1. 用大白话说：这题在干什么

### 是什么：Datepicker（日期选择器）

网站上常见一种控件：

1. 先看到一个输入框，里面写着 `dd / mm / yyyy` 这类提示；  
2. 点日历图标后，下面弹出一个月历；  
3. 点某一天，输入框里就会填上日期。

本题官方要求：

> 只用 HTML + CSS；**不是**能换月、能选日的完整功能；先做**静态界面**。

也就是说：

| 要做 | 先不要做 |
| --- | --- |
| 看起来像 datepicker | 用 JS 真的换月份 |
| 月历挂在输入框下面 | 点日期填进输入框 |
| 7 列日期网格 | `type="date"` 浏览器自带弹层 |

官方原话大意：练 **positioning（定位）、layout（布局）、styling（样式）**。颜色字体可以自己定。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png) 和你做出来的页面：

```text
┌─────────────────────────────┐
│  dd / mm / yyyy        📅   │  ← 输入行
└─────────────────────────────┘
┌─────────────────────────────┐
│  ‹    2026 December     ›   │  ← 顶栏
│  S  M  T  W  T  F  S        │  ← 星期（7 列）
│        1  2  3  4  5        │
│  6  7 [8] 9 10 11 12        │  ← [8] 选中示例
│  …                          │
│                    31       │
└─────────────────────────────┘
        ↑ 月历用 absolute「挂」在输入框下面
```

本项目写死 **2026 年 12 月**：这一天 1 号是星期二，所以前面要空两格（周日、周一）。

---

## 3. 文件从哪开始读

```text
06-datepicker-ui/
├── index.html           ← 结构
├── style.css            ← 样子
├── calendar-check.png   ← 输入框右侧图标
├── chevron-left.png     ← 上月箭头
├── chevron-right.png    ← 下月箭头
├── mockup.png           ← 官方参考图
├── README.md
└── NOTES.md             ← 你正在看的这份
```

打开：双击 `index.html`，或本目录执行 `npx serve .`。

---

## 4. 整体 HTML 骨架

最关键的一点：**输入行和月历必须包在同一个爸爸里**。

```html
<div class="datepicker">                 <!-- 定位爸爸 -->
  <div class="datepicker-container">     <!-- 输入行 -->
    <input …>
    <button class="datepicker-toggle">…</button>
  </div>

  <div class="calendar-container">       <!-- 月历：绝对定位的孩子 -->
    …
  </div>
</div>
```

```text
.datepicker (relative)
├── .datepicker-container   ← 正常占位（输入框那一行）
└── .calendar-container     ← absolute，叠在下面
```

**注意**：如果把 `.calendar-container` 写在 `.datepicker` **外面**，`absolute` 会对错参照，月历会飞到奇怪的位置。我们做过一次这个错，后来改回来了。

---

## 5. 输入行：占位文字 + 日历按钮

```html
<input type="text" id="datepicker" placeholder="dd / mm / yyyy">
<button type="button" class="datepicker-toggle" aria-label="Open calendar">
  <img src="calendar-check.png" alt="" width="20" height="20">
</button>
```

| 点 | 人话 |
| --- | --- |
| `type="text"` | 普通文本框。**不要**用 `type="date"`，否则浏览器会弹出系统日历，和「自己画 UI」冲突 |
| `placeholder` | 框里还没字时显示的灰色提示 |
| `button` 包图标 | 比单独放一张图更合适：可聚焦、可加 `aria-label` |
| 图片 `alt=""` | 按钮已经说了「打开日历」，图片再念一遍会重复 |

CSS 上输入行是 Flex 横排：

```css
.datepicker-container {
  display: flex;
  align-items: center;
  width: 100%;
  border: 1px solid #111;
  background: #fff;
}
#datepicker {
  flex: 1; /* 输入框吃掉中间剩余宽度，图标靠右 */
}
```

### 是什么：`flex: 1`

在 Flex 容器里，某个孩子写 `flex: 1`，大致意思是：**把剩下的空位都给我**。所以输入框变宽，日历按钮挤在右边。

---

## 6. 核心：relative + absolute 把月历挂在下面

这是本题最该记住的定位套路（04 时间线也用过同类思路，这里换成「下拉面板」）。

### 是什么：`position: relative`

给元素加上后：

- 它自己**还在**正常文档流里排队（输入框那一行照常占地方）；  
- 同时成为「坐标原点」：里面的 `absolute` 孩子会以它为参照。

```css
.datepicker {
  position: relative;
  width: min(100%, 20rem); /* 窄屏不超过屏幕，宽屏最多约 20rem */
}
```

### 是什么：`position: absolute`

孩子脱离正常排队，按爸爸的边来定位置。

```css
.calendar-container {
  position: absolute;
  top: calc(100% + 0.5rem); /* 从爸爸底边再往下 0.5rem */
  left: 0;
  width: 100%;              /* 和输入行一样宽 */
  z-index: 1;               /* 需要时盖在别的内容上面 */
  background: #fff;
  border: 1px solid #111;
}
```

| 属性 | 人话 |
| --- | --- |
| `top: 100%` | 孩子顶边对准爸爸**底边**（刚好贴在下面） |
| `+ 0.5rem` | 再往下留一点缝，别贴死 |
| `left: 0` | 左对齐爸爸左边 |
| `width: 100%` | 宽度跟爸爸一样 |
| `z-index: 1` | 叠层顺序；数字大的在上 |

生活类比：

- `.datepicker` = 墙面上的一块相框底座（relative）  
- `.calendar-container` = 用胶带粘在底座**正下方**的月历卡片（absolute）  
- 底座挪到哪，卡片跟着哪（因为坐标相对底座算）

**建议**：以后做下拉菜单、提示气泡，也经常是「外层 relative + 面板 absolute」。

---

## 7. 月历顶栏：箭头和月份

```html
<div class="calendar-header">
  <button type="button" id="prev-month" aria-label="Previous month">…</button>
  <span id="current-month">2026 December</span>
  <button type="button" id="next-month" aria-label="Next month">…</button>
</div>
```

```css
.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between; /* 左箭头 | 中间标题 | 右箭头 */
}
```

### 是什么：`justify-content: space-between`

主轴（这里是横向）上：第一个贴左边，最后一个贴右边，中间的分到中间空间。三个孩子正好变成「左 · 中 · 右」。

本题箭头**点了不会换月**（无 JS），但按钮仍保留，界面才像真的 datepicker，以后加 JS 也方便。

---

## 8. 日期怎么排成一周七天：CSS Grid

### 是什么：Grid（网格）

把一块区域划成「表格一样的格子」。本题要 **正好 7 列**（周日到周六）。

```css
.calendar-weekdays,
.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr); /* 7 列，每列等宽 */
  text-align: center;
}
```

### 是什么：`repeat(7, 1fr)`

- `7`：七列  
- `1fr`：每一列占一份相同宽度  
- 写七次 `1fr` 太烦，所以用 `repeat`

星期行和日期行用**同一套 7 列**，格子才会上下对齐：

```text
S   M   T   W   T   F   S
        1   2   3   4   5
6   7  [8]  9  10  11  12
…
```

**注意**：不要做成「很多行各自塞日期」却没有 Grid；否则日子会挤成一长串或换行乱七八糟。我们最初就是两坨 `.calendar-days` 没有七列，后来改成**一个** `.calendar-days` + Grid。

---

## 9. 月初空位：为什么 1 号不在最左边

真实日历里，1 号不一定是周日。  
2026 年 12 月 1 日是**星期二** → 前面周日、周一要空着。

```html
<div class="calendar-days">
  <span class="is-empty"></span>  <!-- 占 Sun -->
  <span class="is-empty"></span>  <!-- 占 Mon -->
  <span>1</span>                  <!-- 落在 Tue -->
  …
  <span>31</span>
</div>
```

```css
.calendar-days .is-empty {
  visibility: hidden; /* 仍占一格，但不显示内容 */
}
```

### 是什么：`visibility: hidden`

- 元素还在布局里**占位置**（格子还在）  
- 但看不见  

如果用 `display: none`，格子会消失，后面的 1 号会往前挤，又错位了。

数格子自检：空位 2 个 + 日期 31 个 = 33 个格子；33 ÷ 7 = 4 整周 + 余 5，最后一行到周四的 31，和截图一致。

---

## 10. 选中某一天

静态 UI 里写死一天表示「当前选中」：

```html
<span class="is-selected">8</span>
```

```css
.calendar-days .is-selected {
  background: #111;
  color: #fff;
}
```

鼠标移到别的日子上可以变浅灰（可选）：

```css
.calendar-days span:not(.is-empty):hover {
  background: #e5e7eb;
}
```

`:not(.is-empty)` = 空格子不要 hover 高亮。

---

## 11. 焦点样式：focus-visible 和 focus-within

键盘用户用 Tab 切换控件时，必须看得见「现在焦点在哪」。

### 是什么：`:focus-visible`

主要在**键盘聚焦**时显示轮廓；鼠标点击时不一定显示粗框。

```css
.datepicker-toggle:focus-visible,
#prev-month:focus-visible,
#next-month:focus-visible {
  outline: 2px solid #111;
  outline-offset: 2px;
}
```

### 是什么：`:focus-within`

**自己或内部任意子孙**有焦点时，这条规则生效。

输入行是个 `div`，自己通常不会聚焦，但里面的 `input` / `button` 会：

```css
.datepicker-container:focus-within {
  outline: 2px solid #111;
  outline-offset: 2px;
}
```

效果：Tab 到输入框或日历按钮时，**整条输入行**出现描边，看起来像一整块控件被选中。

本题输入框自己写了 `outline: none`，是为了避免「里面一层 + 外面一层」双重框；外层用 `:focus-within` 统一表现。

本页 Tab 大致顺序：

1. 日期输入框  
2. 打开日历按钮  
3. 上月箭头  
4. 下月箭头  

和视觉从上到下、从左到右一致（没有用 `order` 打乱）。

---

## 12. 踩坑合集（现象 → 原因 → 改法）

### 坑 1：月历飞到页面奇怪的地方

- **现象**：`absolute` 写了，但不在输入框正下方。  
- **原因**：`.calendar-container` 不在 `.datepicker` 里面，找不到正确的 `relative` 爸爸。  
- **改法**：输入行和月历都放进同一个 `.datepicker`。

### 坑 2：日期挤成一长串 / 对不齐星期

- **现象**：日子横着排或乱换行，不在 S–S 下面。  
- **原因**：没有 `grid-template-columns: repeat(7, 1fr)`，或拆成多个 days 容器却不统一。  
- **改法**：星期和日期都用同一套 7 列 Grid；日期放在**一个** `.calendar-days` 里。

### 坑 3：1 号跑到周日格子里（但实际该月不是周日开始）

- **现象**：日历和真实星期对不上。  
- **原因**：缺少月初空 `<span class="is-empty">`。  
- **改法**：按该月 1 号是星期几，前面补几个空格。

### 坑 4：空位用了 `display: none`

- **现象**：后面的日期整体左移。  
- **原因**：`display: none` 不占格。  
- **改法**：用 `visibility: hidden` 占住格子。

### 坑 5：用了 `<input type="date">`

- **现象**：点输入框弹出系统原生日历，和自己画的面板打架。  
- **原因**：浏览器内置行为。  
- **改法**：本题用 `type="text"` + 自己的月历 UI。

### 坑 6：页面只有一屏高，月历底部被裁切

- **现象**：日历下半截看不见或出现怪滚动。  
- **原因**：`body { height: 100vh }` 把高度锁死。  
- **改法**：改成 `min-height: 100vh; height: auto;`，并加一点 `padding-bottom`。

---

## 13. 读完自检

不看笔记，能否用自己的话回答：

1. 为什么本题不要做成「能换月」的完整功能？官方想练什么？  
2. `.datepicker` 为什么要 `position: relative`？月历为什么要 `absolute`？  
3. `top: calc(100% + 0.5rem)` 里的 `100%` 是相对谁的高度？  
4. `repeat(7, 1fr)` 在屏幕上造成什么效果？  
5. 月初空位为什么用 `visibility: hidden` 而不是删掉标签或 `display: none`？  
6. `:focus-within` 和 `:focus` 差在哪里？输入行为什么要用它？  
7. 若把月历写在 `.datepicker` 外面，会发生什么？

能讲清楚，这题的定位 + Grid 就算真正吃进去了。

---

## 14. 参考资料

- [MDN: position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position)  
- [MDN: CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout)  
- [MDN: grid-template-columns](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns)  
- [MDN: flex](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex)  
- [MDN: :focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible)  
- [MDN: :focus-within](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-within)  
- [MDN: visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility)  
- [MDN: calc()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc)  
- 官方题目：<https://roadmap.sh/projects/datepicker-ui>
