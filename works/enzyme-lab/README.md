# 酶动力学诊断台 · Enzyme Kinetics Lab

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/enzyme-lab/

## 中文

### 原理与公式
- Michaelis–Menten 稳态速率：`v = Vmax·S/(Km+S)`。S=Km 时 v=Vmax/2；饱和度为 v/Vmax。
- 催化效率常用 `kcat/Km` 表征；本页无酶浓度输入，不伪造 kcat，`Vmax/Km` 仅作同酶量相对效率参考。
- 抑制模型（I 抑制剂浓度，Ki 抑制常数，α=1+I/Ki）：
  - 竞争性：Km′=Km·α，Vmax 不变；
  - 非竞争性：Vmax′=Vmax/α，Km 不变；
  - 反竞争性：Vmax′=Vmax/α 且 Km′=Km/α。
- 数据拟合：Levenberg–Marquardt 阻尼 Gauss–Newton 非线性最小二乘迭代拟合 Vmax/Km，输出 RMSE、R² 与逐点残差；同时计算 Lineweaver–Burk 双倒数（1/v 对 1/S）线性回归参数作对比。双倒数会放大低 S / 低 v 点的权重，参数易偏，报告优先用非线性拟合。
- 内置拟合数据为**示例数据**：由真值 Vmax=100、Km=2 加固定乘性确定性噪声生成，仅供演示，请替换为自己的实验数据。

### 启动
单文件、零外部依赖：直接用浏览器打开 `index.html`，或部署到任意静态托管后访问 `works/enzyme-lab/`。支持 URL 参数分享（`?vmax=&km=&s=&i=&ki=&type=`）、localStorage 保存/恢复、导出 JSON/CSV/PNG、复制摘要。

### 测试
页面内自检（`#selfSummary`）含 30+ 条已知答案断言：速率、三种抑制、校验、CSV 坏行、无噪声拟合还原 Vmax≈100/Km≈2、双倒数精确值、扫描与单调性。核心函数位于 `/*CORE_START*/…/*CORE_END*/`，可抽出在 Node 中运行。

### 示例
Vmax=100、Km=2：S=2 → v=50；S=18 → v=90；S=2/9 → v=10。I=Ki 时竞争性 Km′=4，S=2 → v≈33.333；非竞争性 Vmax′=50，S=2 → v=25；反竞争性 Vmax′=50、Km′=1，S=2 → v≈33.333。

### 限制
稳态近似、单底物、理想抑制模型；拟合依赖 S 是否跨 Km 两侧与噪声结构。单位由输入决定（Vmax 与 v 同单位，Km/S/I/Ki 同浓度单位）。不替代实验设计与统计审查。真机与 WebKit 未验证（见测试记录）。

### 来源
Michaelis & Menten (1913) 酶动力学模型与经典抑制动力学教材公式；实现为自研原生 HTML/CSS/JavaScript，无第三方代码与数据。

## English

### Principles & formulas
- Michaelis–Menten steady-state rate: `v = Vmax·S/(Km+S)`; at S=Km, v=Vmax/2; saturation is v/Vmax.
- Catalytic efficiency is usually `kcat/Km`; without enzyme concentration this page does not fabricate kcat — `Vmax/Km` is only a relative reference at equal enzyme amount.
- Inhibition (α=1+I/Ki): competitive Km′=Km·α; noncompetitive Vmax′=Vmax/α; uncompetitive both divided by α.
- Fitting: Levenberg–Marquardt damped Gauss–Newton nonlinear least squares for Vmax/Km with RMSE, R² and per-point residuals, compared against Lineweaver–Burk double-reciprocal linear regression, whose weighting over-emphasizes low-S/low-v points. Prefer the nonlinear fit for reporting.
- Built-in fit data is **example data** generated from truth Vmax=100, Km=2 with fixed multiplicative deterministic noise; replace it with your own measurements.

### Run
Single file, zero dependencies: open `index.html` in a browser or serve statically at `works/enzyme-lab/`. URL-parameter sharing, localStorage save/restore, JSON/CSV/PNG export and copy-summary are supported.

### Tests
In-page self-check (`#selfSummary`) with 30+ known-answer assertions covering rates, all three inhibition types, validation, CSV bad rows, noiseless fit recovery (Vmax≈100, Km≈2), exact double-reciprocal values, scan and monotonicity. Core code sits between `/*CORE_START*/…/*CORE_END*/` and runs in Node.

### Example
Vmax=100, Km=2: S=2 → v=50; S=18 → v=90; S=2/9 → v=10. At I=Ki: competitive Km′=4, v≈33.333 at S=2; noncompetitive Vmax′=50, v=25; uncompetitive Vmax′=50, Km′=1, v≈33.333.

### Limits
Steady-state, single-substrate, ideal inhibition models; fit quality depends on S spanning Km and on noise structure. Units are user-defined. Not a substitute for experimental design or statistical review. Real devices and WebKit are unverified (see test notes).

### Sources
Michaelis & Menten (1913) and standard inhibition-kinetics textbook formulas; original native HTML/CSS/JavaScript implementation, no third-party code or data.
