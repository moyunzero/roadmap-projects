# 17 · Blog Post Page — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [16 Pricing Comparison Table](../16-pricing-comparison-table/NOTES.md) 之后，本题继续 **纯 HTML**：第一次正经排一篇 **长文博客**（分区 + 正文标签全家桶）。
>
> **怎么用**：一边打开 [index.html](index.html)、[mountains.svg](mountains.svg)、[mockup.png](mockup.png)，一边对照。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新概念写法对齐硬锁：**先官方文档体，再本题对照**（见规则 `roadmap-notes-zero-basis`；范例 15 NOTES §5）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：`<article>`（先官方，再对照本题）](#4-核心article先官方再对照本题)
5. [核心：`<figure>` / `<figcaption>`（先官方，再对照本题）](#5-核心figure--figcaption先官方再对照本题)
6. [核心：`<em>` 与 `<strong>`（先官方，再对照本题）](#6-核心em-与-strong先官方再对照本题)
7. [引用：`blockquote` + `cite`](#7-引用blockquote--cite)
8. [其余正文标签速览](#8-其余正文标签速览)
9. [页面壳：header / main / footer + head 元数据](#9-页面壳header--main--footer--head-元数据)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做 **一页博客文章**：站点导航在上头，中间是 **一篇** 完整文章，底下是版权。

官方目标：

- 用对 **语义分区**：`header`、`main` 里一个 `article`、`footer`
- 用对 **长文标签**：标题层级、段落、列表、引用、代码、强调、链接、带说明的图
- **本课不做视觉美化专项**（官方：Do not style；默认浏览器样式即可）

和 [02 Basic HTML Website](../02-basic-html-website/) 比：02 是多页壳子；本题练的是 **一篇长文内部** 怎么标「这段是引用、这块是图、这句在加重语气」。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
MyBlog
Home  Blog  About  Contact

Why Semantic HTML Matters
May 20, 2026 by Alex Carter

导语段落…

Benefits
• …
• …
• …

Examples
… meaning … important ideas …
┌──────────┐
│  山 + 日  │
└──────────┘
Mountains at sunrise.

│ The best way to learn HTML…
  — MDN Web Docs

Code sample
… <code> … <main> …
┌────────────────┐
│ <p class=…>    │
└────────────────┘

Learn more
… HTML Living Standard …

© 2026 MyBlog. All rights reserved.
```

| 块 | 在 HTML 里 |
| --- | --- |
| 站名 + 导航 | `<header>`（**不在** `article` 里） |
| 整篇博文 | `<main>` → 单个 `<article>` |
| 版权 | `<footer>` |

---

## 3. 文件从哪开始读

```text
17-blog-post-page/
├── index.html     ← 整页语义结构（本题核心）
├── mountains.svg  ← figure 里的示意插图
├── mockup.png
├── README.md
└── NOTES.md
```

打开：双击 `index.html`，或本目录 `npx serve .`。  
**没有** `style.css`——官方要求本课别做成美化专项。

---

## 4. 核心：`<article>`（先官方，再对照本题）

> 结构对齐 MDN：[`<article>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/article)

### 4.1 概述

**是什么**：`<article>` 表示 **一段可以独立拿出来分发或复用的内容**——比如一篇博文、一条论坛帖、一条新闻。

生活类比：报纸上「这一整篇报道」可以剪下来贴到别处，别人仍能看懂它是一篇完整文章。导航、页脚版权通常 **不属于** 这篇报道本身。

它解决什么问题：告诉读屏和搜索引擎「从这里到对应结束标签，是 **一篇独立作品**」，而不是随便一块 `div`。

---

### 4.2 Reference

| 项 | 说明 |
| --- | --- |
| 元素 | `<article>…</article>` |
| 常见孩子 | 标题（常有一个 `h1`～`h3`）、段落、小节标题、图、列表等 |
| 可嵌套？ | 可以（如评论套在文章里）；本题 **不嵌套**，只要外层一个 |
| 和 `section` | `section` ≈ 有主题的分区；`article` ≈ 更强调「独立成篇」 |
| 和 `main` | `main` = 本页 **主内容区**（一页通常一个）；`article` = 主内容里的 **那篇文章** |

```text
main          ← 本页主内容
└── article   ← 这一篇博文
    ├── h1
    ├── p / h2 / ul / figure …
```

---

### 4.3 Caveats / 注意

- **注意**：不是「凡是内容都包 article」。侧栏小部件、单纯分组用 `section` / `div` 更合适。
- **注意**：站点级导航、全站页脚一般放在 `article` **外面**（`header` / `footer`）。
- **建议**：一页只展示一篇帖时：`main` 里 **一个** `article`（本题就是这样）。

---

### 4.4 Usage · 与业务无关的最小例子

```html
<main>
  <article>
    <h1>Hello semantics</h1>
    <p>This post can stand alone.</p>
  </article>
</main>
```

把整段 `article` 复制到另一页，标题+正文仍是完整一篇。

---

### 4.5 本题对照

| 官方概念 | 本项目 |
| --- | --- |
| 独立成篇的内容 | `<article>`（约第 26–87 行） |
| 文章标题 | `<h1>Why Semantic HTML Matters</h1>` |
| 不进 article 的壳 | `<header>`（MyBlog + nav）、`<footer>`（©） |
| 包住 article 的主区 | `<main>` |

改一处试试：若把 `<nav>` 挪进 `article`，读屏会把「Home / Blog…」当成 **文章的一部分**——结构就错了。

---

## 5. 核心：`<figure>` / `<figcaption>`（先官方，再对照本题）

> 结构对齐 MDN：[`<figure>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/figure) · [`<figcaption>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/figcaption) · [`alt`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLImageElement/alt)

### 5.1 概述

**是什么**：`<figure>` 表示 **一段被正文引用、又可相对独立看的插图/图表/代码**；`<figcaption>` 是它的 **可见图注**。

生活类比：课本插图下方那行「图 3：……」——图是 figure，那行字是 figcaption。

它解决什么问题：把「图 + 说明」绑成一组；读屏能知道说明属于这张图，而不是随便一个段落。

---

### 5.2 Reference

| 项 | 说明 |
| --- | --- |
| `<figure>` | 容器；里面常有 `img`、图表、甚至代码块 |
| `<figcaption>` | 图注；可作 figure 的 **第一个或最后一个** 子元素 |
| `img` 的 `alt` | **替代文本**：看不见图时，用文字描述 **图里有什么** |
| `width` / `height` | 可选；写上有助布局稳定 |

```text
figure
├── img[alt="…"]
└── figcaption   ← 给所有人看的说明
```

---

### 5.3 Caveats / 注意

- **注意：`alt` ≠ `figcaption`**  
  - `alt`：图的内容描述（无障碍 / 图挂了时）  
  - `figcaption`：图注、出处、补充说明  
  - **不要**写了 figcaption 就把 `alt=""` 了事（装饰性除外）；也 **不要**两处复制同一句当偷懒。
- **注意**：装饰性分隔线才用空 `alt`；本题山图是内容，必须有有用 `alt`。
- **建议**：一题至少练 **一个** figure（官方 checklist）。

---

### 5.4 Usage · 最小例子

```html
<figure>
  <img src="chart.png" alt="Bar chart: Q1 sales higher than Q2" />
  <figcaption>Figure 1. Quarterly sales.</figcaption>
</figure>
```

---

### 5.5 本题对照

| 官方概念 | 本项目 |
| --- | --- |
| figure | `<figure>`（Examples 小节下） |
| 图 | `src="mountains.svg"` |
| alt | `Line drawing of mountain peaks under a rising sun` |
| figcaption | `Mountains at sunrise.` |

改 `alt` 成空字符串 → 读屏可能直接跳过图，只听到图注，**丢了「图里是山和太阳」这层信息**。

---

## 6. 核心：`<em>` 与 `<strong>`（先官方，再对照本题）

> 结构对齐 MDN：[`<em>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/em) · [`<strong>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/strong)

### 6.1 概述

浏览器默认常把 `em` 显示成斜体、`strong` 显示成粗体——但 **语义不是「斜体按钮 / 粗体按钮」**。

| 标签 | 白话 | 读屏大致感觉 |
| --- | --- | --- |
| `<em>` | **语气加重 / 重音**（这句话里哪个词要读重一点） | 强调朗读 |
| `<strong>` | **重要性 / 严重性**（警告、关键结论） | 更强的「重要」提示 |

生活类比：

- 「我 **才** 没说错」→ 重音在「才」→ 更像 `em`  
- 「**禁止**触碰电线」→ 重要性 → 更像 `strong`

若只是「设计师觉得斜好看」，用 CSS `font-style`，别滥用 `em`。

---

### 6.2 Reference

| 项 | `em` | `strong` |
| --- | --- | --- |
| 含义 | stress emphasis（语气） | strong importance |
| 可嵌套 | 可以；嵌套越深语气越重 | 可以；表示更强重要性 |
| 别当成 | 纯斜体装饰 | 纯粗体装饰 |
| 相关但不等同 | `<i>` 常表示术语/心情等（另有用途） | `<b>` 常表示引起注意但非「重要」 |

---

### 6.3 Caveats / 注意

- **注意**：整段包 `strong`「为了变粗」→ 读屏会以为整段都特别重要，反而噪音。
- **注意**：官方本题要求：**有意义地用**，不要只为外观。
- **建议**：同一句里可以同时出现：语气词用 `em`，关键概念用 `strong`。

---

### 6.4 Usage · 最小例子

```html
<p>Press the <em>red</em> button only in an emergency.</p>
<p><strong>Warning:</strong> Do not delete the database.</p>
```

---

### 6.5 本题对照

```html
Tags carry <em>meaning</em>, and that
<em>meaning matters</em> when you mark up
<strong>important ideas</strong> for every reader.
```

| 词 | 标签 | 为什么 |
| --- | --- | --- |
| meaning / meaning matters | `em` | 语气上突出「含义」 |
| important ideas | `strong` | 标成 **重要** 概念 |

把 `strong` 全改成 `span style="font-weight:bold"` → 样子可能像，但文档树里 **丢了「重要」语义**。

---

## 7. 引用：`blockquote` + `cite`

> 对齐 MDN：[`<blockquote>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/blockquote) · [`<cite>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/cite)

### 是什么

- `blockquote`：**一整段引自别处的话**（块级引用）  
- `cite`：**作品标题 / 来源名称**（书名、文档名、站点名等）

### 本题对照

```html
<blockquote>
  <p>The best way to learn HTML is by writing it.</p>
  <p>— <cite>MDN Web Docs</cite></p>
</blockquote>
```

**建议**：引用正文用 `p` 包起来，结构更清晰。  
**注意**：`cite` 标的是 **作品名**，不是随便斜体人名装饰（人名规范有争议，本题按 mockup 标来源名即可）。

---

## 8. 其余正文标签速览

这些在更早题目里见过；本题要 **凑齐** 官方清单。

### 标题层级

```text
h1  Why Semantic HTML Matters   ← 全文一个
├── h2 Benefits
├── h2 Examples
├── h2 Code sample
└── h2 Learn more
```

**注意**：不要为了「看起来小」跳过 `h2` 直接写 `h3`。层级是大纲，不是字号旋钮。

### 列表

```html
<ul>
  <li>Build more accessible websites</li>
  …
</ul>
```

无序用 `ul`，有步骤顺序用 `ol`。

### 代码

| 场景 | 标签 |
| --- | --- |
| 句子里的标签名、短代码 | `<code>` |
| 多行代码块 | `<pre><code>…</code></pre>` |

在 HTML 源码里要显示 `<p>`，须写成 `&lt;p&gt;`，否则浏览器会当成真标签解析。

### 描述性链接

```html
<a href="https://html.spec.whatwg.org/multipage/">HTML Living Standard</a>
```

**禁止**：`click here`、`read more`——听链接列表时不知道去哪。  
链接可见文字 **本身** 就要说明目的地。

### 日期

```html
<time datetime="2026-05-20">May 20, 2026</time>
```

`datetime` 给机器；标签里的文字给人看。

---

## 9. 页面壳：header / main / footer + head 元数据

### 分区（复习）

| 区域 | 本题内容 |
| --- | --- |
| `header` | MyBlog + Primary `nav` |
| `main` | 唯一主内容 → 一个 `article` |
| `footer` | © 2026 MyBlog… |

`nav` 加了 `aria-label="Primary"`，有多个导航时更好区分（本题一个也无妨写上）。

### head 元数据（官方硬性）

```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Why Semantic HTML Matters — MyBlog</title>
<meta name="description" content="…" />
```

| 项 | 干什么 |
| --- | --- |
| `charset` | 字符编码，避免中文/符号乱码 |
| `viewport` | 手机别缩成「桌面缩小版」 |
| `title` | 浏览器标签标题；搜索结果标题常参考它 |
| `description` | 摘要；搜索结果里常当简介片段 |

---

## 10. 踩坑合集

### 坑 1：导航塞进 article

- **现象**：文章大纲/读屏把 Home、Blog 当成正文结构。  
- **原因**：壳和文没分开。  
- **改法**：`header`/`footer` 在 `article` 外；`main` > `article` 只放博文。

### 坑 2：跳级标题（h1 后直接 h3）

- **现象**：大纲乱，辅助技术宣布层级跳跃。  
- **原因**：把标题当字号用。  
- **改法**：需要小节先 `h2`，再细分才 `h3`。

### 坑 3：只有 figcaption，alt 空洞

- **现象**：图加载失败或读屏时信息不足。  
- **原因**：以为图注能替代 alt。  
- **改法**：`alt` 写图里有什么；`figcaption` 写图注（本题：`Mountains at sunrise.`）。

### 坑 4：用 `b`/`i` 或纯 CSS 冒充强调语义

- **现象**：样子对，文档不表达「重要/重音」。  
- **原因**：外观 ≠ 语义。  
- **改法**：语气用 `em`，重要性用 `strong`（本题 Examples 段）。

### 坑 5：链接写 click here

- **现象**：读屏「链接列表」模式一串无意义词。  
- **原因**：上下文离开后链接失联。  
- **改法**：可见文字直接写目的地名（如 HTML Living Standard）。

### 坑 6：代码块里直接写裸 `<p>`

- **现象**：预览里代码「消失」或页面结构被拆坏。  
- **原因**：浏览器把示例当真实 HTML 解析。  
- **改法**：示例里写 `&lt;p&gt;`…（见本题 `pre`>`code`）。

### 坑 7：为了「好看」先写一大坨 CSS

- **现象**：精力花在圆角阴影，结构 checklist 反而漏。  
- **原因**：官方本课明确 Do not style。  
- **改法**：结构过关再交给后续美化题；本题无 `style.css` 是刻意的。

---

## 11. 读完自检

### 关于 `article` / `figure` / 强调（请务必能答）

1. `main` 和 `article` 各管什么？本题为什么 `nav` 不进 `article`？  
2. `alt` 和 `figcaption` 分别回答读者的哪类问题？能互相删掉吗？  
3. `em` 和 `strong` 语义差别一句话？什么时候不该用它们？  
4. `useState` 式自检延伸：若只改 CSS 让字变斜，文档树里还剩「强调」吗？

### 关于本题功能

5. 打开页面：能否指出 header / article / footer 三块？  
6. 是否能找到：`ul`、`blockquote`+`cite`、行内 `code`、`pre`>`code`、描述性链接？  
7. head 里是否有 `description`？`time` 是否带 `datetime`？  
8. 用 [W3C Nu](https://validator.w3.org/nu/) 扫一遍是否无报错？

### 做完对照

- [ ] 能默画「壳 vs article」ASCII 图  
- [ ] 能独立写一个带 figure 的小节（alt + figcaption 不混）  
- [ ] 能说出本题为何几乎不写 CSS  

---

## 12. 参考资料

- [MDN: `<article>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/article)
- [MDN: `<figure>` / `<figcaption>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/figure)
- [MDN: `<em>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/em) · [`<strong>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/strong)
- [MDN: `<blockquote>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/blockquote) · [`<cite>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/cite)
- [MDN: `<code>` / `<pre>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/code)
- [MDN: 文字基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs)
- [HTML Living Standard](https://html.spec.whatwg.org/multipage/)
- 官方题面：<https://roadmap.sh/projects/blog-post-page>
