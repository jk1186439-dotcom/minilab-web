# 齿轮转速挑战 · Gear Speed Challenge

输入轴固定 60 转/分，调四只齿轮的齿数，让末端转速命中目标：点选齿轮上下拖动改齿数，整条传动链实时联动，命中后导出一张传动方案卡。

- 在线体验：https://jk1186439-dotcom.github.io/minilab-web/works/gear-speed/
- 亮点：A 啮合 B、B 与 C 同轴、C 啮合 D 的两级传动；齿轮大小按齿数成正比、中心距随齿数联动、转向交替；目标转速全部取自整数齿数可达集合（每题必有解）；容差为 ±1% 与 ±1 转/分取大者并显示百分比差；导出 PNG 方案卡、复制文字版、分享链接只带齿数与目标（`?a=30&b=10&c=20&d=20&t=180`）、撤销一步、已命中目标数本地记录。
- 口径：输出转速 = 60 × (A÷B) × (C÷D)，两次外啮合输出与输入同向；动画转速为示意，输出超过 240 转/分时自动慢动作并标注倍率，比例不变；齿数范围 10–40。
- 运行：直接打开 `index.html`，或在仓库根目录 `python3 -m http.server` 后访问 `/works/gear-speed/`。零依赖、零外部资源。

Tune four gear tooth counts to hit a target output speed from a fixed 60 rpm input. Drag a gear to resize it and watch the whole two-stage train react; export a PNG scheme card or share a link carrying only tooth counts and target.
