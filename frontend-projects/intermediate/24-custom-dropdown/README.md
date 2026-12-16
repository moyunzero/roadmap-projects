# 24 · Custom Dropdown

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | JavaScript |
| 项目网址 | <https://roadmap.sh/projects/custom-dropdown> |
| 状态 | ✅ 已完成 |

**原文题目**：Create a custom dropdown using HTML, CSS, and JavaScript

**题意**：不用原生 `<select>`，自己做下拉：默认占位 → 打开列选项 → 选中后关闭并显示选中项（高亮）。对照 [mockup.png](mockup.png)。

**本作品集选定**：原生 HTML / CSS / JS。已做点外部关闭 + Esc；完整 ↑↓ 键盘漫游未做。

## 目标

> … **default** (placeholder) … **open** (all options) … **selected** (closes, highlights).

| 要做 | 不必纠结 |
| --- | --- |
| 三态：default / open / selected | 必须用框架 |
| 选中后关闭 + 文案 + 勾 | 像素级抄 mockup |
| DOM + 点击 / 冒泡 | 虚拟列表 |

## 官方 Requirements

- [x] 默认态：占位文案（Select an Item）  
- [x] 打开态：展开全部选项  
- [x] 选中态：展示已选项；关闭；选中项高亮（黑圆勾）  
- [x] HTML、CSS、JavaScript 自定义实现  

## 实现

- 入口：`index.html`（可直接打开 / `npx serve .`）  
- 样式：`style.css`  
- 逻辑：`script.js`（`open`/`close`/`selectItem`；`stopPropagation`；`closest` 委托）  
- 对照：[mockup.png](mockup.png)

## 验收（官方 + 作品集）

- [x] 三态符合题面 / mockup  
- [x] 点选项 → 关闭并显示选中；再打开有勾  
- [x] 点击外部关闭；Esc 关闭  
- [x] console 无报错  
- [x] 窄屏 375px 无横向滚动条  
- [ ] 完整 ↑↓ / Enter 选项漫游 — **本题未做**（仅 Esc）  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **两态**：`hidden` + `.is-open`（开）；`.is-selected` + label 文案（选）。  
- **`stopPropagation`**：点按钮/选项时别冒泡到 `document` 的 close。  
- **`closest`**：菜单上委托点击，找回 `.dropdown-item`。  
- **勾**：`.is-selected::after` 画黑圆 ✓。  
- **Esc**：关闭并把焦点还给 trigger。
