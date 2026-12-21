# 27 · Temperature Converter

| 字段 | 值 |
| --- | --- |
| 级别 | `intermediate` |
| 主题 | JavaScript |
| 项目网址 | <https://roadmap.sh/projects/temperature-converter> |
| 状态 | ✅ 已完成 |

**原文题目**：Build a temperature converter that converts between different units.

**题意**：做一个温度换算器。用户输入温度数字，选择从哪种单位、换到哪种单位；三个字段都填好后才能点 **Convert**；点完后在表单下方显示换算结果。对照 [mockup.png](mockup.png)。

**本作品集选定**：原生 HTML / CSS / JS。`0.00` 算有效数字；下拉停在 `From Unit` / `To Unit` 时不算已填。实时双向同步 **不是** 官方要求，本题未做。

## 目标

> … enter a temperature value, select the unit they want to convert **from**, and select the unit they want to convert **to**. The **"Convert"** button should only be enabled when **all three fields** are filled in. Once the user clicks Convert, display the converted temperature **below the form**.

| 要做 | 不必纠结 |
| --- | --- |
| 数字输入 + 从/到 两个单位下拉 | 必须做实时双向同步 |
| 三栏未齐时 Convert 保持禁用 | 像素级抄 mockup 字体 |
| 点击后在表单下方显示结果 | 必须做历史记录 / 图表 |
| 单位至少覆盖 mockup 三种 | 必须用框架 |

## 官方 Requirements

- [x] 可输入温度数值  
- [x] 可选择 **From** 单位  
- [x] 可选择 **To** 单位  
- [x] **Convert** 仅在三个字段都填好后启用；否则保持禁用  
- [x] 点击 Convert 后，在表单**下方**显示换算结果  

对照 mockup 补充：

- [x] 标题 `Temperature Converter`；说明句 `Enter the temperature, select units and submit`  
- [x] 下拉占位：`From Unit` / `To Unit`；选项含 **Fahrenheit / Celsius / Kelvin**  
- [x] 结果句式接近：`34 Celsius is 93.2 Fahrenheit`（结果保留 1 位小数）  
- [x] 输入框先显示 `0.00`；只要是有效数字就算已填写  

## 实现

- 入口：`index.html`（可直接打开，或 `npx serve .`）  
- 样式：`style.css`  
- 逻辑：`script.js`（字段变化时开关 `disabled`；`submit` 后经摄氏中转换算）  
- 对照：[mockup.png](mockup.png)  
- 运行方式：直接打开 / 本地静态服务  

换算路径：任意单位 → 摄氏 → 目标单位。

- `F = C × 9/5 + 32`  
- `K = C + 273.15`  

## 验收（官方 + 作品集）

- [x] 三字段齐全才能点 Convert；缺任一则按钮禁用  
- [x] 点击后下方出现换算结果  
- [x] 至少支持 Celsius / Fahrenheit / Kelvin 互转  
- [x] console 无报错；键盘可完成输入、选择与提交  
- [x] 窄屏 375px 下没有横向滚动条  

## 笔记

完整讲解见 [NOTES.md](NOTES.md)。一页纸速查：

- **原生 `<select>`**：读 `select.value`；占位项 `value=""` 表示没选。  
- **`input` / `change`**：温度框边打边查；下拉选完再查。开页再手动跑一次 `updateConvertButton`。  
- **`disabled`**：三格不齐按钮不可点，不是只改透明度。  
- **`hidden`**：结果段先藏着，换算成功再显示。  
- **空输入**：先判断 `raw === ''`，因为 `Number('') === 0`。  
- **公式**：先 `toCelsius`，再 `fromCelsius`。`34°C → 93.2°F`。  
- **`preventDefault`**：拦住表单刷新。  
- **小数**：`toFixed(1)`；`273.15` 可能显示成 `273.1`，见 NOTES 坑 6。  
