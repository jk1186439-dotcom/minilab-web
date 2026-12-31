# 梁挠度诊断台 · Beam Lab

简支梁解析解诊断工具：支座反力、剪力图、弯矩图、挠度曲线、最大弯曲应力与挠跨比判定；导入实测挠度点反算等效 EI 并标记异常点；给定挠度限值二分反算最小截面高度 / 最小惯性矩。

A simply-supported beam diagnostic tool based on closed-form Euler–Bernoulli solutions: reactions, shear/moment/deflection diagrams, peak bending stress and span-ratio checks; measured-deflection import with least-squares equivalent-EI back-calculation and outlier flagging; bisection back-solve for the minimum section depth / moment of inertia under a deflection limit.

- 在线体验 / Live: https://jk1186439-dotcom.github.io/minilab-web/works/beam-lab/
- 单文件、零外部依赖、默认浅色、手机优先 / Single file, zero dependencies, light theme, mobile-first.

## 原理与公式 / Theory

- 矩形截面 I = b·h³/12；σ_max = |M|_max·c / I（c = h/2；直接输入 I 时 c 手填）。
- 集中力 P 于位置 a（b′ = L − a）：R_A = P·b′/L，R_B = P·a/L；x ≤ a 时 δ(x) = P·b′·x·(L² − x² − b′²)/(6EIL)，x > a 对称换位。跨中时 δ_max = PL³/(48EI)，M_max = PL/4。
- 均布 q：δ(x) = q·x·(L³ − 2Lx² + x³)/(24EI)，δ_max = 5qL⁴/(384EI)，M_max = qL²/8。
- 两个集中力 + 均布荷载线性叠加；V(x)、M(x) 由平衡方程逐段求得；极值在 2001 点采样 + 荷载点候选上取。
- 实测反算：缩放因子 s = Σ(δ_理论·δ_实测)/Σδ_理论²（最小二乘），等效 EI_实测 = EI/s。异常点：|残差| > 3×中位绝对残差，或 > 20% 理论值。
- 截面反算：δ_max 对 h（或 I）单调递减，二分求解满足 δ ≤ δ_lim 的最小 h / I，并代回验证（含小 1% 时是否超限）。

Rectangular section I = b·h³/12; σ_max = |M|_max·c/I. Point load P at a (b′ = L − a): R_A = P·b′/L, δ(x) = P·b′·x·(L² − x² − b′²)/(6EIL) for x ≤ a (mirrored beyond). Uniform load q: δ(x) = q·x·(L³ − 2Lx² + x³)/(24EI). Loads superpose linearly. Measured fit: least-squares scale s = Σ(δ_theory·δ_meas)/Σδ_theory², equivalent EI = EI/s; outliers flagged at |residual| > 3×median absolute residual or > 20% of theory. Section back-solve by bisection with plug-back verification.

## 启动 / Run

直接用浏览器打开 `index.html` 即可（无需服务器、无需构建）。分享链接把参数编码在 URL hash 中，打开即恢复。

Open `index.html` in any modern browser. No server or build step. Share links encode parameters in the URL hash.

## 测试 / Tests

页面内含「已知答案自检」12 项（打开自动运行，也可点按钮重跑），例如：

- L=4 m、b=100 mm、h=200 mm、E=200 GPa、跨中 P=10 kN：I = 6.667×10⁻⁵ m⁴，δ_max = 1.000 mm，M_max = 10.00 kN·m，σ_max = 15.0 MPa。
- 均布 q=5 kN/m（其余同上）：δ_max = 1.250 mm，M_max = 10.00 kN·m。
- P=10 kN 于 a=1.5 m：R_A = 6.25 kN，荷载下弯矩 9.375 kN·m，δ_max ≈ 0.9199 mm（x ≈ 1.86 m）。
- 叠加（跨中 P=10 kN + q=5 kN/m）：δ_max = 2.250 mm，M_max = 20.00 kN·m。

另有 Playwright 验收脚本（参数联动、叠加、实测拟合、坏行报错、截面反算代回、导出内容、分享恢复、错误输入、10 视口无横向溢出、控制台零错误）随项目轮次记录保存，本地 http 服务 + Chromium 运行两遍。

The page ships a 12-case known-answer self-check (runs on load). A Playwright acceptance suite additionally covers live parameter updates, superposition, measured-data fitting, malformed-row reporting, section back-solve plug-back, export contents, share-link restore, invalid inputs, 10 viewports without horizontal overflow, and zero console errors.

## 示例 / Example

默认参数即上例 1。把 q 改为 5 可见叠加后 δ_max = 2.250 mm；点「用理论值生成示例测点」再看反算 s ≈ 1、EI 偏差 ≈ 0%（示例数据，非现场实测）；把挠度限值设为 0.5 mm 反算得最小 h ≈ 252 mm（b=100 mm 不变）。

## 限制 / Limitations

- 等截面、线弹性、小挠度简支梁；忽略剪切变形与自重（自重可并入 q）。
- 不适用于连续梁、悬臂梁、变截面、开裂混凝土刚度折减、支座沉降等情形。
- 材料预设 E 值（钢 200 / 铝 69 / 木 11 / 混凝土 30 GPa）为常用近似，可改；屈服/容许强度默认 235 MPa 仅作超限警告比较。
- 结果供方案估算与教学核对，不能替代结构设计审查。/ For estimation and teaching; not a substitute for structural design review.

## 来源 / Sources

公式为材料力学/结构力学标准解析解（欧拉–伯努利梁理论），如 Gere & Goodno《Mechanics of Materials》附录挠度表；本实现为原创代码，未复制第三方源码。材料 E 预设为工程常用值。
