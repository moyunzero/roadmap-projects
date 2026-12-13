# 15 · Flash Cards

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · JavaScript · JavaScript Frameworks |
| 项目网址 | <https://roadmap.sh/projects/flash-cards> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a flash card app using JavaScript frameworks  
（页面标题侧重点：Flash Cards）

**题意**：用 **JavaScript 框架**做记忆卡片：预置问答、一次一张、可翻转看答案、可上一张/下一张，并用 **进度条** 显示学到哪了。练的是 **组件化** 和 **状态管理**。

**本作品集选定**：**React**（Vite + React，JavaScript）。

## 目标

官方对练习重点的描述：

> The goal of this project is to help you learn about how to use **state management** and **component-based architecture** using **JavaScript frameworks**. You will build a flash card app with **pre-defined JavaScript questions and answers** that users can flip through to test their knowledge.

也就是说：

| 要做 | 不必纠结 |
| --- | --- |
| 用框架（本题用 React）拆组件、管状态 | 必须用 Angular / Vue |
| 预置多张「问题 ↔ 答案」卡片 | 必须接后端 / 用户自建题库 |
| **一次只显示一张**；可 **翻转** 显示答案 | 像素级抄死进度条圆角 |
| **Previous / Next** 切换 | 必须 3D 炫酷翻牌动画 |
| **进度条**（百分比跟着填充走 + `n of total`） | 必须登录、计分、错题本 |

参考 mockup（官方原图已存为本目录的 [mockup.png](mockup.png)）：

![Flash Cards 参考图：进度条 + 卡片问答 + Show/Hide Answer + Previous/Next](mockup.png)

从图里能拆出这些块：

```text
Flash Cards

┌─────────────────────────────────────────────┐
│ ████ 25%                         5 of 20    │  ← 灰条与百分比同行；计数最右
├─────────────────────────────────────────────┤
│   What is the difference between …?         │  ← 大卡片（问题或答案）
├─────────────────────────────────────────────┤
│ < Previous    Show Answer / Hide Answer   Next > │
└─────────────────────────────────────────────┘
```

> 原图地址：<https://assets.roadmap.sh/guest/flash-cards-crzw6.png>

## 官方要求（汇总）

1. **Pre-defined** flashcards（问题 + 答案）。  
2. **Progress bar**。  
3. 一次一张；可 **flip** 露答案。  
4. Previous / Next 导航。  
5. 用框架做状态与组件（本题：**React**）。

## 实现

- 入口：`index.html` + `src/main.jsx` + `src/App.jsx`
- 数据：`src/cards.js`
- 技术：**React** + Vite
- 运行方式：`npm install` → `npm run dev`

## 验收（自定，非官方）

- [x] 使用 React 实现
- [x] 有预置多张问答；一次只展示当前一张
- [x] Show Answer ↔ Hide Answer（或等价）
- [x] Previous / Next 切换；切卡后问答状态合理
- [x] 有进度展示（进度条和/或百分比和/或 `n of total`）
- [x] 视觉接近 mockup（百分比与灰条同行并随进度移动；100% 不与计数重叠）
- [x] console 无报错；375 无横向滚动条
- [x] 有 `package.json`；`node_modules` 已 gitignore

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **状态**：`useState` 管 `currentIndex`、`showAnswer`；切卡时 `setShowAnswer(false)`。第一次用请精读 [NOTES §5](NOTES.md#5-核心usestate先官方用法再对照本题)（先官方 Reference/Usage，再对照本题）。
- **数据**：`src/cards.js` 导出 `{ question, answer }[]`。
- **进度**：`percent = round((index+1)/total*100)`；灰条 `width: percent%`；`%` 与条同行；`max-width: calc(100% - 3.5rem)` 防 100% 叠字。
- **边界**：首张 Previous / 末张 Next 用 `disabled`。
- **跑法**：`npm run dev`（勿双击 html）。
- **复习**：npm / Vite 见 14 NOTES；事件思维可对照 10。
