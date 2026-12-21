# 27 · Temperature Converter — 知识点笔记（零基础版）

> **给谁看的**：可以零基础。上一题 [26 Reddit Client](../26-reddit-client/NOTES.md) 练的是「改数组再整表重画 + 拉网络」；本题回到 **一张表单**：三个格子齐了才能点按钮，点完用公式算出结果。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[script.js](script.js)、[mockup.png](mockup.png)，一边对照。可直接双击 `index.html`，或在本目录执行 `npx serve .`。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新概念对齐硬锁：**先官方文档体，再本题对照**（原生 `<select>`、`input` / `change`、`disabled`、`hidden`、`Number.isFinite`）。  
> `submit` / `preventDefault` / `textContent` 详见 [25 NOTES](../25-task-tracker-js/NOTES.md)。原生 `<select>` 的 HTML 写法也可对照 [18 NOTES](../../beginner/18-contact-form/NOTES.md)。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样（对照 mockup）](#2-成品长什么样对照-mockup)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：原生 `<select>`](#4-核心原生-select)
5. [核心：`input` 和 `change` 事件](#5-核心input-和-change-事件)
6. [核心：按钮的 `disabled`](#6-核心按钮的-disabled)
7. [核心：`hidden` 藏结果](#7-核心hidden-藏结果)
8. [核心：`Number` 与 `Number.isFinite`](#8-核心number-与-numberisfinite)
9. [换算：先到摄氏，再转到目标单位](#9-换算先到摄氏再转到目标单位)
10. [HTML / CSS 逐块拆解](#10-html--css-逐块拆解)
11. [脚本流程拆解](#11-脚本流程拆解)
12. [踩坑合集](#12-踩坑合集)
13. [读完自检](#13-读完自检)
14. [参考资料](#14-参考资料)

---

## 1. 用大白话说：这题在干什么

做一个 **温度换算器**：

1. 左边输入一个数字，比如 `34`  
2. 中间选「从哪种单位」，比如 Celsius  
3. 右边选「换到哪种单位」，比如 Fahrenheit  
4. 三格都填好，**Convert** 才能点  
5. 一点，表单下面出现绿色句子：`34 Celsius is 93.2 Fahrenheit`

官方硬性要求就这些。旧草稿里写过「一边打字一边双向同步」，**本题没做**，也不算没完成。

和上一题比：26 要等网络；27 数字都在本机，难点是 **条件判断 + 公式**。

本题约定：

- 输入框一开始是 `0.00`。只要里面是有效数字，就算「已填写」。  
- 下拉还停在 `From Unit` / `To Unit`（`value=""`）时，算「没填」。  
- 结果保留 1 位小数；整数会去掉多余的 `.0`。

---

## 2. 成品长什么样（对照 mockup）

官方图 [mockup.png](mockup.png) 上下两张卡片：

```text
┌──────────────────────────────────────────────┐
│ Temperature Converter                        │
│ Enter the temperature, select units and submit│
│                                              │
│ [ 0.00 ] [ From Unit ▾ ] [ To Unit ▾ ] [Convert 灰]
│            ┌ Fahrenheit ┐                    │
│            │ Celsius    │                    │
│            │ Kelvin     │                    │
└──────────────────────────────────────────────┘
  说明：三个格子没齐，Convert 保持禁用

┌──────────────────────────────────────────────┐
│ [ 34 ] [ Celsius ▾ ] [ Fahrenheit ▾ ] [Convert 黑]
│ 34 Celsius is 93.2 Fahrenheit                │  ← 绿色，在表单下方
└──────────────────────────────────────────────┘
```

窄屏（375px）时四个控件会 **上下叠成一列**，每个拉满卡片宽度。

---

## 3. 文件从哪开始读

```text
27-temperature-converter/
├── index.html    ← 表单：数字 + 两个下拉 + Convert + 结果段
├── style.css     ← 居中卡片、横排表单、禁用按钮、绿色结果
├── script.js     ← 听字段、开关按钮、换算、写句子
├── mockup.png
├── README.md / NOTES.md
```

`script` 用了 `defer`：等 HTML 解析完再跑，所以脚本里能 `getElementById` 找到那些格子。

建议顺序：先看 HTML 三个字段的 `id` → 再看 `updateConvertButton` → 最后看 `submit` 里怎么换算。

---

## 4. 核心：原生 `<select>`

> 结构对齐 [MDN：`<select>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/select)

### 4.1 概述

**是什么**：浏览器自带的下拉框。你点一下，弹出一列选项，选中后框里显示那一项的文字。

生活类比：像餐厅菜单上的「请选择口味」——合上时只看见当前那一行，打开才能看见全部。

[24 Custom Dropdown](../24-custom-dropdown/NOTES.md) 故意不用它，因为要自己画样子。本题 mockup 就是普通下拉，**用原生 `<select>` 即可**，键盘和读屏也更省事。

### 4.2 Reference

```html
<select id="from-unit">
  <option value="">From Unit</option>
  <option value="celsius">Celsius</option>
</select>
```

| 名字 | 白话 | 本题 |
| --- | --- | --- |
| `<select>` | 整个下拉框 | `#from-unit`、`#to-unit` |
| `<option>` | 列表里的一项 | Fahrenheit / Celsius / Kelvin |
| `option` 的 `value` | 给程序看的代号，用户不一定看见 | `celsius` 这种小写 |
| 选项中间的文字 | 给人看的 | `Celsius` |
| `select.value` | JS 读「当前选中项的 value」 | 还停在占位时是空字符串 `''` |

默认行为：如果没有任何 `selected`，浏览器选中 **第一项**。所以我们把占位 `From Unit` 放第一项，页面一打开就是「还没选单位」。

### 4.3 Caveats / 注意

1. `select.value` 永远是 **字符串**。即使选项写成 `value="1"`，读出来也是 `'1'`。  
2. 占位项如果 `value=""`，程序必须自己判断「空 = 没填」。浏览器不会替你禁用 Convert。  
3. 改 CSS 很难把原生下拉的弹出菜单改成和 24 题一模一样。本题不追求像素级抄 mockup 字体。  
4. `<option>` 上可以写 `disabled`，但本题占位项 **没有** 禁用——用户可以再选回 `From Unit`，这时按钮应重新变灰。

### 4.4 Usage（与温度无关的最小例子）

```html
<label for="flavor">口味</label>
<select id="flavor">
  <option value="">请选择</option>
  <option value="vanilla">香草</option>
  <option value="choco">巧克力</option>
</select>
<p id="out"></p>
```

```js
const flavor = document.getElementById('flavor')
const out = document.getElementById('out')

flavor.addEventListener('change', () => {
  out.textContent = flavor.value === '' ? '还没选' : flavor.value
})
```

打开页面时 `#out` 是空的。选「香草」后，`flavor.value` 是 `'vanilla'`，段落变成 `vanilla`。

### 4.5 本题对照

| 官方概念 | 本题 |
| --- | --- |
| `<select>` | `#from-unit`、`#to-unit` |
| 占位 `value=""` | `From Unit` / `To Unit` |
| 真正选项 | `fahrenheit` / `celsius` / `kelvin` |
| 给人看的句子 | 用 `UNIT_LABEL[from]` 把小写代号换成 `Celsius` |

```js
const UNIT_LABEL = {
  fahrenheit: 'Fahrenheit',
  celsius: 'Celsius',
  kelvin: 'Kelvin',
}
```

改 `#from-unit` 里某一项的 `value`，换算就会认错单位。改选项中间的文字，只影响下拉显示，不影响计算。

---

## 5. 核心：`input` 和 `change` 事件

> 结构对齐 [MDN：`input` 事件](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/input_event) · [`change` 事件](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement/change_event)

### 5.1 概述

表单格子的值变了，浏览器会发「通知」。JS 用 `addEventListener` 接住通知，再决定 Convert 能不能点。

两种常用通知：

| 事件 | 白话 | 什么时候响 |
| --- | --- | --- |
| `input` | 「正在改」 | 每敲一个字、每删一个字，立刻响 |
| `change` | 「改完了」 | 下拉选中某一项之后响；普通文本框往往要等你离开格子才响 |

生活类比：`input` 像你一边写作业老师就看见笔迹；`change` 像你交卷之后老师才批改。

本题：温度框用 `input`（希望边打字边更新按钮）；两个下拉用 `change`（选完才算换了单位）。

### 5.2 Reference

```js
element.addEventListener('input', handler)
element.addEventListener('change', handler)
```

| | |
| --- | --- |
| 第一个参数 | 事件名字符串，必须是 `'input'` 或 `'change'` |
| 第二个参数 | 事件发生时要跑的函数 |
| 返回值 | `addEventListener` 本身没有有用返回值 |
| 读新值 | 在函数里读 `element.value`（已经是改完之后的值） |

### 5.3 Caveats / 注意

1. **用 JS 给 `input.value = '34'` 不会自动触发 `input` 事件。** 只有用户操作（打字、粘贴等）才会。所以页面一加载，必须自己再调用一次 `updateConvertButton()`。  
2. 文本框上的 `change` 往往在失焦后才响。若温度框只听 `change`，你删光数字后按钮可能还亮着，直到你点到别处。  
3. 下拉在多数现代浏览器里，用键盘改选项也会触发 `change`。本题按 `change` 听即可。  
4. 事件处理函数里不要假设「用户一定填对了」。每次都重新检查三个字段。

### 5.4 Usage（与温度无关的最小例子）

```html
<input id="nick" />
<p id="len">0</p>
```

```js
const nick = document.getElementById('nick')
const len = document.getElementById('len')

nick.addEventListener('input', () => {
  len.textContent = String(nick.value.length)
})
```

每打一个字，旁边的数字就变。这就是「边输入边反应」。

### 5.5 本题对照

```js
tempInput.addEventListener('input', updateConvertButton)
fromUnit.addEventListener('change', updateConvertButton)
toUnit.addEventListener('change', updateConvertButton)

updateConvertButton()
```

| 概念 | 本题 |
| --- | --- |
| 温度框 | `#temp-input`，听 `input` |
| 两个下拉 | `#from-unit` / `#to-unit`，听 `change` |
| 处理函数 | 都指向同一个 `updateConvertButton` |
| 开页检查 | 最后一行 `updateConvertButton()` |

改成温度框也听 `change` 的话：你把 `34` 删成空，Convert 可能还暂时能点，直到输入框失去焦点。这就是为什么温度框用 `input`。

---

## 6. 核心：按钮的 `disabled`

> 结构对齐 [MDN：`disabled` 属性](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Attributes/disabled)

### 6.1 概述

**是什么**：给按钮（或输入框）加上「现在不能用」。用户点不动，键盘 Tab 通常也会跳过它。

生活类比：电梯还没到站时，按钮灯是暗的，按了也没反应。

官方要求：三个字段没齐，Convert **必须保持禁用**。只把按钮涂灰、却还能点，不算完成。

### 6.2 Reference

HTML 里一开始就禁用：

```html
<button type="submit" id="btn-convert" disabled>Convert</button>
```

JS 里开关：

```js
btnConvert.disabled = true   // 禁用
btnConvert.disabled = false  // 启用
```

| | |
| --- | --- |
| HTML `disabled` | 布尔属性：写上就禁用，不写就启用 |
| JS `.disabled` | `true` / `false` |
| CSS `:disabled` | 按钮处于禁用时套上的样式 |
| 默认外观 | 浏览器常把禁用控件画得淡一点 |

### 6.3 Caveats / 注意

1. 禁用按钮 **不能获得焦点**，也不会触发点击。所以「三格没齐还点了 Convert」在正常情况下走不到换算。脚本里仍写了 `if (btnConvert.disabled) return`，当作双保险。  
2. 只改 CSS `opacity`、不改 `.disabled`：看起来灰了，其实还能点。  
3. `readonly` 和 `disabled` 不同：只读还能聚焦、还能被 Tab 走到；禁用通常不能。本题按钮用的是 `disabled`。  
4. 表单里的禁用字段，提交时一般不会带上它的值。本题换算读的是输入框和下拉，不依赖按钮的值。

### 6.4 Usage（与温度无关的最小例子）

```html
<input id="agree" type="checkbox" />
<button id="go" disabled>出发</button>
```

```js
const agree = document.getElementById('agree')
const go = document.getElementById('go')

agree.addEventListener('change', () => {
  go.disabled = !agree.checked
})
```

没勾选时「出发」点不动；勾上才能点。

### 6.5 本题对照

```js
function updateConvertButton() {
  const ready =
    hasValidTemperature() && fromUnit.value !== '' && toUnit.value !== ''
  btnConvert.disabled = !ready
}
```

| 概念 | 本题 |
| --- | --- |
| 一开始禁用 | HTML 里 `#btn-convert` 带 `disabled` |
| 何时启用 | 数字有效 **并且** 两个下拉都不是空字符串 |
| 外观 | `.btn-convert:disabled { opacity: 0.45; cursor: not-allowed; }` |

把 `btnConvert.disabled = !ready` 改成永远 `false`，按钮会一直能点，官方「未填齐就禁用」就破了。

---

## 7. 核心：`hidden` 藏结果

> 结构对齐 [MDN：`hidden` 全局属性](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Global_attributes/hidden)

### 7.1 概述

**是什么**：告诉浏览器「这块先别显示」。页面上看不见，但元素还在 HTML 里，JS 随时能把它亮出来。

生活类比：舞台上道具还在，只是先拉上幕布。换算成功后再拉开。

### 7.2 Reference

```html
<p id="result" hidden></p>
```

```js
resultEl.hidden = false  // 显示
resultEl.hidden = true   // 再藏起来
```

| | |
| --- | --- |
| HTML `hidden` | 布尔属性 |
| JS `.hidden` | `true` 隐藏，`false` 显示 |
| 浏览器默认 | 带 `hidden` 的元素相当于 `display: none` |

### 7.3 Caveats / 注意

1. 如果你自己写了 `.result { display: block; }`，有可能把浏览器的隐藏规则盖掉。本题因此补了一行：

```css
.result[hidden] {
  display: none;
}
```

2. `hidden` 藏起来的内容，读屏通常也不会读。结果出来后要把 `hidden` 设回 `false`，否则视障用户听不到句子。  
3. 本题换算成功后 **不会** 因为你改了数字就自动藏起旧句子。旧结果会留着，直到你再点一次 Convert。官方没要求实时更新结果。

### 7.4 Usage（与温度无关的最小例子）

```html
<button id="show">显示提示</button>
<p id="tip" hidden>记得喝水</p>
```

```js
document.getElementById('show').addEventListener('click', () => {
  document.getElementById('tip').hidden = false
})
```

### 7.5 本题对照

HTML：`<p class="result" id="result" hidden></p>` 一开始是空的，也看不见。

```js
resultEl.hidden = false
resultEl.textContent = `${formatInputNumber(raw)} ${UNIT_LABEL[from]} is ${formatNumber(converted)} ${UNIT_LABEL[to]}`
```

先拉开幕布，再写入句子。`textContent` 把整句当纯文字放进去，用户输入不会被当成 HTML 标签执行。详见 25 NOTES。

---

## 8. 核心：`Number` 与 `Number.isFinite`

> 结构对齐 [MDN：`Number`](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number) · [`Number.isFinite`](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite)

### 8.1 概述

输入框里的东西，对 JS 来说先是 **字符串**。`"34"` 不能直接拿去乘 `9/5`，要先变成真正的数字 `34`。

`Number(...)` 负责转换。转失败时会得到一个特殊值 **`NaN`**（Not a Number，不是数字）。`NaN` 再拿去加减，结果还是 `NaN`，页面上就会出现怪句子。

`Number.isFinite(x)` 问的是：`x` 是不是一个正常的有限数字？`NaN`、`Infinity` 都会得到 `false`。

### 8.2 Reference

```js
Number(value)
Number.isFinite(number)
```

| 调用 | 返回 | 例子 |
| --- | --- | --- |
| `Number('34')` | `34` | 字符串变数字 |
| `Number('0.00')` | `0` | 所以 `0.00` 是有效数字 |
| `Number('')` | `0` | **注意**：空字符串也会变成 0 |
| `Number('abc')` | `NaN` | 不是数字 |
| `Number.isFinite(34)` | `true` | |
| `Number.isFinite(NaN)` | `false` | |
| `Number.isFinite(Infinity)` | `false` | |

`trim()` 会去掉字符串两头的空格。本题先 `trim`，再判断是不是空。

### 8.3 Caveats / 注意

1. **不要**只写 `Number(raw)` 判断空输入：`Number('') === 0`，空框会被误判成「填了 0」。必须先看 `raw === ''`。  
2. `typeof NaN` 仍然是 `'number'`，所以不能用 `typeof` 判断失败。用 `Number.isFinite`。  
3. `type="number"` 的输入框，用户仍可能清空。清空后 `.value` 是 `''`。  
4. `0` 和 `0.00` 都是合法温度。官方没说「必须大于 0」。

### 8.4 Usage（与温度无关的最小例子）

```js
function parseAge(text) {
  const raw = text.trim()
  if (raw === '') return null
  const age = Number(raw)
  if (!Number.isFinite(age)) return null
  return age
}

parseAge(' 18 ')  // 18
parseAge('')      // null
parseAge('十二')  // null
```

### 8.5 本题对照

```js
function hasValidTemperature() {
  const raw = tempInput.value.trim()
  if (raw === '') return false
  return Number.isFinite(Number(raw))
}
```

| 输入框内容 | `hasValidTemperature()` |
| --- | --- |
| `0.00` | `true`（开页默认就算已填数字） |
| `34` | `true` |
| `-5` | `true` |
| ``（空） | `false` |
| 只剩空格 | `false`（先 `trim`） |

把 `if (raw === '') return false` 删掉：清空输入框后，`Number('')` 得到 `0`，按钮可能仍亮着。

---

## 9. 换算：先到摄氏，再转到目标单位

三种单位两两互转，如果每一种组合都写一条公式，要写很多套。更省事的办法：

```text
任意单位  →  摄氏 Celsius  →  目标单位
```

中间这座桥只建一次，两边的楼梯各写三档。

### 9.1 公式（人话 + 式子）

摄氏是「水结冰大约 0、烧开大约 100」的那套。

| 从 | 到摄氏 | 人话 |
| --- | --- | --- |
| Celsius | 原样 | 已经在桥上 |
| Fahrenheit | `(F - 32) × 5/9` | 先减掉 32，再按比例缩小 |
| Kelvin | `K - 273.15` | 开尔文只是把 0 度挪到了更冷的地方 |

| 从摄氏 | 到 | 人话 |
| --- | --- | --- |
| Celsius | 原样 | |
| Fahrenheit | `C × 9/5 + 32` | 先按比例放大，再加 32 |
| Kelvin | `C + 273.15` | |

走一遍 mockup：`34°C → °F`

```text
34 已经是摄氏
34 × 9/5 + 32
= 61.2 + 32
= 93.2
```

再走一遍：`32°F → °C`

```text
(32 - 32) × 5/9 = 0
```

`0°C → K`：`0 + 273.15 = 273.15`。

### 9.2 本题代码

```js
function toCelsius(value, unit) {
  if (unit === 'celsius') return value
  if (unit === 'fahrenheit') return ((value - 32) * 5) / 9
  if (unit === 'kelvin') return value - 273.15
  return value
}

function fromCelsius(celsius, unit) {
  if (unit === 'celsius') return celsius
  if (unit === 'fahrenheit') return (celsius * 9) / 5 + 32
  if (unit === 'kelvin') return celsius + 273.15
  return celsius
}
```

提交时串起来：

```js
const converted = fromCelsius(toCelsius(value, from), to)
```

同一单位转同一单位：进去再出来，数字不变，例如 `100 Celsius is 100 Celsius`。

### 9.3 显示成什么样

```js
function formatNumber(value) {
  return Number(value.toFixed(1))
}
```

- `toFixed(1)`：先变成保留 1 位小数的 **字符串**，如 `'93.2'`  
- 外面再包一层 `Number(...)`：`'93.0'` 会变成数字 `93`，句子里就不会写成 `32.0`

左边的输入尽量按用户打的样子显示：`formatInputNumber` 把 `'34'` 显示成 `34`。

---

## 10. HTML / CSS 逐块拆解

### 10.1 表单骨架

```html
<form class="converter-form" id="converter-form">
  ...
  <button type="submit" class="btn-convert" id="btn-convert" disabled>
    Convert
  </button>
</form>
<p class="result" id="result" hidden></p>
```

- 结果段放在 `</form>` **后面**，所以它出现在表单下方，符合官方「below the form」。  
- Convert 是 `type="submit"`：键盘在按钮上按 Enter，也会走表单提交。  
- 三个格子都有 `.sr-only` 的 `<label>`：眼睛几乎看不见，读屏仍能报出 Temperature / From unit / To unit。

`.sr-only` 在干什么（白话：把标签缩成 1 像素并藏出画面，但不要 `display: none`，否则有的读屏会忽略）：

```css
.sr-only {
  position: absolute; /* 脱离原来的排队，不占表单横排的位置 */
  width: 1px;         /* 宽收到几乎看不见 */
  height: 1px;        /* 高同理 */
  padding: 0;
  margin: -1px;
  overflow: hidden;   /* 多出来的字裁掉 */
  clip: rect(0, 0, 0, 0); /* 再裁一刀，兼容旧写法 */
  border: 0;
}
```

### 10.2 整页居中

```css
body {
  margin: 0;                 /* 去掉浏览器默认白边 */
  min-height: 100vh;         /* 至少一屏高，卡片才能垂直居中 */
  display: grid;             /* 把 body 变成网格容器 */
  place-items: center;       /* 子元素水平 + 垂直都居中 */
  padding: 24px 16px;        /* 四周留空，窄屏卡片不贴边 */
}
```

`place-items: center` 是 `align-items` + `justify-items` 的缩写。网格（Grid）详见更早的布局 NOTES；本题用它只为把 `.card` 摆到屏幕中间。

### 10.3 表单横排，窄了就换行

```css
.converter-form {
  display: flex;       /* 子元素默认排成一行 */
  flex-wrap: wrap;     /* 一行放不下就折到下一行 */
  gap: 12px;           /* 格子之间留缝 */
  align-items: center; /* 一行里上下居中对齐 */
}
```

宽屏大概是：

```text
[ 0.00 ] [ From Unit ▾ ] [ To Unit ▾ ] [ Convert ]
```

375px 时每个控件 `width: 100%`，变成：

```text
[ 0.00          ]
[ From Unit   ▾ ]
[ To Unit     ▾ ]
[ Convert       ]
```

Tab 顺序仍然是：温度 → From → To → Convert，和眼睛从上往下看到的顺序一致。**不要**用 `order` 去改按钮位置。

### 10.4 输入框和按钮的尺寸

```css
.converter-form input,
.converter-form select {
  font: inherit;          /* 跟着页面字体，避免浏览器默认小字 */
  height: 48px;           /* 四个控件一样高 */
  border: 1px solid #111; /* 黑边 */
  border-radius: 10px;    /* 圆角 */
  background: #fff;
  padding: 0 12px;        /* 字不要贴着边 */
}

.converter-form input {
  width: 96px;            /* 数字框窄一些，贴近 mockup */
}

.converter-form select {
  min-width: 140px;       /* 下拉至少这么宽，From Unit 放得下 */
}
```

改 `height: 48px`，四个控件会一起变高或变矮。只改 `input` 的 width，数字框会变宽，下拉不动。

### 10.5 结果颜色

```css
.result {
  margin: 20px 0 0;   /* 和表单拉开距离 */
  color: #1a7f37;     /* 接近 mockup 的绿 */
  font-size: 1.15rem;
}
```

---

## 11. 脚本流程拆解

```text
打开页面
  → 找到 6 个 DOM 节点
  → 听温度 input、两个下拉 change、表单 submit
  → 立刻跑一次 updateConvertButton
      0.00 有效，但两个下拉还是 ''  → Convert 保持禁用

用户改任何一个字段
  → updateConvertButton
      三格都齐 → disabled = false
      缺一格   → disabled = true

用户点 Convert 或在按钮上按 Enter
  → submit 事件
  → preventDefault（拦住整页刷新）
  → 若仍禁用则 return
  → 读数字、from、to
  → toCelsius 再 fromCelsius
  → 显示结果段，写入句子
```

完整提交函数：

```js
form.addEventListener('submit', (event) => {
  event.preventDefault()
  if (btnConvert.disabled) return

  const raw = tempInput.value.trim()
  const value = Number(raw)
  const from = fromUnit.value
  const to = toUnit.value
  const converted = fromCelsius(toCelsius(value, from), to)

  resultEl.hidden = false
  resultEl.textContent = `${formatInputNumber(raw)} ${UNIT_LABEL[from]} is ${formatNumber(converted)} ${UNIT_LABEL[to]}`
})
```

`preventDefault` 的官方说明见 25 NOTES §5。本题对照：表单是 `#converter-form`，默认提交会刷新页面，结果句子会闪一下就没。

---

## 12. 踩坑合集

### 坑 1：三格没齐，Convert 仍能点

- **现象**：下拉还写着 `From Unit`，按钮却是黑的，一点还可能算出怪结果。  
- **原因**：只写了 HTML，没在字段变化时改 `btnConvert.disabled`；或者只改了透明度，没设真正的 `disabled`。  
- **改法**：三个监听都指向 `updateConvertButton`；函数里用 `.disabled = !ready`；开页再调用一次。

### 坑 2：一点 Convert，页面刷新，结果消失

- **现象**：绿字闪一下，输入框回到 `0.00`。  
- **原因**：表单默认提交会重新加载当前页；没写 `event.preventDefault()`。  
- **改法**：在 `submit` 处理函数第一行拦住默认行为。听 `submit`，不要只听按钮 `click`。

### 坑 3：清空数字后，按钮还亮着

- **现象**：把 `34` 删光，From / To 还选着，Convert 仍可点。  
- **原因**：温度框听的是 `change`（要等失焦），或者用 `Number('')` 把空值当成了 `0`。  
- **改法**：温度框听 `input`；`hasValidTemperature` 先判断 `raw === ''`。

### 坑 4：结果写成 `34 celsius is 93.2 fahrenheit`

- **现象**：句子能出，但单位是小写，和 mockup 不一致。  
- **原因**：直接把 `fromUnit.value`（`'celsius'`）拼进句子。  
- **改法**：用 `UNIT_LABEL[from]` 换成 `Celsius`。

### 坑 5：开页结果位置空出一块，或结果根本不出现

- **现象 A**：还没点 Convert，表单下面就空出一行高度。  
- **原因 A**：结果段没有 `hidden`，空 `<p>` 仍占位。  
- **改法 A**：HTML 加 `hidden`，并保留 `.result[hidden] { display: none; }`。  

- **现象 B**：点了 Convert，Console 没报错，就是看不见绿字。  
- **原因 B**：写了 `textContent`，但忘了 `resultEl.hidden = false`。  
- **改法 B**：显示前先拉开 `hidden`。

### 坑 6：`0°C` 换成开尔文，看到 `273.1` 而不是 `273.2`

- **现象**：公式明明是 `273.15`，保留 1 位后变成 `273.1`。  
- **原因**：电脑里的小数不是无限精确，`273.15` 实际可能存成 `273.149999…`，`toFixed(1)` 就向下成了 `273.1`。mockup 的 `93.2` 碰巧不受影响。  
- **改法**：若你希望 `273.2`，把 `formatNumber` 换成先四舍五入再显示：

```js
function formatNumber(value) {
  return Number((Math.round((value + Number.EPSILON) * 10) / 10).toFixed(1))
}
```

当前作品集代码仍用简单的 `toFixed(1)`。验收句 `34 Celsius is 93.2 Fahrenheit` 是对的。

### 坑 7：华氏公式写反

- **现象**：`34 Celsius` 得到的不是 `93.2`。  
- **原因**：摄氏转华氏误写成了 `(C - 32) × 5/9`（那是华氏转摄氏）。  
- **改法**：记住「先到摄氏」。从华氏来用 `(F - 32) * 5 / 9`；去华氏用 `C * 9 / 5 + 32`。用 `32°F → 0°C` 和 `34°C → 93.2°F` 各验一次。

### 坑 8：375px 出现横向滚动条

- **现象**：手机宽度下页面能左右拖。  
- **原因**：四个控件仍强制横排，总宽度超过 375。  
- **改法**：保留 `flex-wrap: wrap`，并在 `@media (max-width: 375px)` 里让 input / select / 按钮 `width: 100%`。

---

## 13. 读完自检

### 你应该能回答

1. 为什么占位项的 `value` 必须是空字符串？`select.value` 在没选单位时读到什么？  
2. 温度框为什么听 `input`，下拉为什么听 `change`？若温度框改听 `change`，删光数字时可能看到什么？  
3. 只把按钮变淡、不设 `disabled`，为什么不算完成官方要求？  
4. `Number('')` 得到什么？所以判断「没填数字」时必须先检查哪一步？  
5. `34°C → °F` 的计算步骤是什么？为什么要先转到摄氏？  
6. `preventDefault` 拦的是哪件浏览器默认动作？不拦会怎样？  
7. `.sr-only` 为什么不用 `display: none`？  
8. 375px 时 Tab 顺序应是怎样？为什么不能靠 `order` 把按钮挪位置？

### 做完对照

- [ ] 开页 Convert 禁用；`0.00` + 两个单位选齐后可以点  
- [ ] `34` + Celsius → Fahrenheit，下方出现 `34 Celsius is 93.2 Fahrenheit`  
- [ ] `32` + Fahrenheit → Celsius，出现 `32 Fahrenheit is 0 Celsius`  
- [ ] 缺任一单位或数字被清空，按钮重新禁用  
- [ ] 点 Convert 后页面不刷新  
- [ ] 键盘 Tab：温度 → From → To → Convert；Enter 能提交  
- [ ] 375px 无横向滚动条  
- [ ] Console 无业务报错（本地静态服务可能多一条 `favicon.ico` 404，与换算无关）

---

## 14. 参考资料

- [roadmap.sh · Temperature Converter](https://roadmap.sh/projects/temperature-converter)  
- [MDN：`<select>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/select)  
- [MDN：`input` 事件](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/input_event)  
- [MDN：`change` 事件](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement/change_event)  
- [MDN：`disabled`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Attributes/disabled)  
- [MDN：`hidden`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Global_attributes/hidden)  
- [MDN：`Number`](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number)  
- [MDN：`Number.isFinite`](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite)  
- [MDN：`Event.preventDefault()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Event/preventDefault)  
- [MDN：`<input type="number">`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/input/number)  
