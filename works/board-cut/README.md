# 板材下料优化器 / Board Cut Optimizer

输入板材尺寸、锯缝 kerf、四边边距 trim 与零件清单（名称/长/宽/数量/可旋转），
自动排版并给出用板数、利用率、废料面积、未排零件及每张板的切割图。
Enter sheet size, saw kerf, edge trim and a parts list; the page packs the parts,
reports sheet count, utilization, waste and unplaced parts, and draws a cutting
diagram per sheet.

- 在线体验 / Live: https://jk1186439-dotcom.github.io/minilab-web/works/board-cut/
- 启动 / Run: 任意静态服务器打开 `index.html`，无构建、无依赖。
  Open `index.html` via any static server; no build step, no dependencies.
- 导出 / Export: 切割图 PNG、零件清单 CSV、方案 JSON（可再导入）；
  分享链接 `?s=<base64url JSON>` 打开即恢复方案，`?kerf=3` 可预设锯缝。

## 原理 / Method

两种启发式各跑多种排序（面积/最长边/长/宽降序）取各自最好结果，再互相比较
（先比未排数，再比用板数，再比利用率），页面同时展示对比表与选用算法：

- 条带排样 Shelf / FFDH：零件逐个塞进已有横条，塞不下开新条、再塞不下开新板。
- Guillotine 自由矩形：维护互不重叠的空闲矩形，按 best-area-fit
  （剩余面积最小）选位，放入后沿一刀切把剩余 L 形拆成两个矩形。

锯缝模型：零件按 (长+kerf)×(宽+kerf) 占位、装进
(可用长+kerf)×(可用宽+kerf) 区域，等价于相邻零件间隔 ≥ kerf、贴边不扣锯缝。
每次重算自动自检：数量守恒、不越界、无重叠且锯缝足够、尺寸与旋转合法。

纯函数 API（验收脚本可用）：
`window.__boardCut.pack({board:{w,h},kerf,trim,parts:[{name,w,h,qty,rotatable}]})`
返回 `{boards,boardCount,utilization,wasteArea,placedCount,totalQty,unplaced,algorithm,comparison,errors}`；
`window.__boardCut.validate(input,result)` 返回 `{ok,checks:[{name,ok,detail}]}`。

## 测试样例 / Test cases

- 板 1000×1000、kerf=0、零件 500×500×4 → 1 张板、利用率 100%。
- 板 1000×1000、零件 1200×300×1 不可旋转 → 未排下，提示尺寸超过板材；
  改为可旋转仍超（1200 > 1000 两边）→ 仍未排下。
- 板 1000×1000、kerf=0、零件 900×400×2 → 1 张板、利用率 72%。
- 预置衣柜示例（2440×1220、kerf=3、13 件）→ 3 张板、利用率约 73.5%。

## 限制 / Limits

二维矩形排样是 NP-hard，本页为启发式近似，不保证全局最优，页面已明确标注。
不考虑木纹连续、封边余量、异形件与余料再利用；单次最多排 1200 件，
超出部分列入未排清单并说明原因。利用率 = 已排零件面积 ÷（用板数 × 整板面积），
边距裁掉的面积计入废料。
Heuristic approximation only — no global-optimality guarantee. Grain continuity,
edge banding and offcut reuse are not modelled. Cap: 1200 pieces per run.

来源 / Sources: Shelf/FFDH 与 Guillotine free-rectangle 为二维装箱经典启发式
（Coffman et al. 条带装箱；Jylänki 的 RectangleBinPack Guillotine 划分思路），
本页为自研实现，未复制第三方代码。
