# 债券久期凸性诊断台 · Bond Duration & Convexity Lab

固定票息债券的现金流折现定价与利率风险诊断：全价、Macaulay 久期、修正久期、凸性、DV01、当前收益率，收益率冲击表（精确重定价 vs 久期近似 vs 久期+凸性近似），现金流表，价格–收益率曲线。单文件、零外部资源、默认浅色、手机优先，全部计算在本机浏览器完成。

A cash-flow-discounting bond pricer and interest-rate-risk lab: full (dirty) price, Macaulay duration, modified duration, convexity, DV01 and current yield, a yield-shock table (exact repricing vs duration approximation vs duration+convexity approximation), a cash-flow table, and a price–yield curve. Single file, zero external resources, light theme by default, mobile-first; all computation runs locally in the browser.

## 使用 · Usage

直接用浏览器打开 `index.html` 即可，无需构建或服务器。改任意输入即时重算；参数自动存入 localStorage。

Open `index.html` in a browser — no build step or server needed. Every input recalculates instantly; parameters persist in localStorage.

- 输入 / Inputs：面值、票面利率 %、到期年数、付息频率（每年 1/2/4 次）、市场收益率 YTM %。到期年数 × 付息频率须为整数期。
- 预设 / Presets：平价债、溢价债、折价债、零息债、30 年长期债。
- 导出 / Export：CSV（冲击表 + 现金流表）、JSON（参数 + 结果，可再导入恢复）、曲线 PNG。
- 导入 / Import：选择本页导出的 JSON 文件恢复参数。
- 自检 / Self-test：一键运行 5 项已知答案校验（见下）。

## 假设与边界 · Assumptions & limits

- **结算日恰在付息日估值**：全价 = 净价，应计利息为 0。结算日在付息日之间时需另计应计利息，本页不处理。
- 不含税费、交易成本、违约/信用利差、赎回/回售等含权条款；单收益率（YTM）折现，无收益率曲线期限结构。
- 教学与校验工具，非投资建议。

- **Valuation on a coupon date**: dirty price = clean price, accrued interest = 0. Between coupon dates accrued interest would apply; not handled here.
- No taxes, fees, default/credit spread, or embedded options; single-yield (YTM) discounting, no term structure.
- Educational/verification tool, not investment advice.

## 公式 · Formulas

记面值 F、年票面利率 c、到期年数 T、每年付息 m 次、收益率 y；N = T·m，每期票息 C = F·c/m。

```
P       = Σ CF_k / (1 + y/m)^k                      k = 1..N
D_mac   = Σ (k/m) · PV_k / P                       （年 / years）
D_mod   = D_mac / (1 + y/m) = −(1/P)·dP/dy
Convexity = (1/P)·d²P/dy² = Σ [k(k+1)/m² · CF_k/(1+y/m)^(k+2)] / P
DV01    = D_mod · P · 0.0001
Current yield = F·c / P
ΔP/P ≈ −D_mod·Δy            （久期近似 / duration approx.）
ΔP/P ≈ −D_mod·Δy + ½·Convexity·(Δy)²   （久期+凸性 / with convexity）
```

## 已知答案自检 · Known-answer self-test

1. 平价债券：面值 100、票息 5%、收益率 5%、5 年年付 → 价格 100.00。
2. 零息债券：票息 0、收益率 5%、5 年年付 → 价格 78.3526，Macaulay 久期 5.00 年。
3. 修正久期恒等式：D_mod = D_mac / (1 + y/m)。
4. 收益率 +200bp：价格下降，且凸性近似误差 < 久期近似误差。
5. DV01 = D_mod × 价格 × 0.0001，且与 ±1bp 中心差分重定价一致（相对差 < 0.1%）。

纯算法层（`validateBond` / `priceAtYield` / `analyzeBond` / `shockTable` / `runSelfTest`）无 DOM 依赖，可在 Node 中抽取验证。

## 错误处理 · Error handling

负面值/零面值、负票息、零年限、年限×频率非整数期、收益率 ≤ −100% 等均给出中文提示并停止计算，不崩溃；修正后自动恢复。
