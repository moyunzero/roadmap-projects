# 21 · Quiz App

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | HTML · CSS · JavaScript · Frameworks · State |
| 项目网址 | <https://roadmap.sh/projects/quiz-app> |
| 状态 | ✅ 已完成 |

**原文题目**：Build a browser-based quiz application to test any knowledge  

**题意**：选择题测验：JSON/JS 题库 → Start → 卡片选项 → 红/绿反馈并标正解 → 计分 → 结束页总分+回顾。  

**本作品集选定**：**Vue 3**（Vite + Composition API）。未做可选每题计时。

## 目标

> … **immediate feedback** … managing **complex states** … frontend framework.

| 要做 | 不必纠结 |
| --- | --- |
| 题库数据驱动 | 后端出题 |
| intro + Start → 多选题 card | 像素级 UI kit |
| 选后红/绿 + 标正解；对了加分 | 必须 Pinia |
| 结束页分数 + 全部结果 | 可选 1 分钟计时（本题未做） |

## 官方 Requirements

- [x] 题库自拟（`src/questions.js`）  
- [x] 初始：Start + 简介  
- [x] Start 后多选题；card + 选项按钮  
- [x] 选题后红/绿，并显示正确答案  
- [x] 答对加分  
- [x] 结束：最终分数 + 全部结果  
- [ ] （可选）每题 1 分钟超时扣分 — **本题未做**  
- [x] Vue 3 管理状态  

## 实现

- 入口：Vite + Vue 3（`npm run dev`）  
- 逻辑：`src/App.vue`  
- 题库：`src/questions.js`（约 20 题）  
- 样式：`src/style.css`  
- 运行：`npm install` → `npm run dev`

## 验收（官方 + 作品集）

- [x] 首屏说明 + Start；进入第 1 题  
- [x] 多题；card + 选项按钮  
- [x] 对绿 / 错红 + 标正解；答对 score+1；锁定防改选  
- [x] 结束页：分数 + 逐题回顾；可再玩一次  
- [x] 数据在 `questions.js`；Vue 3 实现  
- [x] console 无报错；键盘可操作主要按钮  
- [x] 可选计时未做（已在题面标明）  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **`ref`**：script 用 `.value`，模板自动解包。  
- **`computed`**：当前题、是否最后一题随 `currentIndex` 变。  
- **阶段**：`phase` = intro / question / results。  
- **锁定**：`locked` + 红绿 class；换题要清空。  
- **官方可选计时**：本题跳过。
