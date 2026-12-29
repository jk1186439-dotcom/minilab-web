# 几道菜同时上桌 · Serve Together

选好今晚几道菜、拖动开饭时间，立刻拿到一张倒推到分钟的操作顺序表：双手同时只做一件事，两个灶眼和烤箱互不打架。

- 在线体验：https://jk1186439-dotcom.github.io/minilab-web/works/serve-together/
- 亮点：12 道家常菜点选（1–6 道）、开饭时间滑杆实时倒推重排、手速三档、每道菜占用时段色带、按时刻排列可勾选的操作顺序表（进度本地保存）、导出 PNG 顺序表、复制文字版、分享链接只带菜品编号与开饭时间。
- 算法：尝试所有菜品排入顺序（最多 720 种），逐分钟区间容量检测（需动手 1 / 灶眼 2 / 烤箱 1），取总跨度与提前出锅惩罚最小的排程；时长为家常估算，含预热与装盘。
- 运行：直接打开 `index.html`，或在仓库根目录 `python3 -m http.server` 后访问 `/works/serve-together/`。零依赖、零外部资源，照片与勾选不离开设备。

Pick tonight's dishes and a serving time; get a minute-by-minute cooking sequence reverse-scheduled so one pair of hands, two burners and one oven never collide. Export as PNG, copy as text, or share a link carrying only dish ids and serving time. Durations are home-cooking estimates.
