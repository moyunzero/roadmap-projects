# 26 · Reddit Client

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | API Integration |
| 项目网址 | <https://roadmap.sh/projects/reddit-client> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a Reddit client with customizable subreddit lanes.

**题意**：多栏 Reddit 客户端——输入板块名、校验存在、拉帖、新开泳道；展示标题 / 作者 / 票数；有 loading 与错误提示；可 Refresh / Delete。对照 [mockup.png](mockup.png)。

**本作品集选定**：原生 HTML / CSS / JS。官方 `https://www.reddit.com/r/{subreddit}.json` 在浏览器中会被 CORS 拦截，本机访问也常见 403，故改用免 Key 的 **[Arctic Shift](https://arctic-shift.photon-reddit.com/)** 归档接口（帖子可能比首页晚几天）。`localStorage` 题面为可选，**本题未做**。

## 目标

> … multiple subreddits in separate, **customizable lanes** … add new subreddit lanes … **verify** the existence … fetch its posts … **loading** … **error** messages …

| 要做 | 不必纠结 |
| --- | --- |
| 输入板块名 → 校验 → 新开泳道 | 自建 Reddit 后端 / OAuth |
| 每条展示标题、作者、票数 | 必须用官方 `.json`（现已不可用） |
| loading / 无效板块 / API 失败有提示 | 翻页、搜索、暗色模式 |
| 删除泳道；Refresh 重拉 | 评论详情页 |
| 泳道横向排布、响应式 | 必须用框架 |

## 官方 Requirements

- [x] 多条 subreddit **分栏（lanes）** 展示，布局动态、响应式  
- [x] 用户可输入 subreddit 名，**新增一条泳道**  
- [x] 新增前 **校验** 该板块是否存在，再拉帖  
- [x] 每条泳道展示帖子：**标题、作者、票数**  
- [x] 拉取过程有 **loading** 状态  
- [x] 无效板块或 API 问题有 **错误提示**  
- [x] 增删泳道交互顺畅（`+` 弹层；菜单 **Refresh / Delete**）  
- [ ] （可选）`localStorage` 保存泳道 — **本题未做**  

对照 mockup：

- [x] 泳道标题形如 `/r/javascript`  
- [x] 帖子可点进 Reddit 原帖  
- [x] **Refresh** 重拉该栏；**Delete** 移除该栏  

## 实现

- 入口：`index.html`（请用 `npx serve .` 或等价本地服务打开）  
- 样式：`style.css`  
- 逻辑：`script.js`（`lanes[]` + `renderLanes`；`fetchPosts` / `subredditExists`）  
- 对照：[mockup.png](mockup.png)  
- 拉帖：`GET https://arctic-shift.photon-reddit.com/api/posts/search?subreddit={name}&limit=10&sort=desc`  
- 校验：`GET https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit={name}`（`data` 为空数组 = 不存在）  

## 验收（官方 + 作品集）

- [x] 能加泳道、校验存在、展示帖子三项（标题 / 作者 / 票数）  
- [x] loading、无效板块、请求失败都有可见反馈  
- [x] 能删泳道；Refresh 会重拉该栏  
- [x] console 无业务报错；键盘可完成加栏（输入 + Enter）与主要按钮  
- [x] 窄屏 375px：**整页**没有横向滚动条（多栏在 `.board` **内部**横滑）  
- [x] `localStorage` 未做，已在题面标明  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **官方 JSON**：CORS + 403 → 改用 Arctic Shift。  
- **`lanes[]`**：先改数组，再 `renderLanes`。  
- **先校验再拉帖**：`subredditExists` 看 `data.length`。  
- **`async`/`await`**：等网络；仍要查 `res.ok`。  
- **`<dialog>`**：成功后再 `close()`；不要 `method="dialog"`。  
- **菜单**：`openMenu` + `#board` 委托；点外面关闭要排除按钮和菜单。  
- **持久化**：本题未做。
