# 曝光三脚诊断台 · Exposure Lab

摄影曝光诊断工具：光圈、快门、ISO 三者联动，改任意输入实时重算。单文件 `index.html`，零外部资源，默认浅色，手机优先，全部本地计算。

A photography exposure diagnostic tool: aperture, shutter and ISO interact; every result recomputes live. Single-file `index.html`, zero external resources, light theme by default, mobile-first, fully local.

## 功能 / Features

1. **EV 诊断** — `EV100 = log2(N²/t)`；所需 EV = 场景EV100 + log2(ISO/100)；过曝档数 = 所需EV − 当前EV（正=过曝，负=欠曝）。场景预设为参考值。
2. **等效曝光表** — 固定当前 EV，列标准光圈档位（f/1–f/32）及对应快门，高亮当前档，点击任意行载入。
3. **景深与超焦距** — `H = f²/(N·c) + f`；近界 `s(H−f)/(H+s−2f)`；远界 `s(H−f)/(H−s)`（s≥H 时无穷）。弥散圆预设：全画幅 0.029mm / APS-C 0.019mm / M43 0.015mm，可自定义；对数刻度可视化条。
4. **星轨 / 手持** — 500 法则 `t ≈ 500/(f·裁切系数)`；NPF 简化式 `t = (35N + 30p)/(f·cosδ)`（p 像元间距 μm、δ 赤纬，近似式）；手持参考 `t ≈ 1/(f·裁切系数)`，可计防抖档数。
5. **ND 长曝光** — `t′ = t·2^(ND档数)`，含倒计时参考。
6. **导出与分享** — PNG 卡片、CSV 等效表、JSON 报告、复制结论、分享链接 `#s=base64url` 恢复全部输入。坏输入（0/负数/空）明确报错，不产生 NaN。

## 自检样例 / Verified examples

页面内置自检并显示结果，样例经独立核算：

| 样例 | 期望 | 公式 |
|---|---|---|
| f/16, 1/125, ISO100 | EV100 ≈ 14.97 | log2(256×125)=log2(32000) |
| f/2.8, 1/60 | EV ≈ 8.88 | log2(7.84×60) |
| f=50mm, N=8, c=0.029 | H ≈ 10.83m | 2500/(8×0.029)+50 mm |
| ND10 档, 1/125 | 8.192s | (1/125)×2^10 |
| f=50, N=8, s=5m | 景深 ≈ 3.43m–9.25m | 近/远界公式 |
| 500 法则 24mm 全画幅 | ≈ 20.83s | 500/24 |
| NPF 简化 N=2.8, p=4, f=24, δ=0 | ≈ 9.08s | (98+120)/24 |

## 使用 / Usage

直接打开 `index.html`，或任意静态服务器托管本目录。纯函数 API 暴露为 `window.__exposureLab`（`ev100`、`equivalents`、`hyperfocal`、`dof`、`ndShutter`、`starTrail`、`handheld`、`selfCheck` 等），供自动化验收。

## 限制 / Limitations

场景 EV 预设、500 法则、NPF 简化式、手持公式均为近似参考，不替代测光与实拍验证；ND 实际密度以滤镜标注/实测为准；景深取决于所选弥散圆标准与观看尺寸。
