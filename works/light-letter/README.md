# 给未来寄一束光 · Light Letter

写一句话、选一颗星，立刻知道这束光哪一年抵达，并带走一张光程明信片。Write a sentence, pick a star, and see the year your light arrives.

- 在线体验 Live: https://jk1186439-dotcom.github.io/minilab-web/works/light-letter/
- 玩法 How: 输入一句话（预填示例），选目的地（比邻星/天狼星/织女星，更多目的地里还有牛郎星/大角星/北极星/昴星团/仙女座星系），点「寄往××星」发射；光点沿路径飞行、年份刻度依次亮起，抵达时句子在星光旁浮现。发射后可拖动光点或进度条回看旅程。
- 带走 Take away: 导出 1080×1210 光程明信片 PNG（含句子与抵达时间）、复制分享链接（只编码目的地与光程进度，不含句子）。
- 数据 Data: 光走 1 光年需要 1 年；星距为约数（比邻星约 4.25、天狼星约 8.6、织女星约 25、牛郎星约 16.7、大角星约 36.7、北极星约 440、昴星团约 443 光年，仙女座星系约 250 万光年），不同测量方法结果略有差异，动画为加速示意。
- 本地运行 Run locally: 直接打开 `index.html`，或在仓库根目录 `python3 -m http.server 8127` 后访问 `/works/light-letter/`。
- 技术 Tech: 原生 HTML/CSS/JavaScript + Canvas，无外部数据、无登录；句子只存本地浏览器。
