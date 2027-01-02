# 三相交流与电机诊断台 · Three-Phase Lab

三相平衡负载与感应电机的交互式诊断工具：改线电压、线电流、功率因数、频率、极对数、转速、目标功率因数与接法（星形/三角形），即时算有功/无功/视在功率、相电压相电流、同步转速、转差率、轴转矩估算、无功补偿容量、补偿后电流与每相电容估算，附 Canvas 功率三角形、cosφ 扫描表、四档预设、JSON/CSV 导出、复制摘要、分享链接与 localStorage 保存。单文件、无外部依赖、默认浅色、手机优先。

An interactive diagnostic tool for balanced three-phase loads and induction motors: enter line voltage/current, power factor (lagging/leading), frequency, pole pairs, rotor speed, target power factor and connection (star/delta) to get active/reactive/apparent power, phase quantities, synchronous speed, slip, estimated shaft torque, reactive-compensation capacity, post-compensation current and per-phase capacitance estimate — with a Canvas power triangle, a cosφ sweep table, four presets, JSON/CSV export, copyable summary, shareable URL parameters and localStorage persistence. Single file, no dependencies, light theme by default, mobile-first.

## 原理 / Principles

- 视在功率 S = √3·U·I（VA）；有功 P = S·cosφ（W）；无功 Q = S·sinφ（var），滞后（感性）为正、超前（容性）为负；φ = acos(cosφ)。
- 星形 Y：相电压 Uph = U/√3，相电流 Iph = I；三角形 △：Uph = U，Iph = I/√3。
- 同步转速 ns = 60f/p（rpm）；转差率 s = (ns − n)/ns；n > ns 时 s < 0，为发电（回馈）状态。
- 轴转矩估算 T = P/(2πn/60)（N·m），以电功率近似，未计电机效率。
- 无功补偿（滞后且目标 pf > 当前 pf 时）：Qc = P·(tanφ1 − tanφ2)；补偿后线电流 I2 = P/(√3·U·cosφ2)。
- 每相电容估算（星形接法）：C = Qc/(3·2πf·Uph²)，单位 μF，Uph = U/√3。

## 示例 / Worked example（已知答案）

教材例 U=400 V、I=10 A、cosφ=0.85（滞后）、f=50 Hz、p=2、n=1440 rpm、目标 0.95、星形：

| 量 | 值 |
|---|---|
| P = √3·400·10·0.85 | 5888.97 W |
| S = √3·400·10 | 6928.20 VA |
| Q = √3·400·10·sin(acos 0.85) | 3649.66 var |
| 星形相电压 400/√3 | 230.94 V |
| 三角形相电流 10/√3 | 5.77 A |
| ns = 60·50/2 | 1500 rpm |
| s = (1500−1440)/1500 | 4.00 % |
| T = 5888.97/(2π·1440/60) | 39.05 N·m（电功率近似） |
| Qc（0.85→0.95） | 1714.05 var |
| I2 | 8.95 A（下降约 10.5 %） |
| 星形每相电容 | 约 34.1 μF |

预设另含：水泵电机 380 V/15 A/0.82（P≈8095.61 W）、三相平衡照明 400 V/5 A/0.98（P≈3394.82 W）、低功率因数工厂 400 V/100 A/0.70（P≈48497.42 W）。cosφ=1 时 Q=0、P=S。

## 限制 / Limitations

- 三相平衡、正弦稳态模型；忽略谐波与三相不平衡，不平衡时须逐相计算。
- 转矩未计电机效率与机械损耗，真实轴转矩更低。
- 补偿电容为估算口径；实际选型须按电压等级、谐波、投切方式与厂家规格，不代替电气设计。
- 预设为教材/典型量级数据，非真实设备实测。非法输入（U≤0、cosφ 超出 0.3–1、n≤0 等）明确报错不硬算；目标 pf ≤ 当前 pf、n > ns 分别给出无需补偿/发电状态提示。

## 来源 / Sources

三相功率、星形/三角形换算、同步转速与转差率、无功补偿公式均为电机学与电路理论的标准教材公式（如《电机学》《电路》通用三相电路章节）；本实现为自研原生代码，未复制第三方源码。示例数值为公式代入的解析结果，可用页面内自检与验证脚本复算。

Standard textbook formulas for three-phase power, star/delta conversion, synchronous speed, slip and reactive compensation; original implementation, no third-party code copied. Example values are analytic results reproducible via the in-page self-test and the verify script.

## 启动与测试 / Run & test

- 直接用浏览器打开 `index.html` 即可（无需服务器）；分享链接形如 `index.html?U=400&I=10&pf=0.85&leadLag=lag&f=50&p=2&n=1440&targetPf=0.95&conn=star`。
- 页面底部自检区自动运行 36 项已知答案断言并显示通过数。
- Node 验证：`node three-phase-verify.js`（与本目录同级的轮次目录内，≥60 项断言，含边界与错误输入），全部通过时退出码 0。
- Open `index.html` in any browser; the in-page self-test runs 36 known-answer assertions; `node three-phase-verify.js` runs 60+ assertions including boundary and invalid-input cases.
