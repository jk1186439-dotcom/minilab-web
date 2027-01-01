# 图像卷积与边缘检测台 · Convolution & Edge Lab

图像卷积的逐像素原理与 Sobel 边缘检测：合成测试图/自有图片、8 种核预设与
自定义 3×3 核、三种边界处理、灰度/彩色通道、梯度幅值与方向、阈值二值化、
像素探针逐项乘积。
Image convolution and Sobel edge detection: synthetic test images or your own
photo, 8 kernel presets plus a custom 3×3 kernel, three boundary modes,
grayscale/color channels, gradient magnitude/direction, thresholding, and a
per-pixel probe showing every product term.

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/conv-lab/

## 原理 / Method

- 卷积（相关形式，核不翻转，与多数图像库 `filter2D` 一致；数学卷积定义需把
  核旋转 180°，对 Sobel 只差符号）：
  `out(x,y) = Σ_{i,j} K(i,j)·I(x+j−r, y+i−r)`，r 为核半径。
  Correlation form (kernel not flipped), as in most image libraries.
- 核权重和决定常数图命运：和 = 1（盒式/高斯/锐化/浮雕）不改变常数亮度；
  和 = 0（Sobel/拉普拉斯）对常数图输出 0，只响应变化。
  Kernel sum 1 preserves constant regions; sum 0 responds only to change.
- **原始响应 ≠ 显示像素**：Sobel X 作用于 0→255 竖直阶跃，边缘列原始响应
  = 4×255 = **1020**，远超 0–255。页面提供钳制/绝对值/+128 偏移/线性拉伸
  四种显示映射，统计与探针始终报原始值。
  Raw responses can exceed 0–255 (Sobel step response = 1020); display
  mapping is separate and statistics always report raw values.
- 边界处理只影响贴边一圈：复制边缘（replicate）外延边像素；零填充（zero）
  图外补 0（模糊边缘变暗、拉普拉斯贴边非零）；镜像（mirror）反射且不重复
  边缘像素。
- Sobel 梯度：Gx、Gy 分别由 Sobel X/Y 核得到，幅值 `√(Gx²+Gy²)`、
  方向 `atan2(Gy,Gx)`；阈值二值化取幅值严格大于阈值的像素为边缘。
  斜坡 I=10x+5y 的解析梯度 Gx=80、Gy=40、幅值 √8000≈89.443、方向 ≈26.57°。
- 高斯核由一维向量外积生成（σ 可调 0.3–3，尺寸随 σ 增长至 9×9），天然
  可分离：先横后竖两次一维卷积与一次二维卷积结果一致（自检验证 <1e-6，
  实测最大差约 1e-13）。
- 合成测试图为公式生成的**模拟图**（综合图：阶跃+圆+棋盘格+渐变；阶跃图；
  棋盘格+渐变；种子 42 纯噪声图），不是照片。上传图片只在本机浏览器处理，
  长边超过 512 像素自动等比缩放并提示，不上传服务器。
  Test images are simulated; uploads stay local and are downscaled to ≤512 px.

## 启动 / Run

单文件、无外部依赖，浏览器直接打开 `index.html` 即可（离线可用）。
Single self-contained file, no dependencies — just open `index.html`.

## 测试 / Tests

页面内置 45 项已知答案自检（打开即运行，页面底部显示计数），覆盖：
恒等核逐像素相等、盒式模糊冲激 3×3 邻域各 255/9≈28.333 且保能量、
Sobel 阶跃原始响应 1020（反向 −1020）、高斯核权重和 = 1（误差 <1e-9）、
高斯可分离性最大差 <1e-6、常数图拉普拉斯 = 0、锐化/浮雕权重和 = 1、
三种边界已知值、斜坡梯度解析值、统计/阈值/显示映射、全零与 NaN 核报错。
45 built-in known-answer self-tests run on page load.

核心算法为纯函数（`/*CORE_START*/…/*CORE_END*/`），可抽取到 Node 独立验证：
同目录外层 `conv-verify.js` 共 69 条断言，`node conv-verify.js` 全部通过。

## 示例 / Examples

- 默认：综合测试图 + Sobel X + 绝对值显示 + 阈值 300。梯度幅值最大值约 959，
  边缘像素占比 6.89%（256×192）。
- 换纯噪声图、阈值仍 300：边缘占比飙到 52.88%——噪声处处像边缘；先切高斯
  模糊 σ=1.5 看图变糊，再回梯度区理解 Canny 先平滑的原因（噪声平均梯度
  幅值经 σ=1.5 高斯后从 336.5 降到 64.8）。
- 像素探针：点阶跃边缘列任意像素，逐项乘积求和 = 1020（原始响应），与
  显示图上钳制后的 255 对照。
- 自定义核全填 0 会明确报错并保留上一幅结果；上传非图片文件给出明确报错。

## 限制 / Limitations

- 教学实现：逐像素 JavaScript 卷积，图片长边上限 512；大核（σ=3 时 9×9）
  在低端手机上可能有可感知延迟，未做 WebGL/Worker 加速。
- 只做单尺度 Sobel 阈值边缘，不含 Canny 的非极大值抑制与双阈值滞后连接，
  边缘为 2 像素宽（阶跃两侧各一列响应 1020）。
- 灰度权重为 BT.601（0.299/0.587/0.114）；彩色模式对 R/G/B 独立卷积，
  不处理 Alpha 通道（透明像素按其 RGB 值计算）。
- 分享链接只编码参数，不含上传图片；参数存 localStorage 仅本机有效。
  Teaching implementation; single-scale Sobel thresholding, no Canny NMS.

## 来源 / Sources

- Sobel 算子与梯度幅值/方向、拉普拉斯算子、高斯可分离性与边界处理：
  标准数字图像处理教材结论（如 Gonzalez & Woods, *Digital Image
  Processing*）。
- 灰度权重 0.299/0.587/0.114：ITU-R BT.601 亮度系数。
- mulberry32 为公开的 32 位种子伪随机算法（噪声图生成）。
- 本实现为自研原生 HTML/CSS/JavaScript，无第三方代码。MIT License.
