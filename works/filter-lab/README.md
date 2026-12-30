# 滤波器实测诊断台 / Filter Lab

导入/粘贴扫频数据（频率 Hz, 增益 dB[, 相位°] CSV），拟合一阶 RC 低通/高通
截止频率 fc，显示幅频/相频曲线、逐点残差与异常采样点，并和 R·C 理论值对照。
Import or paste a frequency sweep (freq Hz, gain dB[, phase°] CSV), fit the
first-order RC low/high-pass cutoff fc, inspect magnitude/phase curves,
per-point residuals and outlier samples, and compare against the R·C theory.

- 在线体验 / Live: https://jk1186439-dotcom.github.io/minilab-web/works/filter-lab/
- 启动 / Run: 任意静态服务器打开 `index.html`，无构建、无依赖。
  Open `index.html` via any static server; no build step, no dependencies.
- 导出 / Export: 幅频曲线 PNG、逐点残差 CSV、诊断报告 JSON、复制结论；
  分享链接 `#s=<base64url JSON>` 打开即恢复类型/R/C/阈值/数据，
  `?r=1&c=1&tol=1&type=lp` 可预设参数。

## 原理 / Method

一阶 RC 模型（fc = 1/(2πRC)）：

- 低通 Low-pass：G(f) = G0 − 10·log₁₀(1+(f/fc)²) dB，相位 φ = −atan(f/fc)。
- 高通 High-pass：G(f) = G0 − 10·log₁₀(1+(fc/f)²) dB，相位 φ = atan(fc/f)。
- fc 处增益为 G0 − 3.01 dB，低通相位 −45°、高通 +45°。

拟合：对 log₁₀(fc) 先做 240 点网格粗搜，再黄金分割细化 90 步，最小化增益
残差平方和；每个候选 fc 下通带增益 G0 取残差均值的闭式最优，因此测量参考
电平偏移不会污染 fc。−3dB 交点另用实测点在 log 频率轴上线性插值独立对照。
异常点 = |残差| > 阈值（默认 1 dB）；勾选稳健拟合会剔除异常点后重拟合。
坏行逐行报错（行号+原因），重复频率、缺失频段（间隔 >2.5× 中位间隔且
>0.3 个十倍频程）单独警告，均不中断拟合。

纯函数 API（验收脚本可用）：
`window.__filterLab.{parseCSV,fit,analyze,theoryFc,modelGain,modelPhase,sampleCSV,minus3dB,selfCheck}`。

## 示例 / Examples

- 理论样例（首屏预载）：R=1kΩ、C=1μF，理论 fc≈159.15 Hz；
  载入后拟合 fc 与理论偏差 <1%，fc 采样点增益 ≈−3.01 dB、相位 −45°。
- 含噪+异常样例：同参数加 ±0.25 dB 噪声与 2 个注入异常点（+3.2/−2.6 dB），
  异常点被标红；勾选稳健拟合后 fc 仍在理论值 5% 内。
- 高通：切到高通、R=2.2kΩ、C=0.47μF 载入理论样例，fc≈153.9 Hz，拟合误差 <1%。
- 自己的数据：把扫频仪导出的 CSV 拖成文件导入，或直接粘贴到文本框；
  改 R/C 即可看理论值与实测拟合的偏差（元件容差/寄生参数的线索）。

## 测试 / Tests

页面内置 6 项验收自检（理论 fc、−3.01dB/−45°、理论样例拟合、含噪稳健
拟合、高通拟合、坏行处理），每次打开自动运行并显示 ✅/❌。
Playwright 验收脚本覆盖 10 个视口无横滚/触控 ≥44px、拟合数值、坏行/重复/
缺失提示、改 R/C、导出文件内容、分享链接恢复与控制台无错误，连续跑两次一致。

## 限制 / Limitations

- 仅支持一阶 RC 模型；二阶及以上、带峰化/陷波的响应会被拟合成「等效一阶」，
  残差会明显变大，请结合 RMSE 与残差表判断模型是否适用。
- 增益必须以 dB 输入（不是电压倍数），频率必须 > 0 Hz；相位可选，
  只用于相频图与相位 RMSE，不参与 fc 拟合。
- 采样点少于 3 个不拟合；采样未跨过 −3dB 点时交点显示「未跨越」。
- 内置样例为公式生成的理论/模拟数据（页面已标注），不是真实仪器测量；
  真实结论以你导入的数据为准。

## 来源 / Sources

一阶 RC 传递函数为电子工程基础公式（H(s)=1/(1+sRC) 低通、H(s)=sRC/(1+sRC)
高通），实现为自研原生 HTML/CSS/JavaScript，无第三方库，MIT。
