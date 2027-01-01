# 交通流跟驰诊断台 · Traffic Flow IDM Lab

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/traffic-lab/

## 中文

### 原理与公式
- IDM（智能驾驶员模型，Treiber、Hennecke & Helbing 2000）跟驰加速度：
  `a = a_max·[1 − (v/v0)^δ − (s*/s)²]`，期望间隙 `s* = s0 + v·T + v·Δv/(2√(a_max·b))`。
  v 本车速度、v0 期望速度、s 净间隙、Δv=v−v_前 接近率、s0 最小间隙、T 期望车头时距、a_max 最大加速度、b 舒适减速度、δ 自由流指数（默认 4）。
- 平衡态（Δv=0、a=0）：`s_eq = (s0+v·T)/√(1−(v/v0)^δ)`（须 v<v0）；给定 s_eq 用二分法反解 v_eq 并回代验证残差。
- 密度 `k = 1000/(s_eq+L)` 辆/km（L 车长），流量 `q = k·v`（v 用 km/h 时 q 为辆/h），车头时距 `h=(s_eq+L)/v` 秒。基本图为平衡态扫描，最大流量点数值搜索（步长 0.01 m/s）。
- 环形道路多车仿真：半隐式欧拉积分，步长 dt=0.05 s（小间隙时 IDM 刚性强，大步长易振荡/穿车），速度钳制 ≥0，间隙环道取模；统计平均速、速度标准差、全程最小间隙与走走停停波判定（标准差>1 m/s 且最低速<平均速一半，本页约定）。
- 敏感性：T / s0 / a_max 各取当前值 ×0.5–×2 六档，逐档重算 q_max。CSV 批量每行 `v,v0,s,Δv`，坏行带行号报错不中断。

### 启动
单文件、零外部依赖：直接用浏览器打开 `index.html`，或部署到任意静态托管后访问 `works/traffic-lab/`。支持 URL 参数分享、localStorage 保存/恢复、导出 JSON/CSV/PNG、复制摘要。

### 测试
页面内自检（`#selfSummary`）含 40+ 条已知答案断言：默认 a≈−0.503 m/s²、v=0 边界、s→∞ 自由流、平衡间隙回代、二分反解残差、流量单位换算、堵塞密度、q_max、敏感性单调性、校验与 CSV 坏行、无扰动仿真速度离散≈0。核心函数位于 `/*CORE_START*/…/*CORE_END*/`，可抽出在 Node 中运行。

### 示例
默认 v=20、v0=30、s=30、Δv=0、s0=2、T=1.5、a_max=1.5、b=2、δ=4、L=4.5：s*=32 m，a≈−0.503 m/s²（制动）。
v=15 m/s 平衡：s_eq≈25.30 m，k≈33.55 辆/km，q≈1811.9 辆/h，h≈1.987 s。
s_eq=30 m 反解 v_eq≈17.479 m/s。基本图 q_max≈1824.8 辆/h @ v≈16.97 m/s。堵塞密度 1000/(2+4.5)≈153.8 辆/km。

### 限制
IDM 是单车道跟驰模型，不含换道、超车、信号灯、坡度与车辆异质性；参数为文献典型值示例，未经实测标定；平衡基本图是同速同间隙假设下的近似，真实基本图有散布与迟滞；环道仿真为模型推演。本页无真实交通数据，不作工程设计依据。真机与 WebKit 未验证（见测试记录）。

### 来源
Treiber, Hennecke & Helbing (2000)《Congested traffic states in empirical observations and microscopic simulations》IDM 模型；实现为自研原生 HTML/CSS/JavaScript，无第三方代码与数据。

## English

### Principles & formulas
- IDM (Intelligent Driver Model, Treiber, Hennecke & Helbing 2000):
  `a = a_max·[1 − (v/v0)^δ − (s*/s)²]`, desired gap `s* = s0 + v·T + v·Δv/(2√(a_max·b))`.
- Equilibrium (Δv=0, a=0): `s_eq = (s0+v·T)/√(1−(v/v0)^δ)` for v<v0; inverse solved by bisection with residual check.
- Density `k = 1000/(s_eq+L)` veh/km, flow `q = k·v` (veh/h with v in km/h), headway `h=(s_eq+L)/v` s. Fundamental diagram by equilibrium scan; capacity point by numerical search (0.01 m/s steps).
- Ring-road simulation: semi-implicit Euler, dt=0.05 s, speeds clamped ≥0; reports mean speed, speed SD, minimum gap and a stop-and-go wave criterion (SD>1 m/s and min speed < half the mean).
- Sensitivity: T / s0 / a_max at ×0.5–×2 (six levels), recomputing q_max each time. CSV batch `v,v0,s,Δv` per row with line-numbered errors.

### Run
Single file, zero dependencies: open `index.html` in a browser or serve statically at `works/traffic-lab/`. URL-parameter sharing, localStorage save/restore, JSON/CSV/PNG export and copy-summary are supported.

### Tests
In-page self-check (`#selfSummary`) with 40+ known-answer assertions; core code between `/*CORE_START*/…/*CORE_END*/` runs in Node.

### Example
Defaults v=20, v0=30, s=30, Δv=0, s0=2, T=1.5, a_max=1.5, b=2, δ=4, L=4.5: s*=32 m, a≈−0.503 m/s².
At v=15 m/s equilibrium: s_eq≈25.30 m, k≈33.55 veh/km, q≈1811.9 veh/h. s_eq=30 m inverts to v_eq≈17.479 m/s. q_max≈1824.8 veh/h at v≈16.97 m/s.

### Limits
Single-lane car-following only: no lane changes, signals, grades or heterogeneity. Parameters are textbook-typical examples, not calibrated to any road; the equilibrium fundamental diagram and ring simulation are model projections, not measured traffic data, and not a basis for engineering design. Real devices and WebKit are unverified (see test notes).

### Sources
Treiber, Hennecke & Helbing (2000), IDM model; original native HTML/CSS/JavaScript implementation, no third-party code or data.
