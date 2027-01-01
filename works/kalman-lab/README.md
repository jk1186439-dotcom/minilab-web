# 卡尔曼滤波诊断台 · Kalman Filter Lab

一维常速度卡尔曼滤波的递推与诊断：RMSE 对比、增益收敛、Q/R 扫描、新息与 NIS 一致性、缺测协方差增长。
A 1-D constant-velocity Kalman filter with diagnostics: RMSE comparison, gain
convergence, Q/R sweeps, innovation/NIS consistency, covariance growth under
missing measurements.

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/kalman-lab/

## 原理 / Method

- 状态 [位置, 速度]，步长 dt=1：预测 pos′=pos+vel、vel′=vel；
  过程噪声为白噪声加速度 a~N(0,q)，Q=q·[[1/4,1/2],[1/2,1]]；
  测量 z=pos+噪声，噪声方差 R。
  State [position, velocity], dt=1, white-noise-acceleration process model,
  position-only measurements.
- 更新：新息 ν=z−pos⁻，新息方差 S=P⁻₀₀+R，增益 K=[P⁻₀₀,P⁻₁₀]ᵀ/S，
  状态与协方差按标准公式修正；缺测步只预测不更新，P 持续增长。
  Standard predict/update; missing steps predict only.
- 真值与测量由种子伪随机（mulberry32 + Box-Muller）生成的**模拟数据**，
  「真实噪声」与「假定 Q/R」分开可调，专门用来诊断失配。
  Truth/measurements are seeded simulated data; true vs assumed noise are
  separate inputs so mismatch can be diagnosed.
- NIS（归一化新息平方）=ν²/S，模型一致时期望为测量维数 1；
  平均 NIS 的 95% 区间约 1±1.96√(2/n)。偏高 = Q/R 低估（过度自信），
  偏低 = Q/R 高估（过度保守）。
  NIS = ν²/S has expectation 1 (measurement dimension) when consistent.
- 标量随机游走稳态增益解析解：K²+(q/R)K−q/R=0 的正根
  （q=R 时 K=(√5−1)/2≈0.618）；常速度模型无此闭式，页面给出递推收敛值。
  Scalar random-walk steady-state gain solves K²+(q/R)K−q/R=0.

## 启动 / Run

单文件、无外部依赖，浏览器直接打开 `index.html` 即可（离线可用）。
Single self-contained file, no dependencies — just open `index.html`.

## 测试 / Tests

页面内置 54 项已知答案自检（打开即运行，页面底部显示计数），覆盖：
标量一步手算（Q=0,P0=1,R=1,z=10 → K=0.5,x=5,P=0.5）、R 极小时估计贴合测量、
稳态增益解析解与 500 步递推收敛对照、常速度一步手算、缺测 P 单调增大与恢复塌缩、
种子 42 估计 RMSE 0.722 < 测量 RMSE 1.006、失配 R/100 时平均 NIS 56.6、
Q 扫描 U 形、3000 步 NIS/覆盖率一致性、CSV 坏行行号、R≤0/q<0 报错。
54 built-in known-answer self-tests run on page load.

核心算法可抽取到 Node 独立验证（`/*CORE_START*/…/*CORE_END*/` 之间为纯函数核心）。

## 示例 / Examples

- 默认：200 步、种子 42、真实 q=0.02/R=1、假定与真值匹配、140–154 步缺测。
  估计 RMSE 0.722 vs 原始测量 1.006（降低约 28%），平均 NIS 1.018（185 个更新步），
  ±2√P₀₀ 覆盖率 95.5%，稳态增益 K≈[0.412, 0.108]；
  缺测期间 P₀₀ 从 0.412 单调涨到 40.96，恢复测量一步塌回 0.980。
- 失配演示：R 设小 100 倍 → 平均 NIS 56.6、RMSE 退回 1.007（贴着噪声走）；
  q 设小 100 倍 → NIS 4.51、RMSE 2.266（跟不上机动）；
  R 设大 100 倍 → NIS 0.045、RMSE 2.239（过度保守）。
- Q/R 扫描：q 五档（×0.01–×100）RMSE 为 2.266/0.899/0.722/0.751/1.004，U 形底部在真值处；
  滤波只认比值 q/R，两张表是同一曲线的两种走法。
- CSV 自有数据：每行 `z` 或 `t,z`（z 留空 = 缺测），坏行带行号报错、其余行照常滤波；
  无真值时 RMSE 显示不可用，NIS 仍可诊断。

## 限制 / Limitations

- 线性转移/测量、高斯白噪声、q/R 已知恒定的假设下最优；非线性需 EKF/UKF/粒子滤波，
  野值/机动突变需自适应 Q、鲁棒更新或 IMM。
- 不做 RTS 平滑、不自动辨识 q/R；NIS 只能检出新息方差与宣称 S 不一致，
  不能单独定位是 q 错还是 R 错。
- CSV 导入按行序滤波、步长固定 1，不处理真实时间间隔缩放（t 仅作顺序校验）。
- 单条模拟轨迹的 RMSE/NIS 有抽样波动；步数上限 5000，超限钳制并提示。
  Linear-Gaussian teaching model; simulated data, not measurements.

## 来源 / Sources

- 卡尔曼滤波预测/更新方程与新息/NIS 一致性检验：标准状态估计教材结论
  （如 Bar-Shalom, Li & Kirubarajan, *Estimation with Applications to Tracking
  and Navigation*；Simon, *Optimal State Estimation*）。
- 白噪声加速度离散化 Q=q·[[dt⁴/4,dt³/2],[dt³/2,dt²]]：连续白噪声加速度模型
  （CWNA）的标准离散形式，本页 dt=1。
- mulberry32 为公开的 32 位种子伪随机算法；Box-Muller 为标准高斯变换。
- 本实现为自研原生 HTML/CSS/JavaScript，无第三方代码。MIT License.
