# 跨城通话黄金档 · Call Window

选两座城、甩动时间线，立刻看清对方几点、两边都醒着的通话时段，导出通话卡发给对方。Pick two cities, fling the timeline, see what time it is over there and when you are both awake, then export a call card.

- 在线体验 Live: https://jk1186439-dotcom.github.io/minilab-web/works/call-window/
- 玩法 How: 首屏是北京 ↔ 伦敦示例（现在时刻）。两条 24 小时横条按第一座城时间排布、按各自昼夜着色，绿色段是两边都醒着的黄金档。拖动或甩动竖线选时刻，两城时钟与结论实时联动；可换 16 座城、交换两城、切换清醒预设（常规 8–22 / 宽松 7–23 / 夜猫子 10–24）、跳到下一个黄金档、回到现在。方向键与滑杆也可调时刻。
- 带走 Take away: 导出通话卡 PNG（1080×1080，含黄金档与选定时刻）、复制分享链接（只编码两城+时刻+预设，对方打开恢复这一刻）、复制文字版。
- 口径 Notes: 时区偏移与夏令时按浏览器内置 IANA 时区数据库、依当前日期真实计算（Intl），不写死偏移；分享链接编码绝对时刻，隔天打开仍是同一刻。清醒时段是生活参考而非作息规范。选到同一座城会自动交换，不会出现重复城市。
- 本地运行 Run locally: 直接打开 `index.html`，或在仓库根目录 `python3 -m http.server 8127` 后访问 `/works/call-window/`。
- 技术 Tech: 原生 HTML/CSS/JavaScript，无外部数据、无登录；选择保存在本地浏览器，分享链接不含个人信息。
