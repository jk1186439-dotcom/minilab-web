# 光伏组件 IV 曲线诊断台 · PV Lab

单文件 `index.html`，无外部资源，浏览器直接打开即可用。默认浅色、手机优先（320px 起无横向溢出，触控目标 ≥44px）。

## 功能

- 输入：光生电流 Iph (A)、反向饱和电流 I0 (A，支持科学计数法如 `1e-10`)、n·Vt (V，整组件)、串联电阻 Rs (Ω)、并联电阻 Rsh (Ω)、辐照度 G (W/m²)、电池温度 T (℃)、组件面积 (m²，默认 1.7)。改参数即时重算，参数存 localStorage，可一键恢复默认。
- 输出：Isc、Voc、Vmpp / Impp / Pmpp、填充因子 FF、效率 η，IV + PV 双曲线图（标注 Isc / Voc / MPP），关键点表。
- 导入实测 CSV（V,I 两列，可带表头）：坏行只计数不中断；逐点残差表、RMSE、最大残差点，散点叠加到曲线图。
- 导出：曲线采样 CSV（201 点）、JSON（参数 + 修正后模型 + 关键点 + 实测点）、PNG 图。
- 错误输入中文报错并拦截：负数、Rsh≤0、I0≤0、n·Vt≤0、G<0、面积≤0、非数字、温度超范围。
- 页面自检：打开自动运行 13 项已知答案 / 不变量断言，逐项显示结果，也可手动重跑。

## 原理与公式

单二极管（五参数）模型，隐式方程：

```
I = Iph − I0·(exp((V + I·Rs)/(n·Vt)) − 1) − (V + I·Rs)/Rsh
```

- **I(V) 求解**：牛顿迭代。初值 `I₀ = Iph − V/Rsh`；`f(I) = I − Iph + I0·(exp((V+I·Rs)/(n·Vt)) − 1) + (V+I·Rs)/Rsh`，`f′(I) = 1 + I0·exp((V+I·Rs)/(n·Vt))·Rs/(n·Vt) + Rs/Rsh > 0` 恒成立，故单调收敛；`|步长| < 1e-12 A` 或满 100 次停止。溢出保护：指数自变量钳制在 [−700, 700]。
- **Voc**：I(V) 单调递减，二分求根（上界从 `n·Vt·ln(Iph/I0+1)+1` 起自动扩界至 I<0）。
- **MPP**：黄金分割在 [0, Voc] 最大化 `P(V) = V·I(V)`。
- **FF** = Pmpp / (Voc·Isc)；**η** = Pmpp / (G · 面积)。
- **环境修正（模型估算）**：
  - Iph 按 `G/1000` 线性缩放，温度系数 α = +0.05%/℃（相对 25℃）；
  - n·Vt 按绝对温度比例缩放：`nVt(T) = nVt_ref · T/T_ref`，T_ref = 298.15 K；
  - I0 用禁带宽度 Eg = 1.12 eV：`I0(T) = I0_ref · (T/T_ref)³ · exp[Eg/k · (1/T_ref − 1/T)]`，k = 8.617333262e-5 eV/K。

默认参数（Iph=10, I0=1e-10, n·Vt=1.55, Rs=0.3, Rsh=200, G=1000, T=25, 面积 1.7）参考结果：Isc ≈ 9.985 A，Voc ≈ 39.228 V，Vmpp ≈ 31.79 V，Impp ≈ 9.336 A，Pmpp ≈ 296.76 W，FF ≈ 0.758，η ≈ 17.46%。

## 启动

直接用浏览器打开 `index.html`（双击或拖入浏览器），或起任意静态服务器后访问。无构建步骤、无依赖、无联网请求；全部计算在本机完成。

## 测试

页面打开自动运行 13 项自检（Voc/Isc/Pmpp/FF/η 已知答案、I(Voc)≈0、MPP 邻域最优、G 减半 Isc 减半、升温 Voc 下降、Rs 增大 FF 下降、单调性、CSV 坏行计数、RMSE 已知答案、错误输入拦截）。基准值先由 Node 独立脚本算准再写入断言，过程与结果见 `test-notes.md`。

## 限制

- 单二极管模型是工程估算：忽略双二极管复合、分布电阻、旁路二极管、遮挡/热斑、光谱与入射角效应、低辐照非线性等；强遮挡或多峰 P-V 曲线下黄金分割只找单峰最大值。
- 五参数（Iph、I0、n·Vt、Rs、Rsh）必须用目标组件的实测 IV 曲线拟合后才贴合实际；默认参数只是量级合理的示例，不是任何真实组件的标定值。
- 环境修正公式（α、Eg）为典型硅组件近似，不同电池技术（PERC/TOPCon/HJT/薄膜）系数不同。
- 结果不构成效率认证、发电量承诺或选型依据；正式测试请用校准的 IV 曲线测试仪与标准条件（STC）流程。

## 来源

- 单二极管模型与五参数方程：光伏工程通用模型（De Soto et al., *Solar Energy* 2006 五参数模型；IEC 61853 相关测试背景）。
- I0 温度修正与 Eg=1.12 eV：硅半导体器件物理通用公式。
- 本页为原创实现，数值基准由 Node 脚本独立复算（见 test-notes.md）。

---

# PV Lab — Photovoltaic Module IV Curve Diagnostics (English)

Single-file `index.html`, zero external resources — just open it in a browser. Light theme by default, mobile-first (no horizontal overflow from 320px, touch targets ≥44px).

## Features

- Inputs: photocurrent Iph (A), saturation current I0 (A, scientific notation e.g. `1e-10`), n·Vt (V, whole module), series resistance Rs (Ω), shunt resistance Rsh (Ω), irradiance G (W/m²), cell temperature T (°C), module area (m², default 1.7). Live recompute, persisted to localStorage, one-tap reset to defaults.
- Outputs: Isc, Voc, Vmpp / Impp / Pmpp, fill factor FF, efficiency η, dual IV + PV chart (Isc / Voc / MPP annotated), key-points table.
- Measured CSV import (V,I columns, optional header): bad rows are counted, never fatal; per-point residuals, RMSE, worst point, scatter overlay on the chart.
- Exports: sampled curve CSV (201 points), JSON (params + corrected model + key points + measured points), PNG chart.
- Chinese error messages for invalid input: negatives, Rsh≤0, I0≤0, n·Vt≤0, G<0, area≤0, non-numeric, out-of-range temperature.
- Built-in self-test: 13 known-answer / invariant assertions run automatically on load, each shown pass/fail; re-runnable manually.

## Model & formulas

Single-diode (five-parameter) implicit equation:

```
I = Iph − I0·(exp((V + I·Rs)/(n·Vt)) − 1) − (V + I·Rs)/Rsh
```

- **I(V)**: Newton iteration, initial guess `I₀ = Iph − V/Rsh`; derivative `f′(I) = 1 + I0·exp((V+I·Rs)/(n·Vt))·Rs/(n·Vt) + Rs/Rsh > 0` always, so convergence is monotone; stop at `|step| < 1e-12 A` or 100 iterations. Overflow guard: exponent clamped to [−700, 700].
- **Voc**: bisection on monotone-decreasing I(V) (upper bound auto-expanded from `n·Vt·ln(Iph/I0+1)+1`).
- **MPP**: golden-section maximization of `P(V) = V·I(V)` on [0, Voc].
- **FF** = Pmpp / (Voc·Isc); **η** = Pmpp / (G · area).
- **Environmental corrections (model estimates)**: Iph scales linearly with `G/1000` plus α = +0.05%/°C (vs 25°C); n·Vt scales with absolute temperature; I0 uses Eg = 1.12 eV: `I0(T) = I0_ref · (T/T_ref)³ · exp[Eg/k · (1/T_ref − 1/T)]`, T_ref = 298.15 K, k = 8.617333262e-5 eV/K.

Default parameters (Iph=10, I0=1e-10, n·Vt=1.55, Rs=0.3, Rsh=200, G=1000, T=25, area 1.7) give: Isc ≈ 9.985 A, Voc ≈ 39.228 V, Vmpp ≈ 31.79 V, Impp ≈ 9.336 A, Pmpp ≈ 296.76 W, FF ≈ 0.758, η ≈ 17.46%.

## Run

Open `index.html` directly in any modern browser, or serve it from any static host. No build step, no dependencies, no network requests; all computation is local.

## Tests

13 self-test assertions run on load (known answers for Voc/Isc/Pmpp/FF/η, I(Voc)≈0, MPP neighborhood optimality, half-irradiance Isc halving, Voc drop with temperature, FF drop with Rs, monotonicity, CSV bad-row counting, RMSE known answer, invalid-input rejection). Reference values were computed first with an independent Node script, then baked into assertions — see `test-notes.md`.

## Limitations

- The single-diode model is an engineering estimate: it ignores two-diode recombination, distributed resistance, bypass diodes, partial shading / hot spots, spectral and angle-of-incidence effects, and low-light non-linearity; under multi-peak P-V curves the golden-section search finds only one peak.
- The five parameters must be fitted to the target module's measured IV curve; defaults are plausible magnitudes, not a calibration of any real module.
- Correction coefficients (α, Eg) are typical crystalline-silicon approximations; other cell technologies differ.
- Results are not an efficiency certification, yield guarantee, or selection basis; use a calibrated IV tracer and STC procedure for formal testing.

## Sources

- Single-diode / five-parameter model: standard PV engineering model (De Soto et al., *Solar Energy*, 2006; IEC 61853 test background).
- I0 temperature correction with Eg = 1.12 eV: standard silicon device-physics formula.
- Original implementation; numeric references independently recomputed with Node (see test-notes.md).
