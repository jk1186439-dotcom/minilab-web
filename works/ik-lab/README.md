# 双连杆机械臂逆运动学诊断台 · 2R Inverse Kinematics Lab

平面双连杆（2R）机械臂逆运动学解析求解与诊断：肘上/肘下两解、可达环带与内孔/奇异诊断、
最近可达点、雅可比行列式与可操作度、关节限位检查、关节插值 vs 笛卡尔直线插值轨迹对比。

Planar two-link (2R) arm inverse kinematics with diagnostics: elbow-up / elbow-down
solutions, reachability annulus, inner-hole and singularity diagnosis, nearest reachable
point, Jacobian determinant and manipulability, joint-limit checks, and a joint-space vs
Cartesian straight-line trajectory comparison.

**在线体验 / Live demo:** https://jk1186439-dotcom.github.io/minilab-web/works/ik-lab/

## 启动 / Run

单文件页面，无外部依赖：直接用浏览器打开 `index.html` 即可（也可放进任意静态服务器）。
输入自动存入浏览器 localStorage；分享链接以 URL 参数编码当前设置。

Single self-contained file, no external dependencies. Open `index.html` in any browser.
Inputs persist in localStorage; share links encode the current settings as URL parameters.

## 约定 / Conventions

- θ1：连杆 1 相对 +x 轴的绝对角；θ2：连杆 2 相对连杆 1 的**相对关节角**；逆时针为正。
- 所有角度归一化到 **(−180°, 180°]** 显示（−180° 显示为 180°）。
- θ2 ≥ 0 的解称**肘下**（肘部在「基座→目标」连线顺时针侧），θ2 ≤ 0 称**肘上**；
  折叠合并时两解 θ2 同为 180°。
- 长度单位 m，角度单位度（雅可比内部按弧度求导，det J 单位 m²）。

- θ1 is the absolute angle of link 1 from the +x axis; θ2 is the **relative** joint
  angle of link 2 w.r.t. link 1; counter-clockwise is positive.
- Angles are normalized to **(−180°, 180°]**.
- The θ2 ≥ 0 solution is called **elbow-down**, θ2 ≤ 0 **elbow-up**; at the folded
  singularity both merge at θ2 = 180°.

## 原理 / Method

正运动学（FK）：肘部 = L1·(cosθ1, sinθ1)，末端 = 肘部 + L2·(cos(θ1+θ2), sin(θ1+θ2))。

逆运动学（IK，解析解）：

```
cos θ2 = (x² + y² − L1² − L2²) / (2·L1·L2)
θ2 = ±acos(cos θ2)
θ1 = atan2(y, x) − atan2(L2·sin θ2, L1 + L2·cos θ2)
```

可达工作空间是环带 |L1−L2| ≤ r ≤ L1+L2（r = √(x²+y²)）：

- r > L1+L2：外圆不可达，超出 r−(L1+L2)；最近可达点为沿径向投影到外圆。
- r < |L1−L2|：内孔不可达，差 |L1−L2|−r；最近可达点为投影到内圆
  （目标恰在基座时方向未定，取 +x 方向内圆点）。
- r ≈ L1+L2：伸直奇异，θ2 ≈ 0，两解合并；r ≈ |L1−L2|：折叠奇异，θ2 ≈ 180°，两解合并。
- L1 = L2 且目标在基座：退化，θ2 = 180°、θ1 任意，无穷多解（页面显示代表解）。

雅可比 J（关节角速度 rad/s → 末端线速度 m/s）满足解析恒等式 **det J = L1·L2·sin θ2**；
可操作度 w = |det J|（方阵情形 sqrt(det(J·Jᵀ))），条件数 κ = σmax/σmin，
1/σmin 为单位笛卡尔速度下关节角速度范数的最大值。|sin θ2| < 0.05 时页面标「接近奇异」。

轨迹对比：关节空间线性插值（终点角先按 ±360° 等价表示对齐到起点附近）vs 笛卡尔直线
等距采样逐步求逆解（每步选与上一步关节角最近的解保持连续）。报告关节法末端最大偏离
直线距离、笛卡尔法不可达采样点数、两法关节角总行程 Σ(|Δθ1|+|Δθ2|)；
不可达段两侧的行程不计入笛卡尔法总行程。

Forward kinematics: elbow = L1·(cosθ1, sinθ1), tip = elbow + L2·(cos(θ1+θ2), sin(θ1+θ2)).
Inverse kinematics uses the closed form above. The reachable workspace is the annulus
|L1−L2| ≤ r ≤ L1+L2; outside it the page reports the overshoot/shortfall and the radial
projection (nearest reachable point). det J = L1·L2·sin θ2 identically; manipulability
w = |det J|, condition number κ = σmax/σmin. Trajectory comparison pits joint-space
linear interpolation against Cartesian straight-line sampling with nearest-solution
continuity selection.

## 示例已知答案 / Known-answer examples

| 输入 | 期望结果 |
|---|---|
| L1=L2=1，目标 (1, 1) | cosθ2=0；肘下 θ1=0°、θ2=+90°，肘部 (1, 0)；肘上 θ1=90°、θ2=−90°，肘部 (0, 1) |
| L1=L2=1，目标 (2, 0) | 伸直奇异，两解合并，θ1=θ2=0°，det J=0，κ=∞ |
| L1=1.5、L2=0.5，目标 (0, 0) | 内孔不可达（r=0 < 1.0），差 1.0 m，最近可达点 (1, 0) |
| L1=L2=1，目标 (3, 0) | 外圆不可达，超出 1 m，最近可达点 (2, 0) |
| L1=1.5、L2=0.5，目标 (1, 0) | 折叠奇异，θ1=0°、θ2=180°，两解合并 |
| L1=2、L2=1，目标 (2, 1) | 肘下 θ1=0°、θ2=90°，肘部 (2, 0) |
| θ=(0°, 90°)，L1=L2=1 | w=1（最大），κ=φ²≈2.618，1/σmin=φ≈1.618 rad/m |
| 轨迹 (1,1)→(1,−1)，肘下 | 关节法总行程 90°，最大偏离直线 √2−1≈0.414 m；笛卡尔法不可达 0 步 |

## 测试 / Tests

- 页面内「已知答案自检」22 项：已知答案、网格 FK 回代、det 与有限差分雅可比对照、
  限位越限量、轨迹连续性与穿内孔计数、角度归一化、输入校验。
- 独立验证脚本 `ik-verify.js`（与本目录同级 staging 中）：从 `index.html` 抽取核心
  纯函数做 42 组断言（含多组连杆长的网格回代穷举、det 有限差分对照、最近可达点
  性质、跨 ±180° 边界行程），`node ik-verify.js` 全过 exit 0。

- In-page self-test: 22 known-answer checks.
- `ik-verify.js` extracts the core from `index.html` and runs 42 assertion groups
  under Node; exit 0 means all pass.

## 限制 / Limitations

- 只算平面 2R 刚性连杆运动学：**不含动力学、关节弹性/间隙、碰撞与自碰撞、桌面障碍、
  线缆约束与三维姿态**。
- 可达性只看几何环带；奇异附近数值解存在不等于真实控制器可执行（需速度限幅/轨迹平滑）。
- 关节限位按归一化到 (−180°, 180°] 的角度比较；限位若跨越 ±180° 边界需自行换算。
- 轨迹为运动学插值对比，不含加减速规划（梯形/S 曲线）与力矩校验。

Planar rigid-link kinematics only: no dynamics, compliance, collision checking, or 3D
pose. Reachability is purely geometric. Joint limits compare against normalized angles.
Trajectories are kinematic interpolations without velocity profiling.

## 来源 / Sources

标准平面 2R 逆运动学解析公式（余弦定理 + atan2），见机器人学教材通例，如
Craig《Introduction to Robotics》、Spong《Robot Modeling and Control》中
二连杆平面机械臂逆运动学与雅可比/可操作度（Yoshikawa 1985）章节。
本实现为自研代码，未复制第三方源码。

Standard closed-form planar 2R inverse kinematics (law of cosines + atan2) as in
Craig, *Introduction to Robotics*, and Spong, *Robot Modeling and Control*;
manipulability after Yoshikawa (1985). Original implementation, no third-party code.
