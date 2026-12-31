# PID 整定诊断台 · PID Tuning Lab

一阶加纯滞后（FOPDT）对象的 PID 闭环仿真、三种经典整定规则对比，以及阶跃响应两点法辨识。
纯原生单文件（`index.html`），无外部依赖，默认浅色、手机优先。

A PID closed-loop simulator for first-order-plus-dead-time (FOPDT) plants, with three classic
tuning rules side by side and two-point identification from step-response CSV data.
Single self-contained `index.html`, no external dependencies, light theme, mobile-first.

## 原理 / Principles

对象 / Plant:

```
G(s) = K · e^(−L·s) / (T·s + 1)
```

开环阶跃解析解（阶跃幅度 A，相对初值）/ Open-loop step response (amplitude A, relative to initial value):

```
y(t) = 0                              , t ≤ L
y(t) = K·A·(1 − e^(−(t−L)/T))         , t > L
```

控制器为并联式理想 PID，微分作用于测量值并带一阶滤波（滤波时间常数 `Td/N`，N 默认 10），
避免设定值阶跃引起的微分冲击；输出限幅 `[u_min, u_max]`，饱和且误差继续把输出推向饱和方向时
冻结积分（条件积分抗饱和）。

The controller is a parallel ideal PID with derivative on measurement plus a first-order filter
(time constant `Td/N`, N = 10 by default), output clamping, and conditional-integration
anti-windup (integration freezes while saturated in the direction of the error).

```
u = Kp · ( e + (1/Ti)·∫e dt + Td · d(−y_f)/dt ),   e = sp − y
```

仿真：设定值阶跃 + 中途负载扰动（扰动加在对象输入端，与 u 同通道）。对象用零阶保持精确离散化
`y += (1−e^(−dt/T))·(K·(u_delayed + d) − y)`，纯滞后用环形缓冲；步长随对象自动选取
（`dt ≤ T/40`，约 3000 点）。

Simulation: setpoint step plus a mid-run load disturbance entering at the plant input.
The plant uses exact zero-order-hold discretisation, dead time via a ring buffer,
and an auto-chosen step (`dt ≤ T/40`, ≈3000 points).

指标 / Metrics:

- 超调量 Overshoot %：相对设定值阶跃幅度。
- 2% 调节时间 Settling time：全程（含扰动恢复）最后一次离开 ±2% 带的时刻；未收敛则显示「未收敛」。
- IAE = ∫|e|dt，ITAE = ∫t·|e|dt（覆盖整个仿真时长）。
- 控制量峰值 |u| 与饱和占比。

## 整定规则 / Tuning rules

| 规则 Rule | Kp | Ti | Td |
|---|---|---|---|
| Ziegler–Nichols 反应曲线 | `1.2·T/(K·L)` | `2L` | `0.5L` |
| Cohen–Coon（r=L/T） | `(T/(K·L))·(4/3 + r/4)` | `L·(32+6r)/(13+8r)` | `4L/(11+2r)` |
| IMC（λ 可调） | `(T+L/2)/(K·(λ+L/2))` | `T+L/2` | `T·L/(2T+L)` |

ZN 与 Cohen–Coon 要求 `L>0`；IMC 在 `L=0` 时仍可用。λ 越小闭环越快、越激进。
表格中每行可一键「应用」到手动参数并立即重算。

ZN and Cohen–Coon require `L>0`; IMC also works at `L=0`. Smaller λ means a faster,
more aggressive loop. Each row can be applied to the manual parameters with one tap.

## 两点法辨识 / Two-point identification

导入阶跃响应 CSV（两列 `t,y`，可带表头，逗号/分号/制表符/空格分隔，t 严格递增，至少 5 行）
并给出阶跃输入幅度 Δu：

- 初值 y0 取前 3 点中位数，稳态值 y∞ 取末 10% 点中位数，`K = (y∞ − y0)/Δu`。
- 响应达到稳态变化量 28.3% 的时刻 t28 对应 `(t−L)/T = 1/3`；达到 63.2% 的时刻 t63 对应 `(t−L)/T = 1`。
- 因此 `T = 1.5·(t63 − t28)`，`L = t63 − T`。算得 L<0 时按 0 处理并给出警告。

Import a step-response CSV (two columns `t,y`, optional header, comma/semicolon/tab/space
separated, strictly increasing t, ≥5 rows) and give the step amplitude Δu. y0 is the median of
the first 3 points, y∞ the median of the last 10%; `K = (y∞ − y0)/Δu`. The 28.3% point sits at
`(t−L)/T = 1/3` and the 63.2% point at `(t−L)/T = 1`, hence `T = 1.5·(t63 − t28)`, `L = t63 − T`.

错误输入（非数字行、t 未递增、行数不足、响应无变化、未达 63.2% 等）会给出明确中文提示，不会静默回填。

Invalid input (non-numeric rows, non-increasing t, too few rows, flat response, never reaching
63.2%, …) produces an explicit error message instead of silently filling parameters.

## 导出 / Export

- 曲线 CSV：`t,sp,y,u` 全程数据。
- JSON：参数、指标、三种整定结果与曲线数据。
- PNG：当前曲线图（设定/输出上图，控制量下图，扰动时刻竖线标注）。

## 示例 / Example

默认参数：对象 `K=1.2, T=18, L=4`，IMC（λ=6）整定得 `Kp≈2.0833, Ti=20, Td=1.8`，
设定阶跃 1，t=80s 时输入端负载扰动 −0.25，输出限幅 ±5。
实测指标（内置自检同款计算）：超调约 2.39%，2% 调节时间约 120.9s（含扰动恢复），
IAE≈11.82，ITAE≈320.5，|u| 峰值≈2.50，终值误差约 0.00008。

辨识示例：页面「填入合成示例」生成已知对象 `K=1.8, T=12, L=4`（初值 0.5，Δu=1，1s 采样至 90s）
的阶跃响应，辨识结果应接近 `K≈1.798, T≈11.980, L≈3.994`。

Defaults: plant `K=1.2, T=18, L=4`, IMC (λ=6) gives `Kp≈2.0833, Ti=20, Td=1.8`, setpoint step 1,
load disturbance −0.25 at t=80s, output limits ±5. Measured metrics: ≈2.39% overshoot,
≈120.9s settling (including disturbance recovery), IAE≈11.82, ITAE≈320.5, peak |u|≈2.50.
The built-in synthetic identification example (true `K=1.8, T=12, L=4`) identifies back to
approximately `K≈1.798, T≈11.980, L≈3.994`.

## 验收样例与预期 / Acceptance cases

页面打开自动运行内置自检（也可手动重跑），期望与实测（Node 抽取核心函数验证，10/10 通过）：

| # | 用例 Case | 期望 Expected | 实测 Measured |
|---|---|---|---|
| 1 | 开环阶跃 t=L+T（K=2,T=10,L=3） | 1.2642411177 | 1.2642411177 |
| 2 | 开环阶跃 t<L | 0 | 0 |
| 3 | IMC（K=2,T=10,L=2,λ=3） | Kp=1.375, Ti=11, Td=0.909091 | 同左 |
| 4 | ZN（K=1,T=20,L=5） | Kp=4.8, Ti=10, Td=2.5 | 同左 |
| 5 | Cohen–Coon（K=1,T=20,L=5） | Kp=5.583333, Ti=11.166667, Td=1.739130 | 同左 |
| 6 | 两点法辨识合成对象 K=1.8,T=12,L=4（0.1s 采样） | K/T 误差<2%，L 误差<5% | K=1.7980, T=11.9792, L=3.9938 |
| 7 | 输出限幅 ±2（Kp=8 初始需求 8） | \|u\|≤2 | u 峰值=2.0000 |
| 8 | 抗积分饱和（同上） | \|∫e dt\| 峰值<5 且 \|终值误差\|<0.02 | 峰值=1.250，终值误差≈0.0000，饱和占比 5.2% |
| 9 | CSV 错误输入（非数字/t 递减/行数不足） | 均报错，合法 6 行通过 | 同左 |
| 10 | IMC 整定闭环含扰动恢复（默认对象） | 超调<25%，\|终值误差\|<0.02，调节时间有限 | 超调=2.39%，终值误差=0.0001，调节时间=120.9s |

## 限制 / Limitations

- 仅 FOPDT 对象与理想 PID 结构；不含传感器噪声、执行器速率限制、增益调度与串级/前馈。
- 两点法假设数据已接近稳态且阶跃时刻与数据起始对齐；噪声大或未到稳态时误差会放大，页面会警告或报错。
- 仿真时域自动取 `max(10(T+L), 扰动时刻+6(T+L))`，极端参数下时域封顶以保持步长精度，扰动可能落在时域之外。
- 结果用于整定比较与教学诊断，不能替代真实回路的投运测试；真实回路请先小幅试投并保留手动接管。

Only FOPDT plants and ideal PID structure; no sensor noise, actuator rate limits, gain scheduling,
cascade or feedforward. Two-point identification assumes near-steady data aligned with the step.
Results are for tuning comparison and teaching, not a substitute for commissioning a real loop.

## 运行 / Run

直接用浏览器打开 `index.html` 即可（也可经静态站点子目录直达，支持刷新与分享）。
核心算法为无 DOM 依赖的纯函数，可抽取 `<script id="pid-core">` 在 Node 中验证 `runSelfTests()`。

Open `index.html` in any browser. The core is DOM-free pure functions; extract the
`<script id="pid-core">` block and run `runSelfTests()` under Node to verify.
