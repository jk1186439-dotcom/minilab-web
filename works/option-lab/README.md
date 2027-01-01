# 期权定价诊断台 · Option Lab

纯本地单文件网页工具：欧式期权 Black-Scholes 定价（含连续股息率 q）与五希腊
字母，种子可复现的蒙特卡洛独立交叉验证，隐含波动率二分反解，敏感性表与到期
payoff 图，CSV 批量定价与 JSON/CSV/PNG 导出。无外部依赖、无网络请求，
数据不上传。

A dependency-free, single-file web tool for European option pricing:
Black-Scholes with continuous dividend yield, the five Greeks, a seed-reproducible
Monte Carlo cross-check, implied-volatility bisection, sensitivity tables, an
expiry payoff chart, CSV batch pricing and JSON/CSV/PNG export. All computation
is local.

## 原理与公式 / Principle & formulas

- Black-Scholes（含连续股息率 q / with continuous dividend yield q）：
  - `d1 = [ln(S/K) + (r − q + σ²/2)·T] / (σ·√T)`，`d2 = d1 − σ·√T`
  - `Call = S·e^(−qT)·N(d1) − K·e^(−rT)·N(d2)`
  - `Put = K·e^(−rT)·N(−d2) − S·e^(−qT)·N(−d1)`
  - Put-Call 平价 / parity：`C − P = S·e^(−qT) − K·e^(−rT)`
  - `S` 现价，`K` 行权价，`T` 到期时间（年；页面可填天数按 365 天/年换算），
    `r` 无风险利率（连续复利），`σ` 波动率，`q` 股息率（可为 0）。
    `S` spot, `K` strike, `T` years to expiry (days convert at 365/year),
    `r` continuously-compounded risk-free rate, `σ` volatility, `q` dividend yield.
- 希腊字母单位 / Greek units：Delta = ∂V/∂S；Gamma = ∂²V/∂S²；
  Vega 每 +1 个百分点波动率（per +1 vol point）；Theta 每日（annual Theta / 365，
  per calendar day）；Rho 每 +1 个百分点利率（per +1 rate point）。
- 蒙特卡洛 / Monte Carlo：风险中性终值
  `S_T = S·exp[(r − q − σ²/2)T + σ√T·Z]`，`Z ~ N(0,1)` 由 mulberry32
  伪随机数 + Box-Muller 变换生成，payoff 折现 `e^(−rT)` 后取均值；
  输出标准误与 95% 置信区间（均值 ± 1.96·SE）。种子固定则结果逐位可复现；
  对偶变量（Z 与 −Z 成对平均）可选，通常减小标准误。路径数 1k/10k/50k/200k。
  Risk-neutral terminal simulation; mulberry32 + Box-Muller; discounted payoff
  mean with standard error and 95% CI; fixed seed reproduces bitwise; optional
  antithetic variates; 1k/10k/50k/200k paths.
- 隐含波动率 / Implied volatility：在 σ ∈ [0.1%, 500%] 内二分反解
  （BS 价对 σ 单调递增），回代验证。市场价不高于折现内在价值下界
  （Call: max(S·e^(−qT) − K·e^(−rT), 0)）或不低于理论上限
  （Call: S·e^(−qT)，Put: K·e^(−rT)）时明确报无解，不硬凑。
  Bisection on σ ∈ [0.1%, 500%] with repricing check; prices at/below the
  discounted intrinsic bound or at/above the theoretical cap report no solution.

## 启动 / Run

直接用浏览器打开 `index.html` 即可（`file://` 或任意静态托管均可），
无需构建、无需服务器。输入自动存入浏览器 localStorage；「复制分享链接」
把参数写进 URL query，打开链接即恢复同一组输入。

Open `index.html` in any browser (`file://` or any static host). No build step,
no server. Inputs persist in localStorage; the share button encodes them in the
URL query so opening the link restores the same inputs.

## 示例 / Worked examples（已知答案，页面自检自动核对）

| 输入 Inputs | 结果 Result |
|---|---|
| S=K=100, T=1, r=5%, σ=20%, q=0 | Call ≈ 10.4506，Put ≈ 5.5735 |
| 同上平价校验 | C−P ≈ 4.8771 = 100 − 100·e^−0.05 |
| 同上 d1 / d2 | 0.35 / 0.15 |
| 同上 Delta_call / Gamma / Vega每1% | ≈ 0.6368 / 0.01876 / 0.3752 |
| 同上 Theta_call每日 / Rho_call每1% | ≈ −0.01757 / 0.5323 |
| S=200（深实值）Call | ≈ 104.8777，Delta ≈ 0.9999 |
| S=50（深虚值）Call | ≈ 0.0024 |
| S=110, T=1 天 Call | ≈ 10.0137（趋内在价值 10） |
| σ=0.1% Call | ≈ 4.8771（折现内在价值） |
| q=3% Call / Put | ≈ 8.6525 / 6.7309 |
| MC 50k 路径、种子 42、对偶开 | ≈ 10.4002 ± SE 0.0460（与解析差 −1.10 SE） |
| 市场价 16.1284 反解（其余同首行） | 隐含 σ ≈ 35.000%，回代价 ≈ 16.1284 |

CSV 批量格式 / Batch CSV format：每行 `S,K,T,r,sigma,type`
（T 单位年，r/sigma 单位 %/年，type 为 call/put 或看涨/看跌，q 全批共用页面
输入），可带表头；错误行逐行报错带行号，其余行照常计算。
One option per line as `S,K,T,r,sigma,type` (T in years, r/sigma in %/year),
optional header; bad rows are reported per line without aborting the batch.

## 测试 / Tests

页面内自检区打开即自动运行 47 项已知答案断言（含深实值/深虚值、T→0、σ 极小、
MC 可复现与 3 倍标准误、IV 往返与无解、错误输入、CSV 坏行等），显示通过数。
核心纯函数位于 `index.html` 的 `/*CORE_START*/ … /*CORE_END*/` 之间，
可抽取到 Node 运行同一套自检：

The in-page self-test runs 47 known-answer assertions on load (deep ITM/OTM,
T→0, tiny σ, MC reproducibility and 3-SE agreement, IV round-trip and
no-solution cases, invalid inputs, bad CSV rows). The pure core between
`/*CORE_START*/` and `/*CORE_END*/` can be extracted and run under Node:

```bash
node -e "const fs=require('fs');const h=fs.readFileSync('index.html','utf8');\
eval(h.split('/*CORE_START*/')[1].split('/*CORE_END*/')[0]);\
const t=OptionLab.selfTests();console.log(t.filter(x=>x.pass).length+'/'+t.length)"
```

## 限制 / Limitations

- 只算**欧式期权**（到期行权）；美式、百慕大与奇异期权不能直接套用。
  European exercise only; American/Bermudan/exotic options need other models.
- 假设标的**对数正态、σ 与 r 恒定、无交易成本/税费/跳空**；真实市场有
  波动率微笑与期限结构、流动性与买卖价差，模型价与成交价会有差异。
  Lognormal underlying, constant σ and r, no costs/taxes/jumps; real markets
  have vol smile/term structure and bid-ask spreads.
- 蒙特卡洛是模拟估计，带标准误；路径越多越准，但不等于解析真值，
  本页同时给出 SE 与置信区间供判断。Monte Carlo is an estimate with a
  standard error; more paths help but it is not the analytic truth.
- 输入校验：S、K、T、σ 须 > 0，T ≤ 30 年，σ ≤ 500%，q ∈ [0, 100%]，
  r ∈ [−20%, 100%]，越界明确报错（防年/天、%/小数单位填错）。
  Validation bounds guard against unit mix-ups (years vs days, % vs decimal).
- 本工具为教学与估算演示，**不替代真实交易报价，不构成投资建议**。
  For teaching and estimation only; not a substitute for real market quotes
  and not investment advice.

## 来源 / Sources

- Black & Scholes (1973)《The Pricing of Options and Corporate Liabilities》；
  含连续股息率 q 的推广形式为 Merton (1973) 的常见写法。
  Black & Scholes (1973); the continuous-dividend-yield form follows Merton (1973).
- mulberry32 为公开的 32 位种子 PRNG 实现思路；Box-Muller 为经典正态生成变换；
  对偶变量为标准方差缩减技术。mulberry32 seeded PRNG, Box-Muller transform,
  antithetic variates as standard variance reduction.
- 正态 CDF 用 Abramowitz–Stegun 7.1.26 erf 近似（|误差| ≤ 1.5e-7），
  自研实现。Normal CDF via the Abramowitz–Stegun 7.1.26 erf approximation,
  original implementation.

许可 / License：MIT（自研实现 / original implementation）。
