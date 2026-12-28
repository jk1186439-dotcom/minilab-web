/* MiniLab 2.0 engines-a: 16 flagship interactive engines. Pure native JS, no deps. */
function eaStyle(){if(document.getElementById('ea-style'))return;const s=document.createElement('style');s.id='ea-style';s.textContent=`
.ea-root{position:absolute;inset:0;overflow:hidden;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:var(--ink,#17202e);background:transparent}
.ea-bar{position:absolute;left:10px;right:10px;top:10px;z-index:30;display:flex;gap:6px;flex-wrap:wrap;align-items:center;pointer-events:none}
.ea-bar>*{pointer-events:auto}
.ea-btn{min-height:40px;padding:0 13px;border:1px solid var(--line,#d8dee9);border-radius:999px;background:var(--card,#fff);color:var(--ink,#17202e);font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 4px 16px rgba(20,30,60,.10);touch-action:manipulation}
.ea-btn:active{transform:scale(.96)}
.ea-btn.ea-on{background:var(--acc,#4f6df5);border-color:transparent;color:#fff}
.ea-inp{min-height:40px;padding:0 12px;border:1px solid var(--line,#d8dee9);border-radius:999px;background:var(--card,#fff);color:var(--ink,#17202e);font-size:13px;outline:none;min-width:0}
.ea-sel{min-height:40px;padding:0 10px;border:1px solid var(--line,#d8dee9);border-radius:999px;background:var(--card,#fff);color:var(--ink,#17202e);font-size:13px}
.ea-panel{background:var(--card,#fff);border:1px solid var(--line,#d8dee9);border-radius:16px;box-shadow:0 10px 30px rgba(20,30,60,.12)}
.ea-sub{color:var(--sub,#68758c);font-size:12px;line-height:1.55}
.ea-range{-webkit-appearance:none;appearance:none;height:40px;background:transparent;cursor:pointer}
.ea-range::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:var(--line,#d8dee9)}
.ea-range::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-9px;border-radius:50%;background:var(--acc,#4f6df5);border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.ea-range::-moz-range-track{height:6px;border-radius:99px;background:var(--line,#d8dee9)}
.ea-range::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--acc,#4f6df5);border:3px solid #fff}
.ea-cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
@keyframes ea-pop{0%{transform:scale(1)}40%{transform:scale(1.45)}70%{transform:scale(.88)}100%{transform:scale(1.15)}}
@keyframes ea-in{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
`;document.head.appendChild(s);}
function eaH(tag,cls,css,html){const e=document.createElement(tag);if(cls)e.className=cls;if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e;}
function eaBtn(text,fn,on){const b=eaH('button','ea-btn'+(on?' ea-on':''),'',text);b.type='button';if(fn)b.onclick=fn;return b;}
function eaOn(ds,el,ev,fn,opt){el.addEventListener(ev,fn,opt);ds.push(()=>el.removeEventListener(ev,fn,opt));}
function eaKill(ds){ds.splice(0).forEach(f=>{try{f();}catch(e){}});}
function eaRoot(el){eaStyle();el.innerHTML='';const r=eaH('div','ea-root');el.appendChild(r);return r;}
function eaClamp(v,a,b){return Math.max(a,Math.min(b,v));}
function eaDownload(name,href){const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove();}
function eaCanvas(root,ds){const cv=eaH('canvas','ea-cv');root.appendChild(cv);const ctx=cv.getContext('2d');
  const fit=()=>{const d=Math.min(2,window.devicePixelRatio||1),w=root.clientWidth||600,h=root.clientHeight||420;
    cv.width=Math.round(w*d);cv.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);cv._w=w;cv._h=h;};
  fit();let ro=null;if(window.ResizeObserver){ro=new ResizeObserver(fit);ro.observe(root);ds.push(()=>ro.disconnect());}
  return{cv,ctx,fit};}
function eaLoop(ds,fn){let raf=0,dead=false;const tick=t=>{if(dead)return;fn(t);raf=requestAnimationFrame(tick);};
  raf=requestAnimationFrame(tick);ds.push(()=>{dead=true;cancelAnimationFrame(raf);});return()=>{dead=true;cancelAnimationFrame(raf);};}
function eaDrag(ds,target,opt){let id=null,sx=0,sy=0,lx=0,ly=0,lt=0,vx=0,vy=0;
  eaOn(ds,target,'pointerdown',e=>{if(opt.filter&&!opt.filter(e))return;id=e.pointerId;sx=lx=e.clientX;sy=ly=e.clientY;lt=performance.now();vx=vy=0;
    try{target.setPointerCapture(id);}catch(_){} if(opt.start)opt.start(e);});
  eaOn(ds,target,'pointermove',e=>{if(e.pointerId!==id)return;const now=performance.now(),dt=Math.max(1,now-lt);
    vx=(e.clientX-lx)/dt*16;vy=(e.clientY-ly)/dt*16;lx=e.clientX;ly=e.clientY;lt=now;
    if(opt.move)opt.move(e,e.clientX-sx,e.clientY-sy,vx,vy);});
  const end=e=>{if(e.pointerId!==id)return;id=null;if(opt.end)opt.end(e,e.clientX-sx,e.clientY-sy,vx,vy);};
  eaOn(ds,target,'pointerup',end);eaOn(ds,target,'pointercancel',end);}
function eaSeg(bar,labels,cur,fn){const bs=labels.map((t,i)=>{const b=eaBtn(t,()=>{bs.forEach((x,j)=>x.classList.toggle('ea-on',j===i));fn(i);},i===cur);bar.appendChild(b);return b;});return bs;}

const ENGINES_A = {
/* 1. 液态玻璃实验室 */
'glass-lab':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({blur:14,opacity:42,radius:24,highlight:65},params||{});
  const bg=eaH('div','','position:absolute;inset:0;transition:background .4s');root.appendChild(bg);
  const modes=[
    'radial-gradient(circle at 18% 22%,#ff8fb2 0 18%,transparent 42%),radial-gradient(circle at 82% 18%,#ffd166 0 16%,transparent 40%),radial-gradient(circle at 72% 86%,#4cc9f0 0 22%,transparent 48%),linear-gradient(135deg,#4361ee,#7209b7 55%,#f72585)',
    'repeating-linear-gradient(0deg,#26324d 0 2px,transparent 2px 34px),repeating-linear-gradient(90deg,#26324d 0 2px,transparent 2px 34px),linear-gradient(135deg,#f6d365,#fda085 45%,#84fab0)',
    'linear-gradient(160deg,#8ec5fc 0 34%,#e0c3fc 34% 52%,#fbc2eb 52% 70%,#a6c1ee 70%),radial-gradient(circle at 78% 20%,#fff7ae 0 9%,transparent 10%)'];
  let mode=0;const applyBg=()=>bg.style.background=modes[mode];applyBg();
  const card=eaH('div','','position:absolute;left:50%;top:54%;width:min(300px,72%);padding:22px;transform:translate(-50%,-50%);cursor:grab;touch-action:none;user-select:none;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.25)');
  card.innerHTML='<div style="font-size:26px;font-weight:800;letter-spacing:.02em">Liquid Glass</div><div style="font-size:13px;opacity:.92;margin-top:6px;line-height:1.6">拖动我到不同背景上<br>观察模糊、折射与高光边缘</div><div class="ea-val" style="margin-top:14px;font-size:12px;font-weight:700"></div>';
  const shine=eaH('div','','position:absolute;inset:0;pointer-events:none;background:linear-gradient(125deg,rgba(255,255,255,.95),rgba(255,255,255,.08) 38%,transparent 55%,rgba(255,255,255,.35));mix-blend-mode:screen');
  card.appendChild(shine);root.appendChild(card);
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  eaSeg(bar,['渐变','网格','色块照片'],0,i=>{mode=i;applyBg();});
  bar.appendChild(eaBtn('居中',()=>{pos.x=root.clientWidth/2;pos.y=root.clientHeight*.54;place();}));
  let pos={x:0,y:0},start=null;
  function place(){const w=card.offsetWidth,h=card.offsetHeight;pos.x=eaClamp(pos.x,w/2,Math.max(w/2,root.clientWidth-w/2));
    pos.y=eaClamp(pos.y,h/2+44,Math.max(h/2+44,root.clientHeight-h/2));card.style.left=pos.x+'px';card.style.top=pos.y+'px';}
  function apply(){const a=p.opacity/100;card.style.borderRadius=p.radius+'px';
    card.style.background=`linear-gradient(140deg,rgba(255,255,255,${a*.75}),rgba(255,255,255,${a*.28}) 55%,rgba(255,255,255,${a*.5}))`;
    card.style.backdropFilter=`blur(${p.blur}px) saturate(1.7) brightness(1.06)`;
    card.style.webkitBackdropFilter=card.style.backdropFilter;
    card.style.border=`1px solid rgba(255,255,255,${.25+p.highlight/160})`;
    card.style.boxShadow=`inset 0 1px 0 rgba(255,255,255,${p.highlight/100}),inset 0 -18px 30px rgba(255,255,255,${p.highlight/320}),inset 14px 0 28px rgba(255,255,255,${p.highlight/420}),0 24px 50px rgba(10,15,40,.35)`;
    shine.style.opacity=p.highlight/100;shine.style.borderRadius=p.radius+'px';
    card.querySelector('.ea-val').textContent=`blur ${p.blur}px · opacity ${p.opacity}% · radius ${p.radius}px · highlight ${p.highlight}%`;}
  requestAnimationFrame(()=>{pos={x:root.clientWidth/2,y:root.clientHeight*.54};place();apply();});
  eaDrag(ds,card,{start:()=>{start={...pos};card.style.cursor='grabbing';},
    move:(e,dx,dy)=>{pos.x=start.x+dx;pos.y=start.y+dy;place();
      shine.style.background=`linear-gradient(${125+dx*.15}deg,rgba(255,255,255,.95),rgba(255,255,255,.08) 38%,transparent 55%,rgba(255,255,255,.35))`;},
    end:()=>card.style.cursor='grab'});
  return{update(q){Object.assign(p,q||{});apply();},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 2. 粒子文字 */
'particle-text':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({count:900,size:2,repel:70},params||{});
  root.style.background='radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--acc,#4f6df5) 14%,transparent),transparent 65%)';
  const {cv,ctx:c}=eaCanvas(root,ds);let pts=[],mouse={x:-999,y:-999},text='MiniLab',mode='form';
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const inp=eaH('input','ea-inp','width:130px');inp.value=text;inp.maxLength=14;inp.placeholder='输入文字';bar.appendChild(inp);
  bar.appendChild(eaBtn('聚合',()=>{text=inp.value.trim()||'MiniLab';build(false);mode='form';}));
  bar.appendChild(eaBtn('爆炸',()=>{mode='boom';pts.forEach(q=>{const a=Math.random()*6.283,s=2+Math.random()*7;q.vx=Math.cos(a)*s;q.vy=Math.sin(a)*s-2;});}));
  bar.appendChild(eaBtn('重新组合',()=>{mode='form';}));
  function build(scatter){const w=cv._w,h=cv._h,off=document.createElement('canvas');off.width=w;off.height=h;const o=off.getContext('2d');
    let fs=Math.min(w/(Math.max(3,text.length)*.62),h*.42);o.font=`900 ${fs}px system-ui,"PingFang SC",sans-serif`;
    o.textAlign='center';o.textBaseline='middle';o.fillText(text,w/2,h*.56);
    const data=o.getImageData(0,0,w,h).data,pool=[];
    for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3)if(data[(y*w+x)*4+3]>120)pool.push([x,y]);
    const n=Math.min(p.count,pool.length||p.count),old=pts;pts=[];
    for(let i=0;i<n;i++){const t=pool.length?pool[Math.floor(i/n*pool.length)]:[w/2,h/2],prev=old[i];
      pts.push({x:scatter||!prev?Math.random()*w:prev.x,y:scatter||!prev?Math.random()*h:prev.y,
        tx:t[0]+(Math.random()-.5)*2,ty:t[1]+(Math.random()-.5)*2,vx:0,vy:0,
        hue:215+ (t[0]/w)*130});}}
  requestAnimationFrame(()=>build(true));
  eaOn(ds,cv,'pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;});
  eaOn(ds,cv,'pointerleave',()=>{mouse.x=-999;mouse.y=-999;});
  eaOn(ds,inp,'keydown',e=>{if(e.key==='Enter'){text=inp.value.trim()||'MiniLab';build(false);mode='form';}});
  eaLoop(ds,()=>{const w=cv._w,h=cv._h;c.clearRect(0,0,w,h);
    for(const q of pts){if(mode==='form'){q.vx+=(q.tx-q.x)*.045;q.vy+=(q.ty-q.y)*.045;q.vx*=.82;q.vy*=.82;}
      else{q.vy+=.12;q.vx*=.985;q.vy*=.985;if(q.y>h-4){q.y=h-4;q.vy*=-.55;}if(q.x<4||q.x>w-4)q.vx*=-.7;}
      const dx=q.x-mouse.x,dy=q.y-mouse.y,d2=dx*dx+dy*dy,R=p.repel;
      if(R>0&&d2<R*R&&d2>1){const d=Math.sqrt(d2),f=(R-d)/R*3.2;q.vx+=dx/d*f;q.vy+=dy/d*f;}
      q.x+=q.vx;q.y+=q.vy;c.beginPath();c.arc(q.x,q.y,p.size,0,6.283);
      c.fillStyle=`hsl(${q.hue} 90% 62%)`;c.fill();}});
  let rt=0;eaOn(ds,window,'resize',()=>{clearTimeout(rt);rt=setTimeout(()=>build(false),180);ds.push(()=>clearTimeout(rt));});
  return{update(q){const old=p.count;Object.assign(p,q||{});if(p.count!==old)build(false);},
    destroy(){eaKill(ds);el.innerHTML='';}};},

/* 3. 页面转场设计器 */
'transition-designer':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({duration:450,spring:55},params||{});
  const items=[['山间清晨','旅行 · 摄影',18],['城市夜跑','运动 · 健康',215],['手冲咖啡','生活 · 味觉',32],['极简桌面','效率 · 工具',150],['海岛假期','旅行 · 放松',190],['复古唱片','音乐 · 收藏',280]];
  let mode=0,open=false;
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  eaSeg(bar,['共享元素','遮罩展开','景深缩放','卡片展开'],0,i=>{mode=i;if(open)close(true);});
  const list=eaH('div','','position:absolute;inset:58px 12px 12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;overflow:auto;padding-bottom:6px');
  root.appendChild(list);const cards=[];
  items.forEach((it,i)=>{const card=eaH('button','','border:0;text-align:left;cursor:pointer;border-radius:18px;overflow:hidden;background:var(--card,#fff);color:var(--ink,#17202e);box-shadow:0 8px 24px rgba(20,30,60,.12);padding:0;min-height:132px');
    card.innerHTML=`<div style="height:78px;background:radial-gradient(circle at 78% 22%,hsla(${it[2]},95%,82%,.95) 0 16%,transparent 17%),linear-gradient(135deg,hsl(${it[2]} 85% 58%),hsl(${(it[2]+55)%360} 85% 45%))"></div>
      <div style="padding:10px 12px"><b style="font-size:15px">${it[0]}</b><div class="ea-sub">${it[1]}</div></div>`;
    card.onclick=e=>show(i,card,e);list.appendChild(card);cards.push(card);});
  const detail=eaH('div','','position:absolute;inset:0;z-index:20;display:none;background:var(--card,#fff);overflow:auto');
  root.appendChild(detail);
  function ease(){return `cubic-bezier(.22,${1+p.spring/90},.36,1)`;}
  function show(i,card,e){open=true;const it=items[i];
    detail.innerHTML=`<div style="height:210px;position:relative;background:radial-gradient(circle at 78% 22%,hsla(${it[2]},95%,82%,.95) 0 13%,transparent 14%),linear-gradient(135deg,hsl(${it[2]} 85% 58%),hsl(${(it[2]+55)%360} 85% 42%))">
      <button class="ea-btn ea-back" style="position:absolute;left:12px;top:12px">← 返回</button></div>
      <div style="padding:20px"><div style="font-size:26px;font-weight:850">${it[0]}</div><div class="ea-sub" style="margin:6px 0 14px">${it[1]} · 转场模式 ${['共享元素','遮罩展开','景深缩放','卡片展开'][mode]}</div>
      <p style="line-height:1.8;font-size:14px;margin:0">这是详情页。点击返回，页面会沿原路径还原到列表位置。时长与弹性由外部参数实时控制，当前 ${p.duration}ms / spring ${p.spring}。</p>
      <button class="ea-btn ea-on ea-act" style="margin-top:18px">收藏这篇</button></div>`;
    detail.style.display='block';detail.scrollTop=0;
    detail.querySelector('.ea-back').onclick=()=>close(false);
    detail.querySelector('.ea-act').onclick=ev=>{ev.target.textContent='已收藏 ✓';if(ctx&&ctx.toast)ctx.toast('已收藏：'+it[0]);};
    const rr=root.getBoundingClientRect(),cr=card.getBoundingClientRect(),d=p.duration;
    if(mode===0){const sx=cr.width/rr.width,sy=cr.height/rr.height;
      detail.animate([{transform:`translate(${cr.left-rr.left}px,${cr.top-rr.top}px) scale(${sx},${sy})`,transformOrigin:'0 0',borderRadius:'18px',opacity:.85},
        {transform:'none',borderRadius:'0px',opacity:1}],{duration:d,easing:ease()});}
    else if(mode===1){const x=e?e.clientX-rr.left:rr.width/2,y=e?e.clientY-rr.top:rr.height/2;
      detail.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(rr.width,rr.height)}px at ${x}px ${y}px)`}],{duration:d,easing:ease()});}
    else if(mode===2){list.animate([{transform:'scale(1)',filter:'blur(0)'},{transform:'scale(.9)',filter:'blur(5px)'}],{duration:d,fill:'forwards'});
      detail.animate([{transform:'scale(1.14)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:d,easing:ease()});}
    else{detail.animate([{transform:`translateY(${cr.top-rr.top}px) scaleY(${cr.height/rr.height})`,transformOrigin:'50% 0',opacity:.7},
        {transform:'none',opacity:1}],{duration:d,easing:ease()});}}
  function close(instant){if(!open)return;open=false;
    list.getAnimations().forEach(a=>a.cancel());
    if(instant){detail.style.display='none';return;}
    const a=detail.animate([{transform:'none',opacity:1},{transform:mode===2?'scale(1.1)':'translateY(26px) scale(.96)',opacity:0}],
      {duration:Math.max(160,p.duration*.65),easing:'ease-in'});
    a.onfinish=()=>{detail.style.display='none';};}
  return{update(q){Object.assign(p,q||{});},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 4. 流体背景 */
'fluid-bg':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({speed:5,decay:5,viscosity:5,hue:220},params||{});
  const {cv,ctx:c}=eaCanvas(root,ds);let blobs=[],dye=[],pointer=null,t=0;
  function seed(){blobs=Array.from({length:26},(_,i)=>({a:i/26*6.283,r:.18+Math.random()*.34,s:.4+Math.random()*.9,
    rad:55+Math.random()*95,hueOff:(Math.random()-.5)*130,vx:0,vy:0,x:0,y:0}));dye=[];}
  seed();
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  bar.appendChild(eaBtn('换一池',()=>{seed();c.clearRect(0,0,cv._w,cv._h);}));
  bar.appendChild(eaBtn('导出 PNG',()=>{const off=document.createElement('canvas');off.width=cv.width;off.height=cv.height;
    const o=off.getContext('2d');const g=o.createLinearGradient(0,0,off.width,off.height);
    g.addColorStop(0,`hsl(${p.hue} 70% 16%)`);g.addColorStop(1,`hsl(${(p.hue+70)%360} 75% 28%)`);
    o.fillStyle=g;o.fillRect(0,0,off.width,off.height);o.drawImage(cv,0,0);
    eaDownload('minilab-fluid.png',off.toDataURL('image/png'));if(ctx&&ctx.toast)ctx.toast('PNG 已导出');}));
  const hint=eaH('div','ea-sub','position:absolute;left:14px;bottom:12px;z-index:5;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.4)','手指 / 鼠标划过，搅动流体');
  root.appendChild(hint);
  function bg(){root.style.background=`linear-gradient(140deg,hsl(${p.hue} 70% 15%),hsl(${(p.hue+70)%360} 75% 27%))`;}
  bg();
  eaOn(ds,cv,'pointermove',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(pointer){const dx=x-pointer.x,dy=y-pointer.y;
      for(let i=0;i<3;i++)dye.push({x,y,vx:dx*.14+(Math.random()-.5)*2,vy:dy*.14+(Math.random()-.5)*2,life:1,rad:16+Math.random()*30,hueOff:(Math.random()-.5)*90});
      blobs.forEach(b=>{const d=Math.hypot(b.x-x,b.y-y);if(d<150){b.vx+=dx*.012*(1-d/150);b.vy+=dy*.012*(1-d/150);}});}
    pointer={x,y};});
  eaOn(ds,cv,'pointerleave',()=>pointer=null);
  eaLoop(ds,()=>{t+=.008*p.speed;const w=cv._w,h=cv._h,cx=w/2,cy=h/2;
    c.globalCompositeOperation='destination-out';c.fillStyle=`rgba(0,0,0,${.012+p.decay*.016})`;c.fillRect(0,0,w,h);
    c.globalCompositeOperation='lighter';
    const damp=.86+p.viscosity*.012;
    for(const b of blobs){b.a+=.0035*p.speed*b.s;
      const tx=cx+Math.cos(b.a)*w*b.r+Math.sin(t*1.7+b.hueOff)*26,ty=cy+Math.sin(b.a*1.23)*h*b.r*.72+Math.cos(t*1.3+b.hueOff)*20;
      b.vx+=(tx-b.x)*.012;b.vy+=(ty-b.y)*.012;b.vx*=damp;b.vy*=damp;b.x+=b.vx;b.y+=b.vy;
      const rad=b.rad*(1+Math.sin(t*2+b.hueOff)*.12),g=c.createRadialGradient(b.x,b.y,0,b.x,b.y,rad);
      g.addColorStop(0,`hsla(${(p.hue+b.hueOff+360)%360} 95% 64% / .34)`);g.addColorStop(1,'transparent');
      c.fillStyle=g;c.beginPath();c.arc(b.x,b.y,rad,0,6.283);c.fill();}
    dye=dye.filter(d=>d.life>0);
    for(const d of dye){d.x+=d.vx;d.y+=d.vy;d.vx*=damp;d.vy*=damp;d.life-=.008+p.decay*.004;d.rad+=.35;
      const g=c.createRadialGradient(d.x,d.y,0,d.x,d.y,d.rad);
      g.addColorStop(0,`hsla(${(p.hue+d.hueOff+360)%360} 98% 70% / ${.5*d.life})`);g.addColorStop(1,'transparent');
      c.fillStyle=g;c.beginPath();c.arc(d.x,d.y,d.rad,0,6.283);c.fill();}
    c.globalCompositeOperation='source-over';});
  return{update(q){Object.assign(p,q||{});bg();},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 5. 移动通知中心 */
'notify-center':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({interval:1600},params||{});
  root.style.background='linear-gradient(160deg,color-mix(in srgb,var(--acc,#4f6df5) 22%,transparent),color-mix(in srgb,var(--acc2,#9b5de5) 18%,transparent))';
  const phone=eaH('div','','position:absolute;left:50%;top:54px;bottom:12px;width:min(340px,92%);transform:translateX(-50%);border-radius:30px;padding:14px 10px;overflow:hidden;background:color-mix(in srgb,var(--card,#fff) 55%,transparent);backdrop-filter:blur(18px);border:1px solid var(--line,#d8dee9);box-shadow:0 20px 45px rgba(20,30,60,.18)');
  phone.innerHTML='<div style="text-align:center;padding:2px 0 10px"><div style="font-size:30px;font-weight:800" class="ea-clock"></div><div class="ea-sub">通知中心 · 左滑或点 × 关闭</div></div>';
  root.appendChild(phone);
  const stack=eaH('div','','display:flex;flex-direction:column;gap:8px;overflow-y:auto;max-height:calc(100% - 74px);padding-bottom:8px');
  phone.appendChild(stack);
  const pool=[['校易集','你收藏的教材降价了 ¥8','查看','忽略',215],['日历','明天 09:00 有产品评审会','加入','稍后',150],
    ['快递','包裹已到达南湖驿站 3 号柜','取件码','导航',32],['银行','工资到账 ¥3,000.00','明细','知道了',265],
    ['天气','今晚有雨，出门记得带伞','预报','关闭',195],['MiniLab','新组件「液态玻璃」已发布','打开','收藏',320]];
  let idx=0,timer=null,paused=false,count=0;
  const clock=phone.querySelector('.ea-clock');
  const tickClock=()=>{const d=new Date();clock.textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
  tickClock();const ct=setInterval(tickClock,20000);ds.push(()=>clearInterval(ct));
  function push(){const m=pool[idx++%pool.length];count++;
    const card=eaH('div','ea-panel','padding:11px 12px;animation:ea-in .38s cubic-bezier(.2,1.4,.4,1);touch-action:pan-y;cursor:pointer;flex:none');
    card.innerHTML=`<div style="display:flex;gap:10px;align-items:flex-start">
      <div style="width:38px;height:38px;flex:none;border-radius:11px;background:linear-gradient(135deg,hsl(${m[4]} 85% 58%),hsl(${(m[4]+50)%360} 85% 45%));color:#fff;display:grid;place-items:center;font-weight:800">${m[0][0]}</div>
      <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:13px">${m[0]}</b><span class="ea-sub">现在</span></div>
      <div style="font-size:13px;line-height:1.5;margin-top:2px">${m[1]}</div>
      <div class="ea-more" style="display:none;margin-top:9px;gap:7px">
        <button class="ea-btn ea-on ea-a1" style="min-height:40px;flex:1">${m[2]}</button>
        <button class="ea-btn ea-a2" style="min-height:40px;flex:1">${m[3]}</button></div></div>
      <button class="ea-x" aria-label="关闭" style="width:40px;height:40px;flex:none;border:0;border-radius:50%;background:transparent;color:var(--sub,#68758c);font-size:18px;cursor:pointer">×</button></div>`;
    stack.prepend(card);
    while(stack.children.length>5)stack.lastChild.remove();
    const more=card.querySelector('.ea-more');let open=false;
    const remove=dir=>{card.style.transition='all .3s';card.style.transform=`translateX(${dir||-110}%)`;card.style.opacity='0';
      setTimeout(()=>card.remove(),300);};
    card.onclick=e=>{if(e.target.closest('button'))return;open=!open;more.style.display=open?'flex':'none';};
    card.querySelector('.ea-x').onclick=()=>remove(-110);
    card.querySelector('.ea-a1').onclick=()=>{if(ctx&&ctx.toast)ctx.toast(m[0]+'：已执行「'+m[2]+'」');remove(110);};
    card.querySelector('.ea-a2').onclick=()=>{if(ctx&&ctx.toast)ctx.toast(m[0]+'：已'+m[3]);remove(-110);};
    let sx=0;eaDrag(ds,card,{start:e=>sx=e.clientX,
      move:(e,dx)=>{card.style.transform=`translateX(${dx}px)`;card.style.opacity=String(1-Math.abs(dx)/260);},
      end:(e,dx)=>{if(Math.abs(dx)>80)remove(dx>0?110:-110);else{card.style.transition='all .25s';card.style.transform='';card.style.opacity='1';
        setTimeout(()=>card.style.transition='',260);}}});}
  function schedule(){clearInterval(timer);if(!paused)timer=setInterval(push,p.interval);}
  ds.push(()=>clearInterval(timer));
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  bar.appendChild(eaBtn('立即推送',push));
  const pb=eaBtn('暂停队列',()=>{paused=!paused;pb.textContent=paused?'继续队列':'暂停队列';pb.classList.toggle('ea-on',paused);schedule();});
  bar.appendChild(pb);
  bar.appendChild(eaBtn('全部清除',()=>{stack.innerHTML='';if(ctx&&ctx.toast)ctx.toast('通知已清除');}));
  push();setTimeout(push,450);schedule();
  return{update(q){Object.assign(p,q||{});schedule();},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 6. 可拖动底部面板 */
'bottom-sheet':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({snap:1},params||{});
  root.style.background='linear-gradient(150deg,color-mix(in srgb,var(--acc,#4f6df5) 18%,transparent),transparent 55%),var(--card2,#eef1f7)';
  const behind=eaH('div','','position:absolute;inset:64px 16px auto;text-align:center');
  behind.innerHTML='<div style="font-size:21px;font-weight:800">地图 / 列表背景</div><div class="ea-sub" style="margin-top:5px">拖动下方把手，三档吸附；快速下甩可关闭</div>';
  root.appendChild(behind);
  const shade=eaH('div','','position:absolute;inset:0;background:rgba(8,12,24,.34);transition:opacity .3s');
  root.appendChild(shade);
  const snaps=[30,60,90];let cur=eaClamp(p.snap|0,0,2),closed=false;
  const sheet=eaH('div','','position:absolute;left:0;right:0;bottom:0;z-index:10;background:var(--card,#fff);border-radius:24px 24px 0 0;box-shadow:0 -14px 40px rgba(10,16,36,.25);display:flex;flex-direction:column;overflow:hidden;transition:height .42s cubic-bezier(.2,1.25,.35,1)');
  const handle=eaH('div','','flex:none;height:46px;display:grid;place-items:center;cursor:grab;touch-action:none',
    '<div style="width:46px;height:6px;border-radius:99px;background:var(--line,#cfd7e4)"></div>');
  sheet.appendChild(handle);
  const head=eaH('div','','flex:none;padding:0 18px 10px;display:flex;align-items:center;gap:10px');
  head.innerHTML='<div style="flex:1"><b style="font-size:17px">附近好店</b><div class="ea-sub ea-state"></div></div>';
  const closeBtn=eaBtn('关闭',()=>closeSheet());head.appendChild(closeBtn);sheet.appendChild(head);
  const body=eaH('div','','flex:1;overflow-y:auto;padding:2px 14px 18px;-webkit-overflow-scrolling:touch');
  body.innerHTML=Array.from({length:14},(_,i)=>`<div style="display:flex;gap:12px;align-items:center;padding:11px 4px;border-bottom:1px solid var(--line,#e3e8f0)">
    <div style="width:52px;height:52px;flex:none;border-radius:15px;background:linear-gradient(135deg,hsl(${i*37%360} 82% 60%),hsl(${(i*37+55)%360} 82% 45%))"></div>
    <div style="flex:1"><b style="font-size:14px">店铺 ${i+1} · ${['面馆','咖啡','书店','花房','烘焙'][i%5]}</b>
    <div class="ea-sub">评分 ${(4.2+(i%8)/10).toFixed(1)} · 距离 ${200+i*130}m · 人均 ¥${28+i*4}</div></div>
    <button class="ea-btn ea-go" data-i="${i}">导航</button></div>`).join('');
  sheet.appendChild(body);root.appendChild(sheet);
  body.querySelectorAll('.ea-go').forEach(b=>b.onclick=()=>{if(ctx&&ctx.toast)ctx.toast('开始导航到店铺 '+(+b.dataset.i+1));});
  const reopen=eaBtn('打开面板',()=>{closed=false;setSnap(cur);reopen.style.display='none';});
  reopen.style.cssText+=';position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:12;display:none';
  root.appendChild(reopen);
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const seg=eaSeg(bar,['30%','60%','90%'],cur,i=>{closed=false;reopen.style.display='none';setSnap(i);});
  function setSnap(i,animate=true){cur=eaClamp(i,0,2);closed=false;
    sheet.style.transition=animate?'height .42s cubic-bezier(.2,1.25,.35,1)':'none';
    sheet.style.height=snaps[cur]+'%';shade.style.opacity=String(.35+cur*.3);
    sheet.querySelector('.ea-state').textContent='当前档位 '+snaps[cur]+'% · 内容可滚动';
    seg.forEach((b,j)=>b.classList.toggle('ea-on',j===cur));}
  function closeSheet(){closed=true;sheet.style.transition='height .34s ease-in';sheet.style.height='0%';
    shade.style.opacity='0';reopen.style.display='block';}
  shade.onclick=()=>{if(cur>0)setSnap(cur-1);else closeSheet();};
  let startH=0;
  eaDrag(ds,handle,{start:()=>{startH=sheet.offsetHeight;sheet.style.transition='none';handle.style.cursor='grabbing';},
    move:(e,dx,dy)=>{const h=eaClamp(startH-dy,0,root.clientHeight*.94);sheet.style.height=h+'px';
      shade.style.opacity=String(eaClamp(h/root.clientHeight,0,.95));},
    end:(e,dx,dy,vx,vy)=>{handle.style.cursor='grab';const pct=sheet.offsetHeight/root.clientHeight*100;
      if(vy>13||pct<16){closeSheet();return;}
      if(vy<-13){setSnap(Math.min(2,cur+1));return;}
      let best=0;snaps.forEach((s,i)=>{if(Math.abs(s-pct)<Math.abs(snaps[best]-pct))best=i;});setSnap(best);}});
  requestAnimationFrame(()=>setSnap(cur,false));
  return{update(q){Object.assign(p,q||{});if(q&&q.snap!=null){reopen.style.display='none';setSnap(p.snap|0);}},
    destroy(){eaKill(ds);el.innerHTML='';}};},

/* 7. 商品瀑布流 */
'waterfall':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({columns:2},params||{});
  const cats=['全部','数码','家居','服饰','运动'];
  const names={数码:['降噪耳机','机械键盘','智能手表','蓝牙音箱'],家居:['香薰蜡烛','陶瓷花瓶','台灯','收纳盒'],
    服饰:['针织开衫','帆布包','棒球帽','卫衣'],运动:['瑜伽垫','跑鞋','水壶','哑铃']};
  let cat='全部',shown=0,loading=false,favs=new Set();
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  eaSeg(bar,cats,0,i=>{cat=cats[i];shown=0;grid.innerHTML='';load(10);scroller.scrollTop=0;});
  const scroller=eaH('div','','position:absolute;inset:58px 0 0;overflow-y:auto;padding:2px 12px 16px;-webkit-overflow-scrolling:touch');
  root.appendChild(scroller);
  const grid=eaH('div','','display:grid;gap:10px;align-items:start');scroller.appendChild(grid);
  const foot=eaH('div','ea-sub','text-align:center;padding:14px');scroller.appendChild(foot);
  function cols(){grid.style.gridTemplateColumns=`repeat(${eaClamp(p.columns|0,2,3)},1fr)`;}
  cols();
  function makeItem(n){const cs=cats.slice(1),c=cat==='全部'?cs[n%4]:cat;
    const name=names[c][n%4]+' '+(Math.floor(n/4)+1)+' 代',hue=(n*47+20)%360;
    const hgt=110+(n*53)%110,price=39+(n*37)%460;
    const card=eaH('div','ea-panel','overflow:hidden;animation:ea-in .35s both;cursor:pointer');
    card.innerHTML=`<div style="height:${hgt}px;position:relative;background:
        repeating-linear-gradient(${n%3*45}deg,hsla(${hue},90%,88%,.55) 0 10px,transparent 10px 22px),
        radial-gradient(circle at ${25+n%50}% 30%,hsla(${(hue+70)%360},95%,80%,.95) 0 18%,transparent 19%),
        linear-gradient(145deg,hsl(${hue} 82% 62%),hsl(${(hue+55)%360} 82% 44%))">
        <span style="position:absolute;left:9px;top:9px;background:rgba(255,255,255,.88);color:#223;border-radius:99px;padding:3px 9px;font-size:11px;font-weight:700">${c}</span></div>
      <div style="padding:10px 11px 12px"><b style="font-size:13.5px;line-height:1.4">${name}</b>
      <div class="ea-sub" style="margin:3px 0 7px">已售 ${120+n*17} · 好评 ${94+n%6}%</div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <b style="color:var(--acc,#4f6df5);font-size:16px">¥${price}</b>
        <button class="ea-heart" aria-label="收藏" style="width:42px;height:42px;border:0;border-radius:50%;background:var(--card2,#eef1f7);cursor:pointer;display:grid;place-items:center">
        <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-10-9C.4 8.9 2.3 5 5.8 5c2 0 3.4 1.1 4.2 2.4h4C14.8 6.1 16.2 5 18.2 5c3.5 0 5.4 3.9 3.8 7-2.5 4.3-10 9-10 9z" transform="scale(.92) translate(1,0)" fill="${favs.has(n)?'#f43f5e':'none'}" stroke="#f43f5e" stroke-width="1.8"/></svg></button>
      </div></div>`;
    const heart=card.querySelector('.ea-heart');
    heart.onclick=e=>{e.stopPropagation();const on=!favs.has(n);on?favs.add(n):favs.delete(n);
      heart.querySelector('path').setAttribute('fill',on?'#f43f5e':'none');
      heart.style.animation='none';void heart.offsetWidth;heart.style.animation='ea-pop .45s';
      if(ctx&&ctx.toast)ctx.toast(on?'已收藏 '+name:'已取消收藏');};
    card.onclick=()=>openDetail(name,c,hue,price,hgt);
    return card;}
  function load(n){if(loading)return;loading=true;foot.textContent='加载中…';
    setTimeout(()=>{const frag=document.createDocumentFragment();
      for(let i=0;i<n;i++)frag.appendChild(makeItem(shown+i));
      shown+=n;grid.appendChild(frag);loading=false;
      foot.textContent=shown>=60?'— 到底了，共 '+shown+' 件 —':'继续下滑加载更多（已加载 '+shown+' 件）';},260);}
  eaOn(ds,scroller,'scroll',()=>{if(scroller.scrollTop+scroller.clientHeight>scroller.scrollHeight-220&&shown<60)load(8);});
  const detail=eaH('div','','position:absolute;inset:0;z-index:20;display:none;background:var(--card,#fff);overflow:auto');
  root.appendChild(detail);let savedScroll=0;
  function openDetail(name,c,hue,price,hgt){savedScroll=scroller.scrollTop;
    detail.innerHTML=`<div style="height:250px;position:relative;background:radial-gradient(circle at 70% 28%,hsla(${(hue+70)%360},95%,82%,.95) 0 16%,transparent 17%),linear-gradient(145deg,hsl(${hue} 82% 62%),hsl(${(hue+55)%360} 82% 42%))">
      <button class="ea-btn ea-back" style="position:absolute;left:12px;top:12px">← 返回列表</button></div>
      <div style="padding:18px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px">
      <b style="font-size:21px">${name}</b><b style="color:var(--acc,#4f6df5);font-size:22px">¥${price}</b></div>
      <div class="ea-sub" style="margin:6px 0 12px">${c} · 校园自提 · 7 天无理由</div>
      <p style="line-height:1.8;font-size:14px;margin:0">成色九成新，功能完好。返回后列表会恢复到刚才的滚动位置，不会跳回顶部。</p>
      <button class="ea-btn ea-on ea-buy" style="width:100%;margin-top:18px;min-height:48px">立即购买</button></div>`;
    detail.style.display='block';detail.scrollTop=0;
    detail.animate([{transform:'translateY(34px)',opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,1.2,.35,1)'});
    detail.querySelector('.ea-back').onclick=()=>{detail.style.display='none';scroller.scrollTop=savedScroll;};
    detail.querySelector('.ea-buy').onclick=e=>{e.target.textContent='已加入订单 ✓';if(ctx&&ctx.toast)ctx.toast('演示订单已创建：'+name);};}
  load(10);
  return{update(q){Object.assign(p,q||{});cols();},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 8. 高级数据表格 */
'data-table':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({pageSize:8},params||{});
  const first=['林小满','陈一舟','王思远','李清禾','赵子昂','周晚晴','吴嘉树','郑听澜','孙亦航','何雨桐'];
  const prod=['教材','耳机','台灯','键盘','水杯','背包','手表','球鞋'];
  let rows=Array.from({length:36},(_,i)=>({id:i+1,name:first[i%10],product:prod[i%8],
    price:29+(i*47)%520,qty:1+i%9,status:['已完成','待发货','已取消'][i%3]}));
  let query='',sortKey='id',sortDir=1,page=0;
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const inp=eaH('input','ea-inp','flex:1;min-width:120px');inp.placeholder='筛选姓名 / 商品 / 状态…';bar.appendChild(inp);
  bar.appendChild(eaBtn('导出 CSV',exportCsv));
  bar.appendChild(eaBtn('新增行',()=>{rows.unshift({id:Math.max(...rows.map(r=>r.id))+1,name:'新同学',product:'教材',price:50,qty:1,status:'待发货'});page=0;render();}));
  const wrap=eaH('div','ea-panel','position:absolute;left:10px;right:10px;top:58px;bottom:56px;overflow:auto');
  root.appendChild(wrap);
  const foot=eaH('div','','position:absolute;left:10px;right:10px;bottom:8px;display:flex;align-items:center;gap:8px');
  root.appendChild(foot);
  const cols=[['id','编号',64],['name','姓名',110],['product','商品',110],['price','单价 ¥',92],['qty','数量',72],['status','状态',104]];
  const widths=cols.map(c=>c[2]);
  function filtered(){const q=query.trim().toLowerCase();
    let list=rows.filter(r=>!q||Object.values(r).join(' ').toLowerCase().includes(q));
    return list.sort((a,b)=>{const x=a[sortKey],y=b[sortKey];
      return (typeof x==='number'?x-y:String(x).localeCompare(String(y),'zh'))*sortDir;});}
  function render(){const list=filtered(),size=eaClamp(p.pageSize|0,5,15);
    const pages=Math.max(1,Math.ceil(list.length/size));page=eaClamp(page,0,pages-1);
    const slice=list.slice(page*size,page*size+size);
    const table=eaH('table','','border-collapse:collapse;width:100%;font-size:13px;min-width:520px');
    const thead=eaH('thead');const tr=eaH('tr');
    cols.forEach((c,ci)=>{const th=eaH('th','','position:relative;text-align:left;padding:0;background:var(--card2,#eef1f7);border-bottom:1px solid var(--line,#d8dee9);width:'+widths[ci]+'px');
      const btn=eaH('button','','width:100%;min-height:42px;border:0;background:transparent;color:var(--ink,#17202e);font-weight:750;text-align:left;padding:0 10px;cursor:pointer',
        c[1]+(sortKey===c[0]?(sortDir>0?' ↑':' ↓'):''));
      btn.title='点击排序';btn.onclick=()=>{if(sortKey===c[0])sortDir*=-1;else{sortKey=c[0];sortDir=1;}render();};
      th.appendChild(btn);
      const grip=eaH('div','','position:absolute;right:-6px;top:0;width:14px;height:100%;cursor:col-resize;touch-action:none;z-index:2');
      let startW=0;eaDrag(ds,grip,{start:()=>startW=widths[ci],
        move:(e,dx)=>{widths[ci]=eaClamp(startW+dx,52,240);th.style.width=widths[ci]+'px';},
        end:()=>render()});
      th.appendChild(grip);tr.appendChild(th);});
    thead.appendChild(tr);table.appendChild(thead);
    const tbody=eaH('tbody');
    slice.forEach(r=>{const row=eaH('tr','','border-bottom:1px solid var(--line,#e3e8f0)');
      cols.forEach(c=>{const td=eaH('td','','padding:0 10px;height:42px;white-space:nowrap');
        if(c[0]==='id'){td.textContent=r.id;td.style.color='var(--sub,#68758c)';}
        else if(c[0]==='status'){const sel=eaH('select','ea-sel','min-height:34px;border-radius:99px;font-size:12px');
          ['已完成','待发货','已取消'].forEach(s=>{const o=eaH('option','','',s);o.value=s;sel.appendChild(o);});
          sel.value=r.status;sel.onchange=()=>{r.status=sel.value;if(ctx&&ctx.toast)ctx.toast('订单 '+r.id+' 状态 → '+r.status);};
          td.appendChild(sel);}
        else{td.contentEditable='true';td.spellcheck=false;td.textContent=r[c[0]];td.title='点击可编辑';
          td.onblur=()=>{let v=td.textContent.trim();
            if(c[0]==='price'||c[0]==='qty'){v=Math.max(0,Number(v)||0);td.textContent=v;}
            r[c[0]]=v;};td.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();td.blur();}};}
        row.appendChild(td);});
      tbody.appendChild(row);});
    if(!slice.length){const row=eaH('tr');const td=eaH('td','','padding:26px;text-align:center;color:var(--sub,#68758c)','没有匹配的数据');td.colSpan=6;row.appendChild(td);tbody.appendChild(row);}
    table.appendChild(tbody);wrap.innerHTML='';wrap.appendChild(table);
    foot.innerHTML='';
    const prev=eaBtn('← 上一页',()=>{page--;render();});prev.disabled=page<=0;prev.style.opacity=prev.disabled?.45:1;
    const next=eaBtn('下一页 →',()=>{page++;render();});next.disabled=page>=pages-1;next.style.opacity=next.disabled?.45:1;
    foot.append(prev,eaH('div','ea-sub','flex:1;text-align:center',`第 ${page+1} / ${pages} 页 · 共 ${list.length} 条 · 点表头排序，拖列边调宽，单元格可编辑`),next);}
  function exportCsv(){const head=cols.map(c=>c[1]).join(',');
    const body=filtered().map(r=>cols.map(c=>'"'+String(r[c[0]]).replace(/"/g,'""')+'"').join(',')).join('\n');
    const blob=new Blob(['\ufeff'+head+'\n'+body],{type:'text/csv;charset=utf-8'});
    eaDownload('minilab-table.csv',URL.createObjectURL(blob));
    if(ctx&&ctx.toast)ctx.toast('CSV 已导出（当前筛选结果）');}
  eaOn(ds,inp,'input',()=>{query=inp.value;page=0;render();});
  render();
  return{update(q){Object.assign(p,q||{});render();},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 9. 3D 商品拆解（耳机） */
'product-3d':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({explode:35,rotate:24},params||{});
  root.style.background='radial-gradient(circle at 50% 62%,color-mix(in srgb,var(--acc,#4f6df5) 16%,transparent),transparent 62%)';
  let rotX=-8,zoom=1,labels=true,color=['#2b3245','#59637a','#141922'];
  const stage=eaH('div','','position:absolute;inset:52px 0 64px;perspective:900px;display:grid;place-items:center;cursor:grab;touch-action:none');
  root.appendChild(stage);
  const model=eaH('div','','position:relative;width:300px;height:270px;transform-style:preserve-3d');
  stage.appendChild(model);
  function part(css,html){const d=eaH('div','',css+'position:absolute;transform-style:preserve-3d;transition:background .3s',html||'');model.appendChild(d);return d;}
  const band=part('left:45px;top:8px;width:210px;height:210px;border:26px solid #2b3245;border-bottom-color:transparent;border-radius:50%;box-sizing:border-box;');
  const bandPad=part('left:66px;top:26px;width:168px;height:168px;border:13px solid #59637a;border-bottom-color:transparent;border-radius:50%;box-sizing:border-box;');
  function cup(side){const x=side<0?18:222;
    const shell=part(`left:${x}px;top:150px;width:60px;height:104px;border-radius:30px;background:linear-gradient(145deg,#59637a,#141922);box-shadow:inset 0 2px 8px rgba(255,255,255,.35),0 18px 28px rgba(10,16,36,.3)`);
    const cushion=part(`left:${x+(side<0?38:-14)}px;top:162px;width:36px;height:80px;border-radius:20px;background:radial-gradient(ellipse at center,#0d1119 0 42%,#39415a 44% 72%,#202839 100%)`);
    const driver=part(`left:${x+14}px;top:178px;width:32px;height:56px;border-radius:50%;background:radial-gradient(circle,#d7deee 0 18%,#7d8aa8 20% 42%,#2b3245 44%);opacity:.95`);
    const yoke=part(`left:${x+24}px;top:112px;width:12px;height:52px;border-radius:8px;background:linear-gradient(#9aa7c2,#4a546e)`);
    return{shell,cushion,driver,yoke,side};}
  const L=cup(-1),R=cup(1);
  const mic=part('left:238px;top:246px;width:74px;height:10px;border-radius:99px;background:#39415a;transform-origin:left center');
  const micTip=part('left:304px;top:240px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#aebbd6,#2b3245)');
  const chip=part('left:126px;top:196px;width:48px;height:48px;border-radius:10px;background:linear-gradient(145deg,#14532d,#052e16);box-shadow:inset 0 0 0 2px rgba(134,239,172,.5)',
    '<div style="color:#86efac;font-size:10px;font-weight:800;text-align:center;line-height:48px">ANC</div>');
  const battery=part('left:112px;top:252px;width:76px;height:26px;border-radius:8px;background:linear-gradient(90deg,#f59e0b,#f97316)',
    '<div style="color:#fff;font-size:10px;font-weight:800;text-align:center;line-height:26px">60h 电池</div>');
  const labelDefs=[[band,'头梁',50,-6],[L.shell,'左耳罩',-64,150],[R.shell,'右耳罩',300,150],[chip,'降噪芯片',112,150],[battery,'电池',112,286],[micTip,'麦克风',300,214]];
  const labelEls=labelDefs.map(([_,t,x,y])=>{const d=eaH('div','','position:absolute;left:'+x+'px;top:'+y+'px;z-index:5;background:var(--card,#fff);border:1px solid var(--line,#d8dee9);color:var(--ink,#17202e);border-radius:99px;padding:4px 10px;font-size:11px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;white-space:nowrap',t);
    model.appendChild(d);return d;});
  function apply(){const e=p.explode/100;
    model.style.transform=`scale(${zoom}) rotateX(${rotX}deg) rotateY(${p.rotate}deg)`;
    band.style.transform=`translateY(${-64*e}px) translateZ(${30*e}px)`;
    bandPad.style.transform=`translateY(${-34*e}px) translateZ(${12*e}px)`;
    [L,R].forEach(c=>{c.shell.style.transform=`translateX(${c.side*74*e}px) translateZ(${44*e}px)`;
      c.cushion.style.transform=`translateX(${c.side*30*e}px) translateZ(${86*e}px)`;
      c.driver.style.transform=`translateX(${c.side*118*e}px) translateZ(${20*e}px)`;
      c.yoke.style.transform=`translateX(${c.side*48*e}px) translateY(${-26*e}px)`;});
    mic.style.transform=`rotate(18deg) translateX(${52*e}px) translateY(${30*e}px)`;
    micTip.style.transform=`translateX(${86*e}px) translateY(${44*e}px)`;
    chip.style.transform=`translateZ(${130*e}px) translateY(${8*e}px)`;
    battery.style.transform=`translateY(${46*e}px) translateZ(${70*e}px)`;
    labelEls.forEach(d=>d.style.display=labels?'block':'none');
    band.style.borderColor=color[0]+' '+color[0]+' transparent '+color[0];
    bandPad.style.borderColor=color[1]+' '+color[1]+' transparent '+color[1];
    [L,R].forEach(c=>c.shell.style.background=`linear-gradient(145deg,${color[1]},${color[2]})`);
    exVal.textContent='分离 '+Math.round(p.explode)+'%';}
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const mats=[['曜石黑',['#2b3245','#59637a','#141922']],['珍珠白',['#dfe5f0','#ffffff','#aebbd6']],['深海蓝',['#1d4ed8','#60a5fa','#172554']],['落日橙',['#ea580c','#fdba74','#7c2d12']]];
  eaSeg(bar,mats.map(m=>m[0]),0,i=>{color=mats[i][1];apply();});
  const lb=eaBtn('标注开',()=>{labels=!labels;lb.textContent=labels?'标注开':'标注关';lb.classList.toggle('ea-on',labels);apply();},true);
  bar.appendChild(lb);
  const ctl=eaH('div','ea-panel','position:absolute;left:12px;right:12px;bottom:10px;z-index:20;display:flex;align-items:center;gap:8px;padding:2px 12px');
  const exVal=eaH('span','ea-sub','flex:none;font-weight:700');
  const ex=eaH('input','ea-range','flex:1');ex.type='range';ex.min=0;ex.max=100;ex.value=p.explode;
  const zm=eaH('input','ea-range','width:92px;flex:none');zm.type='range';zm.min=60;zm.max=140;zm.value=100;
  ctl.append(eaH('span','ea-sub','flex:none','分离'),ex,exVal,eaH('span','ea-sub','flex:none','缩放'),zm);
  root.appendChild(ctl);
  eaOn(ds,ex,'input',()=>{p.explode=+ex.value;apply();});
  eaOn(ds,zm,'input',()=>{zoom=+zm.value/100;apply();});
  let startRot=0,startX=0;
  eaDrag(ds,stage,{start:()=>{startRot=p.rotate;startX=rotX;stage.style.cursor='grabbing';},
    move:(e,dx,dy)=>{p.rotate=(startRot+dx*.55)%360;rotX=eaClamp(startX-dy*.3,-42,32);apply();},
    end:()=>stage.style.cursor='grab'});
  apply();
  return{update(q){Object.assign(p,q||{});ex.value=p.explode;apply();},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 10. 交互式太阳系 */
'solar-system':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({speed:1,zoom:100},params||{});
  root.style.background='radial-gradient(circle at 50% 50%,#16213d,#050914 72%)';
  const {cv,ctx:c}=eaCanvas(root,ds);
  const planets=[['水星',.24,3.2,'#b8a89a','离太阳最近，昼夜温差极大'],['金星',.34,5.4,'#e8c47a','最热的行星，浓厚二氧化碳大气'],
    ['地球',.44,5.8,'#4da3ff','目前已知唯一有生命的行星'],['火星',.54,4.6,'#e06a3b','红色星球，有太阳系最大火山'],
    ['木星',.68,13,'#d8a56a','体积最大的气态巨行星'],['土星',.8,11,'#e3cf9e','以宽阔明亮的光环闻名'],
    ['天王星',.9,8,'#8fd8dd','自转轴几乎躺在轨道面上'],['海王星',1,7.6,'#5b7fff','风速最快的深蓝行星']];
  const stars=Array.from({length:150},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.4+.3,a:.3+Math.random()*.7}));
  let t=Math.random()*20,paused=false,showOrbit=true,sel=2,positions=[];
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const pb=eaBtn('暂停',()=>{paused=!paused;pb.textContent=paused?'继续':'暂停';pb.classList.toggle('ea-on',paused);});
  bar.appendChild(pb);
  const ob=eaBtn('轨道开',()=>{showOrbit=!showOrbit;ob.textContent=showOrbit?'轨道开':'轨道关';ob.classList.toggle('ea-on',showOrbit);},true);
  bar.appendChild(ob);
  const selEl=eaH('select','ea-sel');planets.forEach((pl,i)=>{const o=eaH('option','','',pl[0]);o.value=i;selEl.appendChild(o);});
  selEl.value=sel;selEl.onchange=()=>{sel=+selEl.value;showInfo();};bar.appendChild(selEl);
  const info=eaH('div','','position:absolute;left:12px;bottom:12px;z-index:20;max-width:min(300px,78%);background:rgba(10,16,34,.78);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:16px;padding:12px 14px');
  root.appendChild(info);
  function showInfo(){const pl=planets[sel];
    info.innerHTML=`<b style="font-size:17px"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${pl[3]};margin-right:7px"></span>${pl[0]}</b>
      <div style="font-size:12.5px;line-height:1.6;opacity:.88;margin-top:4px">${pl[4]}<br>轨道半径相对值 ${pl[1]} · 点任意行星切换</div>`;}
  showInfo();
  eaOn(ds,cv,'pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    let best=-1,bd=1e9;positions.forEach((pos,i)=>{const d=Math.hypot(pos[0]-x,pos[1]-y);if(d<bd){bd=d;best=i;}});
    if(best>=0&&bd<44){sel=best;selEl.value=sel;showInfo();if(ctx&&ctx.toast)ctx.toast('已选中 '+planets[sel][0]);}});
  eaOn(ds,cv,'wheel',e=>{e.preventDefault();p.zoom=eaClamp(p.zoom+(e.deltaY<0?8:-8),50,150);},{passive:false});
  eaLoop(ds,()=>{if(!paused)t+=.006*p.speed;
    const w=cv._w,h=cv._h,cx=w/2,cy=(h+34)/2,maxR=Math.min(w,h)*.44*(p.zoom/100);
    c.clearRect(0,0,w,h);
    stars.forEach(s=>{c.globalAlpha=s.a;c.fillStyle='#fff';c.beginPath();c.arc(s.x*w,s.y*h,s.r,0,6.283);c.fill();});
    c.globalAlpha=1;
    const sunG=c.createRadialGradient(cx,cy,0,cx,cy,54);
    sunG.addColorStop(0,'rgba(255,220,120,.95)');sunG.addColorStop(.35,'rgba(255,160,60,.55)');sunG.addColorStop(1,'transparent');
    c.fillStyle=sunG;c.beginPath();c.arc(cx,cy,54,0,6.283);c.fill();
    c.fillStyle='#ffd166';c.beginPath();c.arc(cx,cy,17,0,6.283);c.fill();
    c.fillStyle='rgba(255,255,255,.85)';c.font='11px system-ui';c.textAlign='center';c.fillText('太阳',cx,cy+32);
    positions=planets.map((pl,i)=>{const R=34+pl[1]*maxR,a=t*(1.5/(0.35+pl[1]))+i*1.7;
      const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R*.92;
      if(showOrbit){c.strokeStyle=i===sel?'rgba(140,180,255,.75)':'rgba(255,255,255,.16)';
        c.lineWidth=i===sel?1.6:1;c.beginPath();c.ellipse(cx,cy,R,R*.92,0,0,6.283);c.stroke();}
      if(i===5){c.strokeStyle='rgba(227,207,158,.8)';c.lineWidth=3;c.beginPath();
        c.ellipse(x,y,pl[2]*1.9,pl[2]*.62,-.35,0,6.283);c.stroke();}
      const g=c.createRadialGradient(x-pl[2]*.35,y-pl[2]*.35,1,x,y,pl[2]);
      g.addColorStop(0,'#ffffff');g.addColorStop(.35,pl[3]);g.addColorStop(1,'rgba(0,0,0,.45)');
      c.fillStyle=g;c.beginPath();c.arc(x,y,pl[2],0,6.283);c.fill();
      if(i===sel){c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.arc(x,y,pl[2]+7,0,6.283);c.stroke();}
      c.fillStyle='rgba(255,255,255,.88)';c.font='11px system-ui';c.fillText(pl[0],x,y-pl[2]-8);
      return[x,y];});});
  return{update(q){Object.assign(p,q||{});},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 11. 虚拟展厅 */
'gallery-3d':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({fov:62},params||{});
  root.style.background='linear-gradient(#1a2030,#0c101c)';
  const works=[['星夜习作',225],['山水之间',150],['城市切片',18],['静物与光',42],['海的呼吸',195],['几何游戏',285],['人像研究',335],['森林回声',120]];
  let cam=0,yaw=0,targetCam=0,targetYaw=0;
  const view=eaH('div','','position:absolute;inset:0;overflow:hidden');
  root.appendChild(view);
  const scene=eaH('div','','position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d');
  view.appendChild(scene);
  function plane(css){const d=eaH('div','',css+'position:absolute;transform-style:preserve-3d');scene.appendChild(d);return d;}
  plane('left:-340px;top:-190px;width:680px;height:380px;background:linear-gradient(#232c42,#141a2a);transform:translateZ(-1500px)');
  plane('left:-340px;top:150px;width:680px;height:1500px;background:repeating-linear-gradient(0deg,#3a2f28 0 54px,#2c231e 54px 58px),linear-gradient(90deg,#241c17,#4a3a2f,#241c17);transform:rotateX(-90deg);transform-origin:top center');
  plane('left:-340px;top:-190px;width:680px;height:1500px;background:linear-gradient(90deg,#111827,#26314a,#111827);transform:rotateX(-90deg);transform-origin:top center');
  plane('left:-340px;top:-190px;width:1500px;height:340px;background:repeating-linear-gradient(90deg,#1f293e 0 118px,#182136 118px 122px);transform:rotateY(90deg);transform-origin:left center');
  plane('left:340px;top:-190px;width:1500px;height:340px;background:repeating-linear-gradient(90deg,#1f293e 0 118px,#182136 118px 122px);transform:rotateY(90deg);transform-origin:left center');
  const frames=works.map((wk,i)=>{const side=i%2?1:-1,z=-260-Math.floor(i/2)*330;
    const f=eaH('button','','position:absolute;width:170px;height:128px;padding:9px;border:6px solid #c8a35f;border-radius:4px;cursor:pointer;box-shadow:0 0 34px rgba(255,214,140,.28);background:#101625;color:#fff');
    f.style.left=(side*338-85)+'px';f.style.top='-108px';
    f.style.transform=`translateZ(${z}px) rotateY(${side*-90}deg)`;
    f.innerHTML=`<div style="height:82px;background:radial-gradient(circle at 72% 24%,hsla(${wk[1]},95%,82%,.95) 0 15%,transparent 16%),linear-gradient(140deg,hsl(${wk[1]} 82% 58%),hsl(${(wk[1]+60)%360} 82% 38%))"></div>
      <div style="font-size:12px;font-weight:750;padding-top:6px">${wk[0]}</div>`;
    f.onclick=()=>openWork(i);scene.appendChild(f);return f;});
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  bar.appendChild(eaBtn('← 左看',()=>targetYaw=eaClamp(targetYaw+24,-52,52)));
  bar.appendChild(eaBtn('前进 ↑',()=>targetCam=eaClamp(targetCam+330,0,990)));
  bar.appendChild(eaBtn('后退 ↓',()=>targetCam=eaClamp(targetCam-330,0,990)));
  bar.appendChild(eaBtn('右看 →',()=>targetYaw=eaClamp(targetYaw-24,-52,52)));
  const pos=eaH('div','','position:absolute;right:12px;bottom:12px;z-index:20;background:rgba(8,12,24,.72);color:#fff;border-radius:99px;padding:8px 13px;font-size:12px;font-weight:700');
  root.appendChild(pos);
  const modal=eaH('div','','position:absolute;inset:0;z-index:40;display:none;place-items:center;background:rgba(5,8,16,.72);backdrop-filter:blur(8px);padding:18px');
  root.appendChild(modal);
  function openWork(i){const wk=works[i];modal.style.display='grid';
    modal.innerHTML=`<div style="width:min(430px,94%);background:#121a2c;color:#fff;border:7px solid #c8a35f;border-radius:8px;padding:12px;animation:ea-in .35s">
      <div style="height:230px;background:radial-gradient(circle at 72% 24%,hsla(${wk[1]},95%,82%,.95) 0 13%,transparent 14%),linear-gradient(140deg,hsl(${wk[1]} 82% 58%),hsl(${(wk[1]+60)%360} 82% 36%))"></div>
      <div style="display:flex;align-items:center;gap:10px;padding-top:12px"><div style="flex:1"><b style="font-size:18px">${wk[0]}</b>
      <div style="font-size:12px;opacity:.75;margin-top:3px">MiniLab 虚拟展厅 · 第 ${i+1} 件展品</div></div>
      <button class="ea-btn ea-close">关闭</button></div></div>`;
    modal.querySelector('.ea-close').onclick=()=>modal.style.display='none';}
  modal.onclick=e=>{if(e.target===modal)modal.style.display='none';};
  let startYaw=0;eaDrag(ds,view,{filter:e=>!e.target.closest('button'),
    start:()=>startYaw=targetYaw,
    move:(e,dx)=>{targetYaw=eaClamp(startYaw+dx*.16,-52,52);}});
  eaOn(ds,root,'wheel',e=>{e.preventDefault();targetCam=eaClamp(targetCam+(e.deltaY>0?90:-90),0,990);},{passive:false});
  function applyFov(){view.style.perspective=Math.round(1050-(p.fov-40)*11)+'px';}
  applyFov();
  eaLoop(ds,()=>{cam+=(targetCam-cam)*.075;yaw+=(targetYaw-yaw)*.09;
    scene.style.transform=`translateZ(${cam}px) rotateY(${yaw}deg)`;
    pos.textContent='展厅进度 '+Math.round(cam/990*100)+'% · 拖动环视，滚轮前进';});
  return{update(q){Object.assign(p,q||{});applyFov();},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 12. 布料物理 */
'cloth-sim':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({gravity:9,wind:6,stiffness:5},params||{});
  root.style.background='linear-gradient(180deg,color-mix(in srgb,var(--acc,#4f6df5) 13%,transparent),transparent 60%)';
  const {cv,ctx:c}=eaCanvas(root,ds);
  const COLS=23,ROWS=15;let pts=[],links=[],grab=null,tear=false,pinned=true,time=0;
  function build(){const w=cv._w,h=cv._h,sx=Math.min(24,(w-90)/(COLS-1)),sy=Math.min(21,(h-150)/(ROWS-1));
    const ox=(w-sx*(COLS-1))/2,oy=76;pts=[];links=[];
    for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)
      pts.push({x:ox+x*sx,y:oy+y*sy,px:ox+x*sx,py:oy+y*sy,pin:y===0&&(x%4===0||x===COLS-1)});
    const idx=(x,y)=>y*COLS+x;
    for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
      if(x<COLS-1)links.push({a:idx(x,y),b:idx(x+1,y),rest:sx,on:true});
      if(y<ROWS-1)links.push({a:idx(x,y),b:idx(x,y+1),rest:sy,on:true});}}
  requestAnimationFrame(build);
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  bar.appendChild(eaBtn('重置布料',build));
  const tb=eaBtn('撕裂关',()=>{tear=!tear;tb.textContent=tear?'撕裂开':'撕裂关';tb.classList.toggle('ea-on',tear);
    if(ctx&&ctx.toast)ctx.toast(tear?'撕裂已开：用力拖拽可扯破':'撕裂已关');});
  bar.appendChild(tb);
  const pb=eaBtn('固定顶边',()=>{pinned=!pinned;pb.textContent=pinned?'固定顶边':'释放顶边';pb.classList.toggle('ea-on',pinned);},true);
  bar.appendChild(pb);
  bar.appendChild(eaBtn('一阵风',()=>{pts.forEach(q=>{q.px-=4+Math.random()*5;});}));
  function posOf(e){const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
  eaOn(ds,cv,'pointerdown',e=>{const m=posOf(e);let bd=1e9;
    pts.forEach(q=>{const d=Math.hypot(q.x-m.x,q.y-m.y);if(d<bd){bd=d;grab=q;}});
    if(bd>70)grab=null;try{cv.setPointerCapture(e.pointerId);}catch(_){}});
  eaOn(ds,cv,'pointermove',e=>{if(!grab)return;const m=posOf(e);
    grab.px=grab.x;grab.py=grab.y;grab.x=m.x;grab.y=m.y;});
  const release=()=>grab=null;
  eaOn(ds,cv,'pointerup',release);eaOn(ds,cv,'pointercancel',release);
  eaLoop(ds,()=>{time+=.016;const w=cv._w,h=cv._h;
    if(!pts.length)return;
    for(const q of pts){if(q===grab||(pinned&&q.pin))continue;
      const vx=(q.x-q.px)*.985,vy=(q.y-q.py)*.985;
      q.px=q.x;q.py=q.y;
      q.x+=vx+Math.sin(time*2.2+q.y*.02)*p.wind*.045;
      q.y+=vy+p.gravity*.055;}
    const iter=Math.round(p.stiffness);
    for(let k=0;k<iter;k++)for(const l of links){if(!l.on)continue;
      const a=pts[l.a],b=pts[l.b];let dx=b.x-a.x,dy=b.y-a.y;
      const d=Math.hypot(dx,dy)||.001;
      if(tear&&d>l.rest*2.35){l.on=false;continue;}
      const diff=(d-l.rest)/d*.5;dx*=diff;dy*=diff;
      const aFixed=a===grab||(pinned&&a.pin),bFixed=b===grab||(pinned&&b.pin);
      if(!aFixed&&!bFixed){a.x+=dx;a.y+=dy;b.x-=dx;b.y-=dy;}
      else if(aFixed&&!bFixed){b.x-=dx*2;b.y-=dy*2;}
      else if(!aFixed&&bFixed){a.x+=dx*2;a.y+=dy*2;}}
    c.clearRect(0,0,w,h);
    for(let y=0;y<ROWS-1;y++)for(let x=0;x<COLS-1;x++){
      const a=pts[y*COLS+x],b=pts[y*COLS+x+1],d=pts[(y+1)*COLS+x+1],e2=pts[(y+1)*COLS+x];
      c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e2.x,e2.y);c.closePath();
      c.fillStyle=`hsla(${222+x*3+y*2} 82% ${56+((x+y)%2)*7}% / .82)`;c.fill();}
    c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=.6;
    for(const l of links){if(!l.on)continue;const a=pts[l.a],b=pts[l.b];
      c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    pts.forEach(q=>{if(pinned&&q.pin){c.fillStyle='#f59e0b';c.beginPath();c.arc(q.x,q.y,4.5,0,6.283);c.fill();}});
    if(grab){c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(grab.x,grab.y,11,0,6.283);c.stroke();}});
  let rt=0;eaOn(ds,window,'resize',()=>{clearTimeout(rt);rt=setTimeout(build,200);});
  ds.push(()=>clearTimeout(rt));
  return{update(q){Object.assign(p,q||{});},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 13. 全球航线地图 */
'route-map':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({flow:5},params||{});
  root.style.background='radial-gradient(circle at 50% 42%,#16294f,#07111f 76%)';
  const {cv,ctx:c}=eaCanvas(root,ds);
  /* 简化大陆轮廓（经纬度多边形），点阵填充 */
  const lands=[
    [[-168,66],[-140,70],[-125,72],[-110,68],[-95,70],[-82,66],[-78,58],[-65,50],[-70,44],[-74,39],[-76,35],[-81,31],[-81,25],[-84,30],[-90,29],[-97,26],[-97,22],[-105,20],[-110,24],[-114,29],[-117,33],[-122,37],[-124,46],[-132,56],[-152,60],[-165,60]],
    [[-78,7],[-72,12],[-64,10],[-52,5],[-44,-3],[-35,-8],[-39,-15],[-40,-22],[-48,-26],[-52,-33],[-58,-39],[-65,-41],[-67,-50],[-69,-54],[-73,-50],[-73,-40],[-71,-30],[-70,-18],[-75,-15],[-80,-5],[-80,1]],
    [[-17,15],[-10,31],[0,36],[10,37],[20,32],[32,31],[35,24],[38,20],[43,12],[51,12],[48,5],[40,-6],[40,-16],[35,-24],[28,-33],[19,-35],[14,-26],[12,-18],[13,-10],[9,-1],[9,4],[-8,5],[-16,12]],
    [[-9,43],[-2,49],[0,51],[5,53],[8,57],[18,56],[21,60],[25,66],[32,70],[45,68],[60,69],[80,73],[105,77],[130,72],[155,70],[178,66],[170,60],[158,52],[142,50],[140,40],[129,33],[122,31],[120,25],[108,12],[103,6],[100,8],[98,16],[92,16],[89,22],[80,13],[77,8],[72,20],[66,25],[57,27],[51,28],[48,30],[43,12],[39,21],[34,28],[36,36],[27,37],[22,37],[19,42],[12,44],[3,43],[-2,37],[-9,37]],
    [[113,-22],[114,-28],[115,-34],[118,-35],[124,-33],[130,-32],[136,-35],[140,-38],[145,-38],[150,-37],[153,-30],[153,-25],[150,-22],[146,-19],[142,-11],[142,-14],[136,-12],[132,-11],[126,-14],[122,-17],[117,-20]]];
  const cities=[['上海',121.5,31.2],['北京',116.4,39.9],['东京',139.7,35.7],['新加坡',103.8,1.35],
    ['迪拜',55.3,25.2],['伦敦',-0.1,51.5],['巴黎',2.35,48.9],['纽约',-74,40.7],['洛杉矶',-118.2,34],
    ['悉尼',151.2,-33.9],['旧金山',-122.4,37.8],['法兰克福',8.7,50.1]];
  const routes=[[0,2],[0,3],[0,4],[0,5],[0,7],[0,9],[1,5],[1,7],[2,8],[3,5],[4,5],[5,7],[6,7],[8,10],[2,9],[3,9],[11,7],[0,10]];
  let focus=0,replay=100,playing=false,t=0;
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const sel=eaH('select','ea-sel');cities.forEach((ct,i)=>{const o=eaH('option','','',ct[0]+' 出发');o.value=i;sel.appendChild(o);});
  sel.onchange=()=>{focus=+sel.value;};bar.appendChild(sel);
  const playBtn=eaBtn('回放',()=>{if(replay>=100)replay=0;playing=!playing;
    playBtn.textContent=playing?'暂停回放':'回放';playBtn.classList.toggle('ea-on',playing);});
  bar.appendChild(playBtn);
  const slider=eaH('input','ea-range','flex:1;min-width:110px');slider.type='range';slider.min=0;slider.max=100;slider.value=100;
  slider.title='时间回放';bar.appendChild(slider);
  eaOn(ds,slider,'input',()=>{replay=+slider.value;playing=false;playBtn.textContent='回放';playBtn.classList.remove('ea-on');});
  const info=eaH('div','','position:absolute;left:12px;bottom:12px;z-index:20;background:rgba(7,15,30,.78);color:#fff;border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:9px 13px;font-size:12.5px');
  root.appendChild(info);
  function proj(lon,lat,w,h){const padX=18,top=64,bot=h-24;
    return[padX+(lon+180)/360*(w-padX*2),top+(72-lat)/132*(bot-top)];}
  function inPoly(x,y,poly){let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
      if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))inside=!inside;}
    return inside;}
  const landDots=[];
  for(let lon=-178;lon<180;lon+=3.1)for(let lat=-56;lat<74;lat+=3.1)
    if(lands.some(poly=>inPoly(lon,lat,poly)))landDots.push([lon,lat]);
  eaOn(ds,cv,'pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    let best=-1,bd=1e9;cities.forEach((ct,i)=>{const q=proj(ct[1],ct[2],cv._w,cv._h);
      const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;best=i;}});
    if(best>=0&&bd<36){focus=best;sel.value=best;}});
  eaLoop(ds,()=>{t+=.016;if(playing){replay=Math.min(100,replay+p.flow*.55);slider.value=replay;
      if(replay>=100){playing=false;playBtn.textContent='回放';playBtn.classList.remove('ea-on');}}
    const w=cv._w,h=cv._h;c.clearRect(0,0,w,h);
    c.fillStyle='rgba(120,170,255,.5)';
    for(const dot of landDots){const q=proj(dot[0],dot[1],w,h);
      c.beginPath();c.arc(q[0],q[1],1.25,0,6.283);c.fill();}
    let active=0;
    routes.forEach((rt,ri)=>{const a=cities[rt[0]],b=cities[rt[1]];
      const A=proj(a[1],a[2],w,h),B=proj(b[1],b[2],w,h);
      const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2-Math.hypot(B[0]-A[0],B[1]-A[1])*.24-14;
      const on=rt[0]===focus||rt[1]===focus;if(on)active++;
      const prog=replay/100,steps=42;
      c.strokeStyle=on?'rgba(255,196,86,.95)':'rgba(110,160,255,.30)';
      c.lineWidth=on?2:1.1;c.beginPath();
      for(let i=0;i<=steps*prog;i++){const u=i/steps;
        const x=(1-u)*(1-u)*A[0]+2*(1-u)*u*mx+u*u*B[0];
        const y=(1-u)*(1-u)*A[1]+2*(1-u)*u*my+u*u*B[1];
        i===0?c.moveTo(x,y):c.lineTo(x,y);}
      c.stroke();
      if(prog>0){const u=((t*p.flow*.045+ri*.13)%1)*prog;
        const x=(1-u)*(1-u)*A[0]+2*(1-u)*u*mx+u*u*B[0];
        const y=(1-u)*(1-u)*A[1]+2*(1-u)*u*my+u*u*B[1];
        c.fillStyle=on?'#ffd166':'rgba(170,205,255,.9)';
        c.beginPath();c.arc(x,y,on?3.4:2.2,0,6.283);c.fill();}});
    cities.forEach((ct,i)=>{const q=proj(ct[1],ct[2],w,h),on=i===focus;
      if(on){c.strokeStyle='rgba(255,209,102,.8)';c.lineWidth=1.6;
        c.beginPath();c.arc(q[0],q[1],10+Math.sin(t*4)*2.5,0,6.283);c.stroke();}
      c.fillStyle=on?'#ffd166':'#dbeafe';c.beginPath();c.arc(q[0],q[1],on?4.6:3.2,0,6.283);c.fill();
      c.fillStyle='rgba(255,255,255,.92)';c.font=(on?'700 ':'')+'11px system-ui';c.textAlign='center';
      c.fillText(ct[0],q[0],q[1]-9);});
    info.textContent=cities[focus][0]+' · 高亮航线 '+active+' 条 · 回放 '+Math.round(replay)+'%（点城市切换）';});
  return{update(q){Object.assign(p,q||{});},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 14. 关系网络 */
'network-graph':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({repulsion:55},params||{});
  const {cv,ctx:c}=eaCanvas(root,ds);
  const names=['我','小满','一舟','清禾','子昂','晚晴','嘉树','听澜','亦航','雨桐','南湖','校易集','MiniLab','产品','设计','开发','运营','市场'];
  let nodes=[],edges=[],zoom=1,pan={x:0,y:0},drag=null,panning=null,selected=[],path=[],search='';
  function build(){const w=cv._w||600,h=cv._h||420;
    nodes=names.map((n,i)=>{const a=i/names.length*6.283,r=i===0?0:70+(i%5)*34;
      return{id:i,name:n,x:w/2+Math.cos(a)*r,y:h/2+24+Math.sin(a)*r*.72,vx:0,vy:0,r:i===0?17:11+(i%3)*2};});
    edges=[];const link=(a,b)=>{if(a!==b&&!edges.some(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a)))edges.push([a,b]);};
    for(let i=1;i<names.length;i++){link(0,i);link(i,1+(i*3)%(names.length-1));}
    link(11,13);link(12,13);link(13,14);link(13,15);link(13,16);link(16,17);link(10,11);link(10,12);
    selected=[];path=[];zoom=1;pan={x:0,y:0};}
  requestAnimationFrame(build);
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const inp=eaH('input','ea-inp','width:118px');inp.placeholder='搜索节点';bar.appendChild(inp);
  bar.appendChild(eaBtn('展开邻居',expand));
  bar.appendChild(eaBtn('＋',()=>zoom=eaClamp(zoom*1.18,.45,2.4)));
  bar.appendChild(eaBtn('－',()=>zoom=eaClamp(zoom/1.18,.45,2.4)));
  bar.appendChild(eaBtn('重置',build));
  const hint=eaH('div','ea-sub','position:absolute;left:12px;bottom:10px;z-index:20;background:var(--card,#fff);border:1px solid var(--line,#d8dee9);border-radius:99px;padding:7px 12px',
    '拖节点 / 拖空白平移 / 点两个节点看最短路径');
  root.appendChild(hint);
  eaOn(ds,inp,'input',()=>{search=inp.value.trim();
    const hit=nodes.find(n=>search&&n.name.includes(search));
    if(hit){pan.x=cv._w/2-hit.x*zoom;pan.y=cv._h/2-hit.y*zoom;}});
  function expand(){const base=selected.length?selected[selected.length-1]:0;
    const bn=nodes[base];if(!bn)return;
    for(let i=0;i<3;i++){const id=nodes.length,a=Math.random()*6.283;
      nodes.push({id,name:'新节点'+(id-17),x:bn.x+Math.cos(a)*86,y:bn.y+Math.sin(a)*70,vx:0,vy:0,r:11});
      edges.push([base,id]);}
    if(ctx&&ctx.toast)ctx.toast('已为「'+bn.name+'」展开 3 个邻居');}
  function bfs(a,b){const prev=new Map([[a,-1]]),queue=[a];
    while(queue.length){const cur=queue.shift();if(cur===b)break;
      edges.forEach(e=>{const nb=e[0]===cur?e[1]:e[1]===cur?e[0]:-1;
        if(nb>=0&&!prev.has(nb)){prev.set(nb,cur);queue.push(nb);}});}
    if(!prev.has(b))return[];
    const out=[];let cur=b;while(cur!==-1){out.unshift(cur);cur=prev.get(cur);}return out;}
  function toWorld(e){const r=cv.getBoundingClientRect();
    return{x:(e.clientX-r.left-pan.x)/zoom,y:(e.clientY-r.top-pan.y)/zoom,
      sx:e.clientX-r.left,sy:e.clientY-r.top};}
  let downAt=null,moved=false;
  eaOn(ds,cv,'pointerdown',e=>{const m=toWorld(e);downAt=m;moved=false;
    drag=nodes.slice().reverse().find(n=>Math.hypot(n.x-m.x,n.y-m.y)<n.r+12)||null;
    if(!drag)panning={sx:m.sx,sy:m.sy,px:pan.x,py:pan.y};
    try{cv.setPointerCapture(e.pointerId);}catch(_){}});
  eaOn(ds,cv,'pointermove',e=>{const m=toWorld(e);
    if(downAt&&Math.hypot(m.sx-downAt.sx,m.sy-downAt.sy)>5)moved=true;
    if(drag){drag.x=m.x;drag.y=m.y;drag.vx=drag.vy=0;}
    else if(panning){pan.x=panning.px+m.sx-panning.sx;pan.y=panning.py+m.sy-panning.sy;}});
  eaOn(ds,cv,'pointerup',e=>{if(drag&&!moved){const id=drag.id;
      if(selected.includes(id))selected=selected.filter(x=>x!==id);
      else{selected.push(id);if(selected.length>2)selected.shift();}
      path=selected.length===2?bfs(selected[0],selected[1]):[];
      hint.textContent=path.length>1?'最短路径：'+path.map(i=>nodes[i].name).join(' → ')+'（'+(path.length-1)+' 跳）'
        :selected.length?'已选「'+nodes[selected[0]].name+'」，再点一个节点':'拖节点 / 拖空白平移 / 点两个节点看最短路径';}
    drag=null;panning=null;downAt=null;});
  eaOn(ds,cv,'wheel',e=>{e.preventDefault();zoom=eaClamp(zoom*(e.deltaY<0?1.1:.9),.45,2.4);},{passive:false});
  eaLoop(ds,()=>{const w=cv._w,h=cv._h;
    for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
      const a=nodes[i],b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy+40;
      const f=p.repulsion*22/d2,d=Math.sqrt(d2);dx/=d;dy/=d;
      if(a!==drag){a.vx-=dx*f;a.vy-=dy*f;}if(b!==drag){b.vx+=dx*f;b.vy+=dy*f;}}
    edges.forEach(e=>{const a=nodes[e[0]],b=nodes[e[1]];
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-104)*.012;
      if(a!==drag){a.vx+=dx/d*f;a.vy+=dy/d*f;}
      if(b!==drag){b.vx-=dx/d*f;b.vy-=dy/d*f;}});
    nodes.forEach(n=>{if(n===drag)return;
      n.vx+=(w/2-n.x)*.0016;n.vy+=((h/2+22)-n.y)*.0016;
      n.vx*=.82;n.vy*=.82;n.x+=n.vx;n.y+=n.vy;});
    c.clearRect(0,0,w,h);c.save();c.translate(pan.x,pan.y);c.scale(zoom,zoom);
    const pathSet=new Set();for(let i=0;i<path.length-1;i++)pathSet.add(path[i]+'-'+path[i+1]),pathSet.add(path[i+1]+'-'+path[i]);
    edges.forEach(e=>{const a=nodes[e[0]],b=nodes[e[1]],on=pathSet.has(e[0]+'-'+e[1]);
      c.strokeStyle=on?'#f59e0b':'rgba(110,130,170,.38)';c.lineWidth=on?3.4:1.2;
      c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();});
    nodes.forEach(n=>{const isSel=selected.includes(n.id),inPath=path.includes(n.id);
      const isHit=search&&n.name.includes(search);
      const g=c.createRadialGradient(n.x-4,n.y-5,2,n.x,n.y,n.r+4);
      g.addColorStop(0,'#fff');g.addColorStop(.35,isSel?'#f59e0b':inPath?'#fb923c':'hsl('+(215+n.id*13%120)+' 82% 60%)');
      g.addColorStop(1,'rgba(20,28,50,.55)');
      c.fillStyle=g;c.beginPath();c.arc(n.x,n.y,n.r,0,6.283);c.fill();
      if(isSel||isHit){c.strokeStyle=isHit?'#22c55e':'#f59e0b';c.lineWidth=2.6;
        c.beginPath();c.arc(n.x,n.y,n.r+6,0,6.283);c.stroke();}
      c.fillStyle=getComputedStyle(root).getPropertyValue('--ink')||'#17202e';
      c.font='700 11.5px system-ui';c.textAlign='center';c.fillText(n.name,n.x,n.y+n.r+15);});
    c.restore();});
  return{update(q){Object.assign(p,q||{});},destroy(){eaKill(ds);el.innerHTML='';}};},

/* 15. CSV 数据分析工作台 */
'csv-workbench':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({chartType:'bar'},params||{});
  const sample='月份,销售额,订单量,渠道\n1月,12800,320,线上\n2月,15400,386,线上\n3月,11900,298,线下\n4月,18200,455,线上\n5月,16900,410,线下\n6月,21400,520,线上';
  let headers=[],rows=[],labelField='',valueField='',filter='';
  const left=eaH('div','','position:absolute;left:10px;top:10px;bottom:10px;width:min(300px,46%);display:flex;flex-direction:column;gap:8px');
  root.appendChild(left);
  const ta=eaH('textarea','ea-panel','flex:1;min-height:86px;padding:11px;font:12px/1.55 ui-monospace,Menlo,monospace;color:var(--ink,#17202e);resize:none;outline:none');
  ta.placeholder='粘贴 CSV（首行为表头）…';ta.value=sample;left.appendChild(ta);
  const btnRow=eaH('div','','display:flex;gap:6px;flex-wrap:wrap');left.appendChild(btnRow);
  btnRow.appendChild(eaBtn('导入解析',()=>parse(ta.value)));
  btnRow.appendChild(eaBtn('示例数据',()=>{ta.value=sample;parse(sample);}));
  btnRow.appendChild(eaBtn('导出结果',exportResult));
  const selRow=eaH('div','','display:flex;gap:6px');left.appendChild(selRow);
  const labelSel=eaH('select','ea-sel','flex:1;min-width:0'),valueSel=eaH('select','ea-sel','flex:1;min-width:0');
  selRow.append(labelSel,valueSel);
  const filterInp=eaH('input','ea-inp','width:100%');filterInp.placeholder='筛选行（含关键词）';left.appendChild(filterInp);
  const stats=eaH('div','ea-sub','min-height:34px');left.appendChild(stats);
  const right=eaH('div','','position:absolute;right:10px;top:10px;bottom:10px;left:calc(min(300px,46%) + 20px);display:flex;flex-direction:column;gap:8px');
  root.appendChild(right);
  const chartBar=eaH('div','','display:flex;gap:6px;flex-wrap:wrap');right.appendChild(chartBar);
  const typeBtns=eaSeg(chartBar,['柱状图','折线图','饼图'],0,i=>{p.chartType=['bar','line','pie'][i];draw();});
  const chartWrap=eaH('div','ea-panel','position:relative;flex:1;min-height:150px;overflow:hidden');right.appendChild(chartWrap);
  const tableWrap=eaH('div','ea-panel','height:118px;overflow:auto;flex:none');right.appendChild(tableWrap);
  const cv=eaH('canvas','ea-cv');chartWrap.appendChild(cv);const c=cv.getContext('2d');
  function splitLine(line){const out=[];let cur='',q=false;
    for(let i=0;i<line.length;i++){const ch=line[i];
      if(ch==='"'){if(q&&line[i+1]==='"'){cur+='"';i++;}else q=!q;}
      else if(ch===','&&!q){out.push(cur.trim());cur='';}
      else cur+=ch;}
    out.push(cur.trim());return out;}
  function parse(text){const lines=text.split(/\r?\n/).filter(l=>l.trim());
    if(lines.length<2){if(ctx&&ctx.toast)ctx.toast('CSV 至少需要表头 + 1 行');return;}
    headers=splitLine(lines[0]);
    rows=lines.slice(1).map(l=>{const cells=splitLine(l),o={};
      headers.forEach((h,i)=>o[h]=cells[i]==null?'':cells[i]);return o;});
    const numeric=headers.filter(h=>rows.some(r=>r[h]!==''&&!isNaN(Number(r[h]))));
    labelField=headers.find(h=>!numeric.includes(h))||headers[0];
    valueField=numeric[0]||headers[1]||headers[0];
    fillSelect(labelSel,headers,labelField);fillSelect(valueSel,headers,valueField);
    if(ctx&&ctx.toast)ctx.toast('已识别 '+headers.length+' 个字段 · '+rows.length+' 行');
    render();}
  function fillSelect(sel,opts,val){sel.innerHTML='';
    opts.forEach(o=>{const op=eaH('option','','',o);op.value=o;sel.appendChild(op);});sel.value=val;}
  labelSel.onchange=()=>{labelField=labelSel.value;render();};
  valueSel.onchange=()=>{valueField=valueSel.value;render();};
  eaOn(ds,filterInp,'input',()=>{filter=filterInp.value.trim();render();});
  function filteredRows(){return rows.filter(r=>!filter||Object.values(r).join(' ').includes(filter));}
  function aggregated(){const map=new Map();
    filteredRows().forEach(r=>{const k=String(r[labelField]||'(空)');
      map.set(k,(map.get(k)||0)+(Number(r[valueField])||0));});
    return[...map.entries()].map(([k,v])=>({k,v}));}
  function render(){const data=aggregated(),vals=data.map(d=>d.v);
    const sum=vals.reduce((a,b)=>a+b,0);
    stats.innerHTML=headers.length?`字段：${headers.join(' / ')}<br>分组 ${data.length} 组 · 合计 <b>${sum.toLocaleString()}</b> · 平均 ${data.length?Math.round(sum/data.length).toLocaleString():0} · 最大 ${vals.length?Math.max(...vals).toLocaleString():0}`:'尚未导入数据';
    const list=filteredRows().slice(0,30);
    tableWrap.innerHTML='<table style="border-collapse:collapse;width:100%;font-size:12px"><thead><tr>'+
      headers.map(h=>`<th style="text-align:left;padding:8px 10px;background:var(--card2,#eef1f7);position:sticky;top:0">${h}</th>`).join('')+
      '</tr></thead><tbody>'+list.map(r=>'<tr>'+headers.map(h=>`<td style="padding:6px 10px;border-top:1px solid var(--line,#e3e8f0);white-space:nowrap">${String(r[h]).replace(/</g,'&lt;')}</td>`).join('')+'</tr>').join('')+'</tbody></table>';
    draw();}
  function draw(){const w=chartWrap.clientWidth||400,h=chartWrap.clientHeight||220;
    const dpr=Math.min(2,window.devicePixelRatio||1);
    cv.width=w*dpr;cv.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0);
    c.clearRect(0,0,w,h);const data=aggregated();
    if(!data.length){c.fillStyle='#8a94a8';c.font='13px system-ui';c.textAlign='center';
      c.fillText('导入 CSV 后这里生成图表',w/2,h/2);return;}
    const ink=getComputedStyle(root).getPropertyValue('--ink')||'#17202e';
    const max=Math.max(...data.map(d=>d.v),1);
    if(p.chartType==='pie'){const total=data.reduce((a,d)=>a+d.v,0)||1;
      const cx=w*.38,cy=h/2,R=Math.min(w,h)*.36;let a=-Math.PI/2;
      data.forEach((d,i)=>{const sweep=d.v/total*6.283;
        c.fillStyle=`hsl(${215+i*47%360} 82% 58%)`;c.beginPath();c.moveTo(cx,cy);
        c.arc(cx,cy,R,a,a+sweep);c.closePath();c.fill();a+=sweep;});
      c.font='12px system-ui';c.textAlign='left';
      data.forEach((d,i)=>{const y=26+i*21;if(y>h-8)return;
        c.fillStyle=`hsl(${215+i*47%360} 82% 58%)`;c.fillRect(w*.68,y-10,12,12);
        c.fillStyle=ink;c.fillText(d.k+' '+Math.round(d.v/total*100)+'%',w*.68+18,y);});
      return;}
    const padL=46,padB=30,padT=18,cw=w-padL-16,ch=h-padT-padB;
    c.strokeStyle='rgba(130,145,170,.35)';c.fillStyle=ink;c.font='11px system-ui';
    for(let i=0;i<=4;i++){const y=padT+ch-ch*i/4;
      c.beginPath();c.moveTo(padL,y);c.lineTo(w-12,y);c.stroke();
      c.textAlign='right';c.fillText(Math.round(max*i/4).toLocaleString(),padL-6,y+4);}
    const step=cw/data.length;
    if(p.chartType==='bar'){data.forEach((d,i)=>{const bh=ch*d.v/max;
        const x=padL+i*step+step*.18,bw=step*.64,y=padT+ch-bh;
        const g=c.createLinearGradient(0,y,0,padT+ch);
        g.addColorStop(0,`hsl(${215+i*30%360} 88% 64%)`);g.addColorStop(1,`hsl(${245+i*30%360} 82% 48%)`);
        c.fillStyle=g;c.beginPath();c.roundRect(x,y,bw,bh,[6,6,0,0]);c.fill();
        c.fillStyle=ink;c.textAlign='center';c.fillText(d.v.toLocaleString(),x+bw/2,y-5);
        c.fillText(d.k,x+bw/2,h-10);});}
    else{const pts=data.map((d,i)=>[padL+i*step+step/2,padT+ch-ch*d.v/max]);
      const g=c.createLinearGradient(0,padT,0,padT+ch);
      g.addColorStop(0,'rgba(79,109,245,.34)');g.addColorStop(1,'rgba(79,109,245,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(pts[0][0],padT+ch);
      pts.forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(pts[pts.length-1][0],padT+ch);c.closePath();c.fill();
      c.strokeStyle='#4f6df5';c.lineWidth=2.6;c.beginPath();
      pts.forEach((q,i)=>i===0?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1]));c.stroke();
      pts.forEach((q,i)=>{c.fillStyle='#fff';c.strokeStyle='#4f6df5';c.lineWidth=2.4;
        c.beginPath();c.arc(q[0],q[1],4.6,0,6.283);c.fill();c.stroke();
        c.fillStyle=ink;c.textAlign='center';c.fillText(data[i].v.toLocaleString(),q[0],q[1]-10);
        c.fillText(data[i].k,q[0],h-10);});}}
  function exportResult(){const data=aggregated();
    const csv='\ufeff'+labelField+','+valueField+'（合计）\n'+
      data.map(d=>'"'+String(d.k).replace(/"/g,'""')+'",'+d.v).join('\n');
    eaDownload('minilab-analysis.csv',URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})));
    if(ctx&&ctx.toast)ctx.toast('分析结果已导出');}
  let ro=null;if(window.ResizeObserver){ro=new ResizeObserver(()=>draw());ro.observe(chartWrap);ds.push(()=>ro.disconnect());}
  parse(sample);
  return{update(q){Object.assign(p,q||{});
      const idx=['bar','line','pie'].indexOf(p.chartType);
      if(idx>=0)typeBtns.forEach((b,j)=>b.classList.toggle('ea-on',j===idx));
      draw();},
    destroy(){eaKill(ds);el.innerHTML='';}};},

/* 16. 数据大屏编辑器 */
'dashboard-editor':function(el,params,ctx){const root=eaRoot(el),ds=[];let p=Object.assign({theme:'light'},params||{});
  const KEY='minilab-dashboard-v2';
  const themes={light:{bg:'linear-gradient(145deg,#eef2fb,#e4ebfa)',card:'#ffffff',ink:'#17202e',sub:'#68758c',line:'#d8dee9',acc:'#4f6df5'},
    dark:{bg:'linear-gradient(145deg,#0b1220,#111c30)',card:'#16213a',ink:'#eef3ff',sub:'#93a4c4',line:'#27365a',acc:'#5b8cff'},
    neon:{bg:'radial-gradient(circle at 20% 10%,#2b1055,#050914 65%)',card:'rgba(16,24,48,.88)',ink:'#e0f7ff',sub:'#7dd3fc',line:'rgba(56,189,248,.45)',acc:'#22d3ee'}};
  const defs=[
    {id:'kpi1',title:'今日营收',x:14,y:64,w:150,h:104,body:'<div style="font-size:27px;font-weight:850">¥48,260</div><div class="ea-dsub">较昨日 +12.4%</div>'},
    {id:'kpi2',title:'活跃用户',x:176,y:64,w:150,h:104,body:'<div style="font-size:27px;font-weight:850">8,431</div><div class="ea-dsub">在线 612 人</div>'},
    {id:'chart',title:'订单趋势',x:14,y:180,w:312,h:150,body:'bars'},
    {id:'list',title:'热门商品',x:338,y:64,w:190,h:266,body:'<div class="ea-drow">降噪耳机 <b>¥299</b></div><div class="ea-drow">机械键盘 <b>¥429</b></div><div class="ea-drow">智能手表 <b>¥899</b></div><div class="ea-drow">帆布包 <b>¥89</b></div><div class="ea-drow">台灯 <b>¥129</b></div>'},
    {id:'gauge',title:'目标完成率',x:338,y:342,w:190,h:64,body:'<div style="height:12px;border-radius:99px;background:rgba(130,145,170,.25);overflow:hidden"><div class="ea-dfill" style="height:100%;width:76%;border-radius:99px"></div></div><div class="ea-dsub" style="margin-top:6px">76% · 还差 ¥12,000</div>'}];
  let layout=defs.map(d=>({id:d.id,x:d.x,y:d.y,w:d.w,h:d.h}));
  try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');
    if(saved&&Array.isArray(saved.layout)){layout=saved.layout;if(saved.theme)p.theme=saved.theme;}}catch(e){}
  const canvas=eaH('div','','position:absolute;inset:0;overflow:hidden;transition:background .35s');
  root.appendChild(canvas);
  const bar=eaH('div','ea-bar');root.appendChild(bar);
  const themeNames={light:'浅色',dark:'深色',neon:'霓虹'};
  const seg=eaSeg(bar,['浅色','深色','霓虹'],Math.max(0,['light','dark','neon'].indexOf(p.theme)),
    i=>{p.theme=['light','dark','neon'][i];applyTheme();});
  bar.appendChild(eaBtn('保存布局',save));
  bar.appendChild(eaBtn('恢复保存',restore));
  bar.appendChild(eaBtn('重置',()=>{layout=defs.map(d=>({id:d.id,x:d.x,y:d.y,w:d.w,h:d.h}));placeAll();
    if(ctx&&ctx.toast)ctx.toast('布局已重置');}));
  const modules=new Map();
  defs.forEach(def=>{const m=eaH('div','','position:absolute;border-radius:16px;overflow:hidden;box-shadow:0 12px 30px rgba(8,14,32,.18);display:flex;flex-direction:column');
    const head=eaH('div','','flex:none;min-height:40px;display:flex;align-items:center;gap:8px;padding:0 12px;cursor:grab;touch-action:none;user-select:none',
      '<span style="opacity:.45;font-size:13px">⠿</span><b style="font-size:13.5px;flex:1">'+def.title+'</b>');
    const body=eaH('div','','flex:1;padding:4px 14px 12px;overflow:hidden');
    if(def.body==='bars'){body.innerHTML='<div style="display:flex;align-items:flex-end;gap:7px;height:100%;padding-top:8px">'+
      [38,55,44,70,62,88,76,96,84,100].map(v=>`<div class="ea-dbar" style="flex:1;height:${v}%;border-radius:6px 6px 2px 2px"></div>`).join('')+'</div>';}
    else body.innerHTML=def.body;
    const grip=eaH('div','','position:absolute;right:0;bottom:0;width:42px;height:42px;cursor:nwse-resize;touch-action:none;z-index:3',
      '<svg width="18" height="18" viewBox="0 0 18 18" style="position:absolute;right:5px;bottom:5px;opacity:.55"><path d="M4 16 L16 4 M9 16 L16 9 M14 16 L16 14" stroke="currentColor" stroke-width="2" fill="none"/></svg>');
    m.append(head,body,grip);canvas.appendChild(m);modules.set(def.id,{el:m,head,grip,def});
    let start=null;
    eaDrag(ds,head,{start:()=>{const l=layout.find(x=>x.id===def.id);start={...l};m.style.zIndex=9;head.style.cursor='grabbing';},
      move:(e,dx,dy)=>{const l=layout.find(x=>x.id===def.id);
        l.x=eaClamp(Math.round((start.x+dx)/8)*8,4,Math.max(4,root.clientWidth-l.w-4));
        l.y=eaClamp(Math.round((start.y+dy)/8)*8,56,Math.max(56,root.clientHeight-l.h-4));
        place(def.id);},
      end:()=>{head.style.cursor='grab';}});
    let startSize=null;
    eaDrag(ds,grip,{start:()=>{const l=layout.find(x=>x.id===def.id);startSize={...l};m.style.zIndex=9;},
      move:(e,dx,dy)=>{const l=layout.find(x=>x.id===def.id);
        l.w=eaClamp(Math.round((startSize.w+dx)/8)*8,120,root.clientWidth-l.x-4);
        l.h=eaClamp(Math.round((startSize.h+dy)/8)*8,72,root.clientHeight-l.y-4);
        place(def.id);}});});
  function place(id){const l=layout.find(x=>x.id===id),m=modules.get(id);if(!l||!m)return;
    const scaleX=root.clientWidth>560?1:root.clientWidth/560;
    m.el.style.left=(l.x*scaleX)+'px';m.el.style.top=l.y+'px';
    m.el.style.width=(l.w*scaleX)+'px';m.el.style.height=l.h+'px';}
  function placeAll(){defs.forEach(d=>place(d.id));}
  function applyTheme(){const th=themes[p.theme]||themes.light;
    canvas.style.background=th.bg;
    seg.forEach((b,i)=>b.classList.toggle('ea-on',['light','dark','neon'][i]===p.theme));
    modules.forEach(m=>{m.el.style.background=th.card;m.el.style.color=th.ink;
      m.el.style.border='1px solid '+th.line;
      m.el.style.boxShadow=p.theme==='neon'?'0 0 22px rgba(34,211,238,.28)':'0 12px 30px rgba(8,14,32,.18)';
      m.head.style.borderBottom='1px solid '+th.line;
      m.el.querySelectorAll('.ea-dsub').forEach(s=>{s.style.color=th.sub;s.style.fontSize='12px';s.style.marginTop='5px';});
      m.el.querySelectorAll('.ea-drow').forEach(r=>{r.style.display='flex';r.style.justifyContent='space-between';
        r.style.padding='10px 0';r.style.borderBottom='1px solid '+th.line;r.style.fontSize='13px';});
      m.el.querySelectorAll('.ea-dbar').forEach((b,i)=>b.style.background=
        `linear-gradient(180deg,${th.acc},color-mix(in srgb,${th.acc} 45%,transparent))`);
      m.el.querySelectorAll('.ea-dfill').forEach(f=>f.style.background=th.acc);});}
  function save(){try{localStorage.setItem(KEY,JSON.stringify({layout,theme:p.theme}));
      if(ctx&&ctx.toast)ctx.toast('布局已保存到本机');}
    catch(e){if(ctx&&ctx.toast)ctx.toast('保存失败：浏览器存储不可用');}}
  function restore(){try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');
      if(!saved){if(ctx&&ctx.toast)ctx.toast('还没有保存过的布局');return;}
      layout=saved.layout;p.theme=saved.theme||p.theme;placeAll();applyTheme();
      if(ctx&&ctx.toast)ctx.toast('已恢复保存的布局');}
    catch(e){if(ctx&&ctx.toast)ctx.toast('恢复失败');}}
  requestAnimationFrame(()=>{placeAll();applyTheme();});
  let rt=0;eaOn(ds,window,'resize',()=>{clearTimeout(rt);rt=setTimeout(placeAll,140);});
  ds.push(()=>clearTimeout(rt));
  return{update(q){Object.assign(p,q||{});if(q&&q.theme)applyTheme();},
    destroy(){eaKill(ds);el.innerHTML='';}};}
};
