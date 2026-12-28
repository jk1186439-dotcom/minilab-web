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
render();return{update(){},destroy(){}};}
};
