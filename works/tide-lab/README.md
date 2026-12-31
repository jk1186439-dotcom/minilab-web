# 潮汐调和分析诊断台 · Tide Lab

单文件、无外部依赖的潮汐调和分析工具：把水位序列拆成五个主要分潮，拟合振幅与相位，预报其后 48 小时并定位高 / 低潮。默认浅色、手机优先、液态玻璃质感，全部中文 UI。

A single-file, dependency-free tidal harmonic analysis tool: it decomposes a water-level series into five major constituents, fits amplitudes and phases, forecasts the next 48 hours, and locates high/low tides. Light theme by default, mobile-first, liquid-glass styling, Chinese UI.

## 原理 / Principle

模型 / Model:

```
h(t) = mean + Σ A_i · cos(ω_i t − φ_i)
```

`t` 为相对首个样本的小时数；`ω_i = 2π / 周期_i`。每个分潮线性化为 `c_i·cos(ω_i t) + s_i·sin(ω_i t)`，其中 `A_i = hypot(c_i, s_i)`、`φ_i = atan2(s_i, c_i)`（归一化到 0–360°）。全部 11 个未知量（mean + 5×2）用最小二乘正规方程求解，线性系统用带部分主元的高斯消元求解；主元过小或主元比过大（奇异 / 病态）时报错拒绝输出。拟合质量报告 RMSE、MAE、R²、最大残差及出现时刻。

`t` is hours since the first sample; `ω_i = 2π / period_i`. Each constituent is linearised as `c_i·cos(ω_i t) + s_i·sin(ω_i t)` with `A_i = hypot(c_i, s_i)` and `φ_i = atan2(s_i, c_i)` (normalised to 0–360°). All 11 unknowns (mean + 5×2) are solved by least-squares normal equations with partial-pivot Gaussian elimination; singular/ill-conditioned systems are rejected with an error. Fit quality reports RMSE, MAE, R², and the maximum residual with its time.

| 分潮 Constituent | 周期 Period (h) |
|---|---|
| M2 | 12.4206012 |
| S2 | 12 |
| N2 | 12.65834751 |
| K1 | 23.93447213 |
| O1 | 25.81933871 |

预报为其后 48 小时逐时潮高；高 / 低潮极值用 10 分钟步长扫描加抛物线细化定位。Canvas 曲线区分实测点 / 拟合线 / 预报段，带坐标轴与图例，适配 devicePixelRatio，窗口 resize 时重绘。

The forecast is hourly for the next 48 hours; high/low extrema are found by a 10-minute scan plus parabolic refinement. The canvas chart separates observed points, the fitted line, and the forecast segment, with axes and a legend, devicePixelRatio scaling, and redraw on resize.

数据输入三条路：①内置合成样例；②粘贴 CSV；③文件导入 CSV。CSV 每行 `time,height`，time 可为 ISO 时间或小时数，容忍表头；解析报告有效点数、跳过行数、重复时刻数（去重保留首个）与时间跨度。有效点数 < 48 或跨度 < 48 h 时明确报错不拟合；跨度 < 14 天警告 M2/S2 难以分离、结果仅供参考。

Three input paths: built-in synthetic sample, pasted CSV, and CSV file import. Each CSV row is `time,height`; time may be ISO or numeric hours, and a header row is tolerated. Parsing reports valid points, skipped rows, duplicate timestamps (deduplicated, first kept), and time span. Fewer than 48 points or a span under 48 h is an explicit error with no fit; a span under 14 days warns that M2/S2 separation is poor and results are indicative only.

导出：预报 CSV、拟合 JSON、曲线 PNG；分享按钮把分潮参数编码进 URL hash（参数分享，不含原始观测），打开带 hash 的链接自动载入参数并预报。

Exports: forecast CSV, fit JSON, chart PNG. The share button encodes constituent parameters into the URL hash (parameter sharing, no raw observations); opening such a link loads the parameters and forecasts automatically.

自动化验收接口 / Automation API: `window.__tide = { fit, generateSample, forecast, extrema, selfcheck, CONSTITUENTS }`，均为纯函数（`fit(points) -> {mean, comps:[{name,amp,phaseDeg}], rmse, mae, r2, maxResid, ...}` 等）。

## 启动 / Getting started

直接用浏览器打开 `index.html` 即可（无需服务器、无需构建、无外部依赖），或部署到任意静态托管后访问该文件。页面加载会自动运行已知答案自检并显示摘要；点「载入合成样例并拟合」即可看到完整流程。

Open `index.html` directly in a browser (no server, build step, or external dependency), or serve it from any static host. On load, the known-answer self-check runs automatically and shows a summary; click “载入合成样例并拟合” (load synthetic sample and fit) for the full workflow.

## 测试 / Testing

页面内自检（按钮 `#selfcheck-btn`，加载时自动跑一次）：无噪声合成 → 拟合 → 断言振幅误差 < 0.005 m、相位误差 < 1°、mean 误差 < 0.005 m，并断言相邻高潮间隔在 11–14 h。逐项通过 / 失败与实测数值显示在 `#selfcheck-out`。

In-page self-check (button `#selfcheck-btn`, also run once on load): noise-free synthetic data → fit → assert amplitude error < 0.005 m, phase error < 1°, mean error < 0.005 m, and adjacent high-tide intervals within 11–14 h. Per-item pass/fail with measured values is shown in `#selfcheck-out`.

开发时用 Node 抽取页面 `<script>` 做语法检查，并运行核心纯函数实测（2026-12-31 本机 Node，未做浏览器 / 真机验证）：

Verified during development by extracting the page `<script>` with Node for a syntax check and running the core pure functions (local Node, 2026-12-31; no browser or real-device verification was performed):

- 自检 13/13 通过 / Self-check 13/13 passed
  - mean 误差 / error: 4.441e-16 m（拟合 2.000000 m）
  - 振幅误差 / amplitude errors: M2 6.661e-16 m、S2 4.996e-16 m、N2 1.638e-15 m、K1 5.551e-17 m、O1 2.776e-17 m
  - 相位误差 / phase errors: 最大约 1.83e-12°（N2）
  - 相邻高潮间隔 / adjacent high-tide intervals: 12.09、12.55、12.15、12.48、12.20 h
  - 无噪声 RMSE = 3.985e-15 m，R² = 1.00000000
- 含种子噪声（σ=0.02 m，种子 42，两次生成完全一致）拟合：mean=1.9987 m，RMSE=0.0193 m，MAE=0.0155 m，R²=0.99918，最大残差 0.0656 m（t=479 h）；M2 0.8007 m@30.02°、S2 0.3516 m@79.55°、N2 0.1804 m@9.76°、K1 0.2501 m@139.81°、O1 0.1517 m@200.19°。
- With seeded noise (σ=0.02 m, seed 42, bit-identical across runs): mean=1.9987 m, RMSE=0.0193 m, MAE=0.0155 m, R²=0.99918, max residual 0.0656 m at t=479 h; constituents as above.
- `forecast(fit, 720, 48)` 返回 48 个逐时点；`extrema(fit, 720, 768)` 返回 8 个极值（高低交替）；点数不足时 `fit` 抛错拒绝。
- `forecast(fit, 720, 48)` returns 48 hourly points; `extrema(fit, 720, 768)` returns 8 alternating extrema; `fit` throws on too few points.

## 限制 / Limitations

- **非官方潮汐表**：本工具为教学诊断用途，预报不可用于航行、施工等安全决策。/ **Not an official tide table**: for education/diagnostics only; do not use for navigation or safety decisions.
- **短序列分离度**：跨度 < 14 天时 M2 与 S2（以及 N2）频率接近、难以分离，振幅 / 相位互相串扰，结果仅供参考；序列越长分离越可靠。/ **Short-series separability**: under 14 days, M2/S2 (and N2) are hard to separate and estimates cross-talk; longer series separate more reliably.
- **气象增水未建模**：风暴潮、气压、径流等非天文因素不在模型内；也未包含浅水分潮（如 M4）与交点订正（nodal correction）。/ **Meteorological surge not modelled**: storm surge, pressure, and runoff are excluded, as are shallow-water constituents (e.g. M4) and nodal corrections.
- 相位以首个样本时刻为零点；换一段数据（不同起点）相位不可直接比较。/ Phases are referenced to the first sample time and are not directly comparable across series with different start times.
- 正规方程在极端病态数据下数值稳定性有限，工具会以主元检查拒绝明显奇异 / 病态情形。/ Normal equations have limited stability on extremely ill-conditioned data; pivot checks reject clearly singular/ill-conditioned cases.

## 数据来源 / Data sources

内置样例为**合成样例（非实测）**：30 天逐时共 720 点，由下表真值按模型公式生成；可选种子噪声为高斯噪声 σ=0.02 m，种子 42（mulberry32 + Box-Muller），结果可复现。用户粘贴 / 导入的 CSV 为用户自备数据，本工具不内置任何真实验潮站数据。

The built-in sample is **synthetic (not observed)**: 720 hourly points over 30 days generated from the truth table below via the model equation; optional seeded Gaussian noise σ=0.02 m, seed 42 (mulberry32 + Box-Muller), fully reproducible. Pasted/imported CSV is user-supplied; no real tide-gauge data is bundled.

合成样例真值表 / Synthetic truth table:

| 参数 Parameter | 真值 Truth |
|---|---|
| mean | 2.00 m |
| M2 | 0.80 m @ 30° |
| S2 | 0.35 m @ 80° |
| N2 | 0.18 m @ 10° |
| K1 | 0.25 m @ 140° |
| O1 | 0.15 m @ 200° |
