# 07 · Accessible Form UI — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。先讲「屏幕上你会看到什么」，再讲代码。读完这份，应能独立看懂本目录的实现，不必再去翻官方题面长文。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：
> - **是什么**：第一次出现（或本题才真正用起来）的概念
> - **建议**：常见好做法
> - **注意**：容易踩的坑
> - **复习**：前面项目（尤其 [02](../02-basic-html-website/NOTES.md)、[03](../03-portfolio-website/NOTES.md)、[06](../06-datepicker-ui/NOTES.md)）已经讲过 → 本题只点到为止，并贴本项目代码对照
>
> 上一题：[06 · Datepicker UI](../06-datepicker-ui/NOTES.md)（输入框 + 挂在下面的月历）。本题换成「无障碍友好的个人资料表单 + 完成度圆环」。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [整体 HTML 骨架](#4-整体-html-骨架)
5. [复习：label、input、两栏 Flex](#5-复习labelinput两栏-flex)
6. [核心 A：错误态 —— aria-invalid + aria-describedby](#6-核心-a错误态--aria-invalid--aria-describedby)
7. [核心 B：密码框里的「眼睛」按钮](#7-核心-b密码框里的眼睛按钮)
8. [核心 C：完成度圆环 —— conic-gradient](#8-核心-c完成度圆环--conic-gradient)
9. [清单：划线 + 变淡（不能只靠颜色）](#9-清单划线--变淡不能只靠颜色)
10. [视觉隐藏的 h1（给读屏留标题）](#10-视觉隐藏的-h1给读屏留标题)
11. [焦点、窄屏、Tab 顺序](#11-焦点窄屏tab-顺序)
12. [踩坑合集](#12-踩坑合集)
13. [读完自检](#13-读完自检)
14. [参考资料](#14-参考资料)

---

## 1. 用大白话说：这题在干什么

### 是什么：Accessible Form UI（无障碍表单界面）

网站上常见「改个人资料」的画面：左边一排输入框，右边显示「资料填了多少」。

官方还要求你特别照顾**用键盘、用读屏**的人，而不只是「长得好看」。

本题官方大意：

> 用 HTML + CSS 做表单 UI；有姓名、邮箱、密码、确认密码、密码显隐按钮；还有完成度进度和清单。这一版**不必做成真功能**（不必真校验、真切换密码、真算百分比），但结构和属性要按「以后加 JS 也不用推翻」来写。

| 要做 | 先不要做 |
| --- | --- |
| 看起来像资料表单 | 点提交真发到服务器 |
| 邮箱错误态示例（红框 + 红字 + ARIA） | 实时查邮箱是否被占用 |
| 密码旁可聚焦的眼睛按钮 | 必须用 JS 真切换明文/密文 |
| 圆环约 65% + 清单完成/未完成 | 百分比必须随勾选动态变 |

和前面几题的差别：

| 题目 | 重点 |
| --- | --- |
| 02 | 第一次写 `<form>` / `<label>` |
| 05–06 | 布局、定位、焦点样式 |
| **07（本题）** | **表单错误怎么告诉读屏**、**密码显隐按钮怎么放**、**纯 CSS 画进度圆环** |

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
┌──────────────────────────────────────────────────────────┐
│  Full Name                    │         ╭─────╮          │
│  [ What should we call you? ] │        │ 65%  │  圆环    │
│                               │         ╰─────╯          │
│  Email （红框 + 红字）         │   Profile Completeness   │
│  [ john@doe.com ]             │  ┌────────────────────┐  │
│  Email is already taken       │  │ ~~Create Account~~ │  │
│                               │  │ ~~Update Roadmap…~~│  │
│  Enter Password               │  │ ~~Setup Public…~~  │  │
│  [ ••••••••            👁 ]   │  │ Complete first…    │  │
│                               │  │ Invite Friends     │  │
│  Confirm Password             │  └────────────────────┘  │
│  [ ••••••••            👁 ]   │                          │
│                               │                          │
│  [      Update Profile      ] │                          │
└──────────────────────────────────────────────────────────┘
     ↑ 左：表单                              ↑ 右：进度 + 清单
```

窄屏（大约 ≤720px）变成上下叠：先表单，再圆环和清单。

---

## 3. 文件从哪开始读

```text
07-accessible-form-ui/
├── index.html     ← 结构、ARIA、表单字段
├── style.css      ← 布局、错误色、圆环、清单、窄屏
├── eye.png        ← 密码显隐图标
├── mockup.png     ← 官方参考图
├── README.md
└── NOTES.md       ← 你正在看的这份
```

打开：双击 `index.html`，或在本目录执行 `npx serve .`。

---

## 4. 整体 HTML 骨架

结构可以看成三层：

```text
<main class="outer-container">
  <h1>…</h1>                    ← 给读屏的标题（画面上藏起来）
  <form class="form-container"> ← 白卡片
    <div class="left-container">   ← 左：字段 + 按钮
    <div class="right-container">  ← 右：圆环 + 清单
  </form>
</main>
```

对应代码（精简版）：

```html
<main class="outer-container">
  <h1>Accessible Form UI</h1>
  <form action="" class="form-container">
    <div class="left-container">…字段…</div>
    <div class="right-container">…圆环 + 清单…</div>
  </form>
</main>
```

| 标签 / 类名 | 干什么 |
| --- | --- |
| `<main>` | 标明「这一页的主要内容」 |
| `<form>` | 包住整组资料控件（即使静态页不真提交，语义也更清楚） |
| `.form-container` | 白底圆角卡片；用 Flex 左右分栏 |
| `.left-container` / `.right-container` | 左表单、右进度 |

**建议**：提交按钮用 `type="button"`（静态页点了不会误提交）。以后接后端再改成 `type="submit"` 即可。

---

## 5. 复习：label、input、两栏 Flex

### 5.1 `label[for]` + `id`（02 已详讲）

每个字段上方有可见标签，并且和输入框**程序上绑在一起**：

```html
<label for="name">Full Name</label>
<input type="text" id="name" name="name" …>
```

- `for` 的值 = 输入框的 `id`
- 点「Full Name」文字，焦点会进输入框
- 读屏聚焦输入框时会念出标签文字

**注意**：`for` / `id` 写错或不一致，等于没有标签。本题密码字段曾踩过空 `for=""`，务必和 `id` 对上。

更完整的说明见 [02 NOTES §6–7](../02-basic-html-website/NOTES.md)。

### 5.2 常见属性（复习）

| 属性 | 本题用法 | 屏幕 / 用户侧效果 |
| --- | --- | --- |
| `type="email"` | 邮箱框 | 浏览器会做简单格式检查；手机常出带 `@` 的键盘 |
| `type="password"` | 两个密码框 | 默认显示圆点/星号，不直接露明文 |
| `placeholder` | 灰字提示 | **不能代替** label；有 label 时只作补充 |
| `autocomplete` | `name` / `email` / `new-password` | 帮浏览器和密码管理器认出字段类型 |
| `required` | 邮箱示例 | 表示必填；读屏可感知「必填」 |
| `value="john@doe.com"` | 错误态示例 | 故意写上已占用邮箱，方便对照 mockup |

### 5.3 为什么 label 在上、输入框在下？

`.form-group input { width: 100%; }` 让输入框占满整行。前面的 label 即使默认是行内，也挤不下，只好换行到上面——这是表单常见排版，不是 `margin-bottom`「造成」的换行。

若再写 `label { display: block; }`，标题会**明确**独占一行（本题就是这样写的）。

### 5.4 两栏 Flex（复习）

```css
.form-container {
  display: flex;
  gap: 3rem;
  padding: 2.5rem 2.75rem;
  background: #fff;
  border: 1px solid #111;
  border-radius: 1rem;
}

.left-container { flex: 1 1 55%; min-width: 0; }
.right-container { flex: 1 1 40%; min-width: 0; }
```

| 属性 | 干什么 |
| --- | --- |
| `display: flex` | 子元素默认横排 → 左表单 \| 右进度 |
| `gap` | 左右两栏之间的空隙 |
| `flex: 1 1 55%` | 可伸缩，基础宽度大约一半多一点 |
| `min-width: 0` | 防止 flex 子项被长内容撑破（03 讲过） |

窄屏改上下，见 [§11](#11-焦点窄屏tab-顺序)。Flex / `order` 禁忌详见 [03 NOTES §7](../03-portfolio-website/NOTES.md)。

---

## 6. 核心 A：错误态 —— aria-invalid + aria-describedby

### 是什么：错误态（error state）

不是「浏览器说格式不对」那一层，而是**产品逻辑**上的失败示例，比如：

> 这个邮箱已经被别人注册了。

mockup 里要求你画出来：红框、红字、下面一行说明。更重要的是：让**读屏用户**也能知道「错了」以及「错在哪」。

### 6.1 只靠红色够不够？

不够。

- 有人看不清红绿差
- 读屏根本「看不见」颜色

所以规则是：**颜色 + 文字** 两种信号一起上。本题：红边框/红字 **并且** 有一句 `Email is already taken`。

### 6.2 本题 HTML（请对着读）

```html
<div class="form-group">
  <label for="email">Email</label>
  <input
    type="email"
    id="email"
    name="email"
    value="john@doe.com"
    aria-invalid="true"
    aria-describedby="email-error"
    autocomplete="email"
    required
  >
  <p id="email-error" class="field-error">Email is already taken</p>
</div>
```

### 是什么：`aria-invalid`

告诉辅助技术：**当前这个控件的值不算有效**。

- `aria-invalid="true"` → 读屏常会额外提示「无效」一类信息  
- 没有错误时不要乱挂 `true`；静态示例页可以一直写着示范

改成 `false` 或不写：读屏就不会按「当前有错」来播报（视觉上你若仍留红框，就会和语义不一致——所以改语义时样式也要一起改）。

### 是什么：`aria-describedby`

把控件和**另一段说明文字**绑在一起。

生活类比：输入框身上贴一张纸条，纸条上写着「去读 id 为 xxx 的那段话」。

```text
input#email
   │
   │  aria-describedby="email-error"
   ▼
<p id="email-error">Email is already taken</p>
```

键盘用户 Tab 到邮箱时，读屏大致会念：标签 + 当前值 + **错误那句话**。

**注意**：

- `aria-describedby` 的值 = 错误元素的 **`id`**（不是 class）
- 一个控件可以写多个 id（空格分隔）；本题一个就够
- 错误文案必须在 DOM 里真实存在；只改颜色、没有那段文字，读屏绑不到内容

### 6.3 配套 CSS

```css
.form-group input[aria-invalid="true"] {
  border-color: #b91c1c; /* 红框 */
  color: #b91c1c;        /* 框里的字也变红 */
}

.field-error {
  margin-top: 0.35rem;
  color: #b91c1c;
  font-size: 0.9rem;
}
```

| 选择器 | 干什么 |
| --- | --- |
| `input[aria-invalid="true"]` | 只给「标记为无效」的输入框上红色 |
| `.field-error` | 错误说明的字号和颜色 |

**建议**：用属性选择器跟 ARIA 挂钩，以后用 JS 切换 `aria-invalid` 时，样式会一起跟上，不必再手动加/删 `.error` class（当然两种写法都可以）。

### 你应该能回答

1. 为什么红框还要再写一行文字？  
2. `aria-describedby="email-error"` 和 `<p id="email-error">` 哪两边必须对得上？  
3. 关掉 `aria-invalid` 却留着红框，会出现什么问题？

---

## 7. 核心 B：密码框里的「眼睛」按钮

### 是什么：密码显隐开关

密码默认是圆点。旁边一个按钮（常见是眼睛图标）：点一下变成能看见的明文，再点回去。

本题是**静态 UI**：按钮要能看见、能 Tab 聚焦、读屏知道名字；**不必**真的改 `type="password"` / `type="text"`（那一步以后加几行 JS 即可）。

### 7.1 目标样子

```text
┌──────────────────────────────┐
│  xxxxxxxx                 👁 │  ← 眼睛在输入框【内部】右侧
└──────────────────────────────┘
```

不是「左边一个输入框、右边另贴一颗有边框的小按钮」。

### 7.2 HTML

```html
<div class="form-group">
  <label for="password">Enter Password</label>
  <div class="password-field">
    <input
      type="password"
      id="password"
      name="password"
      placeholder="xxxxxxxx"
      autocomplete="new-password"
    >
    <button type="button" class="password-toggle" aria-label="Show password">
      <img src="./eye.png" alt="">
    </button>
  </div>
</div>
```

| 写法 | 为什么 |
| --- | --- |
| 外包 `.password-field` | 给「相对定位」当锚点，好把按钮叠进框内 |
| `type="button"` | 避免在 `<form>` 里被当成提交按钮 |
| `aria-label="Show password"` | 按钮可访问名称；读屏听到的是这句话，不是「无标签按钮」 |
| `img alt=""` | 图标是装饰；名称已在按钮上。若 `alt` 再写一遍「Show password」，读屏可能念两次 |

确认密码字段同理，只是 `id` / `for` 换成 `confirm-password`。

### 复习：`aria-label`（05、06 用过）

给**没有足够可见文字**的控件一个名字。眼睛只有图标，所以必须靠 `aria-label`（或旁边可见文字）。

**注意（作品集硬锁）**：若以后用 JS 切换，`aria-pressed` 表示**当前状态**时，`aria-label` 应是稳定控件名（如 `Show password`），不要和「下一动作文案」两套动态互相打架。静态页先写死 `Show password` 即可。

### 7.3 CSS：relative + absolute 叠进去

定位原理 04–06 已讲；本题只记步骤：

```css
.password-field {
  position: relative; /* 1. 锚点 */
}

.password-field input {
  width: 100%;
  padding-right: 2.75rem; /* 2. 右侧留空，字别钻到眼睛下面 */
}

.password-toggle {
  position: absolute;     /* 3. 相对 .password-field 定位 */
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%); /* 垂直居中 */
  border: none;
  background: transparent;
  width: 2rem;
  height: 2rem;
  cursor: pointer;
}
```

| 步骤 | 改哪 | 页面上怎样 |
| --- | --- | --- |
| 1 | 父级 `position: relative` | 子级 `absolute` 以它为原点 |
| 2 | `padding-right` | 输入文字不会压到图标 |
| 3 | 按钮 `absolute` + `right` + 垂直居中 | 眼睛落在框内右侧 |
| 4 | `border: none` | 看起来不像「框外另一颗按钮」 |

### 你应该能回答

1. 为什么眼睛要用 `<button>` 而不是裸 `<img>`？  
2. 为什么 `img` 要用 `alt=""`？  
3. 去掉 `padding-right` 会发生什么？

---

## 8. 核心 C：完成度圆环 —— conic-gradient

这是本题布局之外最「新」的一块，请慢慢看。

### 是什么：完成度圆环（progress ring）

像仪表盘：一圈轨道，**已经完成**的部分用深色弧，**还没完成**的部分用浅灰，圆心写百分比。

```text
        浅灰（未完成）
     ╭──────────╮
    ╱            ╲
   │      65%     │
    ╲            ╱
     ╰──────────╯
        黑色（约 65% 已完成）
```

本题写死 **65%**（和 mockup 一致），不用 JS 计算。

### 8.1 两种常见画法（先选型）

| 做法 | 优点 | 本题 |
| --- | --- | --- |
| **圆锥渐变 `conic-gradient`** | 纯 CSS，好懂，静态百分比很轻松 | ✅ 采用 |
| SVG 两个圆 + `stroke-dasharray` | 以后做动画更常见 | 了解即可 |

目录里有个空壳类名 `.svg-container`，只是占位；**里面不一定真放 SVG**。

### 是什么：`conic-gradient`（圆锥渐变）

普通 `linear-gradient` 像刷墙：颜色沿一条直线变。

`conic-gradient` 像**转盘**：从圆心往外扫一圈上色，默认从**正上方 12 点钟**开始，顺时针转。

生活类比：披萨按角度切开，前 65% 涂黑色，剩下涂浅灰。

```css
background: conic-gradient(#111 0% 65%, #e5e5e5 65% 100%);
```

读法：

1. 从 `0%` 到 `65%`：黑色  
2. 从 `65%` 到 `100%`：浅灰  

此时你得到的是**实心饼**，还不是空心环。

### 8.2 挖成甜甜圈：叠一块白心

```text
第 1 层：彩色圆锥饼（.progress-ring 的 background）
第 2 层：中间盖一个白圆（::before）→ 只剩一圈边 = 圆环
第 3 层：文字「65%」（span，z-index 压在白心上面）
```

### 8.3 本题 HTML

```html
<div class="svg-container">
  <div
    class="progress-ring"
    role="img"
    aria-label="Profile completeness 65 percent"
  >
    <span class="progress-ring-value" aria-hidden="true">65%</span>
  </div>
</div>
```

| 写法 | 干什么 |
| --- | --- |
| `role="img"` | 把这块进度当成「一张图」来播报（和 05 星级同类技巧） |
| `aria-label="…65 percent"` | 读屏听到完整一句，不依赖看圆心字 |
| 圆心 `aria-hidden="true"` | 避免「65%」被读两遍（外层 label 已经说了） |

### 是什么：`aria-hidden="true"`

告诉辅助技术：**假装这个节点不存在**，不要读它。

用在「画面上有、但读屏已经从别处知道了」的装饰或重复文字。不要把真正唯一的信息藏进 `aria-hidden`。

### 8.4 本题 CSS（逐行）

```css
.progress-ring {
  width: 9.5rem;
  height: 9.5rem;
  border-radius: 50%;          /* 正方形 → 圆 */

  --progress: 65;              /* 进度数字，改一处即可 */
  background: conic-gradient(
    #111 0% calc(var(--progress) * 1%),
    #e5e5e5 calc(var(--progress) * 1%) 100%
  );

  position: relative;          /* 白心、数字的定位上下文 */
  display: grid;
  place-items: center;         /* 数字水平垂直居中 */
}

.progress-ring::before {
  content: "";
  position: absolute;
  inset: 0.85rem;              /* 上下左右各缩一圈 = 环的「洞」 */
  border-radius: 50%;
  background: #fff;            /* 白心 */
}

.progress-ring-value {
  position: relative;
  z-index: 1;                  /* 盖在白心上面 */
  font-size: 1.75rem;
  font-weight: 800;
}
```

### 是什么：CSS 变量 `--progress`

`--progress: 65` 是自定义属性。后面 `calc(var(--progress) * 1%)` 把它变成 `65%`。

改进度时只改数字（或在 HTML 写 `style="--progress: 40"`），不用改两处渐变停靠点。

### 是什么：`inset`

`inset: 0.85rem` 等于同时写：

```css
top: 0.85rem;
right: 0.85rem;
bottom: 0.85rem;
left: 0.85rem;
```

白心比外圈小一圈，中间就空出来。**`inset` 越大 → 洞越大 → 环越细。**

### 改哪一行，页面会怎样

| 你改 | 屏幕变化 |
| --- | --- |
| `--progress: 40` | 黑弧变短 |
| `width` / `height` | 圆环整体变大变小 |
| `::before` 的 `inset` | 环变粗或变细 |
| `#111` / `#e5e5e5` | 已完成 / 未完成颜色 |

### 你应该能回答

1. 为什么先有饼，还要再盖白心？  
2. `--progress: 65` 改成 `20`，黑弧会怎样？  
3. `aria-label` 和圆心文字为什么要一个留、一个 `aria-hidden`？

---

## 9. 清单：划线 + 变淡（不能只靠颜色）

### 目标

```text
Profile Completeness
┌─────────────────────────────┐
│ ~~Create Account~~          │  淡 + 划线 = 已完成
│ ~~Update Roadmap Progress~~ │
│ ~~Setup Public Profile~~    │
│ Complete your first project │  正常黑字 = 未完成
│ Invite your Friends         │
└─────────────────────────────┘
```

### HTML

```html
<div class="link-container">
  <p class="completeness-title">Profile Completeness</p>
  <ul class="checklist">
    <li class="is-done">Create Account</li>
    <li class="is-done">Update Roadmap Progress</li>
    <li class="is-done">Setup Public Profile</li>
    <li>Complete your first project</li>
    <li>Invite your Friends</li>
  </ul>
</div>
```

用类名 `.is-done` 标记完成项，比「靠第几条」写死选择器更好维护。

### CSS

```css
.checklist {
  list-style: none;      /* 去掉默认小圆点；mockup 没有点 */
  padding: 1rem 1.15rem;
  background: #ececec;   /* 浅灰底 */
  border-radius: 0.75rem;
  text-align: left;
}

.checklist li.is-done {
  color: #9a9a9a;
  text-decoration: line-through; /* 划掉：第二种信号 */
}
```

| 属性 | 干什么 |
| --- | --- |
| `list-style: none` | 去掉浏览器默认圆点 |
| `background` | 灰底盒子 |
| `color` | 完成项变淡 |
| `text-decoration: line-through` | 中间划一条线 |

**注意**：完成/未完成**不要只靠颜色**。划线是给所有人看的第二种信号（和错误态「红 + 文字」同一思路）。

---

## 10. 视觉隐藏的 h1（给读屏留标题）

### 问题

mockup 卡片里**没有**大标题「Accessible Form UI」，但页面仍需要一个 `<h1>`：

- 读屏用户靠标题了解「这页是什么」
- 标题层级也更规范（一页一个 h1）

如果把 h1 普通放进 `.outer-container`，又和 `display: flex` 的子项抢位置，会像「标题跑到表单左边」。

### 做法：视觉隐藏，读屏保留

```css
.outer-container > h1 {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

### 是什么：视觉隐藏（visually hidden / screen-reader-only）

画面上看不见（不占布局），辅助技术仍能读到。

**不要**用 `display: none` 或 `visibility: hidden` 藏标题——很多读屏会直接跳过，等于没写 h1。

这和「装饰图 `alt=""`」是不同场景：h1 有信息，要留给读屏；装饰图没信息，才空 alt。

---

## 11. 焦点、窄屏、Tab 顺序

### 11.1 `:focus-visible`（复习）

输入框、眼睛按钮、Update Profile 都写了键盘焦点圈，例如：

```css
.form-group input:focus-visible {
  outline: 2px solid #111;
  outline-offset: 2px;
}
```

用 Tab 时能看见「我现在在哪」；详解见 [06 NOTES §11](../06-datepicker-ui/NOTES.md)。

### 11.2 窄屏改一列（不要用 `order`）

```css
@media (max-width: 720px) {
  .form-container {
    flex-direction: column;
    gap: 2rem;
    padding: 1.5rem 1.25rem;
  }

  .left-container,
  .right-container {
    flex: 1 1 auto;
    width: 100%;
  }
}
```

| 写法 | 效果 |
| --- | --- |
| `flex-direction: column` | 左右变上下；DOM 仍是先左后右 → Tab 先走完表单再走右边（右边没有聚焦控件也没关系） |
| **不要** `order: …` 重排可聚焦控件 | 否则会出现「眼睛看见在上面，Tab 却先跑到下面」 |

### 11.3 建议你亲手 Tab 一遍

顺序应是：

1. Full Name  
2. Email  
3. Password  
4. 密码眼睛  
5. Confirm Password  
6. 确认密码眼睛  
7. Update Profile  

375 宽和桌面宽各走一遍；焦点圈都要看得见。

---

## 12. 踩坑合集

### 坑 1：label 的 `for` 是空的或不对

- **现象**：点标签文字，输入框不聚焦；读屏也不念字段名。  
- **原因**：`for` 必须等于控件的 `id`。  
- **改法**：`<label for="password">` 配 `id="password"`。

### 坑 2：只有红框，没有错误文案 / 没有 ARIA

- **现象**：视力好的人知道错了；读屏用户只听到邮箱内容，不知道「已被占用」。  
- **原因**：颜色不是程序可感知的错误信息。  
- **改法**：可见错误文字 + `aria-invalid="true"` + `aria-describedby` 指到那段文字的 `id`。

### 坑 3：眼睛在框外，像另一颗按钮

- **现象**：和 mockup 差一截；输入区和图标分裂。  
- **原因**：用 flex 并排放，或按钮自带粗边框。  
- **改法**：父级 `relative`，按钮 `absolute` 叠进右侧；`border: none`；输入框加 `padding-right`。

### 坑 4：眼睛图标被读两遍

- **现象**：读屏念「Show password，图像，Show password」。  
- **原因**：按钮有 `aria-label`，`img` 又写了同样的 `alt`。  
- **改法**：`alt=""`。

### 坑 5：圆环是实心饼，或数字被白心盖住

- **现象**：中间没有洞；或看不见 65%。  
- **原因**：忘了 `::before` 白心；或数字没有 `z-index` / `position`。  
- **改法**：白心 `inset` 挖洞；数值 `position: relative; z-index: 1`。

### 坑 6：h1 和表单横着挤在一起

- **现象**：大标题跑到卡片左边，布局怪异。  
- **原因**：父级 Flex 把 `h1` 和 `form` 当成两个横排子项。  
- **改法**：视觉隐藏 h1（§10），卡片样式放在 `.form-container` 上。

### 坑 7：窄屏用 `order` 把右侧挪到上面

- **现象**：看起来进度在上，Tab 却先走进表单（或相反），焦点路径乱跳。  
- **原因**：`order` 只改视觉，不改 DOM / Tab 顺序。  
- **改法**：改 HTML 顺序，或接受「视觉与 DOM 一致」；本题用 `flex-direction: column` 且 DOM 已是左→右。

### 坑 8：误以为 `margin-bottom` 让 label 换行

- **现象**：去掉 `.form-group { margin-bottom }` 以为就能横排。  
- **原因**：换行主要来自 `input { width: 100% }`（以及 `label { display: block }`）。  
- **改法**：接受上下排；若要并排需另做 grid/flex 字段布局。

---

## 13. 读完自检

不看笔记，你应该能回答：

1. 本题静态页要做哪些块？哪些故意先不做真功能？  
2. `aria-invalid` 和 `aria-describedby` 各解决什么问题？请指着 email 那段 HTML 讲一遍。  
3. 密码眼睛为什么要用 `type="button"` + `aria-label` + `alt=""`？  
4. 用自己的话说明：圆锥渐变如何变成圆环？（饼 → 白心 → 数字）  
5. `--progress` 和 `inset` 各控制什么？  
6. 清单完成项为什么既变淡又划线？  
7. 为什么 h1 要视觉隐藏，而不是 `display: none`？  
8. 窄屏两栏变一列时，为什么不用 `order`？

做完对照：

- [ ] 四个字段 + Update Profile  
- [ ] 每个字段 `label[for]` 正确  
- [ ] Email 错误态：红 + 文案 + ARIA  
- [ ] 密码眼睛在框内，可 Tab，名称正确  
- [ ] 圆环约 65%，读屏有完整 label  
- [ ] 清单：三项完成（淡+划线），两项未完成  
- [ ] 375 / 桌面 Tab 顺序与视觉一致，焦点可见  

---

## 14. 参考资料

下面链接供你以后深挖；**日常复习以本文 + 本目录代码为准即可**。

### 表单与错误

- [MDN: `<label>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label)
- [MDN: `aria-invalid`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid)
- [MDN: `aria-describedby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-describedby)
- [WCAG 3.3.1 Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)
- [WCAG 3.3.2 Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)

### 圆环与样式

- [MDN: `conic-gradient()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/conic-gradient)
- [MDN: `inset`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset)
- [MDN: Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade_variables/Using_custom_properties)

### 焦点与顺序

- [MDN: `:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible)
- [WCAG 2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- [WCAG 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

### 相关前作笔记

- [02 · 表单与 label](../02-basic-html-website/NOTES.md)
- [03 · Flex、`order`、焦点](../03-portfolio-website/NOTES.md)
- [06 · 定位与 `:focus-visible`](../06-datepicker-ui/NOTES.md)
