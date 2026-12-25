# 29 · Theme Switcher with CSS Variables

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | CSS |
| 项目网址 | <https://roadmap.sh/projects/theme-switcher> |
| 状态 | ✅ 已完成 |

**原文题目**：Build a theme switcher that changes a card using CSS variables

**题意**：只用 **HTML + CSS** 做主题切换。页面上有一排三个选项（Light / Dark / Custom）和 **同一张** 预览卡（标题、短段落、按钮）。点不同选项时，卡片外观跟着变，但 HTML 结构不变。主题靠 CSS 变量（设计 token）切换，**不允许 JavaScript**。对照 [mockup.png](mockup.png)。

**本作品集选定**：三个 radio + label；用 `:root:has(#theme-dark:checked)` / `:root:has(#theme-custom:checked)` 覆盖同一组 token。Light 写在默认 `:root`。页面没有 `<script>`。Outfit 字体链接未加，实际回退到系统无衬线字体；不挡验收。未做 `localStorage`（会逼出 JS）。Dark 声明 `color-scheme: dark`，Light / Custom 为 `light`。

## 目标

> The goal of this project is to teach you how to organize a stylesheet around design tokens and use CSS state to swap those tokens.

> … build a tiny UI that can switch between multiple themes using only HTML and CSS. Keep the interface basic: a row of three theme options and one preview card with a heading, short paragraph, and button.

> The theme switch should work without JavaScript by using radio inputs with labels and either `:has` or sibling selectors.

| 要做 | 不必纠结 |
| --- | --- |
| `:root` 定义一小层 token（颜色、圆角等） | 必须用框架 / 必须写 JS |
| Light、Dark、再加一套自定义主题，覆盖**同一组**变量名 | 像素级抄 mockup 字体 |
| 三个 radio + label 切换；`:has` 或 `~` 兄弟选择器 | `localStorage` 记住上次选择（会用到 JS） |
| 始终只有一张预览卡，主题只改样子 | 必须做整站导航、多页面 |
| 卡片样式引用 token，颜色不要写死在组件规则里 | 必须跟随系统 `prefers-color-scheme`（官方未要求） |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Theme Switcher 参考图：同一张卡在 Light / Dark / Custom 三种主题下的样子](mockup.png)

> 原图：<https://assets.roadmap.sh/guest/cropped-x8j36.png>

图上是 **并排画出三种状态**，方便对照；真正页面里仍然只有 **一张卡 + 一排切换**，不是把三张卡都写进 HTML。

从图里能拆出这些块：

```text
┌─────────────────────────────────┐
│  ┌───────┬───────┬────────┐     │
│  │ Light │ Dark  │ Custom │     │  ← 三段式切换；当前项填主题强调色、白字
│  └───────┴───────┴────────┘     │
│                                 │
│  Hello, World!                  │  ← 标题
│  This is a simple card that     │
│  changes theme with CSS         │  ← 灰色说明
│  variables.                     │
│                                 │
│  [ Primary Button ]             │  ← 按钮跟当前主题强调色走
└─────────────────────────────────┘
```

| 主题 | 卡片底 | 标题 | 说明文字 | 当前选项 / 按钮 |
| --- | --- | --- | --- | --- |
| Light | 白 | 近黑 | 灰 | 蓝 |
| Dark | 近黑 | 白 | 浅灰 | 蓝 |
| Custom | 浅米白 | 近黑 | 灰 | 绿 |

三段切换是连在一起的圆角条：未选项浅底深字，选中项填强调色、白字。

## Things to keep in mind（官方）

- [x] **Tokens at `:root`**：在 `:root` 定义一小层 token，例如 `--color-bg`、`--color-surface`、`--color-text`、`--color-accent`、`--radius-md`  
- [x] **Theme variants**：Light、Dark、Custom 都覆盖**同一组**变量名；卡片引用 token，不写死颜色  
- [x] **Switch without JavaScript**：三个 radio + label；用 `:has` 或 general sibling combinator（`~`）命中选中态  
- [x] **Keep the markup the same**：主题只改同一张预览卡的外观；不要为每个主题复制一张卡  
- [x] **Avoid hardcoded colors**：token 层以外不要再写死颜色  

## 官方 Requirements

- [x] 至少定义 **三种** 主题  
- [x] **不允许 JavaScript**  
- [x] 切换控件可见，并且 **键盘可操作**  
- [x] 每套主题都定义同一组 token 名，切换后不能留下未定义的变量  

对照 mockup 补充（图上有、正文未逐条写死，建议做）：

- [x] 选项文案为 **Light / Dark / Custom**  
- [x] 卡片文案接近：`Hello, World!` / `This is a simple card that changes theme with CSS variables.` / `Primary Button`  
- [x] Custom 主题用绿色强调色，和 Light / Dark 的蓝色区分开  

## 实现

- 入口：`index.html`  
- 样式：`style.css`（`:root` token；`:has` 换肤；`+` 给当前 label 上色）  
- 技术：**只用 HTML + CSS**（官方禁止 JS）  
- 对照：[mockup.png](mockup.png)  
- 运行方式：直接打开 / `npx serve .`  

```text
三个 radio（同一 name）+ 对应 label
        │
        ▼
   某个 radio:checked
        │
        ▼
:root:has(#theme-dark:checked) 等覆盖同一组 token
        │
        ▼
卡片继续读 var(--color-…) ，外观跟着变
```

完整讲解见 [NOTES.md](NOTES.md)。

## 验收（官方 + 作品集）

- [x] 至少 Light / Dark / Custom 三套主题，切换后同一张卡外观改变  
- [x] 页面没有 JS；切换靠 radio + CSS  
- [x] 三个选项键盘可操作（Tab 进入、方向键在同组 radio 间切换）  
- [x] 每套主题 token 名齐全；组件规则不写死颜色  
- [x] 应用逻辑无报错；开发者工具可能仍请求 `/favicon.ico` 得到 404（页面未声明 icon，见 NOTES 坑 11）  
- [x] 窄屏 375px 下没有横向滚动条  
- [x] 深色主题下，原生控件 / 滚动条跟深色走（`color-scheme`）  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **Token**：颜色、圆角写在 `:root`；卡片只写 `var(--color-surface)` 这类名字。  
- **三套主题**：Dark / Custom 用 `:root:has(#…:checked)` 覆盖**同一组**变量名；Light 用默认 `:root`。  
- **切换**：三个 `name="theme"` 的 radio；`input` 必须紧跟自己的 `label`。  
- **选中条**：`.theme-switch__input:checked + .theme-switch__label`。  
- **无 JS**：浏览器自己改 `checked`；刷新回到 Light。  
- **`color-scheme`**：Dark 写 `dark`，否则滚动条可能仍按浅色画。  
- **藏 radio**：不用 `display: none`；焦点圈画在 `input:focus-visible + label` 上。  
- **375**：`.theme-switch { min-width: 0; min-inline-size: 0; }`，卡片 `width: min(22rem, 100%)`。  
