# 地震定位诊断台 · Seismic Location Lab

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/seismic-lab/

## 中文

### 原理与公式
- 均匀半空间、直达波模型：台站 s 的 P 波到时
  `tp = t0 + √((x−x_s)²+(y−y_s)²+h²)/Vp`，其中 (x, y) 为震中平面坐标（km，x 向东、y 向北），h 为震源深度（km），t0 为发震时刻（s，与 tp 同一时间基准），Vp 为 P 波速度（km/s，默认 6.0）。
- 深度取舍：h **固定为可调参数**，只解 (x, y, t0)。深度与 t0 强耦合（加深震源、提前 t0 给出近乎相同的到时），台站稀疏时同时解 h 极不稳定；页面用 h±5 km 敏感性量化固定深度的影响。局限：h 设错会系统性偏移震中与 t0。
- 求解两步：① 平面网格搜索——在台站包围盒外扩范围内扫描 (x, y)，每点 t0 取使残差均值为零的最优值，取 RMS 最小者为初值（三轮逐步细化）；② Levenberg 阻尼 Gauss-Newton 迭代最小二乘精化 (x, y, t0)，雅可比解析求导 `∂t/∂x=(x−x_s)/(Vp·R)` 等，阻尼因子按 RMS 是否下降自适应增减。
- Wadati 图法：有 S 到时时 `ts−tp = (Vp/Vs−1)·(tp−t0)`，以 tp 为横轴、ts−tp 为纵轴线性回归，斜率+1 = Vp/Vs，横轴交点 = t0，与速度模型和震中位置无关（前提：各台 Vp/Vs 相同、拾取可靠），至少需 3 个 S 拾取。
- 几何诊断：方位角空缺 gap（相邻台站方位角最大间隔，>180° 表示台站全在半平面内）、最近台震中距、雅可比列归一化条件数、协方差 σ²(JᵀJ)⁻¹ 的 x–y 误差椭圆（σ²=RSS/(n−3)，只含拾取噪声经几何放大，不含模型误差）。
- 异常台：留一法删除残差——逐台剔除重定位并预测该台到时，删除残差绝对值 > max(0.5 s, 6×剔除后 RMS) 标记为异常（本页约定）；两个以上异常台可能互相掩盖。另给剔除最大残差台重算对比。
- 敏感性：Vp ±10%、h ±5 km 五档逐档重定位，报震中偏移与 t0、RMS 变化。
- 合成示例：8 个台站由真值 (x=30, y=20, h=10, t0=0, Vp=6, Vp/Vs=1.73) 正演生成到时（页面标注为合成）；另有确定性噪声（±0.12 s 内）与 C 台 tp +2.0 s 异常台示例。CSV 导入每行 `名称,x,y,tp[,ts]`，坏行带行号报错不中断。

### 启动
单文件、零外部依赖：直接用浏览器打开 `index.html`，或部署到任意静态托管后访问 `works/seismic-lab/`。支持 URL 参数分享（台站与参数编码进链接）、localStorage 保存/恢复、导出 JSON/CSV/PNG、复制摘要。默认浅色、手机优先、触控目标 ≥48px。

### 测试
页面内自检含 50 条已知答案断言：正演到时数值、无噪声恢复真值（x=30、y=20、t0=0、RMS≈0）、到时取整 3 位小数仍恢复、带噪声偏移 <3 km、异常台 C 被留一法标记且剔除后更接近真值、Wadati 得 Vp/Vs=1.73 与 t0=0、到时整体 +5 s 时 t0 同步 +5、半平面台站 gap>180°、Vp±10% 敏感性、输入校验与 CSV 坏行行号。核心纯函数位于 `/*CORE_START*/…/*CORE_END*/`，可用 Node 抽取独立验证（见本轮 test-notes）。

### 限制与来源
- 这是均匀半空间 + 直达波 + 固定深度的**教学诊断模型，不是地震预警**，不接入任何实时台网数据。真实定位需三维速度模型、折射波震相（Pn/Pg）、台站高程/钟差校正与拾取误差评估；合成示例能恢复真值只证明算法自洽（正演与反演同模型），不证明对真实地震同样准确。
- 坐标为局部平面近似，大范围（数百 km 以上）应改用经纬度与地球曲率修正。
- 方法为地震学经典教材内容（Geiger 法定位、Wadati 图法，Wadati 1933），本页为自研实现，无第三方代码与数据。

## English

### Principle
- Homogeneous half-space, direct-wave model: P arrival at station s is
  `tp = t0 + √((x−x_s)²+(y−y_s)²+h²)/Vp`, with epicenter (x, y) in km (x east, y north), depth h in km, origin time t0 in s (same time base as tp), and Vp in km/s (default 6.0).
- Depth trade-off: h is **fixed but adjustable**; only (x, y, t0) are solved. Depth and t0 are strongly coupled (deeper source + earlier t0 ≈ same arrivals), so solving for h with sparse stations is unstable. The h±5 km sensitivity rows quantify the effect; a wrong h still biases the epicenter and t0 systematically.
- Two-stage solver: (1) grid search over an expanded station bounding box (optimal t0 per grid point, three refinement rounds); (2) Levenberg-damped Gauss-Newton least squares on (x, y, t0) with analytic Jacobian.
- Wadati diagram: with S picks, `ts−tp = (Vp/Vs−1)·(tp−t0)`; linear regression of ts−tp on tp gives Vp/Vs = slope+1 and t0 as the x-intercept, independent of the velocity model and epicenter (needs ≥3 S picks, uniform Vp/Vs, reliable picks).
- Geometry diagnostics: azimuthal gap (>180° = all stations in a half-plane), nearest-station distance, column-normalized condition number, and the x–y covariance error ellipse σ²(JᵀJ)⁻¹ (pick noise only, no model error).
- Outlier stations: leave-one-out deleted residuals; a station is flagged when |deleted residual| > max(0.5 s, 6×RMS without it). Two or more outliers can mask each other. A remove-worst-and-relocate comparison is also shown.
- Sensitivity: relocate at Vp ±10% and h ±5 km. Synthetic examples (8 stations forward-modeled from truth x=30, y=20, h=10, t0=0, Vp=6, Vp/Vs=1.73) include clean, deterministic-noise, and one-outlier (station C tp +2.0 s) variants. CSV import `name,x,y,tp[,ts]` reports bad lines by number without aborting.

### Run
Single file, zero dependencies: open `index.html` in a browser or serve it statically at `works/seismic-lab/`. Share links encode stations and parameters; localStorage save/restore; export JSON/CSV/PNG; copy summary. Light theme by default, mobile-first, ≥48px touch targets.

### Tests
50 in-page known-answer assertions: forward arrival values, exact truth recovery without noise, recovery after 3-decimal rounding, noisy offset <3 km, outlier flagging and removal, Wadati Vp/Vs=1.73 and t0=0, +5 s shift invariance, half-plane gap >180°, Vp sensitivity, input validation, CSV bad-line numbers. Pure core functions sit between `/*CORE_START*/…/*CORE_END*/` for independent Node verification.

### Limits & sources
- Teaching model only — **not earthquake early warning**, no live network data. Real location needs 3D velocity models, refracted phases (Pn/Pg), station corrections, and pick-error assessment. Exact recovery on synthetic data proves algorithmic self-consistency (same model forward and inverse), not real-world accuracy.
- Local flat-earth coordinates; use geographic coordinates beyond a few hundred km.
- Classic textbook methods (Geiger location, Wadati diagram, Wadati 1933); original implementation, no third-party code or data.
