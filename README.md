# roadmap.sh 项目练习

专门用来**动手完成** [roadmap.sh](https://roadmap.sh) 官方项目的仓库。按 **track（路线）** 分一级目录，一条路线一个目录，互不混放。

## 目录结构

```text
roadmap-projects/
└── frontend-projects/          # https://roadmap.sh/frontend/projects
    ├── README.md               # 项目清单 + 进度勾选
    ├── beginner/               # 20 个
    ├── intermediate/           # 9 个
    └── advanced/               # 1 个
```

后续加新路线时平行新增即可，例如 `backend-projects/`、`devops-projects/`、`react-projects/`。

## 命名约定

| 层级 | 规则 | 例子 |
| --- | --- | --- |
| 一级 | `<track>-projects`，track 取 roadmap.sh 的 URL 段 | `frontend-projects` |
| 二级 | `beginner` / `intermediate` / `advanced` | `beginner` |
| 三级 | `NN-<官方 slug>`，NN 为站点列表顺序 | `01-single-page-cv` |

单个项目内部建议长这样：

```text
01-single-page-cv/
├── README.md      # 题目、要求、验收、笔记（已生成模板）
└── index.html     # 自己的实现，文件随意
```

> **硬性要求**：每个项目的 README 必须写明官方项目网址，例如
> `https://roadmap.sh/projects/single-page-cv`。roadmap.sh 提交解决方案时要求 README 里含项目网址。

## 新增一条路线

```bash
mkdir -p backend-projects/{beginner,intermediate,advanced}
# 然后照着 frontend-projects/README.md 的格式建清单
```

## 提交到 roadmap.sh

提交时只能填**仓库根地址**，不能填子目录：

```text
✅ https://github.com/moyunzero/roadmap-projects
❌ https://github.com/moyunzero/roadmap-projects/tree/main/frontend-projects/beginner/02-basic-html-website
```

`URL must point to a public GitHub repository` 这个报错，通常就是填了子目录 / 文件链接。roadmap.sh 会再检查本 README 里是否含对应项目网址，所以下表要保持更新。

| 项目 | 目录 | 官方项目网址 |
| --- | --- | --- |
| 01 · Single-Page CV | [beginner/01-single-page-cv](frontend-projects/beginner/01-single-page-cv/) | <https://roadmap.sh/projects/single-page-cv> |
| 02 · Basic HTML Website | [beginner/02-basic-html-website](frontend-projects/beginner/02-basic-html-website/) | <https://roadmap.sh/projects/basic-html-website> |
| 03 · Personal Portfolio | [beginner/03-portfolio-website](frontend-projects/beginner/03-portfolio-website/) | <https://roadmap.sh/projects/portfolio-website> |
| 04 · Changelog Component | [beginner/04-changelog-component](frontend-projects/beginner/04-changelog-component/) | <https://roadmap.sh/projects/changelog-component> |
| 05 · Testimonial Cards | [beginner/05-testimonial-cards](frontend-projects/beginner/05-testimonial-cards/) | <https://roadmap.sh/projects/testimonial-cards> |
| 06 · Datepicker UI | [beginner/06-datepicker-ui](frontend-projects/beginner/06-datepicker-ui/) | <https://roadmap.sh/projects/datepicker-ui> |
| 07 · Accessible Form UI | [beginner/07-accessible-form-ui](frontend-projects/beginner/07-accessible-form-ui/) | <https://roadmap.sh/projects/accessible-form-ui> |
| 08 · Image Grid Layout | [beginner/08-image-grid](frontend-projects/beginner/08-image-grid/) | <https://roadmap.sh/projects/image-grid> |
| 09 · Tooltip UI | [beginner/09-tooltip-ui](frontend-projects/beginner/09-tooltip-ui/) | <https://roadmap.sh/projects/tooltip-ui> |
| 10 · Tabs | [beginner/10-simple-tabs](frontend-projects/beginner/10-simple-tabs/) | <https://roadmap.sh/projects/simple-tabs> |
| 11 · Cookie Consent | [beginner/11-cookie-consent](frontend-projects/beginner/11-cookie-consent/) | <https://roadmap.sh/projects/cookie-consent> |
| 12 · Restricted Textarea | [beginner/12-restricted-textarea](frontend-projects/beginner/12-restricted-textarea/) | <https://roadmap.sh/projects/restricted-textarea> |
| 13 · Accordion | [beginner/13-accordion](frontend-projects/beginner/13-accordion/) | <https://roadmap.sh/projects/accordion> |
| 14 · Age Calculator | [beginner/14-age-calculator](frontend-projects/beginner/14-age-calculator/) | <https://roadmap.sh/projects/age-calculator> |
| 15 · Flash Cards | [beginner/15-flash-cards](frontend-projects/beginner/15-flash-cards/) | <https://roadmap.sh/projects/flash-cards> |
| 16 · Pricing Comparison Table | [beginner/16-pricing-comparison-table](frontend-projects/beginner/16-pricing-comparison-table/) | <https://roadmap.sh/projects/pricing-comparison-table> |
| 17 · Blog Post Page | [beginner/17-blog-post-page](frontend-projects/beginner/17-blog-post-page/) | <https://roadmap.sh/projects/blog-post-page> |
| 18 · Contact Form | [beginner/18-contact-form](frontend-projects/beginner/18-contact-form/) | <https://roadmap.sh/projects/contact-form> |
| 19 · Photo Showcase | [beginner/19-photo-showcase](frontend-projects/beginner/19-photo-showcase/) | <https://roadmap.sh/projects/photo-showcase> |
| 20 · Pricing Cards | [beginner/20-pricing-cards](frontend-projects/beginner/20-pricing-cards/) | <https://roadmap.sh/projects/pricing-cards> |
| 21 · Quiz App | [intermediate/21-quiz-app](frontend-projects/intermediate/21-quiz-app/) | <https://roadmap.sh/projects/quiz-app> |
| 22 · Weather Web App | [intermediate/22-weather-app](frontend-projects/intermediate/22-weather-app/) | <https://roadmap.sh/projects/weather-app> |
| 23 · GitHub Random Repository | [intermediate/23-github-random-repo](frontend-projects/intermediate/23-github-random-repo/) | <https://roadmap.sh/projects/github-random-repo> |
| 24 · Custom Dropdown | [intermediate/24-custom-dropdown](frontend-projects/intermediate/24-custom-dropdown/) | <https://roadmap.sh/projects/custom-dropdown> |
| 25 · Task Tracker | [intermediate/25-task-tracker-js](frontend-projects/intermediate/25-task-tracker-js/) | <https://roadmap.sh/projects/task-tracker-js> |
| 26 · Reddit Client | [intermediate/26-reddit-client](frontend-projects/intermediate/26-reddit-client/) | <https://roadmap.sh/projects/reddit-client> |
| 27 · Temperature Converter | [intermediate/27-temperature-converter](frontend-projects/intermediate/27-temperature-converter/) | <https://roadmap.sh/projects/temperature-converter> |
| 28 · Pomodoro Timer | [intermediate/28-pomodoro-timer](frontend-projects/intermediate/28-pomodoro-timer/) | <https://roadmap.sh/projects/pomodoro-timer> |
| 29 · Theme Switcher | [intermediate/29-theme-switcher](frontend-projects/intermediate/29-theme-switcher/) | <https://roadmap.sh/projects/theme-switcher> |

## 进度

| Track | 项目数 | 完成 | 状态 |
| --- | --- | --- | --- |
| [frontend-projects](frontend-projects/) | 30 | 29 | 🚀 进行中 |
