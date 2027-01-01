# 径流洪峰诊断台 · Runoff Lab

纯本地单文件网页工具：用推理法（Rational Method）估算小汇水区的暴雨洪峰流量，
含 Kirpich 汇流时间、IDF 暴雨强度、敏感性分析、C 参考表、CSV 批量与
JSON/CSV/PNG 导出。无外部依赖、无网络请求，数据不上传。

A dependency-free, single-file web tool that estimates peak storm runoff for
small catchments with the Rational Method, including Kirpich time of
concentration, an IDF intensity curve, sensitivity analysis, a runoff-coefficient
reference table, CSV batch mode, and JSON/CSV/PNG export. All computation is local.

## 原理与公式 / Principle & formulas

- 洪峰流量 / Peak discharge：`Q = C · i · A / 3.6`
  （C 无量纲径流系数；`i` 降雨强度 mm/h；`A` 汇水面积 km²；`Q` 单位 m³/s。
  除以 3.6 是单位换算：1 mm/h × 1 km² = 1000 m³/h = 1/3.6 m³/s。
  C dimensionless; `i` in mm/h; `A` in km²; `Q` in m³/s. The 3.6 is a unit
  conversion: 1 mm/h over 1 km² equals 1/3.6 m³/s.）
- 汇流时间 / Time of concentration (Kirpich)：`tc = 0.0195 · L^0.77 · S^-0.385`
  （`L` 最长汇流路径，单位 m；`S` 平均坡度，单位 m/m；`tc` 单位 min。
  `L` in metres, `S` in m/m, `tc` in minutes.）
- IDF 暴雨强度 / IDF intensity：`i = a / (t + b)^n`
  （`t` 降雨历时，单位 min；`a、b、n` 须按当地暴雨强度公式与重现期取，
  页面预填值只是演示。`t` in minutes; `a, b, n` must come from the local
  IDF relation and chosen return period — the prefilled values are demo only.）
- 径流体积 / Runoff volume：`V ≈ Q · t`（恒定流量近似：假定全程以洪峰 Q 流出，
  真实过程线为涨落形，只作量级估算。Constant-flow approximation; the real
  hydrograph rises and falls, so this is an order-of-magnitude estimate.）
- 敏感性 / Sensitivity：C ±0.1 / ±0.2（越出 0–1 标不计算）、i +10%、A +10% 时的 Q
  与相对变化。Q under C ±0.1/±0.2 (out-of-range marked, not computed),
  i +10%, and A +10%.

两种降雨强度来源二选一：直接填 `i`，或用 IDF 公式由历时 `t` 算 `i`
（通常取 `t = tc`）。Two mutually exclusive intensity inputs: type `i`
directly, or derive it from the IDF curve at duration `t` (usually `t = tc`).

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
| C=0.8, i=100 mm/h, A=1 km² | Q ≈ 22.22 m³/s（22,222 L/s） |
| C=1, i=3.6 mm/h, A=1 km² | Q = 1.00 m³/s（单位换算自洽） |
| L=1000 m, S=0.01 | tc ≈ 23.44 min |
| a=2000, b=10, n=0.7, t=30 min | i ≈ 151.21 mm/h |
| C=0 | Q = 0 |
| Q=22.222 m³/s, t=60 min | V ≈ 80,000 m³（恒定近似） |
| C=0.9, i=50 mm/h, A=0.01 km²（1 ha） | Q = 0.125 m³/s |

CSV 批量格式 / Batch CSV format：每行 `名称,C,i,A`（也可只写 `C,i,A`），
可带表头 `name,C,i,A`；错误行逐行报错，其余行照常计算。
One catchment per line as `name,C,i,A` (or just `C,i,A`), optional header;
bad rows are reported per line without aborting the batch.

## 测试 / Tests

页面内自检区打开即自动运行 34 项已知答案断言（含边界与错误输入：
C>1、C<0、A≤0、i<0、非数字、S=0、IDF 参数非法、敏感性越界、CSV 坏行等），
显示通过数。核心纯函数位于 `index.html` 的 `/*CORE_START*/ … /*CORE_END*/`
之间，可抽取到 Node 运行同一套自检：

The in-page self-test runs 34 known-answer assertions on load (including
boundary and invalid-input cases). The pure core between `/*CORE_START*/` and
`/*CORE_END*/` can be extracted and run under Node:

```bash
node -e "const fs=require('fs');const h=fs.readFileSync('index.html','utf8');\
eval(h.split('/*CORE_START*/')[1].split('/*CORE_END*/')[0]);\
const t=RunoffLab.selfTests();console.log(t.filter(x=>x.pass).length+'/'+t.length)"
```

## 限制 / Limitations

- 推理法适用于**小汇水区**（通常 < 约 2–5 km² 量级，各地规范口径不同）；
  假设降雨全区均匀、历时 ≥ tc（全区同时产流）。面积超限或 t < tc 时页面会醒目警告。
  The Rational Method suits **small catchments** (roughly < 2–5 km², code-dependent)
  under uniform rainfall lasting at least tc; the page warns when A is large or t < tc.
- **C 是经验系数**，须按地表、土壤、前期含水量与当地规范取值；页面 C 参考表
  （屋面/沥青路面/草地/林地等）只是通用水文教材量级的经验范围，
  不是任何具体规范条文。C is empirical; the reference table gives generic
  textbook-magnitude ranges, not code clauses.
- IDF 的 a、b、n 必须来自当地暴雨强度公式；预填值非官方参数。
  IDF coefficients must come from the local IDF relation; defaults are demo values.
- 体积 V 为恒定流量近似；不含管网/河道调蓄、入渗时变、雨型不均匀、雪融等。
  Volume uses a constant-flow approximation; no routing, time-varying
  infiltration, non-uniform hyetograph, or snowmelt.
- 本工具为方案估算与教学演示，**不替代当地暴雨强度公式、排水/防洪设计规范
  与专业审查**。For planning estimates and teaching only; not a substitute for
  local IDF data, drainage/flood design codes, or professional review.

## 来源 / Sources

- 推理法（Rational Method）：19 世纪末起用于小汇水区排水估算的经典方法，
  形式 Q = C·i·A（单位换算后为 /3.6）。Classic small-catchment method dating
  to the late 19th century.
- Kirpich 汇流时间公式 tc = 0.0195·L^0.77·S^-0.385（L 单位 m、tc 单位 min
  的常用形式）。Common metric form of the Kirpich time-of-concentration equation.
- IDF 形式 i = a/(t+b)ⁿ 为暴雨强度公式的通用函数形式，参数按地区率定。
  Generic IDF functional form; coefficients are region-specific.
- C 参考范围为通用水文/排水教材常见量级（经验参考，非规范条文）。
  C ranges are generic textbook magnitudes, not code values.

许可 / License：MIT（自研实现 / original implementation）。
