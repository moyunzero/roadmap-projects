# 29 · Theme Switcher with CSS Variables — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [28 Pomodoro Timer](../28-pomodoro-timer/NOTES.md) 用 React 做会走秒的钟；本题回到 **只用 HTML + CSS**：点三个选项，同一张卡片换皮肤。  
> CSS 变量在 [03 Portfolio NOTES §3](../../beginner/03-portfolio-website/NOTES.md) 出现过，但当时只是「换颜色的抽屉」。本题是官方专门练 **token + 无 JS 切换**，所以会按官方文档体再讲一遍。Grid 居中若忘了，见 [08 NOTES](../../beginner/08-image-grid/NOTES.md)。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[mockup.png](mockup.png)，一边对照。本题没有 Vite，**可以直接双击** `index.html`，或在本目录执行 `npx serve .`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 本题第一次重点引入：CSS 自定义属性、`:root`、`var()`、radio、`:checked`、`:has()`、`color-scheme`。写法对齐硬锁：**先官方文档体，再本题对照**。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样（对照 mockup）](#2-成品长什么样对照-mockup)
3. [文件从哪开始读 / 怎么跑](#3-文件从哪开始读--怎么跑)
4. [核心：CSS 自定义属性（变量 / token）](#4-核心css-自定义属性变量--token)
5. [核心：`:root` 与 `var()`](#5-核心root-与-var)
6. [核心：radio 单选按钮](#6-核心radio-单选按钮)
7. [核心：`:checked` 与相邻兄弟 `+`](#7-核心checked-与相邻兄弟-)
8. [核心：`:has()` 无 JS 换肤](#8-核心has-无-js-换肤)
9. [核心：`color-scheme`](#9-核心color-scheme)
10. [HTML 结构拆解](#10-html-结构拆解)
11. [CSS 逐块拆解](#11-css-逐块拆解)
12. [切换时页面上发生了什么](#12-切换时页面上发生了什么)
13. [踩坑合集](#13-踩坑合集)
14. [读完自检](#14-读完自检)
15. [参考资料](#15-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个 **主题切换器**：

1. 卡片顶上有三个选项：**Light / Dark / Custom**  
2. 点哪一个，**同一张**卡片就换成那套颜色  
3. 标题、说明、按钮都还在原来的位置，只是底色、字色、强调色变了  

官方要你练的不是「再画三张不同的卡」，而是：

- 把颜色、圆角先收进一份 **名单**（设计 token / CSS 变量）  
- 卡片永远只问这份名单：「现在表面是什么颜色？」  
- 换主题时 **只改名单上的值**，不改卡片自己的规则  
- 切换本身用 **radio**，不用 JavaScript  

生活类比：

```text
以前：每件衣服上直接写死「红色」
现在：先发一张色卡（token），衣服只写「用色卡上的主色」
      换季时只换色卡，衣服版型不动
```

和 28 比：28 必须用框架和 JS；本题官方明确 **No JavaScript is allowed**。和 03 比：03 用 JS 改 `data-theme`；本题用 radio 的选中状态，让 CSS 自己发现「现在选了 Dark」。

---

## 2. 成品长什么样（对照 mockup）

对照 [mockup.png](mockup.png)。图上 **并排画了三张卡**，那是为了让你一眼看到三种皮肤。真正页面里始终只有 **一张** `.card`。

```text
┌─────────────────────────────────┐
│  ┌───────┬───────┬────────┐     │
│  │ Light │ Dark  │ Custom │     │  ← 当前项填强调色、白字
│  └───────┴───────┴────────┘     │
│                                 │
│  Hello, World!                  │
│  This is a simple card that     │
│  changes theme with CSS         │
│  variables.                     │
│                                 │
│  [ Primary Button ]             │
└─────────────────────────────────┘
```

| 点谁 | 卡片底 | 标题 | 说明 | 选中块 / 按钮 |
| --- | --- | --- | --- | --- |
| Light | 白 | 近黑 | 灰 | 蓝 |
| Dark | 近黑 | 白 | 浅灰 | 蓝 |
| Custom | 浅米白 | 近黑 | 灰 | 绿 |

页面底也会跟着变：Light 浅灰、Dark 更深、Custom 米灰。这样卡片和桌面能分开。

---

## 3. 文件从哪开始读 / 怎么跑

```text
29-theme-switcher/
├── index.html      ← 一张卡 + 三个 radio
├── style.css       ← token + 外观 + :has 换肤
├── mockup.png
├── README.md
└── NOTES.md
```

目录里若还有空的 `script.js`，那是误建的空文件。页面 **没有** 引用它。官方禁止 JS，不要往里面写逻辑。

**怎么跑**：直接双击 `index.html`，或：

```bash
cd frontend-projects/intermediate/29-theme-switcher
npx serve .
```

---

## 4. 核心：CSS 自定义属性（变量 / token）

> 结构对齐 [MDN → Custom properties (`--*`)](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) 与 [Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)：  
> **概述 → Reference → Caveats → Usage → 本题对照**。

### 4.1 概述

普通 CSS 是「这个按钮背景用蓝色」。如果十个地方都写了同一个蓝，改设计就要改十处。

**自定义属性**（俗称 CSS 变量）是你自己起名的值：

1. 先在某处声明：`--color-accent: #3b82f6;`  
2. 别处再用这个名字，不直接写色号  

官方把它叫做 **custom property**。做界面的人常把「颜色、间距、圆角这些可复用的值」叫做 **设计 token（design token）**：一份设计名单。本题官方原话就是 *organize a stylesheet around design tokens*。

### 4.2 Reference · 怎么声明

名字必须以 **两个短横线** 开头：

```css
--some-color: #123456;
--radius-md: 16px;
```

| | 官方含义 | 零基础说法 |
| --- | --- | --- |
| 名字 | `--` + 你起的名字 | 抽屉的标签 |
| 值 | 几乎任意合法 CSS 值：颜色、长度、一串阴影… | 抽屉里放的东西 |
| 大小写 | `--my-color` 和 `--My-color` 是两个不同的变量 | 标签必须一字不差 |

声明写在某条规则里。写在哪个选择器上，就决定这份变量 **从哪个元素开始生效**（作用域）。

自定义属性默认 **会继承**：父亲身上有 `--color-text`，儿子读的时候若自己没重新声明，就用父亲的。

### 4.3 Caveats（注意）

1. **只能用在「属性的值」里。** 不能拿变量当选择器名字，也不能写进 `@media (max-width: var(--x))`。  
2. **名字写错不会在保存时报错。** 浏览器发现这个变量没有可用的值时，用到它的那条属性会变成无效，看起来像「颜色丢了」。  
3. 普通属性若写错（例如 `color: 20px`），整句被丢掉，前面的颜色还在。变量不是这样：`color: var(--x)` 若 `--x` 是 `20px`，`color` 会回到默认，而不是保留你前面写的红。  
4. 变量的值是 **用到的时候才算**，不是像 JS 那样先存死再到处复印。

### 4.4 Usage · 最小完整例子（与主题切换无关）

两个按钮共用同一个圆角：

```css
:root {
  --btn-radius: 8px;
}

.save,
.cancel {
  border-radius: var(--btn-radius);
}
```

以后要把圆角改成 `12px`，只改 `--btn-radius` 那一行。

再看继承：

```html
<div class="box">
  <p>里面的字</p>
</div>
```

```css
.box { --box-color: teal; }
p { color: var(--box-color); }
```

`p` 自己没声明 `--box-color`，但父亲 `.box` 有，所以字是 teal。

### 4.5 本题对照

Light 的名单写在 `:root`：

```css
:root {
  --color-bg: #eef1f5;
  --color-surface: #ffffff;
  --color-text: #111827;
  --color-muted: #6b7280;
  --color-accent: #3b82f6;
  --color-on-accent: #ffffff;
  --color-border: #e5e7eb;
  --color-switch: #f3f4f6;
  --radius-md: 16px;
  --radius-sm: 10px;
}
```

| 官方概念 | 本题 |
| --- | --- |
| 自定义属性名 | `--color-surface`、`--radius-md` 等 |
| 值 | 具体色号、圆角 |
| 作用域 | 先挂在 `:root`，整页都能继承 |
| token | 上面这一小层，官方举例就是 `--color-bg`、`--color-surface`… |

卡片 **不准** 写 `background: #ffffff`，要写：

```css
.card {
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
```

改这一行 `background` 为写死的白色：换到 Dark 时卡片仍是白的，换肤就断了。

---

## 5. 核心：`:root` 与 `var()`

> 结构对齐 [MDN → `:root`](https://developer.mozilla.org/en-US/docs/Web/CSS/:root) 与 [MDN → `var()`](https://developer.mozilla.org/en-US/docs/Web/CSS/var)。

### 5.1 概述 · `:root`

HTML 页面最外层的元素是 `<html>`。`:root` 就是「这棵文档树的根」，在 HTML 里等于选中 `<html>`，但优先级比写 `html { }` 更高一点。

把变量声明在 `:root` 上，等于把色卡钉在整页最上面，里面的 `body`、卡片、按钮都能继承到。

### 5.2 Reference · `:root`

```css
:root {
  /* 这里的规则作用在 <html> 上 */
}
```

- 参数：无，它是伪类，不是函数  
- 匹配：文档根元素  

### 5.3 概述 · `var()`

`var()` 的意思是：「去把某个自定义属性的值填到这里。」

### 5.4 Reference · `var()` 签名

```css
var(--名字)
var(--名字, 备用值)
```

| 参数 | 意思 |
| --- | --- |
| 第一个 | 必须以 `--` 开头的变量名 |
| 第二个（可选） | 变量没有可用值时，改用这个备用值 |

返回值：替换进去的那个值。

例：

```css
body {
  background-color: var(--main-bg-color, white);
}
```

若 `--main-bg-color` 没定义，背景用 `white`。本题 **没有** 写备用值：官方要求每套主题把同一组名字都定义齐，缺了就应该被发现，而不是悄悄用备用色混过去。

### 5.5 Caveats

1. `var()` 只能出现在属性值里。  
2. 变量未定义且没有备用值 → 这条属性无效。  
3. 备用值从第一个逗号之后算起，`var(--foo, red, blue)` 的备用值是 `red, blue` 整段。  
4. `:root` 在 HTML 里就是 `<html>`。本题换肤选择器写成 `:root:has(...)`，改的就是根上的变量。

### 5.6 Usage · 最小完整例子

```css
:root {
  --main-bg-color: pink;
}

body {
  background-color: var(--main-bg-color);
}
```

页面背景变成粉。把 `--main-bg-color` 改成 `navy`，背景跟着变，`body` 那一行不用动。

### 5.7 本题对照

| 官方 | 本题 |
| --- | --- |
| `:root { --main-bg-color: pink; }` | `:root { --color-bg: #eef1f5; ... }` |
| `background-color: var(--main-bg-color)` | `body { background: var(--color-bg); }` |
| 备用值 | 本题不写，逼每套主题把名字写全 |

---

## 6. 核心：radio 单选按钮

> 结构对齐 [MDN → `<input type="radio">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio)。

### 6.1 概述

收音机上的台位按钮：按下这一台，上一台就弹起来。网页上的 **radio** 也是这样：一组里 **永远只能选中一个**。

本题三个主题互斥，正好用 radio。复选框（checkbox）可以同时勾多个，不适合「三选一」。

### 6.2 Reference · 关键属性

```html
<input type="radio" name="theme" id="theme-light" value="light" checked />
<label for="theme-light">Light</label>
```

| 属性 | 干什么 |
| --- | --- |
| `type="radio"` | 声明这是单选 |
| `name` | **同一组必须同名**。本题三个都叫 `theme` |
| `id` | 给 label 的 `for` 对上 |
| `value` | 提交表单时用的值。本题不提交，但仍建议写上，方便以后辨认 |
| `checked` | 默认选中。本题默认 Light |

`<label for="...">`：点文字等于点那个圆点，手指更好点，读屏也能读出名字。

键盘：Tab 进入这组后，方向键可以在同组 radio 之间移动。这是浏览器自带的，不用写 JS。

### 6.3 Caveats

1. `name` 不同就会变成好几组，可以同时各选一个。本题若有一个写成 `name="themes"`，就能同时「选中」两个主题。  
2. 同一组写了两个 `checked`，后面的会盖掉前面的。  
3. 不要用 `display: none` 把 radio 藏掉还指望键盘能用——有的环境会把隐藏控件移出焦点顺序。本题用「视觉藏起来、元素还在」的办法，见 §11。  
4. 没有 `label` 关联时，读屏可能只听到「单选按钮」，不知道是 Light 还是 Dark。

### 6.4 Usage · 最小完整例子（与主题无关）

```html
<fieldset>
  <legend>喜欢的宠物</legend>
  <input type="radio" name="pet" id="cat" value="cat" checked />
  <label for="cat">猫</label>
  <input type="radio" name="pet" id="dog" value="dog" />
  <label for="dog">狗</label>
</fieldset>
```

点「狗」，「猫」自动取消。`<fieldset>` 把一组控件框在一起，`<legend>` 是这组的标题。MDN 说明：fieldset 默认带凹槽边框，本题后面用 CSS 去掉。

### 6.5 本题对照

```html
<fieldset class="theme-switch">
  <legend class="visually-hidden">Theme</legend>
  <input class="theme-switch__input" type="radio" name="theme"
         id="theme-light" value="light" checked />
  <label class="theme-switch__label" for="theme-light">Light</label>
  <!-- Dark、Custom 同样结构 -->
</fieldset>
```

| 官方 | 本题 |
| --- | --- |
| 同一 `name` | 三个都是 `name="theme"` |
| 默认 `checked` | `#theme-light` |
| label 关联 | `for` 对 `id` |
| fieldset / legend | 组名 Theme，视觉上藏起来，读屏仍能听到 |

---

## 7. 核心：`:checked` 与相邻兄弟 `+`

> 结构对齐 [MDN → `:checked`](https://developer.mozilla.org/en-US/docs/Web/CSS/:checked) 与 [MDN → next-sibling combinator (`+`)](https://developer.mozilla.org/en-US/docs/Web/CSS/Adjacent_sibling_combinator)。

### 7.1 概述

`:checked` 表示「这个 radio / checkbox 现在是选中的」。  
`A + B` 表示「紧跟在 A 后面的那个 B」。

合在一起：`.theme-switch__input:checked + .theme-switch__label`  
= 找到已选中的 radio，再找到它 **后面紧挨着** 的那个 label，给这块上色。

这就是为什么 HTML 必须写成：

```text
input（Light）
label（Light）
input（Dark）
label（Dark）
```

不能把三个 input 放一起、三个 label 放一起，否则 `+` 对不上。

### 7.2 Reference

```css
:checked { }
former + target { }
```

- `:checked`：无参数，匹配处于选中态的 radio、checkbox 或 select 的 option  
- `+`：两边必须是 **同一个父亲** 下的兄弟，且 target 必须 **立刻** 跟在 former 后面  

还有一个 `~`（后续兄弟）：后面所有符合的兄弟都算，不要求紧挨着。官方说本题可以用 `:has` **或** 兄弟选择器。我们用 `+` 给当前 label 上色，用 `:has` 换整页 token。

### 7.3 Caveats

1. `+` 中间若插入别的元素（例如多包一层 `div`），选择器就断了。  
2. `:checked` 只描述控件自己，不会自动给旁边的 label 上色，必须自己写 `+ label`。  
3. 不要用 `order` 把三个选项的视觉顺序调乱，否则键盘顺序和眼睛看到的会对不上。

### 7.4 Usage · 最小完整例子

```html
<input type="checkbox" id="agree" />
<label for="agree">我同意</label>
```

```css
input:checked + label {
  color: red;
}
```

勾选后，「我同意」变红。取消勾选，红色消失。

### 7.5 本题对照

```css
.theme-switch__input:checked + .theme-switch__label {
  background: var(--color-accent);
  color: var(--color-on-accent);
}
```

| 官方 | 本题 |
| --- | --- |
| `input:checked + label` | `.theme-switch__input:checked + .theme-switch__label` |
| 紧挨着的下一个兄弟 | HTML 里每个 radio 后面就是它的 label |

改 HTML，在 input 和 label 之间插入空的 `<span>`，选中块就不会亮。那是坑，见 §13。

---

## 8. 核心：`:has()` 无 JS 换肤

> 结构对齐 [MDN → `:has()`](https://developer.mozilla.org/en-US/docs/Web/CSS/:has)。

### 8.1 概述

以前 CSS 很难「因为里面某个后代怎样了，就给祖先换样式」。`:has()` 补上了这件事。

白话：

```text
:root:has(#theme-dark:checked)
意思是：根元素里面，如果 #theme-dark 正处于选中，就让 :root 用这一套规则。
```

选中 Dark 之后，我们在 `:root` 上 **重新声明同一组变量名**。卡片仍然读 `var(--color-surface)`，但这个名字现在解析成深色。HTML 一个字都不用改，也不用 JS。

### 8.2 Reference · 签名

```css
:has(<相对选择器列表>) {
}
```

| | 意思 |
| --- | --- |
| 左边的元素 | 要被选中、被上样式的那个（本题是 `:root`） |
| 括号里 | 「里面或旁边得满足什么」 |
| 返回 | 条件成立时，左边那个元素匹配成功 |

例：`section:has(.featured)` 选中「内部含有 `.featured` 的 section」。

`:has()` 的优先级按括号里最具体的那一项算，和 `:is()` 类似。

### 8.3 Caveats

1. `:has()` 不能套在另一个 `:has()` 里面。  
2. 括号里不能写伪元素（如 `::before`）。  
3. 浏览器不支持 `:has()` 时，整段选择器作废。2023 年底起主流浏览器已广泛支持；本题按官方允许使用它。  
4. MDN 提醒：不要把 `:has()` 锚在特别巨大的子树上还写很宽的内部选择器，动态页面可能费性能。本题页面只有一张卡，用 `:root:has(#theme-dark:checked)` 足够小。若以后页面变得很大，可以改锚到更小的容器，但变量也要跟着改作用域。  
5. 旧浏览器若完全没有 `:has()`，换肤会失效；那是环境限制，不是你漏写了 JS（本题也不许用 JS 补）。

### 8.4 Usage · 最小完整例子（与主题无关）

```html
<section>
  <article class="featured">头条</article>
  <article>普通</article>
</section>
```

```css
section:has(.featured) {
  border: 2px solid blue;
}
```

只要 section 里有 `.featured`，整个 section 出现蓝边。把 `featured` 这个 class 删掉，蓝边消失。

### 8.5 本题对照

```css
:root:has(#theme-dark:checked) {
  color-scheme: dark;
  --color-bg: #0b1220;
  --color-surface: #111827;
  /* …其余名字全部再写一遍… */
}

:root:has(#theme-custom:checked) {
  color-scheme: light;
  --color-accent: #3f8f4a;
  /* …同样写全… */
}
```

| 官方 | 本题 |
| --- | --- |
| `parent:has(child)` | `:root:has(#theme-dark:checked)` |
| 条件 | 某个 radio 被选中 |
| 效果 | 覆盖 `:root` 上的 token |

Light 不必再写 `:root:has(#theme-light:checked)`：默认 `:root { }` 已经是 Light。切回 Light 时，Dark / Custom 那两条都不成立，变量回到第一套。

官方要求：**每套主题都定义同一组 token 名**。所以 Dark 里连 `--radius-md: 16px` 也再写一次，即使数值没变。漏写时，那个名字会继续用上一套主题留下来的值——有时碰巧还能看，但已经违反「切换后不能留下未定义/串台的变量」这种纪律。本题三套都写全了。

---

## 9. 核心：`color-scheme`

> 结构对齐 [MDN → `color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme)。

### 9.1 概述

你把卡片改成黑底白字，只是「作者画的颜色」。浏览器自己画的东西——滚动条、按钮的默认外壳、部分表单控件——不一定跟着变。  
`color-scheme` 是在告诉浏览器：「这一页（或这一块）适合按浅色还是深色来画那些原生零件。」

只改变量、不写 `color-scheme`，Dark 主题下常见现象是：卡片已经黑了，滚动条还是一条浅色。

### 9.2 Reference

```css
color-scheme: light;
color-scheme: dark;
```

| 值 | 意思 |
| --- | --- |
| `normal` | 跟页面/系统默认走 |
| `light` | 按浅色方案画原生 UI |
| `dark` | 按深色方案画原生 UI |

它会继承。写在 `:root` 上，整页原生控件都能接到。

MDN 还说明：这个属性影响画布底色、滚动条、表单控件默认色等。它 **不会** 自动帮你改你自己写的 `background`。你自己的颜色仍靠 token。

### 9.3 Caveats

1. 只写 CSS 变量、不写 `color-scheme`，原生零件可能仍按浅色。  
2. `color-scheme: light dark` 表示「两种都接受」，常和 `prefers-color-scheme` 一起用。本题是用户手动选主题，不是跟随系统，所以 Light / Custom 写 `light`，Dark 写 `dark`。  
3. 官方题面没点名 `color-scheme`，但这是作品集深色模式硬锁，Dark 必须带上。

### 9.4 Usage · 最小完整例子

```css
:root {
  color-scheme: dark;
  background: #111;
  color: #eee;
}
```

页面按深色去画滚动条等。把 `color-scheme` 删掉，在部分系统上滚动条会跳回浅色。

### 9.5 本题对照

| 主题 | 本题写法 |
| --- | --- |
| Light（默认 `:root`） | `color-scheme: light;` |
| Dark | `:root:has(#theme-dark:checked) { color-scheme: dark; }` |
| Custom | `color-scheme: light;`（米白底，仍是浅色方案） |

---

## 10. HTML 结构拆解

整页骨架：

```text
main.page
└── article.card
    ├── fieldset.theme-switch
    │   ├── legend.visually-hidden  "Theme"
    │   ├── input#theme-light + label
    │   ├── input#theme-dark  + label
    │   └── input#theme-custom + label
    ├── h1  Hello, World!
    ├── p   This is a simple card...
    └── button  Primary Button
```

逐段说明：

- `main.page`：整页唯一主区域，用来把卡片摆到屏幕中间。  
- `article.card`：预览卡。用 `article` 表示一块独立内容。  
- `fieldset`：三个 radio 是一组。  
- `legend`：组名。加了 `visually-hidden`，眼睛看不见，读屏还在。  
- 每个 `input` 后面紧跟自己的 `label`，给 `+` 选择器用。  
- **没有** `<script>`。  
- **没有** 三份卡片。

`button type="button"`：避免将来若外包了 `<form>` 时误提交。本题按钮只是样子，没有点击逻辑——官方也没要求按钮做事。

---

## 11. CSS 逐块拆解

### 11.1 重置与页面居中

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: Outfit, sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
}

.page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 32px 16px;
}
```

| 属性 | 干什么 |
| --- | --- |
| `box-sizing: border-box` | 宽高把 padding、border 算进去，卡片不容易意外撑破 |
| `body margin: 0` | 去掉浏览器默认白边 |
| `min-height: 100vh` | 至少一屏高，居中才有空间 |
| `font-family: Outfit, sans-serif` | 先找 Outfit；本页没引入字体文件时，会退回系统无衬线 |
| `background` / `color` 用变量 | 换肤时页面底和默认字色一起变 |
| `.page display: grid` + `place-items: center` | 卡片上下左右居中 |
| `padding: 32px 16px` | 窄屏时卡片不贴边 |

### 11.2 卡片

```css
.card {
  width: min(22rem, 100%);
  padding: 28px 24px 24px;
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: 0 16px 40px color-mix(in srgb, var(--color-text) 8%, transparent);
}
```

| 属性 | 改了会怎样 |
| --- | --- |
| `width: min(22rem, 100%)` | 宽不超过 22rem，窄屏时不超过容器 100%，避免横滚 |
| `padding` | 内容和卡片边缘的空隙 |
| `background: var(--color-surface)` | 卡片底跟着主题变 |
| `border-radius: var(--radius-md)` | 圆角走 token |
| `box-shadow` 里的 `color-mix(...)` | 用当前文字色兑一点透明，做出浅浅的影子；换肤后影子颜色也会跟着变，不必写死黑色 |

标题、说明、按钮：

```css
.card h1 { margin: 0 0 12px; font-size: 2rem; font-weight: 700; }
.card p  { margin: 0 0 28px; color: var(--color-muted); line-height: 1.55; }
.card button {
  min-height: 44px;
  background: var(--color-accent);
  color: var(--color-on-accent);
}
```

说明文字用 `--color-muted`，所以它比标题淡。按钮底用强调色，字用 `--color-on-accent`（白），三套主题都保证按钮上的字能看清。

### 11.3 三段切换条

```css
.theme-switch {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-switch);
}
```

| 属性 | 干什么 |
| --- | --- |
| `display: grid` | 三个选项排成一行 |
| `repeat(3, minmax(0, 1fr))` | 三列等宽；`minmax(0, 1fr)` 允许列比文字更窄，减少撑破 |
| `padding: 4px` | 选中色块和外壳之间留一点缝 |
| `background: var(--color-switch)` | 未选中区域的浅底 |

`fieldset` 浏览器默认有边框和 `min-inline-size: min-content`。本题在后面又写了：

```css
.theme-switch {
  min-width: 0;
  min-inline-size: 0;
}
```

意思是：允许这条切换在窄屏上收缩，不要死守「内容有多宽就至少多宽」。

### 11.4 藏起 radio，但留下键盘

```css
.visually-hidden,
.theme-switch__input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
```

| 属性 | 干什么 |
| --- | --- |
| `position: absolute` | 不再占原来的排版位置，三个小圆点不会把切换条撑乱 |
| `width/height: 1px` | 缩成几乎看不见 |
| `clip-path: inset(50%)` | 再裁到什么都不剩，眼睛看不到圆点 |
| 没用 `display: none` | 元素还在，Tab 和方向键仍能操作 |

焦点圈画在 label 上，因为圆点自己看不见：

```css
.theme-switch__input:focus-visible + .theme-switch__label {
  outline: 3px solid var(--color-text);
  outline-offset: 2px;
}
```

键盘用户 Tab 进来，当前选项外面会出现一圈。圈的颜色走 `--color-text`，Dark 下会变成浅色，免得黑圈画在黑底上看不见。

### 11.5 按钮焦点与 375

```css
.card button:hover {
  filter: brightness(0.95);
}

.card button:focus-visible {
  outline: 3px solid var(--color-text);
  outline-offset: 3px;
}

@media (max-width: 375px) {
  .page { padding: 20px 12px; }
  .card { padding: 22px 16px 20px; }
  .card h1 { font-size: 1.7rem; }
}
```

| 属性 | 干什么 |
| --- | --- |
| `filter: brightness(0.95)` | 鼠标悬停时把按钮整体压暗一点，三套主题都不用再写一套悬停色 |
| `outline` / `outline-offset` | 键盘焦点时在按钮外画圈，圈和按钮之间留 3px 空隙 |
| `@media (max-width: 375px)` | 只在很窄的屏幕上收 padding、略缩小标题 |

窄屏只减留白和标题字号，不改三个选项的左右顺序。Tab 顺序仍是：主题组 → Primary Button。

---

## 12. 切换时页面上发生了什么

```text
打开页面
  #theme-light 带 checked
  :root 用第一套 Light token
  Light 的 label 被 :checked + label 涂蓝

点 Dark
  浏览器把 checked 挪到 #theme-dark（radio 自带，无需 JS）
  :root:has(#theme-dark:checked) 成立
  同一组变量名换成深色值
  color-scheme 变成 dark
  卡片仍读 var(--color-surface)，但表面已经是深色
  Dark 的 label 被涂成强调色

点 Custom
  Dark 那条 :has 不再成立
  Custom 那条成立
  强调色变成绿
```

全程没有「改 class」「改 data-theme」「localStorage」。刷新后回到默认 Light。官方没要求记住上次选择。

---

## 13. 踩坑合集

### 坑 1：为每个主题复制一张卡

- **现象**：页面上并排三张卡，或点切换只是显示/隐藏不同卡片。  
- **原因**：把 mockup 的「三种状态对照图」理解成「HTML 要写三份」。官方要求同一套 markup。  
- **改法**：只留一张 `.card`。三种样子全靠换 token。

### 坑 2：卡片里写死颜色

- **现象**：点 Dark，按钮变了，卡片还是白的；或只有一部分跟着变。  
- **原因**：`.card { background: #fff; }` 这种写死的值不会因为变量换了而改变。  
- **改法**：组件规则里的颜色、圆角都改成 `var(--…)`。写死的色号只允许出现在 token 层（`:root` 和两套 `:has`）。

### 坑 3：radio 的 `name` 不一致

- **现象**：可以同时选中 Light 和 Dark，或者点了没反应。  
- **原因**：radio 只在 **同一个 name** 里互斥。  
- **改法**：三个 input 都写 `name="theme"`。

### 坑 4：input 和 label 没有紧挨着

- **现象**：主题能切，但选中块不亮，或亮错格子。  
- **原因**：`.theme-switch__input:checked + .theme-switch__label` 要求 label 必须是 radio 的 **下一个** 兄弟。  
- **改法**：HTML 保持 `input` 后面立刻是对应 `label`，中间不要插别的标签。

### 坑 5：用 `display: none` 藏 radio

- **现象**：鼠标能点 label，键盘 Tab 却进不了主题组。  
- **原因**：`display: none` 的控件通常不再接受焦点。  
- **改法**：用本题这种视觉隐藏（1px + `clip-path`），并给 `input:focus-visible + label` 画焦点圈。

### 坑 6：Dark 只改变量，不写 `color-scheme: dark`

- **现象**：卡片已经深色，滚动条或原生控件仍是浅色一条。  
- **原因**：`color-scheme` 管的是浏览器自己画的零件，变量管的是你写的颜色。两件事。  
- **改法**：Light / Custom 写 `color-scheme: light`，Dark 那条 `:has` 里写 `color-scheme: dark`。

### 坑 7：某套主题漏写了某个 token 名

- **现象**：切到 Custom 后，圆角或某条边还留着上一套的值；或某块颜色突然消失。  
- **原因**：官方要求每套主题定义同一组名字。漏写的名字会继续用之前算出来的值，或变成未定义。  
- **改法**：Dark、Custom 两块里把 `--color-bg` 到 `--radius-sm` 全部再列一遍，对着 Light 的名单逐项核对。

### 坑 8：`:has` 写了，但 id 对不上

- **现象**：点 Dark，圆点选中了，卡片不变色。  
- **原因**：选择器写成 `:root:has(#dark:checked)`，HTML 里却是 `id="theme-dark"`。  
- **改法**：id、label 的 `for`、`:has(#theme-dark:checked)` 三处字符串必须完全一样。

### 坑 9：fieldset 把窄屏撑出横滚

- **现象**：375px 下页面能左右拖。  
- **原因**：`fieldset` 默认 `min-inline-size: min-content`，不肯比内容更窄。  
- **改法**：给 `.theme-switch` 加上 `min-width: 0; min-inline-size: 0;`，卡片再用 `width: min(22rem, 100%)`。

### 坑 10：想用 JS 或 localStorage「完善」本题

- **现象**：刷新后想记住上次主题，于是加上 `<script>`。  
- **原因**：很多教程用 `data-theme` + JS。本题官方写明不允许 JavaScript。  
- **改法**：只用 radio + CSS。记住偏好超出本题范围。

### 坑 11：Console 里的 `favicon.ico` 404

- **现象**：开发者工具有一条 404，地址是 `/favicon.ico`。换肤本身正常。  
- **原因**：浏览器习惯去要小图标，本题 `index.html` 没有声明 icon。  
- **改法**：可在 `<head>` 加一行 icon 链接。当前作品集没加，不影响官方要求的三主题切换。

---

## 14. 读完自检

### 关于 CSS 变量 / `:root` / `var()`

1. 自定义属性的名字必须用什么开头？`--color-bg` 和 `--Color-bg` 是同一个吗？  
2. 变量默认会不会继承？写在 `:root` 上有什么好处？  
3. `var(--x)` 和 `var(--x, white)` 差在哪？本题为什么不写备用值？  
4. 为什么 `background: #fff` 写在 `.card` 里会破坏换肤？

### 关于 radio / `:checked` / `+`

5. 三个 radio 为什么必须同一个 `name`？  
6. `label` 的 `for` 对不上 `id` 时，点文字会怎样？  
7. `A + B` 要求 A 和 B 是什么关系？本题 HTML 为什么必须 input 后面紧跟 label？  
8. 为什么藏 radio 时不用 `display: none`？

### 关于 `:has()` / `color-scheme`

9. 用白话解释 `:root:has(#theme-dark:checked)`。  
10. 为什么 Light 可以不写 `:has(#theme-light:checked)`？  
11. 只把卡片改成黑底、不写 `color-scheme: dark`，可能看到什么？  
12. 官方为什么要求每套主题都写同一组 token 名？

### 关于本题功能

13. mockup 画了三张卡，页面上应该有几张？  
14. 本题能不能用 JS 改 `data-theme`？为什么？  
15. Tab 顺序应该先到哪，再到哪？

做完对照：

- [ ] 能独立声明一组 `:root` 变量，并用 `var()` 读出来  
- [ ] 能写出一组同名 radio + label  
- [ ] 能写出 `:checked + label` 给当前项上色  
- [ ] 能写出 `:root:has(#某id:checked)` 覆盖同一组变量  
- [ ] 三套主题都能切；页面无 JS；键盘可操作  
- [ ] 375px 无横向滚动  

---

## 15. 参考资料

- [MDN：Custom properties (`--*`)](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)  
- [MDN：Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)  
- [MDN：`var()`](https://developer.mozilla.org/en-US/docs/Web/CSS/var)  
- [MDN：`:root`](https://developer.mozilla.org/en-US/docs/Web/CSS/:root)  
- [MDN：`<input type="radio">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio)  
- [MDN：`<fieldset>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset)  
- [MDN：`:checked`](https://developer.mozilla.org/en-US/docs/Web/CSS/:checked)  
- [MDN：Next-sibling combinator (`+`)](https://developer.mozilla.org/en-US/docs/Web/CSS/Adjacent_sibling_combinator)  
- [MDN：Subsequent-sibling combinator (`~`)](https://developer.mozilla.org/en-US/docs/Web/CSS/Subsequent-sibling_combinator)  
- [MDN：`:has()`](https://developer.mozilla.org/en-US/docs/Web/CSS/:has)  
- [MDN：`color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme)  
- [MDN：`clip-path`](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path)  
- [MDN：`filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/filter)  
- [MDN：`color-mix()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix)  
- 官方题面：<https://roadmap.sh/projects/theme-switcher>  
- 相关前作：[03 · CSS 变量初见](../../beginner/03-portfolio-website/NOTES.md) · [08 · Grid](../../beginner/08-image-grid/NOTES.md) · [07 · 表单与视觉隐藏](../../beginner/07-accessible-form-ui/NOTES.md) · [28 · 上一题](../28-pomodoro-timer/NOTES.md)
