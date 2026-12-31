# 地图投影诊断台 · Map Projection Lab

把球面摊成平面必然变形——变多少、在哪变，算给你看。四种经典球面投影（墨卡托、等距圆柱、
等积圆柱、方位等距）的平面坐标计算与变形诊断：经线/纬线方向比例尺 h、k，面积变形比，
最大角度变形，主比例尺 a/b；Canvas 绘制经纬网 + Tissot 变形椭圆网格；四投影同点对比表；
CSV（lat,lon）批量导入诊断与 CSV/JSON/PNG 导出、分享链接。单文件、零外部资源、默认浅色、
手机优先，全部计算在本机浏览器完成。

Flattening a sphere must distort it — this lab measures how much and where. Four classic spherical
projections (Mercator, Equirectangular, Lambert Cylindrical Equal-Area, Azimuthal Equidistant)
with plane coordinates and distortion diagnostics: meridian/parallel scale factors h and k, area
ratio, maximum angular deformation, principal scales a/b; a canvas graticule with Tissot indicatrix
ellipses; a four-projection same-point comparison table; batch CSV (lat,lon) import and
CSV/JSON/PNG export plus shareable links. Single file, zero external resources, light theme by
default, mobile-first; all computation is local.

- 在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/map-lab/

## 使用 · Usage

直接用浏览器打开 `index.html` 即可，无需构建或服务器。改任意输入即时重算；参数自动存入
localStorage，分享链接把全部参数写进 URL，打开即恢复同一状态。

Open `index.html` in a browser — no build step or server needed. Every input recalculates
instantly; parameters persist in localStorage, and the share link encodes all parameters in the
URL so opening it restores the same state.

- 输入 / Inputs：纬度 φ（−85~85）、经度 λ（−180~180）、投影选择、中心经度 λ₀、
  中心纬度 φ₀（方位等距用）、标准纬线 φₛ（等距圆柱用，−80~80）。
- 预设 / Presets：北京、赤道·本初子午线、60°N、悉尼。
- 导入 / Import：CSV 每行 `lat,lon`（可带表头），文件选择或直接粘贴；坏行逐行计数并列出行号
  跳过，好行照常批量计算；切换投影后批量结果自动重算。
- 导出 / Export：CSV / JSON（有批量结果时导出全部批量点，否则当前单点 + 四投影对比）、
  PNG（经纬网 + Tissot 椭圆图加参数说明）、复制分享链接。

亲手验证的两个经典现象：墨卡托纬度 60° 时 h=k=2.000、面积比 4.000（格陵兰被放大的原因）；
切到等积圆柱，任意纬度面积比恒为 1.000，但最大角度变形明显变大——保积与保角不可兼得。

Two classic phenomena to verify by hand: on Mercator at 60° latitude, h = k = 2.000 and the area
ratio is 4.000 (why Greenland looks huge); switch to Lambert CEA and the area ratio is 1.000 at
every latitude while angular deformation grows — equal-area and conformal cannot both hold.

## 原理 · How it works

球面模型，地球半径 R = 6371 km；φ 纬度、λ 经度、Δλ = λ − λ₀ 归一到 [−π, π]，
坐标 x/y 单位 km（东/北为正），角度先转弧度。

Spherical model, R = 6371 km; Δλ = λ − λ₀ normalized to [−π, π]; x/y in km (east/north positive).

```
墨卡托 Mercator:        x = R·Δλ,  y = R·ln tan(π/4 + φ/2)     h = k = sec φ
等距圆柱 Equirect:      x = R·Δλ·cos φₛ,  y = R·φ               h = 1, k = cos φₛ/cos φ
等积圆柱 Lambert CEA:   x = R·Δλ,  y = R·sin φ                  h = cos φ, k = sec φ, 面积比≡1
方位等距 Azimuthal Eq.: cos c = sinφ₀·sinφ + cosφ₀·cosφ·cosΔλ,  k′ = c/sin c
                        x = R·k′·cosφ·sinΔλ
                        y = R·k′·(cosφ₀·sinφ − sinφ₀·cosφ·cosΔλ)   到中心图上距离 ≡ R·c
```

变形诊断不用各投影的解析式抄答案，四种投影统一走雅可比数值微分（中心差分 δ=10⁻⁶ rad）：
Pφ=∂(x,y)/∂φ，Pλ=∂(x,y)/∂λ；h=|Pφ|/R，k=|Pλ|/(R·cosφ)；
A=|Pφ|²/R²，B=(Pφ·Pλ)/(R²·cosφ)，C=|Pλ|²/(R²·cos²φ)，
主比例尺 a、b 为矩阵 [[A,B],[B,C]] 特征值的平方根；
面积变形比 = a·b，最大角度变形 = 2·arcsin((a−b)/(a+b))。
方位等距在一般点经纬网不正交，必须走特征值路径，这也是统一口径的原因。

Distortion is not copied from per-projection closed forms: all four projections share one Jacobian
route (central differences, δ=10⁻⁶ rad). h=|Pφ|/R, k=|Pλ|/(R·cosφ); principal scales a, b are
square roots of the eigenvalues of [[A,B],[B,C]] as above; area ratio = a·b; maximum angular
deformation = 2·arcsin((a−b)/(a+b)). The azimuthal graticule is not orthogonal at a general point,
which is why the eigenvalue route is needed.

Tissot 椭圆：每个椭圆是地面等半径小圆（半径 0.07 rad ≈ 446 km）逐点投影连成的闭合曲线，
画在纬度 −60~60、相对经度 −150~150（30° 间隔）网格上；主比例尺 a>5 的极端拉伸处不画并计数说明。

Tissot ellipses are images of equal-radius ground circles (0.07 rad ≈ 446 km), sampled pointwise,
on a 30° grid; cells with principal scale a>5 (near singularities) are skipped and counted.

## 已知答案自检 · Known-answer self-test

页面内自动运行（打开即跑，可重跑），全部真实计算；核心函数位于 `/*CORE-BEGIN*/`…
`/*CORE-END*/` 之间、无 DOM 依赖，可抽取到 Node 复验。断言包括：

1. 墨卡托赤道：h=k=1、面积比=1。
2. 墨卡托 60°N：h=k=sec60°=2、面积比=4、角度变形=0（等角）。
3. 等积圆柱 50°N 与 35°S：面积比恒=1。
4. 等距圆柱 φ=φₛ=30°：k=1（且 h=1）。
5. 方位等距中心点：坐标 (0,0)、h=k=1、面积比=1。
6. 方位等距保距：距中心 30° 的点图上距离 = R·π/6 ≈ 3335.85 km。
7. CSV 解析：表头跳过、好行入选、坏行（非数值/纬度超限）计数。

The page runs these automatically on load (re-runnable); all values are genuinely computed.
The core functions between `/*CORE-BEGIN*/` and `/*CORE-END*/` have no DOM dependency and can be
extracted and re-verified in Node.

## 错误处理 · Error handling

纬度超 ±85、经度/中心经度超 ±180、中心纬度超 ±85、标准纬线超 ±80、空输入、非数值，
均给出中文提示并停止计算，修正后自动恢复。方位等距中心对跖点为奇异点，明确报错并建议换中心/换投影。
CSV 坏行（非数值、缺列、经纬度超限）逐行计数、列出行号与原因并跳过，好行照常计算；
无可用行时整批拒绝并说明格式。空粘贴同样有明确提示，不崩溃。

Out-of-range latitude/longitude/centre/standard-parallel, empty or non-numeric input all produce a
clear message and halt computation until fixed. The azimuthal antipode of the centre is singular
and reported as such. Bad CSV rows are counted with line numbers and reasons and skipped; valid
rows still compute. Empty paste is handled explicitly.

## 假设与限制 · Assumptions & limits

- **球面模型，非椭球**：R=6371 km 球面公式，与 WGS84 椭球投影（如真实 Web Mercator 的
  椭球纬度处理、UTM/高斯-克吕格）有系统差异，量级约 0.3%~0.5%，不适合测绘级坐标转换。
- 墨卡托极区发散：纬度限 ±85°，画布经纬网截到 ±75° 以免极区撑爆画面（当前点在范围外时取景自动扩到包含它；坐标计算本身可用到 85°）。
- 方位等距只对中心点保距、中心处无变形；离中心越远横向拉伸越重，对跖点奇异不可投影。
- 变形量为数值微分结果（δ=10⁻⁶ rad），与解析值差异在 10⁻⁵ 量级以内（自检容差即按此设定）。
- Tissot 椭圆为有限半径小圆的像（非无穷小椭圆的解析绘制），形状含二阶效应，教学诊断足够。
- 教学与校验工具，非测绘/GIS 生产替代品；不做基准面转换、坐标系纠偏（GCJ-02 等）。

Spherical model only (R=6371 km), not ellipsoidal: expect ~0.3–0.5% systematic differences from
WGS84-based projections; not for survey-grade coordinate conversion. Mercator diverges at the
poles (input capped at ±85°, graticule drawn to ±75°). Azimuthal equidistant preserves distances
only from its centre and is singular at the antipode. Distortion values come from numerical
differentiation (δ=10⁻⁶ rad), within ~10⁻⁵ of analytic values. Tissot ellipses are finite-radius
circle images, not infinitesimal analytic ellipses. A teaching/diagnostics tool — no datum shifts
or GCJ-02-style corrections.

## 来源 · Sources

- Snyder, J. P. (1987), *Map Projections: A Working Manual*, USGS Professional Paper 1395 ——
  四种投影的球面公式与变形理论（h、k、Tissot 椭圆、最大角度变形）标准出处。
- Tissot, N. A. (1881), *Mémoire sur la représentation des surfaces* —— 变形椭圆理论。
- 本页实现为自研原生 JavaScript，未复制开源代码；示例/预设坐标为公开常识城市坐标的约数。
