# 07 · Accessible Form UI

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · Accessibility · Forms |
| 项目网址 | <https://roadmap.sh/projects/accessible-form-ui> |
| 状态 | ✅ 已完成 |

**原文题目**：Create an accessible form UI using HTML and CSS

**题意**：用 HTML + CSS 做一个**无障碍友好**的表单界面（静态 UI；完整校验/显隐密码以后可加 JS）。

## 目标

> The goal of this project is to not only help you practice your HTML and CSS but also to focus on creating an accessible form that is easy to use for all users, including those with disabilities.

官方对成品内容的描述：

> … fields for a full name, email, password, and confirm password, along with a button to toggle the visibility of the password text. Additionally, the form will feature a completeness progress bar and a checklist of requirements that must be met for the form to reach 100% completeness. While this version of the form won’t be functional, it will be a static UI component…

也就是说：

| 要做 | 先不要做成「真功能」 |
| --- | --- |
| 姓名 / 邮箱 / 密码 / 确认密码 | 点提交真发请求 |
| 密码显隐按钮（可见、可聚焦、语义清楚） | 必须用 JS 真切换（可先静态画出来） |
| 完成度圆环 + 清单 | 进度数字必须动态计算 |
| 错误态示例（如邮箱已占用） | 实时校验逻辑 |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Accessible Form UI 参考图：左侧表单含错误态与密码显隐，右侧完成度圆环与清单](mockup.png)

从图里能拆出两栏：

| 区域 | 内容 | 布局 / 无障碍要点 |
| --- | --- | --- |
| 左：表单 | Full Name、Email（示意错误红框 + 文案）、Password、Confirm Password、Update Profile 按钮 | 每项 `label[for]`；错误用 `aria-invalid` + `aria-describedby`；密码旁眼睛按钮可键盘操作 |
| 右：完成度 | 圆环约 65% +「Profile Completeness」；下方清单（已完成划线变淡，未完成正常） | 进度可用 SVG / `conic-gradient`；清单用列表，完成项可用 `<s>` 或样式划线，不要只靠颜色区分 |

> 原图地址：<https://assets.roadmap.sh/guest/form-components-7t4b3.png>

## 官方无障碍指南（必看）

官方单独列了 Accessibility Guidelines，动手前按这些做：

1. **Labeling**：每个字段有对应 `<label>`，用 `for` 关联到控件的 `id`。
2. **Focus State**：为输入框（和按钮）写清楚的焦点样式，键盘用户能看见当前在哪（优先 `:focus-visible`）。
3. **Error Messaging**：预留错误信息位置；错误文案要和对应输入框关联（常用 `aria-describedby`）。
4. **ARIA**：需要时用 `aria-required`、`aria-invalid` 等。
5. **Color Contrast**：文字与背景对比度尽量达到 [WCAG](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) AA（正文约 4.5:1）。
6. **Interactive Elements**：显示/隐藏密码的按钮要可键盘操作、可读屏；状态要说得清（如 “Show password” / “Hide password”，或官方举例的 hidden/visible 文案）。

官方还建议做完用读屏，或 [Axe](https://www.deque.com/axe/) / Lighthouse 扫一遍。

## 官方要求（汇总）

这题**没有**像 01–03 那样的提交 checklist，页面上主要是：

1. 只用 **HTML + CSS** 做表单 UI（静态即可）。
2. 字段：全名、邮箱、密码、确认密码 + 密码显隐按钮。
3. 完成度进度（圆环）+ 要求清单。
4. **重点做无障碍**，对照上面 6 条指南。
5. 以后可再加 JS 做成真正可交互。

> ⚠️ 下面「验收」是**我们自己补的**，不是官方硬性清单。

## 提示

- 结构建议：外层卡片用 Grid / Flex 做「左表单 | 右进度」；窄屏改成上下堆叠（**不要**用 `order` 打乱可聚焦控件的视觉/Tab 顺序）。
- 每个字段推荐包一层，例如：
  ```html
  <div class="field">
    <label for="email">Email</label>
    <input id="email" type="email" aria-invalid="true" aria-describedby="email-error" …>
    <p id="email-error" class="field-error">Email is already taken</p>
  </div>
  ```
- 密码行：输入框 + 内部右侧的 `<button type="button">`；静态页可把 `type="password"` 写死，按钮用 `aria-label="Show password"`（或 `aria-pressed` **二选一** mixed 时别和动态 label 互相打架——见作品集 a11y 硬锁）。
- 错误态：红框 + 红字可以，但**不能只靠颜色**；错误文字本身要能读懂。
- 圆环进度：纯 CSS 可用 `conic-gradient` 或 SVG `circle` + `stroke-dasharray`；中间文字写「65%」。
- 清单已完成项：视觉划线 + 颜色变淡；可用 `aria`/`list` 语义，避免「只能看见颜色才知道完成」。
- `box-sizing: border-box`；表单 `width: 100%` 的 input 才不容易在 375px 横溢。
- 提交按钮可用 `<button type="button">`（静态页不真正提交）；若用 `type="submit"`，整页包在 `<form>` 里更语义化。
- **本 beginner 静态版**：显隐与进度不必真联动；但 HTML/CSS/ARIA 要按「以后加 JS 也不用推翻」来写。

## 实现

- 入口：`index.html`
- 样式：`style.css`（或 `styles.css`，与 HTML 引用一致即可）
- 技术：纯 HTML + CSS（无 JS；显隐若要真切换可后加）
- 运行方式：直接双击打开 / `npx serve .`

## 验收（自定，非官方）

- [x] 四个字段齐全：Full Name / Email / Password / Confirm Password + Update Profile 按钮
- [x] 每个字段有可见 `<label for="…">`，点击 label 能聚焦对应输入框
- [x] 至少一处错误态示例：`aria-invalid` + `aria-describedby` 关联错误文案
- [x] 密码旁有可聚焦的显隐按钮，有清晰可访问名称（`aria-label` 等）
- [x] 有完成度圆环（或等价进度条）+ 清单（含完成/未完成两种视觉）
- [x] 键盘 Tab 可走完所有控件；焦点样式可见；顺序与视觉一致
- [x] 正文/标签/错误文案对比度自查说得过去（勿浅灰字浅灰底）
- [x] 375 / 768 / 1280 无横向滚动条；窄屏两栏变一列
- [ ] HTML 过 W3C Nu；可用 Lighthouse/Axe 扫一眼无严重 a11y 问题
- [x] 浏览器 console 无报错

## 笔记

完整讲解见 [NOTES.md](NOTES.md)（零基础向；读完应不必再翻官方长文）。下面是一页纸速查：

- **错误态**：红框/红字只是视觉；读屏靠 `aria-invalid="true"` + `aria-describedby` 指到错误文案的 `id`（颜色不能单独当信息）。
- **密码眼睛**：父级 `position: relative`，按钮 `absolute` 叠进框内右侧；`type="button"` + `aria-label`；装饰图 `alt=""`，避免读两遍。
- **圆环**：`conic-gradient` 先画饼 → `::before` 白心挖成环 → 中间百分比；进度可用 `--progress`；读屏用 `role="img"` + `aria-label`，圆心字 `aria-hidden`。
- **清单**：`.is-done` 用变淡 + `line-through` 两种信号；`list-style: none` 去默认圆点。
- **h1**：mockup 无大标题 → 视觉隐藏保留给读屏，勿用 `display: none`。
- **窄屏**：`flex-direction: column`，不要用 `order` 重排可聚焦控件。
- **复习（从简）**：`label[for]`、Flex 两栏、`:focus-visible` 见 02 / 03 / 06 NOTES。
