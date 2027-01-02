# 热力循环诊断台 · Thermodynamic Cycle Lab

单页独立作品（`index.html`，无构建、无后端）：卡诺、奥托（汽油机）、狄塞尔（柴油机）、
布雷顿（燃气轮机）四种理想气体循环同台计算——热效率、各状态点 T/P/V、净功与放热量、
P-V 图、数值积分与解析净功交叉验证、同温限卡诺上限第二定律检查、制冷/热泵 COP、参数扫描表。

A single-page, dependency-free tool for the four classic air-standard cycles — Carnot,
Otto, Diesel and Brayton — with state points, a P–V diagram, numerical ∮P dV
cross-checking of the analytic work, a second-law (Carnot-limit) check, refrigerator /
heat-pump COP, and parameter scans.

体验链接 / Live: https://jk1186439-dotcom.github.io/minilab-web/works/cycle-lab/

## 口径 / Conventions

- 1 mol 理想气体，R = 8.314 J/(mol·K)，定比热：C_v = R/(γ−1)，C_p = γR/(γ−1)。
- V 单位 L/mol、P 单位 kPa（kPa·L = J），热量与功单位 J/mol。
- 1 mol ideal gas, constant specific heats; V in L/mol, P in kPa, heat/work in J/mol.

## 原理 / Principles

### ① 四种循环效率 Efficiencies

- 卡诺 Carnot：η = 1 − Tc/Th（两等温 + 两绝热；r 为等温膨胀比，只影响 Qh = R·Th·ln r，不影响 η）。
- 奥托 Otto：η = 1 − r^(1−γ)（绝热压缩 → 定容加热 Qh → 绝热膨胀 → 定容放热）。
- 狄塞尔 Diesel：η = 1 − r^(1−γ)·(rc^γ − 1)/(γ(rc − 1))，rc = V3/V2 为截止比
  （绝热压缩 → 定压加热 → 绝热膨胀 → 定容放热，Qh = C_p(T3 − T2)）。
- 布雷顿 Brayton：η = 1 − rp^((1−γ)/γ)，rp 为压比
  （绝热压缩 → 定压加热 Qh → 绝热膨胀 → 定压放热）。

状态点由绝热关系 T2/T1 = r^(γ−1)（或压比的 (γ−1)/γ 次幂）、理想气体方程 PV = RT
与各段过程约束（定容/定压/等温）逐点求出，页面列表给出 T/P/V。

### ② 双路净功交叉验证 Cross-check

- 解析：W = Qh − Ql。
- 数值：每段按过程方程（等温 P∝1/V、绝热 P∝V^(−γ)、定容竖线、定压横线）采样 400 点，
  对闭合曲线梯形积分 ∮P dV。页面显示两者相对偏差（典型 < 0.001%）。

### ③ 第二定律检查 Second-law check

本循环 η 不得超过同温限（状态点 T_min–T_max）卡诺效率 1 − T_min/T_max；
超过即报错提示参数不一致。核心函数 `checkSecondLaw(eta, Th, Tc)` 独立可测。

### ④ 制冷 / 热泵 COP

COP_R = Tc/(Th − Tc)，COP_HP = Th/(Th − Tc)，恒有 COP_HP = COP_R + 1（逐次验算显示）。

另有参数扫描表（奥托/狄塞尔 r = 4–20、布雷顿压比、卡诺 Th，当前档高亮）、四档预设
（卡诺教材例、汽油机 r=10、柴油机 r=18·rc=2、燃气轮机压比 16）、JSON/CSV 导出、
复制摘要、分享链接 URL 参数回填、localStorage 保存。

## 示例 / Worked example（页面默认值 = 自检已知答案）

奥托：T1 = 300 K、P1 = 100 kPa、r = 8、γ = 1.4、Qh = 20000 J/mol。

| 量 | 计算 | 结果 |
| --- | --- | --- |
| V1 | RT1/P1 | 24.942 L |
| T2 | 300·8^0.4 | ≈ 689.22 K |
| P2 | 100·8^1.4 | ≈ 1837.92 kPa |
| T3 | T2 + Qh/C_v（C_v = 20.785） | ≈ 1651.45 K |
| T4 | T3/8^0.4 | ≈ 718.84 K |
| Ql | C_v(T4 − T1) | ≈ 8705.51 J/mol |
| W | Qh − Ql | ≈ 11294.49 J/mol |
| η | 1 − 8^(−0.4) | ≈ 56.47% |
| 同温限卡诺上限 | 1 − 300/1651.45 | ≈ 81.83% |

其他已知答案：卡诺 600/300 K → η = 50%，Qh = R·600·ln8 ≈ 10373.09 J/mol（r = 8）；
狄塞尔 r = 18、rc = 2 → η ≈ 63.16%，Qh ≈ 27740.12 J/mol，W ≈ 17520.04 J/mol；
布雷顿压比 8 → η ≈ 44.80%，压比 16 → η ≈ 54.71%；
COP（Tc = 300 K、Th = 600 K）→ COP_R = 1、COP_HP = 2；
COP（260/300 K）→ 6.5 与 7.5。期望值均经独立复算后写死，容差在自检表中明示。

## 限制 / Limitations（诚实标注）

- **理想模型，非实测**：理想气体、定比热、可逆过程（空气标准循环）。
- 不含摩擦与泵气损失、比热随温度变化（γ 实际随温度下降，高温燃气约 1.3）、
  有限燃烧速率与传热损失、进排气节流、爆震对汽油机压缩比的限制、
  燃气轮机压气机/涡轮等熵效率（常 0.8–0.9）与回热。
- 真实整机热效率显著更低（汽油机常约 25–40%，柴油机约 35–45%）。
- 卡诺循环等温过程功率密度极低，工程上不可直接实现，只作上限标尺。
- γ 支持范围 1.2–1.67（室温空气约 1.4，单原子气体约 1.67）。

## 来源 / Sources

- 空气标准循环（Otto/Diesel/Brayton 效率公式、绝热关系）为工程热力学经典教材内容，
  如 Cengel & Boles《Thermodynamics: An Engineering Approach》气体动力循环章节；
  卡诺效率与 COP 上限为热力学第二定律标准结论。
- 本实现为自研纯函数核心（`index.html` 内 `CORE_START…CORE_END` 段），未复制第三方代码。

## 测试 / Tests

- 页面内已知答案自检 **36 项**（加载自动运行）：四循环效率已知值、状态点 T/P/V、
  Qh/Ql/W、数值积分偏差 < 0.1%、第二定律拦截、COP 恒等式、扫描单调性、非法参数拦截。
- 独立复核脚本（同轮暂存目录 `cycle-verify.js`）：从 `index.html` 抽取核心段，
  以独立复算的已知答案断言 **75 项**，`node cycle-verify.js` 全部通过（exit 0）。
- 输入校验：Tc ≥ Th、r ≤ 1、γ ≤ 1 或超出 1.2–1.67、狄塞尔 rc ≥ r、布雷顿 rp ≤ 1、
  Qh ≤ 0、T1/P1 ≤ 0、空值（NaN）均在计算前拦截并报错，不产生 NaN 结果。
- 移动端：默认浅色、触控目标 ≥ 44 px（按钮/输入 48 px）、输入字号 16 px 防缩放、
  320 px 宽度无横向溢出（网格 `minmax(min(150px,100%),1fr)`、表格横向滚动容器）
  ——为布局设计值，本轮未做真机/WebKit 验证。

## 运行 / Run

直接用浏览器打开 `index.html`（或部署到任意静态托管的子目录直达），无需构建。
分享链接以 URL 参数编码循环类型与全部 9 项输入，打开即回填；输入自动存 localStorage。

MIT（自研实现）。
