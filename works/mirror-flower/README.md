# 三面镜子送光 · Mirror Flower

转动三面镜子，把一束光折进黑暗里让花开。Rotate three mirrors to fold a beam of light through the dark until the flower blooms.

- 在线体验 Live: https://jk1186439-dotcom.github.io/minilab-web/works/mirror-flower/
- 玩法 How: 按住镜子拖动旋转（或点选后用 ±1°/±5° 按钮），光按反射定律实时折射，墙会挡光；三关都有精确解，拖动角度吸附 5° 整数倍方便对齐。
- 带走 Take away: 导出 1080×1210 开花卡 PNG、复制分享链接（只编码关卡与角度）、复制/粘贴挑战码（如 `MIRROR-L1-45-45--45`）复现同一关。
- 本地运行 Run locally: 直接打开 `index.html`，或在仓库根目录 `python3 -m http.server 8127` 后访问 `/works/mirror-flower/`。
- 技术 Tech: 原生 HTML/CSS/JavaScript + Canvas 光线求交与反射，无外部数据、无登录；进度存本地浏览器。
