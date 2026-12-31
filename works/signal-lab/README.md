# 频谱诊断台 FFT · Signal Spectrum Lab

把一段信号拆成频率成分的诊断台：两个正弦分量（频率/幅值可调）+ 可选种子高斯噪声，或导入 CSV 一列数值；
基 2 Cooley–Tukey FFT 计算单边幅值谱，窗函数（矩形 / Hann / Hamming）相干增益修正，
时域波形 + 频谱双画布、峰值检测表、频谱泄漏对照（矩形 vs Hann 同信号并排）、
导出频谱 CSV / 报告 JSON / PNG 卡。单文件、零外部资源、默认浅色、手机优先，全部计算在本机浏览器完成。

A spectrum diagnostics lab: two sine components (adjustable frequency/amplitude) plus optional seeded
Gaussian noise, or import a one-column CSV. A radix-2 Cooley–Tukey FFT computes the single-sided
amplitude spectrum with window coherent-gain correction (rectangular / Hann / Hamming), dual
time-domain + spectrum canvases, a peak-detection table, a spectral-leakage comparison
(rectangular vs Hann on the same signal), and spectrum CSV / report JSON / PNG-card export.
Single file, zero external resources, light theme by default, mobile-first; all computation is local.

## 使用 · Usage

直接用浏览器打开 `index.html` 即可，无需构建或服务器。改任意输入即时重算；参数自动存入 localStorage。

Open `index.html` in a browser — no build step or server needed. Every input recalculates instantly;
parameters persist in localStorage.

- 输入 / Inputs：f₁/A₁、f₂/A₂（A₂=0 关闭第二分量）、采样率 fs、点数 N（256/512/1024/2048）、
  窗函数、频谱纵轴（线性 / dB 相对最强峰）、噪声 σ 与种子、去直流（减均值）。
- 预设 / Presets：双音 50+120 Hz、非整周期 50.5 Hz 看泄漏、噪声里的弱信号、单音 50 Hz 校准。
- 导入 / Import：CSV 每行一个数（可带一行表头），取不超过数据长度的最大 2 的幂点数（上限 8192，
  多余截断并明说）；频率轴用页面 fs，请改成数据的真实采样率。非数值行逐行报错并拒绝导入。
  页面提供示例 CSV 下载（50+120 Hz，fs=1024）。
- 导出 / Export：频谱 CSV（频率/幅值/dB 全部 bin）、报告 JSON（参数+数据源+关键量+峰值）、PNG 卡。

## 原理 · How it works

```
DFT:  X[k] = Σ_{n=0}^{N-1} x[n] · e^{-j2πkn/N}        (基2 FFT, O(N log N) / radix-2 FFT)
幅值: A[k] = 2|X[k]| / (N · CG), 0<k<N/2; DC 与 Nyquist 不乘 2
      amplitude, coherent-gain corrected; DC/Nyquist not doubled
CG 相干增益 = mean(w[n])：矩形 1.00 / Hann 0.50 / Hamming 0.54（周期型窗，分母 N）
Δf = fs/N（频率分辨率）; Nyquist = fs/2; 观测时长 T = N/fs
Parseval: Σ x[n]² = (1/N) Σ |X[k]|²
峰值检测: 局部极大且 ≥ 最强峰 −60 dB，最多 10 个；频率为 bin 中心 k·Δf，未插值
```

- **频率分辨率** Δf 是 bin 间隔；加窗后主瓣变宽（Hann/Hamming 主瓣 4 bin、矩形 2 bin），
  实际可分辨的近频间隔更大。
- **奈奎斯特** fs/2 是可表示上限；输入频率 ≥ fs/2 直接报错并指出混叠（aliasing）后的假频率位置，
  不假装算对。
- **频谱泄漏**：信号在观测窗内非整周期时截断处不连续，能量拖尾到邻近 bin。
  对照区把同一段信号分别用矩形窗与 Hann 窗算谱并叠绘（dB），指标为最强峰 ±4 bin 外的最高旁瓣。
  实测（50.5 Hz、fs=1024、N=1024）：矩形 −19.5 dB、Hann −47.3 dB；
  f₁ 改回整数 50 Hz（整周期）两者旁瓣都 ≤ −90 dB——泄漏来自截断不连续，不是 FFT 算错。

Frequency resolution Δf is the bin spacing; windowing widens the main lobe (Hann/Hamming 4 bins,
rectangular 2), so the practically resolvable spacing is larger. Nyquist fs/2 is the representable
limit; inputs at/above it are rejected with the alias frequency spelled out. Spectral leakage comes
from truncation discontinuity when the signal is not periodic in the window; the comparison panel
overlays rectangular vs Hann spectra of the same signal (measured at 50.5 Hz: −19.5 dB vs −47.3 dB
highest sidelobe outside ±4 bins of the peak; at exactly 50 Hz both fall to ≤ −90 dB).

## 已知答案自检 · Known-answer self-test

页面内一键运行（打开页面自动跑一次），全部真实计算，Node 抽取核心函数复验 5/5 通过：

1. 单音校准：fs=1024、N=1024、50 Hz 幅值 1 正弦（矩形窗）→ 峰值 50.00 Hz、幅值 1.0000。
2. 冲激谱平坦：x[0]=1 → |X[k]| min=max=1.000000。
3. Parseval：Σx²=512.0000，(1/N)Σ|X|²=512.0000，相对差 1.19e-14。
4. Hann 相干增益 CG=0.500000，未修正峰值 0.5000，修正后 1.0000。
5. 双音 50 Hz（1.0）+120 Hz（0.6）Hann 窗 → 两峰 50.00 Hz/1.0000 与 120.00 Hz/0.6000。

另在 Node 中与朴素 DFT 对照（N=64 随机信号，最大误差 2.91e-13），
并核对 N=256/512/1024/2048 下 64 Hz 幅值 2 正弦峰值恒为 2.0000、Δf 依次 4/2/1/0.5 Hz。

纯算法层（`mulberry32` / `makeWindow` / `fft` / `amplitudeSpectrum` / `synthSignal` /
`findPeaks` / `sidelobeDb` / `parseCSVColumn` / `runSelfTest`，位于 `/*CORE-BEGIN*/`…
`/*CORE-END*/` 之间）无 DOM 依赖，可在 Node 中抽取验证。

## 错误处理 · Error handling

频率 ≥ fs/2（指出混叠位置）、频率 ≤ 0、幅值/噪声 σ 为负、fs ≤ 0、CSV 非数值行（逐行列出行号）、
CSV 数值少于 16 个，均给出中文提示并停止/拒绝，不崩溃；修正后自动恢复。
CSV 只取每行第一列，逗号作列分隔符（不支持逗号小数点）。

## 假设与限制 · Assumptions & limits

- 合成信号是教学模拟；导入 CSV 才是真实数据。噪声为种子高斯白噪声（mulberry32 + Box–Muller，
  同种子可复现）。
- 只给单边幅值谱，不给相位；峰值频率为 bin 中心、无插值，非整周期时峰值偏低
  （扇贝效应：Hann 最大约 1.42 dB、矩形约 3.92 dB）。
- CSV 点数截到 2 的幂（上限 8192）；不做重采样、抗混叠滤波、传感器标定与单位换算。
- 教学与校验工具，非测量仪器替代品。

Synthetic signals are teaching simulations; imported CSV is your real data. Single-sided amplitude
spectrum only (no phase); peak frequencies are bin centres without interpolation, so off-bin tones
read low (scalloping). CSV length is truncated to a power of two (max 8192); no resampling,
anti-alias filtering, sensor calibration, or unit conversion.

## 来源 · Sources

- Cooley & Tukey (1965), "An algorithm for the machine calculation of complex Fourier series".
- Harris (1978), "On the use of windows for harmonic analysis with the discrete Fourier transform",
  Proc. IEEE 66(1) —— 窗函数主瓣/旁瓣/相干增益数据。
- 本页实现为自研原生 JavaScript，未复制开源代码；合成/示例数据均为程序生成。
