# 色彩空间与色差诊断台 · Color Lab

两个颜色的交互式诊断工具：A/B 各用 HEX 文本、原生取色器、RGB 数字与滑杆输入（可交换），即时输出每色的 sRGB、线性 RGB、CIE XYZ（D65）、CIE Lab、HSL/HSV 与相对亮度，并算 CIE76 ΔE*ab、CIEDE2000 ΔE00 色差（附经验判读分档）、WCAG 对比度与 AA/AAA 判定；Lab 反算区把两组 L*a*b* 反算 sRGB 并提示色域越界；Canvas a*b* 平面带近似色域背景随输入重绘；四档预设、JSON/CSV 导出、复制摘要、分享链接与 localStorage 保存。单文件、无外部依赖、默认浅色、手机优先。

An interactive two-color diagnostic tool: enter colors A/B via HEX text, native color picker, RGB numbers and sliders (swappable) to get per-color sRGB, linear RGB, CIE XYZ (D65), CIE Lab, HSL/HSV and relative luminance, plus CIE76 ΔE*ab, CIEDE2000 ΔE00 with an empirical reading scale, WCAG contrast ratio with AA/AAA verdicts, a Lab→sRGB reverse converter with out-of-gamut warning, a Canvas a*b* plane with an approximate gamut backdrop, four presets, JSON/CSV export, copyable summary, shareable URL parameters and localStorage persistence. Single file, no dependencies, light theme by default, mobile-first.

体验链接 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/color-lab/

## 原理 / Principles

- sRGB 线性化（分段）：c ≤ 0.04045 时 c/12.92，否则 ((c+0.055)/1.055)^2.4（c 为 0–1 通道值）。
- 线性 RGB → CIE XYZ（D65，Yn=100）：标准 sRGB 矩阵，如 X = (0.4124564R + 0.3575761G + 0.1804375B)×100。
- XYZ → CIE Lab（D65/2°，白点 Xn=95.047、Yn=100、Zn=108.883）：f(t) 在 t > (6/29)³ 时取立方根，否则线性段；L* = 116f(Y/Yn) − 16，a* = 500[f(X/Xn) − f(Y/Yn)]，b* = 200[f(Y/Yn) − f(Z/Zn)]。
- CIE76 ΔE*ab 为 Lab 空间欧氏距离；CIEDE2000 ΔE00 按标准公式对明度、彩度、色相差加权（kL = kC = kH = 1），含 G 修正、平均色相与旋转项 Rt。
- WCAG 相对亮度 L = 0.2126R + 0.7152G + 0.0722B（线性通道）；对比度 = (L浅 + 0.05)/(L深 + 0.05)；AA/AAA 门槛：普通文本 4.5/7，大文本 3/4.5。
- Lab → sRGB 反算：Lab → XYZ → 线性 RGB（逆矩阵）→ gamma 编码；任一通道原始值超出 0–255 即超出 sRGB 色域，页面提示并给出截断 HEX。
- ΔE00 判读分档（经验参考）：<1 几乎不可辨 / 1–2 细微 / 2–3.5 可察觉 / 3.5–5 明显 / >5 很大。

## 示例 / Worked examples（已知答案，页面自检与验证脚本实测）

| 输入 | 结果 |
|---|---|
| #FF0000 → Lab | (53.2408, 80.0925, 67.2032) ≈ (53.24, 80.09, 67.20) |
| #FFFFFF → Lab / XYZ | Lab (100, 0, 0)；XYZ (95.047, 100, 108.883) ≈ (95.05, 100, 108.90) |
| #000000 vs #FFFFFF 对比度 | 21 : 1 |
| #777777 vs #FFFFFF 对比度 | 4.4781 ≈ 4.48（AA 大文本通过，AA 普通文本不通过） |
| Sharma 标准对 Lab (50, 2.6772, −79.7751) vs (50, 0, −82.7485) | ΔE00 = 2.042460 ≈ 2.0425（容差 0.001） |
| 品牌蓝 #2563EB vs #1D4ED8 | ΔE00 ≈ 7.1318（很大档） |
| 纯红 vs 纯绿 | ΔE00 ≈ 86.6082 |
| ΔE00（同色） | 0 |
| Lab (50, 100, 100) 反算 | 超出 sRGB 色域（提示截断） |

预设四档：纯红 vs 纯绿、品牌蓝 #2563EB vs #1D4ED8、灰阶 #777777 vs #FFFFFF、Sharma 标准 Lab 对（载入 Lab 反算区显示 ΔE00 = 2.0425）。

## 限制 / Limitations

- 口径固定为 sRGB、D65 白点、CIE 2° 标准观察者；屏幕未校准时 Lab/XYZ 是按数值算出的理论值，不等于屏幕实际发出的光。
- ΔE 分档为经验参考，实际可辨程度受观察条件、色块大小与相邻关系影响。
- Lab 反算截断色与原 Lab 不是同一颜色；超色域颜色在 sRGB 屏幕上无法原样显示。
- 不代替印刷打样、色度计/分光光度计实测，不保证跨设备一致。非法 HEX、RGB 通道超界、Lab 超界均明确报错不硬算。

## 来源 / Sources

sRGB 线性化与 XYZ 矩阵、XYZ↔Lab 换算为 CIE / IEC 61966-2-1 标准公式；CIEDE2000 按 CIE 142-2001 标准公式，测试对取自 Sharma, Wu & Dalal (2005)《The CIEDE2000 Color-Difference Formula: Implementation Notes, Supplementary Test Data, and Mathematical Observations》；对比度与相对亮度按 WCAG 2.x 定义。本实现为自研原生代码，未复制第三方源码。

Standard CIE / IEC 61966-2-1 formulas for sRGB linearization, XYZ and Lab conversion; CIEDE2000 per CIE 142-2001 with test pairs from Sharma, Wu & Dalal (2005); contrast per WCAG 2.x. Original implementation, no third-party code copied.

## 启动与测试 / Run & test

- 直接用浏览器打开 `index.html` 即可（无需服务器）；分享链接形如 `index.html?a=2563EB&b=1D4ED8&lab1=50,2.6772,-79.7751&lab2=50,0,-82.7485`。
- 页面底部自检区自动运行 26 项已知答案断言并显示通过数。
- Node 验证：`node color-verify.js`（与本目录同级的轮次目录内，79 项断言，含 Sharma 第 1–3 组标准对、往返一致性与非法输入），全部通过时退出码 0。
- 体验链接：https://jk1186439-dotcom.github.io/minilab-web/works/color-lab/
- Open `index.html` in any browser; the in-page self-test runs 26 known-answer assertions; `node color-verify.js` runs 79 assertions including Sharma test pairs, round-trips and invalid-input cases.
