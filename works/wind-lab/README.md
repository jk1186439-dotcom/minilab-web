# 风力发电功率曲线台 · Wind Lab

风力发电机功率曲线与年发电量交互估算工具：输入转子直径、额定功率、切入/额定/切出风速、空气密度、气动功率系数 Cp 与传动效率，即时算扫风面积、风功率密度、气动功率（带贝兹极限 16/27 检查）、分段功率曲线、比功率、叶尖速比；风切变幂律把参考高度风速外推到轮毂高度；Weibull 风速分布（k、c，可由平均风速换算 c）与功率曲线数值积分得年发电量 AEP、容量系数与等效满发小时，计入可用率与损耗得净值。Canvas 双轴图（功率曲线 + Weibull PDF，可切换显隐）、风速滑杆、逐风速表、三档预设（陆上 2MW / 海上 8MW / 小型 10kW）、JSON/CSV 导出、复制摘要、分享链接与 localStorage 保存。单文件、无外部依赖、默认浅色、手机优先。

An interactive wind-turbine power-curve and AEP estimator: enter rotor diameter, rated power, cut-in/rated/cut-out wind speeds, air density, power coefficient Cp and drivetrain efficiency to get swept area, wind power density, aerodynamic power (with the Betz limit 16/27 check), the piecewise power curve, specific power and tip-speed ratio; power-law wind shear extrapolates reference-height wind to hub height; a Weibull wind distribution (k, c, with c convertible from mean wind speed) is numerically integrated against the power curve for annual energy production, capacity factor and equivalent full-load hours, net of availability and losses. Dual-axis Canvas chart (power curve + Weibull PDF, toggleable), wind-speed slider, per-speed table, three presets (onshore 2 MW / offshore 8 MW / small 10 kW), JSON/CSV export, copyable summary, shareable URL parameters and localStorage. Single file, no dependencies, light theme by default, mobile-first.

体验链接 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/wind-lab/

## 原理 / Principles

- 扫风面积 A = π(D/2)²；风功率密度 = ½ρv³（W/m²）；气动功率 = ½ρAv³Cp。
- 贝兹极限：Cp 理论上限 16/27 ≈ 0.5926，输入超过即警告（仍按输入算以便对照）；现代机组 Cp 峰值约 0.45–0.50。
- 功率曲线分段：v < 切入 → 0；切入 ≤ v < 额定 → min(额定×(v³−vin³)/(vr³−vin³), 气动功率×η)；额定 ≤ v < 切出 → 额定功率；v ≥ 切出 → 0（停机保护）。若 Cp 气动模型在额定风速达不到额定功率，页面警告额定点跳变。
- 比功率 = Prated/A（W/m²）；叶尖速比 λ = ωR/v，ω = rpm×2π/60。
- 空气密度可由气压气温算：ρ = p/(287.05·T)，T 为开尔文温度（干空气气体常数 287.05 J/(kg·K)）。
- 风切变幂律：v_hub = v_ref·(h_hub/h_ref)^α，陆上 α 常见约 0.14、海上约 0.11（经验值，随地形与大气稳定度变）。
- Weibull：PDF f(v) = (k/c)(v/c)^(k−1)·e^(−(v/c)^k)；CDF F(v) = 1−e^(−(v/c)^k)；平均风速 = c·Γ(1+1/k)，Γ 用 Lanczos 近似；由平均风速反算 c = v̄/Γ(1+1/k)。
- AEP：梯形积分 ∫₀⁴⁰ P(v)f(v)dv（步长 0.05 m/s）×8760 h 得毛发电量；净 AEP = 毛 × 可用率 × (1−损耗%)；容量系数 CF = 平均功率/额定功率；等效满发小时 = 净 AEP/额定功率。

## 示例 / Worked examples（已知答案，页面自检与验证脚本实测）

| 输入 | 结果 |
|---|---|
| ρ=1.225, D=100 m, v=10 m/s, Cp=0.45 气动功率 | 2164.8 kW（容差 1 kW） |
| 贝兹极限 16/27 | 0.5926 |
| 风功率密度 ρ=1.225, v=10 | 612.5 W/m² |
| Weibull k=2, c=8 平均风速 | 8·Γ(1.5) = 7.0898 m/s |
| Weibull CDF(v=c) | 1−e⁻¹ = 0.6321 |
| 额定段（陆上预设 v=15）/ 切出（v=25） | 2000 kW / 0 kW |
| 陆上 2MW 预设（k=2, c=7.5, 可用率 0.97, 损耗 8%） | 净 AEP ≈ 4087.5 MWh/年，CF ≈ 23.3%，满发 ≈ 2044 h（模型估算） |
| 风切变 7 m/s@10 m → 80 m, α=0.14 | 9.37 m/s |
| 标准空气密度 101325 Pa / 15 °C | 1.225 kg/m³ |

预设三档：陆上 2MW（D=100 m、比功率约 255 W/m²）、海上 8MW（D=167 m、约 365 W/m²）、小型 10kW（D=7 m、约 260 W/m²），均为量级合理的示例参数。

## 限制 / Limitations

- 模型估算，不是实测数据：稳态均匀来流、Cp 与 η 恒定（真实 Cp 随叶尖速比与桨距角变化，功率曲线以厂商认证曲线为准）。
- 不含湍流强度、风向/偏航、尾流模型细节（仅以损耗%粗计）、结冰、限电、电网约束与空气密度时变。
- Weibull 是拟合分布，真实场址分布可能偏离（双峰、静风占比等）；α 为经验指数。
- 预设参数不对应任何具体厂商机型；选型/投资决策须用测风塔数据与专业风资源评估复核。
- 非法输入（D≤0、k≤0、切入≥额定、额定≥切出、空值等）明确报错不硬算；Cp 超贝兹极限警告。

## 来源 / Sources

贝兹极限与气动功率公式为风力机空气动力学经典结果（Betz, 1926；动量理论）；Weibull 分布为风资源评估常用模型；Γ 函数 Lanczos 近似为标准数值方法；空气密度公式用干空气理想气体状态方程。本实现为自研原生代码，未复制第三方源码。

Betz limit and aerodynamic power from classical wind-turbine aerodynamics (Betz, 1926; momentum theory); Weibull distribution as commonly used in wind-resource assessment; Lanczos approximation for the Gamma function; air density from the dry-air ideal-gas law. Original implementation, no third-party code copied.

## 启动与测试 / Run & test

- 直接用浏览器打开 `index.html` 即可（无需服务器）；分享链接形如 `index.html?D=100&Prated=2000&vin=3&vr=12&vout=25&k=2&c=7.5`。
- 页面底部自检区自动运行 29 项已知答案断言并显示通过数。
- Node 验证：`node wind-verify.js`（与本目录同级的轮次目录内，66 项断言，含已知答案、Gamma/Weibull 性质、功率曲线分段、AEP 单调性与非法输入），全部通过时退出码 0。
- 体验链接：https://jk1186439-dotcom.github.io/minilab-web/works/wind-lab/
- Open `index.html` in any browser; the in-page self-test runs 29 known-answer assertions; `node wind-verify.js` runs 66 assertions including known answers, Gamma/Weibull properties, power-curve segments, AEP monotonicity and invalid-input cases.
