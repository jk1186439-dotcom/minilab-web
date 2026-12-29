# 柜门打开还剩多宽 · Clear Passage

拖动柜门把手打开衣柜门，立刻知道过道还剩多宽、能不能侧身过，并带走一张平面示意卡。Drag the wardrobe door open and see how much passage is left.

- 在线体验 Live: https://jk1186439-dotcom.github.io/minilab-web/works/clear-passage/
- 玩法 How: 首屏是俯视平面图（标准户型 3.3m + 1.5m 床、柜门半开 60°），拖粉色把手或角度滑杆开门，净宽尺寸线随门扇被挤短、绿黄红变色；可换小卧室预设，改房间总宽（260–420cm）、衣柜深度（55/60/65cm）、对面家具（1.5m 床/1.8m 床/书桌 60cm）。门扇顶到对面家具时把手会卡住并提示。
- 带走 Take away: 导出 1080×1250 平面示意卡 PNG（尺寸标注+判断）、复制分享链接（编码房间宽/柜深/家具/角度，朋友打开同一张平面图）。
- 计算 Math: 净宽 = 房间总宽 − 柜深 − 对面家具宽 − 45cm×sin(开门角度)；门扇投影超过过道时角度卡在 asin(过道/45°) 处。单扇门宽 45cm、床正对柜门为示意建模，实际以自家门扇与家具位置为准；通行判断（≥70 轻松过、50–70 正面过、38–50 侧身过、<38 基本过不去）为一般生活参考，不是建筑规范。
- 本地运行 Run locally: 直接打开 `index.html`，或在仓库根目录 `python3 -m http.server 8127` 后访问 `/works/clear-passage/`。
- 技术 Tech: 原生 HTML/CSS/JavaScript + SVG，无外部数据、无登录；状态只存本地浏览器。
