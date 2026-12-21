# 25 · Task Tracker

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | JavaScript |
| 项目网址 | <https://roadmap.sh/projects/task-tracker-js> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a task tracker with a to-do list using JavaScript

**题意**：待办清单——可新增、完成/取消完成、删除；已完成项移到列表末尾并加删除线，取消完成再回到待办。对照 [mockup.png](mockup.png)。

**本作品集选定**：原生 HTML / CSS / JS。数据在 `tasks[]`，变更后 `renderTasks` 全量重绘。`localStorage` 题面未要求，**本题未做**。

## 目标

> … add … mark complete … delete … completed → end of list + strikethrough … unmark → pending.

| 要做 | 不必纠结 |
| --- | --- |
| 增 / 完成切换 / 删 | 后端或多人协作 |
| 完成项置底 + 删除线 | 必须拖拽排序 |
| `tasks[]` + `renderTasks` | 必须框架 / 必须持久化（本题未做） |

## 官方 Requirements

- [x] 可添加新任务（Enter / 提交）  
- [x] 可标记完成 / 取消完成  
- [x] 可删除任务  
- [x] 已完成移到列表末尾，并带删除线  
- [x] 取消完成后回到待办区域  
- [x] 对象数组存任务；`renderTasks` 按数组重绘 DOM  

## 实现

- 入口：`index.html`（可直接打开 / `npx serve .`）  
- 样式：`style.css`  
- 逻辑：`script.js`  
- 对照：[mockup.png](mockup.png)

## 验收（官方 + 作品集）

- [x] 能增、删、切换完成  
- [x] 完成项在底部 + 删除线；取消完成恢复  
- [x] 数据以数组为准，界面由 `renderTasks` 渲染  
- [x] console 无报错；键盘可完成输入与提交（Enter）  
- [x] 窄屏 375px 下没有横向滚动条  
- [x] `localStorage` 未做，已在题面标明  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **真相在 `tasks[]`**：先改数组，再 `renderTasks`。  
- **`submit` + `preventDefault`**：Enter 添加，且不刷新整页。  
- **`replaceChildren`**：清空列表再重画；监听挂在 `ul` 上。  
- **`textContent`**：显示用户输入，不用 `innerHTML`。  
- **`dataset.id` 是字符串**：比较前 `Number(...)`。  
- **`sortedTasks`**：未完成在上，完成在下。  
- **持久化**：本题未做。
