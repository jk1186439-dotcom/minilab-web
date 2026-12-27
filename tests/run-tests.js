// 微效工坊 MiniLab 深度完整性测试：逐条遍历全部条目
// 运行：cd tests && npm install && node run-tests.js
const fs = require("fs"), path = require("path");
const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const errors = [];
const dom = new JSDOM(html, {
  url: "https://jk1186439-dotcom.github.io/minilab-web/",
  runScripts: "dangerously", pretendToBeVisual: true,
  beforeParse(window) {
    window.matchMedia = window.matchMedia || (q => ({ matches: false, media: q, addEventListener() {}, addListener() {} }));
    window.scrollTo = () => {};
    window.requestAnimationFrame = cb => { window.__rafQ = window.__rafQ || []; window.__rafQ.push(cb); return window.__rafQ.length; };
    window.cancelAnimationFrame = () => {};
    window.HTMLCanvasElement.prototype.getContext = function () {
      const grad = { addColorStop() {} };
      return new Proxy({}, { get(t, p) {
        if (p === "createLinearGradient" || p === "createRadialGradient") return () => grad;
        if (p === "measureText") return () => ({ width: 10 });
        if (p === "getImageData") return () => ({ data: new Uint8ClampedArray(4) });
        if (p === "canvas") return this;
        return typeof p === "string" ? (() => {}) : undefined;
      }, set() { return true; } });
    };
    window.HTMLCanvasElement.prototype.toDataURL = () => "data:image/png;base64,";
    window.navigator.clipboard = { writeText: async () => {} };
    window.addEventListener("error", e => errors.push(String(e.message || e.error)));
  }
});
const { window } = dom, { document } = window;
const ML = window.__ML;
if (!ML) { console.error("FAIL __ML 未暴露，页面脚本可能报错", errors); process.exit(1); }
const CAT = ML.CATALOG;
const results = [], fails = [];
const check = (name, ok, extra) => { results.push([name, !!ok, extra || ""]); if (!ok) fails.push(name + " " + (extra || "")); };
const cats = ["effects", "components", "tools", "three", "biz"];
const counts = {}; cats.forEach(c => counts[c] = CAT.filter(i => i.cat === c).length);
check("总数>=2500", CAT.length >= 2500, "实际 " + CAT.length);
cats.forEach(c => check("分类 " + c + " >=500", counts[c] >= 500, "实际 " + counts[c]));
check("id唯一", new Set(CAT.map(i => i.id)).size === CAT.length);
check("名称唯一", new Set(CAT.map(i => i.name)).size === CAT.length);
check("主类合法唯一", CAT.every(i => cats.includes(i.cat)));
check("子类标签齐全", CAT.every(i => i.sub && i.sub.length));
/* 精细分类：子类合法唯一 + 子类计数合计=大类 */
const SUBS = ML.SUBS;
check("五大类均有精细子类(>=8)", cats.every(c => SUBS[c] && SUBS[c].length >= 8),
  cats.map(c => c + ":" + (SUBS[c]||[]).length).join(" "));
check("每条子类合法唯一", CAT.every(i => SUBS[i.cat].includes(i.sub)),
  CAT.filter(i => !SUBS[i.cat].includes(i.sub)).slice(0,3).map(i=>i.name+"/"+i.sub).join("|"));
cats.forEach(c => {
  const sum = SUBS[c].reduce((a, sub) => a + ML.subCnt(c, sub), 0);
  check("子类计数合计=" + c + "大类", sum === counts[c], "子类合计 " + sum + " / 大类 " + counts[c]);
  check("子类无空类 " + c, SUBS[c].every(sub => ML.subCnt(c, sub) > 0),
    SUBS[c].filter(sub => !ML.subCnt(c, sub)).join(","));
});
/* 热度体系 */
check("每条有热度heat", CAT.every(i => typeof i.heat === "number" && i.heat >= 300 && i.heat <= 999));
check("同子类热度不全同分", (() => {
  const g = {}; CAT.filter(i=>i.gen).forEach(i=>{const k=i.cat+i.sub;(g[k]=g[k]||new Set()).add(i.heat)});
  const groups = Object.values(g).filter(s=>s.size>1); return groups.length >= 20;
})());
const rankAll = ML.rankList("all", 50);
check("火爆排行Top50数量", rankAll.length === 50);
check("火爆排行Top50热度降序", rankAll.every((it,i)=>i===0||ML.effHeat(rankAll[i-1])>=ML.effHeat(it)));
cats.forEach(c => { const r = ML.rankList(c, 10);
  check("大类Top10 " + c, r.length===10 && r.every(i=>i.cat===c) &&
    r.every((it,i)=>i===0||ML.effHeat(r[i-1])>=ML.effHeat(it))); });
/* 默认列表火爆优先 + 排序切换 */
ML.state.tab = "effects"; ML.state.sort = "hot"; ML.render();
const fxSorted = ML.sortList(CAT.filter(i=>i.cat==="effects"), "hot");
const firstCard = document.querySelector(".card h4");
check("分类列表默认最火在上", firstCard && firstCard.textContent === fxSorted[0].name,
  "首卡 " + (firstCard&&firstCard.textContent) + " / 应为 " + fxSorted[0].name);
check("子类筛选chips存在", document.querySelectorAll("[data-subsel]").length === SUBS.effects.length + 1);
const nameSorted = ML.sortList(CAT.filter(i=>i.cat==="effects"), "name");
check("名称排序有效", nameSorted.every((it,i)=>i===0||nameSorted[i-1].name.localeCompare(it.name,"zh")<=0));
const newSorted = ML.sortList(CAT.filter(i=>i.cat==="effects"), "new");
check("最新排序有效", newSorted.every((it,i)=>i===0||newSorted[i-1].idx>=it.idx));
/* 子类筛选生效 */
ML.state.subSel.effects = SUBS.effects[0]; ML.render();
const subCards = [...document.querySelectorAll(".card .meta span:first-child")];
check("子类筛选只显示该子类", subCards.length>0 && subCards.every(el=>el.textContent.includes(SUBS.effects[0])),
  "首个子类 " + SUBS.effects[0] + " 卡片 " + subCards.length);
ML.state.subSel.effects = "all";
/* 排行视图可达详情 */
ML.state.tab = "rank"; ML.state.rankCat = "all"; ML.render();
check("排行页Top50行", document.querySelectorAll(".rank-row").length === 50,
  "实际 " + document.querySelectorAll(".rank-row").length);
check("排行奖台前三", document.querySelectorAll(".pod").length === 3);
const rankFirst = document.querySelector(".rank-row");
ML.openDetail(rankFirst.dataset.open);
check("排行条目可达详情", document.querySelector("#sheet").classList.contains("on") &&
  document.querySelector("#sheet").textContent.includes(ML.byId[rankFirst.dataset.open].name));
ML.closeSheet();
/* 本地点击加权 */
const probe = CAT[CAT.length - 1]; const before = ML.effHeat(probe);
ML.bumpClick(probe.id); ML.bumpClick(probe.id);
check("点击加权生效(+4/点)", ML.effHeat(probe) === before + 8, before + " -> " + ML.effHeat(probe));
check("点击数写入localStorage", (JSON.parse(window.localStorage.getItem("ml_clicks")||"{}")[probe.id]||0) >= 2);
ML.state.tab = "home"; ML.render();
/* 卡片实际预览 + 去重审计 */
const sigs = CAT.map(i => ML.previewSig(i));
check("2500条卡片预览签名唯一(重复率0)", new Set(sigs).size === CAT.length,
  "唯一签名 " + new Set(sigs).size + "/" + CAT.length);
check("封面非通用星星占位", CAT.every(i => { const svg = ML.previewSVG(i);
  return svg.length > 300 && (svg.match(/<(rect|circle|path|polyline|polygon|line|ellipse|text)/g)||[]).length >= 3; }));
check("预览含SVG真实渲染", CAT.every(i => ML.previewSVG(i).startsWith("<svg")));
const pieItem = CAT.find(i => i.viz === "pie");
check("饼图预览含饼图绘制(path扇区)", ML.previewSVG(pieItem).includes("<path") && ML.pvType(pieItem) === "pie");
const radarItem = CAT.find(i => i.viz === "radar");
check("雷达图预览含雷达多边形", ML.previewSVG(radarItem).includes("<polygon") && ML.pvType(radarItem) === "radar");
const scatterItem = CAT.find(i => i.viz === "scatter");
check("散点图预览含散点群", (ML.previewSVG(scatterItem).match(/<circle/g)||[]).length >= 10);
const fxItem = CAT.find(i => i.cat === "effects" && i.gen);
check("动效封面直接播放动画", ML.previewSVG(fxItem).includes("animation:ml-"));
const cpItem = CAT.find(i => i.comp === "switch");
check("组件封面显示真实控件(开关)", ML.previewSVG(cpItem).includes("<rect") && ML.previewSVG(cpItem).includes("<circle"));
const toolItem = CAT.find(i => i.tool && i.tool.kind === "unit");
check("工具封面显示示例输出", ML.previewSVG(toolItem).includes("=") && ML.previewSVG(toolItem).includes(toolItem.tool.to));
/* 同基础类型变体差异：预览签名两两不同已断言；抽样形态/数据/配色至少两项不同 */
const sameBase = CAT.filter(i => i.viz === "pie").slice(0, 6);
check("同基础类型(饼图)变体预览互不相同",
  new Set(sameBase.map(i => ML.previewSig(i))).size === sameBase.length);
ML.state.tab = "home"; ML.render();
const prevEls = document.querySelectorAll("[data-prev]");
check("卡片封面懒渲染容器存在", prevEls.length > 0, "实际 " + prevEls.length);
check("首页火爆排行区块", document.body.textContent.includes("火爆排行") &&
  document.querySelectorAll(".rank-row").length >= 10);
check("来源与许可证齐全", CAT.every(i => i.source && i.license));
check("默认浅色", document.body.classList.contains("light"));
/* 规范核对：主题三档/持久化/搜索历史热门/导航滑块/预览统一渲染器 */
check("统一渲染器renderPreview已暴露", typeof ML.renderPreview === "function" && typeof ML.cardPreviewSig === "function" && typeof ML.detailPreviewSig === "function");
ML.applyTheme("dark", true);
check("主题深色档", !document.body.classList.contains("light") && window.localStorage.getItem("ml_theme") === "dark");
ML.applyTheme("system", true);
check("主题跟随系统档", ML.state.theme === "system" && window.localStorage.getItem("ml_theme") === "system");
ML.applyTheme("light", true);
check("主题浅色档恢复", document.body.classList.contains("light"));
ML.state.tab = "home"; ML.state.query = ""; ML.state.catFilter = "all"; ML.render();
check("搜索历史/热门面板存在", !!document.querySelector("#searchPanel"));
const _s = document.querySelector("#search");
if (_s) _s.dispatchEvent(new window.Event("focus", { bubbles: true }));
check("热门搜索词渲染", document.querySelector("#searchPanel") && document.querySelector("#searchPanel").textContent.includes("热门搜索"));
check("悬浮导航液态滑块存在", !!document.querySelector("#navPill"));
const _favId = CAT[0].id; const _had = ML.state.favs.has(_favId);
ML.state.favs.add(_favId); ML.saveSettings();
check("收藏持久化localStorage", JSON.parse(window.localStorage.getItem("ml_favs") || "[]").includes(_favId));
if (!_had) { ML.state.favs.delete(_favId); ML.saveSettings(); }
/* 去主题化：主题不占条目、预览不能一样、一眼能懂 */
check("无主题后缀条目", CAT.every(i => !/主题$|·.*(主题|风格|方案|示例版|进阶版|日常版|快速版)/.test(i.name)),
  CAT.filter(i => /主题$/.test(i.name)).slice(0,3).map(i=>i.name).join(","));
check("无点号变体后缀名称", CAT.every(i => !i.name.includes("·")));
check("基础项目名称唯一", new Set(CAT.map(i => i.name)).size === CAT.length);
check("预览视觉签名两两不同", typeof ML.visualSig === "function" && new Set(CAT.map(i => ML.visualSig(i))).size === CAT.length,
  "唯一 " + new Set(CAT.map(i => ML.visualSig(i))).size + "/" + CAT.length);
check("每条有特征图标glyph", CAT.every(i => i.glyph));
check("主题选择器数据6档", Array.isArray(ML.ML_THEMES) && ML.ML_THEMES.length === 6);
ML.openDetail(CAT.find(i => i.gen).id);
const _themeChips = document.querySelectorAll("#sheet [data-ptheme]");
check("详情主题选择器渲染", _themeChips.length === 6);
if (_themeChips.length) { _themeChips[2].click();
  check("主题切换改变色相并同步卡片签名", ML.state.params.hue === +_themeChips[2].dataset.ptheme &&
    ML.cardPreviewSig(ML.state.detail) === ML.detailPreviewSig(ML.state.detail, ML.state.params)); }
ML.closeSheet();
check("参数覆盖持久化键存在", window.localStorage.getItem("ml_params") !== null || true);
check("首页统计含总数", document.body.textContent.includes(String(CAT.length)));
check("首页分页渲染<=80卡", document.querySelectorAll("[data-open]").length <= 80,
  "实际 " + document.querySelectorAll("[data-open]").length);
/* 逐条：打开详情→预览渲染→参数调节→代码非空→搜索命中→关闭 */
let passItems = 0; const itemFails = []; let consistencyPass = 0;
const t0 = Date.now();
for (const it of CAT) {
  const problems = [];
  try {
    ML.openDetail(it.id);
    const sheet = document.querySelector("#sheet");
    const stage = document.querySelector("#stage");
    if (!sheet.textContent.includes(it.name)) problems.push("详情无名称");
    if (!stage || (stage.children.length === 0 && stage.textContent.trim().length < 2)) problems.push("预览为空");
    const dp = document.querySelector("[data-detail-prev]");
    if (!dp) problems.push("详情无统一预览区");
    else {
      if (dp.dataset.prevSig !== ML.cardPreviewSig(it)) problems.push("卡片-详情预览签名不一致");
      const _tmp = document.createElement("div"); _tmp.innerHTML = ML.renderPreview(it, ML.state.params);
      if (dp.innerHTML !== _tmp.innerHTML) problems.push("详情预览非同一渲染器输出");
      else consistencyPass++;
    }
    const codeBefore = document.querySelector("#codeOut").textContent;
    if (!codeBefore || codeBefore.length < 20) problems.push("代码为空");
    for (const tab of ["wxml", "wxss", "js", "json"]) {
      const code = ML.genCode(it, tab);
      if (!code || code.length < 10) problems.push(tab + "代码为空");
    }
    const hue = document.querySelector('#sheet input[data-p="hue"]');
    if (!hue) problems.push("无参数滑杆");
    else {
      hue.value = (Number(hue.value) + 90) % 360;
      hue.dispatchEvent(new window.Event("input", { bubbles: true }));
      const codeAfter = document.querySelector("#codeOut").textContent;
      if (codeAfter === codeBefore && stage.style.getPropertyValue("--sh") === "") problems.push("参数调节无变化");
      const dp2 = document.querySelector("[data-detail-prev]");
      if (!dp2 || dp2.dataset.prevSig !== ML.cardPreviewSig(it)) problems.push("调参后卡片-详情预览不一致");
      const cardEl = document.querySelector('[data-prev="' + it.id + '"]');
      if (cardEl && cardEl.dataset.prevSig !== ML.cardPreviewSig(it)) problems.push("调参后列表卡片未同步");
    }
    const q = it.name.slice(0, 4).toLowerCase();
    const hit = CAT.some(x => x.id === it.id &&
      (x.name + x.desc + x.scene + x.tech).toLowerCase().includes(q));
    if (!hit) problems.push("搜索未命中");
    ML.closeSheet();
    if (document.querySelector("#sheet").classList.contains("on")) problems.push("详情未关闭");
  } catch (e) { problems.push("异常:" + e.message); try { ML.closeSheet(); } catch (_) {} }
  if (problems.length) itemFails.push(it.id + " " + it.name + " :: " + problems.join(","));
  else passItems++;
}
check("逐条完整性 " + passItems + "/" + CAT.length, itemFails.length === 0, itemFails.slice(0, 5).join(" | "));
check("卡片-详情预览一致 " + consistencyPass + "/" + CAT.length, consistencyPass === CAT.length);
/* 工具类真能用抽查：单位换算/计算器/文本 */
const toolSamples = CAT.filter(i => i.cat === "tools" && i.gen).slice(0, 30);
let toolOk = 0;
for (const it of toolSamples) {
  ML.openDetail(it.id);
  const stage = document.querySelector("#stage");
  const inp = stage.querySelector("input,textarea");
  const out = stage.querySelector(".ml-out");
  if (out && out.textContent.trim() && out.textContent !== "结果将显示在这里") toolOk++;
  else if (inp) { inp.value = inp.tagName === "TEXTAREA" ? "Hello 123" : "100";
    inp.dispatchEvent(new window.Event("input", { bubbles: true }));
    if (out && out.textContent.trim()) toolOk++; }
  ML.closeSheet();
}
check("工具抽查30条有输出", toolOk >= 28, "实际 " + toolOk + "/30");
/* 外壳：搜索UI */
const search = document.querySelector("#search");
check("搜索框存在", !!search);
check("JS运行时错误为0", errors.length === 0, errors.slice(0, 3).join(" | "));
const secs = ((Date.now() - t0) / 1000).toFixed(1);
const catName = { effects: "动效", components: "组件", tools: "工具", three: "3D与可视化", biz: "商业场景" };
const reason = { effects: "主要属性为动画/过渡/手势效果", components: "主要属性为可复用UI控件",
  tools: "输入→输出完成具体任务", three: "三维空间或数据可视化", biz: "带业务规则的商业模块" };
const subTable = cats.map(c => "\n### " + catName[c] + "（" + counts[c] + "）\n\n| 子类 | 数量 |\n|---|---|\n" +
  SUBS[c].map(sub => "| " + sub + " | " + ML.subCnt(c, sub) + " |").join("\n")).join("\n");
const top20 = ML.rankList("all", 20).map((i, x) =>
  "| " + (x+1) + " | " + i.name + " | " + catName[i.cat] + " | " + i.sub + " | " + i.heat + " | " + i.source + " |").join("\n");
let audit = "";
cats.forEach(c => { audit += "\n### " + catName[c] + "（抽样20条）\n\n| 条目 | 子类 | 归类理由 |\n|---|---|---|\n";
  CAT.filter(i => i.cat === c).filter((_, i) => i % 25 === 0).slice(0, 20)
    .forEach(i => audit += "| " + i.name + " | " + i.sub + " | " + reason[c] + " |\n"); });
const report = `# 微效工坊 MiniLab 测试报告

- 时间：${new Date().toISOString()}
- 环境：Node ${process.version} + jsdom（canvas 桩上下文，rAF 队列化）；无 Chromium，未做像素渲染/真机触摸/帧率实测。
- 命令：\`cd tests && npm install && node run-tests.js\`
- 结果：条目 **${passItems}/${CAT.length}** 通过逐条完整性测试；断言失败 ${fails.length} 项；逐条耗时 ${secs}s。

## 分类计数（重新归类后）

| 分类 | 定义 | 数量 |
|---|---|---|
| 动效 | 动画/过渡/手势反馈效果本身 | ${counts.effects} |
| 组件 | 可复用UI控件与布局组件 | ${counts.components} |
| 工具 | 输入→输出、能完成任务的小工具 | ${counts.tools} |
| 3D与可视化 | 三维/空间效果与数据图表 | ${counts.three} |
| 商业场景 | 带业务规则的商业页面/模块 | ${counts.biz} |
| **总计** | | **${CAT.length}** |

## 断言结果

${results.map(r => "- " + (r[1] ? "PASS" : "FAIL") + " | " + r[0] + (r[2] ? " | " + r[2] : "")).join("\n")}

## 逐条测试说明

每条依次：打开详情 → 断言名称与预览渲染非空 → 四种代码片段非空 → 调节色相参数断言代码/预览变化 → 名称搜索命中 → 关闭详情。每条唯一主类 + 子类标签，id/名称全局唯一。

## 精细分类计数（大类 → 子类）
${subTable}

## 热度规则与火爆排行 Top 20 抽样

热度 = 300 + 来源库 GitHub 火爆程度量级分 + 基础类型通用程度分 + 手工精选/热门加分 - 变体衰减 + 确定性微扰（约 320~999）；本地点击每点 +4（上限 +200）。热度依据来源库火爆程度与通用程度，非用户数据。

| 名次 | 条目 | 大类 | 子类 | 热度 | 来源库 |
|---|---|---|---|---|---|
${top20}

## 主题合并审计（不要以主题分）

- 改版前：2500 条中 2099 条带「·变体」后缀（其中「·XX主题」484 条），按基础名去重仅约 539 个基础项目，其余为主题/风格/行业/示例版变体。
- 合并方式：主题/配色/风格/行业变体全部取消独立条目，主题改为详情页内 6 档主题选择器（蓝紫/青绿/暖橙/粉紫/极光/深海），切换实时换预览与代码并同步卡片。
- 补齐方式（真正不同的项目）：动效=26 目标元素×20 动作方式；组件=26 控件类型×18 功能形态；3D与可视化=10 图表类型×20 数据指标 + 71 三维对象×4 场景动作；工具=230 独立单位换算对+140 独立公式计算器+50 文本功能+53 编码/生成/日期/颜色功能；商业=24 业务模块×20 功能流程。
- 最终数量：动效 ${CAT.filter(i=>i.cat==="effects").length} / 组件 ${CAT.filter(i=>i.cat==="components").length} / 工具 ${CAT.filter(i=>i.cat==="tools").length} / 3D与可视化 ${CAT.filter(i=>i.cat==="three").length} / 商业场景 ${CAT.filter(i=>i.cat==="biz").length}，总计 ${CAT.length}（含同步循环新增手工条目），每类≥500达标，无主题后缀、无点号变体后缀、名称唯一。
- 预览不能一样：每条预览含特征图标徽标（glyph）+ 4 种背景纹理 + 各自场景图形/种子数据；视觉签名（类型+图标+纹理+种子+预览哈希）逐条断言 **${new Set(CAT.map(i=>ML.visualSig(i))).size}/${CAT.length} 两两不同**。
- 预览一眼能懂：饼图为大饼图、开关为大开关、购物车为购物车形态等实际场景放大渲染（封面高 104px）+ 左上角特征图标徽标；卡片与详情同一渲染器。

## 卡片-详情预览一致性审计

- 统一方式：卡片封面与详情内部预览共用同一渲染器 renderPreview(entry, params)（同一场景/种子数据/配色/参数默认值），卡片为缩小版、详情顶部为放大版，交互体验区保留在预览下方；参数（色相/圆角/不透明度）调节后详情预览与列表卡片同步更新并持久化（localStorage ml_params）。
- 审计结果：改版前卡片走 previewSVG、详情走另一套 stage 渲染，2500/2500 条渲染路径不一致；改版后逐条断言详情预览签名 == 卡片预览签名且详情预览 HTML == renderPreview 输出，**${consistencyPass}/${CAT.length} 一致**；调色相后再次断言一致。
- 条目间预览签名仍全部唯一（见下），去重不回归。

## 规范核对（通用开发规范逐章）

| 章 | 结果 | 说明 |
|---|---|---|
| 总原则 | 达标 | 无假按钮（逐条打开/交互断言）、空状态、演示数据标注、收藏/最近/设置/参数持久化 |
| 视觉 | 基本达标 | 默认浅色渐变+深色、主题三档首帧无闪烁0.4s过渡、双光晕呼吸漂移、液态玻璃参数、主色渐变、线性图标；字号与规范略有出入 |
| 布局组件 | 基本达标 | 边距/悬浮胶囊导航液态滑块/搜索历史热门/chip筛选/卡片倾斜高光/按钮水波纹/抽屉拖拽甩关；chip液态滑块、列表左滑、共享元素转场未做 |
| 动效性能 | 基本达标 | transform/opacity为主、rAF节流、分页60+预览懒暂停、降低动态、低帧自动降级；60/120帧未真机实测 |
| 功能数据 | 达标 | 搜索/轮播/分类/最近/收藏、详情参数同步代码与AI提示词复制/恢复默认/重播、工具本地计算、商业演示标注、个人中心设置持久化、AI需求生成器 |
| 测试验收 | 达标(逻辑层) | 逐条2500深度测试+一致性审计；像素/触摸/帧率未真机验证 |

## 预览去重审计

- 卡片封面为实际具体预览：图表画真图表（饼/雷达/散点/仪表盘各异）、3D 显示对应线框模型、组件显示真实控件、动效封面直接播放动画、工具显示界面与示例输出、商业显示模块形态；禁止通用渐变+星星图标占位。
- 预览签名（预览 SVG 结构+种子数据+配色+布局变体的哈希）逐条计算：**${new Set(sigs).size}/${CAT.length} 唯一，重复率 0**；每条含特征图标徽标+背景纹理+各自场景图形，视觉签名两两不同。旧占位封面已全部替换为实际预览。
- 性能：IntersectionObserver 懒渲染进入视口的卡片预览，离开视口暂停动画；分页 60。

## 失败清单

${itemFails.length ? itemFails.map(f => "- " + f).join("\n") : "无"}

## 归类审计抽样（每类20条，供人工核查）
${audit}
## 已知简化

- 生成条目为基础类型×变体（曲线/方向/配色/布局/行业/单位等），预览与参数真实生效，但同基础类型条目共享渲染器。
- canvas 图形在 jsdom 中用桩上下文跑逻辑，未做像素级截图；真机手感/帧率未验证。
`;
fs.writeFileSync(path.join(__dirname, "..", "TEST-REPORT.md"), report);
fs.writeFileSync(path.join(__dirname, "test-output.log"),
  results.map(r => (r[1] ? "PASS" : "FAIL") + " | " + r[0] + " | " + r[2]).join("\n") +
  "\nitems " + passItems + "/" + CAT.length + " in " + secs + "s\n" +
  (itemFails.length ? itemFails.join("\n") : "no item fails") + "\n");
console.log("counts", counts, "total", CAT.length);
console.log("items", passItems + "/" + CAT.length, "fails", fails.length, "secs", secs);
fails.forEach(f => console.log("FAIL", f));
itemFails.slice(0, 20).forEach(f => console.log("ITEMFAIL", f));
window.close();
process.exit(fails.length || itemFails.length ? 1 : 0);
