# 滴定曲线诊断台 · Titration Lab

酸碱滴定曲线真实计算工具：每个体积点的 pH 都由电荷平衡方程实时求解，不是预置曲线。单文件 `index.html`，零外部资源，默认浅色，手机优先，全部本地计算。

A real acid–base titration calculator: the pH at every added volume is solved live from the charge-balance equation — no canned curves. Single-file `index.html`, zero external resources, light theme by default, mobile-first, fully local.

## 功能 / Features

1. **五种体系** — 强酸 HCl、弱酸醋酸（pKa 4.76）、弱碱氨（pKb 4.75）、多元酸碳酸 H₂CO₃ 与碳酸盐 Na₂CO₃（pKa1 6.35 / pKa2 10.33，双等当点）；滴定剂按体系自动匹配强碱 NaOH 或强酸 HCl。浓度 0.001–2 mol/L、初始体积 10–100 mL、滴定剂浓度、温度 5–60 °C 全部可改，实时重算。
   Five systems (strong acid, weak acid, weak base, diprotic carbonic acid, carbonate salt) with auto-matched strong titrant; all inputs editable with live recomputation.
2. **曲线与探针** — Canvas 绘制 pH(V) 曲线，可选叠加归一化一阶导数 |dpH/dV|；拖动曲线、滑杆或输入体积选探针，读 pH、斜率、所在区域与物种分布分数（HA/A⁻、NH₃/NH₄⁺、H₂CO₃/HCO₃⁻/CO₃²⁻、强酸中和进度）。
   Draggable probe on the curve with pH, slope, region and species-distribution readout.
3. **等当点诊断** — 计量等当点体积与 pH，并用数值求导最大斜率（黄金分割）独立定位对照；半等当点 pH 与 pKa 对照验证；突跃范围（±1 滴 0.05 mL 与 ±0.1% 体积的 pH 变化）。
   Equivalence points located both stoichiometrically and by maximum numerical slope; half-equivalence and jump-range analysis.
4. **指示剂与误差** — 甲基橙 / 甲基红 / 溴百里酚蓝 / 酚酞变色范围与每个等当点 pH 匹配判断（适合/可用/不适合）、变色中点终点体积与终点相对误差、每等当点推荐；终点偏差 ΔV 的相对误差与 pH 偏移。
   Indicator matching per equivalence point with endpoint-volume error, plus ΔV error analysis.
5. **导出与分享** — CSV（V, pH, dpH/dV，501 点）、PNG 曲线图（1200×760，含标题）、JSON 完整报告；分享链接 URL 参数恢复全部输入；localStorage 保存；非法输入明确报错保留上次结果，超限钳制并提示，不崩溃不产生 NaN。
   CSV/PNG/JSON export, shareable URL state, localStorage persistence, guarded inputs.

## 原理 / Principle

对滴加体积 V，混合后各物种总分析浓度由稀释关系给出，电荷平衡方程为

```
[H⁺] − Kw/[H⁺] + (强阳离子 − 强阴离子) + (弱物种净电荷) = 0
```

弱物种净电荷由分布分数给出，例如醋酸 `−C·Ka/(Ka+[H⁺])`，碳酸体系 `−C·(Ka1[H⁺]+2Ka1Ka2)/([H⁺]²+Ka1[H⁺]+Ka1Ka2)`。左端关于 [H⁺] 单调递增，在 log₁₀[H⁺] ∈ [−16, 2] 上二分 120 次求根，pH = −log₁₀[H⁺]。对数域二分避免强酸/强碱区 [H⁺] 跨数量级时的数值问题。

For each added volume V, diluted analytical concentrations feed a charge-balance equation in [H⁺]; the left side is monotone in [H⁺], so bisection on log₁₀[H⁺] ∈ [−16, 2] (120 iterations) gives pH = −log₁₀[H⁺] robustly across the whole curve.

等当点另以 dpH/dV（中心差分）在计量体积 ±30% 窗口内黄金分割最大化 |斜率| 独立定位，与计量值对照。指示剂终点体积由 pH(V)=变色中点二分求解。

## 已知样例自检 / Verified examples

页面内置「运行自检」，固定样例（25 °C）经独立核算：

| 样例 | 期望 | 依据 |
|---|---|---|
| 0.1 M HCl 25 mL + 0.1 M NaOH 等当点 | 25.00 mL，pH 7.00 | 计量关系；等当点为 NaCl 溶液，中性 |
| 0.1 M 醋酸半等当点（12.5 mL） | pH ≈ 4.76 | 半等当点 [HA]=[A⁻]，pH=pKa |
| 0.1 M 醋酸等当点（25 mL） | pH ≈ 8.72 | A⁻ 0.050 M，Kb=Kw/Ka，pOH≈5.28 |
| 0.1 M HCl 初始 | pH = 1.00 | 强酸完全电离 |

## 使用 / Usage

直接用浏览器打开 `index.html` 即可（`file://` 或任意静态托管均可），无需安装、无需联网。分享链接形如 `index.html?sys=acetic&ca=0.1&v0=25&ct=0.1&temp=25&probe=25&dv=0.1`。

Open `index.html` in any browser; no install or network needed.

## 测试 / Testing

验收脚本（Playwright，10 视口无横滚、触控 ≥44px、自检全过、拖动/滑杆、改浓度等当点移动、多元酸双等当点、指示剂推荐、CSV/PNG/JSON 内容、分享链接恢复、非法输入、控制台错误 0，连续两次）位于项目记录目录 `round-2026-12-31-04/acceptance-titration-lab.js`，自带静态服务器，`node acceptance-titration-lab.js` 即可运行。

The Playwright acceptance script is self-contained (spawns its own static server) and covers viewports, self-checks, interactions, exports, share-link restore and invalid inputs.

## 限制与来源 / Limitations & sources

- 忽略活度系数（以浓度代替活度）；pKa/pKb 取 25 °C 常用值且不随温度修正；体积可加；强酸/强碱完全电离。
  Activity coefficients ignored; pKa/pKb are standard 25 °C values, not temperature-corrected; volumes additive.
- Kw 随温度用经验式 pKw(T) = 4470.99/T − 6.0875 + 0.01706·T（T 为开尔文），25 °C 时 pKw ≈ 14.00。
  Temperature dependence of Kw uses an empirical pKw(T) fit.
- 指示剂变色范围为常用参考值：甲基橙 3.1–4.4、甲基红 4.4–6.2、溴百里酚蓝 6.0–7.6、酚酞 8.2–10.0；实际变色点受浓度、温度、观察者影响。
  Indicator ranges are common textbook reference values.
- 滴定剂按体系自动匹配（酸性被滴定液配 NaOH、碱性配 HCl），不支持弱酸/弱碱作滴定剂；碳酸体系未计 CO₂ 逸出与活度修正，实际双终点法误差大于模型值。
  Titrant is auto-matched strong acid/base only; CO₂ loss in carbonate titrations is not modelled.
