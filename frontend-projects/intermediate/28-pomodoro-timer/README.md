# 28 · Pomodoro Timer

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | HTML · CSS · JavaScript · Frameworks |
| 项目网址 | <https://roadmap.sh/projects/pomodoro-timer> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a pomodoro tracker application for productivity  
（页面 `<title>` / SEO 名：Pomodoro Tracker）

**题意**：做一个番茄钟。按番茄工作法，把工作切成一段段倒计时（默认 25 分钟），中间插入短休息；完成 4 轮工作后换成更长的休息。用户能开始、停止、继续；能改默认时长；页面要显示当前是工作还是休息，并统计完成了几轮工作；一段结束要响一声。桌面和手机都要能用，也要照顾键盘和读屏。

**本作品集选定**：**React**（Vite + React，JavaScript）。官方 **start / stop / resume** 里的 stop 做成 **Pause**：停住并记住剩余时间，而不是整段清零。官方**没有**提供 mockup 图，界面参考 [time.fyi Pomodoro](https://time.fyi/pomodoro) 和 [Pomofocus](https://pomofocus.io/)，没有像素级临摹。倒计时用结束时间戳计算剩余，而不是每次把剩余秒数减 1。长休息结束后，`Work sessions` **继续累加，不清零**。未做 `localStorage`、任务清单和部署。

## 目标

> The goal of this project is to learn and practice frontend development skills by building a **Pomodoro Timer**, a productivity tool based on the Pomodoro Technique. The Pomodoro Technique is a time management method that uses a timer to break work into intervals (typically 25 minutes) separated by short breaks.

> You will create a Pomodoro Timer web application using the frontend framework of your choice e.g. React, Vue or Angular.

| 要做 | 不必纠结 |
| --- | --- |
| 开始 / 停止 / 继续倒计时 | 必须做成账号系统、云同步 |
| 可改工作、短休息、长休息的默认时长 | 像素级抄 Pomofocus |
| 显示当前阶段：Work / Short Break / Long Break | 必须部署上线（官方写的是 Feel free） |
| 统计已完成的工作轮数 | 必须做任务清单、统计图表 |
| 阶段结束播放提示音 | 必须用某一个指定框架（本题选定 React） |
| React 组件 + 状态管理 + 可复用结构 | 必须用 Vue / Angular |
| 桌面 + 手机可用；键盘与 ARIA | 必须把 stop 做成整段重置 |

## 官方 Requirements

- [x] 用户可以 **开始、停止、继续** 番茄钟  
- [x] 用户可以配置默认时长；默认 **工作 25 分钟**、**短休息 5 分钟**、**每 4 轮工作后长休息 15 分钟**  
- [x] 显示当前阶段类型（如 Work、Short Break、Long Break）  
- [x] 追踪已完成的工作轮数  
- [x] 阶段结束时 **播放提示音**  
- [x] 桌面和手机上都可用，并且好看  

## 官方 Technical Requirements

- [x] 使用 HTML、CSS、JavaScript，以及前端框架（本题：**React**）  
- [x] 为计时器和阶段追踪做 **状态管理**  
- [x] 代码结构 **模块化、可复用**  
- [x] 无障碍：键盘可操作、ARIA 标签等  

官方 UI 参考（不是必须抄的 mockup）：

- [time.fyi - Pomodoro Timer](https://time.fyi/pomodoro)  
- [Pomofocus - Pomodoro Tracker](https://pomofocus.io/)  

## 实现

- 入口：`index.html` + `src/main.jsx` + `src/App.jsx`  
- 技术：**React 19** + Vite  
- 逻辑：`src/App.jsx`（`useState` 管阶段 / 剩余时间 / 设置；`useRef` 记结束时刻和 AudioContext；`useEffect` 开关间隔刷新）  
- 样式：`src/index.css` + `src/App.css`  
- 对照：无官方 `mockup.png`；界面参考上面两个站点  
- 运行方式：`npm install` → `npm run dev`（不要双击 `index.html`）  
- 部署：官方可选 GitHub Pages / Vercel / Cloudflare Pages，**本题未做**

阶段顺序：

```text
Work → Short Break → Work → Short Break → Work → Short Break → Work → Long Break
                                                                      ↑
                                                         完成第 4 轮工作之后
```

下一段准备好后会停在满时长，等用户再点 Start。完整讲解见 [NOTES.md](NOTES.md)。

## 验收（官方 + 作品集）

- [x] 能开始、停止、继续；停止后剩余时间不会偷偷继续减  
- [x] 能改 25 / 5 / 15 这三项默认时长，改完后新阶段按新时长走  
- [x] 当前阶段名称可见；工作轮数会增加  
- [x] 阶段结束有提示音  
- [x] 使用 React 实现；计时与阶段状态用组件状态管理  
- [x] 键盘可完成开始 / 停止 / 继续和改设置  
- [x] 窄屏 375px 下没有横向滚动条  
- [x] 应用逻辑无报错；开发者工具可能仍请求 `/favicon.ico` 得到 404（页面未声明 icon，见 NOTES 坑 9）

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **`useState`**：记住设置、草稿、阶段、剩余毫秒、是否在走、完成轮数。详见 15 NOTES §5。  
- **`useEffect`**：`isRunning` 为 true 时开 `setInterval`，cleanup 里 `clearInterval`。  
- **`useRef`**：`endAtRef` 记结束时刻；改它不会重画屏幕。  
- **时间戳**：`remaining = endAt - Date.now()`。不要每秒把剩余减 1。  
- **Pause**：只停表，保留 `remainingMs`；Resume 时重新计算 `endAt`。  
- **阶段**：Work 结束轮数 +1；`轮数 % 4 === 0` 进 Long Break，否则 Short Break；休息结束回 Work。轮数不清零。  
- **Save**：走秒中禁用。停在满时长时，保存会立刻改圆盘；暂停在半中间时，只改默认值。  
- **声音**：第一次 Start 时 `AudioContext.resume()`；结束时 880Hz 短鸣。  
- **显示**：`Math.ceil` + `padStart`，得到 `mm:ss`。  
