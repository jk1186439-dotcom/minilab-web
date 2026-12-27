const fs=require("fs"),path=require("path");const{JSDOM}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
function boot(url){const errors=[];const dom=new JSDOM(html,{url:url||"https://example.com/",runScripts:"dangerously",pretendToBeVisual:true,beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addEventListener(){},addListener(){}});w.scrollTo=()=>{};w.requestAnimationFrame=cb=>{w.__q=w.__q||[];w.__q.push(cb);return 1};w.cancelAnimationFrame=()=>{};w.HTMLCanvasElement.prototype.getContext=function(){const g={addColorStop(){}};return new Proxy({},{get(t,p){if(p==="createLinearGradient"||p==="createRadialGradient")return()=>g;if(p==="measureText")return()=>({width:10});if(p==="getImageData")return()=>({data:new Uint8ClampedArray(4)});if(p==="canvas")return this;return typeof p==="string"?(()=>{}):undefined},set(){return true}})};w.HTMLCanvasElement.prototype.toDataURL=()=>"data:,";w.navigator.clipboard={writeText:async()=>{}};w.addEventListener("error",e=>errors.push(String(e.message||e.error)))}});return{dom,ML:dom.window.__ML,doc:dom.window.document,errors}}
const{ML,doc,errors}=boot();const C=ML.CATALOG;let pass=0,fail=0;
const check=(n,ok,x)=>{console.log((ok?"PASS ":"FAIL ")+n+(x?" "+x:""));ok?pass++:fail++};
const cats=["effects","three","components","tools","biz"];
check("总数>=2600",C.length>=2600,""+C.length);
cats.forEach(c=>check(c+">=520",C.filter(i=>i.cat===c).length>=520,""+C.filter(i=>i.cat===c).length));
check("三级字段齐全",C.every(i=>i.scene2&&i.stack&&i.difficulty&&i.interact&&i.reuse&&i.diffPoint&&i.coreParams&&i.skeleton));
check("差异点唯一",new Set(C.map(i=>i.diffPoint)).size===C.length,""+new Set(C.map(i=>i.diffPoint)).size);
check("二级场景合法",C.every(i=>ML.V21_SCENES[i.cat].includes(i.scene2)));
cats.forEach(c=>{const dist={};C.filter(i=>i.cat===c).forEach(i=>dist[i.scene2]=(dist[i.scene2]||0)+1);console.log(" scene",c,JSON.stringify(dist))});
check("预览签名唯一",new Set(C.map(i=>ML.previewSig(i))).size===C.length);
/* 筛选组合+计时 */
ML.state.tab="effects";const t0=Date.now();
for(let k=0;k<10;k++){ML.state.fStack=["all","CSS","Canvas","JS"][k%4];ML.state.fDiff=["all","入门","进阶"][k%3];ML.state.fAct=["all","点击","拖拽"][k%3];ML.render()}
const dt=Date.now()-t0;console.log("10次筛选切换渲染总耗时ms",dt);
check("筛选器UI存在",doc.querySelectorAll("[data-v21f]").length>20,""+doc.querySelectorAll("[data-v21f]").length);
check("筛选计数显示",!!doc.querySelector("[data-v21-count]"));
ML.state.fStack="CSS";ML.state.fDiff="all";ML.state.fAct="all";ML.render();
const cards=[...doc.querySelectorAll(".card")];
check("CSS筛选卡片<=40分页",cards.length>0&&cards.length<=40,""+cards.length);
check("卡片含难度交互差异点",cards[0].textContent.includes("·")&&cards[0].querySelector("p").textContent.length>10);
/* 搜索粒子 */
const t1=Date.now();const hits=C.filter(i=>(i.name+i.desc+i.alias).toLowerCase().includes("粒子"));
console.log("搜粒子命中",hits.length,"耗时ms",Date.now()-t1,hits.slice(0,6).map(i=>i.name).join("/"));
check("搜索<100ms",Date.now()-t1<100);
/* 详情升级 */
ML.state.fStack="all";ML.render();ML.openDetail(C[0].id);
const sheet=doc.querySelector("#sheet");
check("详情差异点卡",sheet.textContent.includes("差异点")&&sheet.textContent.includes("分类路径"));
check("相似但不同5个",sheet.querySelectorAll("[data-v21-sim]").length===5);
check("分享按钮",!!sheet.querySelector("#v21Share"));
check("复制三形态",sheet.querySelectorAll("[data-v21-form]").length===3);
check("分享链接带筛选",ML.v21ShareURL(C[0]).includes("item="+C[0].id));
ML.closeSheet();
/* 随机10条差异点 */
const rnd=[...C].sort(()=>0.5-Math.random()).slice(0,10);
check("随机10条差异点各不同",new Set(rnd.map(i=>i.diffPoint)).size===10);
/* 空结果 */
ML.state.tab="home";ML.state.query="不存在的关键词xyz";ML.render();
check("空结果态",doc.body.textContent.includes("没有找到"));
ML.state.query="";ML.render();
check("随机入口",!!doc.querySelector("[data-v21-random]"));
/* 深链恢复 */
const b2=boot("https://example.com/#item="+C[5].id+"&cat=effects&stack=CSS");
check("深链筛选恢复",b2.ML.state.fStack==="CSS");
console.log("errors",errors.slice(0,3));
console.log(`V21 ${pass}/${pass+fail}`);
process.exit(fail?1:0);
