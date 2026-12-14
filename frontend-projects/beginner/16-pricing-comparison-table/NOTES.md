# 16 · Pricing Comparison Table — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [15 Flash Cards](../15-flash-cards/NOTES.md) 之后，本题回到 **纯 HTML**：第一次正经用 **可访问的 `<table>`**。
>
> **怎么用**：一边打开 [index.html](index.html)、[style.css](style.css)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新 API 写法对齐硬锁：**先官方文档体，再本题对照**（见规则 `roadmap-notes-zero-basis`）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：HTML table（先官方，再对照本题）](#4-核心html-table先官方再对照本题)
5. [页面骨架：header / main / footer](#5-页面骨架header--main--footer)
6. [为什么浏览器默认「不像表格」](#6-为什么浏览器默认不像表格)
7. [踩坑合集](#7-踩坑合集)
8. [读完自检](#8-读完自检)
9. [参考资料](#9-参考资料)

---

## 1. 用大白话说：这题在干什么

做一页 **套餐对比**：Free / Pro / Business 三行，Storage / Projects / Support 等列。

官方目标：

- 用 **真正的 `<table>`** 表示这种「行列交叉」的数据  
- 写好 **caption、thead/tbody、scope、合并单元格**  
- 页面用 **header / main / footer** 包起来  
- **本课不要做成视觉美化专项**（官方：Do not style；我们只加了**格子线**方便对照 mockup）

和用一堆 `div` 画格子不同：表格告诉读屏「这一格属于哪一行、哪一列」。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
Acme Plans
Home  About  Contact

Plan comparison

┌──────────┬─────────┬──────────┬──────────────┐
│ Plan     │ Storage │ Projects │ Support      │
├──────────┼─────────┼──────────┼──────────────┤
│ Free     │ 5 GB    │ 3        │ Email        │
│ Pro      │ 100 GB  │ 25       │ Priority Email│
│ Business │ 1 TB    │ Unlimited│ 24/7 Phone   │
├──────────┴─────────┴──────────┴──────────────┤
│ All plans include SSL and daily backups      │
└──────────────────────────────────────────────┘

© …
```

| 块 | 在 HTML 里 |
| --- | --- |
| 站名 + 导航 | `<header>`，不在 table 里 |
| 「Plan comparison」 | `<main>` 里 table **上面**的 `<h2>` |
| 表本身 | `<table>` + caption / thead / tbody / tfoot |
| 版权 | `<footer>` |

---

## 3. 文件从哪开始读

```text
16-pricing-comparison-table/
├── index.html    ← 语义结构 + 表（本题核心）
├── style.css     ← 仅边框等极简样式（看清格子）
├── mockup.png
├── README.md
└── NOTES.md
```

打开：双击 `index.html`，或本目录 `npx serve .`。

---

## 4. 核心：HTML table（先官方，再对照本题）

> 结构对齐 MDN：  
> [HTML table 基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics) ·  
> [`<table>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/table) ·  
> [`<th>` / `scope`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/th)

### 4.1 概述

`<table>` 表示 **表格数据（tabular data）**：每一行、每一列有固定含义，交叉处是一个值。

生活类比：Excel 里「左列姓名、上列科目、格子分数」——这才用 table。  
**不要**用 table 给整站做两栏布局（那是 CSS）。

---

### 4.2 Reference · 常用元素

| 元素 | 作用 |
| --- | --- |
| `<table>` | 整张表 |
| `<caption>` | 表的标题/说明；**必须是 table 的第一个子元素** |
| `<thead>` | 表头区（列标题行） |
| `<tbody>` | 表体（数据行） |
| `<tfoot>` | 表尾（合计、脚注；可选） |
| `<tr>` | 一行 |
| `<th>` | 表头单元格（列名或行名） |
| `<td>` | 普通数据单元格 |

```text
table
├── caption
├── thead → tr → th…
├── tbody → tr → th/td…
└── tfoot → tr → …（可选）
```

---

### 4.3 Reference · 关键属性

#### `scope`（写在 `<th>` 上）

说明这个表头 **管哪些格子**（辅助技术靠它读上下文）。

| 值 | 含义 |
| --- | --- |
| `col` | 管这一 **列** |
| `row` | 管这一 **行** |
| `rowgroup` / `colgroup` | 管一组行/列（进阶） |

视觉上可能没变化；对读屏很重要。

#### `colspan` / `rowspan`（写在 `th` 或 `td` 上）

| 属性 | 含义 | 默认 |
| --- | --- | --- |
| `colspan="n"` | 横向占 n 列 | `1` |
| `rowspan="n"` | 纵向占 n 行 | `1` |

每一行「格子数」（算上 colspan）应等于表的列数，否则会对不齐。

---

### 4.4 Caveats（注意）

1. **`caption` 必须是 `<table>` 第一个子节点**（在 `thead` 前）。  
2. **列数要对齐**：少写单元格或乱 `colspan` 会乱版。  
3. **行头用 `<th scope="row">`**，不要只用 `<td>`。  
4. **合并要有意义**：为合并而合并会更难读。  
5. **别把页面导航塞进 `thead`**：导航属于 `<header>` / `<nav>`，不是列标题。

---

### 4.5 Usage · 与本题无关的最小例子

```html
<table>
  <caption>最高的大坝</caption>
  <thead>
    <tr>
      <th scope="col">大坝</th>
      <th scope="col">国家</th>
      <th scope="col">高度</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">锦屏一级</th>
      <td>中国</td>
      <td>305 m</td>
    </tr>
    <tr>
      <th scope="row">努列克坝</th>
      <td>塔吉克斯坦</td>
      <td>300 m</td>
    </tr>
  </tbody>
</table>
```

读「305 m」时可关联到列「高度」+ 行「锦屏一级」。

---

### 4.6 本题对照

打开 [index.html](index.html)：

| 官方 / MDN | 本题 |
| --- | --- |
| 表格数据 | Free/Pro/Business × Storage/Projects/Support |
| `<caption>` | `Acme subscription plans comparison` |
| `<thead>` + `scope="col"` | Plan、Storage、Projects、Support |
| `<th scope="row">` | Free、Pro、Business |
| `<td>` | 5 GB、Email… |
| 有意义的合并 | `<tfoot>` 里 `colspan="4"` 的 SSL 说明 |
| 页面语义 | `<header>`（站名+nav）、`<main>`（h2+表）、`<footer>` |

```html
<thead>
  <tr>
    <th scope="col">Plan</th>
    <th scope="col">Storage</th>
    <th scope="col">Projects</th>
    <th scope="col">Support</th>
  </tr>
</thead>
<tbody>
  <tr>
    <th scope="row">Free</th>
    <td>5 GB</td>
    <td>3</td>
    <td>Email</td>
  </tr>
  <!-- Pro / Business … -->
</tbody>
<tfoot>
  <tr>
    <td colspan="4">All plans include SSL and daily backups</td>
  </tr>
</tfoot>
```

`colspan="4"`：一行只放一个格子，但横向占满四列——和 mockup 底栏一致。

---

## 5. 页面骨架：header / main / footer

表格 **外面** 还有一页：

```html
<header>
  <h1>Acme Plans</h1>
  <nav>… Home / About / Contact …</nav>
</header>
<main>
  <h2>Plan comparison</h2>
  <table>…</table>
</main>
<footer>…</footer>
```

| 容易混 | 正确位置 |
| --- | --- |
| Home / About / Contact | `<nav>` 链接，**不是** `th scope="col"` |
| Plan comparison | `<h2>`，在 table **上方** |
| caption | 说明「表在比什么」，不必重复当站点大标题 |

---

## 6. 为什么浏览器默认「不像表格」

浏览器默认 `<table>` **常常不画黑框**。结构对了，看起来仍像几行字。  
mockup 里的格子是 **CSS（或旧式 border 属性）画出来的**。

官方本课强调「先别做视觉专项」；本作品集为对照 mockup，在 [style.css](style.css) 只加了极简边框：

```css
table {
  border-collapse: collapse; /* 相邻边框合成一条线 */
}

th,
td {
  border: 1px solid #000;
  padding: 0.4rem 0.6rem;
}

tfoot td {
  background: #e8e8e8; /* 贴 mockup 底行灰底 */
}
```

| 属性 | 干什么 |
| --- | --- |
| `border-collapse: collapse` | 格子共用边线，更像线框稿 |
| `border` | 画出单元格框 |
| `padding` | 字别贴边 |
| `tfoot` 背景 | 区分脚注行（可选） |

这 **不是** 完整视觉设计；完整美化留给后续定价卡等题。

---

## 7. 踩坑合集

### 坑 1：把导航写进 `thead`

- **现象**：列头变成 Home / About / Contact。  
- **原因**：把「网站导航」和「表列名」混在一起。  
- **改法**：导航放 `<header><nav>`；列头才是 Plan / Storage…。

### 坑 2：列名写在 `tbody` 第一行

- **现象**：Plan/Storage… 被当成数据行；缺 `thead`。  
- **原因**：没分清表头区和表体。  
- **改法**：列名进 `thead` + `scope="col"`；tbody 只有套餐行。

### 坑 3：`caption` 里再套 `<p>`，或把页面标题只放 caption

- **现象**：结构别扭；页面大纲不清晰。  
- **改法**：caption 直接写文字；页面用 `h1`/`h2`。

### 坑 4：某一行单元格数量对不齐

- **现象**：表格缺角、错位。  
- **原因**：少写了 `td`，或 `colspan` 加错。  
- **改法**：每行「有效列数」都等于 4（本题）。

### 坑 5：有表但看不见框

- **现象**：像纯文本。  
- **原因**：默认无边框。  
- **改法**：极简 CSS `border` + `border-collapse`（见 §6）。

---

## 8. 读完自检

### 关于 table API

1. `<caption>`、`<thead>`、`<tbody>`、`<th>`、`<td>` 各干什么？caption 必须放在哪？  
2. `scope="col"` 和 `scope="row"` 差在哪？为什么视觉上可能看不出？  
3. `colspan="4"` 在本题脚注行解决了什么布局问题？  
4. 什么时候该用 table？什么时候不该？

### 关于本题页面

5. 为什么 Home/About/Contact 不能当列头？  
6. 浏览器为什么默认「不像表」？我们加的 CSS 各自干什么？

做完对照：

- [ ] header / main / footer 齐全  
- [ ] caption + thead(col) + tbody(row) + 有意义的 colspan  
- [ ] 格子线可见；内容贴近 mockup  
- [ ] 未做成完整视觉美化专项  

---

## 9. 参考资料

- [MDN: HTML table 基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics)
- [MDN: `<table>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/table)
- [MDN: `<th>` 与 `scope`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/th)
- [MDN: `<caption>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/caption)
- [MDN: `border-collapse`](https://developer.mozilla.org/zh-CN/docs/Web/CSS/border-collapse)

相关前作：[07 · 表单与语义](../07-accessible-form-ui/NOTES.md)（若已有）· [15 · 官方文档体笔记范例](../15-flash-cards/NOTES.md)
