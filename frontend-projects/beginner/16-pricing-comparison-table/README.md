# 16 · Pricing Comparison Table

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · Tables · Semantic HTML · Accessibility |
| 项目网址 | <https://roadmap.sh/projects/pricing-comparison-table> |
| 状态 | ✅ 已完成 |

**原文题目**：Build a single-page pricing comparison using a real, accessible HTML table  

**题意**：用**真正的** `<table>`（不是一堆 `div` 拼格子）做三栏订阅套餐对比页；带好 `caption`、表头/行头 `scope`、至少一个合并单元格。官方：**本课不做视觉美化专项**；作品集仅加极简格子线方便对照 mockup。

## 目标

> … display structured data in HTML using a **real, accessible table** … proper headers, a **caption**, and **row scopes**. **Do not style the page** (full styling later). Focus on **table structure** and **semantic markup**.

| 要做 | 不必纠结 |
| --- | --- |
| `header` / `main` / `footer` | 完整视觉设计系统 |
| 真 `<table>` + caption / thead / tbody | div 伪表格 |
| `scope="col"` / `scope="row"` | JS / 框架 |
| 有意义的 `colspan` / `rowspan` | 年付月付切换 |

参考 mockup：[mockup.png](mockup.png)

> 原图：<https://assets.roadmap.sh/guest/chatgpt-image-may-25-2026-07_40_49-pm-fbkag.png>

## 官方 Checklist

- [x] 语义页面：header / main / footer  
- [x] `<table>` + `<caption>` + `<thead>` + `<tbody>`  
- [x] 列头 `scope="col"`，行头 `scope="row"`  
- [x] 至少一处有意义的 `colspan` 或 `rowspan`  
- [x] head：`title` / `charset` / `viewport`  

## 实现

- 入口：`index.html`
- 样式：`style.css`（仅边框 / 脚注灰底，非美化专项）
- 运行：双击 / `npx serve .`

## 验收（官方 + 作品集）

- [x] `<header>` + `<main>` + `<footer>` 齐全  
- [x] 真 `<table>`：`<caption>`（首子元素）+ `<thead>` + `<tbody>`  
- [x] 列头 `scope="col"`；套餐名 `scope="row"`  
- [x] 有意义的 `colspan`（`tfoot` 说明行）  
- [x] 三套餐对比，贴近 mockup  
- [x] 元数据齐全；未做成完整视觉专项  
- [x] 有可见单元格边框（极简 CSS，便于对照）  
- [x] HTML 过 W3C Nu；console 无报错  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **table**：caption → thead(col) → tbody(row) → 可选 tfoot；合并用 colspan/rowspan。  
- **别混**：导航在 header；「Plan comparison」是 h2；列头才是 Plan/Storage…。  
- **默认无框**：需 CSS `border` + `border-collapse` 才像 mockup 线框。  
- **官方**：结构优先；完整 styling 留给后续题。  
- **复习**：API 文档体写法见 15 NOTES §5 范例。
