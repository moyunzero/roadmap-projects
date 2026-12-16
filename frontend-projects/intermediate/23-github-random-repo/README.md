# 23 · GitHub Random Repository

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | API Integration |
| 项目网址 | <https://roadmap.sh/projects/github-random-repo> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a GitHub random repository finder using GitHub API

**题意**：下拉选编程语言 → 调 GitHub **Repository Search** API → 随机展示一个仓库（名、描述、stars、forks、open issues）；可再点刷新换一个。要处理好 loading / 空结果 / error。

**本作品集选定**：**Vue 3**（Vite + Composition API）。语言列表用 nilbuild/githunt 的 `language-colors.json`（官方旧链 404）。

## 目标

> … select a programming language … fetch and display a **random repository** … loading, empty, and error states … **Refresh** for another random repo.

| 要做 | 不必纠结 |
| --- | --- |
| 语言下拉 + Search API | 自建后端代理 |
| 展示 name / description / stars / forks / open issues | 像素级 GitHub 官网 UI |
| 成功后可 Refresh 再随机一个 | 必须 OAuth |
| loading / empty / error | 必须带 Token（未认证可练；注意限流） |

## 官方 Requirements

- [x] 用户可从下拉菜单选择编程语言  
- [x] 使用 GitHub Repository Search API，按所选语言拉取并 **随机展示一个**  
- [x] 展示：仓库名、描述、stars、forks、open issues  
- [x] 可再获取另一个随机仓库（Refresh）  
- [x] 有效处理 loading、empty、error 状态  
- [x] 成功拉取后出现 Refresh  

## 实现

- 入口：Vite + Vue 3（`npm run dev`）  
- 逻辑：`src/App.vue`  
- API：`src/api/github.js`（语言 CDN + Search + `pickRandom`）  
- 样式：`src/style.css`  
- 运行：`npm install` → `npm run dev`  
- 语言数据：<https://cdn.jsdelivr.net/gh/nilbuild/githunt@master/src/data/language-colors.json>

## 验收（官方 + 作品集）

- [x] 选语言后展示随机仓库五项信息  
- [x] Refresh 换另一个（同语言再请求并随机）  
- [x] loading / 无结果 / 错误有明确反馈  
- [x] console 无报错；键盘可操作下拉与按钮  
- [x] 窄屏 375px 无整页横向滚动  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **Search**：`q=language:Xxx`，看 `items`；403 多为限流。  
- **语言列表**：官方旧 JS 链 404 → `language-colors.json` 的 **key**。  
- **`pickRandom`**：从一页结果里抽，避免总拿 `items[0]`。  
- **状态**：`loading` / `error` / `empty` / `repo` 互斥展示；`finally` 关 loading。  
- **`onMounted`**：首屏拉语言列表。
