# 22 · Weather Web App

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | API |
| 项目网址 | <https://roadmap.sh/projects/weather-app> |
| 状态 | ✅ 已完成 |

**原文题目**：Build a weather app that fetches and displays weather for a given location

**题意**：用户输入地点 → 调天气 API → 展示当前气温 / 风速 / 降雨概率 / 概况，并给出过去与未来各约 24 小时；支持手动刷新。

**本作品集选定**：**Vue 3**（Vite + Composition API）+ **[Open-Meteo](https://open-meteo.com/)**（Geocoding + Forecast，免 API Key）。官方建议 Visual Crossing，本题用等价免费 API。Stretch（动画库、默认定位）**本题未做**。

## 目标

> … displays the **current weather** … based on the **location entered** … leveraging a common weather API.

| 要做 | 不必纠结 |
| --- | --- |
| 地点输入 → 拉当前天气 | 自建气象后端 |
| 展示温度、风速、降雨概率、概况 | 像素级对标某天气 App |
| 过去 24h + 未来 24h | 必须用 Visual Crossing |
| 用户可刷新 outlook | 必须上动画库（Stretch） |
| — | 默认用当前定位（Stretch，本题未做） |

## 官方 Requirements

- [x] 用户可在输入框输入地点  
- [x] 展示：温度、风速、降雨可能性、天气概况  
- [x] 展示 previous 与 future 各约 24 小时时段（横向小时条）  
- [x] 用户可刷新天气 outlook  
- [ ] （Stretch）动画库 — **本题未做**  
- [ ] （Stretch）默认当前定位 — **本题未做**  

## 实现

- 入口：Vite + Vue 3（`npm run dev`）  
- 逻辑：`src/App.vue`  
- API：`src/api/weather.js`（Open-Meteo Geocoding → Forecast；`past_days=1` + `forecast_days=2`，客户端切 past/future）  
- 样式：`src/style.css`（SkyCast 布局对照 `mockup.png`）  
- 运行：`npm install` → `npm run dev`  
- 署名：页面底部 Open-Meteo CC BY 4.0  

## 验收（官方 + 作品集）

- [x] 输入地点后展示温度 / 风速 / 降雨概率 / 概况  
- [x] 可见 past 与 future 各约 24h  
- [x] 刷新控件重拉数据  
- [x] loading / 无效地点 / 失败有明确反馈  
- [x] console 无报错；键盘可完成输入与主要按钮（Enter 搜索）  
- [x] 窄屏 375px 无整页横向滚动（小时条内部可滚）  
- [x] Stretch 未做，已在题面标明  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **`fetch`**：要自己看 `res.ok`；4xx 不会自动进 `catch`。  
- **两步 API**：Geocoding（城市→经纬度）→ Forecast（天气）。  
- **并行数组**：`hourly.time[i]` 与 `temperature_2m[i]` 同一小时。  
- **`slicePastFuture24`**：按 `datetimeEpoch` 切 past / future。  
- **`lastQuery` + `finally`**：刷新用成功词；loading 务必关掉。  
- **Stretch**：动画库、默认定位 — 本题未做。
