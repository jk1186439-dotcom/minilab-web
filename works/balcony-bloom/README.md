# 阳台花历 · Balcony Bloom

点选你阳台的植物，立刻看清哪几个月没花开、补哪一盆能填上空档，带走一张全年花历。Tap your balcony plants to see which months have no blooms, which one pot fills the gap, and take away a year-round bloom calendar.

- 在线体验 Live: https://jk1186439-dotcom.github.io/minilab-web/works/balcony-bloom/
- 玩法 How: 首屏是示例阳台（月季+茉莉+菊花，已标注示例），12 个月格子亮起有花月份、灰色标出空档（12、1、2、3 月）。点选/取消 18 种常见阳台花卉，花历实时变化；「补一盆」在未选植物里选覆盖空档最多的一盆（并列选花期较短者），一键加入并逐格点亮被填上的月份；可撤销、清空、回到示例。
- 带走 Take away: 导出 1080×1350 全年花历 PNG（12 月格+每盆花期条+口径说明）、复制分享链接（只编码植物编号，如 `?p=rose,jasmine,chrysanthemum`）。
- 数据口径 Data: 18 种常见阳台花卉的常见花期月份，按北半球温带、露天阳台、常规养护的常见品种整理，只到月份；因品种、气候、养护而异，非保证，热带/高寒/温室反季节栽培不适用。
- 本地运行 Run locally: 直接打开 `index.html`，或在仓库根目录 `python3 -m http.server 8127` 后访问 `/works/balcony-bloom/`。
- 技术 Tech: 原生 HTML/CSS/JavaScript + Canvas，无外部数据、无登录；选择只存本地浏览器，分享链接参数优先于本地记录。
