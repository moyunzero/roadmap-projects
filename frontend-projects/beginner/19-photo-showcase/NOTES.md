# 19 · Photo Showcase — 知识点笔记（零基础版）

> **给谁看的**：完全可以零基础。在 [18 Contact Form](../18-contact-form/NOTES.md) 之后，本题继续 **纯 HTML**：第一次把 **多图 + 装饰图 + 嵌入视频** 按可访问规矩排进一页。
>
> **怎么用**：一边打开 [index.html](index.html)、`images/`、`media/`，一边对照。建议本目录 `npx serve .`（本地 mp4 更稳）。
>
> **标记**：**是什么** / **建议** / **注意** / **复习**。  
> 新概念写法对齐硬锁：**先官方文档体，再本题对照**（见规则 `roadmap-notes-zero-basis`；范例 15 NOTES §5）。  
> `figure` / `figcaption` 已在 [17 NOTES §5](../17-blog-post-page/NOTES.md#5-核心figure--figcaption先官方再对照本题) 精读过——本题只做复习对照。

---

## 目录

1. [用大白话说：这题在干什么](#1-用大白话说这题在干什么)
2. [成品长什么样](#2-成品长什么样)
3. [文件从哪开始读](#3-文件从哪开始读)
4. [核心：`<img>` 的 `alt` / `width` / `height`（先官方，再对照本题）](#4-核心img-的-alt--width--height先官方再对照本题)
5. [核心：装饰图 `alt=""`（先官方，再对照本题）](#5-核心装饰图-alt先官方再对照本题)
6. [核心：`<video>`（先官方，再对照本题）](#6-核心video先官方再对照本题)
7. [复习：`figure` / `figcaption`](#7-复习figure--figcaption)
8. [页面壳与资源从哪来](#8-页面壳与资源从哪来)
9. [踩坑合集](#9-踩坑合集)
10. [读完自检](#10-读完自检)
11. [参考资料](#11-参考资料)

---

## 1. 用大白话说：这题在干什么

做一页 **照片展示**：好几张图、其中几张带图注、一张纯装饰、再加一段可播的短视频。

官方目标：

- 语义壳：`header` / `main` / `footer`
- **至少 6 张** `<img>`，每张有 `src`、`alt`、`width`、`height`
- **至少 3 张**包在 `figure` + `figcaption`
- **一张装饰图**写 `alt=""`（属性不能省）
- 一个 `<video>`：`controls`、`poster`、标签里的 **fallback 文字**
- **本课不做视觉美化专项**；图可用自己的、公网或占位——**重点是标记**

和 [08 Image Grid](../08-image-grid/) 比：08 偏 **CSS Grid 排版**；本题官方明确 **Do not style**，练的是媒体怎么被加载、描述、朗读。

---

## 2. 成品长什么样

官方**没有**单独 wireframe mockup。本作品集主题是「Trail Notes」周末徒步：

```text
Trail Notes
Home  Gallery  About

Weekend on the trail
说明段落…
—— • ——                 ← 装饰分隔线（alt=""）

Stills
[湖] + 图注
[谷] + 图注
[林] + 图注
[小路] [海岸] [狗]       ← 有 alt，无 figure 也行

Clip
[▶ video 播放器，未播时显示 poster]

© 2026 Trail Notes…
```

| 计数 | 本页 |
| --- | --- |
| `<img>` 总数 | 7（≥ 6） |
| `figure` | 3（湖/谷/林） |
| `alt=""` | 1（`divider.svg`） |
| `<video>` | 1 |

---

## 3. 文件从哪开始读

```text
19-photo-showcase/
├── index.html          ← 语义结构（本题核心）
├── images/
│   ├── divider.svg     ← 装饰线
│   ├── lake.jpg …
│   └── dog.jpg
├── media/
│   ├── clip.mp4        ← 短视频（MDN CC0 示例）
│   └── poster.jpg      ← video 封面
├── README.md
└── NOTES.md
```

无 `style.css`——刻意的。

---

## 4. 核心：`<img>` 的 `alt` / `width` / `height`（先官方，再对照本题）

> 结构对齐 MDN：[`<img>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/img) · [替代文本](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content/HTML_images#替代文本)

### 4.1 概述

**是什么**：`<img>` 把一张图嵌进页面。它是 **替换元素**——浏览器用图片内容「换掉」这个标签在文档里占的位置。

生活类比：相册里贴照片——旁边最好写一句「这是什么」，不然别人（和读屏）只能干瞪眼；相框先按尺寸留空，照片慢慢放进去时整页不会猛地一跳。

它解决什么问题：

- `src`：从哪加载  
- `alt`：看不见图时用什么话代替  
- `width` / `height`：先告诉布局「这块大概多大」

---

### 4.2 Reference

| 属性 | 作用 |
| --- | --- |
| `src` | 图片地址（本地相对路径或 URL） |
| `alt` | **替代文本**；内容图要描述画面，不要只写文件名 |
| `width` | 宽度（像素数字，无单位） |
| `height` | 高度（像素数字，无单位） |

```html
<img
  src="images/lake.jpg"
  alt="Calm mountain lake reflecting snowy peaks under a clear sky"
  width="640"
  height="400"
/>
```

**建议**：`width`/`height` 写成图片真实像素或固定展示比例，浏览器可算宽高比，减少 **布局偏移（CLS）**。

---

### 4.3 Caveats / 注意

- **注意**：`alt` 写 `lake.jpg` / `image` → 对看不见的人几乎没帮助。  
- **注意**：内容图不要为了「省事」全写 `alt=""`（那是装饰专用，见下一节）。  
- **注意**：没有 `width`/`height` 时，图加载完尺寸才定，下面文字可能被推来推去。  
- **建议**：路径用相对路径（`images/…`），和 HTML 放一起，作品集离线也能开。

---

### 4.4 Usage · 最小例子

```html
<img
  src="cat.jpg"
  alt="Orange tabby cat sleeping on a windowsill"
  width="400"
  height="300"
/>
```

---

### 4.5 本题对照

| 官方概念 | 本项目例子 |
| --- | --- |
| 内容图 + 有用 alt | `lake.jpg` → 描述湖与雪山倒影 |
| 预留尺寸 | 风景图统一 `640`×`400` |
| 本地 src | `images/path.jpg` 等 |

把某张的 `alt` 改成 `photo.png` → 读屏只听到无意义文件名，官方 checklist 的「useful alt」就挂了。

---

## 5. 核心：装饰图 `alt=""`（先官方，再对照本题）

> 结构对齐 MDN：[装饰性图片](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content/HTML_images#装饰性图片) · 以及 `<img>` 文档中关于空 `alt` 的说明

### 5.1 概述

有的图 **不传达信息**——纯分隔线、花边、背景点缀。对读屏用户，念出来只会吵。

**做法**：仍然写上 `alt` 属性，但值是 **空字符串**：`alt=""`。  
意思是：「这是图，但请跳过，别朗读。」

生活类比：信纸上的装饰花纹——正常人扫一眼当气氛；你不会在朗读信时把「花纹」念出来。

---

### 5.2 Reference

| 写法 | 含义 |
| --- | --- |
| `alt="一段描述"` | 内容图：朗读这段 |
| `alt=""` | 装饰图：明确跳过 |
| **不写** `alt` 属性 | **不推荐**；读屏行为不一致，有的会念文件名 |

官方原文要点：**Leaving the attribute off entirely is different — always include it.**

---

### 5.3 Caveats / 注意

- **注意**：`alt=""` 和省略 `alt` **不是一回事**。本题要求装饰图用前者。  
- **注意**：别把「懒得写描述」的内容图也设成 `alt=""`。  
- **建议**：装饰图仍可写 `width`/`height`，布局同样稳定。

---

### 5.4 Usage · 最小例子

```html
<img src="flourish.svg" alt="" width="80" height="16" />
```

---

### 5.5 本题对照

```html
<img
  src="images/divider.svg"
  alt=""
  width="120"
  height="24"
/>
```

| 官方概念 | 本项目 |
| --- | --- |
| 装饰图 | 标题下的分隔线 SVG |
| 空 alt | `alt=""` |
| 仍算进「至少六张」 | 是（本页共 7 张） |

删掉整个 `alt` 属性只留 `src` → 不符合官方「always include it」。

---

## 6. 核心：`<video>`（先官方，再对照本题）

> 结构对齐 MDN：[`<video>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/video)

### 6.1 概述

**是什么**：`<video>` 在页面里嵌一段可播放的视频。浏览器根据你写的属性画出播放器（有无控件、封面等）。

生活类比：信封里放一张 DVD——封面图是 `poster`；遥控器按钮是 `controls`；万一家里没有播放器，信封里还留一张纸条说明（**fallback 文本**）。

---

### 6.2 Reference

| 属性 / 内容 | 作用 |
| --- | --- |
| `src` 或子级 `<source>` | 视频文件地址；`<source type="…">` 可声明格式 |
| `controls` | 显示播放/暂停、进度、音量等原生控件（布尔属性，写出即可） |
| `poster` | 尚未播放（或首帧前）显示的封面图 URL |
| `width` / `height` | 可选；预留播放器区域 |
| 开闭标签之间的文字/链接 | **Fallback**：不支持 `<video>` 的环境才主要靠它 |

```html
<video controls width="640" height="360" poster="cover.jpg">
  <source src="clip.mp4" type="video/mp4" />
  Your browser does not support the video element.
</video>
```

本题官方硬性：`controls`、`poster`、fallback 内容。  
**不是**本题硬性：`<track>` 字幕（旧 README 草稿提过，已更正）。

---

### 6.3 Caveats / 注意

- **注意**：只有开始标签、没有闭合、中间也没 fallback → 不完整。  
- **注意**：无 `controls` 时，有的浏览器几乎没法播（自动播放还常被拦）。练习页务必加 `controls`。  
- **注意**：`poster` 是 **图片**，不是视频第一帧的替代写法义务——但官方要求你提供。  
- **建议**：本地用相对路径 `media/clip.mp4`；用静态服务器打开，避免 `file://` 下偶发限制。

---

### 6.4 Usage · 最小例子

```html
<video controls poster="poster.jpg">
  <source src="demo.mp4" type="video/mp4" />
  Download the <a href="demo.mp4">MP4</a>.
</video>
```

---

### 6.5 本题对照

| 官方概念 | 本项目 |
| --- | --- |
| controls | `<video controls …>` |
| poster | `media/poster.jpg` |
| 视频源 | `<source src="media/clip.mp4" type="video/mp4">` |
| fallback | 说明 + 下载链接 |

官方也说：哪怕暂时没有片源，有标记也会出现播放器壳；我们放了 MDN 的短 mp4 方便真的能点播。

---

## 7. 复习：`figure` / `figcaption`

精读见 [17 NOTES §5](../17-blog-post-page/NOTES.md#5-核心figure--figcaption先官方再对照本题)。

本题对照：

| 图 | figcaption |
| --- | --- |
| lake | Morning light on the alpine lake. |
| valley | Looking down the valley after the climb. |
| forest | Shade on the lower trail. |

**复习口诀**：`alt` 替画面；`figcaption` 给所有人的说明——本题三张都两样齐全。

其余三张（path / coast / dog）只有有用 `alt`、无 figure——也合法；官方是「至少三张」带 caption，不是「每张都必须」。

---

## 8. 页面壳与资源从哪来

| 区域 | 内容 |
| --- | --- |
| `header` | Trail Notes + 导航 |
| `main` | 标题、装饰线、图、视频 |
| `footer` | 版权与素材致谢 |
| head | `title` / `charset` / `viewport` |

素材说明（作品集诚实标注）：

- 静态照片：Lorem Picsum（练习用占位摄影）  
- 视频：MDN interactive examples 的 CC0 `flower.mp4`  

换自己的旅行照时：只改 `src`/`alt`/`figcaption`，结构不用动。

---

## 9. 踩坑合集

### 坑 1：alt 写成文件名

- **现象**：读屏念 `lake.jpg`。  
- **原因**：没描述画面。  
- **改法**：写「湖面倒映雪山…」这类句子。

### 坑 2：装饰图不写 alt 属性

- **现象**：不符合官方；读屏可能念路径。  
- **原因**：以为「装饰就可以省略」。  
- **改法**：显式 `alt=""`。

### 坑 3：内容图也全部 `alt=""`

- **现象**：图对视力正常用户可见，辅助技术却一片空白。  
- **原因**：空 alt 滥用。  
- **改法**：只有真正装饰才空；内容图写描述。

### 坑 4：忘了 width/height

- **现象**：图加载时页面狂跳。  
- **原因**：布局不知道占位尺寸。  
- **改法**：每张 img（含装饰）都写上。

### 坑 5：video 没有 controls / poster / fallback

- **现象**：checklist 缺项；难播或无封面。  
- **原因**：只写了个 `<video src>`。  
- **改法**：三件套按本题 HTML 对齐。

### 坑 6：figure 不足三张

- **现象**：不达标。  
- **原因**：以为有 alt 就等于有 caption。  
- **改法**：至少三组 `figure`>`img`+`figcaption`。

### 坑 7：先写一堆 Grid/灯箱 CSS

- **现象**：精力偏离官方「Do not style」。  
- **原因**：和 08 题习惯混淆。  
- **改法**：本题结构优先；排版留给后续美化题。

---

## 10. 读完自检

### 关于 img / alt="" / video（请务必能答）

1. 内容图的 `alt` 应该回答什么问题？为什么不要只写文件名？  
2. `alt=""` 和 **省略** `alt` 有何不同？装饰图本题要求哪一种？  
3. `width`/`height` 主要改善用户体验的哪一点？  
4. `controls`、`poster`、fallback 文案各解决什么？`<source>` 有什么用？

### 关于本题功能

5. 能否数出 ≥ 6 张 img、≥ 3 个 figure、1 个空 alt、1 个 video？  
6. 双击或 `npx serve` 后图与视频是否能出？点播放是否有控件？  
7. head 三件套是否齐全？有无多余 JS/美化专项？

### 做完对照

- [ ] 能一句话区分 alt 与 figcaption  
- [ ] 能独立写一段带 poster 的 video（含 fallback）  
- [ ] 能解释为什么装饰图仍要写 `alt=""`  

---

## 11. 参考资料

- [MDN: `<img>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/img)
- [MDN: HTML 图片（含替代文本 / 装饰图）](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content/HTML_images)
- [MDN: `<video>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/video)
- [MDN: `<figure>` / `<figcaption>`](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/figure)（复习）
- 17 NOTES §5：`figure` 精读  
- 官方题面：<https://roadmap.sh/projects/photo-showcase>
