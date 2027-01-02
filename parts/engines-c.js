const ENGINES_C={
'text-anim':function(el,p,ctx){el.innerHTML='<div style="padding:26px;display:flex;flex-direction:column;gap:20px;align-items:center"><input id="ta-in" value="探索灵感" style="padding:10px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:16px;text-align:center"><div id="ta-out" style="font-size:44px;font-weight:800;min-height:64px"></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">'+['逐字浮现','波浪','打字机','渐变流动'].map((m,i)=>'<button data-m="'+i+'" style="padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">'+m+'</button>').join('')+'</div></div>';
let mode=0,timer=null;const out=el.querySelector('#ta-out'),inp=el.querySelector('#ta-in');
function render(){clearInterval(timer);const t=inp.value||'MiniLab';const sp=11-(p.speed||5);
if(mode===0){out.innerHTML=[...t].map((c,i)=>'<span style="display:inline-block;opacity:0;transform:translateY(18px);transition:all .45s '+(i*sp*18)+'ms cubic-bezier(.2,1.4,.4,1)">'+c+'</span>').join('');requestAnimationFrame(()=>out.querySelectorAll('span').forEach(s=>{s.style.opacity=1;s.style.transform='none'}));}
else if(mode===1){out.innerHTML=[...t].map((c,i)=>'<span style="display:inline-block;animation:ec-wave '+(1.6-sp*.1)+'s '+(i*.12)+'s ease-in-out infinite">'+c+'</span>').join('');}
else if(mode===2){let i=0;out.textContent='';timer=setInterval(()=>{out.textContent=t.slice(0,++i)+'▌';if(i>=t.length){clearInterval(timer);out.textContent=t;}},sp*45);}
else{out.innerHTML='<span style="background:linear-gradient(90deg,var(--acc),var(--acc2),#ec4899,var(--acc));background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ec-grad 3s linear infinite">'+t+'</span>';}}
if(!document.getElementById('ec-style')){const s=document.createElement('style');s.id='ec-style';s.textContent='@keyframes ec-wave{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}@keyframes ec-grad{to{background-position:300% 0}}@keyframes ec-spin{to{transform:rotate(360deg)}}@keyframes ec-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}';document.head.appendChild(s);}
el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=+b.dataset.m;render();});inp.oninput=render;render();
return{update(np){p=np;render();},destroy(){clearInterval(timer);}};},
'loading-lab':function(el,p){const sp=()=> (11-(p.speed||5))*.16;
function render(){el.innerHTML='<div style="padding:24px;display:grid;grid-template-columns:1fr 1fr;gap:16px">'
+'<div style="background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;text-align:center"><div style="width:44px;height:44px;margin:8px auto;border-radius:50%;border:5px solid var(--line);border-top-color:var(--acc);animation:ec-spin '+sp()+'s linear infinite"></div>圆环加载</div>'
+'<div style="background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;text-align:center"><div style="display:flex;gap:8px;justify-content:center;margin:20px 0">'+[0,1,2].map(i=>'<span style="width:14px;height:14px;border-radius:50%;background:var(--acc);animation:ec-bounce '+sp()+'s '+(i*.15)+'s infinite"></span>').join('')+'</div>波点加载</div>'
+'<div style="background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px"><div style="height:14px;border-radius:7px;background:linear-gradient(90deg,var(--line),var(--card2),var(--line));background-size:200% 100%;animation:ec-grad '+(sp()*1.6)+'s linear infinite"></div><div style="height:14px;width:70%;margin-top:10px;border-radius:7px;background:var(--line)"></div><div style="height:14px;width:45%;margin-top:10px;border-radius:7px;background:var(--line)"></div><div style="margin-top:12px;text-align:center">骨架屏</div></div>'
+'<div style="background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;text-align:center"><div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden;margin:22px 0"><div id="ll-bar" style="height:100%;width:0;background:linear-gradient(90deg,var(--acc),var(--acc2));border-radius:6px"></div></div><span id="ll-pct">0%</span> 进度条</div></div>';
let v=0;const bar=el.querySelector('#ll-bar'),pct=el.querySelector('#ll-pct');
const t=setInterval(()=>{v=(v+2)%104;if(bar){bar.style.width=Math.min(v,100)+'%';pct.textContent=Math.min(v,100)+'%';}},sp()*60);el._t=t;}
render();return{update(np){p=np;clearInterval(el._t);render();},destroy(){clearInterval(el._t);}};},
'gesture-card':function(el,p,ctx){const items=[['校园二手','九成新教材 ¥25','#6366f1'],['数码好物','机械键盘 ¥129','#0ea5e9'],['宿舍神器','折叠台灯 ¥39','#f59e0b'],['出行装备','通勤背包 ¥89','#10b981']];
let idx=0,hist=[];
function render(){const it=items[idx%items.length];
el.innerHTML='<div style="padding:22px;text-align:center"><div style="color:var(--sub);margin-bottom:14px">左右拖动卡片，右滑收藏、左滑跳过</div><div id="gc-card" style="width:min(300px,86%);margin:0 auto;background:linear-gradient(150deg,'+it[2]+',#312e81);color:#fff;border-radius:24px;padding:34px 22px;cursor:grab;touch-action:none;user-select:none;box-shadow:0 18px 40px rgba(0,0,0,.22)"><div style="font-size:13px;opacity:.85">'+it[0]+'</div><div style="font-size:24px;font-weight:800;margin:12px 0">'+it[1]+'</div><div id="gc-tag" style="height:24px;font-weight:700"></div></div><div style="margin-top:18px;display:flex;gap:10px;justify-content:center"><button id="gc-undo" style="padding:10px 20px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">撤销</button><span style="align-self:center;color:var(--sub)">已处理 '+hist.length+' 张</span></div></div>';
const card=el.querySelector('#gc-card'),tag=el.querySelector('#gc-tag');let sx=0,dx=0,drag=false;
card.onpointerdown=e=>{drag=true;sx=e.clientX;card.setPointerCapture(e.pointerId);card.style.transition='none';};
card.onpointermove=e=>{if(!drag)return;dx=e.clientX-sx;card.style.transform='translateX('+dx+'px) rotate('+(dx/14)+'deg)';tag.textContent=dx>50?'收藏':dx<-50?'跳过':'';};
card.onpointerup=()=>{drag=false;const spring=(p.spring||60)/100;
if(Math.abs(dx)>90){hist.push(dx>0?'收藏':'跳过');ctx.toast((dx>0?'已收藏：':'已跳过：')+it[1]);idx++;render();}
else{card.style.transition='transform '+(.55-spring*.3)+'s cubic-bezier(.2,1.6,.4,1)';card.style.transform='none';tag.textContent='';}dx=0;};
el.querySelector('#gc-undo').onclick=()=>{if(hist.length){hist.pop();idx=Math.max(0,idx-1);render();}};}
render();return{update(np){p=np;},destroy(){}};},
'cube-3d':function(el,p){let rx=-18,ry=32;const faces=[['发现','#6366f1','rotateY(0deg) translateZ(80px)'],['分类','#0ea5e9','rotateY(90deg) translateZ(80px)'],['组合','#ec4899','rotateY(180deg) translateZ(80px)'],['收藏','#f59e0b','rotateY(-90deg) translateZ(80px)'],['我的','#10b981','rotateX(90deg) translateZ(80px)'],['MiniLab','#8b5cf6','rotateX(-90deg) translateZ(80px)']];
el.innerHTML='<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px"><div id="cb-scene" style="width:160px;height:160px;cursor:grab;touch-action:none"><div id="cb-cube" style="width:100%;height:100%;position:relative;transform-style:preserve-3d">'
+faces.map(f=>'<div style="position:absolute;inset:0;background:'+f[1]+'dd;border:2px solid #ffffff55;border-radius:18px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px;font-weight:800;transform:'+f[2]+'">'+f[0]+'</div>').join('')
+'</div></div><div style="color:var(--sub)">拖动旋转立方体</div></div>';
const scene=el.querySelector('#cb-scene'),cube=el.querySelector('#cb-cube');
function apply(){scene.style.perspective=(p.perspective||800)+'px';cube.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';}
let drag=false,lx=0,ly=0;scene.onpointerdown=e=>{drag=true;lx=e.clientX;ly=e.clientY;scene.setPointerCapture(e.pointerId);};
scene.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-lx)*.6;rx-=(e.clientY-ly)*.6;lx=e.clientX;ly=e.clientY;apply();};
scene.onpointerup=()=>drag=false;apply();
return{update(np){p=np;apply();},destroy(){}};},
'terrain-3d':function(el,p){el.innerHTML='<canvas style="width:100%;height:100%;display:block"></canvas>';const cv=el.querySelector('canvas');const ctx2=cv.getContext('2d');
function draw(){const W=cv.width=el.clientWidth*2,H=cv.height=el.clientHeight*2;ctx2.clearRect(0,0,W,H);
const rows=26,cols=44,hgt=(p.height||55)/100,water=(p.water||30)/100;
for(let r=rows-1;r>=0;r--){ctx2.beginPath();for(let c=0;c<=cols;c++){const x=c/cols*W;const n=Math.sin(c*.55+r*.8)*.5+Math.sin(c*.23-r*.4)*.35+Math.cos((c+r)*.31)*.25;const y=H*.28+r*(H*.026)-Math.max(n,water-.55)*H*.34*hgt;c===0?ctx2.moveTo(x,y):ctx2.lineTo(x,y);}
const t=r/rows;ctx2.strokeStyle='hsl('+(215-t*70)+' 75% '+(38+t*26)+'%)';ctx2.lineWidth=2.4;ctx2.stroke();}
ctx2.fillStyle='rgba(56,150,255,.20)';ctx2.fillRect(0,H*(.92-water*.35),W,H);}
draw();const ro=new ResizeObserver(draw);ro.observe(el);
return{update(np){p=np;draw();},destroy(){ro.disconnect();}};},
'text-3d':function(el,p){el.innerHTML='<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:20px"><input id="t3-in" value="MiniLab" maxlength="10" style="padding:10px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);text-align:center;font-size:16px"><div id="t3-out" style="font-size:64px;font-weight:900;letter-spacing:2px"></div><div style="display:flex;gap:8px">'+[['蓝紫','#6366f1'],['珊瑚','#f43f5e'],['翡翠','#059669'],['金色','#d97706']].map((c,i)=>'<button data-c="'+c[1]+'" style="padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">'+c[0]+'</button>').join('')+'</div></div>';
let color='#6366f1';const out=el.querySelector('#t3-out'),inp=el.querySelector('#t3-in');
function render(){const d=Math.round(p.depth||14);let sh='';for(let i=1;i<=d;i++)sh+=i+'px '+i+'px 0 rgba(15,23,60,'+(.32-i/d*.2)+'),';
out.style.textShadow=sh.slice(0,-1);out.style.color=color;out.textContent=inp.value||'MiniLab';}
inp.oninput=render;el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{color=b.dataset.c;render();});render();
return{update(np){p=np;render();},destroy(){}};},
'material-lab':function(el,p){el.innerHTML='<canvas style="width:100%;height:100%;display:block"></canvas>';const cv=el.querySelector('canvas'),g=cv.getContext('2d');let hue=232;
el.insertAdjacentHTML('beforeend','<div style="position:absolute;left:0;right:0;bottom:16px;display:flex;gap:8px;justify-content:center">'+[['蓝紫',232],['珊瑚',350],['翡翠',160],['琥珀',36]].map(c=>'<button data-h="'+c[1]+'" style="padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">'+c[0]+'</button>').join('')+'</div>');
function draw(){const W=cv.width=el.clientWidth*2,H=cv.height=el.clientHeight*2;g.clearRect(0,0,W,H);
const cx=W/2,cy=H/2-30,R=Math.min(W,H)*.30,ang=(p.light||120)*Math.PI/180,rough=(p.rough||35)/100;
const lx=cx+Math.cos(ang)*R*.75,ly=cy-Math.sin(ang)*R*.75;
const grad=g.createRadialGradient(lx,ly,R*.05,cx,cy,R*1.25);
grad.addColorStop(0,'hsl('+hue+' 90% '+(92-rough*30)+'%)');grad.addColorStop(.35,'hsl('+hue+' 80% '+(62-rough*14)+'%)');grad.addColorStop(1,'hsl('+hue+' 70% 24%)');
g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle=grad;g.fill();
g.beginPath();g.ellipse(cx,cy+R*1.18,R*.8,R*.13,0,0,7);g.fillStyle='rgba(15,23,60,.18)';g.fill();}
el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{hue=+b.dataset.h;draw();});
draw();const ro=new ResizeObserver(draw);ro.observe(el);
return{update(np){p=np;draw();},destroy(){ro.disconnect();}};},
'timeline-lab':function(el,p,ctx){const ev=[['09:00','项目立项','确定目标与范围','产品'],['10:30','原型评审','首页与分类结构通过','设计'],['13:00','开发联调','接口与状态同步','开发'],['15:20','测试回归','移动端适配检查','测试'],['17:00','发布预览','生成预览链接验收','发布']];
let filter='全部';
function render(){el.innerHTML='<div style="padding:22px;overflow:auto;height:100%"><div style="display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap">'+['全部','产品','设计','开发','测试','发布'].map(f=>'<button data-f="'+f+'" style="padding:8px 15px;border-radius:999px;border:1px solid var(--line);cursor:pointer;background:'+(f===filter?'var(--acc)':'var(--card)')+';color:'+(f===filter?'#fff':'var(--ink)')+'">'+f+'</button>').join('')+'</div>'
+ev.filter(e=>filter==='全部'||e[3]===filter).map(e=>'<div style="display:flex;gap:16px"><div style="display:flex;flex-direction:column;align-items:center"><span style="width:14px;height:14px;border-radius:50%;background:var(--acc);flex:none;margin-top:4px"></span><span style="width:2px;flex:1;background:var(--line)"></span></div><div style="padding-bottom:22px"><div style="color:var(--sub);font-size:13px">'+e[0]+' · '+e[3]+'</div><div style="font-weight:700;font-size:17px;margin:3px 0">'+e[1]+'</div><div style="color:var(--sub)">'+e[2]+'</div></div></div>').join('')+'</div>';
el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;render();});}
render();return{update(){},destroy(){}};},
'realtime-monitor':function(el,p){el.innerHTML='<div style="padding:20px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b>服务响应时间</b><span id="rm-val" style="font-size:22px;font-weight:800;color:var(--acc)">-- ms</span></div><canvas style="width:100%;height:220px;display:block"></canvas><div style="display:flex;gap:10px;margin-top:14px;align-items:center"><button id="rm-pause" style="padding:10px 20px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">暂停</button><span id="rm-alert" style="color:#e11d48;font-weight:700"></span></div></div>';
const cv=el.querySelector('canvas'),g=cv.getContext('2d'),val=el.querySelector('#rm-val'),alertEl=el.querySelector('#rm-alert');
let data=Array.from({length:60},()=>120+Math.random()*80),paused=false,timer=null;
function draw(){const W=cv.width=cv.clientWidth*2,H=cv.height=440;g.clearRect(0,0,W,H);
g.strokeStyle='rgba(225,29,72,.55)';g.setLineDash([8,8]);const ty=H-(260/360)*H;g.beginPath();g.moveTo(0,ty);g.lineTo(W,ty);g.stroke();g.setLineDash([]);
g.beginPath();data.forEach((v,i)=>{const x=i/(data.length-1)*W,y=H-(v/360)*H;i===0?g.moveTo(x,y):g.lineTo(x,y);});
g.strokeStyle='#6366f1';g.lineWidth=3.4;g.stroke();g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fillStyle='rgba(99,102,241,.16)';g.fill();}
function tick(){const spike=Math.random()<.07;const v=spike?280+Math.random()*60:110+Math.random()*110;data.push(v);data.shift();
val.textContent=Math.round(v)+' ms';val.style.color=v>260?'#e11d48':'var(--acc)';alertEl.textContent=v>260?'超过阈值 260ms 告警':'';draw();}
function start(){clearInterval(timer);timer=setInterval(()=>{if(!paused)tick();},1100-(p.speed||5)*90);}
el.querySelector('#rm-pause').onclick=e=>{paused=!paused;e.target.textContent=paused?'继续':'暂停';};
draw();start();return{update(np){p=np;start();},destroy(){clearInterval(timer);}};},
'sankey-lab':function(el,p){const flows=[['搜索',42,'#6366f1'],['推荐',31,'#0ea5e9'],['分享',17,'#ec4899'],['直接访问',10,'#f59e0b']];
const dests=[['浏览商品',46],['加入收藏',24],['发起咨询',18],['完成交易',12]];
el.innerHTML='<canvas style="width:100%;height:100%;display:block"></canvas>';const cv=el.querySelector('canvas'),g=cv.getContext('2d');
function draw(){const W=cv.width=el.clientWidth*2,H=cv.height=el.clientHeight*2;g.clearRect(0,0,W,H);
const x1=W*.20,x2=W*.78,top=H*.14,avail=H*.72;
let y1=top;const src=flows.map(f=>{const h=f[1]/100*avail;const o={y:y1,h};y1+=h+14;return o;});
let y2=top;const dst=dests.map(d=>{const h=d[1]/100*avail;const o={y:y2,h};y2+=h+14;return o;});
flows.forEach((f,i)=>{dests.forEach((d,j)=>{const frac=f[1]*d[1]/10000;const h=frac*avail*1.9;
g.beginPath();g.moveTo(x1,src[i].y+src[i].h/2);g.bezierCurveTo(W*.45,src[i].y+src[i].h/2,W*.55,dst[j].y+dst[j].h/2,x2,dst[j].y+dst[j].h/2);
g.strokeStyle=f[2]+'55';g.lineWidth=Math.max(h,2);g.stroke();});});
g.font='600 26px sans-serif';
flows.forEach((f,i)=>{g.fillStyle=f[2];g.fillRect(x1-16,src[i].y,16,src[i].h);g.fillStyle=getComputedStyle(el).getPropertyValue('--ink')||'#222';g.textAlign='right';g.fillText(f[0]+' '+f[1]+'%',x1-28,src[i].y+src[i].h/2+9);});
dests.forEach((d,j)=>{g.fillStyle='#64748b';g.fillRect(x2,dst[j].y,16,dst[j].h);g.textAlign='left';g.fillText(d[0]+' '+d[1]+'%',x2+28,dst[j].y+dst[j].h/2+9);});}
draw();const ro=new ResizeObserver(draw);ro.observe(el);
return{update(){draw();},destroy(){ro.disconnect();}};},
'chat-case':function(el,p,ctx){let msgs=[['other','你好，教材还在吗？'],['me','在的，九成新无笔记'],['other','今晚图书馆门口面交可以吗？']];
function render(){el.innerHTML='<div style="display:flex;flex-direction:column;height:100%"><div style="padding:14px 18px;border-bottom:1px solid var(--line);font-weight:700">小林同学 <span style="color:#10b981;font-size:13px">在线</span></div><div id="cc-list" style="flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px">'
+msgs.map(m=>'<div style="align-self:'+(m[0]==='me'?'flex-end':'flex-start')+';max-width:76%;padding:11px 15px;border-radius:18px;background:'+(m[0]==='me'?'var(--acc)':'var(--card2)')+';color:'+(m[0]==='me'?'#fff':'var(--ink)')+'">'+m[1]+(m[0]==='me'?'<div style="font-size:11px;opacity:.8;text-align:right">已读</div>':'')+'</div>').join('')
+'</div><div style="display:flex;gap:8px;padding:10px 14px;flex-wrap:wrap">'+['可以的','今晚7点见','我带学生证'].map(q=>'<button data-q="'+q+'" style="padding:7px 13px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">'+q+'</button>').join('')+'</div><div style="display:flex;gap:10px;padding:12px 14px;border-top:1px solid var(--line)"><input id="cc-in" placeholder="输入消息" style="flex:1;padding:11px 15px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink)"><button id="cc-send" style="padding:11px 22px;border-radius:999px;border:0;background:var(--acc);color:#fff;cursor:pointer;font-weight:700">发送</button></div></div>';
const list=el.querySelector('#cc-list');list.scrollTop=list.scrollHeight;
function send(t){if(!t.trim())return;msgs.push(['me',t]);render();setTimeout(()=>{msgs.push(['other','好的，就这么定了']);render();},900);}
el.querySelector('#cc-send').onclick=()=>send(el.querySelector('#cc-in').value);
el.querySelector('#cc-in').onkeydown=e=>{if(e.key==='Enter')send(e.target.value);};
el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>send(b.dataset.q));}
render();return{update(){},destroy(){}};},
'health-case':function(el,p,ctx){let goal=8000,steps=6230;const week=[5200,8100,6400,9200,7300,11040,6230];
function render(){const pct=Math.min(steps/goal,1),C=2*Math.PI*64;
el.innerHTML='<div style="padding:22px;display:flex;flex-direction:column;align-items:center;gap:16px"><div style="position:relative;width:170px;height:170px"><svg width="170" height="170" style="transform:rotate(-90deg)"><circle cx="85" cy="85" r="64" fill="none" stroke="var(--line)" stroke-width="15"/><circle cx="85" cy="85" r="64" fill="none" stroke="url(#hc-g)" stroke-width="15" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-pct))+'" style="transition:stroke-dashoffset .6s"/><defs><linearGradient id="hc-g"><stop offset="0" stop-color="#10b981"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient></defs></svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><b style="font-size:30px">'+steps+'</b><span style="color:var(--sub);font-size:13px">/ '+goal+' 步</span></div></div>'
+'<div style="display:flex;gap:8px;align-items:flex-end;height:86px">'+week.map((v,i)=>'<div style="text-align:center"><div style="width:30px;height:'+(v/120)+'px;border-radius:8px 8px 3px 3px;background:'+(i===6?'var(--acc)':'var(--line)')+'"></div><div style="font-size:12px;color:var(--sub);margin-top:5px">'+'一二三四五六日'[i]+'</div></div>').join('')+'</div>'
+'<div style="display:flex;gap:10px"><button id="hc-add" style="padding:11px 22px;border-radius:999px;border:0;background:var(--acc);color:#fff;cursor:pointer;font-weight:700">模拟走 500 步</button><button id="hc-goal" style="padding:11px 22px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">目标 +2000</button></div></div>';
el.querySelector('#hc-add').onclick=()=>{steps+=500;week[6]=steps;if(steps>=goal)ctx.toast('今日目标达成');render();};
el.querySelector('#hc-goal').onclick=()=>{goal+=2000;render();};}
render();return{update(){},destroy(){}};},
'admin-case':function(el,p,ctx){let rows=[['高等数学教材','待审核',25],['机械键盘','已上架',129],['折叠台灯','已上架',39],['通勤背包','已售出',89],['考研资料','待审核',60]];
let filter='全部';
function render(){const counts={全部:rows.length,待审核:rows.filter(r=>r[1]==='待审核').length,已上架:rows.filter(r=>r[1]==='已上架').length,已售出:rows.filter(r=>r[1]==='已售出').length};
el.innerHTML='<div style="padding:20px;overflow:auto;height:100%"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px">'
+Object.entries(counts).map(([k,v])=>'<button data-f="'+k+'" style="padding:14px 6px;border-radius:16px;border:1px solid var(--line);cursor:pointer;background:'+(filter===k?'var(--acc)':'var(--card)')+';color:'+(filter===k?'#fff':'var(--ink)')+'"><div style="font-size:24px;font-weight:800">'+v+'</div><div style="font-size:13px">'+k+'</div></button>').join('')+'</div>'
+rows.map((r,i)=>({r,i})).filter(({r})=>filter==='全部'||r[1]===filter).map(({r,i})=>'<div style="display:flex;align-items:center;gap:12px;padding:13px 15px;border:1px solid var(--line);border-radius:14px;margin-bottom:9px;background:var(--card)"><b style="flex:1">'+r[0]+'</b><span style="color:var(--acc);font-weight:700">¥'+r[2]+'</span><span style="font-size:13px;color:var(--sub)">'+r[1]+'</span>'+(r[1]==='待审核'?'<button data-ok="'+i+'" style="padding:7px 14px;border-radius:999px;border:0;background:#10b981;color:#fff;cursor:pointer">通过</button>':'')+'</div>').join('')+'</div>';
el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;render();});
el.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>{rows[+b.dataset.ok][1]='已上架';ctx.toast('审核通过已上架');render();});}
render();return{update(){},destroy(){}};},
'prompt-polish':function(el,p,ctx){el.innerHTML='<div style="padding:22px;display:flex;flex-direction:column;gap:14px"><div style="color:var(--sub)">本地规则生成 · 把一句话扩成结构化提示词</div><input id="pp-in" value="做一个校园二手交易首页" style="padding:13px 16px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:16px"><div style="display:flex;gap:8px;flex-wrap:wrap">'+['微信小程序','网页','移动端App'].map((t,i)=>'<button data-t="'+t+'" style="padding:9px 16px;border-radius:999px;border:1px solid var(--line);cursor:pointer;background:'+(i===0?'var(--acc)':'var(--card)')+';color:'+(i===0?'#fff':'var(--ink)')+'">'+t+'</button>').join('')+'</div><textarea id="pp-out" rows="9" style="padding:14px;border-radius:14px;border:1px solid var(--line);background:var(--card2);color:var(--ink);line-height:1.7;resize:vertical"></textarea><button id="pp-copy" style="padding:13px;border-radius:999px;border:0;background:var(--acc);color:#fff;font-weight:700;cursor:pointer">复制提示词</button></div>';
let target='微信小程序';const out=el.querySelector('#pp-out'),inp=el.querySelector('#pp-in');
function gen(){out.value='你是一名资深产品与前端工程师。请'+inp.value+'（目标平台：'+target+'）。\n要求：\n1. 先说明页面结构与信息架构，再写代码；\n2. 核心流程完整闭环：入口→操作→反馈→结果→返回，禁止假按钮；\n3. 默认浅色，支持深色与跟随系统，触控目标≥44px；\n4. 数据本地持久化，演示数据明确标注，不接真实支付；\n5. 完成后实际运行测试，报告已实现/未实现/待真机验证项。';}
inp.oninput=gen;el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{target=b.dataset.t;el.querySelectorAll('[data-t]').forEach(x=>{x.style.background='var(--card)';x.style.color='var(--ink)';});b.style.background='var(--acc)';b.style.color='#fff';gen();});
el.querySelector('#pp-copy').onclick=()=>ctx.copy(out.value);gen();
return{update(){},destroy(){}};},
'copywriter':function(el,p,ctx){el.innerHTML='<div style="padding:22px;display:flex;flex-direction:column;gap:14px"><div style="color:var(--sub)">本地模板生成 · 输入产品或主题</div><input id="cw-in" value="校园二手教材" style="padding:13px 16px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:16px"><div id="cw-out" style="display:flex;flex-direction:column;gap:10px"></div></div>';
const inp=el.querySelector('#cw-in'),out=el.querySelector('#cw-out');
function gen(){const t=inp.value||'好物';const lines=['【标题】'+t+'，学长学姐都在用的省钱打开方式','【卖点】成色看得见、价格说得清、校内面交更安心——'+t+'就该这样买。','【朋友圈】出'+t+'，需要的同学私我，先到先得，图书馆门口面交。','【短句】让闲置流动起来，让'+t+'找到新主人。'];
out.innerHTML=lines.map(l=>'<div style="padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--card);line-height:1.65;cursor:pointer" title="点击复制">'+l+'</div>').join('');
out.querySelectorAll('div').forEach(d=>d.onclick=()=>ctx.copy(d.textContent));}
inp.oninput=gen;gen();return{update(){},destroy(){}};},
'code-explain':function(el,p,ctx){el.innerHTML='<div style="padding:22px;display:flex;flex-direction:column;gap:14px"><div style="color:var(--sub)">本地规则分析 · 粘贴代码生成说明结构</div><textarea id="ce-in" rows="6" style="padding:14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-family:monospace" placeholder="粘贴代码…">function add(a,b){ return a+b; }\nconst list=[1,2,3].map(x=>x*2);</textarea><button id="ce-go" style="padding:13px;border-radius:999px;border:0;background:var(--acc);color:#fff;font-weight:700;cursor:pointer">生成说明</button><div id="ce-out" style="line-height:1.8"></div></div>';
el.querySelector('#ce-go').onclick=()=>{const code=el.querySelector('#ce-in').value;const lines=code.split('\n').filter(l=>l.trim());
const fns=[...code.matchAll(/function\s+(\w+)|const\s+(\w+)\s*=/g)].map(m=>m[1]||m[2]);
el.querySelector('#ce-out').innerHTML='<b>结构概览</b>：共 '+lines.length+' 行有效代码'+(fns.length?'，定义了 '+fns.join('、'):'')+'。<br><b>逐行说明</b>：<br>'+lines.slice(0,8).map((l,i)=>(i+1)+'. <code>'+l.trim().slice(0,60).replace(/</g,'&lt;')+'</code>').join('<br>')+'<br><b>建议</b>：补充参数校验与异常处理，并为核心函数写单元测试。';};
return{update(){},destroy(){}};},
'workflow-designer':function(el,p,ctx){let nodes=['需求收集','方案设计','开发实现','测试验收','发布上线'];
function render(){el.innerHTML='<div style="padding:22px"><div style="color:var(--sub);margin-bottom:16px">点击节点改名，增删节点生成流程清单</div><div style="display:flex;flex-direction:column;align-items:center;gap:0">'
+nodes.map((n,i)=>'<div style="display:flex;align-items:center;gap:10px"><button data-n="'+i+'" style="padding:13px 30px;border-radius:16px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;cursor:pointer;min-width:190px">'+(i+1)+'. '+n+'</button><button data-del="'+i+'" style="width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:#e11d48;cursor:pointer">×</button></div>'+(i<nodes.length-1?'<div style="width:2px;height:22px;background:var(--acc)"></div>':'')).join('')
+'</div><div style="display:flex;gap:10px;justify-content:center;margin-top:20px"><button id="wf-add" style="padding:11px 22px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer">添加节点</button><button id="wf-copy" style="padding:11px 22px;border-radius:999px;border:0;background:var(--acc);color:#fff;font-weight:700;cursor:pointer">复制流程清单</button></div></div>';
el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const v=prompt('节点名称',nodes[+b.dataset.n]);if(v){nodes[+b.dataset.n]=v;render();}});
el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{nodes.splice(+b.dataset.del,1);render();});
el.querySelector('#wf-add').onclick=()=>{nodes.push('新节点');render();};
el.querySelector('#wf-copy').onclick=()=>ctx.copy('工作流：\n'+nodes.map((n,i)=>(i+1)+'. '+n+'（负责人/输入/输出/验收待填）').join('\n'));}
render();return{update(){},destroy(){}};},
'sunset-scarf':function(el,p,ctx){
p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
var state={colors:clamp(Math.round(p.colors||4),3,8),repeats:clamp(Math.round(p.repeats||3),1,6),rows:clamp(Math.round(p.rows||101),12,300),band:0.47,bandH:0.70,order:[],sampled:[],isExample:true};
function resetOrder(){state.order=[];for(var i=0;i<state.colors;i++)state.order.push(i);}
resetOrder();
if(!document.getElementById('ss-style')){var st=document.createElement('style');st.id='ss-style';st.textContent=[
'.ss-root{height:100%;overflow:auto;padding:14px;background:linear-gradient(180deg,rgba(240,118,74,.10),transparent 240px);color:var(--ink,#141a2e)}',
'.ss-wrap{max-width:640px;margin:0 auto}',
'.ss-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:2px 0 12px}',
'.ss-head b{font-size:19px}.ss-head span{color:var(--sub,#5b6a8c);font-size:13.5px}',
'.ss-badge{margin-left:auto;font-size:12px;font-weight:700;color:#9a3412;background:rgba(240,118,74,.16);padding:5px 10px;border-radius:999px}',
'.ss-main{display:flex;gap:14px;align-items:flex-start}',
'.ss-photo{flex:1.35;min-width:0;position:relative}',
'.ss-photo canvas{width:100%;display:block;border-radius:18px;box-shadow:0 14px 34px rgba(60,30,60,.22)}',
'.ss-band{position:absolute;left:8px;right:8px;border:2px solid rgba(255,255,255,.95);border-radius:14px;background:rgba(255,255,255,.07);box-shadow:0 0 0 1px rgba(20,10,40,.35),inset 0 0 24px rgba(255,255,255,.12);cursor:grab;touch-action:none;display:flex;flex-direction:column;overflow:hidden}',
'.ss-band:active{cursor:grabbing}.ss-band:focus-visible{outline:3px solid var(--acc,#5b5bd6);outline-offset:2px}',
'.ss-band-seg{flex:1;border-bottom:1px dashed rgba(255,255,255,.55);position:relative}',
'.ss-band-seg:last-child{border-bottom:0}',
'.ss-band-seg i{position:absolute;left:6px;top:3px;font-style:normal;font-size:11px;font-weight:800;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.65)}',
'.ss-band-seg.on{background:rgba(255,255,255,.28)}',
'.ss-band-handle{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(20,16,40,.72);color:#fff;font-size:12px;font-weight:700;padding:6px 12px;border-radius:999px;pointer-events:none;white-space:nowrap;backdrop-filter:blur(6px)}',
'.ss-scarf-box{width:34%;max-width:168px;min-width:96px;flex:none}',
'.ss-scarf{border-radius:14px;overflow:hidden;box-shadow:0 16px 36px rgba(60,30,60,.25);display:flex;flex-direction:column;border:1px solid rgba(20,10,40,.14)}',
'.ss-stripe{position:relative;transition:filter .15s;background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 2px,transparent 2px 7px),repeating-linear-gradient(0deg,rgba(0,0,0,.10) 0 1px,transparent 1px 5px)}',
'.ss-stripe.on{filter:brightness(1.22) saturate(1.25);box-shadow:inset 0 0 0 2px #fff}',
'.ss-fringe{height:24px}',
'.ss-cap{margin-top:8px;text-align:center;color:var(--sub,#5b6a8c);font-size:12.5px}',
'.ss-summary{margin:14px 0 4px;background:var(--card,#fff);border:1px solid var(--line,#e2e7f2);border-radius:16px;padding:13px 16px;display:flex;gap:8px 16px;flex-wrap:wrap;align-items:center;box-shadow:0 8px 24px rgba(30,40,90,.07)}',
'.ss-summary b{font-size:15.5px}.ss-summary span{color:var(--sub,#5b6a8c);font-size:13.5px}',
'.ss-ok{color:#15803d;font-weight:800}',
'.ss-row{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0;align-items:center}',
'.ss-btn{min-height:46px;padding:11px 18px;border-radius:999px;border:1px solid var(--line,#e2e7f2);background:var(--card,#fff);color:var(--ink,#141a2e);font-weight:700;font-size:14.5px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}',
'.ss-btn:active{transform:scale(.97)}',
'.ss-btn.primary{background:linear-gradient(90deg,#e85d3d,#b83a5e);color:#fff;border:0}',
'.ss-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:6px 0}',
'.ss-ctl{background:var(--card,#fff);border:1px solid var(--line,#e2e7f2);border-radius:16px;padding:12px 14px}',
'.ss-ctl label{display:block;color:var(--sub,#5b6a8c);font-size:13px;margin-bottom:8px;font-weight:700}',
'.ss-step{display:flex;align-items:center;gap:8px}',
'.ss-step button{width:44px;height:44px;flex:none;border-radius:50%;border:1px solid var(--line,#e2e7f2);background:var(--card2,#eef1f8);color:var(--ink,#141a2e);font-size:19px;cursor:pointer}',
'.ss-step output{flex:1;text-align:center;font-size:19px;font-weight:800;font-variant-numeric:tabular-nums}',
'.ss-step input{flex:1;min-width:0;height:44px;text-align:center;font-size:18px;font-weight:800;border:1px solid var(--line,#e2e7f2);border-radius:12px;background:var(--card,#fff);color:var(--ink,#141a2e)}',
'.ss-slider{width:100%;height:44px;accent-color:#e85d3d}',
'.ss-hint{min-height:22px;color:#b45309;font-size:13.5px;font-weight:600}',
'.ss-order{display:flex;flex-direction:column;gap:8px;margin:8px 0}',
'.ss-ocol{display:flex;align-items:center;gap:10px;background:var(--card,#fff);border:1px solid var(--line,#e2e7f2);border-radius:14px;padding:7px 10px 7px 14px}',
'.ss-sw{width:38px;height:38px;border-radius:10px;flex:none;border:1px solid rgba(0,0,0,.14);background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 2px,transparent 2px 6px)}',
'.ss-ocol b{font-size:14.5px}.ss-ocol span{color:var(--sub,#5b6a8c);font-size:13px}',
'.ss-ocol .sp{flex:1}',
'.ss-move{width:44px;height:44px;border-radius:50%;border:1px solid var(--line,#e2e7f2);background:var(--card2,#eef1f8);color:var(--ink,#141a2e);cursor:pointer;font-size:16px}',
'.ss-move:disabled{opacity:.35;cursor:default}',
'.ss-seglist{color:var(--sub,#5b6a8c);font-size:13.5px;line-height:1.9;word-break:break-all}',
'.ss-note{color:var(--sub,#5b6a8c);font-size:13px;line-height:1.75}',
'.ss-foot{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0 8px}',
'.ss-foot a{min-height:44px;display:inline-flex;align-items:center;padding:10px 16px;border-radius:999px;border:1px solid var(--line,#e2e7f2);background:var(--card,#fff);color:var(--ink,#141a2e);font-size:13.5px;font-weight:600;text-decoration:none}',
'@media(max-width:430px){.ss-root{padding:11px}.ss-main{gap:10px}.ss-scarf-box{min-width:86px}.ss-head b{font-size:17px}.ss-badge{margin-left:0}}'
].join('');document.head.appendChild(st);}
el.innerHTML='<div class="ss-root"><div class="ss-wrap">'
+'<div class="ss-head"><b>拖动取色带，把晚霞织成围巾</b><span>颜色立刻织进条纹，导出能照着织的图纸</span><span class="ss-badge">图纸行数严格对齐</span></div>'
+'<div class="ss-main"><div class="ss-photo"><canvas class="ss-canvas" width="720" height="540" aria-label="取色照片"></canvas>'
+'<div class="ss-band" tabindex="0" role="slider" aria-label="取色带位置，上下方向键移动" aria-valuemin="0" aria-valuemax="100"><span class="ss-band-handle">取色带 · 上下拖动</span></div></div>'
+'<div class="ss-scarf-box"><div class="ss-scarf" aria-label="围巾预览"></div><div class="ss-fringe"></div><div class="ss-cap">围巾预览 · 条纹按行数成比例</div></div></div>'
+'<div class="ss-summary" data-testid="ss-summary"></div>'
+'<div class="ss-row"><label class="ss-btn"><input type="file" class="ss-file" accept="image/*" hidden>换一张照片</label>'
+'<button type="button" class="ss-btn ss-example">用回示例晚霞</button>'
+'<button type="button" class="ss-btn primary ss-export">导出纯图纸 PNG</button>'
+'<button type="button" class="ss-btn ss-copy">复制色值与行数</button></div>'
+'<div class="ss-controls">'
+'<div class="ss-ctl"><label>取色带位置</label><input type="range" class="ss-band-range ss-slider" min="0" max="100" value="50" aria-label="取色带位置"></div>'
+'<div class="ss-ctl"><label>色数（循环单元）</label><div class="ss-step"><button type="button" class="ss-colors-dec" aria-label="减少色数">−</button><output class="ss-colors-out"></output><button type="button" class="ss-colors-inc" aria-label="增加色数">+</button></div></div>'
+'<div class="ss-ctl"><label>整组循环次数</label><div class="ss-step"><button type="button" class="ss-rep-dec" aria-label="减少循环次数">−</button><output class="ss-rep-out"></output><button type="button" class="ss-rep-inc" aria-label="增加循环次数">+</button></div></div>'
+'<div class="ss-ctl"><label>总行数（12–300）</label><div class="ss-step"><button type="button" class="ss-rows-dec" aria-label="总行数减一">−</button><input type="number" class="ss-rows-in" min="12" max="300" inputmode="numeric" aria-label="总行数"><button type="button" class="ss-rows-inc" aria-label="总行数加一">+</button></div></div>'
+'</div><div class="ss-hint" aria-live="polite"></div>'
+'<div class="ss-head" style="margin-top:10px"><b style="font-size:16px">条纹顺序</b><span class="ss-cycle-note"></span></div>'
+'<div class="ss-order"></div>'
+'<div class="ss-row"><button type="button" class="ss-btn ss-reverse">反序（只反循环单元）</button><button type="button" class="ss-btn ss-restore">恢复自上而下</button></div>'
+'<p class="ss-seglist"></p>'
+'<p class="ss-note">取色方式：取色带等分为色数段，每段取饱和度较高的一簇像素平均，保住晚霞的颜色不发灰。照片只在本机浏览器处理、不上传；过高照片居中裁切取色。导出的纯图纸默认不带原照片。智能配色是生成配色方案，本作是把一张照片织成可施工的图纸。</p>'
+'<div class="ss-foot"><a href="#/p/palette-lab">相关作品：智能配色工作台</a>'
+'<a href="https://github.com/jk1186439-dotcom/minilab-web" target="_blank" rel="noopener">给作品集点 Star</a>'
+'<a href="https://github.com/jk1186439-dotcom" target="_blank" rel="noopener">在 GitHub 关注作者</a></div>'
+'</div></div>';
var q=function(s){return el.querySelector(s);};
var canvas=q('.ss-canvas'),band=q('.ss-band'),scarf=q('.ss-scarf'),fringe=q('.ss-fringe'),summary=q('.ss-summary'),hint=q('.ss-hint');
var objUrl=null,rafId=0;
function hex(c){return '#'+c.map(function(v){return clamp(Math.round(v),0,255).toString(16).padStart(2,'0');}).join('').toUpperCase();}
function allocate(rows,segs){var base=Math.floor(rows/segs),rem=rows-base*segs,out=[];for(var i=0;i<segs;i++)out.push(base);
for(var k=0;k<rem;k++){out[Math.floor((k+0.5)*segs/rem)]++;}return{base:base,rem:rem,list:out};}
function orderedColors(){return state.order.map(function(i){return state.sampled[i];}).filter(Boolean);}
function segmentRows(){return allocate(state.rows,state.colors*state.repeats);}
function drawExample(){canvas.width=720;canvas.height=540;var g=canvas.getContext('2d',{willReadFrequently:true});
var sky=g.createLinearGradient(0,0,0,340);sky.addColorStop(0,'#3b2a6e');sky.addColorStop(.38,'#9c3862');sky.addColorStop(.68,'#e85d3d');sky.addColorStop(1,'#ffd29d');
g.fillStyle=sky;g.fillRect(0,0,720,340);
var sun=g.createRadialGradient(360,318,8,360,318,120);sun.addColorStop(0,'rgba(255,246,200,1)');sun.addColorStop(.32,'rgba(255,196,110,.95)');sun.addColorStop(1,'rgba(255,150,80,0)');
g.fillStyle=sun;g.beginPath();g.arc(360,318,120,0,7);g.fill();
g.fillStyle='#ffe9b8';g.beginPath();g.arc(360,322,46,0,7);g.fill();
g.fillStyle='rgba(62,32,84,.55)';
[[120,96,190,26],[470,72,230,22],[210,168,260,24],[540,196,190,20],[90,238,170,18]].forEach(function(c){g.beginPath();g.ellipse(c[0],c[1],c[2]/2,c[3]/2,0,0,7);g.fill();});
g.fillStyle='rgba(255,170,120,.5)';
[[300,140,220,16],[120,282,240,14],[560,262,200,14]].forEach(function(c){g.beginPath();g.ellipse(c[0],c[1],c[2]/2,c[3]/2,0,0,7);g.fill();});
var sea=g.createLinearGradient(0,340,0,540);sea.addColorStop(0,'#7a4a63');sea.addColorStop(.25,'#33506e');sea.addColorStop(1,'#16283f');
g.fillStyle=sea;g.fillRect(0,340,720,200);
for(var i=0;i<46;i++){var y=348+i*4.2,w=26+((i*37)%70),x=360-w/2+((i*53)%41)-20;
g.fillStyle='rgba(255,'+(170-(i%5)*12)+',110,'+(0.55-i*0.009)+')';g.fillRect(x,y,w,2.4);}
g.strokeStyle='rgba(40,24,64,.8)';g.lineWidth=2.4;g.lineCap='round';
[[150,120],[196,104],[560,132]].forEach(function(b){g.beginPath();g.moveTo(b[0]-13,b[1]);g.quadraticCurveTo(b[0]-4,b[1]-8,b[0],b[1]);g.quadraticCurveTo(b[0]+4,b[1]-8,b[0]+13,b[1]);g.stroke();});
state.isExample=true;}
function sample(){var g=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
var top=clamp((state.band-state.bandH/2)*H,0,H-2),bh=Math.min(state.bandH*H,H-top);
var data;try{data=g.getImageData(0,Math.floor(top),W,Math.ceil(bh));}catch(e){return;}
var segH=data.height/state.colors,out=[];
for(var s=0;s<state.colors;s++){var px=[];
for(var y=Math.floor(s*segH);y<Math.floor((s+1)*segH);y+=3){for(var x=0;x<W;x+=6){var o=(y*W+x)*4;
var r=data.data[o],gg=data.data[o+1],b=data.data[o+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);
px.push([r,gg,b,mx===0?0:(mx-mn)/mx]);}}
px.sort(function(a,b){return b[3]-a[3];});
var take=Math.max(1,Math.floor(px.length*0.3)),sr=0,sg=0,sb=0;
for(var i=0;i<take;i++){sr+=px[i][0];sg+=px[i][1];sb+=px[i][2];}
out.push([sr/take,sg/take,sb/take]);}
state.sampled=out;}
function syncBand(){var top=(state.band-state.bandH/2)*100;band.style.top=top+'%';band.style.height=(state.bandH*100)+'%';
band.setAttribute('aria-valuenow',Math.round(state.band*100));
var segs=band.querySelectorAll('.ss-band-seg');
if(segs.length!==state.colors){band.querySelectorAll('.ss-band-seg').forEach(function(n){n.remove();});
for(var i=0;i<state.colors;i++){var d=document.createElement('div');d.className='ss-band-seg';d.innerHTML='<i>'+(i+1)+'</i>';band.insertBefore(d,band.querySelector('.ss-band-handle'));}}
q('.ss-band-range').value=Math.round(state.band*100);}
function render(){sample();syncBand();
var cols=orderedColors(),alloc=segmentRows(),segs=state.colors*state.repeats;
var photoH=canvas.clientHeight||260,scarfH=clamp(photoH,190,420);
scarf.style.height=scarfH+'px';
var html='';for(var r=0;r<state.repeats;r++){for(var i=0;i<state.colors;i++){var idx=r*state.colors+i;
html+='<div class="ss-stripe" data-pos="'+i+'" title="第'+(idx+1)+'段 · '+alloc.list[idx]+'行" style="background-color:'+hex(cols[i]||[200,200,200])+';height:'+(alloc.list[idx]/state.rows*100)+'%"></div>';}}
scarf.innerHTML=html;
fringe.style.background='repeating-linear-gradient(90deg,'+cols.map(function(c,i){return hex(c)+' '+(i*9)+'px '+(i*9+5)+'px,transparent '+(i*9+5)+'px '+(i*9+9)+'px';}).join(',')+')';
fringe.style.webkitMaskImage='linear-gradient(180deg,#000 55%,transparent)';fringe.style.maskImage='linear-gradient(180deg,#000 55%,transparent)';
summary.dataset.segments=segs;summary.dataset.total=state.rows;summary.dataset.rowsList=alloc.list.join(',');
summary.innerHTML='<b>'+state.colors+' 色 · 整组循环 '+state.repeats+' 次 · 共 '+segs+' 段 · '+state.rows+' 行</b>'
+'<span>基础 '+alloc.base+' 行/段'+(alloc.rem?'，'+alloc.rem+' 段 +1 行（均匀分散）':'，正好整除')+'</span>'
+'<span class="ss-ok">合计 '+alloc.list.reduce(function(a,b){return a+b;},0)+' 行 ✓ 与设置一致</span>';
q('.ss-colors-out').textContent=state.colors;q('.ss-rep-out').textContent=state.repeats;
var rowsIn=q('.ss-rows-in');if(document.activeElement!==rowsIn)rowsIn.value=state.rows;
q('.ss-cycle-note').textContent='循环单元：'+state.order.map(function(v,i){return '色'+(i+1);}).join(' → ')+'，整组循环 '+state.repeats+' 次';
var totals=cols.map(function(_,i){var t=0;for(var r2=0;r2<state.repeats;r2++)t+=alloc.list[r2*state.colors+i];return t;});
q('.ss-order').innerHTML=cols.map(function(c,i){return '<div class="ss-ocol"><span class="ss-sw" style="background-color:'+hex(c)+'"></span>'
+'<b>色'+(i+1)+' '+hex(c)+'</b><span>共 '+totals[i]+' 行</span><span class="sp"></span>'
+'<button type="button" class="ss-move" data-up="'+i+'" aria-label="色'+(i+1)+'上移" '+(i===0?'disabled':'')+'>↑</button>'
+'<button type="button" class="ss-move" data-down="'+i+'" aria-label="色'+(i+1)+'下移" '+(i===cols.length-1?'disabled':'')+'>↓</button></div>';}).join('');
el.querySelectorAll('[data-up]').forEach(function(b){b.onclick=function(){var i=+b.dataset.up;var t=state.order[i-1];state.order[i-1]=state.order[i];state.order[i]=t;render();};});
el.querySelectorAll('[data-down]').forEach(function(b){b.onclick=function(){var i=+b.dataset.down;var t=state.order[i+1];state.order[i+1]=state.order[i];state.order[i]=t;render();};});
q('.ss-seglist').textContent='逐段行数：'+alloc.list.map(function(v,i){return (i+1)+'段 '+v+'行';}).join(' · ');
p.colors=state.colors;p.repeats=state.repeats;p.rows=state.rows;}
function setHint(msg){hint.textContent=msg||'';}
function ensureRows(){var segs=state.colors*state.repeats;
if(state.rows<segs){state.rows=segs;setHint('每段至少 1 行：共 '+segs+' 段，总行数已按下限设为 '+segs+' 行。');return true;}return false;}
function scheduleRender(){if(rafId)return;rafId=requestAnimationFrame(function(){rafId=0;render();});}
var drag=null;
band.addEventListener('pointerdown',function(e){drag={y:e.clientY,band:state.band};band.setPointerCapture(e.pointerId);e.preventDefault();});
band.addEventListener('pointermove',function(e){var rect=canvas.getBoundingClientRect();
var relY=(e.clientY-rect.top)/rect.height;
var segIdx=clamp(Math.floor((relY-(state.band-state.bandH/2))/state.bandH*state.colors),0,state.colors-1);
band.querySelectorAll('.ss-band-seg').forEach(function(n,i){n.classList.toggle('on',i===segIdx);});
scarf.querySelectorAll('.ss-stripe').forEach(function(n){n.classList.toggle('on',+n.dataset.pos===segIdx);});
if(!drag)return;state.band=clamp(drag.band+(e.clientY-drag.y)/rect.height,state.bandH/2,1-state.bandH/2);scheduleRender();});
function endDrag(){drag=null;band.querySelectorAll('.ss-band-seg.on').forEach(function(n){n.classList.remove('on');});
scarf.querySelectorAll('.ss-stripe.on').forEach(function(n){n.classList.remove('on');});}
band.addEventListener('pointerup',endDrag);band.addEventListener('pointercancel',endDrag);band.addEventListener('pointerleave',function(){if(!drag)endDrag();});
band.addEventListener('keydown',function(e){if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();
state.band=clamp(state.band+(e.key==='ArrowDown'?0.03:-0.03),state.bandH/2,1-state.bandH/2);render();}});
canvas.addEventListener('click',function(e){var rect=canvas.getBoundingClientRect();
state.band=clamp((e.clientY-rect.top)/rect.height,state.bandH/2,1-state.bandH/2);render();});
q('.ss-band-range').addEventListener('input',function(e){state.band=clamp(+e.target.value/100,state.bandH/2,1-state.bandH/2);scheduleRender();});
function stepColors(d){state.colors=clamp(state.colors+d,3,8);resetOrder();if(!ensureRows())setHint('');render();}
function stepReps(d){state.repeats=clamp(state.repeats+d,1,6);if(!ensureRows())setHint('');render();}
function setRows(v,fromInput){if(!isFinite(v)){setHint('总行数请输入数字，已恢复为 '+state.rows+' 行。');render();return;}
var nv=clamp(Math.round(v),12,300);state.rows=nv;
if(nv!==Math.round(v))setHint('总行数范围 12–300，已设为 '+nv+' 行。');
else if(!ensureRows())setHint('');
render();}
q('.ss-colors-dec').onclick=function(){stepColors(-1);};q('.ss-colors-inc').onclick=function(){stepColors(1);};
q('.ss-rep-dec').onclick=function(){stepReps(-1);};q('.ss-rep-inc').onclick=function(){stepReps(1);};
q('.ss-rows-dec').onclick=function(){setRows(state.rows-1);};q('.ss-rows-inc').onclick=function(){setRows(state.rows+1);};
q('.ss-rows-in').addEventListener('change',function(e){setRows(parseFloat(e.target.value),true);});
q('.ss-reverse').onclick=function(){state.order.reverse();render();};
q('.ss-restore').onclick=function(){resetOrder();render();};
q('.ss-example').onclick=function(){drawExample();setHint('');render();ctx.toast('已用回示例晚霞');};
q('.ss-file').addEventListener('change',function(e){var f=e.target.files&&e.target.files[0];e.target.value='';
if(!f)return;
if(!/^image\//.test(f.type)){setHint('这个文件不是图片，已保留原来的图。');ctx.toast('请选择图片文件');return;}
if(f.size>12*1024*1024){setHint('图片超过 12MB，已保留原来的图。换一张小一点的试试。');ctx.toast('图片太大了');return;}
function drawImg(img,w,h){var targetH=clamp(Math.round(720*h/w),360,900);
canvas.width=720;canvas.height=targetH;var g=canvas.getContext('2d');
var scale=Math.max(720/w,targetH/h),dw=w*scale,dh=h*scale;
g.drawImage(img,(720-dw)/2,(targetH-dh)/2,dw,dh);
state.isExample=false;setHint('');render();ctx.toast('照片已织进围巾（只在本机处理）');}
if(window.createImageBitmap){createImageBitmap(f,{imageOrientation:'from-image'}).then(function(bmp){drawImg(bmp,bmp.width,bmp.height);if(bmp.close)bmp.close();})
.catch(function(){fallback();});}else fallback();
function fallback(){if(objUrl)URL.revokeObjectURL(objUrl);objUrl=URL.createObjectURL(f);
var img=new Image();img.onload=function(){drawImg(img,img.naturalWidth,img.naturalHeight);};
img.onerror=function(){setHint('这张图片读不出来，已保留原来的图。');};img.src=objUrl;}});
function patternText(){var cols=orderedColors(),alloc=segmentRows();
var totals=cols.map(function(_,i){var t=0;for(var r=0;r<state.repeats;r++)t+=alloc.list[r*state.colors+i];return t;});
return '《把晚霞织成围巾》图纸\n循环单元 '+state.colors+' 色，整组循环 '+state.repeats+' 次，共 '+(state.colors*state.repeats)+' 段，总行数 '+state.rows+' 行\n'
+cols.map(function(c,i){return '色'+(i+1)+' '+hex(c)+'（共 '+totals[i]+' 行）';}).join('\n')
+'\n逐段行数：'+alloc.list.map(function(v,i){return '第'+(i+1)+'段 '+v+'行';}).join('，')
+'\n基础 '+alloc.base+' 行/段'+(alloc.rem?'，'+alloc.rem+' 段 +1 行均匀分散':'')+'，合计 '+state.rows+' 行 ✓';}
q('.ss-copy').onclick=function(){ctx.copy(patternText());};
q('.ss-export').onclick=function(){var cols=orderedColors(),alloc=segmentRows(),segs=state.colors*state.repeats;
var totals=cols.map(function(_,i){var t=0;for(var r=0;r<state.repeats;r++)t+=alloc.list[r*state.colors+i];return t;});
var W=1080,scarfH=720,segLines=Math.ceil(segs/2);
var tableH=70+state.colors*56+40+segLines*42+60;
var H=180+Math.max(scarfH,tableH)+150;
var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');if(!g.roundRect){g.roundRect=function(x,y,w,h){g.rect(x,y,w,h);};}
g.fillStyle='#fffaf4';g.fillRect(0,0,W,H);
g.fillStyle='#2b1a2e';var title='把晚霞织成围巾 · 纯图纸';var fs=52;
g.font='800 '+fs+'px sans-serif';while(g.measureText(title).width>W-140&&fs>30){fs-=4;g.font='800 '+fs+'px sans-serif';}
g.fillText(title,70,92);
g.font='400 30px sans-serif';g.fillStyle='#6b5a6e';
g.fillText(state.colors+' 色循环单元 × 整组循环 '+state.repeats+' 次 = '+segs+' 段 · 总行数 '+state.rows+' 行',70,142);
var sx=70,sy=180,sw=320;
g.save();g.beginPath();g.roundRect(sx,sy,sw,scarfH,22);g.clip();
var y=sy;for(var r2=0;r2<state.repeats;r2++){for(var i2=0;i2<state.colors;i2++){var idx=r2*state.colors+i2,hh=alloc.list[idx]/state.rows*scarfH;
g.fillStyle=hex(cols[i2]);g.fillRect(sx,y,sw,hh+1);
g.strokeStyle='rgba(255,255,255,.20)';g.lineWidth=2;
for(var lx=sx+8;lx<sx+sw;lx+=14){g.beginPath();g.moveTo(lx,y);g.lineTo(lx,y+hh);g.stroke();}
if(hh>=34){var lum=(cols[i2][0]*299+cols[i2][1]*587+cols[i2][2]*114)/1000;g.fillStyle=lum>165?'rgba(43,26,46,.92)':'rgba(255,255,255,.94)';g.font='700 25px sans-serif';
g.fillText('第'+(idx+1)+'段 · '+alloc.list[idx]+'行',sx+18,y+hh/2+9);}
y+=hh;}}
g.restore();
for(var fx=sx+6;fx<sx+sw-6;fx+=16){g.strokeStyle=hex(cols[Math.floor((fx-sx)/16)%state.colors]);g.lineWidth=5;
g.beginPath();g.moveTo(fx,sy+scarfH+4);g.lineTo(fx,sy+scarfH+44);g.stroke();}
var tx=450,ty=180;g.fillStyle='#2b1a2e';g.font='800 34px sans-serif';g.fillText('颜色表',tx,ty+34);ty+=64;
cols.forEach(function(c,i){g.fillStyle=hex(c);g.beginPath();g.roundRect(tx,ty,64,42,10);g.fill();
g.fillStyle='#2b1a2e';g.font='700 29px sans-serif';g.fillText('色'+(i+1)+'  '+hex(c),tx+82,ty+32);
g.font='400 27px sans-serif';g.fillStyle='#6b5a6e';g.fillText('共 '+totals[i]+' 行',tx+390,ty+32);ty+=56;});
ty+=26;g.fillStyle='#2b1a2e';g.font='800 34px sans-serif';g.fillText('逐段行数',tx,ty+34);ty+=70;
g.font='400 28px sans-serif';
alloc.list.forEach(function(v,i){var cx=tx+(i%2)*280,cy=ty+Math.floor(i/2)*42;
g.fillStyle=hex(cols[i%state.colors]);g.beginPath();g.roundRect(cx,cy-24,26,26,6);g.fill();
g.fillStyle='#2b1a2e';g.fillText('第'+(i+1)+'段 '+v+'行',cx+38,cy);});
g.font='700 29px sans-serif';g.fillStyle='#15803d';
g.fillText('基础 '+alloc.base+' 行/段'+(alloc.rem?'，'+alloc.rem+' 段 +1 行均匀分散':'，正好整除')+' · 合计 '+state.rows+' 行 ✓ 与设置一致',70,H-52);
function done(url){var a=document.createElement('a');a.href=url;a.download='sunset-scarf-pattern.png';
document.body.appendChild(a);a.click();a.remove();ctx.toast('纯图纸已导出（不带原照片）');}
if(cv.toBlob)cv.toBlob(function(b){if(b){var u=URL.createObjectURL(b);done(u);setTimeout(function(){URL.revokeObjectURL(u);},4000);}else done(cv.toDataURL('image/png'));},'image/png');
else done(cv.toDataURL('image/png'));};
drawExample();ensureRows();render();
var ro=null;if(window.ResizeObserver){ro=new ResizeObserver(function(){scheduleRender();});ro.observe(canvas);}
return{update:function(np){if(!np)return;var changed=false;
if(np.colors&&clamp(Math.round(np.colors),3,8)!==state.colors){state.colors=clamp(Math.round(np.colors),3,8);resetOrder();changed=true;}
if(np.repeats&&clamp(Math.round(np.repeats),1,6)!==state.repeats){state.repeats=clamp(Math.round(np.repeats),1,6);changed=true;}
if(np.rows&&clamp(Math.round(np.rows),12,300)!==state.rows){state.rows=clamp(Math.round(np.rows),12,300);changed=true;}
if(changed){ensureRows();render();}},
destroy:function(){if(ro)ro.disconnect();if(objUrl)URL.revokeObjectURL(objUrl);if(rafId)cancelAnimationFrame(rafId);},
allocate:allocate,patternText:patternText};}
,
'serve-together':function(el,p,ctx){
p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
var CAP={h:1,b:2,o:1,n:999},RESNAME={h:"需动手",b:"占灶眼",o:"占烤箱",n:"不用管",hb:"动手+灶眼"},RESCOLOR={h:"#f0764a",b:"#dc2626",o:"#7c3aed",n:"#22c55e",hb:"#b91c1c"};
var DISHES=[
{id:"ribs",name:"红烧排骨",color:"#c2410c",hold:20,steps:[["备菜、排骨泡水",10,"h"],["焯水去沫",5,"hb"],["炒糖色、下排骨上色",8,"hb"],["小火炖煮",35,"b"],["大火收汁",6,"hb"],["装盘上桌",2,"h"]]},
{id:"greens",name:"清炒时蔬",color:"#16a34a",hold:5,steps:[["洗菜切配、拍蒜",8,"h"],["热锅爆香蒜末",2,"hb"],["大火快炒调味",4,"hb"],["装盘上桌",1,"h"]]},
{id:"egg-soup",name:"番茄蛋汤",color:"#ea580c",hold:15,steps:[["切番茄、打蛋",6,"h"],["炒番茄出汁",5,"hb"],["加水煮开",6,"b"],["淋蛋液、调味",3,"hb"],["盛汤上桌",1,"h"]]},
{id:"cola-wings",name:"可乐鸡翅",color:"#92400e",hold:15,steps:[["鸡翅改刀、备姜片",8,"h"],["煎至两面金黄",8,"hb"],["加可乐炖煮",18,"b"],["大火收汁",5,"hb"],["装盘上桌",1,"h"]]},
{id:"broccoli",name:"蒜蓉西兰花",color:"#15803d",hold:8,steps:[["切分、洗净、切蒜",7,"h"],["焯水断生",3,"hb"],["蒜蓉快炒",4,"hb"],["装盘上桌",1,"h"]]},
{id:"steamed-fish",name:"清蒸鲈鱼",color:"#0369a1",hold:5,steps:[["处理鱼身、塞姜葱",10,"h"],["水开后蒸鱼",9,"b"],["淋热油与蒸鱼豉油",3,"hb"],["上桌",1,"h"]]},
{id:"roast-chicken",name:"烤鸡腿",color:"#b45309",hold:15,steps:[["鸡腿划口、抹腌料",10,"h"],["腌制等待",20,"n"],["预热烤箱",8,"o"],["烘烤",28,"o"],["出炉静置",5,"n"],["装盘上桌",2,"h"]]},
{id:"tomato-egg",name:"番茄炒蛋",color:"#dc2626",hold:8,steps:[["切番茄、打蛋",6,"h"],["炒蛋盛出",4,"hb"],["炒番茄、合炒调味",5,"hb"],["装盘上桌",1,"h"]]},
{id:"mapo",name:"麻婆豆腐",color:"#991b1b",hold:10,steps:[["切豆腐、备肉末调料",8,"h"],["炒肉末与豆瓣酱",6,"hb"],["加水烧豆腐入味",10,"b"],["勾芡、撒花椒面",3,"hb"],["装盘上桌",1,"h"]]},
{id:"cucumber",name:"凉拌黄瓜",color:"#65a30d",hold:30,steps:[["拍黄瓜、切配",6,"h"],["调汁拌匀",3,"h"],["冷藏入味",15,"n"],["装盘上桌",1,"h"]]},
{id:"rice",name:"米饭",color:"#a16207",hold:30,steps:[["淘米、加水",4,"h"],["电饭煲煮饭",35,"n"],["焖饭",10,"n"],["盛饭上桌",2,"h"]]},
{id:"roast-potato",name:"蒜香烤土豆",color:"#7c2d12",hold:15,steps:[["土豆切块、拌油盐蒜粉",8,"h"],["预热烤箱",8,"o"],["烘烤至金黄",30,"o"],["撒香料、装盘",2,"h"]]}];
var state={selected:["ribs","greens","egg-soup"],serve:Math.max(660,Math.min(1290,Math.round((p.serve||1110)/5)*5)),pace:1};
function fmt(m){m=((m%1440)+1440)%1440;var h=Math.floor(m/60),x=m%60;return (h<10?"0":"")+h+":"+(x<10?"0":"")+x}
function stepMins(s){return s[2].indexOf("h")>=0?Math.max(1,Math.ceil(s[1]*state.pace)):s[1]}
function total(d){return d.steps.reduce(function(a,s){return a+stepMins(s)},0)}
function schedule(selected,serve){
  function place(order){var occ={h:{},b:{},o:{}},placed=[];
    function fits(st,en,res){for(var i=0;i<res.length;i++){var r=res[i];if(r==="n")continue;for(var m=st;m<en;m++)if((occ[r][m]||0)>=CAP[r])return false}return true}
    order.forEach(function(d){var cursor=serve;
      for(var i=d.steps.length-1;i>=0;i--){var s=d.steps[i],dur=stepMins(s),end=cursor,g=0;
        while(!fits(end-dur,end,s[2])&&g<900){end--;g++}
        for(var m=end-dur;m<end;m++)for(var k=0;k<s[2].length;k++){var r=s[2][k];if(r!=="n")occ[r][m]=(occ[r][m]||0)+1}
        placed.push({dish:d,idx:i,name:s[0],res:s[2],start:end-dur,end:end});cursor=end-dur}});
    return placed}
  function score(placed){var earliest=Math.min.apply(null,placed.map(function(x){return x.start})),pen=0;
    selected.forEach(function(d){var last=Math.max.apply(null,placed.filter(function(x){return x.dish===d}).map(function(x){return x.end}));
      var early=serve-last;pen+=Math.max(0,early-d.hold)*3+early*0.5;
      var mine=placed.filter(function(x){return x.dish===d}).sort(function(a,b){return a.idx-b.idx});
      for(var i=1;i<mine.length;i++){var gap=mine[i].start-mine[i-1].end;pen+=gap*(i===mine.length-1?0.1:0.4)+(i===mine.length-1?Math.max(0,gap-d.hold)*1.2:0)}});
    return (serve-earliest)+pen}
  var best=null,bs=Infinity;
  (function perm(arr,rest){if(!rest.length){var pl=place(arr),sc=score(pl);if(sc<bs){bs=sc;best=pl}return}
    for(var i=0;i<rest.length;i++)perm(arr.concat(rest[i]),rest.slice(0,i).concat(rest.slice(i+1)))})([],selected);
  best.sort(function(a,b){return a.start-b.start||a.end-b.end});
  return best;
}
if(!document.getElementById('st-style')){var st=document.createElement('style');st.id='st-style';st.textContent=[
'.st-root{height:100%;overflow:auto;padding:14px;background:linear-gradient(180deg,rgba(240,118,74,.12),transparent 260px);color:var(--ink,#2b2118)}',
'.st-wrap{max-width:680px;margin:0 auto}',
'.st-head b{font-size:19px}.st-head span{display:block;color:var(--sub,#8a7460);font-size:13.5px;margin-top:4px;line-height:1.6}',
'.st-card{background:var(--card,#fff);border:1px solid var(--line,#eee0d0);border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 8px 24px rgba(146,84,20,.07)}',
'.st-big{font-size:15px;color:var(--sub,#8a7460)}.st-big b{display:block;font-size:40px;color:#c2410c;line-height:1.15;font-variant-numeric:tabular-nums}',
'.st-dishes{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:9px}',
'.st-dish{min-height:56px;text-align:left;border:1.5px solid var(--line,#eee0d0);background:var(--card,#fff);border-radius:14px;padding:9px 12px;cursor:pointer;color:inherit;font:inherit}',
'.st-dish[aria-pressed="true"]{border-color:#e85d3d;background:rgba(240,118,74,.12)}',
'.st-dish b{font-size:14.5px}.st-dish span{display:block;color:var(--sub,#8a7460);font-size:12px;margin-top:3px}',
'.st-band-row{display:grid;grid-template-columns:76px 1fr 48px;gap:9px;align-items:center;margin:8px 0;font-size:13px}',
'.st-band{position:relative;height:24px;background:rgba(180,120,60,.12);border-radius:8px;overflow:hidden}',
'.st-seg{position:absolute;top:3px;bottom:3px;border-radius:5px;min-width:3px;transition:left .35s,width .35s}',
'.st-step{display:flex;gap:10px;padding:9px 2px;border-bottom:1px dashed var(--line,#eee0d0);font-size:14px;line-height:1.55}',
'.st-step:last-child{border-bottom:0}.st-tm{font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}',
'.st-badge{font-size:11px;font-weight:800;padding:2px 7px;border-radius:99px;background:rgba(240,118,74,.16);color:#9a3412}',
'.st-btn{min-height:46px;padding:10px 17px;border-radius:999px;border:1px solid var(--line,#eee0d0);background:var(--card,#fff);color:inherit;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;font-size:14px}',
'.st-btn.primary{background:linear-gradient(90deg,#f0764a,#e85d3d);color:#fff;border:0}',
'.st-row{display:flex;gap:9px;flex-wrap:wrap;align-items:center}',
'.st-slider{width:100%;height:46px;accent-color:#e85d3d}',
'@media(max-width:430px){.st-dishes{grid-template-columns:1fr 1fr}.st-band-row{grid-template-columns:64px 1fr 44px}}'
].join('');document.head.appendChild(st)}
el.innerHTML='<div class="st-root"><div class="st-wrap">'
+'<div class="st-head"><b>几道菜同时上桌</b><span>选菜、拖开饭时间，拿到倒推到分钟的操作顺序表：双手同时只做一件事，两个灶眼和烤箱不打架。时长为家常估算。</span></div>'
+'<div class="st-card"><div class="st-row" style="justify-content:space-between"><div class="st-big">最早动手<b data-st="earliest">--:--</b></div>'
+'<div style="flex:1;min-width:200px"><label style="font-weight:800;font-size:14px">开饭时间 <output data-st="serve-out"></output></label>'
+'<input type="range" class="st-slider" data-st="serve" min="660" max="1290" step="5" aria-label="开饭时间"></div></div></div>'
+'<div class="st-card"><b>今晚做哪几道？</b><span data-st="count" style="color:#c2410c;font-weight:700"></span><div class="st-dishes" data-st="dishes" style="margin-top:10px"></div></div>'
+'<div class="st-card"><b>每道菜占用的时段</b><div data-st="bands" style="margin-top:6px"></div></div>'
+'<div class="st-card"><b>照着做：操作顺序表</b><div data-st="steps" style="margin-top:6px"></div></div>'
+'<div class="st-row"><button type="button" class="st-btn primary" data-st="copy">复制文字版顺序表</button>'
+'<a class="st-btn" data-st="direct" target="_blank" rel="noopener">打开直达页（导出 PNG）</a></div>'
+'</div></div>';
var current=[];
function q(s){return el.querySelector('[data-st="'+s+'"]')}
function render(){
  q('dishes').innerHTML=DISHES.map(function(d){var on=state.selected.indexOf(d.id)>=0;
    return '<button type="button" class="st-dish" data-id="'+d.id+'" aria-pressed="'+on+'"><b style="color:'+d.color+'">●</b> <b>'+d.name+'</b>'+(on?' <b style="color:#e85d3d">✓</b>':'')+'<span>≈'+total(d)+' 分钟</span></button>'}).join('');
  q('count').textContent='（已选 '+state.selected.length+' 道）';
  el.querySelectorAll('.st-dish').forEach(function(b){b.onclick=function(){var id=b.dataset.id,i=state.selected.indexOf(id);
    if(i>=0){if(state.selected.length<=1){ctx.toast('至少留一道菜');return}state.selected.splice(i,1)}
    else{if(state.selected.length>=6){ctx.toast('最多选 6 道');return}state.selected.push(id)}render()}});
  var slider=q('serve');slider.value=state.serve;q('serve-out').textContent=fmt(state.serve);
  var selected=DISHES.filter(function(d){return state.selected.indexOf(d.id)>=0});
  current=schedule(selected,state.serve);
  var earliest=Math.min.apply(null,current.map(function(x){return x.start}));
  q('earliest').textContent=fmt(earliest);
  var span=Math.max(1,state.serve-earliest);
  q('bands').innerHTML=selected.map(function(d){
    var segs=current.filter(function(x){return x.dish===d}).map(function(x){
      return '<span class="st-seg" title="'+x.name+' '+fmt(x.start)+'–'+fmt(x.end)+'" style="left:'+((x.start-earliest)/span*100)+'%;width:'+((x.end-x.start)/span*100)+'%;background:'+RESCOLOR[x.res]+'"></span>'}).join('');
    var first=Math.min.apply(null,current.filter(function(x){return x.dish===d}).map(function(x){return x.start}));
    return '<div class="st-band-row"><span><b>'+d.name+'</b></span><span class="st-band">'+segs+'</span><span>'+fmt(first)+' 起</span></div>'}).join('');
  q('steps').innerHTML=current.map(function(x){
    return '<div class="st-step"><span class="st-tm">'+fmt(x.start)+'–'+fmt(x.end)+'</span><span><b style="color:'+x.dish.color+'">'+x.dish.name+'</b> '+x.name+' <span class="st-badge">'+RESNAME[x.res]+'</span></span></div>'}).join('');
  q('direct').href='works/serve-together/?d='+state.selected.join(',')+'&t='+fmt(state.serve);
}
q('serve').addEventListener('input',function(e){state.serve=+e.target.value;render()});
q('copy').onclick=function(){
  var earliest=Math.min.apply(null,current.map(function(x){return x.start}));
  var lines=['《几道菜同时上桌》顺序表','开饭 '+fmt(state.serve)+' · 最早动手 '+fmt(earliest),''];
  current.forEach(function(x){lines.push(fmt(x.start)+'–'+fmt(x.end)+'  '+x.dish.name+'：'+x.name+'（'+RESNAME[x.res]+'）')});
  ctx.copy(lines.join('\n'))};
render();
return{update:function(np){if(np&&np.serve){var v=Math.max(660,Math.min(1290,Math.round(np.serve/5)*5));if(v!==state.serve){state.serve=v;render()}}},destroy:function(){}};
},
'sunlight-dive':function(el,p,ctx){
p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
var MAXD=10935;
var ZONES=[
{name:"阳光层",en:"Epipelagic",min:0,max:200,desc:"整个海洋的厨房，几乎所有光合作用在这里。",creatures:"浮游植物、海龟、金枪鱼、海豚"},
{name:"暮光层",en:"Mesopelagic",min:200,max:1000,desc:"光弱到不够光合作用，动物夜里浮上水面吃饭。",creatures:"灯笼鱼、斧头鱼、磷虾、栉水母"},
{name:"午夜层",en:"Bathypelagic",min:1000,max:4000,desc:"阳光到此为止，剩下的光都是生物自己发的。",creatures:"鮟鱇鱼、深海章鱼、管水母、吞噬鳗"},
{name:"深渊层",en:"Abyssopelagic",min:4000,max:6000,desc:"地球上最平坦的深海平原，生命仍在爬行觅食。",creatures:"海参、三脚鱼、海百合、深海海星"},
{name:"海沟层",en:"Hadalpelagic",min:6000,max:10935,desc:"只存在于海沟，压力超过 600 个大气压。",creatures:"狮子鱼、端足类、海参、深海虾"}];
var LANDMARKS=[{d:40,name:"休闲潜水上限"},{d:136,name:"自由潜纪录"},{d:332,name:"水肺纪录"},{d:3800,name:"泰坦尼克号"},{d:10935,name:"挑战者深渊"}];
var state={depth:Math.max(0,Math.min(MAXD,Math.round(p.depth||200)))};
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function zoneOf(d){for(var i=0;i<ZONES.length;i++)if(d<ZONES[i].max||i===ZONES.length-1)return ZONES[i];return ZONES[4]}
function sunText(d){var s=100*Math.exp(-0.023*d);if(d<=0)return"约 100%";if(s>=10)return"约 "+Math.round(s)+"%";if(s>=1)return"约 "+s.toFixed(1)+"%";if(s>=0.01)return"约 "+s.toFixed(2)+"%";return"≈ 0%"}
function fmtD(d){return Math.round(d).toLocaleString("zh-CN")}
function tOf(d){return Math.log(1+(Math.exp(5)-1)*clamp(d,0,MAXD)/MAXD)/5}
function dOf(t){return MAXD*(Math.exp(5*clamp(t,0,1))-1)/(Math.exp(5)-1)}
function waterColor(d){
  var stops=[[0,[64,178,226]],[200,[14,84,140]],[1000,[4,28,58]],[6000,[1,7,20]],[10935,[0,3,10]]];
  for(var i=1;i<stops.length;i++)if(d<=stops[i][0]){var a=stops[i-1],b=stops[i],k=(d-a[0])/(b[0]-a[0]);
    return [0,1,2].map(function(c){return Math.round(a[1][c]+(b[1][c]-a[1][c])*k)});}
  return stops[stops.length-1][1];
}
if(!document.getElementById('sd-style')){var st=document.createElement('style');st.id='sd-style';st.textContent=[
'.sd-root{height:100%;overflow:auto;padding:14px;background:linear-gradient(180deg,rgba(10,127,184,.1),transparent 260px);color:var(--ink,#12303f)}',
'.sd-wrap{max-width:680px;margin:0 auto}',
'.sd-head b{font-size:19px}.sd-head span{display:block;color:var(--sub,#5f7d8c);font-size:13.5px;margin-top:4px;line-height:1.6}',
'.sd-stage{position:relative;height:340px;border-radius:20px;overflow:hidden;margin:12px 0;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;border:1px solid rgba(6,90,138,.2)}',
'.sd-pin{position:absolute;left:16px;top:14px;color:#fff;text-shadow:0 2px 14px rgba(0,20,35,.55);pointer-events:none}',
'.sd-pin b{display:block;font-size:44px;line-height:1.1;font-variant-numeric:tabular-nums}',
'.sd-pin span{font-size:14px;font-weight:700}',
'.sd-hint{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:rgba(255,255,255,.8);color:#065a8a;font-weight:800;font-size:12.5px;padding:7px 14px;border-radius:999px;pointer-events:none;white-space:nowrap}',
'.sd-card{background:var(--card,#fff);border:1px solid var(--line,#dbe9f0);border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 8px 24px rgba(6,60,90,.07)}',
'.sd-big{font-size:15px;color:var(--sub,#5f7d8c)}.sd-big b{display:block;font-size:40px;color:#d97706;line-height:1.15;font-variant-numeric:tabular-nums}',
'.sd-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}',
'.sd-stat{background:rgba(10,127,184,.08);border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.6}',
'.sd-stat b{display:block;font-size:17px}',
'.sd-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}',
'.sd-chip{min-height:44px;padding:9px 14px;border-radius:999px;border:1.5px solid rgba(6,90,138,.3);background:var(--card,#fff);color:#065a8a;font-weight:800;font-size:13.5px;cursor:pointer;font:inherit}',
'.sd-chip[aria-pressed="true"]{background:#065a8a;color:#fff}',
'.sd-btn{min-height:46px;padding:10px 17px;border-radius:999px;border:1px solid var(--line,#dbe9f0);background:var(--card,#fff);color:inherit;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;font-size:14px}',
'.sd-btn.primary{background:linear-gradient(90deg,#0a7fb8,#065a8a);color:#fff;border:0}',
'.sd-row{display:flex;gap:9px;flex-wrap:wrap;align-items:center}',
'.sd-slider{width:100%;height:46px;accent-color:#0783b8}'
].join('');document.head.appendChild(st)}
el.innerHTML='<div class="sd-root"><div class="sd-wrap">'
+'<div class="sd-head"><b>拖着阳光下潜</b><span>在海水里上下拖动，从海面潜到 10,935 米挑战者深渊：阳光、水压与住户实时算给你看。阳光与水压为估算。</span></div>'
+'<div class="sd-stage" data-sd="stage"><div class="sd-pin"><b data-sd="depth">200 米</b><span data-sd="zone"></span></div><div class="sd-hint">↕ 上下拖动下潜</div></div>'
+'<input type="range" class="sd-slider" data-sd="slider" min="0" max="1000" step="1" aria-label="深度（对数刻度）">'
+'<div class="sd-card"><div class="sd-big">阳光还剩<b data-sd="sun"></b></div>'
+'<div class="sd-grid"><div class="sd-stat">水压<b data-sd="pressure"></b><span data-sd="pressure-note"></span></div>'
+'<div class="sd-stat">这一层<b data-sd="zone2"></b><span data-sd="desc"></span></div></div>'
+'<div style="margin-top:10px;font-size:14px;line-height:1.7">住户：<span data-sd="creatures"></span></div>'
+'<div class="sd-chips" data-sd="chips"></div></div>'
+'<div class="sd-row"><button type="button" class="sd-btn primary" data-sd="copy">复制深度明信片文字版</button>'
+'<a class="sd-btn" data-sd="direct" target="_blank" rel="noopener">打开直达页（导出 PNG）</a></div>'
+'</div></div>';
function q(s){return el.querySelector('[data-sd="'+s+'"]')}
q('chips').innerHTML=LANDMARKS.map(function(l){return '<button type="button" class="sd-chip" data-d="'+l.d+'" aria-pressed="false">'+l.name+' '+fmtD(l.d)+'m</button>'}).join("");
q('chips').querySelectorAll('.sd-chip').forEach(function(b){b.onclick=function(){setDepth(+b.dataset.d)}});
function render(){
  var d=state.depth,z=zoneOf(d);
  var top=waterColor(Math.max(0,d-140)),bot=waterColor(Math.min(MAXD,d+900));
  q('stage').style.background='linear-gradient(180deg,rgb('+top.join(',')+'),rgb('+bot.join(',')+'))';
  q('depth').textContent=fmtD(d)+' 米';
  q('zone').textContent=z.name+' · '+z.en;
  q('sun').textContent=sunText(d);
  q('pressure').textContent='约 '+fmtD(d/10)+' 个大气压';
  q('pressure-note').textContent='每平方厘米约压着 '+fmtD(d/10)+' 公斤';
  q('zone2').textContent=z.name+' '+fmtD(z.min)+'–'+fmtD(z.max)+' 米';
  q('desc').textContent=z.desc;
  q('creatures').textContent=z.creatures;
  q('slider').value=Math.round(tOf(d)*1000);
  q('direct').href='works/sunlight-dive/?d='+Math.round(d);
  q('chips').querySelectorAll('.sd-chip').forEach(function(b){b.setAttribute('aria-pressed',Math.abs(+b.dataset.d-d)<1?'true':'false')});
}
function setDepth(d){state.depth=clamp(d,0,MAXD);render()}
var drag=null,stage=q('stage');
stage.addEventListener('pointerdown',function(e){drag={y:e.clientY,t:tOf(state.depth),id:e.pointerId};stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;setDepth(dOf(drag.t+(e.clientY-drag.y)/390))});
['pointerup','pointercancel'].forEach(function(ev){stage.addEventListener(ev,function(){drag=null})});
q('slider').addEventListener('input',function(e){setDepth(dOf(+e.target.value/1000))});
q('copy').onclick=function(){
  var d=state.depth,z=zoneOf(d);
  ctx.copy('《拖着阳光下潜》深度明信片\n我停在 '+fmtD(d)+' 米 · '+z.name+'（'+z.en+'）\n阳光还剩 '+sunText(d)+'，水压约 '+fmtD(d/10)+' 个大气压\n这一层住着：'+z.creatures)};
render();
return{update:function(np){if(np&&np.depth!=null){var v=clamp(Math.round(np.depth),0,MAXD);if(v!==state.depth)setDepth(v)}},destroy:function(){}};
},
'gear-speed':function(el,p,ctx){
p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
var TARGETS=[30,36,45,75,90,100,120,150,180,200,240,270,300];
var GEARS=[{key:"a",name:"A 输入",color:"#b45309",fill:"#f59e0b"},{key:"b",name:"B 同轴",color:"#0e7490",fill:"#22a7c6"},{key:"c",name:"C 同轴",color:"#15803d",fill:"#4caf6d"},{key:"d",name:"D 输出",color:"#be185d",fill:"#e7548c"}];
function snapTarget(v){var best=180,bd=1e9;TARGETS.forEach(function(t){var d=Math.abs(t-v);if(d<bd){bd=d;best=t}});return best}
var state={a:20,b:20,c:20,d:20,target:snapTarget(p.target||180)};
var selected="a",rotA=0,lastTs=null,lastLayout=null,destroyed=false;
function clampZ(v){v=Math.round(+v);if(!isFinite(v))return 20;return Math.min(40,Math.max(10,v))}
function output(){return 60*(state.a/state.b)*(state.c/state.d)}
function isHit(){return Math.abs(output()-state.target)<=Math.max(1,state.target*0.01)}
function fmt(n){return (Math.round(n*10)/10).toLocaleString("zh-CN",{minimumFractionDigits:1,maximumFractionDigits:1})}
if(!document.getElementById('gs-style')){var st=document.createElement('style');st.id='gs-style';st.textContent=[
'.gs-root{height:100%;overflow:auto;padding:14px;background:linear-gradient(180deg,rgba(245,158,11,.12),transparent 260px);color:var(--ink,#33241a)}',
'.gs-wrap{max-width:680px;margin:0 auto}',
'.gs-head b{font-size:19px}.gs-head span{display:block;color:var(--sub,#7a5c48);font-size:13.5px;margin-top:4px;line-height:1.6}',
'.gs-stage{position:relative;height:300px;border-radius:20px;overflow:hidden;margin:12px 0;background:linear-gradient(180deg,#fffaf0,#fdeed3);border:1px solid rgba(180,83,9,.22);touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}',
'.gs-stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
'.gs-hit{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#f59e0b,#b45309);color:#fff;font-weight:900;padding:8px 18px;border-radius:999px;opacity:0;transition:.3s;pointer-events:none;white-space:nowrap}',
'.gs-hit.on{opacity:1}',
'.gs-card{background:var(--card,#fff);border:1px solid var(--line,#f0e0cc);border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 8px 24px rgba(120,60,10,.07)}',
'.gs-big{font-size:14px;color:var(--sub,#7a5c48)}.gs-big b{display:block;font-size:38px;color:#b45309;line-height:1.15;font-variant-numeric:tabular-nums}',
'.gs-gears{display:grid;grid-template-columns:1fr 1fr;gap:9px}',
'.gs-gear{border:1.5px solid var(--line,#f0e0cc);border-radius:14px;padding:10px;background:var(--card,#fff)}',
'.gs-gear.selected{border-color:#b45309;box-shadow:0 0 0 3px rgba(245,158,11,.22)}',
'.gs-step{display:flex;align-items:center;gap:7px;margin-top:7px}',
'.gs-step button{width:44px;height:44px;flex:none;border-radius:12px;border:1.5px solid rgba(180,83,9,.3);background:var(--card,#fff);color:#92400e;font-size:20px;font-weight:900;cursor:pointer}',
'.gs-step output{flex:1;text-align:center;font-size:21px;font-weight:900;font-variant-numeric:tabular-nums}',
'.gs-btn{min-height:46px;padding:10px 17px;border-radius:999px;border:1px solid var(--line,#f0e0cc);background:var(--card,#fff);color:inherit;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;font-size:14px}',
'.gs-btn.primary{background:linear-gradient(90deg,#f59e0b,#b45309);color:#fff;border:0}',
'.gs-row{display:flex;gap:9px;flex-wrap:wrap;align-items:center}'
].join('');document.head.appendChild(st)}
el.innerHTML='<div class="gs-root"><div class="gs-wrap">'
+'<div class="gs-head"><b>齿轮转速挑战</b><span>输入轴固定 60 转/分。点选齿轮上下拖动改齿数，让输出命中目标；想加速就让主动轮比从动轮大。</span></div>'
+'<div class="gs-stage" data-gs="stage"><canvas data-gs="cv"></canvas><div class="gs-hit" data-gs="hit">命中目标！</div></div>'
+'<div class="gs-card"><div class="gs-row" style="justify-content:space-between"><div class="gs-big">目标 <span data-gs="target"></span> 转/分<b data-gs="out"></b></div><div data-gs="diff" style="font-weight:800;color:#92400e"></div></div>'
+'<div data-gs="formula" style="font-size:14px;line-height:1.7;margin-top:6px"></div></div>'
+'<div class="gs-card"><div class="gs-gears" data-gs="gears"></div></div>'
+'<div class="gs-row"><button type="button" class="gs-btn primary" data-gs="new">换一题</button>'
+'<button type="button" class="gs-btn" data-gs="copy">复制文字版方案卡</button>'
+'<a class="gs-btn" data-gs="direct" target="_blank" rel="noopener">打开直达页（导出 PNG）</a></div>'
+'</div></div>';
function q(s){return el.querySelector('[data-gs="'+s+'"]')}
q('gears').innerHTML=GEARS.map(function(g){
 return '<div class="gs-gear" data-gear="'+g.key+'"><b style="color:'+g.color+'">● '+g.name+'</b>'
 +'<div class="gs-step"><button type="button" data-step="'+g.key+':-1" aria-label="'+g.name+'减一齿">−</button>'
 +'<output data-out="'+g.key+'">20 齿</output>'
 +'<button type="button" data-step="'+g.key+':1" aria-label="'+g.name+'加一齿">+</button></div></div>'}).join("");
function render(){
 var out=output(),hit=isHit(),diff=state.target-out;
 q('target').textContent=state.target;
 q('out').textContent=fmt(out)+' 转/分';
 q('diff').textContent=hit?'命中！误差 '+fmt(Math.abs(diff))+' 转/分':(diff>0?'还差 +':'超出 ')+fmt(diff)+' 转/分（'+fmt(Math.abs(diff)/state.target*100)+'%）';
 q('diff').style.color=hit?'#15803d':'#92400e';
 q('formula').innerHTML='传动比 = (A÷B)×(C÷D) = ('+state.a+'÷'+state.b+')×('+state.c+'÷'+state.d+') = <b>'+(Math.round((state.a/state.b)*(state.c/state.d)*1000)/1000)+'</b>，输出与输入同向。B 与 C 同轴，转速相同。';
 q('hit').classList.toggle('on',hit);
 el.querySelectorAll('.gs-gear').forEach(function(g){g.classList.toggle('selected',g.dataset.gear===selected)});
 GEARS.forEach(function(g){el.querySelector('[data-out="'+g.key+'"]').textContent=state[g.key]+' 齿'});
 q('direct').href='works/gear-speed/?a='+state.a+'&b='+state.b+'&c='+state.c+'&d='+state.d+'&t='+state.target;
}
el.querySelectorAll('[data-step]').forEach(function(btn){
 btn.onclick=function(){var pp=btn.dataset.step.split(':');selected=pp[0];state[pp[0]]=clampZ(state[pp[0]]+(+pp[1]));render()};
});
el.querySelectorAll('.gs-gear').forEach(function(g){g.addEventListener('click',function(){selected=g.dataset.gear;render()})});
q('new').onclick=function(){var pool=TARGETS.filter(function(t){return t!==state.target});state.target=pool[Math.floor(Math.random()*pool.length)];render();ctx.toast('新目标：'+state.target+' 转/分')};
q('copy').onclick=function(){ctx.copy('《齿轮转速挑战》传动方案卡\n目标 '+state.target+' 转/分 · 输出 '+fmt(output())+' 转/分'+(isHit()?'（命中！）':'')+'\n齿数 A='+state.a+' B='+state.b+' C='+state.c+' D='+state.d+'\n传动比 (A÷B)×(C÷D) = '+(Math.round((state.a/state.b)*(state.c/state.d)*1000)/1000)+'，输入 60 转/分，与输入同向')};
function gearPath(x,cx,cy,r,z,rot){
 var tooth=r*0.16,root=r-tooth*0.55,tip=r+tooth*0.45,step=Math.PI*2/z;
 x.beginPath();
 for(var i=0;i<z;i++){var a=rot+i*step;
  [[root,a-step*0.5],[root,a-step*0.28],[tip,a-step*0.16],[tip,a+step*0.16],[root,a+step*0.28],[root,a+step*0.5]].forEach(function(pt,j){
   var px=cx+Math.cos(pt[1])*pt[0],py=cy+Math.sin(pt[1])*pt[0];
   if(i===0&&j===0)x.moveTo(px,py);else x.lineTo(px,py)})}
 x.closePath();
}
function drawGear(x,cx,cy,r,z,rot,g){
 gearPath(x,cx,cy,r,z,rot);x.fillStyle=g.fill;x.fill();
 x.lineWidth=Math.max(1.5,r*0.045);x.strokeStyle=g.color;x.stroke();
 x.beginPath();x.arc(cx,cy,r*0.62,0,Math.PI*2);x.fillStyle='rgba(255,255,255,.28)';x.fill();
 for(var i=0;i<4;i++){var a=rot+i*Math.PI/2;x.beginPath();x.arc(cx+Math.cos(a)*r*0.4,cy+Math.sin(a)*r*0.4,Math.max(2.5,r*0.11),0,Math.PI*2);x.fillStyle='rgba(255,255,255,.75)';x.fill()}
 x.beginPath();x.arc(cx,cy,Math.max(4,r*0.16),0,Math.PI*2);x.fillStyle='#fffaf0';x.fill();x.strokeStyle=g.color;x.lineWidth=2;x.stroke();
}
var stage=q('stage'),cv=q('cv'),cx2=cv.getContext('2d');
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(ts){
 if(destroyed)return;
 if(lastTs==null)lastTs=ts;
 var dt=Math.min(0.05,(ts-lastTs)/1000);lastTs=ts;
 var slow=Math.max(1,output()/240);
 if(!reduced&&!document.hidden)rotA+=dt*Math.PI*2/slow;
 var rect=stage.getBoundingClientRect(),W=Math.round(rect.width),H=Math.round(rect.height);
 var dpr=Math.min(2,window.devicePixelRatio||1);
 if(cv.width!==W*dpr||cv.height!==H*dpr){cv.width=W*dpr;cv.height=H*dpr}
 cx2.setTransform(dpr,0,0,dpr,0,0);cx2.clearRect(0,0,W,H);
 var widthTeeth=state.a+state.b/2+state.c/2+state.d,heightTeeth=Math.max(state.a,state.b,state.c,state.d);
 var scale=Math.min((W-36)/widthTeeth,(H-56)/heightTeeth);
 var r={a:state.a/2*scale,b:state.b/2*scale,c:state.c/2*scale,d:state.d/2*scale};
 var x0=(W-widthTeeth*scale)/2+r.a,cy=H/2,xB=x0+r.a+r.b,xD=xB+r.c+r.d;
 var pos={a:[x0,cy],b:[xB,cy],c:[xB,cy],d:[xD,cy]};
 lastLayout={pos:pos,r:r};
 var rotB=-(state.a/state.b)*rotA+Math.PI+Math.PI/state.b;
 var rots={a:rotA,b:rotB,c:rotB,d:-(state.c/state.d)*rotB+Math.PI+Math.PI/state.d};
 cx2.beginPath();cx2.arc(xB,cy,Math.max(r.b,r.c)+10,0,Math.PI*2);
 cx2.strokeStyle='rgba(14,116,144,.35)';cx2.setLineDash([5,6]);cx2.stroke();cx2.setLineDash([]);
 ['b','c','a','d'].forEach(function(k){
  var g=GEARS.filter(function(v){return v.key===k})[0];
  if(k==='c'&&r.c>=r.b*0.9)cx2.globalAlpha=0.55;
  drawGear(cx2,pos[k][0],pos[k][1],r[k],state[k],rots[k],g);
  cx2.globalAlpha=1;
  if(k===selected){cx2.beginPath();cx2.arc(pos[k][0],pos[k][1],r[k]*1.18,0,Math.PI*2);cx2.strokeStyle='rgba(180,83,9,.6)';cx2.lineWidth=2.5;cx2.stroke()}
 });
 cx2.font='800 13px -apple-system,sans-serif';cx2.textAlign='center';
 GEARS.forEach(function(g){if(g.key==='c')return;cx2.fillStyle=g.color;cx2.fillText(g.name+' · '+state[g.key]+'齿',pos[g.key][0],H-10)});
 cx2.fillStyle='#15803d';cx2.fillText('C · '+state.c+'齿（与 B 同轴）',xB,22);
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
var dragState=null;
stage.addEventListener('pointerdown',function(e){
 if(!lastLayout)return;
 var rect=stage.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
 var best=null,bd=1e9;
 ['a','b','d'].forEach(function(k){var dx=x-lastLayout.pos[k][0],dy=y-lastLayout.pos[k][1],dist=Math.sqrt(dx*dx+dy*dy);
  if(dist<Math.max(lastLayout.r[k],46)&&dist<bd){best=k;bd=dist}});
 if(best==='b'){var dx2=x-lastLayout.pos.b[0],dy2=y-lastLayout.pos.b[1];best=Math.sqrt(dx2*dx2+dy2*dy2)<=lastLayout.r.c?'c':'b'}
 if(best)selected=best;
 dragState={y:e.clientY,key:selected,start:state[selected],id:e.pointerId};
 try{stage.setPointerCapture(e.pointerId)}catch(err){}
 render();
});
stage.addEventListener('pointermove',function(e){
 if(!dragState||e.pointerId!==dragState.id)return;
 state[dragState.key]=clampZ(dragState.start+Math.round((dragState.y-e.clientY)/7));render();
});
['pointerup','pointercancel'].forEach(function(ev){stage.addEventListener(ev,function(){dragState=null})});
render();
return{update:function(np){if(np&&np.target!=null){var v=snapTarget(np.target);if(v!==state.target){state.target=v;render()}}},destroy:function(){destroyed=true}};
},
'mirror-flower':function(el,p,ctx){
p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
var LEVELS=[
 {src:{x:60,y:150},flower:{x:680,y:180,r:42},mirrors:[{x:300,y:150,len:130},{x:300,y:470,len:130},{x:680,y:470,len:130}],walls:[[{x:500,y:50},{x:500,y:270}],[{x:450,y:310},{x:610,y:310}]],init:[10,80,-10]},
 {src:{x:60,y:500},flower:{x:620,y:470,r:42},mirrors:[{x:260,y:500,len:130},{x:260,y:180,len:130},{x:620,y:180,len:130}],walls:[[{x:440,y:280},{x:440,y:560}],[{x:360,y:330},{x:540,y:330}]],init:[-80,-10,80]},
 {src:{x:60,y:120},flower:{x:800,y:200,r:42},mirrors:[{x:380,y:120,len:115},{x:380,y:500,len:115},{x:800,y:500,len:115}],walls:[[{x:600,y:60},{x:600,y:300}],[{x:520,y:320},{x:700,y:320}]],init:[75,15,-80]}];
var levelIdx=Math.min(2,Math.max(0,(Math.round(p.level)||1)-1));
var angles=LEVELS[levelIdx].init.slice(),selected=0,destroyed=false;
function norm(a){a=Math.round(a);while(a>90)a-=180;while(a<=-90)a+=180;return a}
function trace(level,ang){
 var o={x:level.src.x,y:level.src.y},d={x:1,y:0},pts=[{x:o.x,y:o.y}],hits=[],end='bound';
 for(var b=0;b<12;b++){
  var best=null;
  function seg(a2,b2,type,idx){var ex=b2.x-a2.x,ey=b2.y-a2.y,den=d.x*ey-d.y*ex;if(Math.abs(den)<1e-9)return;
   var t=((a2.x-o.x)*ey-(a2.y-o.y)*ex)/den,u=((a2.x-o.x)*d.y-(a2.y-o.y)*d.x)/den;
   if(t>1&&u>=-0.002&&u<=1.002&&(!best||t<best.t))best={t:t,type:type,idx:idx,p:{x:o.x+d.x*t,y:o.y+d.y*t}};}
  level.mirrors.forEach(function(m,i){var th=ang[i]*Math.PI/180,h=m.len/2;
   seg({x:m.x-Math.cos(th)*h,y:m.y-Math.sin(th)*h},{x:m.x+Math.cos(th)*h,y:m.y+Math.sin(th)*h},'mirror',i);});
  level.walls.forEach(function(w,i){seg(w[0],w[1],'wall',i);});
  [[{x:0,y:0},{x:1000,y:0}],[{x:1000,y:0},{x:1000,y:640}],[{x:1000,y:640},{x:0,y:640}],[{x:0,y:640},{x:0,y:0}]].forEach(function(w,i){seg(w[0],w[1],'bound',i);});
  var fx=level.flower.x-o.x,fy=level.flower.y-o.y,proj=fx*d.x+fy*d.y;
  if(proj>1){var px=o.x+d.x*proj,py=o.y+d.y*proj,dist=Math.hypot(level.flower.x-px,level.flower.y-py);
   if(dist<level.flower.r){var t2=proj-Math.sqrt(level.flower.r*level.flower.r-dist*dist);
    if(t2>1&&(!best||t2<best.t))best={t:t2,type:'flower',p:{x:o.x+d.x*t2,y:o.y+d.y*t2}};}}
  if(!best)break;pts.push(best.p);
  if(best.type!=='mirror'){end=best.type;break;}
  hits.push(best.idx);
  var th2=ang[best.idx]*Math.PI/180,n={x:-Math.sin(th2),y:Math.cos(th2)},dot=d.x*n.x+d.y*n.y;
  if(Math.abs(dot)<1e-6)break;
  d={x:d.x-2*dot*n.x,y:d.y-2*dot*n.y};o={x:best.p.x+d.x*2,y:best.p.y+d.y*2};
 }
 return {pts:pts,hits:hits,end:end,win:end==='flower'};
}
if(!document.getElementById('mf-style')){var st=document.createElement('style');st.id='mf-style';st.textContent=[
'.mf-root{height:100%;overflow:auto;padding:14px;background:linear-gradient(180deg,rgba(99,91,214,.12),transparent 260px);color:var(--ink,#26233d)}',
'.mf-wrap{max-width:680px;margin:0 auto}',
'.mf-head b{font-size:19px}.mf-head span{display:block;color:var(--sub,#5d5878);font-size:13.5px;margin-top:4px;line-height:1.6}',
'.mf-stage{position:relative;aspect-ratio:1000/640;border-radius:20px;overflow:hidden;margin:12px 0;background:#141a33;border:1px solid rgba(99,91,214,.3);touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}',
'.mf-stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
'.mf-win{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#f59e0b,#ec4899);color:#fff;font-weight:900;padding:8px 18px;border-radius:999px;opacity:0;transition:.3s;pointer-events:none;white-space:nowrap}',
'.mf-win.on{opacity:1}',
'.mf-row{display:flex;gap:9px;flex-wrap:wrap;align-items:center}',
'.mf-btn{min-height:46px;padding:10px 17px;border-radius:999px;border:1px solid var(--line,#e3e0f5);background:var(--card,#fff);color:inherit;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;font-size:14px}',
'.mf-btn.primary{background:linear-gradient(90deg,#635bd6,#ec4899);color:#fff;border:0}',
'.mf-chip{min-width:52px;min-height:46px;border-radius:14px;border:1.5px solid var(--line,#e3e0f5);background:var(--card,#fff);color:inherit;font-weight:800;cursor:pointer}',
'.mf-chip.selected{border-color:#635bd6;box-shadow:0 0 0 3px rgba(99,91,214,.25)}'
].join('');document.head.appendChild(st);}
el.innerHTML='<div class="mf-root"><div class="mf-wrap">'
+'<div class="mf-head"><b>三面镜子送光</b><span>按住镜子拖动旋转，把光折进黑暗里让花开。镜面转 1°，光偏 2°。</span></div>'
+'<div class="mf-stage" data-mf="stage"><canvas data-mf="cv"></canvas><div class="mf-win" data-mf="win">花开了！</div></div>'
+'<div class="mf-row" data-mf="chips"></div>'
+'<div class="mf-row" style="margin-top:10px"><button type="button" class="mf-btn" data-mf="rot-5">−5°</button>'
+'<button type="button" class="mf-btn" data-mf="rot5">+5°</button>'
+'<span data-mf="status" style="font-weight:700"></span></div>'
+'<div class="mf-row" style="margin-top:10px"><a class="mf-btn primary" data-mf="direct" target="_blank" rel="noopener">打开直达页（三关+挑战码）</a></div>'
+'</div></div>';
function q(s){return el.querySelector('[data-mf="'+s+'"]');}
q('chips').innerHTML=['A','B','C'].map(function(n,i){
 return '<button type="button" class="mf-chip" data-chip="'+i+'">镜子 '+n+'</button>';}).join('');
var stage=q('stage'),cv=q('cv'),result=trace(LEVELS[levelIdx],angles);
function draw(){
 var rect=stage.getBoundingClientRect();if(rect.width<50)return;
 var dpr=Math.min(2,window.devicePixelRatio||1);
 cv.width=rect.width*dpr;cv.height=rect.height*dpr;
 var c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.scale(rect.width/1000,rect.height/640);
 var level=LEVELS[levelIdx];
 var g=c.createLinearGradient(0,0,0,640);g.addColorStop(0,'#1b2145');g.addColorStop(1,'#0e1226');
 c.fillStyle=g;c.fillRect(0,0,1000,640);
 c.lineCap='round';
 level.walls.forEach(function(w){c.beginPath();c.moveTo(w[0].x,w[0].y);c.lineTo(w[1].x,w[1].y);c.strokeStyle='#4b5484';c.lineWidth=20;c.stroke();});
 function beam(){c.beginPath();result.pts.forEach(function(p,i){i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);});}
 c.lineJoin='round';beam();c.strokeStyle='rgba(245,158,11,.25)';c.lineWidth=16;c.stroke();
 beam();c.strokeStyle='#fbbf24';c.lineWidth=6;c.stroke();
 beam();c.strokeStyle='#fff7d6';c.lineWidth=2.6;c.stroke();
 c.beginPath();c.arc(level.src.x,level.src.y,16,0,7);c.fillStyle='#fbbf24';c.fill();
 level.mirrors.forEach(function(m,i){
  var th=angles[i]*Math.PI/180,h=m.len/2;
  if(i===selected){c.beginPath();c.arc(m.x,m.y,h+18,0,7);c.strokeStyle='rgba(165,180,252,.8)';c.lineWidth=3;c.setLineDash([8,9]);c.stroke();c.setLineDash([]);}
  c.beginPath();c.moveTo(m.x-Math.cos(th)*h,m.y-Math.sin(th)*h);c.lineTo(m.x+Math.cos(th)*h,m.y+Math.sin(th)*h);
  c.strokeStyle='#e0e7ff';c.lineWidth=10;c.stroke();
  c.beginPath();c.arc(m.x,m.y,10,0,7);c.fillStyle='#f59e0b';c.fill();
  c.fillStyle='rgba(255,255,255,.92)';c.font='900 22px sans-serif';c.textAlign='center';
  c.fillText('ABC'[i],m.x,m.y-h-24);
 });
 var f=level.flower;
 c.strokeStyle='#34d399';c.lineWidth=6;c.beginPath();c.moveTo(f.x,f.y+16);c.lineTo(f.x+2,f.y+104);c.stroke();
 for(var pi=0;pi<6;pi++){var pa=pi*Math.PI/3;
  c.beginPath();c.ellipse(f.x+Math.cos(pa)*(result.win?26:10),f.y+Math.sin(pa)*(result.win?26:10),result.win?22:12,result.win?14:8,pa,0,7);
  c.fillStyle=result.win?'#f472b6':'#9d7bb8';c.fill();}
 c.beginPath();c.arc(f.x,f.y,13,0,7);c.fillStyle='#fbbf24';c.fill();
}
function render(){
 result=trace(LEVELS[levelIdx],angles);
 q('win').classList.toggle('on',result.win);
 q('status').textContent=result.win?'花开了！':('光已折 '+result.hits.length+' 次 · 镜子 '+'ABC'[selected]+' '+angles[selected]+'°');
 el.querySelectorAll('[data-chip]').forEach(function(ch,i){ch.classList.toggle('selected',i===selected);});
 q('direct').href='works/mirror-flower/?l='+levelIdx+'&a='+angles[0]+'&b='+angles[1]+'&c='+angles[2];
 draw();
}
el.querySelectorAll('[data-chip]').forEach(function(ch){
 ch.onclick=function(){selected=+ch.dataset.chip;render();};});
q('rot-5').onclick=function(){angles[selected]=norm(angles[selected]-5);render();};
q('rot5').onclick=function(){angles[selected]=norm(angles[selected]+5);render();};
var drag=null;
stage.addEventListener('pointerdown',function(e){
 var rect=stage.getBoundingClientRect();
 var x=(e.clientX-rect.left)/rect.width*1000,y=(e.clientY-rect.top)/rect.height*640;
 var best=-1,bd=1e9;
 LEVELS[levelIdx].mirrors.forEach(function(m,i){var dist=Math.hypot(x-m.x,y-m.y);if(dist<bd){bd=dist;best=i;}});
 if(best<0||bd>110)return;
 selected=best;
 drag={id:e.pointerId,idx:best,start:angles[best],
  sp:Math.atan2(y-LEVELS[levelIdx].mirrors[best].y,x-LEVELS[levelIdx].mirrors[best].x)*180/Math.PI};
 try{stage.setPointerCapture(e.pointerId);}catch(err){}
 render();e.preventDefault();
});
stage.addEventListener('pointermove',function(e){
 if(!drag||e.pointerId!==drag.id)return;
 var rect=stage.getBoundingClientRect();
 var x=(e.clientX-rect.left)/rect.width*1000,y=(e.clientY-rect.top)/rect.height*640;
 var m=LEVELS[levelIdx].mirrors[drag.idx];
 var delta=Math.atan2(y-m.y,x-m.x)*180/Math.PI-drag.sp;
 while(delta>180)delta-=360;while(delta<-180)delta+=360;
 var angle=norm(drag.start+delta),snapped=Math.round(angle/5)*5;
 if(Math.abs(norm(angle-snapped))<=2)angle=norm(snapped);
 if(angle!==angles[drag.idx]){angles[drag.idx]=angle;render();}
});
['pointerup','pointercancel'].forEach(function(ev){stage.addEventListener(ev,function(){drag=null;});});
render();
if(window.ResizeObserver)new ResizeObserver(function(){if(!destroyed)draw();}).observe(stage);
return{update:function(np){if(np&&np.level!=null){var l=Math.min(2,Math.max(0,Math.round(np.level)-1));
 if(l!==levelIdx){levelIdx=l;angles=LEVELS[l].init.slice();selected=0;render();}}},
 destroy:function(){destroyed=true;}};
}
,
'light-letter':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var STARS=[{id:'proxima',name:'比邻星',dist:4.25},{id:'sirius',name:'天狼星',dist:8.6},{id:'vega',name:'织女星',dist:25},{id:'altair',name:'牛郎星',dist:16.7},{id:'arcturus',name:'大角星',dist:36.7},{id:'polaris',name:'北极星',dist:440},{id:'pleiades',name:'昴星团',dist:443},{id:'andromeda',name:'仙女座星系',dist:2500000}];
 var SEND_YEAR=new Date().getFullYear();
 var idx=2,progress=0,launched=false,arrived=false,destroyed=false,raf=null;
 if(p.star!=null)idx=Math.min(7,Math.max(0,Math.round(p.star)));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="stage" style="position:relative;border-radius:18px;overflow:hidden;background:#101a38;aspect-ratio:1000/560;touch-action:none;cursor:grab"><canvas data-role="cv" style="position:absolute;inset:0;width:100%;height:100%;display:block" role="img" aria-label="星空光程预览"></canvas></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.55"></div>'
 +'<div data-role="chips" style="display:flex;gap:7px;flex-wrap:wrap">'
 +STARS.map(function(s,i){return '<button type="button" data-chip="'+i+'" aria-pressed="false" style="min-height:44px;padding:8px 13px;border-radius:999px;border:1.5px solid rgba(99,91,214,.35);background:var(--card);color:var(--ink);font-weight:700;cursor:pointer;font-family:inherit">'+s.name+'</button>';}).join('')
 +'</div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="launch" style="flex:1;min-height:50px;border:0;border-radius:999px;background:linear-gradient(90deg,#635bd6,#ec4899);color:#fff;font-weight:900;font-size:15px;cursor:pointer;font-family:inherit"></button>'
 +'<a data-role="direct" href="works/light-letter/" style="min-height:50px;padding:12px 18px;border-radius:999px;border:1.5px solid rgba(99,91,214,.35);color:var(--ink);font-weight:700;text-decoration:none;display:inline-flex;align-items:center">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">光走 1 光年需要 1 年，星距为约数。完整版可写自己的句子、拖光点回看、导出光程明信片。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 var stage=q('stage'),cv=q('cv'),cx=cv.getContext('2d');
 function fmtDist(d){return d>=10000?'约 '+(d/10000)+' 万光年':(d>=100?'约 '+Math.round(d)+' 光年':'约 '+d+' 光年');}
 function arrival(s){return s.dist>=10000?'约 '+(s.dist/10000)+' 万年后':(SEND_YEAR+Math.round(s.dist))+' 年';}
 function pt(t,w,h){var x0=w*0.13,y0=h*0.72,x1=w*0.86,y1=h*0.3,cxp=w*0.5,cyp=h*0.16,u=1-t;
  return{x:u*u*x0+2*u*t*cxp+t*t*x1,y:u*u*y0+2*u*t*cyp+t*t*y1,x0:x0,y0:y0,x1:x1,y1:y1,cx:cxp,cy:cyp};}
 function draw(){
  var rect=stage.getBoundingClientRect();if(rect.width<10)return;
  var dpr=Math.min(2,window.devicePixelRatio||1),w=Math.round(rect.width),h=Math.round(rect.height);
  if(cv.width!==w*dpr||cv.height!==h*dpr){cv.width=w*dpr;cv.height=h*dpr;}
  cx.setTransform(dpr,0,0,dpr,0,0);
  var g=cx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0d1734');g.addColorStop(1,'#1b2450');
  cx.fillStyle=g;cx.fillRect(0,0,w,h);
  var seed=7;function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
  cx.fillStyle='#dbeafe';
  for(var i=0;i<90;i++){cx.globalAlpha=0.3+rnd()*0.6;cx.beginPath();cx.arc(rnd()*w,rnd()*h,rnd()*1.5+0.4,0,7);cx.fill();}
  cx.globalAlpha=1;
  var s=STARS[idx],p0=pt(0,w,h),p1=pt(1,w,h);
  cx.strokeStyle='rgba(253,230,138,.45)';cx.lineWidth=2;cx.setLineDash([2,9]);cx.lineCap='round';
  cx.beginPath();cx.moveTo(p0.x0,p0.y0);cx.quadraticCurveTo(p0.cx,p0.cy,p0.x1,p0.y1);cx.stroke();cx.setLineDash([]);
  if(progress>0){cx.strokeStyle='rgba(251,191,36,.95)';cx.lineWidth=3;cx.beginPath();
   for(var j=0;j<=40;j++){var q2=pt(progress*j/40,w,h);if(j===0)cx.moveTo(q2.x,q2.y);else cx.lineTo(q2.x,q2.y);}cx.stroke();}
  var er=Math.max(15,w*0.034);
  cx.fillStyle='#2563eb';cx.beginPath();cx.arc(p0.x0,p0.y0,er,0,7);cx.fill();
  cx.fillStyle='rgba(74,222,128,.85)';cx.beginPath();cx.arc(p0.x0-er*0.3,p0.y0-er*0.15,er*0.34,0,7);cx.fill();
  cx.fillStyle='#dbeafe';cx.font='700 12px sans-serif';cx.textAlign='center';
  cx.fillText('地球 · '+SEND_YEAR+' 年',p0.x0,p0.y0+er+18);
  var tr=arrived?20:15;
  cx.fillStyle='#fde68a';cx.beginPath();
  for(var k=0;k<8;k++){var ang=k*Math.PI/4-Math.PI/2,rr=k%2?tr*0.38:tr;
   var px=p1.x1+Math.cos(ang)*rr,py=p1.y1+Math.sin(ang)*rr;
   if(k===0)cx.moveTo(px,py);else cx.lineTo(px,py);}
  cx.closePath();cx.fill();
  cx.fillStyle='#fef3c7';cx.font='800 13px sans-serif';
  cx.fillText(s.name+' · '+fmtDist(s.dist),p1.x1,Math.max(16,p1.y1-tr-12));
  if(launched){var lp=pt(progress,w,h);cx.fillStyle='#fff';cx.beginPath();cx.arc(lp.x,lp.y,5,0,7);cx.fill();
   cx.strokeStyle='rgba(253,230,138,.8)';cx.lineWidth=3;cx.beginPath();cx.arc(lp.x,lp.y,11,0,7);cx.stroke();}
 }
 function render(){
  var s=STARS[idx];
  el.querySelectorAll('[data-chip]').forEach(function(ch,i){
   ch.setAttribute('aria-pressed',i===idx?'true':'false');
   ch.style.background=i===idx?'#635bd6':'var(--card)';ch.style.color=i===idx?'#fff':'var(--ink)';
  });
  q('launch').textContent=arrived?('再寄一束往'+s.name+' →'):('寄往'+s.name+' →');
  q('status').textContent=arrived?('抵达'+s.name+'！这束光将在'+(s.dist>=10000?'':' ')+arrival(s)+(s.dist>=10000?'':' ')+'抵达')
   :(launched&&progress>0?('光还在路上 · 全程 '+fmtDist(s.dist)+'，预计'+(s.dist>=10000?'':' ')+arrival(s)+'抵达')
   :('目的地 '+s.name+'，'+fmtDist(s.dist)+'。现在寄出，'+(s.dist>=10000?'将在':'')+arrival(s)+'抵达。'));
  q('direct').href='works/light-letter/?s='+s.id+'&p='+Math.round(progress*1000);
  draw();
 }
 el.querySelectorAll('[data-chip]').forEach(function(ch){
  ch.onclick=function(){idx=+ch.getAttribute('data-chip');progress=0;launched=false;arrived=false;
   if(raf)cancelAnimationFrame(raf);render();};
 });
 q('launch').onclick=function(){
  if(raf)cancelAnimationFrame(raf);
  launched=true;arrived=false;progress=0;render();
  var start=performance.now();
  function frame(now){if(destroyed)return;
   var t=Math.min(1,(now-start)/2400);progress=1-Math.pow(1-t,2.2);
   if(t>=1){progress=1;arrived=true;render();return;}
   render();raf=requestAnimationFrame(frame);}
  raf=requestAnimationFrame(frame);
 };
 render();
 if(window.ResizeObserver)new ResizeObserver(function(){if(!destroyed)draw();}).observe(stage);
 return{update:function(np){if(np&&np.star!=null){var n=Math.min(7,Math.max(0,Math.round(np.star)));
   if(n!==idx){idx=n;progress=0;launched=false;arrived=false;render();}}},
  destroy:function(){destroyed=true;if(raf)cancelAnimationFrame(raf);}};
}

,'clear-passage':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var angle=60; if(p.angle!=null)angle=Math.min(110,Math.max(0,+p.angle||0));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<svg data-role="plan" viewBox="0 0 1000 600" style="width:100%;height:auto;display:block;border-radius:18px;background:#fffaf2" role="img" aria-label="平面图预览：衣柜门打开后过道净宽"></svg>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.55"></div>'
 +'<label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:var(--sub)">开门角度<input data-role="angle" type="range" min="0" max="110" step="1" style="flex:1;min-width:0;min-height:44px;accent-color:#d97706" aria-label="开门角度"></label>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/clear-passage/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:linear-gradient(90deg,#d97706,#ec4899);color:#fff;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">标准户型预览：房间 330cm、衣柜深 60cm、对面 1.5m 床。完整版可改尺寸、拖把手、导出平面示意卡。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var W=330,D=60,B=150,DOOR=45,RD=260,s=Math.min(900/W,500/RD),rw=W*s,rh=RD*s,x0=(1000-rw)/2,y0=(600-rh)/2+16;
  var ward={x:x0,y:y0+40*s,w:D*s,h:190*s},opp={x:x0+rw-B*s,y:y0+(RD-205)/2*s,w:B*s,h:205*s};
  var hx=ward.x+ward.w,hy=ward.y+ward.h-20*s,rad=angle*Math.PI/180;
  var tx=hx+DOOR*s*Math.sin(rad),ty=hy-DOOR*s*Math.cos(rad);
  var net=Math.max(0,W-D-B-DOOR*Math.sin(rad));
  var col=net>=70?'#16a34a':net>=50?'#65a30d':net>=38?'#d97706':'#dc2626';
  var verdict=net>=70?'轻松过':net>=50?'正面过':net>=38?'侧身过':'很勉强';
  var h='<rect x="'+x0+'" y="'+y0+'" width="'+rw+'" height="'+rh+'" rx="14" fill="#fffaf2" stroke="#d6c3a8" stroke-width="3"/>';
  h+='<rect x="'+ward.x+'" y="'+ward.y+'" width="'+ward.w+'" height="'+ward.h+'" rx="8" fill="#b45309"/>';
  h+='<rect x="'+opp.x+'" y="'+opp.y+'" width="'+opp.w+'" height="'+opp.h+'" rx="10" fill="#635bd6"/>';
  h+='<text x="'+(opp.x+opp.w/2)+'" y="'+(opp.y+opp.h/2)+'" text-anchor="middle" fill="#fff" font-size="26" font-weight="800">1.5m 床</text>';
  if(angle>0.5)h+='<path d="M'+hx+' '+hy+' L'+hx+' '+(hy-DOOR*s)+' A'+(DOOR*s)+' '+(DOOR*s)+' 0 0 1 '+tx+' '+ty+' Z" fill="rgba(236,72,153,.16)"/>';
  h+='<line x1="'+hx+'" y1="'+hy+'" x2="'+tx+'" y2="'+ty+'" stroke="#ec4899" stroke-width="10" stroke-linecap="round"/>';
  h+='<circle cx="'+tx+'" cy="'+ty+'" r="15" fill="#ec4899" stroke="#fff" stroke-width="4"/>';
  var dimY=hy+34*s;
  h+='<line x1="'+tx+'" y1="'+dimY+'" x2="'+opp.x+'" y2="'+dimY+'" stroke="'+col+'" stroke-width="5" stroke-linecap="round"/>';
  h+='<text x="'+((tx+opp.x)/2)+'" y="'+(dimY+40)+'" text-anchor="middle" fill="'+col+'" font-size="30" font-weight="900">还剩 '+Math.round(net)+'cm</text>';
  q('plan').innerHTML=h;
  q('status').textContent='柜门开到 '+Math.round(angle)+'°，过道还剩 '+Math.round(net)+'cm · '+verdict;
  q('angle').value=Math.round(angle);
  q('direct').href='works/clear-passage/?w=330&d=60&b=150&a='+Math.round(angle);
 }
 q('angle').addEventListener('input',function(e){angle=+e.target.value;render();});
 render();
 return{update:function(np){if(np&&np.angle!=null){angle=Math.min(110,Math.max(0,+np.angle||0));render();}},destroy:function(){}};
}
,'stagger-start':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var lane=8; if(p.lane!=null)lane=Math.min(8,Math.max(1,Math.round(+p.lane)||8));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<svg data-role="track" viewBox="0 0 1000 640" style="width:100%;height:auto;display:block;border-radius:18px;background:#fffaf3" role="img" aria-label="跑道预览：400米错位起跑线"></svg>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.55"></div>'
 +'<label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:var(--sub)">道次<input data-role="lane" type="range" min="1" max="8" step="1" style="flex:1;min-width:0;min-height:44px;accent-color:#ea580c" aria-label="道次"></label>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/stagger-start/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:linear-gradient(90deg,#ea580c,#db2777);color:#fff;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">400 米错位预览。完整版可切换 200/400 米、按发令看同速冲线、拖弯道半径、导出起跑错位卡。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 var COLORS=['#dc2626','#ea580c','#d97706','#65a30d','#0891b2','#2563eb','#7c3aed','#db2777'];
 function stagger(n){return n<=1?0:2*Math.PI*((n-1)*1.22-0.10);}
 function render(){
  var R=36.5,L=(400-2*Math.PI*(R+0.30))/2,outer=R+8*1.22;
  var s=Math.min(940/(L+2*outer),540/(2*outer)),cx=500,cy=320,a=L/2;
  function measR(n){return n===1?R+0.30:R+(n-1)*1.22+0.20;}
  function lap(n){return 2*L+2*Math.PI*measR(n);}
  function posM(n,u){
   var rn=measR(n),bend=Math.PI*rn,total=lap(n);
   u=((u%total)+total)%total;
   if(u<bend){var th=Math.PI/2-u/rn;return{x:cx+(a+rn*Math.cos(th))*s,y:cy+rn*Math.sin(th)*s};}
   u-=bend; if(u<L)return{x:cx+(a-u)*s,y:cy-rn*s};
   u-=L; if(u<bend){var th2=-Math.PI/2-u/rn;return{x:cx+(-a+rn*Math.cos(th2))*s,y:cy+rn*Math.sin(th2)*s};}
   u-=bend; return{x:cx+(-a+u)*s,y:cy+rn*s};
  }
  function lanePath(rad){
   var aa=a*s,r=rad*s;
   return 'M'+(cx-aa)+' '+(cy+r)+' H'+(cx+aa)+' A'+r+' '+r+' 0 0 0 '+(cx+aa)+' '+(cy-r)+' H'+(cx-aa)+' A'+r+' '+r+' 0 0 0 '+(cx-aa)+' '+(cy+r)+' Z';
  }
  var h='<path d="'+lanePath(R)+'" fill="#86c98a"/>';
  for(var n=8;n>=1;n--){
   h+='<path d="'+lanePath(R+(n-0.5)*1.22)+'" fill="none" stroke="'+(n===lane?'#f59e0b':(n%2?'#e0653a':'#d9552c'))+'" stroke-width="'+(1.22*s+1)+'"/>';
  }
  for(var b=0;b<=8;b++)h+='<path d="'+lanePath(R+b*1.22)+'" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2"/>';
  var fx=cx+a*s;
  h+='<line x1="'+fx+'" y1="'+(cy+R*s)+'" x2="'+fx+'" y2="'+(cy+outer*s)+'" stroke="#fff" stroke-width="7"/>';
  h+='<text x="'+fx+'" y="'+(cy+outer*s+30)+'" text-anchor="middle" fill="#7c2d12" font-size="24" font-weight="800">终点</text>';
  for(var m=1;m<=8;m++){
   var pt=posM(m,lap(m)-400),sel=m===lane;
   h+='<circle cx="'+pt.x+'" cy="'+pt.y+'" r="'+(sel?17:13)+'" fill="'+COLORS[m-1]+'" stroke="#fff" stroke-width="3.5"/>';
   h+='<text x="'+pt.x+'" y="'+(pt.y+6)+'" text-anchor="middle" fill="#fff" font-size="17" font-weight="900">'+m+'</text>';
  }
  q('track').innerHTML=h;
  q('status').textContent=lane===1?'第 1 道是基准道，不前伸；第 8 道要往前站 '+stagger(8).toFixed(2)+' 米。'
   :'第 '+lane+' 道跑 400 米，要比第 1 道往前站 '+stagger(lane).toFixed(2)+' 米。';
  q('lane').value=lane;
  q('direct').href='works/stagger-start/?d=400&lane='+lane+'&r=36.5&mode=stagger';
 }
 q('lane').addEventListener('input',function(e){lane=+e.target.value;render();});
 render();
 return{update:function(np){if(np&&np.lane!=null){lane=Math.min(8,Math.max(1,Math.round(+np.lane)||8));render();}},destroy:function(){}};
}
,'balcony-bloom':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var PLANTS=[
  {id:'rose',name:'月季',color:'#e11d48',months:[4,5,6,7,8,9,10]},
  {id:'jasmine',name:'茉莉',color:'#0891b2',months:[5,6,7,8]},
  {id:'chrysanthemum',name:'菊花',color:'#b45309',months:[9,10,11]},
  {id:'kalanchoe',name:'长寿花',color:'#f43f5e',months:[12,1,2,3,4]}
 ];
 var PRESETS=[[],['rose','jasmine','chrysanthemum'],['rose','jasmine','chrysanthemum','kalanchoe']];
 var preset=1; if(p.preset!=null)preset=Math.min(2,Math.max(0,Math.round(+p.preset)||0));
 var selected=PRESETS[preset].slice();
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="months" style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px" role="img" aria-label="全年花历预览"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.55"></div>'
 +'<div data-role="plants" style="display:flex;gap:8px;flex-wrap:wrap"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/balcony-bloom/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:linear-gradient(90deg,#16a34a,#65a30d);color:#fff;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">示例阳台预览。完整版有 18 种阳台花卉、补一盆推荐、导出全年花历 PNG。花期为北半球温带常见品种参考，因品种气候养护而异。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function gaps(){var g=[];for(var m=1;m<=12;m++){var has=PLANTS.some(function(pl){return selected.indexOf(pl.id)>=0&&pl.months.indexOf(m)>=0;});if(!has)g.push(m);}return g;}
 function render(){
  var h='';
  for(var m=1;m<=12;m++){
   var who=PLANTS.filter(function(pl){return selected.indexOf(pl.id)>=0&&pl.months.indexOf(m)>=0;});
   h+='<div style="border-radius:12px;padding:8px 2px;text-align:center;min-height:58px;'+(who.length?'background:#f0fdf4;border:1.5px solid #4ade80;color:#14532d':'background:#f3f4f6;border:1.5px dashed #b6c4b8;color:#7a8a7c')+'">'
    +'<div style="font-weight:900;font-size:14px">'+m+'月</div><div style="font-size:10px;font-weight:600;line-height:1.4">'+(who.length?who.map(function(pl){return pl.name;}).join('·'):'空档')+'</div></div>';
  }
  q('months').innerHTML=h;
  var g=gaps();
  q('status').textContent=selected.length===0?'还没选植物，点下面一盆试试。'
   :g.length===0?'全年有花：每个月都有花开。'
   :'空档 '+g.length+' 个月（'+g.map(function(m){return m+'月';}).join('、')+'）——补一盆长寿花正好填上。';
  q('plants').innerHTML=PLANTS.map(function(pl){
   var on=selected.indexOf(pl.id)>=0;
   return '<button type="button" data-id="'+pl.id+'" aria-pressed="'+on+'" style="min-height:46px;padding:9px 14px;border-radius:999px;font-family:inherit;font-weight:800;cursor:pointer;'+(on?'background:#16a34a;color:#fff;border:1.5px solid #16a34a':'background:#fff;color:#14532d;border:1.5px solid rgba(22,163,74,.4)')+'">'+pl.name+(on?' ✓':'')+'</button>';
  }).join('');
  Array.prototype.forEach.call(q('plants').querySelectorAll('button'),function(b){
   b.addEventListener('click',function(){
    var id=b.getAttribute('data-id');
    selected=selected.indexOf(id)>=0?selected.filter(function(x){return x!==id;}):selected.concat([id]);
    render();
   });
  });
  q('direct').href='works/balcony-bloom/'+(selected.length?'?p='+selected.join(','):'');
 }
 render();
 return{update:function(np){if(np&&np.preset!=null){preset=Math.min(2,Math.max(0,Math.round(+np.preset)||0));selected=PRESETS[preset].slice();render();}},destroy:function(){}};
}
,'subtitle-fix':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var mode=(p.mode!=null&&+p.mode>=1)?1:0;
 var BASE=[{s:1000,e:3200,t:'清晨的海边，风把云吹得很低。'},{s:2800,e:5000,t:'她把围巾绕了两圈，还是觉得冷。'},{s:5400,e:7600,t:'远处有船，灯一闪一闪。'},{s:9200,e:11400,t:'她笑着说，把热茶递了过去。'}];
 var cues=null;
 function overlaps(list){var n=0;for(var i=1;i<list.length;i++)if(list[i].s<list[i-1].e)n++;return n;}
 function fixed(list){
  var out=list.map(function(c){return {s:c.s,e:c.e,t:c.t};});
  for(var i=1;i<out.length;i++){
   if(out[i].s<out[i-1].e){
    if(mode===1){var d=out[i-1].e+80-out[i].s;out[i].s+=d;out[i].e+=d;}
    else if(out[i].s-80-out[i-1].s>=300){out[i-1].e=out[i].s-80;}
    else{var d2=out[i-1].e+80-out[i].s;out[i].s+=d2;out[i].e+=d2;}
   }
  }
  return out;
 }
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="bars" role="img" aria-label="字幕时间轴预览，红色表示重叠"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.55"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="fix" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#4f46e5,#7c3aed);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">一键修好</button>'
 +'<a data-role="direct" href="works/subtitle-fix/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#eef2ff;color:#3730a3;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(79,70,229,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">示例字幕预览：完整版可粘贴或上传自己的 SRT、拖动红色重叠段、切换两种修法并导出修正版 .srt，全程本地处理。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var list=cues||BASE,t0=1000,t1=12000;
  q('bars').innerHTML=list.map(function(c,i){
   var bad=(i>0&&c.s<list[i-1].e)||(i<list.length-1&&list[i+1].s<c.e);
   var left=(c.s-t0)/(t1-t0)*100,w=Math.max(4,(c.e-c.s)/(t1-t0)*100);
   return '<div style="position:relative;height:30px;margin-bottom:6px;background:rgba(127,127,180,.08);border-radius:8px">'
    +'<div style="position:absolute;top:3px;height:24px;border-radius:7px;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;padding:0 8px;overflow:hidden;white-space:nowrap;left:'+left+'%;width:'+w+'%;background:'+(bad?'linear-gradient(90deg,#e11d48,#fb7185)':'linear-gradient(90deg,#6366f1,#818cf8)')+'">'+c.t+'</div></div>';
  }).join('');
  var n=overlaps(list);
  q('status').textContent=n?('检测到 '+n+' 处重叠（红色），点一键修好试试。'):'没有重叠了 ✓ 完整版还能导出修正版 .srt。';
  q('fix').textContent=n?'一键修好':'回到示例';
  q('direct').href='works/subtitle-fix/'+(mode?'?m=shift':'');
 }
 q('fix').addEventListener('click',function(){
  cues=overlaps(cues||BASE)?fixed(cues||BASE):null;render();
 });
 render();
 return{update:function(np){if(np&&np.mode!=null){mode=+np.mode>=1?1:0;cues=null;render();}},destroy:function(){}};
}

,'call-window':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var PAIRS=[{a:'beijing',an:'北京',atz:'Asia/Shanghai',b:'london',bn:'伦敦',btz:'Europe/London'},
  {a:'beijing',an:'北京',atz:'Asia/Shanghai',b:'newyork',bn:'纽约',btz:'America/New_York'},
  {a:'beijing',an:'北京',atz:'Asia/Shanghai',b:'sydney',bn:'悉尼',btz:'Australia/Sydney'}];
 var pair=Math.max(0,Math.min(2,Math.round(+p.pair)||0)),x=1200,start=0,golden=[];
 function parts(tz,date){var o={},ps=new Intl.DateTimeFormat('en-US',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);for(var i=0;i<ps.length;i++)o[ps[i].type]=+ps[i].value;if(o.hour===24)o.hour=0;return o;}
 function off(tz,date){var q=parts(tz,date);return Math.round((Date.UTC(q.year,q.month-1,q.day,q.hour,q.minute)-date.getTime())/60000);}
 function lm(tz,date){var m=(Math.floor(date.getTime()/60000)+off(tz,date))%1440;return m<0?m+1440:m;}
 function fmt(m){m=((m%1440)+1440)%1440;var h=Math.floor(m/60);return (h<10?'0':'')+h+':'+(m%60<10?'0':'')+(m%60);}
 function color(m){return m<300?'#3730a3':m<480?'#f59e0b':m<1020?'#7dd3fc':m<1200?'#fb923c':m<1320?'#6366f1':'#3730a3';}
 function awake(m){return m>=480&&m<1320;}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="bars" style="position:relative;cursor:ew-resize;touch-action:pan-y;user-select:none" aria-label="24小时时间线预览，拖动选择时刻"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="jump" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#059669,#0d9488);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">跳到黄金档</button>'
 +'<a data-role="direct" href="works/call-window/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#ecfdf5;color:#065f46;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(5,150,105,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">拖动时间线看对方几点，绿色段是两边都醒着（8–22）。完整版可选 16 座城、三种清醒预设、导出通话卡与分享链接，时区按浏览器 IANA 数据真实计算。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function compute(){
  var P=PAIRS[pair],now=new Date(),q0=parts(P.atz,now);
  start=Date.UTC(q0.year,q0.month-1,q0.day)-off(P.atz,now)*60000;
  golden=[];var cur=null;
  for(var m=0;m<1440;m++){var t=new Date(start+m*60000);
   var ok=awake(lm(P.atz,t))&&awake(lm(P.btz,t));
   if(ok&&cur===null)cur=m;if(!ok&&cur!==null){golden.push([cur,m]);cur=null;}}
  if(cur!==null)golden.push([cur,1440]);
 }
 function render(){
  var P=PAIRS[pair];
  function row(tz,name){
   var cells='';
   for(var i=0;i<48;i++){var t=new Date(start+i*30*60000);
    cells+='<div style="flex:1;background:'+color(lm(tz,t))+'"></div>';}
   return '<div style="position:relative;height:38px;border-radius:10px;overflow:hidden;display:flex;margin-bottom:7px">'+cells
    +'<span style="position:absolute;left:9px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:900;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.5)">'+name+'</span></div>';
  }
  var golds=golden.map(function(iv){return '<div style="position:absolute;top:0;bottom:7px;left:'+(iv[0]/1440*100)+'%;width:'+((iv[1]-iv[0])/1440*100)+'%;background:rgba(16,185,129,.25);border-left:2px solid #059669;border-right:2px solid #059669;pointer-events:none"></div>';}).join('');
  q('bars').innerHTML=row(P.atz,P.an)+row(P.btz,P.bn)+golds
   +'<div style="position:absolute;top:-4px;bottom:3px;width:3px;margin-left:-1.5px;background:#065f46;left:'+(x/1440*100)+'%;pointer-events:none"></div>';
  var t=new Date(start+x*60000),ma=lm(P.atz,t),mb=lm(P.btz,t);
  var both=awake(ma)&&awake(mb);
  q('status').textContent=P.an+' '+fmt(ma)+' / '+P.bn+' '+fmt(mb)+(both?' — 两边都醒着 ✓':' — 还不在黄金档，拖进绿色段试试');
  q('direct').href='works/call-window/?a='+P.a+'&b='+P.b+'&t='+Math.floor(t.getTime()/60000)+'&p=std';
 }
 var drag=false;
 function setFromEvent(e){var r=q('bars').getBoundingClientRect();x=Math.max(0,Math.min(1439,Math.round((e.clientX-r.left)/r.width*1440/5)*5));render();}
 q('bars').addEventListener('pointerdown',function(e){drag=true;q('bars').setPointerCapture(e.pointerId);setFromEvent(e);});
 q('bars').addEventListener('pointermove',function(e){if(drag)setFromEvent(e);});
 q('bars').addEventListener('pointerup',function(){drag=false;});
 q('bars').addEventListener('pointercancel',function(){drag=false;});
 q('jump').addEventListener('click',function(){
  if(!golden.length){ctx.toast('当前示例没有黄金档');return;}
  var next=null;for(var i=0;i<golden.length;i++)if(golden[i][0]>x+1){next=golden[i];break;}
  x=(next||golden[0])[0];render();
 });
 compute();render();
 return{update:function(np){if(np&&np.pair!=null){pair=Math.max(0,Math.min(2,Math.round(+np.pair)||0));compute();render();}},destroy:function(){}};
}


,'rt60-room':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var panel=Math.max(0,Math.min(80,+p.panel||0));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#075985;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="fix" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#0284c7,#0369a1);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">一键补够吸声板</button>'
 +'<a data-role="direct" href="works/rt60-room/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e0f2fe;color:#075985;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(3,105,161,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">示例：8×6×3.2 m 教室、30 人、木地板+抹灰墙面。拖右侧「吸声板面积」看 RT60 怎么降；完整版可改尺寸、材料与用途，导出诊断卡。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function calc(pn){var V=8*6*3.2,A=48*0.10+48*0.05+2*3.2*14*0.05+30*0.45+pn*0.85;return{rt:0.161*V/A,A:A,V:V};}
 function render(){
  var r=calc(panel),need=Math.max(0,Math.ceil((0.161*r.V/0.7-r.A)/0.85));
  q('big').textContent='RT60 ≈ '+r.rt.toFixed(2)+' s';
  q('status').textContent=r.rt>0.8?'偏混响（教室目标 0.6–0.8 s），还需约 '+need+' m² 吸声板':(r.rt<0.6?'偏干（低于 0.6 s），吸声板加多了':'在教室目标区间内 ✓');
  q('direct').href='works/rt60-room/?panel='+panel;
 }
 q('fix').addEventListener('click',function(){var r=calc(panel);panel=Math.min(80,panel+Math.max(0,Math.ceil((0.161*r.V/0.7-r.A)/0.85)));render();ctx.toast('已补到目标中点附近');});
 render();
 return{update:function(np){if(np&&np.panel!=null){panel=Math.max(0,Math.min(80,+np.panel||0));render();}},destroy:function(){}};
}

,'board-cut':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var kerf=Math.max(0,Math.min(10,+p.kerf!=null&&!isNaN(+p.kerf)?+p.kerf:3));
 var samples=[
  {label:'衣柜 13 件',parts:[[1980,560,2,0],[1160,560,2,1],[1120,520,3,1],[980,448,2,0],[560,180,3,1],[1160,100,1,1]]},
  {label:'书桌 8 件',parts:[[1600,700,1,0],[720,650,2,1],[1400,300,1,1],[650,420,2,1],[500,120,2,1]]}
 ];
 var si=0;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#92400e;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#d97706,#b45309);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">换一组零件</button>'
 +'<a data-role="direct" href="works/board-cut/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fef3c7;color:#92400e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(180,83,9,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">示例：2440×1220 标准板排家具零件。拖右侧「锯缝 kerf」看用板数变化；完整版可改板材与零件清单，两种排样算法对比，导出切割图 PNG / CSV / JSON。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function estimate(parts,k){
  var W=2440,H=1220,pieces=[],area=0;
  parts.forEach(function(pt){for(var i=0;i<pt[2];i++){pieces.push(pt);area+=pt[0]*pt[1];}});
  pieces.sort(function(a,b){return b[0]*b[1]-a[0]*a[1];});
  var boards=[];
  pieces.forEach(function(pt){
   var oris=[[pt[0],pt[1]]];if(pt[3]&&pt[0]!==pt[1])oris.push([pt[1],pt[0]]);
   oris.sort(function(a,b){return a[1]-b[1];});
   var done=false,bi,si2,oi;
   for(bi=0;bi<boards.length&&!done;bi++)for(si2=0;si2<boards[bi].length&&!done;si2++){
    var sh=boards[bi][si2];
    for(oi=0;oi<oris.length;oi++)if(oris[oi][1]+k<=sh.h&&sh.x+oris[oi][0]+k<=W+k){sh.x+=oris[oi][0]+k;done=true;break;}
   }
   if(done)return;
   for(bi=0;bi<boards.length&&!done;bi++){
    var usedY=boards[bi].reduce(function(s,x){return s+x.h;},0);
    for(oi=0;oi<oris.length;oi++)if(oris[oi][0]<=W&&usedY+oris[oi][1]+k<=H+k){boards[bi].push({h:oris[oi][1]+k,x:oris[oi][0]+k});done=true;break;}
   }
   if(done)return;
   var o=oris.filter(function(x){return x[0]<=W&&x[1]<=H;})[0]||oris[0];
   boards.push([{h:o[1]+k,x:o[0]+k}]);
  });
  return {boards:boards.length,util:area/(boards.length*W*H),count:pieces.length};
 }
 function render(){
  var s=samples[si],r=estimate(s.parts,kerf);
  q('big').textContent='约 '+r.boards+' 张板';
  q('status').textContent=s.label+' · 锯缝 '+kerf+'mm · 利用率约 '+(r.util*100).toFixed(1)+'%（条带排样估算，完整版双算法对比）';
  q('direct').href='works/board-cut/?kerf='+kerf;
 }
 q('swap').addEventListener('click',function(){si=(si+1)%samples.length;render();ctx.toast('已切换到'+samples[si].label);});
 render();
 return{update:function(np){if(np&&np.kerf!=null){kerf=Math.max(0,Math.min(10,+np.kerf||0));render();}},destroy:function(){}};
}


,'filter-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var tol=Math.max(0.2,Math.min(3,+p.tol!=null&&!isNaN(+p.tol)?+p.tol:1));
 var noisy=false;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#155e75;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<svg data-role="curve" viewBox="0 0 320 110" style="width:100%;height:auto;background:#f8fafc;border:1px solid rgba(21,94,117,.18);border-radius:14px" role="img" aria-label="一阶低通幅频曲线示意"></svg>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#0891b2,#0e7490);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">注入噪声+异常点</button>'
 +'<a data-role="direct" href="works/filter-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#ecfeff;color:#155e75;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(14,116,144,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">示例：R=1kΩ、C=1μF 一阶低通，理论 fc≈159.15 Hz。拖右侧「异常阈值」看异常点判定；完整版可粘贴/导入自己的扫频 CSV 拟合 fc、看残差与相频，导出 PNG/CSV/JSON。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function gain(f,fc){var x=f/fc;return -10*Math.log10(1+x*x);}
 function analyze(){
  var fcTh=1/(2*Math.PI*1000*1e-6),freqs=[10,15,22,33,47,68,100,150,220,330,470,680,1000,1500,2200,3300,4700,6800,10000];
  var seed=42,pts=freqs.map(function(f,i){var g=gain(f,fcTh);
   if(noisy){seed=(seed*1103515245+12345)%2147483648;g+=(seed/2147483648-0.5)*0.5;if(f===100)g+=3.2;if(f===1000)g-=2.6;}
   return{f:f,g:g};});
  function sse(fc){var offs=pts.map(function(pt){return pt.g-gain(pt.f,fc);});
   var g0=offs.reduce(function(a,b){return a+b;},0)/offs.length;
   return{s:offs.reduce(function(a,o){return a+(o-g0)*(o-g0);},0),g0:g0};}
  var best=null;
  for(var i=0;i<=400;i++){var lf=0.3+4*i/400,fc=Math.pow(10,lf),r=sse(fc);
   if(!best||r.s<best.s)best={fc:fc,s:r.s,g0:r.g0};}
  var c0=Math.log10(best.fc);
  for(var j=0;j<=400;j++){var lf2=c0-0.02+0.04*j/400,fc2=Math.pow(10,lf2),r2=sse(fc2);
   if(r2.s<best.s)best={fc:fc2,s:r2.s,g0:r2.g0};}
  var outliers=pts.filter(function(pt){return Math.abs(pt.g-(best.g0+gain(pt.f,best.fc)))>tol;}).length;
  return{fc:best.fc,fcTh:fcTh,outliers:outliers,pts:pts};
 }
 function render(){
  var r=analyze();
  q('big').textContent='fc ≈ '+r.fc.toFixed(1)+' Hz';
  q('status').textContent=(noisy?'含噪+2 个注入异常点':'理论样例')+' · 理论 159.15 Hz · 偏差 '+((r.fc-r.fcTh)/r.fcTh*100).toFixed(2)+'% · 阈值 '+tol+' dB 下异常点 '+r.outliers+' 个';
  q('direct').href='works/filter-lab/?tol='+tol;
  var X=function(f){return 26+(Math.log10(f)-1)/3*282;},Y=function(g){return 12+(-g)/42*84;};
  var d='',i,f;
  for(i=0;i<=80;i++){f=Math.pow(10,1+3*i/80);d+=(i?'L':'M')+X(f).toFixed(1)+' '+Y(gain(f,r.fc)).toFixed(1);}
  var dots=r.pts.map(function(pt){var out=Math.abs(pt.g-gain(pt.f,r.fc))>tol;
   return '<circle cx="'+X(pt.f).toFixed(1)+'" cy="'+Y(pt.g).toFixed(1)+'" r="'+(out?4.5:3)+'" fill="'+(out?'#dc2626':'#0891b2')+'" stroke="#fff"/>';}).join('');
  q('curve').innerHTML='<path d="'+d+'" fill="none" stroke="#0e7490" stroke-width="2.4"/>'
   +'<line x1="'+X(r.fc)+'" y1="8" x2="'+X(r.fc)+'" y2="98" stroke="#f59e0b" stroke-dasharray="4 3"/>'+dots
   +'<text x="'+(X(r.fc)+5)+'" y="20" font-size="11" fill="#92400e" font-weight="bold">fc</text>'
   +'<text x="26" y="106" font-size="10" fill="#64748b">10Hz</text><text x="282" y="106" font-size="10" fill="#64748b">10kHz</text>';
 }
 q('swap').addEventListener('click',function(){noisy=!noisy;q('swap').textContent=noisy?'回到理论样例':'注入噪声+异常点';render();ctx.toast(noisy?'已注入噪声与 2 个异常点':'已回到理论样例');});
 render();
 return{update:function(np){if(np&&np.tol!=null){tol=Math.max(0.2,Math.min(3,+np.tol||1));render();}},destroy:function(){}};
}


,'exposure-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var iso=Math.max(100,Math.min(6400,+p.iso||100));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#9a3412;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#ea580c,#c2410c);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">换夜景 f/2.8 · 1/60</button>'
 +'<a data-role="direct" href="works/exposure-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fff7ed;color:#9a3412;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(194,65,12,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">阳光十六：f/16、1/125、ISO100 的 EV100≈14.97。拖右侧 ISO 看所需 EV 变化；完整版可算等效曝光表、景深/超焦距、星轨安全快门与 ND 长曝光，导出 PNG/CSV/JSON。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 var night=false;
 function render(){
  var N=night?2.8:16,t=night?1/60:1/125;
  var ev=Math.log(N*N/t)/Math.LN2;
  var need=ev+Math.log(iso/100)/Math.LN2;
  q('big').textContent='EV100 ≈ '+ev.toFixed(2);
  q('status').textContent=(night?'夜景 f/2.8 · 1/60':'阳光十六 f/16 · 1/125')+' · ISO '+iso+' 时等效所需 EV '+need.toFixed(2)+'（ISO 每翻倍 +1 档）';
  q('direct').href='works/exposure-lab/';
 }
 q('swap').addEventListener('click',function(){night=!night;q('swap').textContent=night?'回到阳光十六 f/16':'换夜景 f/2.8 · 1/60';render();});
 render();
 return{update:function(np){if(np&&np.iso!=null){iso=Math.max(100,Math.min(6400,+np.iso||100));render();}},destroy:function(){}};
}


,'titration-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var vol=Math.max(0,Math.min(50,+p.vol!=null?+p.vol:12.5));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#0f766e;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#0d9488,#0f766e);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">跳到等当点 25 mL</button>'
 +'<a data-role="direct" href="works/titration-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#f0fdfa;color:#115e59;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(13,148,136,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">0.100 mol/L 醋酸 25.0 mL + 0.100 mol/L NaOH，pKa=4.76。拖右侧体积滑杆看 pH；半等当点 12.5 mL 时 pH≈pKa，等当点 25 mL 时 pH≈8.72。完整版含五体系、物种分布、指示剂推荐与导出。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function phAt(v){var Ka=Math.pow(10,-4.76),Kw=1e-14,V0=25,Ca=0.1*V0/(V0+v),Cb=0.1*v/(V0+v);
  function f(lh){var h=Math.pow(10,lh);return h-Kw/h+Cb-Ca*Ka/(Ka+h);}
  var lo=-16,hi=2;for(var i=0;i<120;i++){var mid=(lo+hi)/2;if(f(mid)>0)hi=mid;else lo=mid;}return -(lo+hi)/2;}
 function render(){var ph=phAt(vol);q('big').textContent='pH ≈ '+ph.toFixed(2);
  var note=Math.abs(vol-12.5)<0.26?'半等当点：pH≈pKa=4.76':Math.abs(vol-25)<0.26?'等当点：醋酸钠水解，pH≈8.72，选酚酞':vol<25?'等当点前：HA/A⁻ 缓冲区':'等当点后：过量 OH⁻ 主导';
  q('status').textContent='已滴加 NaOH '+vol.toFixed(1)+' mL · '+note;q('direct').href='works/titration-lab/';}
 q('swap').addEventListener('click',function(){vol=25;render();ctx.toast('已跳到等当点 25 mL');});
 render();
 return{update:function(np){if(np&&np.vol!=null){vol=Math.max(0,Math.min(50,+np.vol||0));render();}},destroy:function(){}};
}


,'queue-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var lam=Math.max(1,Math.min(60,+p.lambda!=null?+p.lambda:12));
 var c=Math.max(1,Math.min(12,Math.round(+p.servers!=null?+p.servers:4)));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#1d4ed8;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#2563eb,#1d4ed8);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">加一台服务台</button>'
 +'<a data-role="direct" href="works/queue-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#eff6ff;color:#1e40af;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(37,99,235,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">平均服务 15 分钟（μ=4 人/时/台）。拖右侧 λ 与服务台数滑杆看等待概率 Pw 与平均排队等待 Wq（M/M/c · Erlang C）；完整版含服务水平、成本最优配台、蒙特卡洛仿真与导出。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var mu=4,a=lam/mu,rho=a/c;
  if(rho>=1){q('big').textContent='ρ = '+rho.toFixed(2)+' ≥ 1';
   q('status').textContent='λ='+lam+' 人/时 · c='+c+' 台：系统不稳定，队列无限增长，至少需要 '+(Math.floor(a)+1)+' 台';}
  else{var B=1;for(var k=1;k<=c;k++)B=a*B/(k+a*B);
   var Pw=B/(1-rho*(1-B)),Wq=Pw/(c*mu-lam)*60;
   q('big').textContent='Pw ≈ '+(Pw*100).toFixed(1)+'%';
   q('status').textContent='λ='+lam+' 人/时 · c='+c+' 台 · ρ='+rho.toFixed(2)+' · 平均排队等待 Wq ≈ '+Wq.toFixed(1)+' 分钟';}
  q('direct').href='works/queue-lab/';}
 q('swap').addEventListener('click',function(){c=Math.min(12,c+1);render();ctx.toast('服务台数 c = '+c);});
 render();
 return{update:function(np){if(!np)return;
  if(np.lambda!=null)lam=Math.max(1,Math.min(60,+np.lambda||12));
  if(np.servers!=null)c=Math.max(1,Math.min(12,Math.round(+np.servers||4)));
  render();},destroy:function(){}};
}


,'beam-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var L=Math.max(1,Math.min(12,+p.span!=null?+p.span:4));
 var P=Math.max(1,Math.min(100,+p.load!=null?+p.load:10));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#b45309;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#d97706,#b45309);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">截面加高 50mm</button>'
 +'<a data-role="direct" href="works/beam-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fffbeb;color:#92400e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(217,119,6,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">截面 100×h mm、E=200GPa 钢材，跨中集中力。拖右侧跨度与荷载滑杆看最大挠度 δ=PL³/(48EI) 与挠跨比；完整版含任意位置荷载+均布叠加、三图、实测反算 EI 与截面反算。</p></div>';
 var h=200;
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var I=0.1*Math.pow(h/1000,3)/12,E=200e9;
  var delta=P*1000*Math.pow(L,3)/(48*E*I)*1000;
  var M=P*L/4,sigma=M*1000*(h/2000)/I/1e6;
  q('big').textContent='δmax ≈ '+delta.toFixed(2)+' mm';
  q('status').textContent='L='+L+' m · P='+P+' kN · 截面 100×'+h+'mm · Mmax='+M.toFixed(1)+' kN·m · σ≈'+sigma.toFixed(1)+' MPa · 挠跨比 L/'+Math.round(L*1000/delta);
  q('direct').href='works/beam-lab/';}
 q('swap').addEventListener('click',function(){h=h>=400?150:h+50;render();ctx.toast('截面高度 h = '+h+' mm');});
 render();
 return{update:function(np){if(!np)return;
  if(np.span!=null)L=Math.max(1,Math.min(12,+np.span||4));
  if(np.load!=null)P=Math.max(1,Math.min(100,+np.load||10));
  render();},destroy:function(){}};
}


,'bloom-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var nK=Math.max(1,Math.min(100,+p.n!=null?+p.n:10));
 var pPct=Math.max(1,Math.min(10,+p.p!=null?+p.p:1));
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#0f766e;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#14b8a6,#0f766e);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">误判率降一档</button>'
 +'<a data-role="direct" href="works/bloom-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#f0fdfa;color:#115e59;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(13,148,136,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">拖右侧元素数与误判率滑杆看理论最优位数组大小 m 与哈希数 k；完整版含真实位数组模拟实测误判率、成员查询、计数模式删除与内存预算反算。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var n=nK*1000,pr=pPct/100;
  var m=Math.ceil(-n*Math.log(pr)/Math.pow(Math.LN2,2));
  var k=Math.max(1,Math.round(m/n*Math.LN2));
  var actual=Math.pow(1-Math.exp(-k*n/m),k);
  q('big').textContent='m ≈ '+(m/8192).toFixed(1)+' KiB';
  q('status').textContent='n='+n.toLocaleString()+' · 目标 p='+pPct+'% · m='+m.toLocaleString()+' bits · k='+k+' · 实际理论误判率 '+(actual*100).toFixed(2)+'% · '+(m/n).toFixed(2)+' bits/元素';
  q('direct').href='works/bloom-lab/';}
 q('swap').addEventListener('click',function(){pPct=pPct<=1?10:pPct-1;render();ctx.toast('目标误判率 p = '+pPct+'%');});
 render();
 return{update:function(np){if(!np)return;
  if(np.n!=null)nK=Math.max(1,Math.min(100,+np.n||10));
  if(np.p!=null)pPct=Math.max(1,Math.min(10,+np.p||1));
  render();},destroy:function(){}};
}

,'tide-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var days=Math.max(3,Math.min(30,+p.days!=null?+p.days:30));
 var ampCm=Math.max(10,Math.min(200,+p.amp!=null?+p.amp:80));
 var spring=true;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:40px;font-weight:900;color:#0369a1;line-height:1.1"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#0284c7,#0369a1);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">切到小潮看潮差</button>'
 +'<a data-role="direct" href="works/tide-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#f0f9ff;color:#075985;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(2,132,199,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">拖右侧观测天数与 M2 振幅：S2 按 M2 的 0.44 倍估算，大潮潮差约 2×(M2+S2)、小潮约 2×|M2−S2|；观测不足 14 天时 M2 与 S2 难以分离。完整版可导入逐时潮高做五分潮最小二乘拟合与 48 小时预报。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var m2=ampCm/100,s2=m2*0.44;
  var range=spring?2*(m2+s2):2*Math.abs(m2-s2);
  q('big').textContent=(spring?'大潮':'小潮')+'潮差 ≈ '+range.toFixed(2)+' m';
  q('status').textContent='M2 '+m2.toFixed(2)+' m · S2 估算 '+s2.toFixed(2)+' m · 观测 '+days+' 天 · '+(days<14?'⚠ 不足 14 天，M2/S2 分离不可靠':'≥14 天，M2/S2 可分离');
  q('swap').textContent=spring?'切到小潮看潮差':'切到大潮看潮差';
  q('direct').href='works/tide-lab/';}
 q('swap').addEventListener('click',function(){spring=!spring;render();ctx.toast(spring?'已切到大潮':'已切到小潮');});
 render();
 return{update:function(np){if(!np)return;
  if(np.days!=null)days=Math.max(3,Math.min(30,+np.days||30));
  if(np.amp!=null)ampCm=Math.max(10,Math.min(200,+np.amp||80));
  render();},destroy:function(){}};
}


,'pid-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var kp=Math.max(0.1,Math.min(10,(+p.kp!=null?+p.kp:18)/10));
 var ti=Math.max(5,Math.min(120,+p.ti!=null?+p.ti:33));
 var lamIdx=1;var lams=[5,10,20];
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:34px;font-weight:900;color:#b45309;line-height:1.15"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" data-role="swap" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;border:0;background:linear-gradient(90deg,#f59e0b,#b45309);color:#fff;font-weight:900;font-family:inherit;cursor:pointer">IMC λ 换一档</button>'
 +'<a data-role="direct" href="works/pid-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fffbeb;color:#92400e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(217,119,6,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">示例对象 K=1.2、T=30s、L=5s。拖右侧 Kp/Ti 与 IMC 建议对照；完整版含闭环曲线仿真、三种整定规则对比、阶跃响应 CSV 两点法辨识与指标导出。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var K=1.2,T=30,L=5,lam=lams[lamIdx];
  var ikp=(2*T+L)/(2*K*(lam+L)),iti=T+L/2,itd=T*L/(2*T+L);
  q('big').textContent='IMC 建议 Kp ≈ '+ikp.toFixed(2);
  q('status').textContent='λ='+lam+'s · IMC: Kp '+ikp.toFixed(2)+' / Ti '+iti.toFixed(1)+'s / Td '+itd.toFixed(2)+'s · 你当前: Kp '+kp.toFixed(1)+' / Ti '+ti+'s · '+(kp>ikp*1.5?'⚠ Kp 明显偏大，易超调振荡':kp<ikp*0.5?'Kp 偏小，响应会慢':'Kp 在 IMC 建议附近');
  q('direct').href='works/pid-lab/';}
 q('swap').addEventListener('click',function(){lamIdx=(lamIdx+1)%lams.length;render();ctx.toast('IMC λ = '+lams[lamIdx]+'s');});
 render();
 return{update:function(np){if(!np)return;
  if(np.kp!=null)kp=Math.max(0.1,Math.min(10,(+np.kp||18)/10));
  if(np.ti!=null)ti=Math.max(5,Math.min(120,+np.ti||33));
  render();},destroy:function(){}};
}


,'ecg-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var hr=Math.max(40,Math.min(160,+p.hr!=null?+p.hr:72));
 var noise=Math.max(0,Math.min(50,+p.noise!=null?+p.noise:5))/100;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:34px;font-weight:900;color:#be123c;line-height:1.15"></div>'
 +'<canvas data-role="cv" width="640" height="180" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(190,18,60,.25);background:#fff7f8" role="img" aria-label="合成心电波形预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/ecg-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fff1f2;color:#9f1239;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(190,18,60,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">合成信号预览（非医疗诊断）。拖右侧心率/噪声看波形变化；完整版含 Pan-Tompkins R 峰检测、RR/HRV 指标、导入自己的 CSV 与导出。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var rr=60/hr,fs=250,dur=6,n=fs*dur,seed=42;
  function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
  var cv=q('cv'),g=cv.getContext('2d');
  g.clearRect(0,0,640,180);
  g.strokeStyle='rgba(190,18,60,.14)';g.lineWidth=1;
  for(var x=0;x<=640;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,180);g.stroke();}
  for(var y=0;y<=180;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(640,y);g.stroke();}
  function gauss(t,mu,sig,amp){var d=(t-mu)/sig;return amp*Math.exp(-0.5*d*d);}
  g.strokeStyle='#be123c';g.lineWidth=2.4;g.beginPath();
  for(var i=0;i<n;i++){
   var t=i/fs,ph=t%rr,v=0;
   v+=gauss(ph,0.16*rr,0.018,0.14)+gauss(ph,0.30*rr,0.008,-0.12)
     +gauss(ph,0.32*rr,0.009,1.0)+gauss(ph,0.34*rr,0.009,-0.22)
     +gauss(ph,0.55*rr,0.032,0.30);
   v+=(rnd()-0.5)*2*noise;
   var px=i/(n-1)*640,py=140-v*105;
   if(i===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.stroke();
  q('big').textContent='心率 '+hr+' bpm';
  q('status').textContent='RR 间期约 '+rr.toFixed(2)+' 秒 · 噪声 '+(noise*100).toFixed(0)+'% · 6 秒预览约 '+Math.round(dur/rr)+' 次搏动';
  q('direct').href='works/ecg-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.hr!=null)hr=Math.max(40,Math.min(160,+np.hr||72));
  if(np.noise!=null)noise=Math.max(0,Math.min(50,+np.noise||0))/100;
  render();},destroy:function(){}};
}


,'bond-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 var coupon=Math.max(0,Math.min(120,+p.coupon!=null?+p.coupon:32))/10;
 var yld=Math.max(0,Math.min(120,+p.yield!=null?+p.yield:28))/10;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:34px;font-weight:900;color:#0f766e;line-height:1.15"></div>'
 +'<canvas data-role="cv" width="640" height="200" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(15,118,110,.25);background:#f0fdfa" role="img" aria-label="债券价格收益率曲线预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/bond-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#ccfbf1;color:#115e59;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(15,118,110,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">10 年期、半年付、面值 100 预览。拖右侧票息/收益率看价格曲线；完整版含久期、凸性、DV01、冲击表误差对照、现金流表与导出。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function priceAt(y){var m=2,n=20,c=coupon/m,pr=0;for(var i=1;i<=n;i++){var cf=c+(i===n?100:0);pr+=cf/Math.pow(1+y/100/m,i);}return pr;}
 function render(){
  var price=priceAt(yld),m=2,n=20,c=coupon/m,pv=0,weighted=0;
  for(var i=1;i<=n;i++){var cf=c+(i===n?100:0),df=Math.pow(1+yld/100/m,-i);pv+=cf*df;weighted+=(i/m)*cf*df;}
  var dmac=weighted/pv,dmod=dmac/(1+yld/100/m);
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,200);
  var ys=[],ps=[];for(var k=0;k<=60;k++){var y=Math.max(0.05,yld-3+6*k/60);ys.push(y);ps.push(priceAt(y));}
  var pmin=Math.min.apply(null,ps),pmax=Math.max.apply(null,ps),pad=(pmax-pmin)*0.12+0.5;pmin-=pad;pmax+=pad;
  g.strokeStyle='rgba(15,118,110,.14)';g.lineWidth=1;
  for(var x=0;x<=640;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,200);g.stroke();}
  for(var yy=0;yy<=200;yy+=40){g.beginPath();g.moveTo(0,yy);g.lineTo(640,yy);g.stroke();}
  g.strokeStyle='#0f766e';g.lineWidth=2.6;g.beginPath();
  for(var j=0;j<ys.length;j++){var px=j/60*600+20,py=185-(ps[j]-pmin)/(pmax-pmin)*165;if(j===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.stroke();
  var cx=20+600/2,cy=185-(price-pmin)/(pmax-pmin)*165;
  g.fillStyle='#f59e0b';g.beginPath();g.arc(cx,cy,6,0,7);g.fill();
  q('big').textContent='价格 '+price.toFixed(2);
  q('status').textContent='票息 '+coupon.toFixed(1)+'% · 收益率 '+yld.toFixed(1)+'% · Macaulay 久期 '+dmac.toFixed(2)+' 年 · 修正久期 '+dmod.toFixed(2)+' · DV01 '+(dmod*price*0.0001).toFixed(4);
  q('direct').href='works/bond-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.coupon!=null)coupon=Math.max(0,Math.min(120,+np.coupon||0))/10;
  if(np.yield!=null)yld=Math.max(0,Math.min(120,+np.yield||0))/10;
  render();},destroy:function(){}};
}
,'signal-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampF(v,d){v=+v;if(!isFinite(v))v=d;return Math.max(2,Math.min(480,v));}
 var f1=clampF(p.freq!=null?p.freq:p.f1,50);
 var f2=clampF(p.freq2!=null?p.freq2:p.f2,120);
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:34px;font-weight:900;color:#0e7c86;line-height:1.15"></div>'
 +'<canvas data-role="cv" width="640" height="200" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(14,124,134,.25);background:#effafa" role="img" aria-label="FFT 幅值谱预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/signal-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#cffafe;color:#155e63;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(14,124,134,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">fs=1024 Hz、N=512、Hann 窗预览：双正弦 幅值 1 / 0.6 的单边幅值谱（相干增益修正）。拖右侧频率看峰移动；完整版含窗函数切换、泄漏对照、峰值表、CSV 导入与导出。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function spectrum(){
  var N=512,fs=1024,re=new Float64Array(N),im=new Float64Array(N),n,k,len;
  for(n=0;n<N;n++){var w=0.5-0.5*Math.cos(2*Math.PI*n/N);
   re[n]=(Math.sin(2*Math.PI*f1*n/fs)+0.6*Math.sin(2*Math.PI*f2*n/fs))*w;}
  for(var i=1,j=0;i<N;i++){var bit=N>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;
   if(i<j){var tr=re[i];re[i]=re[j];re[j]=tr;var ti=im[i];im[i]=im[j];im[j]=ti;}}
  for(len=2;len<=N;len<<=1){var ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang);
   for(var s=0;s<N;s+=len){var cwr=1,cwi=0;
    for(k=0;k<len/2;k++){var ur=re[s+k],ui=im[s+k];
     var vr=re[s+k+len/2]*cwr-im[s+k+len/2]*cwi,vi=re[s+k+len/2]*cwi+im[s+k+len/2]*cwr;
     re[s+k]=ur+vr;im[s+k]=ui+vi;re[s+k+len/2]=ur-vr;im[s+k+len/2]=ui-vi;
     var nwr=cwr*wr-cwi*wi;cwi=cwr*wi+cwi*wr;cwr=nwr;}}}
  var amps=[];
  for(k=0;k<=N/2;k++)amps.push(Math.hypot(re[k],im[k])/(N*0.5)*((k===0||k===N/2)?1:2));
  return amps;
 }
 function render(){
  var amps=spectrum(),fs=1024,N=512;
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,200);
  g.strokeStyle='rgba(14,124,134,.14)';g.lineWidth=1;
  for(var x=0;x<=640;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,200);g.stroke();}
  for(var yy=0;yy<=200;yy+=40){g.beginPath();g.moveTo(0,yy);g.lineTo(640,yy);g.stroke();}
  g.strokeStyle='#0e7c86';g.lineWidth=2.6;g.beginPath();
  for(var k=0;k<amps.length;k++){var px=20+k/(amps.length-1)*600,py=185-Math.min(amps[k],1.25)/1.25*165;
   if(k===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.stroke();
  function peakNear(f){var b=Math.round(f/(fs/N)),best=b;
   for(var k2=Math.max(0,b-3);k2<=Math.min(amps.length-1,b+3);k2++)if(amps[k2]>amps[best])best=k2;
   return{bin:best,amp:amps[best]};}
  var pA=peakNear(f1),pB=peakNear(f2);
  [pA,pB].forEach(function(pk){var px=20+pk.bin/(amps.length-1)*600,py=185-Math.min(pk.amp,1.25)/1.25*165;
   g.fillStyle='#f59e0b';g.beginPath();g.arc(px,py,6,0,7);g.fill();});
  q('big').textContent='峰值 '+(pA.bin*fs/N)+' Hz · '+pA.amp.toFixed(2);
  q('status').textContent='f₁ '+f1+' Hz 峰幅值 '+pA.amp.toFixed(3)+' · f₂ '+f2+' Hz 峰幅值 '+pB.amp.toFixed(3)
   +' · Δf='+(fs/N)+' Hz · 奈奎斯特 '+(fs/2)+' Hz';
  q('direct').href='works/signal-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.freq!=null||np.f1!=null)f1=clampF(np.freq!=null?np.freq:np.f1,50);
  if(np.freq2!=null||np.f2!=null)f2=clampF(np.freq2!=null?np.freq2:np.f2,120);
  render();},destroy:function(){}};
}


,'map-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var lat=clampV(p.lat,45,0,75), clon=clampV(p.clon,105,-180,180);
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#166534;line-height:1.15"></div>'
 +'<canvas data-role="cv" width="640" height="240" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(22,101,52,.25);background:#f0fdf4" role="img" aria-label="墨卡托投影 Tissot 变形椭圆预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/map-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#dcfce7;color:#166534;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(22,101,52,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">墨卡托投影预览：圆圈是地面上等大的圆（Tissot 指示椭圆），纬度越高被放大得越夸张——60°N 面积放大 4 倍。拖右侧纬度看变形；完整版含四种投影对比、h/k/面积/角度变形诊断、CSV 批量导入与导出。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function mercY(la){var r=la*Math.PI/180;return Math.log(Math.tan(Math.PI/4+r/2));}
 function render(){
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,240);
  var sx=640/(2*Math.PI), sy=240/(2*mercY(75));
  function X(lon){return 320+(lon-clon)*Math.PI/180*sx;}
  function Y(la){return 120-mercY(la)*sy;}
  g.strokeStyle='rgba(22,101,52,.16)';g.lineWidth=1;
  for(var lon=-180;lon<=180;lon+=30){g.beginPath();g.moveTo(X(lon),0);g.lineTo(X(lon),240);g.stroke();}
  for(var la=-60;la<=75;la+=15){g.beginPath();g.moveTo(0,Y(la));g.lineTo(640,Y(la));g.stroke();}
  [-60,-30,0,30,60].forEach(function(la2){
   for(var dlon=-150;dlon<=150;dlon+=50){
    var lon2=clon+dlon; if(lon2<-180||lon2>180)continue;
    var k=1/Math.cos(la2*Math.PI/180), r=13*k;
    g.beginPath();g.arc(X(lon2),Y(la2),r,0,7);
    g.fillStyle=(la2===Math.round(lat/15)*15)?'rgba(245,158,11,.35)':'rgba(22,163,74,.18)';g.fill();
    g.strokeStyle='#15803d';g.lineWidth=1.6;g.stroke();}});
  var kk=1/Math.cos(lat*Math.PI/180);
  g.beginPath();g.arc(320,Y(lat),13*kk,0,7);g.strokeStyle='#d97706';g.lineWidth=3;g.stroke();
  q('big').textContent=lat.toFixed(0)+'°N 面积放大 '+(kk*kk).toFixed(2)+' 倍';
  q('status').textContent='墨卡托 h=k=sec φ='+kk.toFixed(3)+' · 面积比 '+(kk*kk).toFixed(3)
   +' · 角度变形 0°（等角）· 中心经线 '+clon.toFixed(0)+'°';
  q('direct').href='works/map-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.lat!=null)lat=clampV(np.lat,45,0,75);
  if(np.clon!=null)clon=clampV(np.clon,105,-180,180);
  render();},destroy:function(){}};
}
,'genetics-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var pf=clampV(p.pfreq,55,5,95);
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#7c3aed;line-height:1.15"></div>'
 +'<canvas data-role="cv" width="640" height="240" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(124,58,237,.25);background:#f5f3ff" role="img" aria-label="Hardy-Weinberg 基因型比例预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/genetics-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#ede9fe;color:#5b21b6;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(124,58,237,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">Hardy–Weinberg 平衡预览：三根柱是 AA / Aa / aa 的期望比例 p² / 2pq / q²，杂合子 Aa 在 p=0.5 时最高（50%）。拖右侧 p 看比例变化；完整版含卡方检验与 p 值、ABO 频率估计、连锁不平衡、选择模拟与 CSV 批量。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var pp=pf/100, qq=1-pp, vals=[pp*pp,2*pp*qq,qq*qq], names=['AA','Aa','aa'], cols=['#7c3aed','#a78bfa','#ddd6fe'];
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,240);
  vals.forEach(function(v,i){var h=v*180,x=110+i*170;g.fillStyle=cols[i];g.beginPath();g.roundRect(x,205-h,110,h,10);g.fill();
   g.fillStyle='#4c1d95';g.font='bold 22px sans-serif';g.textAlign='center';
   g.fillText(names[i]+' '+(v*100).toFixed(1)+'%',x+55,232);});
  q('big').textContent='p='+pp.toFixed(2)+' 时杂合子 Aa '+(vals[1]*100).toFixed(1)+'%';
  q('status').textContent='期望比例 AA : Aa : aa = '+vals.map(function(v){return (v*100).toFixed(1)+'%';}).join(' : ')+' · p=0.55 对应计数 30/50/20 的校准样例';
  q('direct').href='works/genetics-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.pfreq!=null)pf=clampV(np.pfreq,55,5,95);
  render();},destroy:function(){}};
}
,'pv-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var irr=clampV(p.irr,1000,200,1200), tc=clampV(p.tcell,25,0,75);
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#b45309;line-height:1.15"></div>'
 +'<canvas data-role="cv" width="640" height="240" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(180,83,9,.25);background:#fffbeb" role="img" aria-label="光伏 IV 曲线预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/pv-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fef3c7;color:#92400e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(180,83,9,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">IV 曲线预览（简化估算）：辐照度主要抬高短路电流 Isc，温度主要拉低开路电压 Voc。拖右侧参数看曲线伸缩；完整版用单二极管模型精确求解，含 MPP、填充因子与实测 CSV 残差诊断。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var isc=9.985*irr/1000, voc=39.228-0.12*(tc-25)+1.5*Math.log(irr/1000);
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,240);
  g.strokeStyle='rgba(180,83,9,.18)';g.lineWidth=1;
  for(var i=1;i<5;i++){g.beginPath();g.moveTo(50+i*115,15);g.lineTo(50+i*115,205);g.stroke();
   g.beginPath();g.moveTo(50,15+i*38);g.lineTo(625,15+i*38);g.stroke();}
  g.strokeStyle='#d97706';g.lineWidth=3.5;g.beginPath();
  for(var k=0;k<=60;k++){var v=voc*k/60;
   var cur=isc*(1-Math.pow(v/voc,14));
   var x=50+575*(v/45), y=205-185*(cur/12);
   if(k===0)g.moveTo(x,y);else g.lineTo(x,y);}
  g.stroke();
  var vmpp=voc*0.81, impp=isc*0.93, pmpp=vmpp*impp;
  g.fillStyle='#b45309';g.beginPath();g.arc(50+575*(vmpp/45),205-185*(impp/12),7,0,7);g.fill();
  q('big').textContent='Pmpp ≈ '+pmpp.toFixed(0)+' W（预览估算）';
  q('status').textContent='Isc≈'+isc.toFixed(2)+' A · Voc≈'+voc.toFixed(2)+' V · MPP≈'+vmpp.toFixed(1)+' V / '+impp.toFixed(2)+' A · 辐照 '+irr.toFixed(0)+' W/m² · 电池温 '+tc.toFixed(0)+'°C';
  q('direct').href='works/pv-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.irr!=null)irr=clampV(np.irr,1000,200,1200);
  if(np.tcell!=null)tc=clampV(np.tcell,25,0,75);
  render();},destroy:function(){}};
}
,'readability-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var avg=clampV(p.avglen,24,8,60);
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#0f766e;line-height:1.15"></div>'
 +'<canvas data-role="cv" width="640" height="240" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(15,118,110,.25);background:#f0fdfa" role="img" aria-label="句长分布预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/readability-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#ccfbf1;color:#115e59;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(15,118,110,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">句长分布预览：柱子是不同长度句子的占比，平均句长越长、长句（&gt;40 字）越多越难读。拖右侧平均句长看分布右移；完整版粘贴自己的文本做字频、常用字覆盖与可读性评分。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var bins=[0,0,0,0,0,0], sd=Math.max(4,avg*0.45), total=0;
  for(var x=2;x<=90;x++){var w=Math.exp(-Math.pow(x-avg,2)/(2*sd*sd));
   var b=x<=10?0:x<=20?1:x<=30?2:x<=40?3:x<=55?4:5;bins[b]+=w;total+=w;}
  bins=bins.map(function(v){return v/total;});
  var labels=['≤10','11-20','21-30','31-40','41-55','>55'];
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,240);
  var mx=Math.max.apply(null,bins);
  bins.forEach(function(v,i){var h=mx?v/mx*165:0,x=45+i*98;
   g.fillStyle=i>=4?'#f59e0b':'#14b8a6';g.beginPath();g.roundRect(x,200-h,72,h,9);g.fill();
   g.fillStyle='#134e4a';g.font='bold 19px sans-serif';g.textAlign='center';
   g.fillText(labels[i],x+36,228);
   g.fillText(Math.round(v*100)+'%',x+36,190-h);});
  var longPct=Math.round((bins[4]+bins[5])*100);
  q('big').textContent='平均句长 '+avg.toFixed(0)+' 字 · 长句约 '+longPct+'%';
  q('status').textContent='长句（>40 字）占比约 '+longPct+'%'+(longPct>25?'，偏高，建议拆句':longPct>10?'，适中':'，较易读')+' · 预览为正态近似，完整版按真实文本逐句统计';
  q('direct').href='works/readability-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.avglen!=null)avg=clampV(np.avglen,24,8,60);
  render();},destroy:function(){}};
}
,'eoq-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var D=clampV(p.annualDemand,12000,1000,100000);
 var S=60,H=3;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#0f766e;line-height:1.15;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="300" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(15,118,110,.25);background:#f0fdfa" role="img" aria-label="订货成本与持有成本曲线预览"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/eoq-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#ccfbf1;color:#115e59;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(15,118,110,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">成本曲线预览：预览固定单次订货成本 S=60 元、单位年持有成本 H=3 元，只拖年需求量 D。蓝线订货成本随订货量 Q 下降、橙线持有成本上升、绿线总成本呈 U 形，虚线为经济订货批量 EOQ=√(2DS/H)；完整版可改全部参数，做安全库存、数量折扣与 CSV 批量。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var eoq=Math.sqrt(2*D*S/H);
  var orders=D/eoq, ordCost=D/eoq*S, holdCost=eoq/2*H, total=ordCost+holdCost;
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,300);
  var qMin=eoq/4,qMax=eoq*4,padL=58,padR=16,padT=34,padB=42;
  var pw=640-padL-padR,ph=300-padT-padB;
  function cost(Q){return{ordering:D/Q*S,holding:Q/2*H,total:D/Q*S+Q/2*H};}
  var yMax=cost(qMin).total*1.05;
  function X(Q){return padL+pw*(Q-qMin)/(qMax-qMin);}
  function Y(c){return padT+ph*(1-c/yMax);}
  g.font='15px sans-serif';
  for(var i=0;i<=4;i++){var y=padT+ph*i/4;
   g.strokeStyle='#d7ece8';g.beginPath();g.moveTo(padL,y);g.lineTo(padL+pw,y);g.stroke();
   g.fillStyle='#52706b';g.textAlign='right';
   g.fillText(Math.round(yMax*(1-i/4)).toLocaleString(),padL-6,y+5);}
  [qMin,eoq/2,eoq,eoq*2,qMax].forEach(function(Q){
   g.fillStyle='#52706b';g.textAlign='center';
   g.fillText(Math.round(Q).toLocaleString(),X(Q),padT+ph+22);});
  g.fillStyle='#52706b';g.textAlign='center';
  g.fillText('订货量 Q（件）',padL+pw/2,padT+ph+40);
  var series=[['ordering','#2563eb','订货成本'],['holding','#ea580c','持有成本'],['total','#0f766e','总成本']];
  series.forEach(function(s,si){
   g.strokeStyle=s[1];g.lineWidth=s[0]==='total'?4:3;g.beginPath();
   for(var j=0;j<=120;j++){var Q=qMin+(qMax-qMin)*j/120;
    var x=X(Q),yy=Math.max(padT-4,Y(cost(Q)[s[0]]));
    if(j===0)g.moveTo(x,yy);else g.lineTo(x,yy);}
   g.stroke();
   g.fillStyle=s[1];g.textAlign='left';g.font='bold 16px sans-serif';
   g.fillText('— '+s[2],padL+8+si*118,22);g.font='15px sans-serif';});
  g.strokeStyle='#0f766e';g.lineWidth=2;g.setLineDash([6,5]);
  g.beginPath();g.moveTo(X(eoq),padT);g.lineTo(X(eoq),padT+ph);g.stroke();
  g.setLineDash([]);
  g.fillStyle='#0f766e';g.beginPath();g.arc(X(eoq),Y(total),6,0,Math.PI*2);g.fill();
  g.font='bold 16px sans-serif';g.textAlign='left';
  g.fillText('EOQ='+Math.round(eoq).toLocaleString(),X(eoq)+10,Y(total)-10);
  q('big').textContent='EOQ ≈ '+eoq.toFixed(0)+' 件/次 · 年订 '+orders.toFixed(1)+' 次';
  q('status').textContent='年需求 D='+Math.round(D).toLocaleString()+' 件（S=60 元、H=3 元固定）：年订货成本 '+
   Math.round(ordCost).toLocaleString()+' 元 = 年持有成本 '+Math.round(holdCost).toLocaleString()+
   ' 元，年相关总成本 '+Math.round(total).toLocaleString()+' 元；订货量偏离 ±20% 只多花约 2%。';
  q('direct').href='works/eoq-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.annualDemand!=null)D=clampV(np.annualDemand,12000,1000,100000);
  render();},destroy:function(){}};
}
,'noise-dose-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var level=clampV(p.level,88,60,110);
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#0e7490;line-height:1.15;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="300" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(14,116,144,.25);background:#ecfeff" role="img" aria-label="NIOSH 与 OSHA 两套标准下 8 小时剂量条形图"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/noise-dose-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#cffafe;color:#155e75;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(14,116,144,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖声级：按 NIOSH（85 dBA/8h、3 dB 交换率）算该声级允许停留时长 Ti=8/2^((L−85)/3)，并与 OSHA（90 dBA/8h、5 dB 交换率）对照待满 8 小时的剂量。完整版可分段输入一整天、粘贴 CSV、算剩余允许时长与护耳器 NRR 折减。估算不替代职业卫生检测。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var tiN=8/Math.pow(2,(level-85)/3);
  var tiO=8/Math.pow(2,(level-90)/5);
  var doseN=100*8/tiN, doseO=100*8/tiO;
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,300);
  var bars=[
   {label:'NIOSH 8h 剂量',val:doseN,color:doseN>100?'#dc2626':doseN>=50?'#d97706':'#0e7490'},
   {label:'OSHA 8h 剂量',val:doseO,color:doseO>100?'#dc2626':doseO>=50?'#d97706':'#0891b2'}];
  var padL=150,padR=90,barW=640-padL-padR;
  var maxV=Math.max(120,doseN,doseO);
  var x100=padL+barW*100/maxV;
  g.strokeStyle='#dc2626';g.lineWidth=2;g.setLineDash([6,5]);
  g.beginPath();g.moveTo(x100,36);g.lineTo(x100,232);g.stroke();g.setLineDash([]);
  g.fillStyle='#dc2626';g.font='bold 16px sans-serif';g.textAlign='center';
  g.fillText('限值 100%',x100,26);
  bars.forEach(function(b,i){
   var y=64+i*92,h=48;
   var w=Math.max(3,barW*b.val/maxV);
   g.fillStyle='#155e75';g.font='bold 17px sans-serif';g.textAlign='right';
   g.fillText(b.label,padL-12,y+h/2+6);
   g.fillStyle='#e0f2fe';g.fillRect(padL,y,barW,h);
   g.fillStyle=b.color;g.fillRect(padL,y,w,h);
   g.fillStyle='#123039';g.textAlign='left';
   g.fillText(Math.round(b.val)+'%',padL+w+10,y+h/2+6);});
  g.fillStyle='#4d6b74';g.font='15px sans-serif';g.textAlign='center';
  g.fillText('在 '+Math.round(level)+' dBA 待满 8 小时，两套标准的剂量对照',320,282);
  q('big').textContent=Math.round(level)+' dBA · NIOSH 允许约 '+
   (tiN>=1?tiN.toFixed(1)+' 小时':Math.round(tiN*60)+' 分钟');
  q('status').textContent='声级 '+Math.round(level)+' dBA：NIOSH 允许时长 '+
   tiN.toFixed(2)+' 小时（待满 8 小时剂量 '+Math.round(doseN)+'%'+(doseN>100?'，超标':'')+
   '）；OSHA 允许时长 '+tiO.toFixed(2)+' 小时（8 小时剂量 '+Math.round(doseO)+'%'+
   (doseO>100?'，超标':'')+'）。声级每升 3 dB，NIOSH 允许时长减半。';
  q('direct').href='works/noise-dose-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.level!=null)level=clampV(np.level,88,60,110);
  render();},destroy:function(){}};
}
,'orbit-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var r2=clampV(p.r2,42164,7000,60000);
 var R1=6771,MU=398600;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#4f46e5;line-height:1.15;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="440" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(79,70,229,.25);background:#fbfbff" role="img" aria-label="出发圆轨道、目标圆轨道与霍曼转移椭圆示意图"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/orbit-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e0e7ff;color:#3730a3;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(79,70,229,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖目标轨道半径：出发轨道固定为 ISS 约 6,771 km（地球中心 μ=398,600 km³/s²），按霍曼转移算两次脉冲 Δv 与转移时间，橙色半椭圆为转移轨道。完整版可换太阳中心算地球→火星、自定义 μ、CSV 批量比较。二体共面圆轨道脉冲模型，不含平面变化与大气。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function fmtKm(x){return Math.round(x).toLocaleString('en-US')+' km';}
 function render(){
  var a=(R1+r2)/2;
  var vc1=Math.sqrt(MU/R1),vc2=Math.sqrt(MU/r2);
  var vt1=Math.sqrt(MU*(2/R1-1/a)),vt2=Math.sqrt(MU*(2/r2-1/a));
  var dv1=Math.abs(vt1-vc1),dv2=Math.abs(vc2-vt2),dv=dv1+dv2;
  var tH=Math.PI*Math.sqrt(Math.pow(a,3)/MU)/3600;
  var phi=180-Math.sqrt(MU/Math.pow(r2,3))*Math.PI*Math.sqrt(Math.pow(a,3)/MU)*180/Math.PI;
  phi=((phi%360)+360)%360;if(phi>180)phi-=360;
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,440);
  var cx=320,cy=220,maxR=Math.max(R1,r2),scale=(220-40)/maxR;
  function px(x){return cx+x*scale;}
  function py(y){return cy-y*scale;}
  g.lineWidth=3;
  g.strokeStyle='#0891b2';g.beginPath();g.arc(cx,cy,r2*scale,0,Math.PI*2);g.stroke();
  g.strokeStyle='#4f46e5';g.beginPath();g.arc(cx,cy,R1*scale,0,Math.PI*2);g.stroke();
  var ec=(R1-r2)/2,ea=(R1+r2)/2,eb=Math.sqrt(R1*r2);
  g.strokeStyle='#d97706';g.lineWidth=4;g.beginPath();
  for(var i=0;i<=90;i++){var th=Math.PI*i/90;
   var ex=ec+ea*Math.cos(th),ey=eb*Math.sin(th);
   if(i===0)g.moveTo(px(ex),py(ey));else g.lineTo(px(ex),py(ey));}
  g.stroke();
  g.fillStyle='#17203a';g.beginPath();g.arc(cx,cy,8,0,Math.PI*2);g.fill();
  g.fillStyle='#4f46e5';g.beginPath();g.arc(px(R1),py(0),7,0,Math.PI*2);g.fill();
  g.fillStyle='#d97706';g.beginPath();g.arc(px(-r2),py(0),7,0,Math.PI*2);g.fill();
  g.font='bold 19px sans-serif';g.textAlign='center';
  g.fillStyle='#4f46e5';g.fillText('出发 ISS',px(R1)+52,py(0)+30);
  g.fillStyle='#b45309';g.fillText('到达 Δv₂',px(-r2),py(0)-18);
  g.fillStyle='#55607c';g.font='17px sans-serif';
  g.fillText('目标轨道半径 '+fmtKm(r2),320,424);
  q('big').textContent='总 Δv '+dv.toFixed(3)+' km/s · 飞 '+tH.toFixed(2)+' 小时';
  q('status').textContent='ISS（6,771 km）→ '+fmtKm(r2)+'：Δv₁ '+dv1.toFixed(3)+
   ' km/s（加速）+ Δv₂ '+dv2.toFixed(3)+' km/s（加速圆化），转移椭圆半长轴 '+
   fmtKm(a)+'，相位角 '+phi.toFixed(1)+'°（出发时目标应领先）。目标半径拖到 42,164 km 即 GEO，总 Δv 3.857 km/s。';
  q('direct').href='works/orbit-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.r2!=null)r2=clampV(np.r2,42164,7000,60000);
  render();},destroy:function(){}};
}
,'runoff-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var C=clampV(p.c,0.8,0.05,0.95);
 var I=100,A=1;
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#0369a1;line-height:1.15;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(3,105,161,.25);background:#f7fcff" role="img" aria-label="洪峰流量 Q 随径流系数 C 变化的直线图，含当前点标记"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/runoff-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e0f2fe;color:#075985;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(3,105,161,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖径流系数 C：降雨强度固定 i=100 mm/h、汇水面积 A=1 km²，按推理法 Q=C·i·A/3.6 算洪峰流量，橙点为当前 C。完整版可改 i 与 A、用 IDF 公式算 i、算 Kirpich 汇流时间与敏感性、CSV 批量比较。小汇水区均匀降雨模型，C 为经验系数，不替代当地暴雨强度公式与设计规范。</p></div>';
 function q(r){return el.querySelector('[data-role="'+r+'"]');}
 function render(){
  var Q=C*I*A/3.6;
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,420);
  var padL=76,padR=24,padT=34,padB=52,pw=640-padL-padR,ph=420-padT-padB;
  var qMax=I*A/3.6*1.12;
  function X(c){return padL+c*pw;}
  function Y(v){return padT+ph-(v/qMax)*ph;}
  g.font='17px sans-serif';
  for(var k=0;k<=4;k++){var qv=qMax*k/4,yy=Y(qv);
   g.strokeStyle=k===0?'#9db8cc':'#e2eef6';g.lineWidth=1.4;
   g.beginPath();g.moveTo(X(0),yy);g.lineTo(X(1),yy);g.stroke();
   g.fillStyle='#52687c';g.textAlign='right';
   g.fillText(qv.toFixed(0),X(0)-8,yy+6);}
  g.textAlign='center';
  for(var j=0;j<=5;j++){var cvv=j/5;
   g.fillStyle='#52687c';g.fillText(cvv.toFixed(1),X(cvv),padT+ph+26);}
  g.fillStyle='#14273a';g.font='bold 19px sans-serif';
  g.fillText('径流系数 C',padL+pw/2,412);
  g.save();g.translate(22,padT+ph/2);g.rotate(-Math.PI/2);
  g.fillText('洪峰流量 Q (m³/s)',0,0);g.restore();
  g.textAlign='left';
  g.fillText('Q 随 C 变化（i=100 mm/h，A=1 km²）',X(0),24);
  g.strokeStyle='#0369a1';g.lineWidth=4;
  g.beginPath();g.moveTo(X(0),Y(0));g.lineTo(X(1),Y(I*A/3.6));g.stroke();
  g.strokeStyle='rgba(217,119,6,.55)';g.lineWidth=2;g.setLineDash([7,6]);
  g.beginPath();g.moveTo(X(C),Y(0));g.lineTo(X(C),Y(Q));g.lineTo(X(0),Y(Q));g.stroke();
  g.setLineDash([]);
  g.fillStyle='#d97706';g.beginPath();g.arc(X(C),Y(Q),9,0,Math.PI*2);g.fill();
  g.fillStyle='#92400e';g.font='bold 19px sans-serif';
  g.textAlign=C>0.72?'right':'left';
  g.fillText('C='+C.toFixed(2)+'，Q='+Q.toFixed(2)+' m³/s',X(C)+(C>0.72?-14:14),Y(Q)-14);
  q('big').textContent='洪峰 Q '+Q.toFixed(2)+' m³/s · '+Math.round(Q*1000).toLocaleString('en-US')+' L/s';
  q('status').textContent='C='+C.toFixed(2)+'，i=100 mm/h，A=1 km²（100 ha）：Q=C·i·A/3.6='+
   Q.toFixed(2)+' m³/s。C 每差 0.1，Q 差 '+(0.1*I*A/3.6).toFixed(2)+
   ' m³/s——C 是经验系数，取值依据比公式本身更关键。拖到 C=0.80 即已知答案 22.22 m³/s。';
  q('direct').href='works/runoff-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.c!=null)C=clampV(np.c,0.8,0.05,0.95);
  render();},destroy:function(){}};
}
,'option-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var sigmaPct=clampV(p.sigma,20,5,80);
 var S=100,K=100,T=1,r=0.05;
 function erf(x){var s=x<0?-1:1,ax=Math.abs(x),t=1/(1+0.3275911*ax);
  var y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-ax*ax);
  return s*y;}
 function N(x){return 0.5*(1+erf(x/Math.SQRT2));}
 function callPrice(sig){
  var d1=(Math.log(S/K)+(r+0.5*sig*sig)*T)/(sig*Math.sqrt(T)),d2=d1-sig*Math.sqrt(T);
  return S*N(d1)-K*Math.exp(-r*T)*N(d2);}
 function delta(sig){
  var d1=(Math.log(S/K)+(r+0.5*sig*sig)*T)/(sig*Math.sqrt(T));return N(d1);}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#1d4ed8;line-height:1.15;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(29,78,216,.25);background:#f6f9ff" role="img" aria-label="看涨期权价格随波动率变化的曲线图，含当前点标记"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/option-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e3ebfd;color:#1e3a8a;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(29,78,216,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖波动率 σ：固定 S=K=100、T=1 年、r=5%、q=0，按 Black-Scholes 算欧式看涨价，橙点为当前 σ。完整版可改全部参数看五希腊字母、用种子可复现蒙特卡洛交叉验证、填市场价反解隐含波动率、CSV 批量定价。欧式/对数正态/恒定波动率模型，不替代真实交易报价。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var sig=sigmaPct/100,price=callPrice(sig);
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,420);
  var padL=76,padR=24,padT=34,padB=52,pw=640-padL-padR,ph=420-padT-padB;
  var yMax=callPrice(0.8)*1.12;
  function X(s){return padL+(s-5)/75*pw;}
  function Y(v){return padT+ph-(v/yMax)*ph;}
  g.font='17px sans-serif';
  for(var k=0;k<=4;k++){var v=yMax*k/4,yy=Y(v);
   g.strokeStyle=k===0?'#9db8cc':'#e2ecfa';g.lineWidth=1.4;
   g.beginPath();g.moveTo(X(5),yy);g.lineTo(X(80),yy);g.stroke();
   g.fillStyle='#54637d';g.textAlign='right';
   g.fillText(v.toFixed(0),X(5)-8,yy+6);}
  g.textAlign='center';
  [5,20,35,50,65,80].forEach(function(s){
   g.fillStyle='#54637d';g.fillText(s+'%',X(s),padT+ph+26);});
  g.fillStyle='#16233f';g.font='bold 19px sans-serif';
  g.fillText('波动率 σ',padL+pw/2,412);
  g.save();g.translate(22,padT+ph/2);g.rotate(-Math.PI/2);
  g.fillText('看涨期权价',0,0);g.restore();
  g.textAlign='left';
  g.fillText('Call 价随 σ 变化（S=K=100，T=1，r=5%）',X(5),24);
  g.strokeStyle='#1d4ed8';g.lineWidth=4;g.beginPath();
  for(var i=0;i<=75;i++){var s2=5+i,px=X(s2),py=Y(callPrice(s2/100));
   if(i===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.stroke();
  g.strokeStyle='rgba(217,119,6,.55)';g.lineWidth=2;g.setLineDash([7,6]);
  g.beginPath();g.moveTo(X(sigmaPct),Y(0));g.lineTo(X(sigmaPct),Y(price));
  g.lineTo(X(5),Y(price));g.stroke();g.setLineDash([]);
  g.fillStyle='#d97706';g.beginPath();g.arc(X(sigmaPct),Y(price),9,0,Math.PI*2);g.fill();
  g.fillStyle='#92400e';g.font='bold 19px sans-serif';
  g.textAlign=sigmaPct>58?'right':'left';
  g.fillText('σ='+sigmaPct.toFixed(0)+'%，Call='+price.toFixed(4),
   X(sigmaPct)+(sigmaPct>58?-14:14),Y(price)-14);
  q('big').textContent='Call 价 '+price.toFixed(4)+' · Delta '+delta(sig).toFixed(4);
  q('status').textContent='σ='+sigmaPct.toFixed(0)+'%，S=K=100，T=1 年，r=5%，q=0：'+
   'Black-Scholes 看涨价 '+price.toFixed(4)+'。波动率越高期权越贵（Vega 为正）——'+
   '拖到 σ=20% 即已知答案 10.4506。';
  q('direct').href='works/option-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.sigma!=null)sigmaPct=clampV(np.sigma,20,5,80);
  render();},destroy:function(){}};
}
,'enzyme-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var km=clampV(p.km,2,0.2,10);
 var Vmax=100,S=2;
 function rate(K){return Vmax*S/(K+S);}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#0d7a4a;line-height:1.15;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(20,110,70,.25);background:#f6fbf7" role="img" aria-label="酶促反应速率随 Km 变化的曲线图，含当前点标记"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/enzyme-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e2f2e7;color:#0d5c36;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(20,110,70,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖 Km：固定 Vmax=100、S=2，按 Michaelis–Menten v=Vmax·S/(Km+S) 计算，橙点为当前 Km。完整版可改全部参数看饱和度与三种抑制模型、用自己的实验数据非线性拟合 Vmax/Km 并与双倒数法对比、CSV 批量算速率。稳态单底物模型，不替代实验设计。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var v=rate(km);
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,420);
  var padL=76,padR=24,padT=34,padB=52,pw=640-padL-padR,ph=420-padT-padB;
  var yMax=rate(0.2)*1.12;
  function X(k){return padL+(k-0.2)/9.8*pw;}
  function Y(val){return padT+ph-(val/yMax)*ph;}
  g.font='17px sans-serif';
  for(var k=0;k<=4;k++){var val=yMax*k/4,yy=Y(val);
   g.strokeStyle=k===0?'#9db8a8':'#e0ece3';g.lineWidth=1.4;
   g.beginPath();g.moveTo(X(0.2),yy);g.lineTo(X(10),yy);g.stroke();
   g.fillStyle='#54637d';g.textAlign='right';
   g.fillText(val.toFixed(0),X(0.2)-8,yy+6);}
  g.textAlign='center';
  [0.2,2,4,6,8,10].forEach(function(kk){
   g.fillStyle='#54637d';g.fillText(kk,X(kk),padT+ph+26);});
  g.fillStyle='#16233f';g.font='bold 19px sans-serif';
  g.fillText('Km',padL+pw/2,412);
  g.save();g.translate(22,padT+ph/2);g.rotate(-Math.PI/2);
  g.fillText('速率 v',0,0);g.restore();
  g.textAlign='left';
  g.fillText('v 随 Km 变化（Vmax=100，S=2）',X(0.2),24);
  g.strokeStyle='#0d7a4a';g.lineWidth=4;g.beginPath();
  for(var i=0;i<=98;i++){var k2=0.2+i*0.1,px=X(k2),py=Y(rate(k2));
   if(i===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.stroke();
  g.strokeStyle='rgba(217,119,6,.55)';g.lineWidth=2;g.setLineDash([7,6]);
  g.beginPath();g.moveTo(X(km),Y(0));g.lineTo(X(km),Y(v));
  g.lineTo(X(0.2),Y(v));g.stroke();g.setLineDash([]);
  g.fillStyle='#d97706';g.beginPath();g.arc(X(km),Y(v),9,0,Math.PI*2);g.fill();
  g.fillStyle='#92400e';g.font='bold 19px sans-serif';
  g.textAlign=km>6.5?'right':'left';
  g.fillText('Km='+km.toFixed(1)+'，v='+v.toFixed(2),
   X(km)+(km>6.5?-14:14),Y(v)-14);
  q('big').textContent='v '+v.toFixed(2)+' · 饱和度 '+(v/Vmax*100).toFixed(1)+'%';
  q('status').textContent='Km='+km.toFixed(1)+'，Vmax=100，S=2：v='+v.toFixed(4)+
   '。Km 越小亲和力越高、同一 S 下速率越大——拖到 Km=2 即半饱和已知答案 v=50。';
  q('direct').href='works/enzyme-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.km!=null)km=clampV(np.km,2,0.2,10);
  render();},destroy:function(){}};
}
,'traffic-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var T=clampV(p.T,1.5,0.5,3);
 var P={v0:30,s0:2,amax:1.5,b:2,delta:4,L:4.5};
 function seq(v,t){return (P.s0+v*t)/Math.sqrt(1-Math.pow(v/P.v0,P.delta));}
 function qOf(v,t){var s=seq(v,t);return 1000/(s+P.L)*v*3.6;}
 function qMax(t){var best={v:0,q:0};for(var v=0;v<P.v0;v+=0.02){var q=qOf(v,t);if(q>best.q)best={v:v,q:q};}return best;}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:32px;font-weight:900;color:#0d5c9e;line-height:1.15;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(20,80,150,.25);background:#f7fafd" role="img" aria-label="最大流量随期望车头时距 T 变化的曲线，含当前点标记"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/traffic-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e3eefb;color:#0d4a7a;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(20,80,150,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖 T：固定 v0=30、s0=2、δ=4、车长 4.5m，按 IDM 平衡基本图数值扫描最大流量 q_max，橙点为当前 T。完整版可改全部参数算跟驰加速度与平衡态、跑环形道路多车仿真看走走停停波、CSV 批量计算。参数为典型值示例，仿真为模型推演。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var mf=qMax(T);
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,420);
  var padL=76,padR=24,padT=34,padB=52,pw=640-padL-padR,ph=420-padT-padB;
  var yMax=qMax(0.5).q*1.12;
  function X(t){return padL+(t-0.5)/2.5*pw;}
  function Y(val){return padT+ph-(val/yMax)*ph;}
  g.font='17px sans-serif';
  for(var k=0;k<=4;k++){var val=yMax*k/4,yy=Y(val);
   g.strokeStyle=k===0?'#9db4c8':'#e0eaf2';g.lineWidth=1.4;
   g.beginPath();g.moveTo(X(0.5),yy);g.lineTo(X(3),yy);g.stroke();
   g.fillStyle='#54637d';g.textAlign='right';
   g.fillText(val.toFixed(0),X(0.5)-8,yy+6);}
  g.textAlign='center';
  [0.5,1,1.5,2,2.5,3].forEach(function(tt){
   g.fillStyle='#54637d';g.fillText(tt,X(tt),padT+ph+26);});
  g.fillStyle='#16233f';g.font='bold 19px sans-serif';
  g.fillText('T 期望车头时距（s）',padL+pw/2,412);
  g.save();g.translate(22,padT+ph/2);g.rotate(-Math.PI/2);
  g.fillText('q_max 辆/h',0,0);g.restore();
  g.textAlign='left';
  g.fillText('q_max 随 T 变化（IDM 平衡基本图）',X(0.5),24);
  g.strokeStyle='#0d5c9e';g.lineWidth=4;g.beginPath();
  for(var i=0;i<=50;i++){var t2=0.5+i*0.05,px=X(t2),py=Y(qMax(t2).q);
   if(i===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.stroke();
  g.strokeStyle='rgba(217,119,6,.55)';g.lineWidth=2;g.setLineDash([7,6]);
  g.beginPath();g.moveTo(X(T),Y(0));g.lineTo(X(T),Y(mf.q));
  g.lineTo(X(0.5),Y(mf.q));g.stroke();g.setLineDash([]);
  g.fillStyle='#d97706';g.beginPath();g.arc(X(T),Y(mf.q),9,0,Math.PI*2);g.fill();
  g.fillStyle='#92400e';g.font='bold 19px sans-serif';
  g.textAlign=T>2.2?'right':'left';
  g.fillText('T='+T.toFixed(2)+'s，q_max='+mf.q.toFixed(0),
   X(T)+(T>2.2?-14:14),Y(mf.q)-14);
  q('big').textContent='q_max '+mf.q.toFixed(0)+' 辆/h · v '+mf.v.toFixed(1)+' m/s';
  q('status').textContent='T='+T.toFixed(2)+' s：最大流量约 '+mf.q.toFixed(1)+
   ' 辆/h（对应速度 '+mf.v.toFixed(2)+' m/s）。跟车时距越大越安全，但通行能力越低——拖到 T=1.5 即默认已知答案 q_max≈1825 辆/h。';
  q('direct').href='works/traffic-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.T!=null)T=clampV(np.T,1.5,0.5,3);
  render();},destroy:function(){}};
}
,'seismic-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var Vp=clampV(p.Vp,6,3,9),H=10;
 /* 合成台站：真值震中 (30,20)、h=10、t0=0、Vp=6 正演 P 到时；拖动的是求解用 Vp */
 var ST=[["A",0,0],["B",60,0],["C",60,50],["D",0,50],
  ["E",30,70],["F",80,25],["G",-20,30],["H",30,-20]].map(function(b){
   var R=Math.sqrt((b[1]-30)*(b[1]-30)+(b[2]-20)*(b[2]-20)+H*H);
   return{name:b[0],x:b[1],y:b[2],tp:R/6};});
 function dist(s,x,y){var dx=s.x-x,dy=s.y-y;return Math.sqrt(dx*dx+dy*dy+H*H);}
 function rmsAt(x,y,vp){
  var t0=0,i;for(i=0;i<ST.length;i++)t0+=ST[i].tp-dist(ST[i],x,y)/vp;
  t0/=ST.length;var ss=0;
  for(i=0;i<ST.length;i++){var r=ST[i].tp-(t0+dist(ST[i],x,y)/vp);ss+=r*r;}
  return{t0:t0,rms:Math.sqrt(ss/ST.length)};}
 function solve3(A,b){
  var M=A.map(function(row,i){return[row[0],row[1],row[2],b[i]];}),i,j,k;
  for(i=0;i<3;i++){var piv=i;
   for(k=i+1;k<3;k++)if(Math.abs(M[k][i])>Math.abs(M[piv][i]))piv=k;
   if(Math.abs(M[piv][i])<1e-300)return null;
   var tmp=M[i];M[i]=M[piv];M[piv]=tmp;
   for(k=i+1;k<3;k++){var f=M[k][i]/M[i][i];
    for(j=i;j<4;j++)M[k][j]-=f*M[i][j];}}
  var out=[0,0,0];
  for(i=2;i>=0;i--){var s=M[i][3];
   for(j=i+1;j<3;j++)s-=M[i][j]*out[j];out[i]=s/M[i][i];}
  return out;}
 function locate(vp){
  var best=null,gx,gy;
  for(gx=-40;gx<=100;gx+=2)for(gy=-40;gy<=90;gy+=2){
   var r=rmsAt(gx,gy,vp);
   if(!best||r.rms<best.rms)best={x:gx,y:gy,t0:r.t0,rms:r.rms};}
  var x=best.x,y=best.y,t0=best.t0,lambda=1e-3,rms=best.rms,it;
  for(it=0;it<60;it++){
   var JTJ=[[0,0,0],[0,0,0],[0,0,0]],JTr=[0,0,0];
   ST.forEach(function(s){
    var R=dist(s,x,y),J=[(x-s.x)/(vp*R),(y-s.y)/(vp*R),1];
    var res=s.tp-(t0+R/vp),a,b;
    for(a=0;a<3;a++){JTr[a]+=J[a]*res;
     for(b=0;b<3;b++)JTJ[a][b]+=J[a]*J[b];}});
   var A=JTJ.map(function(row,i){return row.map(function(v,j){
     return i===j?v+lambda*Math.max(v,1e-12):v;});});
   var d=solve3(A,JTr);if(!d)break;
   var nx=x+d[0],ny=y+d[1],nt=t0+d[2],ss=0;
   ST.forEach(function(s){var res=s.tp-(nt+dist(s,nx,ny)/vp);ss+=res*res;});
   var nrms=Math.sqrt(ss/ST.length);
   if(nrms<=rms){
    var step=Math.sqrt(d[0]*d[0]+d[1]*d[1]);
    x=nx;y=ny;t0=nt;rms=nrms;lambda=Math.max(lambda/3,1e-12);
    if(step<1e-10)break;
   }else{lambda*=10;if(lambda>1e12)break;}
  }
  return{x:x,y:y,t0:t0,rms:rms};}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#0d5c9e;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="500" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(20,80,150,.25);background:#f7fafd" role="img" aria-label="八个台站与反演震中平面图，含真值标记"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/seismic-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e3eefb;color:#0d4a7a;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(20,80,150,.35)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖求解速度 Vp：8 个合成台站的 P 到时由真值震中 (30, 20)、深度 10 km、Vp=6 正演生成，页面用网格搜索 + Gauss-Newton 反演。Vp=6 时精确恢复真值；拖偏 Vp 看震中与发震时刻如何被速度模型误差带偏。完整版可编辑台站到时、加噪声/异常台、Wadati 图估 Vp/Vs、几何诊断与 CSV 导入。均匀模型教学诊断，非地震预警。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var r=locate(Vp);
  var off=Math.sqrt((r.x-30)*(r.x-30)+(r.y-20)*(r.y-20));
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,500);
  var minX=-32,maxX=92,minY=-32,maxY=82;
  var scale=Math.min(580/(maxX-minX),440/(maxY-minY));
  function X(x){return 30+(x-minX)*scale;}
  function Y(y){return 470-(y-minY)*scale;}
  g.font='15px sans-serif';
  for(var gv=-20;gv<=80;gv+=20){
   g.strokeStyle='#e0eaf2';g.lineWidth=1.2;
   g.beginPath();g.moveTo(X(gv),Y(minY));g.lineTo(X(gv),Y(maxY));g.stroke();
   g.beginPath();g.moveTo(X(minX),Y(gv));g.lineTo(X(maxX),Y(gv));g.stroke();
   g.fillStyle='#54637d';g.textAlign='center';g.fillText(gv,X(gv),492);}
  g.strokeStyle='rgba(13,92,158,.35)';g.lineWidth=1.4;
  [20,40,60].forEach(function(rad){
   g.beginPath();g.arc(X(r.x),Y(r.y),rad*scale,0,Math.PI*2);g.stroke();});
  ST.forEach(function(s){
   g.strokeStyle='rgba(84,99,125,.45)';g.lineWidth=1.2;
   g.beginPath();g.moveTo(X(r.x),Y(r.y));g.lineTo(X(s.x),Y(s.y));g.stroke();
   g.fillStyle='#0d5c9e';g.beginPath();g.arc(X(s.x),Y(s.y),8,0,Math.PI*2);g.fill();
   g.strokeStyle='#fff';g.lineWidth=2;g.stroke();
   g.fillStyle='#16233f';g.font='bold 15px sans-serif';g.textAlign='left';
   g.fillText(s.name,X(s.x)+11,Y(s.y)+5);});
  g.strokeStyle='#54637d';g.lineWidth=2.4;
  g.beginPath();g.arc(X(30),Y(20),11,0,Math.PI*2);g.stroke();
  g.fillStyle='#54637d';g.font='bold 14px sans-serif';g.textAlign='left';
  g.fillText('真值 (30, 20)',X(30)+15,Y(20)+16);
  g.fillStyle='#d97706';g.font='30px sans-serif';g.textAlign='center';
  g.fillText('★',X(r.x),Y(r.y)+11);
  q('big').textContent='震中 ('+r.x.toFixed(2)+', '+r.y.toFixed(2)+') km · t0 '
   +r.t0.toFixed(3)+' s';
  q('status').textContent='求解 Vp='+Vp.toFixed(2)+' km/s：RMS '+r.rms.toFixed(3)
   +' s，距真值偏移 '+off.toFixed(2)+' km。'
   +(Math.abs(Vp-6)<0.005?'速度模型正确，精确恢复真值——拖偏 Vp 试试。'
     :'速度模型偏了，震中与 t0 一起被带偏，这就是定位对速度模型的敏感性。');
  q('direct').href='works/seismic-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.Vp!=null)Vp=clampV(np.Vp,6,3,9);
  render();},destroy:function(){}};
}
,'heat-diff-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var alphaE5=clampV(p.alpha,10,1,50);
 /* 固定场景：L=1 m、N=41、r=0.4、T=500 s、两端 0°C、初温 100·sin(πx)；
    拖动的是热扩散率 α（×10⁻⁵ m²/s），数值解与解析衰减 100·exp(−απ²t) 对照 */
 var L=1,N=41,T=500,dx=L/(N-1);
 function run(){
  var alpha=alphaE5*1e-5,dt=0.4*dx*dx/alpha,steps=Math.round(T/dt),r=0.4;
  var u=[],i,n;
  for(i=0;i<N;i++)u.push(100*Math.sin(Math.PI*i*dx/L));
  u[0]=0;u[N-1]=0;
  for(n=0;n<steps;n++){
   var v=u.slice();
   for(i=1;i<N-1;i++)v[i]=u[i]+r*(u[i-1]-2*u[i]+u[i+1]);
   v[0]=0;v[N-1]=0;u=v;
  }
  var decay=Math.exp(-alpha*Math.PI*Math.PI*T/L/L);
  var midNum=u[(N-1)/2],midAna=100*decay,mx=0;
  for(i=0;i<N;i++){
   var e=Math.abs(u[i]-100*Math.sin(Math.PI*i*dx/L)*decay);
   if(e>mx)mx=e;
  }
  return{u:u,alpha:alpha,dt:dt,steps:steps,decay:decay,
   midNum:midNum,midAna:midAna,maxErr:mx,tau:L*L/(alpha*Math.PI*Math.PI)};
 }
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#b45309;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(180,90,10,.3);background:#fffaf3" role="img" aria-label="温度剖面：FTCS 数值解与解析解叠加，含初温正弦分布"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/heat-diff-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fdeeda;color:#8a4a08;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(180,90,10,.4)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖热扩散率 α：1 m 杆、两端 0°C、初温 100·sin(πx/L)，FTCS 显式差分（N=41、r=0.4）推进 500 s，橙线数值解、蓝虚线解析解 100·sin(πx/L)·exp(−απ²t/L²)、灰点线初温。α 越大温度摊平越快，中点按指数衰减。完整版可调网格与时间步看收敛阶、演示 r&gt;0.5 发散、切换绝热边界验热量守恒、CSV 导入自定义初温。均匀 α 一维教学模型。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var s=run();
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,420);
  var L0=56,R0=616,T0=24,B0=368,hi=112;
  function X(x){return L0+x/L*(R0-L0);}
  function Y(v){return B0-v/hi*(B0-T0);}
  g.font='15px sans-serif';g.textAlign='right';
  for(var i=0;i<=4;i++){
   var v=hi*i/4;
   g.strokeStyle='#f0e2cd';g.lineWidth=1.2;
   g.beginPath();g.moveTo(L0,Y(v));g.lineTo(R0,Y(v));g.stroke();
   g.fillStyle='#5d4c3a';g.fillText(Math.round(v),L0-8,Y(v)+5);}
  g.textAlign='center';
  for(var j=0;j<=4;j++)g.fillText((L*j/4).toFixed(2),X(L*j/4),B0+24);
  g.fillStyle='#5d4c3a';g.fillText('x (m)',(L0+R0)/2,412);
  function plot(fn,color,dash,width){
   g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.beginPath();
   for(var k=0;k<=200;k++){
    var x=L*k/200;
    if(k===0)g.moveTo(X(x),Y(fn(x)));else g.lineTo(X(x),Y(fn(x)));}
   g.stroke();g.setLineDash([]);}
  plot(function(x){return 100*Math.sin(Math.PI*x/L);},'#9a8a76',[2,5],2);
  plot(function(x){return 100*Math.sin(Math.PI*x/L)*s.decay;},'#0d5c9e',[9,6],2.6);
  g.strokeStyle='#b45309';g.lineWidth=3.2;g.beginPath();
  s.u.forEach(function(v,i){
   if(i===0)g.moveTo(X(i*dx),Y(v));else g.lineTo(X(i*dx),Y(v));});
  g.stroke();
  q('big').textContent='中点温度 '+s.midNum.toFixed(1)+' °C（解析 '+s.midAna.toFixed(1)+' °C）';
  q('status').textContent='α='+alphaE5.toFixed(1)+'×10⁻⁵ m²/s：τ=L²/(απ²)≈'+s.tau.toFixed(0)
   +' s，500 s 后衰减因子 exp(−500/τ)='+s.decay.toFixed(3)
   +'，数值与解析最大差 '+s.maxErr.toFixed(3)+' °C（dt='+s.dt.toFixed(2)+' s、'+s.steps+' 步、r=0.4 稳定）。'
   +'拖大 α 看温度更快摊平，拖小 α 看热量「跑不动」。';
  q('direct').href='works/heat-diff-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.alpha!=null)alphaE5=clampV(np.alpha,10,1,50);
  render();},destroy:function(){}};
}
,'kalman-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var R=clampV(p.R,1,0.01,10);
 /* 固定场景：常速度模型、种子 42、200 步、真实 q=0.02/R_true=1、140–154 步缺测；
    拖动的是假定测量噪声 R，R 偏离真值 1 时看 RMSE 与平均 NIS 如何恶化 */
 function mulberry32(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;
  var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;
  return((t^t>>>14)>>>0)/4294967296;};}
 function gauss(rng){var u=0;while(u===0)u=rng();
  return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*rng());}
 function run(){
  var rng=mulberry32(42),N=200,qTrue=0.02,rTrue=1,q=0.02;
  var truth=[],meas=[],missing=[],pos=0,vel=0.5,k;
  for(k=0;k<N;k++){
   if(k>0){var a=gauss(rng)*Math.sqrt(qTrue);pos=pos+vel+0.5*a;vel=vel+a;}
   truth.push(pos);
   var miss=k>=140&&k<155;missing.push(miss);
   meas.push(miss?null:pos+gauss(rng)*Math.sqrt(rTrue));
  }
  var x=[3,0],P=[[10,0],[0,1]],est=[],se=0,sm=0,nm=0,snis=0,nn=0,finalK=null;
  for(k=0;k<N;k++){
   if(k>0){
    x=[x[0]+x[1],x[1]];
    var P00=P[0][0]+2*P[0][1]+P[1][1]+q*0.25;
    var P01=P[0][1]+P[1][1]+q*0.5;
    var P11=P[1][1]+q;
    P=[[P00,P01],[P01,P11]];
   }
   if(!missing[k]){
    var S=P[0][0]+R,K=[P[0][0]/S,P[1][0]/S],nu=meas[k]-x[0];
    snis+=nu*nu/S;nn++;finalK=K;
    x=[x[0]+K[0]*nu,x[1]+K[1]*nu];
    var a2=1-K[0];
    P=[[a2*P[0][0],a2*P[0][1]],[a2*P[0][1],P[1][1]-K[1]*P[0][1]]];
    var m=meas[k]-truth[k];sm+=m*m;nm++;
   }
   est.push(x[0]);
   var e=x[0]-truth[k];se+=e*e;
  }
  return{truth:truth,meas:meas,est:est,missing:missing,
   rmseEst:Math.sqrt(se/N),rmseMeas:Math.sqrt(sm/nm),
   meanNIS:snis/nn,finalK:finalK};
 }
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#0f766e;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(15,118,110,.3);background:#fbfefd" role="img" aria-label="轨迹图：模拟真值、带噪测量与卡尔曼估计，含缺测区间"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/kalman-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e0f2ee;color:#0b5a52;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(15,118,110,.45)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖假定测量噪声 R：常速度模型、种子 42 模拟真值（真实 R=1、q=0.02）、140–154 步缺测，蓝线真值、灰点测量、橙线卡尔曼估计。R=1 与真值匹配时平均 NIS≈1、估计 RMSE 明显低于测量；把 R 拖到 0.01（设小 100 倍）滤波过度自信，NIS 飙到几十、估计贴着噪声走。完整版可调 q/R/初值/缺测、扫 Q/R 五档、导入自己的 CSV 测量、看新息与 NIS 一致性诊断。模拟数据，非实测。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var s=run();
  var cv=q('cv'),g=cv.getContext('2d');g.clearRect(0,0,640,420);
  var lo=Infinity,hi=-Infinity;
  s.truth.concat(s.est).forEach(function(v){if(v<lo)lo=v;if(v>hi)hi=v;});
  s.meas.forEach(function(v){if(v!=null){if(v<lo)lo=v;if(v>hi)hi=v;}});
  var pad=(hi-lo)*0.1;lo-=pad;hi+=pad;
  var L0=56,R0=616,T0=24,B0=368,N=s.truth.length;
  function X(k){return L0+k/(N-1)*(R0-L0);}
  function Y(v){return B0-(v-lo)/(hi-lo)*(B0-T0);}
  g.font='15px sans-serif';g.textAlign='right';
  for(var i=0;i<=4;i++){
   var v=lo+(hi-lo)*i/4;
   g.strokeStyle='#e2efeb';g.lineWidth=1.2;
   g.beginPath();g.moveTo(L0,Y(v));g.lineTo(R0,Y(v));g.stroke();
   g.fillStyle='#3d5a53';g.fillText(Math.round(v),L0-8,Y(v)+5);}
  g.textAlign='center';
  for(var j=0;j<=4;j++)g.fillText(Math.round((N-1)*j/4),X((N-1)*j/4),B0+24);
  g.fillStyle='#3d5a53';g.fillText('步 k',(L0+R0)/2,412);
  g.fillStyle='rgba(220,80,60,.10)';
  g.fillRect(X(140),T0,X(154)-X(140),B0-T0);
  function plot(vals,color,width){
   g.strokeStyle=color;g.lineWidth=width;g.beginPath();
   vals.forEach(function(v,k){
    if(k===0)g.moveTo(X(k),Y(v));else g.lineTo(X(k),Y(v));});
   g.stroke();}
  plot(s.truth,'#0d5c9e',2.6);
  g.fillStyle='rgba(100,116,139,.75)';
  s.meas.forEach(function(z,k){
   if(z==null)return;
   g.beginPath();g.arc(X(k),Y(z),3,0,2*Math.PI);g.fill();});
  plot(s.est,'#d97706',3.2);
  q('big').textContent='估计 RMSE '+s.rmseEst.toFixed(3)+' vs 测量 '+s.rmseMeas.toFixed(3);
  var verdict=s.meanNIS>1.21?'NIS 偏高：R 设太小，滤波过度自信':
   (s.meanNIS<0.79?'NIS 偏低：R 设太大，滤波过度保守迟钝':'NIS 一致：假定 R 与真实噪声相符');
  q('status').textContent='假定 R='+R.toFixed(2)+'（真值 1）：平均 NIS='+s.meanNIS.toFixed(2)
   +'（期望 1），稳态增益 K='+s.finalK[0].toFixed(3)+'。'+verdict
   +'。浅红带为 140–154 步缺测，估计靠预测滑行、P 增长，恢复测量后增益自动拉回。';
  q('direct').href='works/kalman-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.R!=null)R=clampV(np.R,1,0.01,10);
  render();},destroy:function(){}};
}
,'conv-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var threshold=clampV(p.threshold,300,10,1000);
 /* 固定场景：128×96 合成综合测试图（阶跃+圆+棋盘格+渐变，模拟），Sobel 梯度
    幅值阈值二值化；拖动的是边缘阈值，阈值越低边缘占比越高、噪声纹理越多 */
 var W=128,H=96;
 function makeImage(){
  var rgb=new Float64Array(W*H*3),x,y;
  function set(x,y,r,g,b){var q=(y*W+x)*3;rgb[q]=r;rgb[q+1]=g;rgb[q+2]=b;}
  for(y=0;y<H;y++)for(x=0;x<W;x++){
   var r,g,b;
   if(y>=H-14){var t=x/(W-1)*255;r=t;g=t;b=t;}
   else if(x<W/2&&y<H/2){var s=x<W/4?30:225;r=s;g=s;b=s;}
   else if(x<W/2){var cell=Math.max(6,Math.round(W/16));
    var c=((Math.floor(x/cell)+Math.floor(y/cell))%2===0)?240:20;r=c;g=c;b=c;}
   else{
    var cx=W*3/4,cy=H/3,rad=Math.min(W,H)*0.22;
    var d=Math.hypot(x-cx,y-cy);
    if(d<rad){r=220;g=90;b=60;}
    else if(d<rad+5){r=40;g=40;b=40;}
    else{var gt=120+(y/H)*80;r=gt*0.7;g=gt*0.85;b=gt;}
   }
   set(x,y,r,g,b);
  }
  return rgb;
 }
 var rgb=makeImage(),gray=new Float64Array(W*H),i;
 for(i=0;i<W*H;i++)gray[i]=0.299*rgb[i*3]+0.587*rgb[i*3+1]+0.114*rgb[i*3+2];
 function sample(x,y){
  x=x<0?0:(x>=W?W-1:x);y=y<0?0:(y>=H?H-1:y);
  return gray[y*W+x];
 }
 var mag=new Float64Array(W*H),maxMag=0,x,y;
 for(y=0;y<H;y++)for(x=0;x<W;x++){
  var gx=-sample(x-1,y-1)+sample(x+1,y-1)-2*sample(x-1,y)+2*sample(x+1,y)
        -sample(x-1,y+1)+sample(x+1,y+1);
  var gy=-sample(x-1,y-1)-2*sample(x,y-1)-sample(x+1,y-1)
        +sample(x-1,y+1)+2*sample(x,y+1)+sample(x+1,y+1);
  var m=Math.hypot(gx,gy);mag[y*W+x]=m;if(m>maxMag)maxMag=m;
 }
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#1d4ed8;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(37,99,235,.3);background:#fbfdff" role="img" aria-label="左：合成测试图原图；右：Sobel 梯度阈值二值化边缘图"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/conv-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e3edfd;color:#174a9e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(37,99,235,.45)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览只拖边缘阈值：左为合成综合测试图（阶跃+圆+棋盘格+渐变，模拟图），右为 Sobel 梯度幅值超过阈值的二值边缘。0→255 理想阶跃的梯度原始响应是 1020，阈值 300 时边缘占比约 13.2%；阈值拖低会把渐变与棋盘纹理也算成边缘，拖高只剩最强阶跃。完整版可上传自己的图片、换 8 种核与自定义核、点像素看逐项乘积、看梯度方向图。模拟数据，非照片。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var cv=q('cv'),g=cv.getContext('2d');
  g.clearRect(0,0,640,420);
  var off=document.createElement('canvas');off.width=W;off.height=H;
  var og=off.getContext('2d'),id=og.createImageData(W,H),edgeCount=0;
  for(var i2=0;i2<W*H;i2++){
   id.data[i2*4]=rgb[i2*3];id.data[i2*4+1]=rgb[i2*3+1];id.data[i2*4+2]=rgb[i2*3+2];
   id.data[i2*4+3]=255;
  }
  og.putImageData(id,0,0);
  g.imageSmoothingEnabled=false;
  g.drawImage(off,16,48,296,222);
  var id2=og.createImageData(W,H);
  for(var i3=0;i3<W*H;i3++){
   var isEdge=mag[i3]>threshold;
   if(isEdge)edgeCount++;
   var v=isEdge?255:18;
   id2.data[i3*4]=v;id2.data[i3*4+1]=v;id2.data[i3*4+2]=v;id2.data[i3*4+3]=255;
  }
  og.putImageData(id2,0,0);
  g.drawImage(off,328,48,296,222);
  g.strokeStyle='rgba(37,99,235,.35)';g.lineWidth=1.5;
  g.strokeRect(16,48,296,222);g.strokeRect(328,48,296,222);
  g.font='700 17px sans-serif';g.textAlign='center';g.fillStyle='#40536b';
  g.fillText('原图（合成测试图）',164,34);
  g.fillText('二值边缘（幅值 > 阈值）',476,34);
  g.font='15px sans-serif';
  g.fillText('阶跃 · 圆 · 棋盘格 · 渐变',164,298);
  g.fillText('梯度幅值最大值 '+Math.round(maxMag),476,298);
  var ratio=edgeCount/(W*H)*100;
  q('big').textContent='边缘像素占比 '+ratio.toFixed(2)+'%';
  var verdict=threshold<150?'阈值偏低：渐变与棋盘纹理也被算成边缘':
   (threshold>600?'阈值偏高：只剩最强阶跃，圆与棋盘边缘被吃掉':
   '阈值适中：主要轮廓完整，弱纹理被压掉');
  q('status').textContent='阈值 '+Math.round(threshold)+'（梯度幅值原始值，理想阶跃=1020）：'
   +edgeCount+' / '+(W*H)+' 个像素判为边缘。'+verdict+'。';
  q('direct').href='works/conv-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.threshold!=null)threshold=clampV(np.threshold,300,10,1000);
  render();},destroy:function(){}};
}
,'mc-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var muR=clampV(p.muR,100,70,140);
 var sigmaS=clampV(p.sigmaS,15,5,40);
 /* 固定场景：R~N(muR,10)，S~N(60,sigmaS)，极限状态 g=R-S。
    解析 beta=(muR-60)/sqrt(100+sigmaS^2)，Pf=Phi(-beta)；
    同时跑种子 42、N=20000 的蒙特卡洛对照（mulberry32+Box-Muller，可复现）。
    muR=100、sigmaS=15 时 beta=2.2188、解析 Pf=1.3250%。模拟估算，非真实结构评估。 */
 function normPdf(x){return Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);}
 function normCdf(x){
  if(x<-8.3)return 0;if(x>8.3)return 1;
  var ax=Math.abs(x),t=1/(1+0.2316419*ax);
  var poly=t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
  var upper=normPdf(ax)*poly;
  return x>=0?1-upper:upper;
 }
 function mulberry32(a){
  a=a|0;
  return function(){
   a=a+0x6D2B79F5|0;
   var t=Math.imul(a^a>>>15,1|a);
   t=t+Math.imul(t^t>>>7,61|t)^t;
   return ((t^t>>>14)>>>0)/4294967296;
  };
 }
 function mcPf(){
  var rng=mulberry32(42),spare=null,fail=0,N=20000,i;
  function nextZ(){
   if(spare!==null){var s=spare;spare=null;return s;}
   var u=0;do{u=rng();}while(u<=0);
   var r=Math.sqrt(-2*Math.log(u)),t=2*Math.PI*rng();
   spare=r*Math.sin(t);return r*Math.cos(t);
  }
  for(i=0;i<N;i++){
   var r=muR+10*nextZ(),s=60+sigmaS*nextZ();
   if(r-s<0)fail++;
  }
  return {pf:fail/N,fail:fail,n:N};
 }
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#1d4ed8;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="400" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(37,99,235,.3);background:#fbfdff" role="img" aria-label="抗力 R 与荷载 S 的正态密度曲线，重叠区为失效来源"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/mc-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e3edfd;color:#174a9e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(37,99,235,.45)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：抗力均值 μR（R~N(μR,10)）与荷载标准差 σS（S~N(60,σS)）。蓝/橙曲线为 R/S 密度，红色重叠区越宽失效概率越高；大字为解析 Pf=Φ(−β)，状态行给出种子 42、2 万样本的蒙特卡洛对照。完整版可换对数正态、跑到 100 万样本看收敛曲线与 Wilson 区间、做串并联系统与 Weibull 寿命、敏感性龙卷风图。模拟估算，非真实结构安全评估。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var beta=(muR-60)/Math.sqrt(100+sigmaS*sigmaS);
  var pf=normCdf(-beta);
  var mc=mcPf();
  var cv=q('cv'),g=cv.getContext('2d');
  g.clearRect(0,0,640,400);
  var lo=Math.min(muR-36,60-3.6*sigmaS),hi=Math.max(muR+36,60+3.6*sigmaS);
  var L=44,Rr=16,T=40,B=40,pw=640-L-Rr,ph=400-T-B;
  function pdfR(x){return normPdf((x-muR)/10)/10;}
  function pdfS(x){return normPdf((x-60)/sigmaS)/sigmaS;}
  var maxPdf=0,i,x;
  for(i=0;i<=200;i++){x=lo+(hi-lo)*i/200;
   maxPdf=Math.max(maxPdf,pdfR(x),pdfS(x));}
  function X(v){return L+(v-lo)/(hi-lo)*pw;}
  function Y(v){return T+ph-v/maxPdf*ph;}
  g.strokeStyle='#c7d7ef';g.lineWidth=1;
  g.beginPath();g.moveTo(L,T);g.lineTo(L,T+ph);g.lineTo(L+pw,T+ph);g.stroke();
  g.beginPath();g.moveTo(X(lo),Y(0));
  for(i=0;i<=200;i++){x=lo+(hi-lo)*i/200;
   g.lineTo(X(x),Y(Math.min(pdfR(x),pdfS(x))));}
  g.lineTo(X(hi),Y(0));g.closePath();
  g.fillStyle='rgba(220,38,38,.28)';g.fill();
  function curve(fn,color){
   g.beginPath();
   for(var i2=0;i2<=200;i2++){var x2=lo+(hi-lo)*i2/200;
    if(i2===0)g.moveTo(X(x2),Y(fn(x2)));else g.lineTo(X(x2),Y(fn(x2)));}
   g.strokeStyle=color;g.lineWidth=2.6;g.stroke();
  }
  curve(pdfS,'#ea8600');curve(pdfR,'#2563eb');
  g.font='700 16px sans-serif';g.textAlign='left';
  g.fillStyle='#2563eb';g.fillText('■ R 抗力 N('+Math.round(muR)+',10)',L+6,26);
  g.fillStyle='#ea8600';g.fillText('■ S 荷载 N(60,'+Math.round(sigmaS)+')',L+210,26);
  g.fillStyle='#b42318';g.fillText('■ 重叠区',L+410,26);
  g.font='14px sans-serif';g.fillStyle='#40536b';g.textAlign='center';
  for(i=0;i<=4;i++){x=lo+(hi-lo)*i/4;
   g.fillText(String(Math.round(x)),X(x),T+ph+24);}
  g.textAlign='left';
  q('big').textContent='解析失效概率 Pf = '+(pf*100).toPrecision(4)+'%';
  var verdict=pf<0.001?'Pf 已很小：2 万样本模拟多半抽不到失效，这正是稀有事件需要大样本的原因':
   (pf>0.1?'两条曲线大面积重叠，失效概率很高':
   '解析与模拟应接近，差值来自抽样误差（CoV 约 '+
    (mc.fail>0?(Math.sqrt((1-mc.pf)/(mc.n*mc.pf))*100).toFixed(1):'∞')+'%）');
  q('status').textContent='β = '+beta.toFixed(4)+'；蒙特卡洛（种子 42，N=20,000）Pf ≈ '+
   (mc.pf*100).toPrecision(4)+'%（失效 '+mc.fail+' 次）。'+verdict+'。';
  q('direct').href='works/mc-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.muR!=null)muR=clampV(np.muR,100,70,140);
  if(np.sigmaS!=null)sigmaS=clampV(np.sigmaS,15,5,40);
  render();},destroy:function(){}};
}
,'crc-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,Math.round(v)));}
 var flipPos=clampV(p.flipPos,10,0,71);
 var burstLen=clampV(p.burstLen,1,1,24);
 /* 固定场景：消息 "123456789"（9 字节 72 位），CRC-16/XMODEM（poly 0x1021，
    init 0x0000，check=0x31C3）。从 flipPos 起连续翻转 burstLen 位（全翻），
    重算 CRC 与原值异或得余式，非零即检出。突发 ≤16 位（=width）按定理必检出；
    更长突发可能漏检（错误图案为生成多项式倍数时）。CRC 只检错不纠错。 */
 var MSG=[0x31,0x32,0x33,0x34,0x35,0x36,0x37,0x38,0x39];
 function crc16(bytes){
  var reg=0,i,j;
  for(i=0;i<bytes.length;i++){
   reg^=(bytes[i]<<8);
   for(j=0;j<8;j++)reg=((reg&0x8000)?((reg<<1)^0x1021):(reg<<1))&0xFFFF;
  }
  return reg;
 }
 function hex4(v){var s=v.toString(16).toUpperCase();while(s.length<4)s='0'+s;return '0x'+s;}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#1d4ed8;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="400" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(37,99,235,.3);background:#fbfdff" role="img" aria-label="消息 72 位的位图，红色为被翻转的突发位"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/crc-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e3edfd;color:#174a9e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(37,99,235,.45)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：翻转起始位（0–71，消息 "123456789" 共 72 位）与突发长度（1–24 位全翻）。蓝格为原始位、红格为翻转位；大字为 CRC-16/XMODEM 余式（原 CRC 0x31C3 与翻转后重算值异或），非零即检出。突发 ≤16 位（=width）必然检出，拖到更长试试边界。完整版可换五种 CRC 预设与自定义参数、看逐字节寄存器轨迹、做 Hamming(7,4) 纠错与校验和对照。CRC 只检错、不纠错。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var len=Math.min(burstLen,72-flipPos);
  var corrupted=MSG.slice(),j,g;
  for(j=0;j<len;j++){g=flipPos+j;corrupted[g>>3]^=(0x80>>(g&7));}
  var orig=crc16(MSG),after=crc16(corrupted),syn=(orig^after)&0xFFFF;
  var detected=syn!==0;
  var cv=q('cv'),ctx2=cv.getContext('2d');
  ctx2.clearRect(0,0,640,400);
  var L=36,T=54,cellW=(640-L-16)/24,cellH=64,row,col,bit;
  ctx2.font='700 16px sans-serif';ctx2.textAlign='left';ctx2.fillStyle='#2563eb';
  ctx2.fillText('■ 原始位',L,30);
  ctx2.fillStyle='#b42318';ctx2.fillText('■ 翻转位（'+len+' 位）',L+110,30);
  ctx2.fillStyle='#40536b';
  ctx2.fillText('消息 "123456789" · 72 位 · 每行 24 位',L+260,30);
  for(bit=0;bit<72;bit++){
   row=Math.floor(bit/24);col=bit%24;
   var x=L+col*cellW,y=T+row*(cellH+18);
   var flipped=bit>=flipPos&&bit<flipPos+len;
   var bitVal=(MSG[bit>>3]>>(7-(bit&7)))&1;
   ctx2.fillStyle=flipped?'rgba(220,38,38,.85)':'rgba(37,99,235,.16)';
   ctx2.fillRect(x+1.5,y,cellW-3,cellH);
   ctx2.font='700 15px sans-serif';ctx2.textAlign='center';
   ctx2.fillStyle=flipped?'#ffffff':'#174a9e';
   ctx2.fillText(String(bitVal),x+cellW/2,y+26);
   ctx2.font='11px sans-serif';
   ctx2.fillStyle=flipped?'#ffffff':'#40536b';
   ctx2.fillText(String(bit),x+cellW/2,y+46);
  }
  ctx2.textAlign='left';
  q('big').textContent='余式 '+hex4(syn)+' · '+(detected?'已检出 ✓':'未检出 ✗');
  q('status').textContent='原 CRC-16/XMODEM = '+hex4(orig)+'，翻转后重算 = '+hex4(after)+
   '。'+(detected?
    (len<=16?'突发 '+len+' 位 ≤ width=16，按定理必然检出（错误多项式次数低于生成多项式，不可能被整除）。':
     '突发 '+len+' 位 > width=16，本次仍检出，但已无必然保证——错误图案恰为生成多项式倍数时会漏检。'):
    '余式为零：错误图案恰为生成多项式的倍数，接收方会误以为数据完好——CRC 检错的明确边界。')+
   ' CRC 只检错、不纠错。';
  q('direct').href='works/crc-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.flipPos!=null)flipPos=clampV(np.flipPos,10,0,71);
  if(np.burstLen!=null)burstLen=clampV(np.burstLen,1,1,24);
  render();},destroy:function(){}};
}
,'ik-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,Math.round(v)));}
 var targetAngle=clampV(p.targetAngle,45,-180,180);
 var radiusRatio=clampV(p.radiusRatio,71,10,120);
 /* 固定场景：L1 = L2 = 1 m，目标距离 r = 2 × radiusRatio%（即占 L1+L2 的比例），
    方向角 targetAngle（度，逆时针为正）。解析逆解 cos θ2 = (r² − 2) / 2，
    θ2 = ±acos(·)，θ1 = 方向角 − atan2(sin θ2, 1 + cos θ2)。
    θ2 取正为肘下解（蓝），取负为肘上解（橙）。ratio=71 时 r≈1.42，
    方向 45° 时目标约 (1.00, 1.00)，θ2≈±89°；ratio=100 时 r=2 手臂伸直奇异；
    ratio>100 不可达。det J = sin θ2（L1=L2=1），可操作度 w = |det J|。 */
 function fmt(n,d){var s=n.toFixed(d==null?2:d);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  return s==='-0'?'0':s;}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#1d4ed8;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="520" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(37,99,235,.3);background:#fbfdff" role="img" aria-label="双连杆机械臂工作空间圆与肘上肘下两种姿态"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/ik-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e3edfd;color:#174a9e;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(37,99,235,.45)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：目标方向角（−180° 到 180°）与目标距离占 L1 + L2 的比例（10% 到 120%），固定 L1 = L2 = 1 m。蓝为肘下解（θ2 为正）、橙为肘上解（θ2 为负），大字为 θ2 与可达状态。比例拖到 100% 是伸直奇异（两解合并、det J = 0），超过 100% 不可达；拖到很小则手臂接近折叠。完整版可改 L1 / L2、拖动画布目标点、查雅可比与可操作度、设关节限位、对比关节插值与笛卡尔直线两条轨迹。只算平面运动学，不含动力学与碰撞。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var r=2*radiusRatio/100;
  var phi=targetAngle*Math.PI/180;
  var tx=r*Math.cos(phi),ty=r*Math.sin(phi);
  var reachable=r<=2+1e-9;
  var cosT2=(r*r-2)/2;
  var base=reachable?Math.acos(Math.max(-1,Math.min(1,cosT2)))*180/Math.PI:null;
  var sols=[];
  if(reachable){
   [1,-1].forEach(function(sign){
    var t2=sign*base;
    var t1=targetAngle-Math.atan2(Math.sin(t2*Math.PI/180),
      1+Math.cos(t2*Math.PI/180))*180/Math.PI;
    var a=t1*Math.PI/180,b=(t1+t2)*Math.PI/180;
    sols.push({branch:sign>0?'down':'up',theta1:t1,theta2:t2,
     ex:Math.cos(a),ey:Math.sin(a),
     tipx:Math.cos(a)+Math.cos(b),tipy:Math.sin(a)+Math.sin(b)});
   });
  }
  var cv=q('cv'),g=cv.getContext('2d'),W=640,H=520;
  var half=Math.max(2,r)*1.14,scale=(H/2)/half,cx=W/2,cy=H/2;
  function X(wx){return cx+wx*scale;}
  function Y(wy){return cy-wy*scale;}
  g.clearRect(0,0,W,H);
  g.beginPath();g.arc(cx,cy,2*scale,0,Math.PI*2);
  g.fillStyle='rgba(37,99,235,.07)';g.fill();
  g.strokeStyle='rgba(37,99,235,.55)';g.lineWidth=2;g.stroke();
  g.strokeStyle='rgba(64,83,107,.35)';g.lineWidth=1.5;
  g.beginPath();g.moveTo(0,cy);g.lineTo(W,cy);g.moveTo(cx,0);g.lineTo(cx,H);g.stroke();
  g.fillStyle='#40536b';g.font='700 15px sans-serif';g.textAlign='left';
  g.fillText('工作空间外圆 L1 + L2 = 2 m',cx+2*scale*0.62,cy-2*scale*0.72);
  g.fillStyle='#2563eb';g.fillText('■ 肘下解',24,30);
  g.fillStyle='#ea580c';g.fillText('■ 肘上解',116,30);
  var colors={down:'#2563eb',up:'#ea580c'};
  sols.forEach(function(s){
   if(base<1e-9&&s.branch==='up')return;
   g.strokeStyle=colors[s.branch];g.lineWidth=12;g.lineCap='round';g.lineJoin='round';
   g.beginPath();g.moveTo(cx,cy);g.lineTo(X(s.ex),Y(s.ey));
   g.lineTo(X(s.tipx),Y(s.tipy));g.stroke();
   g.fillStyle='#ffffff';g.strokeStyle=colors[s.branch];g.lineWidth=4;
   g.beginPath();g.arc(X(s.ex),Y(s.ey),10,0,Math.PI*2);g.fill();g.stroke();
  });
  g.fillStyle='#17263a';
  g.beginPath();g.arc(cx,cy,9,0,Math.PI*2);g.fill();
  if(!reachable){
   var nx=tx*2/r,ny=ty*2/r;
   g.setLineDash([8,7]);g.strokeStyle='rgba(180,35,24,.75)';g.lineWidth=3;
   g.beginPath();g.moveTo(X(tx),Y(ty));g.lineTo(X(nx),Y(ny));g.stroke();g.setLineDash([]);
   g.fillStyle='#ffffff';g.strokeStyle='#b42318';g.lineWidth=4;
   g.beginPath();g.arc(X(nx),Y(ny),12,0,Math.PI*2);g.fill();g.stroke();
   g.fillStyle='#b42318';g.font='700 15px sans-serif';
   g.fillText('最近可达点',X(nx)+16,Y(ny)-12);
  }
  g.fillStyle='#dc2626';g.strokeStyle='#ffffff';g.lineWidth=4;
  g.beginPath();g.arc(X(tx),Y(ty),15,0,Math.PI*2);g.fill();g.stroke();
  g.fillStyle='#ffffff';
  g.beginPath();g.arc(X(tx),Y(ty),5.5,0,Math.PI*2);g.fill();
  if(!reachable){
   q('big').textContent='不可达 · 超出 ' + fmt(r-2,3) + ' m';
   q('status').textContent='目标距离 r = ' + fmt(r,3) + ' m，超过 L1 + L2 = 2 m，'+
    '手臂伸直也够不到，超出 ' + fmt(r-2,3) + ' m。空心红圈为沿径向投影的最近可达点。'+
    '把距离比例拖回 100% 以内即可恢复两组逆解。';
  }else if(base<1e-9){
   q('big').textContent='奇异 · θ2 = 0°，两解合并';
   q('status').textContent='r = 2 m 恰在工作空间外圆上，手臂完全伸直，肘下 / 肘上两解合并，'+
    'θ1 = ' + fmt(sols[0].theta1,1) + '°，det J = sin θ2 = 0：末端沿径向的速度能力为零。';
  }else{
   var det=Math.sin(base*Math.PI/180);
   q('big').textContent='θ2 = ±' + fmt(base,1) + '° · 两组逆解';
   q('status').textContent='r = ' + fmt(r,3) + ' m，目标 (' + fmt(tx,3) + ', ' + fmt(ty,3) +
    ') m。肘下解 θ1 = ' + fmt(sols[0].theta1,1) + '°、θ2 = +' + fmt(base,1) +
    '°；肘上解 θ1 = ' + fmt(sols[1].theta1,1) + '°、θ2 = −' + fmt(base,1) +
    '°。det J = L1 · L2 · sin θ2，可操作度 w = ' + Math.abs(det).toFixed(4) +
    (Math.abs(det)<0.05?'，接近奇异，κ 很大，笛卡尔运动需要很大的关节速度。':
     '（θ2 = ±90° 时 w 最大，为 1）。');
  }
  q('direct').href='works/ik-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.targetAngle!=null)targetAngle=clampV(np.targetAngle,45,-180,180);
  if(np.radiusRatio!=null)radiusRatio=clampV(np.radiusRatio,71,10,120);
  render();},destroy:function(){}};
}
,'fiber-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,Math.round(v)));}
 var distanceKm=clampV(p.distanceKm,40,0,150);
 var alphaX100=clampV(p.alphaX100,20,5,100);
 /* 固定场景：发射 0 dBm、接收灵敏度 −28 dBm、连接器 4×0.5=2 dB、熔接 10×0.1=1 dB、
    安全裕量要求 3 dB（与完整版默认参数一致）。两个滑杆：距离 distanceKm（km）与
    衰减系数 alphaX100（dB/km × 100，20 即 0.20 dB/km）。
    接收功率 = 0 − 3 − α·L；剩余裕量 = 接收功率 − (−28) − 3 = 22 − α·L；
    最大可达距离 = 22/α。默认 40 km、0.20 dB/km：接收 −11 dBm、剩余裕量 14 dB、
    最大可达 110 km。色散不在预览内判定，完整版另有 0.3 周期与上升时间两关。 */
 function fmt(n,d){var s=n.toFixed(d==null?2:d);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  return s==='-0'?'0':s;}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#0b766e;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="420" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(13,148,136,.35);background:#fcfffd" role="img" aria-label="接收功率随距离衰减曲线，含灵敏度线、灵敏度加裕量线与当前距离点"></canvas>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/fiber-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#dff3ef;color:#0b5c53;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(13,148,136,.5)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：光纤距离（0–150 km）与衰减系数（dB/km × 100，20 即 0.20 dB/km，G.652 光纤 1550 nm 典型值）。固定发射 0 dBm、灵敏度 −28 dBm、连接器 4×0.5 dB、熔接 10×0.1 dB、裕量要求 3 dB。大字为剩余裕量（接收功率高出「灵敏度+裕量」门限多少），曲线为接收功率随距离的衰减，蓝点为当前距离。把距离拖过最大可达距离（默认衰减下 110 km）裕量即转负。完整版可改全部 14 项参数，另有色散展宽 0.3 周期准则、上升时间 RSS 预算、损耗构成、距离扫描表与导出。估算模型，连接器/熔接损耗须实测。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function render(){
  var alpha=alphaX100/100;
  var fixed=3,tx=0,sens=-28,marginReq=3;
  var rx=tx-fixed-alpha*distanceKm;
  var remaining=rx-sens-marginReq;
  var maxDist=(tx-sens-fixed-marginReq)/alpha;
  var pass=remaining>=0;
  var cv=q('cv'),g=cv.getContext('2d'),W=640,H=420;
  var padL=66,padR=20,padT=30,padB=46;
  var xMax=Math.max(60,distanceKm*1.3,Math.min(maxDist*1.12,220));
  var yTop=2,yBot=Math.min(sens-4,tx-fixed-alpha*xMax-1);
  function X(L){return padL+(W-padL-padR)*(L/xMax);}
  function Y(pw){return padT+(H-padT-padB)*(yTop-pw)/(yTop-yBot);}
  g.clearRect(0,0,W,H);
  g.font='700 14px sans-serif';g.textAlign='left';
  g.strokeStyle='rgba(61,82,104,.18)';g.lineWidth=1;
  var yv;
  for(yv=0;yv>=yBot;yv-=10){
   g.beginPath();g.moveTo(padL,Y(yv));g.lineTo(W-padR,Y(yv));g.stroke();
   g.fillStyle='#3d5268';g.fillText(String(yv),padL-38,Y(yv)+5);
  }
  var xStep=xMax>120?25:20,xv;
  for(xv=0;xv<=xMax+1e-9;xv+=xStep){
   g.fillStyle='#3d5268';g.fillText(String(xv),X(xv)-8,H-padB+24);
  }
  g.fillText('距离（km）',W-padR-84,H-6);
  g.fillText('接收功率（dBm）',padL-58,18);
  function hLine(pw,color,label){
   if(pw<yBot||pw>yTop)return;
   g.setLineDash([8,6]);g.strokeStyle=color;g.lineWidth=2.5;
   g.beginPath();g.moveTo(padL,Y(pw));g.lineTo(W-padR,Y(pw));g.stroke();
   g.setLineDash([]);g.fillStyle=color;g.fillText(label,padL+8,Y(pw)-7);
  }
  hLine(sens+marginReq,'#d97706','灵敏度+裕量 −25 dBm');
  hLine(sens,'#b42318','灵敏度 −28 dBm');
  g.strokeStyle='#0d9488';g.lineWidth=4;g.lineJoin='round';g.beginPath();
  var i,L;
  for(i=0;i<=60;i++){
   L=xMax*i/60;
   var pw=tx-fixed-alpha*L;
   if(i===0)g.moveTo(X(L),Y(pw));else g.lineTo(X(L),Y(pw));
  }
  g.stroke();
  if(maxDist<=xMax){
   g.setLineDash([6,6]);g.strokeStyle='rgba(37,99,235,.7)';g.lineWidth=2.5;
   g.beginPath();g.moveTo(X(maxDist),padT);g.lineTo(X(maxDist),H-padB);g.stroke();
   g.setLineDash([]);g.fillStyle='#2563eb';
   g.fillText('最大可达 '+fmt(maxDist,0)+' km',
    Math.min(X(maxDist)+8,W-padR-150),padT+16);
  }
  g.fillStyle=pass?'#2563eb':'#b42318';g.strokeStyle='#ffffff';g.lineWidth=4;
  g.beginPath();g.arc(X(distanceKm),Y(rx),11,0,Math.PI*2);g.fill();g.stroke();
  g.fillStyle='#17263a';
  g.fillText(distanceKm+' km，'+fmt(rx,1)+' dBm',
   Math.min(X(distanceKm)+16,W-padR-170),Math.max(Y(rx)-16,padT+16));
  q('big').textContent=pass?
   '剩余裕量 '+fmt(remaining,1)+' dB · 功率通过':
   '裕量不足 · 还差 '+fmt(-remaining,1)+' dB';
  q('big').style.color=pass?'#0b766e':'#b42318';
  q('status').textContent='距离 '+distanceKm+' km、衰减 '+fmt(alpha,2)+
   ' dB/km：光纤损耗 '+fmt(alpha*distanceKm,1)+' dB，加连接器 2 dB、熔接 1 dB，'+
   '接收功率 '+fmt(rx,1)+' dBm。灵敏度 −28 dBm 再留 3 dB 裕量，门限 −25 dBm，'+
   (pass?'还剩 '+fmt(remaining,1)+' dB。':'已低于门限 '+fmt(-remaining,1)+' dB。')+
   '该衰减下最大可达距离 '+fmt(maxDist,1)+' km'+
   (distanceKm>maxDist?'，当前距离已超出。':'。')+
   '注意：功率过关不等于能通，完整版还要过色散展宽与上升时间两关。';
  q('direct').href='works/fiber-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.distanceKm!=null)distanceKm=clampV(np.distanceKm,40,0,150);
  if(np.alphaX100!=null)alphaX100=clampV(np.alphaX100,20,5,100);
  render();},destroy:function(){}};
}
,'cycle-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,Math.round(v)));}
 var compressionRatio=clampV(p.compressionRatio,8,4,20);
 var gammaX100=clampV(p.gammaX100,140,120,167);
 /* 固定场景：奥托循环，T1=300 K、P1=100 kPa、Qh=20000 J/mol、1 mol 理想气体
    （与完整版默认参数一致）。两个滑杆：压缩比 compressionRatio 与
    绝热指数 gammaX100（γ×100，140 即 1.40）。
    η=1-r^(1-γ)；默认 r=8、γ=1.4 时 η=56.47%。P-V 小图按绝热/定容过程方程采样，
    闭合面积为净功；条形对比同参数下狄塞尔（rc=2）与布雷顿（压比=r）效率。 */
 function fmt(n,d){var s=n.toFixed(d==null?2:d);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  return s==='-0'?'0':s;}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#b45309;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="440" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(217,119,6,.4);background:#fffdf9" role="img" aria-label="奥托循环 P-V 图，含四个状态点，闭合面积为净功"></canvas>'
 +'<div data-role="bars" style="display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:700"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/cycle-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#fdeeda;color:#8a4b08;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(217,119,6,.55)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：奥托压缩比 r（4–20）与绝热指数 γ（×100，140 即空气约 1.40）。固定进气 300 K、100 kPa、吸热 20000 J/mol、1 mol 理想气体。大字为奥托热效率 η=1−r^(1−γ)（默认 r=8 时 56.47%），图为 P-V 闭合曲线（面积=净功），条形对比同 γ 下狄塞尔（截止比 2）与布雷顿（压比=r）效率。完整版可切换卡诺/奥托/狄塞尔/布雷顿四种循环，改全部 9 项参数，另有状态点表、数值积分 ∮P dV 交叉验证、第二定律检查、COP 与扫描表。理想气体定比热模型，非实测。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function bar(label,eta,color){
  return '<div style="display:grid;grid-template-columns:minmax(84px,130px) minmax(0,1fr) minmax(52px,auto);gap:8px;align-items:center">'
   +'<span>'+label+'</span>'
   +'<span style="height:16px;background:rgba(217,119,6,.14);border-radius:999px;overflow:hidden;display:block">'
   +'<span style="display:block;height:100%;width:'+Math.max(0,Math.min(100,eta*100)).toFixed(1)+'%;background:'+color+';border-radius:999px"></span></span>'
   +'<span>'+fmt(eta*100,1)+'%</span></div>';
 }
 function render(){
  var r=compressionRatio,g=gammaX100/100,R=8.314;
  var Cv=R/(g-1),T1=300,P1=100,Qh=20000;
  var eta=1-Math.pow(r,1-g);
  var V1=R*T1/P1,V2=V1/r;
  var T2=T1*Math.pow(r,g-1),P2=P1*Math.pow(r,g);
  var T3=T2+Qh/Cv,P3=P2*T3/T2;
  var T4=T3/Math.pow(r,g-1),P4=P1*T4/T1;
  var W=eta*Qh;
  var etaDiesel=1-Math.pow(r,1-g)*(Math.pow(2,g)-1)/(g*(2-1));
  var etaBrayton=1-Math.pow(r,(1-g)/g);
  var states=[{V:V1,P:P1},{V:V2,P:P2},{V:V2,P:P3},{V:V1,P:P4}];
  var cv=q('cv'),c=cv.getContext('2d'),Wpx=640,Hpx=440;
  var padL=76,padR=20,padT=26,padB=44;
  var vMax=V1*1.1,pMax=P3*1.12;
  function X(V){return padL+(Wpx-padL-padR)*(V/vMax);}
  function Y(P){return padT+(Hpx-padT-padB)*(1-P/pMax);}
  c.clearRect(0,0,Wpx,Hpx);
  c.font='700 13px sans-serif';c.textAlign='left';
  c.strokeStyle='rgba(92,74,56,.18)';c.lineWidth=1;
  var i,fp,fv;
  for(i=0;i<=4;i++){
   fp=pMax*i/4;fv=vMax*i/4;
   c.beginPath();c.moveTo(padL,Y(fp));c.lineTo(Wpx-padR,Y(fp));c.stroke();
   c.fillStyle='#5c4a38';c.fillText(fmt(fp,0),8,Y(fp)+4);
   c.fillText(fmt(fv,0),X(fv)-8,Hpx-padB+22);
  }
  c.fillText('V（L/mol）',Wpx-padR-88,Hpx-6);
  c.fillText('P（kPa）',8,16);
  var colors=['#2563eb','#b42318','#d97706','#0d9488'];
  var types=['adiabatic','isochoric','adiabatic','isochoric'];
  for(i=0;i<4;i++){
   var a=states[i],b=states[(i+1)%4],j,t,V,P;
   c.strokeStyle=colors[i];c.lineWidth=4;c.lineJoin='round';c.beginPath();
   for(j=0;j<=80;j++){
    t=j/80;
    if(types[i]==='isochoric'){V=a.V;P=a.P+(b.P-a.P)*t;}
    else{V=a.V*Math.pow(b.V/a.V,t);P=a.P*Math.pow(a.V/V,g);}
    if(j===0)c.moveTo(X(V),Y(P));else c.lineTo(X(V),Y(P));
   }
   c.stroke();
  }
  states.forEach(function(s,idx){
   c.fillStyle='#26201a';c.strokeStyle='#ffffff';c.lineWidth=3;
   c.beginPath();c.arc(X(s.V),Y(s.P),7,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#26201a';c.font='900 16px sans-serif';
   c.fillText(String(idx+1),Math.min(X(s.V)+10,Wpx-padR-16),Math.max(Y(s.P)-8,padT+12));
   c.font='700 13px sans-serif';
  });
  q('big').textContent='奥托热效率 η = '+fmt(eta*100,2)+'%';
  q('bars').innerHTML=bar('奥托 r='+r,eta,'#d97706')
   +bar('狄塞尔 r='+r+'·rc=2',etaDiesel,'#2563eb')
   +bar('布雷顿 压比='+r,etaBrayton,'#0d9488');
  q('status').textContent='压缩比 r='+r+'、γ='+fmt(g,2)+'：压缩终点 T2='+fmt(T2,0)+' K、P2='+fmt(P2,0)+
   ' kPa，最高温度 T3='+fmt(T3,0)+' K，每摩尔净功 W=η·Qh='+fmt(W,0)+' J（Qh=20000 J/mol）。'+
   '同压缩比下狄塞尔因定压加热效率更低（'+fmt(etaDiesel*100,1)+'%），但真实柴油机可用更高压缩比；'+
   '布雷顿压比同数值时仅 '+fmt(etaBrayton*100,1)+'%。真实发动机受摩擦、变比热与爆震等限制，实际效率明显更低。';
  q('direct').href='works/cycle-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.compressionRatio!=null)compressionRatio=clampV(np.compressionRatio,8,4,20);
  if(np.gammaX100!=null)gammaX100=clampV(np.gammaX100,140,120,167);
  render();},destroy:function(){}};
}
,'three-phase-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,Math.round(v)));}
 var lineCurrent=clampV(p.lineCurrent,10,1,50);
 var powerFactorX100=clampV(p.powerFactorX100,85,50,100);
 /* 固定场景：三相平衡、线电压 U=400 V、滞后、目标功率因数 0.95（与完整版教材例一致）。
    两个滑杆：线电流 lineCurrent（A，1–50，默认 10）与功率因数 powerFactorX100
    （cosφ×100，50–100，默认 85 即 0.85）。P=√3·U·I·cosφ，默认 5888.97 W；
    Canvas 画功率三角形（P/Q/S 与 φ 角）；条形对比补偿到 0.95 前后线电流。 */
 function fmt(n,d){var s=n.toFixed(d==null?2:d);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  return s==='-0'?'0':s;}
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#1756a9;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="400" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(23,86,169,.4);background:#fbfdff" role="img" aria-label="功率三角形：横边有功功率 P，竖边无功功率 Q，斜边视在功率 S，夹角为 φ"></canvas>'
 +'<div data-role="bars" style="display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:700"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/three-phase-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#eaf2fd;color:#174a86;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(23,86,169,.55)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：线电流 I（1–50 A）与功率因数 cosφ（×100，85 即 0.85）。固定线电压 400 V、滞后、目标功率因数 0.95。大字为有功功率 P=√3·U·I·cosφ（默认 10 A、0.85 时 5888.97 W），图为功率三角形（P 横、Q 竖、S 斜边，φ 为功率因数角），条形对比无功补偿到 0.95 前后线电流（默认 10 A → 8.95 A，下降约 10.5%）。完整版可改 U/I/cosφ 滞后超前/f/极对数/转速/目标 pf/星形三角形，另有转差率、转矩估算、每相电容、扫描表与导出。三相平衡正弦稳态模型，忽略谐波与不平衡。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function bar(label,val,max,color,suffix){
  return '<div style="display:grid;grid-template-columns:minmax(84px,130px) minmax(0,1fr) minmax(52px,auto);gap:8px;align-items:center">'
   +'<span>'+label+'</span>'
   +'<span style="height:16px;background:rgba(23,86,169,.14);border-radius:999px;overflow:hidden;display:block">'
   +'<span style="display:block;height:100%;width:'+Math.max(0,Math.min(100,max>0?val/max*100:0)).toFixed(1)+'%;background:'+color+';border-radius:999px"></span></span>'
   +'<span>'+fmt(val,2)+suffix+'</span></div>';
 }
 function render(){
  var U=400,I=lineCurrent,pf=powerFactorX100/100,SQ3=Math.sqrt(3);
  var S=SQ3*U*I,P=S*pf,Q=S*Math.sqrt(Math.max(0,1-pf*pf));
  var phi=Math.acos(pf)*180/Math.PI;
  var needComp=pf<0.95;
  var Qc=needComp?P*(Math.tan(Math.acos(pf))-Math.tan(Math.acos(0.95))):0;
  var I2=needComp?P/(SQ3*U*0.95):I;
  var dropPct=I>0?(I-I2)/I*100:0;
  var cv=q('cv'),c=cv.getContext('2d'),Wpx=640,Hpx=400;
  c.clearRect(0,0,Wpx,Hpx);
  c.font='700 15px sans-serif';c.textAlign='left';
  var ox=80,oy=Hpx-70,maxW=Wpx-230,maxH=Hpx-150;
  var scale=Math.min(maxW/Math.max(P,1),maxH/Math.max(Q,1));
  if(!isFinite(scale)||scale<=0)scale=0;
  var px=ox+P*scale,qy=oy-Q*scale;
  c.strokeStyle='rgba(64,83,106,.25)';c.lineWidth=1;
  c.beginPath();c.moveTo(30,oy);c.lineTo(Wpx-30,oy);c.stroke();
  c.lineWidth=5;c.lineJoin='round';
  c.strokeStyle='#1756a9';c.beginPath();c.moveTo(ox,oy);c.lineTo(px,oy);c.stroke();
  c.strokeStyle='#d97706';c.beginPath();c.moveTo(px,oy);c.lineTo(px,qy);c.stroke();
  c.strokeStyle='#b42318';c.beginPath();c.moveTo(ox,oy);c.lineTo(px,qy);c.stroke();
  c.fillStyle='#1756a9';c.fillText('P = '+fmt(P)+' W',(ox+px)/2-60,oy+30);
  c.fillStyle='#b45309';c.fillText('Q = '+fmt(Q)+' var',px+10,(oy+qy)/2);
  c.fillStyle='#b42318';c.fillText('S = '+fmt(S)+' VA',(ox+px)/2-50,(oy+qy)/2-12);
  c.strokeStyle='#40536a';c.lineWidth=2;c.beginPath();
  var a=Math.atan2(oy-qy,px-ox);
  c.arc(ox,oy,54,-a,0,false);c.stroke();
  c.fillStyle='#17202b';c.fillText('φ='+fmt(phi,1)+'°',ox+62,oy-10);
  [[ox,oy],[px,oy],[px,qy]].forEach(function(pt){
   c.fillStyle='#17202b';c.beginPath();c.arc(pt[0],pt[1],6,0,Math.PI*2);c.fill();});
  q('big').textContent='有功功率 P = '+fmt(P)+' W';
  q('bars').innerHTML=bar('补偿前线电流',I,Math.max(I,I2),'#d97706',' A')
   +bar('补偿到 0.95 后',I2,Math.max(I,I2),'#1756a9',' A');
  q('status').textContent='U=400 V、I='+I+' A、cosφ='+fmt(pf,2)+'（滞后）：P='+fmt(P)+' W、Q='+fmt(Q)+
   ' var、S='+fmt(S)+' VA，φ='+fmt(phi,1)+'°。'+
   (needComp?'补偿到 0.95 需 Qc='+fmt(Qc)+' var，线电流 '+fmt(I,2)+' A → '+fmt(I2,2)+
     ' A（下降 '+fmt(dropPct,1)+'%），同样的有功少占线路容量。'
    :'cosφ 已不低于 0.95，无需再补偿，线电流保持 '+fmt(I,2)+' A。');
  q('direct').href='works/three-phase-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.lineCurrent!=null)lineCurrent=clampV(np.lineCurrent,10,1,50);
  if(np.powerFactorX100!=null)powerFactorX100=clampV(np.powerFactorX100,85,50,100);
  render();},destroy:function(){}};
}
,'color-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampV(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,Math.round(v)));}
 var hueA=clampV(p.hueA,217,0,360);
 var hueOffset=clampV(p.hueOffset,30,0,180);
 /* 固定场景：A、B 同饱和度 85%、同明度 55%（HSL），只差色相。
    两个滑杆：A 色相 hueA（0–360，默认 217 品牌蓝附近）与色相差 hueOffset
    （0–180，默认 30）。同明度时 WCAG 对比度接近 1（文字几乎不可读），
    但 CIEDE2000 色差随色相差明显增大——色差大不等于对比度够。
    Canvas 画 a*b* 平面两点连线，条形对比 ΔE00 与对比度。 */
 function fmt(n,d){var s=n.toFixed(d==null?2:d);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  return s==='-0'?'0':s;}
 function hslToRgb(h,s,l){
  h=((h%360)+360)%360;s/=100;l/=100;
  var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r,g,b;
  if(h<60){r=c;g=x;b=0;}else if(h<120){r=x;g=c;b=0;}
  else if(h<180){r=0;g=c;b=x;}else if(h<240){r=0;g=x;b=c;}
  else if(h<300){r=x;g=0;b=c;}else{r=c;g=0;b=x;}
  return{r:Math.round((r+m)*255),g:Math.round((g+m)*255),b:Math.round((b+m)*255)};
 }
 function hexOf(c){
  function q(v){v=Math.max(0,Math.min(255,Math.round(v)));return(v<16?'0':'')+v.toString(16).toUpperCase();}
  return '#'+q(c.r)+q(c.g)+q(c.b);
 }
 function lin(v){var c=v/255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);}
 function labOf(c){
  var R=lin(c.r),G=lin(c.g),B=lin(c.b);
  var X=(R*0.4124564+G*0.3575761+B*0.1804375)*100;
  var Y=(R*0.2126729+G*0.7151522+B*0.0721750)*100;
  var Z=(R*0.0193339+G*0.1191920+B*0.9503041)*100;
  var d=6/29;
  function f(t){return t>d*d*d?Math.cbrt(t):t/(3*d*d)+4/29;}
  var fx=f(X/95.047),fy=f(Y/100),fz=f(Z/108.883);
  return{L:116*fy-16,a:500*(fx-fy),b:200*(fy-fz)};
 }
 function lum(c){return 0.2126*lin(c.r)+0.7152*lin(c.g)+0.0722*lin(c.b);}
 function deltaE00(l1,l2){
  var rad=Math.PI/180;
  var C1=Math.sqrt(l1.a*l1.a+l1.b*l1.b),C2=Math.sqrt(l2.a*l2.a+l2.b*l2.b);
  var cBar=(C1+C2)/2,cBar7=Math.pow(cBar,7);
  var G=0.5*(1-Math.sqrt(cBar7/(cBar7+Math.pow(25,7))));
  var a1p=(1+G)*l1.a,a2p=(1+G)*l2.a;
  var C1p=Math.sqrt(a1p*a1p+l1.b*l1.b),C2p=Math.sqrt(a2p*a2p+l2.b*l2.b);
  function hue(ap,b){if(ap===0&&b===0)return 0;var h=Math.atan2(b,ap)/rad;return h<0?h+360:h;}
  var h1p=hue(a1p,l1.b),h2p=hue(a2p,l2.b);
  var dLp=l2.L-l1.L,dCp=C2p-C1p,dhp=0;
  if(C1p*C2p!==0){dhp=h2p-h1p;if(dhp>180)dhp-=360;else if(dhp<-180)dhp+=360;}
  var dHp=2*Math.sqrt(C1p*C2p)*Math.sin(dhp*rad/2);
  var Lbar=(l1.L+l2.L)/2,CbarP=(C1p+C2p)/2,hbarP;
  if(C1p*C2p===0)hbarP=h1p+h2p;
  else if(Math.abs(h1p-h2p)<=180)hbarP=(h1p+h2p)/2;
  else if(h1p+h2p<360)hbarP=(h1p+h2p+360)/2;
  else hbarP=(h1p+h2p-360)/2;
  var T=1-0.17*Math.cos((hbarP-30)*rad)+0.24*Math.cos(2*hbarP*rad)
       +0.32*Math.cos((3*hbarP+6)*rad)-0.20*Math.cos((4*hbarP-63)*rad);
  var dTheta=30*Math.exp(-Math.pow((hbarP-275)/25,2));
  var cBarP7=Math.pow(CbarP,7);
  var Rc=2*Math.sqrt(cBarP7/(cBarP7+Math.pow(25,7)));
  var Sl=1+(0.015*Math.pow(Lbar-50,2))/Math.sqrt(20+Math.pow(Lbar-50,2));
  var Sc=1+0.045*CbarP,Sh=1+0.015*CbarP*T;
  var Rt=-Math.sin(2*dTheta*rad)*Rc;
  var tL=dLp/Sl,tC=dCp/Sc,tH=dHp/Sh;
  return Math.sqrt(Math.max(0,tL*tL+tC*tC+tH*tH+Rt*tC*tH));
 }
 function band(d){
  if(d<1)return '几乎不可辨';if(d<2)return '细微';if(d<3.5)return '可察觉';
  if(d<5)return '明显';return '很大';
 }
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#1756a9;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
 +'<div data-role="swA" style="height:56px;border-radius:14px;border:1px solid rgba(0,0,0,.18);display:flex;align-items:flex-end;padding:8px 10px;font-weight:900;font-size:14px"></div>'
 +'<div data-role="swB" style="height:56px;border-radius:14px;border:1px solid rgba(0,0,0,.18);display:flex;align-items:flex-end;padding:8px 10px;font-weight:900;font-size:14px"></div></div>'
 +'<canvas data-role="cv" width="640" height="400" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(23,86,169,.4);background:#fbfdff" role="img" aria-label="a 星 b 星平面：横轴 a 星红绿方向，纵轴 b 星黄蓝方向，两个点为颜色 A 与 B，连线越长色度差越大"></canvas>'
 +'<div data-role="bars" style="display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:700"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/color-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#eaf2fd;color:#174a86;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(23,86,169,.55)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：A 色相（0–360，默认 217）与色相差（0–180，默认 30）。A、B 同饱和度 85%、同明度 55%，只差色相：大字为 CIEDE2000 色差 ΔE00，图为 a*b* 平面两点连线。注意同明度时 WCAG 对比度接近 1，色差再大也读不了字——色差与对比度是两回事。完整版可输入任意两色 HEX/取色器/RGB，换算 XYZ/Lab/HSL/HSV、ΔE76 与 ΔE00、AA/AAA 判定、Lab 反算色域检查与导出。sRGB D65/2° 口径，屏幕未校准时为理论值。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function bar(label,val,max,color,suffix){
  return '<div style="display:grid;grid-template-columns:minmax(84px,130px) minmax(0,1fr) minmax(52px,auto);gap:8px;align-items:center">'
   +'<span>'+label+'</span>'
   +'<span style="height:16px;background:rgba(23,86,169,.14);border-radius:999px;overflow:hidden;display:block">'
   +'<span style="display:block;height:100%;width:'+Math.max(0,Math.min(100,max>0?val/max*100:0)).toFixed(1)+'%;background:'+color+';border-radius:999px"></span></span>'
   +'<span>'+fmt(val,2)+suffix+'</span></div>';
 }
 function render(){
  var A=hslToRgb(hueA,85,55),B=hslToRgb(hueA+hueOffset,85,55);
  var labA=labOf(A),labB=labOf(B);
  var d00=deltaE00(labA,labB);
  var lA=lum(A),lB=lum(B);
  var cr=(Math.max(lA,lB)+0.05)/(Math.min(lA,lB)+0.05);
  var cv=q('cv'),c=cv.getContext('2d'),Wpx=640,Hpx=400;
  var range=115,pad=44;
  function px(a){return pad+(a+range)/(2*range)*(Wpx-pad*2);}
  function py(b){return pad+(range-b)/(2*range)*(Hpx-pad*2);}
  c.clearRect(0,0,Wpx,Hpx);
  c.strokeStyle='rgba(64,83,106,.28)';c.lineWidth=1;
  [-100,-50,0,50,100].forEach(function(v){
   c.beginPath();c.moveTo(px(v),pad);c.lineTo(px(v),Hpx-pad);c.stroke();
   c.beginPath();c.moveTo(pad,py(v));c.lineTo(Wpx-pad,py(v));c.stroke();});
  c.strokeStyle='#40536a';c.lineWidth=2;
  c.beginPath();c.moveTo(px(0),pad);c.lineTo(px(0),Hpx-pad);c.stroke();
  c.beginPath();c.moveTo(pad,py(0));c.lineTo(Wpx-pad,py(0));c.stroke();
  c.fillStyle='#40536a';c.font='700 14px sans-serif';c.textAlign='center';
  c.fillText('a*（绿 ← → 红）',Wpx/2,Hpx-10);
  c.fillText('b*（黄 ↑）',pad+34,22);
  var ax=px(labA.a),ay=py(labA.b),bx=px(labB.a),by=py(labB.b);
  c.strokeStyle='#17202b';c.lineWidth=3;c.setLineDash([8,6]);
  c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();c.setLineDash([]);
  [[ax,ay,A,'A'],[bx,by,B,'B']].forEach(function(pt){
   c.beginPath();c.arc(pt[0],pt[1],14,0,Math.PI*2);
   c.fillStyle=hexOf(pt[2]);c.fill();
   c.lineWidth=3;c.strokeStyle='#17202b';c.stroke();
   c.fillStyle='#17202b';c.font='900 18px sans-serif';
   c.fillText(pt[3],pt[0],pt[1]-22);});
  q('big').textContent='色差 ΔE00 = '+fmt(d00,4)+'（'+band(d00)+'）';
  var swA=q('swA'),swB=q('swB');
  swA.style.background=hexOf(A);swA.style.color='#fff';
  swA.textContent='A 色相 '+hueA+'°  '+hexOf(A);
  swB.style.background=hexOf(B);swB.style.color='#fff';
  swB.textContent='B 色相 '+((hueA+hueOffset)%360)+'°  '+hexOf(B);
  q('bars').innerHTML=bar('ΔE00 色差',d00,60,'#1756a9','')
   +bar('WCAG 对比度',cr,21,'#d97706',' : 1');
  q('status').textContent='A '+hexOf(A)+'（Lab '+fmt(labA.L,1)+', '+fmt(labA.a,1)+', '+fmt(labA.b,1)+
   '）vs B '+hexOf(B)+'（Lab '+fmt(labB.L,1)+', '+fmt(labB.a,1)+', '+fmt(labB.b,1)+
   '）：ΔE00='+fmt(d00,4)+'（'+band(d00)+'，经验分档），对比度仅 '+fmt(cr,2)+
   ' : 1，AA 普通文本需 ≥4.5 : 1——'+(cr>=4.5?'已达标。':'远未达标，同明度配色不能当文字/背景。');
  q('direct').href='works/color-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.hueA!=null)hueA=clampV(np.hueA,217,0,360);
  if(np.hueOffset!=null)hueOffset=clampV(np.hueOffset,30,0,180);
  render();},destroy:function(){}};
}
,'wind-lab':function(el,p,ctx){
 p=p||{};ctx=ctx||{toast:function(){},copy:function(){}};
 function clampF(v,d,lo,hi){v=+v;if(!isFinite(v))v=d;return Math.max(lo,Math.min(hi,v));}
 var wind=clampF(p.wind,10,0,25);
 var rotor=clampF(p.rotor,100,40,160);
 /* 固定场景：额定 2000 kW 机组，切入 3 / 额定 12 / 切出 25 m/s，
    rho=1.225、Cp=0.45、eta=0.95。两个滑杆：风速 wind（0–25，默认 10）
    与转子直径 rotor（40–160，默认 100）。部分负荷段功率取三次方插值与
    Cp 气动模型×eta 的较小者：转子加大后同风速气动功率按 D² 增长，
    但额定段被变桨限在 2000 kW——大转子换来的是低风速出力与更低比功率，
    不是更高额定。Canvas 画功率曲线与当前风速点，条形对比电功率/气动功率与额定。 */
 var P={Prated:2000,vin:3,vr:12,vout:25,rho:1.225,Cp:0.45,eta:0.95};
 function fmt(n,d){var s=n.toFixed(d==null?2:d);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  return s==='-0'?'0':s;}
 function area(D){return Math.PI*Math.pow(D/2,2);}
 function aeroKW(D,v){return 0.5*P.rho*area(D)*Math.pow(v,3)*P.Cp/1000;}
 function powerAt(D,v){
  if(v<P.vin||v>=P.vout)return 0;
  if(v>=P.vr)return P.Prated;
  var cubic=P.Prated*(Math.pow(v,3)-Math.pow(P.vin,3))/(Math.pow(P.vr,3)-Math.pow(P.vin,3));
  return Math.max(0,Math.min(P.Prated,cubic,aeroKW(D,v)*P.eta));
 }
 function region(v){
  if(v<P.vin)return '切入以下：停机待风';
  if(v<P.vr)return '部分负荷段：功率随风速三次方上升';
  if(v<P.vout)return '额定段：变桨限功率，恒定 2000 kW';
  return '切出风速起：停机保护';
 }
 el.innerHTML='<div style="padding:16px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;max-width:100%">'
 +'<div data-role="big" style="font-size:30px;font-weight:900;color:#0a5c47;line-height:1.2;overflow-wrap:anywhere"></div>'
 +'<canvas data-role="cv" width="640" height="400" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(14,122,95,.4);background:#fbfdff" role="img" aria-label="功率曲线图：横轴风速，纵轴电功率，曲线切入后三次方上升、额定段水平、切出后归零，圆点为当前风速与转子直径下的出力"></canvas>'
 +'<div data-role="bars" style="display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:700"></div>'
 +'<div data-role="status" aria-live="polite" style="font-weight:800;font-size:15px;line-height:1.6"></div>'
 +'<div style="display:flex;gap:9px;flex-wrap:wrap"><a data-role="direct" href="works/wind-lab/" style="flex:1;min-height:50px;padding:12px 18px;border-radius:999px;background:#e6f6f0;color:#0a5c47;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(14,122,95,.55)">打开完整作品 →</a></div>'
 +'<p style="margin:0;color:var(--sub);font-size:13px;line-height:1.65">预览拖两个参数：风速（0–25 m/s，默认 10）与转子直径（40–160 m，默认 100）。固定额定 2000 kW、切入 3 / 额定 12 / 切出 25 m/s、ρ=1.225、Cp=0.45、η=0.95：大字为当前电功率，图为功率曲线。注意转子加大只抬高低风速出力、降低比功率，额定段仍被限在 2000 kW；Cp 上限是贝兹极限 16/27≈0.5926。完整版可换任意机组与场址参数，算 Weibull 分布、年发电量 AEP 与容量系数并导出。模型估算，非实测功率曲线。</p></div>';
 function q(role){return el.querySelector('[data-role="'+role+'"]');}
 function bar(label,val,max,color,suffix){
  return '<div style="display:grid;grid-template-columns:minmax(84px,130px) minmax(0,1fr) minmax(52px,auto);gap:8px;align-items:center">'
   +'<span>'+label+'</span>'
   +'<span style="height:16px;background:rgba(14,122,95,.14);border-radius:999px;overflow:hidden;display:block">'
   +'<span style="display:block;height:100%;width:'+Math.max(0,Math.min(100,max>0?val/max*100:0)).toFixed(1)+'%;background:'+color+';border-radius:999px"></span></span>'
   +'<span>'+fmt(val,0)+suffix+'</span></div>';
 }
 function render(){
  var D=rotor,v=wind,pow=powerAt(D,v),aero=aeroKW(D,v);
  var spec=P.Prated*1000/area(D);
  var cv=q('cv'),c=cv.getContext('2d'),Wpx=640,Hpx=400;
  var padL=58,padR=18,padT=30,padB=42,xMax=30;
  function px(x){return padL+x/xMax*(Wpx-padL-padR);}
  function py(y){return Hpx-padB-y/(P.Prated*1.12)*(Hpx-padT-padB);}
  c.clearRect(0,0,Wpx,Hpx);
  c.strokeStyle='rgba(64,83,106,.25)';c.lineWidth=1;
  c.fillStyle='#40536a';c.font='700 13px sans-serif';c.textAlign='center';
  [0,5,10,15,20,25,30].forEach(function(gx){
   c.beginPath();c.moveTo(px(gx),padT);c.lineTo(px(gx),Hpx-padB);c.stroke();
   c.fillText(String(gx),px(gx),Hpx-padB+20);});
  c.fillText('风速（m/s）',Wpx/2,Hpx-8);
  c.textAlign='right';
  [0,500,1000,1500,2000].forEach(function(gy){
   c.beginPath();c.moveTo(padL,py(gy));c.lineTo(Wpx-padR,py(gy));c.stroke();
   c.fillText(String(gy),padL-7,py(gy)+4);});
  c.fillStyle='#0a5c47';c.fillText('kW',padL-7,padT-10);
  [[P.vin,'切入'],[P.vr,'额定'],[P.vout,'切出']].forEach(function(m){
   c.strokeStyle='rgba(180,83,9,.65)';c.setLineDash([6,5]);c.lineWidth=1.6;
   c.beginPath();c.moveTo(px(m[0]),padT);c.lineTo(px(m[0]),Hpx-padB);c.stroke();
   c.setLineDash([]);
   c.fillStyle='#92400e';c.textAlign='center';c.font='800 13px sans-serif';
   c.fillText(m[1]+' '+m[0],px(m[0]),padT-10);c.font='700 13px sans-serif';});
  c.strokeStyle='#0e7a5f';c.lineWidth=3.2;c.beginPath();
  for(var x=0;x<=xMax;x+=0.1){
   var X=px(x),Y=py(powerAt(D,x));
   if(x===0)c.moveTo(X,Y);else c.lineTo(X,Y);}
  c.stroke();
  var cx=px(v),cy=py(pow);
  c.beginPath();c.arc(cx,cy,8,0,Math.PI*2);
  c.fillStyle='#d97706';c.fill();c.lineWidth=3;c.strokeStyle='#17202b';c.stroke();
  q('big').textContent='电功率 '+fmt(pow,0)+' kW（额定的 '+fmt(pow/P.Prated*100,1)+'%）';
  q('bars').innerHTML=bar('电功率',pow,P.Prated,'#0e7a5f',' kW')
   +bar('气动功率 Cp 模型',Math.min(aero,P.Prated*1.5),P.Prated*1.5,'#1756a9',' kW');
  q('status').textContent='风速 '+fmt(v,1)+' m/s、转子直径 '+fmt(D,0)+' m（扫风面积 '+
   fmt(area(D),0)+' m²，比功率 '+fmt(spec,0)+' W/m²）：'+region(v)+
   '。气动功率（未限幅）'+fmt(aero,0)+' kW，风功率密度 '+
   fmt(0.5*P.rho*Math.pow(v,3),0)+' W/m²。';
  q('direct').href='works/wind-lab/';}
 render();
 return{update:function(np){if(!np)return;
  if(np.wind!=null)wind=clampF(np.wind,10,0,25);
  if(np.rotor!=null)rotor=clampF(np.rotor,100,40,160);
  render();},destroy:function(){}};
}
};
