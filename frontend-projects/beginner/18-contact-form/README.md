# 18 · Contact Form

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · Forms · Accessibility · Semantic HTML |
| 项目网址 | <https://roadmap.sh/projects/contact-form> |
| 状态 | ✅ 已完成 |

**原文题目**：Build an accessible HTML contact form with real labels, grouped controls, and browser validation  

**题意**：做一页 **可访问的联系表单**——真 `<form>`、每个控件有真 `<label>`、字段分组、浏览器原生校验；**无 JavaScript**。官方：**本课不做视觉美化专项**。无需真后端，但用 `action` + `method="post"` 按「服务器能收到 name/value」接线。

## 目标

> … build a **real, accessible HTML form** … labels, validation attributes, and proper grouping — **without any JavaScript**. **Do not style the page** … Focus on the form structure that the **browser** and the **server** actually rely on.

| 要做 | 不必纠结 |
| --- | --- |
| `form` + `action` + `method="post"` | 真后端 |
| 真 `label`（placeholder ≠ label） | JS 校验 |
| name / email / select / textarea+minlength | 像素级两列对齐 |
| radio → `fieldset` + `legend`；可选 checkbox | 完整视觉设计 |
| `required` / `type="email"` / `minlength` | |
| `button type="submit"` 文案清晰 | |

参考 mockup：[mockup.png](mockup.png)

> 原图：<https://assets.roadmap.sh/guest/contact-form-hgkrw.png>

## 官方 Checklist

- [x] `<form>` 带 `action` 与 `method="post"`
- [x] 每个控件配有 `<label>`
- [x] 必填字段标了 `required`
- [x] Radio 在 `<fieldset>` + `<legend>` 里
- [x] `<select>` ≥ 3 个 `<option>`；`<textarea>` 有 `minlength`
- [x] `<button type="submit">`
- [x] head：`title` / `charset` / `viewport`

## 实现

- 入口：`index.html`
- 样式：无（官方 Do not style）
- 技术：纯 HTML（无 JS）
- 运行：双击 / `npx serve .`

## 验收（官方 + 作品集）

- [x] `<form action="…" method="post">`
- [x] Full name / Email / Subject / Message / 渠道 radio / 订阅 checkbox / Submit 齐全
- [x] 每个控件有真 label
- [x] required + email + textarea minlength；select 占位不可当提交值
- [x] radio 在 fieldset + legend，同 `name="referral"`
- [x] select ≥ 3 业务 option；submit 文案清晰
- [x] header / main / footer 贴近 mockup；无 JS、无美化专项
- [x] console 无报错

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **form**：`action` + `method="post"`；要提交的控件必须有 `name`。  
- **label**：`for`/`id` 或包裹；placeholder 不算。  
- **fieldset/legend**：渠道单选组；radio **同 name**。  
- **校验**：`required` / `email` / `minlength` 只是 UX，不是安全边界。  
- **官方**：无 JS；本课不做美化。
