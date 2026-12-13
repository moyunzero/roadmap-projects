# 12 · Restricted Textarea

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · JavaScript · DOM Manipulation |
| 项目网址 | <https://roadmap.sh/projects/restricted-textarea> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a textarea with live character count and a max character limit  
（页面标题：Build a Restricted Textarea with JavaScript）

**题意**：做一个带**实时字数**和**最大字数限制**的多行输入框。用户边打字边更新计数；到达上限后**不能再输入**，并且边框（及提示）变成红色。

## 目标

官方对成品的描述：

> … create a textarea that tracks and displays the number of characters typed by the user, along with a maximum character limit. As the user types, the character count will update **dynamically**. Once the limit is reached, the textarea will **prevent further input**, and the **border will turn red** to visually indicate the limit has been hit.

练习重点：

> … manipulating input elements with JavaScript, handling user **input events**, and providing **real-time feedback**.

也就是说：

| 要做 | 不必纠结 |
| --- | --- |
| 实时显示当前字数 / 上限（如 `91 / 250`） | 必须自己手写截断（可用 `maxlength`，也可用 JS 截断） |
| 到达上限后无法继续输入 | 真·富文本编辑器 |
| 到达上限时边框变红（mockup 里字与计数也变红） | 像素级抄死字体 |
| 练 `input`/`keyup` 等事件 + 改 DOM/class | 后端校验（前端限制可被绕过，仅练习） |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Restricted Textarea 参考图：三种状态——空、输入中、达上限红框](mockup.png)

从图与标注能拆出三种状态：

```text
标题：Write your Message

① 空
┌─────────────────────────────────────┐
│ Start typing…                       │
│                                     │
│                          0 / 250    │  ← 右下角实时计数
└─────────────────────────────────────┘
  黑边框；占位灰字

② 输入中
┌─────────────────────────────────────┐
│ It should have a live character…    │
│                          91 / 250   │
└─────────────────────────────────────┘
  计数随输入增加

③ 达上限（250）
┌─────────────────────────────────────┐  ← 整圈红边
│ User should not be allowed to…      │  ← 文案也偏红（mockup）
│                         250 / 250   │  ← 计数红字
└─────────────────────────────────────┘
  不能再输入更多字符
```

| 区域 | 内容 | 要点 |
| --- | --- | --- |
| 标题 | `Write your Message` | 普通标题 / `label` |
| 文本框 | 大圆角、粗边框；`placeholder="Start typing..."` | `<textarea>` |
| 计数 | `当前 / 250`，叠在框内右下（或框外右下） | 随输入更新；mockup 上限为 **250** |
| 达限样式 | 边框红；mockup 中正文与计数也红 | 用 class（如 `.is-limit`）切换，不要只靠颜色告诉读屏——建议同步 `aria-invalid` 或给计数 `aria-live` |

> 原图地址：<https://assets.roadmap.sh/guest/textarea-input-vdclr.png>

## 官方要求（汇总）

这题**没有**像 01–03 那样的提交 checklist，页面上主要是：

1. 使用 **HTML + CSS + JavaScript**。
2. 显示**实时字符数**与**最大限制**。
3. 到达上限后：**阻止继续输入** + **边框变红**。
4. 练习：操作表单控件、处理输入事件、实时反馈。

> ⚠️ 下面「验收」是**我们自己补的**。上限数字以 mockup **250** 为准（若官方别处未写死，用 250 即可）。

## 提示

- **计数**：`textarea.addEventListener("input", …)`，用 `textarea.value.length` 更新显示（如 `countEl.textContent = `${len} / ${MAX}``）。
- **限制输入**：
  - 简单：`maxlength="250"`（浏览器原生拦住）；或  
  - JS：若 `length > MAX`，`value = value.slice(0, MAX)`。  
  两者可并存；注意粘贴超长文本时也要用 `input` 处理。
- **变红**：`length >= MAX` 时给 textarea（和计数）加 class；小于则去掉。不要只用「变红」传达错误——可加 `aria-invalid="true"`，计数区域 `aria-live="polite"` 便于读屏听到更新。
- **布局**：计数叠在框内右下时，给 textarea 加一点 `padding-bottom`，避免字和计数重叠；外层 `position: relative`，计数 `position: absolute; right/bottom`。
- **label**：用 `<label for="message">` 关联 textarea，不要只有占位符当标签（02 讲过）。
- `:focus-visible` 给焦点环；达限时红框仍要看得见焦点（可用更粗 outline 或双层样式）。
- 文件：`index.html` + `style.css` + `script.js`（`defer`）。

## 实现

- 入口：`index.html`
- 样式：`style.css`
- 脚本：`script.js`（**需要 JS** 做实时计数与达限样式；`maxlength` 可辅助）
- 技术：HTML + CSS + 原生 JavaScript
- 运行方式：直接双击打开 / `npx serve .`

## 验收（自定，非官方）

- [x] 有标题（如 Write your Message）+ `<textarea>` + 实时计数（格式接近 `n / 250`）
- [x] 输入时计数立刻更新
- [x] 上限为 **250**：无法输入更多（`maxlength` 和/或 JS 截断）
- [x] 达到 250 时边框变红（建议计数/文字也按 mockup 变红）；未达限时恢复正常样式
- [x] 粘贴超长文本时行为正确（不会留下 >250 的内容）
- [x] 有可见 `<label for>`；建议计数有 `aria-live`；达限可配合 `aria-invalid`
- [x] 浏览器 console 无报错；375 无横向滚动条
- [x] HTML 过 W3C Nu

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **实时计数**：听 `input`，用 `value.length` 更新 `n / 250`。
- **限长**：`maxlength="250"` + 可选 JS `slice` 兜底。
- **变红**：用 `length >= 250`（不是 `>`，否则有 maxlength 时红不了）；`classList.toggle("is-limit")` 同时打在 textarea 和计数上。
- **布局**：父级 `relative`，计数 `absolute` 右下；textarea 加大 `padding-bottom`；计数 `pointer-events: none`。
- **a11y**：`label` + `aria-describedby` + `aria-live`；达限 `aria-invalid`；保留 `:focus-visible`。
- **复习**：事件 / classList 见 10 NOTES。
