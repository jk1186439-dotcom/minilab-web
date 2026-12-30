# 房间混响诊断台 RT60 / Room Reverberation (RT60) Estimator

输入房间尺寸、各面材料与人数，用 Sabine 与 Eyring 公式估算混响时间 RT60，
对照用途目标区间，算出还差多少吸声量、约需加多少平方米吸声板。
Enter room dimensions, surface materials and occupancy to estimate RT60 with the
Sabine and Eyring formulas, compare against target ranges, and compute how much
additional absorption (m² of panels) is needed.

- 在线体验 / Live: https://jk1186439-dotcom.github.io/minilab-web/works/rt60-room/
- 启动 / Run: 任意静态服务器打开 `index.html`，无构建、无依赖。
  Open `index.html` via any static server; no build step, no dependencies.
- 测试 / Test: 验收样例 5×4×3 m、全 α=0.10、无人 → A=9.40 sabins，
  Sabine ≈1.03 s、Eyring ≈0.98 s；分享链接带同样参数可复现。

## 原理 / Method

- Sabine: RT60 = 0.161·V / A，A = Σ(面积×α) + 人数×0.45 + 吸声板面积×0.85
- Eyring: RT60 = 0.161·V / (−S·ln(1−ᾱ))，平均 α 较高时更准
- 材料 α 为 500 Hz 附近典型参考值；目标区间为经验参考，非规范条文。
  Absorption coefficients are typical ~500 Hz reference values; target ranges
  are practical guidance, not building-code requirements.

## 限制 / Limits

估算而非实测：假设声场扩散、吸声均匀；狭长/耦合空间、低频驻波主导的
小房间误差明显。材料实际 α 随频率与安装方式可变化 ±50%。
Estimate only, not a measurement; diffuse-field assumption applies.

来源 / Sources: Sabine/Eyring 公式为建筑声学标准公式；材料 α 量级参考
公开声学资料的常见取值，本页数值为参考估算并已标注。
