# 库存订货诊断台 · EOQ Lab

纯本地库存订货计算工具（单文件 `index.html`，无外部依赖、无网络请求）。输入年需求、订货成本与持有成本，得到经济订货批量、成本曲线与敏感性、安全库存与再订货点、数量折扣推荐档，并可 CSV 批量多物料、导出 JSON / CSV / PNG 报告。

> 状态：暂存开发版，尚未发布。页面预填均为自写示例数据（已标注「示例」），非真实经营数据。公式为运筹学公开模型。

## 功能

- **EOQ 基本模型**：年需求 D、单次订货成本 S、单位年持有成本 H。H 两种填法互斥二选一：直接填 H，或单价 × 持有率。输出 EOQ、年订货次数、订货周期天数、年订货成本、年持有成本、年相关总成本，并实时验证最优点两成本相等。
- **成本曲线**：Canvas 画订货成本 / 持有成本 / 总成本随订货量 Q（EOQ/4 到 EOQ×4，线性刻度）的 U 形曲线，虚线标 EOQ、圆点标最低点。
- **敏感性表**：Q 偏离 −50% / −20% / 0 / +20% / +50% / +100% 时的年相关总成本与增幅。
- **安全库存与再订货点**：日均需求 μd、日需求标准差 σd、提前期 L、服务水平 90/95/97.5/99%（z=1.2816/1.6449/1.9600/2.3263，正态假设，页面已注明）；可选填提前期标准差 σL 给出计波动版。
- **数量折扣**：可编辑档位（起订量 + 单价，可增删，默认示例 3 档），逐档算可行最优 Q 与含采购成本的年总成本，推荐最低档并说明省多少。
- **CSV 批量**：粘贴或导入 CSV（列：名称,D,S,H，表头可有可无，名称含逗号用双引号），逐行算 EOQ / 次数 / 周期 / 总成本，错误行逐行报错不中断；导出结果 CSV（带 BOM）。
- **导出**：报告 JSON、汇总 CSV（带 BOM）、报告卡 PNG（Canvas 960×600）。
- **本机保存**：全部输入存 `localStorage` 键 `ml_eoq_lab_v1`，刷新恢复并重算。数据不上传。
- **错误处理**：D/S/H ≤ 0、空值、非数字、折扣档单价递增、CSV 超 1 MB 或超 5000 行，均中文报错并保留旧结果。

## 原理公式（运筹学公开模型）

```
EOQ = √(2DS/H)
年订货次数 = D/EOQ；订货周期 = 365 ÷ 年订货次数（天）
年订货成本 = (D/Q)·S；年持有成本 = (Q/2)·H；年相关总成本 = 两者之和（不含采购成本）
最优点 Q=EOQ 处：年订货成本 = 年持有成本
敏感性：k=Q/EOQ 时总成本增幅 = 0.5×(k + 1/k) − 1（与 D/S/H 取值无关）
安全库存 SS = z·σd·√L；再订货点 ROP = μd·L + SS
计提前期波动：SS = z·√(L·σd² + μd²·σL²)
数量折扣逐档：Q = max(EOQ, 该档起订量)；年总成本 = D×单价 + (D/Q)·S + (Q/2)·H
```

模型假设：EOQ 假设需求均匀恒定、提前期固定、不允许缺货、整批到货；安全库存假设提前期内需求近似正态分布。需求季节性强、间歇性或易腐品需另行建模，结果仅供参考。

## 启动 / 测试

- 启动：浏览器直接打开 `index.html` 即可（`file://` 或任意静态服务器）。默认浅色、手机优先（320px 无横向溢出，见 test-notes），触控目标 ≥44px，支持 `prefers-reduced-motion`。
- 页面自检：打开页面自动运行 23 条已知答案断言（页面底部「页面自检」），也可点「重新运行自检」。
- Node 独立验证：核心纯函数位于 `index.html` 的 `/*CORE_START*/ … /*CORE_END*/` 之间、无 DOM 依赖，可抽取后在 Node 中运行同一套断言。方法与结果见 `../eoq-test-notes.md`。

## 示例（自写样例数据）

- D=12000、S=60、H=3 → EOQ=692.82 件，年订货 17.32 次，周期 21.07 天，年订货成本 = 年持有成本 = 1039.23 元，年相关总成本 2078.46 元。
- μd=40、σd=8、L=5、服务水平 95% → 安全库存 29.42 件，再订货点 229.42 件。
- 折扣示例（0 件起 10 元 / 500 件起 9.5 元 / 1000 件起 9 元）→ 推荐第 3 档订 1000 件，年总成本（含采购）110220.00 元。

## 限制

- EOQ / 安全库存为经典模型估算，不含缺货成本、批量约束（整箱/整车）、保质期与多仓调拨；实际下单取整的成本影响见敏感性表。
- 安全库存基于正态假设；偏态或间歇需求时偏差较大。
- 数量折扣假设各档 H 相同（持有成本不随单价变化）；若 H 按单价比例计，请用「单价 × 持有率」逐档核对。
- CSV 上限 1 MB / 5000 行；真机 / WebKit 未验证（见 test-notes）。

## 数据来源

公式：运筹学（operations research）公开经典模型——经济订货批量 EOQ、安全库存与再订货点、数量折扣。示例数据：全部自写并在页面标注「示例」。无外部数据、无网络请求。

---

# EOQ Lab (English)

A fully local inventory-ordering calculator in a single `index.html` (no dependencies, no network requests). Enter annual demand, ordering cost and holding cost to get the economic order quantity, cost curves with sensitivity, safety stock and reorder point, a quantity-discount recommendation, CSV batch processing, and JSON / CSV / PNG export.

> Status: staged development build, not yet published. Prefilled values are self-written samples (labelled in the UI). Formulas are standard operations-research models.

## Features

- **EOQ model**: annual demand D, ordering cost S, unit holding cost H per year — H either entered directly or as unit price × holding rate (mutually exclusive). Outputs EOQ, orders per year, cycle days, annual ordering / holding / relevant total cost, with a live check that ordering cost equals holding cost at the optimum.
- **Cost curves**: Canvas plot of ordering, holding and total cost vs order quantity Q (EOQ/4 to EOQ×4, linear scale), EOQ marked with a dashed line and the minimum dotted.
- **Sensitivity table**: total-cost increase at Q deviations of −50% / −20% / 0 / +20% / +50% / +100%.
- **Safety stock & reorder point**: mean daily demand μd, daily-demand σd, lead time L, service level 90/95/97.5/99% (z = 1.2816/1.6449/1.9600/2.3263, normal assumption, stated in the UI); optional lead-time σL variant.
- **Quantity discounts**: editable tiers (minimum quantity + unit price, add/remove rows, 3 sample tiers by default); per-tier feasible optimal Q and annual total cost including purchase cost; lowest tier recommended with savings.
- **CSV batch**: paste or import CSV (`name,D,S,H`, header optional, quoted names supported); per-row EOQ / orders / cycle / total cost, bad rows reported individually without aborting; export results CSV (with BOM).
- **Export**: JSON report, summary CSV (with BOM), 960×600 PNG report card drawn on Canvas.
- **Persistence**: all inputs in `localStorage` under `ml_eoq_lab_v1`, restored on reload. Nothing is uploaded.
- **Error handling**: D/S/H ≤ 0, empty or non-numeric input, increasing discount prices, CSV over 1 MB or 5000 rows — all reported in Chinese with previous results kept.

## Formulas (standard OR models)

```
EOQ = √(2DS/H)
Orders/year = D/EOQ; cycle = 365 ÷ orders/year (days)
Ordering cost = (D/Q)·S; holding cost = (Q/2)·H; relevant total = sum (excl. purchase)
At Q = EOQ: ordering cost = holding cost
Sensitivity: with k = Q/EOQ, total-cost increase = 0.5×(k + 1/k) − 1
Safety stock SS = z·σd·√L; reorder point ROP = μd·L + SS
With lead-time variability: SS = z·√(L·σd² + μd²·σL²)
Discount tier: Q = max(EOQ, tier minimum); annual total = D×price + (D/Q)·S + (Q/2)·H
```

Assumptions: EOQ assumes constant uniform demand, fixed lead time, no shortages, whole-batch replenishment; safety stock assumes approximately normal lead-time demand. Strongly seasonal, intermittent or perishable demand needs a different model.

## Run / test

- Open `index.html` in any browser (`file://` or any static server). Light theme by default, mobile-first (320px no horizontal overflow, see test-notes), ≥44px touch targets, `prefers-reduced-motion` supported.
- The page runs 23 known-answer self-tests on load (bottom card), re-runnable via button.
- Pure core functions sit between `/*CORE_START*/ … /*CORE_END*/` markers with no DOM dependency and can be extracted and asserted under Node; see `../eoq-test-notes.md`.

## Example (self-written sample data)

- D=12000, S=60, H=3 → EOQ 692.82 units, 17.32 orders/year, 21.07-day cycle, ordering = holding = ¥1039.23/year, relevant total ¥2078.46/year.
- μd=40, σd=8, L=5, 95% service → safety stock 29.42 units, reorder point 229.42 units.
- Discount sample (¥10 from 0 / ¥9.5 from 500 / ¥9 from 1000) → tier 3 at 1000 units recommended, ¥110220.00/year including purchase.

## Limitations

- Classic-model estimates only: no shortage cost, pack-size / truckload constraints, shelf life, or multi-warehouse transfers; rounding impact is in the sensitivity table.
- Safety stock rests on the normal assumption; skewed or intermittent demand will deviate.
- Discount tiers share one H (holding cost independent of unit price); if H scales with price, re-check per tier via price × rate.
- CSV capped at 1 MB / 5000 rows; not verified on real devices / WebKit (see test-notes).

## Data sources

Formulas: standard public operations-research models (EOQ, safety stock / reorder point, quantity discounts). Sample data: entirely self-written and labelled as samples in the UI. No external data, no network requests.
