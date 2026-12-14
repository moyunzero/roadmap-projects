# 20 · Pricing Cards

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · CSS · Flexbox · Box Model · Hover Effects |
| 项目网址 | <https://roadmap.sh/projects/pricing-cards> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a row of three pricing cards using HTML and CSS  

**题意**：用 HTML + CSS 做一排三张定价卡；中间 Pro 推荐款突出；等高 + 按钮沉底；按钮 hover/focus 清楚。

## 目标

> … combine the **box model**, **Flexbox**, and **interaction states** …

| 要做 | 不必纠结 |
| --- | --- |
| 三卡横排；Pro 推荐款加重 | 月/年 JS 切换 |
| 等高；按钮底部对齐 | 手绘边框抖动 |
| padding 卡内、gap 卡间 | |
| 价格字号最强；hover/focus 不只靠色 | |

参考 mockup：[mockup.png](mockup.png)

> 原图：<https://assets.roadmap.sh/guest/cropped-wkgpd.png>

## 官方要点

- [x] Equal heights：三卡同高，按钮沉底对齐  
- [x] Hover / focus：清楚，且不只靠换色  
- [x] Box model：卡内 padding，卡间 gap  
- [x] Typography：价格最醒目  
- [x] 中间 recommended 视觉强调  

## 实现

- 入口：`index.html`
- 样式：`style.css`
- 图标：`circle-check.png`
- 技术：HTML + CSS（Flexbox；无 JS）
- 运行：双击 / `npx serve .`

## 验收（官方 + 作品集）

- [x] Basic / Pro / Business 横排（窄屏可堆叠），文案贴 mockup  
- [x] Pro：Most popular、强调色价格与按钮、阴影/略放大  
- [x] 三卡等高；`.features { flex: 1 }` 按钮沉底  
- [x] 卡内 padding、卡间 gap；价格层级最强  
- [x] 按钮 `:hover` + `:focus-visible`（背景 + 阴影/描边）  
- [x] Tab 顺序 Basic → Pro → Business；375 可用；console 无报错  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **等高沉底**：行 `stretch` + 卡 `column` + `.features { flex: 1 }`。  
- **间距**：卡内 padding，卡间 gap。  
- **交互**：hover 改背景并加阴影；`:focus-visible` 描边。  
- **推荐卡**：`.is-featured`，不用 `order` 挪 DOM。
