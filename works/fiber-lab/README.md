# 光纤链路预算与色散诊断台 · Fiber Link Budget & Dispersion Lab

单页独立作品（`index.html`，无构建、无后端）：一条光纤链路同时过三关——功率预算、
色散展宽、上升时间预算——改任一参数三关联动重算，并给出最大可达距离与瓶颈比特率的解析反解。

A single-page, dependency-free tool that checks an optical fiber link against three
budgets at once — received-power margin, chromatic-dispersion broadening, and
rise-time (RSS) — with closed-form inverses for maximum reach and maximum bit rate.

## 原理 / Principles

### ① 功率预算 Power budget

- 光纤损耗 `fiberLoss = α · L`（dB）；固定损耗 `fixed = connN·connLoss + spliceN·spliceLoss`。
- 总损耗 `totalLoss = fiberLoss + fixed`；含裕量总需求 `totalWithMargin = totalLoss + marginReq`。
- 可用预算 `budget = tx − sens`；接收功率 `rxPower = tx − totalLoss`（dBm）。
- 剩余裕量 `remainingMargin = rxPower − sens − marginReq`，`≥ 0` 通过，不足时报差额 `−remainingMargin`。
- 最大可达距离由剩余裕量 = 0 反解：`Lmax = (tx − sens − fixed − marginReq) / α`。
  - 分子 `< 0`：固定损耗与裕量已超过总预算，即使长度为 0 也不通过 → 报**无解**（`null`）。
  - `α = 0` 且分子 `≥ 0`：功率不限制距离 → `∞`（色散等其他因素仍限制）。
  - 分子恰为 0：`Lmax = 0`，仅 0 km 勉强通过。

### ② 色散展宽 Dispersion broadening

- 展宽 `Δτ = |D| · Δλ · L`（ps），D 为色散系数 ps/(nm·km)，Δλ 为光源谱宽 nm。
- 比特周期 `T = 1000 / B`（ps，B 单位 Gbps）；占比 `ratio = Δτ / T`。
- 工程准则 `Δτ ≤ 0.3·T`（色散代价可接受的经验门限）；反解最大比特率 `Bmax ≈ 300 / Δτ`（Gbps，Δτ 单位 ps；Δτ = 0 时为 ∞）。

### ③ 上升时间预算 Rise-time budget

- 光纤上升时间近似 `t_fiber ≈ Δτ`（换算为 ns）——量级估算，系数随脉冲形状与展宽定义（RMS/FWHM）变化。
- 总上升时间按平方和开根（RSS）：`t_sys = √(t_tx² + t_fiber² + t_rx²)`。
- NRZ 准则 `t_sys ≤ 0.7 / B`（ns，B 单位 Gbps）；反解 `Bmax ≈ 0.7 / t_sys`（t_sys = 0 时为 ∞）。
- 综合瓶颈比特率 = 色散与上升时间两项上限的较小者。

可视化：损耗构成条（光纤/连接器/熔接/裕量相对可用预算归一化）、接收功率–距离曲线
（灵敏度线、灵敏度+裕量线、当前距离点、最大可达距离竖线）、0–150 km 十二档距离扫描表。
另有三档预设（城域/长距/接入）、JSON/CSV 导出、复制摘要、分享链接 URL 参数回填、localStorage 保存。

## 示例 / Worked example（页面默认值 = 自检已知答案）

输入：发射 0 dBm、灵敏度 −28 dBm、L = 40 km、α = 0.2 dB/km、连接器 4×0.5 dB、
熔接 10×0.1 dB、裕量要求 3 dB、D = 17 ps/(nm·km)、Δλ = 0.1 nm、B = 10 Gbps、
t_tx = 0.03 ns、t_rx = 0.04 ns。

| 量 | 计算 | 结果 | 判定 |
| --- | --- | --- | --- |
| 光纤损耗 | 40 × 0.2 | 8 dB | — |
| 固定损耗 | 4×0.5 + 10×0.1 | 3 dB | — |
| 总损耗 / 含裕量 | 8 + 3 / +3 | 11 dB / 14 dB | — |
| 接收功率 | 0 − 11 | −11 dBm | — |
| 剩余裕量 | −11 − (−28) − 3 | 14 dB | ✓ 通过 |
| 最大可达距离 | (28 − 2 − 1 − 3) / 0.2 | 110 km | — |
| 色散展宽 | 17 × 0.1 × 40 | 68 ps | — |
| 占比特周期 | 68 / (1000/10) | 68% | ✗ 超 30% 准则 |
| 色散最大比特率 | 300 / 68 | ≈ 4.41 Gbps | 瓶颈 |
| 总上升时间 | √(0.03² + 0.068² + 0.04²) | ≈ 0.0844 ns | ✗ 超 0.07 ns 限值 |
| RSS 已知值（光纤项为 0） | √(0.03² + 0.04²) | 0.05 ns → 上限 14 Gbps | — |

结论：这条 40 km 链路功率裕量充足（14 dB），但 10 Gbps 下色散与上升时间双双超标；
降到约 4.4 Gbps 以下、换窄谱宽光源、缩短距离或做色散补偿才通——这正是三关联动要暴露的取舍。

## 限制 / Limitations（诚实标注）

- **估算模型**：功率侧只含光纤衰减、连接器、熔接与安全裕量，不含分光器/WDM 插损、
  弯曲损耗、老化与温度漂移的逐项建模（可并入裕量或连接器项近似）。
- 连接器（默认 0.5 dB）与熔接（默认 0.1 dB）单损为**典型预留值，须实测**
  （OTDR / 光功率计），实际值随端面清洁度、熔接质量差异很大。
- 色散侧只算色度色散一阶展宽 `|D|·Δλ·L`，**不含偏振模色散（PMD）的统计分布、
  非线性效应（SPM/XPM/FWM）、光源啁啾与色散补偿器件**的传递函数。
- 0.3 周期与 0.7/比特率是工程经验准则，不是误码率（BER）的严格保证；
  光纤上升时间 `t ≈ Δτ` 为量级近似。
- 最终开通验收应以光功率计、OTDR 与误码仪实测为准。

## 来源 / Sources

- 功率预算与上升时间预算的经典工程方法见 Gerd Keiser《Optical Fiber Communications》
  （链路功率预算、上升时间预算章节）；色散展宽 `Δτ = D·Δλ·L` 与 0.3 周期准则为
  光纤通信工程常用估算口径。
- 典型参数量级：G.652 光纤 1550 nm 衰减约 0.2 dB/km、色散约 17 ps/(nm·km)，
  1310 nm 衰减约 0.35 dB/km、色散接近 0（ITU-T G.652 建议书给出的典型范围，
  具体光纤以厂商规格书为准）。
- 本实现为自研纯函数核心（`index.html` 内 `CORE_START…CORE_END` 段），未复制第三方代码。

## 测试 / Tests

- 页面内已知答案自检 **23 项**（加载自动运行）：默认参数全部已知值、110 km 处裕量恰为 0、
  4.41 Gbps 处占比恰为 30%、RSS 已知值、长度 0、固定损耗超预算无解、α = 0 距离不限、
  负 D 取绝对值、400 Gbps 极高比特率、扫描表单调性、非法输入拦截。
- 独立复核脚本（同轮暂存目录 `fiber-verify.js`）：从 `index.html` 抽取核心段，
  以手算已知答案断言 **63 项**，`node fiber-verify.js` 全部通过（exit 0）。
- 输入校验：空值（NaN）、负长度/衰减/损耗/裕量/谱宽/上升时间、比特率 ≤ 0、
  连接器/熔接非整数均在计算前拦截并报错，不产生 NaN 结果。
- 移动端：默认浅色、触控目标 ≥ 44 px（按钮/输入 48 px）、320 px 宽度无横向溢出
  （网格 `minmax(min(150px,100%),1fr)`、表格横向滚动容器）——为布局设计值，
  本轮未做真机验证。

## 运行 / Run

直接用浏览器打开 `index.html`（或部署到任意静态托管的子目录直达），无需构建。
分享链接以 URL 参数编码全部 14 项输入，打开即回填；输入自动存 localStorage。

MIT（自研实现）。
