# 17 · Blog Post Page

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · Semantic HTML · Text Content · Accessibility |
| 项目网址 | <https://roadmap.sh/projects/blog-post-page> |
| 状态 | ✅ 已完成 |

**原文题目**：Build a single semantic HTML blog post with proper text elements, links, and a figure  

**题意**：做**一篇**博客文章页——用对语义分区和正文标签（标题层级、段落、列表、引用、代码、强调、链接、带说明的图）。官方：**本课不做视觉美化专项**（styling 留给后面的题）；作品集保持无 CSS，结构对即可。

## 目标

> … mark up **long-form content** in HTML … semantic regions, the right text elements … and **real links**. **Do not style the page**; styling will be addressed in a later project. Focus on the structure that a reader, a **screen reader**, and a **search engine** will all see.

| 要做 | 不必纠结 |
| --- | --- |
| `header` + `main` > `article` + `footer` | 完整视觉设计 |
| 一个 `h1`；文内 `h2` / `h3`，不跳级 | `div` 冒充标题 |
| `p` / `ul`·`ol` / `blockquote`+`cite` / `code`·`pre` | 引用写成普通灰字 |
| 有语义的 `em` / `strong` | 纯装饰斜体/粗体 |
| 描述性链接；禁止 click here / read more | JS / 框架 |
| `figure` + `img[alt]` + `figcaption` | 像素级抄手绘风 |
| `title` / `charset` / `viewport` / `meta description` | |

参考 mockup：[mockup.png](mockup.png)

> 原图：<https://assets.roadmap.sh/guest/blog-image-0wv17.png>

## 官方 Checklist

- [x] 单页：`header` / `main`（内含单个 `article`）/ `footer`
- [x] 一个 `h1`；文内真实小节用 `h2`（不跳级）
- [x] 列表、引用、代码元素按语义使用
- [x] 每条链接都是描述性文案
- [x] 一个 `figure`：有用 `alt` 的 `img` + `figcaption`
- [x] head：`title`、`charset`、`viewport`、`meta description`

## 实现

- 入口：`index.html`
- 插图：`mountains.svg`
- 样式：无（官方 Do not style）
- 运行：双击 / `npx serve .`

## 验收（官方 + 作品集）

- [x] `<header>` + `<main>` + 单个 `<article>` + `<footer>`
- [x] 唯一 `h1`；文内真实 `h2`，不跳级
- [x] 段落、列表、`blockquote`+`cite`、行内 `code`、`pre`>`code`
- [x] 有意义的 `em` 与 `strong`
- [x] 描述性链接；无 click here / read more
- [x] `figure` + 有用 `alt` + `figcaption`
- [x] `title` / `charset` / `viewport` / `meta description`
- [x] 结构贴近 mockup；未做成视觉专项
- [x] console 无报错

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **壳 vs 文**：导航/版权在 `header`/`footer`；整篇进 `main` > `article`。  
- **figure**：`alt` 写图里有什么；`figcaption` 是图注——二者不互相替代。  
- **em / strong**：语气 vs 重要性，不是斜体/粗体按钮。  
- **链接**：可见文字说明目的地（如 HTML Living Standard）。  
- **官方**：结构优先；本课不写美化 CSS。
