# 噪声暴露剂量诊断台 · Noise Dose Lab

纯本地噪声暴露计算工具（单文件 `index.html`，无外部依赖、无网络请求）。把一天拆成若干段「声级 dBA + 时长」，按 NIOSH 与 OSHA 两套标准算剂量是否超标、还能待多久、护耳器够不够，并可导出 JSON / CSV / PNG 报告。

- 在线体验（发布后直达）：https://jk1186439-dotcom.github.io/minilab-web/works/noise-dose-lab/
- 状态：暂存开发版，尚未发布。页面预填均为自写示例数据（已标注「示例」），非真实检测数据。
- ⚠️ 本工具按公开标准公式**估算，不替代职业卫生检测**，也不能代替用人单位的噪声监测与听力保护计划。声级请以校准过的声级计 / 个人噪声剂量计实测为准。

## 功能

- **分段输入**：多行「声级 dBA + 时长 小时」，可增删行、实时重算；整行留空自动跳过，半填行明确报错。
- **CSV 批量导入**：粘贴或从文件导入，每行「声级,时长」（可带表头，分隔符支持逗号 / 中文逗号 / 分号 / Tab），逐行报错（行号 + 原因 + 原文），错误行跳过、其余照常导入，不整批失败；无有效行时保留原分段。
- **两套标准切换**：NIOSH（85 dBA/8h、3 dB 交换率）与 OSHA（90 dBA/8h、5 dB 交换率），并有同一组分段的双标准对照表。
- **核心指标**：总剂量%、8 小时 TWA、Leq 能量平均、总时长、各分段允许时长 Ti 与剂量贡献，附 Canvas 横向条形图（带数值标签与 100% 参考线）。
- **剩余允许时长**：给定当前剂量与接下来所处声级，算还能待多久；剂量已达 100% 时为 0 并明确提示。
- **护耳器估算**：输入标称 NRR，按 OSHA 折减口径有效衰减 = (NRR − 7) / 2（下限 0），给出佩戴后各段等效声级、剂量与 TWA；页面标注为估算、实际佩戴贴合影响大。
- **导出**：报告 JSON、明细 CSV（带 BOM）、报告卡 PNG（Canvas 960×640）。
- **本机保存**：全部输入存 `localStorage` 键 `ml_noise_dose_lab_v1`，刷新恢复并重算。数据不上传；清空 / 恢复示例一键完成。
- **错误处理**：空分段、0 / 负时长、声级超出 0–140 dBA、非数字、NRR 超出 0–40、CSV 超 1 MB，均中文报错且不产生 NaN；输入有误时保留上次有效结果并标注。

## 原理公式与标准来源

```
允许时长 Ti = 8 / 2^((L − Lc) / q)（小时）
剂量% = 100 × Σ(Ci / Ti)
TWA = Lc + q × log2(剂量 / 100)（剂量 > 0）
Leq = 10 × log10( Σ t·10^(L/10) / Σt )
剩余允许时长 = (1 − 当前剂量/100) × Ti(目标声级)（剂量 ≥ 100% 时为 0）
护耳器有效衰减 ≈ (NRR − 7) / 2（OSHA 折减估算口径）
```

- **NIOSH**：推荐限值 85 dBA（8 小时 TWA），3 dB 交换率（声级每升 3 dB，允许时长减半）。来源：NIOSH《职业噪声暴露推荐标准》（Criteria for a Recommended Standard: Occupational Noise Exposure, 1998）。
- **OSHA**：允许限值 90 dBA（8 小时 TWA），5 dB 交换率（声级每升 5 dB，允许时长减半）。来源：美国 OSHA 29 CFR 1910.95；其听力保护计划触发水平为 85 dBA TWA（约 50% 剂量，OSHA 口径）。
- **TWA 与 Leq 的区别**：TWA 按所选标准的交换率折算为等效 8 小时平均声级，直接与限值比较；Leq 是纯物理能量平均，与标准无关、也不折算到 8 小时，只描述该时段平均有多响。总时长不足 8 小时时两者差别明显，不可混用。

## 启动 / 测试

- 启动：浏览器直接打开 `index.html` 即可（`file://` 或任意静态服务器）。默认浅色、手机优先（320px 无横向溢出设计，见 test-notes），触控目标 ≥44px，支持 `prefers-reduced-motion`。
- 页面自检：打开页面自动运行 26 条已知答案断言（页面底部「页面自检」），也可点「重新运行自检」；纯函数同时挂在 `window.NoiseDose`（`dose` / `twa` / `leq` / `allowedHours` / `remainingHours` / `protector` / `parseCSV` 等）。
- Node 独立验证：核心纯函数位于 `index.html` 的 `/*CORE_START*/ … /*CORE_END*/` 之间、无 DOM 依赖，可抽取后在 Node 中运行同一套断言。方法与结果见 `../noise-test-notes.md`。

## 示例（自写样例数据）

示例分段：88 dBA×3h + 84 dBA×3h + 76 dBA×2h。

- NIOSH：各段允许时长 4.00 / 10.08 / 64.00 小时，剂量贡献 75.0% + 29.8% + 3.1% = **107.9%（超标）**，TWA 85.33 dBA。
- OSHA：同一组分段剂量 **48.3%**，TWA 84.76 dBA——两套标准结论不同，正是页面做对照的原因。
- Leq（能量平均）= 85.32 dBA。
- 护耳器 NRR 25 → 估算有效衰减 9 dB，佩戴后 NIOSH 剂量降到约 13.5%（估算口径，贴合不良会大打折扣）。

## 限制

- 估算工具，不替代职业卫生检测；声级输入质量决定结果质量，手机 App 测声级误差大，仅作粗略参考。
- 分段模型假设每段声级恒定；脉冲 / 冲击噪声（如锻造、射击）的峰值危害不在本模型内。
- 护耳器 (NRR−7)/2 为群体估算口径，个体实际衰减受佩戴贴合影响极大，不能据此保证不超标。
- CSV 上限 1 MB；真机 / WebKit 未验证（见 test-notes）。

## 数据来源

标准与公式：NIOSH 1998 推荐标准、OSHA 29 CFR 1910.95（公开法规 / 指南）。示例数据：全部自写并在页面标注「示例」。无外部数据、无网络请求。

---

# Noise Dose Lab (English)

A fully local occupational noise-exposure calculator in a single `index.html` (no dependencies, no network requests). Split a day into segments of level (dBA) × duration, and check dose against both NIOSH and OSHA criteria, remaining allowed time, and hearing-protector adequacy; export JSON / CSV / PNG reports.

- Live demo (once published): https://jk1186439-dotcom.github.io/minilab-web/works/noise-dose-lab/
- Status: staged development build, not yet published. Prefilled values are self-written samples (labelled in the UI).
- ⚠️ Estimates from published formulas only — **not a substitute for occupational hygiene measurement** or an employer's hearing-conservation program. Use calibrated sound-level meter / dosimeter readings.

## Features

- **Segment input**: multiple level + duration rows, add/remove, live recompute; fully blank rows are skipped, half-filled rows error clearly.
- **CSV import**: paste or file, one `level,hours` per line (optional header; comma / full-width comma / semicolon / tab separators), per-line errors with line number and reason — bad lines are skipped, the rest still import; if no line is valid the previous segments are kept.
- **Two standards**: NIOSH (85 dBA/8h, 3 dB exchange rate) and OSHA (90 dBA/8h, 5 dB exchange rate), switchable, with a side-by-side comparison table for the same segments.
- **Core metrics**: total dose %, 8-hour TWA, Leq (energy average), total hours, per-segment allowed time Ti and dose contribution, plus a Canvas horizontal bar chart with value labels and a 100% reference line.
- **Remaining allowed time**: from current dose and the next level; returns 0 with an explicit warning once dose ≥ 100%.
- **Hearing protector estimate**: enter labelled NRR; effective attenuation = (NRR − 7) / 2 (OSHA derating, floored at 0), giving protected per-segment levels, dose and TWA. Labelled as an estimate — real fit dominates.
- **Export**: JSON report, detail CSV (with BOM), 960×640 PNG report card drawn on Canvas.
- **Persistence**: all inputs in `localStorage` under `ml_noise_dose_lab_v1`, restored on reload; clear / restore-sample in one tap. Nothing is uploaded.
- **Error handling**: empty segments, zero/negative durations, levels outside 0–140 dBA, non-numeric input, NRR outside 0–40, CSV over 1 MB — all reported in Chinese, never NaN; previous valid results are kept and labelled while input is invalid.

## Formulas and sources

```
Allowed time Ti = 8 / 2^((L − Lc) / q) hours
Dose % = 100 × Σ(Ci / Ti)
TWA = Lc + q × log2(dose / 100)   (dose > 0)
Leq = 10 × log10( Σ t·10^(L/10) / Σt )
Remaining time = (1 − current dose/100) × Ti(next level)   (0 once dose ≥ 100%)
Protector attenuation ≈ (NRR − 7) / 2   (OSHA derating estimate)
```

- **NIOSH**: recommended limit 85 dBA 8-hour TWA, 3 dB exchange rate. Source: NIOSH Criteria for a Recommended Standard: Occupational Noise Exposure (1998).
- **OSHA**: permissible limit 90 dBA 8-hour TWA, 5 dB exchange rate. Source: OSHA 29 CFR 1910.95; hearing-conservation action level 85 dBA TWA (≈50% dose, OSHA basis).
- **TWA vs Leq**: TWA folds exposure into an equivalent 8-hour level using the chosen exchange rate and compares directly with the limit; Leq is the physical energy average over the actual period, standard-independent and not normalised to 8 hours. They differ markedly when total time ≠ 8 hours — do not mix them.

## Run / test

- Open `index.html` in any browser (`file://` or any static server). Light theme by default, mobile-first (designed for 320px without horizontal overflow, see test-notes), ≥44px touch targets, `prefers-reduced-motion` supported.
- The page runs 26 known-answer self-tests on load (bottom card), re-runnable via button; pure functions are also exposed as `window.NoiseDose` (`dose`, `twa`, `leq`, `allowedHours`, `remainingHours`, `protector`, `parseCSV`, …).
- Pure core functions sit between `/*CORE_START*/ … /*CORE_END*/` markers with no DOM dependency and can be extracted and asserted under Node; see `../noise-test-notes.md`.

## Example (self-written sample data)

Sample segments: 88 dBA×3h + 84 dBA×3h + 76 dBA×2h.

- NIOSH: allowed times 4.00 / 10.08 / 64.00 h, contributions 75.0% + 29.8% + 3.1% = **107.9% (over limit)**, TWA 85.33 dBA.
- OSHA: same segments give **48.3%** dose, TWA 84.76 dBA — the two criteria disagree, which is why the page compares them.
- Leq (energy average) = 85.32 dBA.
- Protector NRR 25 → estimated 9 dB attenuation, protected NIOSH dose ≈ 13.5% (estimate only; poor fit erodes this fast).

## Limitations

- Estimation tool, not a substitute for occupational hygiene measurement; output quality follows input level quality — phone-app sound levels are rough at best.
- Segments assume constant level; impulsive/impact noise peak hazards are outside this model.
- (NRR−7)/2 is a population derating estimate; individual attenuation depends heavily on fit and cannot guarantee compliance.
- CSV capped at 1 MB; not verified on real devices / WebKit (see test-notes).

## Data sources

Standards and formulas: NIOSH 1998 criteria document, OSHA 29 CFR 1910.95 (public regulation/guidance). Sample data: entirely self-written and labelled as samples in the UI. No external data, no network requests.
