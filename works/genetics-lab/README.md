# 遗传平衡与连锁诊断台 · Genetics Lab

单文件 Web 工具：Hardy–Weinberg 平衡检验、ABO 血型等位基因频率估计（Bernstein 法 + EM 迭代）、连锁不平衡（LD）、选择压力逐代模拟、CSV 多位点批量检验。全部计算在本机浏览器内完成，无外部依赖，不上传数据。页面预填的均为**示例数据**，改成真实计数后即按真实输入重算。

A single-file web tool: Hardy–Weinberg equilibrium test, ABO allele-frequency estimation (Bernstein's method + EM refinement), linkage disequilibrium (LD), deterministic selection simulation, and CSV batch HW testing. All computation runs locally in the browser with zero external dependencies. Pre-filled values are **example data**; replace them with real counts to recompute.

## 启动 / Getting started

直接用浏览器打开 `index.html` 即可（可离线、可分享单文件）。或起本地静态服务：

Open `index.html` in any modern browser (works offline), or serve it locally:

```bash
python3 -m http.server 8000   # 然后访问 http://localhost:8000/
```

打开后四个模块与 CSV 批量区会自动用示例数据计算一次，首屏即有结果；页面底部自检区显示断言通过数。

On load, every module auto-computes once with the example data, and the built-in self-check section reports how many assertions pass.

## 原理 / Principles

### 1. Hardy–Weinberg 平衡检验 / HW equilibrium test

基因计数法估计等位基因频率 `p = (2·AA + Aa) / 2N`，`q = 1 − p`；HW 期望计数为 `p²N / 2pqN / q²N`。拟合优度卡方 `χ² = Σ(O−E)²/E`，自由度 df = 1（3 类 − 1 − 估计的 1 个参数）。p 值由正则化上不完全伽马函数 `Q(df/2, χ²/2)` 计算（Lanczos log-Γ + 级数/连分式展开）。近交系数 `F = 1 − Ho/He`，Ho 为观测杂合度、He = 2pq 为期望杂合度；F > 0 表示杂合子不足，F < 0 表示杂合子过剩。任一期望计数 < 5 时页面给出卡方近似不可靠的警告。

Allele frequency by gene counting, `p = (2·AA + Aa) / 2N`; expected counts `p²N / 2pqN / q²N`; goodness-of-fit χ² with df = 1; p-value via the regularized upper incomplete gamma function `Q(df/2, χ²/2)` (Lanczos log-Γ, series/continued-fraction). Inbreeding coefficient `F = 1 − Ho/He`. A warning is shown when any expected count is < 5.

### 2. ABO 等位基因频率 / ABO allele frequencies

三等位基因 Iᴬ/Iᴮ/i（频率 p/q/r），表型掩盖基因型。Bernstein 初值：`r₀ = √(O/N)`，`p₀ = 1 − √((O+B)/N)`，`q₀ = 1 − √((O+A)/N)`；记 `D = 1 − (p+q+r)`，迭代校正 `p ← p(1+D/2)`，`q ← q(1+D/2)`，`r ← (r+D/2)(1+D/2)`（极端边界下截断负值并归一化）。随后以 Bernstein 结果为起点做 EM 最大似然迭代：把 A 型中的 IᴬIᴬ/Iᴬi、B 型中的 IᴮIᴮ/Iᴮi 作为隐变量，按当前频率计算期望等位基因计数并更新 p/q/r，收敛阈值 1e-10（最多 200 步）。页面完整显示两段迭代过程，并给出表型拟合优度 χ²（df = 1）。

Bernstein's initial estimates with iterative correction, then EM maximum-likelihood refinement treating the hidden genotypes within A/B phenotypes as latent variables (convergence 1e-10, max 200 steps). Both iteration traces and a phenotype goodness-of-fit χ² (df = 1) are displayed.

### 3. 连锁不平衡 / Linkage disequilibrium

输入已定相单倍型计数 AB/Ab/aB/ab：`D = f(AB) − pA·pB`；D′ 为 D 除以其符号方向上的理论极值（D > 0 时极值为 min(pA·qB, qA·pB)，D < 0 时为 −min(pA·pB, qA·qB)）；`r² = D² / (pA·qA·pB·qB)`；显著性 `χ² = N·r²`（N 为单倍型总数，df = 1）。另报告比值比 OR。任一位点单态时 D′/r² 无定义并明确提示。

`D = f(AB) − pA·pB`, D′ normalized by its sign-dependent maximum, `r² = D²/(pA·qA·pB·qB)`, significance `χ² = N·r²` (df = 1), plus the odds ratio. Monomorphic loci yield an explicit "undefined" warning.

### 4. 选择压力模拟 / Selection simulation

确定性递推：`w̄ = p²w₁₁ + 2pqw₁₂ + q²w₂₂`，`p′ = (p²w₁₁ + pqw₁₂) / w̄`。canvas 绘制逐代 p 曲线，附逐代数据表（p、q、w̄、Δp），可导出 CSV 与曲线 PNG。边界：p = 0 或 1 时已固定/丢失、无突变永不改变；适合度全相等时 p 恒定。页面同时判读平衡类型（杂合子优势的稳定内部平衡 p\* = (w₁₂−w₂₂)/(2w₁₂−w₁₁−w₂₂)、杂合子劣势的不稳定平衡、方向选择、中性）。

Deterministic recursion `p′ = (p²w₁₁ + pqw₁₂)/w̄` with a canvas trajectory plot, per-generation table, CSV/PNG export, and equilibrium classification (overdominance internal equilibrium `p* = (w₁₂−w₂₂)/(2w₁₂−w₁₁−w₂₂)`, underdominance, directional, neutral). p = 0/1 is absorbing; equal fitnesses keep p constant.

### 5. CSV 批量导入 / CSV batch import

每行 `位点名,AA,Aa,aa`，可带表头，支持逗号/分号/制表符，`#` 开头为注释。坏行（负数、非整数、列数不对、总数为 0）计数并逐行报错，不中断其余行。批量结果可导出 CSV/JSON；选择曲线可导出 PNG。

One locus per line (`locus,AA,Aa,aa`), optional header, comma/semicolon/tab delimiters, `#` comments. Bad rows are counted and reported without aborting the batch. Results export to CSV/JSON; the selection curve exports to PNG.

## 示例（可复现）/ Worked examples

| 模块 | 输入 | 结果 |
|---|---|---|
| HW | AA=30, Aa=50, aa=20 | p=0.55, q=0.45；期望 30.25/49.50/20.25；χ²=0.010203（df=1）；p 值=0.9195；F=−0.0101 |
| ABO 完全样例 | O=490, A=320, B=150, AB=40（N=1000） | p=0.2000, q=0.1000, r=0.7000；拟合 χ²≈0 |
| ABO 示例 | O=396, A=378, B=166, AB=60（N=1000） | Bernstein 初值 0.2503/0.1202/0.6293 → EM（3 步）p=0.2504, q=0.1202, r=0.6294；拟合 χ²=0.0010，p 值=0.9743 |
| LD | AB=40, Ab=10, aB=10, ab=40 | D=0.1500, D′=0.6000, r²=0.3600, χ²=36.00, p 值≈1.97×10⁻⁹, OR=16 |
| 选择 | p₀=0.2, w=(0.8, 1, 0.6) | p₁=0.2609, p₅=0.4705, p₃₀=0.6643，趋向平衡点 p\*=2/3≈0.6667 |

## 测试 / Testing

- 页面内置自检 12 项断言（已知样例、完全平衡、卡方临界值 χ²=3.8415→p=0.05、ABO 完全样例与迭代收敛、LD 样例与无连锁、选择一代值/边界/平衡点、错误输入、CSV 坏行），打开页面即运行，结果见自检区。
- 纯函数核心位于 `index.html` 的 `/*PURE_START*/ … /*PURE_END*/` 之间、无 DOM 依赖，可用 Node 抽取测试；浏览器中也可通过 `window.GeneticsLab` 调用（`hwCalc / aboEstimate / ldCalc / selectionSim / parseBatchCsv / runSelfChecks` 等）。
- 本轮实测记录见同目录 `test-notes.md`。

The page ships 12 self-check assertions that run on load. The pure-function core between the `PURE_START/PURE_END` markers has no DOM dependency and can be extracted for Node testing; in the browser it is exposed as `window.GeneticsLab`. See `test-notes.md` for the recorded test run.

## 限制与假设 / Limitations & assumptions

- HW 假设随机交配、种群足够大、无选择/迁移/突变/漂变；偏离平衡不能单独归因。期望计数 < 5 时卡方近似不可靠（页面警告），小样本应使用 HW 精确检验（本工具未实现）。
- ABO 估计假设表型判定无误且群体处于 HW 平衡；孟买型等稀有表型不在模型内。
- LD 输入须为已定相单倍型计数；D′ 在小样本/稀有等位基因时易高估，应结合 r² 与 p 值。
- 选择模拟为确定性模型，忽略漂变、突变、迁移；适合度为相对值。
- 示例数据与真实数据已在页面标注区分；本工具为教学/分析辅助，不替代专业统计软件与实验判定。

HW assumes random mating and no selection/migration/mutation/drift; the χ² approximation is unreliable with expected counts < 5 (exact HW test not implemented). ABO estimation assumes error-free phenotyping under HW equilibrium (rare phenotypes such as Bombay are out of scope). LD requires phased haplotype counts; D′ is upward-biased in small samples. Selection is deterministic (no drift/mutation/migration). Example vs. real data are labelled as such in the UI.

## 来源 / Sources

- Hardy, G. H. (1908). Mendelian proportions in a mixed population. *Science*, 28, 49–50.
- Weinberg, W. (1908). Über den Nachweis der Vererbung beim Menschen. *Jahreshefte des Vereins für vaterländische Naturkunde in Württemberg*, 64, 368–382.
- Bernstein, F. (1924). Ergebnisse einer biostatistischen zusammenfassenden Betrachtung über die erblichen Blutstrukturen des Menschen. *Klinische Wochenschrift*, 3, 1495–1497.
- Lewontin, R. C. (1964). The interaction of selection and linkage. I. General considerations; heterotic models. *Genetics*, 49, 49–67.（D′ 标准化）
- Hartl, D. L., & Clark, A. G. (2007). *Principles of Population Genetics* (4th ed.). Sinauer.
- Press, W. H., et al. *Numerical Recipes*（不完全伽马函数的级数/连分式算法）。

## 文件 / Files

- `index.html` — 单文件应用（内联 CSS/JS，无外部依赖）/ the single-file app
- `README.md` — 本说明 / this document
- `test-notes.md` — 本轮测试记录 / recorded test run
