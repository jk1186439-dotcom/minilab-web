# 蒙特卡洛可靠性台 · Monte Carlo Reliability Lab

结构可靠性蒙特卡洛仿真：极限状态 g=R−S、正态/对数正态抗力与荷载、种子化
PRNG 可复现抽样、失效概率与 Wilson 置信区间、收敛曲线、串/并联系统可靠性、
Weibull 寿命分布、单因素敏感性龙卷风图与已知答案自检。
Monte Carlo structural reliability: limit state g=R−S, normal/lognormal
resistance and load, seeded reproducible sampling, failure probability with
Wilson confidence interval, convergence curve, series/parallel systems,
Weibull lifetime, tornado sensitivity, and known-answer self-tests.

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/mc-lab/

> 口径 / Scope：所有 P_f 均为「所设分布 + 独立性」假设下的模拟/解析估算，
> 不构成真实结构安全评估。All failure probabilities are simulation/analytic
> estimates under the assumed distributions and independence; not a real
> structural safety assessment.

## 原理 / Method

- 极限状态 `g = R − S`，`g < 0` 失效，`Pf = P(R < S)`。R、S 相互独立，
  各可选正态或对数正态（按均值 μ、标准差 σ 填写；对数正态内部换算
  `σ_ln² = ln(1+(σ/μ)²)`，`μ_ln = ln μ − σ_ln²/2`）。
- 解析对照：双正态时 g 正态，`β = (μR−μS)/√(σR²+σS²)`，`Pf = Φ(−β)`；
  双对数正态时 `lnR−lnS` 正态，同理闭式；**混合分布（正态×对数正态）
  无闭式解析**，页面明确标注、只给蒙特卡洛。
- 抽样：mulberry32 种子 PRNG（32 位状态）+ Box–Muller 正态变换。
  同种子 + 同参数 ⇒ 结果逐位一致；样本数 1,000–1,000,000，分批异步
  计算带进度与取消，累计 Pf 画收敛曲线（横轴 log 尺度）。
- 不确定度：Wilson score 95% 置信区间、估计变异系数
  `CoV = √((1−Pf)/(N·Pf))`、MC 推断 `β = −Φ⁻¹(Pf)`。
  失效 0 次时**不报 Pf=0 为真值**：给出 Wilson 上界（约 3/N 量级）与
  达到 CoV=10% 的所需样本量 `N ≈ (1−Pf)/(Pf·0.1²)`（约 100/Pf）。
- 系统可靠性（部件独立）：串联 `Pf = 1−∏(1−pi)`，并联 `Pf = ∏pi`，
  2–5 个部件，解析与伯努利模拟对照。
- Weibull 寿命：`F(t) = 1−exp(−(t/λ)^k)`，分位寿命
  `t_p = λ[−ln(1−p)]^(1/k)`，平均寿命 `λΓ(1+1/k)`，失效率
  `h(t) = (k/λ)(t/λ)^(k−1)`。`F(λ) = 1−e⁻¹ ≈ 63.21%` 与 k 无关。
- 敏感性：μR/σR/μS/σS 单因素 ±10%，共用同一批标准正态抽样
  （common random numbers），差异只来自参数；按跨度排序画龙卷风图。
- 数值近似与精度：Φ 用 Abramowitz–Stegun 26.2.17（绝对误差 <7.5×10⁻⁸）；
  Φ⁻¹ 用 Acklam 有理近似（实测 Φ⁻¹(0.975) 误差约 1.6×10⁻⁹）；
  Γ 用 Lanczos 近似（g=7）。

## 启动 / Run

单文件 `index.html`，无外部依赖，双击或任意静态服务器打开即可：
`python3 -m http.server` 后访问本目录。参数自动存 localStorage，
分享链接以 URL 参数编码（`rt/rm/rsd/st/sm/ssd/n/seed/sys/pis/wk/wl/wt/wp`）。
Single self-contained `index.html`; open directly or serve statically.

## 测试 / Test

```bash
node ../mc-verify.js   # 抽取 CORE 段独立断言 + 独立实现交叉核对 + 引擎桩 DOM 实跑
```

页面底部内置自检 46 项（同一核心 `selfTest()`）。已知答案示例：

| 检查 | 期望 |
|---|---|
| 双正态 μR=100 σR=10 μS=60 σS=15 | β=40/√325≈2.21880078，Pf≈0.01325014 |
| 串联 p=(0.01,0.02,0.03) | Pf=0.058906 |
| 并联 p=(0.01,0.02,0.03) | Pf=6×10⁻⁶ |
| Weibull k=2 λ=1000 | F(1000)=1−e⁻¹≈0.63212056，中位寿命≈832.5546，平均寿命≈886.2269 |
| Φ(0) / Φ(−1.96) | 0.5 / ≈0.02499790 |
| 固定种子 MC（seed=42，N=200,000，默认预设） | 失效 2,625 次，Pf=0.013125，解析值落入 Wilson 区间 |

## 示例 / Example

默认预设点「运行蒙特卡洛」（N=100,000，seed=42）：MC Pf≈0.01299
（失效 1,299 次），解析 Pf≈0.013250，收敛曲线贴近解析虚线。
把 μR 改到 1000 再跑：失效 0 次，页面警告稀有事件并给出所需样本量——
这正是粗蒙特卡洛估小概率失效的根本限制（重要抽样/子集模拟可缓解，
本台未实现，如实标注）。

## 限制 / Limitations

- R、S 独立、部件独立均为假设；相关性、荷载组合、模型不确定性未建模。
- 粗蒙特卡洛对 Pf≲1/N 无能为力，页面只警告不假装算出。
- 分布仅正态/对数正态两种；Weibull 为两参数（位置参数 0）。
- 未做真机/WebKit 实测（见测试记录）；性能为本机浏览器量级估算，
  100 万样本分批异步不阻塞页面，但低端机耗时待集成验收观察。

## 来源 / Sources

方法为教科书标准内容：可靠指标 β 与极限状态（结构可靠度基本理论）、
Wilson score 区间（Wilson, 1927）、mulberry32（公开域 PRNG 设计）、
Box–Muller 变换（1958）、Abramowitz & Stegun《Handbook of Mathematical
Functions》26.2.17、Acklam 正态分位数近似、Lanczos Γ 近似（1964）、
Weibull 分布（Weibull, 1951）。实现为自研，未复制开源代码。MIT。
