# 19 · Photo Showcase

| 字段 | 值 |
| --- | --- |
| 级别 | `beginner` |
| 主题 | HTML · Images · Media · Accessibility |
| 项目网址 | <https://roadmap.sh/projects/photo-showcase> |
| 状态 | ✅ 已完成 |

**原文题目**：Build an HTML photo showcase page with proper alt text, figures with captions, and an embedded video  

**题意**：做一页 **图片展示**：多张真图（有用 `alt` + `width`/`height`）、至少三张带 `figure`/`figcaption`、一张装饰图 `alt=""`、再嵌一个带 `controls` / `poster` / 回退文案的 `<video>`。官方：**本课不做视觉美化专项**；重点是标记。

> 官方题面**无**单独 wireframe mockup。旧草稿「video 加 track」**不是**本题硬性要求。

## 目标

> … handle **images, captions, and embedded media** … proper **alt** text, captions, and one embedded video. **Do not style the page** …

| 要做 | 不必纠结 |
| --- | --- |
| `header` / `main` / `footer` | 完整画廊 CSS |
| ≥ 6 张 `img`：`src` + `alt` + `width`/`height` | 指定摄影集 |
| ≥ 3 个 `figure` + `figcaption` | 灯箱 / JS |
| 1 张装饰 `alt=""`（属性必须写） | |
| 1 个 `video`：`controls` + `poster` + fallback | 必须自备大片 |
| `title` / `charset` / `viewport` | |

## 官方 Checklist

- [x] 单页：`header` / `main` / `footer`
- [x] 至少六个 `<img>`，各有 `src`、`alt`、`width`、`height`
- [x] 至少三个 `figure` + `figcaption`
- [x] 一张装饰图 `alt=""`
- [x] 一个 `<video>`：`controls`、`poster`、fallback
- [x] head：`title` / `charset` / `viewport`

## 实现

- 入口：`index.html`（主题：Trail Notes）
- 图片：`images/`（含装饰 `divider.svg`）
- 视频：`media/clip.mp4` + `media/poster.jpg`
- 样式：无（官方 Do not style）
- 运行：`npx serve .`（推荐）/ 双击

## 验收（官方 + 作品集）

- [x] `header` + `main` + `footer`
- [x] ≥ 6 个 `img`（本页 7），均有 `src` / `alt` / `width` / `height`
- [x] ≥ 3 个 `figure` + `figcaption`；内容图 alt 描述画面
- [x] 1 张装饰 `alt=""`（`divider.svg`）
- [x] `video`：`controls` + `poster` + fallback 文本
- [x] head 齐全；未做成视觉专项
- [x] 本地资源可加载；console 无报错

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **alt**：替看不见的人描述画面；别写文件名。  
- **alt=""**：装饰图专用；属性要写，不能省略。  
- **width/height**：减少加载时布局跳动。  
- **figure**：alt ≠ figcaption（复习 17）。  
- **video**：`controls` + `poster` + 标签内 fallback。  
- **官方**：本课不做美化。
