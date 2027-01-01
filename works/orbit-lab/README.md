# 霍曼转移与轨道诊断台 · Orbit Lab

纯本地霍曼转移计算工具（单文件 `index.html`，无外部依赖、无网络请求）。输入出发与目标两条圆轨道的半径（距中心天体质心）和中心天体，算清转移椭圆半长轴、两次脉冲 Δv、转移时间、两端圆轨道速度、相位角与会合周期，并画出两圆轨道 + 转移椭圆示意图；支持 CSV 批量比较与 JSON / CSV / PNG 导出。

- 在线体验（发布后直达）：https://jk1186439-dotcom.github.io/minilab-web/works/orbit-lab/
- 状态：暂存开发版，尚未发布。预设数值（ISS / GEO / 地球 / 火星轨道半径）为公开常用取值，页面已标注。
- ⚠️ 理想模型：**二体、共面圆轨道、两次脉冲（瞬时）变轨**。不含轨道平面变化、大气阻力、第三天体摄动、有限推力损失与导航误差，**不能直接当真实任务的飞行计划**。

## 功能

- **预设与自定义**：ISS → GEO（地球中心，r₁ = 6,771 km → r₂ = 42,164 km）、地球轨道 → 火星轨道（太阳中心，1 AU → 227,939,366 km ≈ 1.524 AU）、自定义。中心天体可选地球（μ = 398,600 km³/s²）、太阳（μ = 1.32712440018×10¹¹ km³/s²）或自定义 μ。地球中心时提示离地高度（地球半径取 6,371 km），太阳中心时提示 AU。
- **核心结果**：总 Δv、Δv₁ / Δv₂（带加速 / 减速方向与 m/s 换算）、转移时间、半长轴 a、偏心率 e、两端圆轨道速度与转移轨道两端速度、两轨道周期、相位角 φ、会合周期，逐项表格 + 一句话判读（出发时目标应领先 / 落后多少度、窗口多久重复）。
- **轨道示意图**：Canvas 按真实比例（线性尺度）绘制出发圆、目标圆、转移半椭圆、出发 / 到达点与出发时刻目标应所在位置（相位角方向）。
- **向内转移**：r₂ < r₁ 时两次脉冲均为减速，相位角归一化到 −180°~180°（如 GEO → ISS 相位角 ≈ 23.55°）。
- **CSV 批量**：每行 `名称,r1,r2` 或 `名称,r1,r2,mu`（μ 可省略，用当前中心天体的 μ；也可只写 `r1,r2`），可带表头，分隔符支持逗号 / 中文逗号 / 分号 / Tab，逐行报错（行号 + 原因 + 原文），错误行跳过、其余照常计算；结果表每行可「载入」回主计算区细看。
- **导出**：JSON（当前方案 + 批量结果）、CSV 明细（带 BOM）、PNG 报告卡（Canvas 960×640，含轨道示意图）。
- **本机保存**：全部输入存 `localStorage` 键 `ml_orbit_lab_v1`，刷新恢复并重算。数据不上传。
- **错误处理**：r ≤ 0、μ ≤ 0、非数字、空输入、CSV 超 1 MB 均中文报错且不产生 NaN；输入有误时保留上次有效结果并标注；r₁ = r₂ 时明确提示无需转移、总 Δv = 0。

## 原理公式

```
转移椭圆半长轴 a = (r₁ + r₂) / 2，偏心率 e = |r₂ − r₁| / (r₁ + r₂)
圆轨道速度 v_c(r) = √(μ / r)
转移轨道在 r₁ 处速度 v_t1 = √(μ·(2/r₁ − 1/a))，Δv₁ = |v_t1 − v_c(r₁)|
转移轨道在 r₂ 处速度 v_t2 = √(μ·(2/r₂ − 1/a))，Δv₂ = |v_c(r₂) − v_t2|
转移时间 t = π·√(a³/μ)（半个椭圆周期）
相位角 φ = 180° − ω₂·t（ω₂ = √(μ/r₂³)，归一化到 −180°~180°）
会合周期 T_syn = 1 / |1/T₁ − 1/T₂|，T = 2π·√(r³/μ)
```

- **相位角**：转移飞半圈（180°）期间目标在自己的轨道上走 ω₂·t，所以出发时刻目标必须领先出发点 φ 度，到达时两者在对面相遇；φ 为负表示目标应落后。窗口错过要等一个会合周期才重复同一几何关系（地火约 780 天，即约 26 个月一次的火星窗口）。
- **半径口径**：r 是距中心天体质心的距离，不是离地高度。ISS 约 400 km 高度对应 r ≈ 6,771 km；GEO 离地约 35,786 km 对应 r = 42,164 km。

## 启动 / 测试

- 启动：浏览器直接打开 `index.html` 即可（`file://` 或任意静态服务器）。默认浅色、手机优先（320px 无横向溢出设计，见 test-notes），触控目标 ≥44px，支持 `prefers-reduced-motion`。
- 页面自检：打开页面自动运行 31 条已知答案断言（页面底部「页面自检」），也可点「重新运行自检」；纯函数同时挂在 `window.OrbitLab`（`hohmann` / `parseBatch` / `formatDuration` 等）。
- Node 独立验证：核心纯函数位于 `index.html` 的 `/*CORE_START*/ … /*CORE_END*/` 之间、无 DOM 依赖，可抽取后在 Node 中运行同一套断言。方法与结果见 `../orbit-test-notes.md`。

## 示例（已知答案，Node 独立验算）

地球轨道 → 火星轨道（太阳中心，r₁ = 149,597,870.7 km，r₂ = 227,939,366 km）：

- Δv₁ = **2.945 km/s**（加速进入转移椭圆），Δv₂ = **2.649 km/s**（到达加速圆化），总 Δv = **5.594 km/s**。
- 转移时间 **258.87 天**，半长轴 188,768,618 km，偏心率 0.2075。
- 地球圆轨道速度 29.785 km/s，火星圆轨道速度 24.129 km/s。
- 相位角 **44.34°**（出发时火星应领先地球 44.34°），会合周期 **779.95 天**。

ISS → GEO（地球中心，r₁ = 6,771 km，r₂ = 42,164 km）：

- Δv₁ = **2.399 km/s**，Δv₂ = **1.457 km/s**，总 Δv = **3.857 km/s**。
- 转移时间 **5.29 小时**，半长轴 24,467.5 km，偏心率 0.7233，相位角 **100.43°**。

## 限制

- 理想二体共面圆轨道脉冲模型：不含平面变化（倾角改变通常很费 Δv，真实 GEO 任务常把平面变化与圆化合并）、大气阻力、摄动、有限推力与导航误差；行星际转移还涉及出发 / 到达天体的引力影响（拼接圆锥曲线），本工具只算日心段。
- 半径与 μ 的输入质量决定结果质量；预设半径为常用近似取值（ISS 高度随时间变化、火星轨道为椭圆，本工具按圆轨道半径近似）。
- CSV 上限 1 MB；真机 / WebKit 未验证（见 test-notes）。

## 数据来源

公式：经典霍曼转移（Hohmann, 1925）二体轨道力学。常数：地球 μ = 398,600 km³/s²、太阳 μ = 1.32712440018×10¹¹ km³/s²、1 AU = 149,597,870.7 km、火星轨道半径 227,939,366 km、GEO 半径 42,164 km（公开常用天文 / 航天常数）。无外部数据、无网络请求。

---

# Orbit Lab (English)

A fully local Hohmann-transfer calculator in a single `index.html` (no dependencies, no network requests). Enter the radii of two circular orbits (from the central body's centre of mass) and the central body, and get the transfer ellipse semi-major axis, both impulse Δv values, transfer time, circular speeds at both ends, phase angle and synodic period, with an orbit diagram, CSV batch comparison and JSON / CSV / PNG export.

- Live demo (once published): https://jk1186439-dotcom.github.io/minilab-web/works/orbit-lab/
- Status: staged development build, not yet published. Preset radii (ISS / GEO / Earth / Mars) are common published values, labelled in the UI.
- ⚠️ Idealised model: **two-body, coplanar circular orbits, two impulsive burns**. No plane change, atmospheric drag, third-body perturbation, finite-burn loss or navigation error — **not a flight plan for a real mission**.

## Features

- **Presets and custom**: ISS → GEO (Earth-centred, r₁ = 6,771 km → r₂ = 42,164 km), Earth orbit → Mars orbit (Sun-centred, 1 AU → 227,939,366 km ≈ 1.524 AU), or custom. Central body: Earth (μ = 398,600 km³/s²), Sun (μ = 1.32712440018×10¹¹ km³/s²) or custom μ. Altitude hints for Earth-centred, AU hints for Sun-centred.
- **Core results**: total Δv, Δv₁ / Δv₂ (with accelerate / decelerate direction and m/s), transfer time, semi-major axis a, eccentricity e, circular and transfer speeds at both ends, both orbital periods, phase angle φ, synodic period — itemised table plus a one-line readout (how far ahead/behind the target must be at departure, how often the window repeats).
- **Orbit diagram**: Canvas drawing at true linear scale — departure circle, target circle, transfer half-ellipse, departure/arrival points and where the target must be at departure (phase-angle direction).
- **Inward transfers**: r₂ < r₁ gives two decelerating burns; phase angle normalised to −180°…180° (GEO → ISS ≈ 23.55°).
- **CSV batch**: one `name,r1,r2` or `name,r1,r2,mu` per line (μ optional, defaults to the current central body; bare `r1,r2` also works), optional header, comma / full-width comma / semicolon / tab separators, per-line errors with line number and reason — bad lines are skipped, the rest still compute; each result row can be loaded back into the main calculator.
- **Export**: JSON (current plan + batch), detail CSV (with BOM), 960×640 PNG report card with orbit diagram.
- **Persistence**: all inputs in `localStorage` under `ml_orbit_lab_v1`, restored on reload. Nothing is uploaded.
- **Error handling**: r ≤ 0, μ ≤ 0, non-numeric or empty input, CSV over 1 MB — all reported in Chinese, never NaN; previous valid results are kept and labelled while input is invalid; r₁ = r₂ explicitly reports "no transfer needed, Δv = 0".

## Formulas

```
Semi-major axis a = (r₁ + r₂) / 2, eccentricity e = |r₂ − r₁| / (r₁ + r₂)
Circular speed v_c(r) = √(μ / r)
Transfer speed at r₁: v_t1 = √(μ·(2/r₁ − 1/a)), Δv₁ = |v_t1 − v_c(r₁)|
Transfer speed at r₂: v_t2 = √(μ·(2/r₂ − 1/a)), Δv₂ = |v_c(r₂) − v_t2|
Transfer time t = π·√(a³/μ)  (half the ellipse period)
Phase angle φ = 180° − ω₂·t  (ω₂ = √(μ/r₂³), normalised to −180°…180°)
Synodic period T_syn = 1 / |1/T₁ − 1/T₂|, T = 2π·√(r³/μ)
```

- **Phase angle**: during the half-revolution transfer the target advances ω₂·t on its own orbit, so at departure it must lead the departure point by φ for the two to meet opposite. Negative φ means the target must trail. Miss the window and the geometry repeats after one synodic period (Earth–Mars ≈ 780 days, the ~26-month Mars window).
- **Radius convention**: r is measured from the central body's centre of mass, not altitude. ISS at ~400 km altitude ⇒ r ≈ 6,771 km; GEO at ~35,786 km altitude ⇒ r = 42,164 km.

## Run / test

- Open `index.html` in any browser (`file://` or any static server). Light theme by default, mobile-first (designed for 320px without horizontal overflow, see test-notes), ≥44px touch targets, `prefers-reduced-motion` supported.
- The page runs 31 known-answer self-tests on load (bottom card), re-runnable via button; pure functions are also exposed as `window.OrbitLab` (`hohmann`, `parseBatch`, `formatDuration`, …).
- Pure core functions sit between `/*CORE_START*/ … /*CORE_END*/` markers with no DOM dependency and can be extracted and asserted under Node; see `../orbit-test-notes.md`.

## Examples (known answers, independently verified under Node)

Earth orbit → Mars orbit (Sun-centred, r₁ = 149,597,870.7 km, r₂ = 227,939,366 km):

- Δv₁ = **2.945 km/s**, Δv₂ = **2.649 km/s**, total **5.594 km/s**.
- Transfer time **258.87 days**, semi-major axis 188,768,618 km, eccentricity 0.2075.
- Circular speeds: Earth 29.785 km/s, Mars 24.129 km/s.
- Phase angle **44.34°** (Mars must lead Earth by 44.34° at departure), synodic period **779.95 days**.

ISS → GEO (Earth-centred, r₁ = 6,771 km, r₂ = 42,164 km):

- Δv₁ = **2.399 km/s**, Δv₂ = **1.457 km/s**, total **3.857 km/s**.
- Transfer time **5.29 hours**, semi-major axis 24,467.5 km, eccentricity 0.7233, phase angle **100.43°**.

## Limitations

- Ideal two-body coplanar circular-orbit impulsive model: no plane change (usually expensive; real GEO missions often combine it with circularisation), drag, perturbations, finite-burn or navigation losses. Interplanetary transfers also involve departure/arrival body gravity (patched conics); this tool covers only the heliocentric leg.
- Output quality follows radius and μ input quality; preset radii are common approximations (ISS altitude varies; Mars' orbit is elliptical, approximated here as circular).
- CSV capped at 1 MB; not verified on real devices / WebKit (see test-notes).

## Data sources

Formulas: classical Hohmann transfer (Hohmann, 1925), two-body orbital mechanics. Constants: Earth μ = 398,600 km³/s², Sun μ = 1.32712440018×10¹¹ km³/s², 1 AU = 149,597,870.7 km, Mars orbital radius 227,939,366 km, GEO radius 42,164 km (common published astronomical/aerospace constants). No external data, no network requests.
