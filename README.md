# MiniLab 微效工坊 · MiniLab
79 个质量收录作品（八大分类：动画特效/UI组件/3D交互/数据图表/实用工具/趣味互动/产品案例/AI工具），含 47 个旗舰，全部可实际体验、调参、复制代码（HTML/Vue/React）、复制 AI 提示词，并可加入效果组合器拼页面原型。

在线体验 Online: https://jk1186439-dotcom.github.io/minilab-web/  最新作品 New: 《曝光三脚诊断台》Exposure Lab — EV 诊断、等效曝光表、景深/超焦距、星轨安全快门与 ND 长曝光。直达 Direct: https://jk1186439-dotcom.github.io/minilab-web/works/exposure-lab/ ；上一作《滤波器实测诊断台》https://jk1186439-dotcom.github.io/minilab-web/works/filter-lab/ ；再上一作《板材下料优化器》https://jk1186439-dotcom.github.io/minilab-web/works/board-cut/ ；《房间混响诊断台》https://jk1186439-dotcom.github.io/minilab-web/works/rt60-room/ ；《跨城通话黄金档》https://jk1186439-dotcom.github.io/minilab-web/works/call-window/ ；上一作《字幕重叠一键修》https://jk1186439-dotcom.github.io/minilab-web/works/subtitle-fix/ ；《阳台花历》https://jk1186439-dotcom.github.io/minilab-web/works/balcony-bloom/ ；《弯道起跑线》https://jk1186439-dotcom.github.io/minilab-web/works/stagger-start/ ；《柜门打开还剩多宽》https://jk1186439-dotcom.github.io/minilab-web/works/clear-passage/ ；《给未来寄一束光》https://jk1186439-dotcom.github.io/minilab-web/works/light-letter/ ；《三面镜子送光》https://jk1186439-dotcom.github.io/minilab-web/works/mirror-flower/ ；《齿轮转速挑战》https://jk1186439-dotcom.github.io/minilab-web/works/gear-speed/ ；《拖着阳光下潜》https://jk1186439-dotcom.github.io/minilab-web/works/sunlight-dive/ ；《几道菜同时上桌》https://jk1186439-dotcom.github.io/minilab-web/works/serve-together/ ；《把晚霞织成围巾》https://jk1186439-dotcom.github.io/minilab-web/works/sunset-scarf/
本地运行：直接打开 index.html，或 `python3 -m http.server 8125` 后访问 http://127.0.0.1:8125/
构建：parts/ 为源码分片，`python3 build.py` 生成单文件 index.html。测试：`node tests/selfcheck.js`。


## 变更日志 Changelog
- 2026-12-31 02:00 轮：新增《曝光三脚诊断台》（79 作/47 旗舰，直达 works/exposure-lab/）：EV100 诊断、等效曝光表、景深/超焦距、500法则与NPF星轨、ND 换算与计时、PNG/CSV/JSON 导出与分享链接；全部 78 件旧作详情页新增「演示与复盘」：基线差异对比、演示模式计时、批注笔记、嵌入代码生成器、个人评分复盘。
- 2026-12-31 00:00 轮：新增《滤波器实测诊断台》（78 作/46 旗舰，直达 works/filter-lab/）：扫频 CSV 导入/粘贴、一阶 RC 低通/高通 fc 最小二乘拟合、幅相曲线、残差与异常点诊断、稳健重拟合、PNG/CSV/JSON 导出与分享链接。
- 2026-12-30 22:00 轮：新增《板材下料优化器》（77 作/45 旗舰，直达 works/board-cut/）；全部 76 件旧作详情页新增「交付与体检」：状态分享链接、自动草稿恢复、性能自测报告、触控与无障碍体检、验收清单；修复上轮方案状态恢复多项问题（data-table 等 9 件补齐）。
- 2026-12-30 20:00 轮：新增《房间混响诊断台》（76 作/44 旗舰）；全部作品详情页新增「我的方案」：命名方案库、方案文件导入导出、撤销/重做、A/B 对比、种子随机探索（含无控件作品操作回放）；参数拖动时代码预览改为防抖刷新。
