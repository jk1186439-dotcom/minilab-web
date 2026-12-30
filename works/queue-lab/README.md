# 排队系统诊断台 · Queue Lab

在线体验 Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/queue-lab/

## 中文

**解决的问题**：窗口、呼叫中心、门诊分诊开几个服务台才不排长队又不浪费人力。用 M/M/c 排队模型（Erlang C）算清等待概率、平均等待、服务水平与总成本最优配台，并用种子可复现的蒙特卡洛离散事件仿真交叉验证。

**启动**：单文件 `index.html`，无外部资源，直接用浏览器打开即可；或在仓库根目录 `python3 -m http.server 8125` 后访问 `http://127.0.0.1:8125/works/queue-lab/`。

**测试**：页面内含「已知答案自检」区（5 个样例真实计算：正常 / M/M/1 边界 / ρ≥1 不稳定 / λ≤0 输入错误 / 大话务量数值稳定）。仓库级测试：根目录 `python3 build.py && node tests/selfcheck.js`。

**原理**：a = λ/μ，ρ = a/c；Erlang B 递推 B₀=1、Bₖ = a·Bₖ₋₁/(k + a·Bₖ₋₁)（数值稳定，a 很大不溢出）；Pw = B_c/(1 − ρ(1 − B_c))；Wq = Pw/(cμ − λ)；Lq = λ·Wq；W = Wq + 1/μ；L = λ·W；P(等待 > t) = Pw·e^(−(cμ−λ)t)。配台表对每个 c 算人力成本（c × 每台时薪）+ 等待成本（Lq × 每人每小时等待成本），取总成本最小者。ρ≥1 时明确报「系统不稳定，队列无限增长」并给出至少需要的台数，不输出假数字。

**示例**（示例数据，非实测）：λ=8 人/小时、平均服务 30 分钟（μ=2）、c=5 → a=4、ρ=0.8、Pw≈55.41%、Wq≈16.62 分钟。页面预设呼叫中心 / 政务窗口 / 门诊分诊三组示例，均标注「示例数据」，可换成自己的输入；支持导出配台表 CSV、参数+结果 JSON、曲线 PNG、分享链接（hash 编码参数）与导入 JSON 恢复。

**限制**：模型假设泊松到达、指数服务时长、无限队列、无放弃无插队、各台同速先到先服务、稳态。到达率随时间变化时应分时段计算；服务时长波动小于指数分布时实际等待会更短；ρ 接近 1 时结果对 λ 极敏感。仿真为模拟结果，不是实测数据。

**来源**：Erlang C 为排队论经典公式（A. K. Erlang, 1917；Gross & Harris《Fundamentals of Queueing Theory》M/M/c 章节）。本实现为自研代码，MIT 许可。

## English

**Problem**: How many service counters / call-center agents / triage desks are enough to avoid long queues without wasting staffing cost? This tool applies the M/M/c queueing model (Erlang C) to compute waiting probability, mean queue wait, service level, and the cost-optimal staffing level, cross-checked by a seeded, reproducible Monte Carlo discrete-event simulation.

**Run**: Single self-contained `index.html`, no external assets — open it directly in a browser, or serve the repo root with `python3 -m http.server 8125` and visit `http://127.0.0.1:8125/works/queue-lab/`.

**Test**: The page includes a live "known-answer self-check" (5 cases computed for real: normal, M/M/1 boundary, ρ≥1 unstable, λ≤0 input error, large-traffic numerical stability). Repo-level: `python3 build.py && node tests/selfcheck.js`.

**Method**: a = λ/μ, ρ = a/c; Erlang B recursion B₀=1, Bₖ = a·Bₖ₋₁/(k + a·Bₖ₋₁) (numerically stable for large a); Pw = B_c/(1 − ρ(1 − B_c)); Wq = Pw/(cμ − λ); Lq = λ·Wq; W = Wq + 1/μ; L = λ·W; P(wait > t) = Pw·e^(−(cμ−λ)t). The staffing table prices every c as staffing cost + waiting cost (Lq × wait cost per person-hour) and picks the minimum. When ρ≥1 it reports "system unstable, queue grows without bound" with the minimum viable c instead of fake numbers.

**Example** (illustrative data, not measured): λ=8/hour, mean service 30 min (μ=2), c=5 → a=4, ρ=0.8, Pw≈55.41%, Wq≈16.62 min. Three presets (call center / government service window / clinic triage) are labelled as sample data; enter your own inputs, export CSV/JSON/PNG, share via hash-encoded link, or import JSON to restore.

**Limits**: Assumes Poisson arrivals, exponential service, infinite queue, no abandonment or priorities, identical servers, FCFS, steady state. Split time-varying demand into periods; less-variable service means shorter real waits; results are very sensitive to λ as ρ→1. Simulation output is simulated, not measured.

**Source**: Erlang C is a classical queueing-theory result (A. K. Erlang, 1917; see Gross & Harris, *Fundamentals of Queueing Theory*, M/M/c chapter). Original implementation, MIT licence.
