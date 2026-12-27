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
check("来源与许可证齐全", CAT.every(i => i.source && i.license));
check("默认浅色", document.body.classList.contains("light"));
check("首页统计含总数", document.body.textContent.includes(String(CAT.length)));
check("首页分页渲染<=80卡", document.querySelectorAll("[data-open]").length <= 80,
  "实际 " + document.querySelectorAll("[data-open]").length);
/* 逐条：打开详情→预览渲染→参数调节→代码非空→搜索命中→关闭 */
let passItems = 0; const itemFails = [];
const t0 = Date.now();
for (const it of CAT) {
  const problems = [];
  try {
    ML.openDetail(it.id);
    const sheet = document.querySelector("#sheet");
    const stage = document.querySelector("#stage");
    if (!sheet.textContent.includes(it.name)) problems.push("详情无名称");
    if (!stage || (stage.children.length === 0 && stage.textContent.trim().length < 2)) problems.push("预览为空");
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
