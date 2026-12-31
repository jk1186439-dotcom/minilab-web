# 心电节律诊断台 · ECG Rhythm Lab

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/ecg-lab/

> **非医疗诊断 / Not a medical device.** 本页是信号处理教学与算法验证工具：合成信号由数学模型生成，节律提示只是对 RR 间期的统计描述，不能用于疾病判断。身体不适请就医并做正规心电图检查。
> This is a signal-processing teaching tool. Synthetic signals come from a math model; rhythm notes are statistical descriptions of RR intervals only and must not be used for diagnosis.

## 中文说明

### 能做什么

1. **合成心电信号**：每个心搏由 P 波、QRS 波群、T 波的高斯峰叠加。可调心率（40–160 bpm）、心率变异幅度（0–15%）、噪声、基线漂移、时长（5–30 秒）、采样率（125 / 250 / 500 Hz）、随机种子（mulberry32，同种子完全复现），可选插入异位搏动（提前出现、宽 QRS、无 P 波、T 波倒置，后跟代偿间歇）。Canvas 绘制仿心电图纸网格的波形并标记 R 峰。
2. **QRS 检测**：Pan-Tompkins 思路——去基线 → 5–15 Hz 带通 → 微分 → 平方 → 约 150 ms 滑动窗积分 → 自适应阈值（信号峰/噪声峰双估计）+ 200 ms 不应期 → 原信号邻域精确定位 R 峰 → 幅度校验剔除误检。
3. **指标**：检出搏动数、平均心率（60000 ÷ 平均 RR）、RR 间期列表、SDNN、RMSSD、pNN50、RR 变异系数、最短/最长 RR；节律提示只做统计描述（如「RR 较规整 / 变异较大」），并明确标注非医疗诊断。
4. **导入自己的 CSV**：单列数值，或「时间,数值」两列（逗号/分号/制表符分隔，可带表头）；两列带时间时自动由时间列推算采样率，单列时填写采样率。空、非数字、太短、恒定信号都会给出明确中文报错，不崩溃。页面提供「下载示例 CSV」，也可直接选文件导入。数据只在本机解析，不上传。
5. **导出**：分析结果 JSON（含参数、R 峰时刻、全部指标与 RR 列表）、RR 间期 CSV（序号、RR ms、瞬时心率）、波形 PNG。
6. **内置自检**：一键用已知真值的合成信号验证检测链——60 bpm 与 75 bpm 规整信号（无噪声、固定种子）检出心率应在 ±1 bpm 内且 RMSSD < 5 ms，另加一例 100 bpm 带噪声/漂移；页面直接显示通过/失败与数值。

### 启动与测试

- 启动：单文件 `index.html`，无外部依赖。直接用浏览器打开，或部署到任意静态托管；上面的在线体验链接即为发布地址。
- 测试：点页面「运行内置自检」即可。算法层（合成、检测、指标、CSV 解析）是无 DOM 依赖的纯函数，Node 下可直接抽取 `<script>` 验证：`node --check` 查语法，或 `require` 抽出的脚本调用 `runSelfTest()` / `synthECG()` / `panTompkins()` 与真值对比。

### 技术原理

- **合成模型**：搏动时刻由目标心率与变异幅度逐搏生成（RR 相对抖动）；每搏波形为 5 个高斯峰（P −160 ms、Q −22 ms、R 0、S +24 ms、T +300 ms，各有幅度与宽度），异位搏动换用宽 QRS 模板；再叠加 0.25 Hz 正弦基线漂移与高斯噪声。随机源为 mulberry32，保证可复现验收。
- **检测**：经典 Pan-Tompkins（1985）流水线的离线实现。带通把能量集中到 QRS 频段，微分+平方放大陡峭斜率，150 ms 积分把一个 QRS 的能量聚成单峰；阈值随信号峰/噪声峰估计自适应更新，200 ms 不应期防止同一 QRS 重复计数；最后回到去基线信号在候选点邻域找最大值定位 R 峰，并用幅度中位参考剔除强噪声尖峰误检。
- **指标口径**：SDNN 为全部 RR 的标准差；RMSSD 为相邻 RR 差值的均方根；pNN50 为相邻 RR 差 > 50 ms 的比例；变异系数 = SDNN ÷ 平均 RR。

### 示例

- 默认参数（72 bpm、变异 3%、噪声 0.02、漂移 0.05、10 秒、250 Hz、种子 42）：模型真值 11 搏，检出 11 搏，平均心率约 71.8 bpm（变异使实际均值略偏离设定值，属正常）。
- 勾选「插入异位搏动」并把时长拉到 20 秒：可看到提前的宽 QRS、其后的长间歇，RR 列表出现明显短/长间期，SDNN/RMSSD 显著增大——这正是统计描述会提示「变异较大」的原因，但它不构成任何诊断。
- 「下载示例 CSV」得到 250 Hz 的 `time_s,value` 两列文件，可再粘贴回导入框验证导入链路（采样率会被自动推算为 250 Hz）。

### 限制

- 合成波形是高斯峰近似，不模拟真实导联形态、电轴、ST 段等；幅度无量纲，不是 mV。
- 检测器针对「R 峰为正向主峰」的单导联信号；倒置 QRS、起搏信号、严重肌电干扰下可能漏检/误检。噪声标准差达到 R 波幅约 30%（滑杆拉满）时仍会出现误检，页面结果需结合波形人工核对 R 峰标记。
- CSV 上限 300000 个采样点；信号至少约 2 秒且需检出 ≥2 个搏动才给指标。采样率填错会直接导致心率按比例错误，单列数据请务必填对。
- 未做真机医疗级验证；手机适配为响应式布局 + 触控 ≥44 px，波形在长信号下按像素列 min-max 抽稀以保峰。

### 数据来源

全部数据为本页数学模型现场合成（参数与种子可见、可复现），或用户在本机导入的 CSV；不引用任何真实患者数据，不联网、不上传。

---

## English

### What it does

1. **Synthetic ECG**: each beat is a sum of Gaussian P/Q/R/S/T waves. Adjustable heart rate (40–160 bpm), HRV amplitude (0–15%), noise, baseline wander, duration (5–30 s), sample rate (125/250/500 Hz), and a deterministic seed (mulberry32). Optional ectopic beats (premature, wide QRS, no P wave, inverted T, compensatory pause). Canvas renders an ECG-paper-style grid with R-peak markers.
2. **QRS detection**: Pan-Tompkins pipeline — baseline removal → 5–15 Hz bandpass → derivative → squaring → ~150 ms moving-window integration → adaptive threshold (signal/noise peak estimates) with 200 ms refractory → R-peak refinement on the original signal → amplitude validation.
3. **Metrics**: beat count, mean HR (60000 ÷ mean RR), RR list, SDNN, RMSSD, pNN50, RR coefficient of variation, min/max RR. Rhythm notes are statistical descriptions only, explicitly not a diagnosis.
4. **Import your CSV**: one numeric column, or `time,value` pairs (comma/semicolon/tab, optional header). Sample rate is inferred from the time column when present; otherwise enter it manually. Empty, non-numeric, too-short, or constant inputs produce clear errors instead of crashing. A downloadable example CSV is provided. Data never leaves the browser.
5. **Export**: results JSON (parameters, R-peak times, metrics, RR list), RR-interval CSV, waveform PNG.
6. **Built-in self-test**: verifies the detection chain against ground truth — clean 60 bpm and 75 bpm signals (fixed seeds) must read within ±1 bpm with RMSSD < 5 ms, plus a noisy 100 bpm case. Pass/fail and numbers are shown on the page.

### Run & test

- Run: single `index.html`, zero dependencies — open it in a browser or host it statically. Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/ecg-lab/
- Test: click "运行内置自检" (built-in self-test) on the page. The algorithm layer is DOM-free pure functions; under Node you can extract the `<script>` block, `node --check` it, or `require` it and call `runSelfTest()` / `synthECG()` / `panTompkins()` against ground truth.

### How it works

- **Model**: beat times are generated beat-by-beat from target HR and HRV jitter; each beat sums five Gaussians (P −160 ms, Q −22 ms, R 0, S +24 ms, T +300 ms), ectopics use a wide-QRS template; 0.25 Hz sinusoidal wander and Gaussian noise are added. mulberry32 makes every run reproducible.
- **Detection**: offline Pan-Tompkins (1985). The bandpass concentrates QRS energy, derivative+squaring emphasises steep slopes, 150 ms integration merges one QRS into a single hump; the threshold adapts from signal/noise peak estimates, a 200 ms refractory prevents double counting, and R peaks are refined on the baseline-removed signal with an amplitude check against noise spikes.
- **Metrics**: SDNN = std of all RR; RMSSD = root mean square of successive RR differences; pNN50 = share of successive differences > 50 ms; CV = SDNN ÷ mean RR.

### Example

- Defaults (72 bpm, 3% HRV, noise 0.02, wander 0.05, 10 s, 250 Hz, seed 42): 11 true beats, 11 detected, mean HR ≈ 71.8 bpm (HRV shifts the realised mean slightly — expected).
- Enable ectopic beats at 20 s to see premature wide QRS complexes, compensatory pauses, and the resulting jump in SDNN/RMSSD.
- The example CSV (`time_s,value`, 250 Hz) can be pasted back into the importer to verify the import path; its sample rate is inferred automatically.

### Limitations

- Gaussian-wave approximation: no real lead morphology, axis, or ST segment; amplitude is dimensionless, not mV.
- Detector assumes a positive dominant R peak in a single lead; inverted QRS, paced rhythms, or heavy EMG artefact may cause missed/false beats. At noise σ ≈ 30% of R amplitude (slider maximum) false detections still occur — always sanity-check the R markers on the waveform.
- CSV cap: 300,000 samples; at least ~2 s and ≥2 detected beats are required for metrics. A wrong sample rate scales the reported HR proportionally.
- Not validated as a medical device on real hardware; mobile layout is responsive with ≥44 px touch targets, and long traces use per-pixel min-max decimation to preserve peaks.

### Data source

All data is synthesised in-page by the model above (parameters and seed visible and reproducible) or imported locally by the user. No real patient data, no network calls, no uploads.
