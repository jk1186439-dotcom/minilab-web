# 一维热传导差分诊断台 · Heat Diffusion FTCS Lab

一维热传导方程的 FTCS 显式差分求解与数值诊断：稳定性、解析解对照、误差与收敛阶、绝热守恒。
A 1-D heat-equation solver (FTCS explicit finite differences) with numerical diagnostics:
stability, analytic-solution comparison, error and convergence order, insulated-boundary conservation.

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/heat-diff-lab/

## 原理 / Method

- 控制方程：∂u/∂t = α·∂²u/∂x²，x∈[0, L]，均匀热扩散率 α（m²/s），无内热源。
  Governing equation: ∂u/∂t = α·∂²u/∂x² on [0, L], constant diffusivity, no source term.
- FTCS 显式格式：u_i^{n+1} = u_i + r(u_{i−1} − 2u_i + u_{i+1})，r = α·dt/dx²，dx = L/(N−1)。
  空间二阶、时间一阶；**r ≤ 0.5 才稳定**，r > 0.5 出现锯齿振荡并指数发散（页面可一键演示 r=0.6）。
  FTCS is 2nd-order in space, 1st-order in time, and stable only for r ≤ 0.5.
- 解析解（傅里叶级数，200 项，系数由初温分段 Simpson 数值积分）：
  - Dirichlet 两端定温：稳态线性 T_L+(T_R−T_L)x/L + Σ B_n·sin(nπx/L)·exp(−α(nπ/L)²t)
  - Neumann 两端绝热：平均温度 + Σ A_n·cos(nπx/L)·exp(−α(nπ/L)²t)
  Analytic solution via Fourier series (200 terms, coefficients by piecewise Simpson integration).
- 绝热边界用镜像法：u_0′ = u_0 + 2r(u_1 − u_0)，梯形积分热量严格守恒。
  Insulated ends use the mirror (ghost-node) update; trapezoidal heat content is exactly conserved.
- 诊断：最大/RMS 误差 vs 解析解；固定 r 网格加密 N=11→161 实测收敛阶（预期 ≈2）；
  时间步敏感性 r∈{0.05, 1/6, 0.25, 0.4, 0.5}（r=1/6 时截断误差首项相消，误差小几个数量级）。
  Diagnostics: max/RMS error, measured convergence order under grid refinement at fixed r,
  and time-step sensitivity (note the r=1/6 truncation cancellation).

## 启动 / Run

单文件、无外部依赖，浏览器直接打开 `index.html` 即可（离线可用）。
Single self-contained file, no dependencies — just open `index.html` in a browser.

## 测试 / Tests

页面内置 55 项已知答案自检（打开即运行，页面底部显示计数），覆盖：
稳态线性剖面、第一模态指数衰减、r 临界稳定与 r=0.6 发散、绝热均匀保持与热量守恒、
收敛阶 1.8–2.2、r=1/6 误差最小、CSV 坏行行号、非法输入钳制、分享链接编码往返。
55 built-in known-answer self-tests run on page load.

核心算法可抽取到 Node 独立验证（`/*CORE_START*/…/*CORE_END*/` 之间为纯函数核心）。

## 示例 / Examples

- 默认：L=1 m、α=1.0×10⁻⁴ m²/s、N=41、dt=2.5 s（r=0.4）、T=500 s、两端 0 °C、
  初温 100·sin(πx/L)。中点数值 61.03 °C vs 解析 100·exp(−απ²·500)=61.05 °C，
  最大误差 0.0217 °C；τ=L²/(απ²)≈1013 s。
- 稳态示例：左端 100 °C、右端 0 °C、均匀初温 20 °C、T=20000 s → 线性剖面，中点 50 °C。
- 绝热示例：高斯峰初温（基底 20 + 峰 80）、两端绝热、T=3000 s → 摊平至平均温度 ≈37.02 °C，
  热量守恒差 <10⁻¹⁴。
- 发散演示：一键设 r=0.6（阶跃初温），第 45 步温度超过 10⁷ °C 被检出停止。
- CSV 自定义初温：每行 `x,T` 或单列 `T`（等距），坏行带行号报错、其余行照常导入。

α 参考（×10⁻⁵ m²/s）：铜≈11、铝≈9.7、钢≈1.2、水≈0.014。
Reference diffusivities (×10⁻⁵ m²/s): copper ≈11, aluminium ≈9.7, steel ≈1.2, water ≈0.014.

## 限制 / Limitations

- 均匀 α、无内热源、无辐射/对流换热、截面温度均匀的一维教学模型，不是工程热仿真；
  真实材料 α 随温度变化。
- FTCS 截断误差 O(dt)+O(dx²)；r>0.5 数值不稳定（页面明确警告，不冒充物理现象）。
- 解析解为 200 项级数截断：t 接近 0 或初温不连续（阶跃）时有 Gibbs 振荡；
  不光滑初温的实测收敛阶低于 2 属正常。
- 步数上限 200000，超限明确报错而非卡死；CSV 剖面线性插值本身引入近似。
- 示例数据均为公式生成的模拟初温，非实测数据。
  Teaching model only: constant α, 1-D, no source/radiation/convection; simulated data, not measurements.

## 来源 / Sources

- FTCS 格式与稳定性条件 r≤1/2：标准数值分析教材结论（如 Morton & Mayers,
  *Numerical Solution of Partial Differential Equations*；Incropera《传热学基础》显式差分稳定性判据 Fo≤1/2）。
- 傅里叶级数解与分离变量法：标准传热学/数学物理方法教材。
- α 参考值：常见材料物性表量级（铜、铝、钢、水的热扩散率），页面标注为约值。
- 本实现为自研原生 HTML/CSS/JavaScript，无第三方代码。MIT License.
