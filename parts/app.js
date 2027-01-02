const ENGINES=Object.assign({},typeof ENGINES_A!=='undefined'?ENGINES_A:{},typeof ENGINES_B!=='undefined'?ENGINES_B:{},typeof ENGINES_C!=='undefined'?ENGINES_C:{});
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* 旧数据迁移：ml_favs/ml_recent/ml_theme/ml_search_hist */
const OLD_MAP={'zoom-card':'transition-designer','carousel-3d':'cube-3d','stack-cards':'gesture-card'};
function migrateOld(id){if(PROJECTS.some(p=>p.id===id))return id;if(OLD_MAP[id])return OLD_MAP[id];
const rules=[[/地球|火星|土星|星球|行星/,'solar-system'],[/左滑|右滑|入场|滑入/,'entrance-lab'],[/换算|单位/,'unit-converter'],[/按钮/,'button-designer'],[/弹窗|对话框/,'modal-lab'],[/购物车/,'cart-case'],[/瀑布流/,'waterfall'],[/玻璃/,'glass-lab'],[/粒子/,'particle-text'],[/转场/,'transition-designer'],[/通知|消息/,'notify-center'],[/抽屉|底部面板/,'bottom-sheet'],[/表格/,'data-table'],[/地图|航线/,'route-map'],[/关系|网络/,'network-graph'],[/配色|颜色/,'palette-lab'],[/压缩|图片/,'image-batch'],[/日历|日期/,'calendar-lab'],[/聊天/,'chat-case'],[/预约/,'booking'],[/外卖|点餐/,'food-order'],[/旅行|行程/,'travel-plan'],[/提示词/,'motion-prompt'],[/需求/,'prd-generator'],[/图表|柱状|折线|饼图/,'chart-lab'],[/日历/,'calendar-lab']];
for(const[re,t]of rules)if(re.test(id))return t;return null;}
let favs=new Set(store.get('ml2_favs',null)||[...new Set((store.get('ml_favs',[])).map(migrateOld).filter(Boolean))]);
let recent=store.get('ml2_recent',null)||[...new Set((store.get('ml_recent',[])).map(migrateOld).filter(Boolean))].slice(0,12);
let themePref=store.get('ml2_theme',null)||store.get('ml_theme','light');
let searchHist=store.get('ml_search_hist',[]);
function saveFavs(){store.set('ml2_favs',[...favs]);}
function applyTheme(){const dark=themePref==='dark'||(themePref==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
document.documentElement.dataset.theme=dark?'dark':'light';store.set('ml2_theme',themePref);}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(themePref==='system')applyTheme();});
if(store.get('ml_reduce',false)||store.get('ml2_reduce',false))document.body.classList.add('reduce-motion');
let toastTimer=null;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200);}
async function copyText(text){try{await navigator.clipboard.writeText(text);toast('已复制到剪贴板');}catch(e){const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('已复制');}}
const ctx={toast,copy:copyText};
const byId=id=>PROJECTS.find(p=>p.id===id);
const catById=id=>CATS.find(c=>c.id===id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ICONS={animation:'<path d="M4 12c3-6 6 6 9 0s6 6 7 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
ui:'<rect x="4" y="4" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="13" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="4" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="13" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>',
three:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="currentColor" stroke-width="2"/>',
data:'<path d="M5 20V10M12 20V4M19 20v-8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
tools:'<path d="M14.5 6.5a4 4 0 0 1 5.6-3.6l-3 3 1.4 2.8 3-1A4 4 0 0 1 17.5 13L8 22.5a2.1 2.1 0 0 1-3-3L14.5 6.5z" fill="none" stroke="currentColor" stroke-width="1.8" transform="scale(.92)"/>',
fun:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="10" r="1.3" fill="currentColor"/><circle cx="15" cy="10" r="1.3" fill="currentColor"/><path d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
cases:'<rect x="7" y="3" width="10" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 18h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
ai:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" fill="currentColor"/>'};
const icon=(name,size=22)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[name]||ICONS.animation)+'</svg>';
const heart=f=>'<svg width="19" height="19" viewBox="0 0 24 24"><path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 6.8 5.1 4.8 7.7 4.8c1.7 0 3.3.9 4.3 2.3 1-1.4 2.6-2.3 4.3-2.3 2.6 0 4.7 2 4.7 4.8 0 3.7-3 6.9-9 10.9z" fill="'+(f?'#e11d48':'none')+'" stroke="currentColor" stroke-width="1.9"/></svg>';
const CAT_HUE={animation:262,ui:222,three:275,data:205,tools:160,fun:330,cases:24,ai:288};
let liveInstances=[];
function destroyLive(){liveInstances.forEach(i=>{try{i.destroy&&i.destroy()}catch(e){}});liveInstances=[];}
function mountEngine(el,p,params){const fn=ENGINES[p.engine];if(!fn){el.innerHTML='<div class="empty">预览引擎加载中</div>';return null;}
try{const inst=fn(el,params||Object.fromEntries(p.params.map(x=>[x.key,x.val])),ctx)||{};liveInstances.push(inst);return inst;}
catch(e){el.innerHTML='<div class="empty">预览暂时不可用</div>';return null;}}
/* 卡片预览：可视区懒挂载、离屏暂停（销毁），同屏上限 */
const pvObserver=new IntersectionObserver(entries=>{entries.forEach(en=>{const el=en.target;
if(en.isIntersecting&&!el._mounted){el._mounted=true;const p=byId(el.dataset.pid);if(p)el._inst=mountEngine(el,p);}
else if(!en.isIntersecting&&el._mounted&&el.dataset.keep!=='1'){el._mounted=false;try{el._inst&&el._inst.destroy&&el._inst.destroy()}catch(e){}el.innerHTML='';}});},{rootMargin:'120px'});
function cardHTML(p){return '<article class="card" data-open="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(p.name)+'">'
+'<div class="pv"><div class="live" data-pid="'+p.id+'"></div></div>'
+'<div class="body"><h3>'+esc(p.name)+(p.flagship?'<span class="flag">旗舰</span>':'')+'</h3><p class="desc">'+esc(p.desc)+'</p>'
+'<div class="meta"><span class="tag">'+catById(p.cat).name+'</span><span>'+p.platform.join(' · ')+'</span>'
+'<button class="fav-btn'+(favs.has(p.id)?' on':'')+'" data-fav="'+p.id+'" aria-label="收藏">'+heart(favs.has(p.id))+'</button>'
+'<button class="try-btn" data-open="'+p.id+'">快速体验</button></div></div></article>';}
function bindCards(root){root.querySelectorAll('.live').forEach(el=>pvObserver.observe(el));
root.querySelectorAll('[data-fav]').forEach(b=>b.onclick=e=>{e.stopPropagation();toggleFav(b.dataset.fav);});
root.querySelectorAll('[data-open]').forEach(c=>{c.onclick=e=>{if(e.target.closest('[data-fav]'))return;location.hash='#/p/'+c.dataset.open;};
c.onkeydown=e=>{if(e.key==='Enter')location.hash='#/p/'+c.dataset.open;};});}
function toggleFav(id){if(favs.has(id)){favs.delete(id);toast('已取消收藏');}else{favs.add(id);toast('已收藏');}saveFavs();
$$('[data-fav="'+id+'"]').forEach(b=>{b.classList.toggle('on',favs.has(id));b.innerHTML=heart(favs.has(id));});}
const SYNONYMS={'回弹':['按钮','弹性','gesture'],'校园交易':['校园','二手','交易'],'压缩图片':['图片','压缩'],'登录':['表单','校验'],'3d商品':['3D','商品'],'科技感':['玻璃','粒子','流体'],'购物车':['购物车','电商'],'外卖':['外卖','点餐'],'预约':['预约','日历'],'图表':['图表','数据'],'提示词':['提示词','AI'],'星球':['太阳系','星球'],'换算':['换算','单位'],'弹窗':['弹窗','抽屉'],'瀑布流':['瀑布流','商品'],'配色':['配色','颜色'],'截图':['截图','美化'],'游戏':['游戏','贪吃蛇','翻牌']};
function searchProjects(q){q=(q||'').trim().toLowerCase();if(!q)return PROJECTS;
let terms=[q];for(const[k,v]of Object.entries(SYNONYMS))if(q.includes(k))terms.push(...v);
const stop=['我想','我需要','一个','做','找','的','效果','页面','首页'];
terms=terms.flatMap(t=>t.split(/\s+/)).filter(t=>t&&!stop.includes(t));
return PROJECTS.map(p=>{const hay=(p.name+p.desc+p.sub+p.tags.join(' ')+catById(p.cat).name).toLowerCase();
let s=0;terms.forEach(t=>{if(p.name.toLowerCase().includes(t))s+=5;else if(hay.includes(t.toLowerCase()))s+=2;});
return{p,s};}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.p);}
function goSearch(q){if(q.trim()){searchHist=[q,...searchHist.filter(x=>x!==q)].slice(0,8);store.set('ml_search_hist',searchHist);}
location.hash='#/search?q='+encodeURIComponent(q);}
let savedScroll={};
function render(){destroyLive();const hash=location.hash||'#/';const[route,qs]=hash.slice(2).split('?');
const params=new URLSearchParams(qs||'');const parts=route.split('/').filter(Boolean);
$$('.bottom-nav a').forEach(a=>a.classList.toggle('on',a.dataset.route===(parts[0]||'home')));
if(parts[0]==='p'&&parts[1])return renderDetail(parts[1],params.get('s'));
if(parts[0]==='cat')return renderCategory(parts[1]||'animation',params);
if(parts[0]==='search')return renderSearch(params.get('q')||'');
if(parts[0]==='composer')return renderComposer();
if(parts[0]==='favs')return renderList('我的收藏',PROJECTS.filter(p=>favs.has(p.id)),'还没有收藏，去发现页逛逛');
if(parts[0]==='me')return renderMe();
return renderHome();}
function renderHome(){const featured=PROJECTS.filter(p=>p.flagship&&p.score>=92).slice(0,6);
const worth=[...PROJECTS].sort((a,b)=>b.score-a.score).slice(6,14);
const latest=[...PROJECTS].sort((a,b)=>String(b.added||'').localeCompare(String(a.added||''))).filter(p=>p.added).concat(PROJECTS.filter(p=>p.flagship&&!p.added).slice(24,31)).slice(0,8);
const recentP=recent.map(byId).filter(Boolean).slice(0,4);
$('#app').innerHTML='<section class="hero"><h1>探索灵感，<em>立即体验</em></h1><p>发现动画、组件、实用工具和完整产品案例</p>'
+'<div class="hero-search"><svg width="20" height="20" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="hero-q" placeholder="试试说：我想做一个会回弹的按钮" aria-label="搜索"></div>'
+'<div class="examples">'+['我想做一个会回弹的按钮','我需要一个校园交易小程序首页','我想找一个3D商品展示效果','我想压缩图片','我想做一个科技感登录页面'].map(s=>'<button data-ex="'+s+'">'+s+'</button>').join('')+'</div></section>'
+'<h2 class="sec-title">八大分类</h2><p class="sec-sub">按用途找，不用懂技术名词</p><div class="cat-grid">'
+CATS.map(c=>'<div class="cat-card" data-cat="'+c.id+'"><span class="count">'+PROJECTS.filter(p=>p.cat===c.id).length+' 个</span><div class="preview" style="background:linear-gradient(135deg,hsl('+CAT_HUE[c.id]+' 80% 62%),hsl('+(CAT_HUE[c.id]+50)+' 85% 52%));display:flex;align-items:center;justify-content:center;color:#fff">'+icon(c.id,36)+'</div><h3>'+c.name+'</h3><p>'+c.desc+'</p></div>').join('')+'</div>'
+'<h2 class="sec-title">本周精选</h2><p class="sec-sub">编辑精选 · 评分 92 分以上的旗舰作品</p><div class="grid">'+featured.map(cardHTML).join('')+'</div>'
+'<h2 class="sec-title">值得体验</h2><p class="sec-sub">按可玩性、实用性与完成度推荐</p><div class="grid">'+worth.map(cardHTML).join('')+'</div>'
+'<h2 class="sec-title">最新上线</h2><p class="sec-sub">最新作品与重大升级，先玩新作</p><div class="grid">'+latest.map(cardHTML).join('')+'</div>'
+(recentP.length?'<h2 class="sec-title">最近使用</h2><p class="sec-sub">继续体验上次看过的作品</p><div class="grid">'+recentP.map(cardHTML).join('')+'</div>':'');
bindCards($('#app'));
$$('[data-cat]').forEach(c=>c.onclick=()=>location.hash='#/cat/'+c.dataset.cat);
$$('[data-ex]').forEach(b=>b.onclick=()=>goSearch(b.dataset.ex));
$('#hero-q').onkeydown=e=>{if(e.key==='Enter')goSearch(e.target.value);};
window.scrollTo(0,0);}
function renderList(title,list,emptyMsg){$('#app').innerHTML='<h2 class="sec-title" style="margin-top:34px">'+title+'</h2><p class="sec-sub">共 '+list.length+' 个作品</p>'
+(list.length?'<div class="grid">'+list.map(cardHTML).join('')+'</div>':'<div class="empty">'+emptyMsg+'</div>');
bindCards($('#app'));window.scrollTo(0,0);}
function renderSearch(q){const list=searchProjects(q);
$('#app').innerHTML='<h2 class="sec-title" style="margin-top:34px">搜索结果</h2><p class="sec-sub">「'+esc(q)+'」找到 '+list.length+' 个作品 · 本地关键词与同义词匹配</p>'
+(searchHist.length?'<div class="chips">'+searchHist.map(h=>'<button data-hist="'+esc(h)+'">'+esc(h)+'</button>').join('')+'</div>':'')
+(list.length?'<div class="grid">'+list.map(cardHTML).join('')+'</div>':'<div class="empty">没找到匹配作品，换个说法试试，比如「回弹按钮」「压缩图片」</div>');
bindCards($('#app'));$$('[data-hist]').forEach(b=>b.onclick=()=>goSearch(b.dataset.hist));window.scrollTo(0,0);}
function renderCategory(catId,params){const cat=catById(catId)||CATS[0];
let sub=params.get('sub')||'全部',diff=params.get('diff')||'全部',plat=params.get('plat')||'全部',adj=params.get('adj')||'全部';
function list(){return PROJECTS.filter(p=>p.cat===cat.id&&(sub==='全部'||p.sub===sub)&&(diff==='全部'||p.difficulty===diff)&&(plat==='全部'||p.platform.includes(plat))&&(adj==='全部'||(adj==='可调参')===p.adjustable));}
$('#app').innerHTML='<div class="cat-layout"><aside class="side-nav" id="side-nav">'
+CATS.map(c=>'<button data-cat="'+c.id+'" class="'+(c.id===cat.id?'on':'')+'">'+icon(c.id,19)+c.name+'</button>'
+(c.id===cat.id?'<div class="sub-list">'+['全部',...c.subs].map(s=>'<button data-sub="'+s+'" class="'+(s===sub?'on':'')+'">'+s+'</button>').join('')+'</div>':'')).join('')
+'</aside><section><h2 class="sec-title" style="margin-top:6px">'+cat.name+'</h2><p class="sec-sub">'+cat.desc+' · '+list().length+' 个作品</p>'
+'<div class="chips" id="cat-chips">'+CATS.map(c=>'<button data-cat="'+c.id+'" class="'+(c.id===cat.id?'on':'')+'">'+c.name+'</button>').join('')+'</div>'
+'<div class="chips" id="sub-chips">'+['全部',...cat.subs].map(s=>'<button data-sub="'+s+'" class="'+(s===sub?'on':'')+'">'+s+'</button>').join('')+'</div>'
+'<div class="filters"><select id="f-diff" aria-label="难度"><option>全部</option><option>入门</option><option>进阶</option></select>'
+'<select id="f-plat" aria-label="平台"><option>全部</option><option>网页</option><option>移动端</option></select>'
+'<select id="f-adj" aria-label="参数"><option>全部</option><option>可调参</option><option>不可调参</option></select>'
+'<span style="color:var(--sub);font-size:14px">筛选：难度 / 平台 / 是否可调参 · 全部可复制代码 · 无外部API依赖</span></div>'
+'<div class="grid" id="cat-grid"></div></section></div>';
function paint(){const g=$('#cat-grid');destroyLive();g.innerHTML=list().length?list().map(cardHTML).join(''):'<div class="empty">这个组合下暂时没有作品</div>';bindCards(g);
$$('#sub-chips button').forEach(b=>b.classList.toggle('on',b.dataset.sub===sub));
$$('#side-nav [data-sub]').forEach(b=>b.classList.toggle('on',b.dataset.sub===sub));}
$$('[data-cat]').forEach(b=>b.onclick=()=>location.hash='#/cat/'+b.dataset.cat);
$$('[data-sub]').forEach(b=>b.onclick=()=>{sub=b.dataset.sub;paint();});
$('#f-diff').value=diff;$('#f-plat').value=plat;$('#f-adj').value=adj;
$('#f-diff').onchange=e=>{diff=e.target.value;paint();};
$('#f-plat').onchange=e=>{plat=e.target.value;paint();};
$('#f-adj').onchange=e=>{adj=e.target.value;paint();};
paint();window.scrollTo(0,savedScroll[catId]||0);
window.onscroll=()=>{savedScroll[catId]=window.scrollY;};}
function codeSnippet(p,params,lang){const fn=ENGINES[p.engine];
if(lang==='html')return '<!-- '+p.name+' · MiniLab 2.0 -->\n<div id="stage" style="position:relative;height:460px;overflow:hidden;border-radius:18px"></div>\n<script>\nconst engine='+fn.toString()+';\nengine(document.getElementById("stage"),'+JSON.stringify(params)+',{toast:alert,copy:t=>navigator.clipboard.writeText(t)});\n<\/script>';
if(lang==='vue')return '<template><div ref="stage" class="stage"></div></template>\n<script setup>\nimport {onMounted,ref} from "vue";\nconst stage=ref(null);\nconst engine='+fn.toString()+';\nonMounted(()=>engine(stage.value,'+JSON.stringify(params)+',{toast:alert,copy:t=>navigator.clipboard.writeText(t)}));\n<\/script>\n<style>.stage{position:relative;height:460px;overflow:hidden;border-radius:18px}</style>';
if(lang==='react')return 'import {useEffect,useRef} from "react";\nconst engine='+fn.toString()+';\nexport default function Demo(){const ref=useRef(null);\nuseEffect(()=>{const inst=engine(ref.current,'+JSON.stringify(params)+',{toast:alert,copy:t=>navigator.clipboard.writeText(t)});return ()=>inst&&inst.destroy&&inst.destroy();},[]);\nreturn <div ref={ref} style={{position:"relative",height:460,overflow:"hidden",borderRadius:18}}/>;}';
return '微信小程序 / uni-app：尚未适配。\n本项目当前为浏览器实现，不能直接当作 WXML/WXSS 代码使用。\n迁移要点：Canvas 逻辑可移植到小程序 Canvas 2D，DOM 结构需改写为 WXML，样式改 WXSS（rpx），手势用 touch 事件重绑。';}
function aiPrompt(p,params){return '请实现「'+p.name+'」：'+p.desc+'。\n分类：'+catById(p.cat).name+' / '+p.sub+'；适用场景：'+p.scene+'。\n参数：'+JSON.stringify(params)+'，参数变化需实时更新演示。\n要求：原生 HTML/CSS/JavaScript，移动端触控目标≥44px，动画用 transform/opacity，尊重 prefers-reduced-motion；核心流程完整闭环、按钮真实生效；完成后实际运行测试并报告未验证项。';}
function renderDetail(id,shareCode){const p=byId(id);if(!p){$('#app').innerHTML='<div class="empty">作品不存在或已归档，<a href="#/" style="color:var(--acc)">回首页</a></div>';return;}
recent=[id,...recent.filter(x=>x!==id)].slice(0,12);store.set('ml2_recent',recent);
const params=Object.fromEntries(p.params.map(x=>[x.key,x.val]));
const related=PROJECTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
$('#app').innerHTML='<div class="detail-head"><div class="crumb"><a href="#/cat/'+p.cat+'">'+catById(p.cat).name+'</a> / '+p.sub+'</div>'
+'<h1>'+esc(p.name)+(p.flagship?' <span class="flag">旗舰</span>':'')+'</h1><p style="color:var(--sub);font-size:16px;margin:0">'+esc(p.desc)+'</p></div>'
+'<div class="stage"><div class="stage-bar"><div class="seg" id="device-seg"><button data-d="phone">手机</button><button data-d="tablet">平板</button><button data-d="desktop" class="on">电脑</button></div><span class="sp"></span>'
+'<button class="btn" id="d-fav">'+heart(favs.has(p.id))+(favs.has(p.id)?'已收藏':'收藏')+'</button>'
+'<button class="btn" id="d-share">分享</button><button class="btn" id="d-full">全屏体验</button>'
+'<button class="btn primary" id="d-composer">加入组合器</button></div>'
+'<div class="stage-view" id="stage-view"><div class="frame" id="stage-frame"></div></div></div>'
+'<div class="detail-grid"><div><div class="panel"><h3>操作方法</h3><p style="color:var(--sub);line-height:1.75;margin:0">在上方预览区直接操作：点击、拖动、输入都会实时生效。右侧参数面板调整后，演示与下方代码同步更新；点「重置」恢复默认参数。'+(p.cat==='ai'?'本工具为本地规则/模板生成，未接入真实 AI 模型。':'')+'</p></div>'
+'<div class="panel"><h3>复制代码</h3><div class="seg" id="code-seg" style="margin-bottom:14px"><button data-l="html" class="on">HTML</button><button data-l="vue">Vue</button><button data-l="react">React</button><button data-l="mp">小程序</button></div>'
+'<pre class="code" id="code-pre"></pre><div class="btn-row"><button class="btn primary" id="copy-code">复制代码</button><button class="btn" id="copy-prompt">复制 AI 开发提示词</button></div></div>'
+'<h2 class="sec-title">相关推荐</h2><div class="grid">'+related.map(cardHTML).join('')+'</div></div>'
+'<aside><div class="panel"><h3>参数调整</h3><div id="params">'
+(p.params.length?p.params.map(x=>'<div class="param-row"><label>'+x.label+'</label><input type="range" data-k="'+x.key+'" min="'+x.min+'" max="'+x.max+'"'+((x.min%1||x.max%1||x.val%1)?' step="0.1"':'')+' value="'+x.val+'"><output data-o="'+x.key+'">'+x.val+'</output></div>').join(''):'<p style="color:var(--sub)">本作品通过预览区内控件操作，无外部参数。</p>')
+'</div><div class="btn-row"><button class="btn" id="d-reset">一键重置</button></div>'
+'<h3 style="margin-top:22px">预设效果</h3><div class="btn-row">'+['默认','夸张','克制'].map((n,i)=>'<button class="btn" data-preset="'+i+'">'+n+'</button>').join('')+'</div></div>'
+'<div class="panel" id="scheme-panel"><h3>我的方案</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">保存当前参数与预览区控件状态，下次回来一键恢复；也可导出成文件换设备用。</p>'
+'<div class="btn-row"><input id="scheme-name" placeholder="方案名，如：我的版本" aria-label="方案名" style="flex:1;min-width:140px;min-height:48px;border:1px solid var(--line);border-radius:14px;padding:10px 14px;font-size:16px;background:var(--card);color:var(--ink)"><button class="btn primary" id="scheme-save">保存方案</button></div>'
+'<div id="scheme-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div>'
+'<div class="btn-row" style="margin-top:14px"><button class="btn" id="scheme-export">导出方案文件</button><button class="btn" id="scheme-import-btn">导入方案文件</button><input type="file" id="scheme-import" accept="application/json,.json" hidden></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn" id="scheme-undo">撤销</button><button class="btn" id="scheme-redo">重做</button></div>'
+'<h3 style="margin-top:22px">A/B 对比</h3><div class="btn-row"><button class="btn" id="ab-save">把当前存为 A</button><button class="btn" id="ab-swap">与 A 互换</button></div><div id="ab-diff" style="margin-top:10px;color:var(--sub);line-height:1.7">尚未存 A。调好一个版本存为 A，再改参数，这里会列出差异。</div>'
+'<h3 style="margin-top:22px">种子随机探索</h3><p style="color:var(--sub);line-height:1.65;margin:0 0 12px">输入任意种子生成一组可复现的随机参数：同一种子永远得到同一组。</p>'
+'<div class="btn-row"><input id="seed-input" placeholder="种子，如 42 或 lucky" aria-label="随机种子" style="flex:1;min-width:140px;min-height:48px;border:1px solid var(--line);border-radius:14px;padding:10px 14px;font-size:16px;background:var(--card);color:var(--ink)"><button class="btn" id="seed-apply">按种子随机</button></div><div id="seed-note" style="color:var(--sub);line-height:1.65;margin-top:8px;font-size:14px"></div>'
+'</div>'
+'<div class="panel" id="gx-panel"><h3>交付与体检</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">把当前状态发给别人、自动存草稿、实测性能、体检触控与无障碍，再按清单逐条验收。</p>'
+'<h3 style="margin-top:6px">状态分享链接</h3>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="gx-share-gen">生成状态分享链接</button><button class="btn gx-btn" id="gx-share-copy">复制链接</button></div>'
+'<input id="gx-share-url" readonly placeholder="点上方按钮生成带当前状态的链接" aria-label="状态分享链接" class="gx-input" style="margin-top:10px">'
+'<div id="gx-share-msg" class="gx-note"></div>'
+'<h3 style="margin-top:22px">自动草稿</h3>'
+'<div id="gx-draft-box" class="gx-note">改动参数或预览区控件后会自动存为本机草稿，下次打开可恢复。</div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn gx-btn" id="gx-draft-restore" hidden>恢复上次草稿</button><button class="btn gx-btn" id="gx-draft-clear" hidden>清除草稿</button></div>'
+'<h3 style="margin-top:22px">性能自测</h3>'
+'<div class="btn-row"><button class="btn gx-btn" id="gx-perf-run">一键实测本作品</button><button class="btn gx-btn" id="gx-perf-copy" disabled>复制报告</button></div>'
+'<div id="gx-perf-out" class="gx-out">尚未实测。点击后在本机真实测量参数更新耗时、帧率与预览区节点数。</div>'
+'<h3 style="margin-top:22px">触控与无障碍体检</h3>'
+'<div class="btn-row"><button class="btn gx-btn" id="gx-audit-run">扫描预览区控件</button></div>'
+'<div id="gx-audit-out" class="gx-out">尚未扫描。点击后检查预览区控件的触控高度、可见文字与输入框标签。</div>'
+'<h3 style="margin-top:22px">验收清单</h3>'
+'<div id="gx-check-progress" class="gx-note" style="margin-bottom:8px"></div>'
+'<div id="gx-check-list"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn gx-btn" id="gx-check-export">复制清单文本</button></div>'
+'</div>'
+'<div class="panel" id="hx-panel"><h3>复现与对照</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">给当前状态打时间点快照、扫描每个参数的影响、打自己的标签，并把本作品打包成离线文件与说明书带走。</p>'
+'<h3 style="margin-top:6px">快照时间线</h3>'
+'<div class="btn-row"><input id="hx-snap-note" placeholder="备注（可选），如：调参前" aria-label="快照备注" class="gx-input" style="flex:1;min-width:140px;width:auto"><button class="btn primary gx-btn" id="hx-snap-add">打点保存快照</button></div>'
+'<div id="hx-snap-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div>'
+'<h3 style="margin-top:22px">参数灵敏度扫描</h3>'
+'<p class="gx-note" style="margin-top:0">逐个参数以当前值 ± 一步进试探，记录预览区变化量，试探后自动恢复原参数。</p>'
+'<div class="btn-row"><button class="btn gx-btn" id="hx-scan-run">开始扫描</button><button class="btn gx-btn" id="hx-scan-csv" disabled>导出扫描表 CSV</button></div>'
+'<div id="hx-scan-out" class="gx-out">尚未扫描。</div>'
+'<h3 style="margin-top:22px">本作标签</h3>'
+'<div class="btn-row"><input id="hx-tag-input" placeholder="新标签，如：毕设可用" aria-label="新标签" class="gx-input" style="flex:1;min-width:140px;width:auto"><button class="btn gx-btn" id="hx-tag-add">添加标签</button></div>'
+'<div id="hx-tag-list" style="margin-top:12px"></div>'
+'<div id="hx-tag-same" class="gx-note"></div>'
+'<h3 style="margin-top:22px">离线单文件包</h3>'
+'<div class="btn-row"><button class="btn gx-btn" id="hx-offline-dl">下载离线 HTML 包</button></div>'
+'<div class="gx-note">自包含单个 HTML 文件：含名称、说明、当前参数与直达链接，断网打开可读。</div>'
+'<h3 style="margin-top:22px">作品说明书</h3>'
+'<div class="btn-row"><button class="btn gx-btn" id="hx-manual-dl">下载 Markdown 说明书</button><button class="btn gx-btn" id="hx-manual-copy">复制说明书</button></div>'
+'<div id="hx-manual-msg" class="gx-note"></div>'
+'</div>'
+'<div class="panel" id="ix-panel"><h3>演示与复盘</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">锁定基线看差异、进演示模式计时讲解、给本作写批注、生成嵌入代码，最后给自己打分复盘。数据都保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">基线差异对比</h3>'
+'<p class="gx-note" style="margin-top:0">与「A/B 对比」不同：A/B 是把当前与 A 互换着看；这里是把当前状态锁定为固定基线，之后每处改动都实时列成差异表（差值与变化百分比），可导出 CSV 留档。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="ix-base-lock">锁定当前为基线</button><button class="btn gx-btn" id="ix-base-csv" disabled>导出差异 CSV</button><button class="btn gx-btn" id="ix-base-clear" disabled>清除基线</button></div>'
+'<div id="ix-base-out" class="gx-out">尚未锁定基线。调到一个满意的状态，点「锁定当前为基线」，再改参数或预览区控件，这里会实时列出差异。</div>'
+'<h3 style="margin-top:22px">演示模式</h3>'
+'<p class="gx-note" style="margin-top:0">把预览区放大到全屏（不支持全屏时在页面内放大），带演示计时，方便讲解或录屏；按 Esc 或点退出恢复。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="ix-demo-enter">进入演示模式</button></div>'
+'<div id="ix-demo-msg" class="gx-note"></div>'
+'<h3 style="margin-top:22px">批注笔记</h3>'
+'<input id="ix-note-title" placeholder="笔记标题（可选），如：调参心得" aria-label="笔记标题" class="gx-input">'
+'<textarea id="ix-note-body" placeholder="写下对本作品的批注：发现、待改点、灵感…" aria-label="笔记正文" class="gx-input" style="margin-top:10px;min-height:88px;resize:vertical"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ix-note-save">添加笔记</button><button class="btn gx-btn" id="ix-note-cancel" hidden>取消编辑</button><button class="btn gx-btn" id="ix-note-export">导出全部笔记 Markdown</button></div>'
+'<div id="ix-note-msg" class="gx-note"></div>'
+'<div id="ix-note-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div>'
+'<h3 style="margin-top:22px">嵌入代码生成器</h3>'
+'<p class="gx-note" style="margin-top:0">把本作品嵌进你的博客或文档：选尺寸与主题，复制 iframe 代码即可（下方为尺寸示意，不会真嵌套加载）。</p>'
+'<div class="btn-row" style="align-items:center"><label style="color:var(--sub);font-size:14px">宽度 <input id="ix-embed-w" type="number" value="800" min="200" max="1600" aria-label="嵌入宽度" class="gx-input" style="width:104px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">高度 <input id="ix-embed-h" type="number" value="600" min="200" max="1200" aria-label="嵌入高度" class="gx-input" style="width:104px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">主题 <select id="ix-embed-theme" aria-label="嵌入主题" class="gx-input" style="width:104px;display:inline-block"><option value="light">浅色</option><option value="dark">深色</option></select></label></div>'
+'<div id="ix-embed-preview" style="margin-top:12px"></div>'
+'<textarea id="ix-embed-code" readonly aria-label="iframe 嵌入代码" class="gx-input" style="margin-top:10px;min-height:76px;resize:vertical;overflow-wrap:anywhere"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ix-embed-copy">复制嵌入代码</button></div>'
+'<div id="ix-embed-msg" class="gx-note"></div>'
+'<h3 style="margin-top:22px">个人评分复盘</h3>'
+'<div class="btn-row" id="ix-rate-stars" role="group" aria-label="给本作品评分" style="align-items:center">'
+[1,2,3,4,5].map(n=>'<button class="btn gx-btn ix-star" data-ix-star="'+n+'" aria-label="'+n+' 星" aria-pressed="false">☆</button>').join('')
+'<span id="ix-rate-label" class="gx-note" style="margin-top:0">尚未评分</span></div>'
+'<input id="ix-rate-review" placeholder="一句复盘，如：动效流畅，手机端还可再优化" aria-label="一句复盘" class="gx-input" style="margin-top:10px">'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ix-rate-save">保存评分</button><button class="btn gx-btn" id="ix-rate-clear">清除本作评分</button><button class="btn gx-btn" id="ix-rate-export">导出评分 JSON</button></div>'
+'<div id="ix-rate-stats" class="gx-out"></div>'
+'<div id="ix-rate-msg" class="gx-note"></div>'
+'</div>'
+'<div class="panel" id="jx-panel"><h3>迁移与协作</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">记录参数变更、用键盘调参、打印报告、把本作全部本机数据打包迁移，并把多件作品放进对比篮横向比较。数据都保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">参数变更日志</h3>'
+'<p class="gx-note" style="margin-top:0">自动记录本作参数与预览区控件的每次变化（时间、名称、旧值 → 新值），连续拖动会合并为一条。日志按作品保存在本机，可导出 CSV 留档。</p>'
+'<div id="jx-log-count" class="gx-note"></div>'
+'<div id="jx-log-list" style="margin-top:10px;display:flex;flex-direction:column;gap:8px"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn gx-btn" id="jx-log-csv">导出日志 CSV</button><button class="btn gx-btn" id="jx-log-clear">清空日志</button></div>'
+'<h3 style="margin-top:22px">键盘调参</h3>'
+'<p class="gx-note" style="margin-top:0">开启后：<b>[</b> / <b>]</b> 切换当前参数，<b>-</b> / <b>=</b> 或 <b>←</b> / <b>→</b> 按步进增减，<b>0</b> 复位当前参数到默认值。正在输入框里打字时不会触发。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="jx-kbd-toggle" aria-pressed="false">开启键盘调参</button></div>'
+'<div id="jx-kbd-status" class="gx-out" aria-live="polite"></div>'
+'<h3 style="margin-top:22px">打印报告</h3>'
+'<p class="gx-note" style="margin-top:0">报告随当前状态自动更新；点「打印 / 存 PDF」只打印下方报告区（浏览器打印对话框里可选「另存为 PDF」）。</p>'
+'<div id="jx-report" class="jx-report"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn primary gx-btn" id="jx-print-btn">打印 / 存 PDF</button><button class="btn gx-btn" id="jx-report-refresh">刷新报告</button></div>'
+'<div id="jx-print-msg" class="gx-note"></div>'
+'<h3 style="margin-top:22px">全量数据迁移包</h3>'
+'<p class="gx-note" style="margin-top:0">与上方「我的方案」导入导出的区别：方案文件只含<b>单个方案的状态</b>；迁移包是<b>本作全部本机数据</b>——方案库、自动草稿、快照、验收清单、基线、批注笔记、标签、个人评分、变更日志、收藏与对比篮条目，换设备或换浏览器时一次搬走。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="jx-mig-export">导出全量迁移包</button><button class="btn gx-btn" id="jx-mig-import-btn">导入迁移包</button><input type="file" id="jx-mig-import" accept="application/json,.json" hidden></div>'
+'<div id="jx-mig-msg" class="gx-note"></div>'
+'<h3 style="margin-top:22px">对比篮</h3>'
+'<p class="gx-note" style="margin-top:0">把本作连同当前参数摘要加入对比篮（跨作品保存在本机，最多 8 件；重复加入会更新摘要）。去别的作品详情页也能继续往篮子里加，回到任意作品都能看到整篮对比。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="jx-basket-add">把本作加入对比篮</button><button class="btn gx-btn" id="jx-basket-md">导出对比 Markdown</button><button class="btn gx-btn" id="jx-basket-clear">清空对比篮</button></div>'
+'<div id="jx-basket-msg" class="gx-note"></div>'
+'<div id="jx-basket-out" style="margin-top:12px"></div>'
+'</div>'
+'<div class="panel" id="kx-panel"><h3>效率与批量</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">命令面板一键直达本页动作；批量场景表一次跑多组你给定的输入并出结果表（与「灵敏度扫描」不同：扫描是逐个参数 ± 一步探影响，批量是整组场景逐行验证）；演示脚本把多个状态编排成序自动播放（与「方案 / 快照」不同：那是单个状态的存取，脚本是多步连播）。数据都保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">命令面板</h3>'
+'<p class="gx-note" style="margin-top:0">点按钮或按 Ctrl/⌘+K 打开，输入关键词过滤动作，↑↓ 选择、回车执行、Esc 关闭。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="kx-cmd-open">打开命令面板（Ctrl/⌘+K）</button></div>'
+'<div id="kx-cmd-status" class="gx-note" aria-live="polite">尚未通过命令面板执行动作。</div>'
+'<h3 style="margin-top:22px">批量场景表</h3>'
+'<div id="kx-batch-mode" class="gx-note" style="margin-top:0"></div>'
+'<textarea id="kx-batch-input" class="gx-input" style="min-height:112px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="粘贴 CSV：首行表头，下面每行一组值" aria-label="批量场景 CSV"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn gx-btn" id="kx-batch-example">填入示例两行</button><button class="btn primary gx-btn" id="kx-batch-run">批量运行</button><button class="btn gx-btn" id="kx-batch-export" disabled>导出结果 CSV</button></div>'
+'<div id="kx-batch-status" class="gx-note" aria-live="polite">尚未批量运行。最多 50 行，非法行会逐行标注、不中断其余行；运行后自动恢复运行前状态。</div>'
+'<div id="kx-batch-out" style="margin-top:12px"></div>'
+'<h3 style="margin-top:22px">页内查找</h3>'
+'<div id="kx-find-box">'
+'<div class="btn-row"><input id="kx-find-input" class="gx-input" style="flex:1;min-width:140px;width:auto" placeholder="在本页查找关键词" aria-label="页内查找关键词"><button class="btn primary gx-btn" id="kx-find-run">查找</button></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn gx-btn" id="kx-find-prev" disabled>上一个</button><button class="btn gx-btn" id="kx-find-next" disabled>下一个</button><button class="btn gx-btn" id="kx-find-clear">清除</button></div>'
+'<div id="kx-find-status" class="gx-out" aria-live="polite">尚未查找。输入关键词后统计本页出现次数与命中元素，并可逐个定位。</div>'
+'</div>'
+'<h3 style="margin-top:22px">语音播报</h3>'
+'<p class="gx-note" style="margin-top:0">播报作品名、简介、当前参数摘要与预览区文字摘录，使用浏览器自带语音合成，不上传任何内容。</p>'
+'<div class="btn-row" style="align-items:center"><label style="color:var(--sub);font-size:14px">语速 <select id="kx-voice-rate" aria-label="播报语速" class="gx-input" style="width:104px;display:inline-block"><option value="0.8">0.8×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option></select></label>'
+'<button class="btn gx-btn" id="kx-voice-preview">预览播报文本</button><button class="btn primary gx-btn" id="kx-voice-speak">开始播报</button><button class="btn gx-btn" id="kx-voice-stop">停止播报</button></div>'
+'<div id="kx-voice-status" class="gx-out" aria-live="polite">尚未播报。点「预览播报文本」可先看将要读出的内容。</div>'
+'<h3 style="margin-top:22px">演示脚本</h3>'
+'<p class="gx-note" style="margin-top:0">把当前状态存为一步，排好顺序后一键连播，适合讲解与录屏；脚本按作品保存在本机，最多 30 步，可导出 / 导入 JSON。</p>'
+'<div class="btn-row"><input id="kx-script-name" class="gx-input" style="flex:1;min-width:140px;width:auto" placeholder="步骤名（可选），如：开场状态" aria-label="步骤名">'
+'<label style="color:var(--sub);font-size:14px">间隔 ms <input id="kx-script-delay" type="number" value="900" min="100" max="10000" step="100" aria-label="每步间隔毫秒" class="gx-input" style="width:104px;display:inline-block"></label>'
+'<button class="btn primary gx-btn" id="kx-script-add">把当前状态存为一步</button></div>'
+'<div id="kx-script-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn primary gx-btn" id="kx-script-play">播放脚本</button><button class="btn gx-btn" id="kx-script-stop" disabled>停止播放</button>'
+'<button class="btn gx-btn" id="kx-script-export">导出脚本 JSON</button><button class="btn gx-btn" id="kx-script-import-btn">导入脚本 JSON</button><input type="file" id="kx-script-import" accept="application/json,.json" hidden></div>'
+'<div id="kx-script-status" class="gx-note" aria-live="polite"></div>'
+'</div>'
+'<div class="panel" id="lx-panel"><h3>稳健与留痕</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">给参数设你自己的警戒线并留越界记录；用随机扰动测输出稳不稳；把复盘提醒写进日历；生成分享卡图片；看本作的本机使用统计。数据都保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">参数警戒线</h3>'
+'<p class="gx-note" style="margin-top:0">与参数本身的 min/max 不同：min/max 是滑杆能拖到的范围；警戒线是你自设的安全带，当前值越过它会红色报警并把越界事件（时间、参数、值）留痕，可导出 CSV。留空表示该侧不设防。</p>'
+'<div id="lx-guard-box"></div>'
+'<div id="lx-guard-alarm" role="alert" style="display:none;margin-top:12px;background:#fef2f2;border:1px solid #fca5a5;color:#b91c1c;border-radius:14px;padding:12px 14px;line-height:1.7;font-weight:600"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn primary gx-btn" id="lx-guard-save">保存警戒线</button><button class="btn gx-btn" id="lx-guard-clear">清除警戒线</button><button class="btn gx-btn" id="lx-guard-csv">导出越界日志 CSV</button><button class="btn gx-btn" id="lx-guard-log-clear">清空越界日志</button></div>'
+'<div id="lx-guard-status" class="gx-note" aria-live="polite"></div>'
+'<div id="lx-guard-log" style="margin-top:10px;display:flex;flex-direction:column;gap:8px"></div>'
+'<h3 style="margin-top:22px">蒙特卡洛稳健性</h3>'
+'<p class="gx-note" style="margin-top:0">与「灵敏度扫描」（逐个参数 ± 一步）和「批量场景表」（你给定整行输入）不同：这里按种子生成随机扰动，在 ±幅度内同时扰动全部参数，看预览区输出变化的比例与波动；同一种子两次运行结果一致，运行后自动恢复运行前状态。</p>'
+'<div class="btn-row" style="align-items:center"><label style="color:var(--sub);font-size:14px">扰动幅度 % <input id="lx-mc-amp" type="number" value="10" min="1" max="100" step="1" aria-label="扰动幅度百分比" class="gx-input" style="width:96px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">次数 <input id="lx-mc-n" type="number" value="30" min="1" max="100" step="1" aria-label="扰动次数" class="gx-input" style="width:96px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">种子 <input id="lx-mc-seed" value="42" aria-label="随机种子" class="gx-input" style="width:104px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn primary gx-btn" id="lx-mc-run">运行蒙特卡洛</button><button class="btn gx-btn" id="lx-mc-csv" disabled>导出结果 CSV</button></div>'
+'<div id="lx-mc-status" class="gx-note" aria-live="polite">尚未运行。扰动基于当前参数值，次数上限 100。</div>'
+'<div id="lx-mc-out" style="margin-top:12px"></div>'
+'<h3 style="margin-top:22px">复盘日历提醒</h3>'
+'<p class="gx-note" style="margin-top:0">与「批注笔记」不同：笔记只是记录，提醒带时间触发。选好时间生成 .ics 日历文件导入你的日历；提醒同时保存在本机，到期后打开本作详情会在这里提示「已到期」。</p>'
+'<div class="btn-row"><input id="lx-rem-when" type="datetime-local" aria-label="提醒日期时间" class="gx-input" style="flex:1;min-width:180px;width:auto">'
+'<input id="lx-rem-note" placeholder="备注（可选），如：复盘调参结果" aria-label="提醒备注" class="gx-input" style="flex:1;min-width:140px;width:auto"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn primary gx-btn" id="lx-rem-add">生成 .ics 并保存提醒</button></div>'
+'<div id="lx-rem-msg" class="gx-note" aria-live="polite"></div>'
+'<div id="lx-rem-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div>'
+'<h3 style="margin-top:22px">分享卡 PNG</h3>'
+'<p class="gx-note" style="margin-top:0">与「嵌入代码 / 打印报告」不同：这里生成一张 1080×1350 的图片卡（作品名、分类、简介、当前参数摘要、直达链接、日期），适合发到社交平台。</p>'
+'<div class="btn-row"><button class="btn gx-btn" id="lx-card-preview-btn">生成分享卡预览</button><button class="btn primary gx-btn" id="lx-card-dl">下载分享卡 PNG</button></div>'
+'<div id="lx-card-msg" class="gx-note" aria-live="polite">尚未生成。参数摘要取当前值，改完参数可重新生成。</div>'
+'<img id="lx-card-img" alt="分享卡预览缩略图" style="display:none;margin-top:12px;width:180px;max-width:100%;border-radius:14px;border:1px solid var(--line)">'
+'<h3 style="margin-top:22px">本作使用统计</h3>'
+'<p class="gx-note" style="margin-top:0">与「参数变更日志」不同：日志记每次改动的明细，这里是聚合统计——本机打开次数、累计停留秒数、参数变更次数（连续拖动合并计一次）。只存在本机，不上传。</p>'
+'<div id="lx-stat-out" class="gx-out"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn gx-btn" id="lx-stat-export">导出统计 JSON</button><button class="btn gx-btn" id="lx-stat-reset">重置本作统计</button></div>'
+'<div id="lx-stat-msg" class="gx-note" aria-live="polite"></div>'
+'</div>'
+'<div class="panel" id="mx-panel"><h3>取色与体检</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">从预览区直接取色组调色板、把预览文字提取成结构化数据、实测本页链接、查看本机存储占用，并给常用动作绑单键快捷键。五项都不依赖外部参数，无参数作品同样可用；数据都保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">取色与调色板</h3>'
+'<p class="gx-note" style="margin-top:0">与「分享卡 PNG」（生成整张图片）不同：这里点预览区任意位置取单个颜色——画布读真实像素，普通元素取背景 / 文字色链——攒成调色板后导出 CSS 变量或色板 PNG，方便把本作配色用到你自己的项目。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="mx-pick-toggle" aria-pressed="false">进入取色模式</button><button class="btn gx-btn" id="mx-palette-add">把当前色加入调色板</button></div>'
+'<div id="mx-pick-status" class="gx-note" aria-live="polite">尚未取色。点「进入取色模式」后，回到上方预览区点击任意位置取色；按 Esc 或再点按钮退出。</div>'
+'<div id="mx-pick-current" class="gx-out">当前色：尚未取色</div>'
+'<div id="mx-palette-list" style="margin-top:12px;display:flex;flex-wrap:wrap;gap:10px"></div>'
+'<div class="btn-row" style="margin-top:12px"><button class="btn gx-btn" id="mx-palette-css">导出 CSS 变量</button><button class="btn gx-btn" id="mx-palette-png">导出调色板 PNG</button><button class="btn gx-btn" id="mx-palette-clear">清空调色板</button></div>'
+'<div id="mx-palette-status" class="gx-note" aria-live="polite"></div>'
+'<h3 style="margin-top:22px">结构化提取</h3>'
+'<p class="gx-note" style="margin-top:0">与「页内查找」（找关键词位置）不同：这里把预览区的数字（含单位上下文）、表格行、列表项提取成结构化行，也可用你自己的正则（捕获组）提取，结果可导出 CSV / JSON 拿去继续分析；没有匹配就明示，不编造数据。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="mx-extract-run">提取数字 / 表格 / 列表</button></div>'
+'<div class="btn-row" style="margin-top:10px"><input id="mx-regex-input" class="gx-input" style="flex:1;min-width:160px;width:auto" placeholder="自定义正则，如：([0-9.]+)\\s*(%|px|元)" aria-label="自定义提取正则"><button class="btn gx-btn" id="mx-regex-run">按正则提取</button></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn gx-btn" id="mx-extract-csv" disabled>导出提取 CSV</button><button class="btn gx-btn" id="mx-extract-json" disabled>导出提取 JSON</button></div>'
+'<div id="mx-extract-status" class="gx-note" aria-live="polite">尚未提取。点「提取数字 / 表格 / 列表」，或填正则后点「按正则提取」。</div>'
+'<div id="mx-extract-out" style="margin-top:12px"></div>'
+'<h3 style="margin-top:22px">链接与资源体检</h3>'
+'<p class="gx-note" style="margin-top:0">与「触控与无障碍体检」（查控件）不同：这里枚举本页与预览区的链接和图片，分类锚点 / 站内 / 站外 / 空链接；站内链接真实发请求测状态码，站外只列出不请求（标注未测，避免跨域误报）。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="mx-links-run">开始链接体检</button><button class="btn gx-btn" id="mx-links-csv" disabled>导出体检 CSV</button></div>'
+'<div id="mx-links-status" class="gx-note" aria-live="polite">尚未体检。点「开始链接体检」后逐条列出并实测站内链接。</div>'
+'<div id="mx-links-out" style="margin-top:12px"></div>'
+'<h3 style="margin-top:22px">本地存储管理</h3>'
+'<p class="gx-note" style="margin-top:0">与「全量数据迁移包」（整包导出本作数据）不同：这里逐键查看本作与 MiniLab 全局的 localStorage 占用，可单键导出 JSON 备份、单键删除（二次确认，只删你点选的那一键）。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="mx-store-refresh">刷新存储列表</button></div>'
+'<div id="mx-store-summary" class="gx-out"></div>'
+'<div id="mx-store-status" class="gx-note" aria-live="polite"></div>'
+'<div id="mx-store-list" style="margin-top:12px;display:flex;flex-direction:column;gap:10px"></div>'
+'<h3 style="margin-top:22px">自定义快捷键</h3>'
+'<p class="gx-note" style="margin-top:0">与「键盘调参」（固定的 [ ] - = 键）不同：这里把你选的单键（字母 / 数字）绑到动作上并持久保存；输入框聚焦时不触发，同键重复绑定会提示冲突。</p>'
+'<div class="btn-row"><input id="mx-key-input" class="gx-input" style="width:96px;flex:none" maxlength="1" placeholder="单键" aria-label="要绑定的单键（字母或数字）">'
+'<select id="mx-key-action" class="gx-input" style="flex:1;min-width:150px;width:auto" aria-label="快捷键动作">'
+'<option value="random">随机参数</option><option value="reset">重置参数</option><option value="fav" selected>收藏 / 取消收藏本作</option><option value="cmd">打开命令面板</option><option value="top">回到顶部</option></select>'
+'<button class="btn primary gx-btn" id="mx-key-bind">绑定</button><button class="btn gx-btn" id="mx-key-clear">清空全部绑定</button></div>'
+'<div id="mx-key-note" class="gx-note"></div>'
+'<div id="mx-key-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div>'
+'<div id="mx-key-status" class="gx-note" aria-live="polite"></div>'
+'<div id="mx-key-last" class="gx-out">最近触发：尚无。绑定后在页面空白处按对应单键即可执行。</div>'
+'</div>'
+'<div class="panel" id="nx-panel"><h3>跨端与专注</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">把本页扫到手机上继续看、给自己定一个要在预览区达成的目标、记录网络状态变化、按自己的眼睛调可读性，并把问题整理成一份可直接发出的反馈报告。五项都不依赖外部参数，无参数作品同样可用；数据都保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">二维码直达</h3>'
+'<p class="gx-note" style="margin-top:0">与「分享卡 PNG」（一张介绍图）和「状态分享链接」（一串要复制的网址）不同：这里把当前页面地址编码成真正的二维码图片，手机扫码即可直达本页，适合跨设备接续；二维码在本机生成，不经过任何第三方服务。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="nx-qr-run">生成本页二维码</button><button class="btn gx-btn" id="nx-qr-dl">下载二维码 PNG</button></div>'
+'<canvas id="nx-qr-canvas" width="180" height="180" role="img" aria-label="本页二维码（尚未生成）" style="display:block;margin-top:12px;width:180px;max-width:100%;height:auto;image-rendering:pixelated;border:1px solid var(--line);border-radius:14px;background:#fff"></canvas>'
+'<div id="nx-qr-status" class="gx-note" aria-live="polite">尚未生成。点「生成本页二维码」后，用手机相机扫码即可打开当前页面。</div>'
+'<h3 style="margin-top:22px">目标达成挑战</h3>'
+'<p class="gx-note" style="margin-top:0">与「验收清单」（逐条人工勾选）不同：这里由程序自动判定——填一个目标数字或文字，操作上方预览区后点检查，程序扫描预览区文本判断是否达成（数字允许 1% 相对误差，文字大小写不敏感），每次尝试都按作品记账。</p>'
+'<div class="btn-row"><input id="nx-goal-input" class="gx-input" style="flex:1;min-width:160px;width:auto" placeholder="目标，如：100 或 完成" aria-label="挑战目标（数字或文字）"><button class="btn primary gx-btn" id="nx-goal-check">检查是否达成</button><button class="btn gx-btn" id="nx-goal-clear">清空挑战记录</button></div>'
+'<div id="nx-goal-status" class="gx-note" aria-live="polite"></div>'
+'<h3 style="margin-top:22px">网络与离线日志</h3>'
+'<p class="gx-note" style="margin-top:0">与「离线单文件包」（把作品打包带走）不同：这里记录的是网络本身的变化——手动记录当前在线状态与连接质量，断网 / 恢复时也会自动追加一条，按作品保存在本机（最多 100 条），可导出 CSV 复盘弱网时段。</p>'
+'<div class="btn-row"><button class="btn primary gx-btn" id="nx-net-run">记录当前网络状态</button><button class="btn gx-btn" id="nx-net-export">导出日志 CSV</button><button class="btn gx-btn" id="nx-net-clear">清空日志</button></div>'
+'<div id="nx-net-status" class="gx-note" aria-live="polite"></div>'
+'<h3 style="margin-top:22px">可读性调节</h3>'
+'<p class="gx-note" style="margin-top:0">与「触控与无障碍体检」（扫描控件是否达标）不同：这里直接改变你正在看的页面——放大详情内容字号、切换高对比配色，并实测当前主题文字与背景的 WCAG 对比度。设置全局保存，进入任意作品详情自动应用。</p>'
+'<div class="btn-row" style="align-items:center"><label style="color:var(--sub);font-size:14px">字号档位 <select id="nx-read-scale" aria-label="字号档位" class="gx-input" style="width:112px;display:inline-block"><option value="100" selected>100%</option><option value="112">112%</option><option value="125">125%</option></select></label>'
+'<button class="btn gx-btn" id="nx-read-contrast" aria-pressed="false">切换高对比</button><button class="btn gx-btn" id="nx-read-reset">恢复默认可读性</button></div>'
+'<div id="nx-read-status" class="gx-note" aria-live="polite"></div>'
+'<h3 style="margin-top:22px">反馈报告生成</h3>'
+'<p class="gx-note" style="margin-top:0">与「批注笔记」（记给自己看）和「打印报告」（打印当前状态）不同：这里生成一份发给维护者的结构化报告，自动带上作品、页面地址、当前参数、浏览器与视口信息，你只需选类型、写清现象，复制或下载 .md 即可发出。</p>'
+'<div class="btn-row"><label style="color:var(--sub);font-size:14px">类型 <select id="nx-fb-type" aria-label="反馈类型" class="gx-input" style="width:128px;display:inline-block"><option value="缺陷" selected>缺陷</option><option value="建议">建议</option><option value="数据错误">数据错误</option></select></label></div>'
+'<textarea id="nx-fb-desc" class="gx-input" style="margin-top:10px;min-height:88px;resize:vertical" placeholder="描述问题或建议，如：点某按钮后预览区没有反应，期望…" aria-label="反馈描述"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="nx-fb-gen">生成反馈报告</button><button class="btn gx-btn" id="nx-fb-copy">复制报告</button><button class="btn gx-btn" id="nx-fb-dl">下载报告 .md</button></div>'
+'<textarea id="nx-fb-out" readonly aria-label="生成的反馈报告" class="gx-input" style="margin-top:10px;min-height:140px;resize:vertical;overflow-wrap:anywhere" placeholder="生成的报告会出现在这里"></textarea>'
+'<div id="nx-fb-status" class="gx-note" aria-live="polite">尚未生成报告。选类型、写描述后点「生成反馈报告」。</div>'
+'</div>'
+'<div class="panel" id="ox-panel"><h3>校验与工具箱</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">五件与作品参数无关的日常小工具：校验文件真伪、压缩转换图片、对比两段文本、随机分组抽样、生成强密码。五项都不依赖外部参数，无参数作品同样可用；文件与文本只在本机浏览器处理，不上传。</p>'
+'<h3 style="margin-top:6px">文件哈希校验</h3>'
+'<p class="gx-note" style="margin-top:0">与「链接与资源体检」（测链接状态码）不同：这里算的是内容本身的 SHA-256 指纹——选一个文件或粘贴一段文本，算出哈希后与对方给的期望哈希比对，一致才说明内容没被改动。</p>'
+'<div class="btn-row"><button class="btn gx-btn" id="ox-hash-file-btn">选择文件</button><input type="file" id="ox-hash-file" hidden><span id="ox-hash-file-name" class="gx-note" style="margin-top:0">尚未选择文件（选文件后优先按文件算，清空选择则按下方文本算）</span></div>'
+'<textarea id="ox-hash-text" class="gx-input" style="margin-top:10px;min-height:76px;resize:vertical" placeholder="或在这里粘贴要校验的文本（按 UTF-8 编码计算）" aria-label="要校验的文本"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ox-hash-run">计算 SHA-256</button><button class="btn gx-btn" id="ox-hash-copy" disabled>复制哈希</button></div>'
+'<input id="ox-hash-expect" class="gx-input" style="margin-top:10px;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="期望哈希（可选，64 位十六进制），填好后点比对" aria-label="期望哈希">'
+'<div class="btn-row" style="margin-top:10px"><button class="btn gx-btn" id="ox-hash-check">与期望哈希比对</button></div>'
+'<div id="ox-hash-status" class="gx-note" aria-live="polite">尚未计算。选文件或粘贴文本后点「计算 SHA-256」。</div>'
+'<h3 style="margin-top:22px">图片压缩转换</h3>'
+'<p class="gx-note" style="margin-top:0">与「分享卡 PNG」（生成一张介绍图）和「取色与调色板」（取单个颜色）不同：这里处理你自己的图片——限制最大宽度、选质量与格式（JPEG / PNG / WebP），在本机用 canvas 重新编码后下载，适合发图前瘦身或换格式。</p>'
+'<div class="btn-row"><button class="btn gx-btn" id="ox-img-file-btn">选择图片</button><input type="file" id="ox-img-file" accept="image/*" hidden><span id="ox-img-file-name" class="gx-note" style="margin-top:0">尚未选择图片</span></div>'
+'<div class="btn-row" style="margin-top:10px;align-items:center"><label style="color:var(--sub);font-size:14px">最大宽度 px <input id="ox-img-maxw" type="number" value="1280" min="16" max="10000" step="1" aria-label="最大宽度像素" class="gx-input" style="width:112px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">质量 % <input id="ox-img-quality" type="number" value="82" min="1" max="100" step="1" aria-label="压缩质量百分比（PNG 不适用）" class="gx-input" style="width:96px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">格式 <select id="ox-img-format" aria-label="输出格式" class="gx-input" style="width:112px;display:inline-block"><option value="image/jpeg" selected>JPEG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ox-img-run">压缩转换</button><button class="btn gx-btn" id="ox-img-dl" disabled>下载转换后图片</button></div>'
+'<img id="ox-img-preview" alt="转换后图片预览" style="display:none;margin-top:12px;max-width:100%;border-radius:14px;border:1px solid var(--line)">'
+'<div id="ox-img-status" class="gx-note" aria-live="polite">尚未转换。选一张图片，设好最大宽度、质量与格式后点「压缩转换」（PNG 为无损格式，质量设置不生效）。</div>'
+'<h3 style="margin-top:22px">文本差异对比</h3>'
+'<p class="gx-note" style="margin-top:0">与「基线差异对比 / A/B 对比」（比的是本作参数状态）不同：这里比任意两段文本，逐行做 LCS 最长公共子序列对齐，绿色为新增行、红色为删除行；两段文本按作品保存在本机，刷新不丢（每段上限 2000 行）。</p>'
+'<textarea id="ox-diff-a" class="gx-input" style="min-height:96px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="旧文本（A），每行一条" aria-label="旧文本 A"></textarea>'
+'<textarea id="ox-diff-b" class="gx-input" style="margin-top:10px;min-height:96px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="新文本（B），每行一条" aria-label="新文本 B"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ox-diff-run">逐行对比</button><button class="btn gx-btn" id="ox-diff-export" disabled>导出 diff .txt</button></div>'
+'<div id="ox-diff-status" class="gx-note" aria-live="polite">尚未对比。填好两段文本后点「逐行对比」。</div>'
+'<div id="ox-diff-out" style="margin-top:12px"></div>'
+'<h3 style="margin-top:22px">随机分组抽样</h3>'
+'<p class="gx-note" style="margin-top:0">与「种子随机探索 / 蒙特卡洛稳健性」（随机的是本作参数）不同：这里随机的是名单——每行一个名字，给种子与组数后用 mulberry32 洗牌再轮流发牌分组，各组人数最多差 1；同一种子结果可复现，名单、种子与组数按作品保存在本机。</p>'
+'<textarea id="ox-group-names" class="gx-input" style="min-height:96px;resize:vertical" placeholder="名单，每行一个名字" aria-label="分组名单，每行一个"></textarea>'
+'<div class="btn-row" style="margin-top:10px;align-items:center"><label style="color:var(--sub);font-size:14px">种子 <input id="ox-group-seed" value="42" aria-label="分组随机种子" class="gx-input" style="width:112px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">组数 <input id="ox-group-count" type="number" value="3" min="1" step="1" aria-label="组数" class="gx-input" style="width:96px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ox-group-run">随机分组</button><button class="btn gx-btn" id="ox-group-export" disabled>导出分组 CSV</button></div>'
+'<div id="ox-group-status" class="gx-note" aria-live="polite">尚未分组。填名单、种子与组数后点「随机分组」。</div>'
+'<div id="ox-group-out" style="margin-top:12px"></div>'
+'<h3 style="margin-top:22px">强密码生成</h3>'
+'<p class="gx-note" style="margin-top:0">用浏览器密码学随机源 crypto.getRandomValues 生成（拒绝采样，无取模偏差），每个勾选的字符集至少出现一个；熵按长度 × log₂（字符集大小）估算。密码只显示在下方输入框里，不保存、不上传，关掉页面即消失。</p>'
+'<div class="btn-row" style="align-items:center"><label style="color:var(--sub);font-size:14px">长度 <input id="ox-pwd-len" type="number" value="20" min="4" max="128" step="1" aria-label="密码长度" class="gx-input" style="width:96px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px;display:inline-flex;align-items:center;gap:6px;min-height:44px"><input type="checkbox" id="ox-pwd-lower" checked style="width:20px;height:20px">小写字母</label>'
+'<label style="color:var(--sub);font-size:14px;display:inline-flex;align-items:center;gap:6px;min-height:44px"><input type="checkbox" id="ox-pwd-upper" checked style="width:20px;height:20px">大写字母</label>'
+'<label style="color:var(--sub);font-size:14px;display:inline-flex;align-items:center;gap:6px;min-height:44px"><input type="checkbox" id="ox-pwd-digit" checked style="width:20px;height:20px">数字</label>'
+'<label style="color:var(--sub);font-size:14px;display:inline-flex;align-items:center;gap:6px;min-height:44px"><input type="checkbox" id="ox-pwd-symbol" checked style="width:20px;height:20px">符号</label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ox-pwd-gen">生成密码</button><button class="btn gx-btn" id="ox-pwd-copy" disabled>复制密码</button></div>'
+'<input id="ox-pwd-out" readonly aria-label="生成的密码" class="gx-input" style="margin-top:10px;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="生成的密码会出现在这里（不保存）">'
+'<div id="ox-pwd-status" class="gx-note" aria-live="polite">尚未生成。选好长度与字符集后点「生成密码」。</div>'
+'</div>'
+'<div class="panel" id="px-panel"><h3>数据与专注</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">把表格算出统计、把日期算清工作日、把文本算清阅读时长，用番茄钟专注一会儿，再把 JSON 格式化校验。五项都不依赖外部参数，无参数作品同样可用；数据只保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">表格数据透视</h3>'
+'<p class="gx-note" style="margin-top:0">与「结构化提取」（从预览区抓数字）不同：这里对整张 CSV 表格逐列算个数、均值、中位数、最小、最大与标准差；也能一键把上方预览区的数字导入成单列再算。</p>'
+'<textarea id="px-csv-input" class="gx-input" style="min-height:96px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="粘贴 CSV，首行可为表头，如：&#10;姓名,分数&#10;甲,80&#10;乙,90" aria-label="CSV 表格输入"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="px-csv-run">逐列统计</button><button class="btn gx-btn" id="px-csv-from-preview">导入预览区数字</button><button class="btn gx-btn" id="px-csv-export" disabled>导出统计 CSV</button></div>'
+'<div id="px-csv-status" class="gx-note" aria-live="polite">尚未统计。粘贴 CSV 后点「逐列统计」，或点「导入预览区数字」。</div>'
+'<div id="px-csv-out" style="margin-top:12px"></div>'
+'<h3 style="margin-top:22px">日期与工作日计算</h3>'
+'<p class="gx-note" style="margin-top:0">与「复盘日历提醒」（生成 .ics 提醒）不同：这里算的是天数本身——距目标日还有几天、含起止共有几个工作日（周一至周五，扣除你填的节假日）。</p>'
+'<div class="btn-row" style="align-items:center"><label style="color:var(--sub);font-size:14px">目标日期 <input id="px-date-target" type="date" aria-label="目标日期" class="gx-input" style="width:170px;display:inline-block"></label></div>'
+'<textarea id="px-date-holidays" class="gx-input" style="margin-top:10px;min-height:64px;resize:vertical" placeholder="节假日（可选），每行一个，如 2027-01-01" aria-label="节假日列表，每行一个日期"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="px-date-run">计算天数</button><button class="btn gx-btn" id="px-date-export" disabled>导出结果 txt</button></div>'
+'<div id="px-date-status" class="gx-note" aria-live="polite">尚未计算。选好目标日期后点「计算天数」。</div>'
+'<div id="px-date-out" class="gx-out" style="margin-top:12px">结果会出现在这里</div>'
+'<h3 style="margin-top:22px">文本统计与阅读时长</h3>'
+'<p class="gx-note" style="margin-top:0">与「文本差异对比」（比两段文本）和「页内查找」（找关键词）不同：这里统计一段文本本身——字符、中文、英文单词、段落、句子与预计阅读时长，并列出高频词字；文本按作品保存在本机。</p>'
+'<textarea id="px-text-input" class="gx-input" style="min-height:96px;resize:vertical" placeholder="粘贴要统计的文本" aria-label="要统计的文本"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="px-text-run">统计文本</button><button class="btn gx-btn" id="px-text-export" disabled>导出统计 txt</button></div>'
+'<div id="px-text-status" class="gx-note" aria-live="polite">尚未统计。粘贴文本后点「统计文本」。</div>'
+'<div id="px-text-out" class="gx-out" style="margin-top:12px">结果会出现在这里</div>'
+'<h3 style="margin-top:22px">番茄专注计时</h3>'
+'<p class="gx-note" style="margin-top:0">与「目标达成挑战」（判定预览区是否达标）不同：这是一个真正的专注计时器——设好分钟数开始，到时自动记录一次专注，按作品保存在本机可导出复盘。</p>'
+'<div class="btn-row" style="align-items:center"><label style="color:var(--sub);font-size:14px">专注分钟 <input id="px-pomo-minutes" type="number" value="25" min="0.01" step="0.01" aria-label="专注分钟数，可小数" class="gx-input" style="width:112px;display:inline-block"></label>'
+'<button class="btn primary gx-btn" id="px-pomo-start">开始专注</button><button class="btn gx-btn" id="px-pomo-reset">重置</button><button class="btn gx-btn" id="px-pomo-export">导出记录 CSV</button></div>'
+'<div id="px-pomo-display" class="gx-out" style="margin-top:12px;font-size:28px;font-weight:900;text-align:center">25:00</div>'
+'<div id="px-pomo-status" class="gx-note" aria-live="polite">尚未开始。设好分钟数后点「开始专注」。</div>'
+'<div id="px-pomo-log" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div>'
+'<h3 style="margin-top:22px">JSON 格式化校验</h3>'
+'<p class="gx-note" style="margin-top:0">与「结构化提取」（从页面抓数据）不同：这里校验你贴入的 JSON 本身——格式化或压缩、报键总数与最大嵌套深度，非法时给出解析错误；输入按作品保存在本机。</p>'
+'<textarea id="px-json-input" class="gx-input" style="min-height:96px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="粘贴 JSON，如 {&quot;a&quot;:[1,2,3]}" aria-label="JSON 输入"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="px-json-format">格式化</button><button class="btn gx-btn" id="px-json-minify">压缩</button><button class="btn gx-btn" id="px-json-copy">复制输出</button><button class="btn gx-btn" id="px-json-export">下载 .json</button></div>'
+'<textarea id="px-json-out" readonly aria-label="JSON 输出" class="gx-input" style="margin-top:10px;min-height:110px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="格式化结果会出现在这里"></textarea>'
+'<div id="px-json-status" class="gx-note" aria-live="polite">尚未校验。粘贴 JSON 后点「格式化」或「压缩」。</div>'
+'</div>'
+'<div class="panel" id="qx-panel"><h3>换算与整理</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">把单位换算清楚、把正则先测明白、把表格整理成 Markdown、把进制与字节算准，再用可复现的种子抽样洗牌。五项都不依赖外部参数，无参数作品同样可用；数据只保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">单位换算</h3>'
+'<p class="gx-note" style="margin-top:0">与「表格数据透视」（对整张表做统计）不同：这里做的是单个量在不同单位间的精确换算，覆盖长度、重量、温度、面积、体积、速度与数据量；温度按仿射公式换算（不是简单乘系数），如 100°C = 212°F、1 英里 = 1609.344 米。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">类别 <select id="qx-unit-cat" aria-label="换算类别" class="gx-input" style="width:132px;display:inline-block">'
+'<option value="length" selected>长度</option><option value="weight">重量</option><option value="temp">温度</option><option value="area">面积</option><option value="volume">体积</option><option value="speed">速度</option><option value="data">数据量</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">数值 <input id="qx-unit-value" type="number" value="1" step="any" aria-label="要换算的数值" class="gx-input" style="width:132px;display:inline-block"></label></div>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px">从 <select id="qx-unit-from" aria-label="源单位" class="gx-input" style="width:158px;display:inline-block"></select></label>'
+'<button class="btn gx-btn" id="qx-unit-swap" aria-label="交换源单位与目标单位">⇄ 交换</button>'
+'<label style="color:var(--sub);font-size:14px">到 <select id="qx-unit-to" aria-label="目标单位" class="gx-input" style="width:158px;display:inline-block"></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="qx-unit-run">换算</button><button class="btn gx-btn" id="qx-unit-copy" disabled>复制结果</button></div>'
+'<div id="qx-unit-status" class="gx-note" aria-live="polite">尚未换算。选好类别与单位后点「换算」。</div>'
+'<div id="qx-unit-out" class="gx-out" style="margin-top:12px">结果会出现在这里</div>'
+'<h3 style="margin-top:22px">正则表达式测试器</h3>'
+'<p class="gx-note" style="margin-top:0">与「页内查找」（在页面里找关键词）和「文本差异对比」（比两段文本）不同：这里验证你写的正则本身——列出每处匹配的位置、内容与捕获分组，表达式写错会直接报错；模式与文本按作品保存在本机。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:200px">表达式 <input id="qx-regex-pattern" type="text" placeholder="如 (\\d{4})-(\\d{2})" aria-label="正则表达式" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<label style="color:var(--sub);font-size:14px">标志 <input id="qx-regex-flags" type="text" value="g" aria-label="正则标志，如 g i m s u" class="gx-input" style="width:96px;display:inline-block;font-family:ui-monospace,Menlo,Consolas,monospace"></label></div>'
+'<textarea id="qx-regex-text" class="gx-input" style="margin-top:10px;min-height:80px;resize:vertical" placeholder="粘贴要测试的文本" aria-label="正则测试文本"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="qx-regex-run">测试匹配</button><button class="btn gx-btn" id="qx-regex-export" disabled>导出结果 txt</button></div>'
+'<div id="qx-regex-status" class="gx-note" aria-live="polite">尚未测试。填好表达式与文本后点「测试匹配」（自动按全局匹配列出全部结果）。</div>'
+'<div id="qx-regex-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-all">结果会出现在这里</div>'
+'<h3 style="margin-top:22px">Markdown 表格生成器</h3>'
+'<p class="gx-note" style="margin-top:0">与「表格数据透视」（算均值中位数）不同：这里只做格式整理——把 CSV/TSV 转成可直接贴进文档的 Markdown 表格，首行为表头，自动生成对齐行，单元格里的竖线会自动转义；输入按作品保存在本机。</p>'
+'<textarea id="qx-md-input" class="gx-input" style="min-height:96px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="粘贴 CSV 或 TSV，首行为表头，如：&#10;姓名,分数&#10;甲,80&#10;乙,90" aria-label="CSV 或 TSV 表格输入"></textarea>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px">对齐 <select id="qx-md-align" aria-label="列对齐方式" class="gx-input" style="width:132px;display:inline-block"><option value="left" selected>左对齐</option><option value="center">居中</option><option value="right">右对齐</option></select></label>'
+'<button class="btn primary gx-btn" id="qx-md-run">生成表格</button><button class="btn gx-btn" id="qx-md-copy" disabled>复制 Markdown</button><button class="btn gx-btn" id="qx-md-export" disabled>下载 .md</button></div>'
+'<div id="qx-md-status" class="gx-note" aria-live="polite">尚未生成。粘贴表格后点「生成表格」。</div>'
+'<textarea id="qx-md-out" readonly aria-label="Markdown 表格输出" class="gx-input" style="margin-top:10px;min-height:110px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="Markdown 表格会出现在这里"></textarea>'
+'<h3 style="margin-top:22px">进制与字节换算</h3>'
+'<p class="gx-note" style="margin-top:0">与「校验与工具箱」的哈希（算摘要）和强密码生成不同：这里算的是数本身——整数在二/八/十/十六进制间互转（大整数不丢精度，如 255 = 0xFF），并分析一段文本的 UTF-8 字节数与字节序列（如「你好」占 6 字节）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:180px">整数 <input id="qx-base-input" type="text" value="255" aria-label="要转换的整数" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<label style="color:var(--sub);font-size:14px">输入进制 <select id="qx-base-from" aria-label="输入进制" class="gx-input" style="width:132px;display:inline-block"><option value="10" selected>十进制</option><option value="2">二进制</option><option value="8">八进制</option><option value="16">十六进制</option></select></label>'
+'<button class="btn primary gx-btn" id="qx-base-run">转换进制</button></div>'
+'<div id="qx-base-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-all">进制结果会出现在这里</div>'
+'<div class="btn-row" style="align-items:center;margin-top:14px">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:180px">文本 <input id="qx-utf8-text" type="text" value="你好" aria-label="要分析字节的文本" class="gx-input" style="width:100%;display:block;margin-top:6px"></label>'
+'<button class="btn primary gx-btn" id="qx-utf8-run">分析字节</button><button class="btn gx-btn" id="qx-base-export" disabled>导出结果 txt</button></div>'
+'<div id="qx-utf8-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-all">字节分析会出现在这里</div>'
+'<div id="qx-base-status" class="gx-note" aria-live="polite">尚未计算。填好整数点「转换进制」，或填好文本点「分析字节」。</div>'
+'<h3 style="margin-top:22px">随机抽样与洗牌</h3>'
+'<p class="gx-note" style="margin-top:0">与「随机分组」（把名单分成多组）和强密码生成（不可复现）不同：这里从名单里不重复地抽 N 个、或把整份名单洗牌打乱顺序，并用种子保证可复现——同一种子、同一名单，结果永远一致，方便复核抽签过程；名单按作品保存在本机。</p>'
+'<textarea id="qx-sample-list" class="gx-input" style="min-height:96px;resize:vertical" placeholder="每行一个名字或条目" aria-label="抽样名单，每行一个"></textarea>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px">抽几个 <input id="qx-sample-count" type="number" value="3" min="1" step="1" aria-label="抽样个数" class="gx-input" style="width:96px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">种子 <input id="qx-sample-seed" type="text" value="minilab" aria-label="随机种子，同一种子结果可复现" class="gx-input" style="width:132px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px"><input id="qx-sample-dedupe" type="checkbox" checked aria-label="抽样前先去重"> 先去重</label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="qx-sample-run">抽样</button><button class="btn gx-btn" id="qx-sample-shuffle">洗牌全部</button><button class="btn gx-btn" id="qx-sample-copy" disabled>复制结果</button><button class="btn gx-btn" id="qx-sample-export" disabled>导出结果 txt</button></div>'
+'<div id="qx-sample-status" class="gx-note" aria-live="polite">尚未抽样。每行填一个条目，设好个数与种子后点「抽样」。</div>'
+'<div id="qx-sample-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-all">结果会出现在这里</div>'
+'</div>'
+'<div class="panel" id="rx-panel"><h3>校对与排版</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">把中文标点校对干净、把文献引用生成三种格式、把时间戳换算到五个时区、把颜色对比度按 WCAG 判定达标、把图片裁剪比例算出最大内接框。五项都不依赖外部参数，无参数作品同样可用；数据只保存在本机浏览器。</p>'
+'<h3 style="margin-top:6px">中文标点校对</h3>'
+'<p class="gx-note" style="margin-top:0">检测中文语境里的半角标点（, . ! ? ; :）、重复标点与多余空格，给出问题计数和修正版，如「你好,世界!!」修正为「你好，世界！」。数字里的小数点与千分位（如 3.14、1,000）、时间里的冒号（如 12:30）不会被改；中文与英文之间的单个空格保留，连续多个空格压缩为一个。</p>'
+'<textarea id="rx-punct-input" class="gx-input" style="min-height:96px;resize:vertical" placeholder="粘贴要校对的中文文本，如：你好,世界!! 今天  天气不错 ;我们去公园吧?" aria-label="要校对的中文文本"></textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="rx-punct-run">校对标点</button><button class="btn gx-btn" id="rx-punct-copy" disabled>复制修正版</button><button class="btn gx-btn" id="rx-punct-export" disabled>下载 .txt</button></div>'
+'<div id="rx-punct-status" class="gx-note" aria-live="polite">尚未校对。粘贴文本后点「校对标点」。</div>'
+'<div id="rx-punct-counts" class="gx-out" style="margin-top:12px">问题计数会出现在这里</div>'
+'<textarea id="rx-punct-out" readonly aria-label="标点修正版文本" class="gx-input" style="margin-top:10px;min-height:96px;resize:vertical" placeholder="修正版文本会出现在这里"></textarea>'
+'<h3 style="margin-top:22px">文献引用生成</h3>'
+'<p class="gx-note" style="margin-top:0">填作者、标题、年份、来源与类型，一次生成 GB/T 7714、APA、MLA 三种格式。期刊的来源填期刊名，专著的来源填出版社，网页的来源填网站名或网址；作者按输入原样排入（英文作者请按「姓, 名首字母」自行填写）。未填卷、期、页码，正式投稿前请按期刊要求补全。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:180px">作者 <input id="rx-cite-author" type="text" placeholder="如 张三；或 Smith, J." aria-label="文献作者" class="gx-input" style="width:100%;display:block;margin-top:6px"></label>'
+'<label style="color:var(--sub);font-size:14px;flex:2;min-width:200px">标题 <input id="rx-cite-title" type="text" placeholder="如 液态玻璃界面的可用性研究" aria-label="文献标题" class="gx-input" style="width:100%;display:block;margin-top:6px"></label></div>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px">年份 <input id="rx-cite-year" type="number" placeholder="如 2024" min="1000" max="9999" step="1" aria-label="出版年份" class="gx-input" style="width:118px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:180px">来源 <input id="rx-cite-source" type="text" placeholder="期刊名 / 出版社 / 网站名或网址" aria-label="文献来源" class="gx-input" style="width:100%;display:block;margin-top:6px"></label>'
+'<label style="color:var(--sub);font-size:14px">类型 <select id="rx-cite-type" aria-label="文献类型" class="gx-input" style="width:118px;display:inline-block"><option value="journal" selected>期刊</option><option value="book">专著</option><option value="web">网页</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="rx-cite-run">生成引用</button><button class="btn gx-btn" id="rx-cite-copy" disabled>复制全部三格式</button></div>'
+'<div id="rx-cite-status" class="gx-note" aria-live="polite">尚未生成。填好作者、标题与年份后点「生成引用」。</div>'
+'<div id="rx-cite-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">三种格式的引用会出现在这里</div>'
+'<h3 style="margin-top:22px">时间戳与时区换算</h3>'
+'<p class="gx-note" style="margin-top:0">输入 Unix 时间戳（自动识别秒或毫秒，如 1700000000）或本地日期时间，输出 UTC、北京时间、纽约、伦敦、东京时间，并显示相对现在的时间差。时区换算按浏览器内置的 IANA 时区规则计算（含夏令时）；本地日期时间按你设备当前时区解读。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:200px">Unix 时间戳 <input id="rx-time-input" type="text" inputmode="numeric" placeholder="如 1700000000 或 1700000000000" aria-label="Unix 时间戳，秒或毫秒" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<button class="btn primary gx-btn" id="rx-time-run">按时间戳换算</button><button class="btn gx-btn" id="rx-time-now">现在</button></div>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">本地日期时间 <input id="rx-time-local" type="datetime-local" step="1" aria-label="本地日期时间" class="gx-input" style="width:100%;display:block;margin-top:6px"></label>'
+'<button class="btn gx-btn" id="rx-time-local-run">按本地时间换算</button><button class="btn gx-btn" id="rx-time-copy" disabled>复制结果</button></div>'
+'<div id="rx-time-status" class="gx-note" aria-live="polite">尚未换算。填时间戳点「按时间戳换算」，或选本地时间点「按本地时间换算」。</div>'
+'<div id="rx-time-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">各时区时间会出现在这里</div>'
+'<h3 style="margin-top:22px">颜色对比度 WCAG</h3>'
+'<p class="gx-note" style="margin-top:0">按 WCAG 相对亮度公式算前景与背景的对比度比值，并判定 AA / AAA 是否达标（正文与大字标准不同，大字指 18pt 以上或 14pt 以上粗体）。黑白对比为 21.00:1，是最大值；正文 AA 需 ≥4.5:1。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">前景色 <input id="rx-contrast-fg-color" type="color" value="#000000" aria-label="前景色取色" class="gx-input" style="width:72px;display:inline-block;padding:4px;vertical-align:middle"></label>'
+'<input id="rx-contrast-fg-hex" type="text" value="#000000" aria-label="前景色十六进制值" class="gx-input" style="width:118px;display:inline-block;font-family:ui-monospace,Menlo,Consolas,monospace">'
+'<button class="btn gx-btn" id="rx-contrast-swap" aria-label="交换前景色与背景色">⇄ 交换</button>'
+'<label style="color:var(--sub);font-size:14px">背景色 <input id="rx-contrast-bg-color" type="color" value="#ffffff" aria-label="背景色取色" class="gx-input" style="width:72px;display:inline-block;padding:4px;vertical-align:middle"></label>'
+'<input id="rx-contrast-bg-hex" type="text" value="#ffffff" aria-label="背景色十六进制值" class="gx-input" style="width:118px;display:inline-block;font-family:ui-monospace,Menlo,Consolas,monospace"></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="rx-contrast-run">计算对比度</button><button class="btn gx-btn" id="rx-contrast-copy" disabled>复制结果</button></div>'
+'<div id="rx-contrast-status" class="gx-note" aria-live="polite">尚未计算。选好前景色与背景色后点「计算对比度」。</div>'
+'<div id="rx-contrast-preview" style="margin-top:12px;border:1px solid var(--line);border-radius:14px;padding:14px;line-height:1.7;background:#ffffff;color:#000000">预览：这段正文就是前景色写在背景色上的样子。<span style="font-size:22px;font-weight:700">大字标题示例</span></div>'
+'<div id="rx-contrast-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">对比度与达标判定会出现在这里</div>'
+'<h3 style="margin-top:22px">图片裁剪比例计算</h3>'
+'<p class="gx-note" style="margin-top:0">填原图宽高与目标比例，算最大内接裁剪框（不拉伸、居中裁剪）的尺寸、偏移、裁后像素量与保留百分比。如 1920×1080 裁成 1:1 得 1080×1080，横向偏移 420 像素。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">原图宽 <input id="rx-crop-w" type="number" value="1920" min="1" step="1" aria-label="原图宽度，像素" class="gx-input" style="width:118px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">原图高 <input id="rx-crop-h" type="number" value="1080" min="1" step="1" aria-label="原图高度，像素" class="gx-input" style="width:118px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">目标比例 <select id="rx-crop-ratio" aria-label="目标裁剪比例" class="gx-input" style="width:132px;display:inline-block"><option value="1:1" selected>1:1 方图</option><option value="4:3">4:3</option><option value="16:9">16:9</option><option value="3:4">3:4</option><option value="9:16">9:16 竖屏</option><option value="custom">自定义</option></select></label></div>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px">自定义宽比 <input id="rx-crop-rw" type="number" value="21" min="0.01" step="any" aria-label="自定义比例宽" class="gx-input" style="width:96px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">自定义高比 <input id="rx-crop-rh" type="number" value="9" min="0.01" step="any" aria-label="自定义比例高" class="gx-input" style="width:96px;display:inline-block"></label>'
+'<button class="btn primary gx-btn" id="rx-crop-run">计算裁剪框</button><button class="btn gx-btn" id="rx-crop-copy" disabled>复制结果</button></div>'
+'<div id="rx-crop-status" class="gx-note" aria-live="polite">尚未计算。填好原图宽高与目标比例后点「计算裁剪框」（自定义比例选「自定义」后生效）。</div>'
+'<div id="rx-crop-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">裁剪框尺寸与偏移会出现在这里</div>'
+'</div>'
+'<div class="panel" id="sx-panel"><h3>地理与校验</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">把经纬度在十进制与度分秒之间互转、算两地球面距离与方位角、校验 ISBN 与 ISSN 的校验位、估算密码熵、计算 SHA-256 哈希。五项都不依赖外部参数，无参数作品同样可用；密码只在本机内存中计算，不保存、不外发。</p>'
+'<h3 style="margin-top:6px">经纬度格式转换</h3>'
+'<p class="gx-note" style="margin-top:0">与前面的文本、时间换算不同，这里处理地理坐标本身：十进制度转度分秒（DMS）与度分（DM），也能把 DMS 反算回十进制。如 39.9042° = 39°54′15.12″。填两个数时按「纬度, 经度」理解，纬度范围 ±90、经度范围 ±180；只填一个数按普通角度转换。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">十进制坐标 <input id="sx-coord-dec" type="text" inputmode="decimal" placeholder="如 39.9042, 116.4074（北京）或单个 39.9042" aria-label="十进制经纬度，纬度在前经度在后" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<button class="btn primary gx-btn" id="sx-coord-dec-run">转 DMS / DM</button></div>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">度分秒坐标 <input id="sx-coord-dms" type="text" placeholder="如 39°54′15.12″N; 116°24′26.64″E" aria-label="度分秒经纬度，两组之间用分号分隔" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<button class="btn gx-btn" id="sx-coord-dms-run">转十进制</button><button class="btn gx-btn" id="sx-coord-copy" disabled>复制结果</button></div>'
+'<div id="sx-coord-status" class="gx-note" aria-live="polite">尚未转换。填十进制坐标点「转 DMS / DM」，或填度分秒点「转十进制」。</div>'
+'<div id="sx-coord-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">转换结果会出现在这里</div>'
+'<h3 style="margin-top:22px">球面距离与方位角</h3>'
+'<p class="gx-note" style="margin-top:0">与上一项只换格式不同，这里按球面几何算两点间的大圆距离（haversine 公式，地球半径取 6371 km）、出发时的初始方位角与到达后回望的反方位角。如北京（39.9042, 116.4074）到上海（31.2304, 121.4737）约 1067 km。球面模型与真实椭球距离有小幅偏差，适合估算不适合测绘。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">起点纬度 <input id="sx-dist-lat1" type="number" value="39.9042" min="-90" max="90" step="any" aria-label="起点纬度" class="gx-input" style="width:118px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">起点经度 <input id="sx-dist-lon1" type="number" value="116.4074" min="-180" max="180" step="any" aria-label="起点经度" class="gx-input" style="width:118px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">终点纬度 <input id="sx-dist-lat2" type="number" value="31.2304" min="-90" max="90" step="any" aria-label="终点纬度" class="gx-input" style="width:118px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">终点经度 <input id="sx-dist-lon2" type="number" value="121.4737" min="-180" max="180" step="any" aria-label="终点经度" class="gx-input" style="width:118px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="sx-dist-run">计算距离与方位角</button><button class="btn gx-btn" id="sx-dist-swap">⇄ 交换起终点</button><button class="btn gx-btn" id="sx-dist-copy" disabled>复制结果</button></div>'
+'<div id="sx-dist-status" class="gx-note" aria-live="polite">尚未计算。默认已填北京到上海，点「计算距离与方位角」即可验证约 1067 km。</div>'
+'<div id="sx-dist-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">距离与方位角会出现在这里</div>'
+'<h3 style="margin-top:22px">ISBN / ISSN 校验</h3>'
+'<p class="gx-note" style="margin-top:0">与下面 SHA-256 的密码学哈希不同，这里校验的是出版物编号自带的校验位：ISBN-13 用 1/3 交替权重，ISBN-10 与 ISSN 用递减权重模 11（校验位可为 X）。可填完整号码验真伪，也可只填前段（ISBN-13 前 12 位、ISBN-10 前 9 位、ISSN 前 7 位）算出校验位应为多少。连字符可有可无。如 ISSN 0378-5955 是合法号码。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">号码 <input id="sx-isbn-input" type="text" placeholder="如 978-7-121-38234-5 或 0378-5955" aria-label="ISBN 或 ISSN 号码" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<label style="color:var(--sub);font-size:14px">类型 <select id="sx-isbn-type" aria-label="号码类型" class="gx-input" style="width:132px;display:inline-block"><option value="auto" selected>自动识别</option><option value="isbn13">ISBN-13</option><option value="isbn10">ISBN-10</option><option value="issn">ISSN</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="sx-isbn-run">校验 / 算校验位</button><button class="btn gx-btn" id="sx-isbn-copy" disabled>复制结果</button></div>'
+'<div id="sx-isbn-status" class="gx-note" aria-live="polite">尚未校验。填号码后点「校验 / 算校验位」；长度不对会直接报错。</div>'
+'<div id="sx-isbn-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">校验结论与应有的校验位会出现在这里</div>'
+'<h3 style="margin-top:22px">密码熵估算</h3>'
+'<p class="gx-note" style="margin-top:0">按字符集大小估算密码熵（bits），并提示连续数字、重复字符、纯数字、键盘序列等弱模式。密码只在你这台设备的浏览器内存里计算，不保存、不外发、不写入本地存储，算完可点「清空」抹掉输入框。如 8 位纯小写字母熵 = 8 × log2(26) ≈ 37.6 bits。破解时间按每秒 100 亿次（1e10 次/秒）暴力尝试、平均尝试半个搜索空间估算；熵是随机生成假设下的上限，弱模式会让实际强度更低。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">密码 <input id="sx-pw-input" type="password" autocomplete="off" placeholder="在此输入要估算的密码（本地计算）" aria-label="要估算强度的密码，仅本地计算" class="gx-input" style="width:100%;display:block;margin-top:6px"></label>'
+'<label style="color:var(--sub);font-size:14px"><input id="sx-pw-show" type="checkbox" aria-label="显示密码明文"> 显示</label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="sx-pw-run">估算熵</button><button class="btn gx-btn" id="sx-pw-clear">清空</button><button class="btn gx-btn" id="sx-pw-copy" disabled>复制报告（不含密码）</button></div>'
+'<div id="sx-pw-status" class="gx-note" aria-live="polite">尚未估算。输入密码后点「估算熵」；建议先用一个假密码试，如 8 位小写字母应得约 37.6 bits。</div>'
+'<div id="sx-pw-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">熵、字符构成与弱模式提示会出现在这里（不回显密码）</div>'
+'<h3 style="margin-top:22px">SHA-256 哈希</h3>'
+'<p class="gx-note" style="margin-top:0">与上面 ISBN 校验位不同，这是密码学摘要：任意文本算出 256 位指纹，改一个字结果全变，且不能反推原文。优先用浏览器 crypto.subtle 计算，非安全上下文（如 file:// 打开）不可用时自动改用内置纯 JS 实现，结果一致。如 SHA-256(abc) = ba7816bf…20015ad。文本按 UTF-8 编码；可填期望值比对一致与否。</p>'
+'<textarea id="sx-hash-input" class="gx-input" style="min-height:80px;resize:vertical" placeholder="输入要计算哈希的文本，如 abc" aria-label="要计算 SHA-256 的文本"></textarea>'
+'<div class="btn-row" style="align-items:center;margin-top:10px">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">期望值（可选） <input id="sx-hash-expect" type="text" placeholder="粘贴期望的十六进制或 Base64 摘要比对" aria-label="期望的 SHA-256 摘要，用于比对" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="sx-hash-run">计算 SHA-256</button><button class="btn gx-btn" id="sx-hash-copy" disabled>复制十六进制</button><button class="btn gx-btn" id="sx-hash-export" disabled>下载结果 .txt</button></div>'
+'<div id="sx-hash-status" class="gx-note" aria-live="polite">尚未计算。输入文本后点「计算 SHA-256」；输入 abc 应得 ba7816bf 开头的摘要。</div>'
+'<div id="sx-hash-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-all">十六进制与 Base64 摘要会出现在这里</div>'
+'<div class="panel" id="tx-panel"><h3>数理与生命</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">罗马数字互转、复数四则与模/辐角、已知三边解三角形、DNA 互补链与遗传密码翻译、化学式摩尔质量与元素质量分数。五项都不依赖外部参数，无参数作品同样可用；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">罗马数字互转</h3>'
+'<p class="gx-note" style="margin-top:0">与普通进制换算不同，罗马数字没有 0、没有位值，靠符号相加与六种减法记法（IV/IX/XL/XC/CD/CM）拼数，只表示 1–3999。填阿拉伯数字转罗马，填罗马转阿拉伯并严格校验：IIII、IC、VV 这类常见错写会报错并说明应怎么写。如 2026 = MMXXVI。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">数字（阿拉伯或罗马） <input id="tx-roman-input" type="text" placeholder="如 2026 或 MMXXVI" aria-label="阿拉伯数字或罗马数字" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<button class="btn primary gx-btn" id="tx-roman-run">互转</button><button class="btn gx-btn" id="tx-roman-copy" disabled>复制结果</button></div>'
+'<div id="tx-roman-status" class="gx-note" aria-live="polite">尚未转换。填 2026 应得 MMXXVI；填 MMXXVI 应得 2026。</div>'
+'<div id="tx-roman-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">转换结果会出现在这里</div>'
+'<h3 style="margin-top:22px">复数运算</h3>'
+'<p class="gx-note" style="margin-top:0">与实数计算器不同，这里按 i²=-1 做复数代数：z1=a+bi、z2=c+di，一次算和、差、积、商，并给出模 |z|、辐角 arg(z)（度，-180° 到 180°）与共轭。商用分母实数化（乘共轭）求得，z2 为 0 时报错。如 (3+4i)(1-2i)=11-2i，|3+4i|=5，arg(3+4i)≈53.13°。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">a（z1 实部） <input id="tx-cx-a" type="number" value="3" step="any" aria-label="z1 实部 a" class="gx-input" style="width:92px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">b（z1 虚部） <input id="tx-cx-b" type="number" value="4" step="any" aria-label="z1 虚部 b" class="gx-input" style="width:92px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">c（z2 实部） <input id="tx-cx-c" type="number" value="1" step="any" aria-label="z2 实部 c" class="gx-input" style="width:92px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">d（z2 虚部） <input id="tx-cx-d" type="number" value="-2" step="any" aria-label="z2 虚部 d" class="gx-input" style="width:92px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="tx-cx-run">计算复数</button><button class="btn gx-btn" id="tx-cx-copy" disabled>复制结果</button></div>'
+'<div id="tx-cx-status" class="gx-note" aria-live="polite">尚未计算。默认已填 z1=3+4i、z2=1-2i，点「计算复数」应得积 11-2i。</div>'
+'<div id="tx-cx-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">和、差、积、商、模、辐角与共轭会出现在这里</div>'
+'<h3 style="margin-top:22px">三角形求解（SSS）</h3>'
+'<p class="gx-note" style="margin-top:0">与只算面积的工具不同，这里由三边完整解三角形：余弦定理求三角、海伦公式求面积，并给出周长、外接圆半径 R=abc/(4Δ)、内切圆半径 r=Δ/s（s 为半周长）与锐角/直角/钝角判定。不满足三角不等式（两边和 ≤ 第三边）直接报错。如 3-4-5：面积 6、R=2.5、r=1、直角在边 5 的对面。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">边 a <input id="tx-tri-a" type="number" value="3" min="0" step="any" aria-label="边 a" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">边 b <input id="tx-tri-b" type="number" value="4" min="0" step="any" aria-label="边 b" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">边 c <input id="tx-tri-c" type="number" value="5" min="0" step="any" aria-label="边 c" class="gx-input" style="width:100px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="tx-tri-run">求解三角形</button><button class="btn gx-btn" id="tx-tri-copy" disabled>复制结果</button></div>'
+'<div id="tx-tri-status" class="gx-note" aria-live="polite">尚未求解。默认已填 3、4、5，点「求解三角形」应得面积 6、R=2.5、r=1。</div>'
+'<div id="tx-tri-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">三角、面积、周长与内外接圆半径会出现在这里</div>'
+'<h3 style="margin-top:22px">DNA 互补链与翻译</h3>'
+'<p class="gx-note" style="margin-top:0">与文本反转/大小写工具不同，这里按碱基配对（A↔T、C↔G）求互补链与反向互补链（5′→3′ 方向），算 GC 含量，并按标准遗传密码表从第一个碱基起三联体翻译为氨基酸（单字母+三字母），终止密码子标 * 并提示其位置。允许小写与空白；非法字符会指出位置。如 ATGGCTTAA → 互补 TACCGAATT，翻译 M A *（ATG=M、GCT=A、TAA=终止）。</p>'
+'<textarea id="tx-dna-input" class="gx-input" style="min-height:80px;resize:vertical;font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="输入 DNA 序列，如 ATGGCTTAA" aria-label="DNA 序列，仅 A C G T">ATGGCTTAA</textarea>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="tx-dna-run">分析 DNA</button><button class="btn gx-btn" id="tx-dna-copy" disabled>复制结果</button></div>'
+'<div id="tx-dna-status" class="gx-note" aria-live="polite">尚未分析。默认已填 ATGGCTTAA，点「分析 DNA」应得互补链 TACCGAATT、翻译 M A *。</div>'
+'<div id="tx-dna-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-all">互补链、反向互补链、GC 含量与氨基酸序列会出现在这里</div>'
+'<h3 style="margin-top:22px">摩尔质量计算</h3>'
+'<p class="gx-note" style="margin-top:0">与按单个元素查原子量不同，这里解析完整化学式（支持括号与下标数字，可嵌套），用内置 36 种常用元素原子量（IUPAC 2021 常规原子量）算摩尔质量与各元素质量分数。未知元素、括号不配平、大小写写错（如 CO 与 Co）会报错。如 H2O≈18.015 g/mol、H2SO4≈98.07 g/mol、Ca(OH)2≈74.09 g/mol。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">化学式 <input id="tx-molar-input" type="text" placeholder="如 H2SO4、Ca(OH)2、C6H12O6" aria-label="化学式，元素首字母大写" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label>'
+'<button class="btn primary gx-btn" id="tx-molar-run">算摩尔质量</button><button class="btn gx-btn" id="tx-molar-copy" disabled>复制结果</button></div>'
+'<div id="tx-molar-status" class="gx-note" aria-live="polite">尚未计算。填 H2O 应得约 18.015 g/mol；填 Ca(OH)2 应得约 74.09 g/mol。</div>'
+'<div id="tx-molar-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">摩尔质量与各元素质量分数会出现在这里</div>'
+'</div>'
+'<div class="panel" id="uy-panel"><h3>生活与工程速算</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">房贷等额本息/等额本金对比、露点与绝对湿度、分贝叠加、坡度换算、电阻色环读数。五项都不依赖外部参数，无参数作品同样可用；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">房贷对比（等额本息 vs 等额本金）</h3>'
+'<p class="gx-note" style="margin-top:0">等额本息每月还款固定；等额本金每月还固定本金、利息逐月递减，总利息更少但前期月供更高。月利率 = 年利率 ÷ 12。已知答案：本金 100 万元、年利率 3.1%、30 年 → 等额本息月供 ≈4270.16 元、总利息 ≈537259 元；等额本金首月 ≈5361.11 元、末月 ≈2784.95 元、总利息 ≈466292 元，两者总利息差 ≈70967 元。年利率填 0 时两种月供都等于本金 ÷ 期数。本金须大于 0，年限须为正整数。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">本金（元） <input id="uy-loan-principal" type="number" value="1000000" min="0" step="any" aria-label="贷款本金，元" class="gx-input" style="width:130px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">年利率（%） <input id="uy-loan-rate" type="number" value="3.1" min="0" step="any" aria-label="年利率，百分比" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">年限（年） <input id="uy-loan-years" type="number" value="30" min="1" step="1" aria-label="贷款年限，正整数年" class="gx-input" style="width:90px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="uy-loan-run">对比两种还法</button><button class="btn gx-btn" id="uy-loan-copy" disabled>复制结果</button></div>'
+'<div id="uy-loan-status" class="gx-note" aria-live="polite">尚未计算。默认已填 100 万元、3.1%、30 年，点「对比两种还法」应得等额本息月供约 4270.16 元。</div>'
+'<div id="uy-loan-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">两种还法的月供、总利息与差额会出现在这里</div>'
+'<h3 style="margin-top:22px">露点与湿度</h3>'
+'<p class="gx-note" style="margin-top:0">露点用 Magnus 公式（a=17.625、b=243.04）由温度与相对湿度反算：空气冷却到露点就开始结露/起雾，露点越高体感越闷热，结果里附分级提示；同时给出绝对湿度（g/m³）。已知答案：30℃、相对湿度 60% → 露点 ≈21.39℃、绝对湿度 ≈18.18 g/m³（很闷热）。相对湿度 100% 时露点等于温度；相对湿度须在 0–100% 之间（不含 0）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">温度（℃） <input id="uy-dew-temp" type="number" value="30" step="any" aria-label="温度，摄氏度" class="gx-input" style="width:110px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">相对湿度（%） <input id="uy-dew-rh" type="number" value="60" min="0" max="100" step="any" aria-label="相对湿度，百分比，0 到 100 之间不含 0" class="gx-input" style="width:110px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="uy-dew-run">算露点</button><button class="btn gx-btn" id="uy-dew-copy" disabled>复制结果</button></div>'
+'<div id="uy-dew-status" class="gx-note" aria-live="polite">尚未计算。默认已填 30℃、60%，点「算露点」应得露点约 21.39℃。</div>'
+'<div id="uy-dew-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">露点、绝对湿度与体感分级会出现在这里</div>'
+'<h3 style="margin-top:22px">分贝叠加</h3>'
+'<p class="gx-note" style="margin-top:0">声级不能直接相加，要按声强叠加：合成声级 = 10·log10(Σ10^(Li/10))。已知答案：80,80 → 83.01 dB（两个等响声源只高 3.01 dB，不是 160 dB）；80,70 → 80.41 dB，最响单源占总声强约 90.91%。多个声级用逗号分隔，只填数字，如 80,70,65。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;flex:1;min-width:220px">各声源声级（dB，逗号分隔） <input id="uy-db-input" type="text" value="80,80" placeholder="如 80,70,65" aria-label="多个声级，逗号分隔，单位分贝" class="gx-input" style="width:100%;display:block;margin-top:6px;font-family:ui-monospace,Menlo,Consolas,monospace"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="uy-db-run">合成声级</button><button class="btn gx-btn" id="uy-db-copy" disabled>复制结果</button></div>'
+'<div id="uy-db-status" class="gx-note" aria-live="polite">尚未计算。默认已填 80,80，点「合成声级」应得 83.01 dB；改填 80,70 应得 80.41 dB。</div>'
+'<div id="uy-db-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">合成声级、最响单源占比与差值会出现在这里</div>'
+'<h3 style="margin-top:22px">坡度换算</h3>'
+'<p class="gx-note" style="margin-top:0">坡度% = tan(角度) × 100，坡比 1:x 中 x = 水平距离 ÷ 高差，三者互换。已知答案：30° → 57.74%、1:1.732；45° → 100%、1:1。两种填法选一：填角度（可再填水平距离，算实际高差与斜距），或清空角度、填水平距离 + 高差（高差为负表示下坡）。角度须满足 0 ≤ 角度 &lt; 90°，水平距离须大于 0。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">角度（°，可空） <input id="uy-slope-angle" type="number" value="30" min="0" max="90" step="any" aria-label="坡度角度，度，0 到 90 之间不含 90" class="gx-input" style="width:110px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">水平距离（可空） <input id="uy-slope-dist" type="number" placeholder="如 100" min="0" step="any" aria-label="水平距离，大于 0" class="gx-input" style="width:120px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">高差（可空，负=下坡） <input id="uy-slope-rise" type="number" placeholder="如 10 或 -10" step="any" aria-label="高差，负数表示下坡" class="gx-input" style="width:130px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="uy-slope-run">换算坡度</button><button class="btn gx-btn" id="uy-slope-copy" disabled>复制结果</button></div>'
+'<div id="uy-slope-status" class="gx-note" aria-live="polite">尚未换算。默认已填角度 30°，点「换算坡度」应得 57.74%、坡比 1:1.732。</div>'
+'<div id="uy-slope-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">角度、坡度%、坡比与斜距会出现在这里</div>'
+'<h3 style="margin-top:22px">电阻色环</h3>'
+'<p class="gx-note" style="margin-top:0">4 环 = 2 位数字 + 倍率 + 误差；5 环 = 3 位数字 + 倍率 + 误差（4 环时第 3 位数字不参与计算）。数字色：黑 0、棕 1、红 2、橙 3、黄 4、绿 5、蓝 6、紫 7、灰 8、白 9；金/银可作倍率（×0.1 / ×0.01）与误差（±5% / ±10%）。已知答案：4 环红红棕金 = 220Ω ±5%（209–231Ω）；5 环棕黑黑红棕 = 10kΩ ±1%（9.9kΩ–10.1kΩ）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">环数 <select id="uy-res-bands" aria-label="环数，4 环或 5 环" class="gx-input" style="width:auto;display:inline-block"><option value="4" selected>4 环</option><option value="5">5 环</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">第 1 位 <select id="uy-res-d1" aria-label="第 1 位数字环颜色" class="gx-input" style="width:auto;display:inline-block"><option value="black">黑 0</option><option value="brown">棕 1</option><option value="red" selected>红 2</option><option value="orange">橙 3</option><option value="yellow">黄 4</option><option value="green">绿 5</option><option value="blue">蓝 6</option><option value="violet">紫 7</option><option value="grey">灰 8</option><option value="white">白 9</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">第 2 位 <select id="uy-res-d2" aria-label="第 2 位数字环颜色" class="gx-input" style="width:auto;display:inline-block"><option value="black">黑 0</option><option value="brown">棕 1</option><option value="red" selected>红 2</option><option value="orange">橙 3</option><option value="yellow">黄 4</option><option value="green">绿 5</option><option value="blue">蓝 6</option><option value="violet">紫 7</option><option value="grey">灰 8</option><option value="white">白 9</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">第 3 位（仅 5 环） <select id="uy-res-d3" aria-label="第 3 位数字环颜色，仅 5 环使用" class="gx-input" style="width:auto;display:inline-block"><option value="black" selected>黑 0</option><option value="brown">棕 1</option><option value="red">红 2</option><option value="orange">橙 3</option><option value="yellow">黄 4</option><option value="green">绿 5</option><option value="blue">蓝 6</option><option value="violet">紫 7</option><option value="grey">灰 8</option><option value="white">白 9</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">倍率 <select id="uy-res-mult" aria-label="倍率环颜色" class="gx-input" style="width:auto;display:inline-block"><option value="silver">银 ×0.01</option><option value="gold">金 ×0.1</option><option value="black">黑 ×1</option><option value="brown" selected>棕 ×10</option><option value="red">红 ×100</option><option value="orange">橙 ×1k</option><option value="yellow">黄 ×10k</option><option value="green">绿 ×100k</option><option value="blue">蓝 ×1M</option><option value="violet">紫 ×10M</option><option value="grey">灰 ×100M</option><option value="white">白 ×1G</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">误差 <select id="uy-res-tol" aria-label="误差环颜色" class="gx-input" style="width:auto;display:inline-block"><option value="brown">棕 ±1%</option><option value="red">红 ±2%</option><option value="green">绿 ±0.5%</option><option value="blue">蓝 ±0.25%</option><option value="violet">紫 ±0.1%</option><option value="grey">灰 ±0.05%</option><option value="gold" selected>金 ±5%</option><option value="silver">银 ±10%</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="uy-res-run">读色环</button><button class="btn gx-btn" id="uy-res-copy" disabled>复制结果</button></div>'
+'<div id="uy-res-status" class="gx-note" aria-live="polite">尚未读数。默认已选 4 环红红棕金，点「读色环」应得 220Ω ±5%。</div>'
+'<div id="uy-res-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;word-break:break-word">阻值与误差范围会出现在这里</div>'
+'</div>'
+'<div class="panel" id="vz-panel"><h3>健康与运动</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">BMI 与体型判定、基础代谢与每日总消耗、心率训练区间、跑步配速换算、睡眠周期规划。五项都是公开公式的估算，不构成医疗建议；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">BMI 与体型判定</h3>'
+'<p class="gx-note" style="margin-top:0">BMI = 体重(kg) ÷ 身高(m)²。分级按中国成人标准口径：&lt;18.5 偏瘦、18.5–24 正常、24–28 超重、≥28 肥胖。BMI 不区分肌肉与脂肪，运动员、孕妇、儿童不适用此分级。已知答案：170cm、65kg → BMI 22.49（正常），健康体重区间 53.5–69.4kg。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">身高（cm） <input id="vz-bmi-height" type="number" value="170" min="0" step="any" aria-label="身高，厘米" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">体重（kg） <input id="vz-bmi-weight" type="number" value="65" min="0" step="any" aria-label="体重，千克" class="gx-input" style="width:100px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="vz-bmi-run">算 BMI</button><button class="btn gx-btn" id="vz-bmi-copy" disabled>复制结果</button></div>'
+'<div id="vz-bmi-status" class="gx-note" aria-live="polite">尚未计算。默认已填 170cm、65kg，点「算 BMI」应得 22.49、正常。</div>'
+'<div id="vz-bmi-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">BMI、分级与健康体重区间会出现在这里</div>'
+'<h3 style="margin-top:22px">基础代谢与每日总消耗</h3>'
+'<p class="gx-note" style="margin-top:0">基础代谢 BMR 用 Mifflin-St Jeor 公式：男 = 10×体重 + 6.25×身高 − 5×年龄 + 5，女把 +5 换成 −161（体重 kg、身高 cm）。每日总消耗 TDEE = BMR × 活动系数。减脂/增肌热量为 TDEE ∓/± 300–500 kcal 的粗略估算，非医疗或营养建议。已知答案：男、30 岁、170cm、65kg → BMR 1567.5 kcal，久坐（×1.2）→ TDEE 1881 kcal。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">性别 <select id="vz-bmr-sex" aria-label="性别" class="gx-input" style="width:auto;display:inline-block"><option value="male" selected>男</option><option value="female">女</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">年龄（岁） <input id="vz-bmr-age" type="number" value="30" min="1" max="120" step="1" aria-label="年龄，岁，正整数" class="gx-input" style="width:90px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">身高（cm） <input id="vz-bmr-height" type="number" value="170" min="0" step="any" aria-label="身高，厘米" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">体重（kg） <input id="vz-bmr-weight" type="number" value="65" min="0" step="any" aria-label="体重，千克" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">活动量 <select id="vz-bmr-activity" aria-label="活动量档位" class="gx-input" style="width:auto;display:inline-block"><option value="1.2" selected>久坐 ×1.2</option><option value="1.375">轻度活动 ×1.375</option><option value="1.55">中度活动 ×1.55</option><option value="1.725">高度活动 ×1.725</option><option value="1.9">极高活动 ×1.9</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="vz-bmr-run">算代谢消耗</button><button class="btn gx-btn" id="vz-bmr-copy" disabled>复制结果</button></div>'
+'<div id="vz-bmr-status" class="gx-note" aria-live="polite">尚未计算。默认已填男、30 岁、170cm、65kg、久坐，点「算代谢消耗」应得 BMR 1567.5 kcal、TDEE 1881 kcal。</div>'
+'<div id="vz-bmr-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">BMR、TDEE 与减脂/增肌热量估算会出现在这里</div>'
+'<h3 style="margin-top:22px">心率训练区间</h3>'
+'<p class="gx-note" style="margin-top:0">最大心率按 220 − 年龄粗估（个体差异可达 ±10 次/分以上，仅供参考）；训练区间用 Karvonen 法：目标心率 = 静息心率 + 强度% ×（最大心率 − 静息心率），五区为储备心率的 50–60/60–70/70–80/80–90/90–100%。有心脏疾病或服药者请先咨询医生。已知答案：30 岁、静息 60 → 最大心率 190，区间 1 为 125–138 bpm，区间 5 为 177–190 bpm。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">年龄（岁） <input id="vz-hr-age" type="number" value="30" min="1" max="120" step="1" aria-label="年龄，岁，正整数" class="gx-input" style="width:90px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">静息心率（bpm） <input id="vz-hr-rest" type="number" value="60" min="0" step="any" aria-label="静息心率，每分钟次数" class="gx-input" style="width:110px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="vz-hr-run">算训练区间</button><button class="btn gx-btn" id="vz-hr-copy" disabled>复制结果</button></div>'
+'<div id="vz-hr-status" class="gx-note" aria-live="polite">尚未计算。默认已填 30 岁、静息 60，点「算训练区间」应得最大心率 190、区间 1 为 125–138 bpm。</div>'
+'<div id="vz-hr-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">最大心率与五区 bpm 范围会出现在这里</div>'
+'<h3 style="margin-top:22px">跑步配速换算</h3>'
+'<p class="gx-note" style="margin-top:0">填距离 + 用时算配速与速度，用时可填分钟（如 50）或时:分:秒（如 0:50:00）；或填目标配速（如 5:00，表示每公里 5 分钟）反算该距离用时——填了目标配速就按配速算。5K/10K/半马/全马预计用时按同一配速直线外推，长距离实际通常会掉速，仅供估算。已知答案：10km 用时 50 分钟 → 配速 5:00/km、速度 12 km/h，全马预计 3:30:59。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">距离（km） <input id="vz-pace-dist" type="number" value="10" min="0" step="any" aria-label="距离，千米" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">用时（分钟或时:分:秒） <input id="vz-pace-time" type="text" value="50" placeholder="如 50 或 0:50:00" aria-label="用时，分钟数或时分秒" class="gx-input" style="width:130px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">目标配速（可空，分:秒/km） <input id="vz-pace-target" type="text" placeholder="如 5:00" aria-label="目标配速，每公里分秒，可空" class="gx-input" style="width:110px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="vz-pace-run">换算配速</button><button class="btn gx-btn" id="vz-pace-copy" disabled>复制结果</button></div>'
+'<div id="vz-pace-status" class="gx-note" aria-live="polite">尚未换算。默认已填 10km、50 分钟，点「换算配速」应得配速 5:00/km、速度 12 km/h。</div>'
+'<div id="vz-pace-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">配速、速度与各距离预计用时会出现在这里</div>'
+'<h3 style="margin-top:22px">睡眠周期规划</h3>'
+'<p class="gx-note" style="margin-top:0">一个睡眠周期约 90 分钟（个体约 70–120 分钟），在周期交界醒来通常更清醒；另计约 14 分钟入睡潜伏期（躺下到睡着的平均估算）。选「按起床时间」推建议上床时刻，选「按入睡时间」推建议起床时刻，均给 4/5/6 个周期三档。已知答案：7:00 起床、6 个周期 → 前日 21:46 上床。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">推算方式 <select id="vz-sleep-mode" aria-label="推算方式" class="gx-input" style="width:auto;display:inline-block"><option value="wake" selected>按起床时间推上床</option><option value="sleep">按上床时间推起床</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">时间（时:分，24 小时制） <input id="vz-sleep-time" type="text" value="07:00" placeholder="如 07:00" aria-label="时间，24 小时制时分" class="gx-input" style="width:110px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="vz-sleep-run">规划睡眠</button><button class="btn gx-btn" id="vz-sleep-copy" disabled>复制结果</button></div>'
+'<div id="vz-sleep-status" class="gx-note" aria-live="polite">尚未规划。默认已填 7:00 起床，点「规划睡眠」应得 6 周期前日 21:46 上床。</div>'
+'<div id="vz-sleep-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">4/5/6 个周期的建议时刻会出现在这里</div>'
+'</div>'
+'<div class="panel" id="wa-panel"><h3>统计与概率</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">定投与复利终值、生日碰撞概率、一组数据的统计量、最小二乘线性回归、排列组合。五项都是公开公式的计算，假设与边界写在每项说明里；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">定投与复利终值</h3>'
+'<p class="gx-note" style="margin-top:0">月利率 = 名义年化收益率 ÷ 12（名义年化口径，非有效年化），每月末投入（期末年金）：FV = P(1+r)^n + PMT·((1+r)^n − 1)/r，r 为月利率、n 为月数；年化为 0 时退化为 P + PMT·n。未计税费与通胀，不构成收益承诺。已知答案：本金 0、每月 1000 元、年化 6%、10 年 → 终值约 163,879.35 元（总投入 120,000 元）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">初始本金（元） <input id="wa-invest-principal" type="number" value="0" min="0" step="any" aria-label="初始本金，元" class="gx-input" style="width:110px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">每月定投（元） <input id="wa-invest-monthly" type="number" value="1000" min="0" step="any" aria-label="每月定投，元" class="gx-input" style="width:110px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">年化收益率（%） <input id="wa-invest-annual" type="number" value="6" step="any" aria-label="年化收益率，百分数" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">年限（年） <input id="wa-invest-years" type="number" value="10" min="0" step="any" aria-label="年限，年" class="gx-input" style="width:90px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="wa-invest-run">算终值</button><button class="btn gx-btn" id="wa-invest-copy" disabled>复制结果</button></div>'
+'<div id="wa-invest-status" class="gx-note" aria-live="polite">尚未计算。默认已填本金 0、每月 1000 元、年化 6%、10 年，点「算终值」应得约 163,879.35 元。</div>'
+'<div id="wa-invest-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">终值、总投入、收益与收益占比会出现在这里</div>'
+'<h3 style="margin-top:22px">生日碰撞概率</h3>'
+'<p class="gx-note" style="margin-top:0">n 人中至少两人同生日的概率 P = 1 − ∏(365−i)/365（i=0..n−1）。忽略闰年 2 月 29 日，假设生日在 365 天均匀分布，真实出生分布并不完全均匀，结果为近似；n 超过 365 时由抽屉原理必然有人同生日。已知答案：23 人 → 约 50.73%（刚过半），50 人 → 约 97.04%。结果另给「至少一人与你同生日」= 1 − (364/365)^n 作对照。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">人数 n <input id="wa-birthday-n" type="number" value="23" min="1" step="1" aria-label="人数，正整数" class="gx-input" style="width:100px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="wa-birthday-run">算概率</button><button class="btn gx-btn" id="wa-birthday-copy" disabled>复制结果</button></div>'
+'<div id="wa-birthday-status" class="gx-note" aria-live="polite">尚未计算。默认已填 23 人，点「算概率」应得约 50.73%。</div>'
+'<div id="wa-birthday-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">至少两人同生日的概率与对照概率会出现在这里</div>'
+'<h3 style="margin-top:22px">一组数据的统计量</h3>'
+'<p class="gx-note" style="margin-top:0">粘贴一组数字，逗号、空格或换行分隔。输出个数、均值、中位数、众数（可多个，无重复时为无）、极差、样本标准差（除以 n−1，用样本估计总体）与总体标准差（除以 n，描述数据本身）、四分位数 Q1/Q3（线性插值 type-7 法，位置 h=(n−1)p，与 Excel QUARTILE.INC、numpy 默认同法）。已知答案：2,4,4,4,5,5,7,9 → 均值 5、中位数 4.5、众数 4、总体标准差 2、样本标准差约 2.138、Q1=4、Q3=5.5。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;display:block;width:100%">数据列表 <textarea id="wa-stats-data" rows="3" placeholder="如 2,4,4,4,5,5,7,9" aria-label="数据列表，逗号空格或换行分隔" class="gx-input" style="width:100%;max-width:100%;box-sizing:border-box;display:block;margin-top:6px">2,4,4,4,5,5,7,9</textarea></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="wa-stats-run">算统计量</button><button class="btn gx-btn" id="wa-stats-copy" disabled>复制结果</button></div>'
+'<div id="wa-stats-status" class="gx-note" aria-live="polite">尚未计算。默认已填 2,4,4,4,5,5,7,9，点「算统计量」应得均值 5、总体标准差 2。</div>'
+'<div id="wa-stats-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">个数、均值、中位数、众数、标准差与四分位数会出现在这里</div>'
+'<h3 style="margin-top:22px">最小二乘线性回归</h3>'
+'<p class="gx-note" style="margin-top:0">每行一对 x,y（逗号或空格分隔），用最小二乘法拟合 y = a·x + b，输出斜率、截距、相关系数 r、决定系数 R²，并可填新 x 预测 y。相关不等于因果；预测的 x 超出数据范围属外推，越远越不可靠。已知答案：(1,2)(2,4)(3,6)(4,8) → 斜率 2、截距 0、R²=1，x=5 时预测 y=10。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px;display:block;width:100%">数据对（每行一对 x,y） <textarea id="wa-regress-data" rows="4" placeholder="每行一对，如 1,2" aria-label="数据对，每行一对 x 与 y" class="gx-input" style="width:100%;max-width:100%;box-sizing:border-box;display:block;margin-top:6px">1,2\n2,4\n3,6\n4,8</textarea></label>'
+'<label style="color:var(--sub);font-size:14px">预测新 x（可空） <input id="wa-regress-predict" type="number" value="5" step="any" aria-label="预测用的新 x，可空" class="gx-input" style="width:110px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="wa-regress-run">拟合直线</button><button class="btn gx-btn" id="wa-regress-copy" disabled>复制结果</button></div>'
+'<div id="wa-regress-status" class="gx-note" aria-live="polite">尚未拟合。默认已填 (1,2)(2,4)(3,6)(4,8) 与预测 x=5，点「拟合直线」应得斜率 2、截距 0、R²=1、预测 y=10。</div>'
+'<div id="wa-regress-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">斜率、截距、r、R²、回归方程与预测会出现在这里</div>'
+'<h3 style="margin-top:22px">排列组合</h3>'
+'<p class="gx-note" style="margin-top:0">组合 C(n,k) 是从 n 个里选 k 个不计顺序，排列 P(n,k) 选出后再排顺序，且 P(n,k) = C(n,k) × k!。用 BigInt 乘法约分精确计算（非浮点近似），n≤1000 时输出完整整数，超限报错。已知答案：C(10,3)=120、P(10,3)=720；C(52,5)=2,598,960（扑克五张的全部组合数）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">n（总数） <input id="wa-comb-n" type="number" value="52" min="0" max="1000" step="1" aria-label="n，总数，整数" class="gx-input" style="width:100px;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">k（取几个） <input id="wa-comb-k" type="number" value="5" min="0" step="1" aria-label="k，取几个，整数" class="gx-input" style="width:100px;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="wa-comb-run">算排列组合</button><button class="btn gx-btn" id="wa-comb-copy" disabled>复制结果</button></div>'
+'<div id="wa-comb-status" class="gx-note" aria-live="polite">尚未计算。默认已填 n=52、k=5，点「算排列组合」应得 C(52,5)=2,598,960。</div>'
+'<div id="wa-comb-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">C(n,k) 与 P(n,k) 的精确整数会出现在这里</div>'
+'</div>'
+'<div class="panel" id="xb-panel"><h3>时间与历法</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">日期差与工作日、时区换算、年龄与生日倒计时、儒略日与星期推算、倒计时进度条。五项都是公开历法规则的计算，口径与边界写在每项说明里；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">日期差与工作日</h3>'
+'<p class="gx-note" style="margin-top:0">按公历日期计算（内部用 UTC 解析，不受本机时区与夏令时影响）。「相差天数」= 结束 − 开始；「含首尾天数」再加 1。工作日只跳过周六、周日，<b>不含法定节假日与调休</b>，排班请另行核对放假安排。已知答案：2027-01-01（周五）到 2027-01-31 → 相差 30 天、含首尾 31 天、周末 10 天、工作日 21 天。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">开始日期 <input id="xb-diff-start" type="date" value="2027-01-01" aria-label="开始日期" class="gx-input" style="width:175px;max-width:100%;box-sizing:border-box;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">结束日期 <input id="xb-diff-end" type="date" value="2027-01-31" aria-label="结束日期" class="gx-input" style="width:175px;max-width:100%;box-sizing:border-box;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="xb-diff-run">算日期差</button><button class="btn gx-btn" id="xb-diff-copy" disabled>复制结果</button></div>'
+'<div id="xb-diff-status" class="gx-note" aria-live="polite">尚未计算。默认已填 2027-01-01 到 2027-01-31，点「算日期差」应得相差 30 天、含首尾 31 天、工作日 21 天。</div>'
+'<div id="xb-diff-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">相差天数、含首尾天数、周末与工作日天数会出现在这里</div>'
+'<h3 style="margin-top:22px">时区换算</h3>'
+'<p class="gx-note" style="margin-top:0">按<b>固定 UTC 偏移</b>换算，<b>不含夏令时</b>：如美国、欧洲多地夏令时期间实际偏移会差 1 小时，请按当时规则选偏移（例：洛杉矶冬令时 UTC-8、夏令时 UTC-7；伦敦冬令时 UTC+0、夏令时 UTC+1；北京全年 UTC+8、东京全年 UTC+9）。已知答案：2027-01-01 08:00（UTC+8）→ UTC 00:00 同一天、UTC+9 为 09:00、UTC-5 为前一天 19:00。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">日期时间 <input id="xb-tz-when" type="datetime-local" value="2027-01-01T08:00" aria-label="要换算的日期时间" class="gx-input" style="width:215px;max-width:100%;box-sizing:border-box;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">源时区偏移 <select id="xb-tz-src" aria-label="源时区固定偏移" class="gx-input" style="width:auto;max-width:100%;display:inline-block"><option value="-8">UTC-8</option><option value="-5">UTC-5</option><option value="0">UTC+0</option><option value="1">UTC+1</option><option value="8" selected>UTC+8（北京）</option><option value="9">UTC+9（东京）</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="xb-tz-run">换算时区</button><button class="btn gx-btn" id="xb-tz-copy" disabled>复制结果</button></div>'
+'<div id="xb-tz-status" class="gx-note" aria-live="polite">尚未换算。默认已填 2027-01-01 08:00、源偏移 UTC+8，点「换算时区」应得 UTC 00:00、UTC-5 前一天 19:00。</div>'
+'<div id="xb-tz-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">各目标偏移下的时间与是否跨日会出现在这里</div>'
+'<h3 style="margin-top:22px">年龄与生日倒计时</h3>'
+'<p class="gx-note" style="margin-top:0">周岁按「过完生日才长一岁」算。2 月 29 日出生者，本工具在平年按 <b>3 月 1 日</b> 过生日计周岁与倒计时（各地法律口径不一，正式用途请按当地规定）。参考日期默认填样例日以便复现，可改成今天。已知答案：生于 2000-02-29、参考 2027-01-01 → 26 周岁、已活 9803 天、距下个生日（2027-03-01，周一）59 天。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">出生日期 <input id="xb-age-birth" type="date" value="2000-02-29" aria-label="出生日期" class="gx-input" style="width:175px;max-width:100%;box-sizing:border-box;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">参考日期 <input id="xb-age-ref" type="date" value="2027-01-01" aria-label="参考日期，可改成今天" class="gx-input" style="width:175px;max-width:100%;box-sizing:border-box;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="xb-age-run">算年龄</button><button class="btn gx-btn" id="xb-age-copy" disabled>复制结果</button></div>'
+'<div id="xb-age-status" class="gx-note" aria-live="polite">尚未计算。默认已填生于 2000-02-29、参考 2027-01-01，点「算年龄」应得 26 周岁、总天数 9803 天、距下个生日 59 天。</div>'
+'<div id="xb-age-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">周岁、总天数、距下个生日天数与星期会出现在这里</div>'
+'<h3 style="margin-top:22px">儒略日与星期推算</h3>'
+'<p class="gx-note" style="margin-top:0">儒略日数 JDN 是给每个公历日编的连续序号（天文历表常用）；儒略日 JD 从正午起算，所以某日 12:00 UTC 的 JD 恰为整数 JDN.0，0:00 UTC 为 JDN−0.5。星期用 Zeller 公式独立推算，并与浏览器 Date 交叉核对，不一致会报错而不是给出结果。已知答案：2027-01-01 为周五、JDN=2461407（正午 JD=2461407.0）；2000-01-01 为周六、JDN=2451545。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">公历日期 <input id="xb-jd-date" type="date" value="2027-01-01" aria-label="公历日期" class="gx-input" style="width:175px;max-width:100%;box-sizing:border-box;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="xb-jd-run">推算儒略日</button><button class="btn gx-btn" id="xb-jd-copy" disabled>复制结果</button></div>'
+'<div id="xb-jd-status" class="gx-note" aria-live="polite">尚未推算。默认已填 2027-01-01，点「推算儒略日」应得周五、JDN=2461407。</div>'
+'<div id="xb-jd-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">JDN、正午与零时 JD、星期会出现在这里</div>'
+'<h3 style="margin-top:22px">倒计时与进度条</h3>'
+'<p class="gx-note" style="margin-top:0">已过百分比 =（参考时刻 − 开始）÷（结束 − 开始），进度条宽度与之相同（超出范围时条钳制在 0–100%，文字会说明未开始/已结束）。参考时刻默认填固定样例值以便复现，点「参考时刻用现在」可填入本机当前时间。已知答案：2027-01-01T00:00 到 2027-12-31T00:00、参考 2027-07-01T00:00 → 已过 181/364 天 ≈ 49.73%，剩余 183 天。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">开始 <input id="xb-count-start" type="datetime-local" value="2027-01-01T00:00" aria-label="开始日期时间" class="gx-input" style="width:215px;max-width:100%;box-sizing:border-box;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">结束 <input id="xb-count-end" type="datetime-local" value="2027-12-31T00:00" aria-label="结束日期时间" class="gx-input" style="width:215px;max-width:100%;box-sizing:border-box;display:inline-block"></label>'
+'<label style="color:var(--sub);font-size:14px">参考时刻 <input id="xb-count-ref" type="datetime-local" value="2027-07-01T00:00" aria-label="参考时刻" class="gx-input" style="width:215px;max-width:100%;box-sizing:border-box;display:inline-block"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="xb-count-run">算进度</button><button class="btn gx-btn" id="xb-count-now">参考时刻用现在</button><button class="btn gx-btn" id="xb-count-copy" disabled>复制结果</button></div>'
+'<div id="xb-count-status" class="gx-note" aria-live="polite">尚未计算。默认已填 2027 年全年样例、参考 2027-07-01，点「算进度」应得已过约 49.73%、剩余 183 天。</div>'
+'<div id="xb-count-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">进度条、已过百分比与剩余天/时/分会出现在这里</div>'
+'</div>'
+'<div class="panel" id="yc-panel"><h3>音乐与声学</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">MIDI 音高与频率、BPM 与拍长、音程与频率比、大调音阶、频率与波长。五项都按十二平均律（A4 = 440 Hz）与公开声学公式计算，口径与边界写在每项说明里；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">MIDI 音高 ↔ 频率</h3>'
+'<p class="gx-note" style="margin-top:0">十二平均律：频率 = 440 × 2^((MIDI − 69) ÷ 12)，MIDI 69 = A4、60 = 中央 C（C4）。反查时给出最近的 MIDI 音高与偏差音分（cents，100 音分 = 1 个半音，正数表示比该音偏高）。已知答案：MIDI 69 → A4、440.00 Hz；反查 445 Hz → 最近 MIDI 69（A4）、偏高约 +19.6 音分。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">方向 <select id="yc-midi-dir" aria-label="换算方向" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="m2f" selected>MIDI → 频率</option><option value="f2m">频率 → 最近 MIDI</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">MIDI 音高（0–127 整数） <input id="yc-midi-note" type="number" value="69" min="0" max="127" step="1" aria-label="MIDI 音高，0 到 127 的整数" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">频率（Hz，反查时用） <input id="yc-midi-freq" type="number" value="445" min="0" step="any" aria-label="频率，单位赫兹，反查时用" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="yc-midi-run" style="min-height:48px">换算音高</button><button class="btn gx-btn" id="yc-midi-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="yc-midi-status" class="gx-note" aria-live="polite">尚未计算。默认方向 MIDI → 频率、已填 69，点「换算音高」应得 A4、440.00 Hz；改方向为反查（频率已填 445）应得最近 MIDI 69、偏高约 +19.6 音分。</div>'
+'<div id="yc-midi-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">音名、频率或最近 MIDI 与音分偏差会出现在这里</div>'
+'<h3 style="margin-top:22px">BPM 与拍长</h3>'
+'<p class="gx-note" style="margin-top:0">BPM 按「每分钟四分音符数」计：一拍（四分音符）= 60000 ÷ BPM 毫秒；小节时长再按拍号折算（分子是每小节拍数，分母是每拍的音符时值，如 6/8 的一小节 = 3 个四分音符长）。已知答案：120 BPM、4/4 → 每拍 500 ms、一小节 2000 ms、八分 250 ms、十六分 125 ms、八分三连音约 166.7 ms、附点八分 375 ms。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">BPM（20–400） <input id="yc-tempo-bpm" type="number" value="120" min="20" max="400" step="any" aria-label="每分钟四分音符数 BPM" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">拍号分子（每小节拍数） <input id="yc-tempo-beats" type="number" value="4" min="1" max="32" step="1" aria-label="拍号分子，每小节拍数" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">拍号分母 <select id="yc-tempo-unit" aria-label="拍号分母，每拍的音符时值" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="2">2（二分）</option><option value="4" selected>4（四分）</option><option value="8">8（八分）</option><option value="16">16（十六分）</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="yc-tempo-run" style="min-height:48px">算拍长</button><button class="btn gx-btn" id="yc-tempo-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="yc-tempo-status" class="gx-note" aria-live="polite">尚未计算。默认已填 120 BPM、4/4，点「算拍长」应得每拍 500 ms、一小节 2000 ms、附点八分 375 ms。</div>'
+'<div id="yc-tempo-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">每拍、小节与各细分音符的毫秒数会出现在这里</div>'
+'<h3 style="margin-top:22px">音程与频率比</h3>'
+'<p class="gx-note" style="margin-top:0">十二平均律下每个半音频率比相同：目标频率 = 根音 × 2^(半音数 ÷ 12)，音分数 = 半音数 × 100；结果同时给出常用纯律比作对照（个别音程纯律取法不止一种，如三全音）。已知答案：根音 440 Hz 上行纯五度（7 半音）→ 659.26 Hz（精确值 659.255…，部分音高表截尾写作 659.25）、比值 1.4983、700 音分；纯律纯五度为 3:2 = 1.5000（约 702 音分），平均律略窄。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">根音频率（Hz） <input id="yc-interval-root" type="number" value="440" min="0" step="any" aria-label="根音频率，单位赫兹" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">音程 <select id="yc-interval-name" aria-label="音程名称" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="0">纯一度（0 半音）</option><option value="1">小二度（1 半音）</option><option value="2">大二度（2 半音）</option><option value="3">小三度（3 半音）</option><option value="4">大三度（4 半音）</option><option value="5">纯四度（5 半音）</option><option value="6">三全音（6 半音）</option><option value="7" selected>纯五度（7 半音）</option><option value="8">小六度（8 半音）</option><option value="9">大六度（9 半音）</option><option value="10">小七度（10 半音）</option><option value="11">大七度（11 半音）</option><option value="12">纯八度（12 半音）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">方向 <select id="yc-interval-dir" aria-label="音程方向" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="up" selected>上行</option><option value="down">下行</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="yc-interval-run" style="min-height:48px">算音程</button><button class="btn gx-btn" id="yc-interval-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="yc-interval-status" class="gx-note" aria-live="polite">尚未计算。默认已填根音 440 Hz、上行纯五度，点「算音程」应得 659.26 Hz、比值 1.4983、700 音分。</div>'
+'<div id="yc-interval-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">目标频率、频率比与音分数会出现在这里</div>'
+'<h3 style="margin-top:22px">大调音阶生成</h3>'
+'<p class="gx-note" style="margin-top:0">自然大调按「全—全—半—全—全—全—半」排列（半音步进 2、2、1、2、2、2、1），频率按十二平均律 A4 = 440 Hz 算，列到高八度主音共 8 个音。升号调统一用升号拼写（如 F♯ 大调的第七级理论上应写作 E♯，这里显示为 F，频率相同）。已知答案：C 大调（C4 起）→ C D E F G A B C，频率依次约 261.63、293.66、329.63、349.23、392.00、440.00、493.88、523.25 Hz。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">主音 <select id="yc-scale-root" aria-label="大调主音" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="0" selected>C</option><option value="1">C♯</option><option value="2">D</option><option value="3">D♯</option><option value="4">E</option><option value="5">F</option><option value="6">F♯</option><option value="7">G</option><option value="8">G♯</option><option value="9">A</option><option value="10">A♯</option><option value="11">B</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">起始八度（C4 = 中央 C） <input id="yc-scale-octave" type="number" value="4" min="0" max="8" step="1" aria-label="起始八度，4 表示中央 C 所在八度" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="yc-scale-run" style="min-height:48px">生成音阶</button><button class="btn gx-btn" id="yc-scale-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="yc-scale-status" class="gx-note" aria-live="polite">尚未生成。默认已填 C 大调、起始八度 4，点「生成音阶」应得 C D E F G A B C，C4 约 261.63 Hz、A4 为 440.00 Hz。</div>'
+'<div id="yc-scale-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">各级音名、唱名级数与频率会出现在这里</div>'
+'<h3 style="margin-top:22px">频率 ↔ 波长</h3>'
+'<p class="gx-note" style="margin-top:0">波长 λ = 声速 ÷ 频率。声速默认 343 m/s（约 20°C 干空气；温度变化时可按 c ≈ 331.3 + 0.606 × 摄氏温度估算后改填，水中约 1480 m/s）。1/4 波长对应一端封闭、一端开口管的基频管长，1/2 波长对应两端开口管，<b>均未计管口末端修正</b>，实际管长需再略缩短。已知答案：440 Hz、声速 343 m/s → λ ≈ 0.7795 m，1/4 波长约 0.1949 m（19.49 cm），周期约 2.27 ms。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">频率（Hz） <input id="yc-wavelength-freq" type="number" value="440" min="0" step="any" aria-label="频率，单位赫兹" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">声速（m/s） <input id="yc-wavelength-speed" type="number" value="343" min="0" step="any" aria-label="声速，单位米每秒" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="yc-wavelength-run" style="min-height:48px">算波长</button><button class="btn gx-btn" id="yc-wavelength-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="yc-wavelength-status" class="gx-note" aria-live="polite">尚未计算。默认已填 440 Hz、声速 343 m/s，点「算波长」应得波长约 0.7795 m、1/4 波长约 0.1949 m。</div>'
+'<div id="yc-wavelength-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">波长、半波长与四分之一波长管长会出现在这里</div>'
+'</div>'
+'<div class="panel" id="zd-panel"><h3>化学与溶液</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">pH 与氢离子浓度、稀释、溶液配制称量、理想气体、一级衰变。五项都按公开化学公式计算，口径与边界写在每项说明里；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">pH ↔ 氢离子浓度</h3>'
+'<p class="gx-note" style="margin-top:0">pH = −log10[H+]（[H+] 单位 mol/L），反查时 [H+] = 10^−pH；pOH = 14 − pH 按 25 °C（此时 pH + pOH = 14），酸碱性也以 25 °C 的 pH 7 为界。pH 允许填 −1～15，但常规溶液多在 0～14，超出会给出提示。已知答案：pH = 3 → [H+] = 1.00×10^-3 mol/L、pOH = 11.00、酸性；反查 [H+] = 0.01 mol/L → pH = 2.00。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">方向 <select id="zd-ph-dir" aria-label="换算方向" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="ph2h" selected>pH → [H+]</option><option value="h2ph">[H+] → pH</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">pH（−1～15） <input id="zd-ph-ph" type="number" value="3" min="-1" max="15" step="any" aria-label="pH 值，负 1 到 15" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">[H+]（mol/L，反查时用） <input id="zd-ph-h" type="number" value="0.01" min="0" step="any" aria-label="氢离子浓度，单位摩尔每升，反查时用" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="zd-ph-run" style="min-height:48px">换算 pH</button><button class="btn gx-btn" id="zd-ph-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="zd-ph-status" class="gx-note" aria-live="polite">尚未计算。默认方向 pH → [H+]、已填 pH 3，点「换算 pH」应得 [H+] = 1.00×10^-3 mol/L、pOH = 11.00、酸性。</div>'
+'<div id="zd-ph-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">pH、[H+]、pOH 与酸碱性会出现在这里</div>'
+'<h3 style="margin-top:22px">稀释计算 C1V1 = C2V2</h3>'
+'<p class="gx-note" style="margin-top:0">稀释前后溶质的量不变：C1V1 = C2V2（C 单位 mol/L，V 单位 mL）。可选求稀释后浓度 C2、稀释后体积 V2，或需加溶剂体积（= V2 − V1，按体积近似可加估算，精确配制应定容到 V2）。已知答案：C1 = 1.0 mol/L、V1 = 50 mL、目标 C2 = 0.1 mol/L → V2 = 500 mL、需加溶剂约 450 mL。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">求 <select id="zd-dilute-solve" aria-label="要求解的量" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="v2" selected>V2（稀释后体积）</option><option value="add">需加溶剂体积</option><option value="c2">C2（稀释后浓度）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">C1（mol/L） <input id="zd-dilute-c1" type="number" value="1" min="0" step="any" aria-label="原液浓度 C1，单位摩尔每升" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">V1（mL） <input id="zd-dilute-v1" type="number" value="50" min="0" step="any" aria-label="原液体积 V1，单位毫升" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">C2（mol/L，求 C2 时不用填） <input id="zd-dilute-c2" type="number" value="0.1" min="0" step="any" aria-label="目标浓度 C2，单位摩尔每升，求 C2 时不用填" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">V2（mL，求 C2 时用） <input id="zd-dilute-v2" type="number" value="500" min="0" step="any" aria-label="稀释后体积 V2，单位毫升，求 C2 时用" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="zd-dilute-run" style="min-height:48px">算稀释</button><button class="btn gx-btn" id="zd-dilute-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="zd-dilute-status" class="gx-note" aria-live="polite">尚未计算。默认求 V2、已填 C1 = 1、V1 = 50、C2 = 0.1，点「算稀释」应得 V2 = 500 mL、需加溶剂约 450 mL。</div>'
+'<div id="zd-dilute-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">C2、V2 与需加溶剂体积会出现在这里</div>'
+'<h3 style="margin-top:22px">溶液配制称量 m = c·V·M</h3>'
+'<p class="gx-note" style="margin-top:0">配制一定物质的量浓度溶液时，称量 m = c·V·M（c 单位 mol/L，V 输入 mL、内部换算为 L，M 为溶质摩尔质量 g/mol，需自行查得后填入）。已知答案：c = 0.5 mol/L、V = 250 mL、M = 58.44（NaCl）→ m = 7.305 g。结果附溶解—转移—定容的配制步骤提示（定性）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">目标浓度 c（mol/L） <input id="zd-prep-c" type="number" value="0.5" min="0" step="any" aria-label="目标浓度 c，单位摩尔每升" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">目标体积 V（mL） <input id="zd-prep-vol" type="number" value="250" min="0" step="any" aria-label="目标体积 V，单位毫升" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">摩尔质量 M（g/mol） <input id="zd-prep-molar" type="number" value="58.44" min="0" step="any" aria-label="溶质摩尔质量 M，单位克每摩尔" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="zd-prep-run" style="min-height:48px">算称量</button><button class="btn gx-btn" id="zd-prep-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="zd-prep-status" class="gx-note" aria-live="polite">尚未计算。默认已填 c = 0.5、V = 250、M = 58.44，点「算称量」应得 m = 7.305 g。</div>'
+'<div id="zd-prep-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">称量、溶质的量与配制步骤提示会出现在这里</div>'
+'<h3 style="margin-top:22px">理想气体 PV = nRT</h3>'
+'<p class="gx-note" style="margin-top:0">理想气体状态方程 PV = nRT，R = 0.082057 L·atm/(mol·K)，单位固定为 P 用 atm、V 用 L、n 用 mol、T 用 K；温度可改填 °C，会自动加 273.15 换算。可选求 P、V、n、T 之一，被求的量不用填。已知答案：n = 1 mol、T = 273.15 K、P = 1 atm → V = 22.41 L（标准摩尔体积近似，理想气体口径）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">求 <select id="zd-gas-solve" aria-label="要求解的量" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="V" selected>V（体积）</option><option value="P">P（压强）</option><option value="n">n（物质的量）</option><option value="T">T（温度）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">P（atm） <input id="zd-gas-p" type="number" value="1" min="0" step="any" aria-label="压强 P，单位标准大气压" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">V（L） <input id="zd-gas-v" type="number" value="22.41" min="0" step="any" aria-label="体积 V，单位升" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">n（mol） <input id="zd-gas-n" type="number" value="1" min="0" step="any" aria-label="物质的量 n，单位摩尔" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">T（温度数值） <input id="zd-gas-t" type="number" value="273.15" step="any" aria-label="温度数值，单位由右侧下拉选择" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">温度单位 <select id="zd-gas-tunit" aria-label="温度单位" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="K" selected>K</option><option value="C">°C</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="zd-gas-run" style="min-height:48px">算气体</button><button class="btn gx-btn" id="zd-gas-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="zd-gas-status" class="gx-note" aria-live="polite">尚未计算。默认求 V、已填 P = 1、n = 1、T = 273.15 K，点「算气体」应得 V = 22.41 L。</div>'
+'<div id="zd-gas-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">求得的量与全组 P、V、n、T 会出现在这里</div>'
+'<h3 style="margin-top:22px">一级反应 / 放射性衰变</h3>'
+'<p class="gx-note" style="margin-top:0">一级反应与放射性衰变都按半衰期折半：剩余量 N = N0·(1/2)^(t/t½)，速率常数 k = ln2 ÷ t½。N0 单位自定（g、个、mol 均可），t 与 t½ 须用同一时间单位，下拉只影响结果标注。已知答案：N0 = 100、t½ = 10、t = 30 → 剩余 12.5、已衰变 87.5、k ≈ 0.0693（同时间单位^-1）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">初始量 N0 <input id="zd-decay-n0" type="number" value="100" min="0" step="any" aria-label="初始量 N0，单位自定" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">半衰期 t½ <input id="zd-decay-half" type="number" value="10" min="0" step="any" aria-label="半衰期，与经过时间同一单位" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">经过时间 t <input id="zd-decay-t" type="number" value="30" min="0" step="any" aria-label="经过时间，与半衰期同一单位" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">时间单位 <select id="zd-decay-unit" aria-label="时间单位，只影响标注" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="minute">分钟</option><option value="hour" selected>小时</option><option value="day">天</option><option value="year">年</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="zd-decay-run" style="min-height:48px">算衰变</button><button class="btn gx-btn" id="zd-decay-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="zd-decay-status" class="gx-note" aria-live="polite">尚未计算。默认已填 N0 = 100、t½ = 10、t = 30（小时），点「算衰变」应得剩余 12.5、已衰变 87.5、k ≈ 0.0693 小时^-1。</div>'
+'<div id="zd-decay-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">剩余量、已衰变量与速率常数 k 会出现在这里</div>'
+'</div>'
+'<div class="panel" id="ae-panel"><h3>电学与电路</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">欧姆定律与电功率、串并联电阻、RC 充放电、分压器、电池容量与续航。五项都按公开电学公式计算，口径与边界写在每项说明里；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">欧姆定律与电功率</h3>'
+'<p class="gx-note" style="margin-top:0">V = I·R（V 单位 V，I 单位 A，R 单位 Ω），电功率 P = V·I（单位 W）。V、I、R 三者中填任意两个、第三个留空，即可求出第三个并算功率；三个都填时会先核对是否自洽。已知答案：V = 12、I = 2 → R = 6 Ω、P = 24 W。填的量须大于 0，少于两个、负数或 0 都会报错。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">电压 V（V） <input id="ae-ohm-v" type="number" value="12" min="0" step="any" aria-label="电压 V，单位伏特" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">电流 I（A） <input id="ae-ohm-i" type="number" value="2" min="0" step="any" aria-label="电流 I，单位安培" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">电阻 R（Ω，求 R 时留空） <input id="ae-ohm-r" type="number" value="" min="0" step="any" aria-label="电阻 R，单位欧姆，求电阻时留空" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ae-ohm-run" style="min-height:48px">算欧姆定律</button><button class="btn gx-btn" id="ae-ohm-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ae-ohm-status" class="gx-note" aria-live="polite">尚未计算。默认已填 V = 12、I = 2、R 留空，点「算欧姆定律」应得 R = 6 Ω、P = 24 W。</div>'
+'<div id="ae-ohm-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">电压、电流、电阻与电功率会出现在这里</div>'
+'<h3 style="margin-top:22px">串并联电阻</h3>'
+'<p class="gx-note" style="margin-top:0">串联等效电阻 = 各电阻之和；并联等效电阻 = 1 ÷ 各电阻倒数之和（必小于最小的单个电阻）。电阻用逗号分隔、单位 Ω，一次最多 50 个，每个须大于 0。已知答案：10,20,30 串联 = 60 Ω；并联 = 1/(1/10+1/20+1/30) = 60/11 ≈ 5.4545 Ω。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">电阻列表（Ω，逗号分隔） <input id="ae-res-list" type="text" value="10,20,30" aria-label="电阻列表，单位欧姆，逗号分隔" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">连接方式 <select id="ae-res-mode" aria-label="连接方式" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="series" selected>串联</option><option value="parallel">并联</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ae-res-run" style="min-height:48px">算等效电阻</button><button class="btn gx-btn" id="ae-res-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ae-res-status" class="gx-note" aria-live="polite">尚未计算。默认已填 10,20,30、串联，点「算等效电阻」应得 60 Ω；改选并联应得约 5.4545 Ω。</div>'
+'<div id="ae-res-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">等效电阻会出现在这里</div>'
+'<h3 style="margin-top:22px">RC 充放电</h3>'
+'<p class="gx-note" style="margin-top:0">时间常数 τ = R·C（R 直接填 Ω，1 kΩ = 1000 Ω；C 填 µF）。充电（从 0 V 起）电容电压 Vc = Vs(1−e^(−t/τ))，放电（从 Vs 起）Vc = Vs·e^(−t/τ)，充到 99% 约需 τ·ln100 ≈ 4.605τ。已知答案：R = 1000 Ω、C = 1000 µF → τ = 1 s；t = 1 s、Vs = 5 V → 充电约 3.1606 V，放电约 1.8394 V。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">电阻 R（Ω） <input id="ae-rc-r" type="number" value="1000" min="0" step="any" aria-label="电阻 R，单位欧姆，1 千欧填 1000" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">电容 C（µF） <input id="ae-rc-c" type="number" value="1000" min="0" step="any" aria-label="电容 C，单位微法" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">电源电压 Vs（V） <input id="ae-rc-vs" type="number" value="5" min="0" step="any" aria-label="电源电压 Vs，单位伏特" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">时间 t（s） <input id="ae-rc-t" type="number" value="1" min="0" step="any" aria-label="时间 t，单位秒" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ae-rc-run" style="min-height:48px">算 RC 充放电</button><button class="btn gx-btn" id="ae-rc-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ae-rc-status" class="gx-note" aria-live="polite">尚未计算。默认已填 R = 1000 Ω、C = 1000 µF、Vs = 5 V、t = 1 s，点「算 RC 充放电」应得 τ = 1 s、充电约 3.1606 V、放电约 1.8394 V。</div>'
+'<div id="ae-rc-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">时间常数与充、放电电压会出现在这里</div>'
+'<h3 style="margin-top:22px">分压器</h3>'
+'<p class="gx-note" style="margin-top:0">空载输出 Vout = Vin·R2/(R1+R2)（R1 上臂、R2 下臂，单位 Ω），电流 I = Vin/(R1+R2)，并给出 R1、R2 各自功耗。注意边界：一旦接上负载，负载会与 R2 并联、把 Vout 拉低，负载越重拉得越低；可选填负载电阻 RL（留空则只算空载），填了会算并联后的带载 Vout。已知答案：Vin = 12 V、R1 = 1000 Ω、R2 = 2000 Ω → 空载 Vout = 8 V、I = 4 mA；带 RL = 2000 Ω 时 R2 与 RL 并联 = 1000 Ω，Vout 降为 6 V。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">输入电压 Vin（V） <input id="ae-div-vin" type="number" value="12" min="0" step="any" aria-label="输入电压 Vin，单位伏特" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">上臂 R1（Ω） <input id="ae-div-r1" type="number" value="1000" min="0" step="any" aria-label="上臂电阻 R1，单位欧姆" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">下臂 R2（Ω） <input id="ae-div-r2" type="number" value="2000" min="0" step="any" aria-label="下臂电阻 R2，单位欧姆" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">负载 RL（Ω，可选，留空只算空载） <input id="ae-div-rl" type="number" value="2000" min="0" step="any" aria-label="负载电阻 RL，单位欧姆，可选，留空只算空载" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ae-div-run" style="min-height:48px">算分压器</button><button class="btn gx-btn" id="ae-div-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ae-div-status" class="gx-note" aria-live="polite">尚未计算。默认已填 Vin = 12、R1 = 1000、R2 = 2000、RL = 2000，点「算分压器」应得空载 Vout = 8 V、I = 4 mA，带载 Vout = 6 V。</div>'
+'<div id="ae-div-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">输出电压、电流与功耗会出现在这里</div>'
+'<h3 style="margin-top:22px">电池容量与续航</h3>'
+'<p class="gx-note" style="margin-top:0">电池能量 Wh = mAh ÷ 1000 × 电压 V；理想续航（小时）= Wh ÷ 负载功率 W。负载可按功率 W 或电流 A 二选一填（按电流时功率 = 电压 × 电流）。效率 η 可填 1～100 的百分数、留空默认 85%，修正续航 = 理想续航 × η。已知答案：10000 mAh、3.7 V → 37 Wh；负载 5 W → 理想续航 7.4 小时，按 85% 效率约 6.29 小时。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">容量（mAh） <input id="ae-bat-mah" type="number" value="10000" min="0" step="any" aria-label="电池容量，单位毫安时" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">电压（V） <input id="ae-bat-volt" type="number" value="3.7" min="0" step="any" aria-label="电池电压，单位伏特" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">负载填法 <select id="ae-bat-mode" aria-label="负载填法，功率或电流二选一" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="W" selected>按功率 W</option><option value="A">按电流 A</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">负载功率（W） <input id="ae-bat-w" type="number" value="5" min="0" step="any" aria-label="负载功率，单位瓦特" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">负载电流（A，按电流时用） <input id="ae-bat-a" type="number" value="" min="0" step="any" aria-label="负载电流，单位安培，按电流时用" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">效率 η（%，留空默认 85） <input id="ae-bat-eff" type="number" value="85" min="1" max="100" step="any" aria-label="效率百分数，1 到 100，留空默认 85" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ae-bat-run" style="min-height:48px">算续航</button><button class="btn gx-btn" id="ae-bat-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ae-bat-status" class="gx-note" aria-live="polite">尚未计算。默认已填 10000 mAh、3.7 V、按功率 5 W、效率 85%，点「算续航」应得 37 Wh、理想 7.4 小时、修正约 6.29 小时。</div>'
+'<div id="ae-bat-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">电池能量与续航会出现在这里</div>'
+'</div>'
+'<div class="panel" id="bf-panel"><h3>力学与运动</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">抛体运动、圆周运动、动量碰撞、功与功率、弹簧振子。五项都按公开力学公式计算，公式与边界写在每项说明里；输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">抛体运动</h3>'
+'<p class="gx-note" style="margin-top:0">初速 v0、发射角 θ（相对水平面，向上为正）、初始高度 h（默认 0）、重力加速度 g（默认 9.8 m/s²）。水平分速 vx = v0·cosθ 不变，竖直分速 vy = v0·sinθ；飞行时间 t = (vy + √(vy² + 2gh)) ÷ g，射程 = vx·t，最大高度 = h + vy² ÷ (2g)（vy ≤ 0 时即 h）。已知答案：v0 = 20 m/s、θ = 45°、h = 0 → 射程约 40.82 m、最大高约 10.20 m、时间约 2.886 s。忽略空气阻力与风，实际射程通常更短。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">初速 v0（m/s） <input id="bf-proj-v0" type="number" value="20" min="0" step="any" aria-label="初速 v0，单位米每秒" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">发射角 θ（°，−90～90） <input id="bf-proj-theta" type="number" value="45" step="any" aria-label="发射角，单位度，负 90 到 90" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">初始高度 h（m） <input id="bf-proj-h" type="number" value="0" min="0" step="any" aria-label="初始高度 h，单位米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">g（m/s²，留空默认 9.8） <input id="bf-proj-g" type="number" value="9.8" min="0" step="any" aria-label="重力加速度 g，单位米每二次方秒，留空默认 9.8" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="bf-proj-run" style="min-height:48px">算抛体运动</button><button class="btn gx-btn" id="bf-proj-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="bf-proj-status" class="gx-note" aria-live="polite">尚未计算。默认已填 v0 = 20、θ = 45°、h = 0、g = 9.8，点「算抛体运动」应得射程约 40.82 m、最大高约 10.20 m、时间约 2.886 s。</div>'
+'<div id="bf-proj-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">射程、最大高度、飞行时间与落地速度会出现在这里</div>'
+'<h3 style="margin-top:22px">圆周运动</h3>'
+'<p class="gx-note" style="margin-top:0">匀速圆周运动：半径 r、线速度 v、质量 m。角速度 ω = v ÷ r，周期 T = 2πr ÷ v，向心加速度 a = v² ÷ r，向心力 F = m·a。已知答案：r = 2 m、v = 4 m/s、m = 0.5 kg → a = 8 m/s²、F = 4 N、T ≈ 3.1416 s、ω = 2 rad/s。向心力是合力指向圆心的分量，不是额外多出的一种力。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">半径 r（m） <input id="bf-circ-r" type="number" value="2" min="0" step="any" aria-label="半径 r，单位米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">线速度 v（m/s） <input id="bf-circ-v" type="number" value="4" min="0" step="any" aria-label="线速度 v，单位米每秒" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">质量 m（kg） <input id="bf-circ-m" type="number" value="0.5" min="0" step="any" aria-label="质量 m，单位千克" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="bf-circ-run" style="min-height:48px">算圆周运动</button><button class="btn gx-btn" id="bf-circ-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="bf-circ-status" class="gx-note" aria-live="polite">尚未计算。默认已填 r = 2、v = 4、m = 0.5，点「算圆周运动」应得 a = 8 m/s²、F = 4 N、T 约 3.1416 s、ω = 2 rad/s。</div>'
+'<div id="bf-circ-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">向心加速度、向心力、周期与角速度会出现在这里</div>'
+'<h3 style="margin-top:22px">动量碰撞</h3>'
+'<p class="gx-note" style="margin-top:0">一维碰撞，速度带正负号表示方向。弹性碰撞动量与动能都守恒；完全非弹性碰撞碰后粘在一起、只有动量守恒，动能必有损失。已知答案：弹性 m1 = m2 = 1 kg、v1 = 3、v2 = 0 → v1′ = 0、v2′ = 3（交换速度）；完全非弹性 m1 = 2、v1 = 3、m2 = 1、v2 = 0 → 共同速度 2 m/s，动能 9 J → 6 J。默认预填弹性样例。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">碰撞类型 <select id="bf-coll-mode" aria-label="碰撞类型，弹性或完全非弹性" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="elastic" selected>弹性碰撞</option><option value="inelastic">完全非弹性（粘在一起）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">m1（kg） <input id="bf-coll-m1" type="number" value="1" min="0" step="any" aria-label="物体一质量 m1，单位千克" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">v1（m/s） <input id="bf-coll-v1" type="number" value="3" step="any" aria-label="物体一初速度 v1，单位米每秒，带方向符号" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">m2（kg） <input id="bf-coll-m2" type="number" value="1" min="0" step="any" aria-label="物体二质量 m2，单位千克" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">v2（m/s） <input id="bf-coll-v2" type="number" value="0" step="any" aria-label="物体二初速度 v2，单位米每秒，带方向符号" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="bf-coll-run" style="min-height:48px">算碰撞</button><button class="btn gx-btn" id="bf-coll-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="bf-coll-status" class="gx-note" aria-live="polite">尚未计算。默认已填弹性、m1 = m2 = 1、v1 = 3、v2 = 0，点「算碰撞」应得 v1′ = 0、v2′ = 3 m/s。</div>'
+'<div id="bf-coll-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">碰后速度、动量核对与动能变化会出现在这里</div>'
+'<h3 style="margin-top:22px">功与功率</h3>'
+'<p class="gx-note" style="margin-top:0">两种模式二选一。恒力做功：W = F·s·cosθ（θ 为力与位移夹角，0～180°），平均功率 P = W ÷ t。爬坡（克服重力）：重力势能增量 ΔEp = m·g·h，平均功率 = ΔEp ÷ t（只算克服重力那部分，不含摩擦与加速）。时间 t 可留空（只算功/势能，不算功率）。已知答案：F = 100 N、s = 10 m、θ = 60°、t = 5 s → W = 500 J、P = 100 W；m = 60 kg、h = 3 m、t = 10 s → ΔEp = 1764 J、P = 176.4 W。默认预填恒力样例，爬坡组已预填第二组数，切换模式即可验算。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">模式 <select id="bf-pow-mode" aria-label="模式，恒力做功或爬坡克服重力" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="force" selected>恒力做功</option><option value="climb">爬坡（克服重力）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">力 F（N） <input id="bf-pow-f" type="number" value="100" min="0" step="any" aria-label="力 F，单位牛顿" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">位移 s（m） <input id="bf-pow-s" type="number" value="10" min="0" step="any" aria-label="位移 s，单位米" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">夹角 θ（°，0～180） <input id="bf-pow-theta" type="number" value="60" step="any" aria-label="力与位移夹角，单位度，0 到 180" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">质量 m（kg，爬坡用） <input id="bf-pow-m" type="number" value="60" min="0" step="any" aria-label="质量 m，单位千克，爬坡模式用" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">升高 h（m，爬坡用） <input id="bf-pow-h" type="number" value="3" step="any" aria-label="升高 h，单位米，爬坡模式用，下降填负数" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">时间 t（s，可留空） <input id="bf-pow-t" type="number" value="5" min="0" step="any" aria-label="时间 t，单位秒，可留空只算功" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">g（m/s²，爬坡用，留空默认 9.8） <input id="bf-pow-g" type="number" value="9.8" min="0" step="any" aria-label="重力加速度 g，单位米每二次方秒，爬坡模式用，留空默认 9.8" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="bf-pow-run" style="min-height:48px">算功与功率</button><button class="btn gx-btn" id="bf-pow-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="bf-pow-status" class="gx-note" aria-live="polite">尚未计算。默认恒力模式 F = 100、s = 10、θ = 60°、t = 5，点「算功与功率」应得 W = 500 J、P = 100 W；切爬坡并把 t 改 10 应得 ΔEp = 1764 J、P = 176.4 W。</div>'
+'<div id="bf-pow-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">功与平均功率会出现在这里</div>'
+'<h3 style="margin-top:22px">弹簧振子</h3>'
+'<p class="gx-note" style="margin-top:0">水平弹簧振子（忽略摩擦）：劲度系数 k、质量 m、振幅 A。角频率 ω = √(k÷m)，周期 T = 2π√(m÷k)，频率 f = 1÷T，最大速度 vmax = A·ω（在平衡位置），总机械能 E = ½kA²。已知答案：k = 100 N/m、m = 1 kg、A = 0.1 m → T 约 0.6283 s、f 约 1.5915 Hz、vmax = 1 m/s、E = 0.5 J。竖直悬挂时周期公式不变，只是平衡位置下移。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">劲度系数 k（N/m） <input id="bf-spr-k" type="number" value="100" min="0" step="any" aria-label="劲度系数 k，单位牛顿每米" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">质量 m（kg） <input id="bf-spr-m" type="number" value="1" min="0" step="any" aria-label="质量 m，单位千克" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">振幅 A（m） <input id="bf-spr-a" type="number" value="0.1" min="0" step="any" aria-label="振幅 A，单位米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="bf-spr-run" style="min-height:48px">算弹簧振子</button><button class="btn gx-btn" id="bf-spr-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="bf-spr-status" class="gx-note" aria-live="polite">尚未计算。默认已填 k = 100、m = 1、A = 0.1，点「算弹簧振子」应得 T 约 0.6283 s、f 约 1.5915 Hz、vmax = 1 m/s、E = 0.5 J。</div>'
+'<div id="bf-spr-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">周期、频率、最大速度与总能量会出现在这里</div>'
+'</div>'
+'<div class="panel" id="cg-panel"><h3>热学与物态</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">比热热量、线膨胀、理想气体、热传导、混合水温。五项都按公开热学公式计算，公式与边界写在每项说明里；预设比热、膨胀系数、导热系数均为典型约值，精确计算可选自定义。输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">比热热量</h3>'
+'<p class="gx-note" style="margin-top:0">热量 Q = c·m·ΔT，c 选常见物质预设（水约 4186、冰约 2100、铝约 897、玻璃约 840、铁约 450、铜约 385、干空气约 1005，单位 J/(kg·K)，均为约值）或选自定义填 c。ΔT 为温差（K 与 °C 温差数值相同，降温填负数表示放热）。已知答案：m = 1 kg 水、c = 4186、ΔT = 10 → Q = 41860 J（41.86 kJ）。只算显热，不含相变潜热。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">物质 <select id="cg-heat-material" aria-label="物质预设，或选自定义填比热" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="water" selected>水（约 4186）</option><option value="ice">冰（约 2100）</option><option value="aluminium">铝（约 897）</option><option value="glass">玻璃（约 840）</option><option value="iron">铁（约 450）</option><option value="copper">铜（约 385）</option><option value="air">干空气（约 1005）</option><option value="custom">自定义 c</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">自定义 c（J/(kg·K)） <input id="cg-heat-custom" type="number" value="4186" min="0" step="any" aria-label="自定义比热 c，单位焦耳每千克开尔文，选自定义时生效" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">质量 m（kg） <input id="cg-heat-m" type="number" value="1" min="0" step="any" aria-label="质量 m，单位千克" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">温差 ΔT（K） <input id="cg-heat-dt" type="number" value="10" step="any" aria-label="温差，单位开尔文，降温填负数" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="cg-heat-run" style="min-height:48px">算比热热量</button><button class="btn gx-btn" id="cg-heat-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="cg-heat-status" class="gx-note" aria-live="polite">尚未计算。默认已填水、m = 1、ΔT = 10，点「算比热热量」应得 Q = 41860 J。</div>'
+'<div id="cg-heat-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">热量与 kJ、kWh 换算会出现在这里</div>'
+'<h3 style="margin-top:22px">线膨胀</h3>'
+'<p class="gx-note" style="margin-top:0">长度变化 ΔL = α·L0·ΔT，α 选预设（钢约 12、铝约 23、铜约 17、普通玻璃约 9、混凝土约 12、殷钢约 1.5，单位 10^-6/K，均为约值）或选自定义填 α（同样以 10^-6/K 为单位，如钢填 12）。已知答案：钢 α = 12×10^-6/K、L0 = 10 m、ΔT = 50 → ΔL = 6 mm，新长度 10.006 m。降温 ΔT 填负数，长度收缩。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">材料 <select id="cg-exp-material" aria-label="材料预设，或选自定义填线膨胀系数" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="steel" selected>钢（约 12）</option><option value="aluminium">铝（约 23）</option><option value="copper">铜（约 17）</option><option value="glass">普通玻璃（约 9）</option><option value="concrete">混凝土（约 12）</option><option value="invar">殷钢（约 1.5）</option><option value="custom">自定义 α</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">自定义 α（10^-6/K） <input id="cg-exp-custom" type="number" value="12" min="0" step="any" aria-label="自定义线膨胀系数，单位十的负六次方每开尔文，选自定义时生效" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">原长 L0（m） <input id="cg-exp-l0" type="number" value="10" min="0" step="any" aria-label="原长 L0，单位米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">温差 ΔT（K） <input id="cg-exp-dt" type="number" value="50" step="any" aria-label="温差，单位开尔文，降温填负数" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="cg-exp-run" style="min-height:48px">算线膨胀</button><button class="btn gx-btn" id="cg-exp-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="cg-exp-status" class="gx-note" aria-live="polite">尚未计算。默认已填钢、L0 = 10、ΔT = 50，点「算线膨胀」应得 ΔL = 6 mm、新长度 10.006 m。</div>'
+'<div id="cg-exp-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">长度变化与新长度会出现在这里</div>'
+'<h3 style="margin-top:22px">理想气体</h3>'
+'<p class="gx-note" style="margin-top:0">状态方程 pV = nRT（R = 8.314462618 J/(mol·K)）。选求 p、V、n、T 之一，其余三量为输入，被求量的输入框会被忽略。单位：p 用 Pa、V 用 L、n 用 mol；温度可选 K 或 °C 输入，选 °C 时自动加 273.15 换算并在结果里注明。已知答案：n = 1 mol、T = 273.15 K、V = 22.414 L → p 约 101324.86 Pa（接近 1 个标准大气压 101325 Pa）。理想气体为近似，低压高温时较准。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">求解 <select id="cg-gas-mode" aria-label="求解量，压强体积物质的量或温度" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="p" selected>求压强 p</option><option value="V">求体积 V</option><option value="n">求物质的量 n</option><option value="T">求温度 T</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">压强 p（Pa） <input id="cg-gas-p" type="number" value="101325" min="0" step="any" aria-label="压强 p，单位帕斯卡，求 p 时忽略" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">体积 V（L） <input id="cg-gas-v" type="number" value="22.414" min="0" step="any" aria-label="体积 V，单位升，求 V 时忽略" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">物质的量 n（mol） <input id="cg-gas-n" type="number" value="1" min="0" step="any" aria-label="物质的量 n，单位摩尔，求 n 时忽略" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">温度 T <input id="cg-gas-t" type="number" value="273.15" step="any" aria-label="温度 T，单位由右侧下拉选择，求 T 时忽略" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">温度单位 <select id="cg-gas-tunit" aria-label="温度单位，开尔文或摄氏度" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="K" selected>K</option><option value="C">°C（自动换算）</option></select></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="cg-gas-run" style="min-height:48px">算理想气体</button><button class="btn gx-btn" id="cg-gas-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="cg-gas-status" class="gx-note" aria-live="polite">尚未计算。默认求 p，已填 V = 22.414、n = 1、T = 273.15 K，点「算理想气体」应得 p 约 101324.86 Pa。</div>'
+'<div id="cg-gas-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">求得的量与摩尔体积会出现在这里</div>'
+'<h3 style="margin-top:22px">热传导（傅里叶）</h3>'
+'<p class="gx-note" style="margin-top:0">一维稳态导热热流 Φ = k·A·ΔT ÷ d，k 选预设（铜约 401、铝约 237、钢约 50、混凝土约 1.7、玻璃约 1、木材约 0.15、保温棉约 0.04、EPS 泡沫约 0.035，单位 W/(m·K)，均为约值）或选自定义填 k。等效 R 值 = d ÷ k，越大越保温。已知答案：保温棉 k = 0.04、A = 10 m²、ΔT = 20、d = 0.1 m → Φ = 80 W、R = 2.5 m²·K/W。不含对流、辐射与热桥。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">材料 <select id="cg-cond-material" aria-label="材料预设，或选自定义填导热系数" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="insulation" selected>保温棉（约 0.04）</option><option value="eps">EPS 泡沫（约 0.035）</option><option value="wood">木材（约 0.15）</option><option value="glass">玻璃（约 1）</option><option value="concrete">混凝土（约 1.7）</option><option value="steel">钢（约 50）</option><option value="aluminium">铝（约 237）</option><option value="copper">铜（约 401）</option><option value="custom">自定义 k</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">自定义 k（W/(m·K)） <input id="cg-cond-custom" type="number" value="0.04" min="0" step="any" aria-label="自定义导热系数 k，单位瓦每米开尔文，选自定义时生效" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">面积 A（m²） <input id="cg-cond-a" type="number" value="10" min="0" step="any" aria-label="传热面积 A，单位平方米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">温差 ΔT（K） <input id="cg-cond-dt" type="number" value="20" step="any" aria-label="两侧温差，单位开尔文，负数表示热流反向" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">厚度 d（m） <input id="cg-cond-d" type="number" value="0.1" min="0" step="any" aria-label="厚度 d，单位米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="cg-cond-run" style="min-height:48px">算热传导</button><button class="btn gx-btn" id="cg-cond-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="cg-cond-status" class="gx-note" aria-live="polite">尚未计算。默认已填保温棉、A = 10、ΔT = 20、d = 0.1，点「算热传导」应得 Φ = 80 W、R = 2.5 m²·K/W。</div>'
+'<div id="cg-cond-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">热流、单位面积热流与 R 值会出现在这里</div>'
+'<h3 style="margin-top:22px">混合水温</h3>'
+'<p class="gx-note" style="margin-top:0">两种液体混合，忽略容器吸热、散热与相变（结冰/沸腾），比热按常数，能量守恒：平衡温度 T_eq = (m1c1T1 + m2c2T2) ÷ (m1c1 + m2c2)，温度单位 °C，水 c 约 4186 J/(kg·K)。已知答案：1 kg 80 °C 水 + 1 kg 20 °C 水（同 c）→ 50 °C。结果会给出各自热量变化并验算两者之和为 0。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">液体一 m1（kg） <input id="cg-mix-m1" type="number" value="1" min="0" step="any" aria-label="液体一质量 m1，单位千克" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">c1（J/(kg·K)） <input id="cg-mix-c1" type="number" value="4186" min="0" step="any" aria-label="液体一比热 c1，单位焦耳每千克开尔文" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">T1（°C） <input id="cg-mix-t1" type="number" value="80" step="any" aria-label="液体一温度 T1，单位摄氏度" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">液体二 m2（kg） <input id="cg-mix-m2" type="number" value="1" min="0" step="any" aria-label="液体二质量 m2，单位千克" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">c2（J/(kg·K)） <input id="cg-mix-c2" type="number" value="4186" min="0" step="any" aria-label="液体二比热 c2，单位焦耳每千克开尔文" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">T2（°C） <input id="cg-mix-t2" type="number" value="20" step="any" aria-label="液体二温度 T2，单位摄氏度" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="cg-mix-run" style="min-height:48px">算混合水温</button><button class="btn gx-btn" id="cg-mix-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="cg-mix-status" class="gx-note" aria-live="polite">尚未计算。默认已填 1 kg 80 °C + 1 kg 20 °C（c 均为 4186），点「算混合水温」应得平衡温度 50 °C。</div>'
+'<div id="cg-mix-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">平衡温度与各自热量变化会出现在这里</div>'
+'</div>'
+'<div class="panel" id="dh-panel"><h3>光学与波动</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">折射与全反射、薄透镜成像、双缝干涉、多普勒效应、光子能量与波长。五项都按公开光学与波动公式计算，公式、符号约定与边界写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">折射与全反射</h3>'
+'<p class="gx-note" style="margin-top:0">斯涅尔定律 n1·sinθ1 = n2·sinθ2，角度均从法线量起（0° 为正入射，90° 为掠入射）。仅当 n1 &gt; n2（光密到光疏）才有临界角 θc = asin(n2÷n1)，入射角大于 θc 时发生全反射、没有折射光线；等于 θc 时折射角为 90°。已知答案：n1 = 1.5、n2 = 1、入射角 30° → 折射角 asin(0.75) = 48.5904°，临界角 asin(2÷3) = 41.8103°；入射角改 50° 则全反射。折射率须大于 0（真空为 1，常见介质大于 1）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">入射侧折射率 n1 <input id="dh-ref-n1" type="number" value="1.5" min="0" step="any" aria-label="入射侧折射率 n1" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">折射侧折射率 n2 <input id="dh-ref-n2" type="number" value="1" min="0" step="any" aria-label="折射侧折射率 n2" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">入射角 θ1（°） <input id="dh-ref-theta" type="number" value="30" min="0" max="90" step="any" aria-label="入射角，单位度，从法线量起，零到九十" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="dh-ref-run" style="min-height:48px">算折射</button><button class="btn gx-btn" id="dh-ref-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="dh-ref-status" class="gx-note" aria-live="polite">尚未计算。默认已填 n1 = 1.5、n2 = 1、入射角 30°，应得折射角 48.5904°、临界角 41.8103°；改动输入即自动重算。</div>'
+'<div id="dh-ref-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">折射角、临界角与是否全反射会出现在这里</div>'
+'<h3 style="margin-top:22px">薄透镜成像</h3>'
+'<p class="gx-note" style="margin-top:0">薄透镜公式 1÷f = 1÷do + 1÷di，放大率 m = −di÷do。符号约定：凸透镜 f 填正数、凹透镜 f 填负数，物距 do 填正数（实物在入射侧）；di 为正表示实像（异侧）、为负表示虚像（同侧），m 为负表示倒立、为正表示正立，|m| 大于 1 为放大。已知答案：f = 10 cm、do = 30 cm → di = 15 cm、m = −0.5（倒立缩小实像）。do 恰等于 f（物在焦点上）时出射光平行、像在无穷远，页面会专门提示，不做除零。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">焦距 f（cm，凸正凹负） <input id="dh-lens-f" type="number" value="10" step="any" aria-label="焦距 f，单位厘米，凸透镜填正数凹透镜填负数" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">物距 do（cm） <input id="dh-lens-do" type="number" value="30" min="0" step="any" aria-label="物距 do，单位厘米，填正数" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="dh-lens-run" style="min-height:48px">算成像</button><button class="btn gx-btn" id="dh-lens-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="dh-lens-status" class="gx-note" aria-live="polite">尚未计算。默认已填 f = 10、do = 30，应得像距 di = 15 cm、放大率 m = −0.5；改动输入即自动重算。</div>'
+'<div id="dh-lens-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">像距、放大率与实虚正倒判断会出现在这里</div>'
+'<h3 style="margin-top:22px">双缝干涉</h3>'
+'<p class="gx-note" style="margin-top:0">小角度近似下相邻亮纹间距 Δy = λL÷d，第 m 级亮纹位置 y_m ≈ m·Δy（m = 0 为中央亮纹）；结果还会给出精确位置 y = L·tan(asin(mλ÷d)) 作对照，级次越高两者差越大。亮纹存在的条件是 mλ÷d 不超过 1，超过的级次不存在、会报错说明。已知答案：λ = 550 nm、d = 0.25 mm、L = 1 m → Δy = 2.2 mm，第一亮纹（m = 1）在约 2.2 mm 处。不含单缝衍射包络与缝宽影响。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">波长 λ（nm） <input id="dh-slit-lambda" type="number" value="550" min="0" step="any" aria-label="波长，单位纳米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">缝距 d（mm） <input id="dh-slit-d" type="number" value="0.25" min="0" step="any" aria-label="双缝间距 d，单位毫米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">屏距 L（m） <input id="dh-slit-l" type="number" value="1" min="0" step="any" aria-label="双缝到屏的距离 L，单位米" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">级次 m（整数） <input id="dh-slit-order" type="number" value="1" min="0" step="1" aria-label="亮纹级次 m，填非负整数，零为中央亮纹" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="dh-slit-run" style="min-height:48px">算条纹</button><button class="btn gx-btn" id="dh-slit-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="dh-slit-status" class="gx-note" aria-live="polite">尚未计算。默认已填 λ = 550、d = 0.25、L = 1、m = 1，应得条纹间距 Δy = 2.2 mm；改动输入即自动重算。</div>'
+'<div id="dh-slit-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">条纹间距与各级亮纹位置会出现在这里</div>'
+'<h3 style="margin-top:22px">多普勒效应</h3>'
+'<p class="gx-note" style="margin-top:0">符号约定：源速填正数表示声源朝观察者接近、负数表示远离；观察者速填正数表示观察者朝声源接近、负数表示远离。声波用经典式 f′ = f·(v+vo)÷(v−vs)（v 为声速，默认 340 m/s，可改，如水中约 1480）；光用相对论纵向多普勒 f′ = f·√((1+β)÷(1−β))，其中相对接近速度按相对论速度合成 β = (βs+βo)÷(1+βsβo)，速度单位 m/s（c = 299792458 m/s），源速与观察者速都必须小于光速。已知答案（声）：f = 1000 Hz、源以 34 m/s 接近静止观察者 → f′ = 1000×340÷306 = 1111.11 Hz。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">波的类型 <select id="dh-dop-mode" aria-label="波的类型，声波用经典式，光用相对论纵向多普勒" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="sound" selected>声波（经典式）</option><option value="light">光（相对论纵向）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">声速 v（m/s，光时忽略） <input id="dh-dop-v" type="number" value="340" min="0" step="any" aria-label="声速 v，单位米每秒，选光时忽略此框" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">源频 f（Hz） <input id="dh-dop-f" type="number" value="1000" min="0" step="any" aria-label="源频率 f，单位赫兹" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">源速 vs（m/s，接近为正） <input id="dh-dop-vs" type="number" value="34" step="any" aria-label="源速 vs，单位米每秒，朝观察者接近填正数远离填负数" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">观察者速 vo（m/s，接近为正） <input id="dh-dop-vo" type="number" value="0" step="any" aria-label="观察者速 vo，单位米每秒，朝声源接近填正数远离填负数" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="dh-dop-run" style="min-height:48px">算多普勒</button><button class="btn gx-btn" id="dh-dop-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="dh-dop-status" class="gx-note" aria-live="polite">尚未计算。默认已填声波、v = 340、f = 1000、vs = 34、vo = 0，应得观察频率 1111.11 Hz；改动输入即自动重算。</div>'
+'<div id="dh-dop-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">观察频率与频移会出现在这里</div>'
+'<h3 style="margin-top:22px">光子能量与波长</h3>'
+'<p class="gx-note" style="margin-top:0">光子能量 E = hc÷λ，取 hc ≈ 1239.84 eV·nm，即 E（eV）= 1239.84 ÷ λ（nm），可双向换算。已知答案：λ = 550 nm → E ≈ 2.2543 eV（黄绿光）。波段按常用近似划分：λ 小于 380 nm 为紫外（小于 10 nm 已进入 X 射线/伽马射线区）、380–750 nm 为可见光、750 nm 以上为红外（1 mm 以上进入微波/无线电区）；可见光内再给颜色约分。结果另附频率 ν = c÷λ 与焦耳能量（1 eV = 1.602176634×10^-19 J）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">换算方向 <select id="dh-ph-mode" aria-label="换算方向，由波长算能量或由能量算波长" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="lambda" selected>由波长 λ 算能量</option><option value="energy">由能量 E 算波长</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">数值（λ 用 nm，E 用 eV） <input id="dh-ph-value" type="number" value="550" min="0" step="any" aria-label="输入数值，选波长时单位纳米，选能量时单位电子伏特" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="dh-ph-run" style="min-height:48px">算光子能量</button><button class="btn gx-btn" id="dh-ph-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="dh-ph-status" class="gx-note" aria-live="polite">尚未计算。默认已填由波长算能量、λ = 550 nm，应得 E ≈ 2.2543 eV；改动输入即自动重算。</div>'
+'<div id="dh-ph-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">光子能量、波长与波段判断会出现在这里</div>'
+'</div>'
+'<div class="panel" id="ei-panel"><h3>天文与辐射</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">开普勒第三定律、逃逸速度与圆轨道速度、维恩位移与斯特藩-玻尔兹曼辐射、距离模数与星等、光行时与红移近似。五项都按公开天文公式计算，公式、常数与边界写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">开普勒第三定律</h3>'
+'<p class="gx-note" style="margin-top:0">绕太阳公转时 P² = a³，即周期 P（年）= a（AU）^1.5，也可由 P 反算 a = P^(2÷3)；另给圆轨道速度约 v = 29.78÷√a km/s。已知答案：木星 a = 5.2 AU → P ≈ 11.8578 年、v ≈ 13.0594 km/s；地球 a = 1 → P = 1 年、v = 29.78 km/s。忽略行星自身质量与轨道偏心率，绕其他恒星不能直接套用。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">换算方向 <select id="ei-kepler-mode" aria-label="换算方向，由半长轴算周期或由周期反算半长轴" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="a" selected>由半长轴 a 算周期</option><option value="period">由周期 P 反算半长轴</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">数值（a 用 AU，P 用年） <input id="ei-kepler-value" type="number" value="5.2" min="0" step="any" aria-label="输入数值，选半长轴时单位天文单位，选周期时单位年" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ei-kepler-run" style="min-height:48px">算周期</button><button class="btn gx-btn" id="ei-kepler-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ei-kepler-status" class="gx-note" aria-live="polite">尚未计算。默认已填由半长轴算周期、a = 5.2 AU，应得 P ≈ 11.8578 年、v ≈ 13.0594 km/s；改动输入即自动重算。</div>'
+'<div id="ei-kepler-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">周期、半长轴与轨道速度会出现在这里</div>'
+'<h3 style="margin-top:22px">逃逸速度与圆轨道速度</h3>'
+'<p class="gx-note" style="margin-top:0">逃逸速度 v_esc = √(2GM÷R)，贴地圆轨道速度 v_circ = √(GM÷R)（恰为逃逸速度的 1÷√2），G = 6.67430×10^-11 SI。可选地球/月球/火星预设，也可手填质量 M（kg，支持 5.972e24 写法）与半径 R（km，改动即自动切到自定义）。已知答案：地球 M = 5.972×10^24 kg、R = 6371 km → v_esc ≈ 11.186 km/s、v_circ ≈ 7.9097 km/s。忽略大气与自转。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">天体预设 <select id="ei-escape-preset" aria-label="天体预设，地球月球火星或自定义手填" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="earth" selected>地球</option><option value="moon">月球</option><option value="mars">火星</option><option value="custom">自定义手填</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">质量 M（kg） <input id="ei-escape-mass" type="number" value="5.972e24" min="0" step="any" aria-label="质量 M，单位千克，可用科学计数法" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">半径 R（km） <input id="ei-escape-radius" type="number" value="6371" min="0" step="any" aria-label="半径 R，单位千米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ei-escape-run" style="min-height:48px">算逃逸速度</button><button class="btn gx-btn" id="ei-escape-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ei-escape-status" class="gx-note" aria-live="polite">尚未计算。默认已填地球预设，应得 v_esc ≈ 11.186 km/s、v_circ ≈ 7.9097 km/s；改动输入即自动重算。</div>'
+'<div id="ei-escape-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">逃逸速度、圆轨道速度与表面重力会出现在这里</div>'
+'<h3 style="margin-top:22px">维恩位移与斯特藩-玻尔兹曼</h3>'
+'<p class="gx-note" style="margin-top:0">黑体辐射最强波长 λ_max = 2.898×10^-3÷T（m），表面辐射通量 F = σT⁴（σ = 5.670374419×10^-8 W·m^-2·K^-4），T 为绝对温度（K，须大于 0，摄氏度先加 273.15）。已知答案：太阳表面 T = 5778 K → λ_max ≈ 501.5576 nm（蓝绿光附近）、F ≈ 6.3201×10^7 W/m²。F 是每平方米表面的通量，总光度还要乘表面积 4πR²。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">温度 T（K） <input id="ei-wien-temp" type="number" value="5778" min="0" step="any" aria-label="温度 T，单位开尔文，须大于零" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ei-wien-run" style="min-height:48px">算辐射峰值</button><button class="btn gx-btn" id="ei-wien-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ei-wien-status" class="gx-note" aria-live="polite">尚未计算。默认已填 T = 5778 K，应得 λ_max ≈ 501.5576 nm、F ≈ 6.3201×10^7 W/m²；改动输入即自动重算。</div>'
+'<div id="ei-wien-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">峰值波长与表面辐射通量会出现在这里</div>'
+'<h3 style="margin-top:22px">距离模数与星等</h3>'
+'<p class="gx-note" style="margin-top:0">距离模数 m−M = 5·log10(d÷10pc)，即 d = 10^((m−M+5)÷5) pc（1 pc = 3.26156 光年）；也可由 m 与 d 反算绝对星等 M，或由 M 与 d 反算视星等 m，求解目标在下拉里选，不用的输入框会被忽略。星等越小越亮、可为负数。已知答案：织女星约 m = 0.03、M = 0.58 → d ≈ 7.7625 pc ≈ 25.3178 光年。未计星际消光。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">求解目标 <select id="ei-mag-mode" aria-label="求解目标，求距离求绝对星等或求视星等" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="dist" selected>由 m、M 求距离</option><option value="abs">由 m、距离求绝对星等 M</option><option value="app">由 M、距离求视星等 m</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">视星等 m <input id="ei-mag-m" type="number" value="0.03" step="any" aria-label="视星等 m，越小越亮可为负数" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">绝对星等 M <input id="ei-mag-abs" type="number" value="0.58" step="any" aria-label="绝对星等 M，放在十秒差距处时的视星等" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">距离 d（pc） <input id="ei-mag-dist" type="number" value="7.7625" min="0" step="any" aria-label="距离 d，单位秒差距，求距离时忽略此框" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ei-mag-run" style="min-height:48px">算星等距离</button><button class="btn gx-btn" id="ei-mag-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ei-mag-status" class="gx-note" aria-live="polite">尚未计算。默认已填由 m、M 求距离、m = 0.03、M = 0.58，应得 d ≈ 7.7625 pc ≈ 25.3178 光年；改动输入即自动重算。</div>'
+'<div id="ei-mag-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">距离模数、距离与星等会出现在这里</div>'
+'<h3 style="margin-top:22px">光行时与红移近似</h3>'
+'<p class="gx-note" style="margin-top:0">距离用光年时，光行时（年）就等于距离数值；用 pc 时先乘 3.26156 换成光年。退行速度 v（km/s，远离为正、接近为负）远小于光速时红移 z ≈ v÷c；|v| 达到或超过 0.1c（29979.2458 km/s）时近似不可靠，页面会提示并给出相对论式 z = √((1+β)÷(1−β))−1（β = v÷c，c = 299792.458 km/s）为准。已知答案：比邻星 4.2465 光年 → 光行时 4.2465 年；v = 30000 km/s → z 近似 0.100069、相对论式 0.105619。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">距离数值 <input id="ei-light-dist" type="number" value="4.2465" min="0" step="any" aria-label="距离数值，单位由右侧下拉选择" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">距离单位 <select id="ei-light-unit" aria-label="距离单位，光年或秒差距" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="ly" selected>光年</option><option value="pc">秒差距 pc</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">退行速度 v（km/s） <input id="ei-light-velocity" type="number" value="30000" step="any" aria-label="退行速度 v，单位千米每秒，远离填正数接近填负数" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ei-light-run" style="min-height:48px">算光行时与红移</button><button class="btn gx-btn" id="ei-light-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ei-light-status" class="gx-note" aria-live="polite">尚未计算。默认已填 4.2465 光年、v = 30000 km/s，应得光行时 4.2465 年、z 近似 0.100069、相对论式 0.105619；改动输入即自动重算。</div>'
+'<div id="ei-light-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">光行时与红移会出现在这里</div>'
+'</div>'
+'<div class="panel" id="fj-panel"><h3>流体与压强</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">静水压强、连续性方程、伯努利方程、雷诺数与流态、沿程水头损失（达西-魏斯巴赫）。五项都按公开流体力学公式计算，公式、常数与边界写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">静水压强</h3>'
+'<p class="gx-note" style="margin-top:0">静止液体深度 h 处的表压 p = ρgh，绝对压强 p_abs = p0 + ρgh（g = 9.80665 m/s²，标准大气压 p0 = 101.325 kPa）。密度可选淡水 1000、海水 1025、水银 13595 kg/m³ 预设，也可手填（改动即自动切到自定义）。已知答案：淡水 h = 10 m → 表压 98.0665 kPa、绝对压强 199.3915 kPa；海水同深 → 表压 100.5182 kPa。适用于密度近似不变的静止液体。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">液体预设 <select id="fj-hydro-preset" aria-label="液体预设，淡水海水水银或自定义手填密度" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="fresh" selected>淡水 ρ=1000</option><option value="sea">海水 ρ=1025</option><option value="mercury">水银 ρ=13595</option><option value="custom">自定义手填</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">密度 ρ（kg/m³） <input id="fj-hydro-rho" type="number" value="1000" min="0" step="any" aria-label="密度，单位千克每立方米" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">深度 h（m） <input id="fj-hydro-depth" type="number" value="10" min="0" step="any" aria-label="深度，单位米，从液面向下量" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="fj-hydro-run" style="min-height:48px">算静水压强</button><button class="btn gx-btn" id="fj-hydro-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="fj-hydro-status" class="gx-note" aria-live="polite">尚未计算。默认已填淡水、h = 10 m，应得表压 98.0665 kPa、绝对压强 199.3915 kPa；改动输入即自动重算。</div>'
+'<div id="fj-hydro-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">表压与绝对压强会出现在这里</div>'
+'<h3 style="margin-top:22px">连续性方程</h3>'
+'<p class="gx-note" style="margin-top:0">不可压缩定常流 A1v1 = A2v2，圆管截面积 A = πd²÷4（直径填 mm，流速填 m/s，v 为截面平均流速）。求解目标在下拉里选，不用的输入框会被忽略。已知答案：d1 = 100 mm、v1 = 2 m/s、d2 = 50 mm → v2 = 8 m/s，流量 Q ≈ 0.015708 m³/s（15.708 L/s）；反过来要 v2 = 8 m/s 也正好需要 d2 = 50 mm。气体密度变化明显时不能直接套用。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">求解目标 <select id="fj-cont-mode" aria-label="求解目标，求出口流速或求所需出口直径" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="v2" selected>求出口流速 v2</option><option value="d2">求所需出口直径 d2</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">进口直径 d1（mm） <input id="fj-cont-d1" type="number" value="100" min="0" step="any" aria-label="进口直径 d1，单位毫米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">进口流速 v1（m/s） <input id="fj-cont-v1" type="number" value="2" min="0" step="any" aria-label="进口流速 v1，单位米每秒" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">出口直径 d2（mm） <input id="fj-cont-d2" type="number" value="50" min="0" step="any" aria-label="出口直径 d2，单位毫米，求直径时忽略此框" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">目标流速 v2（m/s） <input id="fj-cont-v2" type="number" value="8" min="0" step="any" aria-label="目标流速 v2，单位米每秒，求流速时忽略此框" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="fj-cont-run" style="min-height:48px">算连续性</button><button class="btn gx-btn" id="fj-cont-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="fj-cont-status" class="gx-note" aria-live="polite">尚未计算。默认已填求 v2、d1 = 100 mm、v1 = 2 m/s、d2 = 50 mm，应得 v2 = 8 m/s、Q ≈ 15.708 L/s；改动输入即自动重算。</div>'
+'<div id="fj-cont-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">截面积、流量与出口流速或直径会出现在这里</div>'
+'<h3 style="margin-top:22px">伯努利方程</h3>'
+'<p class="gx-note" style="margin-top:0">沿同一流线、定常、不可压缩、忽略黏性损失时 p÷(ρg) + v²÷(2g) + z = 常数，由截面1的 p1、v1、z1 与截面2的 v2、z2 求 p2（压强填 kPa，p1 与 p2 同为表压或同为绝对压强；高程 z 用同一基准面，可为负）。已知答案：水平管 z1 = z2 = 0、p1 = 200 kPa、v1 = 2 m/s、v2 = 8 m/s、ρ = 1000 kg/m³ → p2 = 170 kPa。真实管路有损失，实际 p2 更低。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">p1（kPa） <input id="fj-bern-p1" type="number" value="200" step="any" aria-label="截面1压强 p1，单位千帕" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">v1（m/s） <input id="fj-bern-v1" type="number" value="2" min="0" step="any" aria-label="截面1流速 v1，单位米每秒" class="gx-input" style="width:100px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">v2（m/s） <input id="fj-bern-v2" type="number" value="8" min="0" step="any" aria-label="截面2流速 v2，单位米每秒" class="gx-input" style="width:100px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">z1（m） <input id="fj-bern-z1" type="number" value="0" step="any" aria-label="截面1高程 z1，单位米" class="gx-input" style="width:100px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">z2（m） <input id="fj-bern-z2" type="number" value="0" step="any" aria-label="截面2高程 z2，单位米，与 z1 同一基准面" class="gx-input" style="width:100px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">密度 ρ（kg/m³） <input id="fj-bern-rho" type="number" value="1000" min="0" step="any" aria-label="密度，单位千克每立方米" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="fj-bern-run" style="min-height:48px">算伯努利</button><button class="btn gx-btn" id="fj-bern-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="fj-bern-status" class="gx-note" aria-live="polite">尚未计算。默认已填 p1 = 200 kPa、v1 = 2 m/s、v2 = 8 m/s、z1 = z2 = 0、ρ = 1000，应得 p2 = 170 kPa；改动输入即自动重算。</div>'
+'<div id="fj-bern-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">p2 与各项水头会出现在这里</div>'
+'<h3 style="margin-top:22px">雷诺数与流态</h3>'
+'<p class="gx-note" style="margin-top:0">雷诺数 Re = vD÷ν = ρvD÷μ（v 流速 m/s，D 管内径 mm，ν 运动黏度 m²/s，μ = ρν）。默认 ν 为水 20°C 约值 1.004×10^-6 m²/s（支持 1.004e-6 写法），温度变了要改 ν。圆管判据：层流 Re &lt; 2300、过渡 2300–4000、湍流 Re &gt; 4000。已知答案：v = 1 m/s、D = 50 mm、水 20°C → Re ≈ 49800.7968，湍流。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">流速 v（m/s） <input id="fj-rey-v" type="number" value="1" min="0" step="any" aria-label="流速 v，单位米每秒" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">管径 D（mm） <input id="fj-rey-d" type="number" value="50" min="0" step="any" aria-label="管径 D，单位毫米" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">运动黏度 ν（m²/s） <input id="fj-rey-nu" type="number" value="1.004e-6" min="0" step="any" aria-label="运动黏度，单位平方米每秒，可用科学计数法" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">密度 ρ（kg/m³） <input id="fj-rey-rho" type="number" value="1000" min="0" step="any" aria-label="密度，单位千克每立方米，只用于换算动力黏度" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="fj-rey-run" style="min-height:48px">算雷诺数</button><button class="btn gx-btn" id="fj-rey-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="fj-rey-status" class="gx-note" aria-live="polite">尚未计算。默认已填 v = 1 m/s、D = 50 mm、ν = 1.004e-6 m²/s，应得 Re ≈ 49800.7968、湍流；改动输入即自动重算。</div>'
+'<div id="fj-rey-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">雷诺数与流态判定会出现在这里</div>'
+'<h3 style="margin-top:22px">沿程水头损失（达西-魏斯巴赫）</h3>'
+'<p class="gx-note" style="margin-top:0">直管沿程损失 hf = f·(L÷D)·v²÷(2g)（L 管长 m，D 管内径 mm，v 流速 m/s），压降 Δp = ρghf。摩擦系数 f 可手填（常见约 0.01–0.05），或选层流公式 f = 64÷Re（仅 Re &lt; 2300）、光滑管 Blasius 公式 f = 0.3164·Re^-0.25（约 4000 &lt; Re &lt; 100000），选公式时要填 Re，超出适用范围页面会警告。不含弯头阀门等局部损失。已知答案：f = 0.02、L = 100 m、D = 100 mm、v = 2 m/s、ρ = 1000 → hf ≈ 4.0789 m、Δp = 40 kPa。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">f 来源 <select id="fj-darcy-source" aria-label="摩擦系数 f 来源，手填或层流公式或光滑管公式" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="manual" selected>手填 f</option><option value="laminar">层流 f=64÷Re</option><option value="blasius">光滑管 Blasius</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">摩擦系数 f <input id="fj-darcy-f" type="number" value="0.02" min="0" step="any" aria-label="摩擦系数 f，无量纲，选公式时忽略此框" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">雷诺数 Re <input id="fj-darcy-re" type="number" value="100000" min="0" step="any" aria-label="雷诺数 Re，手填 f 时忽略此框" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">管长 L（m） <input id="fj-darcy-l" type="number" value="100" min="0" step="any" aria-label="管长 L，单位米" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">管径 D（mm） <input id="fj-darcy-d" type="number" value="100" min="0" step="any" aria-label="管径 D，单位毫米" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">流速 v（m/s） <input id="fj-darcy-v" type="number" value="2" min="0" step="any" aria-label="流速 v，单位米每秒" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">密度 ρ（kg/m³） <input id="fj-darcy-rho" type="number" value="1000" min="0" step="any" aria-label="密度，单位千克每立方米，只用于换算压降" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="fj-darcy-run" style="min-height:48px">算沿程损失</button><button class="btn gx-btn" id="fj-darcy-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="fj-darcy-status" class="gx-note" aria-live="polite">尚未计算。默认已填手填 f = 0.02、L = 100 m、D = 100 mm、v = 2 m/s，应得 hf ≈ 4.0789 m、Δp = 40 kPa；改动输入即自动重算。</div>'
+'<div id="fj-darcy-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">沿程水头损失与压降会出现在这里</div>'
+'</div>'
+'<div class="panel" id="gk-panel"><h3>材料与强度</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">轴向应力与应变、矩形截面弯曲正应力、圆轴扭转切应力、欧拉屈曲临界力、安全系数与许用应力。五项都按公开材料力学公式计算，公式、常数与边界写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。</p>'
+'<h3 style="margin-top:6px">轴向应力与应变</h3>'
+'<p class="gx-note" style="margin-top:0">轴向拉伸正应力 σ = F÷A（F 填 kN、A 填 mm²；1 kN = 1000 N，且 1 N/mm² = 1 MPa，所以 σ(MPa) = 1000F÷A），线弹性应变 ε = σ÷E（E 填 GPa，1 GPa = 1000 MPa），伸长 ΔL = εL（L 填 mm）。弹性模量预设：钢 206、铝 69、铜 117、钛 114 GPa，也可手填（改动即自动切到自定义）。已知答案：F = 50 kN、A = 500 mm² → σ = 100 MPa；钢 E = 206 GPa → ε ≈ 0.00048544；L = 1000 mm → ΔL ≈ 0.4854 mm。仅适用于弹性范围内、截面应力近似均匀的轴向拉伸。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">材料预设 <select id="gk-axial-preset" aria-label="材料预设，钢铝铜钛或自定义手填弹性模量" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="steel" selected>钢 E=206 GPa</option><option value="aluminum">铝 E=69 GPa</option><option value="copper">铜 E=117 GPa</option><option value="titanium">钛 E=114 GPa</option><option value="custom">自定义手填</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">弹性模量 E（GPa） <input id="gk-axial-e" type="number" value="206" min="0" step="any" aria-label="弹性模量 E，单位吉帕" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">轴力 F（kN） <input id="gk-axial-f" type="number" value="50" min="0" step="any" aria-label="轴向拉力 F，单位千牛" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">截面积 A（mm²） <input id="gk-axial-a" type="number" value="500" min="0" step="any" aria-label="横截面积 A，单位平方毫米" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">原长 L（mm） <input id="gk-axial-l" type="number" value="1000" min="0" step="any" aria-label="杆件原长 L，单位毫米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="gk-axial-run" style="min-height:48px">算轴向应力</button><button class="btn gx-btn" id="gk-axial-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="gk-axial-status" class="gx-note" aria-live="polite">尚未计算。默认已填钢、F = 50 kN、A = 500 mm²、L = 1000 mm，应得 σ = 100 MPa、ΔL ≈ 0.4854 mm；改动输入即自动重算。</div>'
+'<div id="gk-axial-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">正应力、应变与伸长量会出现在这里</div>'
+'<h3 style="margin-top:22px">弯曲正应力（矩形截面）</h3>'
+'<p class="gx-note" style="margin-top:0">矩形截面惯性矩 I = bh³÷12（b 宽、h 高，单位 mm；h 是弯曲方向的截面高度），最外层距中性轴 y = h÷2，最大弯曲正应力 σmax = M·y÷I。弯矩 M 填 kN·m，换算 1 kN·m = 1000 N × 1000 mm = 10^6 N·mm；I 用 mm⁴、y 用 mm 时结果即 N/mm² = MPa。抗弯截面系数 W = I÷y = bh²÷6，也可写 σmax = M÷W。已知答案：b = 100 mm、h = 200 mm → I = 66666666.6667 mm⁴、W = 666666.6667 mm³；M = 20 kN·m → σmax = 30 MPa。适用于线弹性纯弯曲、截面关于中性轴对称的情形。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">截面宽 b（mm） <input id="gk-bend-b" type="number" value="100" min="0" step="any" aria-label="矩形截面宽度 b，单位毫米" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">截面高 h（mm） <input id="gk-bend-h" type="number" value="200" min="0" step="any" aria-label="矩形截面高度 h，单位毫米，弯曲方向尺寸" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">弯矩 M（kN·m） <input id="gk-bend-m" type="number" value="20" min="0" step="any" aria-label="弯矩 M，单位千牛米" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="gk-bend-run" style="min-height:48px">算弯曲应力</button><button class="btn gx-btn" id="gk-bend-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="gk-bend-status" class="gx-note" aria-live="polite">尚未计算。默认已填 b = 100 mm、h = 200 mm、M = 20 kN·m，应得 I ≈ 66666666.6667 mm⁴、σmax = 30 MPa；改动输入即自动重算。</div>'
+'<div id="gk-bend-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">惯性矩、截面系数与最大弯曲正应力会出现在这里</div>'
+'<h3 style="margin-top:22px">圆轴扭转切应力</h3>'
+'<p class="gx-note" style="margin-top:0">实心圆轴极惯性矩 J = πd⁴÷32（d 直径，单位 mm），外表面距轴心 r = d÷2，最大扭转切应力 τmax = T·r÷J。扭矩 T 填 N·m，换算 1 N·m = 1000 N·mm；J 用 mm⁴、r 用 mm 时结果即 N/mm² = MPa。抗扭截面系数 Wp = J÷r = πd³÷16，也可写 τmax = T÷Wp。已知答案：d = 40 mm、T = 500 N·m → J ≈ 251327.4123 mm⁴、τmax ≈ 39.7887 MPa。适用于实心圆截面、线弹性扭转；空心轴不能直接套用。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">轴径 d（mm） <input id="gk-tors-d" type="number" value="40" min="0" step="any" aria-label="实心圆轴直径 d，单位毫米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">扭矩 T（N·m） <input id="gk-tors-t" type="number" value="500" min="0" step="any" aria-label="扭矩 T，单位牛米" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="gk-tors-run" style="min-height:48px">算扭转切应力</button><button class="btn gx-btn" id="gk-tors-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="gk-tors-status" class="gx-note" aria-live="polite">尚未计算。默认已填 d = 40 mm、T = 500 N·m，应得 J ≈ 251327.4123 mm⁴、τmax ≈ 39.7887 MPa；改动输入即自动重算。</div>'
+'<div id="gk-tors-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">极惯性矩与最大扭转切应力会出现在这里</div>'
+'<h3 style="margin-top:22px">欧拉屈曲临界力</h3>'
+'<p class="gx-note" style="margin-top:0">细长压杆临界力 Pcr = π²EI÷(KL)²（E 填 GPa，换算为 MPa = N/mm² 要乘 1000；I 填 mm⁴、L 填 mm，结果为 N）。截面可选矩形（I 取弱轴 min(bh³, hb³)÷12、A = bh）或手填 I 与 A，不用的输入框会被忽略。长度系数 K 预设：两端铰支 1.0、一端固定一端自由 2.0、两端固定 0.5、一端固定一端铰支 0.7，也可手填（改动即自动切到自定义）。同时算临界应力 σcr = Pcr÷A 与长细比 λ = KL÷r（r = √(I÷A)）。欧拉公式仅适用于细长杆：σcr 超过比例极限约 200 MPa 时页面会警告公式不适用。已知答案：钢 E = 206 GPa、矩形 b = 50 mm、h = 100 mm（弱轴 I = 1041666.6667 mm⁴）、L = 3000 mm、两端铰支 K = 1.0 → Pcr ≈ 235.317 kN、σcr ≈ 47.0634 MPa。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">截面来源 <select id="gk-buck-mode" aria-label="截面来源，矩形截面算弱轴惯性矩或手填惯性矩与面积" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="rect" selected>矩形截面（弱轴）</option><option value="manual">手填 I 与 A</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">弹性模量 E（GPa） <input id="gk-buck-e" type="number" value="206" min="0" step="any" aria-label="弹性模量 E，单位吉帕，钢约 206" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">截面宽 b（mm） <input id="gk-buck-b" type="number" value="50" min="0" step="any" aria-label="矩形截面宽度 b，单位毫米，手填 I 时忽略此框" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">截面高 h（mm） <input id="gk-buck-h" type="number" value="100" min="0" step="any" aria-label="矩形截面高度 h，单位毫米，手填 I 时忽略此框" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">惯性矩 I（mm⁴） <input id="gk-buck-i" type="number" value="1041666.6667" min="0" step="any" aria-label="手填惯性矩 I，单位四次方毫米，矩形截面时忽略此框" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">截面积 A（mm²） <input id="gk-buck-a" type="number" value="5000" min="0" step="any" aria-label="手填截面积 A，单位平方毫米，矩形截面时忽略此框" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">杆长 L（mm） <input id="gk-buck-l" type="number" value="3000" min="0" step="any" aria-label="压杆长度 L，单位毫米" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">端部约束 <select id="gk-buck-k-preset" aria-label="端部约束预设，决定长度系数 K" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="pin-pin" selected>两端铰支 K=1.0</option><option value="fixed-free">一端固定一端自由 K=2.0</option><option value="fixed-fixed">两端固定 K=0.5</option><option value="fixed-pin">一端固定一端铰支 K=0.7</option><option value="custom">自定义手填 K</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">长度系数 K <input id="gk-buck-k" type="number" value="1" min="0" step="any" aria-label="长度系数 K，无量纲" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="gk-buck-run" style="min-height:48px">算屈曲临界力</button><button class="btn gx-btn" id="gk-buck-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="gk-buck-status" class="gx-note" aria-live="polite">尚未计算。默认已填钢 E = 206 GPa、矩形 50×100 mm、L = 3000 mm、两端铰支，应得 Pcr ≈ 235.317 kN、σcr ≈ 47.0634 MPa；改动输入即自动重算。</div>'
+'<div id="gk-buck-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">临界力、临界应力与长细比会出现在这里</div>'
+'<h3 style="margin-top:22px">安全系数与许用应力</h3>'
+'<p class="gx-note" style="margin-top:0">许用应力 [σ] = 强度基准÷安全系数 n，基准可选屈服强度 σs 或抗拉强度 σb（单位 MPa），校核实际应力是否 ≤ [σ]，并给出利用率 = 实际应力÷[σ]×100%。已知答案：Q235 钢 σs = 235 MPa、n = 1.5 → [σ] ≈ 156.6667 MPa；实际应力 120 MPa → 利用率 ≈ 76.5957%，通过。n 小于 1 时许用应力会超过强度基准，页面会警告；实际工程的安全系数须按相应规范取值，本项只做算术校核。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">强度基准 <select id="gk-safe-basis" aria-label="强度基准，屈服强度或抗拉强度" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="yield" selected>屈服强度 σs</option><option value="ultimate">抗拉强度 σb</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">强度值（MPa） <input id="gk-safe-strength" type="number" value="235" min="0" step="any" aria-label="强度基准值，单位兆帕，如 Q235 屈服强度 235" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">安全系数 n <input id="gk-safe-n" type="number" value="1.5" min="0" step="any" aria-label="安全系数 n，无量纲，如 1.5" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">实际应力（MPa） <input id="gk-safe-actual" type="number" value="120" min="0" step="any" aria-label="实际工作应力，单位兆帕" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="gk-safe-run" style="min-height:48px">算许用应力校核</button><button class="btn gx-btn" id="gk-safe-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="gk-safe-status" class="gx-note" aria-live="polite">尚未计算。默认已填屈服基准 σs = 235 MPa、n = 1.5、实际应力 120 MPa，应得 [σ] ≈ 156.6667 MPa、利用率 ≈ 76.5957% 通过；改动输入即自动重算。</div>'
+'<div id="gk-safe-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">许用应力、利用率与校核结论会出现在这里</div>'
+'</div>'
+'<div class="panel" id="hl-panel"><h3>地基与土工</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">一维固结度与沉降时间、Rankine 主动/被动土压力、Darcy 渗透与临界水力梯度、条形基础极限承载力（Terzaghi）、固结沉降量（e-log p）。五项都按公开土力学公式计算，公式、单位与边界写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学估算，实际工程须结合勘察资料并按规范校核。</p>'
+'<h3 style="margin-top:6px">一维固结度与沉降时间</h3>'
+'<p class="gx-note" style="margin-top:0">时间因数 Tv = cv·t÷H²（cv 填 m²/年、t 填年或天，1 年按 365 天换算、H 为排水距离 m：单面排水 H = 层厚，双面排水 H = 层厚÷2，所以双面排水比单面快约 4 倍）。平均固结度用近似式：Tv &lt; 0.2827（U 约小于 60%）时 U ≈ √(4Tv÷π)，否则 U ≈ 1 − (8÷π²)exp(−π²Tv÷4)，两段在分界附近有约 0.35 个百分点的近似差。反算达到目标 U 所需时间用对应段的反函数，如 U = 90% 时 Tv ≈ 0.848。已知答案：cv = 2 m²/年、双面排水层厚 4 m（H = 2 m）、t = 1 年 → Tv = 0.5、U ≈ 76.40%；达到 U = 90% 需 t ≈ 1.696 年。目标 U 须在 0~100 之间（不含两端）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">固结系数 cv（m²/年） <input id="hl-cons-cv" type="number" value="2" min="0" step="any" aria-label="固结系数 cv，单位平方米每年，如 2" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">排水方式 <select id="hl-cons-drain" aria-label="排水方式，单面排水排水距离等于层厚，双面排水等于层厚一半" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="single">单面排水 H=层厚</option><option value="double" selected>双面排水 H=层厚÷2</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">土层厚度（m） <input id="hl-cons-thick" type="number" value="4" min="0" step="any" aria-label="压缩土层厚度，单位米，如 4" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">已历时间 t <input id="hl-cons-time" type="number" value="1" min="0" step="any" aria-label="已历固结时间，单位按右侧下拉选年或天" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">时间单位 <select id="hl-cons-time-unit" aria-label="已历时间的单位，年或天，1 年按 365 天换算" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="year" selected>年</option><option value="day">天</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">目标固结度 U（%） <input id="hl-cons-target" type="number" value="90" min="0" max="100" step="any" aria-label="目标平均固结度，百分数，如 90 表示百分之九十" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="hl-cons-run" style="min-height:48px">算固结度</button><button class="btn gx-btn" id="hl-cons-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="hl-cons-status" class="gx-note" aria-live="polite">尚未计算。默认已填 cv = 2 m²/年、双面排水层厚 4 m、t = 1 年、目标 U = 90%，应得 Tv = 0.5、U ≈ 76.40%、达到 90% 需约 1.696 年；改动输入即自动重算。</div>'
+'<div id="hl-cons-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">时间因数、固结度与达到目标所需时间会出现在这里</div>'
+'<h3 style="margin-top:22px">Rankine 主动/被动土压力</h3>'
+'<p class="gx-note" style="margin-top:0">竖直墙背、水平填土面、无墙摩擦时：主动系数 Ka = tan²(45° − φ÷2)，被动系数 Kp = tan²(45° + φ÷2)（Ka×Kp = 1）。γ 填 kN/m³、H 填 m、φ 填度（0~45）、c 填 kPa（砂土填 0）。主动压力强度 σa = γzKa − 2c√Ka，临界深度 z0 = 2c÷(γ√Ka)（z0 以上为张拉区，工程上按开裂不计），主动总推力 Pa = ½γH²Ka − 2cH√Ka + 2c²÷γ（c = 0 时 Pa = ½γH²Ka，合力作用点在墙底以上 H÷3）；被动总抗力 Pp = ½γH²Kp + 2cH√Kp。已知答案：φ = 30° → Ka = 1/3 ≈ 0.3333、Kp = 3；γ = 18 kN/m³、H = 5 m、c = 0 → Pa = 75 kN/m、Pp = 675 kN/m。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">土重度 γ（kN/m³） <input id="hl-earth-gamma" type="number" value="18" min="0" step="any" aria-label="土重度，单位千牛每立方米，如 18" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">挡土高度 H（m） <input id="hl-earth-h" type="number" value="5" min="0" step="any" aria-label="挡土墙高度，单位米，如 5" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">内摩擦角 φ（°） <input id="hl-earth-phi" type="number" value="30" min="0" max="45" step="any" aria-label="内摩擦角，单位度，0 到 45 之间，如 30" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">黏聚力 c（kPa） <input id="hl-earth-c" type="number" value="0" min="0" step="any" aria-label="黏聚力，单位千帕，砂土填 0，黏土如 10" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="hl-earth-run" style="min-height:48px">算土压力</button><button class="btn gx-btn" id="hl-earth-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="hl-earth-status" class="gx-note" aria-live="polite">尚未计算。默认已填 γ = 18 kN/m³、H = 5 m、φ = 30°、c = 0，应得 Ka ≈ 0.3333、Kp = 3、Pa = 75 kN/m；改动输入即自动重算。</div>'
+'<div id="hl-earth-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">土压力系数、临界深度与总推力会出现在这里</div>'
+'<h3 style="margin-top:22px">Darcy 渗透与临界水力梯度</h3>'
+'<p class="gx-note" style="margin-top:0">渗流速度 v = k·i，流量 Q = v·A（k 可选单位 cm/s 或 m/day，1 cm/s = 864 m/day；i 为水力梯度 = 水头差÷渗径长度，无量纲；A 填 m²）。临界梯度 icr = (Gs − 1)÷(1 + e)（Gs 土粒比重，常见约 2.65；e 孔隙比），抗管涌安全系数 = icr÷i：i ≥ icr 时管涌/流土报警，安全系数小于 1.5 时裕度偏低警告。已知答案：k = 0.0001 cm/s = 0.0864 m/day、i = 0.5 → v = 0.0432 m/day；Gs = 2.65、e = 0.65 → icr = 1.0，安全系数 = 2.0。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">渗透系数 k <input id="hl-seep-k" type="number" value="0.0001" min="0" step="any" aria-label="渗透系数 k，单位按右侧下拉选厘米每秒或米每天，如 0.0001 厘米每秒" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">k 单位 <select id="hl-seep-k-unit" aria-label="渗透系数单位，厘米每秒或米每天" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="cms" selected>cm/s</option><option value="mday">m/day</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">水力梯度 i <input id="hl-seep-i" type="number" value="0.5" min="0" step="any" aria-label="水力梯度，无量纲，水头差除以渗径长度，如 0.5" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">过水断面 A（m²） <input id="hl-seep-a" type="number" value="10" min="0" step="any" aria-label="过水断面面积，单位平方米，如 10" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">土粒比重 Gs <input id="hl-seep-gs" type="number" value="2.65" min="0" step="any" aria-label="土粒比重，常见约 2.65" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">孔隙比 e <input id="hl-seep-e" type="number" value="0.65" min="0" step="any" aria-label="孔隙比，无量纲，如 0.65，注意不是孔隙率" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="hl-seep-run" style="min-height:48px">算渗透与临界梯度</button><button class="btn gx-btn" id="hl-seep-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="hl-seep-status" class="gx-note" aria-live="polite">尚未计算。默认已填 k = 0.0001 cm/s、i = 0.5、A = 10 m²、Gs = 2.65、e = 0.65，应得 v = 0.0432 m/day、icr = 1.0、安全系数 2.0；改动输入即自动重算。</div>'
+'<div id="hl-seep-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">渗流速度、流量与临界梯度会出现在这里</div>'
+'<h3 style="margin-top:22px">条形基础极限承载力（Terzaghi）</h3>'
+'<p class="gx-note" style="margin-top:0">qu = cNc + qNq + 0.5γBNγ，其中 q = γDf（c 填 kPa、φ 填度 0~45、γ 填 kN/m³、Df 基础埋深 m 可填 0、B 基础宽度 m）。承载力系数：Nq = e^(πtanφ)·tan²(45° + φ÷2)、Nc = (Nq − 1)cotφ（Prandtl/Reissner 式；φ = 0 时取 Nc = 5.14、Nq = 1、Nγ = 0），Nγ 用 Vesic 式 2(Nq − 1)tanφ——各家 Nγ 公式差异较大，本项注明选用 Vesic 口径。容许承载力 qa = qu÷FS（FS 常用约 2.5~3）。已知答案：φ = 30° → Nq ≈ 18.4011、Nc ≈ 30.1396、Nγ ≈ 20.0931；c = 10 kPa、γ = 18 kN/m³、Df = 1.5 m（q = 27 kPa）、B = 2 m → qu ≈ 1159.90 kPa，FS = 3 时 qa ≈ 386.63 kPa。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">黏聚力 c（kPa） <input id="hl-bear-c" type="number" value="10" min="0" step="any" aria-label="黏聚力，单位千帕，砂土填 0，如 10" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">内摩擦角 φ（°） <input id="hl-bear-phi" type="number" value="30" min="0" max="45" step="any" aria-label="内摩擦角，单位度，0 到 45 之间，如 30" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">土重度 γ（kN/m³） <input id="hl-bear-gamma" type="number" value="18" min="0" step="any" aria-label="土重度，单位千牛每立方米，如 18" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">埋深 Df（m） <input id="hl-bear-df" type="number" value="1.5" min="0" step="any" aria-label="基础埋深，单位米，地表基础填 0，如 1.5" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">基础宽度 B（m） <input id="hl-bear-b" type="number" value="2" min="0" step="any" aria-label="条形基础宽度，单位米，如 2" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">安全系数 FS <input id="hl-bear-fs" type="number" value="3" min="0" step="any" aria-label="安全系数，无量纲，承载力常用约 2.5 到 3，如 3" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="hl-bear-run" style="min-height:48px">算承载力</button><button class="btn gx-btn" id="hl-bear-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="hl-bear-status" class="gx-note" aria-live="polite">尚未计算。默认已填 c = 10 kPa、φ = 30°、γ = 18 kN/m³、Df = 1.5 m、B = 2 m、FS = 3，应得 qu ≈ 1159.90 kPa、qa ≈ 386.63 kPa；改动输入即自动重算。</div>'
+'<div id="hl-bear-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">承载力系数、极限与容许承载力会出现在这里</div>'
+'<h3 style="margin-top:22px">固结沉降量（e-log p）</h3>'
+'<p class="gx-note" style="margin-top:0">正常固结：s = H0÷(1 + e0)·Cc·log10((σ′0 + Δσ)÷σ′0)。超固结：σ′0 + Δσ ≤ σ′p（先期固结压力）时全程按回弹指数 Cs 计算；跨越 σ′p 时分段相加 s = H0÷(1 + e0)·[Cs·log10(σ′p÷σ′0) + Cc·log10((σ′0 + Δσ)÷σ′p)]，并给出超固结比 OCR = σ′p÷σ′0。压缩模量法备选：s = Δσ·H÷Es（Δσ 填 kPa、H 填 m、Es 填 MPa）。H0 填 m、e0/Cc/Cs 无量纲、应力填 kPa；当前方法用不到的输入框会被忽略。已知答案：H0 = 4 m、e0 = 0.9、Cc = 0.36、σ′0 = 80 kPa、Δσ = 40 kPa → s ≈ 133.46 mm；压缩模量法 Δσ = 40 kPa、H = 4 m、Es = 5 MPa → s = 32 mm。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">计算方法 <select id="hl-sett-mode" aria-label="沉降计算方法，正常固结或超固结的 e-log p 法，或压缩模量法" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="nc" selected>正常固结（e-log p）</option><option value="oc">超固结（e-log p）</option><option value="es">压缩模量法</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">土层厚 H0（m） <input id="hl-sett-h0" type="number" value="4" min="0" step="any" aria-label="压缩土层厚度，单位米，如 4" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">初始孔隙比 e0 <input id="hl-sett-e0" type="number" value="0.9" min="0" step="any" aria-label="初始孔隙比，无量纲，如 0.9，压缩模量法时忽略" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">压缩指数 Cc <input id="hl-sett-cc" type="number" value="0.36" min="0" step="any" aria-label="压缩指数，无量纲，如 0.36，压缩模量法时忽略" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">回弹指数 Cs <input id="hl-sett-cs" type="number" value="0.04" min="0" step="any" aria-label="回弹指数，无量纲，如 0.04，仅超固结时使用" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">现有有效应力 σ′0（kPa） <input id="hl-sett-sigma0" type="number" value="80" min="0" step="any" aria-label="土层中点现有自重有效应力，单位千帕，如 80，压缩模量法时忽略" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">附加应力 Δσ（kPa） <input id="hl-sett-dsigma" type="number" value="40" min="0" step="any" aria-label="附加应力增量，单位千帕，如 40" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">先期固结压力 σ′p（kPa） <input id="hl-sett-sigmap" type="number" value="120" min="0" step="any" aria-label="先期固结压力，单位千帕，如 120，仅超固结时使用" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">压缩模量 Es（MPa） <input id="hl-sett-es" type="number" value="5" min="0" step="any" aria-label="压缩模量，单位兆帕，如 5，仅压缩模量法时使用" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="hl-sett-run" style="min-height:48px">算沉降量</button><button class="btn gx-btn" id="hl-sett-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="hl-sett-status" class="gx-note" aria-live="polite">尚未计算。默认已填正常固结、H0 = 4 m、e0 = 0.9、Cc = 0.36、σ′0 = 80 kPa、Δσ = 40 kPa，应得 s ≈ 133.46 mm；改动输入即自动重算。</div>'
+'<div id="hl-sett-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">沉降量与计算分支会出现在这里</div>'
+'</div>'
+'<div class="panel" id="im-panel"><h3>环境与碳排</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">碳排放量估算、室内 CO2 稳态浓度、噪声叠加与距离衰减、空气质量分指数 IAQI（HJ 633）、水体 BOD 衰减与溶解氧亏缺（Streeter-Phelps）。五项都按公开公式与标准断点计算，公式、单位与口径写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学估算，正式核算、环评与设计须按适用标准校核。</p>'
+'<h3 style="margin-top:6px">碳排放量估算</h3>'
+'<p class="gx-note" style="margin-top:0">排放量 = 活动量 × 排放因子。预设因子只是示例口径，切换预设会自动填入因子框，因子框可手工改、计算以因子框为准：电网电 0.5703 kgCO2/kWh 为示例因子（各地各年不同，须按当地当年公布值替换）、汽油 2.31 kg/L、柴油 2.68 kg/L、天然气 2.16 kg/m³（油/气为燃烧直接排放量级，不含上游全生命周期）。等效树木按 21 kgCO2/棵·年示例口径换算，仅作量级参考。已知答案：用电 1000 kWh × 0.5703 = 570.3 kg CO2e（约 0.5703 t，等效约 27.16 棵树年吸收）。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">排放源预设 <select id="im-carbon-preset" aria-label="排放源预设，切换后示例因子自动填入因子框，因子框可手工改" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="grid" selected>电网电（示例因子）</option><option value="gasoline">汽油（燃烧示例）</option><option value="diesel">柴油（燃烧示例）</option><option value="gas">天然气（燃烧示例）</option><option value="custom">自定义因子</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">活动量 <input id="im-carbon-activity" type="number" value="1000" min="0" step="any" aria-label="活动量，电填千瓦时，油填升，天然气填立方米，如 1000" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">排放因子（kgCO2e/活动单位） <input id="im-carbon-factor" type="number" value="0.5703" min="0" step="any" aria-label="排放因子，单位千克二氧化碳当量每活动单位，如电网电示例因子 0.5703，可手工改" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="im-carbon-run" style="min-height:48px">算碳排放</button><button class="btn gx-btn" id="im-carbon-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="im-carbon-status" class="gx-note" aria-live="polite">尚未计算。默认已填电网电预设、活动量 1000 kWh、因子 0.5703，应得 570.3 kg CO2e；改动输入即自动重算。</div>'
+'<div id="im-carbon-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">碳排放量（kg 与 t CO2e）与等效树木会出现在这里</div>'
+'<h3 style="margin-top:22px">室内 CO2 稳态浓度</h3>'
+'<p class="gx-note" style="margin-top:0">充分混合、稳态质量守恒：C = C_out + G÷Q（C_out 填 ppm；G 为 CO2 产生量 L/s，可按人数 × 每人产生量估算，每人默认 0.005 L/s 为静坐轻活动量级示例、可改，也可切换为直接填 G；Q 为新风量 L/s，增量 ppm = G÷Q×10^6）。超过 1000 ppm 会提示加强通风（1000 ppm 为常用通风参考阈值，非健康限值保证）。反算达到目标浓度所需新风 Q = G×10^6÷(目标 − C_out)，目标不高于室外浓度时靠通风无法达到。已知答案：C_out = 420 ppm、10 人、Q = 100 L/s → G = 0.05 L/s，增量 500 ppm，C = 920 ppm；目标 800 ppm 需 Q ≈ 131.58 L/s。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">室外浓度 C_out（ppm） <input id="im-co2-cout" type="number" value="420" min="0" step="any" aria-label="室外二氧化碳浓度，单位 ppm，如 420" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">产生量口径 <select id="im-co2-mode" aria-label="二氧化碳产生量口径，按人数估算或直接填产生量" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="people" selected>按人数估算</option><option value="direct">直接填 G</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">人数 <input id="im-co2-people" type="number" value="10" min="0" step="any" aria-label="室内人数，如 10，直接填 G 时忽略" class="gx-input" style="width:100px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">每人产生量（L/s·人） <input id="im-co2-per" type="number" value="0.005" min="0" step="any" aria-label="每人二氧化碳产生量，单位升每秒每人，静坐轻活动量级示例约 0.005" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">产生量 G（L/s） <input id="im-co2-g" type="number" value="0.05" min="0" step="any" aria-label="二氧化碳产生量 G，单位升每秒，如 0.05，按人数估算时忽略" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">新风量 Q（L/s） <input id="im-co2-q" type="number" value="100" min="0" step="any" aria-label="新风量 Q，单位升每秒，如 100" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">目标浓度（ppm） <input id="im-co2-target" type="number" value="800" min="0" step="any" aria-label="目标室内二氧化碳浓度，单位 ppm，如 800" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="im-co2-run" style="min-height:48px">算 CO2 浓度</button><button class="btn gx-btn" id="im-co2-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="im-co2-status" class="gx-note" aria-live="polite">尚未计算。默认已填室外 420 ppm、10 人、Q = 100 L/s、目标 800 ppm，应得 C = 920 ppm、达标需 Q ≈ 131.58 L/s；改动输入即自动重算。</div>'
+'<div id="im-co2-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">室内稳态浓度、通风提示与达标所需新风量会出现在这里</div>'
+'<h3 style="margin-top:22px">噪声叠加与距离衰减</h3>'
+'<p class="gx-note" style="margin-top:0">多个声源按能量叠加 L = 10log10(Σ10^(Li÷10))（不是算术相加：两个等强声源只比单个高约 3.01 dB），声源列表用逗号分隔填 dB。点声源自由场距离衰减 L2 = L1 − 20log10(r2÷r1)（距离翻倍约降 6.02 dB；近场、反射面、指向性与空气吸收未计，目标距离小于参考距离时会警告）。已知答案：80 + 80 合成 83.01 dB；80 dB 从 1 m 传到 10 m 衰减为 60 dB；70、75、80 三源合成约 81.51 dB。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">声源声级列表（dB，逗号分隔） <input id="im-noise-list" type="text" value="80,80" aria-label="声源声级列表，单位分贝，多个用逗号分隔，如 80,80 或 70,75,80" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">参考点声级 L1（dB） <input id="im-noise-l1" type="number" value="80" step="any" aria-label="参考点声级 L1，单位分贝，如 80" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">参考距离 r1（m） <input id="im-noise-r1" type="number" value="1" min="0" step="any" aria-label="参考距离 r1，单位米，如 1" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">目标距离 r2（m） <input id="im-noise-r2" type="number" value="10" min="0" step="any" aria-label="目标距离 r2，单位米，如 10" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="im-noise-run" style="min-height:48px">算噪声叠加与衰减</button><button class="btn gx-btn" id="im-noise-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="im-noise-status" class="gx-note" aria-live="polite">尚未计算。默认已填声源 80,80、L1 = 80 dB、1 m → 10 m，应得合成 83.01 dB、衰减后 60 dB；改动输入即自动重算。</div>'
+'<div id="im-noise-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">合成声级与距离衰减结果会出现在这里</div>'
+'<h3 style="margin-top:22px">空气质量分指数 IAQI（HJ 633）</h3>'
+'<p class="gx-note" style="margin-top:0">中国 HJ 633 分段线性插值，断点表为公开标准值：PM2.5（24 小时）浓度断点 0/35/75/115/150/250/350/500 µg/m³ 对应 IAQI 0/50/100/150/200/300/400/500；PM10（24 小时）0/50/150/250/350/420/500/600；SO2（24 小时）0/50/150/475/800/1600/2100/2620；NO2（24 小时）0/40/80/180/280/565/750/940；O3（1 小时）0/160/200/300/400/800/1000/1200（以上均 µg/m³）；CO（24 小时）0/2/4/14/24/36/48/60 mg/m³。浓度超最高断点时 IAQI 封顶 500 并标注；单项 IAQI 超过 50 时提示首要污染物判定口径（须与其余污染物比较）。已知答案：PM2.5 35 → 50、75 → 100、115 → 150、150 → 200；PM10 150 → 100。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">污染物 <select id="im-iaqi-pollutant" aria-label="污染物，含平均时间，O3 为 1 小时平均，其余为 24 小时平均" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="pm25" selected>PM2.5（24 小时平均）</option><option value="pm10">PM10（24 小时平均）</option><option value="so2">SO2（24 小时平均）</option><option value="no2">NO2（24 小时平均）</option><option value="o3">O3（1 小时平均）</option><option value="co">CO（24 小时平均）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">浓度 <input id="im-iaqi-conc" type="number" value="75" min="0" step="any" aria-label="污染物浓度，颗粒物和 SO2 NO2 O3 填微克每立方米，CO 填毫克每立方米，如 PM2.5 填 75" class="gx-input" style="width:120px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="im-iaqi-run" style="min-height:48px">算 IAQI</button><button class="btn gx-btn" id="im-iaqi-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="im-iaqi-status" class="gx-note" aria-live="polite">尚未计算。默认已填 PM2.5（24 小时）75 µg/m³，应得 IAQI = 100、二级（良）；改动输入即自动重算。</div>'
+'<div id="im-iaqi-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">IAQI、等级与首要污染物提示会出现在这里</div>'
+'<h3 style="margin-top:22px">水体 BOD 衰减与溶解氧亏缺（Streeter-Phelps）</h3>'
+'<p class="gx-note" style="margin-top:0">简化模型：BOD L(t) = L0·e^(−kd·t)；氧亏缺 D(t) = kd·L0÷(ka−kd)·(e^(−kd·t) − e^(−ka·t)) + D0·e^(−ka·t)，ka = kd 时自动用极限式 D = (kd·L0·t + D0)e^(−kd·t)；DO = DOsat − D（DOsat 默认 9.1 mg/L 约 20℃ 清水饱和量级，须按水温/盐度/气压修正）。L0、D0、DOsat 填 mg/L，kd、ka 填 /d，t 填 d。临界点时间 tc 用解析式，初始亏缺已最大时临界点在 t = 0 并注明；算得 DO 为负时警告模型失效。已知答案：L0 = 20 mg/L、kd = 0.2/d、t = 5 d → BOD 约 7.3576 mg/L；ka = 0.4/d、D0 = 2 mg/L、DOsat = 9.1 mg/L 时 t = 5 d 亏缺约 4.9216 mg/L、DO 约 4.1784 mg/L，临界点 tc 约 2.9389 d、最小 DO 约 3.5444 mg/L。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">初始 BOD L0（mg/L） <input id="im-bod-l0" type="number" value="20" min="0" step="any" aria-label="初始 BOD L0，单位毫克每升，如 20" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">耗氧系数 kd（/d） <input id="im-bod-kd" type="number" value="0.2" min="0" step="any" aria-label="耗氧系数 kd，单位每天，如 0.2" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">复氧系数 ka（/d） <input id="im-bod-ka" type="number" value="0.4" min="0" step="any" aria-label="复氧系数 ka，单位每天，如 0.4" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">初始亏缺 D0（mg/L） <input id="im-bod-d0" type="number" value="2" min="0" step="any" aria-label="初始氧亏缺 D0，单位毫克每升，如 2" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">饱和溶解氧 DOsat（mg/L） <input id="im-bod-dosat" type="number" value="9.1" min="0" step="any" aria-label="饱和溶解氧，单位毫克每升，默认 9.1 约 20 摄氏度清水量级" class="gx-input" style="width:210px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">时间 t（d） <input id="im-bod-t" type="number" value="5" min="0" step="any" aria-label="时间 t，单位天，如 5" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="im-bod-run" style="min-height:48px">算 BOD 与溶解氧</button><button class="btn gx-btn" id="im-bod-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="im-bod-status" class="gx-note" aria-live="polite">尚未计算。默认已填 L0 = 20 mg/L、kd = 0.2/d、ka = 0.4/d、D0 = 2 mg/L、DOsat = 9.1 mg/L、t = 5 d，应得 BOD 约 7.3576 mg/L、DO 约 4.1784 mg/L；改动输入即自动重算。</div>'
+'<div id="im-bod-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">BOD、氧亏缺、DO 与临界点会出现在这里</div>'
+'</div>'
+'<div class="panel" id="jn-panel"><h3>农业与灌溉</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">作物需水量 ETc、土壤有效水与灌溉定额、滴灌流量与时长、施肥量折纯与实物量、喷灌均匀度 CU 与 DU_lq。五项都按公开公式计算，公式、单位与口径写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学估算，正式灌溉与施肥设计须按当地作物、土壤实测与适用规范校核。</p>'
+'<h3 style="margin-top:6px">作物需水量 ETc = Kc × ET0</h3>'
+'<p class="gx-note" style="margin-top:0">ETc 为作物蒸腾蒸发需水（mm/d），ET0 为参考作物蒸散量（mm/d，由气象数据算得，本项不代替 ET0 计算），Kc 为作物系数（无量纲，随作物、生育期与气候变化）。预设 Kc 只是示例口径（玉米中期 1.20、小麦中期 1.15、番茄中期 1.15、草坪 0.80），切换预设会自动填入 Kc 框，Kc 框可手工改、计算以 Kc 框为准。期间总需水 = ETc × 天数；1 亩 = 666.67 m²，1 mm 水深 × 1 亩 = 0.66667 m³。已知答案：ET0 = 5 mm/d、Kc = 1.2 → ETc = 6 mm/d；10 天总需水 60 mm，折合约 40.0 m³/亩。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">作物预设 <select id="jn-etc-preset" aria-label="作物预设，切换后示例作物系数自动填入 Kc 框，Kc 框可手工改" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="maize" selected>玉米中期（示例 Kc 1.20）</option><option value="wheat">小麦中期（示例 Kc 1.15）</option><option value="tomato">番茄中期（示例 Kc 1.15）</option><option value="lawn">草坪（示例 Kc 0.80）</option><option value="custom">自定义 Kc</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">参考蒸散量 ET0（mm/d） <input id="jn-etc-et0" type="number" value="5" min="0" step="any" aria-label="参考作物蒸散量 ET0，单位毫米每天，如 5" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">作物系数 Kc <input id="jn-etc-kc" type="number" value="1.2" min="0" step="any" aria-label="作物系数 Kc，无量纲，如玉米中期示例 1.2，可手工改" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">天数（d） <input id="jn-etc-days" type="number" value="10" min="0" step="any" aria-label="天数，单位天，如 10，算单日需水填 1" class="gx-input" style="width:110px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="jn-etc-run" style="min-height:48px">算作物需水量</button><button class="btn gx-btn" id="jn-etc-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="jn-etc-status" class="gx-note" aria-live="polite">尚未计算。默认已填 ET0 = 5 mm/d、Kc = 1.2、10 天，应得 ETc = 6 mm/d、总需水 60 mm（约 40.0 m³/亩）；改动输入即自动重算。</div>'
+'<div id="jn-etc-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">ETc、期间总需水与折合立方米每亩会出现在这里</div>'
+'<h3 style="margin-top:22px">土壤有效水与灌溉定额</h3>'
+'<p class="gx-note" style="margin-top:0">总有效水量 TAW = 1000 × (θFC − θWP) × Zr，易利用水量 RAW = p × TAW。θFC 为田间持水量、θWP 为凋萎点含水量，均填体积含水量小数（如 0.32 表示 32%，不要填 32）；Zr 为根系层深度（m）；p 为允许消耗比例（0~1 小数，如 0.5）。当前储水亏缺可直接填 mm，或切换为填当前含水量 θnow 按亏缺 = 1000 × (θFC − θnow) × Zr 算。亏缺 ≥ RAW 视为已达灌溉触发点；建议灌溉定额为补到田间持水量的亏缺量（净定额，未计灌溉水利用系数与降雨）。已知答案：θFC = 0.32、θWP = 0.14、Zr = 0.6 m → TAW = 108 mm；p = 0.5 → RAW = 54 mm；θnow = 0.23 时亏缺恰为 54 mm、已达触发点。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">田间持水量 θFC（小数） <input id="jn-soil-fc" type="number" value="0.32" min="0" max="1" step="any" aria-label="田间持水量，体积含水量小数，如 0.32 表示百分之三十二" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">凋萎点 θWP（小数） <input id="jn-soil-wp" type="number" value="0.14" min="0" max="1" step="any" aria-label="凋萎点含水量，体积含水量小数，如 0.14，必须小于田间持水量" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">根深 Zr（m） <input id="jn-soil-zr" type="number" value="0.6" min="0" step="any" aria-label="根系层深度 Zr，单位米，如 0.6 表示六十厘米" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">消耗比例 p（0~1） <input id="jn-soil-p" type="number" value="0.5" min="0" max="1" step="any" aria-label="允许消耗比例 p，零到一之间的小数，如 0.5" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">亏缺口径 <select id="jn-soil-mode" aria-label="亏缺口径，直接填亏缺或填当前含水量算亏缺" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="theta" selected>填当前含水量算亏缺</option><option value="deficit">直接填亏缺</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">当前含水量 θnow（小数） <input id="jn-soil-now" type="number" value="0.23" min="0" max="1" step="any" aria-label="当前体积含水量小数，如 0.23，直接填亏缺时忽略" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">当前亏缺（mm） <input id="jn-soil-deficit" type="number" value="54" min="0" step="any" aria-label="当前储水亏缺，单位毫米，如 54，填当前含水量时忽略" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="jn-soil-run" style="min-height:48px">算有效水与定额</button><button class="btn gx-btn" id="jn-soil-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="jn-soil-status" class="gx-note" aria-live="polite">尚未计算。默认已填 θFC = 0.32、θWP = 0.14、Zr = 0.6 m、p = 0.5、θnow = 0.23，应得 TAW = 108 mm、RAW = 54 mm、亏缺 54 mm 已达触发点；改动输入即自动重算。</div>'
+'<div id="jn-soil-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">TAW、RAW、亏缺、触发判断与建议定额会出现在这里</div>'
+'<h3 style="margin-top:22px">滴灌流量与时长</h3>'
+'<p class="gx-note" style="margin-top:0">单滴头控制面积 = 滴头间距 Se × 行距 Sr；灌水强度 I = q ÷ (Se × Sr)，q 为滴头流量（L/h），因 1 L/m² = 1 mm，I 的单位为 mm/h；灌到目标深度 d（mm）所需时长 t = d ÷ I（h）。每亩滴头数 = 666.67 ÷ (Se × Sr)，每亩总流量 = 每亩滴头数 × q。间距与行距均填 m（如 0.3 表示 30 cm）。已知答案：q = 2 L/h、Se = 0.3 m、Sr = 1.0 m → I ≈ 6.6667 mm/h；d = 20 mm → t = 3 h；每亩约 2222 个滴头、总流量约 4444 L/h。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">滴头流量 q（L/h） <input id="jn-drip-q" type="number" value="2" min="0" step="any" aria-label="滴头流量 q，单位升每小时，如 2" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">滴头间距 Se（m） <input id="jn-drip-se" type="number" value="0.3" min="0" step="any" aria-label="滴头间距 Se，单位米，如 0.3 表示三十厘米" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">行距 Sr（m） <input id="jn-drip-sr" type="number" value="1" min="0" step="any" aria-label="行距 Sr，单位米，如 1" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">目标灌水深度 d（mm） <input id="jn-drip-d" type="number" value="20" min="0" step="any" aria-label="目标灌水深度 d，单位毫米，如 20" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="jn-drip-run" style="min-height:48px">算滴灌时长</button><button class="btn gx-btn" id="jn-drip-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="jn-drip-status" class="gx-note" aria-live="polite">尚未计算。默认已填 q = 2 L/h、Se = 0.3 m、Sr = 1.0 m、d = 20 mm，应得 I ≈ 6.6667 mm/h、t = 3 h、每亩约 2222 个滴头；改动输入即自动重算。</div>'
+'<div id="jn-drip-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">控制面积、灌水强度、时长与每亩流量会出现在这里</div>'
+'<h3 style="margin-top:22px">施肥量折纯与实物量</h3>'
+'<p class="gx-note" style="margin-top:0">实物肥料量 = 目标养分量 ÷ 养分含量，目标养分量填纯养分口径（kg/亩，如纯氮 10 kg/亩），含量填百分数（如尿素含 N 46% 填 46，不要填 0.46）。预设含量只是示例口径、以肥料包装标注为准（尿素含 N 46%、磷酸二铵含 N 18% 与 P2O5 46%、氯化钾含 K2O 60%、复合肥 15-15-15），切换预设会自动填入目标养分与含量框，含量框可手工改、计算以含量框为准。选磷酸二铵或复合肥时，附带带入的其它养分按预设示例含量另行算出，施肥计划须计入总量。已知答案：纯氮 10 kg/亩、尿素含 N 46% → 实物尿素约 21.739 kg/亩。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">肥料预设 <select id="jn-fert-preset" aria-label="肥料预设，切换后示例目标养分与含量自动填入，含量框可手工改，以包装标注为准" class="gx-input" style="width:210px;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="urea" selected>尿素（含 N 46% 示例）</option><option value="dap">磷酸二铵（N 18%·P2O5 46% 示例）</option><option value="kcl">氯化钾（含 K2O 60% 示例）</option><option value="compound">复合肥 15-15-15（示例）</option><option value="custom">自定义含量</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">目标养分 <select id="jn-fert-nutrient" aria-label="目标养分，氮磷钾，磷以五氧化二磷计，钾以氧化钾计" class="gx-input" style="width:auto;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="N" selected>氮（N）</option><option value="P2O5">磷（P2O5）</option><option value="K2O">钾（K2O）</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">目标养分量（kg/亩） <input id="jn-fert-target" type="number" value="10" min="0" step="any" aria-label="目标纯养分量，单位千克每亩，如纯氮 10" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">养分含量（%） <input id="jn-fert-content" type="number" value="46" min="0" max="100" step="any" aria-label="肥料养分含量百分数，如尿素含氮百分之四十六填 46，以包装标注为准" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">面积（亩） <input id="jn-fert-area" type="number" value="10" min="0" step="any" aria-label="施肥面积，单位亩，如 10，算每亩量填 1" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="jn-fert-run" style="min-height:48px">算实物肥料量</button><button class="btn gx-btn" id="jn-fert-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="jn-fert-status" class="gx-note" aria-live="polite">尚未计算。默认已填尿素、纯氮 10 kg/亩、含量 46%、面积 10 亩，应得实物尿素约 21.739 kg/亩、共约 217.39 kg；改动输入即自动重算。</div>'
+'<div id="jn-fert-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">实物肥料每亩量、总量与附带养分会出现在这里</div>'
+'<h3 style="margin-top:22px">喷灌均匀度 CU 与 DU_lq</h3>'
+'<p class="gx-note" style="margin-top:0">克里斯琴森均匀系数 CU = 100 × (1 − Σ|xi − x̄| ÷ (n·x̄))（%），xi 为各测点水量、x̄ 为均值、n 为测点数；低四分之一均匀度 DU_lq = 最低 25% 测点均值 ÷ 总均值 × 100（%），最低测点个数取 floor(n/4)，测点数 n 小于 4 时无法算 DU_lq 并会提示；变异系数 CV = 总体标准差 ÷ 均值 × 100（%）。测点列表用逗号分隔，须为同一时段、同一量测口径（如接水杯水深 mm），未接到水的测点填 0。已知答案：测点 10,12,14,16 → 均值 13、Σ偏差 8、CU ≈ 84.6154%、DU_lq ≈ 76.9231%。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">测点水量列表（逗号分隔） <input id="jn-cu-list" type="text" value="10,12,14,16" aria-label="各测点水量列表，多个用逗号分隔，如 10,12,14,16，同一量测口径" class="gx-input" style="width:260px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="jn-cu-run" style="min-height:48px">算均匀度</button><button class="btn gx-btn" id="jn-cu-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="jn-cu-status" class="gx-note" aria-live="polite">尚未计算。默认已填测点 10,12,14,16，应得均值 13、CU 约 84.6154%、DU_lq 约 76.9231%；改动输入即自动重算。</div>'
+'<div id="jn-cu-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">均值、最小值、CU、DU_lq 与变异系数会出现在这里</div>'
+'</div>'
+'<div class="panel" id="ko-panel"><h3>食品加工与保鲜</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">巴氏杀菌 F 值、微生物对数减少、牛顿冷却到达时间、含水率干湿基换算、盐水浓度与加盐量。五项都按公开公式计算，公式、单位与口径写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学估算，食品安全须按适用规范实测食品中心（冷点）温度与时间，本面板不代替杀菌工艺验证、微生物检验与保质期试验。</p>'
+'<h3 style="margin-top:6px">巴氏杀菌 F 值（等效分钟）</h3>'
+'<p class="gx-note" style="margin-top:0">致死率 L = 10^((T − Tref) / z)，F = L × t。T 为食品冷点实际温度（°C，须实测中心温度），Tref 为参考温度（°C），z 为使 D 值变化 10 倍所需的温度变化（°C，随微生物与基质变化），t 为在温度 T 下的保持时间（min），F 为折算到 Tref 下的等效分钟数。默认 Tref = 70 °C、z = 7.5 °C 只是示例口径，须与目标微生物及工艺文件一致；升温与降温段须对 L 逐时积分，本项只算恒温保持段。已知答案：T = 77.5 °C、Tref = 70 °C、z = 7.5 °C → L = 10；t = 2 min → F = 20 min。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">冷点温度 T（°C） <input id="ko-past-t" type="number" value="77.5" step="any" aria-label="食品冷点实际温度 T，单位摄氏度，如 77.5，须实测中心温度" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">参考温度 Tref（°C） <input id="ko-past-tref" type="number" value="70" step="any" aria-label="参考温度 Tref，单位摄氏度，如 70，F 值折算到该温度" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">z 值（°C） <input id="ko-past-z" type="number" value="7.5" min="0" step="any" aria-label="z 值，单位摄氏度，如示例 7.5，须按目标微生物取值" class="gx-input" style="width:130px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">保持时间 t（min） <input id="ko-past-time" type="number" value="2" min="0" step="any" aria-label="恒温保持时间 t，单位分钟，如 2" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ko-past-run" style="min-height:48px">算 F 值</button><button class="btn gx-btn" id="ko-past-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ko-past-status" class="gx-note" aria-live="polite">尚未计算。默认已填 T = 77.5 °C、Tref = 70 °C、z = 7.5 °C、t = 2 min，应得 L = 10、F = 20 min；改动输入即自动重算。</div>'
+'<div id="ko-past-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">致死率 L 与 F 值会出现在这里</div>'
+'<h3 style="margin-top:22px">微生物对数减少</h3>'
+'<p class="gx-note" style="margin-top:0">对数减少值 = t / D，残存菌数 N = N0 × 10^(−t/D)。N0 为初始菌数（CFU，可填总数或每克/每毫升，N 与 N0 同口径，如 1000000 表示 10 的 6 次方），D 为该温度下菌数减少 90%（1 个对数）所需时间（min，随微生物、温度与基质变化），t 为冷点达到该温度后的加热时间（min）。N 小于 1 表示期望残存不足 1 个，不等于保证无菌。已知答案：N0 = 1000000、D = 0.5 min、t = 3 min → 6 个对数减少，N = 1。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">初始菌数 N0（CFU） <input id="ko-log-n0" type="number" value="1000000" min="0" step="any" aria-label="初始菌数 N0，单位 CFU，如 1000000，残存菌数与它同口径" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">D 值（min） <input id="ko-log-d" type="number" value="0.5" min="0" step="any" aria-label="D 值，单位分钟，如 0.5，须按目标微生物取值" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">加热时间 t（min） <input id="ko-log-time" type="number" value="3" min="0" step="any" aria-label="加热时间 t，单位分钟，如 3，为冷点保持时间" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ko-log-run" style="min-height:48px">算对数减少</button><button class="btn gx-btn" id="ko-log-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ko-log-status" class="gx-note" aria-live="polite">尚未计算。默认已填 N0 = 1000000、D = 0.5 min、t = 3 min，应得 6 个对数减少、残存 N = 1；改动输入即自动重算。</div>'
+'<div id="ko-log-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">对数减少值、减少百分比与残存菌数会出现在这里</div>'
+'<h3 style="margin-top:22px">牛顿冷却到达时间</h3>'
+'<p class="gx-note" style="margin-top:0">T(t) = Ta + (T0 − Ta) × e^(−k·t)，到达目标温度的时间 t = ln((T0 − Ta) / (T目标 − Ta)) / k。T0 为初温、Ta 为环境或冷却介质温度、T目标 为目标温度（均 °C），k 为冷却系数（/min，由食品尺寸、包装、介质与搅拌决定，须用实测中心温度曲线标定）。目标等于或越过 Ta 时理论上永不到达，会明确报错；加热情形同式。已知答案：T0 = 90 °C、Ta = 4 °C、k = 0.05 /min、目标 21 °C → t = ln(86/17)/0.05 ≈ 32.4227 min。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">初温 T0（°C） <input id="ko-cool-t0" type="number" value="90" step="any" aria-label="食品初温 T0，单位摄氏度，如 90，应为中心温度" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">环境温度 Ta（°C） <input id="ko-cool-ta" type="number" value="4" step="any" aria-label="环境或冷却介质温度 Ta，单位摄氏度，如冷藏 4" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">冷却系数 k（/min） <input id="ko-cool-k" type="number" value="0.05" min="0" step="any" aria-label="冷却系数 k，单位每分钟，如 0.05，须实测标定" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">目标温度（°C） <input id="ko-cool-target" type="number" value="21" step="any" aria-label="目标温度，单位摄氏度，如 21，须位于初温与环境温度之间" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ko-cool-run" style="min-height:48px">算冷却时间</button><button class="btn gx-btn" id="ko-cool-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ko-cool-status" class="gx-note" aria-live="polite">尚未计算。默认已填 T0 = 90 °C、Ta = 4 °C、k = 0.05 /min、目标 21 °C，应得约 32.4227 min；改动输入即自动重算。</div>'
+'<div id="ko-cool-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">到达目标温度的时间、温差减半时间会出现在这里</div>'
+'<h3 style="margin-top:22px">含水率干湿基换算</h3>'
+'<p class="gx-note" style="margin-top:0">湿基含水率 = 水质量 / 湿物料总质量 × 100（%，必小于 100%），干基含水率 = 水质量 / 干物质质量 × 100（%，可超过 100%）。干基 = 湿基 / (100 − 湿基) × 100，湿基 = 干基 / (100 + 干基) × 100。用下拉切换所填口径，再填含水率与湿物料总质量（kg，只看比例填 100）。已知答案：湿基 60% ↔ 干基 150%；100 kg 湿物料含水 60 kg、干物质 40 kg。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">所填口径 <select id="ko-moist-mode" aria-label="所填含水率口径，湿基或干基" class="gx-input" style="width:200px;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="wet" selected>填湿基含水率</option><option value="dry">填干基含水率</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">含水率（%） <input id="ko-moist-value" type="number" value="60" min="0" step="any" aria-label="含水率百分数，口径由左侧下拉决定，如湿基 60 或干基 150" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">湿物料总质量（kg） <input id="ko-moist-mass" type="number" value="100" min="0" step="any" aria-label="湿物料总质量，单位千克，如 100" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ko-moist-run" style="min-height:48px">换算含水率</button><button class="btn gx-btn" id="ko-moist-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ko-moist-status" class="gx-note" aria-live="polite">尚未计算。默认已填湿基 60%、总质量 100 kg，应得干基 150%、水 60 kg、干物质 40 kg；改动输入即自动重算。</div>'
+'<div id="ko-moist-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">湿基、干基含水率与水和干物质质量会出现在这里</div>'
+'<h3 style="margin-top:22px">盐水浓度与加盐量</h3>'
+'<p class="gx-note" style="margin-top:0">浓度 c 为质量分数：盐占盐水总质量的百分数（不是盐占水的百分数）。清水配盐水需盐量 = 水质量 × c / (100 − c)；已有盐水加盐提浓需加盐 x = M × (c目标 − c当前) / (100 − c目标)，M 为现有盐水总质量（kg）。浓度须在 0~100 之间，目标 100% 需无穷多盐会报错；加盐不能降浓，目标低于当前浓度会报错。已知答案：水 10 kg、目标 5% → 盐 = 10 × 5 / 95 ≈ 0.5263 kg，盐水共约 10.5263 kg。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">配盐口径 <select id="ko-brine-mode" aria-label="配盐口径，清水配盐水或已有盐水加盐提浓" class="gx-input" style="width:230px;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box"><option value="fresh" selected>清水配盐水</option><option value="boost">已有盐水加盐提浓</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">水或现有盐水质量（kg） <input id="ko-brine-mass" type="number" value="10" min="0" step="any" aria-label="清水配盐水时填水质量，已有盐水时填盐水总质量，单位千克，如 10" class="gx-input" style="width:220px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">当前浓度（%） <input id="ko-brine-current" type="number" value="2" min="0" max="100" step="any" aria-label="现有盐水当前浓度百分数，如 2，清水配盐水时忽略" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label>'
+'<label style="color:var(--sub);font-size:14px">目标浓度（%） <input id="ko-brine-target" type="number" value="5" min="0" max="100" step="any" aria-label="目标浓度百分数，盐占盐水总质量，如 5" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="ko-brine-run" style="min-height:48px">算加盐量</button><button class="btn gx-btn" id="ko-brine-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="ko-brine-status" class="gx-note" aria-live="polite">尚未计算。默认已填清水 10 kg、目标 5%，应得需盐约 0.5263 kg、盐水共约 10.5263 kg；改动输入即自动重算。</div>'
+'<div id="ko-brine-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">需加盐量、配好后总质量与复核浓度会出现在这里</div>'
+'</div>'
+'<div class="panel" id="lp-panel"><h3>气象与大气</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">露点温度、饱和水汽压与绝对湿度、风寒指数、气压-高度换算、蒲福风级与风压。五项都按公开公式计算，公式、单位与口径写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学估算，气象观测与灾害预警须以气象部门实测与发布为准，本面板不代替仪器观测。</p>'
+'<h3 data-lp="lp1" style="margin-top:6px">1. 露点温度</h3>'
+'<p class="gx-note" style="margin-top:0">Magnus 公式：α = a·T/(b+T) + ln(RH/100)，Td = b·α/(a−α)，a = 17.27、b = 237.7 °C（水面口径）。T 为气温（°C），RH 为相对湿度（%，须大于 0 且不超过 100），Td 为露点温度（°C），空气冷却到 Td 即饱和凝结。已知答案：T = 30 °C、RH = 50% → Td ≈ 18.4229 °C；RH = 100% 时 Td = T。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">气温 T（°C） <input id="lp-dew-t" type="number" value="30" step="any" aria-label="气温 T，单位摄氏度，如 30" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">相对湿度 RH（%） <input id="lp-dew-rh" type="number" value="50" min="0" max="100" step="any" aria-label="相对湿度 RH，百分数，如 50 表示 50%" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="lp-dew-run" style="min-height:48px">算露点</button><button class="btn gx-btn" id="lp-dew-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="lp-dew-status" class="gx-note" aria-live="polite">尚未计算。默认已填 T = 30 °C、RH = 50%，应得露点约 18.4229 °C；改动输入即自动重算。</div>'
+'<div id="lp-dew-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">露点温度与气温露点差会出现在这里</div>'
+'<h3 data-lp="lp2" style="margin-top:22px">2. 饱和水汽压与绝对湿度</h3>'
+'<p class="gx-note" style="margin-top:0">饱和水汽压 es = 6.112·exp(17.67·T/(T+243.5))（hPa，只随气温 T 变化），实际水汽压 e = es·RH/100（hPa），绝对湿度 ρv = 216.7·e/(T+273.15)（g/m³，每立方米空气含水汽克数）。RH 为相对湿度（%，0~100）。已知答案：T = 25 °C → es ≈ 31.6743 hPa；RH = 60% → e ≈ 19.0046 hPa、ρv ≈ 13.8128 g/m³。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">气温 T（°C） <input id="lp-vapor-t" type="number" value="25" step="any" aria-label="气温 T，单位摄氏度，如 25" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">相对湿度 RH（%） <input id="lp-vapor-rh" type="number" value="60" min="0" max="100" step="any" aria-label="相对湿度 RH，百分数，如 60 表示 60%" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="lp-vapor-run" style="min-height:48px">算水汽压</button><button class="btn gx-btn" id="lp-vapor-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="lp-vapor-status" class="gx-note" aria-live="polite">尚未计算。默认已填 T = 25 °C、RH = 60%，应得 es 约 31.6743 hPa、绝对湿度约 13.8128 g/m³；改动输入即自动重算。</div>'
+'<div id="lp-vapor-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">饱和与实际水汽压、绝对湿度会出现在这里</div>'
+'<h3 data-lp="lp3" style="margin-top:22px">3. 风寒指数</h3>'
+'<p class="gx-note" style="margin-top:0">加拿大/美国 NWS 公式：WC = 13.12 + 0.6215·T − 11.37·v^0.16 + 0.3965·T·v^0.16。T 为气温（°C），v 为 10 m 高度风速（km/h，不是 m/s），WC 为风寒温度（°C，裸露皮肤体感）。公式仅适用于 T ≤ 10 °C 且 v ≥ 4.8 km/h，超出范围会明确提示不硬算。已知答案：T = −10 °C、v = 30 km/h → WC ≈ −19.5205 °C。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">气温 T（°C） <input id="lp-chill-t" type="number" value="-10" step="any" aria-label="气温 T，单位摄氏度，如零下 10 填 -10，须不高于 10" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">风速 v（km/h） <input id="lp-chill-v" type="number" value="30" min="0" step="any" aria-label="风速 v，单位千米每小时，如 30，须不低于 4.8" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="lp-chill-run" style="min-height:48px">算风寒</button><button class="btn gx-btn" id="lp-chill-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="lp-chill-status" class="gx-note" aria-live="polite">尚未计算。默认已填 T = −10 °C、v = 30 km/h，应得风寒温度约 −19.5205 °C；改动输入即自动重算。</div>'
+'<div id="lp-chill-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">风寒温度会出现在这里</div>'
+'<h3 data-lp="lp4" style="margin-top:22px">4. 气压-高度换算</h3>'
+'<p class="gx-note" style="margin-top:0">国际标准大气对流层公式：P = P0·(1 − 2.25577×10^-5·h)^5.25588，反解 h = (1 − (P/P0)^(1/5.25588)) / 2.25577×10^-5。用下拉切换方向：由高度求气压时第二框填高度 h（m，−500~11000），由气压求高度时填该高度气压 P（hPa，本站气压）；P0 为海平面气压（hPa，标准值 1013.25，实际须用当日订正值）。已知答案：P0 = 1013.25 hPa、h = 1000 m → P ≈ 898.7456 hPa。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">换算方向 <select id="lp-press-mode" aria-label="换算方向，由高度求气压或由气压求高度" class="gx-input" style="width:200px;max-width:100%;display:inline-block;min-height:48px;box-sizing:border-box;font-size:16px"><option value="alt2press" selected>由高度求气压</option><option value="press2alt">由气压求高度</option></select></label>'
+'<label style="color:var(--sub);font-size:14px">海平面气压 P0（hPa） <input id="lp-press-p0" type="number" value="1013.25" step="any" aria-label="海平面气压 P0，单位百帕，如标准值 1013.25" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">高度 h（m）或气压 P（hPa） <input id="lp-press-x" type="number" value="1000" step="any" aria-label="由高度求气压时填高度米如 1000，由气压求高度时填气压百帕如 898.75" class="gx-input" style="width:220px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="lp-press-run" style="min-height:48px">换算气压高度</button><button class="btn gx-btn" id="lp-press-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="lp-press-status" class="gx-note" aria-live="polite">尚未计算。默认已填由高度求气压、P0 = 1013.25 hPa、h = 1000 m，应得气压约 898.7456 hPa；改动输入即自动重算。</div>'
+'<div id="lp-press-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">换算出的气压或高度会出现在这里</div>'
+'<h3 data-lp="lp5" style="margin-top:22px">5. 蒲福风级与风压</h3>'
+'<p class="gx-note" style="margin-top:0">按 10 m 高度风速 v（m/s，不是 km/h）查蒲福风级：0 级小于 0.3、6 级 10.8~13.8、12 级不小于 32.7 m/s。风压（动压）q = 0.5·ρ·v²（Pa），ρ 为空气密度（kg/m³，海平面标准值 1.225，高原或高温时更小、可改）。已知答案：v = 10.8 m/s 起为 6 级强风；v = 10 m/s、ρ = 1.225 → q = 61.25 Pa。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">风速 v（m/s） <input id="lp-beau-v" type="number" value="10.8" min="0" step="any" aria-label="风速 v，单位米每秒，如 10.8" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">空气密度 ρ（kg/m³） <input id="lp-beau-rho" type="number" value="1.225" min="0" step="any" aria-label="空气密度，单位千克每立方米，海平面标准值 1.225" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="lp-beau-run" style="min-height:48px">查风级风压</button><button class="btn gx-btn" id="lp-beau-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="lp-beau-status" class="gx-note" aria-live="polite">尚未计算。默认已填 v = 10.8 m/s、ρ = 1.225 kg/m³，应得蒲福 6 级强风、风压约 71.442 Pa；改动输入即自动重算。</div>'
+'<div id="lp-beau-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">蒲福等级、名称与风压会出现在这里</div>'
+'</div>'
+'<div class="panel" id="mq-panel"><h3>水利与给排水</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">圆管流量与流速、Hazen-Williams 沿程水头损失、矩形明渠曼宁公式、水泵功率、雷诺数与流态。五项都按公开公式计算，公式、单位与口径写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学与方案估算，正式给排水与水利设计须按现行规范、管材参数与实测工况复核，本面板不代替设计审查。</p>'
+'<h3 data-mq="mq1" style="margin-top:6px">1. 圆管流量与流速</h3>'
+'<p class="gx-note" style="margin-top:0">满管圆管过流断面 A = πD²/4（D 为管内径，输入 mm、内部换算为 m），流量 Q = A·v（v 为断面平均流速，m/s），Q 输出 m³/s、m³/h 与 L/s 三种单位。已知答案：D = 100 mm、v = 1.5 m/s → A ≈ 0.007854 m²、Q ≈ 0.011781 m³/s = 42.4115 m³/h。注意 D 应填内径而非公称直径或外径。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">管内径 D（mm） <input id="mq-pipe-d" type="number" value="100" min="0" step="any" aria-label="管内径 D，单位毫米，如 100，须大于 0" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">平均流速 v（m/s） <input id="mq-pipe-v" type="number" value="1.5" min="0" step="any" aria-label="平均流速 v，单位米每秒，如 1.5，须大于等于 0" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="mq-pipe-run" style="min-height:48px">算圆管流量</button><button class="btn gx-btn" id="mq-pipe-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="mq-pipe-status" class="gx-note" aria-live="polite">尚未计算。默认已填 D = 100 mm、v = 1.5 m/s，应得 A 约 0.007854 m²、Q 约 0.011781 m³/s；改动输入即自动重算。</div>'
+'<div id="mq-pipe-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">过流断面与流量会出现在这里</div>'
+'<h3 data-mq="mq2" style="margin-top:22px">2. Hazen-Williams 沿程水头损失</h3>'
+'<p class="gx-note" style="margin-top:0">沿程水头损失 hf = 10.67·L·Q^1.852/(C^1.852·d^4.87)。L 为管长（m），Q 为流量（输入 L/s、内部换算为 m³/s），d 为管内径（输入 mm、内部换算为 m），C 为 Hazen-Williams 粗糙系数（无量纲，新塑料管约 140~150、普通钢管约 120~130，须按管材与老化程度取），hf 单位 m，另给单位长度损失（m/km）与折合压强 ρghf（kPa，ρ = 1000 kg/m³、g = 9.81 m/s²）。仅适用于水、紊流、常温工况。已知答案：L = 100 m、Q = 10 L/s、d = 100 mm、C = 130 → hf ≈ 1.9017 m。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">管长 L（m） <input id="mq-head-l" type="number" value="100" min="0" step="any" aria-label="管长 L，单位米，如 100，须大于 0" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">流量 Q（L/s） <input id="mq-head-q" type="number" value="10" min="0" step="any" aria-label="流量 Q，单位升每秒，如 10，须大于 0" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">管内径 d（mm） <input id="mq-head-d" type="number" value="100" min="0" step="any" aria-label="管内径 d，单位毫米，如 100，须大于 0" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">粗糙系数 C <input id="mq-head-c" type="number" value="130" min="0" step="any" aria-label="Hazen-Williams 粗糙系数 C，无量纲，如 130，须大于 0" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="mq-head-run" style="min-height:48px">算水头损失</button><button class="btn gx-btn" id="mq-head-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="mq-head-status" class="gx-note" aria-live="polite">尚未计算。默认已填 L = 100 m、Q = 10 L/s、d = 100 mm、C = 130，应得 hf 约 1.9017 m；改动输入即自动重算。</div>'
+'<div id="mq-head-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">沿程水头损失会出现在这里</div>'
+'<h3 data-mq="mq3" style="margin-top:22px">3. 矩形明渠曼宁公式</h3>'
+'<p class="gx-note" style="margin-top:0">矩形断面：过水断面 A = b·y，湿周 P = b + 2y，水力半径 R = A/P，平均流速 V = (1/n)·R^(2/3)·S^(1/2)，流量 Q = A·V。b 为渠宽（m），y 为水深（m），n 为曼宁糙率（无量纲，混凝土衬砌约 0.013、土渠约 0.025，须按渠面材料与维护状况取），S 为底坡（直接填小数，如 0.001 表示 1‰、即每千米落差 1 m，不要填 1）。已知答案：b = 0.5 m、y = 0.3 m、n = 0.013、S = 0.001 → A = 0.15 m²、R ≈ 0.13636 m、V ≈ 0.64445 m/s、Q ≈ 0.096667 m³/s。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">渠宽 b（m） <input id="mq-manning-b" type="number" value="0.5" min="0" step="any" aria-label="渠宽 b，单位米，如 0.5，须大于 0" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">水深 y（m） <input id="mq-manning-y" type="number" value="0.3" min="0" step="any" aria-label="水深 y，单位米，如 0.3，须大于 0" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">糙率 n <input id="mq-manning-n" type="number" value="0.013" min="0" step="any" aria-label="曼宁糙率 n，无量纲，如混凝土衬砌 0.013，须大于 0" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">底坡 S（小数） <input id="mq-manning-s" type="number" value="0.001" min="0" step="any" aria-label="底坡 S，直接填小数，如 0.001 表示千分之一，须大于 0" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="mq-manning-run" style="min-height:48px">算明渠流量</button><button class="btn gx-btn" id="mq-manning-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="mq-manning-status" class="gx-note" aria-live="polite">尚未计算。默认已填 b = 0.5 m、y = 0.3 m、n = 0.013、S = 0.001，应得 V 约 0.64445 m/s、Q 约 0.096667 m³/s；改动输入即自动重算。</div>'
+'<div id="mq-manning-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">明渠流速与流量会出现在这里</div>'
+'<h3 data-mq="mq4" style="margin-top:22px">4. 水泵功率</h3>'
+'<p class="gx-note" style="margin-top:0">水力功率 Ph = ρgQH（Q 输入 m³/h、内部换算为 m³/s；H 为扬程，m；ρ 为液体密度，kg/m³，水约 1000），轴功率 P = Ph/η（η 为泵效率，输入百分数，如 75 表示 75%），输出 kW 与马力（1 hp = 0.7457 kW）。g = 9.81 m/s²。已知答案：Q = 72 m³/h（即 0.02 m³/s）、H = 30 m、η = 75%、ρ = 1000 kg/m³ → Ph = 5.886 kW、轴功率 = 7.848 kW。扬程应含静扬程与管路损失，电机选型还须留裕量。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">流量 Q（m³/h） <input id="mq-pump-q" type="number" value="72" min="0" step="any" aria-label="流量 Q，单位立方米每小时，如 72，须大于 0" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">扬程 H（m） <input id="mq-pump-h" type="number" value="30" min="0" step="any" aria-label="扬程 H，单位米，如 30，须大于 0" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">效率 η（%） <input id="mq-pump-eta" type="number" value="75" min="0" max="100" step="any" aria-label="泵效率，百分数，如 75 表示 75%，须大于 0 且不超过 100" class="gx-input" style="width:140px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">密度 ρ（kg/m³） <input id="mq-pump-rho" type="number" value="1000" min="0" step="any" aria-label="液体密度，单位千克每立方米，水约 1000，须大于 0" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="mq-pump-run" style="min-height:48px">算水泵功率</button><button class="btn gx-btn" id="mq-pump-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="mq-pump-status" class="gx-note" aria-live="polite">尚未计算。默认已填 Q = 72 m³/h、H = 30 m、η = 75%、ρ = 1000 kg/m³，应得水力功率 5.886 kW、轴功率 7.848 kW；改动输入即自动重算。</div>'
+'<div id="mq-pump-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">水力功率与轴功率会出现在这里</div>'
+'<h3 data-mq="mq5" style="margin-top:22px">5. 雷诺数与流态</h3>'
+'<p class="gx-note" style="margin-top:0">圆管雷诺数 Re = vD/ν。v 为平均流速（m/s），D 为管内径（输入 mm、内部换算为 m），ν 为运动黏度（输入 ×10⁻⁶ m²/s 的数值，如 20 °C 水约 1.004 就填 1.004）。判别：Re 小于 2300 为层流，2300~4000 为过渡区，大于 4000 为紊流。已知答案：v = 1.5 m/s、D = 100 mm、ν = 1.004×10⁻⁶ m²/s → Re ≈ 149402，为紊流。水温越低黏度越大，ν 须按实际水温取。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">平均流速 v（m/s） <input id="mq-reynolds-v" type="number" value="1.5" min="0" step="any" aria-label="平均流速 v，单位米每秒，如 1.5，须大于等于 0" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">管内径 D（mm） <input id="mq-reynolds-d" type="number" value="100" min="0" step="any" aria-label="管内径 D，单位毫米，如 100，须大于 0" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">运动黏度 ν（×10⁻⁶ m²/s） <input id="mq-reynolds-nu" type="number" value="1.004" min="0" step="any" aria-label="运动黏度，填乘十的负六次方平方米每秒的数值，20 摄氏度水约 1.004，须大于 0" class="gx-input" style="width:220px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="mq-reynolds-run" style="min-height:48px">判雷诺流态</button><button class="btn gx-btn" id="mq-reynolds-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="mq-reynolds-status" class="gx-note" aria-live="polite">尚未计算。默认已填 v = 1.5 m/s、D = 100 mm、ν = 1.004×10⁻⁶ m²/s，应得 Re 约 149402、紊流；改动输入即自动重算。</div>'
+'<div id="mq-reynolds-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">雷诺数与流态判别会出现在这里</div>'
+'</div>'
+'<div class="panel" id="nr-panel"><h3>船舶与航海</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">排水型船体速度、排水量估算、初稳性高 GM 与横摇周期、每厘米吃水吨数 TPC 与吃水变化、航程时间与燃油及 CO₂ 排放。五项都按公开公式计算，公式、单位与口径写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学与方案估算，不代替船舶设计、稳性校核与航行计划，正式设计与营运须按船级社规范、静水力曲线与实船资料复核。</p>'
+'<h3 data-nr="nr1" style="margin-top:6px">1. 船体速度（排水型）</h3>'
+'<p class="gx-note" style="margin-top:0">经验公式 v（kn）= 1.34 × √(Lwl 英尺)，Lwl 为水线长，输入 m、内部按 1 m = 3.28084 ft 换算，另给 km/h（1 kn = 1.852 km/h）。这是排水型船体兴波阻力陡增的经验界限，不是最高航速保证；滑行艇、水翼艇等不适用，细长船体也可超过。已知答案：Lwl = 10 m（32.8084 ft）→ v ≈ 7.68 kn ≈ 14.22 km/h。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">水线长 Lwl（m） <input id="nr-speed-lwl" type="number" value="10" min="0" step="any" aria-label="水线长 Lwl，单位米，如 10，须大于 0" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="nr-speed-run" style="min-height:48px">算船体速度</button><button class="btn gx-btn" id="nr-speed-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="nr-speed-status" class="gx-note" aria-live="polite">尚未计算。默认已填 Lwl = 10 m，应得 v 约 7.68 kn、约 14.22 km/h；改动输入即自动重算。</div>'
+'<div id="nr-speed-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">船体速度会出现在这里</div>'
+'<h3 data-nr="nr2" style="margin-top:22px">2. 排水量估算</h3>'
+'<p class="gx-note" style="margin-top:0">排水体积 ∇ = L × B × d × Cb，排水量 Δ = ∇ × ρ。L 为船长（m）、B 为船宽（m）、d 为吃水（m），三者应取同一吃水状态的水线尺度；Cb 为方形系数（0~1，须大于 0 且不超过 1，肥大船型较大、细瘦船型较小）；ρ 为水密度（t/m³，海水默认 1.025、淡水 1.000，可改）。已知答案：L = 100 m、B = 20 m、d = 8 m、Cb = 0.70、ρ = 1.025 t/m³ → ∇ = 11200 m³、Δ = 11480 t。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">船长 L（m） <input id="nr-disp-l" type="number" value="100" min="0" step="any" aria-label="船长 L，单位米，如 100，须大于 0" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">船宽 B（m） <input id="nr-disp-b" type="number" value="20" min="0" step="any" aria-label="船宽 B，单位米，如 20，须大于 0" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">吃水 d（m） <input id="nr-disp-d" type="number" value="8" min="0" step="any" aria-label="吃水 d，单位米，如 8，须大于 0" class="gx-input" style="width:150px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">方形系数 Cb（0~1） <input id="nr-disp-cb" type="number" value="0.70" min="0" max="1" step="any" aria-label="方形系数 Cb，0 到 1 之间，如 0.70，须大于 0 且不超过 1" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">水密度 ρ（t/m³） <input id="nr-disp-rho" type="number" value="1.025" min="0" step="any" aria-label="水密度，单位吨每立方米，海水 1.025、淡水 1.000，须大于 0" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="nr-disp-run" style="min-height:48px">算排水量</button><button class="btn gx-btn" id="nr-disp-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="nr-disp-status" class="gx-note" aria-live="polite">尚未计算。默认已填 L = 100 m、B = 20 m、d = 8 m、Cb = 0.70、ρ = 1.025 t/m³，应得排水体积 11200 m³、排水量 11480 t；改动输入即自动重算。</div>'
+'<div id="nr-disp-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">排水体积与排水量会出现在这里</div>'
+'<h3 data-nr="nr3" style="margin-top:22px">3. 初稳性高 GM 与横摇周期</h3>'
+'<p class="gx-note" style="margin-top:0">初稳性高 GM = KB + BM − KG（单位均为 m，自龙骨基线量起：KB 为浮心高度、BM 为横稳心半径、KG 为重心高度）。判读：GM 小于 0 为初稳性不稳定，0~0.15 m 偏小需警惕，不小于 0.15 m 为初稳性为正；这只是初稳性判读，规范对 GM 与复原力臂的要求随船型、航区与装载状态而异，不能代替完整稳性校核。横摇周期估算 T = 2πk/√(g·GM)，k 为横摇惯性半径（输入 m），g = 9.81 m/s²；GM 不大于 0 时不计算周期。已知答案：KB = 2 m、BM = 3.5 m、KG = 4.2 m、k = 7 m → GM = 1.30 m、T ≈ 12.32 s。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">浮心高度 KB（m） <input id="nr-gm-kb" type="number" value="2" min="0" step="any" aria-label="浮心高度 KB，单位米，如 2，须大于等于 0" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">横稳心半径 BM（m） <input id="nr-gm-bm" type="number" value="3.5" min="0" step="any" aria-label="横稳心半径 BM，单位米，如 3.5，须大于等于 0" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">重心高度 KG（m） <input id="nr-gm-kg" type="number" value="4.2" min="0" step="any" aria-label="重心高度 KG，单位米，如 4.2，须大于等于 0" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">横摇惯性半径 k（m） <input id="nr-gm-k" type="number" value="7" min="0" step="any" aria-label="横摇惯性半径 k，单位米，如 7，须大于 0" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="nr-gm-run" style="min-height:48px">算 GM 与横摇周期</button><button class="btn gx-btn" id="nr-gm-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="nr-gm-status" class="gx-note" aria-live="polite">尚未计算。默认已填 KB = 2 m、BM = 3.5 m、KG = 4.2 m、k = 7 m，应得 GM = 1.30 m、横摇周期约 12.32 s；改动输入即自动重算。</div>'
+'<div id="nr-gm-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">初稳性高与横摇周期会出现在这里</div>'
+'<h3 data-nr="nr4" style="margin-top:22px">4. 每厘米吃水吨数 TPC 与吃水变化</h3>'
+'<p class="gx-note" style="margin-top:0">每厘米吃水吨数 TPC = Awp × ρ/100（t/cm），Awp 为水线面面积（m²），ρ 为水密度（t/m³，海水 1.025、淡水 1.000）。吃水变化 = 装载变化量 ΔW/TPC（cm），ΔW 单位 t，正数表示装载、吃水加深，负数表示卸载、吃水变浅；结果为正即加深、为负即变浅。按水线面面积不变的平行沉浮估算，变化大或有纵倾时须查静水力曲线。已知答案：Awp = 1200 m²、ρ = 1.025 t/m³、ΔW = 123 t → TPC = 12.30 t/cm、吃水加深 10.0 cm。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">水线面面积 Awp（m²） <input id="nr-tpc-awp" type="number" value="1200" min="0" step="any" aria-label="水线面面积 Awp，单位平方米，如 1200，须大于 0" class="gx-input" style="width:220px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">水密度 ρ（t/m³） <input id="nr-tpc-rho" type="number" value="1.025" min="0" step="any" aria-label="水密度，单位吨每立方米，海水 1.025、淡水 1.000，须大于 0" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">装载变化量 ΔW（t，正装载/负卸载） <input id="nr-tpc-dw" type="number" value="123" step="any" aria-label="装载变化量，单位吨，正数装载、负数卸载，如 123" class="gx-input" style="width:250px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="nr-tpc-run" style="min-height:48px">算 TPC 与吃水变化</button><button class="btn gx-btn" id="nr-tpc-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="nr-tpc-status" class="gx-note" aria-live="polite">尚未计算。默认已填 Awp = 1200 m²、ρ = 1.025 t/m³、ΔW = 123 t，应得 TPC = 12.30 t/cm、吃水加深 10.0 cm；改动输入即自动重算。</div>'
+'<div id="nr-tpc-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">TPC 与吃水变化会出现在这里</div>'
+'<h3 data-nr="nr5" style="margin-top:22px">5. 航程时间与燃油</h3>'
+'<p class="gx-note" style="margin-top:0">航行时间 = 航程 D/航速 V（D 单位 n mile、V 单位 kn，即 n mile/h，结果为小时，再换算为天），总耗油 = 日耗油 q（t/day）× 航行天数，CO₂ 排放按 3.114 t/t 燃油的 IMO 常用排放因子估算。未计进出港机动、气象海况、洋流与等候时间，实际油耗随航速、吃水与海况变化很大。已知答案：D = 1200 n mile、V = 12 kn、q = 20 t/day → 100 h、4.17 天、总耗油 83.33 t、CO₂ 约 259.5 t。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">航程 D（n mile） <input id="nr-voyage-d" type="number" value="1200" min="0" step="any" aria-label="航程 D，单位海里，如 1200，须大于 0" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">航速 V（kn） <input id="nr-voyage-v" type="number" value="12" min="0" step="any" aria-label="航速 V，单位节，如 12，须大于 0" class="gx-input" style="width:160px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">日耗油 q（t/day） <input id="nr-voyage-q" type="number" value="20" min="0" step="any" aria-label="日耗油 q，单位吨每天，如 20，须大于等于 0" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="nr-voyage-run" style="min-height:48px">算航程时间与燃油</button><button class="btn gx-btn" id="nr-voyage-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="nr-voyage-status" class="gx-note" aria-live="polite">尚未计算。默认已填 D = 1200 n mile、V = 12 kn、q = 20 t/day，应得 100 h、4.17 天、总耗油 83.33 t、CO₂ 约 259.5 t；改动输入即自动重算。</div>'
+'<div id="nr-voyage-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">航行时间、总耗油与 CO₂ 排放会出现在这里</div>'
+'</div>'
+'<div class="panel" id="os-panel"><h3>航空与飞行</h3>'
+'<p style="color:var(--sub);line-height:1.65;margin:0 0 12px">升力与失速速度、滑翔比与滑翔距离、盘旋转弯半径与过载、Breguet 航程、ISA 标准大气随高度变化。五项都按公开公式计算，公式、单位与口径写在每项说明里；改动任意输入即自动重算，也可点按钮计算。输入按本作保存在本机。均为教学与方案估算，不代替飞行手册、性能图表与适航审定数据，实际飞行须按机型手册、载重平衡与气象资料复核。</p>'
+'<h3 data-os="os1" style="margin-top:6px">1. 升力与失速速度</h3>'
+'<p class="gx-note" style="margin-top:0">升力 L = 0.5 × ρ × v² × S × CL：ρ 为空气密度（kg/m³，海平面标准值 1.225）、v 为真空速（m/s）、S 为机翼面积（m²）、CL 为升力系数（无量纲，随迎角与襟翼状态变化）。失速速度 vs = √(2W/(ρ × S × CLmax))，W 为重力（N，不是质量 kg；质量乘 9.81 才是 W），CLmax 为最大升力系数。已知答案：ρ = 1.225、S = 16.2 m²、v = 50 m/s、CL = 0.5 → L = 12403.125 N；W = 10400 N、CLmax = 1.6 → vs ≈ 25.59 m/s。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">空气密度 ρ（kg/m³） <input id="os-lift-rho" type="number" value="1.225" min="0" step="any" aria-label="空气密度，单位千克每立方米，海平面标准值 1.225，须大于 0" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">机翼面积 S（m²） <input id="os-lift-s" type="number" value="16.2" min="0" step="any" aria-label="机翼面积 S，单位平方米，如 16.2，须大于 0" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">真空速 v（m/s） <input id="os-lift-v" type="number" value="50" min="0" step="any" aria-label="真空速 v，单位米每秒，如 50，须大于等于 0" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">升力系数 CL <input id="os-lift-cl" type="number" value="0.5" step="any" aria-label="升力系数 CL，无量纲，如 0.5" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">重力 W（N） <input id="os-lift-w" type="number" value="10400" min="0" step="any" aria-label="重力 W，单位牛，如 10400，须大于 0，质量乘 9.81" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">最大升力系数 CLmax <input id="os-lift-clmax" type="number" value="1.6" min="0" step="any" aria-label="最大升力系数 CLmax，无量纲，如 1.6，须大于 0" class="gx-input" style="width:210px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="os-lift-run" style="min-height:48px">算升力与失速速度</button><button class="btn gx-btn" id="os-lift-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="os-lift-status" class="gx-note" aria-live="polite">尚未计算。默认已填 ρ = 1.225、S = 16.2 m²、v = 50 m/s、CL = 0.5、W = 10400 N、CLmax = 1.6，应得 L = 12403.125 N、vs 约 25.59 m/s；改动输入即自动重算。</div>'
+'<div id="os-lift-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">升力与失速速度会出现在这里</div>'
+'<h3 data-os="os2" style="margin-top:22px">2. 滑翔比与滑翔距离</h3>'
+'<p class="gx-note" style="margin-top:0">静风滑翔距离 = 高度 × 滑翔比 L/D，下降角 = atan(1/(L/D))，下降率近似 = v/(L/D)（近似式：严格应为 v × sin(下降角)，小下降角时两者接近，本项按近似式并标注）。高度为离地高度（m），v 为滑翔速度（m/s），L/D 无量纲。未计风、转弯与进近机动，顺风滑得更远、逆风更近。已知答案：高度 1000 m、L/D = 10、v = 30 m/s → 距离 10000 m、下降角约 5.71°、下降率 3 m/s。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">离地高度（m） <input id="os-glide-h" type="number" value="1000" min="0" step="any" aria-label="离地高度，单位米，如 1000，须大于 0" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">滑翔比 L/D <input id="os-glide-ld" type="number" value="10" min="0" step="any" aria-label="滑翔比 L 比 D，无量纲，如 10，须大于 0" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">滑翔速度 v（m/s） <input id="os-glide-v" type="number" value="30" min="0" step="any" aria-label="滑翔速度 v，单位米每秒，如 30，须大于 0" class="gx-input" style="width:190px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="os-glide-run" style="min-height:48px">算滑翔距离</button><button class="btn gx-btn" id="os-glide-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="os-glide-status" class="gx-note" aria-live="polite">尚未计算。默认已填高度 1000 m、L/D = 10、v = 30 m/s，应得距离 10000 m、下降角约 5.71°、下降率 3 m/s；改动输入即自动重算。</div>'
+'<div id="os-glide-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">滑翔距离、下降角与下降率会出现在这里</div>'
+'<h3 data-os="os3" style="margin-top:22px">3. 盘旋转弯半径与过载</h3>'
+'<p class="gx-note" style="margin-top:0">协调水平转弯：半径 R = v²/(g × tanφ)，载荷因数（过载）n = 1/cosφ，转弯率 ω = g × tanφ/v（换算为 °/s），g = 9.81 m/s²，φ 为坡度（°，须大于 0 且小于 90）。v 为真空速（m/s）。坡度越大半径越小、过载越大，失速速度也随 √n 上升，本项只算几何与过载。已知答案：v = 60 m/s、φ = 30° → R 约 635.61 m、n 约 1.155、ω 约 5.41°/s。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">真空速 v（m/s） <input id="os-turn-v" type="number" value="60" min="0" step="any" aria-label="真空速 v，单位米每秒，如 60，须大于 0" class="gx-input" style="width:180px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">坡度 φ（°） <input id="os-turn-phi" type="number" value="30" min="0" max="90" step="any" aria-label="坡度，单位度，如 30，须大于 0 且小于 90" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="os-turn-run" style="min-height:48px">算转弯半径与过载</button><button class="btn gx-btn" id="os-turn-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="os-turn-status" class="gx-note" aria-live="polite">尚未计算。默认已填 v = 60 m/s、φ = 30°，应得 R 约 635.61 m、n 约 1.155、ω 约 5.41°/s；改动输入即自动重算。</div>'
+'<div id="os-turn-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">转弯半径、过载与转弯率会出现在这里</div>'
+'<h3 data-os="os4" style="margin-top:22px">4. Breguet 航程（喷气）</h3>'
+'<p class="gx-note" style="margin-top:0">喷气 Breguet 航程 R = (V/cT) × (L/D) × ln(W0/W1)：V 为巡航速度（km/h），cT 为重量比耗油率（1/h，即每小时耗油重量与所需推力之比，推力与重量同单位时无量纲/小时；若手册给的是 mg/(N·s) 等单位须先换算，不能直接填），L/D 为巡航升阻比，W0 为巡航起始重量、W1 为巡航结束重量（同单位即可，如 kg，须 W0 大于 W1）。假定 V、cT、L/D 巡航中不变，未计爬升、下降、备降与风。已知答案：V = 800 km/h、cT = 0.6 /h、L/D = 15、W0 = 62500、W1 = 50000（比值 1.25）→ R 约 4462.87 km。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">巡航速度 V（km/h） <input id="os-breguet-v" type="number" value="800" min="0" step="any" aria-label="巡航速度 V，单位千米每小时，如 800，须大于 0" class="gx-input" style="width:200px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">耗油率 cT（1/h，重量比） <input id="os-breguet-ct" type="number" value="0.6" min="0" step="any" aria-label="重量比耗油率 cT，单位每小时，如 0.6，须大于 0" class="gx-input" style="width:230px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">升阻比 L/D <input id="os-breguet-ld" type="number" value="15" min="0" step="any" aria-label="巡航升阻比 L 比 D，无量纲，如 15，须大于 0" class="gx-input" style="width:170px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">起始重量 W0（如 kg） <input id="os-breguet-w0" type="number" value="62500" min="0" step="any" aria-label="巡航起始重量 W0，与 W1 同单位，如 62500，须大于 W1" class="gx-input" style="width:220px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label>'
+'<label style="color:var(--sub);font-size:14px">结束重量 W1（如 kg） <input id="os-breguet-w1" type="number" value="50000" min="0" step="any" aria-label="巡航结束重量 W1，与 W0 同单位，如 50000，须小于 W0 且大于 0" class="gx-input" style="width:220px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="os-breguet-run" style="min-height:48px">算 Breguet 航程</button><button class="btn gx-btn" id="os-breguet-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="os-breguet-status" class="gx-note" aria-live="polite">尚未计算。默认已填 V = 800 km/h、cT = 0.6 /h、L/D = 15、W0 = 62500、W1 = 50000，应得 R 约 4462.87 km；改动输入即自动重算。</div>'
+'<div id="os-breguet-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">Breguet 航程会出现在这里</div>'
+'<h3 data-os="os5" style="margin-top:22px">5. ISA 标准大气（对流层）</h3>'
+'<p class="gx-note" style="margin-top:0">ISA 对流层公式（高度 h 单位 m，适用 0~11000 m）：温度 T = 288.15 − 0.0065h（K），压强 p = 101325 × (1 − 0.0065h/288.15)^5.2559（Pa），密度 ρ = p/(287.05 × T)（kg/m³）。h 为气压高度近似；h 超过 11000 m 超出对流层公式范围，本项直接报错不外推。已知答案：h = 3000 m → T = 268.65 K、p 约 70108 Pa、ρ 约 0.9091 kg/m³；h = 0 时 T = 288.15 K、p = 101325 Pa、ρ 约 1.225 kg/m³。</p>'
+'<div class="btn-row" style="align-items:center">'
+'<label style="color:var(--sub);font-size:14px">高度 h（m，0~11000） <input id="os-isa-h" type="number" value="3000" min="0" max="11000" step="any" aria-label="高度 h，单位米，如 3000，须在 0 到 11000 之间" class="gx-input" style="width:220px;max-width:100%;box-sizing:border-box;display:inline-block;min-height:48px;font-size:16px"></label></div>'
+'<div class="btn-row" style="margin-top:10px"><button class="btn primary gx-btn" id="os-isa-run" style="min-height:48px">算 ISA 大气</button><button class="btn gx-btn" id="os-isa-copy" disabled style="min-height:48px">复制结果</button></div>'
+'<div id="os-isa-status" class="gx-note" aria-live="polite">尚未计算。默认已填 h = 3000 m，应得 T = 268.65 K、p 约 70108 Pa、ρ 约 0.9091 kg/m³；改动输入即自动重算。</div>'
+'<div id="os-isa-out" class="gx-out" style="margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere">温度、压强与密度会出现在这里</div>'
+'</div>'
+'</div>'
+'<div class="panel"><h3>项目信息</h3>'
+'<div class="kv"><span>主要分类</span><b>'+catById(p.cat).name+' / '+p.sub+'</b></div>'
+'<div class="kv"><span>适用平台</span><b>'+p.platform.join('、')+'</b></div>'
+'<div class="kv"><span>实现难度</span><b>'+p.difficulty+'</b></div>'
+'<div class="kv"><span>质量评分</span><b>'+p.score+' / 100</b></div>'
+'<div class="kv"><span>技术实现</span><b>'+p.tech+'</b></div>'
+'<div class="kv"><span>依赖库</span><b>无外部依赖</b></div>'
+'<div class="kv"><span>许可证</span><b>'+p.license+'</b></div>'
+'<div class="kv"><span>小程序适配</span><b>尚未支持</b></div></div></aside></div>';
const frame=$('#stage-frame');let inst=mountEngine(frame,p,params);
let lang='html';const pre=$('#code-pre');
function paintCode(){pre.textContent=codeSnippet(p,params,lang);}
paintCode();
/* ===== 我的方案：命名保存/导入导出/撤销重做/A-B对比/种子随机（2026-12-30 新增） ===== */
let paintTimer=null;const paintCodeSoon=()=>{clearTimeout(paintTimer);paintTimer=setTimeout(paintCode,140);};
const stageFields=()=>[...frame.querySelectorAll('input,select,textarea')];
let recordedClicks=[];
const SAFE_CLICK=t=>!/删除|清空|导出|下载|购买|支付|提交|重置|清除/.test(t||'');
function captureState(){return{params:Object.fromEntries(p.params.map(x=>{const inp=document.querySelector('[data-k="'+x.key+'"]');return[x.key,inp?+inp.value:params[x.key]];})),stage:stageFields().map(f=>({v:f.value,c:!!f.checked})),clicks:recordedClicks.slice(),fx:frame.dataset.gxFx!=null?+frame.dataset.gxFx:null};}
frame.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');
 if(!b||!frame.contains(b)||b._replay)return;
 const btns=[...frame.querySelectorAll('button')];const idx=btns.indexOf(b);
 const txt=(b.textContent||'').trim().slice(0,24);
 if(idx>=0&&SAFE_CLICK(txt)){recordedClicks.push({i:idx,t:txt});if(recordedClicks.length>40)recordedClicks.shift();pushHist();}},true);
function applyState(st,record=true,force=false){
 if(!st)return;
 if(st.params)p.params.forEach(x=>{if(st.params[x.key]!=null)params[x.key]=Math.min(x.max,Math.max(x.min,+st.params[x.key]));});
 p.params.forEach(x=>{const inp=document.querySelector('[data-k="'+x.key+'"]');if(inp){inp.value=params[x.key];document.querySelector('[data-o="'+x.key+'"]').textContent=params[x.key];}});
 if(Array.isArray(st.clicks)&&(force||JSON.stringify(st.clicks)!==JSON.stringify(recordedClicks))){
   try{inst&&inst.destroy&&inst.destroy();}catch(e){}
   frame.innerHTML='';inst=mountEngine(frame,p,params);
   recordedClicks=[];
   st.clicks.forEach(cl=>{
     if(cl.x!=null){const r=frame.getBoundingClientRect();const cx=r.left+cl.x*r.width,cy=r.top+cl.y*r.height;
       const el=document.elementFromPoint(cx,cy)||frame;
       ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(ty=>{try{el.dispatchEvent(new MouseEvent(ty,{bubbles:true,clientX:cx,clientY:cy}));}catch(e){}});
       recordedClicks.push(cl);return;}
     const btns=[...frame.querySelectorAll('button')];const b=btns[cl.i];
     if(b&&(b.textContent||'').trim().slice(0,24)===cl.t){b._replay=true;b.click();b._replay=false;recordedClicks.push(cl);}});
 }
 if(inst&&inst.update)inst.update({...params});
 if(Array.isArray(st.stage)){
   const setF=(f,sv)=>{if(f.type==='checkbox'||f.type==='radio')f.checked=!!sv.c;
     else if(sv.v!=null){if(f.tagName==='SELECT'&&![...f.options].some(o=>o.value===sv.v))return;f.value=sv.v;}};
   st.stage.forEach((sv,i)=>{const f=stageFields()[i];if(!f||!sv)return;setF(f,sv);
     f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}));});
   if(st.params){p.params.forEach(x=>{if(st.params[x.key]!=null)params[x.key]=Math.min(x.max,Math.max(x.min,+st.params[x.key]));});
     p.params.forEach(x=>{const inp=document.querySelector('[data-k="'+x.key+'"]');if(inp){inp.value=params[x.key];document.querySelector('[data-o="'+x.key+'"]').textContent=params[x.key];}});}
   const fs2=stageFields();st.stage.forEach((sv,i)=>{const f=fs2[i];if(f&&sv)setF(f,sv);});}
 if(st.fx!==undefined){if(st.fx==null){frame.style.filter='';delete frame.dataset.gxFx;}
   else{frame.style.filter='hue-rotate('+st.fx+'deg)';frame.dataset.gxFx=st.fx;}}
 paintCodeSoon();if(record)pushHist();renderAB();}
const initialState=captureState();
const initialButtons=[...frame.querySelectorAll('button')].map((btn,i)=>({i,t:(btn.textContent||'').trim().slice(0,24),cls:String(btn.className||'')}));
let hist=[JSON.stringify(initialState)],hi=0,histTimer=null;
function pushHist(){clearTimeout(histTimer);histTimer=setTimeout(()=>{const cur=JSON.stringify(captureState());
 if(cur===hist[hi])return;hist=hist.slice(0,hi+1);hist.push(cur);if(hist.length>60)hist.shift();hi=hist.length-1;syncUndo();saveDraftSoon();},250);}
function syncUndo(){const u=$('#scheme-undo'),r=$('#scheme-redo');if(u)u.disabled=hi<=0;if(r)r.disabled=hi>=hist.length-1;}
$('#scheme-undo').onclick=()=>{if(hi>0){hi--;applyState(JSON.parse(hist[hi]),false);syncUndo();toast('已撤销');}};
$('#scheme-redo').onclick=()=>{if(hi<hist.length-1){hi++;applyState(JSON.parse(hist[hi]),false);syncUndo();toast('已重做');}};
syncUndo();
frame.addEventListener('change',()=>pushHist(),true);
const schemeKey='ml2_schemes_'+p.id;
const loadSchemes=()=>store.get(schemeKey,[]);
function renderSchemes(){const list=loadSchemes(),box=$('#scheme-list');
 box.innerHTML=list.length?list.map((sc,i)=>'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1;min-width:100px">'+esc(sc.name)+'</b><button class="btn" data-scheme-load="'+i+'">载入</button><button class="btn" data-scheme-del="'+i+'">删除</button></div>').join('')
 :'<p style="color:var(--sub);margin:0">还没有保存的方案。</p>';
 box.querySelectorAll('[data-scheme-load]').forEach(b=>b.onclick=()=>{const sc=loadSchemes()[+b.dataset.schemeLoad];if(sc){applyState(sc.state,true,true);toast('已载入方案「'+sc.name+'」');}});
 box.querySelectorAll('[data-scheme-del]').forEach(b=>b.onclick=()=>{const l=loadSchemes();l.splice(+b.dataset.schemeDel,1);store.set(schemeKey,l);renderSchemes();toast('方案已删除');});}
renderSchemes();
$('#scheme-save').onclick=()=>{const name=($('#scheme-name').value||'').trim()||('方案 '+(loadSchemes().length+1));
 const l=loadSchemes();l.push({name,ts:Date.now(),state:captureState()});store.set(schemeKey,l);$('#scheme-name').value='';renderSchemes();toast('方案「'+name+'」已保存到本机');};
$('#scheme-export').onclick=()=>{const payload={app:'minilab-scheme',version:1,project:p.id,projectName:p.name,exportedAt:new Date().toISOString(),state:captureState()};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=p.id+'-scheme.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('方案文件已导出');};
$('#scheme-import-btn').onclick=()=>$('#scheme-import').click();
$('#scheme-import').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
 if(f.size>1024*1024){toast('文件过大，已拒绝导入');return;}
 f.text().then(t=>{let data;try{data=JSON.parse(t);}catch(err){toast('文件不是合法 JSON');return;}
  if(!data||data.app!=='minilab-scheme'||!data.state){toast('不是 MiniLab 方案文件');return;}
  if(data.project&&data.project!==p.id){toast('这是「'+(data.projectName||data.project)+'」的方案，不能导入本作品');return;}
  applyState(data.state,true,true);toast('方案已导入并应用');}).catch(()=>toast('读取文件失败'));
 e.target.value='';};
let slotA=null;
function diffLines(a,b){const lines=[];
 p.params.forEach(x=>{const av=a.params?a.params[x.key]:undefined,bv=b.params?b.params[x.key]:undefined;
  if(av!==bv)lines.push(x.label+'：A='+av+' → 当前='+bv);});
 const as=a.stage||[],bs=b.stage||[];let n=0;
 for(let i=0;i<Math.max(as.length,bs.length);i++){const x=as[i],y=bs[i];
  if(JSON.stringify(x)!==JSON.stringify(y))n++;}
 if(n)lines.push('预览区控件有 '+n+' 项与 A 不同');
 if(JSON.stringify(a.clicks||[])!==JSON.stringify(b.clicks||[]))lines.push('预览区操作步骤：A='+(a.clicks||[]).length+' 步 → 当前='+(b.clicks||[]).length+' 步');
 if((a.fx??null)!==(b.fx??null))lines.push('色相变体：A='+(a.fx==null?'无':'+'+a.fx+'°')+' → 当前='+(b.fx==null?'无':'+'+b.fx+'°'));
 return lines;}
function renderAB(){const box=$('#ab-diff');if(!box)return;
 if(!slotA){box.textContent='尚未存 A。调好一个版本存为 A，再改参数，这里会列出差异。';return;}
 const lines=diffLines(slotA,captureState());
 box.innerHTML=lines.length?lines.map(esc).join('<br>'):'当前与 A 完全一致。';}
$('#ab-save').onclick=()=>{slotA=captureState();renderAB();toast('已把当前存为 A');};
$('#ab-swap').onclick=()=>{if(!slotA){toast('先存一个 A');return;}const cur=captureState();applyState(slotA,true,true);slotA=cur;renderAB();toast('已与 A 互换');};
function seedRand(seed){let h=2166136261;const str=String(seed);
 for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}
 let a=h>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
$('#seed-apply').onclick=()=>{const seed=($('#seed-input').value||'').trim()||'42';const rnd=seedRand(p.id+':'+seed);
 const np={};p.params.forEach(x=>{let v=Math.round(x.min+rnd()*(x.max-x.min));
   if(v===x.val&&x.max>x.min)v=v<x.max?v+1:v-1;np[x.key]=v;});
 const samples=['示例文本','Hello MiniLab','测试数据 123','春风十里','Sample '+seed];
 const curFields=stageFields();
 let stage=curFields.slice(0,initialState.stage.length).map((f,i)=>{const init=initialState.stage[i]||{};
   if(f.tagName==='SELECT'&&f.options.length>1){let idx=Math.floor(rnd()*f.options.length);
     if(f.options[idx].value===init.v)idx=(idx+1)%f.options.length;
     return{v:f.options[idx].value,c:false};}
   if(f.type==='checkbox'||f.type==='radio')return{v:f.value,c:rnd()<0.5};
   if((f.type==='range'||f.type==='number')&&f.min!==''&&f.max!==''){const mn=+f.min,mx=+f.max;
     let v=Math.round((mn+rnd()*(mx-mn))*100)/100;if(String(v)===String(init.v)&&mx>mn)v=v<mx?v+ (mx-mn)/10 : v-(mx-mn)/10;
     return{v:String(Math.round(v*100)/100),c:false};}
   if(f.type==='number'){const base=parseFloat(init.v)||10;
     return{v:String(Math.round(base*(0.4+rnd()*1.6)*100)/100),c:false};}
   if(f.tagName==='TEXTAREA'||f.type==='text'||f.type==='email'||f.type==='url'||f.type==='tel'){
     if(/^\s*(搜索|筛选|查找)/.test(f.placeholder||''))return{v:f.value,c:false};
     return{v:samples[Math.floor(rnd()*samples.length)],c:false};}
   return{v:f.value,c:!!f.checked};});
 const stageChanged=stage.some((sv,i)=>{const f=curFields[i];if(!f)return false;
   return (f.type==='checkbox'||f.type==='radio')?!!sv.c!==!!f.checked:String(sv.v)!==String(f.value);});
 let clicks=recordedClicks,clickMode=false,seedFx=null;
 if(!p.params.length&&(!initialState.stage.length||!stageChanged)){
   clickMode=true;stage=[];
   const pool=(initialButtons.length?initialButtons:[...frame.querySelectorAll('button')].map((b,i)=>({i,t:(b.textContent||'').trim().slice(0,24),cls:String(b.className||'')})))
     .filter(b=>SAFE_CLICK(b.t)&&!/保存|恢复|全部|复制|分享/.test(b.t)&&!/^(关闭|取消)$/.test(b.t)
       &&!/(^|[\s-])(on|active|selected|current)([\s-]|$)/.test(b.cls));
   const named=pool.filter(b=>b.t.length>1);
   const chips=named.filter(b=>/chip|tab/.test(b.cls));
   const actions=named.filter(b=>/添加|新建|创建|生成|开始|打开|加入|加购/.test(b.t));
   const cands=chips.length?chips:(actions.length?actions:(named.length?named:pool));
   if(cands.length){const pick=cands[Math.floor(rnd()*cands.length)];
     const times=/添加|新建|创建/.test(pick.t)?1+Math.floor(rnd()*3):1;
     clicks=Array.from({length:times},()=>({i:pick.i,t:pick.t}));}
   else{clicks=[];seedFx=Math.floor(rnd()*360);}}
 applyState({params:np,stage,clicks,fx:clickMode?seedFx:null},true,clickMode);
 const note=$('#seed-note');if(note)note.textContent='种子「'+seed+'」已生成：'+(clickMode
   ?(seedFx!=null?'本作品无可调控件，生成色相变体 +'+seedFx+'°（可保存/分享恢复）':'在预览区点了「'+clicks[0].t+'」'+(clicks.length>1?' ×'+clicks.length:''))
   :(p.params.length?'随机了 '+p.params.length+' 个参数':'')+(stage.length?'，随机了 '+stage.length+' 个预览区控件':''))+'。同一种子永远得到同一组。';
 toast('已按种子「'+seed+'」生成（同种子可复现）');};
/* ===== 交付与体检：分享链接/自动草稿/性能自测/触控无障碍体检/验收清单（2026-12-30 22点轮新增） ===== */
const gxEncode=st=>btoa(unescape(encodeURIComponent(JSON.stringify(st)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const gxDecode=code=>JSON.parse(decodeURIComponent(escape(atob(code.replace(/-/g,'+').replace(/_/g,'/')))));
/* G1 状态分享链接 */
let gxShareUrl='';
$('#gx-share-gen').onclick=()=>{try{const code=gxEncode(captureState());
 gxShareUrl=location.origin+location.pathname+'#/p/'+p.id+'?s='+code;
 $('#gx-share-url').value=gxShareUrl;
 $('#gx-share-msg').textContent=gxShareUrl.length>6000
  ?'链接较长（'+gxShareUrl.length+' 字符），部分聊天软件可能截断；建议改用「我的方案」导出文件。'
  :'链接已生成（'+gxShareUrl.length+' 字符），打开即可恢复当前参数、控件与操作步骤。';
 copyText(gxShareUrl);}catch(e){$('#gx-share-msg').textContent='状态编码失败：'+e.message+'，请改用「我的方案」导出文件。';toast('编码失败');}};
$('#gx-share-copy').onclick=()=>{if(!gxShareUrl)$('#gx-share-gen').click();else copyText(gxShareUrl);};
/* G2 自动草稿 */
const draftKey='ml2_draft_'+p.id;
const initialJSON=JSON.stringify(initialState);
let draftTimer=null;
function saveDraftSoon(){clearTimeout(draftTimer);draftTimer=setTimeout(()=>{try{
 store.set(draftKey,{ts:Date.now(),state:captureState()});}catch(e){}},400);}
frame.addEventListener('input',saveDraftSoon,true);
frame.addEventListener('change',saveDraftSoon,true);
frame.addEventListener('click',saveDraftSoon,true);
(function initDraft(){const d=store.get(draftKey,null);
 const box=$('#gx-draft-box'),rb=$('#gx-draft-restore'),cb=$('#gx-draft-clear');
 if(d&&d.state){
  const when=new Date(d.ts).toLocaleString('zh-CN',{hour12:false});
  box.textContent='发现上次自动保存的草稿（保存于 '+when+'）。';
  rb.hidden=false;cb.hidden=false;rb.textContent='恢复上次草稿（'+when+'）';
  rb.onclick=()=>{applyState(d.state,true,true);box.textContent='已恢复草稿（'+when+'）。继续改动会自动更新草稿。';rb.hidden=true;toast('草稿已恢复');};
  cb.onclick=()=>{localStorage.removeItem(draftKey);box.textContent='草稿已清除。改动参数或预览区控件后会重新自动存草稿。';rb.hidden=true;cb.hidden=true;toast('草稿已清除');};
 }})();
/* G3 性能自测 */
let gxPerfReport='';
$('#gx-perf-run').onclick=async()=>{const out=$('#gx-perf-out'),btn=$('#gx-perf-run');
 btn.disabled=true;out.textContent='实测中：正在采样帧率（约 1 秒）…';
 const lines=['【'+p.name+' 性能自测】'+new Date().toLocaleString('zh-CN',{hour12:false})+' · 本机实测'];
 try{
  if(p.params.length){const x=p.params[0],inp=document.querySelector('[data-k="'+x.key+'"]');
   const orig=params[x.key],times=[];
   for(let i=0;i<5;i++){const v=Math.round(x.min+(x.max-x.min)*(0.15+0.175*i));
    const t0=performance.now();inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));
    times.push(performance.now()-t0);}
   inp.value=orig;inp.dispatchEvent(new Event('input',{bubbles:true}));
   times.sort((a,b)=>a-b);
   lines.push('参数更新耗时（「'+x.label+'」连改 5 次取中位）：'+times[2].toFixed(2)+' ms（样本 '+times.map(t=>t.toFixed(2)).join('/')+' ms）');
  }else{const tmp=document.createElement('div');
   tmp.style.cssText='position:absolute;visibility:hidden;left:0;top:0;width:'+Math.max(frame.clientWidth,320)+'px;height:240px;overflow:hidden';
   frame.appendChild(tmp);const t0=performance.now();
   const ti=mountEngine(tmp,p,{...params});const ms=performance.now()-t0;
   try{ti&&ti.destroy&&ti.destroy();}catch(e){}tmp.remove();
   lines.push('预览挂载耗时（无外部参数，实测重新挂载一次）：'+ms.toFixed(2)+' ms');}
  const fps=await new Promise(res=>{let n=0;const start=performance.now();
   const loop=t=>{n++;if(t-start<1000)requestAnimationFrame(loop);else res(n/((t-start)/1000));};
   requestAnimationFrame(loop);});
  lines.push('帧率采样（1 秒 rAF）：'+fps.toFixed(1)+' fps');
  lines.push('预览区 DOM 节点数：'+frame.querySelectorAll('*').length+' 个');
  lines.push('预览区控件数（button/input/select/textarea/a）：'+frame.querySelectorAll('button,input,select,textarea,a').length+' 个');
  if(performance.memory&&performance.memory.usedJSHeapSize)
   lines.push('JS 堆内存（Chrome 提供）：'+(performance.memory.usedJSHeapSize/1048576).toFixed(1)+' MB');
 }catch(e){lines.push('实测中断：'+e.message+'（已测部分见上，未测项不编造）');}
 gxPerfReport=lines.join('\n');out.textContent=gxPerfReport;
 $('#gx-perf-copy').disabled=false;btn.disabled=false;};
$('#gx-perf-copy').onclick=()=>{if(gxPerfReport)copyText(gxPerfReport);};
/* G4 触控与无障碍体检 */
$('#gx-audit-run').onclick=()=>{const out=$('#gx-audit-out');
 const ctrls=[...frame.querySelectorAll('button,input,select,textarea,a[href]')];
 const nameOf=el=>((el.textContent||'').trim()||el.getAttribute('aria-label')||el.placeholder||el.value||el.tagName.toLowerCase()).slice(0,18);
 const small=[],noName=[],noLabel=[];let hidden=0;
 ctrls.forEach(el=>{const r=el.getBoundingClientRect();
  if(r.height===0&&r.width===0){hidden++;return;}
  if(r.height<44)small.push(nameOf(el)+'（高 '+Math.round(r.height)+'px）');
  const hasText=(el.textContent||'').trim()||(el.type==='button'||el.type==='submit'?el.value:'');
  if(!hasText&&!el.getAttribute('aria-label')&&!el.title)noName.push(nameOf(el));
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)&&el.type!=='hidden'){
   const labelled=el.placeholder||el.getAttribute('aria-label')||el.closest('label')||(el.id&&frame.querySelector('label[for="'+el.id+'"]'));
   if(!labelled)noLabel.push(nameOf(el));}});
 const mark=n=>n===0?'✓ 通过':'⚠ 需改进';
 const lines=['体检结论（基于当前预览区状态，共扫描 '+ctrls.length+' 个控件'+(hidden?'，其中 '+hidden+' 个当前未显示不计触控高度':'')+'）：',
  mark(small.length)+' 触控高度 <44px：'+small.length+' 个'+(small.length?'，如 '+small.slice(0,5).join('、'):''),
  mark(noName.length)+' 无可见文字且无 aria-label：'+noName.length+' 个'+(noName.length?'，如 '+noName.slice(0,5).join('、'):''),
  mark(noLabel.length)+' 输入框无 label/placeholder：'+noLabel.length+' 个'+(noLabel.length?'，如 '+noLabel.slice(0,5).join('、'):'')];
 out.textContent=lines.join('\n');};
/* G5 验收清单 */
const gxStageCtrls=frame.querySelectorAll('button,input,select,textarea,a').length;
const gxItems=['打开预览区，确认首屏内容完整显示、无横向溢出'];
if(p.params.length<=2)p.params.forEach(x=>gxItems.push('调整参数「'+x.label+'」，确认预览实时变化、代码同步更新'));
else gxItems.push('逐个调整全部 '+p.params.length+' 个参数（如「'+p.params[0].label+'」），确认预览实时变化');
gxItems.push(gxStageCtrls?'操作预览区控件（共 '+gxStageCtrls+' 个按钮/输入框等），确认每个都有真实反馈':'点击、拖动预览区主体，确认有真实反馈');
gxItems.push('点「复制代码」粘贴出来，确认参数与当前设置一致');
gxItems.push('在「我的方案」保存一个命名方案，改动后再载入，确认能恢复');
gxItems.push('生成状态分享链接并新开页面打开，确认状态恢复一致');
gxItems.push('手机宽度（约 390px）下滚动全页，确认无溢出、按钮可点');
const checkKey='ml2_checklist_'+p.id;
let gxChecked=store.get(checkKey,[]);
function renderChecklist(){const box=$('#gx-check-list');
 box.innerHTML=gxItems.map((t,i)=>'<label class="gx-check"><input type="checkbox" data-gx-check="'+i+'"'+(gxChecked[i]?' checked':'')+'><span>'+esc(t)+'</span></label>').join('');
 box.querySelectorAll('[data-gx-check]').forEach(c=>c.onchange=()=>{gxChecked[+c.dataset.gxCheck]=c.checked;store.set(checkKey,gxChecked);paintCheckProgress();});
 paintCheckProgress();}
function paintCheckProgress(){const done=gxItems.filter((_,i)=>gxChecked[i]).length;
 $('#gx-check-progress').textContent='验收进度 '+done+'/'+gxItems.length+'（'+Math.round(done/gxItems.length*100)+'%），勾选按项目保存在本机。';}
renderChecklist();
$('#gx-check-export').onclick=()=>{const done=gxItems.filter((_,i)=>gxChecked[i]).length;
 copyText('【'+p.name+' 验收清单】进度 '+done+'/'+gxItems.length+'（'+Math.round(done/gxItems.length*100)+'%）\n'
  +gxItems.map((t,i)=>(gxChecked[i]?'☑ ':'☐ ')+t).join('\n'));};
/* G1 恢复：打开带 s 的分享链接自动恢复状态 */
if(shareCode){try{const st=gxDecode(shareCode);
  if(st&&(st.params||st.stage||st.clicks)){applyState(st,true,true);toast('已从分享链接恢复状态');}
  else toast('分享链接状态无效，已显示默认状态');
 }catch(e){toast('分享链接解析失败，已显示默认状态');}}
/* ===== 复现与对照：快照时间线/灵敏度扫描/本作标签/离线包/说明书（2026-12-31 00点轮新增） ===== */
const hxDownload=(name,text,type)=>{const blob=new Blob([text],{type:type||'text/plain;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
const hxTime=ts=>new Date(ts).toLocaleString('zh-CN',{hour12:false});
const hxDirectUrl=()=>location.origin+location.pathname+'#/p/'+p.id;
function hxParamLines(st){if(p.params.length)return p.params.map(x=>x.label+' = '+((st&&st.params)?st.params[x.key]:params[x.key]));
 const n=st&&st.stage?st.stage.length:stageFields().length;
 return ['无外部参数（通过预览区内控件操作）','预览区控件 '+n+' 项，操作步骤 '+((st&&st.clicks)?st.clicks.length:recordedClicks.length)+' 步'];}
/* H1 快照时间线 */
const snapKey='ml2_snap_'+p.id;
const loadSnaps=()=>store.get(snapKey,[]);
function renderSnaps(){const list=loadSnaps(),box=$('#hx-snap-list');if(!box)return;
 box.innerHTML=list.length?list.map((sn,i)=>'<div class="hx-snap"><div style="flex:1;min-width:150px"><b>'+esc(hxTime(sn.ts))+'</b>'
  +(sn.note?' <span style="color:var(--sub)">'+esc(sn.note)+'</span>':'')
  +'<div style="color:var(--sub);font-size:13px;line-height:1.6;overflow-wrap:anywhere">'+esc(hxParamLines(sn.state).join('；'))+'</div></div>'
  +'<button class="btn gx-btn" data-hx-snap-jump="'+i+'">回跳</button><button class="btn gx-btn" data-hx-snap-del="'+i+'">删除</button></div>').join('')
 :'<p style="color:var(--sub);margin:0">还没有快照。调到一个想留住的状态，点「打点保存快照」。</p>';
 box.querySelectorAll('[data-hx-snap-jump]').forEach(b=>b.onclick=()=>{const sn=loadSnaps()[+b.dataset.hxSnapJump];
  if(sn){applyState(sn.state,true,true);toast('已回跳到 '+hxTime(sn.ts)+' 的快照');}});
 box.querySelectorAll('[data-hx-snap-del]').forEach(b=>b.onclick=()=>{const l=loadSnaps();l.splice(+b.dataset.hxSnapDel,1);
  store.set(snapKey,l);renderSnaps();toast('快照已删除');});}
renderSnaps();
$('#hx-snap-add').onclick=()=>{const note=($('#hx-snap-note').value||'').trim().slice(0,60);
 const l=loadSnaps();l.unshift({ts:Date.now(),note,state:captureState()});
 store.set(snapKey,l.slice(0,50));$('#hx-snap-note').value='';renderSnaps();toast('快照已打点保存到本机');};
/* H2 参数灵敏度扫描 */
let hxScanRows=[];
const hxWait=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,40)));
const hxHash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h;};
const hxMeasure=()=>{const t=frame.innerText||'',html=frame.innerHTML||'';
 return{textLen:t.length,textHash:hxHash(t),htmlHash:hxHash(html),nodes:frame.querySelectorAll('*').length,h:frame.scrollHeight,w:frame.clientWidth};};
const hxDelta=(a,b)=>{const parts=[];
 if(a.textLen!==b.textLen)parts.push('文本 '+(b.textLen>a.textLen?'+':'')+(b.textLen-a.textLen)+' 字');
 else if(a.textHash!==b.textHash)parts.push('文本内容变化');
 if(a.nodes!==b.nodes)parts.push('节点 '+(b.nodes>a.nodes?'+':'')+(b.nodes-a.nodes));
 if(a.h!==b.h)parts.push('高度 '+(b.h>a.h?'+':'')+(b.h-a.h)+'px');
 if(!parts.length&&a.htmlHash!==b.htmlHash)parts.push('DOM 结构/样式变化');
 return parts.length?parts.join('，'):'无可见变化';};
$('#hx-scan-run').onclick=async()=>{const out=$('#hx-scan-out'),btn=$('#hx-scan-run'),csvBtn=$('#hx-scan-csv');
 btn.disabled=true;csvBtn.disabled=true;out.textContent='扫描中：逐个试探并恢复原参数…';
 const rows=[];let modeNote='';const preState=captureState();let needRestore=false;
 try{
  if(p.params.length){needRestore=true;modeNote='外部参数 '+p.params.length+' 个，每项 ± 一步进试探，试探后已恢复原值。';
   for(const x of p.params){const inp=document.querySelector('[data-k="'+x.key+'"]');
    const orig=+inp.value,step=Math.max(1,Math.round((x.max-x.min)/10));
    for(const dir of[1,-1]){const v=Math.min(x.max,Math.max(x.min,orig+dir*step));
     if(v===orig){rows.push([x.label,(dir>0?'+':'−')+step+' → '+v,'已在边界，未试探','','','']);continue;}
     const before=hxMeasure();inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));
     await hxWait();const after=hxMeasure();
     inp.value=orig;inp.dispatchEvent(new Event('input',{bubbles:true}));await hxWait();
     rows.push([x.label,orig+' → '+v,hxDelta(before,after),after.textLen,after.nodes,after.h]);}}
  }else{const fields=stageFields().filter(f=>f.tagName==='SELECT'||f.type==='range'||f.type==='number'||f.type==='checkbox');
   if(fields.length){needRestore=true;modeNote='本作无外部参数，改为扫描预览区可调控件 '+Math.min(fields.length,12)+' 项（共 '+fields.length+' 项），试探后已恢复。';
    for(const f of fields.slice(0,12)){
     const label=(f.getAttribute('aria-label')||f.placeholder||f.name||(f.tagName==='SELECT'?'下拉框':f.type==='checkbox'?'开关':f.type==='range'?'滑杆':'数字框')).slice(0,24);
     const before=hxMeasure();let desc='';
     const origVal=f.value,origChecked=f.checked,origIdx=f.selectedIndex;
     if(f.type==='checkbox'){f.checked=!f.checked;desc='开关 → '+(f.checked?'开':'关');}
     else if(f.tagName==='SELECT'){if(f.options.length<2){rows.push([label,'只有一个选项，未试探','','','','']);continue;}
      f.selectedIndex=(f.selectedIndex+1)%f.options.length;desc='选项 → '+f.value;}
     else{const mn=f.min!==''?+f.min:null,mx=f.max!==''?+f.max:null,cur=parseFloat(f.value)||0;
      let step=(mn!=null&&mx!=null)?Math.max((mx-mn)/10,0.01):Math.max(Math.abs(cur)*0.1,1);
      let v=cur+step;if(mx!=null&&v>mx)v=cur-step;if(mn!=null&&v<mn)v=mn;
      f.value=String(Math.round(v*100)/100);desc=cur+' → '+f.value;}
     f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}));
     await hxWait();const after=hxMeasure();
     rows.push([label,desc,hxDelta(before,after),after.textLen,after.nodes,after.h]);
     if(f.type==='checkbox')f.checked=origChecked;
     else if(f.tagName==='SELECT')f.selectedIndex=origIdx;
     else f.value=origVal;
     f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}));
     await hxWait();}
   }else{modeNote='本作无外部参数、预览区也无可调控件，已做预览尺寸扫描（试探后恢复原尺寸）。';
    const origW=frame.style.width,origMW=frame.style.maxWidth;
    for(const w of[320,360,390,430]){const before=hxMeasure();
     frame.style.width=w+'px';frame.style.maxWidth='100%';await hxWait();const after=hxMeasure();
     rows.push(['预览宽度',w+'px（实际 '+after.w+'px）',hxDelta(before,after),after.textLen,after.nodes,after.h]);}
    frame.style.width=origW;frame.style.maxWidth=origMW;await hxWait();}}
 if(needRestore)applyState(preState,false);
 }catch(e){modeNote+=' 扫描中断：'+e.message+'（已试探项见下，参数已尝试恢复）';
  p.params.forEach(x=>{const inp=document.querySelector('[data-k="'+x.key+'"]');
   if(inp&&+inp.value!==params[x.key]){inp.value=params[x.key];inp.dispatchEvent(new Event('input',{bubbles:true}));}});}
 hxScanRows=rows;
 out.innerHTML='<div style="margin-bottom:10px">'+esc(modeNote)+'</div>'
  +'<div class="hx-table-wrap"><table class="hx-table"><thead><tr><th>对象</th><th>试探</th><th>预览区变化量</th><th>文本字数</th><th>节点</th><th>高度px</th></tr></thead><tbody>'
  +rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(String(c))+'</td>').join('')+'</tr>').join('')
  +'</tbody></table></div>';
 csvBtn.disabled=!rows.length;btn.disabled=false;};
$('#hx-scan-csv').onclick=()=>{if(!hxScanRows.length)return;
 const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const csv='\ufeff对象,试探,预览区变化量,文本字数,节点数,高度px\n'+hxScanRows.map(r=>r.map(q).join(',')).join('\n');
 hxDownload(p.id+'-sensitivity.csv',csv,'text/csv;charset=utf-8');toast('扫描表 CSV 已导出');};
/* H3 本作标签 */
const loadAllTags=()=>store.get('ml2_tags',{});
function renderTags(){const all=loadAllTags(),mine=all[p.id]||[];
 const list=$('#hx-tag-list'),same=$('#hx-tag-same');if(!list)return;
 list.innerHTML=mine.length?mine.map(t=>'<span class="hx-chip">'+esc(t)
  +'<button data-hx-tag-del="'+esc(t)+'" aria-label="删除标签 '+esc(t)+'">×</button></span>').join('')
  :'<span style="color:var(--sub)">还没有自定义标签。</span>';
 list.querySelectorAll('[data-hx-tag-del]').forEach(b=>b.onclick=()=>{const a=loadAllTags();
  a[p.id]=(a[p.id]||[]).filter(t=>t!==b.dataset.hxTagDel);store.set('ml2_tags',a);renderTags();toast('标签已删除');});
 const groups=mine.map(t=>({t,others:PROJECTS.filter(q=>q.id!==p.id&&(all[q.id]||[]).includes(t))})).filter(g=>g.others.length);
 same.innerHTML=!mine.length?'给本作打标签后，给别的作品打相同标签，这里会出现同标签作品跳转。'
  :groups.length?'同标签作品：'+groups.map(g=>'「'+esc(g.t)+'」'+g.others.map(q=>'<a href="#/p/'+q.id+'" style="color:var(--acc)">'+esc(q.name)+'</a>').join('、')).join('；')
  :'已打 '+mine.length+' 个标签，暂无同标签作品（给别的作品打相同标签后会出现在这里）。';}
renderTags();
$('#hx-tag-add').onclick=()=>{const inp=$('#hx-tag-input'),t=(inp.value||'').trim().slice(0,20);
 if(!t){toast('先输入标签名');return;}
 const a=loadAllTags(),mine=a[p.id]||[];
 if(mine.includes(t)){toast('这个标签已经有了');return;}
 if(mine.length>=20){toast('标签已达 20 个上限');return;}
 a[p.id]=[...mine,t];store.set('ml2_tags',a);inp.value='';renderTags();toast('标签「'+t+'」已添加');};
/* H4 离线单文件包 */
$('#hx-offline-dl').onclick=()=>{const st=captureState(),when=hxTime(Date.now());
 const previewText=(frame.innerText||'').trim().slice(0,800);
 const html='<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8">'
  +'<meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(p.name)+' · MiniLab 离线包</title>'
  +'<style>body{font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:#f6f7fb;color:#1c1e26;margin:0;padding:24px 16px;line-height:1.7}'
  +'main{max-width:680px;margin:0 auto;background:#fff;border:1px solid #e4e6f0;border-radius:18px;padding:28px 24px}'
  +'h1{font-size:26px;margin:0 0 8px}h2{font-size:17px;margin:26px 0 8px}.sub{color:#5b6070}'
  +'table{border-collapse:collapse;width:100%}td,th{border:1px solid #e4e6f0;padding:8px 12px;text-align:left}'
  +'pre{white-space:pre-wrap;background:#f6f7fb;border-radius:12px;padding:14px;overflow-wrap:anywhere}'
  +'a{color:#5b5bd6;overflow-wrap:anywhere}</style></head><body><main>'
  +'<h1>'+esc(p.name)+'</h1><p class="sub">'+esc(p.desc)+'</p>'
  +'<p>分类：'+esc(catById(p.cat).name)+' / '+esc(p.sub)+'　适用场景：'+esc(p.scene)+'</p>'
  +'<p>技术实现：'+esc(p.tech)+'　难度：'+esc(p.difficulty)+'　平台：'+esc(p.platform.join('、'))+'</p>'
  +'<h2>保存时的当前参数</h2><table><tr><th>参数</th><th>值</th></tr>'
  +(p.params.length?p.params.map(x=>'<tr><td>'+esc(x.label)+'</td><td>'+esc(String(st.params[x.key]))+'（范围 '+x.min+'–'+x.max+'）</td></tr>').join('')
   :'<tr><td colspan="2">无外部参数，通过预览区内控件操作；保存时预览区控件 '+st.stage.length+' 项、操作步骤 '+st.clicks.length+' 步</td></tr>')
  +'</table>'
  +(previewText?'<h2>保存时预览区文字摘录</h2><pre>'+esc(previewText)+'</pre>':'')
  +'<h2>在线直达链接</h2><p><a href="'+esc(hxDirectUrl())+'">'+esc(hxDirectUrl())+'</a></p>'
  +'<p class="sub">本文件由 MiniLab 微效工坊生成于 '+esc(when)+'，为自包含离线包，断网可读；交互体验请打开上方在线链接。</p>'
  +'</main></body></html>';
 hxDownload(p.id+'-offline.html',html,'text/html;charset=utf-8');toast('离线单文件包已下载');};
/* H5 作品说明书 */
function hxManual(){const st=captureState(),done=gxItems.filter((_,i)=>gxChecked[i]).length;
 const mine=loadAllTags()[p.id]||[],snaps=loadSnaps();
 return '# '+p.name+' · 作品说明书\n\n> '+p.desc+'\n\n'
  +'- 分类：'+catById(p.cat).name+' / '+p.sub+'\n- 适用场景：'+p.scene+'\n- 技术实现：'+p.tech
  +'\n- 实现难度：'+p.difficulty+'\n- 适用平台：'+p.platform.join('、')+'\n- 质量评分：'+p.score+' / 100\n- 许可证：'+p.license
  +'\n- 直达链接：'+hxDirectUrl()+'\n\n## 当前参数\n\n'
  +(p.params.length?'| 参数 | 当前值 | 范围 |\n|---|---|---|\n'+p.params.map(x=>'| '+x.label+' | '+st.params[x.key]+' | '+x.min+'–'+x.max+' |').join('\n')
   :'无外部参数，通过预览区内控件操作；当前预览区控件 '+st.stage.length+' 项，已记录操作步骤 '+st.clicks.length+' 步。')
  +'\n\n## 操作路径\n\n1. 打开直达链接进入本作品详情页。\n2. 在预览区直接点击、拖动、输入，效果实时生效。\n'
  +'3. '+(p.params.length?'在「参数调整」面板拖动滑杆调参，下方代码同步更新。':'操作预览区内控件完成核心流程。')
  +'\n4. 「我的方案」可命名保存/导入导出当前状态；「交付与体检」可生成状态分享链接、做性能与触控体检。\n'
  +'5. 「复现与对照」可打快照时间点、扫描参数灵敏度、打标签、下载离线包与本说明书。\n'
  +'\n## 验收清单状态\n\n进度 '+done+'/'+gxItems.length+'（'+Math.round(done/gxItems.length*100)+'%）\n\n'
  +gxItems.map((t,i)=>(gxChecked[i]?'- [x] ':'- [ ] ')+t).join('\n')
  +'\n\n## 我的标记\n\n- 自定义标签：'+(mine.length?mine.join('、'):'（无）')
  +'\n- 快照时间点：'+snaps.length+' 个'+(snaps.length?'，最近一次 '+hxTime(snaps[0].ts):'')
  +'\n\n---\n说明书由 MiniLab 微效工坊生成于 '+hxTime(Date.now())+'，参数为生成时刻的当前值。\n';}
$('#hx-manual-dl').onclick=()=>{hxDownload(p.id+'-manual.md',hxManual(),'text/markdown;charset=utf-8');
 $('#hx-manual-msg').textContent='说明书已下载（'+p.id+'-manual.md），含当前参数与验收清单状态。';toast('说明书已下载');};
$('#hx-manual-copy').onclick=async()=>{const text=hxManual(),msg=$('#hx-manual-msg');
 try{await navigator.clipboard.writeText(text);msg.textContent='说明书已复制到剪贴板，可直接粘贴。';toast('已复制到剪贴板');}
 catch(e){try{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';
   document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();
   msg.textContent=ok?'说明书已复制到剪贴板（降级复制）。':'复制失败：浏览器拒绝了剪贴板访问，请改用「下载 Markdown 说明书」。';
   toast(ok?'已复制':'复制失败，请下载说明书');}
  catch(e2){msg.textContent='复制失败：'+e2.message+'，请改用「下载 Markdown 说明书」。';toast('复制失败，请下载说明书');}}};
/* ===== 演示与复盘：基线差异/演示模式/批注笔记/嵌入代码/个人评分（2026-12-31 02点轮新增） ===== */
if(!document.getElementById('ix-style')){const ixCss=document.createElement('style');ixCss.id='ix-style';
 ixCss.textContent='.ix-table-wrap{overflow-x:auto;max-width:100%}'
 +'.ix-table{border-collapse:collapse;width:100%;font-size:13px}'
 +'.ix-table th,.ix-table td{border:1px solid var(--line);padding:8px 10px;text-align:left;white-space:nowrap}'
 +'.ix-table tr.ix-changed td{background:var(--card2);font-weight:700;color:var(--ink)}'
 +'.ix-demo-zoom{position:fixed!important;inset:0;z-index:999;overflow:auto;background:var(--bg);padding:12px;box-sizing:border-box}'
 +'.ix-demo-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:12px 14px;margin-bottom:12px;border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink)}'
 +'.ix-demo-time{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums;min-width:86px}'
 +'.ix-star{min-width:52px;min-height:52px;padding:8px 0;font-size:24px;line-height:1;justify-content:center}'
 +'.ix-star.on{color:#f59e0b;border-color:#f59e0b}'
 +'.ix-note-item{border:1px solid var(--line);border-radius:14px;padding:12px 14px;overflow-wrap:anywhere}'
 +'.ix-embed-box{border:2px dashed var(--acc);border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;box-sizing:border-box;overflow-wrap:anywhere}'
 +'.ix-embed-box.dark{background:#171a26;color:#e8eaf2}.ix-embed-box.light{background:var(--card2);color:var(--ink)}';
 document.head.appendChild(ixCss);}
const ixValidObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
/* I1 基线差异对比 */
const ixBaseKey='ml2_ix_base_'+p.id;
const ixFieldLabel=(f,i)=>((f.getAttribute&&f.getAttribute('aria-label'))||f.placeholder||f.name
 ||(f.tagName==='SELECT'?'下拉框':f.type==='checkbox'?'开关':f.type==='radio'?'单选':f.type==='range'?'滑杆':f.type==='number'?'数字框':'输入框'))+' #'+(i+1);
const ixFieldVal=f=>(f.type==='checkbox'||f.type==='radio')?(f.checked?'开':'关'):String(f.value);
function ixSnapshot(){const st=captureState();
 return{ts:Date.now(),params:st.params||{},
  stage:stageFields().map((f,i)=>({label:ixFieldLabel(f,i),v:ixFieldVal(f)})),
  clicks:(st.clicks||[]).length,textLen:(frame.innerText||'').length,nodes:frame.querySelectorAll('*').length,
  w:frame.clientWidth,h:frame.clientHeight,fx:st.fx==null?null:st.fx};}
function ixBaseRows(base){const cur=ixSnapshot(),rows=[];
 const push=(name,b,c)=>{const bn=parseFloat(b),cn=parseFloat(c);
  const numeric=String(b).trim()!==''&&String(c).trim()!==''&&isFinite(bn)&&isFinite(cn)&&/^-?\d+(\.\d+)?$/.test(String(b).trim())&&/^-?\d+(\.\d+)?$/.test(String(c).trim());
  const diff=numeric?Math.round((cn-bn)*100)/100:null;
  const pct=numeric&&bn!==0?Math.round((cn-bn)/Math.abs(bn)*1000)/10:null;
  rows.push({name,b:String(b),c:String(c),diff,pct,changed:String(b)!==String(c)});};
 if(p.params.length)p.params.forEach(x=>push(x.label,base.params?base.params[x.key]:'—',cur.params[x.key]));
 else{const n=Math.max((base.stage||[]).length,cur.stage.length);
  for(let i=0;i<n;i++){const b=(base.stage||[])[i],c=cur.stage[i];
   push((c&&c.label)||(b&&b.label)||('控件 #'+(i+1)),b?b.v:'（无）',c?c.v:'（无）');}
  push('预览区控件数量',(base.stage||[]).length,cur.stage.length);
  push('已记录操作步骤',base.clicks||0,cur.clicks);
  push('预览区文本字数',base.textLen||0,cur.textLen);
  push('预览区节点数',base.nodes||0,cur.nodes);
  push('预览区宽度px',base.w||0,cur.w);
  push('预览区高度px',base.h||0,cur.h);
  push('色相变体°',base.fx==null?'无':base.fx,cur.fx==null?'无':cur.fx);}
 return rows;}
let ixBaseHtml='';
function ixRenderBase(){const out=$('#ix-base-out');if(!out)return;
 const base=store.get(ixBaseKey,null);
 const valid=ixValidObj(base)&&(base.params||base.stage);
 $('#ix-base-csv').disabled=!valid;$('#ix-base-clear').disabled=!valid;
 if(!valid){if(base!=null)localStorage.removeItem(ixBaseKey);
  out.textContent='尚未锁定基线。调到一个满意的状态，点「锁定当前为基线」，再改参数或预览区控件，这里会实时列出差异。';ixBaseHtml='';return;}
 const rows=ixBaseRows(base),changed=rows.filter(r=>r.changed).length;
 const html='<div style="margin-bottom:10px">基线锁定于 '+esc(hxTime(base.ts))+' · 共对比 '+rows.length+' 项，其中 <b>'+changed+' 项已变化</b>'
  +(changed?'（高亮行）':'，与基线一致')+'。</div>'
  +'<div class="ix-table-wrap"><table class="ix-table"><thead><tr><th>参数</th><th>基线</th><th>当前</th><th>差值</th><th>变化%</th></tr></thead><tbody>'
  +rows.map(r=>'<tr'+(r.changed?' class="ix-changed"':'')+'><td>'+esc(r.name)+'</td><td>'+esc(r.b)+'</td><td>'+esc(r.c)+'</td><td>'
   +(r.diff==null?'—':(r.diff>0?'+':'')+r.diff)+'</td><td>'+(r.pct==null?'—':(r.pct>0?'+':'')+r.pct+'%')+'</td></tr>').join('')
  +'</tbody></table></div>';
 if(html!==ixBaseHtml){out.innerHTML=html;ixBaseHtml=html;}}
$('#ix-base-lock').onclick=()=>{store.set(ixBaseKey,ixSnapshot());ixBaseHtml='';ixRenderBase();
 toast('已锁定当前状态为基线，改动会实时列出差异');};
$('#ix-base-clear').onclick=()=>{localStorage.removeItem(ixBaseKey);ixRenderBase();toast('基线已清除');};
$('#ix-base-csv').onclick=()=>{const base=store.get(ixBaseKey,null);if(!ixValidObj(base))return;
 const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const csv='\ufeff参数,基线,当前,差值,变化%\n'+ixBaseRows(base).map(r=>[r.name,r.b,r.c,
  r.diff==null?'':r.diff,r.pct==null?'':r.pct+'%'].map(q).join(',')).join('\n');
 hxDownload(p.id+'-baseline-diff.csv',csv,'text/csv;charset=utf-8');toast('差异 CSV 已导出');};
ixRenderBase();
const ixBaseTimer=setInterval(()=>{if(!document.getElementById('ix-panel')){clearInterval(ixBaseTimer);return;}
 if(store.get(ixBaseKey,null))ixRenderBase();},800);
frame.addEventListener('input',()=>setTimeout(ixRenderBase,60),true);
frame.addEventListener('change',()=>setTimeout(ixRenderBase,60),true);
frame.addEventListener('click',()=>setTimeout(ixRenderBase,120),true);
document.querySelectorAll('#params input').forEach(inp=>inp.addEventListener('input',()=>setTimeout(ixRenderBase,60)));
/* I2 演示模式 */
const ixStage=document.querySelector('.stage');
let ixDemoElapsed=0,ixDemoStartAt=0,ixDemoRunning=false,ixDemoTimer=null,ixDemoActive=false;
const ixDemoFmt=ms=>{const s=Math.floor(ms/1000);
 return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
const ixDemoBar=document.createElement('div');ixDemoBar.id='ix-demo-bar';ixDemoBar.className='ix-demo-bar';ixDemoBar.hidden=true;
ixDemoBar.innerHTML='<span style="font-weight:700">演示中 · '+esc(p.name)+'</span>'
 +'<span class="ix-demo-time" id="ix-demo-time" aria-live="off">00:00</span>'
 +'<button class="btn gx-btn" id="ix-demo-toggle">暂停计时</button>'
 +'<button class="btn gx-btn" id="ix-demo-reset">清零</button>'
 +'<span style="flex:1"></span><button class="btn primary gx-btn" id="ix-demo-exit">退出演示</button>';
if(ixStage)ixStage.insertBefore(ixDemoBar,ixStage.firstChild);
function ixDemoPaint(){const t=document.getElementById('ix-demo-time');
 if(t)t.textContent=ixDemoFmt(ixDemoElapsed+(ixDemoRunning?Date.now()-ixDemoStartAt:0));
 const tg=document.getElementById('ix-demo-toggle');if(tg)tg.textContent=ixDemoRunning?'暂停计时':'开始计时';}
function ixDemoSetRunning(on){if(on===ixDemoRunning)return;
 if(on){ixDemoStartAt=Date.now();ixDemoRunning=true;
  clearInterval(ixDemoTimer);ixDemoTimer=setInterval(()=>{if(!document.getElementById('ix-panel')){clearInterval(ixDemoTimer);return;}ixDemoPaint();},200);}
 else{ixDemoElapsed+=Date.now()-ixDemoStartAt;ixDemoRunning=false;clearInterval(ixDemoTimer);}
 ixDemoPaint();}
function ixDemoExit(){if(!ixDemoActive)return;ixDemoActive=false;
 ixDemoSetRunning(false);ixDemoBar.hidden=true;
 if(ixStage)ixStage.classList.remove('ix-demo-zoom');
 if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});
 const msg=$('#ix-demo-msg');if(msg)msg.textContent='已退出演示，本次计时 '+ixDemoFmt(ixDemoElapsed)+'。再点「进入演示模式」可继续（计时保留，可清零）。';}
$('#ix-demo-enter').onclick=async()=>{if(!ixStage){toast('预览区未就绪');return;}
 ixDemoActive=true;ixDemoBar.hidden=false;ixDemoSetRunning(true);
 let mode='页面内放大';
 try{if(ixStage.requestFullscreen){await ixStage.requestFullscreen();mode='全屏';}
  else throw new Error('no-fullscreen');}
 catch(e){ixStage.classList.add('ix-demo-zoom');mode='页面内放大（浏览器未允许全屏，已降级）';}
 if(!document.fullscreenElement&&mode==='全屏'){ixStage.classList.add('ix-demo-zoom');mode='页面内放大（全屏未生效，已降级）';}
 $('#ix-demo-msg').textContent='演示模式已开启（'+mode+'），计时进行中；按 Esc 或点「退出演示」恢复。';
 const ex=document.getElementById('ix-demo-exit');if(ex)ex.focus();};
ixDemoBar.querySelector('#ix-demo-toggle').onclick=()=>ixDemoSetRunning(!ixDemoRunning);
ixDemoBar.querySelector('#ix-demo-reset').onclick=()=>{ixDemoElapsed=0;
 if(ixDemoRunning)ixDemoStartAt=Date.now();ixDemoPaint();};
ixDemoBar.querySelector('#ix-demo-exit').onclick=ixDemoExit;
document.addEventListener('fullscreenchange',()=>{if(ixDemoActive&&!document.fullscreenElement)ixDemoExit();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ixDemoActive&&!document.fullscreenElement)ixDemoExit();});
/* I3 批注笔记 */
const ixNoteKey='ml2_ix_notes_'+p.id;
const ixLoadNotes=()=>{const v=store.get(ixNoteKey,[]);
 return Array.isArray(v)?v.filter(n=>ixValidObj(n)&&typeof n.body==='string'):[];};
let ixEditingNote=null;
function ixRenderNotes(){const list=ixLoadNotes(),box=$('#ix-note-list');if(!box)return;
 box.innerHTML=list.length?list.map(n=>'<div class="ix-note-item"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'
  +'<b style="flex:1;min-width:120px">'+esc(n.title||'（无标题）')+'</b>'
  +'<span style="color:var(--sub);font-size:13px">'+esc(hxTime(n.updated||n.ts))+'</span>'
  +'<button class="btn gx-btn" data-ix-note-edit="'+esc(String(n.id))+'">编辑</button>'
  +'<button class="btn gx-btn" data-ix-note-del="'+esc(String(n.id))+'">删除</button></div>'
  +'<div style="color:var(--sub);line-height:1.7;margin-top:6px;white-space:pre-wrap">'+esc(n.body)+'</div></div>').join('')
 :'<p style="color:var(--sub);margin:0">还没有批注。写下第一条，保存后按作品存在本机。</p>';
 box.querySelectorAll('[data-ix-note-edit]').forEach(b=>b.onclick=()=>{const n=ixLoadNotes().find(x=>String(x.id)===b.dataset.ixNoteEdit);
  if(!n)return;ixEditingNote=n.id;$('#ix-note-title').value=n.title||'';$('#ix-note-body').value=n.body;
  $('#ix-note-save').textContent='保存修改';$('#ix-note-cancel').hidden=false;
  $('#ix-note-msg').textContent='正在编辑这条笔记，改完点「保存修改」。';$('#ix-note-body').focus();});
 box.querySelectorAll('[data-ix-note-del]').forEach(b=>b.onclick=()=>{
  store.set(ixNoteKey,ixLoadNotes().filter(x=>String(x.id)!==b.dataset.ixNoteDel));
  if(String(ixEditingNote)===b.dataset.ixNoteDel)ixNoteResetForm();
  ixRenderNotes();$('#ix-note-msg').textContent='笔记已删除。';toast('笔记已删除');});}
function ixNoteResetForm(){ixEditingNote=null;$('#ix-note-title').value='';$('#ix-note-body').value='';
 $('#ix-note-save').textContent='添加笔记';$('#ix-note-cancel').hidden=true;}
$('#ix-note-save').onclick=()=>{const title=($('#ix-note-title').value||'').trim().slice(0,80);
 const body=($('#ix-note-body').value||'').trim().slice(0,4000);
 if(!body){$('#ix-note-msg').textContent='笔记正文不能为空，已拒绝保存。先写点内容再保存。';toast('笔记正文不能为空');$('#ix-note-body').focus();return;}
 const list=ixLoadNotes();
 if(ixEditingNote!=null){const n=list.find(x=>String(x.id)===String(ixEditingNote));
  if(n){n.title=title;n.body=body;n.updated=Date.now();}
  store.set(ixNoteKey,list);ixNoteResetForm();ixRenderNotes();
  $('#ix-note-msg').textContent='笔记已更新并保存到本机。';toast('笔记已更新');}
 else{list.unshift({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),title,body,ts:Date.now(),updated:Date.now()});
  store.set(ixNoteKey,list.slice(0,200));ixNoteResetForm();ixRenderNotes();
  $('#ix-note-msg').textContent='笔记已添加（共 '+Math.min(list.length,200)+' 条），按作品保存在本机。';toast('笔记已添加');}};
$('#ix-note-cancel').onclick=()=>{ixNoteResetForm();$('#ix-note-msg').textContent='已取消编辑。';};
$('#ix-note-export').onclick=()=>{const list=ixLoadNotes();
 if(!list.length){$('#ix-note-msg').textContent='还没有笔记可导出，先添加一条。';toast('暂无笔记');return;}
 const md='# '+p.name+' · 批注笔记\n\n> 作品直达链接：https://jk1186439-dotcom.github.io/minilab-web/#/p/'+p.id
  +'\n> 共 '+list.length+' 条，导出于 '+hxTime(Date.now())+'\n\n'
  +list.map(n=>'## '+(n.title||'（无标题）')+'\n\n- 时间：'+hxTime(n.updated||n.ts)+'\n\n'+n.body+'\n').join('\n');
 hxDownload(p.id+'-notes.md',md,'text/markdown;charset=utf-8');
 $('#ix-note-msg').textContent='全部 '+list.length+' 条笔记已导出为 Markdown。';toast('笔记 Markdown 已导出');};
ixRenderNotes();
/* I4 嵌入代码生成器 */
function ixEmbedPaint(fromChange){const wIn=$('#ix-embed-w'),hIn=$('#ix-embed-h'),th=$('#ix-embed-theme').value;
 let w=Math.round(parseFloat(wIn.value)),h=Math.round(parseFloat(hIn.value));const notes=[];
 if(!isFinite(w)){w=800;notes.push('宽度不是数字，已恢复 800');}
 if(!isFinite(h)){h=600;notes.push('高度不是数字，已恢复 600');}
 if(w<200||w>1600){const c=Math.min(1600,Math.max(200,w));notes.push('宽度 '+w+' 超出 200–1600，已钳制为 '+c);w=c;}
 if(h<200||h>1200){const c=Math.min(1200,Math.max(200,h));notes.push('高度 '+h+' 超出 200–1200，已钳制为 '+c);h=c;}
 if(fromChange){wIn.value=w;hIn.value=h;}
 const src='https://jk1186439-dotcom.github.io/minilab-web/#/p/'+p.id;
 const code='<iframe src="'+src+'" width="'+w+'" height="'+h+'" data-theme="'+th+'" title="'+p.name.replace(/"/g,'&quot;')+' · MiniLab 微效工坊" loading="lazy" style="border:0;border-radius:16px;max-width:100%" allowfullscreen></iframe>';
 $('#ix-embed-code').value=code;
 const scale=Math.min(1,340/w);
 $('#ix-embed-preview').innerHTML='<div class="ix-embed-box '+th+'" style="width:'+Math.round(w*scale)+'px;max-width:100%;height:'+Math.max(64,Math.round(h*scale))+'px">'
  +'<div><b>'+esc(p.name)+'</b><br>'+w+' × '+h+' · '+(th==='dark'?'深色':'浅色')+'主题<br><span style="font-size:13px;opacity:.75">尺寸示意（按比例缩放，非真实嵌套）</span></div></div>';
 if(notes.length)$('#ix-embed-msg').textContent=notes.join('；')+'。';
 else if(fromChange)$('#ix-embed-msg').textContent='嵌入代码已按 '+w+' × '+h+' · '+(th==='dark'?'深色':'浅色')+'更新。';
 return code;}
['ix-embed-w','ix-embed-h'].forEach(id=>{const el=document.getElementById(id);
 el.addEventListener('input',()=>ixEmbedPaint(false));
 el.addEventListener('change',()=>ixEmbedPaint(true));});
$('#ix-embed-theme').addEventListener('change',()=>ixEmbedPaint(true));
$('#ix-embed-copy').onclick=()=>copyText(ixEmbedPaint(true));
ixEmbedPaint(false);
/* I5 个人评分复盘 */
const ixRateKey='ml2_ix_ratings';
const ixLoadRatings=()=>{const v=store.get(ixRateKey,{});
 if(!ixValidObj(v))return{};
 const out={};Object.entries(v).forEach(([k,r])=>{if(ixValidObj(r)&&r.stars>=1&&r.stars<=5)
  out[k]={stars:Math.round(r.stars),review:String(r.review||''),ts:r.ts||0};});
 return out;};
let ixPendingStars=0;
function ixPaintStars(){document.querySelectorAll('[data-ix-star]').forEach(b=>{const n=+b.dataset.ixStar;
  b.textContent=n<=ixPendingStars?'★':'☆';b.classList.toggle('on',n<=ixPendingStars);
  b.setAttribute('aria-pressed',n===ixPendingStars?'true':'false');});
 $('#ix-rate-label').textContent=ixPendingStars?('已选 '+ixPendingStars+' 星，点「保存评分」生效'):'尚未评分';}
function ixRenderRateStats(){const all=ixLoadRatings();
 const entries=Object.entries(all).filter(([id])=>byId(id));
 const avg=entries.length?entries.reduce((s,[,r])=>s+r.stars,0)/entries.length:0;
 const top=entries.slice().sort((a,b)=>b[1].stars-a[1].stars||b[1].ts-a[1].ts)[0];
 $('#ix-rate-stats').textContent=entries.length
  ?'全馆已评分 '+entries.length+' 件 · 平均 '+avg.toFixed(1)+' 星 · 最高分：「'+byId(top[0]).name+'」'+top[1].stars+' 星'
   +(all[p.id]?' · 本作当前 '+all[p.id].stars+' 星'+(all[p.id].review?'，复盘：「'+all[p.id].review+'」':''):' · 本作尚未评分')
  :'全馆还没有评分。给本作打第一颗星，统计会出现在这里。';}
document.querySelectorAll('[data-ix-star]').forEach(b=>b.onclick=()=>{ixPendingStars=+b.dataset.ixStar;ixPaintStars();});
$('#ix-rate-save').onclick=()=>{if(!ixPendingStars){$('#ix-rate-msg').textContent='先点选 1–5 星，再保存评分。';toast('先选星级');return;}
 const all=ixLoadRatings();
 all[p.id]={stars:ixPendingStars,review:($('#ix-rate-review').value||'').trim().slice(0,200),ts:Date.now()};
 store.set(ixRateKey,all);ixRenderRateStats();
 $('#ix-rate-msg').textContent='已保存本作评分 '+ixPendingStars+' 星'+(all[p.id].review?'，复盘已记录':'')+'，可随时修改后重新保存。';
 toast('评分已保存');};
$('#ix-rate-clear').onclick=()=>{const all=ixLoadRatings();
 if(!all[p.id]){$('#ix-rate-msg').textContent='本作还没有评分，无需清除。';return;}
 delete all[p.id];store.set(ixRateKey,all);ixPendingStars=0;$('#ix-rate-review').value='';
 ixPaintStars();ixRenderRateStats();$('#ix-rate-msg').textContent='本作评分已清除，全馆统计已更新。';toast('本作评分已清除');};
$('#ix-rate-export').onclick=()=>{const all=ixLoadRatings();
 const list=Object.entries(all).filter(([id])=>byId(id)).map(([id,r])=>({id,name:byId(id).name,
  stars:r.stars,review:r.review,ratedAt:r.ts?new Date(r.ts).toISOString():null}))
  .sort((a,b)=>b.stars-a.stars);
 hxDownload('minilab-my-ratings.json',JSON.stringify({app:'minilab-my-ratings',exportedAt:new Date().toISOString(),
  count:list.length,average:list.length?Math.round(list.reduce((s,r)=>s+r.stars,0)/list.length*10)/10:null,ratings:list},null,2),
  'application/json;charset=utf-8');
 $('#ix-rate-msg').textContent='已导出全馆 '+list.length+' 件评分 JSON。';toast('评分 JSON 已导出');};
(function ixInitRate(){const mine=ixLoadRatings()[p.id];
 if(mine){ixPendingStars=mine.stars;$('#ix-rate-review').value=mine.review||'';}
 ixPaintStars();ixRenderRateStats();})();
/* ===== 迁移与协作：变更日志/键盘调参/打印报告/全量迁移包/对比篮（2026-12-31 04点轮新增） ===== */
if(!document.getElementById('jx-style')){const jxCss=document.createElement('style');jxCss.id='jx-style';
 jxCss.textContent='.jx-log-row{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.6;overflow-wrap:anywhere}'
 +'.jx-log-row time{color:var(--sub);font-variant-numeric:tabular-nums;flex:none}'
 +'.jx-log-row .jx-from{color:var(--sub);text-decoration:line-through}'
 +'.jx-report{border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--card);color:var(--ink);line-height:1.7;overflow-wrap:anywhere}'
 +'.jx-report h4{margin:0 0 6px;font-size:18px}.jx-report h5{margin:14px 0 6px;font-size:14px}'
 +'.jx-report p{margin:4px 0;color:var(--sub);font-size:14px}'
 +'.jx-table-wrap{overflow-x:auto;max-width:100%}'
 +'.jx-table{border-collapse:collapse;width:100%;font-size:13px}'
 +'.jx-table th,.jx-table td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top;overflow-wrap:anywhere}'
 +'.jx-basket-summary{min-width:150px;color:var(--sub)}'
 +'@media print{body.jx-printing *{visibility:hidden!important}'
 +'body.jx-printing #jx-report,body.jx-printing #jx-report *{visibility:visible!important}'
 +'body.jx-printing #jx-report{position:absolute!important;left:0;top:0;width:100%;box-sizing:border-box;'
 +'background:#fff!important;color:#111!important;border:0;border-radius:0;padding:24px}'
 +'body.jx-printing #jx-report p{color:#333!important}'
 +'body.jx-printing #jx-report th,body.jx-printing #jx-report td{border-color:#bbb!important;color:#111!important}}';
 document.head.appendChild(jxCss);}
const jxPanelEl=$('#jx-panel');
const jxTrunc=(s,n)=>{s=String(s);return s.length>n?s.slice(0,n)+'…':s;};
/* J1 参数变更日志 */
const jxLogKey='jx-changelog-'+p.id;
let jxLog=(()=>{const v=store.get(jxLogKey,[]);
 return Array.isArray(v)?v.filter(e=>e&&typeof e.name==='string'):[];})();
function jxSnapshotMap(){const map={};
 p.params.forEach(x=>{const inp=document.querySelector('[data-k="'+x.key+'"]');
  map['参数|'+x.label]=String(inp?inp.value:params[x.key]);});
 stageFields().forEach((f,i)=>{map['预览区控件|'+ixFieldLabel(f,i)]
  =f.type==='password'?'•••':jxTrunc(ixFieldVal(f),60);});
 map['预览区|预览区操作步骤（步）']=String(recordedClicks.length);
 const fx=frame.dataset.gxFx;map['预览区|色相变体']=fx==null?'无':'+'+fx+'°';
 return map;}
let jxBaseline=jxSnapshotMap(),jxLogRenderAt=0;
function jxRenderLog(){const box=$('#jx-log-list'),cnt=$('#jx-log-count');if(!box)return;
 const noCtrl=!p.params.length&&!stageFields().length;
 cnt.textContent=jxLog.length?('共 '+jxLog.length+' 条变更记录（最新在上'+(jxLog.length>30?'，只显示最近 30 条，导出 CSV 含全部':'')+'），按作品保存在本机。')
  :(noCtrl?'本作无外部参数、预览区也无可记录控件；操作预览区或用「种子随机」生成变体后，这里会记录操作步骤与变体变化。暂无记录时也可导出空日志 CSV 说明。'
   :'暂无变更记录。拖动参数滑杆或操作预览区控件后，每次变化会自动记在这里。');
 box.innerHTML=jxLog.length?jxLog.slice(-30).reverse().map(e=>'<div class="jx-log-row"><time>'
  +esc(hxTime(e.ts))+'</time><span>'+esc(e.src||'')+' · <b>'+esc(e.name)+'</b></span>'
  +'<span><span class="jx-from">'+esc(String(e.from))+'</span> → <b>'+esc(String(e.to))+'</b></span></div>').join('')
  :'<p style="color:var(--sub);margin:0">（空日志）</p>';
 jxLogRenderAt=Date.now();}
function jxScan(){if(!document.contains(jxPanelEl))return;
 const cur=jxSnapshotMap();let changed=false,appended=false;
 Object.entries(cur).forEach(([k,v])=>{
  if(!(k in jxBaseline)){jxBaseline[k]=v;return;}
  if(jxBaseline[k]===v)return;
  const sep=k.indexOf('|'),src=k.slice(0,sep),name=k.slice(sep+1),from=jxBaseline[k];
  jxBaseline[k]=v;changed=true;
  const last=jxLog[jxLog.length-1],now=Date.now();
  if(last&&last.name===name&&last.src===src&&now-last.ts<1500){
   last.to=v;last.ts=now;
   if(last.to===last.from)jxLog.pop();
  }else{jxLog.push({ts:now,src,name,from,to:v});appended=true;
   if(jxLog.length>200)jxLog.splice(0,jxLog.length-200);}});
 Object.keys(jxBaseline).forEach(k=>{if(!(k in cur))delete jxBaseline[k];});
 if(changed){store.set(jxLogKey,jxLog);
  if(appended||Date.now()-jxLogRenderAt>600)jxRenderLog();
  jxKbdPaint();}
 jxRenderReport(false);}
let jxScanTimer=null;
const jxScanSoon=()=>{clearTimeout(jxScanTimer);jxScanTimer=setTimeout(jxScan,150);};
frame.addEventListener('input',jxScanSoon,true);
frame.addEventListener('change',jxScanSoon,true);
frame.addEventListener('click',jxScanSoon,true);
document.querySelectorAll('#params input').forEach(inp=>inp.addEventListener('input',jxScanSoon));
const jxInterval=setInterval(()=>{if(!document.contains(jxPanelEl)){clearInterval(jxInterval);return;}jxScan();},700);
$('#jx-log-csv').onclick=()=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const rows=jxLog.length?jxLog.map(e=>[hxTime(e.ts),e.src||'',e.name,e.from,e.to].map(q).join(','))
  :[['（空日志）','本作暂无参数变更记录：'+p.name+'（'+p.id+'）','','',''].map(q).join(',')];
 hxDownload(p.id+'-changelog.csv','\ufeff时间,来源,参数,旧值,新值\n'+rows.join('\n'),'text/csv;charset=utf-8');
 toast(jxLog.length?'变更日志 CSV 已导出（'+jxLog.length+' 条）':'已导出空日志 CSV（含说明行）');};
$('#jx-log-clear').onclick=()=>{jxLog=[];store.set(jxLogKey,jxLog);jxBaseline=jxSnapshotMap();
 jxRenderLog();toast('变更日志已清空');};
jxRenderLog();
/* J2 键盘调参 */
let jxKbdOn=false,jxKbdIdx=0;
const jxStep=x=>{const span=x.max-x.min,raw=span/20;
 /* 参数滑杆为整数步进，小范围（如列数 2–3）步进至少 1，否则按键会被滑杆吸附吞掉 */
 return span>=1?Math.max(1,Math.round(raw)):(Math.round(raw*100)/100||0.01);};
function jxKbdPaint(){const out=$('#jx-kbd-status'),btn=$('#jx-kbd-toggle');if(!out||!btn)return;
 btn.textContent=jxKbdOn?'关闭键盘调参':'开启键盘调参';
 btn.setAttribute('aria-pressed',jxKbdOn?'true':'false');
 if(!p.params.length){btn.disabled=true;
  out.textContent='本作无外部参数（通过预览区内控件操作），键盘调参不可用。变更日志、打印报告、迁移包与对比篮仍可正常使用。';return;}
 const x=p.params[jxKbdIdx],inp=document.querySelector('[data-k="'+x.key+'"]');
 out.textContent=(jxKbdOn?'键盘调参已开启。':'键盘调参未开启，点上方按钮开启。')
  +' 当前参数（'+(jxKbdIdx+1)+'/'+p.params.length+'）：'+x.label+' = '+(inp?inp.value:params[x.key])
  +'（范围 '+x.min+'–'+x.max+'，步进 '+jxStep(x)+'，默认值 '+x.val+'）。'
  +'快捷键：[ ] 切换参数 · - = 或 ← → 增减 · 0 复位当前参数。';}
function jxKbdApply(v){const x=p.params[jxKbdIdx];
 const inp=document.querySelector('[data-k="'+x.key+'"]');if(!inp)return;
 const nv=Math.min(x.max,Math.max(x.min,Math.round(v*100)/100));
 inp.value=nv;inp.dispatchEvent(new Event('input',{bubbles:true}));
 inp.dispatchEvent(new Event('change',{bubbles:true}));
 jxKbdPaint();jxScanSoon();}
$('#jx-kbd-toggle').onclick=()=>{if(!p.params.length)return;
 jxKbdOn=!jxKbdOn;jxKbdPaint();
 toast(jxKbdOn?'键盘调参已开启：[ ] 切换，- = 增减，0 复位':'键盘调参已关闭');};
document.addEventListener('keydown',e=>{
 if(!jxKbdOn||!p.params.length||!document.contains(jxPanelEl))return;
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const t=e.target;
 if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))return;
 const x=p.params[jxKbdIdx],inp=document.querySelector('[data-k="'+x.key+'"]');
 const cur=inp?+inp.value:params[x.key];
 if(e.key==='['||e.key===']'){e.preventDefault();
  jxKbdIdx=(jxKbdIdx+(e.key===']'?1:-1)+p.params.length)%p.params.length;jxKbdPaint();}
 else if(e.key==='-'||e.key==='_'||e.key==='ArrowLeft'){e.preventDefault();jxKbdApply(cur-jxStep(x));}
 else if(e.key==='='||e.key==='+'||e.key==='ArrowRight'){e.preventDefault();jxKbdApply(cur+jxStep(x));}
 else if(e.key==='0'){e.preventDefault();jxKbdApply(x.val);}});
jxKbdPaint();
/* J3 打印报告 */
let jxReportSig='';
function jxRenderReport(force){const box=$('#jx-report');if(!box)return;
 const st=captureState(),schemes=loadSchemes(),tags=loadAllTags()[p.id]||[];
 const rating=ixLoadRatings()[p.id],snaps=loadSnaps();
 const sig=JSON.stringify([st.params,st.stage.length,st.clicks.length,st.fx,
  schemes.map(s=>s.name),tags,rating||null,snaps.length,jxLog.length,favs.has(p.id)]);
 if(!force&&sig===jxReportSig)return;
 jxReportSig=sig;
 box.innerHTML='<h4>'+esc(p.name)+' · 作品报告</h4>'
  +'<p>'+esc(p.desc)+'</p>'
  +'<p>分类：'+esc(catById(p.cat).name)+' / '+esc(p.sub)+'　质量评分：'+p.score+' / 100'
  +'　难度：'+esc(p.difficulty)+'　平台：'+esc(p.platform.join('、'))+'</p>'
  +'<p>适用场景：'+esc(p.scene)+'</p><p>技术实现：'+esc(p.tech)+'</p>'
  +'<h5>当前参数</h5>'
  +(p.params.length?'<div class="jx-table-wrap"><table class="jx-table"><thead><tr><th>参数</th><th>当前值</th><th>范围</th><th>默认值</th></tr></thead><tbody>'
    +p.params.map(x=>'<tr><td>'+esc(x.label)+'</td><td>'+esc(String(st.params[x.key]))+'</td><td>'+x.min+'–'+x.max+'</td><td>'+x.val+'</td></tr>').join('')
    +'</tbody></table></div>'
   :'<p>无外部参数（通过预览区内控件操作）；当前预览区控件 '+st.stage.length+' 项，已记录操作步骤 '+st.clicks.length+' 步'
    +(st.fx!=null?'，色相变体 +'+st.fx+'°':'')+'。</p>')
  +'<h5>我的标记摘要</h5>'
  +'<p>命名方案：'+schemes.length+' 个'+(schemes.length?'（'+esc(schemes.map(s=>s.name).join('、'))+'）':'')
  +'　自定义标签：'+(tags.length?esc(tags.join('、')):'（无）')
  +'　快照：'+snaps.length+' 个　变更日志：'+jxLog.length+' 条　收藏：'+(favs.has(p.id)?'已收藏':'未收藏')+'</p>'
  +'<p>个人评分：'+(rating?rating.stars+' 星'+(rating.review?'，复盘：「'+esc(rating.review)+'」':''):'尚未评分')+'</p>'
  +'<p>直达链接：'+esc(hxDirectUrl())+'</p>'
  +'<p>报告生成于 '+esc(hxTime(Date.now()))+'（MiniLab 微效工坊 · 迁移与协作）</p>';}
$('#jx-report-refresh').onclick=()=>{jxRenderReport(true);toast('报告已按当前状态刷新');};
$('#jx-print-btn').onclick=()=>{jxRenderReport(true);
 document.body.classList.add('jx-printing');
 $('#jx-print-msg').textContent='已生成打印版报告（只印报告区），在打印对话框中可直接打印或另存为 PDF。';
 const done=()=>document.body.classList.remove('jx-printing');
 window.addEventListener('afterprint',done,{once:true});
 setTimeout(done,1500);
 try{window.print();}catch(e){done();
  $('#jx-print-msg').textContent='浏览器拒绝了打印调用：'+e.message+'。可改用浏览器菜单「打印」并只选报告区，或用「作品说明书」下载 Markdown。';}};
jxRenderReport(true);
/* J4 全量数据迁移包 */
const jxSharedKeys=['ml2_tags','ml2_ix_ratings','ml2_favs','jx-compare-basket'];
const jxOwnKey=k=>k.endsWith('_'+p.id)||k.endsWith('-'+p.id);
function jxRefreshDraftBox(){const d=store.get(draftKey,null);
 const box=$('#gx-draft-box'),rb=$('#gx-draft-restore'),cb=$('#gx-draft-clear');
 if(!box)return;
 if(d&&d.state){const when=hxTime(d.ts);
  box.textContent='发现上次自动保存的草稿（保存于 '+when+'）。';
  rb.hidden=false;cb.hidden=false;rb.textContent='恢复上次草稿（'+when+'）';
  rb.onclick=()=>{applyState(d.state,true,true);box.textContent='已恢复草稿（'+when+'）。继续改动会自动更新草稿。';rb.hidden=true;toast('草稿已恢复');};
  cb.onclick=()=>{localStorage.removeItem(draftKey);box.textContent='草稿已清除。改动参数或预览区控件后会重新自动存草稿。';rb.hidden=true;cb.hidden=true;toast('草稿已清除');};
 }else{box.textContent='改动参数或预览区控件后会自动存为本机草稿，下次打开可恢复。';
  rb.hidden=true;cb.hidden=true;}}
function jxRefreshAllPanels(){
 renderSchemes();renderSnaps();renderTags();ixRenderBase();ixRenderNotes();
 gxChecked=store.get(checkKey,[]);renderChecklist();
 const mine=ixLoadRatings()[p.id];
 ixPendingStars=mine?mine.stars:0;$('#ix-rate-review').value=mine?(mine.review||''):'';
 ixPaintStars();ixRenderRateStats();
 jxLog=(()=>{const v=store.get(jxLogKey,[]);
  return Array.isArray(v)?v.filter(e=>e&&typeof e.name==='string'):[];})();
 jxBaseline=jxSnapshotMap();jxRenderLog();jxRenderBasket();jxRenderReport(true);
 if(typeof kxRenderScript==='function')kxRenderScript();
 jxRefreshDraftBox();
 const favBtn=$('#d-fav');if(favBtn)favBtn.innerHTML=heart(favs.has(p.id))+(favs.has(p.id)?'已收藏':'收藏');}
$('#jx-mig-export').onclick=()=>{
 store.set(jxLogKey,jxLog);
 store.set('jx-migration-meta-'+p.id,{project:p.id,lastExportAt:Date.now()});
 const entries={};
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
  if(k&&jxOwnKey(k))entries[k]=localStorage.getItem(k);}
 const basket=jxLoadBasket().find(b=>b.id===p.id)||null;
 const payload={app:'minilab-migration',version:1,project:p.id,projectName:p.name,
  exportedAt:new Date().toISOString(),entries,
  shared:{'ml2_tags':(loadAllTags()[p.id]||null),
   'ml2_ix_ratings':(ixLoadRatings()[p.id]||null),
   'ml2_favs':favs.has(p.id),'jx-compare-basket':basket},
  currentState:captureState()};
 hxDownload(p.id+'-migration.json',JSON.stringify(payload,null,2),'application/json;charset=utf-8');
 $('#jx-mig-msg').textContent='全量迁移包已导出：含本作 '+Object.keys(entries).length
  +' 项本机数据（方案/草稿/快照/清单/基线/笔记/日志等）+ 标签、评分、收藏与对比篮条目。';
 toast('全量迁移包已导出');};
$('#jx-mig-import-btn').onclick=()=>$('#jx-mig-import').click();
$('#jx-mig-import').onchange=e=>{const f=e.target.files&&e.target.files[0];
 e.target.value='';if(!f)return;
 const msg=$('#jx-mig-msg');
 if(f.size>5*1024*1024){msg.textContent='导入失败：文件超过 5MB，已拒绝。';toast('文件过大，已拒绝导入');return;}
 f.text().then(t=>{let data;
  try{data=JSON.parse(t);}catch(err){msg.textContent='导入失败：文件不是合法 JSON，未写入任何数据。';toast('不是合法 JSON');return;}
  if(!data||data.app!=='minilab-migration'||!ixValidObj(data.entries)){
   msg.textContent='导入失败：这不是 MiniLab 全量迁移包（单个方案文件请在「我的方案」里导入），未写入任何数据。';
   toast('不是全量迁移包');return;}
  if(data.project!==p.id){
   msg.textContent='导入失败：这是「'+(data.projectName||data.project||'其他作品')+'」的迁移包，不能导入本作品，未写入任何数据。';
   toast('迁移包作品不匹配');return;}
  const keys=Object.keys(data.entries);
  if(keys.some(k=>!jxOwnKey(k)||typeof data.entries[k]!=='string')){
   msg.textContent='导入失败：迁移包内含不属于本作的数据项，已整体拒绝，未写入任何数据。';
   toast('迁移包数据项异常');return;}
  keys.forEach(k=>{try{localStorage.setItem(k,data.entries[k]);}catch(err){}});
  const sh=ixValidObj(data.shared)?data.shared:{};
  if('ml2_tags' in sh){const all=loadAllTags();
   if(Array.isArray(sh['ml2_tags']))all[p.id]=sh['ml2_tags'].filter(x=>typeof x==='string').slice(0,20);
   else delete all[p.id];
   store.set('ml2_tags',all);}
  if('ml2_ix_ratings' in sh){const all=ixLoadRatings(),r=sh['ml2_ix_ratings'];
   if(ixValidObj(r)&&r.stars>=1&&r.stars<=5)
    all[p.id]={stars:Math.round(r.stars),review:String(r.review||''),ts:r.ts||0};
   else delete all[p.id];
   store.set(ixRateKey,all);}
  if('ml2_favs' in sh){if(sh['ml2_favs'])favs.add(p.id);else favs.delete(p.id);saveFavs();}
  if('jx-compare-basket' in sh){let basket=jxLoadBasket().filter(b=>b.id!==p.id);
   const item=sh['jx-compare-basket'];
   if(ixValidObj(item)&&item.id===p.id&&basket.length<8)basket.push(item);
   store.set('jx-compare-basket',basket);}
  jxRefreshAllPanels();
  msg.textContent='已导入全量迁移包：恢复本作 '+keys.length+' 项本机数据，方案/快照/标签/笔记/评分/日志/对比篮等面板已刷新'
   +(store.get(draftKey,null)?'；含自动草稿，可在「交付与体检」里点恢复。':'。');
  toast('迁移包已导入，面板已刷新');
 }).catch(()=>{msg.textContent='导入失败：读取文件出错，未写入任何数据。';toast('读取文件失败');});};
/* J5 对比篮 */
function jxLoadBasket(){const v=store.get('jx-compare-basket',[]);
 return Array.isArray(v)?v.filter(b=>b&&typeof b.id==='string'&&byId(b.id)).slice(0,8):[];}
function jxRenderBasket(){const out=$('#jx-basket-out');if(!out)return;
 const basket=jxLoadBasket();
 out.innerHTML=basket.length?'<div class="jx-table-wrap"><table class="jx-table"><thead><tr>'
  +'<th>作品</th><th>分类</th><th>评分</th><th>参数摘要（加入时）</th><th>操作</th></tr></thead><tbody>'
  +basket.map(b=>'<tr><td>'+(b.id===p.id?'<b>'+esc(b.name)+'</b>（本作）'
    :'<a href="#/p/'+esc(b.id)+'" style="color:var(--acc)">'+esc(b.name)+'</a>')
   +'</td><td>'+esc(b.catName||'')+(b.sub?' / '+esc(b.sub):'')+'</td><td>'+esc(String(b.score))+' / 100</td>'
   +'<td class="jx-basket-summary">'+esc(b.summary||'')+'</td>'
   +'<td><button class="btn gx-btn" data-jx-basket-del="'+esc(b.id)+'">移除</button></td></tr>').join('')
  +'</tbody></table></div>'
  +'<div class="gx-note">对比篮 '+basket.length+' / 8 件，跨作品保存在本机。</div>'
  :'<p style="color:var(--sub);margin:0">对比篮是空的。点「把本作加入对比篮」，再去别的作品详情页继续加，即可横向比较。</p>';
 out.querySelectorAll('[data-jx-basket-del]').forEach(btn=>btn.onclick=()=>{
  const id=btn.dataset.jxBasketDel;
  store.set('jx-compare-basket',jxLoadBasket().filter(b=>b.id!==id));
  jxRenderBasket();
  $('#jx-basket-msg').textContent='已从对比篮移除「'+(byId(id)?byId(id).name:id)+'」。';
  toast('已移除');});}
$('#jx-basket-add').onclick=()=>{const basket=jxLoadBasket();
 const summary=jxTrunc(hxParamLines(captureState()).join('；'),160);
 const item={id:p.id,name:p.name,cat:p.cat,catName:catById(p.cat).name,sub:p.sub,
  score:p.score,summary,ts:Date.now()};
 const idx=basket.findIndex(b=>b.id===p.id);
 if(idx>=0){basket[idx]=item;store.set('jx-compare-basket',basket);jxRenderBasket();
  $('#jx-basket-msg').textContent='本作已在对比篮中，已用当前参数摘要更新（共 '+basket.length+' / 8 件）。';
  toast('对比篮已更新');return;}
 if(basket.length>=8){$('#jx-basket-msg').textContent='对比篮已满（8 / 8 件），先移除一件再加入本作。';
  toast('对比篮已满');return;}
 basket.push(item);store.set('jx-compare-basket',basket);jxRenderBasket();
 $('#jx-basket-msg').textContent='已把「'+p.name+'」加入对比篮（共 '+basket.length+' / 8 件），参数摘要已记录。';
 toast('已加入对比篮');};
$('#jx-basket-clear').onclick=()=>{if(!jxLoadBasket().length){
  $('#jx-basket-msg').textContent='对比篮已经是空的，无需清空。';return;}
 store.set('jx-compare-basket',[]);jxRenderBasket();
 $('#jx-basket-msg').textContent='对比篮已清空。';toast('对比篮已清空');};
$('#jx-basket-md').onclick=()=>{const basket=jxLoadBasket();
 if(!basket.length){$('#jx-basket-msg').textContent='对比篮是空的，先加入至少一件再导出。';
  toast('对比篮为空');return;}
 const cell=s=>String(s==null?'':s).replace(/\|/g,'｜').replace(/\n/g,' ');
 const md='# MiniLab 对比篮（'+basket.length+' 件）\n\n导出于 '+hxTime(Date.now())+'\n\n'
  +'| 作品 | 分类 | 评分 | 参数摘要（加入时） | 加入时间 |\n|---|---|---|---|---|\n'
  +basket.map(b=>'| '+cell(b.name)+' | '+cell((b.catName||'')+(b.sub?' / '+b.sub:''))+' | '+b.score+' / 100 | '
   +cell(b.summary)+' | '+(b.ts?hxTime(b.ts):'')+' |').join('\n')
  +'\n\n> 参数摘要为加入对比篮时刻的当前参数；作品直达链接形如 https://jk1186439-dotcom.github.io/minilab-web/#/p/<作品id>。\n';
 hxDownload('minilab-compare-basket.md',md,'text/markdown;charset=utf-8');
 $('#jx-basket-msg').textContent='对比 Markdown 已导出（'+basket.length+' 件）。';
 toast('对比 Markdown 已导出');};
jxRenderBasket();
/* ===== 效率与批量：命令面板/批量场景表/页内查找/语音播报/演示脚本（2026-12-31 06点轮新增） ===== */
const kxPanelEl=$('#kx-panel');
/* K1 命令面板 */
const kxClick=id=>{const el=document.getElementById(id);if(el)el.click();};
const kxScrollTo=id=>{const el=document.getElementById(id);
 if(el)el.scrollIntoView({behavior:'smooth',block:'start'});};
const kxActions=[
 {name:'重置参数',run:()=>kxClick('d-reset')},
 {name:'按种子随机',run:()=>kxClick('seed-apply')},
 {name:'生成状态分享链接',run:()=>kxClick('gx-share-gen')},
 {name:'保存方案',run:()=>kxClick('scheme-save')},
 {name:'打点保存快照',run:()=>kxClick('hx-snap-add')},
 {name:'锁定基线',run:()=>kxClick('ix-base-lock')},
 {name:'进入演示模式',run:()=>kxClick('ix-demo-enter')},
 {name:'打印报告',run:()=>kxClick('jx-print-btn')},
 {name:'把本作加入对比篮',run:()=>kxClick('jx-basket-add')},
 {name:'收藏/取消收藏',run:()=>kxClick('d-fav')},
 {name:'加入组合器',run:()=>kxClick('d-composer')},
 {name:'复制代码',run:()=>kxClick('copy-code')},
 {name:'复制 AI 提示词',run:()=>kxClick('copy-prompt')},
 {name:'滚动到「我的方案」面板',run:()=>kxScrollTo('scheme-panel')},
 {name:'滚动到「交付与体检」面板',run:()=>kxScrollTo('gx-panel')},
 {name:'滚动到「复现与对照」面板',run:()=>kxScrollTo('hx-panel')},
 {name:'滚动到「演示与复盘」面板',run:()=>kxScrollTo('ix-panel')},
 {name:'滚动到「迁移与协作」面板',run:()=>kxScrollTo('jx-panel')},
 {name:'滚动到「效率与批量」面板',run:()=>kxScrollTo('kx-panel')}];
let kxCmdOverlay=null,kxCmdItems=[],kxCmdSel=0;
function kxCmdClose(){if(kxCmdOverlay){kxCmdOverlay.remove();kxCmdOverlay=null;kxCmdItems=[];}}
function kxCmdPaintSel(){if(!kxCmdOverlay)return;
 kxCmdOverlay.querySelectorAll('.kx-cmd-item').forEach((el,i)=>{
  el.classList.toggle('sel',i===kxCmdSel);
  el.setAttribute('aria-selected',i===kxCmdSel?'true':'false');
  if(i===kxCmdSel)el.scrollIntoView({block:'nearest'});});}
function kxCmdPaintList(q){if(!kxCmdOverlay)return;
 const kw=(q||'').trim().toLowerCase();
 kxCmdItems=kxActions.filter(a=>!kw||a.name.toLowerCase().includes(kw));
 kxCmdSel=0;
 const list=kxCmdOverlay.querySelector('.kx-cmd-list');
 list.innerHTML=kxCmdItems.length?kxCmdItems.map((a,i)=>'<button class="kx-cmd-item" role="option" data-kx-cmd="'+i+'">'+esc(a.name)+'</button>').join('')
  :'<p style="color:var(--sub);margin:6px 2px">没有匹配的动作，换个关键词试试，如「重置」「分享」「滚动」。</p>';
 list.querySelectorAll('[data-kx-cmd]').forEach(b=>{
  b.onclick=()=>kxCmdExec(+b.dataset.kxCmd);});
 kxCmdPaintSel();}
function kxCmdExec(i){const a=kxCmdItems[i];if(!a)return;
 kxCmdClose();
 const st=$('#kx-cmd-status');if(st)st.textContent='已执行：'+a.name;
 try{a.run();}catch(e){if(st)st.textContent='已执行：'+a.name+'（执行时出错：'+e.message+'）';}}
function kxCmdOpen(){if(kxCmdOverlay){kxCmdClose();return;}
 kxCmdOverlay=document.createElement('div');
 kxCmdOverlay.className='kx-cmd-overlay';kxCmdOverlay.id='kx-cmd-overlay';
 kxCmdOverlay.innerHTML='<div class="kx-cmd-dialog" role="dialog" aria-modal="true" aria-label="命令面板">'
  +'<input class="gx-input kx-cmd-input" placeholder="搜索动作，如：重置、分享、快照、滚动" aria-label="搜索动作">'
  +'<div class="kx-cmd-list" role="listbox" aria-label="动作列表"></div>'
  +'<div class="gx-note">↑↓ 选择 · 回车执行 · Esc 或点击遮罩关闭。动作均为本页已有功能的一键直达。</div></div>';
 document.body.appendChild(kxCmdOverlay);
 kxCmdOverlay.addEventListener('click',e=>{if(e.target===kxCmdOverlay)kxCmdClose();});
 const input=kxCmdOverlay.querySelector('.kx-cmd-input');
 input.addEventListener('input',()=>kxCmdPaintList(input.value));
 input.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();kxCmdClose();}
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();
   if(kxCmdItems.length){kxCmdSel=(kxCmdSel+(e.key==='ArrowDown'?1:-1)+kxCmdItems.length)%kxCmdItems.length;kxCmdPaintSel();}}
  else if(e.key==='Enter'){e.preventDefault();kxCmdExec(kxCmdSel);}});
 kxCmdOverlay.addEventListener('keydown',e=>{if(e.key==='Escape')kxCmdClose();});
 kxCmdPaintList('');
 input.focus();}
$('#kx-cmd-open').onclick=kxCmdOpen;
/* 全局快捷键：旧详情页的监听器靠面板是否仍在 document 中自失效，不会重复触发 */
document.addEventListener('keydown',e=>{
 if(!(e.ctrlKey||e.metaKey)||String(e.key).toLowerCase()!=='k')return;
 if(!document.contains(kxPanelEl))return;
 e.preventDefault();kxCmdOpen();});
/* K2 批量场景表 */
function kxBatchMode(){
 if(p.params.length)return{kind:'params',cols:p.params.map(x=>x.key),
  desc:'本作有外部参数，表头用参数 key：'+p.params.map(x=>x.key+'（'+x.label+' '+x.min+'–'+x.max+'）').join('、')+'。'};
 const fields=stageFields();
 if(fields.length)return{kind:'stage',cols:fields.map((_,i)=>'f'+i),
  desc:'本作无外部参数，表头用 f0、f1… 对应预览区控件序号（当前共 '+fields.length+' 项，顺序同预览区；开关填 1/0，下拉填选项值）。'};
 return{kind:'fx',cols:['fx'],
  desc:'本作无外部参数、预览区也无控件，表头用 fx（色相角度，单位：度，如 0、120、240）。'};}
function kxPaintBatchMode(){$('#kx-batch-mode').textContent='表头规则：'+kxBatchMode().desc+' 首行表头、每行一组值。';}
kxPaintBatchMode();
function kxParseCSV(text){const rows=[];let row=[],cell='',inQ=false;
 for(let i=0;i<text.length;i++){const ch=text[i];
  if(inQ){if(ch==='"'){if(text[i+1]==='"'){cell+='"';i++;}else inQ=false;}else cell+=ch;}
  else if(ch==='"'&&cell==='')inQ=true;
  else if(ch===','){row.push(cell);cell='';}
  else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&text[i+1]==='\n')i++;
   row.push(cell);cell='';rows.push(row);row=[];}
  else cell+=ch;}
 if(cell!==''||row.length){row.push(cell);rows.push(row);}
 return rows;}
const kxCsvCell=v=>{v=String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
const kxParamFmt=(x,v)=>(x.min%1||x.max%1||x.val%1)?String(Math.round(v*10)/10):String(Math.round(v));
$('#kx-batch-example').onclick=()=>{const mode=kxBatchMode();let r1,r2;
 if(mode.kind==='params'){
  r1=p.params.map(x=>kxParamFmt(x,x.val));
  r2=p.params.map(x=>{let v=x.min+(x.max-x.min)*0.75;
   if(Math.abs(v-x.val)<(x.max-x.min)*0.05)v=x.min+(x.max-x.min)*0.25;
   return kxParamFmt(x,v);});
 }else if(mode.kind==='stage'){const fields=stageFields();
  r1=fields.map(f=>{if(f.type==='checkbox'||f.type==='radio')return f.checked?'1':'0';
   const v=String(f.value);if(v.trim()!=='')return v;
   if(f.type==='email')return 'demo-a@example.com';
   if(f.type==='url')return 'https://example.com/a';
   if(f.type==='password')return 'demo1234';
   if(f.type==='date')return '2026-12-31';
   if(f.type==='time')return '09:00';
   if(f.type==='month')return '2026-12';
   if(f.type==='week')return '2026-W52';
   if(f.type==='color')return '#5b5bd6';
   if(f.type==='range'||f.type==='number')return f.min!==''?String(f.min):'1';
   return '示例文本A';});
  r2=fields.map((f,i)=>{
   if(f.type==='checkbox'||f.type==='radio')return f.checked?'0':'1';
   if(f.tagName==='SELECT'&&f.options.length>1)
    return f.options[(f.selectedIndex+1)%f.options.length].value;
   if(f.type==='range'||f.type==='number'){const cur=parseFloat(f.value)||0;
    const mn=f.min!==''?+f.min:null,mx=f.max!==''?+f.max:null;
    let v=(mn!=null&&mx!=null)?mn+(mx-mn)*0.75:cur*1.5+1;
    if(Math.abs(v-cur)<0.001)v=(mn!=null&&mx!=null)?mn+(mx-mn)*0.25:cur+1;
    return String(Math.round(v*100)/100);}
   if(f.type==='email')return 'demo@example.com';
   if(f.type==='url')return 'https://example.com';
   if(f.type==='password')return 'demo1234';
   if(/^(date|time|month|week|color)$/.test(f.type))return r1[i];
   return '示例文本B';});
 }else{r1=['0'];r2=['120'];}
 $('#kx-batch-input').value=[mode.cols.join(','),
  r1.map(kxCsvCell).join(','),r2.map(kxCsvCell).join(',')].join('\n');
 kxPaintBatchMode();
 $('#kx-batch-status').textContent='已按本作实际'+(mode.kind==='params'?'参数':mode.kind==='stage'?'预览区控件':'色相变体')
  +'填入示例两行（表头 '+mode.cols.join(',')+'），可改数值后点「批量运行」。';};
let kxBatchRows=[];
$('#kx-batch-run').onclick=async()=>{const status=$('#kx-batch-status'),
 out=$('#kx-batch-out'),btn=$('#kx-batch-run');
 const text=($('#kx-batch-input').value||'').trim();
 if(!text){status.textContent='请先粘贴 CSV，或点「填入示例两行」再运行。';return;}
 const parsed=kxParseCSV(text).filter(r=>!(r.length===1&&r[0].trim()===''));
 if(parsed.length<2){status.textContent='CSV 至少需要表头 + 1 行数据，当前只有 '+(parsed.length?1:0)+' 行有效内容。';return;}
 const mode=kxBatchMode();
 const header=parsed[0].map(s=>s.trim());
 const unknown=header.filter(h=>!mode.cols.includes(h));
 if(unknown.length||new Set(header).size!==header.length){
  status.textContent='表头不匹配：'+(unknown.length?'未知列「'+unknown.join('、')+'」':'有重复列')
   +'。本作可用表头：'+mode.cols.join(',')+'（可只填其中一部分列）。';return;}
 let dataRows=parsed.slice(1),truncNote='';
 if(dataRows.length>50){truncNote='（共 '+dataRows.length+' 行超过上限，只运行前 50 行）';
  dataRows=dataRows.slice(0,50);}
 btn.disabled=true;status.textContent='批量运行中：逐行应用并记录预览区结果…';
 const preState=captureState(),results=[];let ok=0,fail=0;
 for(let ri=0;ri<dataRows.length;ri++){const cells=dataRows[ri];
  const inputDesc=header.map((h,i)=>h+'='+(cells[i]==null?'':cells[i].trim())).join('，');
  if(cells.length!==header.length){fail++;
   results.push({row:ri+1,input:inputDesc,status:'错误：列数 '+cells.length+' 与表头 '+header.length+' 不符',summary:'',nodes:'',nums:''});
   continue;}
  const st=JSON.parse(JSON.stringify(preState));
  st.clicks=recordedClicks.slice(); /* 保留操作步骤，不触发预览区重挂载 */
  if(!Array.isArray(st.stage))st.stage=[];
  let err='';
  for(let ci=0;ci<header.length&&!err;ci++){const h=header[ci],raw=cells[ci].trim();
   if(mode.kind==='params'){const v=Number(raw);
    if(raw===''||!isFinite(v))err='参数 '+h+' 不是数值：「'+raw+'」';else st.params[h]=v;}
   else if(mode.kind==='fx'){const v=Number(raw);
    if(raw===''||!isFinite(v))err='fx 不是数值：「'+raw+'」';else st.fx=Math.round(v);}
   else{const idx=+h.slice(1),f=stageFields()[idx];
    if(!f)err='控件 '+h+' 不存在（预览区控件已变化，请重新填示例）';
    else if(f.type==='checkbox'||f.type==='radio'){
     if(/^(1|true|开|是)$/i.test(raw))st.stage[idx]={v:f.value,c:true};
     else if(/^(0|false|关|否)$/i.test(raw))st.stage[idx]={v:f.value,c:false};
     else err='控件 '+h+' 是开关，取值须为 1 或 0：「'+raw+'」';}
    else if(f.tagName==='SELECT'){
     const opt=[...f.options].find(o=>o.value===raw||o.textContent.trim()===raw);
     if(!opt)err='控件 '+h+' 没有选项「'+raw+'」';else st.stage[idx]={v:opt.value,c:false};}
    else if(f.type==='range'||f.type==='number'){const v=Number(raw);
     if(raw===''||!isFinite(v))err='控件 '+h+' 不是数值：「'+raw+'」';
     else st.stage[idx]={v:String(v),c:false};}
    else st.stage[idx]={v:cells[ci],c:false};}}
  if(err){fail++;
   results.push({row:ri+1,input:inputDesc,status:'错误：'+err,summary:'',nodes:'',nums:''});
   continue;}
  try{applyState(st,false);await hxWait();
   const txt=(frame.innerText||'').replace(/\s+/g,' ').trim();
   const nums=(txt.match(/-?\d+(?:\.\d+)?/g)||[]).slice(0,8).join(' / ');
   ok++;results.push({row:ri+1,input:inputDesc,status:'成功',
    summary:txt.slice(0,60)||'（预览区无文字）',
    nodes:frame.querySelectorAll('*').length,nums:nums||'—'});
  }catch(e){fail++;
   results.push({row:ri+1,input:inputDesc,status:'错误：应用失败 '+e.message,summary:'',nodes:'',nums:''});}}
 try{const restore=JSON.parse(JSON.stringify(preState));
  restore.clicks=recordedClicks.slice();applyState(restore,false);await hxWait();}catch(e){}
 kxBatchRows=results;
 out.innerHTML='<div class="kx-table-wrap"><table class="kx-table"><thead><tr>'
  +'<th>行</th><th>输入</th><th>状态</th><th>预览区文本摘要</th><th>节点数</th><th>数值串</th></tr></thead><tbody>'
  +results.map(r=>'<tr><td>'+r.row+'</td><td>'+esc(r.input)+'</td><td>'+esc(r.status)+'</td><td>'
   +esc(r.summary)+'</td><td>'+esc(String(r.nodes))+'</td><td>'+esc(r.nums)+'</td></tr>').join('')
  +'</tbody></table></div>';
 $('#kx-batch-export').disabled=!results.length;
 status.textContent='批量运行完成：成功 '+ok+' 行，失败 '+fail+' 行'+truncNote+'。已恢复运行前状态。';
 btn.disabled=false;};
$('#kx-batch-export').onclick=()=>{if(!kxBatchRows.length)return;
 const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const csv='\ufeff行,输入,状态,预览区文本摘要,节点数,数值串\n'
  +kxBatchRows.map(r=>[r.row,r.input,r.status,r.summary,r.nodes,r.nums].map(q).join(',')).join('\n');
 hxDownload(p.id+'-batch-results.csv',csv,'text/csv;charset=utf-8');
 toast('批量结果 CSV 已导出');};
/* K3 页内查找 */
let kxFindHits=[],kxFindIdx=-1,kxFindTotal=0,kxFindKw='';
const kxFindClearMark=()=>document.querySelectorAll('.kx-find-hit')
 .forEach(el=>el.classList.remove('kx-find-hit'));
function kxFindPaint(){const st=$('#kx-find-status');
 $('#kx-find-prev').disabled=!kxFindHits.length;
 $('#kx-find-next').disabled=!kxFindHits.length;
 if(!kxFindHits.length){
  st.textContent='未找到「'+kxFindKw+'」：本页（不含查找框自身）没有出现这个词，换个关键词试试。';return;}
 const el=kxFindHits[kxFindIdx];
 const ctx=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim().slice(0,120);
 st.textContent='关键词「'+kxFindKw+'」：本页共出现 '+kxFindTotal+' 次，命中 '+kxFindHits.length
  +' 个元素。当前第 '+(kxFindIdx+1)+'/'+kxFindHits.length+' 处：'+ctx;}
function kxFindGo(dir){if(!kxFindHits.length)return;
 kxFindClearMark();
 kxFindIdx=(kxFindIdx+dir+kxFindHits.length)%kxFindHits.length;
 const el=kxFindHits[kxFindIdx];el.classList.add('kx-find-hit');
 el.scrollIntoView({block:'center',behavior:'smooth'});
 kxFindPaint();}
$('#kx-find-run').onclick=()=>{const kw=($('#kx-find-input').value||'').trim();
 const st=$('#kx-find-status');
 if(!kw){st.textContent='请先输入关键词再查找。';$('#kx-find-input').focus();return;}
 kxFindClearMark();kxFindKw=kw;
 const app=$('#app'),exclude=$('#kx-find-box'),lower=kw.toLowerCase();
 let total=0;const hits=[],seen=new Set();
 const walker=document.createTreeWalker(app,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
  if(!n.nodeValue||!n.nodeValue.toLowerCase().includes(lower))return NodeFilter.FILTER_REJECT;
  const par=n.parentElement;if(!par)return NodeFilter.FILTER_REJECT;
  if(exclude&&exclude.contains(par))return NodeFilter.FILTER_REJECT;
  if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(par.tagName))return NodeFilter.FILTER_REJECT;
  if(!par.getClientRects().length)return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;}});
 let node;
 while((node=walker.nextNode())){
  const text=node.nodeValue.toLowerCase();let pos=0;
  while((pos=text.indexOf(lower,pos))>=0){total++;pos+=lower.length;}
  const par=node.parentElement;
  if(!seen.has(par)){seen.add(par);hits.push(par);}}
 kxFindHits=hits;kxFindTotal=total;kxFindIdx=hits.length?0:-1;
 if(hits.length){hits[0].classList.add('kx-find-hit');
  hits[0].scrollIntoView({block:'center',behavior:'smooth'});}
 kxFindPaint();};
$('#kx-find-input').addEventListener('keydown',e=>{
 if(e.key==='Enter'){e.preventDefault();$('#kx-find-run').click();}});
$('#kx-find-prev').onclick=()=>kxFindGo(-1);
$('#kx-find-next').onclick=()=>kxFindGo(1);
$('#kx-find-clear').onclick=()=>{kxFindClearMark();
 kxFindHits=[];kxFindIdx=-1;kxFindTotal=0;kxFindKw='';
 $('#kx-find-input').value='';
 $('#kx-find-prev').disabled=true;$('#kx-find-next').disabled=true;
 $('#kx-find-status').textContent='已清除查找描边与结果。';};
/* K4 语音播报 */
const kxVoiceSupported=()=>'speechSynthesis' in window
 &&typeof SpeechSynthesisUtterance!=='undefined';
function kxVoiceText(){const st=captureState();
 const excerpt=(frame.innerText||'').replace(/\s+/g,' ').trim().slice(0,200);
 return p.name+'。'+p.desc+' 当前参数：'+hxParamLines(st).join('；')
  +'。预览区内容摘录：'+(excerpt||'（预览区暂无文字）');}
$('#kx-voice-preview').onclick=()=>{
 $('#kx-voice-status').textContent='播报文本预览：'+kxVoiceText()
  +(kxVoiceSupported()?'':'（当前浏览器不支持语音合成 speechSynthesis，无法播报，只能看文本。）');};
$('#kx-voice-speak').onclick=()=>{const text=kxVoiceText(),st=$('#kx-voice-status');
 if(!kxVoiceSupported()){
  st.textContent='当前浏览器不支持语音播报（speechSynthesis 不可用）。播报文本预览：'+text;return;}
 try{speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang='zh-CN';u.rate=parseFloat($('#kx-voice-rate').value)||1;
  u.onend=()=>{const s=$('#kx-voice-status');
   if(s&&document.contains(kxPanelEl))s.textContent='播报已结束（已停止）。播报文本：'+text;};
  u.onerror=e=>{const s=$('#kx-voice-status');
   if(s&&document.contains(kxPanelEl))
    s.textContent='播报已停止（语音引擎返回：'+(e.error||'未知错误')+'）。播报文本：'+text;};
  st.textContent='播报中（语速 '+u.rate+'×）…播报文本：'+text;
  speechSynthesis.speak(u);
 }catch(e){st.textContent='播报失败：'+e.message+'。播报文本预览：'+text;}};
$('#kx-voice-stop').onclick=()=>{
 if(kxVoiceSupported()){try{speechSynthesis.cancel();}catch(e){}}
 $('#kx-voice-status').textContent='已停止播报。'
  +(kxVoiceSupported()?'':'（当前浏览器本就不支持语音合成。）');};
/* K5 演示脚本 */
const kxScriptKey='kx-script-'+p.id;
const kxValidStep=s=>s&&typeof s==='object'&&s.state&&typeof s.state==='object';
function kxLoadScript(){const v=store.get(kxScriptKey,null);
 if(v&&v.app==='minilab-kx-script'&&Array.isArray(v.steps))
  return v.steps.filter(kxValidStep).slice(0,30);
 if(Array.isArray(v))return v.filter(kxValidStep).slice(0,30);
 return [];}
function kxSaveScript(steps){
 store.set(kxScriptKey,{app:'minilab-kx-script',version:1,project:p.id,steps});}
function kxRenderScript(){const steps=kxLoadScript(),box=$('#kx-script-list');
 if(!box)return;
 box.innerHTML=steps.length?steps.map((s,i)=>'<div class="kx-step-row">'
   +'<b style="flex:1;min-width:120px">'+(i+1)+'. '+esc(s.name||('步骤 '+(i+1)))+'</b>'
   +'<span style="color:var(--sub);font-size:13px">间隔 '+(s.delay||900)+' ms</span>'
   +'<button class="btn gx-btn" data-kx-step-apply="'+i+'">应用</button>'
   +'<button class="btn gx-btn" data-kx-step-up="'+i+'" aria-label="上移第 '+(i+1)+' 步">上移</button>'
   +'<button class="btn gx-btn" data-kx-step-down="'+i+'" aria-label="下移第 '+(i+1)+' 步">下移</button>'
   +'<button class="btn gx-btn" data-kx-step-del="'+i+'">删除</button></div>').join('')
  :'<p style="color:var(--sub);margin:0">还没有步骤。调好一个状态，点「把当前状态存为一步」，再调下一个状态继续存，即可连播。</p>';
 const move=(i,dir)=>{const l=kxLoadScript(),j=i+dir;
  if(j<0||j>=l.length)return;
  [l[i],l[j]]=[l[j],l[i]];kxSaveScript(l);kxRenderScript();
  $('#kx-script-status').textContent='已'+(dir<0?'上移':'下移')+'到第 '+(j+1)+' 步，共 '+l.length+' 步。';};
 box.querySelectorAll('[data-kx-step-apply]').forEach(b=>b.onclick=()=>{
  const s=kxLoadScript()[+b.dataset.kxStepApply];if(!s)return;
  applyState(s.state,false);
  $('#kx-script-status').textContent='已应用步骤「'+(s.name||'')+'」。';});
 box.querySelectorAll('[data-kx-step-up]').forEach(b=>b.onclick=()=>move(+b.dataset.kxStepUp,-1));
 box.querySelectorAll('[data-kx-step-down]').forEach(b=>b.onclick=()=>move(+b.dataset.kxStepDown,1));
 box.querySelectorAll('[data-kx-step-del]').forEach(b=>b.onclick=()=>{
  const l=kxLoadScript(),removed=l.splice(+b.dataset.kxStepDel,1)[0];
  kxSaveScript(l);kxRenderScript();
  $('#kx-script-status').textContent='已删除步骤「'+(removed?removed.name:'')+'」，还剩 '+l.length+' 步。';});}
$('#kx-script-add').onclick=()=>{const steps=kxLoadScript(),st=$('#kx-script-status');
 if(steps.length>=30){st.textContent='脚本已达 30 步上限，先删除几步再添加。';toast('脚本已达 30 步上限');return;}
 const name=($('#kx-script-name').value||'').trim().slice(0,40)||('步骤 '+(steps.length+1));
 let delay=parseInt($('#kx-script-delay').value,10);
 if(!isFinite(delay))delay=900;
 delay=Math.min(10000,Math.max(100,delay));
 $('#kx-script-delay').value=delay;
 steps.push({name,delay,state:captureState()});
 kxSaveScript(steps);$('#kx-script-name').value='';kxRenderScript();
 st.textContent='已保存第 '+steps.length+' 步「'+name+'」（间隔 '+delay+' ms），共 '+steps.length+'/30 步，按作品保存在本机。';
 toast('步骤已保存');};
let kxPlaying=false,kxStopFlag=false;
const kxSleep=ms=>new Promise(res=>{const end=Date.now()+ms;
 const tick=()=>{if(kxStopFlag||Date.now()>=end)res();else setTimeout(tick,50);};
 tick();});
$('#kx-script-play').onclick=async()=>{if(kxPlaying)return;
 const steps=kxLoadScript(),st=$('#kx-script-status');
 if(!steps.length){st.textContent='脚本为空，先把当前状态存为一步再播放。';return;}
 kxPlaying=true;kxStopFlag=false;
 $('#kx-script-play').disabled=true;$('#kx-script-stop').disabled=false;
 let last=-1;
 for(let i=0;i<steps.length;i++){
  if(kxStopFlag||!document.contains(kxPanelEl))break;
  last=i;
  st.textContent='播放中：第 '+(i+1)+'/'+steps.length+' 步「'+(steps[i].name||('步骤 '+(i+1)))+'」';
  try{applyState(steps[i].state,false);}catch(e){
   st.textContent='第 '+(i+1)+' 步应用失败：'+e.message+'，已停止播放。';kxStopFlag=true;break;}
  await kxSleep(steps[i].delay||900);}
 kxPlaying=false;
 const playBtn=$('#kx-script-play'),stopBtn=$('#kx-script-stop');
 if(playBtn)playBtn.disabled=false;if(stopBtn)stopBtn.disabled=true;
 if(!document.contains(kxPanelEl))return;
 st.textContent=kxStopFlag
  ?'已停止播放（停在第 '+(last+1)+'/'+steps.length+' 步）。'
  :'播放完成（共 '+steps.length+' 步）。';};
$('#kx-script-stop').onclick=()=>{kxStopFlag=true;
 $('#kx-script-status').textContent='正在停止播放…';};
$('#kx-script-export').onclick=()=>{const steps=kxLoadScript(),st=$('#kx-script-status');
 if(!steps.length){st.textContent='脚本为空，先存一步再导出。';toast('脚本为空');return;}
 hxDownload(p.id+'-demo-script.json',JSON.stringify({app:'minilab-kx-script',version:1,
  project:p.id,projectName:p.name,exportedAt:new Date().toISOString(),steps},null,2),
  'application/json;charset=utf-8');
 st.textContent='脚本 JSON 已导出（'+steps.length+' 步），导入时须回到本作品详情页。';
 toast('脚本 JSON 已导出');};
$('#kx-script-import-btn').onclick=()=>$('#kx-script-import').click();
$('#kx-script-import').onchange=e=>{const f=e.target.files&&e.target.files[0];
 e.target.value='';if(!f)return;
 const st=$('#kx-script-status');
 if(f.size>1024*1024){st.textContent='导入失败：文件超过 1MB，已拒绝。';toast('文件过大');return;}
 f.text().then(t=>{let data;
  try{data=JSON.parse(t);}catch(err){
   st.textContent='导入失败：文件不是合法 JSON，未改动现有脚本。';toast('不是合法 JSON');return;}
  if(!data||data.app!=='minilab-kx-script'||!Array.isArray(data.steps)){
   st.textContent='导入失败：这不是 MiniLab 演示脚本 JSON，未改动现有脚本。';toast('不是演示脚本');return;}
  if(data.project!==p.id){
   st.textContent='导入失败：这是「'+(data.projectName||data.project||'其他作品')
    +'」的脚本，不能导入本作品，未改动现有脚本。';toast('脚本作品不匹配');return;}
  const steps=data.steps.filter(kxValidStep).slice(0,30).map((s,i)=>({
   name:String(s.name||('步骤 '+(i+1))).slice(0,40),
   delay:Math.min(10000,Math.max(100,parseInt(s.delay,10)||900)),
   state:s.state}));
  if(!steps.length){st.textContent='导入失败：脚本里没有有效步骤，未改动现有脚本。';return;}
  kxSaveScript(steps);kxRenderScript();
  st.textContent='已导入脚本：'+steps.length+' 步'
   +(data.steps.length>30?'（原文件超过 30 步，只保留前 30 步）':'')
   +'，点「播放脚本」即可连播。';
  toast('脚本已导入');})
 .catch(()=>{st.textContent='导入失败：读取文件出错，未改动现有脚本。';toast('读取文件失败');});};
kxRenderScript();
$('#kx-script-status').textContent=kxLoadScript().length
 ?'已存 '+kxLoadScript().length+' 步（上限 30），点「播放脚本」按序连播。'
 :'尚未存步骤：调好状态后点「把当前状态存为一步」。';
/* ===== 稳健与留痕：警戒线/蒙特卡洛/日历提醒/分享卡/使用统计（2026-12-31 08点轮新增） ===== */
const lxPanelEl=$('#lx-panel');
const lxNum=v=>(typeof v==='number'&&isFinite(v))?v:null;
const lxCsvCell=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
/* L1 参数警戒线 */
const lxGuardKey='lx-guard-'+p.id;
function lxLoadGuard(){const v=store.get(lxGuardKey,null);
 const g={bounds:{},log:[],active:[]};
 if(v&&typeof v==='object'){
  if(v.bounds&&typeof v.bounds==='object')for(const k of Object.keys(v.bounds)){
   const b=v.bounds[k];if(b&&typeof b==='object')g.bounds[k]={lo:lxNum(b.lo),hi:lxNum(b.hi)};}
  if(Array.isArray(v.log))g.log=v.log.filter(e=>e&&typeof e==='object'&&lxNum(e.ts)!=null).slice(0,200);
  if(Array.isArray(v.active))g.active=v.active.filter(k=>typeof k==='string');}
 return g;}
const lxSaveGuard=g=>store.set(lxGuardKey,g);
function lxGuardViolations(g){const out=[];
 for(const x of p.params){const b=g.bounds[x.key];if(!b)continue;
  const cur=params[x.key];
  if(b.lo!=null&&cur<b.lo)out.push({key:x.key,label:x.label,value:cur,side:'下限',limit:b.lo,excess:Math.round((b.lo-cur)*100)/100});
  else if(b.hi!=null&&cur>b.hi)out.push({key:x.key,label:x.label,value:cur,side:'上限',limit:b.hi,excess:Math.round((cur-b.hi)*100)/100});}
 return out;}
function lxRenderGuardLog(g){const box=$('#lx-guard-log');if(!box)return;
 box.innerHTML=g.log.length?'<div class="gx-note" style="margin-top:0">越界事件日志共 '+g.log.length+' 条（显示最近 10 条）：</div>'
  +g.log.slice(-10).reverse().map(e=>'<div style="color:var(--sub);font-size:13px;line-height:1.6;overflow-wrap:anywhere">'
   +esc(hxTime(e.ts))+' · '+esc(e.label||e.key)+' = '+esc(String(e.value))+'，越过'+esc(e.side||'')+'警戒线 '+esc(String(e.limit))+'（超出 '+esc(String(e.excess))+'）</div>').join('')
  :'<div class="gx-note" style="margin-top:0">越界事件日志为空。</div>';}
function lxGuardCheck(record){const g=lxLoadGuard(),alarm=$('#lx-guard-alarm'),st=$('#lx-guard-status');
 if(!alarm||!st)return g;
 const viol=lxGuardViolations(g),keys=viol.map(v=>v.key);
 if(record){const fresh=viol.filter(v=>!g.active.includes(v.key));
  if(fresh.length){const now=Date.now();
   fresh.forEach(v=>g.log.push({ts:now,key:v.key,label:v.label,value:v.value,side:v.side,limit:v.limit,excess:v.excess}));
   g.log=g.log.slice(-200);}
  g.active=keys;lxSaveGuard(g);}
 if(viol.length){alarm.style.display='block';
  alarm.textContent='⚠ 参数越界报警：'+viol.map(v=>v.label+' 当前 '+v.value+'，越过'+v.side+'警戒线 '+v.limit+'，超出 '+v.excess).join('；')+'。';
  st.textContent='共 '+viol.length+' 项参数越界，已记录到越界事件日志（同一参数持续越界只记首次，回到安全带内再越界会再记）。';}
 else{alarm.style.display='none';alarm.textContent='';
  const setCount=p.params.filter(x=>{const b=g.bounds[x.key];return b&&(b.lo!=null||b.hi!=null);}).length;
  st.textContent=p.params.length?(setCount?'警戒线已设 '+setCount+' 项参数，当前全部在安全带内。':'尚未设置警戒线：在上方填下限/上限后点「保存警戒线」。'):'';}
 lxRenderGuardLog(g);return g;}
(function lxInitGuard(){const box=$('#lx-guard-box');
 if(!p.params.length){box.innerHTML='<p class="gx-note" style="margin-top:0">本作无外部参数，参数警戒线不可用（预览区内控件没有可设防的参数值）。下方蒙特卡洛同样不可用，其余三项可正常使用。</p>';
  ['lx-guard-save','lx-guard-clear','lx-guard-csv','lx-guard-log-clear'].forEach(id=>{const b=document.getElementById(id);if(b)b.disabled=true;});
  lxGuardCheck(false);return;}
 const g=lxLoadGuard();
 box.innerHTML=p.params.map(x=>{const b=g.bounds[x.key]||{};
  return '<div class="btn-row" style="align-items:center;margin-top:10px"><span style="flex:1;min-width:110px;color:var(--sub);font-size:14px">'+esc(x.label)+'（当前 <b data-lx-cur="'+x.key+'" style="color:var(--ink)">'+params[x.key]+'</b>，滑杆范围 '+x.min+'–'+x.max+'）</span>'
  +'<label style="color:var(--sub);font-size:14px">下限 <input type="number" step="any" data-lx-lo="'+x.key+'" value="'+(b.lo==null?'':b.lo)+'" aria-label="'+esc(x.label)+'警戒下限" class="gx-input" style="width:96px;display:inline-block"></label>'
  +'<label style="color:var(--sub);font-size:14px">上限 <input type="number" step="any" data-lx-hi="'+x.key+'" value="'+(b.hi==null?'':b.hi)+'" aria-label="'+esc(x.label)+'警戒上限" class="gx-input" style="width:96px;display:inline-block"></label></div>';}).join('');
 lxGuardCheck(true);})();
$('#lx-guard-save').onclick=()=>{if(!p.params.length)return;
 const g=lxLoadGuard(),bounds={};let err='';
 for(const x of p.params){
  const loRaw=document.querySelector('[data-lx-lo="'+x.key+'"]').value.trim();
  const hiRaw=document.querySelector('[data-lx-hi="'+x.key+'"]').value.trim();
  const lo=loRaw===''?null:Number(loRaw),hi=hiRaw===''?null:Number(hiRaw);
  if((lo!=null&&!isFinite(lo))||(hi!=null&&!isFinite(hi)))err=x.label+' 的警戒线不是数值';
  else if(lo!=null&&hi!=null&&lo>hi)err=x.label+' 的下限 '+lo+' 大于上限 '+hi;
  if(err)break;
  if(lo!=null||hi!=null)bounds[x.key]={lo,hi};}
 if(err){$('#lx-guard-status').textContent='保存失败：'+err+'，未改动已保存的警戒线。';toast('警戒线填写有误');return;}
 g.bounds=bounds;lxSaveGuard(g);lxGuardCheck(true);
 toast('警戒线已保存到本机');};
$('#lx-guard-clear').onclick=()=>{const g=lxLoadGuard();g.bounds={};g.active=[];lxSaveGuard(g);
 p.params.forEach(x=>{const lo=document.querySelector('[data-lx-lo="'+x.key+'"]'),hi=document.querySelector('[data-lx-hi="'+x.key+'"]');
  if(lo)lo.value='';if(hi)hi.value='';});
 lxGuardCheck(false);$('#lx-guard-status').textContent='警戒线已清除（越界日志保留，可单独清空）。';toast('警戒线已清除');};
$('#lx-guard-csv').onclick=()=>{const g=lxLoadGuard();
 if(!g.log.length){$('#lx-guard-status').textContent='越界日志为空，没有可导出的记录。';toast('越界日志为空');return;}
 const csv='\ufeff时间ISO,参数key,参数名,越界值,方向,警戒线,超出量\n'
  +g.log.map(e=>[new Date(e.ts).toISOString(),e.key,e.label,e.value,e.side,e.limit,e.excess].map(lxCsvCell).join(',')).join('\n');
 hxDownload(p.id+'-guard-log.csv',csv,'text/csv;charset=utf-8');
 $('#lx-guard-status').textContent='越界日志 CSV 已导出（'+g.log.length+' 条）。';toast('越界日志已导出');};
$('#lx-guard-log-clear').onclick=()=>{const g=lxLoadGuard();g.log=[];lxSaveGuard(g);
 lxGuardCheck(false);$('#lx-guard-status').textContent='越界事件日志已清空。';toast('越界日志已清空');};
let lxGuardTimer=null;
function lxGuardSoon(){clearTimeout(lxGuardTimer);
 lxGuardTimer=setTimeout(()=>{if(!document.contains(lxPanelEl))return;
  p.params.forEach(x=>{const el=document.querySelector('[data-lx-cur="'+x.key+'"]');
   if(el)el.textContent=params[x.key];});
  lxGuardCheck(true);},350);}
/* L2 蒙特卡洛稳健性 */
function lxMulberry32(seed){let a=seed>>>0;
 return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function lxSeedInt(s){const str=String(s==null?'':s).trim()||'42';
 if(/^-?\d+$/.test(str))return parseInt(str,10)>>>0;
 let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}
 return h>>>0;}
const lxExcerpt=()=>{const t=(frame.innerText||'').replace(/\s+/g,' ').trim().slice(0,200);
 return{text:t,len:t.length,hash:hxHash(t)};};
let lxMcRows=[],lxMcMeta=null,lxMcRunning=false;
if(!p.params.length){$('#lx-mc-run').disabled=true;
 $('#lx-mc-status').textContent='本作无外部参数，蒙特卡洛稳健性不可用（没有可扰动的参数）。';}
$('#lx-mc-run').onclick=async()=>{if(lxMcRunning||!p.params.length)return;
 const amp=Math.min(100,Math.max(1,parseFloat($('#lx-mc-amp').value)||10));
 const n=Math.min(100,Math.max(1,parseInt($('#lx-mc-n').value,10)||30));
 const seedRaw=($('#lx-mc-seed').value||'').trim()||'42';
 $('#lx-mc-amp').value=amp;$('#lx-mc-n').value=n;
 const btn=$('#lx-mc-run'),st=$('#lx-mc-status'),out=$('#lx-mc-out');
 lxMcRunning=true;btn.disabled=true;$('#lx-mc-csv').disabled=true;
 st.textContent='蒙特卡洛运行中：'+n+' 次随机扰动（幅度 ±'+amp+'%，种子 '+seedRaw+'）…';
 const preState=captureState(),base=lxExcerpt(),rnd=lxMulberry32(lxSeedInt(seedRaw));
 const rows=[],extremes={};
 p.params.forEach(x=>extremes[x.key]={min:Infinity,max:-Infinity});
 try{
  for(let i=0;i<n;i++){const np={};
   for(const x of p.params){const cur=preState.params[x.key];
    const span=cur!==0?Math.abs(cur):(x.max-x.min);
    let v=cur+(rnd()*2-1)*(amp/100)*span;
    v=Math.min(x.max,Math.max(x.min,v));
    v=(x.min%1||x.max%1||x.val%1)?Math.round(v*10)/10:Math.round(v);
    np[x.key]=v;
    if(v<extremes[x.key].min)extremes[x.key].min=v;
    if(v>extremes[x.key].max)extremes[x.key].max=v;}
   applyState({params:np,clicks:recordedClicks.slice(),fx:preState.fx},false);
   await hxWait();
   const ex=lxExcerpt();
   rows.push({i:i+1,params:np,len:ex.len,hash:ex.hash,changed:ex.hash!==base.hash});}
 }finally{
  try{const restore=JSON.parse(JSON.stringify(preState));
   restore.clicks=recordedClicks.slice();applyState(restore,false);await hxWait();}catch(e){}
  lxMcRunning=false;btn.disabled=false;}
 lxMcRows=rows;lxMcMeta={amp,n,seed:seedRaw,baseLen:base.len};
 const changed=rows.filter(r=>r.changed).length;
 const lens=rows.map(r=>r.len);
 const mean=lens.length?Math.round(lens.reduce((a,b)=>a+b,0)/lens.length*10)/10:0;
 const summary='蒙特卡洛完成：'+n+' 次扰动（幅度 ±'+amp+'%，种子 '+seedRaw+'），输出变化率 '
  +changed+'/'+n+'（'+Math.round(changed/n*100)+'%，与基线摘录不同占比）；摘录长度 均值 '+mean
  +' / 最小 '+(lens.length?Math.min(...lens):0)+' / 最大 '+(lens.length?Math.max(...lens):0)
  +'（基线 '+base.len+'）；参数极值：'
  +p.params.map(x=>x.label+' '+extremes[x.key].min+'–'+extremes[x.key].max).join('，')
  +'。已恢复运行前状态。同一种子再次运行，参数序列与统计一致。';
 st.textContent=summary;
 out.innerHTML='<div class="kx-table-wrap" style="max-height:320px;overflow:auto"><table class="kx-table"><thead><tr>'
  +'<th>#</th>'+p.params.map(x=>'<th>'+esc(x.label)+'</th>').join('')
  +'<th>摘录长度</th><th>与基线</th></tr></thead><tbody>'
  +rows.map(r=>'<tr><td>'+r.i+'</td>'+p.params.map(x=>'<td>'+r.params[x.key]+'</td>').join('')
   +'<td>'+r.len+'</td><td>'+(r.changed?'变化':'相同')+'</td></tr>').join('')
  +'</tbody></table></div>';
 $('#lx-mc-csv').disabled=!rows.length;
 lxGuardSoon();};
$('#lx-mc-csv').onclick=()=>{if(!lxMcRows.length||!lxMcMeta)return;
 const csv='\ufeff轮次,'+p.params.map(x=>lxCsvCell(x.key)).join(',')+',摘录长度,摘录哈希,与基线是否变化\n'
  +lxMcRows.map(r=>[r.i,...p.params.map(x=>r.params[x.key]),r.len,r.hash,r.changed?'变化':'相同'].map(lxCsvCell).join(',')).join('\n');
 hxDownload(p.id+'-montecarlo-seed'+lxMcMeta.seed+'.csv',csv,'text/csv;charset=utf-8');
 toast('蒙特卡洛结果 CSV 已导出');};
/* L3 复盘日历提醒 */
const lxRemKey='lx-reminders-'+p.id;
function lxLoadReminders(){const v=store.get(lxRemKey,[]);
 return Array.isArray(v)?v.filter(r=>r&&typeof r==='object'&&lxNum(r.when)!=null).slice(0,50):[];}
const lxSaveReminders=l=>store.set(lxRemKey,l.slice(0,50));
const lxIcsTime=ts=>new Date(ts).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
const lxIcsEsc=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
function lxRenderReminders(){const box=$('#lx-rem-list');if(!box)return;
 const list=lxLoadReminders(),now=Date.now();
 box.innerHTML=list.length?list.map((r,i)=>{
   const due=!r.done&&r.when<=now;
   return '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'
   +'<span style="flex:1;min-width:160px;color:var(--sub);font-size:14px;line-height:1.6">'
   +(due?'<b style="color:#b91c1c">已到期</b> · ':'')+(r.done?'<b>已完成</b> · ':'')
   +esc(hxTime(r.when))+(r.note?' · '+esc(r.note):'')+'</span>'
   +(r.done?'':'<button class="btn gx-btn" data-lx-rem-done="'+i+'">标记完成</button>')
   +'<button class="btn gx-btn" data-lx-rem-del="'+i+'">删除</button></div>';}).join('')
  :'<p style="color:var(--sub);margin:0">还没有提醒。选好时间点「生成 .ics 并保存提醒」。</p>';
 box.querySelectorAll('[data-lx-rem-done]').forEach(b=>b.onclick=()=>{
  const l=lxLoadReminders(),r=l[+b.dataset.lxRemDone];if(!r)return;
  r.done=true;lxSaveReminders(l);lxRenderReminders();
  $('#lx-rem-msg').textContent='已标记完成：'+hxTime(r.when)+(r.note?' · '+r.note:'')+'。';});
 box.querySelectorAll('[data-lx-rem-del]').forEach(b=>b.onclick=()=>{
  const l=lxLoadReminders(),r=l.splice(+b.dataset.lxRemDel,1)[0];
  lxSaveReminders(l);lxRenderReminders();
  $('#lx-rem-msg').textContent='提醒已删除'+(r?'：'+hxTime(r.when):'')+'（已导入日历的 .ics 不受影响）。';});}
(function lxInitReminder(){const inp=$('#lx-rem-when');
 const d=new Date(Date.now()+24*3600*1000);d.setHours(9,0,0,0);
 const pad=n=>String(n).padStart(2,'0');
 inp.value=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes());
 lxRenderReminders();
 const due=lxLoadReminders().filter(r=>!r.done&&r.when<=Date.now()).length;
 $('#lx-rem-msg').textContent=due?'有 '+due+' 条提醒已到期，见下方列表，可标记完成或删除。'
  :'默认时间已预填为明天 09:00，可改。生成后把 .ics 导入手机/电脑日历即可到点提醒。';})();
$('#lx-rem-add').onclick=()=>{const raw=$('#lx-rem-when').value;
 const when=raw?new Date(raw).getTime():NaN;
 if(!isFinite(when)){$('#lx-rem-msg').textContent='请先选择提醒的日期时间，再生成 .ics。';
  $('#lx-rem-when').focus();return;}
 const note=($('#lx-rem-note').value||'').trim().slice(0,80);
 const url=hxDirectUrl();
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MiniLab//lx-reminder//ZH-CN',
  'BEGIN:VEVENT','UID:lx-'+p.id+'-'+when+'@minilab',
  'DTSTAMP:'+lxIcsTime(Date.now()),'DTSTART:'+lxIcsTime(when),'DTEND:'+lxIcsTime(when+30*60*1000),
  'SUMMARY:'+lxIcsEsc('复盘提醒：'+p.name+(note?'（'+note+'）':'')),
  'DESCRIPTION:'+lxIcsEsc('复盘 MiniLab 作品「'+p.name+'」'+(note?'：'+note:'')+'\n详情直达：'+url),
  'URL:'+url,'END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';
 hxDownload(p.id+'-reminder.ics',ics,'text/calendar;charset=utf-8');
 const l=lxLoadReminders();l.push({when,note,done:false,createdAt:Date.now()});
 l.sort((a,b)=>a.when-b.when);lxSaveReminders(l);lxRenderReminders();
 $('#lx-rem-msg').textContent='提醒已保存到本机，.ics 已生成下载（'+hxTime(when)+'，含作品名与详情链接），导入日历后到点提醒。'
  +(when<=Date.now()?'该时间已过，下方列表会显示「已到期」。':'');
 toast('提醒已保存，.ics 已下载');};
/* L4 分享卡 PNG */
function lxWrapText(g,text,maxW){const lines=[];let line='';
 for(const ch of String(text)){if(g.measureText(line+ch).width>maxW&&line){lines.push(line);line=ch;}
  else line+=ch;}
 if(line)lines.push(line);return lines;}
function lxDrawCard(){const c=document.createElement('canvas');c.width=1080;c.height=1350;
 const g=c.getContext('2d');
 const grad=g.createLinearGradient(0,0,1080,1350);
 grad.addColorStop(0,'hsl('+CAT_HUE[p.cat]+' 80% 58%)');
 grad.addColorStop(1,'hsl('+((CAT_HUE[p.cat]+50)%360)+' 85% 46%)');
 g.fillStyle=grad;g.fillRect(0,0,1080,1350);
 g.fillStyle='rgba(255,255,255,.16)';
 [[880,180,260],[140,1180,320],[980,1120,150]].forEach(([x,y,r])=>{
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();});
 g.fillStyle='#ffffff';
 g.beginPath();
 if(g.roundRect)g.roundRect(70,70,940,1210,48);else g.rect(70,70,940,1210);
 g.fill();
 let y=190;const x0=140,maxW=800;
 g.fillStyle='hsl('+CAT_HUE[p.cat]+' 70% 45%)';
 g.font='700 40px sans-serif';
 g.fillText('MiniLab 微效工坊 · '+catById(p.cat).name+' / '+p.sub,x0,y);y+=44;
 g.fillStyle='#e2e7f2';g.fillRect(x0,y,maxW,4);y+=96;
 g.fillStyle='#141a2e';g.font='800 84px sans-serif';
 lxWrapText(g,p.name,maxW).slice(0,3).forEach(line=>{g.fillText(line,x0,y);y+=104;});
 y+=16;g.fillStyle='#5b6a8c';g.font='42px sans-serif';
 lxWrapText(g,p.desc,maxW).slice(0,5).forEach(line=>{g.fillText(line,x0,y);y+=62;});
 y+=34;g.fillStyle='#141a2e';g.font='700 44px sans-serif';
 g.fillText('当前参数摘要',x0,y);y+=66;
 g.fillStyle='#33415e';g.font='40px sans-serif';
 hxParamLines(captureState()).slice(0,8).forEach(line=>{
  lxWrapText(g,'· '+line,maxW).slice(0,2).forEach(w=>{g.fillText(w,x0,y);y+=58;});});
 y=Math.max(y+30,1050);
 g.fillStyle='#e2e7f2';g.fillRect(x0,y,maxW,4);y+=72;
 g.fillStyle='#5b5bd6';g.font='700 36px sans-serif';
 lxWrapText(g,hxDirectUrl(),maxW).slice(0,3).forEach(line=>{g.fillText(line,x0,y);y+=52;});
 g.fillStyle='#8a97b5';g.font='36px sans-serif';
 g.fillText(new Date().toLocaleDateString('zh-CN')+' · 评分 '+p.score+' / 100',x0,1220);
 return c;}
function lxShowCardPreview(c){const img=$('#lx-card-img');
 img.src=c.toDataURL('image/png');img.style.display='block';}
$('#lx-card-preview-btn').onclick=()=>{const c=lxDrawCard();lxShowCardPreview(c);
 $('#lx-card-msg').textContent='分享卡预览已生成（1080×1350，含当前参数摘要），点「下载分享卡 PNG」保存原图。';};
$('#lx-card-dl').onclick=()=>{const c=lxDrawCard();lxShowCardPreview(c);
 c.toBlob(blob=>{if(!blob){$('#lx-card-msg').textContent='分享卡生成失败：浏览器未能导出 PNG。';return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=p.id+'-share-card.png';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  $('#lx-card-msg').textContent='分享卡 PNG 已下载（1080×1350，约 '+Math.round(blob.size/1024)+' KB），预览见下方缩略图。';
  toast('分享卡 PNG 已下载');},'image/png');};
/* L5 本作使用统计 */
const lxStatKey='lx-stats-'+p.id;
function lxLoadStats(){const v=store.get(lxStatKey,null);
 const s={visits:0,dwellSec:0,paramChanges:0,firstAt:null,lastAt:null};
 if(v&&typeof v==='object'){
  s.visits=Math.max(0,Math.floor(lxNum(v.visits)||0));
  s.dwellSec=Math.max(0,Math.floor(lxNum(v.dwellSec)||0));
  s.paramChanges=Math.max(0,Math.floor(lxNum(v.paramChanges)||0));
  s.firstAt=lxNum(v.firstAt);s.lastAt=lxNum(v.lastAt);}
 return s;}
let lxStatStart=Date.now();
const lxStatElapsed=()=>Math.max(0,Math.floor((Date.now()-lxStatStart)/1000));
function lxRenderStats(){const out=$('#lx-stat-out');if(!out)return;
 const s=lxLoadStats();
 out.textContent='打开次数 '+s.visits+' 次 · 累计停留 '+(s.dwellSec+lxStatElapsed())+' 秒（本次 '+lxStatElapsed()+' 秒）'
  +' · 参数变更 '+s.paramChanges+' 次\n首次打开 '+(s.firstAt?hxTime(s.firstAt):'—')
  +' · 最近打开 '+(s.lastAt?hxTime(s.lastAt):'—')
  +(p.params.length?'':'\n本作无外部参数，参数变更次数恒为 0。');}
function lxStatSettle(){if(!document.contains(lxPanelEl))return;
 const el=lxStatElapsed();if(el<=0)return;
 const s=lxLoadStats();s.dwellSec+=el;store.set(lxStatKey,s);lxStatStart=Date.now();}
(function lxInitStats(){const s=lxLoadStats(),now=Date.now();
 s.visits+=1;if(!s.firstAt)s.firstAt=now;s.lastAt=now;
 store.set(lxStatKey,s);lxStatStart=now;lxRenderStats();})();
document.addEventListener('visibilitychange',()=>{
 if(!document.contains(lxPanelEl))return;
 if(document.visibilityState==='hidden'){lxStatSettle();lxRenderStats();}
 else lxStatStart=Date.now();});
window.addEventListener('pagehide',()=>{lxStatSettle();});
const lxStatTick=setInterval(()=>{if(!document.contains(lxPanelEl)){clearInterval(lxStatTick);return;}
 lxRenderStats();},5000);
let lxParamChangeTimer=null;
/* ===== 数理与生命：罗马数字/复数/三角形/DNA/摩尔质量（2027-01-01 00点轮新增） =====
   五项均不依赖 p.params。纯函数在前（node 可 require），DOM 接线在后并做存在性守卫。
   原子量：IUPAC 2021 常规原子量（conventional atomic weights）。 */
const txErr=error=>({ok:false,error});
const txDownload=(name,text,type)=>{const blob=new Blob([text],{type:type||'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
function txTrim(n,d){const v=Number(n);if(!isFinite(v))return String(n);let s=v.toFixed(d===undefined?6:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s;}

/* T1 罗马数字 */
const TX_ROMAN_TABLE=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
function txToRoman(n){
 const v=Number(n);
 if(!Number.isInteger(v))return txErr('阿拉伯数字须为整数，如 2026；现在填的是「'+n+'」。');
 if(v<1||v>3999)return txErr('超出范围：标准罗马数字只表示 1–3999（无 0、无负数、M 最多三个），'+v+' 不在范围内。');
 let x=v,out='';
 for(const [val,sym] of TX_ROMAN_TABLE){while(x>=val){out+=sym;x-=val;}}
 return {ok:true,value:v,roman:out};
}
function txFromRoman(input){
 const s=String(input||'').trim().toUpperCase();
 if(!s)return txErr('还没有填罗马数字：填如 MMXXVI，或填阿拉伯数字 2026。');
 if(/[^IVXLCDM]/.test(s))return txErr('含非法字符：罗马数字只能用 I V X L C D M，检查「'+s+'」。');
 if(/(.)\1{3,}/.test(s))return txErr('不合法：「'+s+'」中同一符号连续出现 4 次以上。I/X/C/M 最多连写 3 次（如 4 应写 IV 而非 IIII，40 应写 XL 而非 XXXX）。');
 if(/[VLD].*[VLD]/.test(s)&&/(V.*V|L.*L|D.*D)/.test(s))return txErr('不合法：V、L、D 不能重复（如 VV 应写 X，LL 应写 C，DD 应写 M）。');
 if(!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s))
  return txErr('不合法的罗马数字：「'+s+'」。减法记法只允许 IV/IX、XL/XC、CD/CM 六种（如 99 应写 XCIX 而非 IC，49 应写 XLIX 而非 IL），且符号须从大到小排列。');
 const val={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
 let total=0;
 for(let i=0;i<s.length;i++){const cur=val[s[i]],next=i+1<s.length?val[s[i+1]]:0;total+=cur<next?-cur:cur;}
 return {ok:true,value:total,roman:s};
}
function txRomanConvert(input){
 const s=String(input||'').trim();
 if(!s)return txErr('还没有填内容：填阿拉伯数字 2026 转罗马，或填 MMXXVI 转阿拉伯。');
 if(/^[+-]?\d+$/.test(s))return txToRoman(Number(s));
 if(/^[+-]?[\d.]+$/.test(s))return txErr('阿拉伯数字须为 1–3999 的整数，如 2026；小数/负数/0 没有标准罗马写法。');
 return txFromRoman(s);
}

/* T2 复数 */
function txFormatComplex(re,im){
 const r=Math.abs(re)<1e-12?0:re,i=Math.abs(im)<1e-12?0:im;
 if(i===0)return txTrim(r);
 if(r===0)return (i===1?'i':i===-1?'-i':txTrim(i)+'i');
 const imag=Math.abs(i)===1?'i':txTrim(Math.abs(i))+'i';
 return txTrim(r)+(i>0?'+':'-')+imag;
}
function txComplex(a,b,c,d){
 const v=[a,b,c,d].map(Number);
 if(v.some(x=>!isFinite(x)))return txErr('四个数都要填数字：z1=a+bi、z2=c+di，如 a=3、b=4、c=1、d=-2。');
 const [A,B,C,D]=v;
 const den=C*C+D*D;
 if(den===0)return txErr('除数 z2 不能为 0+0i：除以零无意义，请改 c、d 后再算（和/差/积仍可单独看，但本工具一次算全套）。');
 const prod={re:A*C-B*D,im:A*D+B*C};
 const quot={re:(A*C+B*D)/den,im:(B*C-A*D)/den};
 const mod1=Math.hypot(A,B),mod2=Math.hypot(C,D);
 const arg1=Math.atan2(B,A)*180/Math.PI,arg2=Math.atan2(D,C)*180/Math.PI;
 return {ok:true,a:A,b:B,c:C,d:D,
  sum:{re:A+C,im:B+D},diff:{re:A-C,im:B-D},prod,quot,
  mod1,mod2,arg1,arg2,conj1:{re:A,im:-B},conj2:{re:C,im:-D}};
}

/* T3 三角形 SSS */
function txTriangle(a,b,c){
 const v=[a,b,c].map(Number);
 if(v.some(x=>!isFinite(x)))return txErr('三条边都要填数字，如 3、4、5。');
 const [A,B,C]=v;
 if(A<=0||B<=0||C<=0)return txErr('边长须大于 0：现在是 '+A+'、'+B+'、'+C+'。');
 if(A+B<=C||A+C<=B||B+C<=A)return txErr('不满足三角不等式：任意两边之和须大于第三边（'+A+'+'+B+(A+B<=C?' ≤ '+C:'')+(A+C<=B?'; '+A+'+'+C+' ≤ '+B:'')+(B+C<=A?'; '+B+'+'+C+' ≤ '+A:'')+'），构不成三角形'+(A+B===C||A+C===B||B+C===A?'（等号时退化为线段）':'')+'。');
 const s=(A+B+C)/2;
 const area=Math.sqrt(s*(s-A)*(s-B)*(s-C));
 const ang=(x,y,z)=>Math.acos(Math.min(1,Math.max(-1,(y*y+z*z-x*x)/(2*y*z))))*180/Math.PI;
 const angA=ang(A,B,C),angB=ang(B,A,C),angC=180-angA-angB;
 const R=A*B*C/(4*area),r=area/s;
 const sides=[A,B,C].sort((x,y)=>x-y);
 const type=Math.abs(sides[0]*sides[0]+sides[1]*sides[1]-sides[2]*sides[2])<1e-9*Math.max(1,sides[2]*sides[2])?'直角三角形'
  :(sides[0]*sides[0]+sides[1]*sides[1]>sides[2]*sides[2]?'锐角三角形':'钝角三角形');
 const shape=A===B&&B===C?'等边':(A===B||B===C||A===C?'等腰':'不等边');
 return {ok:true,a:A,b:B,c:C,perimeter:A+B+C,s,area,angA,angB,angC,R,r,type,shape};
}

/* T4 DNA */
const TX_CODON={TTT:['F','Phe'],TTC:['F','Phe'],TTA:['L','Leu'],TTG:['L','Leu'],
 CTT:['L','Leu'],CTC:['L','Leu'],CTA:['L','Leu'],CTG:['L','Leu'],
 ATT:['I','Ile'],ATC:['I','Ile'],ATA:['I','Ile'],ATG:['M','Met'],
 GTT:['V','Val'],GTC:['V','Val'],GTA:['V','Val'],GTG:['V','Val'],
 TCT:['S','Ser'],TCC:['S','Ser'],TCA:['S','Ser'],TCG:['S','Ser'],
 CCT:['P','Pro'],CCC:['P','Pro'],CCA:['P','Pro'],CCG:['P','Pro'],
 ACT:['T','Thr'],ACC:['T','Thr'],ACA:['T','Thr'],ACG:['T','Thr'],
 GCT:['A','Ala'],GCC:['A','Ala'],GCA:['A','Ala'],GCG:['A','Ala'],
 TAT:['Y','Tyr'],TAC:['Y','Tyr'],TAA:['*','Ter'],TAG:['*','Ter'],
 CAT:['H','His'],CAC:['H','His'],CAA:['Q','Gln'],CAG:['Q','Gln'],
 AAT:['N','Asn'],AAC:['N','Asn'],AAA:['K','Lys'],AAG:['K','Lys'],
 GAT:['D','Asp'],GAC:['D','Asp'],GAA:['E','Glu'],GAG:['E','Glu'],
 TGT:['C','Cys'],TGC:['C','Cys'],TGA:['*','Ter'],TGG:['W','Trp'],
 CGT:['R','Arg'],CGC:['R','Arg'],CGA:['R','Arg'],CGG:['R','Arg'],
 AGT:['S','Ser'],AGC:['S','Ser'],AGA:['R','Arg'],AGG:['R','Arg'],
 GGT:['G','Gly'],GGC:['G','Gly'],GGA:['G','Gly'],GGG:['G','Gly']};
function txDna(input){
 const raw=String(input||'');
 const seq=raw.replace(/\s+/g,'').toUpperCase();
 if(!seq)return txErr('还没有填 DNA 序列：填如 ATGGCTTAA（允许小写与空白）。');
 for(let i=0;i<seq.length;i++){
  if('ACGT'.indexOf(seq[i])<0)
   return txErr('非法字符「'+seq[i]+'」在第 '+(i+1)+' 位（去除空白后计数）：DNA 只含 A/C/G/T'+(seq[i]==='U'?'；U 是 RNA 的碱基，这里请把 U 换成 T 再填':'')+'。');
 }
 const compMap={A:'T',T:'A',C:'G',G:'C'};
 const complement=[...seq].map(ch=>compMap[ch]).join('');
 const reverseComplement=[...complement].reverse().join('');
 const gc=[...seq].filter(ch=>ch==='G'||ch==='C').length;
 const codons=[],aa1=[],aa3=[];
 for(let i=0;i+3<=seq.length;i+=3){
  const codon=seq.slice(i,i+3),hit=TX_CODON[codon];
  codons.push(codon);aa1.push(hit[0]);aa3.push(hit[1]);
 }
 const stopIndex=aa1.indexOf('*');
 return {ok:true,seq,length:seq.length,complement,reverseComplement,
  gcCount:gc,gcPercent:gc/seq.length*100,
  mrna:seq.replace(/T/g,'U'),codons,aa1,aa3,
  trailing:seq.length%3,stopIndex};
}

/* T5 摩尔质量：IUPAC 2021 常规原子量 */
const TX_ATOMIC={H:1.008,He:4.003,Li:6.94,Be:9.012,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.180,
 Na:22.990,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.95,K:39.098,Ca:40.078,
 Cr:52.00,Mn:54.938,Fe:55.845,Co:58.933,Ni:58.693,Cu:63.546,Zn:65.38,Br:79.904,Ag:107.87,
 Sn:118.71,I:126.90,Ba:137.33,Pt:195.08,Au:196.97,Hg:200.59,Pb:207.2};
function txMolar(input){
 const s=String(input||'').replace(/\s+/g,'');
 if(!s)return txErr('还没有填化学式：填如 H2O、H2SO4、Ca(OH)2、C6H12O6。');
 let pos=0;
 function parseGroup(endChar){
  const counts={};
  while(pos<s.length&&s[pos]!==endChar){
   const ch=s[pos];
   if(ch==='('){
    pos++;
    const inner=parseGroup(')');
    if(inner.error)return inner;
    if(pos>=s.length||s[pos]!==')')return {error:'括号不配平：缺少右括号「)」，检查「'+s+'」。'};
    pos++;
    let num='';
    while(pos<s.length&&/\d/.test(s[pos]))num+=s[pos++];
    const mult=num?parseInt(num,10):1;
    if(mult===0)return {error:'括号后下标不能为 0：检查「'+s+'」。'};
    for(const el in inner)counts[el]=(counts[el]||0)+inner[el]*mult;
   }else if(ch===')'){
    return {error:'括号不配平：多出右括号「)」（第 '+(pos+1)+' 个字符），检查「'+s+'」。'};
   }else if(/[A-Z]/.test(ch)){
    let el=ch;pos++;
    if(pos<s.length&&/[a-z]/.test(s[pos]))el+=s[pos++];
    if(!(el in TX_ATOMIC))return {error:'未知元素「'+el+'」：不在内置常用元素表中（'+Object.keys(TX_ATOMIC).length+' 种），或大小写写错（如 CO 是一氧化碳、Co 是钴）。'};
    let num='';
    while(pos<s.length&&/\d/.test(s[pos]))num+=s[pos++];
    const n=num?parseInt(num,10):1;
    if(n===0)return {error:'元素 '+el+' 的下标不能为 0：检查「'+s+'」。'};
    counts[el]=(counts[el]||0)+n;
   }else{
    return {error:'无法识别的字符「'+ch+'」（第 '+(pos+1)+' 个字符）：化学式只含元素符号、数字与括号，元素首字母须大写，如 H2O。'};
   }
  }
  return counts;
 }
 const counts=parseGroup(null);
 if(counts.error)return txErr(counts.error);
 if(pos<s.length)return txErr('括号不配平：检查「'+s+'」。');
 const els=Object.keys(counts);
 if(!els.length)return txErr('化学式为空：填如 H2O。');
 let total=0;const rows=[];
 for(const el of els){
  const mass=TX_ATOMIC[el]*counts[el];total+=mass;
  rows.push({el,count:counts[el],atomic:TX_ATOMIC[el],mass});
 }
 for(const r of rows)r.percent=r.mass/total*100;
 rows.sort((x,y)=>y.mass-x.mass);
 return {ok:true,formula:s,counts,rows,total};
}

if(typeof module!=='undefined'&&module.exports){
 module.exports={txToRoman,txFromRoman,txRomanConvert,txFormatComplex,txComplex,txTriangle,txDna,TX_CODON,txMolar,TX_ATOMIC,txTrim};
}

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#tx-panel')){
function txWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_tx_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;$('#'+outId).textContent=result;$('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_tx_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
/* T1 */
txWire('roman',['tx-roman-input'],'tx-roman-run','tx-roman-copy','tx-roman-status','tx-roman-out',()=>{
 const r=txRomanConvert($('#tx-roman-input').value);
 if(!r.ok)return {error:r.error};
 return r.value+' = '+r.roman+'\n阿拉伯数字：'+r.value+'\n罗马数字：'+r.roman;
},'罗马数字转换完成。');
/* T2 */
txWire('cx',['tx-cx-a','tx-cx-b','tx-cx-c','tx-cx-d'],'tx-cx-run','tx-cx-copy','tx-cx-status','tx-cx-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('tx-cx-a'),g('tx-cx-b'),g('tx-cx-c'),g('tx-cx-d')].some(x=>String(x).trim()===''))
  return {error:'四个数都要填：z1=a+bi、z2=c+di，如 3、4、1、-2。'};
 const r=txComplex(g('tx-cx-a'),g('tx-cx-b'),g('tx-cx-c'),g('tx-cx-d'));
 if(!r.ok)return {error:r.error};
 const f=o=>txFormatComplex(o.re,o.im);
 return 'z1 = '+txFormatComplex(r.a,r.b)+'，z2 = '+txFormatComplex(r.c,r.d)+'\n'
  +'和 z1+z2 = '+f(r.sum)+'\n差 z1-z2 = '+f(r.diff)+'\n积 z1×z2 = '+f(r.prod)+'\n商 z1÷z2 = '+f(r.quot)+'\n'
  +'|z1| = '+txTrim(r.mod1)+'，辐角 arg(z1) = '+txTrim(r.arg1,4)+'°，共轭 z̄1 = '+f(r.conj1)+'\n'
  +'|z2| = '+txTrim(r.mod2)+'，辐角 arg(z2) = '+txTrim(r.arg2,4)+'°，共轭 z̄2 = '+f(r.conj2);
},'复数运算完成。');
/* T3 */
txWire('tri',['tx-tri-a','tx-tri-b','tx-tri-c'],'tx-tri-run','tx-tri-copy','tx-tri-status','tx-tri-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('tx-tri-a'),g('tx-tri-b'),g('tx-tri-c')].some(x=>String(x).trim()===''))
  return {error:'三条边都要填：如 3、4、5。'};
 const r=txTriangle(g('tx-tri-a'),g('tx-tri-b'),g('tx-tri-c'));
 if(!r.ok)return {error:r.error};
 return '边 a='+txTrim(r.a)+'，b='+txTrim(r.b)+'，c='+txTrim(r.c)+'（'+r.shape+r.type+'）\n'
  +'角 A（对边 a）= '+txTrim(r.angA,4)+'°，B = '+txTrim(r.angB,4)+'°，C = '+txTrim(r.angC,4)+'°（和 180°）\n'
  +'周长 = '+txTrim(r.perimeter)+'，半周长 s = '+txTrim(r.s)+'\n'
  +'面积 Δ（海伦公式）= '+txTrim(r.area)+'\n'
  +'外接圆半径 R = abc/(4Δ) = '+txTrim(r.R)+'\n'
  +'内切圆半径 r = Δ/s = '+txTrim(r.r);
},'三角形求解完成。');
/* T4 */
txWire('dna',['tx-dna-input'],'tx-dna-run','tx-dna-copy','tx-dna-status','tx-dna-out',()=>{
 const r=txDna($('#tx-dna-input').value);
 if(!r.ok)return {error:r.error};
 return '原序列（'+r.length+' bp）：'+r.seq+'\n'
  +'互补链：'+r.complement+'\n反向互补链：'+r.reverseComplement+'\n'
  +'GC 含量：'+r.gcCount+'/'+r.length+' = '+txTrim(r.gcPercent,2)+'%\n'
  +'mRNA（T→U）：'+r.mrna+'\n'
  +'密码子：'+(r.codons.join(' ')||'（不足 3 个碱基）')+(r.trailing?'（末尾剩 '+r.trailing+' 个碱基，不构成完整密码子，未翻译）':'')+'\n'
  +'氨基酸（单字母）：'+(r.aa1.join(' ')||'—')+'\n'
  +'氨基酸（三字母）：'+(r.aa3.join('-')||'—')
  +(r.stopIndex>=0?'\n⚠️ 第 '+(r.stopIndex+1)+' 个密码子 '+r.codons[r.stopIndex]+' 是终止密码子（* / Ter），翻译到此停止；其后密码子仅列出供核对。':'\n未出现终止密码子。');
},'DNA 分析完成。');
/* T5 */
txWire('molar',['tx-molar-input'],'tx-molar-run','tx-molar-copy','tx-molar-status','tx-molar-out',()=>{
 const r=txMolar($('#tx-molar-input').value);
 if(!r.ok)return {error:r.error};
 return '化学式：'+r.formula+'\n摩尔质量 M = '+txTrim(r.total,4)+' g/mol（原子量：IUPAC 2021 常规原子量）\n'
  +r.rows.map(x=>x.el+' × '+x.count+'：'+txTrim(x.atomic,4)+' × '+x.count+' = '+txTrim(x.mass,4)+' g/mol，占 '+txTrim(x.percent,2)+'%').join('\n');
},'摩尔质量计算完成。');
}
/* ===== 生活与工程速算：房贷对比/露点湿度/分贝叠加/坡度换算/电阻色环（2027-01-01 02点轮新增，暂存于 tx 面板之后） =====
   五项均不依赖 p.params。纯函数在前（node 可 require），DOM 接线在后并做存在性守卫。
   露点用 Magnus 公式 a=17.625、b=243.04；房贷月利率=年利率/12。 */
const uyErr=error=>({ok:false,error});
function uyTrim(n,d){const v=Number(n);if(!isFinite(v))return String(n);let s=v.toFixed(d===undefined?6:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s;}
function uyNum(x){if(x===null||x===undefined||String(x).trim()==='')return NaN;return Number(x);}
function uyMoney(n){const v=Number(n);if(!isFinite(v))return String(n);const neg=v<0;const parts=Math.abs(v).toFixed(2).split('.');parts[0]=parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return (neg?'-':'')+parts.join('.');}

/* U1 房贷对比：等额本息 vs 等额本金 */
function uyMortgage(principal,annualRatePct,years){
 const P=uyNum(principal),ratePct=uyNum(annualRatePct),Y=uyNum(years);
 if(!isFinite(P))return uyErr('本金要填数字（元），如 1000000。');
 if(P<=0)return uyErr('本金须大于 0 元：现在填的是 '+P+'。');
 if(!isFinite(ratePct))return uyErr('年利率要填数字（%），如 3.1；无息填 0。');
 if(ratePct<0)return uyErr('年利率不能为负：现在填的是 '+ratePct+'%。');
 if(!isFinite(Y)||!Number.isInteger(Y)||Y<=0)return uyErr('年限须为正整数（年），如 30；现在填的是「'+years+'」。');
 const n=Y*12,r=ratePct/100/12;
 let instMonthly,instInterest;
 if(r===0){instMonthly=P/n;instInterest=0;}
 else{const f=Math.pow(1+r,n);instMonthly=P*r*f/(f-1);instInterest=instMonthly*n-P;}
 const prinPerMonth=P/n;
 const eqFirst=prinPerMonth+P*r;
 const eqLast=prinPerMonth+prinPerMonth*r;
 const eqInterest=r*P*(n+1)/2;
 const eqDecrement=prinPerMonth*r;
 return {ok:true,principal:P,annualRatePct:ratePct,years:Y,months:n,monthlyRate:r,
  installment:{monthly:instMonthly,totalPayment:instMonthly*n,totalInterest:instInterest},
  equalPrincipal:{principalPerMonth:prinPerMonth,first:eqFirst,last:eqLast,decrement:eqDecrement,totalInterest:eqInterest,totalPayment:P+eqInterest},
  interestDiff:instInterest-eqInterest,firstDiff:eqFirst-instMonthly};
}

/* U2 露点与湿度：Magnus a=17.625、b=243.04 */
const UY_MAGNUS_A=17.625,UY_MAGNUS_B=243.04;
function uyDewComfort(td){
 if(td<10)return {level:'干燥舒适',advice:'空气偏干，注意保湿补水。'};
 if(td<13)return {level:'舒适',advice:'体感干爽，多数人觉得舒服。'};
 if(td<16)return {level:'略感闷',advice:'湿度开始明显，活动量大时易出汗。'};
 if(td<18)return {level:'闷热',advice:'出汗蒸发变慢，注意通风。'};
 if(td<21)return {level:'闷热难受',advice:'空气含水量高，建议开空调或除湿。'};
 if(td<24)return {level:'很闷热',advice:'出汗不易蒸发，注意降温、补水、防中暑。'};
 return {level:'极闷热',advice:'接近热带雨林体感，务必降温补水、减少户外活动。'};
}
function uyDewPoint(tempC,rhPct){
 const T=uyNum(tempC),RH=uyNum(rhPct);
 if(!isFinite(T))return uyErr('温度要填数字（℃），如 30。');
 if(T<=-UY_MAGNUS_B)return uyErr('温度 '+T+'℃ 超出 Magnus 公式定义域（须大于 -243.04℃）。');
 if(!isFinite(RH))return uyErr('相对湿度要填数字（%），如 60。');
 if(RH<=0||RH>100)return uyErr('相对湿度须在 0–100% 之间（不含 0，含 100）：现在填的是 '+RH+'%。');
 const a=UY_MAGNUS_A,b=UY_MAGNUS_B;
 const gamma=Math.log(RH/100)+a*T/(b+T);
 const dew=b*gamma/(a-gamma);
 const es=6.112*Math.exp(a*T/(b+T)); /* 饱和水汽压 hPa */
 const e=es*RH/100; /* 实际水汽压 hPa */
 const absHumidity=216.7*e/(T+273.15); /* g/m³ */
 return {ok:true,temp:T,rh:RH,dewPoint:dew,absHumidity,saturationVaporPressure:es,vaporPressure:e,
  spread:T-dew,comfort:uyDewComfort(dew)};
}

/* U3 分贝叠加：按声强求和 */
function uyDecibel(input){
 const tokens=String(input===null||input===undefined?'':input).split(/[,，、;；\s]+/).filter(s=>s!=='');
 if(!tokens.length)return uyErr('还没有填声级：填如 80,80 或 80,70（逗号分隔，单位 dB，只填数字）。');
 const levels=[];
 for(let i=0;i<tokens.length;i++){
  const v=Number(tokens[i]);
  if(!isFinite(v))return uyErr('第 '+(i+1)+' 个声级「'+tokens[i]+'」不是数字：只填数字并用逗号分隔，如 80,70。');
  levels.push(v);
 }
 const max=Math.max.apply(null,levels);
 const shiftedSum=levels.reduce((s,L)=>s+Math.pow(10,(L-max)/10),0);
 const combined=max+10*Math.log10(shiftedSum);
 return {ok:true,levels,count:levels.length,combined,max,
  maxShare:1/shiftedSum*100,diffFromMax:combined-max};
}

/* U4 坡度换算：角度 ↔ 坡度% ↔ 坡比 1:x；或水平距离+高差 */
function uySlope(angle,run,rise){
 const hasA=!(angle===null||angle===undefined||String(angle).trim()==='');
 const hasRun=!(run===null||run===undefined||String(run).trim()==='');
 const hasRise=!(rise===null||rise===undefined||String(rise).trim()==='');
 if(hasA&&hasRise)return uyErr('角度与高差都填了：请只用一种填法——填角度（可再填水平距离算斜距），或清空角度后填水平距离+高差。');
 if(hasA){
  const deg=uyNum(angle);
  if(!isFinite(deg))return uyErr('角度要填数字（°），如 30。');
  if(deg<0||deg>=90)return uyErr('角度须满足 0 ≤ 角度 < 90°（90° 是竖直面，坡度为无穷大）：现在填的是 '+deg+'°。');
  const rad=deg*Math.PI/180,tan=Math.tan(rad);
  let runVal=null,riseVal=null,slopeLen=null;
  if(hasRun){
   runVal=uyNum(run);
   if(!isFinite(runVal))return uyErr('水平距离要填数字，如 100。');
   if(runVal<=0)return uyErr('水平距离须大于 0：现在填的是 '+runVal+'。');
   riseVal=runVal*tan;slopeLen=runVal/Math.cos(rad);
  }
  return {ok:true,mode:'angle',angleDeg:deg,pct:tan*100,ratioX:tan===0?Infinity:1/tan,
   run:runVal,rise:riseVal,slopeLen,downhill:false};
 }
 if(!hasRun||!hasRise)return uyErr('两种填法选一：填角度（如 30），或不填角度、填水平距离+高差（如 100 与 10，高差为负表示下坡）。');
 const runVal=uyNum(run),riseVal=uyNum(rise);
 if(!isFinite(runVal))return uyErr('水平距离要填数字，如 100。');
 if(runVal<=0)return uyErr('水平距离须大于 0：现在填的是 '+runVal+'。');
 if(!isFinite(riseVal))return uyErr('高差要填数字，如 10；下坡填负数，如 -10。');
 const tan=riseVal/runVal;
 return {ok:true,mode:'distance',angleDeg:Math.atan2(riseVal,runVal)*180/Math.PI,
  pct:tan*100,ratioX:riseVal===0?Infinity:runVal/riseVal,
  run:runVal,rise:riseVal,slopeLen:Math.hypot(runVal,riseVal),downhill:riseVal<0};
}

/* U5 电阻色环：4环/5环 */
const UY_DIGIT={black:0,brown:1,red:2,orange:3,yellow:4,green:5,blue:6,violet:7,grey:8,white:9};
const UY_MULT={silver:0.01,gold:0.1,black:1,brown:10,red:100,orange:1e3,yellow:1e4,green:1e5,blue:1e6,violet:1e7,grey:1e8,white:1e9};
const UY_TOL={brown:1,red:2,green:0.5,blue:0.25,violet:0.1,grey:0.05,gold:5,silver:10};
const UY_COLOR_CN={black:'黑',brown:'棕',red:'红',orange:'橙',yellow:'黄',green:'绿',blue:'蓝',violet:'紫',grey:'灰',white:'白',gold:'金',silver:'银'};
function uyFormatOhms(v){
 const x=Number(v);
 if(!isFinite(x))return String(v);
 const ax=Math.abs(x);
 if(ax>=1e6)return uyTrim(x/1e6,4)+'MΩ';
 if(ax>=1e3)return uyTrim(x/1e3,4)+'kΩ';
 return uyTrim(x,4)+'Ω';
}
function uyResistor(bands,d1,d2,d3,mult,tol){
 const B=Number(bands);
 if(B!==4&&B!==5)return uyErr('环数只能选 4 环或 5 环。');
 const digitKeys=B===5?[d1,d2,d3]:[d1,d2];
 for(const k of digitKeys)
  if(!(k in UY_DIGIT))return uyErr('数字环颜色不合法：「'+k+'」不能作数字环（数字环只能是黑棕红橙黄绿蓝紫灰白，金/银只作倍率或误差）。');
 if(UY_DIGIT[d1]===0)return uyErr('第 1 位数字不能为黑（0）：色环首位不会是 0，请检查读环方向是否反了。');
 if(!(mult in UY_MULT))return uyErr('倍率环颜色不合法：「'+mult+'」。');
 if(!(tol in UY_TOL))return uyErr('误差环颜色不合法：「'+tol+'」（误差环只能是棕红绿蓝紫灰金银）。');
 const base=B===5?UY_DIGIT[d1]*100+UY_DIGIT[d2]*10+UY_DIGIT[d3]:UY_DIGIT[d1]*10+UY_DIGIT[d2];
 const multVal=UY_MULT[mult],tolPct=UY_TOL[tol];
 const value=base*multVal;
 const keys=B===5?[d1,d2,d3,mult,tol]:[d1,d2,mult,tol];
 return {ok:true,bands:B,base,mult:multVal,tolPct,value,
  low:value*(1-tolPct/100),high:value*(1+tolPct/100),
  colors:keys.map(k=>UY_COLOR_CN[k]),valueText:uyFormatOhms(value),
  lowText:uyFormatOhms(value*(1-tolPct/100)),highText:uyFormatOhms(value*(1+tolPct/100))};
}

if(typeof module!=='undefined'&&module.exports){
 module.exports={uyMortgage,uyDewPoint,uyDewComfort,uyDecibel,uySlope,uyResistor,uyFormatOhms,
  UY_DIGIT,UY_MULT,UY_TOL,UY_COLOR_CN,uyTrim,uyMoney};
}

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#uy-panel')){
function uyWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_uy_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;$('#'+outId).textContent=result;$('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_uy_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
/* U1 */
uyWire('loan',['uy-loan-principal','uy-loan-rate','uy-loan-years'],'uy-loan-run','uy-loan-copy','uy-loan-status','uy-loan-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('uy-loan-principal'),g('uy-loan-rate'),g('uy-loan-years')].some(x=>String(x).trim()===''))
  return {error:'三项都要填：本金（元）、年利率（%）、年限（年），如 1000000、3.1、30。'};
 const r=uyMortgage(g('uy-loan-principal'),g('uy-loan-rate'),g('uy-loan-years'));
 if(!r.ok)return {error:r.error};
 return '本金 '+uyMoney(r.principal)+' 元，年利率 '+uyTrim(r.annualRatePct)+'%（月利率 '+uyTrim(r.monthlyRate*100,4)+'%），'+r.years+' 年共 '+r.months+' 期\n'
  +'等额本息：月供 '+uyMoney(r.installment.monthly)+' 元（每月相同），总还款 '+uyMoney(r.installment.totalPayment)+' 元，总利息 '+uyMoney(r.installment.totalInterest)+' 元\n'
  +'等额本金：每月还本金 '+uyMoney(r.equalPrincipal.principalPerMonth)+' 元，首月 '+uyMoney(r.equalPrincipal.first)+' 元，末月 '+uyMoney(r.equalPrincipal.last)+' 元，每月递减 '+uyMoney(r.equalPrincipal.decrement)+' 元，总利息 '+uyMoney(r.equalPrincipal.totalInterest)+' 元\n'
  +(r.monthlyRate===0?'年利率为 0：两种还法月供都等于本金÷期数，总利息均为 0，差额 0 元。'
   :'总利息差：等额本息比等额本金多 '+uyMoney(r.interestDiff)+' 元；但等额本金首月比等额本息月供高 '+uyMoney(r.firstDiff)+' 元，前期压力更大。');
},'房贷对比完成。');
/* U2 */
uyWire('dew',['uy-dew-temp','uy-dew-rh'],'uy-dew-run','uy-dew-copy','uy-dew-status','uy-dew-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('uy-dew-temp'),g('uy-dew-rh')].some(x=>String(x).trim()===''))
  return {error:'温度与相对湿度都要填：如 30℃、60%。'};
 const r=uyDewPoint(g('uy-dew-temp'),g('uy-dew-rh'));
 if(!r.ok)return {error:r.error};
 return '温度 '+uyTrim(r.temp)+'℃，相对湿度 '+uyTrim(r.rh)+'%\n'
  +'露点 ≈ '+uyTrim(r.dewPoint,2)+'℃（Magnus 公式 a=17.625、b=243.04'+(r.rh===100?'；湿度 100% 时露点等于温度':'')+'）\n'
  +'绝对湿度 ≈ '+uyTrim(r.absHumidity,2)+' g/m³（饱和水汽压约 '+uyTrim(r.saturationVaporPressure,2)+' hPa，实际水汽压约 '+uyTrim(r.vaporPressure,2)+' hPa）\n'
  +'温度与露点差 '+uyTrim(r.spread,2)+'℃，差值越小越接近结露/起雾\n'
  +'体感：'+r.comfort.level+'——'+r.comfort.advice;
},'露点与湿度计算完成。');
/* U3 */
uyWire('db',['uy-db-input'],'uy-db-run','uy-db-copy','uy-db-status','uy-db-out',()=>{
 const r=uyDecibel($('#uy-db-input').value);
 if(!r.ok)return {error:r.error};
 return '声级：'+r.levels.map(x=>uyTrim(x)).join('、')+' dB（'+r.count+' 个声源）\n'
  +'合成声级 = '+uyTrim(r.combined,2)+' dB（按声强叠加 10·log10(Σ10^(Li/10))，不是直接相加）\n'
  +'最响单源 '+uyTrim(r.max)+' dB，占总声强约 '+uyTrim(r.maxShare,2)+'%\n'
  +'合成比最响单源高 '+uyTrim(r.diffFromMax,2)+' dB（两个等响声源合成高 3.01 dB；差值越小，其余声源贡献越小）';
},'分贝叠加计算完成。');
/* U4 */
uyWire('slope',['uy-slope-angle','uy-slope-dist','uy-slope-rise'],'uy-slope-run','uy-slope-copy','uy-slope-status','uy-slope-out',()=>{
 const g=id=>$('#'+id).value;
 const r=uySlope(g('uy-slope-angle'),g('uy-slope-dist'),g('uy-slope-rise'));
 if(!r.ok)return {error:r.error};
 const ratioText=!isFinite(r.ratioX)?'1:∞（水平）':'1:'+uyTrim(Math.abs(r.ratioX),3)+(r.downhill?'（下坡）':'');
 let distLine;
 if(r.run!==null)
  distLine='水平距离 '+uyTrim(r.run)+'，高差 '+uyTrim(r.rise,2)+(r.downhill?'（下坡）':'')+'，斜距 '+uyTrim(r.slopeLen,2)+'（距离单位与输入相同）';
 else{
  const tan=r.pct/100;
  distLine='按水平前进 100 换算：升高 '+uyTrim(r.pct,2)+'，斜距 '+uyTrim(100*Math.sqrt(1+tan*tan),2)+'（再填水平距离可算实际高差与斜距）';
 }
 return '角度 '+uyTrim(r.angleDeg,2)+'°'+(r.downhill?'（下坡）':'')+' ↔ 坡度 '+uyTrim(r.pct,2)+'% ↔ 坡比 '+ratioText+'\n'+distLine;
},'坡度换算完成。');
/* U5 */
uyWire('res',['uy-res-bands','uy-res-d1','uy-res-d2','uy-res-d3','uy-res-mult','uy-res-tol'],'uy-res-run','uy-res-copy','uy-res-status','uy-res-out',()=>{
 const g=id=>$('#'+id).value;
 const r=uyResistor(g('uy-res-bands'),g('uy-res-d1'),g('uy-res-d2'),g('uy-res-d3'),g('uy-res-mult'),g('uy-res-tol'));
 if(!r.ok)return {error:r.error};
 return '色环（'+r.bands+' 环）：'+r.colors.join(' ')+'\n'
  +'读法：有效数字 '+r.base+' × 倍率 '+uyTrim(r.mult)+' = '+uyTrim(r.value)+'Ω\n'
  +'阻值 = '+r.valueText+' ±'+uyTrim(r.tolPct)+'%\n'
  +'误差范围：'+r.lowText+' – '+r.highText;
},'电阻色环读数完成。');
}
/* ===== 健康与运动：BMI/BMR·TDEE/心率区间/跑步配速/睡眠周期（2027-01-01 04点轮新增，暂存未合入） =====
   五项均不依赖 p.params，均为公开公式估算。纯函数在前（node 可 require），DOM 接线在后并做存在性守卫。
   BMI 分级：中国成人标准 <18.5 偏瘦、18.5–24 正常、24–28 超重、≥28 肥胖。
   BMR：Mifflin-St Jeor；心率：220-年龄估最大心率 + Karvonen 储备心率五区；睡眠：90 分钟/周期 + 14 分钟潜伏期。 */
const vzErr=error=>({ok:false,error});
function vzTrim(n,d){const v=Number(n);if(!isFinite(v))return String(n);let s=v.toFixed(d===undefined?6:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s;}
function vzNum(x){if(x===null||x===undefined||String(x).trim()==='')return NaN;return Number(x);}
function vzPad2(n){return (n<10?'0':'')+n;}
function vzCheckBody(heightCm,weightKg){
 const H=vzNum(heightCm),W=vzNum(weightKg);
 if(!isFinite(H))return {error:'身高要填数字（cm），如 170。'};
 if(H<=0)return {error:'身高须大于 0 cm：现在填的是 '+H+'。'};
 if(H<50)return {error:'身高 '+H+' cm 过小：请确认单位是厘米、不是米（如 1.7 米应填 170）。'};
 if(H>300)return {error:'身高 '+H+' cm 超出合理范围（≤300 cm），请确认单位是厘米、不是米。'};
 if(!isFinite(W))return {error:'体重要填数字（kg），如 65。'};
 if(W<=0)return {error:'体重须大于 0 kg：现在填的是 '+W+'。'};
 if(W>500)return {error:'体重 '+W+' kg 超出合理范围（≤500 kg），请检查输入。'};
 return {heightCm:H,weightKg:W};
}
function vzCheckAge(age){
 const A=vzNum(age);
 if(!isFinite(A)||!Number.isInteger(A)||A<=0)return {error:'年龄须为正整数（岁），如 30；现在填的是「'+age+'」。'};
 if(A>120)return {error:'年龄 '+A+' 岁超出合理范围（≤120 岁），请检查输入。'};
 return {age:A};
}

/* V1 BMI 与体型判定：中国成人标准分级 */
function vzBmi(heightCm,weightKg){
 const b=vzCheckBody(heightCm,weightKg);
 if(b.error)return vzErr(b.error);
 const m=b.heightCm/100,m2=m*m;
 const bmi=b.weightKg/m2;
 const bmiR=Math.round(bmi*1e9)/1e9; /* 恰在分级边界时防浮点翻转，如 160cm/61.44kg 应为 24 */
 const level=bmiR<18.5?'偏瘦':bmiR<24?'正常':bmiR<28?'超重':'肥胖';
 const healthyLow=18.5*m2,healthyHigh=24*m2;
 let gapKg=0,gapKind='inside';
 if(b.weightKg<healthyLow-1e-9){gapKg=healthyLow-b.weightKg;gapKind='below';}
 else if(b.weightKg>=healthyHigh-1e-9&&bmiR>=24){gapKg=Math.max(0,b.weightKg-healthyHigh);gapKind='above';}
 return {ok:true,heightCm:b.heightCm,weightKg:b.weightKg,bmi,level,
  healthyLow,healthyHigh,gapKg,gapKind,
  toLow:b.weightKg-healthyLow,toHigh:healthyHigh-b.weightKg};
}

/* V2 基础代谢与每日总消耗：Mifflin-St Jeor */
const VZ_ACTIVITY=[{factor:1.2,label:'久坐'},{factor:1.375,label:'轻度活动'},
 {factor:1.55,label:'中度活动'},{factor:1.725,label:'高度活动'},{factor:1.9,label:'极高活动'}];
function vzMetabolism(sex,age,heightCm,weightKg,activityFactor){
 if(sex!=='male'&&sex!=='female')return vzErr('性别只能选男或女。');
 const a=vzCheckAge(age);
 if(a.error)return vzErr(a.error);
 const b=vzCheckBody(heightCm,weightKg);
 if(b.error)return vzErr(b.error);
 const f=vzNum(activityFactor);
 if(!isFinite(f)||f<1||f>2.5)return vzErr('活动系数须在 1–2.5 之间（五档为 1.2/1.375/1.55/1.725/1.9）：现在填的是「'+activityFactor+'」。');
 const act=VZ_ACTIVITY.filter(x=>Math.abs(x.factor-f)<1e-9)[0];
 const bmr=10*b.weightKg+6.25*b.heightCm-5*a.age+(sex==='male'?5:-161);
 const tdee=bmr*f;
 return {ok:true,sex,age:a.age,heightCm:b.heightCm,weightKg:b.weightKg,
  activityFactor:f,activityLabel:act?act.label:'自定义活动系数',
  bmr,tdee,cutLow:tdee-500,cutHigh:tdee-300,bulkLow:tdee+300,bulkHigh:tdee+500};
}

/* V3 心率训练区间：220-年龄 + Karvonen 五区 */
const VZ_HR_ZONES=[
 {lo:0.5,hi:0.6,name:'区间 1 · 恢复',use:'热身、放松与主动恢复，强度很低'},
 {lo:0.6,hi:0.7,name:'区间 2 · 有氧基础',use:'长时间低强度有氧，打基础、燃脂占比高'},
 {lo:0.7,hi:0.8,name:'区间 3 · 有氧耐力',use:'中等强度，提升有氧耐力与心肺功能'},
 {lo:0.8,hi:0.9,name:'区间 4 · 乳酸阈值',use:'较难维持，提升乳酸阈值与配速上限'},
 {lo:0.9,hi:1.0,name:'区间 5 · 最大强度',use:'短时冲刺/间歇，提升最大摄氧量，不宜久留'}];
function vzHrZones(age,restingBpm){
 const a=vzCheckAge(age);
 if(a.error)return vzErr(a.error);
 const rest=vzNum(restingBpm);
 if(!isFinite(rest))return vzErr('静息心率要填数字（bpm），如 60。');
 if(rest<=0)return vzErr('静息心率须大于 0 bpm：现在填的是 '+rest+'。');
 const hrMax=220-a.age;
 if(rest>=hrMax)return vzErr('静息心率 '+rest+' bpm 不低于估算最大心率 '+hrMax+' bpm（220−'+a.age+'），储备心率无从算起：请检查年龄与静息心率。');
 const hrr=hrMax-rest;
 const zones=VZ_HR_ZONES.map(z=>({name:z.name,use:z.use,loPct:z.lo*100,hiPct:z.hi*100,
  low:Math.round(rest+hrr*z.lo),high:Math.round(rest+hrr*z.hi)}));
 return {ok:true,age:a.age,resting:rest,hrMax,hrr,zones};
}

/* V4 跑步配速换算：距离+用时，或目标配速反算 */
function vzParseDuration(str){
 const s=String(str===null||str===undefined?'':str).trim();
 if(s==='')return {error:'用时还没填：填分钟（如 50）或时:分:秒（如 0:50:00）。'};
 if(/^\d+(\.\d+)?$/.test(s))return {seconds:Number(s)*60};
 const parts=s.split(':');
 if(parts.length===2||parts.length===3){
  for(const part of parts)
   if(!/^\d+$/.test(part))return {error:'用时格式不对：「'+s+'」。填分钟（如 50）或时:分:秒（如 0:50:00），冒号两侧只填整数。'};
  const nums=parts.map(Number);
  if(parts.length===2){
   if(nums[1]>=60)return {error:'用时「'+s+'」的秒数须小于 60：分:秒写法如 50:00，或直接填分钟 50。'};
   return {seconds:nums[0]*60+nums[1]};
  }
  if(nums[1]>=60||nums[2]>=60)return {error:'用时「'+s+'」的分钟与秒数都须小于 60：时:分:秒写法如 0:50:00。'};
  return {seconds:nums[0]*3600+nums[1]*60+nums[2]};
 }
 return {error:'用时格式不对：「'+s+'」。填分钟（如 50）或时:分:秒（如 0:50:00）。'};
}
function vzParsePace(str){
 const s=String(str===null||str===undefined?'':str).trim();
 if(s==='')return {error:'目标配速还没填：如 5:00（每公里 5 分钟）。'};
 if(/^\d+(\.\d+)?$/.test(s))return {secondsPerKm:Number(s)*60};
 const parts=s.split(':');
 if(parts.length===2&&/^\d+$/.test(parts[0])&&/^\d+$/.test(parts[1])){
  if(Number(parts[1])>=60)return {error:'目标配速「'+s+'」的秒数须小于 60：分:秒写法如 5:00。'};
  return {secondsPerKm:Number(parts[0])*60+Number(parts[1])};
 }
 return {error:'目标配速格式不对：「'+s+'」。填分:秒（如 5:00）或分钟数（如 5.5）。'};
}
function vzFmtDuration(totalSeconds){
 const t=Math.round(totalSeconds);
 const h=Math.floor(t/3600),m=Math.floor((t%3600)/60),sec=t%60;
 return h>0?h+':'+vzPad2(m)+':'+vzPad2(sec):m+':'+vzPad2(sec);
}
function vzFmtPace(secondsPerKm){
 const t=Math.round(secondsPerKm);
 return Math.floor(t/60)+':'+vzPad2(t%60);
}
const VZ_RACES=[{name:'5K',km:5},{name:'10K',km:10},{name:'半马',km:21.0975},{name:'全马',km:42.195}];
function vzPace(distanceKm,timeStr,paceStr){
 const hasPace=!(paceStr===null||paceStr===undefined||String(paceStr).trim()==='');
 const hasDist=!(distanceKm===null||distanceKm===undefined||String(distanceKm).trim()==='');
 let dist=null;
 if(hasDist){
  dist=vzNum(distanceKm);
  if(!isFinite(dist))return vzErr('距离要填数字（km），如 10。');
  if(dist<=0)return vzErr('距离须大于 0 km：现在填的是 '+dist+'。');
  if(dist>1000)return vzErr('距离 '+dist+' km 超出合理范围（≤1000 km），请检查输入。');
 }
 let paceSec,totalSec=null,mode;
 if(hasPace){
  const p=vzParsePace(paceStr);
  if(p.error)return vzErr(p.error);
  paceSec=p.secondsPerKm;mode='pace';
  if(paceSec<=0)return vzErr('目标配速须大于 0：现在填的是「'+paceStr+'」。');
  if(dist!==null)totalSec=paceSec*dist;
 }else{
  if(dist===null)return vzErr('距离还没填（km），如 10；或改填目标配速反算。');
  const d=vzParseDuration(timeStr);
  if(d.error)return vzErr(d.error);
  if(d.seconds<=0)return vzErr('用时须大于 0：现在填的是「'+timeStr+'」，时间为 0 算不出配速。');
  totalSec=d.seconds;paceSec=totalSec/dist;mode='time';
 }
 const races=VZ_RACES.map(r=>({name:r.name,km:r.km,seconds:paceSec*r.km,
  text:vzFmtDuration(paceSec*r.km)}));
 return {ok:true,mode,distanceKm:dist,totalSeconds:totalSec,
  totalText:totalSec===null?null:vzFmtDuration(totalSec),
  paceSecondsPerKm:paceSec,paceText:vzFmtPace(paceSec),
  speedKmh:3600/paceSec,races};
}

/* V5 睡眠周期规划：90 分钟/周期 + 14 分钟入睡潜伏期 */
const VZ_CYCLE_MIN=90,VZ_LATENCY_MIN=14;
function vzFmtClock(totalMin){
 const dayOffset=Math.floor(totalMin/1440);
 const within=totalMin-dayOffset*1440;
 const clock=vzPad2(Math.floor(within/60))+':'+vzPad2(within%60);
 const dayLabel=dayOffset<0?'前日':dayOffset>0?'次日':'当日';
 return {clock,dayOffset,dayLabel,text:dayLabel+' '+clock};
}
function vzSleep(mode,timeStr){
 if(mode!=='wake'&&mode!=='sleep')return vzErr('推算方式只能选按起床时间或按上床时间。');
 const s=String(timeStr===null||timeStr===undefined?'':timeStr).trim();
 const m=/^(\d{1,2}):(\d{2})$/.exec(s);
 if(!m)return vzErr('时间格式不对：「'+s+'」。填 24 小时制时:分，如 07:00 或 23:30。');
 const hh=Number(m[1]),mm=Number(m[2]);
 if(hh>23||mm>59)return vzErr('时间「'+s+'」不合法：小时须为 0–23、分钟须为 0–59，如 07:00。');
 const baseMin=hh*60+mm;
 const rows=[4,5,6].map(cycles=>{
  const sleepMin=cycles*VZ_CYCLE_MIN;
  const targetMin=mode==='wake'?baseMin-sleepMin-VZ_LATENCY_MIN:baseMin+VZ_LATENCY_MIN+sleepMin;
  const f=vzFmtClock(targetMin);
  return {cycles,sleepHours:sleepMin/60,clock:f.clock,dayOffset:f.dayOffset,
   dayLabel:f.dayLabel,text:f.text};
 });
 return {ok:true,mode,inputClock:vzPad2(hh)+':'+vzPad2(mm),
  cycleMin:VZ_CYCLE_MIN,latencyMin:VZ_LATENCY_MIN,rows};
}

const __vz={vzBmi,vzMetabolism,vzHrZones,vzPace,vzSleep,vzParseDuration,vzParsePace,
 vzFmtDuration,vzFmtPace,vzFmtClock,VZ_ACTIVITY,VZ_HR_ZONES,VZ_RACES,vzTrim};
if(typeof window!=='undefined')window.__vz=__vz;
if(typeof module!=='undefined'&&module.exports)module.exports=__vz;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#vz-panel')){
function vzWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_vz_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;$('#'+outId).textContent=result;$('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_vz_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
/* V1 */
vzWire('bmi',['vz-bmi-height','vz-bmi-weight'],'vz-bmi-run','vz-bmi-copy','vz-bmi-status','vz-bmi-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('vz-bmi-height'),g('vz-bmi-weight')].some(x=>String(x).trim()===''))
  return {error:'身高与体重都要填：如 170cm、65kg。'};
 const r=vzBmi(g('vz-bmi-height'),g('vz-bmi-weight'));
 if(!r.ok)return {error:r.error};
 const gapLine=r.gapKind==='below'
  ?'距健康区间下限还差 '+vzTrim(r.gapKg,1)+' kg（增重到 '+vzTrim(r.healthyLow,1)+' kg 进入正常范围）'
  :r.gapKind==='above'
  ?'超出健康区间上限 '+vzTrim(r.gapKg,1)+' kg（减到 '+vzTrim(r.healthyHigh,1)+' kg 以下进入正常范围）'
  :'已在健康区间内：距下限 '+vzTrim(r.toLow,1)+' kg、距上限 '+vzTrim(r.toHigh,1)+' kg';
 return '身高 '+vzTrim(r.heightCm)+' cm，体重 '+vzTrim(r.weightKg)+' kg\n'
  +'BMI = '+vzTrim(r.bmi,2)+'（'+r.level+'，中国成人标准：<18.5 偏瘦、18.5–24 正常、24–28 超重、≥28 肥胖）\n'
  +'健康体重区间：'+vzTrim(r.healthyLow,1)+'–'+vzTrim(r.healthyHigh,1)+' kg\n'
  +gapLine+'\n'
  +'注：BMI 不区分肌肉与脂肪，运动员、孕妇、儿童不适用此分级；此为估算，非医疗诊断。';
},'BMI 计算完成。');
/* V2 */
vzWire('bmr',['vz-bmr-sex','vz-bmr-age','vz-bmr-height','vz-bmr-weight','vz-bmr-activity'],'vz-bmr-run','vz-bmr-copy','vz-bmr-status','vz-bmr-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('vz-bmr-age'),g('vz-bmr-height'),g('vz-bmr-weight')].some(x=>String(x).trim()===''))
  return {error:'年龄、身高、体重都要填：如 30 岁、170cm、65kg。'};
 const r=vzMetabolism(g('vz-bmr-sex'),g('vz-bmr-age'),g('vz-bmr-height'),g('vz-bmr-weight'),g('vz-bmr-activity'));
 if(!r.ok)return {error:r.error};
 return (r.sex==='male'?'男':'女')+'，'+r.age+' 岁，身高 '+vzTrim(r.heightCm)+' cm，体重 '+vzTrim(r.weightKg)+' kg，'+r.activityLabel+'（活动系数 ×'+vzTrim(r.activityFactor)+'）\n'
  +'基础代谢 BMR ≈ '+vzTrim(r.bmr,1)+' kcal/天（Mifflin-St Jeor 公式）\n'
  +'每日总消耗 TDEE ≈ '+vzTrim(r.tdee,1)+' kcal/天（BMR × '+vzTrim(r.activityFactor)+'）\n'
  +'减脂热量估算：'+vzTrim(r.cutLow)+'–'+vzTrim(r.cutHigh)+' kcal/天（TDEE 减 300–500）\n'
  +'增肌热量估算：'+vzTrim(r.bulkLow)+'–'+vzTrim(r.bulkHigh)+' kcal/天（TDEE 加 300–500）\n'
  +'注：均为公式估算，个体差异大，非医疗或营养建议。';
},'代谢消耗计算完成。');
/* V3 */
vzWire('hr',['vz-hr-age','vz-hr-rest'],'vz-hr-run','vz-hr-copy','vz-hr-status','vz-hr-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('vz-hr-age'),g('vz-hr-rest')].some(x=>String(x).trim()===''))
  return {error:'年龄与静息心率都要填：如 30 岁、静息 60 bpm。'};
 const r=vzHrZones(g('vz-hr-age'),g('vz-hr-rest'));
 if(!r.ok)return {error:r.error};
 return r.age+' 岁，静息心率 '+vzTrim(r.resting)+' bpm\n'
  +'估算最大心率 = '+r.hrMax+' bpm（220 − 年龄，个体差异可达 ±10 次/分以上）\n'
  +'储备心率 = '+vzTrim(r.hrr)+' bpm（Karvonen 法：目标 = 静息 + 强度% × 储备）\n'
  +r.zones.map(z=>z.name+'（'+vzTrim(z.loPct)+'–'+vzTrim(z.hiPct)+'%）：'+z.low+'–'+z.high+' bpm，'+z.use).join('\n')+'\n'
  +'注：相邻区间在边界值相接；有心脏疾病或服药者请先咨询医生。';
},'心率区间计算完成。');
/* V4 */
vzWire('pace',['vz-pace-dist','vz-pace-time','vz-pace-target'],'vz-pace-run','vz-pace-copy','vz-pace-status','vz-pace-out',()=>{
 const g=id=>$('#'+id).value;
 const r=vzPace(g('vz-pace-dist'),g('vz-pace-time'),g('vz-pace-target'));
 if(!r.ok)return {error:r.error};
 const head=r.mode==='pace'
  ?'目标配速 '+r.paceText+'/km（速度 '+vzTrim(r.speedKmh,2)+' km/h）'
   +(r.distanceKm!==null?'\n跑 '+vzTrim(r.distanceKm)+' km 预计用时 '+r.totalText:'')
  :'距离 '+vzTrim(r.distanceKm)+' km，用时 '+r.totalText+'\n'
   +'配速 = '+r.paceText+'/km，速度 = '+vzTrim(r.speedKmh,2)+' km/h';
 return head+'\n'
  +'按此配速预计用时：'+r.races.map(x=>x.name+'（'+vzTrim(x.km)+' km）'+x.text).join('；')+'\n'
  +'注：按同一配速直线外推，长距离实际通常会掉速，仅供估算。';
},'配速换算完成。');
/* V5 */
vzWire('sleep',['vz-sleep-mode','vz-sleep-time'],'vz-sleep-run','vz-sleep-copy','vz-sleep-status','vz-sleep-out',()=>{
 const g=id=>$('#'+id).value;
 if(String(g('vz-sleep-time')).trim()==='')
  return {error:'时间还没填：填 24 小时制时:分，如 07:00。'};
 const r=vzSleep(g('vz-sleep-mode'),g('vz-sleep-time'));
 if(!r.ok)return {error:r.error};
 const verb=r.mode==='wake'?'上床':'起床';
 return (r.mode==='wake'?'计划 '+r.inputClock+' 起床，建议上床时刻：':'计划 '+r.inputClock+' 上床，建议起床时刻：')+'\n'
  +r.rows.map(x=>x.cycles+' 个周期（睡约 '+vzTrim(x.sleepHours,1)+' 小时）：'+x.text+' '+verb).join('\n')+'\n'
  +'注：按 90 分钟/周期 + 14 分钟入睡潜伏期估算，周期长度个体约 70–120 分钟，仅供参考。';
},'睡眠规划完成。');
}
/* ===== 统计与概率：定投复利/生日碰撞/描述统计/线性回归/排列组合（2027-01-01 06点轮新增，暂存未合入） =====
   五项均不依赖 p.params。纯函数在前（node 可 require），DOM 接线在后并做存在性守卫。
   W1 月利率=名义年化/12、期末年金；W2 忽略闰年、生日均匀分布；W3 四分位数用线性插值 type-7；
   W4 最小二乘；W5 BigInt 精确整数（n≤1000）。 */
const waErr=error=>({ok:false,error});
function waTrim(n,d){const v=Number(n);if(!isFinite(v))return String(n);let s=v.toFixed(d===undefined?6:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s;}
function waNum(x){if(x===null||x===undefined||String(x).trim()==='')return NaN;return Number(x);}
function waGroup(intStr){let s=String(intStr),neg='';if(s.charAt(0)==='-'){neg='-';s=s.slice(1);}let out='';while(s.length>3){out=','+s.slice(-3)+out;s=s.slice(0,-3);}return neg+s+out;}
function waMoney(n){const v=Number(n);if(!isFinite(v))return String(n);const neg=v<0;const fixed=Math.abs(v).toFixed(2);const parts=fixed.split('.');return (neg?'-':'')+waGroup(parts[0])+'.'+parts[1];}
function waPct(prob,d){return (prob*100).toFixed(d===undefined?2:d)+'%';}

/* W1 定投与复利终值：期末年金，月利率 = 名义年化/12 */
function waInvest(principal,monthly,annualPct,years){
 const P=waNum(principal),PMT=waNum(monthly),A=waNum(annualPct),Y=waNum(years);
 if(!isFinite(P))return waErr('初始本金要填数字（元），如 0 或 10000。');
 if(P<0)return waErr('初始本金不能为负数：现在填的是 '+P+' 元。');
 if(!isFinite(PMT))return waErr('每月定投要填数字（元），如 1000。');
 if(PMT<0)return waErr('每月定投不能为负数：现在填的是 '+PMT+' 元。');
 if(P===0&&PMT===0)return waErr('初始本金与每月定投不能同时为 0：至少填一项，如每月定投 1000 元。');
 if(!isFinite(A))return waErr('年化收益率要填数字（%），如 6 表示 6%。');
 if(A<-50||A>100)return waErr('年化收益率 '+A+'% 超出可算范围（−50%–100%），请检查是否多填了百分号或小数点。');
 if(!isFinite(Y))return waErr('年限要填数字（年），如 10。');
 if(Y<=0)return waErr('年限须大于 0 年：现在填的是 '+Y+'。');
 if(Y>100)return waErr('年限 '+Y+' 年超出可算范围（≤100 年），请检查输入。');
 const months=Math.round(Y*12);
 if(months<1)return waErr('年限 '+Y+' 年不足 1 个月，无法按月定投计算：请填至少约 0.1 年。');
 const r=A/100/12;
 let fv;
 if(r===0)fv=P+PMT*months;
 else{const g=Math.pow(1+r,months);fv=P*g+PMT*((g-1)/r);}
 const invested=P+PMT*months;
 const gain=fv-invested;
 return {ok:true,principal:P,monthly:PMT,annualPct:A,years:Y,months,monthlyRate:r,
  fv,invested,gain,gainShare:fv!==0?gain/fv:null,
  returnOnInvested:invested!==0?gain/invested:null};
}

/* W2 生日碰撞概率：忽略闰年、生日在 365 天均匀分布 */
function waBirthday(n){
 const N=waNum(n);
 if(!isFinite(N)||!Number.isInteger(N))return waErr('人数须为整数，如 23；现在填的是「'+n+'」。');
 if(N<1)return waErr('人数须至少为 1：现在填的是 '+N+'。');
 if(N>100000)return waErr('人数 '+N+' 超出可算范围（≤100000），请检查输入。');
 let noCollision=1;
 if(N>365)noCollision=0;
 else for(let i=0;i<N;i++)noCollision*=(365-i)/365;
 const sameAsYou=1-Math.pow(364/365,N);
 return {ok:true,n:N,prob:1-noCollision,noCollision,sameAsYou,
  pigeonhole:N>365};
}

/* W3 一组数据的统计量：四分位数用线性插值 type-7（h=(n−1)p） */
function waQuantile(sorted,p){
 const h=(sorted.length-1)*p,lo=Math.floor(h),hi=Math.min(lo+1,sorted.length-1);
 return sorted[lo]+(h-lo)*(sorted[hi]-sorted[lo]);
}
function waStats(text){
 const s=String(text===null||text===undefined?'':text).trim();
 if(s==='')return waErr('数据还没填：粘贴一组数字，逗号、空格或换行分隔，如 2,4,4,4,5,5,7,9。');
 const tokens=s.split(/[\s,，;；、]+/).filter(t=>t!=='');
 if(tokens.length===0)return waErr('数据还没填：粘贴一组数字，逗号、空格或换行分隔，如 2,4,4,4,5,5,7,9。');
 if(tokens.length>10000)return waErr('数据有 '+tokens.length+' 个，超出可算上限（10000 个），请分批计算。');
 const values=[];
 for(const t of tokens){
  const v=Number(t);
  if(!isFinite(v))return waErr('「'+t+'」不是数字：请只填数字，用逗号、空格或换行分隔（负数如 -3、小数如 2.5 可以）。');
  values.push(v);
 }
 const sorted=values.slice().sort((a,b)=>a-b);
 const count=values.length;
 const sum=values.reduce((acc,x)=>acc+x,0);
 const mean=sum/count;
 const ss=values.reduce((acc,x)=>acc+(x-mean)*(x-mean),0);
 const popVar=ss/count;
 const sampVar=count>1?ss/(count-1):null;
 const freq=new Map();
 for(const v of values)freq.set(v,(freq.get(v)||0)+1);
 let maxFreq=0;
 for(const c of freq.values())if(c>maxFreq)maxFreq=c;
 let modes;
 if(count===1)modes=[values[0]];
 else if(maxFreq===1)modes=[];
 else modes=Array.from(freq.entries()).filter(e=>e[1]===maxFreq).map(e=>e[0]).sort((a,b)=>a-b);
 const q1=waQuantile(sorted,0.25),median=waQuantile(sorted,0.5),q3=waQuantile(sorted,0.75);
 return {ok:true,count,sum,mean,median,modes,modeFreq:maxFreq,
  min:sorted[0],max:sorted[count-1],range:sorted[count-1]-sorted[0],
  popVar,popSd:Math.sqrt(popVar),
  sampVar,sampSd:sampVar===null?null:Math.sqrt(sampVar),
  q1,q3,iqr:q3-q1};
}

/* W4 最小二乘线性回归：每行一对 x,y */
function waRegression(text,predictX){
 const s=String(text===null||text===undefined?'':text).trim();
 if(s==='')return waErr('数据还没填：每行一对 x,y，如第一行 1,2、第二行 2,4。');
 const lines=s.split(/\r?\n/);
 const pairs=[];
 for(let i=0;i<lines.length;i++){
  const line=lines[i].trim();
  if(line==='')continue;
  const parts=line.split(/[\s,，;；]+/).filter(t=>t!=='');
  if(parts.length!==2)return waErr('第 '+(i+1)+' 行「'+line+'」不是一对 x,y：每行只填两个数字，逗号或空格分隔，如 1,2。');
  const x=Number(parts[0]),y=Number(parts[1]);
  if(!isFinite(x)||!isFinite(y))return waErr('第 '+(i+1)+' 行「'+line+'」含非数字：x 与 y 都要填数字，如 1,2。');
  pairs.push({x,y});
 }
 if(pairs.length<2)return waErr('至少需要 2 对 x,y 才能拟合直线：现在只有 '+pairs.length+' 对。');
 if(pairs.length>10000)return waErr('数据有 '+pairs.length+' 对，超出可算上限（10000 对），请分批计算。');
 const n=pairs.length;
 const meanX=pairs.reduce((acc,d)=>acc+d.x,0)/n;
 const meanY=pairs.reduce((acc,d)=>acc+d.y,0)/n;
 let sxx=0,sxy=0,syy=0;
 for(const d of pairs){const dx=d.x-meanX,dy=d.y-meanY;sxx+=dx*dx;sxy+=dx*dy;syy+=dy*dy;}
 if(sxx===0)return waErr('所有 x 都相同（'+waTrim(pairs[0].x)+'），斜率无从确定：请让 x 至少有两个不同取值。');
 const slope=sxy/sxx;
 const intercept=meanY-slope*meanX;
 let r=null,r2=null;
 if(syy>0){r=sxy/Math.sqrt(sxx*syy);if(r>1)r=1;if(r<-1)r=-1;r2=r*r;}
 const xs=pairs.map(d=>d.x);
 const xMin=Math.min.apply(null,xs),xMax=Math.max.apply(null,xs);
 let prediction=null;
 if(!(predictX===null||predictX===undefined||String(predictX).trim()==='')){
  const px=waNum(predictX);
  if(!isFinite(px))return waErr('预测用的新 x 要填数字，如 5；现在填的是「'+predictX+'」。');
  prediction={x:px,y:slope*px+intercept,extrapolated:px<xMin||px>xMax};
 }
 return {ok:true,count:n,meanX,meanY,slope,intercept,r,r2,xMin,xMax,prediction};
}

/* W5 排列组合：BigInt 精确整数，n≤1000 */
function waComb(n,k){
 const N=waNum(n),K=waNum(k);
 if(!isFinite(N)||!Number.isInteger(N))return waErr('n 须为整数，如 52；现在填的是「'+n+'」。');
 if(!isFinite(K)||!Number.isInteger(K))return waErr('k 须为整数，如 5；现在填的是「'+k+'」。');
 if(N<0)return waErr('n 不能为负数：现在填的是 '+N+'。');
 if(K<0)return waErr('k 不能为负数：现在填的是 '+K+'。');
 if(N>1000)return waErr('n='+N+' 超出精确计算上限（n≤1000，BigInt 精确输出），请减小 n。');
 if(K>N)return waErr('k（'+K+'）不能大于 n（'+N+'）：从 '+N+' 个里取 '+K+' 个无从取起。');
 const kk=Math.min(K,N-K);
 let c=1n;
 for(let i=1;i<=kk;i++)c=c*BigInt(N-kk+i)/BigInt(i);
 let perm=1n;
 for(let i=0;i<K;i++)perm*=BigInt(N-i);
 return {ok:true,n:N,k:K,comb:c,perm,
  combText:waGroup(c.toString()),permText:waGroup(perm.toString()),
  combDigits:c.toString().length,permDigits:perm.toString().length};
}

const __wa={waInvest,waBirthday,waStats,waRegression,waComb,waQuantile,
 waTrim,waMoney,waPct,waGroup};
if(typeof window!=='undefined')window.__wa=__wa;
if(typeof module!=='undefined'&&module.exports)module.exports=__wa;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#wa-panel')){
function waWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_wa_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;$('#'+outId).textContent=result;$('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_wa_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
/* W1 */
waWire('invest',['wa-invest-principal','wa-invest-monthly','wa-invest-annual','wa-invest-years'],'wa-invest-run','wa-invest-copy','wa-invest-status','wa-invest-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('wa-invest-principal'),g('wa-invest-monthly'),g('wa-invest-annual'),g('wa-invest-years')].some(x=>String(x).trim()===''))
  return {error:'本金、每月定投、年化收益率、年限都要填：如 0 元、每月 1000 元、年化 6%、10 年。'};
 const r=waInvest(g('wa-invest-principal'),g('wa-invest-monthly'),g('wa-invest-annual'),g('wa-invest-years'));
 if(!r.ok)return {error:r.error};
 return '初始本金 '+waMoney(r.principal)+' 元，每月定投 '+waMoney(r.monthly)+' 元，年化 '+waTrim(r.annualPct)+'%（名义年化，月利率 = 年化 ÷ 12 = '+waTrim(r.monthlyRate*100,4)+'%），'+waTrim(r.years)+' 年共 '+r.months+' 期（期末投入）\n'
  +'终值 FV ≈ '+waMoney(r.fv)+' 元\n'
  +'总投入 = '+waMoney(r.invested)+' 元（本金 + 每月定投 × '+r.months+' 期）\n'
  +'收益 = '+waMoney(r.gain)+' 元'
  +(r.gainShare!==null?'，占终值 '+waPct(r.gainShare):'')
  +(r.returnOnInvested!==null?'，相当于总投入的 '+waPct(r.returnOnInvested):'')+'\n'
  +'公式：FV = P(1+r)^n + PMT·((1+r)^n − 1)/r，r 为月利率、n 为期数；r=0 时退化为 P + PMT·n。\n'
  +'注：按固定收益率复利的数学测算，未计税费、申赎费与通胀，不构成收益承诺或投资建议。';
},'定投终值计算完成。');
/* W2 */
waWire('birthday',['wa-birthday-n'],'wa-birthday-run','wa-birthday-copy','wa-birthday-status','wa-birthday-out',()=>{
 const g=id=>$('#'+id).value;
 if(String(g('wa-birthday-n')).trim()==='')
  return {error:'人数还没填：如 23。'};
 const r=waBirthday(g('wa-birthday-n'));
 if(!r.ok)return {error:r.error};
 return r.n+' 人中，至少两人同生日的概率 ≈ '+waPct(r.prob)
  +(r.pigeonhole?'（人数超过 365，由抽屉原理必然有人同生日）':'，无人同生日的概率 ≈ '+waPct(r.noCollision))+'\n'
  +'对照：至少一人与你同生日的概率 ≈ '+waPct(r.sameAsYou)+'（= 1 − (364/365)^'+r.n+'，只和你一人比，所以低得多）\n'
  +'公式：P = 1 − ∏(365−i)/365，i=0..n−1。23 人即过半（约 50.73%），50 人约 97.04%。\n'
  +'注：忽略闰年 2 月 29 日，假设生日在 365 天均匀分布；真实出生分布并不完全均匀，结果为近似。';
},'生日碰撞概率计算完成。');
/* W3 */
waWire('stats',['wa-stats-data'],'wa-stats-run','wa-stats-copy','wa-stats-status','wa-stats-out',()=>{
 const g=id=>$('#'+id).value;
 if(String(g('wa-stats-data')).trim()==='')
  return {error:'数据还没填：粘贴一组数字，逗号、空格或换行分隔，如 2,4,4,4,5,5,7,9。'};
 const r=waStats(g('wa-stats-data'));
 if(!r.ok)return {error:r.error};
 return '共 '+r.count+' 个数，合计 '+waTrim(r.sum)+'\n'
  +'均值 = '+waTrim(r.mean)+'，中位数 = '+waTrim(r.median)+'，'
  +(r.modes.length?'众数 = '+r.modes.map(x=>waTrim(x)).join('、')+'（各出现 '+r.modeFreq+' 次）':'无众数（每个数只出现一次）')+'\n'
  +'最小值 '+waTrim(r.min)+'，最大值 '+waTrim(r.max)+'，极差 = '+waTrim(r.range)+'\n'
  +'总体标准差 = '+waTrim(r.popSd)+'（除以 n，描述这组数据本身）\n'
  +(r.sampSd!==null
    ?'样本标准差 = '+waTrim(r.sampSd)+'（除以 n−1，用样本估计总体时用这个）\n'
    :'样本标准差：只有 1 个数，无法计算（n−1=0）\n')
  +'四分位数：Q1 = '+waTrim(r.q1)+'，Q3 = '+waTrim(r.q3)+'，四分位距 IQR = '+waTrim(r.iqr)+'\n'
  +'注：四分位数用线性插值 type-7 法（位置 h=(n−1)p，Excel QUARTILE.INC 与 numpy 默认同法）；不同软件方法可能略有差异。';
},'统计量计算完成。');
/* W4 */
waWire('regress',['wa-regress-data','wa-regress-predict'],'wa-regress-run','wa-regress-copy','wa-regress-status','wa-regress-out',()=>{
 const g=id=>$('#'+id).value;
 if(String(g('wa-regress-data')).trim()==='')
  return {error:'数据还没填：每行一对 x,y，如第一行 1,2、第二行 2,4。'};
 const r=waRegression(g('wa-regress-data'),g('wa-regress-predict'));
 if(!r.ok)return {error:r.error};
 const eq='y = '+waTrim(r.slope)+'·x '+(r.intercept<0?'− '+waTrim(-r.intercept):'+ '+waTrim(r.intercept));
 return '共 '+r.count+' 对数据，x 范围 '+waTrim(r.xMin)+'–'+waTrim(r.xMax)+'，均值 x̄ = '+waTrim(r.meanX)+'、ȳ = '+waTrim(r.meanY)+'\n'
  +'回归方程（最小二乘）：'+eq+'\n'
  +'斜率 = '+waTrim(r.slope)+'（x 每增加 1，y 平均变化 '+waTrim(r.slope)+'），截距 = '+waTrim(r.intercept)+'\n'
  +(r.r!==null
    ?'相关系数 r = '+waTrim(r.r)+'，决定系数 R² = '+waTrim(r.r2)+'（直线解释了 y 变异的约 '+waPct(r.r2,1)+'）\n'
    :'所有 y 都相同，相关系数与 R² 无定义（斜率为 0，直线即 y = '+waTrim(r.intercept)+'）\n')
  +(r.prediction
    ?'预测：x = '+waTrim(r.prediction.x)+' 时 ŷ ≈ '+waTrim(r.prediction.y)
     +(r.prediction.extrapolated?'（该 x 在观测范围 '+waTrim(r.xMin)+'–'+waTrim(r.xMax)+' 之外，属外推，越远越不可靠）':'（在观测范围内）')+'\n'
    :'')
  +'注：相关不等于因果；用直线外推到数据范围之外风险大，曲线关系也会让 R² 失真，请结合散点形状判断。';
},'线性回归完成。');
/* W5 */
waWire('comb',['wa-comb-n','wa-comb-k'],'wa-comb-run','wa-comb-copy','wa-comb-status','wa-comb-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('wa-comb-n'),g('wa-comb-k')].some(x=>String(x).trim()===''))
  return {error:'n 与 k 都要填：如 n=52、k=5。'};
 const r=waComb(g('wa-comb-n'),g('wa-comb-k'));
 if(!r.ok)return {error:r.error};
 return '组合 C('+r.n+','+r.k+') = '+r.combText+'（从 '+r.n+' 个里选 '+r.k+' 个、不计顺序'
  +(r.combDigits>15?'，共 '+r.combDigits+' 位':'')+'）\n'
  +'排列 P('+r.n+','+r.k+') = '+r.permText+'（选 '+r.k+' 个并排顺序'
  +(r.permDigits>15?'，共 '+r.permDigits+' 位':'')+'）\n'
  +'验算关系：P(n,k) = C(n,k) × k!。如 C(10,3)=120、P(10,3)=720；C(52,5)=2,598,960 是扑克五张的全部组合数。\n'
  +'注：用 BigInt 乘法约分精确计算（非浮点近似），n≤1000 时输出完整整数；超过上限报错。';
},'排列组合计算完成。');
}
/* ===== 时间与历法：日期差与工作日/时区换算/年龄与生日/儒略日与星期/倒计时进度（2027-01-01 08点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 wa 面板结构。
   口径：日期一律按公历、内部 UTC 解析防时区/DST 漂移；工作日只跳周末（不含法定节假日与调休）；
   时区为固定 UTC 偏移（不含夏令时）；2月29日生日平年按 3月1日；JD 正午口径（12:00 UTC 为 JDN.0）。 */
const xbErr=error=>({ok:false,error});
const XB_WEEK=['周日','周一','周二','周三','周四','周五','周六'];
const xbPad=n=>String(n).padStart(2,'0');
const xbIsLeap=y=>(y%4===0&&y%100!==0)||y%400===0;
function xbUtcMs(y,m,d,hh,mm,ss){
 const dt=new Date(0);dt.setUTCHours(hh||0,mm||0,ss||0,0);dt.setUTCFullYear(y,m-1,d);
 return dt.getTime();}
function xbParseDate(str){
 if(str===null||str===undefined||String(str).trim()==='')return null;
 const m=String(str).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
 if(!m)return null;
 const y=+m[1],mo=+m[2],d=+m[3];
 if(y<1||y>9999||mo<1||mo>12||d<1||d>31)return null;
 const ms=xbUtcMs(y,mo,d);
 const dt=new Date(ms);
 if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)return null;
 return{y,m:mo,d,ms,weekday:dt.getUTCDay()};}
function xbParseDateTime(str){
 if(str===null||str===undefined||String(str).trim()==='')return null;
 const m=String(str).trim().match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/);
 if(!m)return null;
 const date=xbParseDate(m[1]+'-'+m[2]+'-'+m[3]);
 if(!date)return null;
 const hh=+m[4],mm=+m[5],ss=m[6]===undefined?0:+m[6];
 if(hh>23||mm>59||ss>59)return null;
 return{y:date.y,m:date.m,d:date.d,hh,mm,ss,
  ms:xbUtcMs(date.y,date.m,date.d,hh,mm,ss)};}
function xbFmtDateMs(ms){
 const dt=new Date(ms);
 return String(dt.getUTCFullYear()).padStart(4,'0')+'-'+xbPad(dt.getUTCMonth()+1)+'-'+xbPad(dt.getUTCDate());}
function xbFmtDateTimeMs(ms){
 const dt=new Date(ms);
 return xbFmtDateMs(ms)+' '+xbPad(dt.getUTCHours())+':'+xbPad(dt.getUTCMinutes())
  +(dt.getUTCSeconds()?':'+xbPad(dt.getUTCSeconds()):'');}
/* X1 日期差与工作日 */
function xbDateDiff(startStr,endStr){
 const s=xbParseDate(startStr),e=xbParseDate(endStr);
 if(!s)return xbErr('开始日期无效：请填真实存在的公历日期，如 2027-01-01（年份 0001–9999）。');
 if(!e)return xbErr('结束日期无效：请填真实存在的公历日期，如 2027-01-31（年份 0001–9999）。');
 if(e.ms<s.ms)return xbErr('结束日期早于开始日期：请把两个日期对调，或改成结束不早于开始。');
 const diffDays=Math.round((e.ms-s.ms)/86400000);
 const inclusive=diffDays+1;
 const fullWeeks=Math.floor(inclusive/7),rem=inclusive%7;
 let weekend=fullWeeks*2;
 for(let i=0;i<rem;i++){const w=(s.weekday+i)%7;if(w===0||w===6)weekend++;}
 return{ok:true,start:s,end:e,diffDays,inclusive,weekend,workdays:inclusive-weekend};}
/* X2 时区换算（固定偏移，不含夏令时） */
const XB_TZ_TARGETS=[-8,-5,0,1,8,9];
const xbOffsetLabel=off=>'UTC'+(off<0?'-':'+')+Math.abs(off);
function xbTzConvert(whenStr,srcOffset){
 const t=xbParseDateTime(whenStr);
 if(!t)return xbErr('日期时间无效：请填如 2027-01-01T08:00 的真实日期时间。');
 const src=Number(srcOffset);
 if(!isFinite(src)||src<-12||src>14)return xbErr('源时区偏移无效：请从下拉里选固定偏移，如 UTC+8。');
 const utcMs=t.ms-src*3600000;
 const srcDay=Math.floor(t.ms/86400000);
 const rows=XB_TZ_TARGETS.map(off=>{
  const wallMs=utcMs+off*3600000;
  const dayShift=Math.floor(wallMs/86400000)-srcDay;
  return{offset:off,label:xbOffsetLabel(off),text:xbFmtDateTimeMs(wallMs),
   weekday:XB_WEEK[new Date(wallMs).getUTCDay()],dayShift,
   dayNote:dayShift===0?'同一天':dayShift===-1?'前一天':dayShift===1?'次日'
    :(dayShift<0?'前 '+(-dayShift)+' 天':'后 '+dayShift+' 天')};});
 return{ok:true,srcOffset:src,srcLabel:xbOffsetLabel(src),
  srcText:xbFmtDateTimeMs(t.ms),utcText:xbFmtDateTimeMs(utcMs),rows};}
/* X3 年龄与生日倒计时（2月29日平年按3月1日） */
function xbBirthdayInYear(birth,year){
 if(birth.m===2&&birth.d===29&&!xbIsLeap(year))
  return{y:year,m:3,d:1,ms:xbUtcMs(year,3,1),shifted:true};
 return{y:year,m:birth.m,d:birth.d,ms:xbUtcMs(year,birth.m,birth.d),shifted:false};}
function xbAge(birthStr,refStr){
 const b=xbParseDate(birthStr),r=xbParseDate(refStr);
 if(!b)return xbErr('出生日期无效：请填真实存在的公历日期，如 2000-02-29。');
 if(!r)return xbErr('参考日期无效：请填真实存在的公历日期，如 2027-01-01（可改成今天）。');
 if(r.ms<b.ms)return xbErr('参考日期早于出生日期：请把参考日期改到出生当天或之后。');
 const thisYear=xbBirthdayInYear(b,r.y);
 let age=r.y-b.y;
 if(r.ms<thisYear.ms)age--;
 let next,turning;
 if(r.ms<=thisYear.ms){next=thisYear;turning=r.y-b.y;}
 else{next=xbBirthdayInYear(b,r.y+1);turning=r.y+1-b.y;}
 const totalDays=Math.round((r.ms-b.ms)/86400000);
 const daysToNext=Math.round((next.ms-r.ms)/86400000);
 return{ok:true,birth:b,ref:r,age,totalDays,next,turning,daysToNext,
  nextWeekday:XB_WEEK[new Date(next.ms).getUTCDay()],
  leapDayBirth:b.m===2&&b.d===29};}
/* X4 儒略日与星期（Zeller 独立推算 + Date 交叉核对） */
function xbJdn(y,m,d){
 const a=Math.floor((14-m)/12),y2=y+4800-a,m2=m+12*a-3;
 return d+Math.floor((153*m2+2)/5)+365*y2+Math.floor(y2/4)
  -Math.floor(y2/100)+Math.floor(y2/400)-32045;}
function xbZellerWeekday(y,m,d){
 let mm=m,yy=y;
 if(mm<3){mm+=12;yy-=1;}
 const K=((yy%100)+100)%100,J=Math.floor(yy/100);
 const h=((d+Math.floor(13*(mm+1)/5)+K+Math.floor(K/4)+Math.floor(J/4)+5*J)%7+7)%7;
 return (h+6)%7;/* Zeller h:0=周六..6=周五，转成 getUTCDay 口径 0=周日 */}
function xbJulian(dateStr){
 const t=xbParseDate(dateStr);
 if(!t)return xbErr('日期无效：请填真实存在的公历日期，如 2027-01-01（年份 0001–9999）。');
 const jdn=xbJdn(t.y,t.m,t.d);
 const zeller=xbZellerWeekday(t.y,t.m,t.d);
 if(zeller!==t.weekday)
  return xbErr('内部核对不一致：Zeller 公式得'+XB_WEEK[zeller]+'，浏览器 Date 得'
   +XB_WEEK[t.weekday]+'，已停止给出结果，请换个日期重试。');
 return{ok:true,date:t,jdn,jdNoon:jdn,jdMidnight:jdn-0.5,
  mjdNoon:jdn-2400000.5,weekday:t.weekday,weekdayName:XB_WEEK[t.weekday]};}
/* X5 倒计时与进度 */
function xbCountdown(startStr,endStr,refStr){
 const s=xbParseDateTime(startStr),e=xbParseDateTime(endStr),r=xbParseDateTime(refStr);
 if(!s)return xbErr('开始时刻无效：请填如 2027-01-01T00:00 的真实日期时间。');
 if(!e)return xbErr('结束时刻无效：请填如 2027-12-31T00:00 的真实日期时间。');
 if(!r)return xbErr('参考时刻无效：请填如 2027-07-01T00:00 的真实日期时间，或点「参考时刻用现在」。');
 if(e.ms<=s.ms)return xbErr('结束时刻必须晚于开始时刻：请把结束改到开始之后。');
 const totalMs=e.ms-s.ms,elapsedMs=r.ms-s.ms,remainMs=e.ms-r.ms;
 const pctRaw=elapsedMs/totalMs*100;
 const pct=Math.min(100,Math.max(0,pctRaw));
 const split=ms=>{const neg=ms<0;let v=Math.abs(ms);
  const days=Math.floor(v/86400000);v-=days*86400000;
  const hours=Math.floor(v/3600000);v-=hours*3600000;
  const minutes=Math.floor(v/60000);v-=minutes*60000;
  const seconds=Math.floor(v/1000);
  return{neg,days,hours,minutes,seconds};};
 return{ok:true,start:s,end:e,ref:r,totalMs,elapsedMs,remainMs,
  pct,pctRaw,state:remainMs<=0?'done':elapsedMs<0?'before':'running',
  elapsed:split(elapsedMs),remain:split(remainMs),
  totalDays:totalMs/86400000};}
const xbDurText=p=>(p.neg?'−':'')+p.days+' 天 '+p.hours+' 时 '+p.minutes+' 分'
 +(p.seconds?' '+p.seconds+' 秒':'');
const __xb={xbParseDate,xbParseDateTime,xbDateDiff,xbTzConvert,xbAge,
 xbJulian,xbJdn,xbZellerWeekday,xbCountdown,xbIsLeap,XB_WEEK,XB_TZ_TARGETS};
if(typeof window!=='undefined')window.__xb=__xb;
if(typeof module!=='undefined'&&module.exports)module.exports=__xb;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#xb-panel')){
function xbEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function xbWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_xb_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'&&r.error){$('#'+statusId).textContent='❌ '+r.error;return;}
  const isObj=r&&typeof r==='object';
  result=isObj?r.text:r;
  if(isObj&&r.barPct!==undefined){
   const pct=Math.min(100,Math.max(0,r.barPct));
   $('#'+outId).innerHTML='<div role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'
    +pct.toFixed(2)+'" aria-label="已过百分比" style="height:16px;border-radius:999px;background:var(--line);overflow:hidden;margin-bottom:10px">'
    +'<div style="height:100%;width:'+pct.toFixed(2)+'%;border-radius:999px;background:var(--acc)"></div></div>'
    +'<div style="white-space:pre-wrap;overflow-wrap:anywhere">'+xbEsc(result)+'</div>';
  }else{$('#'+outId).textContent=result;}
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_xb_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
/* X1 */
xbWire('diff',['xb-diff-start','xb-diff-end'],'xb-diff-run','xb-diff-copy','xb-diff-status','xb-diff-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('xb-diff-start'),g('xb-diff-end')].some(x=>String(x).trim()===''))
  return {error:'开始与结束日期都要填：如 2027-01-01 到 2027-01-31。'};
 const r=xbDateDiff(g('xb-diff-start'),g('xb-diff-end'));
 if(!r.ok)return {error:r.error};
 return xbFmtDateMs(r.start.ms)+'（'+XB_WEEK[r.start.weekday]+'）到 '+xbFmtDateMs(r.end.ms)+'（'+XB_WEEK[r.end.weekday]+'）\n'
  +'相差天数 = '+r.diffDays+' 天（结束 − 开始，不含开始当天）\n'
  +'含首尾天数 = '+r.inclusive+' 天（开始与结束两天都算）\n'
  +'其中周六、周日共 '+r.weekend+' 天，工作日 '+r.workdays+' 天（按含首尾口径数）\n'
  +'注：工作日只跳过周末，不含法定节假日与调休；内部用 UTC 解析，不受本机时区与夏令时影响。';
},'日期差计算完成。');
/* X2 */
xbWire('tz',['xb-tz-when','xb-tz-src'],'xb-tz-run','xb-tz-copy','xb-tz-status','xb-tz-out',()=>{
 const g=id=>$('#'+id).value;
 if(String(g('xb-tz-when')).trim()==='')
  return {error:'日期时间还没填：如 2027-01-01T08:00。'};
 const r=xbTzConvert(g('xb-tz-when'),g('xb-tz-src'));
 if(!r.ok)return {error:r.error};
 return '源时间 '+r.srcText+'（'+r.srcLabel+'）= UTC '+r.utcText+'\n'
  +r.rows.map(row=>row.label+'：'+row.text+'（'+row.weekday+'，'+row.dayNote+'）').join('\n')+'\n'
  +'注：按固定 UTC 偏移换算，不含夏令时；实行夏令时的地区请按当时实际偏移选源偏移，目标行同理。';
},'时区换算完成。');
/* X3 */
xbWire('age',['xb-age-birth','xb-age-ref'],'xb-age-run','xb-age-copy','xb-age-status','xb-age-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('xb-age-birth'),g('xb-age-ref')].some(x=>String(x).trim()===''))
  return {error:'出生日期与参考日期都要填：如生于 2000-02-29、参考 2027-01-01（参考可改成今天）。'};
 const r=xbAge(g('xb-age-birth'),g('xb-age-ref'));
 if(!r.ok)return {error:r.error};
 return '出生 '+xbFmtDateMs(r.birth.ms)+'，参考 '+xbFmtDateMs(r.ref.ms)+'（'+XB_WEEK[r.ref.weekday]+'）\n'
  +'周岁 = '+r.age+' 岁（过完生日才长一岁）\n'
  +'总天数 = '+r.totalDays+' 天（出生当天到参考日相差的天数）\n'
  +(r.daysToNext===0
    ?'今天就是生日，满 '+r.turning+' 岁（'+r.nextWeekday+'）\n'
    :'距下个生日还有 '+r.daysToNext+' 天：'+xbFmtDateMs(r.next.ms)+'（'+r.nextWeekday+'），届时满 '+r.turning+' 岁\n')
  +'注：'+(r.leapDayBirth?'2 月 29 日出生，平年按 3 月 1 日过生日计周岁与倒计时（本工具口径，正式用途请按当地规定）。'
    :'周岁按过完生日才长一岁计；2 月 29 日出生者在平年按 3 月 1 日过生日。');
},'年龄计算完成。');
/* X4 */
xbWire('jd',['xb-jd-date'],'xb-jd-run','xb-jd-copy','xb-jd-status','xb-jd-out',()=>{
 const g=id=>$('#'+id).value;
 if(String(g('xb-jd-date')).trim()==='')
  return {error:'日期还没填：如 2027-01-01。'};
 const r=xbJulian(g('xb-jd-date'));
 if(!r.ok)return {error:r.error};
 return xbFmtDateMs(r.date.ms)+' 是'+r.weekdayName+'\n'
  +'儒略日数 JDN = '+r.jdn+'\n'
  +'儒略日 JD：当日 12:00 UTC 为 '+r.jdNoon.toFixed(1)+'，0:00 UTC 为 '+r.jdMidnight.toFixed(1)+'（JD 从正午起算）\n'
  +'修正儒略日 MJD（正午口径）= '+r.mjdNoon.toFixed(1)+'（= JD − 2400000.5）\n'
  +'验算：星期由 Zeller 公式独立推算，并与浏览器 Date 交叉核对一致。锚点：2000-01-01（周六）JDN=2451545。';
},'儒略日推算完成。');
/* X5 */
xbWire('count',['xb-count-start','xb-count-end','xb-count-ref'],'xb-count-run','xb-count-copy','xb-count-status','xb-count-out',()=>{
 const g=id=>$('#'+id).value;
 if([g('xb-count-start'),g('xb-count-end'),g('xb-count-ref')].some(x=>String(x).trim()===''))
  return {error:'开始、结束、参考时刻都要填：如开始 2027-01-01T00:00、结束 2027-12-31T00:00、参考 2027-07-01T00:00。'};
 const r=xbCountdown(g('xb-count-start'),g('xb-count-end'),g('xb-count-ref'));
 if(!r.ok)return {error:r.error};
 const head=r.state==='done'?'已结束：参考时刻已到或超过结束时刻。'
  :r.state==='before'?'未开始：参考时刻还在开始之前。':'进行中。';
 const text=head+'\n'
  +'开始 '+xbFmtDateTimeMs(r.start.ms)+'，结束 '+xbFmtDateTimeMs(r.end.ms)+'，参考 '+xbFmtDateTimeMs(r.ref.ms)+'（按同一时区墙上时间计）\n'
  +'总时长 = '+xbDurText({neg:false,days:Math.floor(r.totalMs/86400000),
     hours:Math.floor(r.totalMs%86400000/3600000),minutes:Math.floor(r.totalMs%3600000/60000),
     seconds:Math.floor(r.totalMs%60000/1000)})+'\n'
  +'已过 = '+xbDurText(r.elapsed)+'，已过百分比 ≈ '+r.pct.toFixed(2)+'%\n'
  +'剩余 = '+(r.state==='done'?'0 天 0 时 0 分（已结束）':xbDurText(r.remain))+'\n'
  +'注：百分比 =（参考 − 开始）÷（结束 − 开始）；进度条钳制在 0–100%。参考时刻默认是固定样例，点「参考时刻用现在」可换成本机当前时间再算。';
 return {text,barPct:r.pct};
},'进度计算完成。');
const xbNowBtn=$('#xb-count-now');
if(xbNowBtn)xbNowBtn.onclick=()=>{
 const now=new Date();
 $('#xb-count-ref').value=now.getFullYear()+'-'+xbPad(now.getMonth()+1)+'-'+xbPad(now.getDate())
  +'T'+xbPad(now.getHours())+':'+xbPad(now.getMinutes());
 $('#xb-count-status').textContent='参考时刻已填入本机当前时间，点「算进度」查看。';};
}
/* ===== 音乐与声学：MIDI↔频率/BPM拍长/音程频率比/大调音阶/频率↔波长（2027-01-01 10点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 xb 面板结构。
   口径：十二平均律 A4=440Hz（MIDI 69）；BPM 按每分钟四分音符数；大调步进 2,2,1,2,2,2,1，
   升号统一拼写（F#大调第七级显示 F 而非 E#）；波长 λ=声速/频率，管长未计末端修正。 */
const ycErr=error=>({ok:false,error});
const YC_NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const ycNoteName=midi=>YC_NAMES[((midi%12)+12)%12]+(Math.floor(midi/12)-1);
const ycMidiFreq=midi=>440*Math.pow(2,(midi-69)/12);
function ycNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
/* Y1 MIDI 音高 ↔ 频率 */
function ycMidi(dir,noteVal,freqVal){
 if(dir==='f2m'){
  const f=ycNum(freqVal);
  if(!isFinite(f)||f<=0)return ycErr('频率无效：请填大于 0 的频率，如 445（单位 Hz）。');
  if(f>200000)return ycErr('频率过大：请填不超过 200000 Hz 的频率，如 445。');
  const exact=69+12*Math.log2(f/440);
  const nearest=Math.round(exact);
  if(nearest<0||nearest>127)
   return ycErr('该频率对应的音高超出 MIDI 0–127 范围（约 MIDI '+exact.toFixed(1)+'）：请换一个频率，如 440。');
  const cents=(exact-nearest)*100;
  return{ok:true,dir,exact,nearest,name:ycNoteName(nearest),cents,
   nearestFreq:ycMidiFreq(nearest),freq:f};}
 if(dir!=='m2f')return ycErr('方向无效：请从下拉里选「MIDI → 频率」或「频率 → 最近 MIDI」。');
 const m=ycNum(noteVal);
 if(!isFinite(m)||!Number.isInteger(m)||m<0||m>127)
  return ycErr('MIDI 音高无效：请填 0–127 的整数，如 69（A4）、60（中央 C）。');
 return{ok:true,dir,midi:m,name:ycNoteName(m),freq:ycMidiFreq(m)};}
/* Y2 BPM 与拍长（BPM 按每分钟四分音符数） */
function ycTempo(bpmVal,beatsVal,unitVal){
 const bpm=ycNum(bpmVal),beats=ycNum(beatsVal),unit=ycNum(unitVal);
 if(!isFinite(bpm)||bpm<20||bpm>400)
  return ycErr('BPM 无效：请填 20–400 之间的速度，如 120。');
 if(!isFinite(beats)||!Number.isInteger(beats)||beats<1||beats>32)
  return ycErr('拍号分子无效：请填 1–32 的整数，如 4/4 填 4、6/8 填 6。');
 if([2,4,8,16].indexOf(unit)<0)
  return ycErr('拍号分母无效：请从下拉里选 2、4、8 或 16。');
 const quarter=60000/bpm;/* 一拍=四分音符 */
 const beat=quarter*4/unit;/* 拍号里一拍的实际时长 */
 const bar=beat*beats;
 return{ok:true,bpm,beats,unit,quarter,beat,bar,
  half:quarter*2,dottedQuarter:quarter*1.5,eighth:quarter/2,
  dottedEighth:quarter*0.75,sixteenth:quarter/4,
  eighthTriplet:quarter/3,sixteenthTriplet:quarter/6,
  barsPerMinute:60000/bar};}
/* Y3 音程与频率比 */
const YC_INTERVALS=[
 {semi:0,name:'纯一度',just:[1,1]},{semi:1,name:'小二度',just:[16,15]},
 {semi:2,name:'大二度',just:[9,8]},{semi:3,name:'小三度',just:[6,5]},
 {semi:4,name:'大三度',just:[5,4]},{semi:5,name:'纯四度',just:[4,3]},
 {semi:6,name:'三全音',just:[45,32]},{semi:7,name:'纯五度',just:[3,2]},
 {semi:8,name:'小六度',just:[8,5]},{semi:9,name:'大六度',just:[5,3]},
 {semi:10,name:'小七度',just:[9,5]},{semi:11,name:'大七度',just:[15,8]},
 {semi:12,name:'纯八度',just:[2,1]}];
function ycInterval(rootVal,semiVal,dir){
 const root=ycNum(rootVal),semi=ycNum(semiVal);
 if(!isFinite(root)||root<=0||root>200000)
  return ycErr('根音频率无效：请填大于 0 且不超过 200000 的频率，如 440（单位 Hz）。');
 const iv=YC_INTERVALS.find(x=>x.semi===semi);
 if(!iv)return ycErr('音程无效：请从下拉里选一个音程，如纯五度（7 半音）。');
 if(dir!=='up'&&dir!=='down')return ycErr('方向无效：请从下拉里选上行或下行。');
 const signed=dir==='up'?semi:-semi;
 const ratio=Math.pow(2,signed/12);
 const justRatio=dir==='up'?iv.just[0]/iv.just[1]:iv.just[1]/iv.just[0];
 return{ok:true,root,semi,signed,dir,name:iv.name,ratio,
  target:root*ratio,cents:signed*100,just:iv.just,justRatio,
  justCents:1200*Math.log2(justRatio)};}
/* Y4 大调音阶生成 */
const YC_MAJOR_STEPS=[0,2,4,5,7,9,11,12];
const YC_DEGREES=['主音（1）','上主音（2）','中音（3）','下属音（4）',
 '属音（5）','下中音（6）','导音（7）','高八度主音（8）'];
function ycScale(rootVal,octaveVal){
 const pc=ycNum(rootVal),octave=ycNum(octaveVal);
 if(!isFinite(pc)||!Number.isInteger(pc)||pc<0||pc>11)
  return ycErr('主音无效：请从下拉里选主音，如 C。');
 if(!isFinite(octave)||!Number.isInteger(octave)||octave<0||octave>8)
  return ycErr('起始八度无效：请填 0–8 的整数，如 4（中央 C 所在八度）。');
 const rootMidi=(octave+1)*12+pc;
 if(rootMidi+12>127)
  return ycErr('该音阶超出 MIDI 127 上限：请把起始八度调低，如改成 4。');
 const notes=YC_MAJOR_STEPS.map((step,i)=>{
  const midi=rootMidi+step;
  return{degree:YC_DEGREES[i],step,midi,name:ycNoteName(midi),
   freq:ycMidiFreq(midi)};});
 return{ok:true,rootName:YC_NAMES[pc],octave,rootMidi,notes};}
/* Y5 频率 ↔ 波长 */
function ycWavelength(freqVal,speedVal){
 const f=ycNum(freqVal),c=ycNum(speedVal);
 if(!isFinite(f)||f<=0||f>200000)
  return ycErr('频率无效：请填大于 0 且不超过 200000 的频率，如 440（单位 Hz）。');
 if(!isFinite(c)||c<=0||c>20000)
  return ycErr('声速无效：请填大于 0 的声速，如空气约 343、水中约 1480（单位 m/s）。');
 const lambda=c/f;
 return{ok:true,freq:f,speed:c,lambda,half:lambda/2,quarter:lambda/4,
  periodMs:1000/f};}
const __yc={ycMidi,ycTempo,ycInterval,ycScale,ycWavelength,ycNoteName,
 ycMidiFreq,YC_NAMES,YC_INTERVALS,YC_MAJOR_STEPS};
if(typeof window!=='undefined')window.__yc=__yc;
if(typeof module!=='undefined'&&module.exports)module.exports=__yc;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#yc-panel')){
function ycWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_yc_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'&&r.error){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_yc_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const ycG=id=>$('#'+id).value;
const ycMs=v=>v.toFixed(1).replace(/\.0$/,'');
/* Y1 */
ycWire('midi',['yc-midi-dir','yc-midi-note','yc-midi-freq'],'yc-midi-run','yc-midi-copy','yc-midi-status','yc-midi-out',()=>{
 const r=ycMidi(ycG('yc-midi-dir'),ycG('yc-midi-note'),ycG('yc-midi-freq'));
 if(!r.ok)return{error:r.error};
 if(r.dir==='m2f')
  return 'MIDI '+r.midi+' = '+r.name+'\n频率 = '+r.freq.toFixed(2)+' Hz（十二平均律，A4 = 440 Hz）\n'
   +'注：MIDI 60 = 中央 C（C4），每升高 12 个 MIDI 号频率翻倍。';
 return r.freq+' Hz 对应 MIDI '+r.exact.toFixed(2)+'\n'
  +'最近的音 = MIDI '+r.nearest+'（'+r.name+'，'+r.nearestFreq.toFixed(2)+' Hz）\n'
  +'偏差 = '+(r.cents>=0?'+':'')+r.cents.toFixed(1)+' 音分（'
  +(Math.abs(r.cents)<0.05?'与该音基本一致':r.cents>0?'比该音偏高':'比该音偏低')
  +'，100 音分 = 1 个半音）';
},'音高换算完成。');
/* Y2 */
ycWire('tempo',['yc-tempo-bpm','yc-tempo-beats','yc-tempo-unit'],'yc-tempo-run','yc-tempo-copy','yc-tempo-status','yc-tempo-out',()=>{
 const r=ycTempo(ycG('yc-tempo-bpm'),ycG('yc-tempo-beats'),ycG('yc-tempo-unit'));
 if(!r.ok)return{error:r.error};
 return r.bpm+' BPM（每分钟四分音符数）、拍号 '+r.beats+'/'+r.unit+'\n'
  +'每拍（四分音符）= '+ycMs(r.quarter)+' ms，一小节 = '+ycMs(r.bar)+' ms（约 '+r.barsPerMinute.toFixed(1)+' 小节/分钟）\n'
  +'二分音符 '+ycMs(r.half)+' ms，附点四分 '+ycMs(r.dottedQuarter)+' ms\n'
  +'八分音符 '+ycMs(r.eighth)+' ms，附点八分 '+ycMs(r.dottedEighth)+' ms，十六分音符 '+ycMs(r.sixteenth)+' ms\n'
  +'八分三连音 '+ycMs(r.eighthTriplet)+' ms，十六分三连音 '+ycMs(r.sixteenthTriplet)+' ms\n'
  +'注：细分毫秒数可直接用作延迟效果器的同步时间；拍号分母不是 4 时，小节时长已按分母折算。';
},'拍长计算完成。');
/* Y3 */
ycWire('interval',['yc-interval-root','yc-interval-name','yc-interval-dir'],'yc-interval-run','yc-interval-copy','yc-interval-status','yc-interval-out',()=>{
 const r=ycInterval(ycG('yc-interval-root'),ycG('yc-interval-name'),ycG('yc-interval-dir'));
 if(!r.ok)return{error:r.error};
 return '根音 '+r.root+' Hz '+(r.dir==='up'?'上行':'下行')+r.name+'（'+r.semi+' 半音）\n'
  +'目标频率 = '+r.target.toFixed(2)+' Hz\n'
  +'频率比 = '+r.ratio.toFixed(4)+'，音程 = '+r.cents+' 音分（十二平均律）\n'
  +'对照纯律：'+(r.dir==='up'?r.just[0]+':'+r.just[1]:r.just[1]+':'+r.just[0])
  +' = '+r.justRatio.toFixed(4)+'（约 '+r.justCents.toFixed(1)+' 音分；个别音程纯律取法不止一种）';
},'音程计算完成。');
/* Y4 */
ycWire('scale',['yc-scale-root','yc-scale-octave'],'yc-scale-run','yc-scale-copy','yc-scale-status','yc-scale-out',()=>{
 const r=ycScale(ycG('yc-scale-root'),ycG('yc-scale-octave'));
 if(!r.ok)return{error:r.error};
 return r.rootName+' 大调（'+r.notes[0].name+' 起）：'
  +r.notes.map(n=>n.name).join(' ')+'\n'
  +r.notes.map(n=>n.degree+' '+n.name+'：'+n.freq.toFixed(2)+' Hz（MIDI '+n.midi+'，距主音 '+n.step+' 半音）').join('\n')+'\n'
  +'注：步进为全—全—半—全—全—全—半；升号统一拼写，频率按十二平均律 A4 = 440 Hz。';
},'大调音阶生成完成。');
/* Y5 */
ycWire('wavelength',['yc-wavelength-freq','yc-wavelength-speed'],'yc-wavelength-run','yc-wavelength-copy','yc-wavelength-status','yc-wavelength-out',()=>{
 const r=ycWavelength(ycG('yc-wavelength-freq'),ycG('yc-wavelength-speed'));
 if(!r.ok)return{error:r.error};
 return r.freq+' Hz、声速 '+r.speed+' m/s，周期约 '+r.periodMs.toFixed(2)+' ms\n'
  +'波长 λ = '+r.lambda.toFixed(4)+' m（'+(r.lambda*100).toFixed(2)+' cm）\n'
  +'1/2 波长 = '+r.half.toFixed(4)+' m（'+(r.half*100).toFixed(2)+' cm，两端开口管基频管长）\n'
  +'1/4 波长 = '+r.quarter.toFixed(4)+' m（'+(r.quarter*100).toFixed(2)+' cm，一端封闭一端开口管基频管长）\n'
  +'注：管长未计管口末端修正，实际需略缩短；声速随温度变化，空气中约 c ≈ 331.3 + 0.606 × 摄氏温度。';
},'波长计算完成。');
}
/* ===== 化学与溶液：pH↔[H+]/稀释/溶液配制称量/理想气体/一级衰变（2027-01-01 12点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 yc 面板结构。
   口径：pH=-log10[H+]，pOH=14-pH 按 25°C；稀释 C1V1=C2V2，加溶剂体积按体积近似可加；
   配制 m=c·V·M（V 换算为 L）；理想气体 PV=nRT，R=0.082057 L·atm/(mol·K)；
   一级衰变 N=N0·(1/2)^(t/t½)，k=ln2/t½。已有面板含摩尔质量，本面板不重复。 */
const zdErr=error=>({ok:false,error});
function zdNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function zdFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
function zdSci(x){
 if(x===0)return '0';
 const e=Math.floor(Math.log10(x));
 const m=x/Math.pow(10,e);
 const ms=m.toFixed(2);
 if(ms==='10.00')return '1.00×10^'+(e+1);
 return ms+'×10^'+e;}
/* Z1 pH ↔ 氢离子浓度 */
function zdPh(dir,phVal,hVal){
 if(dir==='h2ph'){
  const h=zdNum(hVal);
  if(!isFinite(h)||h<=0)
   return zdErr('氢离子浓度无效：请填大于 0 的浓度，如 0.01（单位 mol/L）。');
  if(h>10||h<1e-15)
   return zdErr('氢离子浓度超出可换算范围：本工具对应 pH -1～15，请填 1×10^-15～10 mol/L 之间的浓度，如 0.01。');
  const ph=-Math.log10(h);
  return{ok:true,dir,ph,h,poh:14-ph,oh:Math.pow(10,-(14-ph)),
   nature:ph<7?'酸性':(ph>7?'碱性':'中性'),outOfRange:ph<0||ph>14};}
 if(dir!=='ph2h')return zdErr('方向无效：请从下拉里选「pH → [H+]」或「[H+] → pH」。');
 const ph=zdNum(phVal);
 if(!isFinite(ph)||ph<-1||ph>15)
  return zdErr('pH 无效：请填 -1～15 之间的数（常规溶液多在 0～14），如 3。');
 const h=Math.pow(10,-ph);
 return{ok:true,dir,ph,h,poh:14-ph,oh:Math.pow(10,-(14-ph)),
  nature:ph<7?'酸性':(ph>7?'碱性':'中性'),outOfRange:ph<0||ph>14};}
/* Z2 稀释计算 C1V1=C2V2（C 单位 mol/L，V 单位 mL，比值中单位抵消） */
function zdDilute(solve,c1Val,v1Val,c2Val,v2Val){
 if(['c2','v2','add'].indexOf(solve)<0)
  return zdErr('求解量无效：请从下拉里选求 C2、求 V2 或求需加溶剂体积。');
 const c1=zdNum(c1Val),v1=zdNum(v1Val);
 if(!isFinite(c1)||c1<=0)
  return zdErr('原液浓度 C1 无效：请填大于 0 的浓度，如 1.0（单位 mol/L）。');
 if(!isFinite(v1)||v1<=0)
  return zdErr('原液体积 V1 无效：请填大于 0 的体积，如 50（单位 mL）。');
 if(solve==='c2'){
  const v2=zdNum(v2Val);
  if(!isFinite(v2)||v2<=0)
   return zdErr('稀释后体积 V2 无效：请填大于 0 的体积，如 500（单位 mL）。');
  if(v2<v1)
   return zdErr('稀释后体积 V2 不能小于原液体积 V1（'+v1+' mL）：稀释是加溶剂，V2 应不小于 V1，如 500。');
  return{ok:true,solve,c1,v1,c2:c1*v1/v2,v2,add:v2-v1};}
 const c2=zdNum(c2Val);
 if(!isFinite(c2)||c2<=0)
  return zdErr('目标浓度 C2 无效：请填大于 0 的浓度，如 0.1（单位 mol/L）。');
 if(c2>=c1)
  return zdErr('目标浓度 C2 须低于原液浓度 C1（'+c1+' mol/L）：稀释只能降低浓度，如目标填 0.1。');
 const v2=c1*v1/c2;
 return{ok:true,solve,c1,v1,c2,v2,add:v2-v1};}
/* Z3 溶液配制称量 m=c·V·M（V 输入 mL，内部换算 L） */
function zdPrep(cVal,volVal,molarVal){
 const c=zdNum(cVal),vol=zdNum(volVal),molar=zdNum(molarVal);
 if(!isFinite(c)||c<=0)
  return zdErr('目标浓度 c 无效：请填大于 0 的浓度，如 0.5（单位 mol/L）。');
 if(!isFinite(vol)||vol<=0)
  return zdErr('目标体积 V 无效：请填大于 0 的体积，如 250（单位 mL）。');
 if(!isFinite(molar)||molar<=0)
  return zdErr('摩尔质量 M 无效：请填大于 0 的摩尔质量，如 NaCl 填 58.44（单位 g/mol）。');
 const volL=vol/1000;
 const moles=c*volL;
 return{ok:true,c,vol,volL,molar,moles,mass:moles*molar};}
/* Z4 理想气体 PV=nRT（P atm、V L、n mol、T K；温度可填 °C） */
const ZD_R=0.082057;
function zdGas(solve,pVal,vVal,nVal,tVal,tUnit){
 if(['P','V','n','T'].indexOf(solve)<0)
  return zdErr('求解量无效：请从下拉里选求 P、V、n 或 T。');
 if(tUnit!=='K'&&tUnit!=='C')
  return zdErr('温度单位无效：请从下拉里选 K 或 °C。');
 const need={P:solve!=='P',V:solve!=='V',n:solve!=='n',T:solve!=='T'};
 let P=zdNum(pVal),V=zdNum(vVal),n=zdNum(nVal),T=NaN;
 if(need.P&&(!isFinite(P)||P<=0))
  return zdErr('压强 P 无效：请填大于 0 的压强，如 1（单位 atm）。');
 if(need.V&&(!isFinite(V)||V<=0))
  return zdErr('体积 V 无效：请填大于 0 的体积，如 22.41（单位 L）。');
 if(need.n&&(!isFinite(n)||n<=0))
  return zdErr('物质的量 n 无效：请填大于 0 的量，如 1（单位 mol）。');
 if(need.T){
  const tIn=zdNum(tVal);
  if(!isFinite(tIn))
   return zdErr('温度 T 无效：请填温度数值，如 273.15（K）或 0（°C）。');
  T=tUnit==='C'?tIn+273.15:tIn;
  if(T<=0)
   return zdErr('温度须高于绝对零度（0 K，即 -273.15 °C）：请改填如 273.15 K 或 0 °C。');}
 if(solve==='P')P=n*ZD_R*T/V;
 else if(solve==='V')V=n*ZD_R*T/P;
 else if(solve==='n')n=P*V/(ZD_R*T);
 else T=P*V/(n*ZD_R);
 return{ok:true,solve,P,V,n,T,tC:T-273.15,R:ZD_R};}
/* Z5 一级反应/放射性衰变 N=N0·(1/2)^(t/t½)，k=ln2/t½（时间单位只影响标注） */
const ZD_TIME_UNITS={minute:'分钟',hour:'小时',day:'天',year:'年'};
function zdDecay(n0Val,halfVal,tVal,unit){
 if(!ZD_TIME_UNITS[unit])
  return zdErr('时间单位无效：请从下拉里选分钟、小时、天或年。');
 const n0=zdNum(n0Val),half=zdNum(halfVal),t=zdNum(tVal);
 if(!isFinite(n0)||n0<=0)
  return zdErr('初始量 N0 无效：请填大于 0 的初始量，如 100（单位自定，如 g、个、mol）。');
 if(!isFinite(half)||half<=0)
  return zdErr('半衰期 t½ 无效：请填大于 0 的半衰期，如 10（与经过时间同一单位）。');
 if(!isFinite(t)||t<0)
  return zdErr('经过时间 t 无效：请填不小于 0 的时间，如 30（与半衰期同一单位）。');
 const halfLives=t/half;
 const fraction=Math.pow(0.5,halfLives);
 const remaining=n0*fraction;
 return{ok:true,n0,half,t,unit,unitLabel:ZD_TIME_UNITS[unit],halfLives,
  fraction,remaining,decayed:n0-remaining,k:Math.LN2/half};}
const __zd={zdPh,zdDilute,zdPrep,zdGas,zdDecay,zdFmt,zdSci,ZD_R,ZD_TIME_UNITS};
if(typeof window!=='undefined')window.__zd=__zd;
if(typeof module!=='undefined'&&module.exports)module.exports=__zd;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#zd-panel')){
function zdWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_zd_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'&&r.error){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_zd_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const zdG=id=>$('#'+id).value;
/* Z1 */
zdWire('ph',['zd-ph-dir','zd-ph-ph','zd-ph-h'],'zd-ph-run','zd-ph-copy','zd-ph-status','zd-ph-out',()=>{
 const r=zdPh(zdG('zd-ph-dir'),zdG('zd-ph-ph'),zdG('zd-ph-h'));
 if(!r.ok)return{error:r.error};
 return 'pH = '+r.ph.toFixed(2)+'\n'
  +'氢离子浓度 [H+] = '+zdSci(r.h)+' mol/L（约 '+zdFmt(r.h,6)+' mol/L）\n'
  +'pOH = 14 − pH = '+r.poh.toFixed(2)+'（25 °C 时 pH + pOH = 14），[OH-] ≈ '+zdSci(r.oh)+' mol/L\n'
  +'酸碱性：'+r.nature+'（25 °C 下以 pH 7 为中性界）'
  +(r.outOfRange?'\n注意：该 pH 在常规 0～14 之外，多见于浓酸/浓碱，活度与浓度差别明显，结果仅作换算参考。':'');
},'pH 换算完成。');
/* Z2 */
zdWire('dilute',['zd-dilute-solve','zd-dilute-c1','zd-dilute-v1','zd-dilute-c2','zd-dilute-v2'],'zd-dilute-run','zd-dilute-copy','zd-dilute-status','zd-dilute-out',()=>{
 const r=zdDilute(zdG('zd-dilute-solve'),zdG('zd-dilute-c1'),zdG('zd-dilute-v1'),zdG('zd-dilute-c2'),zdG('zd-dilute-v2'));
 if(!r.ok)return{error:r.error};
 return '原液 C1 = '+zdFmt(r.c1,6)+' mol/L，V1 = '+zdFmt(r.v1,2)+' mL\n'
  +'稀释后 C2 = '+zdFmt(r.c2,6)+' mol/L，V2 = '+zdFmt(r.v2,2)+' mL\n'
  +'需加溶剂约 '+zdFmt(r.add,2)+' mL（= V2 − V1）\n'
  +'注：C1V1 = C2V2，溶质的量不变；加溶剂体积按体积近似可加估算，精确配制应转移至容量瓶定容到 V2。';
},'稀释计算完成。');
/* Z3 */
zdWire('prep',['zd-prep-c','zd-prep-vol','zd-prep-molar'],'zd-prep-run','zd-prep-copy','zd-prep-status','zd-prep-out',()=>{
 const r=zdPrep(zdG('zd-prep-c'),zdG('zd-prep-vol'),zdG('zd-prep-molar'));
 if(!r.ok)return{error:r.error};
 return '目标：c = '+zdFmt(r.c,6)+' mol/L，V = '+zdFmt(r.vol,2)+' mL（'+zdFmt(r.volL,4)+' L），M = '+zdFmt(r.molar,4)+' g/mol\n'
  +'溶质的量 n = c·V = '+zdFmt(r.moles,6)+' mol\n'
  +'称量 m = c·V·M = '+zdFmt(r.mass,4)+' g\n'
  +'配制提示（定性）：称量后先在烧杯中加适量溶剂溶解，转移至 '+zdFmt(r.vol,2)+' mL 容量瓶，洗涤烧杯与玻璃棒并一并转移，最后定容、摇匀。';
},'配制称量计算完成。');
/* Z4 */
zdWire('gas',['zd-gas-solve','zd-gas-p','zd-gas-v','zd-gas-n','zd-gas-t','zd-gas-tunit'],'zd-gas-run','zd-gas-copy','zd-gas-status','zd-gas-out',()=>{
 const r=zdGas(zdG('zd-gas-solve'),zdG('zd-gas-p'),zdG('zd-gas-v'),zdG('zd-gas-n'),zdG('zd-gas-t'),zdG('zd-gas-tunit'));
 if(!r.ok)return{error:r.error};
 const solved={P:'压强 P = '+zdFmt(r.P,6)+' atm',V:'体积 V = '+r.V.toFixed(2)+' L',
  n:'物质的量 n = '+zdFmt(r.n,6)+' mol',T:'温度 T = '+r.T.toFixed(2)+' K（'+r.tC.toFixed(2)+' °C）'}[r.solve];
 return '求得：'+solved+'\n'
  +'全组数值：P = '+zdFmt(r.P,6)+' atm，V = '+r.V.toFixed(2)+' L，n = '+zdFmt(r.n,6)+' mol，T = '+r.T.toFixed(2)+' K（'+r.tC.toFixed(2)+' °C）\n'
  +'注：PV = nRT，R = 0.082057 L·atm/(mol·K)，温度 °C 已按 +273.15 换算为 K；这是理想气体近似，真实气体在高压/低温下会有偏差（标准状况下 1 mol 约 22.41 L）。';
},'理想气体计算完成。');
/* Z5 */
zdWire('decay',['zd-decay-n0','zd-decay-half','zd-decay-t','zd-decay-unit'],'zd-decay-run','zd-decay-copy','zd-decay-status','zd-decay-out',()=>{
 const r=zdDecay(zdG('zd-decay-n0'),zdG('zd-decay-half'),zdG('zd-decay-t'),zdG('zd-decay-unit'));
 if(!r.ok)return{error:r.error};
 return '初始量 N0 = '+zdFmt(r.n0,4)+'，半衰期 t½ = '+zdFmt(r.half,4)+' '+r.unitLabel+'，经过 t = '+zdFmt(r.t,4)+' '+r.unitLabel+'（'+zdFmt(r.halfLives,4)+' 个半衰期）\n'
  +'剩余量 N = '+zdFmt(r.remaining,4)+'（占初始 '+(r.fraction*100).toFixed(2)+'%）\n'
  +'已衰变量 = '+zdFmt(r.decayed,4)+'（占初始 '+((1-r.fraction)*100).toFixed(2)+'%）\n'
  +'速率常数 k = ln2 ÷ t½ ≈ '+r.k.toFixed(4)+' '+r.unitLabel+'^-1\n'
  +'注：N = N0·(1/2)^(t/t½)，时间单位只影响标注，t 与 t½ 须用同一单位；N0 的单位自定（g、个、mol 均可）。';
},'衰变计算完成。');
}
/* ===== 电学与电路：欧姆定律/串并联/RC充放电/分压器/电池续航（2027-01-01 14点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 zd 面板结构。
   口径：V=IR、P=VI；串联求和、并联倒数和；τ=RC（C 由 µF 换算为 F），
   充电 Vc=Vs(1-e^(-t/τ))、放电 Vc=Vs·e^(-t/τ)；分压器 Vout=Vin·R2/(R1+R2)，
   负载 RL 与 R2 并联后重算；电池 Wh=mAh/1000×V，续航按效率 η 修正。
   已有面板含电阻色环与分贝叠加，本面板不重复。 */
const aeErr=error=>({ok:false,error});
function aeNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function aeBlank(v){return v===null||v===undefined||String(v).trim()==='';}
function aeFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
/* A1 欧姆定律与电功率：V、I、R 任意两个求第三个，并算 P=VI */
function aeOhm(vVal,iVal,rVal){
 const given={V:!aeBlank(vVal),I:!aeBlank(iVal),R:!aeBlank(rVal)};
 const count=(given.V?1:0)+(given.I?1:0)+(given.R?1:0);
 if(count<2)
  return aeErr('已知量不足：V、I、R 三者中至少填两个（如 V 填 12、I 填 2），第三个留空由工具求出。');
 let V=aeNum(vVal),I=aeNum(iVal),R=aeNum(rVal);
 const names={V:'电压 V（单位 V，如 12）',I:'电流 I（单位 A，如 2）',R:'电阻 R（单位 Ω，如 6）'};
 const vals={V,I,R};
 for(const k of['V','I','R']){
  if(given[k]&&(!isFinite(vals[k])||vals[k]<=0))
   return aeErr(names[k]+' 无效：请填大于 0 的数；负数与 0 不参与计算（避免零除与无意义结果），不需要的量请留空。');}
 let solved;
 if(count===3){
  const expected=V/I;
  if(Math.abs(expected-R)>Math.max(1e-9,Math.abs(R)*1e-6))
   return aeErr('三个量互相矛盾：按 V ÷ I 应得 R = '+aeFmt(expected,6)+' Ω，与所填 R = '+aeFmt(R,6)+' Ω 不一致；请只填其中两个，第三个留空。');
  solved='none（三个量已自洽）';
 }else if(!given.R){R=V/I;solved='R';}
 else if(!given.I){I=V/R;solved='I';}
 else{V=I*R;solved='V';}
 return{ok:true,V,I,R,P:V*I,solved};}
/* A2 串并联电阻：逗号分隔列表（也接受中文逗号与空格），串联求和/并联倒数和 */
function aeResistors(listVal,mode){
 if(mode!=='series'&&mode!=='parallel')
  return aeErr('连接方式无效：请从下拉里选串联或并联。');
 if(aeBlank(listVal))
  return aeErr('电阻列表为空：请填逗号分隔的电阻值，如 10,20,30（单位 Ω）。');
 const parts=String(listVal).split(/[,，\s]+/).filter(s=>s!=='');
 if(parts.length===0)
  return aeErr('电阻列表为空：请填逗号分隔的电阻值，如 10,20,30（单位 Ω）。');
 if(parts.length>50)
  return aeErr('电阻个数过多：一次最多算 50 个，本次填了 '+parts.length+' 个；请拆成几组分别计算。');
 const values=[];
 for(let idx=0;idx<parts.length;idx++){
  const x=Number(parts[idx]);
  if(!isFinite(x)||x<=0)
   return aeErr('第 '+(idx+1)+' 个电阻「'+parts[idx]+'」无效：每个电阻都须为大于 0 的数（单位 Ω），如 10,20,30。');
  values.push(x);}
 let equiv;
 if(mode==='series')equiv=values.reduce((a,b)=>a+b,0);
 else equiv=1/values.reduce((a,b)=>a+1/b,0);
 return{ok:true,mode,values,count:values.length,equiv,
  min:Math.min.apply(null,values),max:Math.max.apply(null,values)};}
/* A3 RC 充放电：R 单位 Ω（1 kΩ = 1000 Ω），C 单位 µF，Vs 电源电压，t 单位 s */
function aeRC(rVal,cVal,vsVal,tVal){
 const R=aeNum(rVal),cMicro=aeNum(cVal),Vs=aeNum(vsVal),t=aeNum(tVal);
 if(!isFinite(R)||R<=0)
  return aeErr('电阻 R 无效：请填大于 0 的电阻（单位 Ω，如 1 kΩ 填 1000）。');
 if(!isFinite(cMicro)||cMicro<=0)
  return aeErr('电容 C 无效：请填大于 0 的电容（单位 µF，如 1000 表示 1000 µF）。');
 if(!isFinite(Vs)||Vs<=0)
  return aeErr('电源电压 Vs 无效：请填大于 0 的电压（单位 V，如 5）。');
 if(!isFinite(t)||t<0)
  return aeErr('时间 t 无效：请填不小于 0 的时间（单位 s，如 1）。');
 const C=cMicro*1e-6;
 const tau=R*C;
 const decay=Math.exp(-t/tau);
 return{ok:true,R,cMicro,C,Vs,t,tau,
  chargeV:Vs*(1-decay),dischargeV:Vs*decay,
  chargePercent:(1-decay)*100,
  t50:tau*Math.LN2,t99:tau*Math.log(100),t999:tau*Math.log(1000)};}
/* A4 分压器：Vout=Vin·R2/(R1+R2)；可选负载 RL 与 R2 并联后重算（有则算、无则不算） */
function aeDivider(vinVal,r1Val,r2Val,rlVal){
 const Vin=aeNum(vinVal),R1=aeNum(r1Val),R2=aeNum(r2Val);
 if(!isFinite(Vin)||Vin<=0)
  return aeErr('输入电压 Vin 无效：请填大于 0 的电压（单位 V，如 12）。');
 if(!isFinite(R1)||R1<=0)
  return aeErr('上臂电阻 R1 无效：请填大于 0 的电阻（单位 Ω，如 1000）。');
 if(!isFinite(R2)||R2<=0)
  return aeErr('下臂电阻 R2 无效：请填大于 0 的电阻（单位 Ω，如 2000）。');
 const I=Vin/(R1+R2);
 const Vout=Vin*R2/(R1+R2);
 const base={ok:true,Vin,R1,R2,I,Vout,p1:I*I*R1,p2:Vout*Vout/R2,hasLoad:false};
 if(aeBlank(rlVal))return base;
 const RL=aeNum(rlVal);
 if(!isFinite(RL)||RL<=0)
  return aeErr('负载电阻 RL 无效：不接负载请留空；接负载请填大于 0 的电阻（单位 Ω，如 2000）。');
 const r2Parallel=R2*RL/(R2+RL);
 const loadI=Vin/(R1+r2Parallel);
 const loadVout=Vin*r2Parallel/(R1+r2Parallel);
 return Object.assign(base,{hasLoad:true,RL,r2Parallel,loadI,loadVout,
  loadP1:loadI*loadI*R1,loadP2:loadVout*loadVout/R2,loadPL:loadVout*loadVout/RL,
  dropPercent:(Vout-loadVout)/Vout*100});}
/* A5 电池容量与续航：Wh=mAh/1000×V；负载功率 W 或电流 A 二选一；效率 η 默认 85% */
function aeBattery(mahVal,voltVal,mode,wVal,aVal,effVal){
 if(mode!=='W'&&mode!=='A')
  return aeErr('负载填法无效：请从下拉里选按功率 W 或按电流 A。');
 const mah=aeNum(mahVal),volt=aeNum(voltVal);
 if(!isFinite(mah)||mah<=0)
  return aeErr('电池容量无效：请填大于 0 的容量（单位 mAh，如 10000）。');
 if(!isFinite(volt)||volt<=0)
  return aeErr('电池电压无效：请填大于 0 的电压（单位 V，如锂电池标称 3.7）。');
 let powerW,currentA=null;
 if(mode==='W'){
  powerW=aeNum(wVal);
  if(!isFinite(powerW)||powerW<=0)
   return aeErr('负载功率无效：请填大于 0 的功率（单位 W，如 5）；若只知道电流，请改选按电流 A。');
 }else{
  currentA=aeNum(aVal);
  if(!isFinite(currentA)||currentA<=0)
   return aeErr('负载电流无效：请填大于 0 的电流（单位 A，如 1.35）；若只知道功率，请改选按功率 W。');
  powerW=volt*currentA;}
 let eff=85;
 if(!aeBlank(effVal)){
  eff=aeNum(effVal);
  if(!isFinite(eff)||eff<1||eff>100)
   return aeErr('效率 η 无效：请填 1～100 之间的百分数（如 85 表示 85%），或留空按默认 85%。');}
 const wh=mah/1000*volt;
 const idealHours=wh/powerW;
 return{ok:true,mah,volt,mode,powerW,currentA,eff,wh,
  usableWh:wh*eff/100,idealHours,hours:idealHours*eff/100};}
const __ae={aeOhm,aeResistors,aeRC,aeDivider,aeBattery,aeFmt};
if(typeof window!=='undefined')window.__ae=__ae;
if(typeof module!=='undefined'&&module.exports)module.exports=__ae;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#ae-panel')){
function aeWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_ae_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'&&r.error){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_ae_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const aeG=id=>$('#'+id).value;
/* A1 */
aeWire('ohm',['ae-ohm-v','ae-ohm-i','ae-ohm-r'],'ae-ohm-run','ae-ohm-copy','ae-ohm-status','ae-ohm-out',()=>{
 const r=aeOhm(aeG('ae-ohm-v'),aeG('ae-ohm-i'),aeG('ae-ohm-r'));
 if(!r.ok)return{error:r.error};
 return '电压 V = '+aeFmt(r.V,6)+' V\n'
  +'电流 I = '+aeFmt(r.I,6)+' A（'+aeFmt(r.I*1000,3)+' mA）\n'
  +'电阻 R = '+aeFmt(r.R,6)+' Ω\n'
  +'电功率 P = V·I = '+aeFmt(r.P,6)+' W\n'
  +'注：V = I·R，三者中任意两个可求第三个；选电阻/电源时请留功率余量，实际功耗接近额定值会明显发热。';
},'欧姆定律计算完成。');
/* A2 */
aeWire('res',['ae-res-list','ae-res-mode'],'ae-res-run','ae-res-copy','ae-res-status','ae-res-out',()=>{
 const r=aeResistors(aeG('ae-res-list'),aeG('ae-res-mode'));
 if(!r.ok)return{error:r.error};
 return '电阻列表（Ω）：'+r.values.map(x=>aeFmt(x,6)).join('、')+'（共 '+r.count+' 个）\n'
  +'连接方式：'+(r.mode==='series'?'串联（等效 = 各电阻之和）':'并联（等效 = 1 ÷ 各电阻倒数之和）')+'\n'
  +'等效电阻 = '+aeFmt(r.equiv,6)+' Ω\n'
  +(r.mode==='parallel'
   ?'注：并联等效必小于最小的单个电阻（'+aeFmt(r.min,6)+' Ω），可作快速自检。'
   :'注：串联等效必大于最大的单个电阻（'+aeFmt(r.max,6)+' Ω），可作快速自检。');
},'串并联计算完成。');
/* A3 */
aeWire('rc',['ae-rc-r','ae-rc-c','ae-rc-vs','ae-rc-t'],'ae-rc-run','ae-rc-copy','ae-rc-status','ae-rc-out',()=>{
 const r=aeRC(aeG('ae-rc-r'),aeG('ae-rc-c'),aeG('ae-rc-vs'),aeG('ae-rc-t'));
 if(!r.ok)return{error:r.error};
 return '时间常数 τ = R·C = '+aeFmt(r.R,6)+' Ω × '+aeFmt(r.cMicro,6)+' µF = '+aeFmt(r.tau,6)+' s\n'
  +'充电（从 0 V 起、电源 Vs = '+aeFmt(r.Vs,6)+' V）：t = '+aeFmt(r.t,6)+' s 时电容电压 Vc = Vs(1−e^(−t/τ)) = '+r.chargeV.toFixed(4)+' V（充到 '+r.chargePercent.toFixed(2)+'%）\n'
  +'放电（从 Vs 起）：t = '+aeFmt(r.t,6)+' s 时电容电压 Vc = Vs·e^(−t/τ) = '+r.dischargeV.toFixed(4)+' V\n'
  +'充到 50% 约需 '+aeFmt(r.t50,6)+' s（0.693τ）；充到 99% 约需 '+aeFmt(r.t99,6)+' s（τ·ln100 ≈ 4.605τ）；充到 99.9% 约需 '+aeFmt(r.t999,6)+' s\n'
  +'注：R 直接填 Ω（1 kΩ = 1000 Ω），C 填 µF；理想模型未计电容漏电、等效串联电阻与电源内阻。';
},'RC 充放电计算完成。');
/* A4 */
aeWire('div',['ae-div-vin','ae-div-r1','ae-div-r2','ae-div-rl'],'ae-div-run','ae-div-copy','ae-div-status','ae-div-out',()=>{
 const r=aeDivider(aeG('ae-div-vin'),aeG('ae-div-r1'),aeG('ae-div-r2'),aeG('ae-div-rl'));
 if(!r.ok)return{error:r.error};
 let s='空载（不接负载）：Vout = Vin·R2/(R1+R2) = '+aeFmt(r.Vout,6)+' V\n'
  +'流过 R1、R2 的电流 I = Vin/(R1+R2) = '+aeFmt(r.I,6)+' A（'+aeFmt(r.I*1000,3)+' mA）\n'
  +'功耗：R1 为 '+aeFmt(r.p1,6)+' W，R2 为 '+aeFmt(r.p2,6)+' W（选电阻额定功率时请留余量）';
 if(r.hasLoad){
  s+='\n接负载 RL = '+aeFmt(r.RL,6)+' Ω 后：R2 与 RL 并联 = '+aeFmt(r.r2Parallel,6)+' Ω\n'
   +'带载 Vout = '+aeFmt(r.loadVout,6)+' V（比空载低 '+r.dropPercent.toFixed(2)+'%），总电流 = '+aeFmt(r.loadI,6)+' A（'+aeFmt(r.loadI*1000,3)+' mA）\n'
   +'带载功耗：R1 为 '+aeFmt(r.loadP1,6)+' W，R2 为 '+aeFmt(r.loadP2,6)+' W，负载 RL 为 '+aeFmt(r.loadPL,6)+' W\n'
   +'边界提醒：负载会与 R2 并联、把 Vout 拉低；负载越重（RL 越小）拉得越低。分压器只适合给高阻抗输入（如 ADC、比较器）提供参考电压，不能当电源给负载供电。';
 }else{
  s+='\n边界提醒：以上为空载电压。一旦接上负载，负载会与 R2 并联、把 Vout 拉低；填入负载电阻 RL 可算出带载电压。分压器只适合给高阻抗输入提供参考电压，不能当电源供电。';}
 return s;
},'分压器计算完成。');
/* A5 */
aeWire('bat',['ae-bat-mah','ae-bat-volt','ae-bat-mode','ae-bat-w','ae-bat-a','ae-bat-eff'],'ae-bat-run','ae-bat-copy','ae-bat-status','ae-bat-out',()=>{
 const r=aeBattery(aeG('ae-bat-mah'),aeG('ae-bat-volt'),aeG('ae-bat-mode'),aeG('ae-bat-w'),aeG('ae-bat-a'),aeG('ae-bat-eff'));
 if(!r.ok)return{error:r.error};
 return '电池能量 = '+aeFmt(r.mah,2)+' mAh ÷ 1000 × '+aeFmt(r.volt,4)+' V = '+aeFmt(r.wh,4)+' Wh\n'
  +'负载功率 = '+aeFmt(r.powerW,4)+' W'
  +(r.mode==='A'?'（由电流 '+aeFmt(r.currentA,4)+' A × 电压 '+aeFmt(r.volt,4)+' V 换算）':'')+'\n'
  +'理想续航 = '+aeFmt(r.wh,4)+' Wh ÷ '+aeFmt(r.powerW,4)+' W = '+aeFmt(r.idealHours,4)+' 小时\n'
  +'按效率 η = '+aeFmt(r.eff,2)+'% 修正：可用能量约 '+aeFmt(r.usableWh,4)+' Wh，续航约 '+aeFmt(r.hours,4)+' 小时\n'
  +'注：这是按标称容量与恒定负载的估算；实际续航还受放电倍率、温度、电池老化与截止电压影响，通常低于理想值。';
},'电池续航计算完成。');
}
/* ===== 力学与运动：抛体/圆周/动量碰撞/功与功率/弹簧振子（2027-01-01 16点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 ae 面板结构。
   口径：抛体忽略空气阻力，t=(vy+√(vy²+2gh))/g；匀速圆周 a=v²/r、F=ma；
   一维弹性碰撞动量+动能守恒、完全非弹性粘连只有动量守恒；
   恒力功 W=Fs·cosθ，爬坡 ΔEp=mgh；弹簧振子 T=2π√(m/k)、E=½kA²。
   与已有面板（电学/化学/音乐/时间/统计/健康/生活工程/数理生命/地理校验/
   校对排版/换算整理/数据专注/校验工具箱/跨端专注/取色体检/稳健留痕/
   效率批量/迁移协作/演示复盘/复现对照/交付体检）不重复。 */
const bfErr=error=>({ok:false,error});
function bfNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function bfBlank(v){return v===null||v===undefined||String(v).trim()==='';}
function bfFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
/* B1 抛体运动：v0 初速、theta 发射角（°，相对水平、向上为正）、h 初始高度、g 留空默认 9.8 */
function bfProjectile(v0Val,thetaVal,hVal,gVal){
 const v0=bfNum(v0Val),theta=bfNum(thetaVal);
 const h=bfBlank(hVal)?0:bfNum(hVal);
 const g=bfBlank(gVal)?9.8:bfNum(gVal);
 if(!isFinite(v0)||v0<=0)
  return bfErr('初速 v0 无效：请填大于 0 的初速（单位 m/s，如 20）。');
 if(!isFinite(theta)||theta<-90||theta>90)
  return bfErr('发射角 θ 无效：请填 −90～90 之间的角度（单位 °，如 45；90 为竖直上抛，负数表示向下抛出）。');
 if(!isFinite(h)||h<0)
  return bfErr('初始高度 h 无效：请填不小于 0 的高度（单位 m，如 0 或 10），或留空按 0。');
 if(!isFinite(g)||g<=0)
  return bfErr('重力加速度 g 无效：请填大于 0 的数（单位 m/s²，如 9.8），或留空按默认 9.8。');
 const rad=theta*Math.PI/180;
 const vx=v0*Math.cos(rad),vy=v0*Math.sin(rad);
 const vyLand=Math.sqrt(vy*vy+2*g*h);
 const t=(vy+vyLand)/g;
 const range=vx*t;
 const maxH=vy>0?h+vy*vy/(2*g):h;
 const tApex=vy>0?vy/g:0;
 const vLand=Math.sqrt(vx*vx+vyLand*vyLand);
 const landAngle=Math.atan2(vyLand,Math.abs(vx))*180/Math.PI;
 return{ok:true,v0,theta,h,g,vx,vy,t,range,maxH,tApex,vyLand,vLand,landAngle};}
/* B2 圆周运动：r 半径、v 线速度、m 质量（匀速圆周） */
function bfCircular(rVal,vVal,mVal){
 const r=bfNum(rVal),v=bfNum(vVal),m=bfNum(mVal);
 if(!isFinite(r)||r<=0)
  return bfErr('半径 r 无效：请填大于 0 的半径（单位 m，如 2）。');
 if(!isFinite(v)||v<=0)
  return bfErr('线速度 v 无效：请填大于 0 的线速度（单位 m/s，如 4）；v = 0 时周期无穷大，不参与计算。');
 if(!isFinite(m)||m<=0)
  return bfErr('质量 m 无效：请填大于 0 的质量（单位 kg，如 0.5）。');
 const omega=v/r;
 const period=2*Math.PI*r/v;
 return{ok:true,r,v,m,omega,period,freq:1/period,rpm:60/period,
  a:v*v/r,F:m*v*v/r,circumference:2*Math.PI*r};}
/* B3 动量碰撞：一维，elastic 弹性 / inelastic 完全非弹性（粘连） */
function bfCollision(mode,m1Val,v1Val,m2Val,v2Val){
 if(mode!=='elastic'&&mode!=='inelastic')
  return bfErr('碰撞类型无效：请从下拉里选弹性碰撞或完全非弹性。');
 const m1=bfNum(m1Val),v1=bfNum(v1Val),m2=bfNum(m2Val),v2=bfNum(v2Val);
 if(!isFinite(m1)||m1<=0)
  return bfErr('质量 m1 无效：请填大于 0 的质量（单位 kg，如 1）。');
 if(!isFinite(v1))
  return bfErr('初速度 v1 无效：请填数字（单位 m/s，如 3；负数表示反方向，0 表示静止）。');
 if(!isFinite(m2)||m2<=0)
  return bfErr('质量 m2 无效：请填大于 0 的质量（单位 kg，如 1）。');
 if(!isFinite(v2))
  return bfErr('初速度 v2 无效：请填数字（单位 m/s，如 0；负数表示反方向）。');
 const pBefore=m1*v1+m2*v2;
 const keBefore=0.5*m1*v1*v1+0.5*m2*v2*v2;
 let v1After,v2After;
 if(mode==='elastic'){
  v1After=((m1-m2)*v1+2*m2*v2)/(m1+m2);
  v2After=((m2-m1)*v2+2*m1*v1)/(m1+m2);
 }else{
  v1After=pBefore/(m1+m2);
  v2After=v1After;}
 const pAfter=m1*v1After+m2*v2After;
 const keAfter=0.5*m1*v1After*v1After+0.5*m2*v2After*v2After;
 return{ok:true,mode,m1,v1,m2,v2,v1After,v2After,
  pBefore,pAfter,keBefore,keAfter,keDelta:keAfter-keBefore,
  keLossPercent:keBefore>0?(keBefore-keAfter)/keBefore*100:0};}
/* B4 功与功率：mode=force 恒力 W=Fs·cosθ；mode=climb 爬坡 ΔEp=mgh。t 可留空（只算功），g 留空默认 9.8 */
function bfPower(mode,fVal,sVal,thetaVal,mVal,hVal,tVal,gVal){
 if(mode!=='force'&&mode!=='climb')
  return bfErr('模式无效：请从下拉里选恒力做功或爬坡（克服重力）。');
 let t=null;
 if(!bfBlank(tVal)){
  t=bfNum(tVal);
  if(!isFinite(t)||t<=0)
   return bfErr('时间 t 无效：请填大于 0 的时间（单位 s，如 5），或留空只算功、不算功率。');}
 if(mode==='force'){
  const F=bfNum(fVal),s=bfNum(sVal),theta=bfNum(thetaVal);
  if(!isFinite(F)||F<0)
   return bfErr('力 F 无效：请填不小于 0 的力（单位 N，如 100；方向由夹角 θ 表示）。');
  if(!isFinite(s)||s<0)
   return bfErr('位移 s 无效：请填不小于 0 的位移（单位 m，如 10）。');
  if(!isFinite(theta)||theta<0||theta>180)
   return bfErr('夹角 θ 无效：请填 0～180 之间的角度（单位 °，如 60；90 时力不做功，大于 90 做负功）。');
  const W=F*s*Math.cos(theta*Math.PI/180);
  return{ok:true,mode,F,s,theta,t,W,P:t===null?null:W/t};}
 const m=bfNum(mVal),h=bfNum(hVal);
 const g=bfBlank(gVal)?9.8:bfNum(gVal);
 if(!isFinite(m)||m<=0)
  return bfErr('质量 m 无效：请填大于 0 的质量（单位 kg，如 60）。');
 if(!isFinite(h))
  return bfErr('升高 h 无效：请填数字（单位 m，如 3；下降填负数）。');
 if(!isFinite(g)||g<=0)
  return bfErr('重力加速度 g 无效：请填大于 0 的数（单位 m/s²，如 9.8），或留空按默认 9.8。');
 const deltaEp=m*g*h;
 return{ok:true,mode,m,h,g,t,W:deltaEp,deltaEp,P:t===null?null:deltaEp/t};}
/* B5 弹簧振子：k 劲度系数、m 质量、A 振幅（忽略摩擦） */
function bfSpring(kVal,mVal,aVal){
 const k=bfNum(kVal),m=bfNum(mVal),A=bfNum(aVal);
 if(!isFinite(k)||k<=0)
  return bfErr('劲度系数 k 无效：请填大于 0 的劲度系数（单位 N/m，如 100）。');
 if(!isFinite(m)||m<=0)
  return bfErr('质量 m 无效：请填大于 0 的质量（单位 kg，如 1）。');
 if(!isFinite(A)||A<0)
  return bfErr('振幅 A 无效：请填不小于 0 的振幅（单位 m，如 0.1；A = 0 表示静止在平衡位置）。');
 const omega=Math.sqrt(k/m);
 const period=2*Math.PI*Math.sqrt(m/k);
 return{ok:true,k,m,A,omega,period,freq:1/period,
  vmax:A*omega,amax:A*omega*omega,E:0.5*k*A*A,
  maxForce:k*A};}
const __bf={bfProjectile,bfCircular,bfCollision,bfPower,bfSpring,bfFmt};
if(typeof window!=='undefined')window.__bf=__bf;
if(typeof module!=='undefined'&&module.exports)module.exports=__bf;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#bf-panel')){
function bfWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_bf_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'&&r.error){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_bf_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const bfG=id=>$('#'+id).value;
/* B1 */
bfWire('proj',['bf-proj-v0','bf-proj-theta','bf-proj-h','bf-proj-g'],'bf-proj-run','bf-proj-copy','bf-proj-status','bf-proj-out',()=>{
 const r=bfProjectile(bfG('bf-proj-v0'),bfG('bf-proj-theta'),bfG('bf-proj-h'),bfG('bf-proj-g'));
 if(!r.ok)return{error:r.error};
 return '分速：vx = v0·cosθ = '+bfFmt(r.vx,4)+' m/s（全程不变），vy = v0·sinθ = '+bfFmt(r.vy,4)+' m/s\n'
  +'飞行时间 t = (vy + √(vy² + 2gh)) ÷ g = '+bfFmt(r.t,4)+' s\n'
  +'射程 = vx·t = '+bfFmt(r.range,4)+' m\n'
  +'最大高度 = '+bfFmt(r.maxH,4)+' m（在 t = '+bfFmt(r.tApex,4)+' s 到达最高点）\n'
  +'落地速度 = '+bfFmt(r.vLand,4)+' m/s（竖直分量 '+bfFmt(r.vyLand,4)+' m/s 向下，与水平面夹角约 '+bfFmt(r.landAngle,2)+'°）\n'
  +'注：忽略空气阻力与风；有阻力时实际射程更短、落地角更陡。θ = 45° 只在 h = 0 且无阻力时射程最大，h > 0 时最佳角度小于 45°。';
},'抛体运动计算完成。');
/* B2 */
bfWire('circ',['bf-circ-r','bf-circ-v','bf-circ-m'],'bf-circ-run','bf-circ-copy','bf-circ-status','bf-circ-out',()=>{
 const r=bfCircular(bfG('bf-circ-r'),bfG('bf-circ-v'),bfG('bf-circ-m'));
 if(!r.ok)return{error:r.error};
 return '角速度 ω = v ÷ r = '+bfFmt(r.omega,4)+' rad/s\n'
  +'周期 T = 2πr ÷ v = '+bfFmt(r.period,4)+' s（频率 f = '+bfFmt(r.freq,4)+' Hz，约 '+bfFmt(r.rpm,2)+' 转/分钟）\n'
  +'向心加速度 a = v² ÷ r = '+bfFmt(r.a,4)+' m/s²（指向圆心）\n'
  +'向心力 F = m·a = '+bfFmt(r.F,4)+' N\n'
  +'注：这是匀速圆周运动；向心力是合力指向圆心的分量（可由拉力、摩擦力、重力分量等提供），不是额外多出的一种力。速度翻倍时向心加速度与向心力变为 4 倍。';
},'圆周运动计算完成。');
/* B3 */
bfWire('coll',['bf-coll-mode','bf-coll-m1','bf-coll-v1','bf-coll-m2','bf-coll-v2'],'bf-coll-run','bf-coll-copy','bf-coll-status','bf-coll-out',()=>{
 const r=bfCollision(bfG('bf-coll-mode'),bfG('bf-coll-m1'),bfG('bf-coll-v1'),bfG('bf-coll-m2'),bfG('bf-coll-v2'));
 if(!r.ok)return{error:r.error};
 return '碰撞类型：'+(r.mode==='elastic'?'弹性碰撞（动量与动能都守恒）':'完全非弹性碰撞（碰后粘在一起，只有动量守恒）')+'\n'
  +'碰后速度：v1′ = '+bfFmt(r.v1After,4)+' m/s，v2′ = '+bfFmt(r.v2After,4)+' m/s（负号表示与正方向相反）\n'
  +'动量核对：碰前 p = m1v1 + m2v2 = '+bfFmt(r.pBefore,4)+' kg·m/s，碰后 p′ = '+bfFmt(r.pAfter,4)+' kg·m/s（守恒）\n'
  +'动能：碰前 '+bfFmt(r.keBefore,4)+' J → 碰后 '+bfFmt(r.keAfter,4)+' J，变化 '+bfFmt(r.keDelta,4)+' J'
  +(r.mode==='inelastic'?'（损失约 '+bfFmt(r.keLossPercent,2)+'%，转为形变、热与声）':'（弹性碰撞动能不变）')+'\n'
  +'注：一维碰撞、忽略碰撞期间的外力冲量（如地面摩擦）；真实碰撞介于弹性与完全非弹性之间。';
},'碰撞计算完成。');
/* B4 */
bfWire('pow',['bf-pow-mode','bf-pow-f','bf-pow-s','bf-pow-theta','bf-pow-m','bf-pow-h','bf-pow-t','bf-pow-g'],'bf-pow-run','bf-pow-copy','bf-pow-status','bf-pow-out',()=>{
 const r=bfPower(bfG('bf-pow-mode'),bfG('bf-pow-f'),bfG('bf-pow-s'),bfG('bf-pow-theta'),bfG('bf-pow-m'),bfG('bf-pow-h'),bfG('bf-pow-t'),bfG('bf-pow-g'));
 if(!r.ok)return{error:r.error};
 if(r.mode==='force'){
  return '功 W = F·s·cosθ = '+bfFmt(r.F,4)+' N × '+bfFmt(r.s,4)+' m × cos'+bfFmt(r.theta,2)+'° = '+bfFmt(r.W,4)+' J\n'
   +(r.P===null?'平均功率：未填时间 t，只算功；填 t 后 P = W ÷ t。\n'
    :'平均功率 P = W ÷ t = '+bfFmt(r.W,4)+' J ÷ '+bfFmt(r.t,4)+' s = '+bfFmt(r.P,4)+' W\n')
   +'注：θ = 90° 时力与位移垂直、不做功；θ > 90° 做负功（如摩擦力）。这里只算这一个恒力的功，不含其他力。';}
 return '重力势能增量 ΔEp = m·g·h = '+bfFmt(r.m,4)+' kg × '+bfFmt(r.g,4)+' m/s² × '+bfFmt(r.h,4)+' m = '+bfFmt(r.deltaEp,4)+' J\n'
  +(r.P===null?'平均功率：未填时间 t，只算势能增量；填 t 后 P = ΔEp ÷ t。\n'
   :'平均功率（克服重力）P = ΔEp ÷ t = '+bfFmt(r.deltaEp,4)+' J ÷ '+bfFmt(r.t,4)+' s = '+bfFmt(r.P,4)+' W\n')
  +'注：只算克服重力那部分，不含摩擦、空气阻力与加速耗能；实际人体/电机输出功率通常明显更高。h 为负表示下降，ΔEp 为负。';
},'功与功率计算完成。');
/* B5 */
bfWire('spr',['bf-spr-k','bf-spr-m','bf-spr-a'],'bf-spr-run','bf-spr-copy','bf-spr-status','bf-spr-out',()=>{
 const r=bfSpring(bfG('bf-spr-k'),bfG('bf-spr-m'),bfG('bf-spr-a'));
 if(!r.ok)return{error:r.error};
 return '角频率 ω = √(k÷m) = '+bfFmt(r.omega,4)+' rad/s\n'
  +'周期 T = 2π√(m÷k) = '+bfFmt(r.period,4)+' s（频率 f = 1÷T = '+bfFmt(r.freq,4)+' Hz）\n'
  +'最大速度 vmax = A·ω = '+bfFmt(r.vmax,4)+' m/s（经过平衡位置时）\n'
  +'最大加速度 amax = A·ω² = '+bfFmt(r.amax,4)+' m/s²（在两端），弹簧最大弹力 = k·A = '+bfFmt(r.maxForce,4)+' N\n'
  +'总机械能 E = ½kA² = '+bfFmt(r.E,4)+' J（动能与弹性势能之间转化，总量不变）\n'
  +'注：忽略摩擦与弹簧自身质量；周期只由 m、k 决定，与振幅无关（简谐运动）。竖直悬挂时周期公式不变，只是平衡位置下移。';
},'弹簧振子计算完成。');
}
/* ===== 热学与物态：比热热量/线膨胀/理想气体/热传导/混合水温（2027-01-01 18点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 bf 面板结构。
   口径：Q=c·m·ΔT；ΔL=α·L0·ΔT；pV=nRT（R=8.314462618 J/(mol·K)，V 用 L 换算）；
   傅里叶导热 Φ=k·A·ΔT/d、R=d/k；混合按能量守恒（忽略容器吸热与相变）。
   预设 c/α/k 均为常见典型约值，随温度、成分、含水率等变化，精确计算请选自定义填实测值。
   与已有面板（电学/化学/音乐/时间/统计/健康/生活工程/数理生命/地理校验/
   校对排版/换算整理/数据专注/校验工具箱/跨端专注/取色体检/稳健留痕/
   效率批量/迁移协作/演示复盘/复现对照/交付体检/力学与运动）不重复。 */
const cgErr=error=>({ok:false,error});
function cgNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function cgFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const CG_R=8.314462618;
/* 预设典型约值：比热 c 单位 J/(kg·K) */
const CG_C={water:4186,ice:2100,aluminium:897,glass:840,iron:450,copper:385,air:1005};
/* 预设典型约值：线膨胀系数 α 单位 10^-6/K */
const CG_ALPHA={steel:12,aluminium:23,copper:17,glass:9,concrete:12,invar:1.5};
/* 预设典型约值：导热系数 k 单位 W/(m·K) */
const CG_K={copper:401,aluminium:237,steel:50,concrete:1.7,glass:1,wood:0.15,insulation:0.04,eps:0.035};
function cgPreset(table,material,customVal,label,unit,example){
 if(material==='custom'){
  const c=cgNum(customVal);
  if(!isFinite(c)||c<=0)
   return cgErr('自定义'+label+'无效：已选自定义，请填大于 0 的'+label+'（单位 '+unit+'，如 '+example+'）。');
  return{ok:true,value:c};}
 if(!Object.prototype.hasOwnProperty.call(table,material))
  return cgErr('物质预设无效：请从下拉里选一种物质，或选自定义后填'+label+'。');
 return{ok:true,value:table[material]};}
/* C1 比热热量：material 预设键或 custom（customC 单位 J/(kg·K)），m 质量 kg，dT 温差 K（负数表示降温放热） */
function cgSpecificHeat(material,customCVal,mVal,dTVal){
 const pc=cgPreset(CG_C,material,customCVal,'比热 c','J/(kg·K)','4186');
 if(!pc.ok)return pc;
 const c=pc.value,m=cgNum(mVal),dT=cgNum(dTVal);
 if(!isFinite(m)||m<=0)
  return cgErr('质量 m 无效：请填大于 0 的质量（单位 kg，如 1）。');
 if(!isFinite(dT))
  return cgErr('温差 ΔT 无效：请填数字（单位 K，与 °C 温差数值相同，如 10；降温填负数）。');
 const Q=c*m*dT;
 return{ok:true,material,c,m,dT,Q,QkJ:Q/1000,QkWh:Q/3600000};}
/* C2 线膨胀：material 预设键或 custom（customAlpha 单位 10^-6/K，如钢填 12），L0 原长 m，dT 温差 K */
function cgExpansion(material,customAlphaVal,l0Val,dTVal){
 const pa=cgPreset(CG_ALPHA,material,customAlphaVal,'线膨胀系数 α','10^-6/K','12');
 if(!pa.ok)return pa;
 const alphaMicro=pa.value;
 const L0=cgNum(l0Val),dT=cgNum(dTVal);
 if(!isFinite(L0)||L0<=0)
  return cgErr('原长 L0 无效：请填大于 0 的原长（单位 m，如 10）。');
 if(!isFinite(dT))
  return cgErr('温差 ΔT 无效：请填数字（单位 K，与 °C 温差数值相同，如 50；降温填负数，长度收缩）。');
 const alpha=alphaMicro*1e-6;
 const deltaL=alpha*L0*dT;
 return{ok:true,material,alphaMicro,alpha,L0,dT,deltaL,deltaLmm:deltaL*1000,newL:L0+deltaL};}
/* C3 理想气体：mode 求 p/V/n/T 之一，其余三量为输入（被求量输入框忽略）。
   p 单位 Pa，V 单位 L，n 单位 mol，T 按 tUnit（K 或 C）输入，°C 自动加 273.15 换算。 */
function cgIdealGas(mode,pVal,vVal,nVal,tVal,tUnit){
 if(mode!=='p'&&mode!=='V'&&mode!=='n'&&mode!=='T')
  return cgErr('求解模式无效：请从下拉里选求压强 p、体积 V、物质的量 n 或温度 T 之一。');
 let p=null,vL=null,n=null,TK=null;
 if(mode!=='p'){
  p=cgNum(pVal);
  if(!isFinite(p)||p<=0)
   return cgErr('压强 p 无效：请填大于 0 的压强（单位 Pa，如 101325 约为 1 个标准大气压）。');}
 if(mode!=='V'){
  vL=cgNum(vVal);
  if(!isFinite(vL)||vL<=0)
   return cgErr('体积 V 无效：请填大于 0 的体积（单位 L，如 22.414）。');}
 if(mode!=='n'){
  n=cgNum(nVal);
  if(!isFinite(n)||n<=0)
   return cgErr('物质的量 n 无效：请填大于 0 的物质的量（单位 mol，如 1）。');}
 if(mode!=='T'){
  if(tUnit!=='K'&&tUnit!=='C')
   return cgErr('温度单位无效：请从下拉里选 K（开尔文）或 °C（摄氏度）。');
  const t=cgNum(tVal);
  if(!isFinite(t))
   return cgErr('温度 T 无效：请填数字（如 273.15 K，或选 °C 后填 0）。');
  TK=tUnit==='C'?t+273.15:t;
  if(TK<=0)
   return cgErr('温度 T 无效：温度必须高于绝对零度（0 K = −273.15 °C），请检查数值与单位是否选对。');}
 if(mode==='p')p=n*CG_R*TK/(vL/1000);
 else if(mode==='V')vL=n*CG_R*TK/p*1000;
 else if(mode==='n')n=p*(vL/1000)/(CG_R*TK);
 else TK=p*(vL/1000)/(n*CG_R);
 return{ok:true,mode,p,pkPa:p/1000,vL,n,TK,TC:TK-273.15,
  molarVolumeL:vL/n,R:CG_R};}
/* C4 热传导（傅里叶）：material 预设键或 custom（customK 单位 W/(m·K)），A 面积 m²，dT 两侧温差 K，d 厚度 m */
function cgConduction(material,customKVal,aVal,dTVal,dVal){
 const pk=cgPreset(CG_K,material,customKVal,'导热系数 k','W/(m·K)','0.04');
 if(!pk.ok)return pk;
 const k=pk.value,A=cgNum(aVal),dT=cgNum(dTVal),d=cgNum(dVal);
 if(!isFinite(A)||A<=0)
  return cgErr('面积 A 无效：请填大于 0 的传热面积（单位 m²，如 10）。');
 if(!isFinite(dT))
  return cgErr('温差 ΔT 无效：请填数字（单位 K，与 °C 温差数值相同，如 20；负数表示热流反向）。');
 if(!isFinite(d)||d<=0)
  return cgErr('厚度 d 无效：请填大于 0 的厚度（单位 m，如 0.1 表示 10 cm；厚度为 0 时热流无穷大，不参与计算）。');
 const phi=k*A*dT/d;
 const rValue=d/k;
 return{ok:true,material,k,A,dT,d,phi,flux:phi/A,rValue,
  uValue:k/d,thermalResistance:d/(k*A)};}
/* C5 混合水温：两种液体各自 m(kg)、c(J/(kg·K))、T(°C)，能量守恒求平衡温度，忽略容器吸热与相变 */
function cgMix(m1Val,c1Val,t1Val,m2Val,c2Val,t2Val){
 const m1=cgNum(m1Val),c1=cgNum(c1Val),T1=cgNum(t1Val);
 const m2=cgNum(m2Val),c2=cgNum(c2Val),T2=cgNum(t2Val);
 if(!isFinite(m1)||m1<=0)
  return cgErr('液体一质量 m1 无效：请填大于 0 的质量（单位 kg，如 1）。');
 if(!isFinite(c1)||c1<=0)
  return cgErr('液体一比热 c1 无效：请填大于 0 的比热（单位 J/(kg·K)，水约 4186）。');
 if(!isFinite(T1)||T1<-273.15)
  return cgErr('液体一温度 T1 无效：请填不低于 −273.15 的温度（单位 °C，如 80）。');
 if(!isFinite(m2)||m2<=0)
  return cgErr('液体二质量 m2 无效：请填大于 0 的质量（单位 kg，如 1）。');
 if(!isFinite(c2)||c2<=0)
  return cgErr('液体二比热 c2 无效：请填大于 0 的比热（单位 J/(kg·K)，水约 4186）。');
 if(!isFinite(T2)||T2<-273.15)
  return cgErr('液体二温度 T2 无效：请填不低于 −273.15 的温度（单位 °C，如 20）。');
 const C1=m1*c1,C2=m2*c2;
 const Teq=(C1*T1+C2*T2)/(C1+C2);
 const Q1=C1*(Teq-T1),Q2=C2*(Teq-T2);
 return{ok:true,m1,c1,T1,m2,c2,T2,C1,C2,Teq,Q1,Q2,qSum:Q1+Q2};}
const __cg={cgSpecificHeat,cgExpansion,cgIdealGas,cgConduction,cgMix,cgFmt,CG_R,CG_C,CG_ALPHA,CG_K};
if(typeof window!=='undefined')window.__cg=__cg;
if(typeof module!=='undefined'&&module.exports)module.exports=__cg;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#cg-panel')){
function cgWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_cg_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 $('#'+runBtn).onclick=()=>{
  const r=compute();
  if(r&&typeof r==='object'&&r.error){$('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_cg_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';toast(okMsg);};
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const cgG=id=>$('#'+id).value;
/* C1 */
cgWire('heat',['cg-heat-material','cg-heat-custom','cg-heat-m','cg-heat-dt'],'cg-heat-run','cg-heat-copy','cg-heat-status','cg-heat-out',()=>{
 const r=cgSpecificHeat(cgG('cg-heat-material'),cgG('cg-heat-custom'),cgG('cg-heat-m'),cgG('cg-heat-dt'));
 if(!r.ok)return{error:r.error};
 return '热量 Q = c·m·ΔT = '+cgFmt(r.c,4)+' J/(kg·K) × '+cgFmt(r.m,4)+' kg × '+cgFmt(r.dT,4)+' K = '+cgFmt(r.Q,4)+' J\n'
  +'换算：'+cgFmt(r.QkJ,6)+' kJ，约 '+cgFmt(r.QkWh,8)+' kWh（1 kWh = 3600000 J）\n'
  +(r.Q<0?'注：Q 为负表示降温放热，放出热量大小为 '+cgFmt(-r.Q,4)+' J。\n':'')
  +'注：只算温度变化的显热，不含熔化、汽化等相变潜热；预设比热为典型约值，随温度变化，精确计算请选自定义。';
},'比热热量计算完成。');
/* C2 */
cgWire('exp',['cg-exp-material','cg-exp-custom','cg-exp-l0','cg-exp-dt'],'cg-exp-run','cg-exp-copy','cg-exp-status','cg-exp-out',()=>{
 const r=cgExpansion(cgG('cg-exp-material'),cgG('cg-exp-custom'),cgG('cg-exp-l0'),cgG('cg-exp-dt'));
 if(!r.ok)return{error:r.error};
 return '线膨胀系数 α = '+cgFmt(r.alphaMicro,4)+'×10^-6/K\n'
  +'长度变化 ΔL = α·L0·ΔT = '+cgFmt(r.deltaLmm,4)+' mm（'+cgFmt(r.deltaL,6)+' m）\n'
  +'新长度 L = L0 + ΔL = '+cgFmt(r.newL,6)+' m\n'
  +(r.deltaL<0?'注：ΔL 为负表示降温收缩。\n':'')
  +'注：α 为典型约值（钢约 12、铝约 23、铜约 17、普通玻璃约 9，单位 10^-6/K），随成分与温度变化；长构件留伸缩缝就是为了容纳这段 ΔL。';
},'线膨胀计算完成。');
/* C3 */
cgWire('gas',['cg-gas-mode','cg-gas-p','cg-gas-v','cg-gas-n','cg-gas-t','cg-gas-tunit'],'cg-gas-run','cg-gas-copy','cg-gas-status','cg-gas-out',()=>{
 const r=cgIdealGas(cgG('cg-gas-mode'),cgG('cg-gas-p'),cgG('cg-gas-v'),cgG('cg-gas-n'),cgG('cg-gas-t'),cgG('cg-gas-tunit'));
 if(!r.ok)return{error:r.error};
 const solved={p:'压强 p',V:'体积 V',n:'物质的量 n',T:'温度 T'}[r.mode];
 return '由 pV = nRT 求得'+solved+'（R = 8.314462618 J/(mol·K)）：\n'
  +'p = '+cgFmt(r.p,4)+' Pa（'+cgFmt(r.pkPa,4)+' kPa），V = '+cgFmt(r.vL,4)+' L，n = '+cgFmt(r.n,6)+' mol\n'
  +'T = '+cgFmt(r.TK,4)+' K（'+cgFmt(r.TC,4)+' °C；°C 输入已自动加 273.15 换算）\n'
  +'摩尔体积 Vm = V ÷ n = '+cgFmt(r.molarVolumeL,4)+' L/mol\n'
  +'注：理想气体近似，低压、高温（远离液化）时较准；高压或接近凝结时真实气体偏离明显。被求量的输入框会被忽略，改其余三量即可。';
},'理想气体计算完成。');
/* C4 */
cgWire('cond',['cg-cond-material','cg-cond-custom','cg-cond-a','cg-cond-dt','cg-cond-d'],'cg-cond-run','cg-cond-copy','cg-cond-status','cg-cond-out',()=>{
 const r=cgConduction(cgG('cg-cond-material'),cgG('cg-cond-custom'),cgG('cg-cond-a'),cgG('cg-cond-dt'),cgG('cg-cond-d'));
 if(!r.ok)return{error:r.error};
 return '热流 Φ = k·A·ΔT ÷ d = '+cgFmt(r.k,4)+' W/(m·K) × '+cgFmt(r.A,4)+' m² × '+cgFmt(r.dT,4)+' K ÷ '+cgFmt(r.d,4)+' m = '+cgFmt(r.phi,4)+' W\n'
  +'单位面积热流 q = Φ ÷ A = '+cgFmt(r.flux,4)+' W/m²\n'
  +'等效 R 值 = d ÷ k = '+cgFmt(r.rValue,4)+' m²·K/W（越大越保温；传热系数 U = k ÷ d = '+cgFmt(r.uValue,4)+' W/(m²·K)）\n'
  +'注：只算一维稳态导热，不含表面对流、辐射与热桥；k 为典型约值（铜约 401、铝约 237、玻璃约 1、保温棉约 0.04 W/(m·K)），受含水率与温度影响。';
},'热传导计算完成。');
/* C5 */
cgWire('mix',['cg-mix-m1','cg-mix-c1','cg-mix-t1','cg-mix-m2','cg-mix-c2','cg-mix-t2'],'cg-mix-run','cg-mix-copy','cg-mix-status','cg-mix-out',()=>{
 const r=cgMix(cgG('cg-mix-m1'),cgG('cg-mix-c1'),cgG('cg-mix-t1'),cgG('cg-mix-m2'),cgG('cg-mix-c2'),cgG('cg-mix-t2'));
 if(!r.ok)return{error:r.error};
 return '平衡温度 T_eq = (m1c1T1 + m2c2T2) ÷ (m1c1 + m2c2) = '+cgFmt(r.Teq,4)+' °C\n'
  +'液体一热量变化 Q1 = m1c1(T_eq − T1) = '+cgFmt(r.Q1,4)+' J（'+(r.Q1<0?'放热':r.Q1>0?'吸热':'无变化')+'）\n'
  +'液体二热量变化 Q2 = m2c2(T_eq − T2) = '+cgFmt(r.Q2,4)+' J（'+(r.Q2<0?'放热':r.Q2>0?'吸热':'无变化')+'）\n'
  +'守恒验算：Q1 + Q2 = '+cgFmt(r.qSum,6)+' J（应为 0）\n'
  +'注：忽略容器吸热、散热与相变（结冰/沸腾），比热按常数；实际混合温度会因容器与环境散热略偏向室温。';
},'混合水温计算完成。');
}
/* ===== 光学与波动：折射与全反射/薄透镜成像/双缝干涉/多普勒效应/光子能量与波长（2027-01-01 20点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 cg 面板结构；
   与 cg 不同处：输入变化即自动重算（input/change 监听，自动重算不弹 toast）。
   口径：斯涅尔 n1·sinθ1=n2·sinθ2（角从法线量），临界角 asin(n2/n1)（仅 n1>n2）；
   薄透镜 1/f=1/do+1/di、m=−di/do（凸 f 正、凹 f 负，do=f 时像在无穷远专门提示）；
   双缝 Δy=λL/d（小角度近似，另给精确位置 L·tan(asin(mλ/d)) 对照）；
   多普勒：声 f′=f(v+vo)/(v−vs)，光相对论纵向 f′=f√((1+β)/(1−β))、
   β=(βs+βo)/(1+βsβo)（vs 朝观察者接近为正，vo 朝源接近为正）；
   光子 E=hc/λ，hc≈1239.84 eV·nm，双向换算，附可见光/紫外/红外波段判断。
   与已有面板（电学/化学/音乐/时间/统计/健康/生活工程/数理生命/地理校验/
   校对排版/换算整理/数据专注/校验工具箱/跨端专注/取色体检/稳健留痕/
   效率批量/迁移协作/演示复盘/复现对照/交付体检/力学与运动/热学与物态）不重复；
   光学此前仅空间版有、GitHub 未有，本轮补齐收敛。 */
const dhErr=error=>({ok:false,error});
function dhNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function dhFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const DH_C=299792458;          /* 真空光速 m/s（精确值） */
const DH_HC_EV_NM=1239.84;     /* hc 约值，单位 eV·nm */
const DH_EV_J=1.602176634e-19; /* 1 eV 的焦耳数（精确值） */
/* D1 折射与全反射：n1 入射侧折射率，n2 折射侧折射率，theta1Deg 入射角（°，从法线量，0–90） */
function dhRefraction(n1Val,n2Val,theta1Val){
 const n1=dhNum(n1Val),n2=dhNum(n2Val),theta1=dhNum(theta1Val);
 if(!isFinite(n1)||n1<=0)
  return dhErr('入射侧折射率 n1 无效：请填大于 0 的折射率（真空为 1，玻璃约 1.5，水约 1.33）。');
 if(!isFinite(n2)||n2<=0)
  return dhErr('折射侧折射率 n2 无效：请填大于 0 的折射率（真空为 1，玻璃约 1.5，水约 1.33）。');
 if(!isFinite(theta1)||theta1<0||theta1>90)
  return dhErr('入射角 θ1 无效：请填 0 到 90 之间的角度（单位 °，从法线量起，0 为正入射、90 为掠入射）。');
 const sinTheta2=n1*Math.sin(theta1*Math.PI/180)/n2;
 const criticalDeg=n1>n2?Math.asin(n2/n1)*180/Math.PI:null;
 /* 容差：sinTheta2 略超 1 且在临界角容差内视为临界（折射角 90°），明显超过才是全反射 */
 const totalInternalReflection=sinTheta2>1+1e-12;
 const theta2Deg=totalInternalReflection?null:Math.asin(Math.min(1,sinTheta2))*180/Math.PI;
 return{ok:true,n1,n2,theta1Deg:theta1,sinTheta2,theta2Deg,criticalDeg,
  totalInternalReflection,
  speed1:DH_C/n1,speed2:DH_C/n2};}
/* D2 薄透镜成像：f 焦距 cm（凸正凹负），do 物距 cm（正数，实物）；do=f 时像在无穷远，不除零 */
function dhLens(fVal,doVal){
 const f=dhNum(fVal),doDist=dhNum(doVal);
 if(!isFinite(f)||f===0)
  return dhErr('焦距 f 无效：请填非零焦距（单位 cm，凸透镜填正数、凹透镜填负数，如 10 或 −10；f = 0 不是透镜）。');
 if(!isFinite(doDist)||doDist<=0)
  return dhErr('物距 do 无效：请填大于 0 的物距（单位 cm，如 30；本项只算实物成像，虚物不在范围内）。');
 if(doDist===f)
  return{ok:true,f,do:doDist,atInfinity:true,di:null,m:null,
   imageType:'像在无穷远',orientation:null,size:null};
 const di=f*doDist/(doDist-f);
 const m=-di/doDist;
 return{ok:true,f,do:doDist,atInfinity:false,di,m,
  imageType:di>0?'实像':'虚像',
  orientation:m<0?'倒立':'正立',
  size:Math.abs(m)>1?'放大':Math.abs(m)<1?'缩小':'等大'};}
/* D3 双缝干涉：lambdaNm 波长 nm，dMm 缝距 mm，lM 屏距 m，order 级次 m（非负整数） */
function dhDoubleSlit(lambdaVal,dVal,lVal,orderVal){
 const lambdaNm=dhNum(lambdaVal),dMm=dhNum(dVal),L=dhNum(lVal),order=dhNum(orderVal);
 if(!isFinite(lambdaNm)||lambdaNm<=0)
  return dhErr('波长 λ 无效：请填大于 0 的波长（单位 nm，如绿光 550、红光约 650）。');
 if(!isFinite(dMm)||dMm<=0)
  return dhErr('缝距 d 无效：请填大于 0 的双缝间距（单位 mm，如 0.25）。');
 if(!isFinite(L)||L<=0)
  return dhErr('屏距 L 无效：请填大于 0 的双缝到屏距离（单位 m，如 1）。');
 if(!isFinite(order)||order<0||Math.floor(order)!==order)
  return dhErr('级次 m 无效：请填非负整数级次（0 为中央亮纹，1 为第一亮纹，如 1）。');
 const lambdaM=lambdaNm*1e-9,dM=dMm*1e-3;
 const deltaYM=lambdaM*L/dM;
 const maxOrder=Math.floor(dM/lambdaM);
 if(order>maxOrder)
  return dhErr('第 '+order+' 级亮纹不存在：亮纹条件 mλ÷d 不超过 1，本组参数最高只有第 '+maxOrder+' 级（λ = '+dhFmt(lambdaNm,4)+' nm、d = '+dhFmt(dMm,4)+' mm），请减小级次或缝距、或换更短波长。');
 const sinTheta=order*lambdaM/dM;
 const exactYM=sinTheta>=1?null:L*Math.tan(Math.asin(sinTheta));
 return{ok:true,lambdaNm,dMm,L,order,
  deltaYMm:deltaYM*1000,deltaYM,
  firstBrightMm:deltaYM*1000,
  yApproxMm:order*deltaYM*1000,
  yExactMm:exactYM===null?null:exactYM*1000,
  maxOrder};}
/* D4 多普勒效应：mode sound（经典式，vVal 声速 m/s）/ light（相对论纵向，v 忽略取 c）；
   fVal 源频 Hz，vsVal 源速 m/s（朝观察者接近为正、远离为负），
   voVal 观察者速 m/s（朝源接近为正、远离为负） */
function dhDoppler(mode,vVal,fVal,vsVal,voVal){
 if(mode!=='sound'&&mode!=='light')
  return dhErr('波的类型无效：请从下拉里选声波（经典式）或光（相对论纵向）。');
 const f=dhNum(fVal),vs=dhNum(vsVal),vo=dhNum(voVal);
 if(!isFinite(f)||f<=0)
  return dhErr('源频 f 无效：请填大于 0 的源频率（单位 Hz，如 1000）。');
 if(!isFinite(vs))
  return dhErr('源速 vs 无效：请填数字（单位 m/s，朝观察者接近填正数、远离填负数，如 34）。');
 if(!isFinite(vo))
  return dhErr('观察者速 vo 无效：请填数字（单位 m/s，朝源接近填正数、远离填负数，静止填 0）。');
 if(mode==='sound'){
  const v=dhNum(vVal);
  if(!isFinite(v)||v<=0)
   return dhErr('声速 v 无效：请填大于 0 的声速（单位 m/s，空气中约 340，水中约 1480）。');
  if(v-vs<=0)
   return dhErr('源速 vs 无效：声源以不低于声速（v = '+dhFmt(v,4)+' m/s）朝观察者接近时形成激波，经典多普勒式分母 v−vs 不为正、不能这样算；请把接近速度填到小于声速。');
  if(v+vo<=0)
   return dhErr('观察者速 vo 无效：观察者以不低于声速（v = '+dhFmt(v,4)+' m/s）远离声源时声波追不上，经典式分子 v+vo 不为正；请把远离速度的绝对值填到小于声速。');
  const observed=f*(v+vo)/(v-vs);
  return{ok:true,mode,v,f,vs,vo,observed,ratio:observed/f,shift:observed-f,beta:null};}
 /* 光：相对论纵向多普勒，相对接近速度按速度合成 */
 if(Math.abs(vs)>=DH_C)
  return dhErr('源速 vs 无效：光源速度必须小于光速 c = 299792458 m/s（超光速不存在），请检查数值与单位（本框单位 m/s，如 0.6c 约填 179875475）。');
 if(Math.abs(vo)>=DH_C)
  return dhErr('观察者速 vo 无效：观察者速度必须小于光速 c = 299792458 m/s（超光速不存在），请检查数值与单位（本框单位 m/s）。');
 const betaS=vs/DH_C,betaO=vo/DH_C;
 const beta=(betaS+betaO)/(1+betaS*betaO);
 const observed=f*Math.sqrt((1+beta)/(1-beta));
 return{ok:true,mode,v:DH_C,f,vs,vo,observed,ratio:observed/f,shift:observed-f,beta};}
/* 波段判断（常用近似）：返回 {band, color}，color 仅可见光有 */
function dhBand(lambdaNm){
 if(lambdaNm<10)return{band:'X 射线/伽马射线区（波长小于 10 nm，已远短于紫外）',color:null};
 if(lambdaNm<380)return{band:'紫外',color:null};
 if(lambdaNm<=750){
  const color=lambdaNm<450?'紫光':lambdaNm<495?'蓝光':lambdaNm<570?'绿光':
   lambdaNm<590?'黄光':lambdaNm<620?'橙光':'红光';
  return{band:'可见光',color};}
 if(lambdaNm<=1e6)return{band:'红外',color:null};
 return{band:'微波/无线电区（波长大于 1 mm，已远长于红外）',color:null};}
/* D5 光子能量与波长：mode lambda（value 为 λ，nm）/ energy（value 为 E，eV），E=hc/λ 双向 */
function dhPhoton(mode,valueVal){
 if(mode!=='lambda'&&mode!=='energy')
  return dhErr('换算方向无效：请从下拉里选由波长算能量，或由能量算波长。');
 const value=dhNum(valueVal);
 if(mode==='lambda'&&(!isFinite(value)||value<=0))
  return dhErr('波长 λ 无效：请填大于 0 的波长（单位 nm，如 550；紫外小于 380、可见光 380–750、红外大于 750）。');
 if(mode==='energy'&&(!isFinite(value)||value<=0))
  return dhErr('能量 E 无效：请填大于 0 的光子能量（单位 eV，如可见光约 1.65–3.26 eV）。');
 const lambdaNm=mode==='lambda'?value:DH_HC_EV_NM/value;
 const energyEv=mode==='lambda'?DH_HC_EV_NM/value:value;
 const band=dhBand(lambdaNm);
 return{ok:true,mode,lambdaNm,energyEv,
  energyJ:energyEv*DH_EV_J,
  frequencyHz:DH_C/(lambdaNm*1e-9),
  band:band.band,color:band.color};}
const __dh={dhRefraction,dhLens,dhDoubleSlit,dhDoppler,dhPhoton,dhBand,dhFmt,DH_C,DH_HC_EV_NM,DH_EV_J};
if(typeof window!=='undefined')window.__dh=__dh;
if(typeof module!=='undefined'&&module.exports)module.exports=__dh;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#dh-panel')){
function dhWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_dh_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_dh_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const dhG=id=>$('#'+id).value;
/* D1 */
dhWire('ref',['dh-ref-n1','dh-ref-n2','dh-ref-theta'],'dh-ref-run','dh-ref-copy','dh-ref-status','dh-ref-out',()=>{
 const r=dhRefraction(dhG('dh-ref-n1'),dhG('dh-ref-n2'),dhG('dh-ref-theta'));
 if(!r.ok)return{error:r.error};
 return '斯涅尔定律 n1·sinθ1 = n2·sinθ2：'+dhFmt(r.n1,4)+' × sin('+dhFmt(r.theta1Deg,4)+'°) = '+dhFmt(r.n2,4)+' × sinθ2，sinθ2 = '+dhFmt(r.sinTheta2,6)+'\n'
  +(r.totalInternalReflection
   ?'结论：发生全反射——入射角 '+dhFmt(r.theta1Deg,4)+'° 大于临界角 '+dhFmt(r.criticalDeg,4)+'°，没有折射光线，光全部反射回入射侧。\n'
   :'折射角 θ2 = '+dhFmt(r.theta2Deg,4)+'°（从法线量起）\n')
  +(r.criticalDeg===null
   ?'临界角：无（n1 不大于 n2，光疏到光密不会全反射）\n'
   :'临界角 θc = asin(n2÷n1) = asin('+dhFmt(r.n2/r.n1,6)+') = '+dhFmt(r.criticalDeg,4)+'°，入射角超过它即全反射\n')
  +'注：角度均从法线量起；介质中光速 c÷n 分别约 '+dhFmt(r.speed1/1e8,4)+'×10^8 m/s 与 '+dhFmt(r.speed2/1e8,4)+'×10^8 m/s。';
},'折射计算完成。');
/* D2 */
dhWire('lens',['dh-lens-f','dh-lens-do'],'dh-lens-run','dh-lens-copy','dh-lens-status','dh-lens-out',()=>{
 const r=dhLens(dhG('dh-lens-f'),dhG('dh-lens-do'));
 if(!r.ok)return{error:r.error};
 if(r.atInfinity)
  return '物距 do = '+dhFmt(r.do,4)+' cm 恰等于焦距 f = '+dhFmt(r.f,4)+' cm：物在焦点上，出射光为平行光，像在无穷远（不是算错，也没有有限像距与放大率）。\n'
   +'把 do 稍改大或改小（离开焦点）即可得到有限像距。';
 return '薄透镜公式 1÷f = 1÷do + 1÷di（f = '+dhFmt(r.f,4)+' cm，do = '+dhFmt(r.do,4)+' cm）\n'
  +'像距 di = '+dhFmt(r.di,4)+' cm（'+(r.di>0?'正值：实像，在透镜异侧，可用光屏承接':'负值：虚像，在透镜同侧，只能透过透镜看')+'）\n'
  +'放大率 m = −di÷do = '+dhFmt(r.m,4)+'（'+r.orientation+'、'+r.size+'，像高为物高的 '+dhFmt(Math.abs(r.m),4)+' 倍）\n'
  +'结论：'+r.orientation+r.size+r.imageType+'。注：符号约定凸透镜 f 为正、凹透镜 f 为负；薄透镜近似，忽略像差与透镜厚度。';
},'薄透镜成像计算完成。');
/* D3 */
dhWire('slit',['dh-slit-lambda','dh-slit-d','dh-slit-l','dh-slit-order'],'dh-slit-run','dh-slit-copy','dh-slit-status','dh-slit-out',()=>{
 const r=dhDoubleSlit(dhG('dh-slit-lambda'),dhG('dh-slit-d'),dhG('dh-slit-l'),dhG('dh-slit-order'));
 if(!r.ok)return{error:r.error};
 return '条纹间距 Δy = λL÷d = '+dhFmt(r.lambdaNm,4)+' nm × '+dhFmt(r.L,4)+' m ÷ '+dhFmt(r.dMm,4)+' mm = '+dhFmt(r.deltaYMm,4)+' mm\n'
  +'第一亮纹（m = 1）位置约 '+dhFmt(r.firstBrightMm,4)+' mm（中央亮纹两侧各一条）\n'
  +'第 '+r.order+' 级亮纹：小角度近似 y ≈ m·Δy = '+dhFmt(r.yApproxMm,4)+' mm'
  +(r.yExactMm===null?'，精确式在 90° 方向、无有限屏上位置（mλ÷d = 1）':'，精确位置 L·tan(asin(mλ÷d)) = '+dhFmt(r.yExactMm,4)+' mm')+'\n'
  +'最高可达级次 m_max = '+r.maxOrder+'（由 mλ÷d 不超过 1 决定）\n'
  +'注：Δy 为小角度近似，级次越高、偏角越大时与精确位置差越大；未含单缝衍射包络（缝宽会让高级别亮纹变暗乃至缺级）。';
},'双缝干涉计算完成。');
/* D4 */
dhWire('dop',['dh-dop-mode','dh-dop-v','dh-dop-f','dh-dop-vs','dh-dop-vo'],'dh-dop-run','dh-dop-copy','dh-dop-status','dh-dop-out',()=>{
 const r=dhDoppler(dhG('dh-dop-mode'),dhG('dh-dop-v'),dhG('dh-dop-f'),dhG('dh-dop-vs'),dhG('dh-dop-vo'));
 if(!r.ok)return{error:r.error};
 const head=r.mode==='sound'
  ?'声波经典式 f′ = f·(v+vo)÷(v−vs) = '+dhFmt(r.f,4)+' × ('+dhFmt(r.v,4)+' + '+dhFmt(r.vo,4)+') ÷ ('+dhFmt(r.v,4)+' − '+dhFmt(r.vs,4)+')\n'
  :'光相对论纵向多普勒 f′ = f·√((1+β)÷(1−β))，相对接近 β = '+dhFmt(r.beta,8)+'（βs、βo 按相对论速度合成，c = 299792458 m/s）\n';
 return head
  +'观察频率 f′ = '+dhFmt(r.observed,4)+' Hz（源频 '+dhFmt(r.f,4)+' Hz，频移 '+(r.shift>=0?'+':'')+dhFmt(r.shift,4)+' Hz，变为原来的 '+dhFmt(r.ratio,6)+' 倍）\n'
  +'注：符号约定 vs 朝观察者接近为正、vo 朝源接近为正，远离填负数；'
  +(r.mode==='sound'?'声速随介质与温度变化（空气约 340 m/s），源速接近声速时经典式失效并形成激波。':'光无介质，纵向多普勒只取决于相对速度；低速时近似 f′ ≈ f(1+β)。');
},'多普勒计算完成。');
/* D5 */
dhWire('ph',['dh-ph-mode','dh-ph-value'],'dh-ph-run','dh-ph-copy','dh-ph-status','dh-ph-out',()=>{
 const r=dhPhoton(dhG('dh-ph-mode'),dhG('dh-ph-value'));
 if(!r.ok)return{error:r.error};
 return '光子能量 E = hc÷λ（hc ≈ 1239.84 eV·nm）：λ = '+dhFmt(r.lambdaNm,4)+' nm，E = '+dhFmt(r.energyEv,4)+' eV\n'
  +'换算：E = '+r.energyJ.toExponential(4)+' J，频率 ν = c÷λ = '+r.frequencyHz.toExponential(4)+' Hz\n'
  +'波段：'+r.band+(r.color?'（'+r.color+'）':'')+'\n'
  +'注：波段为常用近似划分（紫外小于 380 nm、可见光 380–750 nm、红外大于 750 nm），颜色约分因人而异；能量与波长成反比，波长越短能量越高。';
},'光子能量计算完成。');
}
/* ===== 天文与辐射：开普勒第三定律/逃逸速度与圆轨道速度/维恩位移与斯特藩-玻尔兹曼/
   距离模数与星等/光行时与红移近似（2027-01-01 22点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 dh 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：开普勒 P(年)=a(AU)^1.5（绕太阳、忽略行星自身质量），圆轨道速度
   v=29.78÷√a km/s（地球轨道速度约值）；逃逸 v_esc=√(2GM÷R)、圆轨道
   v_circ=√(GM÷R)，G=6.67430×10^-11 SI，预设地球/月球/火星或手填 M、R；
   维恩 λ_max=2.898×10^-3÷T（m），斯特藩-玻尔兹曼 F=σT^4，
   σ=5.670374419×10^-8 W·m^-2·K^-4（表面辐射通量，非总光度）；
   距离模数 m−M=5·log10(d÷10pc)，d 单位 pc，1 pc=3.26156 ly；
   光行时=距离（ly 数值即年数，pc 先换算），红移近似 z≈v÷c（仅 v 远小于 c），
   相对论式 z=√((1+β)÷(1−β))−1，β=v÷c，c=299792.458 km/s，
   v≥0.1c 时明确提示近似不可靠并以相对论式为准。
   与已有面板（光学/热学/力学/电学/化学/音乐声学/时间历法/统计概率/健康运动/
   生活工程/数理生命/地理校验/校对排版/换算整理/数据专注/校验工具箱/跨端专注/
   取色体检/稳健留痕/效率批量/迁移协作/演示复盘/复现对照/交付体检/我的方案）
   不重复：天文此前仅时间历法面板提及儒略日，无轨道/星等/辐射计算。 */
const eiErr=error=>({ok:false,error});
function eiNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function eiFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const EI_G=6.67430e-11;        /* 万有引力常数 SI（CODATA 约值） */
const EI_SIGMA=5.670374419e-8; /* 斯特藩-玻尔兹曼常数 W·m^-2·K^-4 */
const EI_WIEN=2.898e-3;        /* 维恩位移常数 m·K（约值） */
const EI_C_KMS=299792.458;     /* 真空光速 km/s（精确值） */
const EI_PC_LY=3.26156;        /* 1 pc 的光年数（约值） */
const EI_EARTH_V=29.78;        /* 地球圆轨道速度约值 km/s */
const EI_PRESETS={
 earth:{label:'地球',massKg:5.972e24,radiusKm:6371},
 moon:{label:'月球',massKg:7.342e22,radiusKm:1737.4},
 mars:{label:'火星',massKg:6.4171e23,radiusKm:3389.5}};
/* E1 开普勒第三定律：mode a（value 为半长轴 a，AU）/ period（value 为周期 P，年） */
function eiKepler(mode,valueVal){
 if(mode!=='a'&&mode!=='period')
  return eiErr('换算方向无效：请从下拉里选由半长轴算周期，或由周期反算半长轴。');
 const value=eiNum(valueVal);
 if(mode==='a'&&(!isFinite(value)||value<=0))
  return eiErr('半长轴 a 无效：请填大于 0 的半长轴（单位 AU，1 AU 为日地平均距离；地球约 1、木星约 5.2）。');
 if(mode==='period'&&(!isFinite(value)||value<=0))
  return eiErr('周期 P 无效：请填大于 0 的公转周期（单位年；地球 1、木星约 11.86）。');
 const aAu=mode==='a'?value:Math.pow(value,2/3);
 const periodYears=mode==='a'?Math.pow(value,1.5):value;
 return{ok:true,mode,aAu,periodYears,
  orbitalSpeedKms:EI_EARTH_V/Math.sqrt(aAu)};}
/* E2 逃逸速度与圆轨道速度：preset earth/moon/mars/custom；
   custom 时用 massVal（kg）与 radiusVal（km），预设时忽略手填值并回填预设值 */
function eiEscape(preset,massVal,radiusVal){
 if(preset!=='earth'&&preset!=='moon'&&preset!=='mars'&&preset!=='custom')
  return eiErr('天体预设无效：请从下拉里选地球、月球、火星或自定义手填。');
 let massKg,radiusKm,label;
 if(preset==='custom'){
  massKg=eiNum(massVal);radiusKm=eiNum(radiusVal);label='自定义天体';
  if(!isFinite(massKg)||massKg<=0)
   return eiErr('质量 M 无效：请填大于 0 的质量（单位 kg，可用科学计数法，如地球 5.972e24）。');
  if(!isFinite(radiusKm)||radiusKm<=0)
   return eiErr('半径 R 无效：请填大于 0 的半径（单位 km，如地球 6371；注意不是米）。');
 }else{
  massKg=EI_PRESETS[preset].massKg;
  radiusKm=EI_PRESETS[preset].radiusKm;
  label=EI_PRESETS[preset].label;}
 const radiusM=radiusKm*1000;
 const vCircKms=Math.sqrt(EI_G*massKg/radiusM)/1000;
 const vEscKms=Math.sqrt(2*EI_G*massKg/radiusM)/1000;
 return{ok:true,preset,label,massKg,radiusKm,vCircKms,vEscKms,
  surfaceGravity:EI_G*massKg/(radiusM*radiusM)};}
/* E3 维恩位移 + 斯特藩-玻尔兹曼：tempVal 表面温度 T（K），须大于 0 */
function eiWien(tempVal){
 const tempK=eiNum(tempVal);
 if(!isFinite(tempK)||tempK<=0)
  return eiErr('温度 T 无效：请填大于 0 的绝对温度（单位 K，如太阳表面约 5778、室温约 300；摄氏度要先加 273.15）。');
 const lambdaMaxM=EI_WIEN/tempK;
 return{ok:true,tempK,
  lambdaMaxM,lambdaMaxNm:lambdaMaxM*1e9,lambdaMaxUm:lambdaMaxM*1e6,
  fluxWm2:EI_SIGMA*Math.pow(tempK,4)};}
/* E4 距离模数与星等：mode dist（m+M→距离）/ abs（m+距离→M）/ app（M+距离→m）；
   mVal 视星等，absVal 绝对星等，distVal 距离（pc），星等可为负数 */
function eiMagnitude(mode,mVal,absVal,distVal){
 if(mode!=='dist'&&mode!=='abs'&&mode!=='app')
  return eiErr('求解目标无效：请从下拉里选求距离、求绝对星等或求视星等。');
 const m=eiNum(mVal),absMag=eiNum(absVal),distPc=eiNum(distVal);
 if(mode!=='app'&&!isFinite(m))
  return eiErr('视星等 m 无效：请填数字（星等越小越亮，可为负数，如织女星约 0.03、天狼星约 −1.46）。');
 if(mode!=='abs'&&!isFinite(absMag))
  return eiErr('绝对星等 M 无效：请填数字（恒星放在 10 pc 处的视星等，可为负数，如织女星约 0.58）。');
 if(mode!=='dist'&&(!isFinite(distPc)||distPc<=0))
  return eiErr('距离 d 无效：请填大于 0 的距离（单位 pc，如织女星约 7.76；1 pc 约 3.26156 光年）。');
 let outM,outAbs,outDistPc;
 if(mode==='dist'){
  outM=m;outAbs=absMag;
  outDistPc=Math.pow(10,(m-absMag+5)/5);
 }else if(mode==='abs'){
  outM=m;outDistPc=distPc;
  outAbs=m-5*Math.log10(distPc)+5;
 }else{
  outAbs=absMag;outDistPc=distPc;
  outM=absMag+5*Math.log10(distPc)-5;}
 return{ok:true,mode,m:outM,absMag:outAbs,distPc:outDistPc,
  distLy:outDistPc*EI_PC_LY,modulus:outM-outAbs};}
/* E5 光行时与红移近似：distVal 距离数值，unit ly/pc；
   velocityVal 退行速度 v（km/s，正为远离、负为接近，绝对值须小于 c） */
function eiLight(distVal,unit,velocityVal){
 if(unit!=='ly'&&unit!=='pc')
  return eiErr('距离单位无效：请从下拉里选光年或秒差距（pc）。');
 const dist=eiNum(distVal),v=eiNum(velocityVal);
 if(!isFinite(dist)||dist<0)
  return eiErr('距离无效：请填不小于 0 的距离（如比邻星 4.2465 光年；注意选对单位，光年与 pc 差约 3.26 倍）。');
 if(!isFinite(v))
  return eiErr('退行速度 v 无效：请填数字（单位 km/s，远离填正数、接近填负数，如 30000）。');
 if(Math.abs(v)>=EI_C_KMS)
  return eiErr('退行速度 v 无效：速度绝对值必须小于光速 c = 299792.458 km/s，请检查数值与单位（本框单位 km/s，不是 m/s）。');
 const distLy=unit==='ly'?dist:dist*EI_PC_LY;
 const beta=v/EI_C_KMS;
 return{ok:true,dist,unit,distLy,distPc:distLy/EI_PC_LY,
  lightYears:distLy,velocityKms:v,beta,
  zApprox:beta,
  zRelativistic:Math.sqrt((1+beta)/(1-beta))-1,
  approxUnreliable:Math.abs(beta)>=0.1};}
const __ei={eiKepler,eiEscape,eiWien,eiMagnitude,eiLight,eiFmt,
 EI_G,EI_SIGMA,EI_WIEN,EI_C_KMS,EI_PC_LY,EI_EARTH_V,EI_PRESETS};
if(typeof window!=='undefined')window.__ei=__ei;
if(typeof module!=='undefined'&&module.exports)module.exports=__ei;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#ei-panel')){
function eiWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_ei_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_ei_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const eiG=id=>$('#'+id).value;
/* E1 */
eiWire('kepler',['ei-kepler-mode','ei-kepler-value'],'ei-kepler-run','ei-kepler-copy','ei-kepler-status','ei-kepler-out',()=>{
 const r=eiKepler(eiG('ei-kepler-mode'),eiG('ei-kepler-value'));
 if(!r.ok)return{error:r.error};
 return '开普勒第三定律 P² = a³（P 单位年，a 单位 AU，绕太阳）：半长轴 a = '+eiFmt(r.aAu,4)+' AU，公转周期 P = a^1.5 = '+eiFmt(r.periodYears,4)+' 年\n'
  +'圆轨道速度约 v = 29.78÷√a = '+eiFmt(r.orbitalSpeedKms,4)+' km/s（以地球 29.78 km/s 为基准按 1÷√a 缩放）\n'
  +'注：此式忽略行星自身质量与轨道偏心率，a 为椭圆轨道半长轴；绕其他恒星时 P² = a³÷(M÷M太阳)，不能直接套用。';
},'开普勒计算完成。');
/* E2：手填 M/R 前先把预设切到自定义（监听先于 eiWire 注册，先执行），
   避免预设值把手填覆盖回去；选预设时把预设 M/R 回填进输入框便于查看修改 */
['ei-escape-mass','ei-escape-radius'].forEach(id=>{
 const el=$('#'+id);
 if(el)el.addEventListener('input',()=>{const s=$('#ei-escape-preset');if(s)s.value='custom';});});
eiWire('escape',['ei-escape-preset','ei-escape-mass','ei-escape-radius'],'ei-escape-run','ei-escape-copy','ei-escape-status','ei-escape-out',()=>{
 const r=eiEscape(eiG('ei-escape-preset'),eiG('ei-escape-mass'),eiG('ei-escape-radius'));
 if(!r.ok)return{error:r.error};
 if(r.preset!=='custom'){
  $('#ei-escape-mass').value=String(r.massKg);
  $('#ei-escape-radius').value=String(r.radiusKm);}
 return r.label+'：质量 M = '+r.massKg.toExponential(4)+' kg，半径 R = '+eiFmt(r.radiusKm,4)+' km\n'
  +'逃逸速度 v_esc = √(2GM÷R) = '+eiFmt(r.vEscKms,4)+' km/s（从表面出发、不再回来所需的最小初速，忽略大气与自转）\n'
  +'贴地圆轨道速度 v_circ = √(GM÷R) = '+eiFmt(r.vCircKms,4)+' km/s（恰为逃逸速度的 1÷√2）\n'
  +'表面重力加速度 g = GM÷R² = '+eiFmt(r.surfaceGravity,4)+' m/s²\n'
  +'注：G = 6.67430×10^-11 SI；真实发射还要克服大气阻力、并可借自转与高空发射省速。改 M 或 R 会自动切到自定义。';
},'逃逸速度计算完成。');
/* E3 */
eiWire('wien',['ei-wien-temp'],'ei-wien-run','ei-wien-copy','ei-wien-status','ei-wien-out',()=>{
 const r=eiWien(eiG('ei-wien-temp'));
 if(!r.ok)return{error:r.error};
 return '温度 T = '+eiFmt(r.tempK,4)+' K\n'
  +'维恩位移 λ_max = 2.898×10^-3÷T = '+eiFmt(r.lambdaMaxNm,4)+' nm（'+eiFmt(r.lambdaMaxUm,4)+' μm，辐射最强的波长）\n'
  +'斯特藩-玻尔兹曼表面辐射通量 F = σT⁴ = '+r.fluxWm2.toExponential(4)+' W/m²（每平方米表面辐射出的功率，σ = 5.670374419×10^-8）\n'
  +'注：按理想黑体计算；F 是单位面积通量，总光度还要乘表面积 4πR²。温度翻倍时 λ_max 减半、F 变为 16 倍。';
},'维恩与辐射计算完成。');
/* E4 */
eiWire('mag',['ei-mag-mode','ei-mag-m','ei-mag-abs','ei-mag-dist'],'ei-mag-run','ei-mag-copy','ei-mag-status','ei-mag-out',()=>{
 const r=eiMagnitude(eiG('ei-mag-mode'),eiG('ei-mag-m'),eiG('ei-mag-abs'),eiG('ei-mag-dist'));
 if(!r.ok)return{error:r.error};
 return '距离模数 m−M = '+eiFmt(r.m,4)+' − ('+eiFmt(r.absMag,4)+') = '+eiFmt(r.modulus,4)+'（公式 m−M = 5·log10(d÷10pc)）\n'
  +'距离 d = '+eiFmt(r.distPc,4)+' pc = '+eiFmt(r.distLy,4)+' 光年（1 pc = 3.26156 光年）\n'
  +'视星等 m = '+eiFmt(r.m,4)+'，绝对星等 M = '+eiFmt(r.absMag,4)+'（放在 10 pc 处时的视星等；星等越小越亮，每差 5 等亮度差 100 倍）\n'
  +'注：未计星际消光（尘埃会让星看起来更暗、推出的距离偏大）；d = 10 pc 时 m 恰等于 M。';
},'星等与距离计算完成。');
/* E5 */
eiWire('light',['ei-light-dist','ei-light-unit','ei-light-velocity'],'ei-light-run','ei-light-copy','ei-light-status','ei-light-out',()=>{
 const r=eiLight(eiG('ei-light-dist'),eiG('ei-light-unit'),eiG('ei-light-velocity'));
 if(!r.ok)return{error:r.error};
 return '距离 = '+eiFmt(r.distLy,4)+' 光年（'+eiFmt(r.distPc,4)+' pc），光行时 = '+eiFmt(r.lightYears,4)+' 年（我们看到的是它 '+eiFmt(r.lightYears,4)+' 年前的样子）\n'
  +'退行速度 v = '+eiFmt(r.velocityKms,4)+' km/s，β = v÷c = '+eiFmt(r.beta,6)+'（c = 299792.458 km/s）\n'
  +'红移近似 z ≈ v÷c = '+eiFmt(r.zApprox,6)+'；相对论式 z = √((1+β)÷(1−β))−1 = '+eiFmt(r.zRelativistic,6)+'\n'
  +(r.approxUnreliable
   ?'⚠️ |v| 已达或超过 0.1c（29979.2458 km/s），z≈v÷c 近似不可靠，请以相对论式为准。\n'
   :'|v| 小于 0.1c，z≈v÷c 近似可用（与相对论式差约 '+eiFmt(Math.abs(r.zRelativistic-r.zApprox),6)+'）。\n')
  +'注：z 为波长相对增量 Δλ÷λ；宇宙学红移源于空间膨胀，此处相对论式仅作速度对照，不等同于宇宙学距离换算。';
},'光行时与红移计算完成。');
}
/* ===== 流体与压强：静水压强/连续性方程/伯努利方程/雷诺数与流态/
   沿程水头损失（达西-魏斯巴赫）（2027-01-02 00点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 ei 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：g=9.80665 m/s²（标准重力），标准大气压 p0=101325 Pa=101.325 kPa；
   静水表压 p=ρgh、绝对压强 p_abs=p0+ρgh，预设淡水 ρ=1000、海水 ρ=1025、
   水银 ρ=13595 kg/m³（常用约值）或手填；连续性 A1v1=A2v2（不可压缩定常流，
   圆管 A=πd²÷4，直径输入 mm）；伯努利沿流线定常不可压缩无黏
   p÷(ρg)+v²÷(2g)+z=常数，求 p2（p1/p2 同为表压或同为绝对压强，单位 kPa）；
   雷诺数 Re=vD÷ν=ρvD÷μ，水 20°C 运动黏度 ν≈1.004×10^-6 m²/s，
   圆管判据层流 Re<2300、过渡 2300–4000、湍流 Re>4000；
   沿程损失 hf=f·(L÷D)·v²÷(2g)，f 手填或层流 f=64÷Re（Re<2300）或
   光滑管 Blasius f=0.3164·Re^-0.25（约 4000<Re<10^5），超出适用范围明确警告。
   与历史 26 组面板不重复：流体此前未覆盖。 */
const fjErr=error=>({ok:false,error});
function fjNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function fjFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const FJ_G=9.80665;            /* 标准重力加速度 m/s² */
const FJ_P0_PA=101325;         /* 标准大气压 Pa */
const FJ_NU_WATER20=1.004e-6;  /* 水 20°C 运动黏度约值 m²/s */
const FJ_RHO_PRESETS={
 fresh:{label:'淡水',rho:1000},
 sea:{label:'海水',rho:1025},
 mercury:{label:'水银',rho:13595}};
/* F1 静水压强：preset fresh/sea/mercury/custom，custom 时用 rhoVal（kg/m³）；
   depthVal 深度 h（m，不小于 0，液面处为 0） */
function fjHydro(preset,rhoVal,depthVal){
 if(preset!=='fresh'&&preset!=='sea'&&preset!=='mercury'&&preset!=='custom')
  return fjErr('液体预设无效：请从下拉里选淡水、海水、水银或自定义手填密度。');
 let rho,label;
 if(preset==='custom'){
  rho=fjNum(rhoVal);label='自定义液体';
  if(!isFinite(rho)||rho<=0)
   return fjErr('密度 ρ 无效：请填大于 0 的密度（单位 kg/m³，如淡水 1000、海水约 1025、水银约 13595；注意不是 g/cm³）。');
 }else{
  rho=FJ_RHO_PRESETS[preset].rho;
  label=FJ_RHO_PRESETS[preset].label;}
 const h=fjNum(depthVal);
 if(!isFinite(h)||h<0)
  return fjErr('深度 h 无效：请填不小于 0 的深度（单位 m，从液面向下量，如 10 表示液面下 10 m；液面处填 0）。');
 const gaugePa=rho*FJ_G*h;
 return{ok:true,preset,label,rho,depthM:h,
  specificWeight:rho*FJ_G,
  gaugePa,gaugeKpa:gaugePa/1000,
  absPa:FJ_P0_PA+gaugePa,absKpa:(FJ_P0_PA+gaugePa)/1000,
  gaugeAtm:gaugePa/FJ_P0_PA};}
/* F2 连续性方程：mode v2（d1、v1、d2 求 v2）/ d2（d1、v1、目标 v2 求所需 d2）；
   直径单位 mm，速度单位 m/s，不用的输入框忽略 */
function fjContinuity(mode,d1Val,v1Val,d2Val,v2Val){
 if(mode!=='v2'&&mode!=='d2')
  return fjErr('求解目标无效：请从下拉里选求出口流速 v2，或求所需出口直径 d2。');
 const d1mm=fjNum(d1Val),v1=fjNum(v1Val),d2mmIn=fjNum(d2Val),v2In=fjNum(v2Val);
 if(!isFinite(d1mm)||d1mm<=0)
  return fjErr('进口直径 d1 无效：请填大于 0 的直径（单位 mm，如 100 表示 10 cm 管；注意不是 m）。');
 if(mode==='v2'&&(!isFinite(v1)||v1<0))
  return fjErr('进口流速 v1 无效：请填不小于 0 的流速（单位 m/s，如 2；填 0 表示无流动）。');
 if(mode==='d2'&&(!isFinite(v1)||v1<=0))
  return fjErr('进口流速 v1 无效：反算直径时请填大于 0 的流速（单位 m/s，如 2；v1 为 0 时没有流量、定不出 d2）。');
 if(mode==='v2'&&(!isFinite(d2mmIn)||d2mmIn<=0))
  return fjErr('出口直径 d2 无效：请填大于 0 的直径（单位 mm，如 50；注意不是 m）。');
 if(mode==='d2'&&(!isFinite(v2In)||v2In<=0))
  return fjErr('目标流速 v2 无效：请填大于 0 的目标流速（单位 m/s，如 8）。');
 const d1M=d1mm/1000;
 const area1=Math.PI*d1M*d1M/4;
 const flowM3s=area1*v1;
 let d2mm,v2,area2;
 if(mode==='v2'){
  d2mm=d2mmIn;
  area2=Math.PI*Math.pow(d2mm/1000,2)/4;
  v2=flowM3s/area2;
 }else{
  v2=v2In;
  area2=flowM3s/v2;
  d2mm=Math.sqrt(4*area2/Math.PI)*1000;}
 return{ok:true,mode,d1mm,v1,d2mm,v2,
  area1M2:area1,area2M2:area2,
  area1Cm2:area1*1e4,area2Cm2:area2*1e4,
  flowM3s,flowLs:flowM3s*1000,
  areaRatio:area1/area2};}
/* F3 伯努利方程：p1Kpa 截面1压强（kPa，表压或绝对压强均可，p2 同口径），
   v1/v2 流速（m/s，不小于 0），z1/z2 高程（m，可为负，同一基准面），
   rhoVal 密度（kg/m³）；求 p2 与各项水头 */
function fjBernoulli(p1Val,v1Val,v2Val,z1Val,z2Val,rhoVal){
 const p1Kpa=fjNum(p1Val),v1=fjNum(v1Val),v2=fjNum(v2Val),
  z1=fjNum(z1Val),z2=fjNum(z2Val),rho=fjNum(rhoVal);
 if(!isFinite(p1Kpa))
  return fjErr('截面1压强 p1 无效：请填数字（单位 kPa，如 200；表压或绝对压强都可以，算出的 p2 与它同口径）。');
 if(!isFinite(v1)||v1<0)
  return fjErr('截面1流速 v1 无效：请填不小于 0 的流速（单位 m/s，如 2）。');
 if(!isFinite(v2)||v2<0)
  return fjErr('截面2流速 v2 无效：请填不小于 0 的流速（单位 m/s，如 8；可先用连续性方程由管径算出）。');
 if(!isFinite(z1))
  return fjErr('截面1高程 z1 无效：请填数字（单位 m，如 0；与 z2 用同一基准面，可为负数）。');
 if(!isFinite(z2))
  return fjErr('截面2高程 z2 无效：请填数字（单位 m，如 0；比截面1高填正差、低填负差）。');
 if(!isFinite(rho)||rho<=0)
  return fjErr('密度 ρ 无效：请填大于 0 的密度（单位 kg/m³，如淡水 1000）。');
 const p2Kpa=p1Kpa+rho*(v1*v1-v2*v2)/2000+rho*FJ_G*(z1-z2)/1000;
 const pressureHead1=p1Kpa*1000/(rho*FJ_G);
 const pressureHead2=p2Kpa*1000/(rho*FJ_G);
 const velocityHead1=v1*v1/(2*FJ_G);
 const velocityHead2=v2*v2/(2*FJ_G);
 return{ok:true,p1Kpa,v1,v2,z1,z2,rho,p2Kpa,
  pressureHead1,pressureHead2,velocityHead1,velocityHead2,
  totalHead:pressureHead1+velocityHead1+z1,
  headDiff:(pressureHead1+velocityHead1+z1)-(pressureHead2+velocityHead2+z2),
  p2Negative:p2Kpa<0};}
/* F4 雷诺数与流态：vVal 流速（m/s，不小于 0），dVal 管径 D（mm），
   nuVal 运动黏度 ν（m²/s，可用科学计数法），rhoVal 密度（kg/m³，用于 μ=ρν） */
function fjReynolds(vVal,dVal,nuVal,rhoVal){
 const v=fjNum(vVal),dMm=fjNum(dVal),nu=fjNum(nuVal),rho=fjNum(rhoVal);
 if(!isFinite(v)||v<0)
  return fjErr('流速 v 无效：请填不小于 0 的流速（单位 m/s，如 1；填 0 表示静止）。');
 if(!isFinite(dMm)||dMm<=0)
  return fjErr('管径 D 无效：请填大于 0 的管内径（单位 mm，如 50 表示 5 cm；注意不是 m）。');
 if(!isFinite(nu)||nu<=0)
  return fjErr('运动黏度 ν 无效：请填大于 0 的运动黏度（单位 m²/s，可用科学计数法，水 20°C 约 1.004e-6）。');
 if(!isFinite(rho)||rho<=0)
  return fjErr('密度 ρ 无效：请填大于 0 的密度（单位 kg/m³，如淡水 1000；只用于换算动力黏度 μ=ρν）。');
 const dM=dMm/1000;
 const re=v*dM/nu;
 const regime=re<2300?'层流':(re<=4000?'过渡流':'湍流');
 return{ok:true,v,dMm,dM,nu,rho,re,regime,
  mu:rho*nu,
  vAt2300:2300*nu/dM,
  vAt4000:4000*nu/dM};}
/* F5 沿程水头损失（达西-魏斯巴赫）：source manual（手填 f）/ laminar（f=64÷Re）/
   blasius（f=0.3164·Re^-0.25）；lVal 管长 L（m），dVal 管径 D（mm），
   vVal 流速（m/s），rhoVal 密度（kg/m³，用于压降 Δp=ρghf） */
function fjDarcy(source,fVal,reVal,lVal,dVal,vVal,rhoVal){
 if(source!=='manual'&&source!=='laminar'&&source!=='blasius')
  return fjErr('摩擦系数 f 来源无效：请从下拉里选手填 f、层流公式 64÷Re 或光滑管 Blasius 公式。');
 const fIn=fjNum(fVal),re=fjNum(reVal),lengthM=fjNum(lVal),
  dMm=fjNum(dVal),v=fjNum(vVal),rho=fjNum(rhoVal);
 if(source==='manual'&&(!isFinite(fIn)||fIn<=0))
  return fjErr('摩擦系数 f 无效：请填大于 0 的无量纲摩擦系数（常见约 0.01–0.05，如光滑管湍流约 0.02）。');
 if(source!=='manual'&&(!isFinite(re)||re<=0))
  return fjErr('雷诺数 Re 无效：用公式算 f 时请填大于 0 的雷诺数（如 100000；可先用上一项雷诺数算出）。');
 if(!isFinite(lengthM)||lengthM<0)
  return fjErr('管长 L 无效：请填不小于 0 的管长（单位 m，如 100）。');
 if(!isFinite(dMm)||dMm<=0)
  return fjErr('管径 D 无效：请填大于 0 的管内径（单位 mm，如 100 表示 10 cm；注意不是 m）。');
 if(!isFinite(v)||v<0)
  return fjErr('流速 v 无效：请填不小于 0 的流速（单位 m/s，如 2）。');
 if(!isFinite(rho)||rho<=0)
  return fjErr('密度 ρ 无效：请填大于 0 的密度（单位 kg/m³，如淡水 1000；只用于换算压降 Δp）。');
 let f,warning='';
 if(source==='manual'){f=fIn;}
 else if(source==='laminar'){
  f=64/re;
  if(re>=2300)warning='Re 已达或超过 2300，不再是层流，f=64÷Re 不适用，结果仅供对照。';
 }else{
  f=0.3164*Math.pow(re,-0.25);
  if(re<=4000||re>=100000)warning='Blasius 公式适用于光滑管湍流约 4000<Re<100000，当前 Re 在范围外，结果仅供对照。';}
 const dM=dMm/1000;
 const velocityHead=v*v/(2*FJ_G);
 const hf=f*(lengthM/dM)*velocityHead;
 return{ok:true,source,f,re:source==='manual'?null:re,
  lengthM,dMm,dM,v,rho,warning,
  lengthOverD:lengthM/dM,velocityHead,hfM:hf,
  pressureDropKpa:rho*FJ_G*hf/1000,
  slopePerM:lengthM>0?hf/lengthM:0};}
const __fj={fjHydro,fjContinuity,fjBernoulli,fjReynolds,fjDarcy,fjFmt,
 FJ_G,FJ_P0_PA,FJ_NU_WATER20,FJ_RHO_PRESETS};
if(typeof window!=='undefined')window.__fj=__fj;
if(typeof module!=='undefined'&&module.exports)module.exports=__fj;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#fj-panel')){
function fjWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_fj_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_fj_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const fjG=id=>$('#'+id).value;
/* F1：手填 ρ 前先把预设切到自定义（监听先于 fjWire 注册，先执行），
   避免预设值把手填覆盖回去；选预设时把预设 ρ 回填进输入框便于查看修改 */
['fj-hydro-rho'].forEach(id=>{
 const el=$('#'+id);
 if(el)el.addEventListener('input',()=>{const s=$('#fj-hydro-preset');if(s)s.value='custom';});});
fjWire('hydro',['fj-hydro-preset','fj-hydro-rho','fj-hydro-depth'],'fj-hydro-run','fj-hydro-copy','fj-hydro-status','fj-hydro-out',()=>{
 const r=fjHydro(fjG('fj-hydro-preset'),fjG('fj-hydro-rho'),fjG('fj-hydro-depth'));
 if(!r.ok)return{error:r.error};
 if(r.preset!=='custom')$('#fj-hydro-rho').value=String(r.rho);
 return r.label+'：密度 ρ = '+fjFmt(r.rho,4)+' kg/m³，深度 h = '+fjFmt(r.depthM,4)+' m（g = 9.80665 m/s²）\n'
  +'表压 p = ρgh = '+fjFmt(r.gaugeKpa,4)+' kPa（'+fjFmt(r.gaugePa,4)+' Pa，约 '+fjFmt(r.gaugeAtm,4)+' 个标准大气压）\n'
  +'绝对压强 p_abs = p0+ρgh = 101.325 + '+fjFmt(r.gaugeKpa,4)+' = '+fjFmt(r.absKpa,4)+' kPa\n'
  +'中间量：重度 ρg = '+fjFmt(r.specificWeight,4)+' N/m³，即每深 1 m 表压约增加 '+fjFmt(r.specificWeight/1000,4)+' kPa\n'
  +'注：适用于静止、密度近似不变的液体；表压是高出当地大气压的部分，改 ρ 会自动切到自定义。';
},'静水压强计算完成。');
/* F2 */
fjWire('cont',['fj-cont-mode','fj-cont-d1','fj-cont-v1','fj-cont-d2','fj-cont-v2'],'fj-cont-run','fj-cont-copy','fj-cont-status','fj-cont-out',()=>{
 const r=fjContinuity(fjG('fj-cont-mode'),fjG('fj-cont-d1'),fjG('fj-cont-v1'),fjG('fj-cont-d2'),fjG('fj-cont-v2'));
 if(!r.ok)return{error:r.error};
 return '连续性方程 A1v1 = A2v2（不可压缩定常流，圆管 A = πd²÷4）\n'
  +'截面1：d1 = '+fjFmt(r.d1mm,4)+' mm，A1 = '+fjFmt(r.area1Cm2,4)+' cm²，v1 = '+fjFmt(r.v1,4)+' m/s\n'
  +'截面2：d2 = '+fjFmt(r.d2mm,4)+' mm，A2 = '+fjFmt(r.area2Cm2,4)+' cm²，v2 = '+fjFmt(r.v2,4)+' m/s\n'
  +'流量 Q = A1v1 = A2v2 = '+fjFmt(r.flowM3s,6)+' m³/s（'+fjFmt(r.flowLs,4)+' L/s），截面积比 A1÷A2 = '+fjFmt(r.areaRatio,4)+'\n'
  +'注：v 为截面平均流速；管径减半时截面积变为 1÷4、同流量下流速变为 4 倍。气体密度变化明显时不能直接套用。';
},'连续性方程计算完成。');
/* F3 */
fjWire('bern',['fj-bern-p1','fj-bern-v1','fj-bern-v2','fj-bern-z1','fj-bern-z2','fj-bern-rho'],'fj-bern-run','fj-bern-copy','fj-bern-status','fj-bern-out',()=>{
 const r=fjBernoulli(fjG('fj-bern-p1'),fjG('fj-bern-v1'),fjG('fj-bern-v2'),fjG('fj-bern-z1'),fjG('fj-bern-z2'),fjG('fj-bern-rho'));
 if(!r.ok)return{error:r.error};
 return '伯努利方程 p÷(ρg) + v²÷(2g) + z = 常数（沿同一流线、定常、不可压缩、忽略黏性损失）\n'
  +'截面1：p1 = '+fjFmt(r.p1Kpa,4)+' kPa，压强水头 '+fjFmt(r.pressureHead1,4)+' m，速度水头 v1²÷(2g) = '+fjFmt(r.velocityHead1,4)+' m，z1 = '+fjFmt(r.z1,4)+' m\n'
  +'截面2：v2 = '+fjFmt(r.v2,4)+' m/s，速度水头 v2²÷(2g) = '+fjFmt(r.velocityHead2,4)+' m，z2 = '+fjFmt(r.z2,4)+' m\n'
  +'求得 p2 = '+fjFmt(r.p2Kpa,4)+' kPa（与 p1 同为表压或同为绝对压强），压强水头 '+fjFmt(r.pressureHead2,4)+' m\n'
  +'总水头 = '+fjFmt(r.totalHead,4)+' m，两截面水头差（应为 0）= '+fjFmt(r.headDiff,6)+' m，ρ = '+fjFmt(r.rho,4)+' kg/m³\n'
  +(r.p2Negative?'⚠️ p2 为负：若 p1 填的是绝对压强，说明该工况达不到（会汽化/空化），请检查流速与高程；若 p1 是表压则表示低于大气压。\n':'')
  +'注：真实管路有沿程与局部损失，实际 p2 会比此理想值更低，可用下一项估算沿程损失。';
},'伯努利方程计算完成。');
/* F4 */
fjWire('rey',['fj-rey-v','fj-rey-d','fj-rey-nu','fj-rey-rho'],'fj-rey-run','fj-rey-copy','fj-rey-status','fj-rey-out',()=>{
 const r=fjReynolds(fjG('fj-rey-v'),fjG('fj-rey-d'),fjG('fj-rey-nu'),fjG('fj-rey-rho'));
 if(!r.ok)return{error:r.error};
 return '雷诺数 Re = vD÷ν = '+fjFmt(r.v,4)+' × '+fjFmt(r.dM,4)+' ÷ '+r.nu.toExponential(4)+' = '+fjFmt(r.re,4)+'\n'
  +'流态判定（圆管）：'+r.regime+'（层流 Re<2300、过渡 2300–4000、湍流 Re>4000）\n'
  +'中间量：D = '+fjFmt(r.dMm,4)+' mm，动力黏度 μ = ρν = '+r.mu.toExponential(4)+' Pa·s（ρ = '+fjFmt(r.rho,4)+' kg/m³）\n'
  +'临界流速：Re=2300 时 v ≈ '+fjFmt(r.vAt2300,4)+' m/s，Re=4000 时 v ≈ '+fjFmt(r.vAt4000,4)+' m/s\n'
  +'注：ν 随温度变化明显（水 20°C 约 1.004×10^-6 m²/s）；过渡区流态不稳定，工程上尽量避开。';
},'雷诺数计算完成。');
/* F5 */
fjWire('darcy',['fj-darcy-source','fj-darcy-f','fj-darcy-re','fj-darcy-l','fj-darcy-d','fj-darcy-v','fj-darcy-rho'],'fj-darcy-run','fj-darcy-copy','fj-darcy-status','fj-darcy-out',()=>{
 const r=fjDarcy(fjG('fj-darcy-source'),fjG('fj-darcy-f'),fjG('fj-darcy-re'),fjG('fj-darcy-l'),fjG('fj-darcy-d'),fjG('fj-darcy-v'),fjG('fj-darcy-rho'));
 if(!r.ok)return{error:r.error};
 const fText=r.source==='manual'?'手填 f':(r.source==='laminar'?'层流公式 f = 64÷Re（Re = '+fjFmt(r.re,4)+'）':'Blasius 公式 f = 0.3164·Re^-0.25（Re = '+fjFmt(r.re,4)+'）');
 return '沿程水头损失 hf = f·(L÷D)·v²÷(2g)（达西-魏斯巴赫公式）\n'
  +fText+'，f = '+fjFmt(r.f,6)+'；L = '+fjFmt(r.lengthM,4)+' m，D = '+fjFmt(r.dMm,4)+' mm，L÷D = '+fjFmt(r.lengthOverD,4)+'\n'
  +'速度水头 v²÷(2g) = '+fjFmt(r.velocityHead,4)+' m（v = '+fjFmt(r.v,4)+' m/s）\n'
  +'hf = '+fjFmt(r.f,6)+' × '+fjFmt(r.lengthOverD,4)+' × '+fjFmt(r.velocityHead,4)+' = '+fjFmt(r.hfM,4)+' m\n'
  +'对应压降 Δp = ρghf = '+fjFmt(r.pressureDropKpa,4)+' kPa（ρ = '+fjFmt(r.rho,4)+' kg/m³），单位管长损失约 '+fjFmt(r.slopePerM,6)+' m/m\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：只含直管沿程损失，不含弯头阀门等局部损失；粗糙管湍流 f 还取决于相对粗糙度，手填时请查穆迪图。';
},'沿程水头损失计算完成。');
}
/* ===== 材料与强度：轴向应力与应变/弯曲正应力（矩形截面）/圆轴扭转切应力/
   欧拉屈曲临界力/安全系数与许用应力（2027-01-02 02点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 fj 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：统一用 N、mm、MPa（1 N/mm²=1 MPa）；轴向 σ=F÷A（F 输入 kN 乘 1000），
   ε=σ÷E（E 输入 GPa 乘 1000 得 MPa），ΔL=εL，预设 E 钢 206、铝 69、铜 117、
   钛 114 GPa（常用约值）或手填；矩形弯曲 I=bh³÷12、y=h÷2、σmax=M·y÷I
   （M 输入 kN·m 乘 10^6 得 N·mm），W=bh²÷6；实心圆轴扭转 J=πd⁴÷32、
   τmax=T·(d÷2)÷J（T 输入 N·m 乘 1000 得 N·mm），Wp=πd³÷16；
   欧拉 Pcr=π²EI÷(KL)²，矩形截面 I 取弱轴 min(bh³,hb³)÷12 或手填 I 与 A，
   K 预设两端铰支 1.0、一端固定一端自由 2.0、两端固定 0.5、一端固定一端铰支 0.7，
   σcr=Pcr÷A 超过比例极限约 200 MPa 时警告欧拉公式不适用（仅细长杆）；
   许用应力 [σ]=σs÷n 或 σb÷n，校核实际应力与利用率。
   与历史面板不重复：材料力学此前未覆盖。 */
const gkErr=error=>({ok:false,error});
function gkNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function gkFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const GK_E_PRESETS={
 steel:{label:'钢',eGpa:206},
 aluminum:{label:'铝',eGpa:69},
 copper:{label:'铜',eGpa:117},
 titanium:{label:'钛',eGpa:114}};
const GK_K_PRESETS={
 'pin-pin':{label:'两端铰支',k:1.0},
 'fixed-free':{label:'一端固定一端自由',k:2.0},
 'fixed-fixed':{label:'两端固定',k:0.5},
 'fixed-pin':{label:'一端固定一端铰支',k:0.7}};
const GK_PROPORTIONAL_LIMIT_MPA=200; /* 比例极限约值 MPa，σcr 超过则欧拉公式不适用 */
/* G1 轴向应力与应变：preset steel/aluminum/copper/titanium/custom，
   custom 时用 eVal（GPa）；fVal 轴力 F（kN），aVal 截面积 A（mm²），lVal 原长 L（mm） */
function gkAxial(preset,eVal,fVal,aVal,lVal){
 if(preset!=='steel'&&preset!=='aluminum'&&preset!=='copper'&&preset!=='titanium'&&preset!=='custom')
  return gkErr('材料预设无效：请从下拉里选钢、铝、铜、钛或自定义手填弹性模量。');
 let eGpa,label;
 if(preset==='custom'){
  eGpa=gkNum(eVal);label='自定义材料';
  if(!isFinite(eGpa)||eGpa<=0)
   return gkErr('弹性模量 E 无效：请填大于 0 的弹性模量（单位 GPa，如钢 206、铝 69；注意不是 MPa）。');
 }else{
  eGpa=GK_E_PRESETS[preset].eGpa;
  label=GK_E_PRESETS[preset].label;}
 const fKn=gkNum(fVal),aMm2=gkNum(aVal),lMm=gkNum(lVal);
 if(!isFinite(fKn)||fKn<=0)
  return gkErr('轴力 F 无效：请填大于 0 的轴向拉力（单位 kN，如 50 表示 50000 N；注意不是 N）。');
 if(!isFinite(aMm2)||aMm2<=0)
  return gkErr('截面积 A 无效：请填大于 0 的横截面积（单位 mm²，如 500；注意不是 cm²）。');
 if(!isFinite(lMm)||lMm<=0)
  return gkErr('原长 L 无效：请填大于 0 的杆件原长（单位 mm，如 1000 表示 1 m；注意不是 m）。');
 const sigmaMpa=fKn*1000/aMm2;
 const epsilon=sigmaMpa/(eGpa*1000);
 return{ok:true,preset,label,eGpa,fKn,aMm2,lMm,
  forceN:fKn*1000,sigmaMpa,epsilon,
  microStrain:epsilon*1e6,strainPercent:epsilon*100,
  deltaLMm:epsilon*lMm};}
/* G2 弯曲正应力（矩形截面）：bVal 宽 b（mm），hVal 高 h（mm，弯曲方向），
   mVal 弯矩 M（kN·m） */
function gkBending(bVal,hVal,mVal){
 const bMm=gkNum(bVal),hMm=gkNum(hVal),mKnM=gkNum(mVal);
 if(!isFinite(bMm)||bMm<=0)
  return gkErr('截面宽 b 无效：请填大于 0 的宽度（单位 mm，如 100；注意不是 m）。');
 if(!isFinite(hMm)||hMm<=0)
  return gkErr('截面高 h 无效：请填大于 0 的高度（单位 mm，如 200；h 是弯曲方向的尺寸，应力对 h 最敏感）。');
 if(!isFinite(mKnM)||mKnM<=0)
  return gkErr('弯矩 M 无效：请填大于 0 的弯矩（单位 kN·m，如 20；注意不是 N·m）。');
 const inertiaMm4=bMm*Math.pow(hMm,3)/12;
 const yMm=hMm/2;
 const sectionModulusMm3=bMm*hMm*hMm/6;
 const momentNmm=mKnM*1e6;
 return{ok:true,bMm,hMm,mKnM,momentNmm,
  inertiaMm4,yMm,sectionModulusMm3,
  areaMm2:bMm*hMm,
  sigmaMaxMpa:momentNmm*yMm/inertiaMm4};}
/* G3 圆轴扭转切应力：dVal 直径 d（mm），tVal 扭矩 T（N·m），实心圆截面 */
function gkTorsion(dVal,tVal){
 const dMm=gkNum(dVal),tNm=gkNum(tVal);
 if(!isFinite(dMm)||dMm<=0)
  return gkErr('轴径 d 无效：请填大于 0 的实心圆轴直径（单位 mm，如 40；注意不是 m，空心轴不能套用本公式）。');
 if(!isFinite(tNm)||tNm<=0)
  return gkErr('扭矩 T 无效：请填大于 0 的扭矩（单位 N·m，如 500；注意不是 kN·m）。');
 const polarMm4=Math.PI*Math.pow(dMm,4)/32;
 const rMm=dMm/2;
 const polarModulusMm3=Math.PI*Math.pow(dMm,3)/16;
 const torqueNmm=tNm*1000;
 return{ok:true,dMm,tNm,torqueNmm,
  polarMm4,rMm,polarModulusMm3,
  tauMaxMpa:torqueNmm*rMm/polarMm4};}
/* G4 欧拉屈曲临界力：eVal 弹性模量 E（GPa）；mode rect（bVal/hVal 矩形弱轴）
   / manual（iVal 惯性矩 I mm⁴、aVal 截面积 A mm²）；lVal 杆长 L（mm）；
   kPreset 端部约束预设或 custom（kVal 手填长度系数 K） */
function gkBuckling(eVal,mode,bVal,hVal,iVal,aVal,lVal,kPreset,kVal){
 if(mode!=='rect'&&mode!=='manual')
  return gkErr('截面来源无效：请从下拉里选矩形截面（弱轴）或手填 I 与 A。');
 if(kPreset!=='pin-pin'&&kPreset!=='fixed-free'&&kPreset!=='fixed-fixed'&&kPreset!=='fixed-pin'&&kPreset!=='custom')
  return gkErr('端部约束无效：请从下拉里选两端铰支、一端固定一端自由、两端固定、一端固定一端铰支或自定义手填 K。');
 const eGpa=gkNum(eVal),bMm=gkNum(bVal),hMm=gkNum(hVal),
  iIn=gkNum(iVal),aIn=gkNum(aVal),lMm=gkNum(lVal),kIn=gkNum(kVal);
 if(!isFinite(eGpa)||eGpa<=0)
  return gkErr('弹性模量 E 无效：请填大于 0 的弹性模量（单位 GPa，如钢 206、铝 69；注意不是 MPa）。');
 if(mode==='rect'&&(!isFinite(bMm)||bMm<=0))
  return gkErr('截面宽 b 无效：请填大于 0 的宽度（单位 mm，如 50；注意不是 m）。');
 if(mode==='rect'&&(!isFinite(hMm)||hMm<=0))
  return gkErr('截面高 h 无效：请填大于 0 的高度（单位 mm，如 100；注意不是 m）。');
 if(mode==='manual'&&(!isFinite(iIn)||iIn<=0))
  return gkErr('惯性矩 I 无效：请填大于 0 的惯性矩（单位 mm⁴，如 1041666.6667；注意不是 cm⁴，1 cm⁴ = 10000 mm⁴）。');
 if(mode==='manual'&&(!isFinite(aIn)||aIn<=0))
  return gkErr('截面积 A 无效：请填大于 0 的横截面积（单位 mm²，如 5000；注意不是 cm²）。');
 if(!isFinite(lMm)||lMm<=0)
  return gkErr('杆长 L 无效：请填大于 0 的压杆长度（单位 mm，如 3000 表示 3 m；注意不是 m）。');
 let k,kLabel;
 if(kPreset==='custom'){
  k=kIn;kLabel='自定义约束';
  if(!isFinite(k)||k<=0)
   return gkErr('长度系数 K 无效：请填大于 0 的长度系数（无量纲，如两端铰支 1.0、两端固定 0.5）。');
 }else{
  k=GK_K_PRESETS[kPreset].k;
  kLabel=GK_K_PRESETS[kPreset].label;}
 let inertiaMm4,areaMm2,weakAxis='';
 if(mode==='rect'){
  const i1=bMm*Math.pow(hMm,3)/12;
  const i2=hMm*Math.pow(bMm,3)/12;
  inertiaMm4=Math.min(i1,i2);
  weakAxis=i1<=i2?'绕与 h 平行的中性轴（I = bh³÷12）':'绕与 b 平行的中性轴（I = hb³÷12）';
  areaMm2=bMm*hMm;
 }else{
  inertiaMm4=iIn;areaMm2=aIn;}
 const effectiveLengthMm=k*lMm;
 const pcrN=Math.PI*Math.PI*(eGpa*1000)*inertiaMm4/(effectiveLengthMm*effectiveLengthMm);
 const sigmaCrMpa=pcrN/areaMm2;
 const radiusMm=Math.sqrt(inertiaMm4/areaMm2);
 const eulerApplicable=sigmaCrMpa<=GK_PROPORTIONAL_LIMIT_MPA;
 return{ok:true,eGpa,mode,bMm:mode==='rect'?bMm:null,hMm:mode==='rect'?hMm:null,
  inertiaMm4,areaMm2,weakAxis,lMm,kPreset,k,kLabel,
  effectiveLengthMm,pcrN,pcrKn:pcrN/1000,sigmaCrMpa,
  radiusMm,slenderness:effectiveLengthMm/radiusMm,
  eulerApplicable,
  warning:eulerApplicable?'':'σcr 已超过比例极限约 200 MPa，欧拉公式不适用（杆件不够细长，会先屈服或进入弹塑性屈曲），Pcr 仅供对照，请改用经验公式或规范柱曲线。'};}
/* G5 安全系数与许用应力：basis yield（屈服 σs）/ ultimate（抗拉 σb），
   strengthVal 强度基准（MPa），nVal 安全系数 n，actualVal 实际应力（MPa） */
function gkSafety(basis,strengthVal,nVal,actualVal){
 if(basis!=='yield'&&basis!=='ultimate')
  return gkErr('强度基准无效：请从下拉里选屈服强度 σs 或抗拉强度 σb。');
 const strengthMpa=gkNum(strengthVal),n=gkNum(nVal),actualMpa=gkNum(actualVal);
 if(!isFinite(strengthMpa)||strengthMpa<=0)
  return gkErr('强度值无效：请填大于 0 的强度基准（单位 MPa，如 Q235 钢屈服强度 235）。');
 if(!isFinite(n)||n<=0)
  return gkErr('安全系数 n 无效：请填大于 0 的安全系数（无量纲，如 1.5；工程取值须按相应规范）。');
 if(!isFinite(actualMpa)||actualMpa<=0)
  return gkErr('实际应力无效：请填大于 0 的实际工作应力（单位 MPa，如 120）。');
 const allowableMpa=strengthMpa/n;
 const utilizationPercent=actualMpa/allowableMpa*100;
 return{ok:true,basis,
  basisLabel:basis==='yield'?'屈服强度 σs':'抗拉强度 σb',
  strengthMpa,n,actualMpa,allowableMpa,
  utilizationPercent,
  pass:actualMpa<=allowableMpa,
  marginMpa:allowableMpa-actualMpa,
  actualSafetyFactor:strengthMpa/actualMpa,
  warning:n<1?'安全系数 n 小于 1，许用应力超过强度基准本身，不构成安全裕度，请检查 n 的取值。':''};}
const __gk={gkAxial,gkBending,gkTorsion,gkBuckling,gkSafety,gkFmt,
 GK_E_PRESETS,GK_K_PRESETS,GK_PROPORTIONAL_LIMIT_MPA};
if(typeof window!=='undefined')window.__gk=__gk;
if(typeof module!=='undefined'&&module.exports)module.exports=__gk;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#gk-panel')){
function gkWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_gk_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_gk_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const gkG=id=>$('#'+id).value;
/* G1/G4：手填 E 或 K 前先把预设切到自定义（监听先于 gkWire 注册，先执行），
   避免预设值把手填覆盖回去；选预设时把预设值回填进输入框便于查看修改 */
[['gk-axial-e','gk-axial-preset'],['gk-buck-k','gk-buck-k-preset']].forEach(pair=>{
 const el=$('#'+pair[0]);
 if(el)el.addEventListener('input',()=>{const s=$('#'+pair[1]);if(s)s.value='custom';});});
gkWire('axial',['gk-axial-preset','gk-axial-e','gk-axial-f','gk-axial-a','gk-axial-l'],'gk-axial-run','gk-axial-copy','gk-axial-status','gk-axial-out',()=>{
 const r=gkAxial(gkG('gk-axial-preset'),gkG('gk-axial-e'),gkG('gk-axial-f'),gkG('gk-axial-a'),gkG('gk-axial-l'));
 if(!r.ok)return{error:r.error};
 if(r.preset!=='custom')$('#gk-axial-e').value=String(r.eGpa);
 return r.label+'：E = '+gkFmt(r.eGpa,4)+' GPa，F = '+gkFmt(r.fKn,4)+' kN（'+gkFmt(r.forceN,4)+' N），A = '+gkFmt(r.aMm2,4)+' mm²，L = '+gkFmt(r.lMm,4)+' mm\n'
  +'正应力 σ = F÷A = '+gkFmt(r.forceN,4)+' ÷ '+gkFmt(r.aMm2,4)+' = '+gkFmt(r.sigmaMpa,4)+' MPa（1 N/mm² = 1 MPa）\n'
  +'应变 ε = σ÷E = '+gkFmt(r.epsilon,8)+'（约 '+gkFmt(r.microStrain,4)+' 微应变，'+gkFmt(r.strainPercent,6)+'%）\n'
  +'伸长 ΔL = εL = '+gkFmt(r.deltaLMm,4)+' mm，拉伸后长度约 '+gkFmt(r.lMm+r.deltaLMm,4)+' mm\n'
  +'注：仅适用于弹性范围内、截面应力近似均匀的轴向拉伸；超过屈服后 ε 与 ΔL 不再按此线性关系。改 E 会自动切到自定义。';
},'轴向应力与应变计算完成。');
/* G2 */
gkWire('bend',['gk-bend-b','gk-bend-h','gk-bend-m'],'gk-bend-run','gk-bend-copy','gk-bend-status','gk-bend-out',()=>{
 const r=gkBending(gkG('gk-bend-b'),gkG('gk-bend-h'),gkG('gk-bend-m'));
 if(!r.ok)return{error:r.error};
 return '弯曲正应力 σmax = M·y÷I（矩形截面，I = bh³÷12，y = h÷2）\n'
  +'截面：b = '+gkFmt(r.bMm,4)+' mm，h = '+gkFmt(r.hMm,4)+' mm，A = '+gkFmt(r.areaMm2,4)+' mm²\n'
  +'I = '+gkFmt(r.bMm,4)+' × '+gkFmt(r.hMm,4)+'³ ÷ 12 = '+gkFmt(r.inertiaMm4,4)+' mm⁴，y = '+gkFmt(r.yMm,4)+' mm，抗弯截面系数 W = bh²÷6 = '+gkFmt(r.sectionModulusMm3,4)+' mm³\n'
  +'M = '+gkFmt(r.mKnM,4)+' kN·m = '+gkFmt(r.momentNmm,4)+' N·mm（1 kN·m = 10^6 N·mm）\n'
  +'σmax = M÷W = '+gkFmt(r.sigmaMaxMpa,4)+' MPa（出现在截面最外层，中性轴处为 0）\n'
  +'注：适用于线弹性纯弯曲；h 是弯曲方向尺寸，把截面立放（h 更大）抗弯能力按 h² 增长。';
},'弯曲正应力计算完成。');
/* G3 */
gkWire('tors',['gk-tors-d','gk-tors-t'],'gk-tors-run','gk-tors-copy','gk-tors-status','gk-tors-out',()=>{
 const r=gkTorsion(gkG('gk-tors-d'),gkG('gk-tors-t'));
 if(!r.ok)return{error:r.error};
 return '圆轴扭转 τmax = T·r÷J（实心圆截面，J = πd⁴÷32，r = d÷2）\n'
  +'轴径 d = '+gkFmt(r.dMm,4)+' mm，r = '+gkFmt(r.rMm,4)+' mm，极惯性矩 J = π × '+gkFmt(r.dMm,4)+'⁴ ÷ 32 = '+gkFmt(r.polarMm4,4)+' mm⁴\n'
  +'抗扭截面系数 Wp = πd³÷16 = '+gkFmt(r.polarModulusMm3,4)+' mm³\n'
  +'T = '+gkFmt(r.tNm,4)+' N·m = '+gkFmt(r.torqueNmm,4)+' N·mm（1 N·m = 1000 N·mm）\n'
  +'τmax = T÷Wp = '+gkFmt(r.tauMaxMpa,4)+' MPa（出现在外表面，轴心处为 0）\n'
  +'注：适用于实心圆截面线弹性扭转；空心轴的 J 与 Wp 公式不同，不能直接套用。';
},'圆轴扭转切应力计算完成。');
/* G4 */
gkWire('buck',['gk-buck-e','gk-buck-mode','gk-buck-b','gk-buck-h','gk-buck-i','gk-buck-a','gk-buck-l','gk-buck-k-preset','gk-buck-k'],'gk-buck-run','gk-buck-copy','gk-buck-status','gk-buck-out',()=>{
 const r=gkBuckling(gkG('gk-buck-e'),gkG('gk-buck-mode'),gkG('gk-buck-b'),gkG('gk-buck-h'),gkG('gk-buck-i'),gkG('gk-buck-a'),gkG('gk-buck-l'),gkG('gk-buck-k-preset'),gkG('gk-buck-k'));
 if(!r.ok)return{error:r.error};
 if(r.kPreset!=='custom')$('#gk-buck-k').value=String(r.k);
 const sectionText=r.mode==='rect'
  ?'矩形截面 b = '+gkFmt(r.bMm,4)+' mm、h = '+gkFmt(r.hMm,4)+' mm，弱轴 '+r.weakAxis+'，I = '+gkFmt(r.inertiaMm4,4)+' mm⁴，A = '+gkFmt(r.areaMm2,4)+' mm²'
  :'手填 I = '+gkFmt(r.inertiaMm4,4)+' mm⁴，A = '+gkFmt(r.areaMm2,4)+' mm²';
 return '欧拉屈曲临界力 Pcr = π²EI÷(KL)²（仅适用于细长杆）\n'
  +sectionText+'\n'
  +'E = '+gkFmt(r.eGpa,4)+' GPa，L = '+gkFmt(r.lMm,4)+' mm，'+r.kLabel+' K = '+gkFmt(r.k,4)+'，计算长度 KL = '+gkFmt(r.effectiveLengthMm,4)+' mm\n'
  +'Pcr = '+gkFmt(r.pcrKn,4)+' kN（'+gkFmt(r.pcrN,4)+' N）\n'
  +'临界应力 σcr = Pcr÷A = '+gkFmt(r.sigmaCrMpa,4)+' MPa；回转半径 r = √(I÷A) = '+gkFmt(r.radiusMm,4)+' mm，长细比 λ = KL÷r = '+gkFmt(r.slenderness,4)+'\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'σcr 未超过比例极限约 200 MPa，欧拉公式适用性初步成立（实际设计还须按规范考虑缺陷与安全系数）。\n')
  +'注：压杆总沿弱轴方向失稳，矩形截面已取弱轴 I；改 K 会自动切到自定义。';
},'欧拉屈曲临界力计算完成。');
/* G5 */
gkWire('safe',['gk-safe-basis','gk-safe-strength','gk-safe-n','gk-safe-actual'],'gk-safe-run','gk-safe-copy','gk-safe-status','gk-safe-out',()=>{
 const r=gkSafety(gkG('gk-safe-basis'),gkG('gk-safe-strength'),gkG('gk-safe-n'),gkG('gk-safe-actual'));
 if(!r.ok)return{error:r.error};
 return '许用应力 [σ] = '+r.basisLabel+' ÷ n = '+gkFmt(r.strengthMpa,4)+' ÷ '+gkFmt(r.n,4)+' = '+gkFmt(r.allowableMpa,4)+' MPa\n'
  +'实际应力 = '+gkFmt(r.actualMpa,4)+' MPa，利用率 = '+gkFmt(r.actualMpa,4)+' ÷ '+gkFmt(r.allowableMpa,4)+' × 100% = '+gkFmt(r.utilizationPercent,4)+'%\n'
  +'校核结论：'+(r.pass?'✅ 通过，实际应力 ≤ [σ]，剩余裕度 '+gkFmt(r.marginMpa,4)+' MPa':'❌ 不通过，实际应力超过 [σ] 共 '+gkFmt(-r.marginMpa,4)+' MPa')+'\n'
  +'中间量：对强度基准的实际安全倍数 = '+gkFmt(r.strengthMpa,4)+' ÷ '+gkFmt(r.actualMpa,4)+' = '+gkFmt(r.actualSafetyFactor,4)+'\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：本项只做算术校核；实际工程的安全系数与强度取值须按相应规范，不能只凭利用率判定结构安全。';
},'安全系数与许用应力校核完成。');
}
/* ===== 地基与土工：一维固结度与沉降时间/Rankine 主动被动土压力/
   Darcy 渗透与临界水力梯度/条形基础极限承载力（Terzaghi）/
   固结沉降量（e-log p）（2027-01-02 04点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 gk 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径（均为土力学公开公式，教学估算，实际工程须勘察与规范校核）：
   H1 一维固结：时间因数 Tv=cv·t/H²（cv 填 m²/年、t 填年或天，1 年按 365 天换算、
   H 为排水距离 m：单面排水 H=层厚、双面排水 H=层厚/2）。平均固结度近似式：
   Tv<0.2827（U 约小于 60%）用 U≈√(4Tv/π)，否则 U≈1−(8/π²)exp(−π²Tv/4)；
   两段在 Tv=0.2827 附近有约 0.0035 的近似差。反算目标 U 所需时间用对应段反函数
   （U=90% 时 Tv≈0.848）。
   H2 Rankine 土压力（竖直墙背、水平填土面、无墙摩擦）：Ka=tan²(45°−φ/2)、
   Kp=tan²(45°+φ/2)；主动 σa=γzKa−2c√Ka，临界深度 z0=2c/(γ√Ka)（z0 以上为
   张拉区，工程上按开裂不计），总推力 Pa=½γH²Ka−2cH√Ka+2c²/γ（z0≥H 时 Pa 取 0）；
   被动 Pp=½γH²Kp+2cH√Kp。γ 填 kN/m³、H 填 m、φ 填度（0~45）、c 填 kPa。
   H3 Darcy 渗透：v=k·i、Q=v·A（k 可填 cm/s 或 m/day，1 cm/s=864 m/day；
   i 为水力梯度无量纲、A 填 m²）；临界梯度 icr=(Gs−1)/(1+e)（Gs 土粒比重、
   e 孔隙比），安全系数 FS=icr/i，i≥icr 时管涌/流土报警。
   H4 条形基础极限承载力（Terzaghi 形式）：qu=cNc+qNq+0.5γBNγ，q=γDf
   （Df 基础埋深 m、B 基础宽度 m、c 填 kPa、γ 填 kN/m³、φ 填度 0~45）；
   Nq=e^(πtanφ)·tan²(45°+φ/2)、Nc=(Nq−1)cotφ（Prandtl/Reissner 式，
   φ=0 时取 Nc=5.14、Nq=1、Nγ=0），Nγ 用 Vesic 式 2(Nq−1)tanφ
   （各家 Nγ 公式差异较大，本面板注明选用 Vesic 口径）；容许承载力 qa=qu/FS。
   H5 固结沉降量（e-log p 法）：正常固结 s=H0/(1+e0)·Cc·log10((σ′0+Δσ)/σ′0)；
   超固结且 σ′0+Δσ≤σ′p 时 Cc 换回弹指数 Cs，跨越先期固结压力 σ′p 时分段相加
   s=H0/(1+e0)·[Cs·log10(σ′p/σ′0)+Cc·log10((σ′0+Δσ)/σ′p)]；
   压缩模量法备选 s=Δσ·H/Es（Δσ 填 kPa、H 填 m、Es 填 MPa）。
   与历史面板不重复：土力学/地基此前未覆盖。 */
const hlErr=error=>({ok:false,error});
function hlNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function hlFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const HL_TV_SPLIT=0.2827; /* 固结度近似式分段点 Tv，对应 U 约 60% */
const HL_U_SPLIT=Math.sqrt(4*HL_TV_SPLIT/Math.PI); /* 反算时与正算同口径的分段 U */
const HL_DAYS_PER_YEAR=365;
function hlUFromTv(tv){
 if(tv<HL_TV_SPLIT)return Math.sqrt(4*tv/Math.PI);
 return 1-(8/(Math.PI*Math.PI))*Math.exp(-Math.PI*Math.PI*tv/4);}
function hlTvFromU(u){
 if(u<=HL_U_SPLIT)return Math.PI*u*u/4;
 return -(4/(Math.PI*Math.PI))*Math.log((1-u)*Math.PI*Math.PI/8);}
/* H1 一维固结度与沉降时间：cvVal 固结系数 cv（m²/年）；drainMode single 单面/
   double 双面排水；thickVal 土层厚度（m）；timeVal 已历时间，timeUnit year 年/day 天；
   targetUVal 目标固结度（%） */
function hlConsolidation(cvVal,drainMode,thickVal,timeVal,timeUnit,targetUVal){
 if(drainMode!=='single'&&drainMode!=='double')
  return hlErr('排水方式无效：请从下拉里选单面排水（H = 层厚）或双面排水（H = 层厚÷2）。');
 if(timeUnit!=='year'&&timeUnit!=='day')
  return hlErr('时间单位无效：请从下拉里选年或天（1 年按 365 天换算）。');
 const cv=hlNum(cvVal),thickM=hlNum(thickVal),timeIn=hlNum(timeVal),targetUPercent=hlNum(targetUVal);
 if(!isFinite(cv)||cv<=0)
  return hlErr('固结系数 cv 无效：请填大于 0 的 cv（单位 m²/年，如软黏土常在 0.5~5 m²/年量级；注意不是 cm²/s）。');
 if(!isFinite(thickM)||thickM<=0)
  return hlErr('土层厚度无效：请填大于 0 的压缩层厚度（单位 m，如 4；双面排水时排水距离自动取一半）。');
 if(!isFinite(timeIn)||timeIn<=0)
  return hlErr('已历时间 t 无效：请填大于 0 的时间（单位按下拉选年或天，如 1 年）。');
 if(!isFinite(targetUPercent)||targetUPercent<=0||targetUPercent>=100)
  return hlErr('目标固结度无效：请填 0~100 之间（不含 0 和 100）的百分数，如 90 表示 U = 90%。');
 const drainM=drainMode==='double'?thickM/2:thickM;
 const timeYears=timeUnit==='day'?timeIn/HL_DAYS_PER_YEAR:timeIn;
 const tv=cv*timeYears/(drainM*drainM);
 const u=hlUFromTv(tv);
 const targetU=targetUPercent/100;
 const tvTarget=hlTvFromU(targetU);
 const tTargetYears=tvTarget*drainM*drainM/cv;
 return{ok:true,cv,drainMode,
  drainLabel:drainMode==='double'?'双面排水':'单面排水',
  thickM,drainM,timeIn,timeUnit,timeYears,
  timeDays:timeYears*HL_DAYS_PER_YEAR,
  tv,u,uPercent:u*100,remainPercent:(1-u)*100,
  formulaSegment:tv<HL_TV_SPLIT?'early':'late',
  targetUPercent,tvTarget,tTargetYears,
  tTargetDays:tTargetYears*HL_DAYS_PER_YEAR,
  targetReached:u>=targetU};}
/* H2 Rankine 主动/被动土压力：gammaVal 土重度 γ（kN/m³），hVal 挡土高度 H（m），
   phiVal 内摩擦角 φ（度，0~45），cVal 黏聚力 c（kPa，可为 0） */
function hlEarthPressure(gammaVal,hVal,phiVal,cVal){
 const gamma=hlNum(gammaVal),hM=hlNum(hVal),phiDeg=hlNum(phiVal),cKpa=hlNum(cVal);
 if(!isFinite(gamma)||gamma<=0)
  return hlErr('土重度 γ 无效：请填大于 0 的重度（单位 kN/m³，如 18；注意不是密度 kg/m³）。');
 if(!isFinite(hM)||hM<=0)
  return hlErr('挡土高度 H 无效：请填大于 0 的墙高（单位 m，如 5）。');
 if(!isFinite(phiDeg)||phiDeg<0||phiDeg>45)
  return hlErr('内摩擦角 φ 无效：请填 0~45 之间的角度（单位度，如砂土约 30°、黏土可低至 0°~15°）。');
 if(!isFinite(cKpa)||cKpa<0)
  return hlErr('黏聚力 c 无效：请填大于等于 0 的黏聚力（单位 kPa，砂土填 0，黏土如 10~30）。');
 const phi=phiDeg*Math.PI/180;
 const ka=Math.pow(Math.tan(Math.PI/4-phi/2),2);
 const kp=Math.pow(Math.tan(Math.PI/4+phi/2),2);
 const sqrtKa=Math.sqrt(ka),sqrtKp=Math.sqrt(kp);
 const z0M=cKpa>0?2*cKpa/(gamma*sqrtKa):0;
 const tensionFull=z0M>=hM;
 let paKnM=0.5*gamma*hM*hM*ka-2*cKpa*hM*sqrtKa+2*cKpa*cKpa/gamma;
 if(tensionFull)paKnM=0;
 const ppKnM=0.5*gamma*hM*hM*kp+2*cKpa*hM*sqrtKp;
 return{ok:true,gamma,hM,phiDeg,cKpa,ka,kp,sqrtKa,sqrtKp,z0M,tensionFull,
  paKnM,ppKnM,
  sigmaABaseKpa:gamma*hM*ka-2*cKpa*sqrtKa,
  sigmaPBaseKpa:gamma*hM*kp+2*cKpa*sqrtKp,
  warning:tensionFull?'临界深度 z0 已不小于墙高 H，墙后土体全高处于张拉区，主动推力按 0 计；实际会开裂进水，不能据此认为墙体不受力，工程上须按规范另行考虑。':''};}
/* H3 Darcy 渗透与临界水力梯度：kVal 渗透系数 k，kUnit cms（cm/s）/ mday（m/day），
   iVal 水力梯度 i（无量纲），aVal 过水断面 A（m²），gsVal 土粒比重 Gs，eVal 孔隙比 e */
function hlSeepage(kVal,kUnit,iVal,aVal,gsVal,eVal){
 if(kUnit!=='cms'&&kUnit!=='mday')
  return hlErr('渗透系数单位无效：请从下拉里选 cm/s 或 m/day（1 cm/s = 864 m/day）。');
 const kIn=hlNum(kVal),iGrad=hlNum(iVal),areaM2=hlNum(aVal),gs=hlNum(gsVal),e=hlNum(eVal);
 if(!isFinite(kIn)||kIn<=0)
  return hlErr('渗透系数 k 无效：请填大于 0 的 k（单位按下拉选，如粉质黏土约 1e-5~1e-4 cm/s、砂土可达 1e-2 cm/s 以上）。');
 if(!isFinite(iGrad)||iGrad<=0)
  return hlErr('水力梯度 i 无效：请填大于 0 的梯度（无量纲，i = 水头差÷渗径长度，如 0.5）。');
 if(!isFinite(areaM2)||areaM2<=0)
  return hlErr('过水断面 A 无效：请填大于 0 的断面面积（单位 m²，如 10）。');
 if(!isFinite(gs)||gs<=1)
  return hlErr('土粒比重 Gs 无效：请填大于 1 的比重（常见约 2.65~2.75，如 2.65）。');
 if(!isFinite(e)||e<=0)
  return hlErr('孔隙比 e 无效：请填大于 0 的孔隙比（无量纲，如 0.65；注意不是孔隙率 n）。');
 const kMday=kUnit==='cms'?kIn*864:kIn;
 const kCms=kMday/864;
 const vMday=kMday*iGrad;
 const qM3Day=vMday*areaM2;
 const icr=(gs-1)/(1+e);
 const fs=icr/iGrad;
 let riskLevel,riskText;
 if(iGrad>=icr){riskLevel='alarm';
  riskText='⚠️ 水力梯度 i 已达到或超过临界梯度 icr，土体可能发生管涌/流土破坏，必须降低梯度或采取反滤、压重等措施。';}
 else if(fs<1.5){riskLevel='low';
  riskText='⚠️ 安全系数 icr÷i 小于 1.5，抗管涌裕度偏低，工程上通常要求更高裕度并按规范校核。';}
 else{riskLevel='ok';
  riskText='安全系数 icr÷i 不小于 1.5，初步判断抗管涌裕度相对充足（仍须按规范结合土类与反滤条件校核）。';}
 return{ok:true,kIn,kUnit,kMday,kCms,iGrad,areaM2,gs,e,
  vMday,vCms:kCms*iGrad,qM3Day,
  qLitersPerSec:qM3Day*1000/86400,
  icr,fs,riskLevel,riskText};}
/* H4 条形基础极限承载力（Terzaghi）：cVal 黏聚力 c（kPa，可为 0），
   phiVal 内摩擦角 φ（度，0~45），gammaVal 土重度 γ（kN/m³），
   dfVal 基础埋深 Df（m，可为 0），bVal 基础宽度 B（m），fsVal 安全系数 FS */
function hlBearing(cVal,phiVal,gammaVal,dfVal,bVal,fsVal){
 const cKpa=hlNum(cVal),phiDeg=hlNum(phiVal),gamma=hlNum(gammaVal),
  dfM=hlNum(dfVal),bM=hlNum(bVal),fs=hlNum(fsVal);
 if(!isFinite(cKpa)||cKpa<0)
  return hlErr('黏聚力 c 无效：请填大于等于 0 的黏聚力（单位 kPa，砂土填 0，黏土如 10~30）。');
 if(!isFinite(phiDeg)||phiDeg<0||phiDeg>45)
  return hlErr('内摩擦角 φ 无效：请填 0~45 之间的角度（单位度，如 30；纯黏土不排水可取 φ = 0）。');
 if(!isFinite(gamma)||gamma<=0)
  return hlErr('土重度 γ 无效：请填大于 0 的重度（单位 kN/m³，如 18；注意不是密度 kg/m³）。');
 if(!isFinite(dfM)||dfM<0)
  return hlErr('基础埋深 Df 无效：请填大于等于 0 的埋深（单位 m，地表基础填 0，如 1.5）。');
 if(!isFinite(bM)||bM<=0)
  return hlErr('基础宽度 B 无效：请填大于 0 的条形基础宽度（单位 m，如 2）。');
 if(!isFinite(fs)||fs<=0)
  return hlErr('安全系数 FS 无效：请填大于 0 的安全系数（无量纲，承载力常用约 2.5~3，如 3）。');
 const phi=phiDeg*Math.PI/180;
 let nq,nc,ngamma;
 if(phiDeg===0){nq=1;nc=5.14;ngamma=0;}
 else{
  nq=Math.exp(Math.PI*Math.tan(phi))*Math.pow(Math.tan(Math.PI/4+phi/2),2);
  nc=(nq-1)/Math.tan(phi);
  ngamma=2*(nq-1)*Math.tan(phi);}
 const qKpa=gamma*dfM;
 const termC=cKpa*nc,termQ=qKpa*nq,termG=0.5*gamma*bM*ngamma;
 const quKpa=termC+termQ+termG;
 return{ok:true,cKpa,phiDeg,gamma,dfM,bM,fs,qKpa,nq,nc,ngamma,
  termC,termQ,termG,quKpa,qaKpa:quKpa/fs,
  warning:fs<1?'安全系数 FS 小于 1，容许承载力超过极限承载力本身，不构成安全裕度，请检查 FS 取值。':''};}
/* H5 固结沉降量（e-log p）：mode nc 正常固结 / oc 超固结 / es 压缩模量法；
   h0Val 土层厚 H0（m），e0Val 初始孔隙比 e0，ccVal 压缩指数 Cc，csVal 回弹指数 Cs，
   sigma0Val 现有有效应力 σ′0（kPa），dsigmaVal 附加应力 Δσ（kPa），
   sigmapVal 先期固结压力 σ′p（kPa），esVal 压缩模量 Es（MPa）；不用项忽略 */
function hlSettlement(mode,h0Val,e0Val,ccVal,csVal,sigma0Val,dsigmaVal,sigmapVal,esVal){
 if(mode!=='nc'&&mode!=='oc'&&mode!=='es')
  return hlErr('计算方法无效：请从下拉里选正常固结（e-log p）、超固结（e-log p）或压缩模量法。');
 const h0M=hlNum(h0Val),e0=hlNum(e0Val),cc=hlNum(ccVal),cs=hlNum(csVal),
  sigma0=hlNum(sigma0Val),dsigma=hlNum(dsigmaVal),sigmap=hlNum(sigmapVal),esMpa=hlNum(esVal);
 if(!isFinite(h0M)||h0M<=0)
  return hlErr('土层厚度 H0 无效：请填大于 0 的压缩层厚度（单位 m，如 4）。');
 if(!isFinite(dsigma)||dsigma<=0)
  return hlErr('附加应力 Δσ 无效：请填大于 0 的应力增量（单位 kPa，如 40）。');
 if(mode==='es'){
  if(!isFinite(esMpa)||esMpa<=0)
   return hlErr('压缩模量 Es 无效：请填大于 0 的压缩模量（单位 MPa，如 5；注意不是 kPa）。');
  const sM=dsigma*h0M/(esMpa*1000);
  return{ok:true,mode,branch:'es',branchLabel:'压缩模量法',
   h0M,dsigma,esMpa,sM,sMm:sM*1000};}
 if(!isFinite(e0)||e0<=0)
  return hlErr('初始孔隙比 e0 无效：请填大于 0 的孔隙比（无量纲，如 0.9；注意不是孔隙率 n）。');
 if(!isFinite(cc)||cc<=0)
  return hlErr('压缩指数 Cc 无效：请填大于 0 的压缩指数（无量纲，软黏土常约 0.2~0.5，如 0.36）。');
 if(!isFinite(sigma0)||sigma0<=0)
  return hlErr('现有有效应力 σ′0 无效：请填大于 0 的土层中点自重有效应力（单位 kPa，如 80）。');
 const factor=h0M/(1+e0);
 if(mode==='nc'){
  const sM=factor*cc*Math.log10((sigma0+dsigma)/sigma0);
  return{ok:true,mode,branch:'nc',branchLabel:'正常固结（e-log p）',
   h0M,e0,cc,sigma0,dsigma,factor,sM,sMm:sM*1000};}
 if(!isFinite(cs)||cs<=0)
  return hlErr('回弹指数 Cs 无效：请填大于 0 的回弹（再压缩）指数（无量纲，常约为 Cc 的 1/10~1/5，如 0.04）。');
 if(!isFinite(sigmap)||sigmap<=0)
  return hlErr('先期固结压力 σ′p 无效：请填大于 0 的先期固结压力（单位 kPa，如 120）。');
 if(sigmap<sigma0)
  return hlErr('先期固结压力 σ′p 小于现有有效应力 σ′0，这不是超固结状态（OCR < 1 为欠固结）；请核对数值，或改用正常固结方法估算。');
 const ocr=sigmap/sigma0;
 if(sigma0+dsigma<=sigmap){
  const sM=factor*cs*Math.log10((sigma0+dsigma)/sigma0);
  return{ok:true,mode,branch:'oc-recompression',
   branchLabel:'超固结且未越过 σ′p（全程按 Cs）',
   h0M,e0,cc,cs,sigma0,dsigma,sigmap,ocr,factor,sM,sMm:sM*1000};}
 const partCs=factor*cs*Math.log10(sigmap/sigma0);
 const partCc=factor*cc*Math.log10((sigma0+dsigma)/sigmap);
 const sM=partCs+partCc;
 return{ok:true,mode,branch:'oc-crossing',
  branchLabel:'超固结且越过 σ′p（Cs 与 Cc 分段相加）',
  h0M,e0,cc,cs,sigma0,dsigma,sigmap,ocr,factor,partCs,partCc,sM,sMm:sM*1000};}
const __hl={hlConsolidation,hlEarthPressure,hlSeepage,hlBearing,hlSettlement,
 hlFmt,hlUFromTv,hlTvFromU,HL_TV_SPLIT,HL_U_SPLIT,HL_DAYS_PER_YEAR};
if(typeof window!=='undefined')window.__hl=__hl;
if(typeof module!=='undefined'&&module.exports)module.exports=__hl;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#hl-panel')){
function hlWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_hl_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_hl_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const hlG=id=>$('#'+id).value;
/* H1 */
hlWire('cons',['hl-cons-cv','hl-cons-drain','hl-cons-thick','hl-cons-time','hl-cons-time-unit','hl-cons-target'],'hl-cons-run','hl-cons-copy','hl-cons-status','hl-cons-out',()=>{
 const r=hlConsolidation(hlG('hl-cons-cv'),hlG('hl-cons-drain'),hlG('hl-cons-thick'),hlG('hl-cons-time'),hlG('hl-cons-time-unit'),hlG('hl-cons-target'));
 if(!r.ok)return{error:r.error};
 return '一维固结：时间因数 Tv = cv·t÷H²，平均固结度 U 按近似式（Tv < 0.2827 用 √(4Tv÷π)，否则用 1−(8÷π²)exp(−π²Tv÷4)）\n'
  +'cv = '+hlFmt(r.cv,4)+' m²/年，'+r.drainLabel+'：层厚 '+hlFmt(r.thickM,4)+' m，排水距离 H = '+hlFmt(r.drainM,4)+' m\n'
  +'已历时间 t = '+hlFmt(r.timeYears,4)+' 年（约 '+hlFmt(r.timeDays,2)+' 天，1 年按 365 天换算）\n'
  +'Tv = '+hlFmt(r.cv,4)+' × '+hlFmt(r.timeYears,4)+' ÷ '+hlFmt(r.drainM,4)+'² = '+hlFmt(r.tv,4)+'，U ≈ '+hlFmt(r.uPercent,2)+'%（'+(r.formulaSegment==='early'?'早期段近似式':'后期段近似式')+'），尚余约 '+hlFmt(r.remainPercent,2)+'% 未固结\n'
  +'达到目标 U = '+hlFmt(r.targetUPercent,2)+'% 需 Tv ≈ '+hlFmt(r.tvTarget,4)+'，所需时间约 '+hlFmt(r.tTargetYears,4)+' 年（约 '+hlFmt(r.tTargetDays,1)+' 天）'+(r.targetReached?'，按已历时间判断已达到该目标。':'，按已历时间判断尚未达到该目标。')+'\n'
  +'注：教学估算。实际固结还受排水边界、加载过程与 cv 随应力变化影响，工程沉降预测须结合勘察参数与规范方法。';
},'固结度与沉降时间计算完成。');
/* H2 */
hlWire('earth',['hl-earth-gamma','hl-earth-h','hl-earth-phi','hl-earth-c'],'hl-earth-run','hl-earth-copy','hl-earth-status','hl-earth-out',()=>{
 const r=hlEarthPressure(hlG('hl-earth-gamma'),hlG('hl-earth-h'),hlG('hl-earth-phi'),hlG('hl-earth-c'));
 if(!r.ok)return{error:r.error};
 return 'Rankine 土压力（竖直墙背、水平填土面、无墙摩擦）：Ka = tan²(45°−φ÷2)，Kp = tan²(45°+φ÷2)\n'
  +'γ = '+hlFmt(r.gamma,4)+' kN/m³，H = '+hlFmt(r.hM,4)+' m，φ = '+hlFmt(r.phiDeg,4)+'°，c = '+hlFmt(r.cKpa,4)+' kPa\n'
  +'Ka = '+hlFmt(r.ka,4)+'，Kp = '+hlFmt(r.kp,4)+'（Ka×Kp = 1）\n'
  +(r.cKpa>0?'临界深度 z0 = 2c÷(γ√Ka) = '+hlFmt(r.z0M,4)+' m（z0 以上为张拉区，按开裂不计）\n':'c = 0，无张拉区，主动压力沿深度三角形分布，合力作用点在墙底以上 H÷3 = '+hlFmt(r.hM/3,4)+' m 处\n')
  +'主动总推力 Pa = ½γH²Ka − 2cH√Ka + 2c²÷γ = '+hlFmt(r.paKnM,4)+' kN/m，墙底主动压力强度 σa = '+hlFmt(r.sigmaABaseKpa,4)+' kPa\n'
  +'被动总抗力 Pp = ½γH²Kp + 2cH√Kp = '+hlFmt(r.ppKnM,4)+' kN/m，墙底被动压力强度 σp = '+hlFmt(r.sigmaPBaseKpa,4)+' kPa\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：教学估算。实际挡土结构还须考虑墙摩擦、填土坡面、水压力与地震等，按规范校核。';
},'Rankine 土压力计算完成。');
/* H3 */
hlWire('seep',['hl-seep-k','hl-seep-k-unit','hl-seep-i','hl-seep-a','hl-seep-gs','hl-seep-e'],'hl-seep-run','hl-seep-copy','hl-seep-status','hl-seep-out',()=>{
 const r=hlSeepage(hlG('hl-seep-k'),hlG('hl-seep-k-unit'),hlG('hl-seep-i'),hlG('hl-seep-a'),hlG('hl-seep-gs'),hlG('hl-seep-e'));
 if(!r.ok)return{error:r.error};
 return 'Darcy 渗透：渗流速度 v = k·i，流量 Q = v·A（1 cm/s = 864 m/day）\n'
  +'k = '+hlFmt(r.kCms,8)+' cm/s = '+hlFmt(r.kMday,6)+' m/day，水力梯度 i = '+hlFmt(r.iGrad,4)+'，过水断面 A = '+hlFmt(r.areaM2,4)+' m²\n'
  +'v = '+hlFmt(r.vMday,6)+' m/day（'+hlFmt(r.vCms,8)+' cm/s），Q = '+hlFmt(r.qM3Day,4)+' m³/day（约 '+hlFmt(r.qLitersPerSec,4)+' L/s）\n'
  +'临界梯度 icr = (Gs−1)÷(1+e) = ('+hlFmt(r.gs,4)+'−1)÷(1+'+hlFmt(r.e,4)+') = '+hlFmt(r.icr,4)+'，安全系数 icr÷i = '+hlFmt(r.fs,4)+'\n'
  +r.riskText+'\n'
  +'注：教学估算。管涌判别还与土的级配、反滤层与出逸条件有关，工程上须按规范校核。';
},'Darcy 渗透与临界梯度计算完成。');
/* H4 */
hlWire('bear',['hl-bear-c','hl-bear-phi','hl-bear-gamma','hl-bear-df','hl-bear-b','hl-bear-fs'],'hl-bear-run','hl-bear-copy','hl-bear-status','hl-bear-out',()=>{
 const r=hlBearing(hlG('hl-bear-c'),hlG('hl-bear-phi'),hlG('hl-bear-gamma'),hlG('hl-bear-df'),hlG('hl-bear-b'),hlG('hl-bear-fs'));
 if(!r.ok)return{error:r.error};
 return '条形基础极限承载力 qu = cNc + qNq + 0.5γBNγ（Terzaghi 形式；Nq、Nc 用 Prandtl/Reissner 式，Nγ 用 Vesic 式 2(Nq−1)tanφ）\n'
  +'c = '+hlFmt(r.cKpa,4)+' kPa，φ = '+hlFmt(r.phiDeg,4)+'°，γ = '+hlFmt(r.gamma,4)+' kN/m³，埋深 Df = '+hlFmt(r.dfM,4)+' m，宽度 B = '+hlFmt(r.bM,4)+' m\n'
  +'承载力系数：Nc = '+hlFmt(r.nc,4)+'，Nq = '+hlFmt(r.nq,4)+'，Nγ = '+hlFmt(r.ngamma,4)+'；基底以上土压力 q = γDf = '+hlFmt(r.qKpa,4)+' kPa\n'
  +'三项分量：cNc = '+hlFmt(r.termC,2)+' kPa，qNq = '+hlFmt(r.termQ,2)+' kPa，0.5γBNγ = '+hlFmt(r.termG,2)+' kPa\n'
  +'极限承载力 qu = '+hlFmt(r.quKpa,2)+' kPa，容许承载力 qa = qu÷FS = '+hlFmt(r.quKpa,2)+' ÷ '+hlFmt(r.fs,4)+' = '+hlFmt(r.qaKpa,2)+' kPa\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：教学估算。各家 Nγ 公式差异较大（本项用 Vesic 式）；实际地基承载力须按勘察资料与规范（深度/宽度修正、地下水等）确定。';
},'条形基础承载力计算完成。');
/* H5 */
hlWire('sett',['hl-sett-mode','hl-sett-h0','hl-sett-e0','hl-sett-cc','hl-sett-cs','hl-sett-sigma0','hl-sett-dsigma','hl-sett-sigmap','hl-sett-es'],'hl-sett-run','hl-sett-copy','hl-sett-status','hl-sett-out',()=>{
 const r=hlSettlement(hlG('hl-sett-mode'),hlG('hl-sett-h0'),hlG('hl-sett-e0'),hlG('hl-sett-cc'),hlG('hl-sett-cs'),hlG('hl-sett-sigma0'),hlG('hl-sett-dsigma'),hlG('hl-sett-sigmap'),hlG('hl-sett-es'));
 if(!r.ok)return{error:r.error};
 if(r.branch==='es')
  return '压缩模量法沉降 s = Δσ·H÷Es\n'
   +'Δσ = '+hlFmt(r.dsigma,4)+' kPa，H = '+hlFmt(r.h0M,4)+' m，Es = '+hlFmt(r.esMpa,4)+' MPa（= '+hlFmt(r.esMpa*1000,4)+' kPa）\n'
   +'s = '+hlFmt(r.dsigma,4)+' × '+hlFmt(r.h0M,4)+' ÷ '+hlFmt(r.esMpa*1000,4)+' = '+hlFmt(r.sM,4)+' m = '+hlFmt(r.sMm,2)+' mm\n'
   +'注：教学估算。Es 随应力水平变化，实际分层总和法须按各层应力范围取 Es 并按规范修正。';
 let head='固结沉降量（e-log p）：'+r.branchLabel+'\n'
  +'H0 = '+hlFmt(r.h0M,4)+' m，e0 = '+hlFmt(r.e0,4)+'，Cc = '+hlFmt(r.cc,4)
  +(r.mode==='oc'?'，Cs = '+hlFmt(r.cs,4)+'，σ′p = '+hlFmt(r.sigmap,4)+' kPa，OCR = σ′p÷σ′0 = '+hlFmt(r.ocr,4):'')
  +'，σ′0 = '+hlFmt(r.sigma0,4)+' kPa，Δσ = '+hlFmt(r.dsigma,4)+' kPa，H0÷(1+e0) = '+hlFmt(r.factor,4)+' m\n';
 if(r.branch==='nc')
  head+='s = H0÷(1+e0)·Cc·log10((σ′0+Δσ)÷σ′0) = '+hlFmt(r.factor,4)+' × '+hlFmt(r.cc,4)+' × log10('+hlFmt((r.sigma0+r.dsigma)/r.sigma0,4)+') = '+hlFmt(r.sM,4)+' m = '+hlFmt(r.sMm,2)+' mm\n';
 else if(r.branch==='oc-recompression')
  head+='σ′0+Δσ = '+hlFmt(r.sigma0+r.dsigma,4)+' kPa ≤ σ′p，全程再压缩：s = H0÷(1+e0)·Cs·log10((σ′0+Δσ)÷σ′0) = '+hlFmt(r.sM,4)+' m = '+hlFmt(r.sMm,2)+' mm\n';
 else
  head+='σ′0+Δσ = '+hlFmt(r.sigma0+r.dsigma,4)+' kPa > σ′p，分段相加：Cs 段 '+hlFmt(r.partCs*1000,2)+' mm + Cc 段 '+hlFmt(r.partCc*1000,2)+' mm = '+hlFmt(r.sM,4)+' m = '+hlFmt(r.sMm,2)+' mm\n';
 return head+'注：教学估算。实际沉降须分层计算并考虑次固结与施工加载过程，按勘察参数与规范校核。';
},'固结沉降量计算完成。');
}
/* ===== 环境与碳排：碳排放量估算/室内 CO2 稳态浓度/噪声叠加与距离衰减/
   空气质量分指数 IAQI（HJ 633）/水体 BOD 衰减与溶解氧亏缺（Streeter-Phelps）
   （2027-01-02 06点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 hl 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：
   I1 碳排放：排放量 = 活动量 × 排放因子。预设因子仅为示例口径、可在因子框改：
   电网电 0.5703 kgCO2/kWh（示例因子，各地各年不同，须按当地当年公布值替换）、
   汽油 2.31 kg/L、柴油 2.68 kg/L、天然气 2.16 kg/m³（均为燃烧直接排放量级示例，
   不含上游与非 CO2 温室气体全生命周期口径）。等效树木按 21 kgCO2/棵·年示例口径。
   I2 室内 CO2 稳态（充分混合、稳态质量守恒）：C = C_out + G/Q（浓度以体积分数计，
   G 填 L/s、Q 填 L/s，增量 ppm = G/Q×10^6）；G 可按人数×每人产生量估算
   （默认每人 0.005 L/s，静坐轻活动量级示例，可改）或直接填 G。
   1000 ppm 为常用通风参考阈值（非健康限值保证）；反算目标浓度所需新风
   Q_req = G×10^6/(C_target − C_out)，目标不高于室外浓度时靠通风无法达到。
   I3 噪声：多声源能量叠加 L = 10log10(Σ10^(Li/10))（非算术相加，两个等强声源
   只比单个高约 3.01 dB）；点声源自由场距离衰减 L2 = L1 − 20log10(r2/r1)
   （距离翻倍约降 6.02 dB；近场、反射面与指向性未计）。
   I4 IAQI（中国 HJ 633 分段线性）：IAQI = IAQI_lo + (IAQI_hi−IAQI_lo)×
   (C−C_lo)/(C_hi−C_lo)，断点表写死公开标准值（见 IM_IAQI_TABLE，含平均时间与单位）；
   超最高断点封顶 500 并标注。单项计算只能给出该污染物分指数，
   首要污染物须与其它污染物分指数比较后确定（IAQI≤50 时无首要污染物）。
   I5 Streeter-Phelps 简化：BOD L(t)=L0·e^(−kd·t)；氧亏缺
   D(t)=kd·L0/(ka−kd)·(e^(−kd·t)−e^(−ka·t))+D0·e^(−ka·t)，
   ka=kd 时用极限式 D=(kd·L0·t+D0)e^(−kd·t)；DO=DOsat−D（DOsat 用户填，
   默认 9.1 mg/L 约 20℃ 清水饱和量级，须按水温/盐度/气压修正）。
   临界点：D 在 t=0 处导数 kd·L0−ka·D0≤0 时亏缺单调减小、临界点在 t=0；
   否则 tc=ln[(ka/kd)(1−D0(ka−kd)/(kd·L0))]/(ka−kd)，
   ka=kd 时 tc=(L0−D0)/(kd·L0)。均为教学估算，不代替环评/设计校核。 */
const imErr=error=>({ok:false,error});
function imNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function imFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
/* I1 预设排放因子（示例口径）：factor 单位 kgCO2e/活动单位 */
const IM_CARBON_PRESETS={
 grid:{label:'电网电（示例因子）',factor:0.5703,activityUnit:'kWh',factorUnit:'kgCO2/kWh'},
 gasoline:{label:'汽油（燃烧示例）',factor:2.31,activityUnit:'L',factorUnit:'kgCO2/L'},
 diesel:{label:'柴油（燃烧示例）',factor:2.68,activityUnit:'L',factorUnit:'kgCO2/L'},
 gas:{label:'天然气（燃烧示例）',factor:2.16,activityUnit:'m³',factorUnit:'kgCO2/m³'},
 custom:{label:'自定义因子',factor:null,activityUnit:'活动单位',factorUnit:'kgCO2e/活动单位'}};
const IM_TREE_KG_PER_YEAR=21; /* 等效树木年吸收示例口径 kgCO2/棵·年 */
/* I1 碳排放量估算：activityVal 活动量（单位随预设），factorVal 排放因子
   （kgCO2e/活动单位，以因子框为准，预设只负责填入示例值） */
function imCarbon(activityVal,factorVal){
 const activity=imNum(activityVal),factor=imNum(factorVal);
 if(!isFinite(activity)||activity<0)
  return imErr('活动量无效：请填大于等于 0 的活动量（电填 kWh、油填 L、天然气填 m³，如用电 1000 kWh）。');
 if(!isFinite(factor)||factor<0)
  return imErr('排放因子无效：请填大于等于 0 的因子（单位 kgCO2e/活动单位，如电网电示例因子 0.5703 kgCO2/kWh，须按当地当年公布值替换）。');
 const kg=activity*factor;
 return{ok:true,activity,factor,kg,tonnes:kg/1000,
  trees:kg/IM_TREE_KG_PER_YEAR,treeKgPerYear:IM_TREE_KG_PER_YEAR};}
/* I2 室内 CO2 稳态浓度：cOutVal 室外浓度（ppm），mode people 按人数/direct 直接填 G，
   peopleVal 人数，perPersonVal 每人 CO2 产生量（L/s），gVal 直接产生量 G（L/s），
   qVal 新风量 Q（L/s），targetVal 目标浓度（ppm）；不用项忽略 */
function imIndoorCO2(cOutVal,mode,peopleVal,perPersonVal,gVal,qVal,targetVal){
 if(mode!=='people'&&mode!=='direct')
  return imErr('产生量口径无效：请从下拉里选按人数估算，或直接填产生量 G。');
 const cOut=imNum(cOutVal),q=imNum(qVal),target=imNum(targetVal);
 if(!isFinite(cOut)||cOut<0)
  return imErr('室外 CO2 浓度无效：请填大于等于 0 的室外浓度（单位 ppm，如 420）。');
 if(!isFinite(q)||q<=0)
  return imErr('新风量 Q 无效：请填大于 0 的新风量（单位 L/s，如 100；Q = 0 时稳态浓度不存在，室内浓度会持续累积）。');
 if(!isFinite(target)||target<=0)
  return imErr('目标浓度无效：请填大于 0 的目标室内浓度（单位 ppm，如 800）。');
 let people=null,perPerson=null,g;
 if(mode==='people'){
  people=imNum(peopleVal);perPerson=imNum(perPersonVal);
  if(!isFinite(people)||people<0)
   return imErr('人数无效：请填大于等于 0 的人数（如 10；无人时填 0）。');
  if(!isFinite(perPerson)||perPerson<=0)
   return imErr('每人 CO2 产生量无效：请填大于 0 的产生量（单位 L/s·人，静坐轻活动量级示例约 0.005，可按活动强度改）。');
  g=people*perPerson;
 }else{
  g=imNum(gVal);
  if(!isFinite(g)||g<0)
   return imErr('CO2 产生量 G 无效：请填大于等于 0 的产生量（单位 L/s，如 10 人约 0.05 L/s）。');
 }
 const deltaPpm=g/q*1e6;
 const c=cOut+deltaPpm;
 let level,levelText;
 if(c>1000){level='high';
  levelText='⚠️ 室内浓度已超过 1000 ppm 常用通风参考阈值，建议加强通风（增大新风量或减少室内人数/产生源）。';}
 else if(c>800){level='mid';
  levelText='室内浓度在 800~1000 ppm 之间，未超过 1000 ppm 常用参考阈值，但已偏高，可考虑适当加强通风。';}
 else{level='ok';
  levelText='室内浓度不超过 800 ppm，按常用通风参考口径较充足（1000 ppm 为参考阈值，非健康限值保证）。';}
 let qRequired=null,qNote='';
 if(g===0){qRequired=0;qNote='无室内 CO2 产生源（G = 0），稳态浓度即室外浓度，无需为稀释 CO2 额外新风。';}
 else if(target<=cOut){qNote='目标浓度不高于室外浓度，仅靠引入室外新风无法达到（稳态浓度恒高于室外浓度），请调高目标或考虑净化/吸附。';}
 else qRequired=g*1e6/(target-cOut);
 return{ok:true,cOut,mode,people,perPerson,g,q,target,deltaPpm,c,level,levelText,
  qRequired,qNote,
  qPerPerson:(people!==null&&people>0)?q/people:null,
  qRequiredPerPerson:(qRequired!==null&&people!==null&&people>0)?qRequired/people:null};}
/* I3 噪声叠加与距离衰减：listVal 声源声级列表（逗号/空格分隔，dB），
   l1Val 参考点声级（dB），r1Val 参考距离（m），r2Val 目标距离（m） */
function imNoise(listVal,l1Val,r1Val,r2Val){
 const raw=listVal===null||listVal===undefined?'':String(listVal).trim();
 if(raw==='')
  return imErr('声源列表为空：请填至少一个声级（单位 dB，多个用逗号分隔，如 80,80）。');
 const tokens=raw.split(/[,，、;；\s]+/).filter(s=>s!=='');
 if(tokens.length===0)
  return imErr('声源列表为空：请填至少一个声级（单位 dB，多个用逗号分隔，如 80,80）。');
 if(tokens.length>100)
  return imErr('声源个数过多：最多填 100 个声级，请合并同类声源后再算。');
 const levels=[];
 for(let i=0;i<tokens.length;i++){
  const v=Number(tokens[i]);
  if(!isFinite(v)||v<-50||v>200)
   return imErr('声源列表第 '+(i+1)+' 项「'+tokens[i]+'」无效：每项须为 −50~200 之间的声级数值（单位 dB，如 80），请检查分隔符与数字。');
  levels.push(v);}
 const l1=imNum(l1Val),r1=imNum(r1Val),r2=imNum(r2Val);
 if(!isFinite(l1)||l1<-50||l1>200)
  return imErr('参考点声级 L1 无效：请填 −50~200 之间的声级（单位 dB，如 80）。');
 if(!isFinite(r1)||r1<=0)
  return imErr('参考距离 r1 无效：请填大于 0 的距离（单位 m，如 1）。');
 if(!isFinite(r2)||r2<=0)
  return imErr('目标距离 r2 无效：请填大于 0 的距离（单位 m，如 10；距离翻倍点声源约降 6.02 dB）。');
 let energy=0,maxLevel=levels[0];
 levels.forEach(v=>{energy+=Math.pow(10,v/10);if(v>maxLevel)maxLevel=v;});
 const synth=10*Math.log10(energy);
 const attenuated=l1-20*Math.log10(r2/r1);
 return{ok:true,levels,count:levels.length,synth,maxLevel,
  aboveMax:synth-maxLevel,l1,r1,r2,attenuated,deltaDb:attenuated-l1,
  warning:r2<r1?'目标距离小于参考距离，声级按点声源公式升高；越靠近声源近场效应越明显，公式可能高估，实测为准。':''};}
/* I4 HJ 633 断点表：conc 为浓度断点，iaqi 对应分指数断点 */
const IM_IAQI_TABLE={
 pm25:{label:'PM2.5（24 小时平均）',unit:'µg/m³',
  conc:[0,35,75,115,150,250,350,500],iaqi:[0,50,100,150,200,300,400,500]},
 pm10:{label:'PM10（24 小时平均）',unit:'µg/m³',
  conc:[0,50,150,250,350,420,500,600],iaqi:[0,50,100,150,200,300,400,500]},
 so2:{label:'SO2（24 小时平均）',unit:'µg/m³',
  conc:[0,50,150,475,800,1600,2100,2620],iaqi:[0,50,100,150,200,300,400,500]},
 no2:{label:'NO2（24 小时平均）',unit:'µg/m³',
  conc:[0,40,80,180,280,565,750,940],iaqi:[0,50,100,150,200,300,400,500]},
 o3:{label:'O3（1 小时平均）',unit:'µg/m³',
  conc:[0,160,200,300,400,800,1000,1200],iaqi:[0,50,100,150,200,300,400,500]},
 co:{label:'CO（24 小时平均）',unit:'mg/m³',
  conc:[0,2,4,14,24,36,48,60],iaqi:[0,50,100,150,200,300,400,500]}};
function imIAQIGrade(iaqiRounded){
 if(iaqiRounded<=50)return{level:1,levelLabel:'一级（优）'};
 if(iaqiRounded<=100)return{level:2,levelLabel:'二级（良）'};
 if(iaqiRounded<=150)return{level:3,levelLabel:'三级（轻度污染）'};
 if(iaqiRounded<=200)return{level:4,levelLabel:'四级（中度污染）'};
 if(iaqiRounded<=300)return{level:5,levelLabel:'五级（重度污染）'};
 return{level:6,levelLabel:'六级（严重污染）'};}
/* I4 空气质量分指数 IAQI：pollutantKey 见 IM_IAQI_TABLE，concVal 浓度
   （单位随污染物：颗粒物/SO2/NO2/O3 填 µg/m³，CO 填 mg/m³） */
function imIAQI(pollutantKey,concVal){
 const spec=IM_IAQI_TABLE[pollutantKey];
 if(!spec)
  return imErr('污染物无效：请从下拉里选 PM2.5、PM10、SO2、NO2、O3（1 小时）或 CO，并注意各自平均时间与单位。');
 const conc=imNum(concVal);
 if(!isFinite(conc)||conc<0)
  return imErr('浓度无效：请填大于等于 0 的'+spec.label+'浓度（单位 '+spec.unit+'，如 PM2.5 填 75 µg/m³、CO 填 4 mg/m³）。');
 const bp=spec.conc,ip=spec.iaqi,top=bp.length-1;
 let iaqi,capped=false,segment=null;
 if(conc>=bp[top]){iaqi=500;capped=conc>bp[top];segment=top-1;}
 else{
  for(let i=0;i<top;i++){
   if(conc>=bp[i]&&conc<=bp[i+1]){
    segment=i;
    iaqi=ip[i]+(ip[i+1]-ip[i])*(conc-bp[i])/(bp[i+1]-bp[i]);
    break;}}}
 const iaqiRounded=Math.round(iaqi);
 const grade=imIAQIGrade(iaqiRounded);
 return{ok:true,pollutantKey,label:spec.label,unit:spec.unit,conc,
  iaqi,iaqiRounded,capped,segment,
  segConcLo:bp[segment],segConcHi:bp[segment+1],
  segIaqiLo:ip[segment],segIaqiHi:ip[segment+1],
  level:grade.level,levelLabel:grade.levelLabel,
  primaryNote:iaqiRounded>50
   ?'单项 IAQI 已超过 50：若该污染物分指数在全部污染物中最高，它即为首要污染物（须与其余污染物分指数比较后确定）。'
   :'单项 IAQI 不超过 50：按 HJ 633 口径此时无首要污染物。'};}
/* I5 Streeter-Phelps：l0Val 初始 BOD L0（mg/L），kdVal 耗氧系数 kd（/d），
   kaVal 复氧系数 ka（/d），d0Val 初始氧亏缺 D0（mg/L），
   doSatVal 饱和溶解氧 DOsat（mg/L），tVal 时间 t（d） */
function imStreeterPhelps(l0Val,kdVal,kaVal,d0Val,doSatVal,tVal){
 const l0=imNum(l0Val),kd=imNum(kdVal),ka=imNum(kaVal),
  d0=imNum(d0Val),doSat=imNum(doSatVal),t=imNum(tVal);
 if(!isFinite(l0)||l0<0)
  return imErr('初始 BOD L0 无效：请填大于等于 0 的初始 BOD（单位 mg/L，如 20）。');
 if(!isFinite(kd)||kd<=0)
  return imErr('耗氧系数 kd 无效：请填大于 0 的 kd（单位 /d，如 0.2；温度越高 kd 一般越大）。');
 if(!isFinite(ka)||ka<=0)
  return imErr('复氧系数 ka 无效：请填大于 0 的 ka（单位 /d，如 0.4；与水深、流速和温度有关）。');
 if(!isFinite(d0)||d0<0)
  return imErr('初始氧亏缺 D0 无效：请填大于等于 0 的初始亏缺（单位 mg/L，D0 = DOsat − 初始 DO，如 2）。');
 if(!isFinite(doSat)||doSat<=0)
  return imErr('饱和溶解氧 DOsat 无效：请填大于 0 的饱和值（单位 mg/L，默认 9.1 约为 20℃ 清水量级，须按水温/盐度/气压修正）。');
 if(!isFinite(t)||t<0)
  return imErr('时间 t 无效：请填大于等于 0 的时间（单位 d，如 5；t = 0 为排放断面）。');
 const equalK=Math.abs(ka-kd)<=1e-12;
 function deficitAt(tt){
  if(equalK)return(kd*l0*tt+d0)*Math.exp(-kd*tt);
  return kd*l0/(ka-kd)*(Math.exp(-kd*tt)-Math.exp(-ka*tt))+d0*Math.exp(-ka*tt);}
 const bod=l0*Math.exp(-kd*t);
 const deficit=deficitAt(t);
 const dissolvedOxygen=doSat-deficit;
 /* 临界点：t=0 处亏缺导数 kd·L0−ka·D0≤0 时亏缺单调减小，最大值在 t=0 */
 let tc,dc,criticalAtStart;
 if(l0===0||kd*l0-ka*d0<=0){tc=0;dc=d0;criticalAtStart=true;}
 else if(equalK){tc=(l0-d0)/(kd*l0);dc=deficitAt(tc);criticalAtStart=false;}
 else{
  const arg=(ka/kd)*(1-d0*(ka-kd)/(kd*l0));
  tc=Math.log(arg)/(ka-kd);dc=deficitAt(tc);criticalAtStart=false;}
 const doMin=doSat-dc;
 let warning='';
 if(dissolvedOxygen<0||doMin<0)
  warning='算得溶解氧为负，说明该参数组合下水体已进入缺氧/厌氧状态，Streeter-Phelps 简化模型不再适用（实际 DO 不会低于 0），请核对 L0、kd、ka 与 DOsat。';
 else if(d0>doSat)
  warning='初始氧亏缺 D0 大于 DOsat，意味着初始 DO 为负，请核对 D0 与 DOsat 取值。';
 return{ok:true,l0,kd,ka,d0,doSat,t,equalK,bod,deficit,dissolvedOxygen,
  tc,dc,doMin,criticalAtStart,warning};}
const __im={imCarbon,imIndoorCO2,imNoise,imIAQI,imStreeterPhelps,
 imFmt,IM_CARBON_PRESETS,IM_TREE_KG_PER_YEAR,IM_IAQI_TABLE};
if(typeof window!=='undefined')window.__im=__im;
if(typeof module!=='undefined'&&module.exports)module.exports=__im;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#im-panel')){
function imWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_im_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_im_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const imG=id=>$('#'+id).value;
/* I1 预设下拉先于 imWire 注册监听：切换预设时先把示例因子填入因子框，
   随后 imWire 的 change 监听再自动重算；因子框可手工改，以因子框为准 */
$('#im-carbon-preset').addEventListener('change',()=>{
 const preset=IM_CARBON_PRESETS[imG('im-carbon-preset')];
 if(preset&&preset.factor!==null)$('#im-carbon-factor').value=preset.factor;});
imWire('carbon',['im-carbon-preset','im-carbon-activity','im-carbon-factor'],'im-carbon-run','im-carbon-copy','im-carbon-status','im-carbon-out',()=>{
 const preset=IM_CARBON_PRESETS[imG('im-carbon-preset')]||IM_CARBON_PRESETS.custom;
 const r=imCarbon(imG('im-carbon-activity'),imG('im-carbon-factor'));
 if(!r.ok)return{error:r.error};
 return '碳排放量 = 活动量 × 排放因子（'+preset.label+'，因子以因子框为准）\n'
  +'活动量 '+imFmt(r.activity,4)+' '+preset.activityUnit+' × 因子 '+imFmt(r.factor,4)+' '+preset.factorUnit+' = '+imFmt(r.kg,2)+' kg CO2e（约 '+imFmt(r.tonnes,4)+' t CO2e）\n'
  +'等效树木年吸收约 '+imFmt(r.trees,2)+' 棵（按 '+r.treeKgPerYear+' kgCO2/棵·年示例口径，仅作量级换算）\n'
  +'注：预设因子为示例口径（电网电 0.5703 kgCO2/kWh 须按当地当年公布值替换；油/气为燃烧直接排放量级，不含上游全生命周期），正式核算须用适用标准与核查口径。';
},'碳排放量估算完成。');
/* I2 */
imWire('co2',['im-co2-cout','im-co2-mode','im-co2-people','im-co2-per','im-co2-g','im-co2-q','im-co2-target'],'im-co2-run','im-co2-copy','im-co2-status','im-co2-out',()=>{
 const r=imIndoorCO2(imG('im-co2-cout'),imG('im-co2-mode'),imG('im-co2-people'),imG('im-co2-per'),imG('im-co2-g'),imG('im-co2-q'),imG('im-co2-target'));
 if(!r.ok)return{error:r.error};
 return '室内 CO2 稳态浓度 C = C_out + G÷Q（充分混合、稳态质量守恒，增量 ppm = G÷Q×10^6）\n'
  +(r.mode==='people'
   ?'产生量 G = '+imFmt(r.people,4)+' 人 × '+imFmt(r.perPerson,4)+' L/s·人 = '+imFmt(r.g,4)+' L/s'
   :'产生量 G = '+imFmt(r.g,4)+' L/s（直接填）')
  +'，新风量 Q = '+imFmt(r.q,4)+' L/s'+(r.qPerPerson!==null?'（人均新风约 '+imFmt(r.qPerPerson,2)+' L/s·人）':'')+'\n'
  +'室内增量 = '+imFmt(r.deltaPpm,2)+' ppm，C = '+imFmt(r.cOut,2)+' + '+imFmt(r.deltaPpm,2)+' = '+imFmt(r.c,2)+' ppm\n'
  +r.levelText+'\n'
  +(r.qRequired!==null
   ?'达到目标 '+imFmt(r.target,2)+' ppm 需新风量 Q ≈ '+imFmt(r.qRequired,2)+' L/s'+(r.qRequiredPerPerson!==null?'（人均约 '+imFmt(r.qRequiredPerPerson,2)+' L/s·人）':'')+'。'+(r.qNote?' '+r.qNote:'')
   :r.qNote)+'\n'
  +'注：每人产生量 0.005 L/s 为静坐轻活动量级示例（活动强度大时更高）；1000 ppm 为常用通风参考阈值，非健康限值保证；实际浓度受混合均匀度与人员分布影响。';
},'室内 CO2 稳态浓度计算完成。');
/* I3 */
imWire('noise',['im-noise-list','im-noise-l1','im-noise-r1','im-noise-r2'],'im-noise-run','im-noise-copy','im-noise-status','im-noise-out',()=>{
 const r=imNoise(imG('im-noise-list'),imG('im-noise-l1'),imG('im-noise-r1'),imG('im-noise-r2'));
 if(!r.ok)return{error:r.error};
 return '噪声能量叠加 L = 10log10(Σ10^(Li÷10))；点声源距离衰减 L2 = L1 − 20log10(r2÷r1)\n'
  +'声源 '+r.count+' 个：'+r.levels.map(v=>imFmt(v,2)).join('、')+' dB，合成声级 = '+imFmt(r.synth,2)+' dB（最高单源 '+imFmt(r.maxLevel,2)+' dB，叠加高出 '+imFmt(r.aboveMax,2)+' dB）\n'
  +'距离衰减：'+imFmt(r.l1,2)+' dB 在 '+imFmt(r.r1,4)+' m 处，传到 '+imFmt(r.r2,4)+' m 处为 '+imFmt(r.attenuated,2)+' dB（变化 '+imFmt(r.deltaDb,2)+' dB）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：叠加为能量相加而非算术相加（两个等强声源只比单个高约 3.01 dB）；衰减为自由场点声源口径，近场、地面/墙面反射、指向性与空气吸收未计。';
},'噪声叠加与距离衰减计算完成。');
/* I4 */
imWire('iaqi',['im-iaqi-pollutant','im-iaqi-conc'],'im-iaqi-run','im-iaqi-copy','im-iaqi-status','im-iaqi-out',()=>{
 const r=imIAQI(imG('im-iaqi-pollutant'),imG('im-iaqi-conc'));
 if(!r.ok)return{error:r.error};
 return '空气质量分指数 IAQI（HJ 633 分段线性）：'+r.label+'\n'
  +'浓度 '+imFmt(r.conc,4)+' '+r.unit+'，落在断点段 '+imFmt(r.segConcLo,4)+'~'+imFmt(r.segConcHi,4)+' '+r.unit+'（对应 IAQI '+r.segIaqiLo+'~'+r.segIaqiHi+'）\n'
  +'IAQI = '+imFmt(r.iaqi,2)+'（四舍五入 '+r.iaqiRounded+'），等级：'+r.levelLabel+'\n'
  +(r.capped?'⚠️ 浓度已超过最高断点，IAQI 按 500 封顶，实际污染程度超出分指数表上限。\n':'')
  +r.primaryNote+'\n'
  +'注：断点表为 HJ 633 公开标准值，注意平均时间（O3 为 1 小时、其余为 24 小时）与单位（CO 为 mg/m³、其余为 µg/m³）；正式 AQI 须取全部污染物分指数最大值。';
},'IAQI 分指数计算完成。');
/* I5 */
imWire('bod',['im-bod-l0','im-bod-kd','im-bod-ka','im-bod-d0','im-bod-dosat','im-bod-t'],'im-bod-run','im-bod-copy','im-bod-status','im-bod-out',()=>{
 const r=imStreeterPhelps(imG('im-bod-l0'),imG('im-bod-kd'),imG('im-bod-ka'),imG('im-bod-d0'),imG('im-bod-dosat'),imG('im-bod-t'));
 if(!r.ok)return{error:r.error};
 return 'Streeter-Phelps 简化：BOD L(t)=L0·e^(−kd·t)，氧亏缺 D(t)=kd·L0÷(ka−kd)·(e^(−kd·t)−e^(−ka·t))+D0·e^(−ka·t)'+(r.equalK?'（ka = kd，已用极限式 D=(kd·L0·t+D0)e^(−kd·t)）':'')+'，DO = DOsat − D\n'
  +'L0 = '+imFmt(r.l0,4)+' mg/L，kd = '+imFmt(r.kd,4)+' /d，ka = '+imFmt(r.ka,4)+' /d，D0 = '+imFmt(r.d0,4)+' mg/L，DOsat = '+imFmt(r.doSat,4)+' mg/L\n'
  +'t = '+imFmt(r.t,4)+' d 时：BOD L = '+imFmt(r.bod,4)+' mg/L，氧亏缺 D = '+imFmt(r.deficit,4)+' mg/L，DO = '+imFmt(r.dissolvedOxygen,4)+' mg/L\n'
  +(r.criticalAtStart
   ?'临界点在排放断面 t = 0（初始亏缺已最大、之后单调恢复），最大亏缺 '+imFmt(r.dc,4)+' mg/L，最小 DO = '+imFmt(r.doMin,4)+' mg/L\n'
   :'临界点时间 tc ≈ '+imFmt(r.tc,4)+' d，最大亏缺 '+imFmt(r.dc,4)+' mg/L，最小 DO ≈ '+imFmt(r.doMin,4)+' mg/L\n')
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：教学简化模型（单一 BOD 衰减+复氧，未计硝化、沉降、光合与支流汇入）；DOsat 默认 9.1 mg/L 约 20℃ 清水量级，须按水温/盐度/气压修正，kd/ka 须按温度校正。';
},'BOD 衰减与溶解氧亏缺计算完成。');
}
/* ===== 农业与灌溉：作物需水量 ETc/土壤有效水与灌溉定额/滴灌流量与时长/
   施肥量折纯与实物量/喷灌均匀度 CU 与 DU_lq（2027-01-02 08点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 im 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：
   J1 作物需水量 ETc = Kc × ET0（ET0 参考作物蒸散量 mm/d，Kc 作物系数无量纲，
   随作物/生育期/气候变化；预设 Kc 只是示例口径，切换预设填入 Kc 框，
   Kc 框可手工改、计算以 Kc 框为准）。期间总需水 = ETc × 天数（mm）；
   1 亩 = 666.67 m²，1 mm 水深 × 1 亩 = 0.66667 m³/亩。
   J2 土壤有效水：总有效水量 TAW = 1000 × (θFC − θWP) × Zr（θ 为体积含水量小数，
   如 0.32 表示 32%；Zr 根系层深度 m；系数 1000 把 m 换成 mm，TAW 单位 mm）；
   易利用水量 RAW = p × TAW（p 为允许消耗比例 0~1）；当前储水亏缺可直接填 mm，
   或填当前含水量 θnow 按 亏缺 = 1000 × (θFC − θnow) × Zr 算（θnow 高于 θFC 时
   亏缺按 0 计并提示，低于 θWP 时提示已低于凋萎点）。亏缺 ≥ RAW 视为已达灌溉触发点；
   建议灌溉定额 = 补到田间持水量的亏缺量（mm，及折合 m³/亩），未计灌溉水利用系数、
   降雨与地下水补给，实际毛定额须除以灌溉水利用系数。
   J3 滴灌：单滴头控制面积 = Se × Sr（Se 滴头间距 m，Sr 行距 m）；
   灌水强度 I = q ÷ (Se × Sr)（q 滴头流量 L/h；因 1 L/m² = 1 mm，I 单位 mm/h）；
   达到目标灌水深度 d（mm）所需时长 t = d ÷ I（h）；每亩滴头数 = 666.67 ÷ (Se × Sr)，
   每亩总流量 = 每亩滴头数 × q（L/h）。未计压力偏差、堵塞与均匀度折减。
   J4 施肥量折纯：实物肥料量 = 目标养分量 ÷ 养分含量（含量以百分数填，
   如尿素含 N 46% 填 46）；预设含量只是示例口径、以肥料包装标注为准，
   切换预设自动填入目标养分与含量框，含量框可手工改、计算以含量框为准；
   选含多种养分的预设（磷酸二铵/复合肥）时，附带带入的其它养分按预设示例含量
   另行算出（kg/亩与总 kg），施肥计划须把附带养分计入总量、避免重复施用。
   J5 喷灌均匀度：克里斯琴森均匀系数 CU = 100 × (1 − Σ|xi − x̄| ÷ (n·x̄))（%）；
   低四分之一均匀度 DU_lq = 最低 25% 测点均值 ÷ 总均值 × 100（%），
   最低测点个数取 floor(n/4)，n < 4 时无法算 DU_lq 并提示；
   变异系数 CV = 总体标准差 ÷ 均值 × 100（%）。测点水量须为同一时段、
   同一量测口径（如接水杯水深 mm 或水量 mL），负数与非数明确报错。
   均为教学估算，正式灌溉/施肥设计须按当地作物、土壤实测与适用规范校核。 */
const jnErr=error=>({ok:false,error});
function jnNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function jnFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const JN_M2_PER_MU=666.67; /* 1 亩 = 666.67 m² */
const JN_M3_PER_MU_PER_MM=JN_M2_PER_MU/1000; /* 1 mm × 1 亩 = 0.66667 m³/亩 */
/* J1 预设作物系数 Kc（示例口径，中期量级，实际随生育期/品种/气候变化） */
const JN_KC_PRESETS={
 maize:{label:'玉米中期（示例 Kc）',kc:1.20},
 wheat:{label:'小麦中期（示例 Kc）',kc:1.15},
 tomato:{label:'番茄中期（示例 Kc）',kc:1.15},
 lawn:{label:'草坪（示例 Kc）',kc:0.80},
 custom:{label:'自定义 Kc',kc:null}};
/* J1 作物需水量：et0Val 参考蒸散量 ET0（mm/d），kcVal 作物系数（以 Kc 框为准），
   daysVal 天数（d） */
function jnCropWater(et0Val,kcVal,daysVal){
 const et0=jnNum(et0Val),kc=jnNum(kcVal),days=jnNum(daysVal);
 if(!isFinite(et0)||et0<0)
  return jnErr('参考蒸散量 ET0 无效：请填大于等于 0 的 ET0（单位 mm/d，如 5；ET0 由气象数据按 Penman-Monteith 等方法算得，本项不代替 ET0 计算）。');
 if(!isFinite(kc)||kc<=0)
  return jnErr('作物系数 Kc 无效：请填大于 0 的 Kc（无量纲，如玉米中期示例 1.20，须按作物与生育期取值，可用上方预设填入后再改）。');
 if(!isFinite(days)||days<=0)
  return jnErr('天数无效：请填大于 0 的天数（单位 d，如 10；算单日需水填 1）。');
 const etc=kc*et0;
 const totalMm=etc*days;
 return{ok:true,et0,kc,days,etc,totalMm,
  m3PerMuPerDay:etc*JN_M3_PER_MU_PER_MM,
  totalM3PerMu:totalMm*JN_M3_PER_MU_PER_MM,
  m2PerMu:JN_M2_PER_MU,m3PerMuPerMm:JN_M3_PER_MU_PER_MM};}
/* J2 土壤有效水与灌溉定额：thetaFCVal 田间持水量、thetaWPVal 凋萎点含水量
   （均为体积含水量小数），zrVal 根深 Zr（m），pVal 允许消耗比例（0~1），
   mode deficit 直接填亏缺 / theta 填当前含水量，deficitVal 当前储水亏缺（mm），
   thetaNowVal 当前含水量（小数）；不用项忽略 */
function jnSoilWater(thetaFCVal,thetaWPVal,zrVal,pVal,mode,deficitVal,thetaNowVal){
 if(mode!=='deficit'&&mode!=='theta')
  return jnErr('亏缺口径无效：请从下拉里选直接填当前储水亏缺，或填当前含水量由本项算亏缺。');
 const thetaFC=jnNum(thetaFCVal),thetaWP=jnNum(thetaWPVal),
  zr=jnNum(zrVal),p=jnNum(pVal);
 if(!isFinite(thetaFC)||thetaFC<=0||thetaFC>1)
  return jnErr('田间持水量 θFC 无效：请填 0~1 之间的小数（体积含水量，如 0.32 表示 32%，不要填 32）。');
 if(!isFinite(thetaWP)||thetaWP<0||thetaWP>1)
  return jnErr('凋萎点含水量 θWP 无效：请填 0~1 之间的小数（体积含水量，如 0.14 表示 14%，不要填 14）。');
 if(thetaWP>=thetaFC)
  return jnErr('θWP 必须小于 θFC：凋萎点含水量（当前 '+jnFmt(thetaWP,4)+'）不小于田间持水量（当前 '+jnFmt(thetaFC,4)+'）时有效水为零或为负，请核对两个含水量是否填反或单位是否用了百分数。');
 if(!isFinite(zr)||zr<=0)
  return jnErr('根系层深度 Zr 无效：请填大于 0 的根深（单位 m，如 0.6 表示 60 cm，不要填 60）。');
 if(!isFinite(p)||p<=0||p>1)
  return jnErr('允许消耗比例 p 无效：请填 0~1 之间的小数（如 0.5 表示消耗掉一半易利用水即灌溉，不要填 50）。');
 const taw=1000*(thetaFC-thetaWP)*zr;
 const raw=p*taw;
 let deficit=null,thetaNow=null,warning='';
 if(mode==='deficit'){
  deficit=jnNum(deficitVal);
  if(!isFinite(deficit)||deficit<0)
   return jnErr('当前储水亏缺无效：请填大于等于 0 的亏缺（单位 mm，如 54；亏缺为补到田间持水量还差的水深）。');
  if(deficit>taw)
   warning='当前亏缺已超过总有效水量 TAW（'+jnFmt(taw,2)+' mm），意味着根层含水量已低于凋萎点，请核对亏缺数值；定额仍按所填亏缺算。';
 }else{
  thetaNow=jnNum(thetaNowVal);
  if(!isFinite(thetaNow)||thetaNow<0||thetaNow>1)
   return jnErr('当前含水量 θnow 无效：请填 0~1 之间的小数（体积含水量，如 0.23 表示 23%，不要填 23）。');
  deficit=1000*(thetaFC-thetaNow)*zr;
  if(thetaNow>thetaFC){deficit=0;
   warning='当前含水量高于田间持水量，根层已满或有重力水下渗，储水亏缺按 0 计、无需灌溉。';}
  else if(thetaNow<thetaWP)
   warning='当前含水量已低于凋萎点 θWP，作物可能已受旱胁迫，请尽快灌溉并核对含水量实测值。';
 }
 const triggered=deficit>=raw;
 return{ok:true,thetaFC,thetaWP,zr,p,mode,thetaNow,taw,raw,deficit,
  triggered,quotaMm:deficit,
  quotaM3PerMu:deficit*JN_M3_PER_MU_PER_MM,
  remainingMm:taw-deficit,
  triggerTheta:thetaFC-p*(thetaFC-thetaWP),
  warning};}
/* J3 滴灌流量与时长：qVal 滴头流量 q（L/h），seVal 滴头间距 Se（m），
   srVal 行距 Sr（m），dVal 目标灌水深度 d（mm） */
function jnDrip(qVal,seVal,srVal,dVal){
 const q=jnNum(qVal),se=jnNum(seVal),sr=jnNum(srVal),d=jnNum(dVal);
 if(!isFinite(q)||q<=0)
  return jnErr('滴头流量 q 无效：请填大于 0 的滴头流量（单位 L/h，如 2；以滴头额定工作压力下的标称流量为准）。');
 if(!isFinite(se)||se<=0)
  return jnErr('滴头间距 Se 无效：请填大于 0 的间距（单位 m，如 0.3 表示 30 cm，不要填 30）。');
 if(!isFinite(sr)||sr<=0)
  return jnErr('行距 Sr 无效：请填大于 0 的行距（单位 m，如 1.0；一管一行时为毛管间距，一管两行等布置须按每滴头实际控制宽度折算）。');
 if(!isFinite(d)||d<0)
  return jnErr('目标灌水深度 d 无效：请填大于等于 0 的深度（单位 mm，如 20；可与土壤亏缺定额对应）。');
 const areaPerEmitter=se*sr;
 const intensity=q/areaPerEmitter; /* L/(h·m²) 数值上等于 mm/h */
 const hours=d/intensity;
 const emittersPerMu=JN_M2_PER_MU/areaPerEmitter;
 const flowPerMu=emittersPerMu*q; /* L/h/亩 */
 return{ok:true,q,se,sr,d,areaPerEmitter,intensity,hours,
  emittersPerMu,flowPerMu,flowM3PerMuPerHour:flowPerMu/1000,
  volumeM3PerMu:d*JN_M3_PER_MU_PER_MM};}
/* J4 预设肥料养分含量（示例口径，百分数；以包装标注为准）：
   nutrient 为切换预设时填入的目标养分，content 为该养分示例含量 %，
   nutrients 为该肥料所含全部养分示例含量（算附带带入量用） */
const JN_FERT_PRESETS={
 urea:{label:'尿素（含 N 示例）',nutrient:'N',content:46,nutrients:{N:46}},
 dap:{label:'磷酸二铵（含 N/P2O5 示例）',nutrient:'N',content:18,
  nutrients:{N:18,P2O5:46}},
 kcl:{label:'氯化钾（含 K2O 示例）',nutrient:'K2O',content:60,nutrients:{K2O:60}},
 compound:{label:'复合肥 15-15-15（示例）',nutrient:'N',content:15,
  nutrients:{N:15,P2O5:15,K2O:15}},
 custom:{label:'自定义含量',nutrient:null,content:null,nutrients:{}}};
const JN_NUTRIENT_LABELS={N:'氮（N）',P2O5:'磷（P2O5）',K2O:'钾（K2O）'};
/* J4 施肥量折纯：targetVal 目标养分量（kg/亩，纯养分口径），
   contentVal 肥料养分含量（%，以含量框为准），areaVal 面积（亩），
   presetKey 预设键（算附带养分用），nutrient 目标养分键 N/P2O5/K2O */
function jnFertilizer(targetVal,contentVal,areaVal,presetKey,nutrient){
 const preset=JN_FERT_PRESETS[presetKey];
 if(!preset)
  return jnErr('肥料预设无效：请从下拉里选尿素、磷酸二铵、氯化钾、复合肥 15-15-15，或自定义含量。');
 if(!JN_NUTRIENT_LABELS[nutrient])
  return jnErr('目标养分无效：请从下拉里选氮（N）、磷（P2O5）或钾（K2O）。');
 const target=jnNum(targetVal),content=jnNum(contentVal),area=jnNum(areaVal);
 if(!isFinite(target)||target<0)
  return jnErr('目标养分量无效：请填大于等于 0 的纯养分量（单位 kg/亩，如纯氮 10 kg/亩；注意是纯养分不是实物肥料量）。');
 if(!isFinite(content)||content<=0||content>100)
  return jnErr('肥料养分含量无效：请填大于 0 且不超过 100 的百分数（如尿素含 N 46% 填 46，不要填 0.46；以包装标注为准）。');
 if(!isFinite(area)||area<=0)
  return jnErr('面积无效：请填大于 0 的面积（单位亩，如 10；算每亩量填 1）。');
 const presetNutrients=Object.keys(preset.nutrients);
 if(presetNutrients.length>0&&!preset.nutrients[nutrient])
  return jnErr('所选预设「'+preset.label+'」示例含量里不含'+JN_NUTRIENT_LABELS[nutrient]+'：请改选目标养分，或切换为自定义含量后手工填含量。');
 const kgPerMu=target/(content/100);
 const extras=presetNutrients.filter(k=>k!==nutrient).map(k=>({
  nutrient:k,pct:preset.nutrients[k],
  kgPerMu:kgPerMu*preset.nutrients[k]/100,
  totalKg:kgPerMu*area*preset.nutrients[k]/100}));
 return{ok:true,target,content,area,presetKey,nutrient,
  kgPerMu,totalKg:kgPerMu*area,extras};}
/* J5 喷灌均匀度：listVal 各测点水量列表（逗号/空格分隔，同一口径，
   如接水杯水深 mm）；CU 克里斯琴森系数，DU_lq 低四分之一均匀度
   （最低 floor(n/4) 个测点，n<4 时为 null），CV 变异系数（总体标准差口径） */
function jnUniformity(listVal){
 const raw=listVal===null||listVal===undefined?'':String(listVal).trim();
 if(raw==='')
  return jnErr('测点列表为空：请填各测点水量（多个用逗号分隔，如 10,12,14,16，单位同一口径，如接水杯水深 mm）。');
 const tokens=raw.split(/[,，、;；\s]+/).filter(s=>s!=='');
 if(tokens.length===0)
  return jnErr('测点列表为空：请填各测点水量（多个用逗号分隔，如 10,12,14,16，单位同一口径，如接水杯水深 mm）。');
 if(tokens.length>500)
  return jnErr('测点个数过多：最多填 500 个测点，请分区分批计算后再汇总。');
 const values=[];
 for(let i=0;i<tokens.length;i++){
  const v=Number(tokens[i]);
  if(!isFinite(v))
   return jnErr('测点列表第 '+(i+1)+' 项「'+tokens[i]+'」不是数值：每项须为同一口径的水量数值（如 12.5），请检查分隔符与数字。');
  if(v<0)
   return jnErr('测点列表第 '+(i+1)+' 项「'+tokens[i]+'」为负数：测点水量不能为负，请核对量测记录（未接到水的测点填 0）。');
  values.push(v);}
 const n=values.length;
 const mean=values.reduce((a,b)=>a+b,0)/n;
 if(mean===0)
  return jnErr('测点均值为 0（全部测点均为 0）：均匀度公式分母为零、无法计算，请确认喷灌是否正常出水、测点记录是否填错。');
 let sumAbsDev=0,sumSqDev=0,min=values[0],max=values[0];
 values.forEach(v=>{const dev=v-mean;sumAbsDev+=Math.abs(dev);
  sumSqDev+=dev*dev;if(v<min)min=v;if(v>max)max=v;});
 const cu=100*(1-sumAbsDev/(n*mean));
 const std=Math.sqrt(sumSqDev/n); /* 总体标准差 */
 const cv=std/mean*100;
 const sorted=values.slice().sort((a,b)=>a-b);
 const median=n%2===1?sorted[(n-1)/2]:(sorted[n/2-1]+sorted[n/2])/2;
 const lowCount=Math.floor(n/4);
 let duLq=null,lowMean=null,duNote='';
 if(lowCount>=1){
  lowMean=sorted.slice(0,lowCount).reduce((a,b)=>a+b,0)/lowCount;
  duLq=lowMean/mean*100;
 }else{
  duNote='测点数 n = '+n+' 小于 4，无法取低四分之一测点，DU_lq 无法计算（CU 与 CV 仍可参考，建议测点数不少于 16 个再评均匀度）。';
 }
 return{ok:true,values,n,mean,min,max,median,sumAbsDev,cu,std,cv,
  lowCount,lowMean,duLq,duNote};}
const __jn={jnCropWater,jnSoilWater,jnDrip,jnFertilizer,jnUniformity,
 jnFmt,JN_KC_PRESETS,JN_FERT_PRESETS,JN_NUTRIENT_LABELS,
 JN_M2_PER_MU,JN_M3_PER_MU_PER_MM};
if(typeof window!=='undefined')window.__jn=__jn;
if(typeof module!=='undefined'&&module.exports)module.exports=__jn;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#jn-panel')){
function jnWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_jn_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_jn_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const jnG=id=>$('#'+id).value;
/* J1 预设下拉先于 jnWire 注册监听：切换预设时先把示例 Kc 填入 Kc 框，
   随后 jnWire 的 change 监听再自动重算；Kc 框可手工改，以 Kc 框为准 */
$('#jn-etc-preset').addEventListener('change',()=>{
 const preset=JN_KC_PRESETS[jnG('jn-etc-preset')];
 if(preset&&preset.kc!==null)$('#jn-etc-kc').value=preset.kc;});
jnWire('etc',['jn-etc-preset','jn-etc-et0','jn-etc-kc','jn-etc-days'],'jn-etc-run','jn-etc-copy','jn-etc-status','jn-etc-out',()=>{
 const preset=JN_KC_PRESETS[jnG('jn-etc-preset')]||JN_KC_PRESETS.custom;
 const r=jnCropWater(jnG('jn-etc-et0'),jnG('jn-etc-kc'),jnG('jn-etc-days'));
 if(!r.ok)return{error:r.error};
 return '作物需水量 ETc = Kc × ET0（'+preset.label+'，Kc 以 Kc 框为准）\n'
  +'ETc = '+jnFmt(r.kc,4)+' × '+jnFmt(r.et0,4)+' mm/d = '+jnFmt(r.etc,4)+' mm/d（折合 '+jnFmt(r.m3PerMuPerDay,4)+' m³/亩·d）\n'
  +jnFmt(r.days,4)+' 天总需水 = '+jnFmt(r.totalMm,4)+' mm，折合 '+jnFmt(r.totalM3PerMu,4)+' m³/亩（1 亩 = 666.67 m²，1 mm × 1 亩 = 0.66667 m³）\n'
  +'注：预设 Kc 为示例口径（玉米中期 1.20/小麦中期 1.15/番茄中期 1.15/草坪 0.80），实际 Kc 随生育期、品种与气候变化；ETc 为作物蒸腾蒸发需水，未扣有效降雨、地下水补给与灌溉水利用系数，灌溉定额须另行折算。';
},'作物需水量计算完成。');
/* J2 */
jnWire('soil',['jn-soil-fc','jn-soil-wp','jn-soil-zr','jn-soil-p','jn-soil-mode','jn-soil-deficit','jn-soil-now'],'jn-soil-run','jn-soil-copy','jn-soil-status','jn-soil-out',()=>{
 const r=jnSoilWater(jnG('jn-soil-fc'),jnG('jn-soil-wp'),jnG('jn-soil-zr'),jnG('jn-soil-p'),jnG('jn-soil-mode'),jnG('jn-soil-deficit'),jnG('jn-soil-now'));
 if(!r.ok)return{error:r.error};
 return '土壤有效水：TAW = 1000 × (θFC − θWP) × Zr，RAW = p × TAW（θ 为体积含水量小数）\n'
  +'θFC = '+jnFmt(r.thetaFC,4)+'，θWP = '+jnFmt(r.thetaWP,4)+'，Zr = '+jnFmt(r.zr,4)+' m，p = '+jnFmt(r.p,4)+'\n'
  +'总有效水量 TAW = '+jnFmt(r.taw,2)+' mm，易利用水量 RAW = '+jnFmt(r.raw,2)+' mm（触发灌溉的含水量约 θ = '+jnFmt(r.triggerTheta,4)+'）\n'
  +(r.mode==='theta'
   ?'当前含水量 θnow = '+jnFmt(r.thetaNow,4)+'，储水亏缺 = 1000 × ('+jnFmt(r.thetaFC,4)+' − '+jnFmt(r.thetaNow,4)+') × '+jnFmt(r.zr,4)+' = '+jnFmt(r.deficit,2)+' mm\n'
   :'当前储水亏缺 = '+jnFmt(r.deficit,2)+' mm（直接填）\n')
  +(r.triggered
   ?'⚠️ 亏缺已达到或超过 RAW（'+jnFmt(r.raw,2)+' mm），已达灌溉触发点，建议尽快灌溉。\n'
   :'亏缺尚未达到 RAW（'+jnFmt(r.raw,2)+' mm），未达灌溉触发点，可继续监测含水量。\n')
  +'建议灌溉定额（补到田间持水量）= '+jnFmt(r.quotaMm,2)+' mm，折合 '+jnFmt(r.quotaM3PerMu,4)+' m³/亩；根层剩余有效水约 '+jnFmt(r.remainingMm,2)+' mm\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：定额为净定额，未计灌溉水利用系数（毛定额 = 净定额 ÷ 利用系数）、降雨与地下水补给；θFC/θWP/Zr 须按当地土壤实测与作物根深取值。';
},'土壤有效水与灌溉定额计算完成。');
/* J3 */
jnWire('drip',['jn-drip-q','jn-drip-se','jn-drip-sr','jn-drip-d'],'jn-drip-run','jn-drip-copy','jn-drip-status','jn-drip-out',()=>{
 const r=jnDrip(jnG('jn-drip-q'),jnG('jn-drip-se'),jnG('jn-drip-sr'),jnG('jn-drip-d'));
 if(!r.ok)return{error:r.error};
 return '滴灌：灌水强度 I = q ÷ (Se × Sr)（1 L/m² = 1 mm），时长 t = d ÷ I\n'
  +'滴头流量 q = '+jnFmt(r.q,4)+' L/h，滴头间距 Se = '+jnFmt(r.se,4)+' m，行距 Sr = '+jnFmt(r.sr,4)+' m，单滴头控制面积 = '+jnFmt(r.areaPerEmitter,4)+' m²\n'
  +'灌水强度 I = '+jnFmt(r.intensity,4)+' mm/h，灌到目标深度 d = '+jnFmt(r.d,4)+' mm 需时长 t = '+jnFmt(r.hours,4)+' h（约 '+jnFmt(r.hours*60,2)+' 分钟）\n'
  +'每亩滴头数约 '+jnFmt(r.emittersPerMu,2)+' 个（666.67 ÷ '+jnFmt(r.areaPerEmitter,4)+'），每亩总流量约 '+jnFmt(r.flowPerMu,2)+' L/h（约 '+jnFmt(r.flowM3PerMuPerHour,4)+' m³/h），本次每亩水量约 '+jnFmt(r.volumeM3PerMu,4)+' m³\n'
  +'注：按滴头额定流量与均匀布置估算，未计压力偏差、滴头堵塞、坡地高差与均匀度折减；实际轮灌分组须校核水源流量与管网水力。';
},'滴灌流量与时长计算完成。');
/* J4 预设下拉先于 jnWire 注册监听：切换预设时先把示例目标养分与含量填入，
   随后 jnWire 的 change 监听再自动重算；含量框可手工改，以含量框为准 */
$('#jn-fert-preset').addEventListener('change',()=>{
 const preset=JN_FERT_PRESETS[jnG('jn-fert-preset')];
 if(preset&&preset.content!==null){
  $('#jn-fert-nutrient').value=preset.nutrient;
  $('#jn-fert-content').value=preset.content;}});
jnWire('fert',['jn-fert-preset','jn-fert-nutrient','jn-fert-target','jn-fert-content','jn-fert-area'],'jn-fert-run','jn-fert-copy','jn-fert-status','jn-fert-out',()=>{
 const preset=JN_FERT_PRESETS[jnG('jn-fert-preset')]||JN_FERT_PRESETS.custom;
 const r=jnFertilizer(jnG('jn-fert-target'),jnG('jn-fert-content'),jnG('jn-fert-area'),jnG('jn-fert-preset'),jnG('jn-fert-nutrient'));
 if(!r.ok)return{error:r.error};
 return '施肥量折纯：实物肥料量 = 目标养分量 ÷ 养分含量（'+preset.label+'，含量以含量框为准）\n'
  +'目标'+JN_NUTRIENT_LABELS[r.nutrient]+' '+jnFmt(r.target,4)+' kg/亩 ÷ '+jnFmt(r.content,4)+'% = 实物肥料 '+jnFmt(r.kgPerMu,4)+' kg/亩\n'
  +'面积 '+jnFmt(r.area,4)+' 亩共需实物肥料 '+jnFmt(r.totalKg,4)+' kg\n'
  +(r.extras.length>0
   ?'附带带入其它养分（按预设示例含量）：'+r.extras.map(e=>JN_NUTRIENT_LABELS[e.nutrient]+' '+jnFmt(e.pct,2)+'% → '+jnFmt(e.kgPerMu,4)+' kg/亩（共 '+jnFmt(e.totalKg,4)+' kg）').join('；')+'，施肥计划须计入总量、避免重复施用\n'
   :'')
  +'注：预设含量为示例口径（尿素含 N 46%/磷酸二铵含 N 18%·P2O5 46%/氯化钾含 K2O 60%/复合肥 15-15-15），以肥料包装标注为准；目标养分量为纯养分口径，实际用量还须考虑土壤供肥、目标产量与肥料利用率。';
},'施肥量折纯计算完成。');
/* J5 */
jnWire('cu',['jn-cu-list'],'jn-cu-run','jn-cu-copy','jn-cu-status','jn-cu-out',()=>{
 const r=jnUniformity(jnG('jn-cu-list'));
 if(!r.ok)return{error:r.error};
 return '喷灌均匀度：CU = 100 × (1 − Σ|xi − x̄| ÷ (n·x̄))，DU_lq = 最低 25% 测点均值 ÷ 总均值 × 100\n'
  +'测点 n = '+r.n+' 个，均值 x̄ = '+jnFmt(r.mean,4)+'，最小值 = '+jnFmt(r.min,4)+'，最大值 = '+jnFmt(r.max,4)+'，中位数 = '+jnFmt(r.median,4)+'（与测点同单位）\n'
  +'Σ|xi − x̄| = '+jnFmt(r.sumAbsDev,4)+'，克里斯琴森均匀系数 CU = '+jnFmt(r.cu,4)+'%\n'
  +(r.duLq!==null
   ?'低四分之一均匀度 DU_lq = '+jnFmt(r.duLq,4)+'%（最低 '+r.lowCount+' 个测点均值 '+jnFmt(r.lowMean,4)+' ÷ 总均值 '+jnFmt(r.mean,4)+'）\n'
   :'⚠️ '+r.duNote+'\n')
  +'变异系数 CV = '+jnFmt(r.cv,4)+'%（总体标准差 '+jnFmt(r.std,4)+' ÷ 均值）\n'
  +'注：测点须为同一时段、同一量测口径；CU/DU_lq 越高越均匀，风速、喷头间距与工作压力都会影响实测均匀度，正式评价须按适用试验规范布点。';
},'喷灌均匀度计算完成。');
}
/* ===== 食品加工与保鲜：巴氏杀菌 F 值/微生物对数减少/牛顿冷却/
   含水率干湿基换算/盐水浓度与加盐量（2027-01-02 10点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 jn 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：
   K1 巴氏杀菌 F 值（等效杀菌时间）：致死率 L = 10^((T − Tref) / z)，
   F = L × t。T 为食品冷点实际温度（°C），Tref 为参考温度（°C，本面板默认 70），
   z 为使 D 值变化 10 倍所需的温度变化（°C，本面板默认 7.5，仅为示例口径，
   实际 z 随微生物种类与食品基质变化），t 为在温度 T 下的保持时间（min），
   F 为折算到 Tref 下的等效分钟数（min）。温度随时间变化时须对 L 逐时积分，
   本项只算恒温保持段。已知答案：T = 77.5、Tref = 70、z = 7.5 → L = 10，
   t = 2 min → F = 20 min。
   K2 微生物对数减少：对数减少值 = t / D，残存菌数 N = N0 × 10^(−t/D)。
   N0 为初始菌数（CFU，可填总数或每克/每毫升，N 与 N0 同口径），
   D 为该温度下使菌数减少 90%（1 个对数）所需时间（min），t 为加热时间（min）。
   N 小于 1 表示期望残存不足 1 个，不等于保证无菌。已知答案：N0 = 1000000、
   D = 0.5 min、t = 3 min → 6 个对数减少，N = 1。
   K3 牛顿冷却（加热同式）：T(t) = Ta + (T0 − Ta) × e^(−k·t)，
   到达目标温度的时间 t = ln((T0 − Ta) / (T目标 − Ta)) / k。
   T0 初温、Ta 环境温度、T目标 目标温度（均 °C），k 为冷却系数（/min，
   由食品尺寸、包装、介质与搅拌决定，须实测标定）。目标温度等于或越过 Ta 时
   理论上永不到达，明确报错；半衰温差时间 = ln2 / k。已知答案：T0 = 90、
   Ta = 4、k = 0.05、目标 21 → t = ln(86/17)/0.05 ≈ 32.4227 min。
   K4 含水率干湿基换算：湿基含水率 = 水质量 / 湿物料总质量 × 100（%），
   干基含水率 = 水质量 / 干物质质量 × 100（%），可超过 100%。
   干基 = 湿基 / (100 − 湿基) × 100；湿基 = 干基 / (100 + 干基) × 100。
   可另填湿物料总质量（kg），算出其中水与干物质各多少 kg。
   已知答案：湿基 60% ↔ 干基 150%；100 kg 湿物料含水 60 kg、干物质 40 kg。
   K5 盐水浓度与加盐量（质量分数）：清水配盐水需盐量 = 水质量 × c / (100 − c)，
   c 为目标浓度（%，盐占盐水总质量的百分数，不是盐占水的百分数）；
   已有盐水加盐提浓需加盐 x = M × (c目标 − c当前) / (100 − c目标)，
   M 为现有盐水质量（kg）。浓度须在 0~100 之间，目标 100% 需无穷多盐、报错；
   加盐不能降浓，目标低于当前浓度时报错（须加水稀释，不在本项口径内）。
   已知答案：水 10 kg、目标 5% → 盐 = 10 × 5 / 95 ≈ 0.5263 kg，盐水共约 10.5263 kg。
   均为教学估算，食品安全须按适用规范实测食品中心（冷点）温度与时间，
   本面板不代替杀菌工艺验证、微生物检验与保质期试验。 */
const koErr=error=>({ok:false,error});
function koNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function koFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
/* K1 巴氏杀菌 F 值：tVal 温度 T（°C），trefVal 参考温度 Tref（°C），
   zVal z 值（°C），timeVal 保持时间 t（min） */
function koPasteur(tVal,trefVal,zVal,timeVal){
 const temp=koNum(tVal),tref=koNum(trefVal),z=koNum(zVal),time=koNum(timeVal);
 if(!isFinite(temp)||temp<-100||temp>400)
  return koErr('温度 T 无效：请填食品冷点实际温度（单位 °C，如 77.5；须实测中心温度，不要填设备设定温度冒充冷点温度）。');
 if(!isFinite(tref)||tref<-100||tref>400)
  return koErr('参考温度 Tref 无效：请填参考温度（单位 °C，如 70；F 值即折算到该温度下的等效分钟数，口径须与工艺文件一致）。');
 if(!isFinite(z)||z<=0)
  return koErr('z 值无效：请填大于 0 的 z 值（单位 °C，如示例 7.5；z 随微生物种类与食品基质变化，须按目标微生物取值）。');
 if(!isFinite(time)||time<0)
  return koErr('保持时间 t 无效：请填大于等于 0 的保持时间（单位 min，如 2；升温与降温段的致死贡献须逐时积分，本项只算恒温段）。');
 const delta=temp-tref;
 const lethality=Math.pow(10,delta/z);
 const fValue=lethality*time;
 let warning='';
 if(temp<tref)
  warning='当前温度低于参考温度，致死率 L 小于 1：每保持 1 min 只折算 '+koFmt(lethality,4)+' min 的 F 值，请确认这段低温时间是否应计入杀菌工艺。';
 else if(time===0)
  warning='保持时间为 0，F 值为 0：仅有致死率 L 没有保持时间不构成杀菌处理。';
 return{ok:true,temp,tref,z,time,delta,lethality,fValue,warning};}
/* K2 微生物对数减少：n0Val 初始菌数 N0（CFU，与残存 N 同口径），
   dVal D 值（min），timeVal 加热时间 t（min） */
function koLogReduction(n0Val,dVal,timeVal){
 const n0=koNum(n0Val),dValue=koNum(dVal),time=koNum(timeVal);
 if(!isFinite(n0)||n0<=0)
  return koErr('初始菌数 N0 无效：请填大于 0 的初始菌数（单位 CFU，可填总数或每克/每毫升，如 1000000 表示 10 的 6 次方；残存 N 与 N0 同口径）。');
 if(!isFinite(dValue)||dValue<=0)
  return koErr('D 值无效：请填大于 0 的 D 值（单位 min，如 0.5；D 为该温度下菌数减少 90% 所需时间，随微生物与基质变化，须按目标微生物取值）。');
 if(!isFinite(time)||time<0)
  return koErr('加热时间 t 无效：请填大于等于 0 的加热时间（单位 min，如 3；须为食品冷点达到该温度后的保持时间）。');
 const logs=time/dValue;
 const survivalFraction=Math.pow(10,-logs);
 const survivors=n0*survivalFraction;
 const reductionPct=(1-survivalFraction)*100;
 let warning='';
 if(survivors<1&&time>0)
  warning='期望残存菌数小于 1，表示按此模型平均每份不足 1 个存活菌，不等于保证无菌；实际杀菌效果须按规范做工艺验证与微生物检验。';
 else if(time===0)
  warning='加热时间为 0，对数减少为 0，残存菌数等于初始菌数。';
 return{ok:true,n0,dValue,time,logs,survivalFraction,survivors,
  reductionPct,warning};}
/* K3 牛顿冷却：t0Val 初温 T0（°C），taVal 环境温度 Ta（°C），
   kVal 冷却系数 k（/min），targetVal 目标温度（°C）；
   冷却与加热同式，目标必须位于初温与环境温度之间（含初温本身） */
function koNewtonCool(t0Val,taVal,kVal,targetVal){
 const t0=koNum(t0Val),ta=koNum(taVal),k=koNum(kVal),target=koNum(targetVal);
 if(!isFinite(t0)||t0<-100||t0>400)
  return koErr('初温 T0 无效：请填食品初始温度（单位 °C，如 90；应为食品中心温度）。');
 if(!isFinite(ta)||ta<-100||ta>400)
  return koErr('环境温度 Ta 无效：请填冷却介质或环境温度（单位 °C，如冷藏 4、冰水 0；冷却全程假定 Ta 不变）。');
 if(!isFinite(k)||k<=0)
  return koErr('冷却系数 k 无效：请填大于 0 的 k（单位 /min，如 0.05；k 由食品尺寸、包装、介质与搅拌决定，须用实测温度曲线标定，不要照抄示例值做工艺决定）。');
 if(!isFinite(target)||target<-100||target>400)
  return koErr('目标温度无效：请填要到达的食品温度（单位 °C，如 21；须位于初温与环境温度之间）。');
 if(t0===ta)
  return koErr('初温与环境温度相同（均为 '+koFmt(t0,4)+' °C）：食品温度不会变化、无冷却过程，请核对 T0 与 Ta 是否填反或填错。');
 if(target===ta)
  return koErr('目标温度等于环境温度 Ta（'+koFmt(ta,4)+' °C）：按牛顿冷却定律温度只能无限接近 Ta、理论上永不到达，请把目标设在 Ta 之上（冷却时）并留出余量。');
 const ratio=(t0-ta)/(target-ta);
 if(ratio<=0)
  return koErr('目标温度已越过环境温度：初温 '+koFmt(t0,4)+' °C、环境 '+koFmt(ta,4)+' °C 时食品温度只能趋近环境温度、不能越过它，目标 '+koFmt(target,4)+' °C 无法到达，请核对三个温度。');
 if(ratio<1)
  return koErr('目标温度在初温的反方向：初温 '+koFmt(t0,4)+' °C 向环境温度 '+koFmt(ta,4)+' °C 变化时不会到达 '+koFmt(target,4)+' °C，请核对目标是否填反（冷却目标应低于初温、高于环境温度）。');
 const minutes=Math.log(ratio)/k;
 return{ok:true,t0,ta,k,target,ratio,minutes,
  halfLifeMin:Math.LN2/k,timeConstantMin:1/k,
  direction:t0>ta?'cooling':'heating'};}
/* K4 含水率干湿基换算：mode wet 填湿基 / dry 填干基，
   valueVal 所填含水率（%），massVal 湿物料总质量（kg，算水与干物质用） */
function koMoisture(mode,valueVal,massVal){
 if(mode!=='wet'&&mode!=='dry')
  return koErr('含水率口径无效：请从下拉里选填湿基含水率，或填干基含水率。');
 const value=koNum(valueVal),mass=koNum(massVal);
 let wetPct,dryPct;
 if(mode==='wet'){
  if(!isFinite(value)||value<0||value>=100)
   return koErr('湿基含水率无效：请填大于等于 0 且小于 100 的百分数（如 60 表示水占湿物料总质量的 60%；湿基 100% 意味着没有干物质、干基无穷大）。');
  wetPct=value;
  dryPct=value/(100-value)*100;
 }else{
  if(!isFinite(value)||value<0)
   return koErr('干基含水率无效：请填大于等于 0 的百分数（如 150 表示水质量为干物质质量的 1.5 倍，干基可以超过 100%）。');
  dryPct=value;
  wetPct=value/(100+dryPct)*100;
 }
 if(!isFinite(mass)||mass<0)
  return koErr('湿物料总质量无效：请填大于等于 0 的总质量（单位 kg，如 100；只看换算比例时填 100 即可）。');
 const waterKg=mass*wetPct/100;
 const solidsKg=mass-waterKg;
 return{ok:true,mode,value,mass,wetPct,dryPct,
  dryMatterPct:100-wetPct,waterKg,solidsKg};}
/* K5 盐水浓度与加盐量：mode fresh 清水配盐水 / boost 已有盐水加盐提浓，
   massVal 水质量或现有盐水质量（kg），currentVal 当前浓度（%，fresh 时忽略），
   targetVal 目标浓度（%，盐占盐水总质量的百分数） */
function koBrine(mode,massVal,currentVal,targetVal){
 if(mode!=='fresh'&&mode!=='boost')
  return koErr('配盐口径无效：请从下拉里选清水配盐水，或已有盐水加盐提浓。');
 const mass=koNum(massVal),target=koNum(targetVal);
 if(!isFinite(mass)||mass<=0)
  return koErr(mode==='fresh'
   ?'水质量无效：请填大于 0 的水质量（单位 kg，如 10；1 L 水约 1 kg）。'
   :'现有盐水质量无效：请填大于 0 的现有盐水总质量（单位 kg，如 10；是盐加水的总质量，不是其中的水量）。');
 if(!isFinite(target)||target<0||target>=100)
  return koErr('目标浓度无效：请填大于等于 0 且小于 100 的百分数（如 5 表示盐占盐水总质量的 5%，不是盐占水的 5%；100% 意味着没有水、需无穷多盐）。');
 let current=0;
 if(mode==='boost'){
  current=koNum(currentVal);
  if(!isFinite(current)||current<0||current>=100)
   return koErr('当前浓度无效：请填大于等于 0 且小于 100 的百分数（如 2 表示现有盐水中盐占总质量的 2%）。');
  if(target<current)
   return koErr('加盐不能降浓：目标浓度 '+koFmt(target,4)+'% 低于当前浓度 '+koFmt(current,4)+'%，加盐只会更咸；降浓须加水稀释，不在本项口径内，请核对两个浓度。');
 }
 const saltKg=mode==='fresh'
  ?mass*target/(100-target)
  :mass*(target-current)/(100-target);
 const finalMassKg=mass+saltKg;
 const existingSaltKg=mode==='boost'?mass*current/100:0;
 const finalSaltKg=existingSaltKg+saltKg;
 const checkPct=finalMassKg>0?finalSaltKg/finalMassKg*100:0;
 return{ok:true,mode,mass,current,target,saltKg,finalMassKg,
  existingSaltKg,finalSaltKg,checkPct,
  saltGrams:saltKg*1000};}
const __ko={koPasteur,koLogReduction,koNewtonCool,koMoisture,koBrine,koFmt};
if(typeof window!=='undefined')window.__ko=__ko;
if(typeof module!=='undefined'&&module.exports)module.exports=__ko;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#ko-panel')){
function koWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_ko_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_ko_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const koG=id=>$('#'+id).value;
/* K1 */
koWire('past',['ko-past-t','ko-past-tref','ko-past-z','ko-past-time'],'ko-past-run','ko-past-copy','ko-past-status','ko-past-out',()=>{
 const r=koPasteur(koG('ko-past-t'),koG('ko-past-tref'),koG('ko-past-z'),koG('ko-past-time'));
 if(!r.ok)return{error:r.error};
 return '巴氏杀菌 F 值：致死率 L = 10^((T − Tref) / z)，F = L × t（等效到 Tref 的分钟数）\n'
  +'T = '+koFmt(r.temp,4)+' °C，Tref = '+koFmt(r.tref,4)+' °C，z = '+koFmt(r.z,4)+' °C，温差 = '+koFmt(r.delta,4)+' °C\n'
  +'致死率 L = 10^('+koFmt(r.delta,4)+' / '+koFmt(r.z,4)+') = '+koFmt(r.lethality,4)+'（在 T 下每 1 min 相当于 Tref 下 '+koFmt(r.lethality,4)+' min）\n'
  +'保持 t = '+koFmt(r.time,4)+' min → F 值 = '+koFmt(r.lethality,4)+' × '+koFmt(r.time,4)+' = '+koFmt(r.fValue,4)+' min\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：T 须为食品冷点实测温度，z 与 Tref 须与目标微生物及工艺文件口径一致（默认 Tref = 70 °C、z = 7.5 °C 只是示例）；升温/降温段须对 L 逐时积分，本项只算恒温保持段，食品安全须按规范实测中心温度。';
},'巴氏杀菌 F 值计算完成。');
/* K2 */
koWire('log',['ko-log-n0','ko-log-d','ko-log-time'],'ko-log-run','ko-log-copy','ko-log-status','ko-log-out',()=>{
 const r=koLogReduction(koG('ko-log-n0'),koG('ko-log-d'),koG('ko-log-time'));
 if(!r.ok)return{error:r.error};
 return '微生物对数减少：对数减少值 = t / D，残存 N = N0 × 10^(−t/D)\n'
  +'初始菌数 N0 = '+koFmt(r.n0,4)+' CFU，D 值 = '+koFmt(r.dValue,4)+' min，加热 t = '+koFmt(r.time,4)+' min\n'
  +'对数减少 = '+koFmt(r.time,4)+' / '+koFmt(r.dValue,4)+' = '+koFmt(r.logs,4)+' 个对数（菌数降为原来的 10 的负 '+koFmt(r.logs,4)+' 次方，减少 '+koFmt(r.reductionPct,4)+'%）\n'
  +'残存菌数 N = '+koFmt(r.n0,4)+' × 10^(−'+koFmt(r.logs,4)+') = '+koFmt(r.survivors,6)+' CFU（与 N0 同口径）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：D 值随微生物种类、温度与食品基质变化，须按目标微生物取值；模型假定对数线性死亡，实际可能有肩峰与拖尾，食品安全须按规范实测中心温度并做工艺验证。';
},'微生物对数减少计算完成。');
/* K3 */
koWire('cool',['ko-cool-t0','ko-cool-ta','ko-cool-k','ko-cool-target'],'ko-cool-run','ko-cool-copy','ko-cool-status','ko-cool-out',()=>{
 const r=koNewtonCool(koG('ko-cool-t0'),koG('ko-cool-ta'),koG('ko-cool-k'),koG('ko-cool-target'));
 if(!r.ok)return{error:r.error};
 return '牛顿'+(r.direction==='cooling'?'冷却':'加热')+'：t = ln((T0 − Ta) / (T目标 − Ta)) / k\n'
  +'初温 T0 = '+koFmt(r.t0,4)+' °C，环境 Ta = '+koFmt(r.ta,4)+' °C，k = '+koFmt(r.k,6)+' /min，目标 = '+koFmt(r.target,4)+' °C\n'
  +'温差比 = ('+koFmt(r.t0,4)+' − '+koFmt(r.ta,4)+') / ('+koFmt(r.target,4)+' − '+koFmt(r.ta,4)+') = '+koFmt(r.ratio,4)+'，ln(温差比) = '+koFmt(Math.log(r.ratio),4)+'\n'
  +'到达目标约需 t = '+koFmt(r.minutes,4)+' min（约 '+koFmt(r.minutes/60,4)+' h）；温差减半约需 '+koFmt(r.halfLifeMin,4)+' min，时间常数 1/k = '+koFmt(r.timeConstantMin,4)+' min\n'
  +'注：k 须用实测中心温度曲线标定（尺寸、包装、介质、搅拌都会改变 k），环境温度假定不变；冷却食品须按食品安全规范控制危险温度带停留时间并实测中心温度，本项只是估算。';
},'牛顿冷却时间计算完成。');
/* K4 */
koWire('moist',['ko-moist-mode','ko-moist-value','ko-moist-mass'],'ko-moist-run','ko-moist-copy','ko-moist-status','ko-moist-out',()=>{
 const r=koMoisture(koG('ko-moist-mode'),koG('ko-moist-value'),koG('ko-moist-mass'));
 if(!r.ok)return{error:r.error};
 return '含水率换算：干基 = 湿基 / (100 − 湿基) × 100，湿基 = 干基 / (100 + 干基) × 100\n'
  +(r.mode==='wet'
   ?'所填湿基含水率 = '+koFmt(r.wetPct,4)+'%（水占湿物料总质量）→ 干基含水率 = '+koFmt(r.wetPct,4)+' / (100 − '+koFmt(r.wetPct,4)+') × 100 = '+koFmt(r.dryPct,4)+'%（水为干物质质量的 '+koFmt(r.dryPct/100,4)+' 倍）\n'
   :'所填干基含水率 = '+koFmt(r.dryPct,4)+'%（水为干物质质量的 '+koFmt(r.dryPct/100,4)+' 倍）→ 湿基含水率 = '+koFmt(r.dryPct,4)+' / (100 + '+koFmt(r.dryPct,4)+') × 100 = '+koFmt(r.wetPct,4)+'%（水占湿物料总质量）\n')
  +'湿物料 '+koFmt(r.mass,4)+' kg 中：水约 '+koFmt(r.waterKg,4)+' kg，干物质约 '+koFmt(r.solidsKg,4)+' kg（干物质占湿基 '+koFmt(r.dryMatterPct,4)+'%）\n'
  +'注：干基含水率可以超过 100%，湿基含水率必小于 100%；报告含水率时须注明干基还是湿基，干燥终点与保质期须按产品规范实测水分活度等指标。';
},'含水率干湿基换算完成。');
/* K5 */
koWire('brine',['ko-brine-mode','ko-brine-mass','ko-brine-current','ko-brine-target'],'ko-brine-run','ko-brine-copy','ko-brine-status','ko-brine-out',()=>{
 const r=koBrine(koG('ko-brine-mode'),koG('ko-brine-mass'),koG('ko-brine-current'),koG('ko-brine-target'));
 if(!r.ok)return{error:r.error};
 return (r.mode==='fresh'
  ?'清水配盐水：需盐量 = 水质量 × c / (100 − c)（c 为盐占盐水总质量的百分数）\n'
   +'水 '+koFmt(r.mass,4)+' kg，目标浓度 c = '+koFmt(r.target,4)+'% → 需盐 = '+koFmt(r.mass,4)+' × '+koFmt(r.target,4)+' / (100 − '+koFmt(r.target,4)+') = '+koFmt(r.saltKg,4)+' kg（约 '+koFmt(r.saltGrams,2)+' g）\n'
  :'已有盐水加盐提浓：加盐 x = M × (c目标 − c当前) / (100 − c目标)\n'
   +'现有盐水 M = '+koFmt(r.mass,4)+' kg（当前 '+koFmt(r.current,4)+'%，含盐 '+koFmt(r.existingSaltKg,4)+' kg），目标 '+koFmt(r.target,4)+'% → 需加盐 = '+koFmt(r.saltKg,4)+' kg（约 '+koFmt(r.saltGrams,2)+' g）\n')
  +'配好后盐水共 '+koFmt(r.finalMassKg,4)+' kg，含盐 '+koFmt(r.finalSaltKg,4)+' kg，复核浓度 = '+koFmt(r.checkPct,4)+'%（应等于目标 '+koFmt(r.target,4)+'%）\n'
  +'注：浓度为质量分数口径（盐占盐水总质量），与盐占水的比例不同；腌制用盐量还须考虑食品带入水分、盐的纯度与食品安全规范，本项只是配液估算。';
},'盐水浓度与加盐量计算完成。');
}
/* ===== 气象与大气：露点温度/饱和水汽压与绝对湿度/风寒指数/
   气压-高度换算/蒲福风级与风压（2027-01-02 12点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 ko 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：
   lp1 露点温度（Magnus 公式）：α = a·T/(b+T) + ln(RH/100)，
   Td = b·α/(a−α)，a = 17.27、b = 237.7 °C（水面口径），T 气温（°C），
   RH 相对湿度（%，0 < RH ≤ 100）。已知答案：T = 30 °C、RH = 50% →
   Td ≈ 18.4229 °C；RH = 100% 时 Td = T。
   lp2 饱和水汽压与绝对湿度：es = 6.112·exp(17.67·T/(T+243.5))（hPa），
   实际水汽压 e = es·RH/100（hPa），绝对湿度 ρv = 216.7·e/(T+273.15)（g/m³），
   另给同温饱和绝对湿度。已知答案：T = 25 °C → es ≈ 31.6743 hPa；
   RH = 60% → e ≈ 19.0046 hPa、ρv ≈ 13.8128 g/m³。
   lp3 风寒指数（加拿大/美国 NWS 公式）：WC = 13.12 + 0.6215·T
   − 11.37·v^0.16 + 0.3965·T·v^0.16，T 气温（°C），v 10 m 高度风速（km/h）。
   仅适用 T ≤ 10 °C 且 v ≥ 4.8 km/h，范围外明确报错不硬算。
   已知答案：T = −10 °C、v = 30 km/h → WC ≈ −19.5205 °C。
   lp4 气压-高度换算（国际标准大气对流层公式）：
   P = P0·(1 − 2.25577×10^-5·h)^5.25588，P0 海平面气压（hPa），
   h 高度（m，−500~11000），P 该高度气压（hPa）；反解
   h = (1 − (P/P0)^(1/5.25588)) / 2.25577×10^-5。下拉切换双向。
   已知答案：P0 = 1013.25 hPa、h = 1000 m → P ≈ 898.7456 hPa。
   lp5 蒲福风级与风压：按 10 m 高度风速 v（m/s）查蒲福风级表
   （0 级 <0.3，6 级 10.8~13.8，12 级 ≥32.7 m/s），风压（动压）
   q = 0.5·ρ·v²（Pa），ρ 空气密度默认 1.225 kg/m³ 可改。
   已知答案：v = 10.8 m/s 起为 6 级强风；v = 10 m/s、ρ = 1.225 → q = 61.25 Pa。
   均为教学估算：实测气象须用经校准的温湿度、风速与气压仪器，
   本面板不代替气象观测与灾害预警。 */
const lpErr=error=>({ok:false,error});
function lpNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function lpFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
/* lp1 露点温度：tVal 气温 T（°C），rhVal 相对湿度 RH（%） */
function lpDewPoint(tVal,rhVal){
 const temp=lpNum(tVal),rh=lpNum(rhVal);
 if(!isFinite(temp)||temp<-80||temp>60)
  return lpErr('气温 T 无效：请填 −80~60 之间的气温（单位 °C，如 30；应为百叶箱或阴凉通风处实测气温）。');
 if(!isFinite(rh)||rh<=0||rh>100)
  return lpErr('相对湿度 RH 无效：请填大于 0 且不超过 100 的百分数（如 50 表示 50%；RH 为 0 时露点公式取对数无定义，RH 超过 100% 属过饱和、不在本项口径内）。');
 const a=17.27,b=237.7;
 const alpha=a*temp/(b+temp)+Math.log(rh/100);
 const dew=b*alpha/(a-alpha);
 const spread=temp-dew;
 let warning='';
 if(spread<=2.5)
  warning='气温与露点差仅 '+lpFmt(spread,2)+' °C，空气接近饱和，夜间降温易结露或起雾，请结合能见度实测判断。';
 return{ok:true,temp,rh,alpha,dew,spread,warning};}
/* lp2 饱和水汽压与绝对湿度：tVal 气温 T（°C），rhVal 相对湿度 RH（%） */
function lpVapor(tVal,rhVal){
 const temp=lpNum(tVal),rh=lpNum(rhVal);
 if(!isFinite(temp)||temp<-80||temp>60)
  return lpErr('气温 T 无效：请填 −80~60 之间的气温（单位 °C，如 25）。');
 if(!isFinite(rh)||rh<0||rh>100)
  return lpErr('相对湿度 RH 无效：请填 0~100 之间的百分数（如 60 表示 60%；超过 100% 属过饱和、不在本项口径内）。');
 const es=6.112*Math.exp(17.67*temp/(temp+243.5));
 const e=es*rh/100;
 const kelvin=temp+273.15;
 const absHumidity=216.7*e/kelvin;
 const satAbsHumidity=216.7*es/kelvin;
 let warning='';
 if(rh===0)
  warning='相对湿度为 0，实际水汽压与绝对湿度均为 0：真实空气极少绝对干燥，请核对湿度读数。';
 else if(rh===100)
  warning='相对湿度 100%，空气已饱和，继续降温将凝结成露、雾或霜。';
 return{ok:true,temp,rh,es,e,absHumidity,satAbsHumidity,warning};}
/* lp3 风寒指数：tVal 气温 T（°C），vVal 风速 v（km/h，10 m 高度） */
function lpWindChill(tVal,vVal){
 const temp=lpNum(tVal),wind=lpNum(vVal);
 if(!isFinite(temp)||temp<-80||temp>60)
  return lpErr('气温 T 无效：请填 −80~60 之间的气温（单位 °C，如 −10）。');
 if(!isFinite(wind)||wind<0)
  return lpErr('风速 v 无效：请填大于等于 0 的风速（单位 km/h，如 30；注意不是 m/s，m/s 数值乘 3.6 才是 km/h）。');
 if(temp>10)
  return lpErr('超出风寒指数适用范围：当前气温 '+lpFmt(temp,2)+' °C 高于 10 °C，NWS 风寒公式仅适用于 T ≤ 10 °C 的寒冷环境，暖季体感请用湿球黑球温度等指标，本项不硬算。');
 if(wind<4.8)
  return lpErr('超出风寒指数适用范围：当前风速 '+lpFmt(wind,2)+' km/h 低于 4.8 km/h，NWS 风寒公式仅适用于 v ≥ 4.8 km/h（约 3 mph），近乎无风时体感接近气温本身，本项不硬算。');
 const p=Math.pow(wind,0.16);
 const chill=13.12+0.6215*temp-11.37*p+0.3965*temp*p;
 return{ok:true,temp,wind,power:p,chill,drop:temp-chill};}
/* lp4 气压-高度换算：mode alt2press 高度求气压 / press2alt 气压求高度，
   p0Val 海平面气压 P0（hPa），xVal 高度 h（m）或该高度气压 P（hPa） */
function lpPressure(mode,p0Val,xVal){
 if(mode!=='alt2press'&&mode!=='press2alt')
  return lpErr('换算方向无效：请从下拉里选由高度求气压，或由气压求高度。');
 const p0=lpNum(p0Val),x=lpNum(xVal);
 if(!isFinite(p0)||p0<300||p0>1100)
  return lpErr('海平面气压 P0 无效：请填 300~1100 之间的海平面气压（单位 hPa，如标准值 1013.25；应填订正到海平面的气压，不是本站气压）。');
 const lapse=2.25577e-5,exponent=5.25588;
 if(mode==='alt2press'){
  if(!isFinite(x)||x<-500||x>11000)
   return lpErr('高度 h 无效：请填 −500~11000 之间的高度（单位 m，如 1000；标准大气对流层公式适用到约 11000 m 对流层顶）。');
  const pressure=p0*Math.pow(1-lapse*x,exponent);
  return{ok:true,mode,p0,height:x,pressure};}
 if(!isFinite(x)||x<=0)
  return lpErr('该高度气压 P 无效：请填大于 0 的气压（单位 hPa，如 898.75；是测站实测的本站气压）。');
 const height=(1-Math.pow(x/p0,1/exponent))/lapse;
 if(height<-500||height>11000)
  return lpErr('反解高度 '+lpFmt(height,1)+' m 超出 −500~11000 m 的对流层公式适用范围：请核对海平面气压 P0 与本站气压 P 是否填反或单位是否为 hPa。');
 return{ok:true,mode,p0,height,pressure:x};}
/* lp5 蒲福风级与风压：vVal 风速 v（m/s，10 m 高度），rhoVal 空气密度 ρ（kg/m³） */
const LP_BEAUFORT=[
 {min:0,name:'无风',range:'<0.3'},{min:0.3,name:'软风',range:'0.3~1.5'},
 {min:1.6,name:'轻风',range:'1.6~3.3'},{min:3.4,name:'微风',range:'3.4~5.4'},
 {min:5.5,name:'和风',range:'5.5~7.9'},{min:8.0,name:'清劲风',range:'8.0~10.7'},
 {min:10.8,name:'强风',range:'10.8~13.8'},{min:13.9,name:'疾风',range:'13.9~17.1'},
 {min:17.2,name:'大风',range:'17.2~20.7'},{min:20.8,name:'烈风',range:'20.8~24.4'},
 {min:24.5,name:'狂风',range:'24.5~28.4'},{min:28.5,name:'暴风',range:'28.5~32.6'},
 {min:32.7,name:'飓风',range:'≥32.7'}];
function lpBeaufort(vVal,rhoVal){
 const wind=lpNum(vVal),rho=lpNum(rhoVal);
 if(!isFinite(wind)||wind<0)
  return lpErr('风速 v 无效：请填大于等于 0 的风速（单位 m/s，如 10.8；注意不是 km/h，km/h 数值除以 3.6 才是 m/s）。');
 if(!isFinite(rho)||rho<=0)
  return lpErr('空气密度 ρ 无效：请填大于 0 的空气密度（单位 kg/m³，海平面标准值 1.225；高原或高温时密度更小）。');
 let level=0;
 for(let i=0;i<LP_BEAUFORT.length;i++){if(wind>=LP_BEAUFORT[i].min)level=i;}
 const pressure=0.5*rho*wind*wind;
 return{ok:true,wind,rho,level,name:LP_BEAUFORT[level].name,
  range:LP_BEAUFORT[level].range,pressure,kmh:wind*3.6};}
const __lp={lpDewPoint,lpVapor,lpWindChill,lpPressure,lpBeaufort,lpFmt};
if(typeof window!=='undefined')window.__lp=__lp;
if(typeof module!=='undefined'&&module.exports)module.exports=__lp;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#lp-panel')){
function lpWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_lp_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_lp_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const lpG=id=>$('#'+id).value;
/* lp1 */
lpWire('dew',['lp-dew-t','lp-dew-rh'],'lp-dew-run','lp-dew-copy','lp-dew-status','lp-dew-out',()=>{
 const r=lpDewPoint(lpG('lp-dew-t'),lpG('lp-dew-rh'));
 if(!r.ok)return{error:r.error};
 return '露点温度（Magnus 公式）：α = a·T/(b+T) + ln(RH/100)，Td = b·α/(a−α)，a = 17.27、b = 237.7 °C\n'
  +'气温 T = '+lpFmt(r.temp,2)+' °C，相对湿度 RH = '+lpFmt(r.rh,2)+'%\n'
  +'露点 Td ≈ '+lpFmt(r.dew,4)+' °C（约 '+lpFmt(r.dew,1)+' °C）；气温露点差 = '+lpFmt(r.spread,4)+' °C\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：空气冷却到露点即饱和凝结；Magnus 公式为水面口径经验式，冰面霜点口径系数不同，精密观测须用经校准的温湿度仪器。';
},'露点温度计算完成。');
/* lp2 */
lpWire('vapor',['lp-vapor-t','lp-vapor-rh'],'lp-vapor-run','lp-vapor-copy','lp-vapor-status','lp-vapor-out',()=>{
 const r=lpVapor(lpG('lp-vapor-t'),lpG('lp-vapor-rh'));
 if(!r.ok)return{error:r.error};
 return '饱和水汽压与绝对湿度：es = 6.112·exp(17.67·T/(T+243.5))，e = es·RH/100，ρv = 216.7·e/(T+273.15)\n'
  +'气温 T = '+lpFmt(r.temp,2)+' °C，相对湿度 RH = '+lpFmt(r.rh,2)+'%\n'
  +'饱和水汽压 es ≈ '+lpFmt(r.es,4)+' hPa；实际水汽压 e ≈ '+lpFmt(r.e,4)+' hPa\n'
  +'绝对湿度 ρv ≈ '+lpFmt(r.absHumidity,4)+' g/m³（同温饱和时约 '+lpFmt(r.satAbsHumidity,4)+' g/m³）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：饱和水汽压只随温度变化、升温陡增；相对湿度相同而温度不同时绝对湿度可差数倍，比较干湿须看口径。';
},'饱和水汽压与绝对湿度计算完成。');
/* lp3 */
lpWire('chill',['lp-chill-t','lp-chill-v'],'lp-chill-run','lp-chill-copy','lp-chill-status','lp-chill-out',()=>{
 const r=lpWindChill(lpG('lp-chill-t'),lpG('lp-chill-v'));
 if(!r.ok)return{error:r.error};
 return '风寒指数（加拿大/美国 NWS 公式）：WC = 13.12 + 0.6215·T − 11.37·v^0.16 + 0.3965·T·v^0.16\n'
  +'气温 T = '+lpFmt(r.temp,2)+' °C，风速 v = '+lpFmt(r.wind,2)+' km/h（10 m 高度）\n'
  +'风寒温度 WC ≈ '+lpFmt(r.chill,4)+' °C（约 '+lpFmt(r.chill,1)+' °C），比气温低约 '+lpFmt(r.drop,4)+' °C\n'
  +'注：公式仅适用于 T ≤ 10 °C 且 v ≥ 4.8 km/h，描述裸露皮肤散热的体感；防寒与冻伤风险须结合暴露时间、衣物与官方预警，不能只看本项数值。';
},'风寒指数计算完成。');
/* lp4 */
lpWire('press',['lp-press-mode','lp-press-p0','lp-press-x'],'lp-press-run','lp-press-copy','lp-press-status','lp-press-out',()=>{
 const r=lpPressure(lpG('lp-press-mode'),lpG('lp-press-p0'),lpG('lp-press-x'));
 if(!r.ok)return{error:r.error};
 return '气压-高度换算（国际标准大气对流层公式）：P = P0·(1 − 2.25577×10^-5·h)^5.25588\n'
  +(r.mode==='alt2press'
   ?'海平面气压 P0 = '+lpFmt(r.p0,2)+' hPa，高度 h = '+lpFmt(r.height,2)+' m\n'
    +'该高度气压 P ≈ '+lpFmt(r.pressure,4)+' hPa（比海平面低约 '+lpFmt(r.p0-r.pressure,4)+' hPa）\n'
   :'海平面气压 P0 = '+lpFmt(r.p0,2)+' hPa，该高度气压 P = '+lpFmt(r.pressure,4)+' hPa\n'
    +'反解高度 h ≈ '+lpFmt(r.height,4)+' m（约 '+lpFmt(r.height,1)+' m）\n')
  +'注：公式假定标准大气温度递减率，实际气压还受天气系统与气温影响；登山与航空测高须用当日海平面气压订正，不能只套标准值 1013.25 hPa。';
},'气压-高度换算完成。');
/* lp5 */
lpWire('beau',['lp-beau-v','lp-beau-rho'],'lp-beau-run','lp-beau-copy','lp-beau-status','lp-beau-out',()=>{
 const r=lpBeaufort(lpG('lp-beau-v'),lpG('lp-beau-rho'));
 if(!r.ok)return{error:r.error};
 return '蒲福风级与风压：按 10 m 高度风速查级，风压 q = 0.5·ρ·v²\n'
  +'风速 v = '+lpFmt(r.wind,2)+' m/s（约 '+lpFmt(r.kmh,2)+' km/h），空气密度 ρ = '+lpFmt(r.rho,4)+' kg/m³\n'
  +'蒲福 '+r.level+' 级「'+r.name+'」（该级风速范围 '+r.range+' m/s）\n'
  +'风压 q = 0.5 × '+lpFmt(r.rho,4)+' × '+lpFmt(r.wind,2)+'² ≈ '+lpFmt(r.pressure,4)+' Pa\n'
  +'注：风压随风速平方增长，阵风瞬时风压远高于平均风；结构抗风设计须按规范取基本风压与阵风系数，本项只是动压估算。';
},'蒲福风级与风压计算完成。');
}
/* ===== 水利与给排水：圆管流量与流速/Hazen-Williams 沿程水头损失/
   矩形明渠曼宁公式/水泵功率/雷诺数与流态（2027-01-02 14点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 lp 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：
   mq1 圆管流量与流速：A = πD²/4（D 输入 mm、内部换 m），Q = A·v，
   v 平均流速（m/s），Q 输出 m³/s、m³/h、L/s；同流量下管径减半流速变为 4 倍。
   已知答案：D = 100 mm、v = 1.5 m/s → A ≈ 0.007854 m²、
   Q ≈ 0.011781 m³/s = 42.4115 m³/h。校验 D > 0、v ≥ 0。
   mq2 Hazen-Williams 沿程水头损失：
   hf = 10.67·L·Q^1.852/(C^1.852·d^4.87)，L 管长（m），
   Q 输入 L/s 内部换 m³/s，d 输入 mm 内部换 m，C 粗糙系数（无量纲），
   另给单位长度损失（m/km）与折合压强 ρghf（kPa，ρ = 1000 kg/m³）。
   仅适用水、紊流、常温，C 须按管材老化取。
   已知答案：L = 100 m、Q = 10 L/s、d = 100 mm、C = 130 → hf ≈ 1.9017 m。
   校验 L、Q、d、C 全 > 0。
   mq3 矩形明渠曼宁公式：A = b·y、湿周 P = b + 2y、水力半径 R = A/P、
   V = (1/n)·R^(2/3)·S^(1/2)、Q = A·V。b 渠宽（m）、y 水深（m）、
   n 糙率（无量纲）、S 底坡（直接填小数，如 0.001 表示 1‰）。
   已知答案：b = 0.5 m、y = 0.3 m、n = 0.013、S = 0.001 →
   A = 0.15 m²、R ≈ 0.13636 m、V ≈ 0.64445 m/s、Q ≈ 0.096667 m³/s。
   校验 b、y、n、S 全 > 0。
   mq4 水泵功率：水力功率 Ph = ρgQH（Q 输入 m³/h 内部换 m³/s，
   H 扬程 m，ρ 密度 kg/m³），轴功率 P = Ph/η（η 输入百分数），
   输出 kW 与马力（1 hp = 0.7457 kW），g = 9.81 m/s²。
   已知答案：Q = 72 m³/h、H = 30 m、η = 75%、ρ = 1000 →
   Ph = 5.886 kW、轴功率 = 7.848 kW。校验 Q、H > 0、0 < η ≤ 100、ρ > 0。
   mq5 雷诺数与流态：Re = vD/ν，v 平均流速（m/s），D 输入 mm 内部换 m，
   ν 输入 ×10⁻⁶ m²/s 的数值（20 °C 水约 1.004）。
   判层流 Re < 2300、过渡 2300~4000、紊流 Re > 4000。
   已知答案：v = 1.5 m/s、D = 100 mm、ν = 1.004×10⁻⁶ m²/s →
   Re ≈ 149402，紊流。校验 v ≥ 0、D、ν > 0。
   均为教学与方案估算：正式设计须按现行规范、管材参数与实测工况复核。 */
const mqErr=error=>({ok:false,error});
function mqNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function mqFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const MQ_G=9.81;
/* mq1 圆管流量与流速：dVal 管内径 D（mm），vVal 平均流速 v（m/s） */
function mqPipe(dVal,vVal){
 const dMm=mqNum(dVal),velocity=mqNum(vVal);
 if(!isFinite(dMm)||dMm<=0)
  return mqErr('管内径 D 无效：请填大于 0 的管内径（单位 mm，如 100；应填内径，不是公称直径或外径）。');
 if(!isFinite(velocity)||velocity<0)
  return mqErr('平均流速 v 无效：请填大于等于 0 的平均流速（单位 m/s，如 1.5）。');
 const dM=dMm/1000;
 const area=Math.PI*dM*dM/4;
 const flow=area*velocity;
 const warnings=[];
 if(velocity>3)
  warnings.push('流速 '+mqFmt(velocity,2)+' m/s 已超过 3 m/s：沿程损失随流速陡增，关阀水锤与噪声风险明显上升，给水管一般控制在约 2.5 m/s 以内，请考虑放大管径。');
 if(velocity===0)
  warnings.push('流速为 0，流量为 0：如非停水工况，请核对流速输入。');
 else if(velocity<0.3)
  warnings.push('流速仅 '+mqFmt(velocity,2)+' m/s，偏低：污水或含砂水易淤积沉降，请结合自清流速要求核对。');
 return{ok:true,dMm,dM,velocity,area,flow,flowM3h:flow*3600,flowLs:flow*1000,
  halfDiameterVelocity:velocity*4,warning:warnings.join(' ')};}
/* mq2 Hazen-Williams：lVal 管长 L（m），qVal 流量 Q（L/s），
   dVal 管内径 d（mm），cVal 粗糙系数 C（无量纲） */
function mqHead(lVal,qVal,dVal,cVal){
 const length=mqNum(lVal),flowLs=mqNum(qVal),dMm=mqNum(dVal),coef=mqNum(cVal);
 if(!isFinite(length)||length<=0)
  return mqErr('管长 L 无效：请填大于 0 的管长（单位 m，如 100）。');
 if(!isFinite(flowLs)||flowLs<=0)
  return mqErr('流量 Q 无效：请填大于 0 的流量（单位 L/s，如 10；注意不是 m³/h，m³/h 数值除以 3.6 才是 L/s）。');
 if(!isFinite(dMm)||dMm<=0)
  return mqErr('管内径 d 无效：请填大于 0 的管内径（单位 mm，如 100；应填内径，不是公称直径或外径）。');
 if(!isFinite(coef)||coef<=0)
  return mqErr('粗糙系数 C 无效：请填大于 0 的 Hazen-Williams 粗糙系数（无量纲，如新塑料管约 150、普通钢管约 130，须按管材与老化程度取）。');
 const flow=flowLs/1000,dM=dMm/1000;
 const headLoss=10.67*length*Math.pow(flow,1.852)/
  (Math.pow(coef,1.852)*Math.pow(dM,4.87));
 const perKm=headLoss/length*1000;
 const pressureKpa=1000*MQ_G*headLoss/1000;
 const velocity=flow/(Math.PI*dM*dM/4);
 const warnings=[];
 if(perKm>30)
  warnings.push('单位长度损失约 '+mqFmt(perKm,2)+' m/km，偏大：能耗与水泵扬程负担高，通常说明管径偏小或流量偏大，请考虑放大管径。');
 if(velocity>3)
  warnings.push('管内平均流速约 '+mqFmt(velocity,2)+' m/s，超过 3 m/s：水锤与噪声风险上升，请考虑放大管径。');
 if(coef<80||coef>160)
  warnings.push('粗糙系数 C = '+mqFmt(coef,2)+' 超出常见取值范围（约 80~160）：请核对管材与老化程度，C 取错会直接放大或缩小损失。');
 return{ok:true,length,flowLs,flow,dMm,dM,coef,headLoss,perKm,pressureKpa,
  velocity,warning:warnings.join(' ')};}
/* mq3 矩形明渠曼宁公式：bVal 渠宽 b（m），yVal 水深 y（m），
   nVal 糙率 n（无量纲），sVal 底坡 S（小数，如 0.001 表示 1‰） */
function mqManning(bVal,yVal,nVal,sVal){
 const width=mqNum(bVal),depth=mqNum(yVal),roughness=mqNum(nVal),slope=mqNum(sVal);
 if(!isFinite(width)||width<=0)
  return mqErr('渠宽 b 无效：请填大于 0 的矩形渠宽（单位 m，如 0.5）。');
 if(!isFinite(depth)||depth<=0)
  return mqErr('水深 y 无效：请填大于 0 的水深（单位 m，如 0.3；是水面到渠底的深度，不是渠深）。');
 if(!isFinite(roughness)||roughness<=0)
  return mqErr('糙率 n 无效：请填大于 0 的曼宁糙率（无量纲，如混凝土衬砌约 0.013、土渠约 0.025，须按渠面材料取）。');
 if(!isFinite(slope)||slope<=0)
  return mqErr('底坡 S 无效：请填大于 0 的底坡小数（如 0.001 表示 1‰、每千米落差 1 m；不要把 1‰ 填成 1）。');
 const area=width*depth;
 const wettedPerimeter=width+2*depth;
 const hydraulicRadius=area/wettedPerimeter;
 const velocity=(1/roughness)*Math.pow(hydraulicRadius,2/3)*Math.sqrt(slope);
 const flow=area*velocity;
 const warnings=[];
 if(velocity>2)
  warnings.push('平均流速约 '+mqFmt(velocity,2)+' m/s，超过 2 m/s：土渠与一般衬砌易冲刷掏空，请核对渠面抗冲能力或设消能跌水。');
 else if(velocity<0.3)
  warnings.push('平均流速仅约 '+mqFmt(velocity,2)+' m/s，偏低：含砂水流易淤积，请结合不淤流速要求核对。');
 if(slope>=0.1)
  warnings.push('底坡 S = '+mqFmt(slope,4)+' 已达 10% 量级：请确认没有把百分数或千分数误填为小数，陡坡明渠还须校核急流与消能。');
 return{ok:true,width,depth,roughness,slope,area,wettedPerimeter,
  hydraulicRadius,velocity,flow,flowM3h:flow*3600,warning:warnings.join(' ')};}
/* mq4 水泵功率：qVal 流量 Q（m³/h），hVal 扬程 H（m），
   etaVal 效率 η（%，如 75 表示 75%），rhoVal 密度 ρ（kg/m³） */
function mqPump(qVal,hVal,etaVal,rhoVal){
 const flowM3h=mqNum(qVal),head=mqNum(hVal),etaPct=mqNum(etaVal),rho=mqNum(rhoVal);
 if(!isFinite(flowM3h)||flowM3h<=0)
  return mqErr('流量 Q 无效：请填大于 0 的流量（单位 m³/h，如 72；注意不是 L/s，L/s 数值乘 3.6 才是 m³/h）。');
 if(!isFinite(head)||head<=0)
  return mqErr('扬程 H 无效：请填大于 0 的扬程（单位 m，如 30；应含静扬程与管路损失）。');
 if(!isFinite(etaPct)||etaPct<=0||etaPct>100)
  return mqErr('效率 η 无效：请填大于 0 且不超过 100 的百分数（如 75 表示 75%；不要把 0.75 当百分数填）。');
 if(!isFinite(rho)||rho<=0)
  return mqErr('密度 ρ 无效：请填大于 0 的液体密度（单位 kg/m³，水约 1000）。');
 const flow=flowM3h/3600,eta=etaPct/100;
 const hydraulicKw=rho*MQ_G*flow*head/1000;
 const shaftKw=hydraulicKw/eta;
 const warnings=[];
 if(etaPct===100)
  warnings.push('效率取 100% 是理想上限，真实水泵达不到：轴功率会被低估，选型请按泵曲线效率并留裕量。');
 else if(etaPct<50)
  warnings.push('效率仅 '+mqFmt(etaPct,2)+'%，偏低：轴功率明显放大，请核对工况点是否偏离泵的高效区。');
 return{ok:true,flowM3h,flow,head,etaPct,eta,rho,hydraulicKw,shaftKw,
  hydraulicHp:hydraulicKw/0.7457,shaftHp:shaftKw/0.7457,
  warning:warnings.join(' ')};}
/* mq5 雷诺数与流态：vVal 平均流速 v（m/s），dVal 管内径 D（mm），
   nuVal 运动黏度 ν（×10⁻⁶ m²/s 的数值，如 20 °C 水填 1.004） */
function mqReynolds(vVal,dVal,nuVal){
 const velocity=mqNum(vVal),dMm=mqNum(dVal),nuMicro=mqNum(nuVal);
 if(!isFinite(velocity)||velocity<0)
  return mqErr('平均流速 v 无效：请填大于等于 0 的平均流速（单位 m/s，如 1.5）。');
 if(!isFinite(dMm)||dMm<=0)
  return mqErr('管内径 D 无效：请填大于 0 的管内径（单位 mm，如 100；应填内径，不是公称直径或外径）。');
 if(!isFinite(nuMicro)||nuMicro<=0)
  return mqErr('运动黏度 ν 无效：请填大于 0 的数值（单位 ×10⁻⁶ m²/s，20 °C 水约 1.004 就填 1.004，不要填 0.000001004）。');
 const dM=dMm/1000,nu=nuMicro*1e-6;
 const reynolds=velocity*dM/nu;
 let regime,warning='';
 if(reynolds<2300)regime='层流';
 else if(reynolds<=4000)regime='过渡区';
 else regime='紊流';
 if(regime==='过渡区')
  warning='Re 处于 2300~4000 过渡区：层流与紊流交替出现、阻力规律不稳定，设计计算请避开或按不利情况取值。';
 if(velocity===0)
  warning=(warning?warning+' ':'')+'流速为 0，Re = 0：如非停水工况，请核对流速输入。';
 if(velocity>3)
  warning=(warning?warning+' ':'')+'流速超过 3 m/s：水锤与噪声风险上升，请考虑放大管径。';
 return{ok:true,velocity,dMm,dM,nuMicro,nu,reynolds,regime,warning};}
const __mq={mqPipe,mqHead,mqManning,mqPump,mqReynolds,mqFmt};
if(typeof window!=='undefined')window.__mq=__mq;
if(typeof module!=='undefined'&&module.exports)module.exports=__mq;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#mq-panel')){
function mqWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_mq_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_mq_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const mqG=id=>$('#'+id).value;
/* mq1 */
mqWire('pipe',['mq-pipe-d','mq-pipe-v'],'mq-pipe-run','mq-pipe-copy','mq-pipe-status','mq-pipe-out',()=>{
 const r=mqPipe(mqG('mq-pipe-d'),mqG('mq-pipe-v'));
 if(!r.ok)return{error:r.error};
 return '圆管流量与流速：A = πD²/4，Q = A·v\n'
  +'管内径 D = '+mqFmt(r.dMm,2)+' mm（'+mqFmt(r.dM,4)+' m），平均流速 v = '+mqFmt(r.velocity,4)+' m/s\n'
  +'过流断面 A = π × '+mqFmt(r.dM,4)+'² / 4 ≈ '+mqFmt(r.area,6)+' m²\n'
  +'流量 Q = '+mqFmt(r.area,6)+' × '+mqFmt(r.velocity,4)+' ≈ '+mqFmt(r.flow,6)+' m³/s'
  +'（'+mqFmt(r.flowM3h,4)+' m³/h，'+mqFmt(r.flowLs,4)+' L/s）\n'
  +'提示：同一流量下若管径减半，断面变为 1/4，流速变为 4 倍（约 '+mqFmt(r.halfDiameterVelocity,4)+' m/s），损失与水锤风险随之陡增。\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：按满管、断面平均流速计算；D 须填内径，非满管或明渠请用本面板曼宁公式项。';
},'圆管流量计算完成。');
/* mq2 */
mqWire('head',['mq-head-l','mq-head-q','mq-head-d','mq-head-c'],'mq-head-run','mq-head-copy','mq-head-status','mq-head-out',()=>{
 const r=mqHead(mqG('mq-head-l'),mqG('mq-head-q'),mqG('mq-head-d'),mqG('mq-head-c'));
 if(!r.ok)return{error:r.error};
 return 'Hazen-Williams 沿程水头损失：hf = 10.67·L·Q^1.852/(C^1.852·d^4.87)\n'
  +'管长 L = '+mqFmt(r.length,2)+' m，流量 Q = '+mqFmt(r.flowLs,4)+' L/s（'+mqFmt(r.flow,6)+' m³/s），'
  +'管内径 d = '+mqFmt(r.dMm,2)+' mm（'+mqFmt(r.dM,4)+' m），粗糙系数 C = '+mqFmt(r.coef,2)+'\n'
  +'沿程水头损失 hf ≈ '+mqFmt(r.headLoss,4)+' m；单位长度损失约 '+mqFmt(r.perKm,4)+' m/km\n'
  +'折合压强 ρghf ≈ '+mqFmt(r.pressureKpa,4)+' kPa（ρ = 1000 kg/m³）；管内平均流速约 '+mqFmt(r.velocity,4)+' m/s\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：仅适用于水、紊流、常温；未含弯头阀门等局部损失，C 值须按管材与老化程度取，老管 C 更小、损失更大。';
},'沿程水头损失计算完成。');
/* mq3 */
mqWire('manning',['mq-manning-b','mq-manning-y','mq-manning-n','mq-manning-s'],'mq-manning-run','mq-manning-copy','mq-manning-status','mq-manning-out',()=>{
 const r=mqManning(mqG('mq-manning-b'),mqG('mq-manning-y'),mqG('mq-manning-n'),mqG('mq-manning-s'));
 if(!r.ok)return{error:r.error};
 return '矩形明渠曼宁公式：A = b·y，P = b + 2y，R = A/P，V = (1/n)·R^(2/3)·S^(1/2)，Q = A·V\n'
  +'渠宽 b = '+mqFmt(r.width,4)+' m，水深 y = '+mqFmt(r.depth,4)+' m，糙率 n = '+mqFmt(r.roughness,4)
  +'，底坡 S = '+mqFmt(r.slope,6)+'（'+mqFmt(r.slope*1000,4)+'‰）\n'
  +'过水断面 A = '+mqFmt(r.area,6)+' m²，湿周 P = '+mqFmt(r.wettedPerimeter,4)+' m，水力半径 R ≈ '+mqFmt(r.hydraulicRadius,6)+' m\n'
  +'平均流速 V ≈ '+mqFmt(r.velocity,6)+' m/s；流量 Q = A·V ≈ '+mqFmt(r.flow,6)+' m³/s（'+mqFmt(r.flowM3h,4)+' m³/h）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：按均匀流估算，未计弯道、闸门与进出口局部影响；糙率与底坡取值对结果影响大，须按渠面实况核对。';
},'明渠曼宁公式计算完成。');
/* mq4 */
mqWire('pump',['mq-pump-q','mq-pump-h','mq-pump-eta','mq-pump-rho'],'mq-pump-run','mq-pump-copy','mq-pump-status','mq-pump-out',()=>{
 const r=mqPump(mqG('mq-pump-q'),mqG('mq-pump-h'),mqG('mq-pump-eta'),mqG('mq-pump-rho'));
 if(!r.ok)return{error:r.error};
 return '水泵功率：水力功率 Ph = ρgQH，轴功率 P = Ph/η（g = 9.81 m/s²，1 hp = 0.7457 kW）\n'
  +'流量 Q = '+mqFmt(r.flowM3h,4)+' m³/h（'+mqFmt(r.flow,6)+' m³/s），扬程 H = '+mqFmt(r.head,4)+' m，'
  +'效率 η = '+mqFmt(r.etaPct,2)+'%，密度 ρ = '+mqFmt(r.rho,2)+' kg/m³\n'
  +'水力功率 Ph = '+mqFmt(r.rho,2)+' × 9.81 × '+mqFmt(r.flow,6)+' × '+mqFmt(r.head,4)
  +' ≈ '+mqFmt(r.hydraulicKw,4)+' kW（约 '+mqFmt(r.hydraulicHp,4)+' hp）\n'
  +'轴功率 P = Ph/η ≈ '+mqFmt(r.shaftKw,4)+' kW（约 '+mqFmt(r.shaftHp,4)+' hp）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：轴功率是泵轴输入功率，电机额定功率还须计电机效率并留裕量；扬程应含静扬程与管路损失，效率随工况点变化。';
},'水泵功率计算完成。');
/* mq5 */
mqWire('reynolds',['mq-reynolds-v','mq-reynolds-d','mq-reynolds-nu'],'mq-reynolds-run','mq-reynolds-copy','mq-reynolds-status','mq-reynolds-out',()=>{
 const r=mqReynolds(mqG('mq-reynolds-v'),mqG('mq-reynolds-d'),mqG('mq-reynolds-nu'));
 if(!r.ok)return{error:r.error};
 return '雷诺数与流态：Re = vD/ν（层流 Re < 2300，过渡 2300~4000，紊流 Re > 4000）\n'
  +'平均流速 v = '+mqFmt(r.velocity,4)+' m/s，管内径 D = '+mqFmt(r.dMm,2)+' mm（'+mqFmt(r.dM,4)+' m），'
  +'运动黏度 ν = '+mqFmt(r.nuMicro,4)+'×10⁻⁶ m²/s\n'
  +'雷诺数 Re = '+mqFmt(r.velocity,4)+' × '+mqFmt(r.dM,4)+' / ('+mqFmt(r.nuMicro,4)+'×10⁻⁶) ≈ '+mqFmt(r.reynolds,2)
  +'（约 '+Math.round(r.reynolds)+'），流态：'+r.regime+'\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：判别界限为圆管工程常用值；ν 随水温变化明显（水温越低黏度越大），须按实际水温取，临界附近流态还受入口扰动影响。';
},'雷诺数与流态判别完成。');
}
/* ===== 船舶与航海：船体速度（排水型）/排水量估算/初稳性高 GM 与横摇周期/
   每厘米吃水吨数 TPC 与吃水变化/航程时间与燃油（2027-01-02 16点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 mq 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast。
   口径：
   nr1 船体速度（排水型）：v（kn）= 1.34×√(Lwl 英尺)，Lwl 输入 m、
   内部按 1 m = 3.28084 ft 换算，另给 km/h（1 kn = 1.852 km/h）。
   经验公式，滑行艇等不适用。已知答案：Lwl = 10 m → v ≈ 7.68 kn ≈ 14.22 km/h。
   校验 Lwl > 0。
   nr2 排水量估算：∇ = L×B×d×Cb，Δ = ∇×ρ。L 船长、B 船宽、d 吃水（m），
   Cb 方形系数（0~1），ρ 水密度（t/m³，海水 1.025、淡水 1.000）。
   已知答案：100×20×8×0.70×1.025 → ∇ = 11200 m³、Δ = 11480 t。
   校验 L、B、d、ρ > 0、0 < Cb ≤ 1。
   nr3 初稳性高 GM：GM = KB + BM − KG（m）。判读 GM < 0 不稳定、
   0~0.15 偏小需警惕、≥ 0.15 初稳性为正（仅初稳性，规范要求随船型而异）。
   横摇周期 T = 2πk/√(g·GM)，k 横摇惯性半径（m），g = 9.81 m/s²，
   GM ≤ 0 时不算周期。已知答案：KB = 2、BM = 3.5、KG = 4.2、k = 7 →
   GM = 1.30 m、T ≈ 12.32 s。校验 KB、BM、KG ≥ 0、k > 0。
   nr4 每厘米吃水吨数 TPC：TPC = Awp×ρ/100（t/cm），Awp 水线面面积（m²），
   ρ 水密度（t/m³）；吃水变化 = ΔW/TPC（cm），ΔW 装载变化量（t，
   正装载/负卸载），结果正为加深、负为变浅。
   已知答案：Awp = 1200、ρ = 1.025、ΔW = 123 → TPC = 12.30 t/cm、
   吃水加深 10.0 cm。校验 Awp、ρ > 0、ΔW 为有限数。
   nr5 航程时间与燃油：时间 = D/V（D 航程 n mile、V 航速 kn，结果小时
   再换天），总耗油 = q×天数（q 日耗油 t/day），CO₂ 按 3.114 t/t
   （IMO 常用因子）估算。已知答案：D = 1200、V = 12、q = 20 →
   100 h、4.17 天、83.33 t、CO₂ 约 259.5 t。校验 D、V > 0、q ≥ 0。
   均为教学估算，不代替船舶设计/稳性校核与航行计划。 */
const nrErr=error=>({ok:false,error});
function nrNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function nrFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const NR_G=9.81,NR_FT_PER_M=3.28084,NR_KMH_PER_KN=1.852,NR_CO2_PER_FUEL=3.114;
/* nr1 船体速度（排水型）：lwlVal 水线长 Lwl（m） */
function nrSpeed(lwlVal){
 const lwlM=nrNum(lwlVal);
 if(!isFinite(lwlM)||lwlM<=0)
  return nrErr('水线长 Lwl 无效：请填大于 0 的水线长（单位 m，如 10；是水线处船长，不是总长）。');
 const lwlFt=lwlM*NR_FT_PER_M;
 const knots=1.34*Math.sqrt(lwlFt);
 const warnings=[];
 if(lwlM<3)
  warnings.push('水线长仅 '+nrFmt(lwlM,2)+' m：小艇受载荷、船型与海况影响大，经验公式误差明显，结果只作量级参考。');
 return{ok:true,lwlM,lwlFt,knots,kmh:knots*NR_KMH_PER_KN,
  warning:warnings.join(' ')};}
/* nr2 排水量估算：lVal 船长 L（m），bVal 船宽 B（m），dVal 吃水 d（m），
   cbVal 方形系数 Cb（0~1），rhoVal 水密度 ρ（t/m³） */
function nrDisp(lVal,bVal,dVal,cbVal,rhoVal){
 const length=nrNum(lVal),beam=nrNum(bVal),draft=nrNum(dVal),
  cb=nrNum(cbVal),rho=nrNum(rhoVal);
 if(!isFinite(length)||length<=0)
  return nrErr('船长 L 无效：请填大于 0 的船长（单位 m，如 100；应取该吃水状态的水线长）。');
 if(!isFinite(beam)||beam<=0)
  return nrErr('船宽 B 无效：请填大于 0 的船宽（单位 m，如 20；应取水线处最大宽度）。');
 if(!isFinite(draft)||draft<=0)
  return nrErr('吃水 d 无效：请填大于 0 的吃水（单位 m，如 8；是水面到龙骨底的深度）。');
 if(!isFinite(cb)||cb<=0||cb>1)
  return nrErr('方形系数 Cb 无效：请填大于 0 且不超过 1 的方形系数（如 0.70；不要把 70 当百分数填）。');
 if(!isFinite(rho)||rho<=0)
  return nrErr('水密度 ρ 无效：请填大于 0 的水密度（单位 t/m³，海水 1.025、淡水 1.000；不要填 1025）。');
 const volume=length*beam*draft*cb;
 const displacement=volume*rho;
 const warnings=[];
 if(rho<0.95||rho>1.10)
  warnings.push('水密度 ρ = '+nrFmt(rho,4)+' t/m³ 超出常见水域范围（淡水 1.000~海水约 1.025）：请核对单位与水域，ρ 取错会按比例放大或缩小排水量。');
 if(cb>0.95)
  warnings.push('方形系数 Cb = '+nrFmt(cb,4)+' 接近 1：船体几乎是长方体，常见船型很少如此肥大，请核对 Cb 取值。');
 else if(cb<0.30)
  warnings.push('方形系数 Cb = '+nrFmt(cb,4)+' 偏小：多见于细瘦高速船型，普通货船通常更大，请核对 Cb 取值。');
 return{ok:true,length,beam,draft,cb,rho,volume,displacement,
  warning:warnings.join(' ')};}
/* nr3 初稳性高 GM：kbVal 浮心高度 KB（m），bmVal 横稳心半径 BM（m），
   kgVal 重心高度 KG（m），kVal 横摇惯性半径 k（m） */
function nrGM(kbVal,bmVal,kgVal,kVal){
 const kb=nrNum(kbVal),bm=nrNum(bmVal),kg=nrNum(kgVal),k=nrNum(kVal);
 if(!isFinite(kb)||kb<0)
  return nrErr('浮心高度 KB 无效：请填大于等于 0 的浮心高度（单位 m，如 2；自龙骨基线量起）。');
 if(!isFinite(bm)||bm<0)
  return nrErr('横稳心半径 BM 无效：请填大于等于 0 的横稳心半径（单位 m，如 3.5）。');
 if(!isFinite(kg)||kg<0)
  return nrErr('重心高度 KG 无效：请填大于等于 0 的重心高度（单位 m，如 4.2；自龙骨基线量起）。');
 if(!isFinite(k)||k<=0)
  return nrErr('横摇惯性半径 k 无效：请填大于 0 的横摇惯性半径（单位 m，如 7）。');
 const gm=kb+bm-kg;
 let verdict,warning='';
 if(gm<0)verdict='初稳性不稳定';
 else if(gm<0.15)verdict='GM 偏小，需警惕';
 else verdict='初稳性为正';
 const period=gm>0?2*Math.PI*k/Math.sqrt(NR_G*gm):null;
 if(gm<0)
  warning='GM 为负：重心高于稳心，直立平衡不稳定，船舶会倾斜到新的平衡位置或倾覆；横摇周期公式在 GM ≤ 0 时无意义，未计算。须降低重心或增大水线面惯性，并做完整稳性校核。';
 else if(gm===0)
  warning='GM = 0：初稳性临界，横摇周期公式分母为 0，未计算；实际装载须留出明确的正 GM 裕量并做完整稳性校核。';
 else if(gm<0.15)
  warning='GM 仅 '+nrFmt(gm,4)+' m，裕量很小：自由液面、装载偏差与风浪都可能使其转负，须按适用规范复核并考虑自由液面修正。';
 else if(gm>3)
  warning='GM 达 '+nrFmt(gm,4)+' m，初稳性很硬：横摇周期短、横摇加速度大，货物绑扎与人员舒适性须一并考虑，过大 GM 不等于更安全。';
 return{ok:true,kb,bm,kg,k,gm,verdict,period,warning};}
/* nr4 每厘米吃水吨数 TPC：awpVal 水线面面积 Awp（m²），
   rhoVal 水密度 ρ（t/m³），dwVal 装载变化量 ΔW（t，正装载/负卸载） */
function nrTPC(awpVal,rhoVal,dwVal){
 const awp=nrNum(awpVal),rho=nrNum(rhoVal),deltaW=nrNum(dwVal);
 if(!isFinite(awp)||awp<=0)
  return nrErr('水线面面积 Awp 无效：请填大于 0 的水线面面积（单位 m²，如 1200）。');
 if(!isFinite(rho)||rho<=0)
  return nrErr('水密度 ρ 无效：请填大于 0 的水密度（单位 t/m³，海水 1.025、淡水 1.000；不要填 1025）。');
 if(!isFinite(deltaW))
  return nrErr('装载变化量 ΔW 无效：请填有限数值（单位 t，正数表示装载、负数表示卸载，如 123 或 -123）。');
 const tpc=awp*rho/100;
 const draftChangeCm=deltaW/tpc;
 const warnings=[];
 if(rho<0.95||rho>1.10)
  warnings.push('水密度 ρ = '+nrFmt(rho,4)+' t/m³ 超出常见水域范围（淡水 1.000~海水约 1.025）：请核对单位与水域。');
 if(Math.abs(draftChangeCm)>100)
  warnings.push('吃水变化约 '+nrFmt(Math.abs(draftChangeCm),2)+' cm，超过 1 m：水线面面积随吃水明显变化，平行沉浮估算误差变大，请改查静水力曲线并考虑纵倾。');
 if(deltaW===0)
  warnings.push('装载变化量为 0，吃水不变：如非核算工况，请核对 ΔW 输入。');
 return{ok:true,awp,rho,deltaW,tpc,draftChangeCm,
  draftChangeM:draftChangeCm/100,warning:warnings.join(' ')};}
/* nr5 航程时间与燃油：dVal 航程 D（n mile），vVal 航速 V（kn），
   qVal 日耗油 q（t/day） */
function nrVoyage(dVal,vVal,qVal){
 const distance=nrNum(dVal),speed=nrNum(vVal),dailyFuel=nrNum(qVal);
 if(!isFinite(distance)||distance<=0)
  return nrErr('航程 D 无效：请填大于 0 的航程（单位 n mile，如 1200；注意不是 km，km 数值除以 1.852 才是 n mile）。');
 if(!isFinite(speed)||speed<=0)
  return nrErr('航速 V 无效：请填大于 0 的航速（单位 kn，即 n mile/h，如 12）。');
 if(!isFinite(dailyFuel)||dailyFuel<0)
  return nrErr('日耗油 q 无效：请填大于等于 0 的日耗油（单位 t/day，如 20）。');
 const hours=distance/speed;
 const days=hours/24;
 const fuel=dailyFuel*days;
 const co2=fuel*NR_CO2_PER_FUEL;
 const warnings=[];
 if(dailyFuel===0)
  warnings.push('日耗油为 0，总耗油与 CO₂ 均为 0：如非无动力或核算工况，请核对 q 输入。');
 if(speed>40)
  warnings.push('航速 '+nrFmt(speed,2)+' kn 很高：普通商船很少达到，请核对是否把 km/h 数值当 kn 填入；高速下日耗油通常随航速陡增，q 须与该航速对应。');
 return{ok:true,distance,speed,dailyFuel,hours,days,fuel,co2,
  warning:warnings.join(' ')};}
const __nr={nrSpeed,nrDisp,nrGM,nrTPC,nrVoyage,nrFmt};
if(typeof window!=='undefined')window.__nr=__nr;
if(typeof module!=='undefined'&&module.exports)module.exports=__nr;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#nr-panel')){
function nrWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_nr_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_nr_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 return ()=>result;
}
const nrG=id=>$('#'+id).value;
/* nr1 */
nrWire('speed',['nr-speed-lwl'],'nr-speed-run','nr-speed-copy','nr-speed-status','nr-speed-out',()=>{
 const r=nrSpeed(nrG('nr-speed-lwl'));
 if(!r.ok)return{error:r.error};
 return '船体速度（排水型）：v（kn）= 1.34 × √(Lwl 英尺)，1 m = 3.28084 ft，1 kn = 1.852 km/h\n'
  +'水线长 Lwl = '+nrFmt(r.lwlM,4)+' m（'+nrFmt(r.lwlFt,4)+' ft）\n'
  +'船体速度 v = 1.34 × √'+nrFmt(r.lwlFt,4)+' ≈ '+nrFmt(r.knots,4)+' kn（约 '+nrFmt(r.kmh,4)+' km/h）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：经验公式，给出排水型船体兴波阻力陡增的大致界限，不是最高航速；滑行艇、水翼艇不适用，细长船体可超过，实际航速还受主机功率与海况限制。';
},'船体速度计算完成。');
/* nr2 */
nrWire('disp',['nr-disp-l','nr-disp-b','nr-disp-d','nr-disp-cb','nr-disp-rho'],'nr-disp-run','nr-disp-copy','nr-disp-status','nr-disp-out',()=>{
 const r=nrDisp(nrG('nr-disp-l'),nrG('nr-disp-b'),nrG('nr-disp-d'),nrG('nr-disp-cb'),nrG('nr-disp-rho'));
 if(!r.ok)return{error:r.error};
 return '排水量估算：排水体积 ∇ = L × B × d × Cb，排水量 Δ = ∇ × ρ\n'
  +'船长 L = '+nrFmt(r.length,4)+' m，船宽 B = '+nrFmt(r.beam,4)+' m，吃水 d = '+nrFmt(r.draft,4)+' m，'
  +'方形系数 Cb = '+nrFmt(r.cb,4)+'，水密度 ρ = '+nrFmt(r.rho,4)+' t/m³\n'
  +'排水体积 ∇ = '+nrFmt(r.length,4)+' × '+nrFmt(r.beam,4)+' × '+nrFmt(r.draft,4)+' × '+nrFmt(r.cb,4)
  +' = '+nrFmt(r.volume,4)+' m³\n'
  +'排水量 Δ = '+nrFmt(r.volume,4)+' × '+nrFmt(r.rho,4)+' = '+nrFmt(r.displacement,4)+' t\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：L、B 应取同一吃水状态的水线尺度；海水 ρ 约 1.025、淡水 1.000，同一船由海水进入淡水吃水会加深。正式排水量须查静水力曲线，不代替船舶设计。';
},'排水量计算完成。');
/* nr3 */
nrWire('gm',['nr-gm-kb','nr-gm-bm','nr-gm-kg','nr-gm-k'],'nr-gm-run','nr-gm-copy','nr-gm-status','nr-gm-out',()=>{
 const r=nrGM(nrG('nr-gm-kb'),nrG('nr-gm-bm'),nrG('nr-gm-kg'),nrG('nr-gm-k'));
 if(!r.ok)return{error:r.error};
 return '初稳性高：GM = KB + BM − KG；横摇周期 T = 2πk/√(g·GM)（g = 9.81 m/s²）\n'
  +'KB = '+nrFmt(r.kb,4)+' m，BM = '+nrFmt(r.bm,4)+' m，KG = '+nrFmt(r.kg,4)+' m，k = '+nrFmt(r.k,4)+' m\n'
  +'GM = '+nrFmt(r.kb,4)+' + '+nrFmt(r.bm,4)+' − '+nrFmt(r.kg,4)+' = '+nrFmt(r.gm,4)+' m，判读：'+r.verdict+'\n'
  +(r.period===null
   ?'横摇周期：GM ≤ 0，不计算（公式在 GM ≤ 0 时无意义）\n'
   :'横摇周期 T = 2π × '+nrFmt(r.k,4)+' / √(9.81 × '+nrFmt(r.gm,4)+') ≈ '+nrFmt(r.period,4)+' s\n')
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：仅为初稳性判读，未计自由液面修正；规范对 GM 与复原力臂的要求随船型、航区与装载状态而异，不代替完整稳性校核。';
},'初稳性高与横摇周期计算完成。');
/* nr4 */
nrWire('tpc',['nr-tpc-awp','nr-tpc-rho','nr-tpc-dw'],'nr-tpc-run','nr-tpc-copy','nr-tpc-status','nr-tpc-out',()=>{
 const r=nrTPC(nrG('nr-tpc-awp'),nrG('nr-tpc-rho'),nrG('nr-tpc-dw'));
 if(!r.ok)return{error:r.error};
 return '每厘米吃水吨数：TPC = Awp × ρ/100；吃水变化 = ΔW/TPC\n'
  +'水线面面积 Awp = '+nrFmt(r.awp,4)+' m²，水密度 ρ = '+nrFmt(r.rho,4)+' t/m³，'
  +'装载变化量 ΔW = '+nrFmt(r.deltaW,4)+' t（'+(r.deltaW>0?'装载':r.deltaW<0?'卸载':'无变化')+'）\n'
  +'TPC = '+nrFmt(r.awp,4)+' × '+nrFmt(r.rho,4)+' / 100 = '+nrFmt(r.tpc,4)+' t/cm\n'
  +'吃水变化 = '+nrFmt(r.deltaW,4)+' / '+nrFmt(r.tpc,4)+' = '+nrFmt(r.draftChangeCm,4)+' cm'
  +'（'+(r.draftChangeCm>0?'吃水加深':r.draftChangeCm<0?'吃水变浅':'吃水不变')
  +' '+nrFmt(Math.abs(r.draftChangeCm),4)+' cm，约 '+nrFmt(Math.abs(r.draftChangeM),4)+' m）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：按水线面面积不变的平行沉浮估算，未计纵倾与水密度变化；变化大时须查静水力曲线。';
},'TPC 与吃水变化计算完成。');
/* nr5 */
nrWire('voyage',['nr-voyage-d','nr-voyage-v','nr-voyage-q'],'nr-voyage-run','nr-voyage-copy','nr-voyage-status','nr-voyage-out',()=>{
 const r=nrVoyage(nrG('nr-voyage-d'),nrG('nr-voyage-v'),nrG('nr-voyage-q'));
 if(!r.ok)return{error:r.error};
 return '航程时间与燃油：时间 = D/V，总耗油 = q × 天数，CO₂ = 总耗油 × 3.114（IMO 常用因子，估算）\n'
  +'航程 D = '+nrFmt(r.distance,4)+' n mile，航速 V = '+nrFmt(r.speed,4)+' kn，日耗油 q = '+nrFmt(r.dailyFuel,4)+' t/day\n'
  +'航行时间 = '+nrFmt(r.distance,4)+' / '+nrFmt(r.speed,4)+' = '+nrFmt(r.hours,4)+' h（'+nrFmt(r.days,4)+' 天）\n'
  +'总耗油 = '+nrFmt(r.dailyFuel,4)+' × '+nrFmt(r.days,4)+' ≈ '+nrFmt(r.fuel,4)+' t\n'
  +'CO₂ 排放 ≈ '+nrFmt(r.fuel,4)+' × 3.114 ≈ '+nrFmt(r.co2,4)+' t\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：未计进出港机动、气象海况、洋流与等候时间；日耗油随航速、吃水与海况变化，须与所填航速对应，CO₂ 为按常用因子的估算。';
},'航程时间与燃油计算完成。');
}
/* ===== 航空与飞行：升力与失速速度/滑翔比与滑翔距离/盘旋转弯半径与过载/
   Breguet 航程（喷气）/ISA 标准大气（对流层）（2027-01-02 18点轮新增） =====
   纯函数在前（可 node 直接 require 验证），DOM 绑定在后，仿 nr 面板结构：
   输入变化即自动重算（input/change 监听，自动重算不弹 toast），手动点按钮才 toast，
   绑定后立即自动算一次，默认打开即显示已知答案结果。
   口径：
   os1 升力与失速：L = 0.5ρv²S·CL，vs = √(2W/(ρS·CLmax))。
   ρ 空气密度（kg/m³）、S 机翼面积（m²）、v 真空速（m/s）、CL/CLmax 无量纲、
   W 重力（N）。已知答案：ρ = 1.225、S = 16.2、v = 50、CL = 0.5 →
   L = 12403.125 N；W = 10400、CLmax = 1.6 → vs ≈ 25.59 m/s。
   校验 ρ、S、W、CLmax > 0，v ≥ 0，CL 为有限数。
   os2 滑翔：静风距离 = 高度×L/D，下降角 = atan(1/(L/D))，
   下降率 ≈ v/(L/D)（近似，严格为 v·sin(下降角)，已标注）。
   已知答案：1000 m、L/D = 10、v = 30 → 10000 m、5.71°、3 m/s。
   校验高度、L/D、v > 0。
   os3 盘旋转弯：R = v²/(g·tanφ)，n = 1/cosφ，ω = g·tanφ/v（°/s），
   g = 9.81 m/s²。已知答案：v = 60、φ = 30° → R ≈ 635.61 m、
   n ≈ 1.155、ω ≈ 5.41°/s。校验 v > 0、0 < φ < 90。
   os4 Breguet（喷气）：R = (V/cT)(L/D)ln(W0/W1)，V km/h、
   cT 重量比耗油率 1/h、W0/W1 同单位。已知答案：V = 800、cT = 0.6、
   L/D = 15、W0/W1 = 62500/50000 = 1.25 → R ≈ 4462.87 km。
   校验 V、cT、L/D、W1 > 0 且 W0 > W1。
   os5 ISA 对流层：T = 288.15−0.0065h（K），
   p = 101325(1−0.0065h/288.15)^5.2559（Pa），ρ = p/(287.05T)（kg/m³）。
   已知答案：h = 3000 → T = 268.65 K、p ≈ 70108 Pa、ρ ≈ 0.9091 kg/m³；
   h = 0 → 101325 Pa、ρ ≈ 1.225 kg/m³。校验 0 ≤ h ≤ 11000，
   h > 11000 报错提示超出对流层公式范围，不外推。
   均为教学估算，不代替飞行手册/性能图表与适航数据。 */
const osErr=error=>({ok:false,error});
function osNum(v){if(v===null||v===undefined||String(v).trim()==='')return NaN;return Number(v);}
function osFmt(v,dec){return String(parseFloat(v.toFixed(dec===undefined?4:dec)));}
const OS_G=9.81;
/* os1 升力与失速：rhoVal 空气密度（kg/m³），sVal 机翼面积 S（m²），
   vVal 真空速 v（m/s），clVal 升力系数 CL，wVal 重力 W（N），
   clmaxVal 最大升力系数 CLmax */
function osLift(rhoVal,sVal,vVal,clVal,wVal,clmaxVal){
 const rho=osNum(rhoVal),s=osNum(sVal),v=osNum(vVal),cl=osNum(clVal),
  w=osNum(wVal),clmax=osNum(clmaxVal);
 if(!isFinite(rho)||rho<=0)
  return osErr('空气密度 ρ 无效：请填大于 0 的空气密度（单位 kg/m³，海平面标准值 1.225；不要填 1225）。');
 if(!isFinite(s)||s<=0)
  return osErr('机翼面积 S 无效：请填大于 0 的机翼面积（单位 m²，如 16.2）。');
 if(!isFinite(v)||v<0)
  return osErr('真空速 v 无效：请填大于等于 0 的真空速（单位 m/s，如 50；km/h 数值除以 3.6 才是 m/s）。');
 if(!isFinite(cl))
  return osErr('升力系数 CL 无效：请填有限数值（无量纲，如 0.5；不要填百分数）。');
 if(!isFinite(w)||w<=0)
  return osErr('重力 W 无效：请填大于 0 的重力（单位 N，如 10400；是质量 kg 乘 9.81，不是质量本身）。');
 if(!isFinite(clmax)||clmax<=0)
  return osErr('最大升力系数 CLmax 无效：请填大于 0 的最大升力系数（无量纲，如 1.6）。');
 const lift=0.5*rho*v*v*s*cl;
 const stall=Math.sqrt(2*w/(rho*s*clmax));
 const warnings=[];
 if(cl<0)
  warnings.push('升力系数 CL 为负，升力向下：常规正飞状态 CL 应为正，请核对迎角状态与输入符号。');
 if(cl>clmax)
  warnings.push('升力系数 CL = '+osFmt(cl,4)+' 超过 CLmax = '+osFmt(clmax,4)+'：已越过失速迎角，实际 CL 不会继续线性增大，该升力不可达。');
 if(v>0&&v<stall)
  warnings.push('真空速 '+osFmt(v,2)+' m/s 低于失速速度 '+osFmt(stall,2)+' m/s：即使拉到 CLmax 升力也不足以平衡重力，将进入失速。');
 if(rho>1.3)
  warnings.push('空气密度 ρ = '+osFmt(rho,4)+' kg/m³ 高于海平面标准值 1.225 较多：请核对高度与单位，ρ 取错会按比例放大升力、压低失速速度。');
 return{ok:true,rho,s,v,cl,w,clmax,lift,stall,
  liftRatio:lift/w,warning:warnings.join(' ')};}
/* os2 滑翔：hVal 离地高度（m），ldVal 滑翔比 L/D，vVal 滑翔速度（m/s） */
function osGlide(hVal,ldVal,vVal){
 const h=osNum(hVal),ld=osNum(ldVal),v=osNum(vVal);
 if(!isFinite(h)||h<=0)
  return osErr('离地高度无效：请填大于 0 的离地高度（单位 m，如 1000；是离地高度，不是海拔）。');
 if(!isFinite(ld)||ld<=0)
  return osErr('滑翔比 L/D 无效：请填大于 0 的滑翔比（无量纲，如 10；不要填成下降角）。');
 if(!isFinite(v)||v<=0)
  return osErr('滑翔速度 v 无效：请填大于 0 的滑翔速度（单位 m/s，如 30）。');
 const distance=h*ld;
 const angleDeg=Math.atan(1/ld)*180/Math.PI;
 const sink=v/ld;
 const warnings=[];
 if(ld<3)
  warnings.push('滑翔比仅 '+osFmt(ld,2)+'：下降很陡，多见于大阻力构型或螺旋桨风车状态，请核对 L/D 取值。');
 if(ld>40)
  warnings.push('滑翔比达 '+osFmt(ld,2)+'：只有高性能滑翔机才接近，请核对是否把别的比值填成了 L/D。');
 return{ok:true,h,ld,v,distance,angleDeg,sink,
  timeSec:h/sink,warning:warnings.join(' ')};}
/* os3 盘旋转弯：vVal 真空速 v（m/s），phiVal 坡度 φ（°） */
function osTurn(vVal,phiVal){
 const v=osNum(vVal),phi=osNum(phiVal);
 if(!isFinite(v)||v<=0)
  return osErr('真空速 v 无效：请填大于 0 的真空速（单位 m/s，如 60；km/h 数值除以 3.6 才是 m/s）。');
 if(!isFinite(phi)||phi<=0||phi>=90)
  return osErr('坡度 φ 无效：请填大于 0 且小于 90 的坡度（单位 °，如 30；φ 达到 90° 时水平转弯公式发散，过载无穷大）。');
 const rad=phi*Math.PI/180;
 const radius=v*v/(OS_G*Math.tan(rad));
 const load=1/Math.cos(rad);
 const rateDeg=OS_G*Math.tan(rad)/v*180/Math.PI;
 const warnings=[];
 if(phi>60)
  warnings.push('坡度 '+osFmt(phi,2)+'° 很大，过载 n = '+osFmt(load,3)+'：失速速度按 √n 升至平飞的 '+osFmt(Math.sqrt(load),3)+' 倍，结构与人体耐受须一并考虑。');
 else if(phi>45)
  warnings.push('坡度 '+osFmt(phi,2)+'° 较陡，过载 n = '+osFmt(load,3)+'：失速速度按 √n 上升，转弯中须留速度裕量。');
 return{ok:true,v,phi,radius,load,rateDeg,
  periodSec:360/rateDeg,stallFactor:Math.sqrt(load),
  warning:warnings.join(' ')};}
/* os4 Breguet 航程（喷气）：vVal 巡航速度 V（km/h），
   ctVal 重量比耗油率 cT（1/h），ldVal 升阻比 L/D，
   w0Val 起始重量 W0，w1Val 结束重量 W1（与 W0 同单位） */
function osBreguet(vVal,ctVal,ldVal,w0Val,w1Val){
 const v=osNum(vVal),ct=osNum(ctVal),ld=osNum(ldVal),
  w0=osNum(w0Val),w1=osNum(w1Val);
 if(!isFinite(v)||v<=0)
  return osErr('巡航速度 V 无效：请填大于 0 的巡航速度（单位 km/h，如 800；不是 m/s）。');
 if(!isFinite(ct)||ct<=0)
  return osErr('耗油率 cT 无效：请填大于 0 的重量比耗油率（单位 1/h，如 0.6；手册若给 mg/(N·s) 等单位须先换算）。');
 if(!isFinite(ld)||ld<=0)
  return osErr('升阻比 L/D 无效：请填大于 0 的巡航升阻比（无量纲，如 15）。');
 if(!isFinite(w1)||w1<=0)
  return osErr('结束重量 W1 无效：请填大于 0 的巡航结束重量（与 W0 同单位，如 50000）。');
 if(!isFinite(w0)||w0<=w1)
  return osErr('起始重量 W0 无效：W0 须大于 W1（巡航中烧油重量只减不增，如 W0 = 62500、W1 = 50000；W0 不大于 W1 时航程为零或无意义）。');
 const ratio=w0/w1;
 const range=(v/ct)*ld*Math.log(ratio);
 const warnings=[];
 if(ct>1.5)
  warnings.push('耗油率 cT = '+osFmt(ct,4)+' /h 偏大：现代涡扇巡航重量比耗油率多在 0.5~0.7 /h 量级，请核对单位是否已换算为 1/h。');
 if(ld>25)
  warnings.push('升阻比 L/D = '+osFmt(ld,2)+' 很高：大型客机巡航多在 15~20 量级，请核对 L/D 取值。');
 if(ratio>1.6)
  warnings.push('重量比 W0/W1 = '+osFmt(ratio,3)+' 很大，意味着巡航烧掉起始重量的 '+osFmt((1-1/ratio)*100,2)+'%：请核对 W0、W1 是否含了不应计入的重量。');
 return{ok:true,v,ct,ld,w0,w1,ratio,range,
  enduranceH:range/v,fuelFraction:1-w1/w0,
  warning:warnings.join(' ')};}
/* os5 ISA 标准大气（对流层）：hVal 高度 h（m，0~11000） */
function osISA(hVal){
 const h=osNum(hVal);
 if(!isFinite(h)||h<0)
  return osErr('高度 h 无效：请填大于等于 0 的高度（单位 m，如 3000；不要填英尺，英尺数值乘 0.3048 才是 m）。');
 if(h>11000)
  return osErr('高度 h = '+osFmt(h,2)+' m 超出对流层公式范围（0~11000 m）：11000 m 以上进入同温层，温度不再按 −6.5 K/km 下降，本项不外推，请改用分层标准大气公式。');
 const tempK=288.15-0.0065*h;
 const pressure=101325*Math.pow(1-0.0065*h/288.15,5.2559);
 const density=pressure/(287.05*tempK);
 const warnings=[];
 if(h===11000)
  warnings.push('h 恰为对流层顶 11000 m：再高温度转入同温层恒定段，本公式到此为止。');
 return{ok:true,h,tempK,tempC:tempK-273.15,pressure,density,
  pressureRatio:pressure/101325,densityRatio:density/1.225,
  warning:warnings.join(' ')};}
const __os={osLift,osGlide,osTurn,osBreguet,osISA,osFmt};
if(typeof window!=='undefined')window.__os=__os;
if(typeof module!=='undefined'&&module.exports)module.exports=__os;

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#os-panel')){
function osWire(key,ids,runBtn,copyBtn,statusId,outId,compute,okMsg){
 let result='';
 try{const saved=store.get('ml2_os_'+key+'_'+p.id,null);
  if(saved)ids.forEach(id=>{if(saved[id]!==undefined)$('#'+id).value=saved[id];});}catch(e){}
 function run(auto){
  const r=compute();
  if(r&&typeof r==='object'&&r.error){
   result='';$('#'+copyBtn).disabled=true;
   $('#'+outId).textContent='❌ '+r.error;
   $('#'+statusId).textContent='❌ '+r.error;return;}
  result=r;
  $('#'+outId).textContent=result;
  $('#'+copyBtn).disabled=false;
  try{const o={};ids.forEach(id=>o[id]=$('#'+id).value);store.set('ml2_os_'+key+'_'+p.id,o);}catch(e){}
  $('#'+statusId).textContent=okMsg+' 输入已按本作保存在本机。';
  if(!auto)toast(okMsg);}
 $('#'+runBtn).onclick=()=>run(false);
 ids.forEach(id=>{
  const el=$('#'+id);
  el.addEventListener('input',()=>run(true));
  el.addEventListener('change',()=>run(true));});
 $('#'+copyBtn).onclick=()=>{
  if(!result){$('#'+statusId).textContent='还没有可复制的结果：先完成一次计算。';return;}
  copyText(result);};
 run(true);
 return ()=>result;
}
const osG=id=>$('#'+id).value;
/* os1 */
osWire('lift',['os-lift-rho','os-lift-s','os-lift-v','os-lift-cl','os-lift-w','os-lift-clmax'],'os-lift-run','os-lift-copy','os-lift-status','os-lift-out',()=>{
 const r=osLift(osG('os-lift-rho'),osG('os-lift-s'),osG('os-lift-v'),osG('os-lift-cl'),osG('os-lift-w'),osG('os-lift-clmax'));
 if(!r.ok)return{error:r.error};
 return '升力与失速速度：L = 0.5 × ρ × v² × S × CL；vs = √(2W/(ρ × S × CLmax))\n'
  +'ρ = '+osFmt(r.rho,4)+' kg/m³，S = '+osFmt(r.s,4)+' m²，v = '+osFmt(r.v,4)+' m/s，CL = '+osFmt(r.cl,4)
  +'，W = '+osFmt(r.w,4)+' N，CLmax = '+osFmt(r.clmax,4)+'\n'
  +'升力 L = 0.5 × '+osFmt(r.rho,4)+' × '+osFmt(r.v,4)+'² × '+osFmt(r.s,4)+' × '+osFmt(r.cl,4)
  +' = '+osFmt(r.lift,4)+' N（为重力的 '+osFmt(r.liftRatio,4)+' 倍）\n'
  +'失速速度 vs = √(2 × '+osFmt(r.w,4)+' / ('+osFmt(r.rho,4)+' × '+osFmt(r.s,4)+' × '+osFmt(r.clmax,4)+'))'
  +' ≈ '+osFmt(r.stall,4)+' m/s（约 '+osFmt(r.stall*3.6,4)+' km/h）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：CL 随迎角与襟翼状态变化，越过失速迎角后不再增大；vs 为该重量与密度下的平飞失速速度，转弯过载下按 √n 上升。不代替飞行手册性能数据。';
},'升力与失速速度计算完成。');
/* os2 */
osWire('glide',['os-glide-h','os-glide-ld','os-glide-v'],'os-glide-run','os-glide-copy','os-glide-status','os-glide-out',()=>{
 const r=osGlide(osG('os-glide-h'),osG('os-glide-ld'),osG('os-glide-v'));
 if(!r.ok)return{error:r.error};
 return '滑翔比与滑翔距离：静风距离 = 高度 × L/D，下降角 = atan(1/(L/D))，下降率 ≈ v/(L/D)（近似）\n'
  +'离地高度 = '+osFmt(r.h,4)+' m，L/D = '+osFmt(r.ld,4)+'，v = '+osFmt(r.v,4)+' m/s\n'
  +'静风滑翔距离 = '+osFmt(r.h,4)+' × '+osFmt(r.ld,4)+' = '+osFmt(r.distance,4)+' m（约 '+osFmt(r.distance/1000,4)+' km）\n'
  +'下降角 = atan(1/'+osFmt(r.ld,4)+') ≈ '+osFmt(r.angleDeg,4)+'°\n'
  +'下降率 ≈ '+osFmt(r.v,4)+' / '+osFmt(r.ld,4)+' = '+osFmt(r.sink,4)+' m/s（近似式，严格为 v × sin(下降角)）'
  +'，滑翔时间约 '+osFmt(r.timeSec,4)+' s\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：静风、无转弯的理想值；风会改变对地距离，转弯与进近机动都会额外耗高，实际可用距离须留裕量。';
},'滑翔距离计算完成。');
/* os3 */
osWire('turn',['os-turn-v','os-turn-phi'],'os-turn-run','os-turn-copy','os-turn-status','os-turn-out',()=>{
 const r=osTurn(osG('os-turn-v'),osG('os-turn-phi'));
 if(!r.ok)return{error:r.error};
 return '盘旋转弯：R = v²/(g × tanφ)，n = 1/cosφ，ω = g × tanφ/v（g = 9.81 m/s²）\n'
  +'v = '+osFmt(r.v,4)+' m/s，坡度 φ = '+osFmt(r.phi,4)+'°\n'
  +'转弯半径 R = '+osFmt(r.v,4)+'² / (9.81 × tan'+osFmt(r.phi,4)+'°) ≈ '+osFmt(r.radius,4)+' m\n'
  +'载荷因数 n = 1/cos'+osFmt(r.phi,4)+'° ≈ '+osFmt(r.load,4)+'（失速速度升至平飞的 '+osFmt(r.stallFactor,4)+' 倍）\n'
  +'转弯率 ω ≈ '+osFmt(r.rateDeg,4)+'°/s，转满一圈约 '+osFmt(r.periodSec,4)+' s\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：协调水平转弯的几何关系，未计风对地轨迹的漂移；坡度越大半径越小但过载与失速速度越高。';
},'转弯半径与过载计算完成。');
/* os4 */
osWire('breguet',['os-breguet-v','os-breguet-ct','os-breguet-ld','os-breguet-w0','os-breguet-w1'],'os-breguet-run','os-breguet-copy','os-breguet-status','os-breguet-out',()=>{
 const r=osBreguet(osG('os-breguet-v'),osG('os-breguet-ct'),osG('os-breguet-ld'),osG('os-breguet-w0'),osG('os-breguet-w1'));
 if(!r.ok)return{error:r.error};
 return 'Breguet 航程（喷气）：R = (V/cT) × (L/D) × ln(W0/W1)，cT 为重量比耗油率（1/h）\n'
  +'V = '+osFmt(r.v,4)+' km/h，cT = '+osFmt(r.ct,4)+' /h，L/D = '+osFmt(r.ld,4)
  +'，W0 = '+osFmt(r.w0,4)+'，W1 = '+osFmt(r.w1,4)+'（同单位，比值 '+osFmt(r.ratio,4)+'）\n'
  +'航程 R = ('+osFmt(r.v,4)+' / '+osFmt(r.ct,4)+') × '+osFmt(r.ld,4)+' × ln('+osFmt(r.ratio,4)+')'
  +' ≈ '+osFmt(r.range,4)+' km\n'
  +'对应巡航时间约 '+osFmt(r.enduranceH,4)+' h，巡航烧油占起始重量 '+osFmt(r.fuelFraction*100,4)+'%\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：假定 V、cT、L/D 巡航中不变，未计爬升、下降、备降、等待与风；cT 若来自手册的 mg/(N·s) 等单位须先换算为 1/h 再填。';
},'Breguet 航程计算完成。');
/* os5 */
osWire('isa',['os-isa-h'],'os-isa-run','os-isa-copy','os-isa-status','os-isa-out',()=>{
 const r=osISA(osG('os-isa-h'));
 if(!r.ok)return{error:r.error};
 return 'ISA 标准大气（对流层）：T = 288.15 − 0.0065h，p = 101325 × (1 − 0.0065h/288.15)^5.2559，ρ = p/(287.05 × T)\n'
  +'高度 h = '+osFmt(r.h,4)+' m\n'
  +'温度 T = '+osFmt(r.tempK,4)+' K（'+osFmt(r.tempC,4)+' °C）\n'
  +'压强 p ≈ '+osFmt(r.pressure,4)+' Pa（海平面值的 '+osFmt(r.pressureRatio,4)+' 倍）\n'
  +'密度 ρ ≈ '+osFmt(r.density,4)+' kg/m³（海平面标准值 1.225 的 '+osFmt(r.densityRatio,4)+' 倍）\n'
  +(r.warning?'⚠️ '+r.warning+'\n':'')
  +'注：仅适用于 0~11000 m 对流层，h 超出直接报错不外推；实际大气偏离 ISA 时，密度高度与性能须按实测温度压强修正。';
},'ISA 标准大气计算完成。');
}
$$('#params input').forEach(inp=>inp.addEventListener('input',()=>{
 lxGuardSoon();
 clearTimeout(lxParamChangeTimer);
 lxParamChangeTimer=setTimeout(()=>{if(!document.contains(lxPanelEl))return;
  const s=lxLoadStats();s.paramChanges+=1;store.set(lxStatKey,s);lxRenderStats();},600);}));
$('#lx-stat-export').onclick=()=>{const s=lxLoadStats();
 const payload={app:'minilab-lx-stats',version:1,project:p.id,projectName:p.name,
  exportedAt:new Date().toISOString(),visits:s.visits,
  dwellSec:s.dwellSec+lxStatElapsed(),paramChanges:s.paramChanges,
  firstAt:s.firstAt?new Date(s.firstAt).toISOString():null,
  lastAt:s.lastAt?new Date(s.lastAt).toISOString():null};
 hxDownload(p.id+'-usage-stats.json',JSON.stringify(payload,null,2),'application/json;charset=utf-8');
 $('#lx-stat-msg').textContent='使用统计 JSON 已导出（打开 '+payload.visits+' 次，停留 '+payload.dwellSec+' 秒，参数变更 '+payload.paramChanges+' 次）。';
 toast('使用统计已导出');};
$('#lx-stat-reset').onclick=()=>{const now=Date.now();
 store.set(lxStatKey,{visits:1,dwellSec:0,paramChanges:0,firstAt:now,lastAt:now});
 lxStatStart=now;lxRenderStats();
 $('#lx-stat-msg').textContent='本作统计已重置：从本次打开重新计数（打开 1 次，停留与参数变更清零）。';
 toast('本作统计已重置');};
/* ===== 取色与体检：取色调色板/结构化提取/链接体检/存储管理/自定义快捷键（2026-12-31 10点轮新增） ===== */
const mxPanelEl=$('#mx-panel');
const mxCsvCell=lxCsvCell;
const mxEncoder=(typeof TextEncoder!=='undefined')?new TextEncoder():null;
const mxByteLen=s=>mxEncoder?mxEncoder.encode(String(s)).length:new Blob([String(s)]).size;
/* M1 取色与调色板 */
const mxPaletteKey='mx-palette-'+p.id;
function mxLoadPalette(){const v=store.get(mxPaletteKey,[]);
 return Array.isArray(v)?v.filter(c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)).map(c=>c.toUpperCase()).slice(0,24):[];}
const mxSavePalette=l=>store.set(mxPaletteKey,l.slice(0,24));
function mxParseColor(str){if(!str)return null;const s=String(str).trim().toLowerCase();
 if(s==='transparent'||s==='none')return{r:0,g:0,b:0,a:0};
 let m=s.match(/^#([0-9a-f]{3,8})$/);
 if(m){let h=m[1];if(h.length===3||h.length===4)h=h.split('').map(c=>c+c).join('');
  if(h.length===6)h+='ff';if(h.length!==8)return null;
  return{r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16),a:parseInt(h.slice(6,8),16)/255};}
 m=s.match(/^rgba?\(([^)]*)\)$/);
 if(m){const parts=m[1].split(/[\s,\/]+/).filter(Boolean).map(v=>v.endsWith('%')?parseFloat(v)*2.55:parseFloat(v));
  if(parts.length<3||parts.slice(0,3).some(v=>!isFinite(v)))return null;
  let a=parts.length>3?parts[3]:1;if(a>1)a=a/100;
  return{r:parts[0],g:parts[1],b:parts[2],a:isFinite(a)?a:1};}
 m=s.match(/^hsla?\(([^)]*)\)$/);
 if(m){const parts=m[1].split(/[\s,\/]+/).filter(Boolean);
  const h=((parseFloat(parts[0])%360)+360)%360,sv=parseFloat(parts[1])/100,lv=parseFloat(parts[2])/100;
  if(![h,sv,lv].every(isFinite))return null;
  let a=parts.length>3?parseFloat(parts[3]):1;if(a>1)a=a/100;
  const c=(1-Math.abs(2*lv-1))*sv,x=c*(1-Math.abs((h/60)%2-1)),mm=lv-c/2;
  const rgb=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
  return{r:(rgb[0]+mm)*255,g:(rgb[1]+mm)*255,b:(rgb[2]+mm)*255,a:isFinite(a)?a:1};}
 return null;}
function mxColorObj(c,source){const r=Math.min(255,Math.max(0,Math.round(c.r))),
 g=Math.min(255,Math.max(0,Math.round(c.g))),b=Math.min(255,Math.max(0,Math.round(c.b)));
 const hex='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
 const rn=r/255,gn=g/255,bn=b/255,mx=Math.max(rn,gn,bn),mn=Math.min(rn,gn,bn),d=mx-mn;
 let h=0;if(d){if(mx===rn)h=60*(((gn-bn)/d)%6);else if(mx===gn)h=60*((bn-rn)/d+2);else h=60*((rn-gn)/d+4);}
 if(h<0)h+=360;const l=(mx+mn)/2,s=d?d/(1-Math.abs(2*l-1)):0;
 return{r,g,b,hex,source:source||'',
  rgb:'rgb('+r+', '+g+', '+b+')',
  hsl:'hsl('+Math.round(h)+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%)'};}
const mxBlend=(fg,bg)=>{const a=Math.min(1,Math.max(0,fg.a==null?1:fg.a));
 return{r:fg.r*a+bg.r*(1-a),g:fg.g*a+bg.g*(1-a),b:fg.b*a+bg.b*(1-a),a:1};};
function mxChain(el){const chain=[];let cur=el;
 while(cur&&cur!==document.body){chain.push(cur);if(cur===frame)break;cur=cur.parentElement;}
 return chain;}
function mxBgChainColor(el,skipFirst){const layers=[];
 for(const node of mxChain(el).slice(skipFirst?1:0)){
  const cs=getComputedStyle(node),bg=mxParseColor(cs.backgroundColor);
  if(bg&&bg.a>0)layers.push(bg);}
 if(!layers.length)return null;
 let base={r:255,g:255,b:255,a:1};
 for(let i=layers.length-1;i>=0;i--)base=mxBlend(layers[i],base);
 return base;}
function mxPickColor(el,x,y){
 if(el&&el.tagName==='CANVAS'&&el.width>0&&el.height>0){
  try{const g=el.getContext('2d',{willReadFrequently:true});
   if(g){const rect=el.getBoundingClientRect();
    const px=Math.min(el.width-1,Math.max(0,Math.floor((x-rect.left)/Math.max(rect.width,1)*el.width)));
    const py=Math.min(el.height-1,Math.max(0,Math.floor((y-rect.top)/Math.max(rect.height,1)*el.height)));
    const d=g.getImageData(px,py,1,1).data;
    if(d[3]===255)return mxColorObj({r:d[0],g:d[1],b:d[2],a:1},'画布像素');
    if(d[3]>0){const under=mxBgChainColor(el,true)||{r:255,g:255,b:255,a:1};
     return mxColorObj(mxBlend({r:d[0],g:d[1],b:d[2],a:d[3]/255},under),'画布像素（半透明，已与底色合成）');}
   }}catch(e){}}
 if(el&&typeof SVGElement!=='undefined'&&el instanceof SVGElement){
  const fill=mxParseColor(getComputedStyle(el).fill);
  if(fill&&fill.a>0)return mxColorObj(mxBlend(fill,mxBgChainColor(el,true)||{r:255,g:255,b:255,a:1}),'图形填充色');}
 for(const node of mxChain(el)){
  const img=getComputedStyle(node).backgroundImage||'';
  if(img.includes('gradient')){
   const tok=img.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/i);
   const c=tok?mxParseColor(tok[0]):null;
   if(c&&c.a>0)return mxColorObj(mxBlend(c,mxBgChainColor(node,true)||{r:255,g:255,b:255,a:1}),'渐变色标');}}
 const bg=mxBgChainColor(el,false);
 if(bg)return mxColorObj(bg,'背景色链');
 const fg=el?mxParseColor(getComputedStyle(el).color):null;
 if(fg&&fg.a>0)return mxColorObj(fg,'文字色');
 return mxColorObj({r:255,g:255,b:255,a:1},'默认背景');}
let mxPicking=false,mxCurrentColor=null,mxPickBanner=null;
function mxRenderCurrent(){const out=$('#mx-pick-current');if(!out)return;
 if(!mxCurrentColor){out.textContent='当前色：尚未取色';return;}
 const c=mxCurrentColor;
 out.innerHTML='<span style="display:inline-block;width:34px;height:34px;border-radius:10px;vertical-align:middle;margin-right:10px;border:1px solid var(--line);background:'+c.hex+'"></span>'
  +'<b>'+c.hex+'</b> · '+c.rgb+' · '+c.hsl+(c.source?' · 来源：'+esc(c.source):'');}
function mxRenderPalette(){const list=mxLoadPalette(),box=$('#mx-palette-list');if(!box)return;
 box.innerHTML=list.length?list.map((hex,i)=>'<span style="display:inline-flex;flex-direction:column;gap:4px;align-items:center">'
   +'<button class="btn gx-btn" data-mx-pal-pick="'+i+'" aria-label="选用调色板颜色 '+hex+'" style="width:56px;height:48px;padding:0;background:'+hex+';border:1px solid var(--line)"></button>'
   +'<span style="font-size:12px;color:var(--sub)">'+hex+'</span>'
   +'<button class="btn gx-btn" data-mx-pal-del="'+i+'" style="min-height:44px;padding:4px 10px;font-size:13px">删此色</button></span>').join('')
  :'<p style="color:var(--sub);margin:0">调色板为空（上限 24 色）。取色后点「把当前色加入调色板」。</p>';
 box.querySelectorAll('[data-mx-pal-pick]').forEach(b=>b.onclick=()=>{
  const hex=mxLoadPalette()[+b.dataset.mxPalPick];if(!hex)return;
  mxCurrentColor=mxColorObj(mxParseColor(hex),'调色板');mxRenderCurrent();
  $('#mx-palette-status').textContent='已选用调色板颜色 '+hex+'。';});
 box.querySelectorAll('[data-mx-pal-del]').forEach(b=>b.onclick=()=>{
  const l=mxLoadPalette(),removed=l.splice(+b.dataset.mxPalDel,1)[0];
  mxSavePalette(l);mxRenderPalette();
  $('#mx-palette-status').textContent='已删除 '+(removed||'')+'，调色板还剩 '+l.length+' / 24 色。';
  if(typeof mxRenderStore==='function')mxRenderStore();});
 const st=$('#mx-palette-status');
 if(st&&!st.textContent)st.textContent='调色板共 '+list.length+' / 24 色，按作品保存在本机。';}
function mxSetPicking(on,msg){mxPicking=!!on;
 const btn=$('#mx-pick-toggle'),st=$('#mx-pick-status');
 if(btn){btn.textContent=mxPicking?'退出取色模式':'进入取色模式';
  btn.setAttribute('aria-pressed',mxPicking?'true':'false');}
 if(frame){frame.style.outline=mxPicking?'3px solid var(--acc)':'';
  frame.style.outlineOffset=mxPicking?'-3px':'';frame.style.cursor=mxPicking?'crosshair':'';}
 if(mxPicking&&!mxPickBanner){mxPickBanner=document.createElement('div');mxPickBanner.id='mx-pick-banner';
  mxPickBanner.style.cssText='position:fixed;top:12px;right:12px;z-index:9999;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:20px;padding:8px 8px 8px 14px;box-shadow:0 10px 30px rgba(0,0,0,.18);font-size:14px;pointer-events:none;max-width:calc(100vw - 24px)';
  mxPickBanner.innerHTML='<span id="mx-pick-banner-text">取色模式：点击预览区取色，Esc 退出</span>'
   +'<button class="btn gx-btn" id="mx-pick-banner-add" disabled style="pointer-events:auto;min-height:44px">加入调色板</button>'
   +'<button class="btn gx-btn" id="mx-pick-banner-exit" style="pointer-events:auto;min-height:44px">退出</button>';
  document.body.appendChild(mxPickBanner);
  mxPickBanner.querySelector('#mx-pick-banner-add').onclick=()=>mxAddPalette();
  mxPickBanner.querySelector('#mx-pick-banner-exit').onclick=()=>mxSetPicking(false,'已退出取色模式。');}
 if(!mxPicking&&mxPickBanner){mxPickBanner.remove();mxPickBanner=null;}
 if(st)st.textContent=msg||(mxPicking
  ?'取色模式已开启：已跳到上方预览区，点击任意位置取色（画布读像素，普通元素取背景 / 文字色链）；按 Esc、点右上角「退出」或再点本按钮退出。'
  :'已退出取色模式。');
 if(mxPicking&&frame){try{frame.scrollIntoView({block:'center',behavior:'instant'});}
  catch(e){frame.scrollIntoView({block:'center'});}}}
$('#mx-pick-toggle').onclick=()=>mxSetPicking(!mxPicking);
document.addEventListener('click',e=>{
 if(!mxPicking)return;
 if(!document.contains(mxPanelEl)){mxPicking=false;
  if(mxPickBanner){mxPickBanner.remove();mxPickBanner=null;}return;}
 if(frame&&frame.contains(e.target)){e.preventDefault();e.stopPropagation();
  mxCurrentColor=mxPickColor(e.target,e.clientX,e.clientY);mxRenderCurrent();
  if(mxPickBanner){const bt=mxPickBanner.querySelector('#mx-pick-banner-text');
   const ba=mxPickBanner.querySelector('#mx-pick-banner-add');
   if(bt)bt.textContent='已取色 '+mxCurrentColor.hex+'，可继续点别处换色';
   if(ba)ba.disabled=false;}
  const st=$('#mx-pick-status');
  if(st)st.textContent='取色成功：'+mxCurrentColor.hex+'（'+mxCurrentColor.rgb+' · '+mxCurrentColor.hsl+'，来源：'+mxCurrentColor.source+'）。仍在取色模式，可继续点别处换色，或按 Esc 退出后加入调色板。';
  toast('已取色 '+mxCurrentColor.hex);}},true);
document.addEventListener('keydown',e=>{
 if(mxPicking&&e.key==='Escape'&&document.contains(mxPanelEl))mxSetPicking(false,'已退出取色模式（Esc）。');});
function mxAddPalette(){const st=$('#mx-palette-status');
 if(!mxCurrentColor){st.textContent='还没有当前色：先进入取色模式点击预览区取色，再加入调色板。';toast('先取色');return;}
 const list=mxLoadPalette();
 if(list.includes(mxCurrentColor.hex)){st.textContent=mxCurrentColor.hex+' 已在调色板中，未重复加入（共 '+list.length+' / 24 色）。';return;}
 if(list.length>=24){st.textContent='调色板已达 24 色上限，先删掉一色再加入。';toast('调色板已满');return;}
 list.push(mxCurrentColor.hex);mxSavePalette(list);mxRenderPalette();
 st.textContent='已把 '+mxCurrentColor.hex+' 加入调色板（共 '+list.length+' / 24 色），按作品保存在本机。';
 toast('已加入调色板');
 if(typeof mxRenderStore==='function')mxRenderStore();}
$('#mx-palette-add').onclick=mxAddPalette;
$('#mx-palette-clear').onclick=()=>{const st=$('#mx-palette-status');
 if(!mxLoadPalette().length){st.textContent='调色板已经是空的，无需清空。';return;}
 mxSavePalette([]);mxRenderPalette();st.textContent='调色板已清空（当前色保留，可重新加入）。';
 if(typeof mxRenderStore==='function')mxRenderStore();};
$('#mx-palette-css').onclick=()=>{const list=mxLoadPalette(),st=$('#mx-palette-status');
 if(!list.length){st.textContent='调色板为空，没有可导出的 CSS 变量。先取色加入。';toast('调色板为空');return;}
 const css='/* MiniLab「'+p.name+'」调色板 · 导出于 '+new Date().toLocaleString('zh-CN',{hour12:false})+' */\n:root {\n'
  +list.map((hex,i)=>'  --mx-color-'+(i+1)+': '+hex+';').join('\n')+'\n}\n';
 hxDownload(p.id+'-palette.css',css,'text/css;charset=utf-8');
 st.textContent='CSS 变量已导出（'+list.length+' 个 --mx-color-* 变量）。';toast('CSS 变量已导出');};
$('#mx-palette-png').onclick=()=>{const list=mxLoadPalette(),st=$('#mx-palette-status');
 if(!list.length){st.textContent='调色板为空，没有可导出的 PNG。先取色加入。';toast('调色板为空');return;}
 const cols=4,rows=Math.ceil(list.length/cols),cw=240,ch=190,head=100;
 const c=document.createElement('canvas');c.width=cols*cw;c.height=head+rows*ch;
 const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,c.width,c.height);
 g.fillStyle='#141a2e';g.font='700 40px sans-serif';
 g.fillText('MiniLab 调色板 · '+p.name,36,62);
 list.forEach((hex,i)=>{const x=(i%cols)*cw,y=head+Math.floor(i/cols)*ch;
  g.fillStyle=hex;g.fillRect(x+24,y+16,cw-48,104);
  g.strokeStyle='#d7deee';g.strokeRect(x+24,y+16,cw-48,104);
  g.fillStyle='#33415e';g.font='600 30px sans-serif';g.fillText(hex,x+24,y+164);});
 c.toBlob(blob=>{if(!blob){st.textContent='调色板 PNG 生成失败：浏览器未能导出图片。';return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=p.id+'-palette.png';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  st.textContent='调色板 PNG 已下载（'+list.length+' 色，'+c.width+'×'+c.height+'）。';
  toast('调色板 PNG 已下载');},'image/png');};
mxRenderCurrent();mxRenderPalette();
/* M2 结构化提取 */
let mxExtractRows=null,mxExtractMeta='';
function mxRenderExtract(rows,meta,note){mxExtractRows=rows;mxExtractMeta=meta;
 const st=$('#mx-extract-status'),out=$('#mx-extract-out');
 $('#mx-extract-csv').disabled=false;$('#mx-extract-json').disabled=false;
 st.textContent=note;
 out.innerHTML=rows.length
  ?'<div class="kx-table-wrap" style="max-height:340px;overflow:auto"><table class="kx-table"><thead><tr><th>类型</th><th>值</th><th>单位</th><th>上下文</th><th>来源</th><th>捕获组</th></tr></thead><tbody>'
   +rows.slice(0,50).map(r=>'<tr><td>'+esc(r.type)+'</td><td>'+esc(r.value)+'</td><td>'+esc(r.unit||'')+'</td><td>'+esc(r.context||'')+'</td><td>'+esc(r.source||'')+'</td><td>'+esc((r.groups||[]).join(' | '))+'</td></tr>').join('')
   +'</tbody></table></div>'+(rows.length>50?'<div class="gx-note">预览只显示前 50 行，导出文件含全部 '+rows.length+' 行。</div>':'')
  :'<p style="color:var(--sub);margin:0">无匹配：预览区当前文本里没有提取到符合条件的内容，没有编造数据。可换个状态或正则再试。</p>';}
$('#mx-extract-run').onclick=()=>{
 const flat=(frame.innerText||'').replace(/\s+/g,' ').trim();
 const rows=[];let tableRows=0,listRows=0,numRows=0;
 frame.querySelectorAll('table').forEach((tb,ti)=>{
  tb.querySelectorAll('tr').forEach((tr,ri)=>{
   const cells=[...tr.querySelectorAll('th,td')].map(c=>(c.innerText||'').replace(/\s+/g,' ').trim());
   const joined=cells.filter(Boolean).join(' | ');
   if(joined){rows.push({type:'表格',value:joined,unit:'',context:joined.slice(0,120),
    source:'表格'+(ti+1)+' 第'+(ri+1)+'行',groups:cells});tableRows++;}});});
 frame.querySelectorAll('li').forEach((li,i)=>{
  const t=(li.innerText||'').replace(/\s+/g,' ').trim();
  if(t){rows.push({type:'列表',value:t.slice(0,200),unit:'',context:t.slice(0,120),
   source:'列表项'+(i+1),groups:[]});listRows++;}});
 const re=/-?\d[\d,]*(?:\.\d+)?\s*(%|°C|℃|px|rem|em|ms|秒|分钟|小时|天|元|kg|mg|g|km|cm|mm|m|分|个|次|人|件|条|行|列)?/g;
 let m;while((m=re.exec(flat))!==null&&numRows<300){
  const unit=m[1]||'';
  rows.push({type:'数字',value:m[0].replace(/\s*(%|°C|℃|px|rem|em|ms|秒|分钟|小时|天|元|kg|mg|g|km|cm|mm|m|分|个|次|人|件|条|行|列)?$/,'').replace(/,/g,''),
   unit,context:flat.slice(Math.max(0,m.index-24),m.index+m[0].length+24).trim(),
   source:'预览区文本',groups:[]});numRows++;}
 const capped=rows.slice(0,600);
 mxRenderExtract(capped,'数字/表格/列表提取',
  capped.length?'提取完成：共 '+capped.length+' 行（表格 '+tableRows+' 行、列表 '+listRows+' 项、数字 '+numRows+' 个'+(numRows>=300?'，数字已达 300 个上限截断':'')+'）。结果来自当前预览区真实文本，可导出 CSV / JSON。'
   :'提取完成：共 0 行，无匹配——预览区当前文本里没有数字、表格或列表，没有编造数据。可操作预览区产生内容后重试，仍可导出只有表头的 CSV。');};
$('#mx-regex-run').onclick=()=>{
 const pattern=($('#mx-regex-input').value||'').trim(),st=$('#mx-extract-status');
 if(!pattern){st.textContent='请先填写自定义正则（可用捕获组，如 ([0-9.]+)\\s*(%|px|元)），再点「按正则提取」。';$('#mx-regex-input').focus();return;}
 let re;try{re=new RegExp(pattern,'g');}
 catch(e){st.textContent='正则无效：'+e.message+'。未改动上一次提取结果。';toast('正则无效');return;}
 const flat=(frame.innerText||'').replace(/\s+/g,' ').trim();
 const rows=[];let m;
 while((m=re.exec(flat))!==null&&rows.length<300){
  rows.push({type:'正则',value:m[0],unit:'',context:flat.slice(Math.max(0,m.index-24),m.index+m[0].length+24).trim(),
   source:'自定义正则',groups:m.slice(1).map(v=>v==null?'':v)});
  if(m[0]==='')re.lastIndex++;}
 const hasGroup=rows.some(r=>r.groups.length);
 mxRenderExtract(rows,'自定义正则提取：'+pattern,
  rows.length?'正则提取完成：共 '+rows.length+' 行'+(hasGroup?'，捕获组已逐行列出':'（正则没有捕获组，已记录整段匹配）')+(rows.length>=300?'，已达 300 行上限截断':'')+'。可导出 CSV / JSON。'
   :'正则提取完成：共 0 行，无匹配——当前预览区文本里没有符合该正则的内容，没有编造数据。仍可导出只有表头的 CSV。');};
$('#mx-extract-csv').onclick=()=>{if(mxExtractRows===null)return;
 const csv='\ufeff类型,值,单位,上下文,来源,捕获组\n'
  +mxExtractRows.map(r=>[r.type,r.value,r.unit||'',r.context||'',r.source||'',(r.groups||[]).join(' | ')].map(mxCsvCell).join(',')).join('\n');
 hxDownload(p.id+'-extract.csv',csv,'text/csv;charset=utf-8');
 $('#mx-extract-status').textContent='提取 CSV 已导出（'+mxExtractRows.length+' 行，含表头）。';toast('提取 CSV 已导出');};
$('#mx-extract-json').onclick=()=>{if(mxExtractRows===null)return;
 hxDownload(p.id+'-extract.json',JSON.stringify({app:'minilab-mx-extract',version:1,
  project:p.id,projectName:p.name,exportedAt:new Date().toISOString(),
  meta:mxExtractMeta,rows:mxExtractRows},null,2),'application/json;charset=utf-8');
 $('#mx-extract-status').textContent='提取 JSON 已导出（'+mxExtractRows.length+' 行）。';toast('提取 JSON 已导出');};
/* M3 链接与资源体检 */
let mxLinkRows=[],mxLinksRunning=false;
const mxTruncAddr=s=>{const t=String(s||'');
 return t.length>200?t.slice(0,200)+'…（过长已截断）':t;};
async function mxFetchStatus(url){
 const attempt=async method=>{
  const ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
  const timer=ctrl?setTimeout(()=>ctrl.abort(),6000):null;
  try{return await fetch(url,{method,signal:ctrl?ctrl.signal:undefined,credentials:'same-origin'});}
  finally{if(timer)clearTimeout(timer);}};
 let head=null,headErr=null;
 try{head=await attempt('HEAD');}catch(e){headErr=e;}
 if(head&&head.ok)return{text:'HTTP '+head.status+'（HEAD）',ok:true};
 try{const get=await attempt('GET');
  return{text:'HTTP '+get.status+'（GET 降级）',ok:get.ok};}
 catch(e){
  if(head)return{text:'HTTP '+head.status+'（HEAD，GET 失败：'+e.message+'）',ok:false};
  return{text:'请求失败：'+((headErr&&headErr.message)||e.message),ok:false};}}
$('#mx-links-run').onclick=async()=>{if(mxLinksRunning)return;
 mxLinksRunning=true;const btn=$('#mx-links-run'),st=$('#mx-links-status'),out=$('#mx-links-out');
 btn.disabled=true;$('#mx-links-csv').disabled=true;
 st.textContent='体检中：正在枚举本页与预览区链接 / 图片，站内链接逐条实测…';
 const rows=[];
 document.querySelectorAll('a[href],img[src]').forEach(el=>{
  const isImg=el.tagName==='IMG';
  const raw=(el.getAttribute(isImg?'src':'href')||'').trim();
  const row={kind:isImg?'图片':'链接',source:frame.contains(el)?'预览区':'本页其他',
   text:((isImg?(el.alt||''):(el.textContent||'')).replace(/\s+/g,' ').trim().slice(0,80)),
   raw,resolved:'',cat:'',status:'',ok:null};
  if(!raw||raw==='#'||/^javascript:/i.test(raw)){row.cat='空链接';row.status='空链接（未请求）';}
  else if(raw.startsWith('#')){row.cat='锚点';row.status='页内锚点（未请求）';
   row.resolved=location.href.split('#')[0]+raw;}
  else{try{const u=new URL(raw,location.href);row.resolved=u.href;
    if(u.protocol==='data:'||u.protocol==='blob:'){row.cat='站内';row.status='内嵌资源（未请求）';row.ok=true;}
    else if(u.origin===location.origin){row.cat='站内';row.status='待测';}
    else{row.cat='站外';row.status='站外（未测）';}}
   catch(e){row.cat='空链接';row.status='地址无法解析（未请求）';}}
  rows.push(row);});
 const targets=[...new Set(rows.filter(r=>r.status==='待测')
  .map(r=>r.resolved.split('#')[0]))];
 const results=new Map();let ti=0;
 async function worker(){while(ti<targets.length){const url=targets[ti++];
   results.set(url,await mxFetchStatus(url));}}
 await Promise.all([worker(),worker(),worker(),worker(),worker(),worker()]);
 rows.forEach(r=>{if(r.status==='待测'){
  const res=results.get(r.resolved.split('#')[0])||{text:'未测得结果',ok:false};
  r.status=res.text;r.ok=res.ok;}});
 mxLinkRows=rows;mxLinksRunning=false;btn.disabled=false;$('#mx-links-csv').disabled=false;
 const count=cat=>rows.filter(r=>r.cat===cat).length;
 const internalOk=rows.filter(r=>r.cat==='站内'&&r.ok===true).length;
 const internalBad=rows.filter(r=>r.cat==='站内'&&r.ok===false).length;
 st.textContent='体检完成：共 '+rows.length+' 条（锚点 '+count('锚点')+'、站内 '+count('站内')
  +'、站外 '+count('站外')+'、空链接 '+count('空链接')+'）；站内实测正常 '+internalOk
  +' 条、异常 '+internalBad+' 条（站内唯一地址 '+targets.length+' 个，HEAD 失败降级 GET）；站外 '
  +count('站外')+' 条未测（只列出不请求，避免跨域误报）。';
 out.innerHTML=rows.length
  ?'<div class="kx-table-wrap" style="max-height:360px;overflow:auto"><table class="kx-table"><thead><tr><th>分类</th><th>类型</th><th>来源</th><th>文字</th><th>地址</th><th>状态</th></tr></thead><tbody>'
   +rows.slice(0,200).map(r=>'<tr><td>'+esc(r.cat)+'</td><td>'+esc(r.kind)+'</td><td>'+esc(r.source)+'</td><td>'+esc(r.text)+'</td><td>'+esc(mxTruncAddr(r.raw))+'</td><td>'+esc(r.status)+'</td></tr>').join('')
   +'</tbody></table></div>'+(rows.length>200?'<div class="gx-note">明细预览只显示前 200 条，导出 CSV 含全部 '+rows.length+' 条。</div>':'')
  :'<p style="color:var(--sub);margin:0">本页与预览区没有发现链接或图片。</p>';};
$('#mx-links-csv').onclick=()=>{if(!mxLinkRows.length)return;
 const csv='\ufeff分类,类型,来源,文字,原始地址,解析地址,状态\n'
  +mxLinkRows.map(r=>[r.cat,r.kind,r.source,r.text,mxTruncAddr(r.raw),mxTruncAddr(r.resolved),r.status].map(mxCsvCell).join(',')).join('\n');
 hxDownload(p.id+'-link-check.csv',csv,'text/csv;charset=utf-8');
 $('#mx-links-status').textContent='体检 CSV 已导出（'+mxLinkRows.length+' 条）。';toast('体检 CSV 已导出');};
/* M4 本地存储管理 */
let mxStorePendingDelete=null;
const mxEscapeRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function mxKeyHasId(key,id){return new RegExp('(^|[-_])'+mxEscapeRe(id)+'($|[-_])').test(key);}
function mxStoreEntries(){const entries=[];
 for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(!key)continue;
  let scope=null;
  if(mxKeyHasId(key,p.id))scope='本作';
  else if(!PROJECTS.some(x=>mxKeyHasId(key,x.id))
   &&/^(ml_|ml2_|jx-|kx-|lx-|mx-|hx-|ix-|gx-|minilab)/.test(key))scope='全局';
  if(!scope)continue;
  const value=localStorage.getItem(key)||'';
  entries.push({key,scope,value,bytes:mxByteLen(value)});}
 entries.sort((a,b)=>(a.scope===b.scope?a.key.localeCompare(b.key):a.scope==='本作'?-1:1));
 return entries;}
function mxRenderStore(){const box=$('#mx-store-list'),sum=$('#mx-store-summary');
 if(!box||!sum)return;
 const entries=mxStoreEntries();
 const total=entries.reduce((a,e)=>a+mxByteLen(e.key)+e.bytes,0);
 const own=entries.filter(e=>e.scope==='本作').length;
 sum.textContent='共 '+entries.length+' 键（本作 '+own+' 键、MiniLab 全局 '+(entries.length-own)
  +' 键），键名 + 值约 '+total+' 字节（'+(total/1024).toFixed(1)+' KB）。删除只删点选的那一键，需二次确认。';
 box.innerHTML=entries.length?entries.map(e=>'<div data-mx-store-key="'+esc(e.key)+'" style="border:1px solid var(--line);border-radius:14px;padding:12px">'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:baseline"><b style="flex:1;min-width:140px;overflow-wrap:anywhere">'+esc(e.key)+'</b>'
   +'<span style="color:var(--sub);font-size:13px">'+e.scope+' · 值 '+e.bytes+' 字节</span></div>'
   +'<div style="color:var(--sub);font-size:13px;line-height:1.6;margin-top:6px;overflow-wrap:anywhere">'
   +esc(e.value.slice(0,120))+(e.value.length>120?'…（预览截断，共 '+e.value.length+' 字符）':'')+'</div>'
   +'<div class="btn-row" style="margin-top:10px"><button class="btn gx-btn" data-mx-store-export="'+esc(e.key)+'">导出此键 JSON</button>'
   +'<button class="btn gx-btn" data-mx-store-del="'+esc(e.key)+'">'
   +(mxStorePendingDelete===e.key?'确认删除此键？':'删除此键')+'</button></div></div>').join('')
  :'<p style="color:var(--sub);margin:0">没有找到与本作或 MiniLab 全局相关的存储键。</p>';
 box.querySelectorAll('[data-mx-store-export]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.mxStoreExport,value=localStorage.getItem(key),st=$('#mx-store-status');
  if(value===null){st.textContent='键「'+key+'」已不存在，列表已刷新。';mxRenderStore();return;}
  let parsed=null,parsedOk=false;
  try{parsed=JSON.parse(value);parsedOk=true;}catch(e){}
  hxDownload(p.id+'-storage-'+key.replace(/[^a-z0-9_-]+/gi,'_')+'.json',
   JSON.stringify({app:'minilab-mx-storage-key',version:1,project:p.id,key,
    exportedAt:new Date().toISOString(),bytes:mxByteLen(value),value,
    parsed:parsedOk?parsed:null},null,2),'application/json;charset=utf-8');
  st.textContent='已导出键「'+key+'」的 JSON（值 '+mxByteLen(value)+' 字节）。';toast('单键 JSON 已导出');});
 box.querySelectorAll('[data-mx-store-del]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.mxStoreDel,st=$('#mx-store-status');
  if(mxStorePendingDelete!==key){mxStorePendingDelete=key;mxRenderStore();
   st.textContent='确认删除键「'+key+'」？只会删除这一键，其他键不受影响。再点该键的「确认删除此键？」执行，点「刷新存储列表」可取消。';
   return;}
  localStorage.removeItem(key);mxStorePendingDelete=null;mxRenderStore();
  st.textContent='已删除键「'+key+'」，列表已刷新。其他键未受影响。';toast('已删除该存储键');});}
$('#mx-store-refresh').onclick=()=>{mxStorePendingDelete=null;mxRenderStore();
 $('#mx-store-status').textContent='存储列表已刷新（'+hxTime(Date.now())+'）。';};
mxRenderStore();
/* M5 自定义快捷键 */
const mxKeysKey='mx-shortcuts-'+p.id;
const mxActionLabels={random:'随机参数',reset:'重置参数',fav:'收藏 / 取消收藏本作',cmd:'打开命令面板',top:'回到顶部'};
function mxLoadKeys(){const v=store.get(mxKeysKey,{}),out={};
 if(v&&typeof v==='object')for(const k of Object.keys(v))
  if(/^[a-z0-9]$/.test(k)&&mxActionLabels[v[k]])out[k]=v[k];
 return out;}
const mxSaveKeys=m=>store.set(mxKeysKey,m);
function mxRenderKeys(){const map=mxLoadKeys(),box=$('#mx-key-list');if(!box)return;
 const keys=Object.keys(map).sort();
 box.innerHTML=keys.length?keys.map(k=>'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'
   +'<b style="min-width:44px;text-align:center;border:1px solid var(--line);border-radius:10px;padding:8px 0">'+esc(k.toUpperCase())+'</b>'
   +'<span style="flex:1;min-width:140px;color:var(--sub)">'+esc(mxActionLabels[map[k]])+'</span>'
   +'<button class="btn gx-btn" data-mx-key-unbind="'+esc(k)+'">解绑</button></div>').join('')
  :'<p style="color:var(--sub);margin:0">还没有绑定。选一个单键和动作，点「绑定」。</p>';
 box.querySelectorAll('[data-mx-key-unbind]').forEach(b=>b.onclick=()=>{
  const m=mxLoadKeys(),k=b.dataset.mxKeyUnbind,removed=m[k];
  delete m[k];mxSaveKeys(m);mxRenderKeys();
  $('#mx-key-status').textContent='已解绑单键「'+k+'」（原动作：'+(mxActionLabels[removed]||removed)+'），还剩 '+Object.keys(m).length+' 个绑定。';
  if(typeof mxRenderStore==='function')mxRenderStore();});
 const note=$('#mx-key-note');
 if(note)note.textContent=p.params.length
  ?'绑定按作品保存在本机。注意：数字键 0 与「键盘调参」的复位键冲突，不能绑定；输入框聚焦时快捷键不触发。'
  :'本作无外部参数：「随机参数 / 重置参数」不可用（绑定后按下会明示不可用），收藏、命令面板、回到顶部可正常使用。数字键 0 与「键盘调参」复位键冲突，不能绑定。';}
$('#mx-key-bind').onclick=()=>{const st=$('#mx-key-status');
 const key=($('#mx-key-input').value||'').trim().toLowerCase();
 const action=$('#mx-key-action').value;
 if(!/^[a-z0-9]$/.test(key)){st.textContent='绑定失败：请输入单个字母或数字键（如 g、r、1）。';$('#mx-key-input').focus();return;}
 if(key==='0'){st.textContent='绑定冲突：数字键 0 已被「键盘调参」用作复位当前参数，请换一个键。';toast('与键盘调参冲突');return;}
 const map=mxLoadKeys();
 if(map[key]){st.textContent='绑定冲突：单键「'+key+'」已绑定到「'+mxActionLabels[map[key]]+'」，先解绑再重新绑定，未覆盖原绑定。';toast('该键已绑定');return;}
 map[key]=action;mxSaveKeys(map);mxRenderKeys();$('#mx-key-input').value='';
 st.textContent='已绑定：按单键「'+key+'」执行「'+mxActionLabels[action]+'」（按作品保存在本机，输入框聚焦时不触发）。'
  +(!p.params.length&&(action==='random'||action==='reset')?'提醒：本作无外部参数，该动作当前不可用，按下会明示。':'');
 toast('快捷键已绑定');
 if(typeof mxRenderStore==='function')mxRenderStore();};
$('#mx-key-clear').onclick=()=>{const st=$('#mx-key-status');
 if(!Object.keys(mxLoadKeys()).length){st.textContent='当前没有绑定，无需清空。';return;}
 mxSaveKeys({});mxRenderKeys();st.textContent='全部快捷键绑定已清空。';
 if(typeof mxRenderStore==='function')mxRenderStore();};
function mxRunAction(action){
 if(action==='random'){
  if(!p.params.length)return '不可用：本作无外部参数，随机参数无法执行（收藏 / 命令面板 / 回到顶部仍可用）';
  const np={};p.params.forEach(x=>{let v=x.min+Math.random()*(x.max-x.min);
   v=(x.min%1||x.max%1||x.val%1)?Math.round(v*10)/10:Math.round(v);
   np[x.key]=Math.min(x.max,Math.max(x.min,v));});
  applyState({params:np});return '已随机 '+p.params.length+' 个参数';}
 if(action==='reset'){
  if(!p.params.length)return '不可用：本作无外部参数，重置参数无法执行（收藏 / 命令面板 / 回到顶部仍可用）';
  const btn=document.getElementById('d-reset');if(btn)btn.click();
  return '已重置参数到默认值';}
 if(action==='fav'){const btn=document.getElementById('d-fav');
  if(btn)btn.click();return favs.has(p.id)?'已收藏本作':'已取消收藏本作';}
 if(action==='cmd'){kxCmdOpen();return '命令面板已打开';}
 if(action==='top'){window.scrollTo({top:0,behavior:'smooth'});return '已回到顶部';}
 return '未知动作';}
document.addEventListener('keydown',e=>{
 if(!document.contains(mxPanelEl)||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
 if(mxPicking)return;
 const key=String(e.key||'').toLowerCase();
 if(!/^[a-z0-9]$/.test(key))return;
 const action=mxLoadKeys()[key];if(!action)return;
 const t=e.target;
 if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName||'')))return;
 if(document.getElementById('kx-cmd-overlay'))return;
 e.preventDefault();
 const result=mxRunAction(action);
 const last=$('#mx-key-last'),st=$('#mx-key-status');
 const msg='最近触发：'+hxTime(Date.now())+' 按单键「'+key+'」→ '+mxActionLabels[action]+'：'+result+'。';
 if(last)last.textContent=msg;
 if(st)st.textContent=msg;});
mxRenderKeys();
/* ===== 跨端与专注：二维码直达/目标挑战/网络日志/可读性调节/反馈报告（2026-12-31 12点轮新增） ===== */
const nxPanelEl=$('#nx-panel');
/* N1 二维码直达：自研 QR 编码器（字节模式、纠错等级 M、版本 1–10、掩码惩罚选优，无外部库）。
   纠错表为 QR 规范（ISO/IEC 18004）中等级 M 的每块纠错码字数与块数、校准图中心坐标、余数位。 */
const NX_QR_EC_PER_BLOCK=[0,10,16,26,18,24,16,18,22,22,26];
const NX_QR_NUM_BLOCKS=[0,1,1,1,2,2,4,4,4,5,5];
const NX_QR_ALIGN=[[],[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
const NX_QR_REMAINDER=[0,0,7,7,7,7,7,0,0,0,0];
const nxQrGfExp=new Array(512),nxQrGfLog=new Array(256);
(function(){let x=1;for(let i=0;i<255;i++){nxQrGfExp[i]=x;nxQrGfLog[x]=i;
 x<<=1;if(x&0x100)x^=0x11d;}
 for(let i=255;i<512;i++)nxQrGfExp[i]=nxQrGfExp[i-255];})();
const nxQrGfMul=(a,b)=>(a&&b)?nxQrGfExp[nxQrGfLog[a]+nxQrGfLog[b]]:0;
function nxQrRsDivisor(deg){const result=new Array(deg).fill(0);result[deg-1]=1;let root=1;
 for(let i=0;i<deg;i++){for(let j=0;j<result.length;j++){
   result[j]=nxQrGfMul(result[j],root);
   if(j+1<result.length)result[j]^=result[j+1];}
  root=nxQrGfMul(root,0x02);}
 return result;}
function nxQrRsRemainder(data,div){const result=new Array(div.length).fill(0);
 for(const b of data){const factor=b^result.shift();result.push(0);
  div.forEach((coef,i)=>{result[i]^=nxQrGfMul(coef,factor);});}
 return result;}
function nxQrRawModules(ver){let result=(16*ver+128)*ver+64;
 if(ver>=2){const numAlign=Math.floor(ver/7)+2;
  result-=(25*numAlign-10)*numAlign-55;
  if(ver>=7)result-=36;}
 return result;}
function nxQrDataCodewords(ver){return Math.floor(nxQrRawModules(ver)/8)
 -NX_QR_EC_PER_BLOCK[ver]*NX_QR_NUM_BLOCKS[ver];}
function nxQrEncode(text){
 const bytes=(typeof TextEncoder!=='undefined')
  ?[...new TextEncoder().encode(text)]
  :[...unescape(encodeURIComponent(text))].map(c=>c.charCodeAt(0));
 let version=0;
 for(let v=1;v<=10;v++){const header=4+(v<=9?8:16);
  if(header+bytes.length*8<=nxQrDataCodewords(v)*8){version=v;break;}}
 if(!version)return null;
 const dataCwCount=nxQrDataCodewords(version),capacityBits=dataCwCount*8;
 const bits=[];
 const push=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1);};
 push(0x4,4);push(bytes.length,version<=9?8:16);
 bytes.forEach(b=>push(b,8));
 push(0,Math.min(4,capacityBits-bits.length));
 while(bits.length%8)bits.push(0);
 for(let pad=0xec;bits.length<capacityBits;pad^=0xec^0x11)push(pad,8);
 const dataCw=[];
 for(let i=0;i<bits.length;i+=8){let b=0;
  for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];dataCw.push(b);}
 const ecLen=NX_QR_EC_PER_BLOCK[version],numBlocks=NX_QR_NUM_BLOCKS[version];
 const rawCw=Math.floor(nxQrRawModules(version)/8);
 const numShort=numBlocks-rawCw%numBlocks,shortLen=Math.floor(rawCw/numBlocks);
 const divisor=nxQrRsDivisor(ecLen),blocks=[];let k=0;
 for(let i=0;i<numBlocks;i++){
  const datLen=shortLen-ecLen+(i>=numShort?1:0);
  const dat=dataCw.slice(k,k+datLen);k+=datLen;
  blocks.push({dat,ecc:nxQrRsRemainder(dat,divisor)});}
 const resultCw=[];
 const maxDat=Math.max(...blocks.map(b=>b.dat.length));
 for(let i=0;i<maxDat;i++)for(const b of blocks)if(i<b.dat.length)resultCw.push(b.dat[i]);
 for(let i=0;i<ecLen;i++)for(const b of blocks)resultCw.push(b.ecc[i]);
 const dataBits=[];
 resultCw.forEach(b=>{for(let i=7;i>=0;i--)dataBits.push((b>>>i)&1);});
 for(let i=0;i<NX_QR_REMAINDER[version];i++)dataBits.push(0);
 const size=version*4+17;
 const modules=Array.from({length:size},()=>new Array(size).fill(null));
 const isFunc=Array.from({length:size},()=>new Array(size).fill(false));
 const setFunc=(x,y,dark)=>{if(x>=0&&x<size&&y>=0&&y<size){
   modules[y][x]=!!dark;isFunc[y][x]=true;}};
 const getBit=(val,i)=>((val>>>i)&1)!==0;
 function drawFormatBits(mask){
  const data=(0<<3)|mask;let rem=data;
  for(let i=0;i<10;i++)rem=(rem<<1)^(((rem>>>9)&1)?0x537:0);
  const bits15=((data<<10)|rem)^0x5412;
  for(let i=0;i<=5;i++)setFunc(8,i,getBit(bits15,i));
  setFunc(8,7,getBit(bits15,6));setFunc(8,8,getBit(bits15,7));setFunc(7,8,getBit(bits15,8));
  for(let i=9;i<15;i++)setFunc(14-i,8,getBit(bits15,i));
  for(let i=0;i<8;i++)setFunc(size-1-i,8,getBit(bits15,i));
  for(let i=8;i<15;i++)setFunc(8,size-15+i,getBit(bits15,i));
  setFunc(8,size-8,true);}
 for(let i=0;i<size;i++){setFunc(6,i,i%2===0);setFunc(i,6,i%2===0);}
 [[3,3],[size-4,3],[3,size-4]].forEach(([cx,cy])=>{
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
   const dist=Math.max(Math.abs(dx),Math.abs(dy));
   setFunc(cx+dx,cy+dy,dist!==2&&dist!==4);}});
 const centers=NX_QR_ALIGN[version];
 centers.forEach(cx=>centers.forEach(cy=>{
  const first=centers[0],last=centers[centers.length-1];
  if((cx===first&&cy===first)||(cx===first&&cy===last)||(cx===last&&cy===first))return;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)
   setFunc(cx+dx,cy+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);}));
 drawFormatBits(0);
 if(version>=7){let rem=version;
  for(let i=0;i<12;i++)rem=(rem<<1)^(((rem>>>11)&1)?0x1f25:0);
  const bits18=(version<<12)|rem;
  for(let i=0;i<18;i++){const bit=getBit(bits18,i);
   setFunc(size-11+i%3,Math.floor(i/3),bit);
   setFunc(Math.floor(i/3),size-11+i%3,bit);}}
 let bitIdx=0;
 for(let right=size-1;right>=1;right-=2){
  if(right===6)right=5;
  for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){
   const x=right-j,upward=((right+1)&2)===0;
   const y=upward?size-1-vert:vert;
   if(modules[y][x]===null){
    modules[y][x]=bitIdx<dataBits.length?dataBits[bitIdx]===1:false;
    bitIdx++;}}}
 const maskCond=[
  (r,c)=>(r+c)%2===0,
  r=>r%2===0,
  (r,c)=>c%3===0,
  (r,c)=>(r+c)%3===0,
  (r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2===0,
  (r,c)=>(r*c)%2+(r*c)%3===0,
  (r,c)=>((r*c)%2+(r*c)%3)%2===0,
  (r,c)=>((r+c)%2+(r*c)%3)%2===0];
 function applyMask(mask){
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)
   if(!isFunc[y][x]&&maskCond[mask](y,x))modules[y][x]=!modules[y][x];}
 function penalty(){
  let score=0;
  const lines=[];
  for(let y=0;y<size;y++)lines.push(modules[y]);
  for(let x=0;x<size;x++)lines.push(modules.map(row=>row[x]));
  for(const line of lines){
   let runColor=line[0],runLen=1;
   for(let i=1;i<=size;i++){
    if(i<size&&line[i]===runColor)runLen++;
    else{if(runLen>=5)score+=3+(runLen-5);
     if(i<size){runColor=line[i];runLen=1;}}}
   const s=line.map(v=>v?'1':'0').join('');
   for(let i=0;i+11<=size;i++){const w=s.slice(i,i+11);
    if(w==='10111010000'||w==='00001011101')score+=40;}}
  for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++){
   const c=modules[y][x];
   if(c===modules[y][x+1]&&c===modules[y+1][x]&&c===modules[y+1][x+1])score+=3;}
  let dark=0;modules.forEach(row=>row.forEach(v=>{if(v)dark++;}));
  const total=size*size;
  const kk=Math.max(0,Math.floor((Math.abs(dark*20-total*10)+total-1)/total)-1);
  score+=kk*10;
  return score;}
 let bestMask=0,bestScore=Infinity;
 for(let mask=0;mask<8;mask++){
  applyMask(mask);drawFormatBits(mask);
  const score=penalty();
  if(score<bestScore){bestScore=score;bestMask=mask;}
  applyMask(mask);}
 applyMask(bestMask);drawFormatBits(bestMask);
 return{version,size,modules,mask:bestMask,byteLength:bytes.length};}
let nxQrGenerated=null;
function nxQrGenerate(){
 const st=$('#nx-qr-status'),canvas=$('#nx-qr-canvas'),url=location.href;
 const qr=nxQrEncode(url);
 if(!qr){nxQrGenerated=null;
  canvas.width=0;canvas.height=0;
  delete canvas.dataset.contentLength;delete canvas.dataset.version;delete canvas.dataset.modules;
  st.textContent='生成失败：当前页面地址太长（'+url.length+' 字符），超过版本 10、纠错等级 M 字节模式的容量上限（213 字节）。请缩短地址后再试。';
  toast('地址太长，无法生成二维码');return false;}
 const quiet=4,scale=Math.max(4,Math.floor(320/(qr.size+quiet*2)));
 const px=(qr.size+quiet*2)*scale;
 canvas.width=px;canvas.height=px;
 canvas.style.width=Math.min(px,320)+'px';
 const g=canvas.getContext('2d');
 g.fillStyle='#ffffff';g.fillRect(0,0,px,px);
 g.fillStyle='#000000';
 qr.modules.forEach((row,y)=>row.forEach((dark,x)=>{
  if(dark)g.fillRect((x+quiet)*scale,(y+quiet)*scale,scale,scale);}));
 canvas.dataset.contentLength=String(qr.byteLength);
 canvas.dataset.version=String(qr.version);
 canvas.dataset.modules=String(qr.size);
 canvas.dataset.mask=String(qr.mask);
 canvas.setAttribute('aria-label','本页二维码，编码当前页面地址，版本 '+qr.version);
 nxQrGenerated={url,version:qr.version,size:qr.size,byteLength:qr.byteLength};
 st.textContent='二维码已生成：版本 '+qr.version+'（'+qr.size+'×'+qr.size+' 模块，掩码 '+qr.mask+'），编码内容为当前页面地址（'+url.length+' 字符 / '+qr.byteLength+' 字节）。手机扫码即可直达本页；地址变化后需重新生成。';
 return true;}
$('#nx-qr-run').onclick=()=>{if(nxQrGenerate())toast('二维码已生成');};
$('#nx-qr-dl').onclick=()=>{
 const st=$('#nx-qr-status'),canvas=$('#nx-qr-canvas');
 if(!nxQrGenerated||nxQrGenerated.url!==location.href){
  if(!nxQrGenerate())return;}
 canvas.toBlob(blob=>{
  if(!blob){st.textContent='二维码 PNG 生成失败：浏览器未能导出图片。';return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=p.id+'-qr.png';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  st.textContent='二维码 PNG 已下载（版本 '+nxQrGenerated.version+'，'+canvas.width+'×'+canvas.height+' 像素，含白色静区，编码当前页面地址 '+nxQrGenerated.byteLength+' 字节）。';
  toast('二维码 PNG 已下载');},'image/png');};
/* N2 目标达成挑战 */
const nxGoalKey='ml-nx-goal-'+p.id;
function nxLoadGoal(){const v=store.get(nxGoalKey,[]);
 return Array.isArray(v)?v.filter(r=>r&&typeof r==='object'):[];}
function nxGoalCounts(list){return{attempts:list.length,
 hits:list.filter(r=>r.hit).length};}
function nxRenderGoalStatus(prefix){
 const c=nxGoalCounts(nxLoadGoal()),st=$('#nx-goal-status');
 if(st)st.textContent=(prefix?prefix+' ':'')
  +'累计尝试 '+c.attempts+' 次，达成 '+c.hits+' 次（按作品保存在本机）。';}
$('#nx-goal-check').onclick=()=>{
 const st=$('#nx-goal-status');
 const goal=($('#nx-goal-input').value||'').trim();
 if(!goal){st.textContent='请先填写目标（数字或文字），再点「检查是否达成」。空目标不计数。';
  $('#nx-goal-input').focus();return;}
 const fieldValues=[...frame.querySelectorAll('input,textarea,select')]
  .map(f=>f.value||'').join(' ');
 const text=((frame.innerText||'')+' '+fieldValues).replace(/\s+/g,' ').trim();
 const isNumber=/^[+-]?(\d[\d,]*(\.\d+)?|\.\d+)$/.test(goal);
 let hit=false,matched='',detail='';
 if(isNumber){
  const target=parseFloat(goal.replace(/,/g,''));
  const tokens=text.match(/[+-]?\d[\d,]*(?:\.\d+)?(?:[eE][+-]?\d+)?/g)||[];
  let best=null,bestErr=Infinity;
  tokens.forEach(tok=>{const v=parseFloat(tok.replace(/,/g,''));
   if(!isFinite(v))return;
   const err=target===0?(v===0?0:Infinity):Math.abs(v-target)/Math.abs(target);
   if(err<bestErr){bestErr=err;best=v;}});
  hit=best!==null&&bestErr<=0.01;
  if(hit){matched=String(best);
   detail='预览区数字 '+matched+' 与目标 '+target+' 的相对误差 '
    +(bestErr*100).toFixed(2)+'%（≤1%）';}
  else detail=tokens.length
   ?'预览区共扫到 '+tokens.length+' 个数字，最接近的是 '+best
     +'，与目标 '+target+' 的相对误差 '+(bestErr===Infinity?'无法计算（目标为 0）':(bestErr*100).toFixed(2)+'%')+'，超过 1%'
   :'预览区当前文本里没有扫到任何数字';
 }else{
  hit=text.toLowerCase().includes(goal.toLowerCase());
  if(hit)matched=goal;
  detail=hit?'预览区文本包含「'+goal+'」（大小写不敏感）'
   :'预览区文本里没有出现「'+goal+'」';
 }
 const list=nxLoadGoal();
 list.push({ts:Date.now(),goal,hit,matched});
 store.set(nxGoalKey,list.slice(-200));
 nxRenderGoalStatus((hit?'🎉 达成！':'尚未达成。')+detail+'。');
 toast(hit?'目标达成':'尚未达成');};
$('#nx-goal-clear').onclick=()=>{
 const had=nxLoadGoal().length;
 store.set(nxGoalKey,[]);
 nxRenderGoalStatus(had?'挑战记录已清空。':'挑战记录本来就是空的。');};
nxRenderGoalStatus('填好目标、操作预览区后点「检查是否达成」。');
/* N3 网络与离线日志 */
const nxNetKey='ml-nx-net-'+p.id;
function nxLoadNet(){const v=store.get(nxNetKey,[]);
 return Array.isArray(v)?v.filter(r=>r&&typeof r==='object'):[];}
function nxNetSnapshot(eventName,onlineOverride){
 const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 return{ts:Date.now(),event:eventName||'手动记录',
  online:onlineOverride!=null?!!onlineOverride:!!navigator.onLine,
  effectiveType:conn&&conn.effectiveType?String(conn.effectiveType):'浏览器未提供',
  downlink:conn&&typeof conn.downlink==='number'?conn.downlink:'浏览器未提供'};}
function nxNetDescribe(r){
 return hxTime(r.ts)+' · '+r.event+' · '+(r.online?'在线':'离线')
  +' · 有效类型 '+r.effectiveType+' · 下行 '
  +(typeof r.downlink==='number'?r.downlink+' Mbps':r.downlink);}
function nxRenderNetStatus(prefix,onlineOverride){
 const list=nxLoadNet(),st=$('#nx-net-status');
 if(!st)return;
 const online=onlineOverride!=null?!!onlineOverride:!!navigator.onLine;
 st.textContent=(prefix?prefix+' ':'')
  +'当前'+(online?'在线':'离线')+'；日志共 '+list.length+' 条（最多保留 100 条，按作品保存在本机）'
  +(list.length?'；最近一条：'+nxNetDescribe(list[list.length-1])+'。':'，尚无记录。');}
function nxAppendNet(eventName,onlineOverride){
 const list=nxLoadNet();
 list.push(nxNetSnapshot(eventName,onlineOverride));
 store.set(nxNetKey,list.slice(-100));
 nxRenderNetStatus('已记录一条网络状态。',onlineOverride);}
$('#nx-net-run').onclick=()=>{nxAppendNet('手动记录');toast('网络状态已记录');};
$('#nx-net-export').onclick=()=>{
 const list=nxLoadNet(),st=$('#nx-net-status');
 if(!list.length){st.textContent='日志为空，没有可导出的 CSV。先点「记录当前网络状态」。';
  toast('日志为空');return;}
 const csv='\ufeff时间,事件,在线状态,有效类型,下行Mbps\n'
  +list.map(r=>[new Date(r.ts).toISOString(),r.event,r.online?'在线':'离线',
    r.effectiveType,typeof r.downlink==='number'?r.downlink:r.downlink]
    .map(lxCsvCell).join(',')).join('\n');
 hxDownload(p.id+'-network-log.csv',csv,'text/csv;charset=utf-8');
 nxRenderNetStatus('日志 CSV 已导出（'+list.length+' 条）。');
 toast('网络日志已导出');};
$('#nx-net-clear').onclick=()=>{
 const had=nxLoadNet().length;
 store.set(nxNetKey,[]);
 nxRenderNetStatus(had?'日志已清空。':'日志本来就是空的。');};
/* online/offline 全局监听只绑一份：重渲染详情页时先移除上一份，避免重复记录 */
if(window.__nxNetOnline)window.removeEventListener('online',window.__nxNetOnline);
if(window.__nxNetOffline)window.removeEventListener('offline',window.__nxNetOffline);
window.__nxNetOnline=()=>{if(document.contains(nxPanelEl))nxAppendNet('online 事件（网络恢复）',true);};
window.__nxNetOffline=()=>{if(document.contains(nxPanelEl))nxAppendNet('offline 事件（网络断开）',false);};
window.addEventListener('online',window.__nxNetOnline);
window.addEventListener('offline',window.__nxNetOffline);
nxRenderNetStatus();
/* N4 可读性调节（全局设置，进入任意作品详情自动应用） */
const nxReadKey='ml-nx-read';
function nxLoadRead(){const v=store.get(nxReadKey,{});
 const scale=[100,112,125].includes(+((v||{}).scale))?+(v.scale):100;
 return{scale,contrast:!!(v&&v.contrast)};}
function nxEnsureReadStyle(){
 let el=document.getElementById('nx-read-style');
 if(el)return el;
 el=document.createElement('style');el.id='nx-read-style';
 el.textContent='html.nx-high-contrast{--ink:#000000;--sub:#1a1a1a;--line:#000000;--bg:#ffffff;--card:#ffffff;--card2:#f2f2f2;--acc:#0000cc;--acc2:#0000cc}'
  +'html[data-theme="dark"].nx-high-contrast{--ink:#ffffff;--sub:#f2f2f2;--line:#ffffff;--bg:#000000;--card:#000000;--card2:#1a1a1a;--acc:#ffff00;--acc2:#ffff00}'
  +'html.nx-high-contrast .panel,html.nx-high-contrast .btn,html.nx-high-contrast .gx-input,html.nx-high-contrast .card{border-width:2px}'
  +'html.nx-high-contrast a{text-decoration:underline}';
 document.head.appendChild(el);
 return el;}
function nxLuminance(c){
 const f=v=>{const s=Math.min(255,Math.max(0,v))/255;
  return s<=0.03928?s/12.92:Math.pow((s+0.055)/1.055,2.4);};
 return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);}
function nxContrastRatio(){
 const cs=getComputedStyle(document.documentElement);
 const textRaw=(cs.getPropertyValue('--text')||'').trim()
  ||(cs.getPropertyValue('--ink')||'').trim();
 const bgRaw=(cs.getPropertyValue('--bg')||'').trim();
 const text=mxParseColor(textRaw),bg=mxParseColor(bgRaw);
 if(!text||!bg)return null;
 const lt=nxLuminance(text),lb=nxLuminance(bg);
 const ratio=(Math.max(lt,lb)+0.05)/(Math.min(lt,lb)+0.05);
 return{ratio,textRaw,bgRaw};}
function nxApplyRead(settings,prefix){
 nxEnsureReadStyle();
 const app=$('#app');
 if(app){app.style.zoom=String(settings.scale/100);
  app.style.fontSize=(16*settings.scale/100)+'px';
  app.dataset.nxReadScale=String(settings.scale);}
 document.documentElement.classList.toggle('nx-high-contrast',settings.contrast);
 const sel=$('#nx-read-scale');if(sel)sel.value=String(settings.scale);
 const btn=$('#nx-read-contrast');
 if(btn)btn.setAttribute('aria-pressed',settings.contrast?'true':'false');
 const st=$('#nx-read-status');
 if(st){const cr=nxContrastRatio();
  st.textContent=(prefix?prefix+' ':'')
   +'当前字号档位 '+settings.scale+'%，高对比'+(settings.contrast?'开':'关')
   +'；当前主题文字色 '+(cr?cr.textRaw:'未知')+' 与背景色 '+(cr?cr.bgRaw:'未知')
   +' 的 WCAG 对比度为 '+(cr?cr.ratio.toFixed(2)+' : 1':'无法计算')
   +'（正文 AA 要求 ≥ 4.5 : 1）。设置全局保存在本机，进入任意作品详情自动应用。';}}
$('#nx-read-scale').onchange=e=>{
 const settings=nxLoadRead();
 settings.scale=[100,112,125].includes(+e.target.value)?+e.target.value:100;
 store.set(nxReadKey,settings);
 nxApplyRead(settings,'字号档位已切换。');};
$('#nx-read-contrast').onclick=()=>{
 const settings=nxLoadRead();
 settings.contrast=!settings.contrast;
 store.set(nxReadKey,settings);
 nxApplyRead(settings,settings.contrast?'高对比已开启。':'高对比已关闭。');
 toast(settings.contrast?'高对比已开启':'高对比已关闭');};
$('#nx-read-reset').onclick=()=>{
 const settings={scale:100,contrast:false};
 store.set(nxReadKey,settings);
 nxApplyRead(settings,'已恢复默认可读性（100%、高对比关）。');};
nxApplyRead(nxLoadRead());
/* N5 反馈报告生成 */
function nxParamSummary(){
 if(!p.params.length)return '无参数';
 return p.params.map(x=>x.label+'（'+x.key+'）= '+params[x.key]).join('；');}
function nxBuildReport(){
 const type=$('#nx-fb-type').value||'缺陷';
 const desc=($('#nx-fb-desc').value||'').trim();
 const report='# MiniLab 反馈报告\n\n'
  +'- 作品：'+p.name+'（'+p.id+'）\n'
  +'- 页面 URL：'+location.href+'\n'
  +'- 反馈类型：'+type+'\n'
  +'- 当前参数摘要：'+nxParamSummary()+'\n'
  +'- 生成时间：'+hxTime(Date.now())+'\n'
  +'- 浏览器 UA：'+navigator.userAgent+'\n'
  +'- 视口尺寸：'+window.innerWidth+'×'+window.innerHeight+'\n\n'
  +'## 描述\n\n'+(desc||'（未填写描述）')+'\n';
 return{report,desc,type};}
function nxGenerateReport(){
 const built=nxBuildReport(),st=$('#nx-fb-status');
 $('#nx-fb-out').value=built.report;
 st.textContent='反馈报告已生成（类型：'+built.type+'，含作品、页面 URL、参数摘要、UA 与视口信息）。'
  +(built.desc?'':'提醒：描述为空，报告中已标注「（未填写描述）」，建议补充现象与期望后再发出。');
 return built;}
$('#nx-fb-gen').onclick=()=>{nxGenerateReport();toast('反馈报告已生成');};
$('#nx-fb-copy').onclick=async()=>{
 const st=$('#nx-fb-status'),out=$('#nx-fb-out');
 if(!out.value)nxGenerateReport();
 const emptyDesc=!($('#nx-fb-desc').value||'').trim();
 try{
  if(!navigator.clipboard||!navigator.clipboard.writeText)
   throw new Error('clipboard unavailable');
  await navigator.clipboard.writeText(out.value);
  st.textContent='反馈报告已复制到剪贴板，可直接粘贴发出。'
   +(emptyDesc?'提醒：描述为空，报告中标注了「（未填写描述）」。':'');
  toast('报告已复制');
 }catch(e){
  out.focus();out.select();
  st.textContent='自动复制失败，已选中报告全文，请手动复制（Ctrl/⌘+C）。'
   +(emptyDesc?'提醒：描述为空，报告中标注了「（未填写描述）」。':'');}};
$('#nx-fb-dl').onclick=()=>{
 const st=$('#nx-fb-status'),out=$('#nx-fb-out');
 if(!out.value)nxGenerateReport();
 const emptyDesc=!($('#nx-fb-desc').value||'').trim();
 hxDownload(p.id+'-feedback.md',out.value,'text/markdown;charset=utf-8');
 st.textContent='反馈报告已下载为 '+p.id+'-feedback.md。'
  +(emptyDesc?'提醒：描述为空，报告中标注了「（未填写描述）」。':'');
 toast('反馈报告已下载');};
/* ===== 校验与工具箱：哈希校验/图片压缩转换/文本差异/随机分组/强密码（2026-12-31 14点轮新增） =====
   五项均不依赖 p.params，无参数作品同样可用；文件与文本只在本机处理。 */
const oxPanelEl=$('#ox-panel');
const oxFmtBytes=n=>{if(n<1024)return n+' 字节';
 const units=['KB','MB','GB'];let v=n/1024,i=0;
 while(v>=1024&&i<units.length-1){v/=1024;i++;}
 return n+' 字节（约 '+v.toFixed(v>=100?0:v>=10?1:2)+' '+units[i]+'）';};
/* O1 文件哈希校验：crypto.subtle SHA-256，文件优先于文本，期望哈希可比对 */
let oxHashValue='',oxHashMeta='';
function oxHashCompareNote(){
 const expect=($('#ox-hash-expect').value||'').trim().toLowerCase();
 if(!expect)return '';
 if(!/^[0-9a-f]{64}$/.test(expect))
  return '期望哈希格式不对：应为 64 位十六进制字符，当前 '+expect.length+' 位，未做比对。';
 if(!oxHashValue)return '已填期望哈希，但还没算出实际哈希，先点「计算 SHA-256」。';
 return expect===oxHashValue
  ?'✅ 与期望哈希一致：内容与对方给的指纹相同，未被改动。'
  :'❌ 与期望哈希不一致：内容与对方给的指纹不同，可能已被改动或选错了文件 / 文本。';}
$('#ox-hash-file-btn').onclick=()=>$('#ox-hash-file').click();
$('#ox-hash-file').onchange=e=>{
 const f=e.target.files&&e.target.files[0];
 $('#ox-hash-file-name').textContent=f
  ?'已选文件：'+f.name+'（'+oxFmtBytes(f.size)+'），点「计算 SHA-256」按文件计算'
  :'尚未选择文件（选文件后优先按文件算，清空选择则按下方文本算）';};
$('#ox-hash-run').onclick=async()=>{
 const st=$('#ox-hash-status');
 if(!window.crypto||!crypto.subtle||!crypto.subtle.digest){
  st.textContent='当前环境不支持 crypto.subtle（通常需要 HTTPS 或 localhost 安全上下文），无法计算 SHA-256，本项不可用；其余四项不受影响。';
  toast('crypto.subtle 不可用');return;}
 const f=$('#ox-hash-file').files&&$('#ox-hash-file').files[0];
 const text=$('#ox-hash-text').value;
 let buf,label;
 try{
  if(f){buf=await f.arrayBuffer();label='文件「'+f.name+'」';}
  else if(text.length){buf=new TextEncoder().encode(text).buffer;label='文本框内容（UTF-8）';}
  else{st.textContent='还没有可校验的内容：先选一个文件，或在文本框里粘贴文本，再点「计算 SHA-256」。';
   return;}
  const digest=await crypto.subtle.digest('SHA-256',buf);
  oxHashValue=[...new Uint8Array(digest)]
   .map(b=>b.toString(16).padStart(2,'0')).join('');
  oxHashMeta=label+' · '+oxFmtBytes(buf.byteLength);
  $('#ox-hash-copy').disabled=false;
  const note=oxHashCompareNote();
  st.textContent='SHA-256（'+oxHashMeta+'）：'+oxHashValue+(note?' '+note:'');
  toast('哈希已计算');
 }catch(err){
  oxHashValue='';oxHashMeta='';$('#ox-hash-copy').disabled=true;
  st.textContent='计算失败：'+(err&&err.message?err.message:'读取内容出错')
   +'。可换个文件或缩短文本后重试。';}};
$('#ox-hash-check').onclick=()=>{
 const st=$('#ox-hash-status'),note=oxHashCompareNote();
 if(note){st.textContent=(oxHashValue
   ?'SHA-256（'+oxHashMeta+'）：'+oxHashValue+' ':'')+note;return;}
 st.textContent=oxHashValue
  ?'SHA-256（'+oxHashMeta+'）：'+oxHashValue
    +' 尚未填写期望哈希：把对方给的 64 位哈希粘到上方输入框，再点「与期望哈希比对」。'
  :'先选文件或粘贴文本并点「计算 SHA-256」，再填写期望哈希比对。';};
$('#ox-hash-copy').onclick=()=>{
 if(!oxHashValue){$('#ox-hash-status').textContent='还没有可复制的哈希，先点「计算 SHA-256」。';return;}
 copyText(oxHashValue);};
/* O2 图片压缩转换：canvas 重编码，最大宽度等比缩放，JPEG/PNG/WebP */
let oxImgBlob=null,oxImgBlobUrl='',oxImgOutName='';
function oxImgMarkStale(){
 if(!oxImgBlob)return;
 oxImgBlob=null;$('#ox-img-dl').disabled=true;
 $('#ox-img-status').textContent='设置已变更，上次转换结果已作废，点「压缩转换」按新设置重新生成后再下载。';}
$('#ox-img-file-btn').onclick=()=>$('#ox-img-file').click();
$('#ox-img-file').onchange=e=>{
 const f=e.target.files&&e.target.files[0],st=$('#ox-img-status');
 oxImgBlob=null;$('#ox-img-dl').disabled=true;
 if(!f){$('#ox-img-file-name').textContent='尚未选择图片';return;}
 if(!/^image\//.test(f.type||'')){
  $('#ox-img-file-name').textContent='已选：'+f.name;
  st.textContent='「'+f.name+'」不是图片文件（类型 '+(f.type||'未知')
   +'），本项只能处理图片，请重新选择。';
  toast('不是图片文件');return;}
 $('#ox-img-file-name').textContent='已选图片：'+f.name+'（'+oxFmtBytes(f.size)+'）';
 st.textContent='已选图片「'+f.name+'」（'+oxFmtBytes(f.size)
  +'）。设好最大宽度、质量与格式后点「压缩转换」。';};
['#ox-img-maxw','#ox-img-quality','#ox-img-format'].forEach(sel=>{
 $(sel).addEventListener('change',oxImgMarkStale);
 $(sel).addEventListener('input',oxImgMarkStale);});
$('#ox-img-run').onclick=()=>{
 const st=$('#ox-img-status');
 const f=$('#ox-img-file').files&&$('#ox-img-file').files[0];
 if(!f){st.textContent='还没有图片：先点「选择图片」，再点「压缩转换」。';return;}
 if(!/^image\//.test(f.type||'')){
  st.textContent='「'+f.name+'」不是图片文件（类型 '+(f.type||'未知')
   +'），无法转换，请重新选择图片。';toast('不是图片文件');return;}
 const maxW=Math.floor(+$('#ox-img-maxw').value);
 if(!isFinite(maxW)||maxW<16||maxW>10000){
  st.textContent='最大宽度要填 16–10000 之间的整数像素。';return;}
 const qualityRaw=+$('#ox-img-quality').value;
 if(!isFinite(qualityRaw)||qualityRaw<1||qualityRaw>100){
  st.textContent='质量要填 1–100 之间的数字（百分比）。';return;}
 const format=$('#ox-img-format').value;
 const quality=qualityRaw/100;
 const srcUrl=URL.createObjectURL(f);
 const img=new Image();
 img.onerror=()=>{URL.revokeObjectURL(srcUrl);
  st.textContent='图片解码失败：浏览器读不出「'+f.name
   +'」的内容（文件可能损坏，或格式不受支持，如部分 HEIC）。请换一张图片重试。';
  toast('图片解码失败');};
 img.onload=()=>{
  URL.revokeObjectURL(srcUrl);
  const ow=img.naturalWidth,oh=img.naturalHeight;
  if(!ow||!oh){st.textContent='图片尺寸读取失败，请换一张图片重试。';return;}
  const scale=Math.min(1,maxW/ow);
  const nw=Math.max(1,Math.round(ow*scale)),nh=Math.max(1,Math.round(oh*scale));
  const canvas=document.createElement('canvas');
  canvas.width=nw;canvas.height=nh;
  const g=canvas.getContext('2d');
  if(format==='image/jpeg'){g.fillStyle='#ffffff';g.fillRect(0,0,nw,nh);}
  g.drawImage(img,0,0,nw,nh);
  canvas.toBlob(blob=>{
   if(!blob){st.textContent='转换失败：浏览器未能编码为所选格式，请换格式或换一张图片重试。';
    return;}
   oxImgBlob=blob;
   const ext=blob.type==='image/png'?'png':blob.type==='image/webp'?'webp':'jpg';
   oxImgOutName=f.name.replace(/\.[^.]*$/,'')+'-compressed.'+ext;
   if(oxImgBlobUrl)URL.revokeObjectURL(oxImgBlobUrl);
   oxImgBlobUrl=URL.createObjectURL(blob);
   const preview=$('#ox-img-preview');
   preview.src=oxImgBlobUrl;preview.style.display='block';
   $('#ox-img-dl').disabled=false;
   const ratio=f.size?Math.round((1-blob.size/f.size)*100):0;
   st.textContent='转换完成：原图 '+ow+'×'+oh+'、'+oxFmtBytes(f.size)
    +' → 新图 '+nw+'×'+nh+'、'+oxFmtBytes(blob.size)+'（'
    +(ratio>=0?'减小 '+ratio+'%':'增大 '+(-ratio)+'%')
    +'），格式 '+blob.type
    +(blob.type!==format?'（浏览器不支持所选格式，已自动回退为此格式）':'')
    +(format==='image/png'?'；PNG 无损，质量设置不生效':'；质量 '+qualityRaw+'%')
    +'。下方为预览，点「下载转换后图片」保存为 '+oxImgOutName+'。';
   toast('图片已转换');
  },format,format==='image/png'?undefined:quality);};
 img.src=srcUrl;};
$('#ox-img-dl').onclick=()=>{
 const st=$('#ox-img-status');
 if(!oxImgBlob||!oxImgBlobUrl){
  st.textContent='还没有可下载的转换结果，先点「压缩转换」。';return;}
 const a=document.createElement('a');a.href=oxImgBlobUrl;a.download=oxImgOutName;
 document.body.appendChild(a);a.click();a.remove();
 st.textContent='已开始下载 '+oxImgOutName+'（'+oxFmtBytes(oxImgBlob.size)+'）。';
 toast('图片已下载');};
/* O3 文本差异对比：按行 LCS，文本按作品存本机，可导出 diff .txt */
const oxDiffKey='ml-ox-diff-'+p.id;
let oxDiffText='';
(function oxDiffLoad(){
 const saved=store.get(oxDiffKey,null);
 if(saved&&typeof saved==='object'){
  if(typeof saved.a==='string')$('#ox-diff-a').value=saved.a;
  if(typeof saved.b==='string')$('#ox-diff-b').value=saved.b;
  if(saved.a||saved.b)$('#ox-diff-status').textContent=
   '已恢复本机保存的两段文本（按作品保存），点「逐行对比」查看差异。';}})();
function oxDiffSave(){
 store.set(oxDiffKey,{a:$('#ox-diff-a').value,b:$('#ox-diff-b').value});}
['#ox-diff-a','#ox-diff-b'].forEach(sel=>$(sel).addEventListener('input',()=>{
 oxDiffSave();
 if(oxDiffText){oxDiffText='';$('#ox-diff-export').disabled=true;
  $('#ox-diff-status').textContent='文本已修改（已自动保存到本机），上次对比结果已作废，点「逐行对比」重新计算。';}}));
$('#ox-diff-run').onclick=()=>{
 const st=$('#ox-diff-status'),out=$('#ox-diff-out');
 const splitLines=t=>t===''?[]:t.split(/\r\n|\r|\n/);
 const a=splitLines($('#ox-diff-a').value),b=splitLines($('#ox-diff-b').value);
 if(a.length>2000||b.length>2000){
  st.textContent='文本太长：每段上限 2000 行（当前 A '+a.length+' 行、B '+b.length
   +' 行），请拆分后再对比。';return;}
 const n=a.length,m=b.length;
 const dp=new Uint32Array((n+1)*(m+1));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)
  dp[i*(m+1)+j]=a[i]===b[j]
   ?dp[(i+1)*(m+1)+j+1]+1
   :Math.max(dp[(i+1)*(m+1)+j],dp[i*(m+1)+j+1]);
 const rows=[];let i=0,j=0,added=0,deleted=0,same=0;
 while(i<n&&j<m){
  if(a[i]===b[j]){rows.push({t:' ',s:a[i]});same++;i++;j++;}
  else if(dp[(i+1)*(m+1)+j]>=dp[i*(m+1)+j+1]){
   rows.push({t:'-',s:a[i]});deleted++;i++;}
  else{rows.push({t:'+',s:b[j]});added++;j++;}}
 while(i<n){rows.push({t:'-',s:a[i]});deleted++;i++;}
 while(j<m){rows.push({t:'+',s:b[j]});added++;j++;}
 oxDiffText='MiniLab 文本差异（作品：'+p.name+'）\n导出于 '+hxTime(Date.now())
  +'\n新增 '+added+' 行，删除 '+deleted+' 行，相同 '+same+' 行\n'
  +'--- 旧文本 A\n+++ 新文本 B\n'
  +rows.map(r=>r.t+(r.s?' '+r.s:'')).join('\n')+'\n';
 $('#ox-diff-export').disabled=false;
 st.textContent='对比完成：新增 '+added+' 行、删除 '+deleted+' 行、相同 '+same
  +' 行（A 共 '+n+' 行，B 共 '+m+' 行）。绿色 + 为新增，红色 - 为删除。';
 out.innerHTML=rows.length
  ?'<div style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;line-height:1.7;border:1px solid var(--line);border-radius:14px;overflow:hidden">'
   +rows.map(r=>'<div style="padding:2px 12px;overflow-wrap:anywhere;white-space:pre-wrap;'
    +(r.t==='+'?'background:rgba(22,163,74,.14);color:#15803d'
      :r.t==='-'?'background:rgba(220,38,38,.12);color:#b91c1c'
      :'color:var(--sub)')
    +'">'+esc(r.t+(r.s?' '+r.s:'（空行）'))+'</div>').join('')
   +'</div>'
  :'<div class="gx-out">两段文本都是空的，没有可对比的行。</div>';
 toast('文本对比完成');};
$('#ox-diff-export').onclick=()=>{
 if(!oxDiffText){$('#ox-diff-status').textContent='还没有可导出的 diff，先点「逐行对比」。';return;}
 hxDownload(p.id+'-diff.txt',oxDiffText,'text/plain;charset=utf-8');
 $('#ox-diff-status').textContent='diff 已导出为 '+p.id+'-diff.txt。';
 toast('diff 已导出');};
/* O4 随机分组抽样：种子哈希 + mulberry32 洗牌轮流发牌，名单/种子/组数按作品存本机 */
const oxGroupKey='ml-ox-group-'+p.id;
let oxGroupRows=null;
(function oxGroupLoad(){
 const saved=store.get(oxGroupKey,null);
 if(saved&&typeof saved==='object'){
  if(typeof saved.names==='string')$('#ox-group-names').value=saved.names;
  if(saved.seed!=null)$('#ox-group-seed').value=String(saved.seed);
  if(saved.count!=null)$('#ox-group-count').value=String(saved.count);
  if(saved.names)$('#ox-group-status').textContent=
   '已恢复本机保存的名单、种子与组数（按作品保存），点「随机分组」即可。';}})();
function oxGroupSave(){
 store.set(oxGroupKey,{names:$('#ox-group-names').value,
  seed:$('#ox-group-seed').value,count:$('#ox-group-count').value});}
['#ox-group-names','#ox-group-seed','#ox-group-count'].forEach(sel=>
 $(sel).addEventListener('input',()=>{
  oxGroupSave();
  if(oxGroupRows){oxGroupRows=null;$('#ox-group-export').disabled=true;
   $('#ox-group-status').textContent='名单 / 种子 / 组数已修改（已自动保存到本机），上次分组已作废，点「随机分组」重新生成。';}}));
function oxSeedHash(str){
 let h=0x811c9dc5;
 for(let k=0;k<str.length;k++){h^=str.charCodeAt(k);h=Math.imul(h,0x01000193);}
 return h>>>0;}
function oxMulberry32(seed){
 let a=seed>>>0;
 return function(){
  a=(a+0x6d2b79f5)>>>0;
  let t=a;
  t=Math.imul(t^(t>>>15),t|1);
  t^=t+Math.imul(t^(t>>>7),t|61);
  return((t^(t>>>14))>>>0)/4294967296;};}
$('#ox-group-run').onclick=()=>{
 const st=$('#ox-group-status'),out=$('#ox-group-out');
 oxGroupSave();
 const names=$('#ox-group-names').value.split(/\r\n|\r|\n/)
  .map(s=>s.trim()).filter(Boolean);
 if(!names.length){
  st.textContent='名单是空的：请在上方每行填一个名字，再点「随机分组」。';
  $('#ox-group-names').focus();return;}
 const count=Math.floor(+$('#ox-group-count').value);
 if(!isFinite(count)||count<1){
  st.textContent='组数要填不小于 1 的整数。';return;}
 if(count>names.length){
  st.textContent='组数（'+count+'）大于人数（'+names.length
   +'），会有空组；请把组数改到不超过人数再分组。';return;}
 const seedRaw=($('#ox-group-seed').value||'').trim()||'42';
 const rng=oxMulberry32(oxSeedHash(seedRaw));
 const shuffled=names.slice();
 for(let k=shuffled.length-1;k>0;k--){
  const r=Math.floor(rng()*(k+1));
  const tmp=shuffled[k];shuffled[k]=shuffled[r];shuffled[r]=tmp;}
 const groups=Array.from({length:count},()=>[]);
 shuffled.forEach((name,idx)=>groups[idx%count].push(name));
 oxGroupRows=groups;
 $('#ox-group-export').disabled=false;
 const dup=names.length-new Set(names).size;
 st.textContent='分组完成：'+names.length+' 人分 '+count+' 组，种子「'+seedRaw
  +'」（同一种子结果可复现，各组人数最多差 1）'
  +(dup?'；提醒：名单里有 '+dup+' 个重名，已按独立条目参与分组。':'')+'。';
 out.innerHTML=groups.map((g,gi)=>
  '<div class="gx-out" style="margin-top:8px"><b>第 '+(gi+1)+' 组（'+g.length
  +' 人）</b>：'+g.map(esc).join('、')+'</div>').join('');
 toast('随机分组完成');};
$('#ox-group-export').onclick=()=>{
 if(!oxGroupRows){$('#ox-group-status').textContent='还没有可导出的分组，先点「随机分组」。';return;}
 const rows=[];
 oxGroupRows.forEach((g,gi)=>g.forEach((name,idx)=>
  rows.push([gi+1,idx+1,name].map(lxCsvCell).join(','))));
 hxDownload(p.id+'-groups.csv','\ufeff组别,组内序号,姓名\n'+rows.join('\n'),
  'text/csv;charset=utf-8');
 $('#ox-group-status').textContent='分组 CSV 已导出（'+oxGroupRows.length+' 组，共 '
  +rows.length+' 人）。';
 toast('分组 CSV 已导出');};
/* O5 强密码生成：crypto.getRandomValues 拒绝采样，不保存密码 */
function oxRandomIndex(max){
 const limit=Math.floor(4294967296/max)*max;
 const buf=new Uint32Array(1);
 let v;
 do{crypto.getRandomValues(buf);v=buf[0];}while(v>=limit);
 return v%max;}
$('#ox-pwd-gen').onclick=()=>{
 const st=$('#ox-pwd-status'),out=$('#ox-pwd-out');
 if(!window.crypto||!crypto.getRandomValues){
  st.textContent='当前环境不支持 crypto.getRandomValues，无法安全生成密码，本项不可用。';
  return;}
 const len=Math.floor(+$('#ox-pwd-len').value);
 if(!isFinite(len)||len<4||len>128){
  st.textContent='密码长度要填 4–128 之间的整数。';return;}
 const sets=[];
 if($('#ox-pwd-lower').checked)sets.push('abcdefghijklmnopqrstuvwxyz');
 if($('#ox-pwd-upper').checked)sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
 if($('#ox-pwd-digit').checked)sets.push('0123456789');
 if($('#ox-pwd-symbol').checked)sets.push('!@#$%^&*()-_=+[]{};:,.<>?');
 if(!sets.length){
  st.textContent='至少勾选一个字符集（小写 / 大写 / 数字 / 符号），再点「生成密码」。';
  return;}
 if(len<sets.length){
  st.textContent='长度（'+len+'）小于勾选的字符集个数（'+sets.length
   +'），无法保证每个字符集至少出现一个，请加长或减少勾选。';return;}
 const union=sets.join('');
 const chars=sets.map(s=>s[oxRandomIndex(s.length)]);
 while(chars.length<len)chars.push(union[oxRandomIndex(union.length)]);
 for(let k=chars.length-1;k>0;k--){
  const r=oxRandomIndex(k+1);
  const tmp=chars[k];chars[k]=chars[r];chars[r]=tmp;}
 out.value=chars.join('');
 $('#ox-pwd-copy').disabled=false;
 const entropy=len*Math.log2(union.length);
 const rating=entropy<40?'弱':entropy<60?'中等':entropy<80?'强'
  :entropy<100?'很强':'极强';
 st.textContent='已生成 '+len+' 位密码，字符集共 '+union.length
  +' 个字符，熵约 '+entropy.toFixed(1)+' bits，强度评级：'+rating
  +'。密码不保存、不上传，请立即复制到你的密码管理器。';
 toast('密码已生成');};
$('#ox-pwd-copy').onclick=()=>{
 const out=$('#ox-pwd-out');
 if(!out.value){$('#ox-pwd-status').textContent='还没有可复制的密码，先点「生成密码」。';return;}
 copyText(out.value);};

/* ===== 数据与专注：表格透视/日期工作日/文本统计/番茄计时/JSON校验（2026-12-31 16点轮新增） =====
   五项均不依赖 p.params，无参数作品同样可用；数据只保存在本机。 */
const pxDownload=(name,text,type)=>{const blob=new Blob([text],{type:type||'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
const pxFmt=n=>{if(!isFinite(n))return '—';const r=Math.round(n*10000)/10000;return String(r);};
/* P1 表格数据透视：逐列统计，表头自动识别，非数值列跳过 */
let pxCsvStats=null;
function pxParseCsv(text){
 const rows=text.split(/\r?\n/).filter(r=>r.trim().length).map(r=>r.split(/[,\t;]/).map(c=>c.trim()));
 if(!rows.length)return null;
 const isNum=v=>v!==''&&isFinite(Number(v));
 const header=rows[0].some(c=>!isNum(c));
 const names=header?rows[0]:rows[0].map((_,i)=>'第'+(i+1)+'列');
 const data=header?rows.slice(1):rows;
 if(!data.length)return{names,cols:names.map(()=>[]),rowCount:0};
 const cols=names.map((_,ci)=>data.map(r=>r[ci]).filter(isNum).map(Number));
 return{names,cols,rowCount:data.length};}
$('#px-csv-run').onclick=()=>{
 const st=$('#px-csv-status'),out=$('#px-csv-out');
 const parsed=pxParseCsv($('#px-csv-input').value);
 if(!parsed){st.textContent='还没有可统计的表格：先粘贴 CSV（每行一条、逗号分隔），再点「逐列统计」。';out.innerHTML='';pxCsvStats=null;$('#px-csv-export').disabled=true;return;}
 if(!parsed.rowCount){st.textContent='只有表头、没有数据行：补上至少一行数据再统计。';out.innerHTML='';pxCsvStats=null;$('#px-csv-export').disabled=true;return;}
 pxCsvStats=parsed.names.map((name,ci)=>{
  const vals=parsed.cols[ci].slice().sort((a,b)=>a-b);
  if(!vals.length)return{name,count:0};
  const mean=vals.reduce((a,b)=>a+b,0)/vals.length;
  const median=vals.length%2?vals[(vals.length-1)/2]:(vals[vals.length/2-1]+vals[vals.length/2])/2;
  const sd=Math.sqrt(vals.reduce((a,b)=>a+(b-mean)*(b-mean),0)/vals.length);
  return{name,count:vals.length,mean,median,min:vals[0],max:vals[vals.length-1],sd};});
 const numeric=pxCsvStats.filter(c=>c.count>0);
 if(!numeric.length){st.textContent='这张表里没有数值列：'+parsed.names.join('、')+' 都不是数字，无法统计。检查分隔符（逗号/制表符/分号）与内容后重试。';out.innerHTML='';pxCsvStats=null;$('#px-csv-export').disabled=true;return;}
 out.innerHTML=pxCsvStats.map(c=>c.count
  ?'<div class="gx-out" style="margin-bottom:8px"><b>'+esc(c.name)+'</b>：个数 '+c.count+'，均值 '+pxFmt(c.mean)+'，中位数 '+pxFmt(c.median)+'，最小 '+pxFmt(c.min)+'，最大 '+pxFmt(c.max)+'，标准差 '+pxFmt(c.sd)+'</div>'
  :'<div class="gx-out" style="margin-bottom:8px"><b>'+esc(c.name)+'</b>：非数值列，已跳过</div>').join('');
 $('#px-csv-export').disabled=false;
 st.textContent='已统计 '+parsed.rowCount+' 行数据、'+numeric.length+' 个数值列（共 '+parsed.names.length+' 列）。均值/中位数/标准差均为总体口径。';
 toast('表格统计完成');};
$('#px-csv-from-preview').onclick=()=>{
 const frameEl=$('#stage-frame');
 const text=frameEl?(frameEl.innerText||frameEl.textContent||''):'';
 const nums=(text.match(/-?\d+(?:\.\d+)?/g)||[]).slice(0,500);
 if(!nums.length){$('#px-csv-status').textContent='上方预览区里没有找到数字：先操作预览区让它显示数值，或直接粘贴 CSV。';return;}
 $('#px-csv-input').value='预览区数字\n'+nums.join('\n');
 $('#px-csv-status').textContent='已从预览区导入 '+nums.length+' 个数字到输入框，点「逐列统计」即可。';};
$('#px-csv-export').onclick=()=>{
 if(!pxCsvStats){$('#px-csv-status').textContent='还没有统计结果：先点「逐列统计」。';return;}
 const lines=['列名,个数,均值,中位数,最小,最大,标准差'];
 pxCsvStats.forEach(c=>lines.push(c.count?[c.name,c.count,pxFmt(c.mean),pxFmt(c.median),pxFmt(c.min),pxFmt(c.max),pxFmt(c.sd)].join(','):c.name+',0,,,,,'));
 pxDownload('minilab-'+p.id+'-table-stats.csv','\ufeff'+lines.join('\n'),'text/csv;charset=utf-8');
 toast('统计 CSV 已导出');};
/* P2 日期与工作日：本地日期解析，含起止工作日，扣除节假日 */
let pxDateResult='';
$('#px-date-run').onclick=()=>{
 const st=$('#px-date-status'),out=$('#px-date-out');
 const v=$('#px-date-target').value;
 if(!v){st.textContent='还没有选目标日期：先在上方选一个日期，再点「计算天数」。';return;}
 const parts=v.split('-').map(Number);
 const target=new Date(parts[0],parts[1]-1,parts[2]);
 if(isNaN(target.getTime())){st.textContent='目标日期无效：请重新选择。';return;}
 const now=new Date();const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const diffDays=Math.round((target-today)/86400000);
 const holidays=new Set(($('#px-date-holidays').value||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean));
 const fmtD=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 let workdays=0;const step=diffDays>=0?1:-1;const cur=new Date(today);
 for(let i=0;i<=Math.abs(diffDays);i++){
  const dow=cur.getDay();
  if(dow>=1&&dow<=5&&!holidays.has(fmtD(cur)))workdays++;
  cur.setDate(cur.getDate()+step);}
 const weekNames=['日','一','二','三','四','五','六'];
 pxDateResult='目标日期 '+fmtD(target)+'（星期'+weekNames[target.getDay()]+'）\n'
  +(diffDays>0?'距今还有 '+diffDays+' 天':diffDays<0?'已过去 '+(-diffDays)+' 天':'就是今天')
  +'\n含起止工作日（周一至周五'+(holidays.size?'，扣除 '+holidays.size+' 个节假日':'')+'）：'+workdays+' 天';
 out.textContent=pxDateResult;
 $('#px-date-export').disabled=false;
 st.textContent='已计算：'+(diffDays>0?'还有 '+diffDays+' 天':diffDays<0?'已过去 '+(-diffDays)+' 天':'就是今天')+'，含起止工作日 '+workdays+' 天。';
 toast('日期计算完成');};
$('#px-date-export').onclick=()=>{
 if(!pxDateResult){$('#px-date-status').textContent='还没有计算结果：先点「计算天数」。';return;}
 pxDownload('minilab-'+p.id+'-date.txt',pxDateResult);toast('日期结果已导出');};
/* P3 文本统计：字符/中文/英文词/段落/句子/阅读时长/高频词字，按作品保存 */
let pxTextResult='';
$('#px-text-input').value=store.get('ml2_px_text_'+p.id,'');
$('#px-text-run').onclick=()=>{
 const st=$('#px-text-status'),out=$('#px-text-out');
 const text=$('#px-text-input').value;
 if(!text.trim()){st.textContent='还没有可统计的文本：先粘贴一段文本，再点「统计文本」。';return;}
 store.set('ml2_px_text_'+p.id,text);
 const chars=text.length;
 const nonSpace=text.replace(/\s/g,'').length;
 const cjk=(text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g)||[]).length;
 const words=(text.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g)||[]);
 const paras=text.split(/\n\s*\n/).filter(x=>x.trim()).length;
 const sentences=(text.match(/[^。！？.!?]+[。！？.!?]/g)||[]).length;
 const minutes=cjk/400+words.length/200;
 const freq={};
 words.forEach(w=>{const k=w.toLowerCase();freq[k]=(freq[k]||0)+1;});
 (text.match(/[\u4e00-\u9fff]/g)||[]).forEach(ch=>{freq[ch]=(freq[ch]||0)+1;});
 const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,5)
  .map(([k,v])=>k+'×'+v).join('、')||'无';
 pxTextResult='总字符 '+chars+'，非空白字符 '+nonSpace+'，中文字符 '+cjk+'，英文单词 '+words.length
  +'，段落 '+paras+'，句子 '+sentences+'\n预计阅读约 '+pxFmt(Math.max(minutes,0.01))+' 分钟（中文按 400 字/分、英文按 200 词/分估算）'
  +'\n高频词/字：'+top;
 out.textContent=pxTextResult;
 $('#px-text-export').disabled=false;
 st.textContent='已统计：'+chars+' 字符，预计阅读约 '+pxFmt(Math.max(minutes,0.01))+' 分钟。文本已按本作保存在本机。';
 toast('文本统计完成');};
$('#px-text-export').onclick=()=>{
 if(!pxTextResult){$('#px-text-status').textContent='还没有统计结果：先点「统计文本」。';return;}
 pxDownload('minilab-'+p.id+'-text-stats.txt',pxTextResult);toast('文本统计已导出');};
/* P4 番茄专注计时：可小数分钟，到时记账按作品保存 */
const pxPomoKey='ml2_px_pomo_'+p.id;
let pxPomoTimer=null,pxPomoEnd=0,pxPomoLeftMs=0,pxPomoRunning=false;
function pxPomoRenderLog(){
 const log=store.get(pxPomoKey,[]);
 $('#px-pomo-log').innerHTML=log.length
  ?log.slice(-5).reverse().map(r=>'<div class="gx-out">🍅 '+esc(r.at)+' · 专注 '+pxFmt(r.minutes)+' 分钟</div>').join('')
  :'<div class="gx-note" style="margin-top:0">本作还没有专注记录，完成一次计时后会出现在这里。</div>';}
function pxPomoPaint(ms){
 const sec=Math.max(0,Math.ceil(ms/1000));
 $('#px-pomo-display').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}
function pxPomoStop(){if(pxPomoTimer){clearInterval(pxPomoTimer);pxPomoTimer=null;}pxPomoRunning=false;}
if(window.__pxPomoTimer){clearInterval(window.__pxPomoTimer);window.__pxPomoTimer=null;}
pxPomoRenderLog();
$('#px-pomo-start').onclick=()=>{
 const st=$('#px-pomo-status'),btn=$('#px-pomo-start');
 if(pxPomoRunning){
  pxPomoLeftMs=Math.max(0,pxPomoEnd-Date.now());pxPomoStop();
  btn.textContent='继续专注';st.textContent='已暂停，剩余时间保留在上方，点「继续专注」接着计时。';return;}
 const minutes=Number($('#px-pomo-minutes').value);
 if(!isFinite(minutes)||minutes<0.01||minutes>600){
  st.textContent='专注分钟要填 0.01–600 之间的数（可小数，如 0.05 表示 3 秒，方便试用）。';return;}
 if(pxPomoLeftMs<=0)pxPomoLeftMs=minutes*60000;
 pxPomoEnd=Date.now()+pxPomoLeftMs;pxPomoRunning=true;
 btn.textContent='暂停';
 st.textContent='专注进行中：'+pxFmt(minutes)+' 分钟，倒计时在上方显示。';
 pxPomoTimer=setInterval(()=>{
  const left=pxPomoEnd-Date.now();
  pxPomoPaint(left);
  if(left<=0){
   pxPomoStop();pxPomoLeftMs=0;pxPomoPaint(0);
   btn.textContent='开始专注';
   const log=store.get(pxPomoKey,[]);
   log.push({at:new Date().toLocaleString('zh-CN'),minutes});
   store.set(pxPomoKey,log.slice(-100));
   pxPomoRenderLog();
   st.textContent='🍅 专注完成：本次 '+pxFmt(minutes)+' 分钟已记录在本作名下（共 '+Math.min(log.length,100)+' 次）。休息一下再开始下一轮。';
   toast('专注完成');}},250);
 window.__pxPomoTimer=pxPomoTimer;
 pxPomoPaint(pxPomoLeftMs);};
$('#px-pomo-reset').onclick=()=>{
 pxPomoStop();pxPomoLeftMs=0;
 const minutes=Number($('#px-pomo-minutes').value);
 pxPomoPaint(isFinite(minutes)&&minutes>0?minutes*60000:25*60000);
 $('#px-pomo-start').textContent='开始专注';
 $('#px-pomo-status').textContent='已重置。设好分钟数后点「开始专注」。';};
$('#px-pomo-export').onclick=()=>{
 const log=store.get(pxPomoKey,[]);
 if(!log.length){$('#px-pomo-status').textContent='本作还没有专注记录：完成一次计时后再导出。';return;}
 const lines=['完成时间,专注分钟'];
 log.forEach(r=>lines.push('"'+String(r.at).replace(/"/g,'""')+'",'+r.minutes));
 pxDownload('minilab-'+p.id+'-pomodoro.csv','\ufeff'+lines.join('\n'),'text/csv;charset=utf-8');
 toast('专注记录已导出');};
/* P5 JSON 格式化校验：键总数/最大深度/顶层类型，非法报解析错误 */
$('#px-json-input').value=store.get('ml2_px_json_'+p.id,'');
function pxJsonRun(minify){
 const st=$('#px-json-status'),out=$('#px-json-out');
 const text=$('#px-json-input').value;
 if(!text.trim()){st.textContent='还没有可校验的 JSON：先粘贴 JSON，再点「格式化」或「压缩」。';return;}
 store.set('ml2_px_json_'+p.id,text);
 let data;
 try{data=JSON.parse(text);}
 catch(err){out.value='';st.textContent='❌ JSON 不合法：'+err.message+'。改好后重新点「格式化」。';return;}
 let keys=0,maxDepth=0;
 (function walk(v,depth){
  maxDepth=Math.max(maxDepth,depth);
  if(Array.isArray(v))v.forEach(x=>walk(x,depth+1));
  else if(v&&typeof v==='object'){keys+=Object.keys(v).length;Object.values(v).forEach(x=>walk(x,depth+1));}})(data,1);
 const topType=Array.isArray(data)?'数组':data===null?'null':typeof data;
 out.value=minify?JSON.stringify(data):JSON.stringify(data,null,2);
 st.textContent='✅ JSON 合法：顶层类型 '+topType+'，键总数 '+keys+'，最大嵌套深度 '+maxDepth+'。已'+(minify?'压缩':'格式化')+'到下方输出框。';
 toast('JSON 校验通过');}
$('#px-json-format').onclick=()=>pxJsonRun(false);
$('#px-json-minify').onclick=()=>pxJsonRun(true);
$('#px-json-copy').onclick=()=>{
 const out=$('#px-json-out');
 if(!out.value){$('#px-json-status').textContent='还没有可复制的输出：先点「格式化」或「压缩」。';return;}
 copyText(out.value);};
$('#px-json-export').onclick=()=>{
 const out=$('#px-json-out');
 if(!out.value){$('#px-json-status').textContent='还没有可下载的输出：先点「格式化」或「压缩」。';return;}
 pxDownload('minilab-'+p.id+'.json',out.value,'application/json;charset=utf-8');
 toast('JSON 已下载');};

/* ===== 换算与整理：单位换算/正则测试/Markdown表格/进制字节/种子抽样（2026-12-31 18点轮新增） =====
   五项均不依赖 p.params，无参数作品同样可用；数据只保存在本机。 */
const qxDownload=(name,text,type)=>{const blob=new Blob([text],{type:type||'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
const qxFmt=n=>{if(!isFinite(n))return '—';if(n===0)return '0';return String(parseFloat(n.toPrecision(12)));};
/* Q1 单位换算：线性类别按基准单位系数，温度按仿射公式 */
const qxUnits={
 length:{label:'长度',units:{mm:['毫米 mm',0.001],cm:['厘米 cm',0.01],m:['米 m',1],km:['千米 km',1000],in:['英寸 in',0.0254],ft:['英尺 ft',0.3048],yd:['码 yd',0.9144],mile:['英里 mile',1609.344],nmi:['海里 nmi',1852]}},
 weight:{label:'重量',units:{mg:['毫克 mg',0.001],g:['克 g',1],kg:['千克 kg',1000],t:['吨 t',1000000],jin:['斤',500],oz:['盎司 oz',28.349523125],lb:['磅 lb',453.59237]}},
 temp:{label:'温度',units:{c:['摄氏度 °C',1],f:['华氏度 °F',1],k:['开尔文 K',1]}},
 area:{label:'面积',units:{cm2:['平方厘米 cm²',0.0001],m2:['平方米 m²',1],mu:['亩',2000/3],ha:['公顷 ha',10000],km2:['平方千米 km²',1000000],acre:['英亩 acre',4046.8564224]}},
 volume:{label:'体积',units:{ml:['毫升 mL',0.001],l:['升 L',1],m3:['立方米 m³',1000],gal:['美制加仑 gal',3.785411784]}},
 speed:{label:'速度',units:{ms:['米/秒 m/s',1],kmh:['千米/时 km/h',1/3.6],mph:['英里/时 mph',0.44704],knot:['节 knot',1852/3600]}},
 data:{label:'数据量',units:{b:['字节 B',1],kb:['千字节 KB（1000）',1000],mb:['兆字节 MB（1000²）',1000000],gb:['吉字节 GB（1000³）',1000000000],tb:['太字节 TB（1000⁴）',1000000000000],kib:['KiB（1024）',1024],mib:['MiB（1024²）',1048576],gib:['GiB（1024³）',1073741824]}}};
let qxUnitResult='';
function qxUnitFill(cat,fromVal,toVal){
 const units=qxUnits[cat].units;
 const opts=Object.keys(units).map(k=>'<option value="'+k+'">'+esc(units[k][0])+'</option>').join('');
 $('#qx-unit-from').innerHTML=opts;$('#qx-unit-to').innerHTML=opts;
 const keys=Object.keys(units);
 $('#qx-unit-from').value=units[fromVal]?fromVal:keys[0];
 $('#qx-unit-to').value=units[toVal]?toVal:(keys[1]||keys[0]);}
function qxTempConvert(v,from,to){
 const c=from==='c'?v:from==='f'?(v-32)*5/9:v-273.15;
 return to==='c'?c:to==='f'?c*9/5+32:c+273.15;}
(function qxUnitInit(){
 const saved=store.get('ml2_qx_unit_'+p.id,null);
 if(saved&&qxUnits[saved.cat]){
  $('#qx-unit-cat').value=saved.cat;
  if(saved.value!==undefined)$('#qx-unit-value').value=saved.value;
  qxUnitFill(saved.cat,saved.from,saved.to);
 }else qxUnitFill('length','km','m');})();
$('#qx-unit-cat').onchange=()=>{
 const cat=$('#qx-unit-cat').value;
 const defaults={length:['km','m'],weight:['kg','g'],temp:['c','f'],area:['m2','mu'],volume:['l','ml'],speed:['kmh','ms'],data:['mb','kb']};
 const d=defaults[cat]||[null,null];
 qxUnitFill(cat,d[0],d[1]);
 $('#qx-unit-status').textContent='已切换到'+qxUnits[cat].label+'，选好单位后点「换算」。';};
$('#qx-unit-swap').onclick=()=>{
 const from=$('#qx-unit-from'),to=$('#qx-unit-to');
 const tmp=from.value;from.value=to.value;to.value=tmp;
 $('#qx-unit-status').textContent='已交换源单位与目标单位，点「换算」查看结果。';};
$('#qx-unit-run').onclick=()=>{
 const st=$('#qx-unit-status'),out=$('#qx-unit-out');
 const cat=$('#qx-unit-cat').value,from=$('#qx-unit-from').value,to=$('#qx-unit-to').value;
 const value=Number($('#qx-unit-value').value);
 if($('#qx-unit-value').value===''||!isFinite(value)){
  st.textContent='数值要填一个有限数字（如 1、3.5、-40），再点「换算」。';return;}
 const units=qxUnits[cat].units;
 if(!units[from]||!units[to]){st.textContent='单位没有选全：重新选择类别后再换算。';return;}
 const result=cat==='temp'?qxTempConvert(value,from,to):value*units[from][1]/units[to][1];
 qxUnitResult=qxFmt(value)+' '+units[from][0]+' = '+qxFmt(result)+' '+units[to][0];
 out.textContent=qxUnitResult;
 $('#qx-unit-copy').disabled=false;
 store.set('ml2_qx_unit_'+p.id,{cat,value:$('#qx-unit-value').value,from,to});
 st.textContent='换算完成：'+qxUnitResult+'。选择已按本作保存在本机。';
 toast('单位换算完成');};
$('#qx-unit-copy').onclick=()=>{
 if(!qxUnitResult){$('#qx-unit-status').textContent='还没有可复制的结果：先点「换算」。';return;}
 copyText(qxUnitResult);};
/* Q2 正则测试器：全局列匹配/分组/命名分组，坏正则报错，零宽匹配防死循环 */
let qxRegexResult='';
$('#qx-regex-pattern').value=store.get('ml2_qx_regex_pattern_'+p.id,'');
$('#qx-regex-text').value=store.get('ml2_qx_regex_text_'+p.id,'');
$('#qx-regex-run').onclick=()=>{
 const st=$('#qx-regex-status'),out=$('#qx-regex-out');
 const pattern=$('#qx-regex-pattern').value;
 const text=$('#qx-regex-text').value;
 let flags=($('#qx-regex-flags').value||'').trim();
 if(!pattern){st.textContent='还没有填正则表达式：先填表达式（如 \\d+），再点「测试匹配」。';return;}
 if(!text){st.textContent='还没有填测试文本：先粘贴一段文本，再点「测试匹配」。';return;}
 if(!/^[gimsuy]*$/.test(flags)||new Set(flags).size!==flags.length){
  st.textContent='标志只能是 g i m s u y 的组合且不重复（如 gi），改好后重新测试。';return;}
 if(flags.indexOf('g')<0)flags+='g';
 let re;
 try{re=new RegExp(pattern,flags);}
 catch(err){out.textContent='结果会出现在这里';qxRegexResult='';$('#qx-regex-export').disabled=true;
  st.textContent='❌ 正则表达式不合法：'+err.message+'。改好后重新点「测试匹配」。';return;}
 store.set('ml2_qx_regex_pattern_'+p.id,pattern);
 store.set('ml2_qx_regex_text_'+p.id,text);
 const lines=[];let count=0;
 for(const m of text.matchAll(re)){
  count++;
  if(count>200){lines.push('……匹配超过 200 处，后面的已省略');break;}
  let line='#'+count+' 位置 '+m.index+'：'+JSON.stringify(m[0]);
  const groups=m.slice(1);
  if(groups.length)line+='；分组：'+groups.map((g,i)=>'$'+(i+1)+'='+(g===undefined?'(未参与)':JSON.stringify(g))).join('，');
  if(m.groups)line+='；命名分组：'+Object.keys(m.groups).map(k=>k+'='+(m.groups[k]===undefined?'(未参与)':JSON.stringify(m.groups[k]))).join('，');
  lines.push(line);}
 qxRegexResult=count?lines.join('\n'):'没有匹配：表达式合法，但在这段文本里找不到符合的内容。';
 out.textContent=qxRegexResult;
 $('#qx-regex-export').disabled=false;
 st.textContent=count?('✅ 匹配完成：共 '+Math.min(count,200)+(count>200?'+':'')+' 处（标志 '+flags+'），位置与分组见下方。'):'表达式合法，但没有匹配到任何内容，检查表达式或文本后再试。';
 toast(count?'正则匹配完成':'正则无匹配');};
$('#qx-regex-export').onclick=()=>{
 if(!qxRegexResult){$('#qx-regex-status').textContent='还没有可导出的结果：先点「测试匹配」。';return;}
 qxDownload('minilab-'+p.id+'-regex.txt','表达式：'+$('#qx-regex-pattern').value+'\n'+qxRegexResult);
 toast('正则结果已导出');};
/* Q3 Markdown 表格生成器：CSV 引号解析/TSV 自动识别，首行表头，竖线转义 */
let qxMdResult='';
$('#qx-md-input').value=store.get('ml2_qx_md_'+p.id,'');
function qxParseTable(text){
 const firstLine=text.split(/\r?\n/)[0]||'';
 if(firstLine.indexOf('\t')>=0)
  return text.split(/\r?\n/).filter(r=>r.trim().length).map(r=>r.split('\t').map(c=>c.trim()));
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(quoted){
   if(ch==='"'&&text[i+1]==='"'){cell+='"';i++;}
   else if(ch==='"')quoted=false;
   else cell+=ch;
  }else if(ch==='"'&&cell==='')quoted=true;
  else if(ch===','){row.push(cell.trim());cell='';}
  else if(ch==='\n'||ch==='\r'){
   if(ch==='\r'&&text[i+1]==='\n')i++;
   row.push(cell.trim());cell='';
   if(row.some(c=>c.length))rows.push(row);
   row=[];
  }else cell+=ch;}
 row.push(cell.trim());
 if(row.some(c=>c.length))rows.push(row);
 return rows;}
$('#qx-md-run').onclick=()=>{
 const st=$('#qx-md-status'),out=$('#qx-md-out');
 const text=$('#qx-md-input').value;
 if(!text.trim()){st.textContent='还没有可生成的表格：先粘贴 CSV/TSV（首行为表头），再点「生成表格」。';return;}
 const rows=qxParseTable(text);
 if(rows.length<2){st.textContent='至少要有表头加一行数据：现在只有 '+rows.length+' 行，补上数据行后再生成。';return;}
 const width=Math.max.apply(null,rows.map(r=>r.length));
 const escCell=c=>String(c===undefined?'':c).replace(/\|/g,'\\|').replace(/\s*\n\s*/g,'<br>');
 const line=r=>'| '+Array.from({length:width},(_,i)=>escCell(r[i])).join(' | ')+' |';
 const align=$('#qx-md-align').value;
 const sep=align==='center'?':---:':align==='right'?'---:':'---';
 qxMdResult=[line(rows[0]),'| '+Array.from({length:width},()=>sep).join(' | ')+' |']
  .concat(rows.slice(1).map(line)).join('\n');
 out.value=qxMdResult;
 $('#qx-md-copy').disabled=false;$('#qx-md-export').disabled=false;
 store.set('ml2_qx_md_'+p.id,text);
 st.textContent='✅ 已生成 Markdown 表格：'+width+' 列、'+(rows.length-1)+' 行数据（'+(align==='center'?'居中':align==='right'?'右对齐':'左对齐')+'）。复制或下载后可直接贴进文档。';
 toast('Markdown 表格已生成');};
$('#qx-md-copy').onclick=()=>{
 if(!qxMdResult){$('#qx-md-status').textContent='还没有可复制的表格：先点「生成表格」。';return;}
 copyText(qxMdResult);};
$('#qx-md-export').onclick=()=>{
 if(!qxMdResult){$('#qx-md-status').textContent='还没有可下载的表格：先点「生成表格」。';return;}
 qxDownload('minilab-'+p.id+'-table.md',qxMdResult,'text/markdown;charset=utf-8');
 toast('Markdown 表格已下载');};
/* Q4 进制与字节：BigInt 大整数互转，UTF-8 字节序列分析 */
let qxBaseResult='',qxUtf8Result='';
function qxBaseNote(){
 $('#qx-base-export').disabled=!(qxBaseResult||qxUtf8Result);}
$('#qx-base-run').onclick=()=>{
 const st=$('#qx-base-status'),out=$('#qx-base-out');
 const raw=$('#qx-base-input').value.trim();
 const base=Number($('#qx-base-from').value);
 if(!raw){st.textContent='还没有填整数：先填一个整数（如 255），再点「转换进制」。';return;}
 const digitsByBase={2:/^-?[01]+$/,8:/^-?[0-7]+$/,10:/^-?\d+$/,16:/^-?[0-9a-fA-F]+$/};
 let body=raw;
 if(base===16&&/^-?0[xX]/.test(body))body=body.replace(/^(-?)0[xX]/,'$1');
 if(base===2&&/^-?0[bB]/.test(body))body=body.replace(/^(-?)0[bB]/,'$1');
 if(base===8&&/^-?0[oO]/.test(body))body=body.replace(/^(-?)0[oO]/,'$1');
 if(!digitsByBase[base].test(body)){
  st.textContent='❌ 「'+raw+'」不是合法的'+base+'进制整数：检查有没有超出该进制的数字或小数点，改好后重新转换。';return;}
 let value;
 try{
  const neg=body[0]==='-';const abs=neg?body.slice(1):body;
  value=BigInt(base===10?abs:base===16?'0x'+abs:base===8?'0o'+abs:'0b'+abs);
  if(neg)value=-value;
 }catch(err){st.textContent='❌ 转换失败：'+err.message+'。检查输入后重试。';return;}
 const bin=value.toString(2),oct=value.toString(8),dec=value.toString(10),hex=value.toString(16).toUpperCase();
 const grouped=bin.replace('-','').replace(/\B(?=(\d{4})+(?!\d))/g,' ');
 qxBaseResult='二进制：'+bin+'\n八进制：'+oct+'\n十进制：'+dec+'\n十六进制：'+hex+'（0x'+hex.replace('-','')+'）'
  +'\n二进制分组（每 4 位）：'+(bin[0]==='-'?'-':'')+grouped;
 out.textContent=qxBaseResult;
 qxBaseNote();
 st.textContent='✅ 转换完成：'+dec+'（十进制）= 0x'+hex.replace('-','')+'（十六进制）。大整数按 BigInt 精确计算，不丢精度。';
 toast('进制转换完成');};
$('#qx-utf8-run').onclick=()=>{
 const st=$('#qx-base-status'),out=$('#qx-utf8-out');
 const text=$('#qx-utf8-text').value;
 if(!text){st.textContent='还没有填文本：先填一段文本（如 你好），再点「分析字节」。';return;}
 const bytes=new TextEncoder().encode(text);
 const hex=Array.from(bytes).map(b=>b.toString(16).padStart(2,'0')).join(' ');
 const points=Array.from(text).length;
 qxUtf8Result='文本：'+text+'\nUTF-8 字节数：'+bytes.length+' 字节\n字节序列（十六进制）：'+hex
  +'\n字符数（Unicode 码点）：'+points+'，UTF-16 代码单元：'+text.length;
 out.textContent=qxUtf8Result;
 qxBaseNote();
 st.textContent='✅ 字节分析完成：「'+text+'」占 '+bytes.length+' 个 UTF-8 字节，序列见下方。';
 toast('字节分析完成');};
$('#qx-base-export').onclick=()=>{
 if(!qxBaseResult&&!qxUtf8Result){$('#qx-base-status').textContent='还没有可导出的结果：先点「转换进制」或「分析字节」。';return;}
 qxDownload('minilab-'+p.id+'-base-bytes.txt',[qxBaseResult,qxUtf8Result].filter(Boolean).join('\n\n'));
 toast('进制与字节结果已导出');};
/* Q5 随机抽样与洗牌：FNV-1a 种子哈希 + mulberry32，同种子可复现 */
let qxSampleResult='';
$('#qx-sample-list').value=store.get('ml2_qx_sample_list_'+p.id,'');
$('#qx-sample-seed').value=store.get('ml2_qx_sample_seed_'+p.id,'minilab');
function qxSeededRng(seed){
 let h=2166136261>>>0;
 const str=String(seed);
 for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}
 let a=h>>>0;
 return function(){
  a|=0;a=a+0x6D2B79F5|0;
  let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;
  return ((t^t>>>14)>>>0)/4294967296;};}
function qxSampleItems(){
 let items=$('#qx-sample-list').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const before=items.length;
 if($('#qx-sample-dedupe').checked)items=Array.from(new Set(items));
 return{items,before};}
function qxShuffled(items,seed){
 const arr=items.slice();const rng=qxSeededRng(seed);
 for(let i=arr.length-1;i>0;i--){
  const j=Math.floor(rng()*(i+1));
  const tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;}
 return arr;}
function qxSampleShow(title,picked,total,seed,before){
 qxSampleResult=title+'（种子「'+seed+'」，名单 '+total+' 项'+(before!==total?'，去重前 '+before+' 项':'')+'）：\n'
  +picked.map((x,i)=>(i+1)+'. '+x).join('\n');
 $('#qx-sample-out').textContent=qxSampleResult;
 $('#qx-sample-copy').disabled=false;$('#qx-sample-export').disabled=false;
 store.set('ml2_qx_sample_list_'+p.id,$('#qx-sample-list').value);
 store.set('ml2_qx_sample_seed_'+p.id,seed);
 $('#qx-sample-status').textContent='✅ '+title+'完成：共 '+picked.length+' 项。同一种子、同一名单再次操作结果完全一致，可复核。';
 toast(title+'完成');}
$('#qx-sample-run').onclick=()=>{
 const st=$('#qx-sample-status');
 const seed=$('#qx-sample-seed').value;
 const count=Number($('#qx-sample-count').value);
 const parsed=qxSampleItems();
 if(!parsed.items.length){st.textContent='名单还是空的：每行填一个条目，再点「抽样」。';return;}
 if(!isFinite(count)||count<1||Math.floor(count)!==count){
  st.textContent='抽几个要填正整数（如 3），再点「抽样」。';return;}
 if(count>parsed.items.length){
  st.textContent='抽样个数 '+count+' 超过名单项数 '+parsed.items.length+'（不重复抽样）：减小个数或补齐名单后再抽。';return;}
 qxSampleShow('抽样结果',qxShuffled(parsed.items,seed).slice(0,count),parsed.items.length,seed,parsed.before);};
$('#qx-sample-shuffle').onclick=()=>{
 const st=$('#qx-sample-status');
 const seed=$('#qx-sample-seed').value;
 const parsed=qxSampleItems();
 if(parsed.items.length<2){st.textContent='洗牌至少要 2 项：每行填一个条目，补齐后再点「洗牌全部」。';return;}
 qxSampleShow('洗牌结果',qxShuffled(parsed.items,seed),parsed.items.length,seed,parsed.before);};
$('#qx-sample-copy').onclick=()=>{
 if(!qxSampleResult){$('#qx-sample-status').textContent='还没有可复制的结果：先点「抽样」或「洗牌全部」。';return;}
 copyText(qxSampleResult);};
$('#qx-sample-export').onclick=()=>{
 if(!qxSampleResult){$('#qx-sample-status').textContent='还没有可导出的结果：先点「抽样」或「洗牌全部」。';return;}
 qxDownload('minilab-'+p.id+'-sample.txt',qxSampleResult);
 toast('抽样结果已导出');};
/* ===== 校对与排版五项（2026-12-31 20:00轮） ===== */
/* ===== 校对与排版：中文标点校对/文献引用/时间戳时区/颜色对比度/图片裁剪比例（2026-12-31 20点轮新增） =====
   五项均不依赖 p.params，无参数作品同样可用；数据只保存在本机。
   纯函数在前（可被 node 直接 require 做等价校验），DOM 接线在后并做存在性守卫。 */
const rxDownload=(name,text,type)=>{const blob=new Blob([text],{type:type||'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};

/* R1 中文标点校对：半角转全角（仅中文语境）/重复标点折叠/多余空格清理，分别计数。
   数字内的小数点、千分位逗号、时间冒号（两侧皆数字）不改；英文句末标点（前为字母）不改；
   中文与英文间单个空格保留，连续 2 个以上压缩为 1 个。 */
function rxPunctFix(text){
 const CJK='\\u3400-\\u4dbf\\u4e00-\\u9fff';
 const isCJK=ch=>!!ch&&new RegExp('['+CJK+']').test(ch);
 const FULL={',':'，','.':'。','!':'！','?':'？',';':'；',':':'：'};
 let half=0,repeat=0,space=0;
 let s=String(text);
 /* 多余空格（一）：中文与中文、全角标点之间不应有空格 */
 s=s.replace(new RegExp('(['+CJK+']) +(?=['+CJK+'，。！？；：、）】》」』])','g'),(m,a)=>{space++;return a;});
 s=s.replace(new RegExp('([，。！？；：、（【《「『]) +(?=['+CJK+'])','g'),(m,a)=>{space++;return a;});
 /* 多余空格（二）：中文与英文/数字之间连续多个空格压缩为一个 */
 s=s.replace(new RegExp('(['+CJK+']) {2,}(?=[A-Za-z0-9])','g'),(m,a)=>{space++;return a+' ';});
 s=s.replace(new RegExp('([A-Za-z0-9]) {2,}(?=['+CJK+'])','g'),(m,a)=>{space++;return a+' ';});
 /* 半角标点转全角：逐字判断语境，前一输出字为中文/全角标点，或后一非空格字为中文 */
 const chars=[...s];const out=[];
 for(let i=0;i<chars.length;i++){
  const ch=chars[i];
  if(FULL[ch]){
   let prev='';for(let j=out.length-1;j>=0;j--){if(out[j]!==' '){prev=out[j];break;}}
   let next='';for(let j=i+1;j<chars.length;j++){if(chars[j]!==' '){next=chars[j];break;}}
   const digitBoth=/[0-9]/.test(prev)&&/[0-9]/.test(next);
   const prevCN=isCJK(prev)||'，。！？；：、）】》」』…'.indexOf(prev)>=0;
   const nextCN=isCJK(next);
   const convert=!digitBoth&&(prevCN||(nextCN&&(ch===','||ch===';'||ch===':')));
   if(convert){out.push(FULL[ch]);half++;continue;}
  }
  out.push(ch);
 }
 s=out.join('');
 /* 转换后清理全角标点前残留空格（如「你好 ，世界」） */
 s=s.replace(/ +(?=[，。！？；：、])/g,()=>{space++;return '';});
 s=s.replace(new RegExp('([，。！？；：、]) +(?=['+CJK+'])','g'),(m,a)=>{space++;return a;});
 /* 重复标点：同一全角标点连续出现折叠为一个，多出的计入 repeat（？！混排保留） */
 s=s.replace(/([，。！？；：、])\1+/g,(m,a)=>{repeat+=m.length-1;return a;});
 return {fixed:s,half,repeat,space,total:half+repeat+space};
}

/* R2 文献引用生成：GB/T 7714 / APA / MLA 三种格式（简化版，作者按输入原样） */
function rxCiteMake(author,title,year,source,type){
 author=String(author||'').trim();title=String(title||'').trim();
 year=String(year||'').trim();source=String(source||'').trim();
 const mark=type==='book'?'[M]':type==='web'?'[EB/OL]':'[J]';
 const srcGB=source?(type==='journal'?'. '+source+', '+year:'. '+source+', '+year):', '+year;
 const gbt=author+'. '+title+mark+srcGB+'.';
 const apa=author+'. ('+year+'). '+title+'.'+(source?' '+source+'.':'');
 const mlaTitle=type==='book'?title+'.':'"'+title+'."';
 const mla=author+'. '+mlaTitle+(source?' '+source+',':'')+' '+year+'.';
 return {gbt,apa,mla};
}

/* R3 时间戳与时区换算：秒/毫秒自动识别，Intl 按 IANA 时区格式化，相对时间差 */
function rxParseTimestamp(raw){
 const t=String(raw||'').trim();
 if(!/^-?\d+(\.\d+)?$/.test(t))return null;
 const n=Number(t);
 if(!isFinite(n))return null;
 const unit=Math.abs(n)<1e11?'秒':'毫秒';
 const ms=unit==='秒'?Math.round(n*1000):Math.round(n);
 const d=new Date(ms);
 if(isNaN(d.getTime()))return null;
 return {ms,unit,date:d};
}
function rxFmtZone(date,timeZone){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date);
 const get=k=>{const f=parts.find(x=>x.type===k);return f?f.value:'';};
 return get('year')+'-'+get('month')+'-'+get('day')+' '+get('hour')+':'+get('minute')+':'+get('second');
}
function rxRelTime(ms,nowMs){
 const diff=ms-nowMs;const abs=Math.abs(diff);
 if(abs<1000)return '就在现在';
 const suffix=diff<0?'前':'后';
 const units=[[31536000000,'年'],[2592000000,'个月'],[86400000,'天'],[3600000,'小时'],[60000,'分钟'],[1000,'秒']];
 for(const [size,label] of units){
  if(abs>=size)return Math.round(abs/size)+' '+label+suffix;
 }
 return '不到 1 秒'+suffix;
}
function rxTimeLines(ms,nowMs){
 const d=new Date(ms);
 const zones=[['UTC','UTC'],['北京时间','Asia/Shanghai'],['纽约','America/New_York'],['伦敦','Europe/London'],['东京','Asia/Tokyo']];
 const lines=zones.map(([label,tz])=>label+'：'+rxFmtZone(d,tz));
 lines.push('Unix 时间戳：'+Math.floor(ms/1000)+' 秒 / '+ms+' 毫秒');
 lines.push('相对现在：'+rxRelTime(ms,nowMs));
 return lines;
}

/* R4 颜色对比度 WCAG：相对亮度与对比度比值，AA/AAA 正文与大字判定 */
function rxParseHex(raw){
 let t=String(raw||'').trim().replace(/^#/,'');
 if(/^[0-9a-fA-F]{3}$/.test(t))t=t.split('').map(c=>c+c).join('');
 if(!/^[0-9a-fA-F]{6}$/.test(t))return null;
 const n=parseInt(t,16);
 return {r:(n>>16)&255,g:(n>>8)&255,b:n&255,hex:'#'+t.toLowerCase()};
}
function rxLuminance(c){
 const f=v=>{const x=v/255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4);};
 return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);
}
function rxContrast(fg,bg){
 const l1=rxLuminance(fg),l2=rxLuminance(bg);
 const ratio=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
 return {ratio,fgLum:l1,bgLum:l2,
  aaNormal:ratio>=4.5,aaLarge:ratio>=3,aaaNormal:ratio>=7,aaaLarge:ratio>=4.5};
}

/* R5 图片裁剪比例计算：最大内接、居中裁剪框 */
function rxCrop(w,h,rw,rh){
 w=Math.floor(w);h=Math.floor(h);
 if(!(w>0&&h>0&&rw>0&&rh>0)||!isFinite(w+h+rw+rh))return null;
 const r=rw/rh;let cw,ch;
 if(w/h>r){ch=h;cw=Math.floor(h*r);}else{cw=w;ch=Math.floor(w/r);}
 cw=Math.max(1,cw);ch=Math.max(1,ch);
 const x=Math.floor((w-cw)/2),y=Math.floor((h-ch)/2);
 const pixels=cw*ch,keep=pixels/(w*h)*100;
 return {cw,ch,x,y,pixels,keep};
}

if(typeof module!=='undefined'&&module.exports){
 module.exports={rxPunctFix,rxCiteMake,rxParseTimestamp,rxFmtZone,rxRelTime,rxTimeLines,rxParseHex,rxLuminance,rxContrast,rxCrop};
}

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#rx-panel')){
/* R1 接线 */
let rxPunctResult='';
try{$('#rx-punct-input').value=store.get('ml2_rx_punct_'+p.id,'');}catch(e){}
$('#rx-punct-run').onclick=()=>{
 const st=$('#rx-punct-status'),out=$('#rx-punct-out'),counts=$('#rx-punct-counts');
 const text=$('#rx-punct-input').value;
 if(!text.trim()){st.textContent='还没有填文本：先粘贴一段中文，再点「校对标点」。';return;}
 const r=rxPunctFix(text);
 rxPunctResult=r.fixed;out.value=r.fixed;
 counts.textContent='共发现 '+r.total+' 处问题：半角标点混排 '+r.half+' 处、重复标点 '+r.repeat+' 处、多余空格 '+r.space+' 处。'
  +(r.total===0?'这段文本标点已经规范，无需修正。':'修正版在下方，可复制或下载。');
 $('#rx-punct-copy').disabled=false;$('#rx-punct-export').disabled=false;
 try{store.set('ml2_rx_punct_'+p.id,text);}catch(e){}
 st.textContent='校对完成：共 '+r.total+' 处问题已修正，输入已按本作保存在本机。';
 toast('标点校对完成');};
$('#rx-punct-copy').onclick=()=>{
 if(!rxPunctResult){$('#rx-punct-status').textContent='还没有可复制的修正版：先点「校对标点」。';return;}
 copyText(rxPunctResult);};
$('#rx-punct-export').onclick=()=>{
 if(!rxPunctResult){$('#rx-punct-status').textContent='还没有可下载的修正版：先点「校对标点」。';return;}
 rxDownload('minilab-'+p.id+'-punct.txt',rxPunctResult);
 toast('修正版已下载');};
/* R2 接线 */
let rxCiteResult='';
try{
 const saved=store.get('ml2_rx_cite_'+p.id,null);
 if(saved){$('#rx-cite-author').value=saved.author||'';$('#rx-cite-title').value=saved.title||'';
  $('#rx-cite-year').value=saved.year||'';$('#rx-cite-source').value=saved.source||'';
  if(saved.type)$('#rx-cite-type').value=saved.type;}
}catch(e){}
$('#rx-cite-run').onclick=()=>{
 const st=$('#rx-cite-status'),out=$('#rx-cite-out');
 const author=$('#rx-cite-author').value.trim(),title=$('#rx-cite-title').value.trim();
 const year=$('#rx-cite-year').value.trim(),source=$('#rx-cite-source').value.trim();
 const type=$('#rx-cite-type').value;
 if(!author||!title){st.textContent='作者和标题都要填（如作者「张三」、标题「液态玻璃界面的可用性研究」），再点「生成引用」。';return;}
 if(!/^\d{4}$/.test(year)){st.textContent='年份要填四位数字（如 2024），改好后重新生成。';return;}
 const r=rxCiteMake(author,title,year,source,type);
 rxCiteResult='GB/T 7714：'+r.gbt+'\nAPA：'+r.apa+'\nMLA：'+r.mla;
 out.textContent=rxCiteResult;
 $('#rx-cite-copy').disabled=false;
 try{store.set('ml2_rx_cite_'+p.id,{author,title,year,source,type});}catch(e){}
 st.textContent='已生成三种格式'+(source?'':'（未填来源，引用中已省略来源一段）')+'。输入已按本作保存在本机，正式投稿前请补卷、期、页码。';
 toast('引用已生成');};
$('#rx-cite-copy').onclick=()=>{
 if(!rxCiteResult){$('#rx-cite-status').textContent='还没有可复制的引用：先点「生成引用」。';return;}
 copyText(rxCiteResult);};
/* R3 接线 */
let rxTimeResult='';
function rxTimeShow(ms,how){
 const lines=rxTimeLines(ms,Date.now());
 rxTimeResult=lines.join('\n');
 $('#rx-time-out').textContent=rxTimeResult;
 $('#rx-time-copy').disabled=false;
 $('#rx-time-status').textContent='换算完成（'+how+'）。北京时间为 '+rxFmtZone(new Date(ms),'Asia/Shanghai')+'。';
 toast('时区换算完成');}
$('#rx-time-run').onclick=()=>{
 const st=$('#rx-time-status');
 const raw=$('#rx-time-input').value;
 if(!raw.trim()){st.textContent='还没有填时间戳：填如 1700000000（秒）或 1700000000000（毫秒），再点「按时间戳换算」。';return;}
 const parsed=rxParseTimestamp(raw);
 if(!parsed){st.textContent='❌ 时间戳不合法：只能填数字（如 1700000000），不要带字母、空格或日期分隔符。';return;}
 rxTimeShow(parsed.ms,'输入按'+parsed.unit+'识别');};
$('#rx-time-now').onclick=()=>{
 const now=Date.now();
 $('#rx-time-input').value=String(Math.floor(now/1000));
 rxTimeShow(now,'当前时刻');};
$('#rx-time-local-run').onclick=()=>{
 const st=$('#rx-time-status');
 const v=$('#rx-time-local').value;
 if(!v){st.textContent='还没有选本地日期时间：先在上方选择日期时间，再点「按本地时间换算」。';return;}
 const d=new Date(v);
 if(isNaN(d.getTime())){st.textContent='❌ 本地日期时间不合法：重新选择一个有效日期时间。';return;}
 rxTimeShow(d.getTime(),'按设备本地时区解读');};
$('#rx-time-copy').onclick=()=>{
 if(!rxTimeResult){$('#rx-time-status').textContent='还没有可复制的结果：先完成一次换算。';return;}
 copyText(rxTimeResult);};
/* R4 接线 */
let rxContrastResult='';
function rxContrastPaint(fg,bg){
 const pv=$('#rx-contrast-preview');
 pv.style.background=bg.hex;pv.style.color=fg.hex;}
function rxContrastSync(fromColor){
 const fgC=$('#rx-contrast-fg-color'),fgH=$('#rx-contrast-fg-hex');
 const bgC=$('#rx-contrast-bg-color'),bgH=$('#rx-contrast-bg-hex');
 if(fromColor){fgH.value=fgC.value;bgH.value=bgC.value;}
 else{
  const fg=rxParseHex(fgH.value),bg=rxParseHex(bgH.value);
  if(fg)fgC.value=fg.hex;if(bg)bgC.value=bg.hex;
 }
 const fg=rxParseHex(fgH.value),bg=rxParseHex(bgH.value);
 if(fg&&bg)rxContrastPaint(fg,bg);}
try{
 const saved=store.get('ml2_rx_contrast_'+p.id,null);
 if(saved&&rxParseHex(saved.fg)&&rxParseHex(saved.bg)){
  $('#rx-contrast-fg-hex').value=saved.fg;$('#rx-contrast-bg-hex').value=saved.bg;
  rxContrastSync(false);}
}catch(e){}
$('#rx-contrast-fg-color').oninput=()=>rxContrastSync(true);
$('#rx-contrast-bg-color').oninput=()=>rxContrastSync(true);
$('#rx-contrast-fg-hex').oninput=()=>rxContrastSync(false);
$('#rx-contrast-bg-hex').oninput=()=>rxContrastSync(false);
$('#rx-contrast-swap').onclick=()=>{
 const fgH=$('#rx-contrast-fg-hex'),bgH=$('#rx-contrast-bg-hex');
 const tmp=fgH.value;fgH.value=bgH.value;bgH.value=tmp;
 rxContrastSync(false);
 $('#rx-contrast-status').textContent='已交换前景色与背景色，点「计算对比度」查看结果。';};
$('#rx-contrast-run').onclick=()=>{
 const st=$('#rx-contrast-status'),out=$('#rx-contrast-out');
 const fg=rxParseHex($('#rx-contrast-fg-hex').value);
 const bg=rxParseHex($('#rx-contrast-bg-hex').value);
 if(!fg||!bg){st.textContent='❌ 颜色值不合法：填十六进制如 #000000 或 #fff，或用取色器选择。';return;}
 rxContrastSync(false);rxContrastPaint(fg,bg);
 const r=rxContrast(fg,bg);
 const yn=b=>b?'✅ 达标':'❌ 不达标';
 rxContrastResult='前景 '+fg.hex+'（相对亮度 '+r.fgLum.toFixed(4)+'）/ 背景 '+bg.hex+'（相对亮度 '+r.bgLum.toFixed(4)+'）\n'
  +'对比度比值：'+r.ratio.toFixed(2)+':1\n'
  +'AA 正文（≥4.5:1）：'+yn(r.aaNormal)+'　AA 大字（≥3:1）：'+yn(r.aaLarge)+'\n'
  +'AAA 正文（≥7:1）：'+yn(r.aaaNormal)+'　AAA 大字（≥4.5:1）：'+yn(r.aaaLarge);
 out.textContent=rxContrastResult;
 $('#rx-contrast-copy').disabled=false;
 try{store.set('ml2_rx_contrast_'+p.id,{fg:fg.hex,bg:bg.hex});}catch(e){}
 st.textContent='计算完成：对比度 '+r.ratio.toFixed(2)+':1，正文 AA '+(r.aaNormal?'达标':'不达标')+'。颜色已按本作保存在本机。';
 toast('对比度计算完成');};
$('#rx-contrast-copy').onclick=()=>{
 if(!rxContrastResult){$('#rx-contrast-status').textContent='还没有可复制的结果：先点「计算对比度」。';return;}
 copyText(rxContrastResult);};
/* R5 接线 */
let rxCropResult='';
try{
 const saved=store.get('ml2_rx_crop_'+p.id,null);
 if(saved){if(saved.w)$('#rx-crop-w').value=saved.w;if(saved.h)$('#rx-crop-h').value=saved.h;
  if(saved.ratio)$('#rx-crop-ratio').value=saved.ratio;
  if(saved.rw)$('#rx-crop-rw').value=saved.rw;if(saved.rh)$('#rx-crop-rh').value=saved.rh;}
}catch(e){}
$('#rx-crop-run').onclick=()=>{
 const st=$('#rx-crop-status'),out=$('#rx-crop-out');
 const w=Number($('#rx-crop-w').value),h=Number($('#rx-crop-h').value);
 const ratioSel=$('#rx-crop-ratio').value;
 let rw,rh,ratioLabel;
 if(ratioSel==='custom'){
  rw=Number($('#rx-crop-rw').value);rh=Number($('#rx-crop-rh').value);
  ratioLabel=rw+':'+rh;
 }else{
  const seg=ratioSel.split(':');rw=Number(seg[0]);rh=Number(seg[1]);ratioLabel=ratioSel;
 }
 if(!($('#rx-crop-w').value&&$('#rx-crop-h').value)||!(w>0&&h>0)){
  st.textContent='原图宽高要填正数像素（如 1920 和 1080），再点「计算裁剪框」。';return;}
 if(!(rw>0&&rh>0)||!isFinite(rw+rh)){
  st.textContent='自定义比例要填正数（如宽比 21、高比 9），改好后重新计算。';return;}
 const r=rxCrop(w,h,rw,rh);
 if(!r){st.textContent='❌ 无法计算：检查原图宽高与比例都是正数。';return;}
 rxCropResult='原图 '+Math.floor(w)+'×'+Math.floor(h)+' → 目标比例 '+ratioLabel+'（最大内接、居中裁剪）\n'
  +'裁剪框尺寸：'+r.cw+'×'+r.ch+' 像素\n'
  +'居中偏移：x = '+r.x+' 像素，y = '+r.y+' 像素（左上角起点）\n'
  +'裁后像素量：'+r.pixels.toLocaleString('en-US')+' 像素，保留原图 '+r.keep.toFixed(1)+'%';
 out.textContent=rxCropResult;
 $('#rx-crop-copy').disabled=false;
 try{store.set('ml2_rx_crop_'+p.id,{w:$('#rx-crop-w').value,h:$('#rx-crop-h').value,ratio:ratioSel,rw:$('#rx-crop-rw').value,rh:$('#rx-crop-rh').value});}catch(e){}
 st.textContent='计算完成：裁剪框 '+r.cw+'×'+r.ch+'，偏移 x='+r.x+'、y='+r.y+'。输入已按本作保存在本机。';
 toast('裁剪框计算完成');};
$('#rx-crop-copy').onclick=()=>{
 if(!rxCropResult){$('#rx-crop-status').textContent='还没有可复制的结果：先点「计算裁剪框」。';return;}
 copyText(rxCropResult);};
}
/* ===== 地理与校验五项（2026-12-31 22:00轮） ===== */
/* ===== 地理与校验：经纬度转换/球面距离方位角/ISBN·ISSN 校验/密码熵/SHA-256（2026-12-31 22点轮新增） =====
   五项均不依赖 p.params，无参数作品同样可用。密码只在内存计算，不保存不外发；
   坐标/距离/编号输入按本作保存在本机，哈希文本与密码不保存。
   纯函数在前（可被 node 直接 require 做等价校验），DOM 接线在后并做存在性守卫。 */
const sxDownload=(name,text,type)=>{const blob=new Blob([text],{type:type||'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
const sxErr=error=>({ok:false,error});
const sxNum=(v,d)=>Number(v).toFixed(d===undefined?6:d);

/* S1 经纬度格式转换：十进制度 <-> 度分秒 DMS / 度分 DM。
   kind: 'lat'（±90，N/S）、'lon'（±180，E/W）、''（普通角度，±180，带符号）。 */
function sxDecimalToDms(value,kind){
 const v=Number(value);
 if(!isFinite(v))return sxErr('不是有效数字：'+value);
 const limit=kind==='lat'?90:180;
 if(Math.abs(v)>limit)return sxErr((kind==='lat'?'纬度':'角度')+'超出范围：'+v+'（应在 -'+limit+' 到 '+limit+' 之间）');
 const hemi=kind==='lat'?(v<0?'S':'N'):kind==='lon'?(v<0?'W':'E'):'';
 const sign=!kind&&v<0?'-':'';
 /* 先把总秒数四舍五入到 0.01 秒再拆分，避免 59.999 秒进位出错 */
 const totalSec=Math.round(Math.abs(v)*3600*100)/100;
 const deg=Math.floor(totalSec/3600);
 const min=Math.floor((totalSec-deg*3600)/60);
 const sec=totalSec-deg*3600-min*60;
 const totalMin=Math.round(Math.abs(v)*60*10000)/10000;
 const dmDeg=Math.floor(totalMin/60);
 const dmMin=totalMin-dmDeg*60;
 const dms=sign+deg+'°'+String(min).padStart(2,'0')+'′'+sec.toFixed(2).padStart(5,'0')+'″'+hemi;
 const dm=sign+dmDeg+'°'+dmMin.toFixed(4).padStart(7,'0')+'′'+hemi;
 return {ok:true,decimal:v,kind:kind||'',deg,min,sec,hemi,dms,dm};
}
function sxParseDecimalCoords(text){
 const t=String(text||'').trim();
 if(!t)return sxErr('还没有填坐标：填如 39.9042, 116.4074（纬度, 经度），或单个角度如 39.9042。');
 if(/[°′″'"]|[NSEWnsew]/.test(t))return sxErr('这看起来是度分秒写法：请填到下方「度分秒坐标」框，再点「转十进制」。');
 const parts=t.split(/[,，;；\s]+/).filter(Boolean);
 if(parts.length<1||parts.length>2)return sxErr('只能填 1 个角度或 2 个坐标（纬度, 经度），现在填了 '+parts.length+' 个。');
 const items=[];
 for(let i=0;i<parts.length;i++){
  if(!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(parts[i]))return sxErr('第 '+(i+1)+' 个值不是数字：「'+parts[i]+'」，应填如 39.9042。');
  const kind=parts.length===2?(i===0?'lat':'lon'):'';
  const r=sxDecimalToDms(Number(parts[i]),kind);
  if(!r.ok)return r;
  items.push(r);
 }
 return {ok:true,items};
}
function sxParseDmsCoords(text){
 const t=String(text||'').trim();
 if(!t)return sxErr('还没有填度分秒：填如 39°54′15.12″N; 116°24′26.64″E，或单个 39°54′15.12″。');
 const re=/([+-]?\d+(?:\.\d+)?)\s*[°度]\s*(?:(\d+(?:\.\d+)?)\s*[′'’分]\s*)?(?:(\d+(?:\.\d+)?)\s*[″"”秒]\s*)?([NSEWnsew])?/g;
 const matches=[...t.matchAll(re)];
 if(!matches.length||matches.length>2)return sxErr('没认出度分秒格式：应如 39°54′15.12″N，两组之间用分号分隔。');
 const residual=t.replace(re,'').replace(/[,，;；\s]/g,'');
 if(residual)return sxErr('有无法识别的内容：「'+residual+'」，请按 39°54′15.12″N 的格式填写。');
 const items=[];
 for(let i=0;i<matches.length;i++){
  const m=matches[i];
  const deg=Number(m[1]),min=m[2]===undefined?0:Number(m[2]),sec=m[3]===undefined?0:Number(m[3]);
  const hemi=(m[4]||'').toUpperCase();
  if(min>=60)return sxErr('第 '+(i+1)+' 组分钟数 '+min+' 不合法：分钟应小于 60。');
  if(sec>=60)return sxErr('第 '+(i+1)+' 组秒数 '+sec+' 不合法：秒应小于 60。');
  if(m[3]!==undefined&&m[2]!==undefined&&m[2].indexOf('.')>=0)return sxErr('第 '+(i+1)+' 组分钟带小数时不应再填秒，请二选一。');
  if(deg<0&&(hemi==='N'||hemi==='E'))return sxErr('第 '+(i+1)+' 组符号与方位字母矛盾：负数不应再标 '+hemi+'。');
  const kind=hemi==='N'||hemi==='S'?'lat':hemi==='E'||hemi==='W'?'lon':(matches.length===2?(i===0?'lat':'lon'):'');
  let decimal=Math.abs(deg)+min/60+sec/3600;
  if(deg<0||hemi==='S'||hemi==='W')decimal=-decimal;
  const r=sxDecimalToDms(decimal,kind);
  if(!r.ok)return r;
  items.push(r);
 }
 return {ok:true,items};
}

/* S2 球面距离与方位角：haversine（R=6371 km）+ 初始/反方位角（正北顺时针）。 */
function sxCompass(deg){
 const names=['北','北北东','东北','东北东','东','东南东','东南','南南东','南','南南西','西南','西南西','西','西北西','西北','北北西'];
 return names[Math.round(((deg%360)+360)%360/22.5)%16];
}
function sxBearing(lat1,lon1,lat2,lon2){
 const p1=lat1*Math.PI/180,p2=lat2*Math.PI/180,dl=(lon2-lon1)*Math.PI/180;
 const y=Math.sin(dl)*Math.cos(p2);
 const x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);
 return (Math.atan2(y,x)*180/Math.PI+360)%360;
}
function sxHaversine(lat1,lon1,lat2,lon2){
 const vals=[lat1,lon1,lat2,lon2].map(Number);
 if(vals.some(v=>!isFinite(v)))return sxErr('四个坐标都要填数字：纬度如 39.9042、经度如 116.4074。');
 const [a,b,c,d]=vals;
 if(Math.abs(a)>90||Math.abs(c)>90)return sxErr('纬度超出范围：应在 -90 到 90 之间（南纬填负数）。');
 if(Math.abs(b)>180||Math.abs(d)>180)return sxErr('经度超出范围：应在 -180 到 180 之间（西经填负数）。');
 const p1=a*Math.PI/180,p2=c*Math.PI/180;
 const dp=(c-a)*Math.PI/180,dl=(d-b)*Math.PI/180;
 const h=Math.sin(dp/2)*Math.sin(dp/2)+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)*Math.sin(dl/2);
 const central=2*Math.asin(Math.min(1,Math.sqrt(Math.max(0,h))));
 const distanceKm=6371*central;
 const same=distanceKm<1e-9;
 return {ok:true,distanceKm,centralDeg:central*180/Math.PI,
  bearing:same?null:sxBearing(a,b,c,d),
  backBearing:same?null:sxBearing(c,d,a,b)};
}

/* S3 ISBN/ISSN 校验：完整号码验校验位，只填前段（少最后一位）则算校验位。
   ISBN-13 权重 1/3 交替模 10；ISBN-10 权重 10..2、ISSN 权重 8..2，模 11，10 记 X。 */
function sxCheckDigit(body,kind){
 let sum=0;
 if(kind==='isbn13'){
  for(let i=0;i<body.length;i++)sum+=Number(body[i])*(i%2===0?1:3);
  return String((10-sum%10)%10);
 }
 const start=kind==='isbn10'?10:8;
 for(let i=0;i<body.length;i++)sum+=Number(body[i])*(start-i);
 const v=(11-sum%11)%11;
 return v===10?'X':String(v);
}
function sxCheckCode(input,type){
 const raw=String(input||'').trim().toUpperCase().replace(/[\s-]/g,'');
 if(!raw)return sxErr('还没有填号码：填如 978-7-121-38234-5 或 0378-5955。');
 let kind=type&&type!=='auto'?type:'';
 if(!kind){
  if(raw.length===13||raw.length===12)kind='isbn13';
  else if(raw.length===10||raw.length===9)kind='isbn10';
  else if(raw.length===8||raw.length===7)kind='issn';
  else return sxErr('长度不对：去掉连字符后是 '+raw.length+' 位。ISBN-13 应为 13 位（或前 12 位算校验位），ISBN-10 应为 10 位（或前 9 位），ISSN 应为 8 位（或前 7 位）。');
 }
 const fullLen=kind==='isbn13'?13:kind==='isbn10'?10:8;
 const label=kind==='isbn13'?'ISBN-13':kind==='isbn10'?'ISBN-10':'ISSN';
 if(raw.length!==fullLen&&raw.length!==fullLen-1)
  return sxErr(label+' 长度不对：去掉连字符后是 '+raw.length+' 位，应为 '+fullLen+' 位完整号码，或 '+(fullLen-1)+' 位前段算校验位。');
 const isPrefix=raw.length===fullLen-1;
 const body=isPrefix?raw:raw.slice(0,-1);
 const actual=isPrefix?null:raw[raw.length-1];
 if(!/^\d+$/.test(body))return sxErr(label+' 前段只能是数字（X 只能出现在最后一位校验位），请检查输入。');
 if(actual!==null&&!/^\d$/.test(actual)&&!(actual==='X'&&kind!=='isbn13'))
  return sxErr(label+' 最后一位校验位不合法：「'+actual+'」'+(kind==='isbn13'?'，ISBN-13 校验位只能是 0-9。':'，只能是 0-9 或 X。'));
 const expected=sxCheckDigit(body,kind);
 const complete=body+expected;
 const formatted=kind==='issn'?complete.slice(0,4)+'-'+complete.slice(4):complete;
 const warning=kind==='isbn13'&&!/^97[89]/.test(body)?'注意：ISBN-13 通常以 978 或 979 开头，这个号码不是，请确认没抄错。':'';
 return {ok:true,kind,label,isPrefix,body,actual,expected,complete,formatted,warning,
  status:isPrefix?'prefix':(actual===expected?'valid':'invalid')};
}

/* S4 密码熵估算：熵 = 长度 × log2(字符集大小)。字符集按出现的字符类累加：
   小写 26 / 大写 26 / 数字 10 / ASCII 标点 32 / 空格 1 / 其他字符按 100 估。
   破解时间按 1e10 次/秒、平均尝试半个搜索空间估算。仅本地计算，不保存。 */
function sxFormatDuration(entropyBits){
 /* 用对数算，避免大熵时 2^entropy 溢出 */
 const log10Sec=(entropyBits-1)*Math.log10(2)-10;
 if(log10Sec<0)return '不到 1 秒';
 const sec=Math.pow(10,log10Sec);
 const units=[[31557600,'年'],[86400,'天'],[3600,'小时'],[60,'分钟'],[1,'秒']];
 if(sec<31557600*1e6){
  for(const [size,name] of units){
   if(sec>=size){
    const v=sec/size;
    return '约 '+(v>=100?Math.round(v).toLocaleString('en-US'):v.toFixed(1))+' '+name;
   }
  }
 }
 const log10Years=log10Sec-Math.log10(31557600);
 const exp=Math.floor(log10Years),mantissa=Math.pow(10,log10Years-exp);
 return '约 '+mantissa.toFixed(2)+'×10^'+exp+' 年';
}
function sxPasswordEntropy(pw){
 const s=String(pw===undefined||pw===null?'':pw);
 const chars=[...s];
 if(!chars.length)return sxErr('还没有输入密码：先填一个密码（可先用假密码试），再点「估算熵」。');
 const classes={lower:0,upper:0,digit:0,symbol:0,space:0,other:0};
 for(const ch of chars){
  if(/[a-z]/.test(ch))classes.lower++;
  else if(/[A-Z]/.test(ch))classes.upper++;
  else if(/[0-9]/.test(ch))classes.digit++;
  else if(ch===' ')classes.space++;
  else if(/[!-/:-@\[-`{-~]/.test(ch))classes.symbol++;
  else classes.other++;
 }
 let pool=0;
 if(classes.lower)pool+=26;
 if(classes.upper)pool+=26;
 if(classes.digit)pool+=10;
 if(classes.symbol)pool+=32;
 if(classes.space)pool+=1;
 if(classes.other)pool+=100;
 const entropy=chars.length*Math.log2(pool);
 const warnings=[];
 const lower=s.toLowerCase();
 if(/^\d+$/.test(s))warnings.push('纯数字：字符集只有 10，极易被逐个尝试。');
 const classCount=Object.values(classes).filter(n=>n>0).length;
 if(classCount===1&&!/^\d+$/.test(s))warnings.push('只用了一种字符类，混入大小写、数字或符号能显著提高熵。');
 if(/(.)\1{2,}/u.test(s))warnings.push('有同一字符连续重复 3 次以上，重复不增加实际强度。');
 let seq=false;
 for(let i=0;i+3<lower.length;i++){
  const d1=lower.charCodeAt(i+1)-lower.charCodeAt(i);
  const d2=lower.charCodeAt(i+2)-lower.charCodeAt(i+1);
  const d3=lower.charCodeAt(i+3)-lower.charCodeAt(i+2);
  if(/^[a-z0-9]{4}$/.test(lower.slice(i,i+4))&&d1===d2&&d2===d3&&(d1===1||d1===-1))seq=true;
 }
 if(seq)warnings.push('含连续递增/递减序列（如 abcd、4321），是破解字典的优先尝试对象。');
 const rows=['qwertyuiop','asdfghjkl','zxcvbnm','1234567890'];
 let kb=false;
 for(const row of rows){
  const rev=[...row].reverse().join('');
  for(let i=0;i+4<=row.length;i++){
   if(lower.indexOf(row.slice(i,i+4))>=0||lower.indexOf(rev.slice(i,i+4))>=0)kb=true;
  }
 }
 if(kb&&!seq)warnings.push('含键盘相邻序列（如 qwer、asdf），是破解字典的优先尝试对象。');
 const common=['password','admin','letmein','iloveyou','123456','qwerty','abc123','111111','000000','woaini','5201314'];
 if(common.some(w=>lower.indexOf(w)>=0))warnings.push('含常见弱口令片段（如 password、123456），实际强度远低于熵的估算。');
 if(/(19|20)\d{2}/.test(s))warnings.push('含疑似年份的四位数字，生日/年份类信息容易被针对性猜测。');
 if(chars.length<8)warnings.push('长度不足 8 位，加长比换复杂符号更有效。');
 const strength=entropy<28?'极弱':entropy<36?'弱':entropy<60?'中等':entropy<80?'强':'极强';
 return {ok:true,length:chars.length,pool,entropy,classes,classCount,warnings,strength,
  crackText:sxFormatDuration(entropy)};
}

/* S5 SHA-256：纯 JS 实现（FIPS 180-4），保证 file:// 等非安全上下文也可用；
   DOM 层优先 crypto.subtle，不可用或失败时回退到这里，结果一致。 */
function sxUtf8Bytes(str){
 const bytes=[];
 for(const ch of String(str)){
  let cp=ch.codePointAt(0);
  if(cp<0x80)bytes.push(cp);
  else if(cp<0x800)bytes.push(0xc0|(cp>>6),0x80|(cp&0x3f));
  else if(cp<0x10000)bytes.push(0xe0|(cp>>12),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
  else bytes.push(0xf0|(cp>>18),0x80|((cp>>12)&0x3f),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
 }
 return bytes;
}
function sxSha256Bytes(input){
 const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
 let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
 const rotr=(x,n)=>((x>>>n)|(x<<(32-n)))>>>0;
 const bytes=input.slice();
 const bitLen=input.length*8;
 bytes.push(0x80);
 while(bytes.length%64!==56)bytes.push(0);
 const hi=Math.floor(bitLen/4294967296),lo=bitLen>>>0;
 bytes.push((hi>>>24)&255,(hi>>>16)&255,(hi>>>8)&255,hi&255,(lo>>>24)&255,(lo>>>16)&255,(lo>>>8)&255,lo&255);
 const w=new Array(64);
 for(let block=0;block<bytes.length;block+=64){
  for(let i=0;i<16;i++){
   const j=block+i*4;
   w[i]=((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0;
  }
  for(let i=16;i<64;i++){
   const s0=(rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3))>>>0;
   const s1=(rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10))>>>0;
   w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;
  }
  let [a,b,c,d,e,f,g,h]=H;
  for(let i=0;i<64;i++){
   const S1=(rotr(e,6)^rotr(e,11)^rotr(e,25))>>>0;
   const ch=((e&f)^(~e&g))>>>0;
   const t1=(h+S1+ch+K[i]+w[i])>>>0;
   const S0=(rotr(a,2)^rotr(a,13)^rotr(a,22))>>>0;
   const maj=((a&b)^(a&c)^(b&c))>>>0;
   const t2=(S0+maj)>>>0;
   h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
  }
  H=[(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
 }
 const out=[];
 for(const x of H)out.push((x>>>24)&255,(x>>>16)&255,(x>>>8)&255,x&255);
 return out;
}
function sxBytesToHex(bytes){return bytes.map(b=>b.toString(16).padStart(2,'0')).join('');}
function sxBytesToBase64(bytes){
 const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
 let out='';
 for(let i=0;i<bytes.length;i+=3){
  const b0=bytes[i],b1=bytes[i+1],b2=bytes[i+2];
  out+=ABC[b0>>2]+ABC[((b0&3)<<4)|((b1||0)>>4)];
  out+=b1===undefined?'=':ABC[((b1&15)<<2)|((b2||0)>>6)];
  out+=b2===undefined?'=':ABC[b2&63];
 }
 return out;
}
function sxSha256Text(text){
 const bytes=sxUtf8Bytes(text===undefined||text===null?'':text);
 const digest=sxSha256Bytes(bytes);
 return {ok:true,byteLength:bytes.length,hex:sxBytesToHex(digest),base64:sxBytesToBase64(digest)};
}
function sxHashCompare(hex,base64,expected){
 const exp=String(expected||'').replace(/\s/g,'');
 if(!exp)return {provided:false};
 if(/^[0-9a-fA-F]{64}$/.test(exp))return {provided:true,format:'十六进制',match:exp.toLowerCase()===hex};
 if(/^[A-Za-z0-9+/]{43}=$/.test(exp))return {provided:true,format:'Base64',match:exp===base64};
 return {provided:true,format:'无法识别',match:false,invalid:true};
}

if(typeof module!=='undefined'&&module.exports){
 module.exports={sxDecimalToDms,sxParseDecimalCoords,sxParseDmsCoords,sxCompass,sxBearing,sxHaversine,sxCheckDigit,sxCheckCode,sxFormatDuration,sxPasswordEntropy,sxUtf8Bytes,sxSha256Bytes,sxBytesToHex,sxBytesToBase64,sxSha256Text,sxHashCompare};
}

if(typeof document!=='undefined'&&typeof $!=='undefined'&&$('#sx-panel')){
/* S1 接线 */
let sxCoordResult='';
try{
 const saved=store.get('ml2_sx_coord_'+p.id,null);
 if(saved){$('#sx-coord-dec').value=saved.dec||'';$('#sx-coord-dms').value=saved.dms||'';}
}catch(e){}
function sxCoordShow(r,how){
 const names=r.items.length===2?['纬度','经度']:['角度'];
 sxCoordResult=r.items.map((it,i)=>names[i]+'：'+sxNum(it.decimal,6)+'° = '+it.dms+'（DMS）= '+it.dm+'（DM）').join('\n');
 $('#sx-coord-out').textContent=sxCoordResult;
 $('#sx-coord-copy').disabled=false;
 try{store.set('ml2_sx_coord_'+p.id,{dec:$('#sx-coord-dec').value,dms:$('#sx-coord-dms').value});}catch(e){}
 $('#sx-coord-status').textContent='转换完成（'+how+'）：'+sxCoordResult.split('\n')[0]+'。输入已按本作保存在本机。';
 toast('坐标转换完成');}
$('#sx-coord-dec-run').onclick=()=>{
 const r=sxParseDecimalCoords($('#sx-coord-dec').value);
 if(!r.ok){$('#sx-coord-status').textContent='❌ '+r.error;return;}
 sxCoordShow(r,'十进制转 DMS / DM');};
$('#sx-coord-dms-run').onclick=()=>{
 const r=sxParseDmsCoords($('#sx-coord-dms').value);
 if(!r.ok){$('#sx-coord-status').textContent='❌ '+r.error;return;}
 sxCoordShow(r,'DMS 转十进制');};
$('#sx-coord-copy').onclick=()=>{
 if(!sxCoordResult){$('#sx-coord-status').textContent='还没有可复制的结果：先完成一次转换。';return;}
 copyText(sxCoordResult);};
/* S2 接线 */
let sxDistResult='';
try{
 const saved=store.get('ml2_sx_dist_'+p.id,null);
 if(saved){$('#sx-dist-lat1').value=saved.lat1;$('#sx-dist-lon1').value=saved.lon1;
  $('#sx-dist-lat2').value=saved.lat2;$('#sx-dist-lon2').value=saved.lon2;}
}catch(e){}
$('#sx-dist-swap').onclick=()=>{
 const la1=$('#sx-dist-lat1'),lo1=$('#sx-dist-lon1'),la2=$('#sx-dist-lat2'),lo2=$('#sx-dist-lon2');
 const t1=la1.value,t2=lo1.value;la1.value=la2.value;lo1.value=lo2.value;la2.value=t1;lo2.value=t2;
 $('#sx-dist-status').textContent='已交换起点与终点，点「计算距离与方位角」查看反向结果。';};
$('#sx-dist-run').onclick=()=>{
 const st=$('#sx-dist-status'),out=$('#sx-dist-out');
 const lat1=$('#sx-dist-lat1').value,lon1=$('#sx-dist-lon1').value;
 const lat2=$('#sx-dist-lat2').value,lon2=$('#sx-dist-lon2').value;
 if(!lat1||!lon1||!lat2||!lon2){st.textContent='四个坐标都要填：默认北京（39.9042, 116.4074）到上海（31.2304, 121.4737）。';return;}
 const r=sxHaversine(lat1,lon1,lat2,lon2);
 if(!r.ok){st.textContent='❌ '+r.error;return;}
 const fmtB=b=>b===null?'—（同一点无方向）':b.toFixed(1)+'°（'+sxCompass(b)+'）';
 sxDistResult='起点 ('+lat1+', '+lon1+') → 终点 ('+lat2+', '+lon2+')\n'
  +'大圆距离：'+r.distanceKm.toFixed(1)+' km（球面 R=6371 km，圆心角 '+r.centralDeg.toFixed(3)+'°）\n'
  +'初始方位角：'+fmtB(r.bearing)+'（正北顺时针）\n'
  +'反方位角：'+fmtB(r.backBearing)+'（到达后回望起点的方向）';
 out.textContent=sxDistResult;
 $('#sx-dist-copy').disabled=false;
 try{store.set('ml2_sx_dist_'+p.id,{lat1,lon1,lat2,lon2});}catch(e){}
 st.textContent='计算完成：距离 '+r.distanceKm.toFixed(1)+' km，初始方位角 '+(r.bearing===null?'无（同一点）':r.bearing.toFixed(1)+'°')+'。坐标已按本作保存在本机。';
 toast('距离计算完成');};
$('#sx-dist-copy').onclick=()=>{
 if(!sxDistResult){$('#sx-dist-status').textContent='还没有可复制的结果：先点「计算距离与方位角」。';return;}
 copyText(sxDistResult);};
/* S3 接线 */
let sxIsbnResult='';
try{
 const saved=store.get('ml2_sx_isbn_'+p.id,null);
 if(saved){$('#sx-isbn-input').value=saved.input||'';if(saved.type)$('#sx-isbn-type').value=saved.type;}
}catch(e){}
$('#sx-isbn-run').onclick=()=>{
 const st=$('#sx-isbn-status'),out=$('#sx-isbn-out');
 const input=$('#sx-isbn-input').value,type=$('#sx-isbn-type').value;
 const r=sxCheckCode(input,type);
 if(!r.ok){st.textContent='❌ '+r.error;return;}
 const head=r.status==='prefix'
  ?'🧮 这是 '+r.label+' 前段，校验位应为：'+r.expected+'，完整号码：'+r.formatted
  :r.status==='valid'
   ?'✅ '+r.label+' 校验通过：'+r.formatted+'，校验位 '+r.actual+' 正确。'
   :'❌ '+r.label+' 校验不通过：'+r.body+r.actual+' 的校验位应为 '+r.expected+'，正确号码应为 '+r.formatted+'，请核对是否抄错一位。';
 sxIsbnResult=head+(r.warning?'\n'+r.warning:'');
 out.textContent=sxIsbnResult;
 $('#sx-isbn-copy').disabled=false;
 try{store.set('ml2_sx_isbn_'+p.id,{input,type});}catch(e){}
 st.textContent=(r.status==='invalid'?'校验不通过，正确校验位是 '+r.expected+'。':r.status==='prefix'?'已算出校验位：'+r.expected+'。':'校验通过。')+'输入已按本作保存在本机。';
 toast('校验完成');};
$('#sx-isbn-copy').onclick=()=>{
 if(!sxIsbnResult){$('#sx-isbn-status').textContent='还没有可复制的结果：先点「校验 / 算校验位」。';return;}
 copyText(sxIsbnResult);};
/* S4 接线（密码不保存、不外发、不回显） */
let sxPwResult='';
$('#sx-pw-show').onchange=()=>{$('#sx-pw-input').type=$('#sx-pw-show').checked?'text':'password';};
$('#sx-pw-clear').onclick=()=>{
 $('#sx-pw-input').value='';sxPwResult='';
 $('#sx-pw-out').textContent='熵、字符构成与弱模式提示会出现在这里（不回显密码）';
 $('#sx-pw-copy').disabled=true;
 $('#sx-pw-status').textContent='已清空密码输入与报告。';};
$('#sx-pw-run').onclick=()=>{
 const st=$('#sx-pw-status'),out=$('#sx-pw-out');
 const r=sxPasswordEntropy($('#sx-pw-input').value);
 if(!r.ok){st.textContent='❌ '+r.error;return;}
 const c=r.classes;
 const parts=[];
 if(c.lower)parts.push('小写 '+c.lower+' 个');
 if(c.upper)parts.push('大写 '+c.upper+' 个');
 if(c.digit)parts.push('数字 '+c.digit+' 个');
 if(c.symbol)parts.push('符号 '+c.symbol+' 个');
 if(c.space)parts.push('空格 '+c.space+' 个');
 if(c.other)parts.push('其他字符 '+c.other+' 个');
 sxPwResult='密码熵报告（不含密码本身）\n'
  +'长度：'+r.length+' 位，字符构成：'+parts.join('、')+'（共 '+r.classCount+' 类）\n'
  +'字符集大小：'+r.pool+'，熵 = '+r.length+' × log2('+r.pool+') ≈ '+r.entropy.toFixed(1)+' bits（强度：'+r.strength+'）\n'
  +'暴力破解估算：按 1e10 次/秒、平均尝试半个搜索空间，'+r.crackText+'\n'
  +(r.warnings.length?'弱模式提示：\n'+r.warnings.map(w=>'· '+w).join('\n'):'弱模式提示：未发现连续序列、重复、键盘序列等常见弱模式。')
  +'\n注：熵按随机生成假设估算，是上限；含个人信息或词典词时实际强度更低。';
 out.textContent=sxPwResult;
 $('#sx-pw-copy').disabled=false;
 st.textContent='估算完成：熵约 '+r.entropy.toFixed(1)+' bits（'+r.strength+'），弱模式 '+r.warnings.length+' 项。密码未保存，可点「清空」抹掉输入。';
 toast('熵估算完成');};
$('#sx-pw-copy').onclick=()=>{
 if(!sxPwResult){$('#sx-pw-status').textContent='还没有可复制的报告：先点「估算熵」。';return;}
 copyText(sxPwResult);};
/* S5 接线（优先 crypto.subtle，非安全上下文回退纯 JS；文本不保存） */
let sxHashResult='',sxHashHex='';
$('#sx-hash-run').onclick=async()=>{
 const st=$('#sx-hash-status'),out=$('#sx-hash-out');
 const text=$('#sx-hash-input').value;
 let hex='',base64='',byteLength=0,method='';
 try{
  if(typeof crypto!=='undefined'&&crypto.subtle&&typeof TextEncoder!=='undefined'){
   const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
   const digest=[...new Uint8Array(buf)];
   hex=sxBytesToHex(digest);base64=sxBytesToBase64(digest);
   byteLength=sxUtf8Bytes(text).length;method='浏览器 crypto.subtle';
  }
 }catch(e){hex='';}
 if(!hex){
  const r=sxSha256Text(text);
  hex=r.hex;base64=r.base64;byteLength=r.byteLength;
  method='内置纯 JS 实现（当前环境 crypto.subtle 不可用，如 file:// 非安全上下文）';
 }
 sxHashHex=hex;
 const cmp=sxHashCompare(hex,base64,$('#sx-hash-expect').value);
 const cmpLine=!cmp.provided?'未填期望值，未做比对。'
  :cmp.invalid?'⚠️ 期望值格式无法识别：应为 64 位十六进制或 44 位 Base64 摘要。'
  :cmp.match?'✅ 与期望值一致（'+cmp.format+'）。':'❌ 与期望值不一致（按 '+cmp.format+' 比对），文本或期望值有一处不同。';
 sxHashResult='SHA-256（UTF-8，'+byteLength+' 字节'+(text===''?'，空字符串':'')+'）\n'
  +'十六进制：'+hex+'\nBase64：'+base64+'\n比对：'+cmpLine;
 out.textContent=sxHashResult;
 $('#sx-hash-copy').disabled=false;$('#sx-hash-export').disabled=false;
 st.textContent='计算完成（'+method+'）：'+hex.slice(0,16)+'…'+(cmp.provided?(cmp.match?' 与期望值一致。':' 与期望值不一致或格式不对。'):'');
 toast('SHA-256 计算完成');};
$('#sx-hash-copy').onclick=()=>{
 if(!sxHashHex){$('#sx-hash-status').textContent='还没有可复制的摘要：先点「计算 SHA-256」。';return;}
 copyText(sxHashHex);};
$('#sx-hash-export').onclick=()=>{
 if(!sxHashResult){$('#sx-hash-status').textContent='还没有可下载的结果：先点「计算 SHA-256」。';return;}
 sxDownload('minilab-'+p.id+'-sha256.txt',sxHashResult);
 toast('哈希结果已下载');};
}
$$('#params input').forEach(inp=>{inp.oninput=()=>{params[inp.dataset.k]=+inp.value;
document.querySelector('[data-o="'+inp.dataset.k+'"]').textContent=inp.value;
if(inst&&inst.update)inst.update({...params});paintCodeSoon();renderAB();saveDraftSoon();};
inp.onchange=()=>pushHist();});
$$('[data-preset]').forEach(b=>b.onclick=()=>{const f=[1,1.6,.55][+b.dataset.preset];
const np={};p.params.forEach(x=>{np[x.key]=Math.round(Math.min(x.max,Math.max(x.min,x.val*f)));});
applyState({params:np});toast('已应用预设');});
$('#d-reset').onclick=()=>{const np={};p.params.forEach(x=>np[x.key]=x.val);applyState({params:np});toast('参数已重置（可撤销）');};
$$('#device-seg button').forEach(b=>b.onclick=()=>{$$('#device-seg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
$('#stage-view').className='stage-view'+(b.dataset.d==='desktop'?'':' '+b.dataset.d);});
$$('#code-seg button').forEach(b=>b.onclick=()=>{$$('#code-seg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');lang=b.dataset.l;paintCode();});
$('#copy-code').onclick=()=>copyText(codeSnippet(p,params,lang));
$('#copy-prompt').onclick=()=>copyText(aiPrompt(p,params));
$('#d-fav').onclick=()=>{toggleFav(p.id);$('#d-fav').innerHTML=heart(favs.has(p.id))+(favs.has(p.id)?'已收藏':'收藏');};
$('#d-share').onclick=()=>copyText(location.origin+location.pathname+'#/p/'+p.id);
$('#d-full').onclick=()=>{const v=$('#stage-view');if(v.requestFullscreen)v.requestFullscreen();};
$('#d-composer').onclick=()=>{addToComposer(p.id);toast('已加入组合器');};
bindCards($('#app'));window.scrollTo(0,0);}
/* ===== 组合器 ===== */
let composer=store.get('ml2_composer',[{pid:'button-designer'},{pid:'waterfall'},{pid:'glass-lab'}].filter(b=>byId(b.pid)));
if(!composer.length)composer=[{pid:'waterfall'},{pid:'glass-lab'}];
let undoStack=[],redoStack=[];
function saveComposer(){store.set('ml2_composer',composer);}
function addToComposer(pid){undoStack.push(JSON.stringify(composer));redoStack=[];composer.push({pid});saveComposer();}
function composerPrompt(){const names=composer.map((b,i)=>{const p=byId(b.pid);return (i+1)+'. '+(p?p.name:b.pid)+(p?'（'+catById(p.cat).name+'/'+p.sub+'）':'');}).join('\n');
return '请按以下组件组合生成一个移动端页面原型：\n'+names+'\n布局：自上而下单列，左右边距14px，区块间距18px，底部悬浮胶囊导航。\n组件关系：搜索筛选驱动列表数据，收藏状态全局同步，详情转场保留返回位置。\n数据状态：列表、收藏、筛选条件本地持久化，演示数据明确标注。\n触发方式：点击、拖动、滑动均需真实反馈，触控目标≥44px。\n验收条件：每个入口闭环可操作、无假按钮、320-430px无溢出、默认浅色支持深色。';}
function renderComposer(){let device='phone';
function paint(){destroyLive();
$('#app').innerHTML='<h2 class="sec-title" style="margin-top:30px">效果组合器</h2><p class="sec-sub">把组件、动画与案例拼成你的页面原型，生成可交给 AI 编程工具的提示词与代码</p>'
+'<div class="composer-grid"><div class="panel"><h3>添加模块</h3><div style="display:flex;flex-direction:column;gap:8px;max-height:520px;overflow:auto">'
+PROJECTS.map(p=>'<button class="btn" data-add="'+p.id+'" style="justify-content:flex-start">'+esc(p.name)+'<span style="color:var(--sub);font-size:12px">'+catById(p.cat).name+'</span></button>').join('')
+'</div></div><div><div class="btn-row" style="justify-content:center;margin-bottom:16px"><div class="seg" id="comp-device"><button data-d="phone" class="'+(device==='phone'?'on':'')+'">手机</button><button data-d="desktop" class="'+(device==='desktop'?'on':'')+'">电脑</button></div>'
+'<button class="btn" id="comp-undo">撤销</button><button class="btn" id="comp-redo">重做</button></div>'
+'<div class="'+(device==='phone'?'phone-frame':'stage')+'" id="comp-preview">'
+(composer.length?composer.map((b,i)=>{const p=byId(b.pid);return '<div class="blk"><div style="display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--card)"><b style="flex:1;font-size:14px">'+(p?esc(p.name):b.pid)+'</b><button data-up="'+i+'" class="icon-btn" style="width:38px;height:38px">↑</button><button data-down="'+i+'" class="icon-btn" style="width:38px;height:38px">↓</button><button data-del="'+i+'" class="icon-btn" style="width:38px;height:38px;color:#e11d48">×</button></div><div data-blk="'+i+'" style="height:300px;position:relative;overflow:hidden"></div></div>';}).join('')
:'<div class="empty">从左侧添加模块开始组合</div>')+'</div></div>'
+'<div class="panel"><h3>生成结果</h3><p style="color:var(--sub);line-height:1.7">当前 '+composer.length+' 个模块。冲突检查：'+(new Set(composer.map(b=>b.pid)).size===composer.length?'无重复模块，样式变量统一，无冲突。':'存在重复模块，建议删除重复项。')+'</p>'
+'<div class="btn-row" style="flex-direction:column;align-items:stretch"><button class="btn primary" id="comp-prompt">复制开发提示词</button><button class="btn" id="comp-code">复制可运行代码</button><button class="btn" id="comp-download">下载项目文件</button><button class="btn" id="comp-clear">清空组合</button></div>'
+'<h3 style="margin-top:20px">组件清单</h3>'+composer.map((b,i)=>{const p=byId(b.pid);return '<div class="kv"><span>'+(i+1)+'. '+(p?esc(p.name):b.pid)+'</span><b>'+(p?catById(p.cat).name:'')+'</b></div>';}).join('')
+'</div></div>';
composer.forEach((b,i)=>{const el=document.querySelector('[data-blk="'+i+'"]');const p=byId(b.pid);if(el&&p)mountEngine(el,p);});
$$('[data-add]').forEach(b=>b.onclick=()=>{addToComposer(b.dataset.add);paint();});
$$('[data-del]').forEach(b=>b.onclick=()=>{undoStack.push(JSON.stringify(composer));composer.splice(+b.dataset.del,1);saveComposer();paint();});
$$('[data-up]').forEach(b=>b.onclick=()=>{const i=+b.dataset.up;if(i>0){undoStack.push(JSON.stringify(composer));[composer[i-1],composer[i]]=[composer[i],composer[i-1]];saveComposer();paint();}});
$$('[data-down]').forEach(b=>b.onclick=()=>{const i=+b.dataset.down;if(i<composer.length-1){undoStack.push(JSON.stringify(composer));[composer[i+1],composer[i]]=[composer[i],composer[i+1]];saveComposer();paint();}});
$$('#comp-device button').forEach(b=>b.onclick=()=>{device=b.dataset.d;paint();});
$('#comp-undo').onclick=()=>{if(undoStack.length){redoStack.push(JSON.stringify(composer));composer=JSON.parse(undoStack.pop());saveComposer();paint();}};
$('#comp-redo').onclick=()=>{if(redoStack.length){undoStack.push(JSON.stringify(composer));composer=JSON.parse(redoStack.pop());saveComposer();paint();}};
$('#comp-prompt').onclick=()=>copyText(composerPrompt());
$('#comp-code').onclick=()=>copyText(composerCode());
$('#comp-clear').onclick=()=>{undoStack.push(JSON.stringify(composer));composer=[];saveComposer();paint();};
$('#comp-download').onclick=()=>{const blob=new Blob([composerCode()],{type:'text/html'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='minilab-composer.html';a.click();toast('项目文件已下载');};}
function composerCode(){const blocks=composer.map(b=>{const p=byId(b.pid);if(!p)return '';
return '<section style="position:relative;height:420px;overflow:hidden;border-bottom:1px solid #e2e7f2"><div id="blk-'+p.id+'"></div></section>\n<script>('+ENGINES[p.engine].toString()+')(document.getElementById("blk-'+p.id+'"),'+JSON.stringify(Object.fromEntries(p.params.map(x=>[x.key,x.val])))+',{toast:alert,copy:t=>navigator.clipboard.writeText(t)});<\/script>';}).join('\n');
return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MiniLab 组合原型</title><style>:root{--bg:#f6f7fb;--card:#fff;--card2:#eef1f8;--ink:#141a2e;--sub:#5b6a8c;--line:#e2e7f2;--acc:#5b5bd6;--acc2:#8b5cf6}body{margin:0;font-family:sans-serif;background:var(--bg);color:var(--ink)}</style></head><body>\n'+blocks+'\n</body></html>';}
paint();window.scrollTo(0,0);}
function renderMe(){const recentP=recent.map(byId).filter(Boolean);
$('#app').innerHTML='<h2 class="sec-title" style="margin-top:34px">我的</h2><p class="sec-sub">收藏 '+favs.size+' 个 · 最近使用 '+recentP.length+' 个 · 数据保存在本机浏览器</p>'
+'<div class="panel"><h3>外观与动效</h3><div class="btn-row">'+[['light','浅色'],['dark','深色'],['system','跟随系统']].map(([v,n])=>'<button class="btn'+(themePref===v?' primary':'')+'" data-theme-set="'+v+'">'+n+'</button>').join('')
+'<button class="btn" id="reduce-btn">'+(document.body.classList.contains('reduce-motion')?'恢复复杂动画':'关闭复杂动画')+'</button></div></div>'
+'<div class="panel"><h3>数据</h3><div class="btn-row"><button class="btn" id="clear-data">清理本地数据</button><a class="btn" href="#/favs">我的收藏</a><a class="btn" href="#/composer">效果组合器</a></div>'
+'<p style="color:var(--sub);line-height:1.7">旧版收藏与历史已自动迁移到合并后的作品。新作品持续上线，收藏与历史保存在本机。</p></div>'
+(recentP.length?'<h2 class="sec-title">最近使用</h2><div class="grid">'+recentP.map(cardHTML).join('')+'</div>':'');
bindCards($('#app'));
$$('[data-theme-set]').forEach(b=>b.onclick=()=>{themePref=b.dataset.themeSet;applyTheme();renderMe();});
$('#reduce-btn').onclick=()=>{document.body.classList.toggle('reduce-motion');store.set('ml2_reduce',document.body.classList.contains('reduce-motion'));renderMe();};
$('#clear-data').onclick=()=>{favs.clear();recent=[];composer=[];saveFavs();store.set('ml2_recent',[]);saveComposer();toast('本地数据已清理');renderMe();};
window.scrollTo(0,0);}
/* 旧深链兼容：#/p/旧id 或 ?p=旧id */
(function(){const m=location.hash.match(/#\/p\/([^/?]+)/);if(m&&!byId(m[1])){const t=migrateOld(decodeURIComponent(m[1]));if(t)location.hash='#/p/'+t;}
const q=new URLSearchParams(location.search).get('p');if(q&&!byId(q)){const t=migrateOld(q);if(t)location.hash='#/p/'+t;}})();
applyTheme();
$('#theme-btn').onclick=()=>{themePref=themePref==='dark'?'light':'dark';applyTheme();toast(themePref==='dark'?'已切换深色':'已切换浅色');};
const topQ=$('#top-q');if(topQ)topQ.onkeydown=e=>{if(e.key==='Enter')goSearch(e.target.value);};
window.addEventListener('hashchange',render);
render();
