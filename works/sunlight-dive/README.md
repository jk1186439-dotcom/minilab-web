# 拖着阳光下潜 · Sunlight Dive

上下拖动海水剖面，从海面一路潜到 10,935 米的挑战者深渊：阳光还剩多少、水压有多大、水温多低、谁住在这里，实时算给你看；停在喜欢的深度，导出一张深度明信片。

- 在线体验：https://jk1186439-dotcom.github.io/minilab-web/works/sunlight-dive/
- 亮点：对数深度刻度（浅海也有行程）、拖动/滑杆/滚轮/地标金点四种下潜方式、阳光光柱随深度熄灭、1,000 米处「光熄灭」瞬间、生物发光点、海洋雪、8 个著名深度地标直达、导出 PNG 明信片、复制文字版、分享链接只带深度数值（`?d=3800`）。
- 口径：分层采用 NOAA 常用划分；阳光按清澈大洋典型衰减估算（约 200 米剩 1%），非实测；水压按每 10 米约 1 个大气压近似；水温与生物为大致区间/常见类群示意。地标深度见页面脚注。
- 运行：直接打开 `index.html`，或在仓库根目录 `python3 -m http.server` 后访问 `/works/sunlight-dive/`。零依赖、零外部资源。

Drag through a seawater cross-section from the surface to the 10,935 m Challenger Deep; watch sunlight fade, pressure climb and residents change by zone. Export a depth postcard PNG or share a link carrying only the depth. Sunlight and pressure are labelled estimates (NOAA zone boundaries).
