// 审计补齐 v1.5 新增功能逻辑用例：node tests/audit-tests.js
const fs = require("fs"), path = require("path");
const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const errors = [];
const dom = new JSDOM(html, {
  url: "https://jk1186439-dotcom.github.io/minilab-web/",
  runScripts: "dangerously", pretendToBeVisual: true,
  beforeParse(window) {
    window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, addListener() {} });
    window.scrollTo = () => {};
    window.requestAnimationFrame = cb => { window.__rafQ = window.__rafQ || []; window.__rafQ.push(cb); return 1; };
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
    window.confirm = () => true;
    window.addEventListener("error", e => errors.push(String(e.message || e.error)));
  }
});
const { window } = dom, { document } = window;
const ML = window.__ML;
let pass = 0, fail = 0;
const check = (n, ok, x) => { console.log((ok ? "PASS" : "FAIL") + " | " + n + (x ? " | " + x : "")); ok ? pass++ : fail++; };
check("条目不回退(>=2512)", ML && ML.CATALOG.length >= 2512, ML && ML.CATALOG.length);
check("默认浅色", document.body.classList.contains("light"));
check("chip液态滑块存在", !!document.querySelector(".chips .chip-pill"));
check("chip aria-pressed", document.querySelector('.chips .chip.on')?.getAttribute("aria-pressed") === "true");
check("导航aria-current", !!document.querySelector('#nav button[aria-current="page"]'));
check("下拉刷新指示器", !!document.querySelector("#ptr"));
check("排行左滑操作区", document.querySelectorAll("[data-swipe-fav]").length >= 10 && document.querySelectorAll("[data-swipe-copy]").length >= 10,
  document.querySelectorAll("[data-swipe-fav]").length);
check("左滑按钮初始不可聚焦", document.querySelector("[data-swipe-fav]")?.tabIndex === -1);
// 左滑收藏逻辑
const favBtn = document.querySelector("[data-swipe-fav]");
const favId = favBtn.dataset.swipeFav;
favBtn.click();
check("左滑收藏生效", ML.state.favs.has(favId) && favBtn.textContent === "取消收藏");
favBtn.click();
check("左滑取消收藏", !ML.state.favs.has(favId));
// 搜索无结果空态 + 清空按钮
ML.state.query = "不存在的词xyz"; ML.render();
check("搜索无结果空态", document.body.textContent.includes("没有找到匹配的条目"));
check("搜索清空按钮", !!document.querySelector("[data-clear-search]"));
document.querySelector("[data-clear-search]").click();
check("清空搜索恢复", ML.state.query === "");
// 我的页清缓存/删记录分离
ML.state.tab = "mine"; ML.render();
check("清缓存与删记录分离入口", !!document.querySelector('[data-act="clearCache"]') && !!document.querySelector('[data-act="deleteRecords"]'));
window.localStorage.setItem("ml_search_hist", '["粒子"]');
ML.state.favs.add(ML.CATALOG[0].id); ML.saveSettings();
document.querySelector('[data-act="clearCache"]').click();
check("清缓存保留收藏", window.localStorage.getItem("ml_search_hist") === null && ML.state.favs.size === 1);
document.querySelector('[data-act="deleteRecords"]').click();
check("删记录清空收藏", ML.state.favs.size === 0 && ML.state.recent.length === 0);
// 移动端去模糊 CSS + 热区字号 CSS
check("移动端卡片去backdrop-filter规则", html.includes("@media(pointer:coarse),(max-width:720px)") && html.includes(".nav.glass,.sheet.glass{backdrop-filter"));
check("热区44规则", html.includes(".iconbtn{width:44px;height:44px}") && html.includes(".chip{min-height:44px}"));
check("字号15/12.5/17规则", html.includes("body{font-size:15px}") && html.includes(".card p{font-size:12.5px}") && html.includes(".sec-h h3{font-size:17px}"));
check("触底分页观察器代码", html.includes("rootMargin:\"480px\""));
check("骨架屏代码", html.includes("skel-grid"));
check("JS运行时错误为0", errors.length === 0, errors.join(";"));
// v1.6 丝滑优化
ML.state.tab="effects";ML.state.showN=24;ML.render();
check("v1.6首批卡片<=24",document.querySelectorAll(".card").length<=24,document.querySelectorAll(".card").length);
check("v1.6预览懒渲染占位",document.querySelectorAll(".prev-skel").length>0||document.querySelectorAll('[data-prev][data-done="1"]').length>0);
check("v1.6 content-visibility",html.includes("content-visibility:auto"));
check("v1.6搜索防抖120ms",html.includes("}},120)})}"));
check("v1.6方向滑入",html.includes("pageinR")&&html.includes("data-dir"));
check("v1.6光晕去blur",html.includes(".orb{filter:none"));
const _more=document.querySelector("[data-more]");
if(_more){const _before=document.querySelectorAll(".card").length;_more.click();
 check("v1.6加载更多增量追加",document.querySelectorAll(".card").length===_before+40,document.querySelectorAll(".card").length);}
console.log(`\n审计用例 ${pass}/${pass + fail} PASS`);
process.exit(fail ? 1 : 0);
