# 18 · Contact Form — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [17 Blog Post Page](../17-blog-post-page/NOTES.md) 之后，本题继续 **纯 HTML**：第一次按「可访问 + 可提交」标准搭一张 **联系表单**（无 JS）。
>
> **怎么用**：一边打开 [index.html](index.html)、[mockup.png](mockup.png)，一边对照。建议用 `npx serve .` 打开，方便 DevTools Network 看提交。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新概念写法对齐硬锁：**先官方文档体，再本题对照**（见规则 `roadmap-notes-zero-basis`；范例 15 NOTES §5）。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：`<form>`（先官方，再对照本题）](#4-核心form先官方再对照本题)
5. [核心：`<label>`（先官方，再对照本题）](#5-核心label先官方再对照本题)
6. [核心：`<fieldset>` / `<legend>`（先官方，再对照本题）](#6-核心fieldset--legend先官方再对照本题)
7. [浏览器校验属性](#7-浏览器校验属性)
8. [其余控件速览](#8-其余控件速览)
9. [提交后在 Network 里看什么](#9-提交后在-network-里看什么)
10. [踩坑合集](#10-踩坑合集)
11. [读完自检](#11-读完自检)
12. [参考资料](#12-参考资料)

---

## 1. 用大白话说：这题在干什么

做一页 **Contact us**：姓名、邮箱、主题、留言、从哪听说、要不要订阅，点 **Send message** 提交。

官方目标：

- 真 `<form>`：`action` + `method="post"`（假装有后端）
- 每个控件有真 `<label>`（**placeholder 不算 label**）
- radio 用 `fieldset` + `legend` 分组
- 用 `required` / `type="email"` / `minlength` 等做 **浏览器原生校验**
- **不要 JavaScript**；**本课不做视觉美化专项**

和 [07 Accessible Form UI](../07-accessible-form-ui/) 比：07 偏「长得像可访问表单 + CSS」；本题官方强调 **表单结构本身**（浏览器和服务器真正依赖的那一层），且明确无 JS、不做美化。

---

## 2. 成品长什么样

对照 [mockup.png](mockup.png)：

```text
Acme Support
Home  Help  Contact

Contact us
Send us a message…

Full name   [________]
Email       [________]
Subject     [ Choose a topic ▾ ]
Message     [                    ]

How did you hear about us?
○ Search  ○ Friend  ○ Social media

☐ Send me product updates

[ Send message ]

© 2026 Acme Support
```

| 块 | 在 HTML 里 |
| --- | --- |
| 站名 + 导航 | `<header>` |
| 标题 + 说明 + 表单 | `<main>` |
| 版权 | `<footer>` |

---

## 3. 文件从哪开始读

```text
18-contact-form/
├── index.html   ← 整页（本题核心）
├── mockup.png
├── README.md
└── NOTES.md
```

无 `style.css`、无 JS——是刻意的。

打开：双击或本目录 `npx serve .`（看 Network 时更推荐后者）。

---

## 4. 核心：`<form>`（先官方，再对照本题）

> 结构对齐 MDN：[`<form>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/form)

### 4.1 概述

**是什么**：`<form>` 把一堆控件包成 **一次可提交的数据集**。

生活类比：纸质报名表——填完交给窗口；窗口按「栏位名 → 你填的内容」登记。  
网页里：栏位名 ≈ 控件的 `name`，内容 ≈ `value`；点提交后，浏览器按 `method` 发到 `action` 那个地址。

它解决什么问题：浏览器知道「哪些控件属于这一次提交」，服务器（或你在 Network 里）才能收到成对的 name/value。

---

### 4.2 Reference

| 属性 / 点 | 作用 |
| --- | --- |
| `action` | 提交发到哪个 URL（本题用占位，如 `https://example.com/contact`） |
| `method` | 怎么发：本题 `post`（正文里带数据；`get` 则挂在 URL 查询串） |
| 子元素 | `input` / `select` / `textarea` / `button` / `fieldset` / `label`… |
| 提交触发 | `type="submit"` 的按钮，或在单行框里按 Enter（视浏览器） |

常见提交控件：

```html
<button type="submit">Send message</button>
```

**注意**：`<button>` 在 form 里默认有时像 submit，但 **写明 `type="submit"`** 更稳；若写成 `type="button"` 则不会提交。

---

### 4.3 Caveats / 注意

- **注意**：没有 `name` 的控件 **通常不会** 进提交数据。
- **注意**：`action="#"` 或空时行为因浏览器/环境而异；练习用明确占位 URL 更清晰。
- **注意**：浏览器校验只是 **UX 层**，不是安全边界——真后端仍要再验一遍（官方原文也强调了这点）。

---

### 4.4 Usage · 最小例子

```html
<form action="/subscribe" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />
  <button type="submit">Subscribe</button>
</form>
```

---

### 4.5 本题对照

| 官方概念 | 本项目 |
| --- | --- |
| form | `<form action="https://example.com/contact" method="post">` |
| 提交按钮 | `<button type="submit">Send message</button>` |
| 会进请求的名字 | `fullName` / `email` / `subject` / `message` / `referral` / `newsletter` |

改掉某个 `name`（或删掉）→ Network 里对应字段消失或改名——这就是「表单变成请求」的直觉。

---

## 5. 核心：`<label>`（先官方，再对照本题）

> 结构对齐 MDN：[`<label>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/label)

### 5.1 概述

**是什么**：`<label>` 是控件的 **可见名称**，并与控件建立关联。

生活类比：输入框左边写「邮箱」——点「邮箱」两个字，光标也会进输入框。  
读屏会把 label 和控件念在一起，盲人用户才知道这格要填什么。

**placeholder 不是 label**：灰字提示一输入就没了，且关联语义弱；官方明确要求真 label。

---

### 5.2 Reference · 两种配对方式

**方式 A：`for` + `id`（本题姓名/邮箱等）**

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" />
```

- `for` 的值 = 控件的 `id`
- `id` 整页唯一

**方式 B：把控件包在 label 里（本题 radio / checkbox）**

```html
<label>
  <input type="checkbox" name="newsletter" value="yes" />
  Send me product updates
</label>
```

点文字或点框都行。

| 项 | 说明 |
| --- | --- |
| 必须 | 每个要给人填的控件都有关联 label |
| 不要 | 只写 placeholder、或用旁边一个无关联的 `<span>` 冒充 |

---

### 5.3 Caveats / 注意

- **注意**：`for` 指错 id → 点文字聚焦到别的框，或没反应。
- **注意**：多个控件不要共用一个 `id`。
- **建议**：可见文字简洁（Full name、Email）；别把整段说明塞进 label。

---

### 5.4 Usage · 最小例子

```html
<label for="nick">Nickname</label>
<input id="nick" name="nick" type="text" />
```

---

### 5.5 本题对照

| 字段 | 配对方式 | id / 说明 |
| --- | --- | --- |
| Full name | for/id | `for="full-name"` ↔ `id="full-name"` |
| Email | for/id | `email` |
| Subject | for/id | `subject` |
| Message | for/id | `message` |
| Search / Friend / Social | 包裹 | 各包一个 radio |
| Send me product updates | 包裹 | checkbox |

删掉 Email 的 `<label>` 只留 placeholder → 读屏可能只听到「编辑框」，不知道用途；也不符合官方 checklist。

---

## 6. 核心：`<fieldset>` / `<legend>`（先官方，再对照本题）

> 结构对齐 MDN：[`<fieldset>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/fieldset) · [`<legend>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/legend)

### 6.1 概述

**是什么**：

- `fieldset`：把 **一组相关控件** 框在一起  
- `legend`：这组的 **标题/问题**（浏览器常画在框线上方）

生活类比：问卷里「从哪里知道我们？」下面三个圆点选项——问题是 legend，整组是 fieldset。

读屏进入这组时，往往会先念 legend，再念各个选项，比三个裸 radio 清楚得多。

---

### 6.2 Reference

```text
fieldset
├── legend   ← 组标题（通常第一个孩子）
└── 若干 label + input[type=radio] …
```

| 项 | 说明 |
| --- | --- |
| radio 同组 | **相同的 `name`**，浏览器才互斥（只能选一个） |
| 每个选项 | 自己的 `value`（提交时带上选中的那个） |
| legend | 不要用普通 `h2` 冒充组标题来替代（本题要求 legend） |

---

### 6.3 Caveats / 注意

- **注意**：三个 radio 若 `name` 不同 → 可以全选，就不是「单选组」了。
- **注意**：只有 fieldset 没有 legend → 组缺少可访问名称。
- **建议**：可选的「从哪听说」可以不 `required`（本题未强制必选）。

---

### 6.4 Usage · 最小例子

```html
<fieldset>
  <legend>Preferred contact</legend>
  <label><input type="radio" name="contact" value="email" /> Email</label>
  <label><input type="radio" name="contact" value="phone" /> Phone</label>
</fieldset>
```

---

### 6.5 本题对照

```html
<fieldset>
  <legend>How did you hear about us?</legend>
  … name="referral" value="search|friend|social" …
</fieldset>
```

| 官方概念 | 本项目 |
| --- | --- |
| 组标题 | `How did you hear about us?` |
| 同组 name | `referral` |
| 选项文案 | Search / Friend / Social media |

---

## 7. 浏览器校验属性

> 对齐 MDN：[客户端表单验证](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Forms/Form_validation) · [`required`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Attributes/required) · [`minlength`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Attributes/minlength)

### 是什么

提交时浏览器可先检查，不合格就 **拦住提交** 并提示——不用写 JS。

| 属性 / type | 白话 | 本题用在 |
| --- | --- | --- |
| `required` | 不能空 | name、email、subject、message |
| `type="email"` | 得像邮箱 | Email 输入框 |
| `minlength="20"` | 至少 N 个字符 | Message |
| `type="text"` | 普通一行字 | Full name |

### Caveats

- **注意**：这只是前端体验；恶意用户可绕过。服务器仍须校验。  
- **注意**：`type="email"` 规则因浏览器略有差异，别当成完美过滤器。  
- **建议**：空着点 Send，应看到浏览器原生提示——用来自测 checklist。

### 本题对照

| 控件 | 校验 |
| --- | --- |
| fullName | `required` |
| email | `type="email"` + `required` |
| subject | `required`（占位 option `value=""` 过不了） |
| message | `required` + `minlength="20"` |
| newsletter | 无 required（可选） |

---

## 8. 其余控件速览

### `<select>` / `<option>`

```html
<select id="subject" name="subject" required>
  <option value="" selected disabled>Choose a topic</option>
  <option value="billing">Billing</option>
  …
</select>
```

- 至少 **三个** 真实选项（本题 Billing / Technical / Feedback）  
- 首项 `value=""` + `disabled` + `selected`：占位「Choose a topic」，又逼用户选真主题  

### `<textarea>`

多行文本；`rows` 控制默认高度观感；提交的是中间文字。

### `<input type="checkbox">`

勾选才通常带上 `name=value`；不勾则常不出现在载荷里。

### `autocomplete`

`autocomplete="name"` / `"email"` 帮浏览器自动填充——作品集友好，非官方硬性。

---

## 9. 提交后在 Network 里看什么

官方鼓励养成习惯：

1. `npx serve .` 打开本页  
2. DevTools → **Network** → 勾 **Preserve log**  
3. 填合法数据 → Send message  
4. 看发往 `example.com/contact`（或你写的 action）的请求里，表单字段是否如你所设  

本地若因跨域/跳转不好观察，至少用「空提交被拦住 / 填短 message 被拦住」验证客户端校验。

---

## 10. 踩坑合集

### 坑 1：只有 placeholder，没有 label

- **现象**：样子有字，读屏/点文字不聚焦。  
- **原因**：placeholder ≠ label。  
- **改法**：每个控件配 `<label for>` 或包裹 label。

### 坑 2：radio 的 name 各写各的

- **现象**：三个都能同时选中。  
- **原因**：同组必须同 `name`。  
- **改法**：本题统一 `name="referral"`，靠 `value` 区分。

### 坑 3：有 fieldset 忘了 legend

- **现象**：组没有可访问标题。  
- **原因**：缺 legend。  
- **改法**：`<legend>How did you hear about us?</legend>`。

### 坑 4：按钮写成 `type="button"`

- **现象**：怎么点都不提交、也不触发校验。  
- **原因**：不是 submit。  
- **改法**：`<button type="submit">Send message</button>`。

### 坑 5：控件没有 name

- **现象**：Network 里缺字段。  
- **原因**：匿名控件不进载荷。  
- **改法**：每个要提交的控件加有意义的 `name`。

### 坑 6：用 JS 或大段 CSS 先做「完美 UI」

- **现象**：官方 checklist 反倒漏结构。  
- **原因**：本题明确无 JS、Do not style。  
- **改法**：结构过关优先；美化留给后续题。

### 坑 7：select 只有两个真选项

- **现象**：不满足「至少三个 option」。  
- **原因**：把占位也算进「三个业务选项」或漏写。  
- **改法**：至少三个有 `value` 的业务 option（另加占位可选）。

---

## 11. 读完自检

### 关于 form / label / fieldset（请务必能答）

1. `action` 和 `method="post"` 各决定什么？没有 `name` 的输入会怎样？  
2. `label` 的 `for`/`id` 与「包裹控件」两种写法有何异同？为什么 placeholder 不够？  
3. 为什么「How did you hear」要用 fieldset+legend，且 radio 同 name？  
4. `required` / `type="email"` / `minlength` 拦的是谁？能不能代替服务器校验？

### 关于本题功能

5. 空表单点 Send，浏览器是否提示？message 少于 20 字呢？  
6. 三个渠道是否互斥？订阅框不勾能否仍提交？  
7. head 是否有 title / charset / viewport？有无 JS？  
8. （加分）Network 里能否指认 `fullName`、`email` 等字段？

### 做完对照

- [ ] 能默写「label 两种配对」  
- [ ] 能独立写一组 radio + fieldset/legend  
- [ ] 能一句话说清「表单提交 = 带 name/value 的 HTTP 请求」  

---

## 12. 参考资料

- [MDN: `<form>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/form)
- [MDN: `<label>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/label)
- [MDN: `<fieldset>` / `<legend>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/fieldset)
- [MDN: 客户端表单验证](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [MDN: `<select>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/select) · [`<textarea>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/textarea)
- 官方题面：<https://roadmap.sh/projects/contact-form>
