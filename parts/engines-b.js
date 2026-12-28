/* MiniLab 2.0 engines-b: flagship 17-32 + small tools. Pure native JS. */
const ENGINES_B=(()=>{
'use strict';
if(!document.getElementById('eb-style')){const s=document.createElement('style');s.id='eb-style';s.textContent=`
.eb-root{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--card);color:var(--ink);font:13px/1.45 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;overflow:hidden}
.eb-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:8px;border-bottom:1px solid var(--line);background:var(--card2);flex:none}
.eb-body{flex:1;overflow:auto;padding:10px;min-height:0;position:relative;-webkit-overflow-scrolling:touch}
.eb-btn{min-height:40px;min-width:40px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);cursor:pointer;font-size:13px}
.eb-btn:active{transform:scale(.97)} .eb-btn.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.eb-btn.pri{background:var(--acc);color:#fff;border-color:var(--acc)} .eb-btn:disabled{opacity:.45}
.eb-in,.eb-sel,.eb-ta{min-height:40px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-size:13px;box-sizing:border-box}
.eb-ta{width:100%;min-height:72px;resize:vertical} .eb-card{border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--card);margin-bottom:8px}
.eb-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center} .eb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.eb-sub{color:var(--sub);font-size:12px} .eb-tag{display:inline-block;padding:2px 8px;border:1px solid var(--line);border-radius:99px;font-size:11px;color:var(--sub)}
.eb-tag.on{background:var(--acc);color:#fff} .eb-range{flex:1;min-width:90px;height:40px}
.eb-cv{width:100%;height:100%;display:block;touch-action:none} .eb-lab{font-size:12px;color:var(--sub);min-width:52px}
.eb-chip{min-height:40px;padding:8px 12px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
.eb-chip.on{background:var(--acc);color:#fff;border-color:var(--acc)} mark{background:#ffe58a;color:#111;border-radius:2px}
.eb-modal{position:absolute;inset:0;background:rgba(10,15,30,.45);display:flex;align-items:center;justify-content:center;z-index:20;padding:14px;box-sizing:border-box}
.eb-sheet{background:var(--card);color:var(--ink);border-radius:16px;padding:16px;max-width:92%;max-height:92%;overflow:auto;box-shadow:0 18px 50px rgba(0,0,0,.3)}
@keyframes ebPop{from{opacity:0;transform:scale(.92) translateY(10px)}to{opacity:1;transform:none}}
@keyframes ebUp{from{transform:translateY(100%)}to{transform:none}} @keyframes ebSide{from{transform:translateX(100%)}to{transform:none}}
.eb-pop{animation:ebPop .25s ease} .eb-up{animation:ebUp .3s ease} .eb-side{animation:ebSide .3s ease}
`;document.head.appendChild(s);}
const E=(t,c,x,p,st)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(st)e.style.cssText=st;if(p)p.appendChild(e);return e;};
const BT=(p,x,f,c)=>{const b=E('button','eb-btn '+(c||''),x,p);b.onclick=f;return b;};
const CH=(p,x,f,on)=>{const b=E('button','eb-chip'+(on?' on':''),x,p);b.onclick=()=>f(b);return b;};
const IN=(p,ph,v,st)=>{const i=E('input','eb-in',null,p,st);i.placeholder=ph||'';if(v!=null)i.value=v;return i;};
const SEL=(p,opts,v)=>{const s=E('select','eb-sel',null,p);opts.forEach(o=>{const op=E('option',null,o[1],s);op.value=o[0];});if(v)s.value=v;return s;};
const rootOf=el=>{el.innerHTML='';return E('div','eb-root',null,el);};
const barOf=r=>E('div','eb-bar',null,r), bodyOf=r=>E('div','eb-body',null,r);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), fmt=n=>n>=1048576?(n/1048576).toFixed(2)+' MB':n>=1024?(n/1024).toFixed(1)+' KB':n+' B';
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
const hsl=(h,s,l)=>`hsl(${((h%360)+360)%360},${s}%,${l}%)`;
function hslHex(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return'#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();}
function lum(hex){const c=[1,3,5].map(i=>parseInt(hex.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2];}
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return((Math.max(x,y)+.05)/(Math.min(x,y)+.05));};
function demoCanvas(w,h,seed,label){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let s=seed||7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,hsl(seed*47,75,62));gr.addColorStop(1,hsl(seed*47+90,75,42));g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<26;i++){g.fillStyle=`hsla(${rnd()*360},80%,${55+rnd()*30}%,.75)`;g.beginPath();g.arc(rnd()*w,rnd()*h,12+rnd()*70,0,7);g.fill();}
 g.fillStyle='rgba(255,255,255,.92)';g.font=`700 ${Math.max(22,w/16)}px system-ui`;g.fillText(label||'MiniLab',28,h-34);return c;}
function loadFiles(input,cb){[...input.files].forEach(f=>{const img=new Image();img.onload=()=>cb({name:f.name,img,size:f.size,url:img.src});img.src=URL.createObjectURL(f);});}
function pickImages(cb,multiple=true){const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=multiple;i.onchange=()=>loadFiles(i,cb);i.click();}
function fitCanvas(cv){const r=cv.parentElement.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(200,r.width*d);cv.height=Math.max(160,r.height*d);const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);return{w:r.width,h:r.height,g};}
const store={get(k,d){try{return JSON.parse(localStorage.getItem('eb-'+k))??d;}catch(e){return d;}},set(k,v){try{localStorage.setItem('eb-'+k,JSON.stringify(v));}catch(e){}}};
function modal(r,title,build,mode){const m=E('div','eb-modal',null,r);const sh=E('div','eb-sheet eb-pop',null,m);if(mode==='bottom'){m.style.alignItems='flex-end';m.style.padding='0';sh.className='eb-sheet eb-up';sh.style.cssText='width:100%;max-width:100%;border-radius:18px 18px 0 0';}
 if(mode==='side'){m.style.justifyContent='flex-end';m.style.padding='0';sh.className='eb-sheet eb-side';sh.style.cssText='height:100%;max-height:100%;width:min(300px,86%);border-radius:0';}
 if(mode==='full'){m.style.padding='0';sh.style.cssText='width:100%;height:100%;max-width:100%;max-height:100%;border-radius:0';}
 const hd=E('div','eb-row',null,sh,'justify-content:space-between');E('b',null,title,hd);BT(hd,'关闭',()=>m.remove());
 const bd=E('div',null,null,sh,'margin-top:8px');if(build)build(bd,m);m.onclick=e=>{if(e.target===m)m.remove();};return m;}
const outBox=(p,txt)=>{const t=E('textarea','eb-ta',null,p);t.value=txt;t.readOnly=true;t.style.minHeight='150px';return t;};

return {
/* 17 image-batch */
'image-batch':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);let P=Object.assign({quality:78,width:900},params||{}),items=[],fmtV='image/jpeg',cmp=50;
 BT(bar,'选图片（多选）',()=>pickImages(it=>{items.push(it);render();}),'pri');
 BT(bar,'内置生成图',()=>{for(let i=0;i<3;i++){const c=demoCanvas(1000,680,3+i*11,'Photo '+(items.length+1));const img=new Image();img.onload=()=>{items.push({name:'demo-'+Date.now()+'-'+i+'.png',img,size:Math.round(c.toDataURL().length*.75),url:img.src});render();};img.src=c.toDataURL();}});
 const fsel=SEL(bar,[['image/jpeg','JPEG'],['image/png','PNG'],['image/webp','WebP']],fmtV);fsel.onchange=()=>{fmtV=fsel.value;render();};
 E('span','eb-sub',null,bar).id='';const info=E('span','eb-sub','质量/宽度由参数面板控制',bar);
 BT(bar,'批量下载',async()=>{if(!items.length)return ctx.toast('先添加图片');for(let i=0;i<items.length;i++){const b=await process(items[i]);dl(b.blob,items[i].name.replace(/\.[^.]+$/,'')+'-min.'+fmtV.split('/')[1].replace('jpeg','jpg'));await new Promise(s=>setTimeout(s,350));}ctx.toast('已开始下载 '+items.length+' 张');});
 function process(it){return new Promise(res=>{const w=Math.min(P.width,it.img.naturalWidth),h=Math.round(it.img.naturalHeight*w/it.img.naturalWidth);const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(fmtV==='image/jpeg'){g.fillStyle='#fff';g.fillRect(0,0,w,h);}g.drawImage(it.img,0,0,w,h);c.toBlob(b=>res({blob:b,w,h,url:URL.createObjectURL(b)}),fmtV,P.quality/100);});}
 async function render(){body.innerHTML='';info.textContent=`质量 ${P.quality} · 最大宽度 ${P.width}px · ${items.length} 张`;
  if(!items.length){E('div','eb-card','选多张图片或点「内置生成图」。处理在本地 Canvas 完成，可对比、改格式、批量下载。',body);return;}
  const grid=E('div','eb-grid',null,body);
  for(const it of items){const card=E('div','eb-card',null,grid);const wrap=E('div',null,null,card,'position:relative;height:150px;overflow:hidden;border-radius:10px;background:var(--card2)');
   const a=E('img',null,null,wrap,'position:absolute;inset:0;width:100%;height:100%;object-fit:cover');a.src=it.url;
   const out=await process(it);const b=E('img',null,null,wrap,`position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 0 0 ${cmp}%)`);b.src=out.url;
   E('div','eb-sub','左原图 / 右处理后',card);const rg=E('input','eb-range',null,card);rg.type='range';rg.min=0;rg.max=100;rg.value=cmp;rg.oninput=()=>{cmp=+rg.value;b.style.clipPath=`inset(0 0 0 ${cmp}%)`;};
   E('div','eb-sub',`${it.name} · ${it.img.naturalWidth}×${it.img.naturalHeight} ${fmt(it.size)} → ${out.w}×${out.h} ${fmt(out.blob.size)}（${it.size?Math.round((1-out.blob.size/it.size)*100):0}%）`,card);
   const row=E('div','eb-row',null,card);BT(row,'下载',()=>dl(out.blob,it.name.replace(/\.[^.]+$/,'')+'-min.'+fmtV.split('/')[1].replace('jpeg','jpg')));BT(row,'移除',()=>{items=items.filter(x=>x!==it);render();});}}
 render();return{update(p){Object.assign(P,p);render();},destroy(){items.forEach(i=>URL.revokeObjectURL(i.url));}};},

/* 18 palette-lab */
'palette-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);let P=Object.assign({hue:215},params||{}),mode='analogous',colors=[];
 const modes=[['analogous','邻近'],['complementary','互补'],['triadic','三色'],['split','分裂互补'],['mono','单色'],['tetradic','四色']];
 modes.forEach(m=>CH(bar,m[1],b=>{mode=m[0];[...bar.children].forEach(x=>x.classList&&x.classList.remove('on'));b.classList.add('on');gen();},m[0]===mode));
 BT(bar,'随机',()=>{P.hue=Math.floor(Math.random()*360);gen();});BT(bar,'图片取色',()=>pickImages(it=>sample(it.img),false),'pri');
 BT(bar,'复制 CSS 变量',()=>ctx.copy(colors.map((c,i)=>`--color-${i+1}: ${c};`).join('\n')));
 function gen(){const h=P.hue,offs={analogous:[-40,-20,0,20,40],complementary:[0,30,180,210,150],triadic:[0,120,240,60,180],split:[0,150,210,30,180],mono:[0,0,0,0,0],tetradic:[0,90,180,270,45]}[mode];
  colors=offs.map((o,i)=>hslHex(h+o,mode==='mono'?35+i*13:62+(i%3)*10,mode==='mono'?28+i*13:42+(i%3)*11));render();}
 function sample(img){const c=document.createElement('canvas');c.width=c.height=80;const g=c.getContext('2d');g.drawImage(img,0,0,80,80);const d=g.getImageData(0,0,80,80).data,buckets={};
  for(let i=0;i<d.length;i+=16){const R=d[i]>>5,G=d[i+1]>>5,B=d[i+2]>>5,k=R+','+G+','+B;buckets[k]=(buckets[k]||0)+1;}
  colors=Object.entries(buckets).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k])=>{const[R,G,B]=k.split(',').map(Number);return'#'+[R*36,G*36,B*36].map(v=>clamp(v,0,255).toString(16).padStart(2,'0')).join('').toUpperCase();});render();ctx.toast('已从图片采样 5 色');}
 function render(){body.innerHTML='';E('div','eb-sub',`主色相 ${P.hue}° · ${modes.find(m=>m[0]===mode)[1]} · 点色块复制`,body);
  const row=E('div','eb-row',null,body,'margin:8px 0');colors.forEach(c=>{const d=E('button',null,c,row,`flex:1;min-width:86px;height:104px;border:0;border-radius:14px;background:${c};color:${contrast(c,'#FFFFFF')>contrast(c,'#111111')?'#fff':'#111'};cursor:pointer;font-weight:700`);d.onclick=()=>ctx.copy(c);});
  const card=E('div','eb-card',null,body);E('b',null,'对比度检查（WCAG）',card);
  colors.forEach(c=>{const w=contrast(c,'#FFFFFF'),b=contrast(c,'#111111');E('div','eb-row',null,card).innerHTML=`<span style="width:18px;height:18px;border-radius:5px;background:${c};display:inline-block"></span><span>${c}</span><span class="eb-sub">对白 ${w.toFixed(2)}:1 ${w>=4.5?'AA通过':w>=3?'大字可用':'不足'} · 对黑 ${b.toFixed(2)}:1 ${b>=4.5?'AA通过':'不足'}</span>`;});
  outBox(body,':root{\n'+colors.map((c,i)=>`  --color-${i+1}: ${c};`).join('\n')+'\n}');}
 gen();return{update(p){Object.assign(P,p);gen();},destroy(){}};},

/* 19 screenshot-beautify */
'screenshot-beautify':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);let P=Object.assign({radius:24,shadow:28,padding:42},params||{}),img=null,bg=0,frame='phone',caption='我的截图';
 const bgs=[['#667eea','#764ba2'],['#11998e','#38ef7d'],['#fc4a1a','#f7b733'],['#232526','#414345'],['#ff9a9e','#fecfef']];
 BT(bar,'选截图',()=>pickImages(it=>{img=it.img;draw();},false),'pri');BT(bar,'内置图',()=>{const c=demoCanvas(520,920,21,'App Screenshot');img=new Image();img.onload=draw;img.src=c.toDataURL();});
 const fs=SEL(bar,[['phone','手机框'],['browser','浏览器框'],['none','无框']],frame);fs.onchange=()=>{frame=fs.value;draw();};
 BT(bar,'换背景',()=>{bg=(bg+1)%bgs.length;draw();});const cap=IN(bar,'标注文字',caption,'width:110px');cap.oninput=()=>{caption=cap.value;draw();};
 BT(bar,'导出 PNG',()=>cv.toBlob(b=>dl(b,'screenshot-beautified.png'),'image/png'));
 const cv=E('canvas',null,null,body,'width:100%;height:100%;display:block');cv.width=900;cv.height=620;
 function rr(g,x,y,w,h,rad){g.beginPath();g.moveTo(x+rad,y);g.arcTo(x+w,y,x+w,y+h,rad);g.arcTo(x+w,y+h,x,y+h,rad);g.arcTo(x,y+h,x,y,rad);g.arcTo(x,y,x+w,y,rad);g.closePath();}
 function draw(){const g=cv.getContext('2d'),W=cv.width,H=cv.height,gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,bgs[bg][0]);gr.addColorStop(1,bgs[bg][1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(!img){g.fillStyle='#fff';g.font='700 30px system-ui';g.textAlign='center';g.fillText('选截图或点内置图',W/2,H/2);return;}
  const pad=P.padding,availH=H-pad*2-56,scale=Math.min((W-pad*2)/img.naturalWidth,availH/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale,x=(W-w)/2,y=pad;
  g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=P.shadow;g.shadowOffsetY=P.shadow/3;
  if(frame==='phone'){rr(g,x-10,y-10,w+20,h+20,P.radius+12);g.fillStyle='#111';g.fill();}
  else if(frame==='browser'){rr(g,x-8,y-34,w+16,h+42,P.radius);g.fillStyle='#f4f4f5';g.fill();}
  else{rr(g,x,y,w,h,P.radius);g.fillStyle='#fff';g.fill();}g.restore();
  if(frame==='browser'){['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(x+8+i*22,y-17,6,0,7);g.fill();});}
  g.save();rr(g,x,y,w,h,P.radius);g.clip();g.drawImage(img,x,y,w,h);g.restore();
  if(frame==='phone'){g.fillStyle='#111';rr(g,W/2-42,y+2,84,18,9);g.fill();}
  g.fillStyle='rgba(255,255,255,.95)';g.font='700 26px system-ui';g.textAlign='center';g.fillText(caption,W/2,H-24);}
 draw();return{update(p){Object.assign(P,p);draw();},destroy(){}};},

/* 20 pdf-tool : images to PDF, hand-written bytes */
'pdf-tool':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);let pages=[],size='A4';
 BT(bar,'添加图片',()=>pickImages(it=>{pages.push({name:it.name,img:it.img,rot:0});render();}),'pri');
 BT(bar,'内置 3 页',()=>{for(let i=0;i<3;i++){const c=demoCanvas(800,1100,5+i*13,'Page '+(pages.length+1));const img=new Image();img.onload=()=>{pages.push({name:'page-'+(pages.length+1)+'.png',img,rot:0});render();};img.src=c.toDataURL();}});
 const ss=SEL(bar,[['A4','A4'],['Letter','Letter']],size);ss.onchange=()=>{size=ss.value;render();};
 BT(bar,'生成并下载 PDF',()=>{if(!pages.length)return ctx.toast('先添加图片页');dl(new Blob([buildPDF()],{type:'application/pdf'}),'images.pdf');ctx.toast('PDF 已生成（图片转 PDF）');});
 E('span','eb-sub','图片转 PDF · 本地生成',bar);
 function pageCanvas(p){const c=document.createElement('canvas'),swap=p.rot%180!==0;c.width=swap?p.img.naturalHeight:p.img.naturalWidth;c.height=swap?p.img.naturalWidth:p.img.naturalHeight;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.translate(c.width/2,c.height/2);g.rotate(p.rot*Math.PI/180);g.drawImage(p.img,-p.img.naturalWidth/2,-p.img.naturalHeight/2);return c;}
 function buildPDF(){const dims=size==='A4'?[595,842]:[612,792],enc=new TextEncoder(),chunks=[],offs=[];let len=0;const push=b=>{chunks.push(b);len+=b.length;};
  push(enc.encode('%PDF-1.4\n'));const n=pages.length,objs=[];
  const jpegs=pages.map(p=>{const c=pageCanvas(p),scale=Math.min(1,1400/Math.max(c.width,c.height));const c2=document.createElement('canvas');c2.width=Math.round(c.width*scale);c2.height=Math.round(c.height*scale);c2.getContext('2d').drawImage(c,0,0,c2.width,c2.height);
   const bin=atob(c2.toDataURL('image/jpeg',.86).split(',')[1]),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return{bytes,w:c2.width,h:c2.height};});
  // object ids: 1 catalog 2 pages, then per page: page, content, image
  const addObj=(id,head,stream)=>{offs[id]=len;push(enc.encode(`${id} 0 obj\n${head}\n`));if(stream){push(enc.encode('stream\n'));push(stream);push(enc.encode('\nendstream\n'));}push(enc.encode('endobj\n'));};
  addObj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  addObj(2,`<< /Type /Pages /Kids [${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] /Count ${n} >>`);
  pages.forEach((p,i)=>{const pid=3+i*3,cid=pid+1,iid=pid+2,j=jpegs[i],sc=Math.min(dims[0]/j.w,dims[1]/j.h),w=Math.round(j.w*sc),h=Math.round(j.h*sc),x=Math.round((dims[0]-w)/2),y=Math.round((dims[1]-h)/2);
   addObj(pid,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${dims[0]} ${dims[1]}] /Resources << /XObject << /Im${i} ${iid} 0 R >> >> /Contents ${cid} 0 R >>`);
   const content=`q ${w} 0 0 ${h} ${x} ${y} cm /Im${i} Do Q`;addObj(cid,`<< /Length ${content.length} >>`,enc.encode(content));
   addObj(iid,`<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.bytes.length} >>`,j.bytes);});
  const total=3+n*3,xref=len;let x=`xref\n0 ${total}\n0000000000 65535 f \n`;for(let i=1;i<total;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
  push(enc.encode(x+`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`));
  const out=new Uint8Array(len);let o=0;chunks.forEach(c=>{out.set(c,o);o+=c.length;});return out;}
 function render(){body.innerHTML='';E('div','eb-sub',`${pages.length} 页 · 纸张 ${size} · 可排序/旋转/删除，导出为图片型 PDF`,body);
  pages.forEach((p,i)=>{const card=E('div','eb-card eb-row',null,body);const im=E('img',null,null,card,`width:64px;height:80px;object-fit:cover;border-radius:8px;transform:rotate(${p.rot}deg)`);im.src=p.img.src;
   E('div',null,null,card).innerHTML=`<b>第 ${i+1} 页</b><div class="eb-sub">${esc(p.name)} · ${p.img.naturalWidth}×${p.img.naturalHeight} · 旋转 ${p.rot}°</div>`;
   BT(card,'上移',()=>{if(i>0){[pages[i-1],pages[i]]=[pages[i],pages[i-1]];render();}});BT(card,'下移',()=>{if(i<pages.length-1){[pages[i+1],pages[i]]=[pages[i],pages[i+1]];render();}});
   BT(card,'旋转',()=>{p.rot=(p.rot+90)%360;render();});BT(card,'删除',()=>{pages.splice(i,1);render();});});
  if(!pages.length)E('div','eb-card','添加多张图片，每张成为一页。PDF 字节由本地代码手写生成，不上传。',body);}
 render();return{update(){},destroy(){}};},

/* 21 physics-sandbox */
'physics-sandbox':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';body.style.overflow='hidden';
 let P=Object.assign({gravity:9,bounce:65},params||{}),bodies=[],links=[],raf=0,mode='ball',drag=null,linkFirst=null;
 BT(bar,'加圆',()=>add('ball'),'pri');BT(bar,'加方块',()=>add('box'));BT(bar,'连杆模式',b=>{mode=mode==='link'?'ball':'link';b.classList.toggle('on',mode==='link');ctx.toast(mode==='link'?'依次点两个物体建立连杆':'已退出连杆模式');});
 BT(bar,'爆炸冲击',()=>bodies.forEach(b=>{b.vx+=(Math.random()-.5)*14;b.vy-=6+Math.random()*8;}));BT(bar,'清空',()=>{bodies=[];links=[];});
 E('span','eb-sub','拖拽物体 · 点空白处投放',bar);
 const cv=E('canvas','eb-cv',null,body);let W=600,H=320;
 function add(type,x,y){bodies.push({type,x:x??(60+Math.random()*(W-120)),y:y??60,vx:(Math.random()-.5)*4,vy:0,r:16+Math.random()*16,a:Math.random(),va:(Math.random()-.5)*.1,hue:Math.random()*360});}
 for(let i=0;i<7;i++)add(i%3?'ball':'box',70+i*70,50+(i%3)*60);
 links.push({a:bodies[0],b:bodies[1],len:90});
 function pos(e){const rect=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return{x:t.clientX-rect.left,y:t.clientY-rect.top};}
 cv.onpointerdown=e=>{const p=pos(e),hit=[...bodies].reverse().find(b=>Math.hypot(b.x-p.x,b.y-p.y)<b.r+8);
  if(mode==='link'&&hit){if(!linkFirst){linkFirst=hit;ctx.toast('已选第一个，再点第二个');}else if(linkFirst!==hit){links.push({a:linkFirst,b:hit,len:Math.hypot(linkFirst.x-hit.x,linkFirst.y-hit.y)});linkFirst=null;ctx.toast('连杆已建立');}return;}
  if(hit)drag={b:hit,dx:hit.x-p.x,dy:hit.y-p.y};else add(Math.random()<.6?'ball':'box',p.x,p.y);};
 cv.onpointermove=e=>{if(drag){const p=pos(e);drag.b.vx=(p.x+drag.dx-drag.b.x)*.6;drag.b.vy=(p.y+drag.dy-drag.b.y)*.6;drag.b.x=p.x+drag.dx;drag.b.y=p.y+drag.dy;}};
 cv.onpointerup=cv.onpointerleave=()=>drag=null;
 function step(){const f=fitCanvas(cv);W=f.w;H=f.h;const g=f.g,rest=P.bounce/100;
  g.clearRect(0,0,W,H);g.strokeStyle='rgba(127,127,127,.25)';for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}
  bodies.forEach(b=>{if(drag&&drag.b===b)return;b.vy+=P.gravity*.035;b.x+=b.vx;b.y+=b.vy;b.a+=b.va;b.vx*=.995;
   if(b.y+b.r>H){b.y=H-b.r;b.vy*=-rest;b.vx*=.92;b.va=b.vx*.02;if(Math.abs(b.vy)<.4)b.vy=0;}
   if(b.y-b.r<0){b.y=b.r;b.vy*=-rest;}if(b.x-b.r<0){b.x=b.r;b.vx*=-rest;}if(b.x+b.r>W){b.x=W-b.r;b.vx*=-rest;}});
  for(let k=0;k<3;k++)links.forEach(L=>{const dx=L.b.x-L.a.x,dy=L.b.y-L.a.y,d=Math.hypot(dx,dy)||1,diff=(d-L.len)/d*.5;L.a.x+=dx*diff;L.a.y+=dy*diff;L.b.x-=dx*diff;L.b.y-=dy*diff;});
  for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){const a=bodies[i],b=bodies[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),min=a.r+b.r;
   if(d>0&&d<min){const nx=dx/d,ny=dy/d,ov=(min-d)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;const rvx=b.vx-a.vx,rvy=b.vy-a.vy,vn=rvx*nx+rvy*ny;
    if(vn<0){const imp=-(1+rest)*vn/2;a.vx-=imp*nx;a.vy-=imp*ny;b.vx+=imp*nx;b.vy+=imp*ny;}}}
  g.lineWidth=3;links.forEach(L=>{g.strokeStyle='#888';g.beginPath();g.moveTo(L.a.x,L.a.y);g.lineTo(L.b.x,L.b.y);g.stroke();});
  bodies.forEach(b=>{g.save();g.translate(b.x,b.y);g.rotate(b.a);g.fillStyle=hsl(b.hue,72,55);g.strokeStyle=linkFirst===b?'#f43f5e':'rgba(0,0,0,.2)';g.lineWidth=linkFirst===b?4:1;
   if(b.type==='ball'){g.beginPath();g.arc(0,0,b.r,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(-b.r*.35,-b.r*.35,b.r*.22,0,7);g.fill();}
   else{g.fillRect(-b.r,-b.r,b.r*2,b.r*2);g.strokeRect(-b.r,-b.r,b.r*2,b.r*2);}g.restore();});
  g.fillStyle=getComputedStyle(el).getPropertyValue('--sub')||'#888';g.font='12px system-ui';g.fillText(`物体 ${bodies.length} · 连杆 ${links.length} · 重力 ${P.gravity} · 弹性 ${P.bounce}%`,10,18);
  raf=requestAnimationFrame(step);}
 step();return{update(p){Object.assign(P,p);},destroy(){cancelAnimationFrame(raf);}};},

/* 22 ecosystem */
'ecosystem':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';body.style.overflow='hidden';
 let P=Object.assign({speed:3,rain:35},params||{}),raf=0,tick=0,weather='晴',paused=false;
 let plants=[],rabbits=[],foxes=[],drops=[];
 const reset=()=>{plants=Array.from({length:42},()=>({x:Math.random(),y:.55+Math.random()*.42,s:.3+Math.random()*.7}));rabbits=Array.from({length:9},()=>mk(.35));foxes=Array.from({length:3},()=>mk(.6));};
 function mk(sp){return{x:Math.random(),y:.58+Math.random()*.36,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp*.4,e:60+Math.random()*40};}
 ['晴','雨','雪','旱'].forEach(w=>CH(bar,w,b=>{weather=w;[...bar.querySelectorAll('.eb-chip')].forEach(x=>x.classList.toggle('on',x===b));if(w==='雨')P.rain=Math.max(P.rain,60);},w==='晴'));
 BT(bar,'暂停/继续',()=>paused=!paused);BT(bar,'重置生态',reset);const stat=E('span','eb-sub','',bar);
 const cv=E('canvas','eb-cv',null,body);reset();
 function nearest(list,a){let best=null,bd=9;list.forEach(o=>{const d=Math.hypot(o.x-a.x,o.y-a.y);if(d<bd){bd=d;best=o;}});return{best,bd};}
 function step(){const{W,H,g}=fitCanvas(cv);
  if(!paused)for(let s=0;s<P.speed;s++){tick++;
   const grow=(weather==='雨'?.004:weather==='旱'?-.001:.0016)*(0.4+P.rain/70);
   plants.forEach(p=>p.s=clamp(p.s+grow*(Math.random()<.3?1:0),0,1.2));
   if(Math.random()<.01&&plants.length<90)plants.push({x:Math.random(),y:.55+Math.random()*.42,s:.15});
   rabbits.forEach(rb=>{rb.e-=.035;const{best,bd}=nearest(plants.filter(p=>p.s>.25),rb),threat=nearest(foxes,rb);
    if(threat.bd<.16){rb.vx+=(rb.x-threat.best.x)*.02;rb.vy+=(rb.y-threat.best.y)*.01;}
    else if(best){rb.vx+=(best.x-rb.x)*.004;rb.vy+=(best.y-rb.y)*.002;if(bd<.025&&best.s>.2){best.s-=.25;rb.e=Math.min(100,rb.e+16);}}
    rb.vx=clamp(rb.vx,-.006,.006);rb.vy=clamp(rb.vy,-.003,.003);rb.x=clamp(rb.x+rb.vx,.02,.98);rb.y=clamp(rb.y+rb.vy,.55,.97);
    if(rb.e>92&&rabbits.length<26&&Math.random()<.01){rb.e=55;rabbits.push(mk(.35));}});
   rabbits=rabbits.filter(rb=>rb.e>0);
   foxes.forEach(fx=>{fx.e-=.045;const{best,bd}=nearest(rabbits,fx);if(best){fx.vx+=(best.x-fx.x)*.005;fx.vy+=(best.y-fx.y)*.003;
     if(bd<.028){rabbits.splice(rabbits.indexOf(best),1);fx.e=Math.min(100,fx.e+34);}}
    fx.vx=clamp(fx.vx,-.007,.007);fx.vy=clamp(fx.vy,-.0035,.0035);fx.x=clamp(fx.x+fx.vx,.02,.98);fx.y=clamp(fx.y+fx.vy,.55,.97);
    if(fx.e>94&&foxes.length<8&&Math.random()<.006){fx.e=55;foxes.push(mk(.6));}});
   foxes=foxes.filter(f=>f.e>0);if(!rabbits.length&&Math.random()<.005)rabbits.push(mk(.35));if(!foxes.length&&Math.random()<.002)foxes.push(mk(.6));}
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,weather==='雨'?'#5b6b7f':weather==='雪'?'#aebfd0':'#8ec9ee');sky.addColorStop(.55,'#dff3ff');sky.addColorStop(.56,weather==='雪'?'#eef4f8':weather==='旱'?'#c9b078':'#69b96a');sky.addColorStop(1,weather==='雪'?'#dbe7ef':'#3f8f4f');
  g.fillStyle=sky;g.fillRect(0,0,W,H);g.fillStyle=weather==='晴'?'#ffd94d':'#d7dee6';g.beginPath();g.arc(W-52,48,26,0,7);g.fill();
  plants.forEach(p=>{const x=p.x*W,y=p.y*H,h=10+p.s*34;g.strokeStyle='#2e7d32';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();g.fillStyle=p.s>.7?'#43a047':'#81c784';g.beginPath();g.arc(x,y-h,4+p.s*7,0,7);g.fill();});
  const animal=(a,c,ear)=>{const x=a.x*W,y=a.y*H;g.fillStyle=c;g.beginPath();g.ellipse(x,y,13,8,0,0,7);g.fill();g.beginPath();g.arc(x+(a.vx>=0?12:-12),y-6,6,0,7);g.fill();
   g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(x+(a.vx>=0?10:-10),y-10);g.lineTo(x+(a.vx>=0?8:-8),y-10-ear);g.stroke();g.fillStyle='#222';g.fillRect(x-10,y+7,4,6);g.fillRect(x+7,y+7,4,6);};
  rabbits.forEach(a=>animal(a,'#f5f5f5',12));foxes.forEach(a=>animal(a,'#e67e22',7));
  if(weather==='雨'||weather==='雪'){const n=weather==='雨'?P.rain*2:70;if(drops.length<n)drops.push({x:Math.random()*W,y:Math.random()*H});drops=drops.slice(0,n);
   g.strokeStyle=weather==='雨'?'rgba(70,130,220,.7)':'#fff';g.lineWidth=weather==='雨'?1.5:3;drops.forEach(d=>{d.y+=weather==='雨'?9:2;d.x+=weather==='雨'?-2:Math.sin(tick/20+d.y)*.6;if(d.y>H){d.y=0;d.x=Math.random()*W;}g.beginPath();g.moveTo(d.x,d.y);g.lineTo(d.x+(weather==='雨'?-3:0),d.y+(weather==='雨'?11:3));g.stroke();});}
  stat.textContent=`第 ${Math.floor(tick/60)} 天 · 植物 ${plants.length} · 兔 ${rabbits.length} · 狐 ${foxes.length} · ${weather} · 降雨 ${P.rain}`;
  raf=requestAnimationFrame(step);}
 step();return{update(p){Object.assign(P,p);},destroy(){cancelAnimationFrame(raf);}};},

/* 23 gravity-board */
'gravity-board':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';body.style.overflow='hidden';
 let P=Object.assign({gravity:8,particles:220},params||{}),raf=0,dir=90,lines=[],cur=null,parts=[];
 BT(bar,'清空轨道',()=>lines=[]);BT(bar,'重置粒子',()=>init());BT(bar,'保存 PNG',()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.fillStyle='#0b1020';g.fillRect(0,0,c.width,c.height);g.drawImage(cv,0,0);c.toBlob(b=>dl(b,'gravity-board.png'));});
 [['↓','下'],['↑','上'],['←','左'],['→','右']].forEach((d,i)=>CH(bar,'重力'+d[0],b=>{dir=[90,-90,180,0][i];[...bar.querySelectorAll('.eb-chip')].forEach(x=>x.classList.toggle('on',x===b));},i===0));
 E('span','eb-sub','按住拖动画轨道线',bar);
 const cv=E('canvas','eb-cv',null,body,'background:#0b1020');let W=600,H=320;
 function init(){parts=Array.from({length:P.particles},()=>({x:Math.random()*W,y:Math.random()*H*.6,vx:(Math.random()-.5)*1.5,vy:0,hue:180+Math.random()*140}));}
 init();
 const pos=e=>{const rect=cv.getBoundingClientRect();return{x:e.clientX-rect.left,y:e.clientY-rect.top};};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);cur=[pos(e)];lines.push(cur);};
 cv.onpointermove=e=>{if(cur)cur.push(pos(e));};cv.onpointerup=()=>cur=null;
 function step(){const f=fitCanvas(cv);W=f.w;H=f.h;const g=f.g;g.fillStyle='rgba(11,16,32,.32)';g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.lineCap='round';lines.forEach(l=>{g.beginPath();l.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();});
  const gx=Math.cos(dir*Math.PI/180)*P.gravity*.02,gy=Math.sin(dir*Math.PI/180)*P.gravity*.02;
  if(parts.length!==P.particles)init();
  parts.forEach(p=>{p.vx+=gx;p.vy+=gy;
   for(const l of lines)for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],dx=b.x-a.x,dy=b.y-a.y,len2=dx*dx+dy*dy||1;let t=((p.x-a.x)*dx+(p.y-a.y)*dy)/len2;t=clamp(t,0,1);
    const cx=a.x+dx*t,cy=a.y+dy*t,d=Math.hypot(p.x-cx,p.y-cy);if(d<7&&d>0){const nx=(p.x-cx)/d,ny=(p.y-cy)/d,vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=1.75*vn*nx;p.vy-=1.75*vn*ny;p.vx*=.96;p.vy*=.96;}p.x=cx+nx*7;p.y=cy+ny*7;}}
   p.x+=p.vx;p.y+=p.vy;
   if(p.x<3||p.x>W-3)p.vx*=-.8;if(p.y<3||p.y>H-3)p.vy*=-.8;p.x=clamp(p.x,3,W-3);p.y=clamp(p.y,3,H-3);
   if(Math.abs(p.vx)+Math.abs(p.vy)<.08&&(p.y>H-8||p.y<8)){p.x=Math.random()*W;p.y=dir===90?8:H-8;p.vx=(Math.random()-.5)*2;p.vy=0;}
   g.fillStyle=hsl(p.hue,90,68);g.beginPath();g.arc(p.x,p.y,2.4,0,7);g.fill();});
  g.fillStyle='#cbd5e1';g.font='12px system-ui';g.fillText(`粒子 ${P.particles} · 重力 ${P.gravity} · 轨道 ${lines.length} 条`,10,18);
  raf=requestAnimationFrame(step);}
 step();return{update(p){Object.assign(P,p);},destroy(){cancelAnimationFrame(raf);}};},

/* 24 pixel-garden */
'pixel-garden':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';body.style.overflow='hidden';
 let P=Object.assign({growth:5},params||{}),raf=0,t=0,night=false,season='春',seed=42,plants=[];
 const seasons=['春','夏','秋','冬'];seasons.forEach(s=>CH(bar,s+'季',b=>{season=s;[...bar.querySelectorAll('.eb-chip')].forEach(x=>x.classList.toggle('on',x===b));},s==='春'));
 BT(bar,'昼/夜',b=>{night=!night;b.classList.toggle('on',night);});BT(bar,'重新播种',()=>{seed=Math.floor(Math.random()*99999);make();});
 BT(bar,'导出 PNG',()=>cv.toBlob(b=>dl(b,'pixel-garden.png'),'image/png'));
 const cv=E('canvas','eb-cv',null,body);
 function make(){let s=seed;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  plants=Array.from({length:26},(_,i)=>({x:.03+rnd()*.94,row:i%3,h:.45+rnd()*.8,hue:rnd()*360,type:Math.floor(rnd()*3),ph:rnd()*6}));}
 make();
 function step(){t+=.016*P.growth/3;const{W,H,g}=fitCanvas(cv),px=Math.max(4,Math.floor(W/110));
  const sky=night?['#0b1026','#1d2a52']:season==='冬'?['#b8cfe0','#e8f2f8']:['#79c7ee','#dff5ff'];
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(night){g.fillStyle='#fff';for(let i=0;i<70;i++)g.fillRect((i*97)%W,(i*57)%(H*.5),2,2);g.fillStyle='#f8e7a1';g.beginPath();g.arc(W-56,50,22,0,7);g.fill();g.fillStyle=sky[0];g.beginPath();g.arc(W-46,44,19,0,7);g.fill();}
  else{g.fillStyle='#ffd94d';g.beginPath();g.arc(W-56,50,24,0,7);g.fill();}
  const ground=season==='冬'?'#eef5f9':season==='秋'?'#9a7b3f':'#4d9b57';g.fillStyle=ground;g.fillRect(0,H*.72,W,H*.28);
  g.fillStyle=season==='冬'?'#d7e6ef':'rgba(0,0,0,.12)';for(let i=0;i<40;i++)g.fillRect((i*83)%W,H*.74+(i*29)%(H*.22),px*2,px);
  const leaf=season==='秋'?'#d9822b':season==='冬'?'#7fa8a0':'#2e8b47',flowerHue=season==='秋'?25:season==='冬'?210:null;
  [...plants].sort((a,b)=>a.row-b.row).forEach(p=>{const baseY=H*(.78+p.row*.09),prog=clamp((t*.12+p.ph*.08)%1.4,0,1),hgt=H*.34*p.h*prog,x=p.x*W+Math.sin(t+p.ph)*2;
   g.fillStyle=leaf;for(let y=0;y<hgt;y+=px)g.fillRect(x-px/2,baseY-y,px,px);
   const topY=baseY-hgt;if(prog>.45){g.fillStyle=leaf;g.fillRect(x-px*2.2,topY+px*2,px*2,px);g.fillRect(x+px*.4,topY+px*3.4,px*2,px);}
   if(prog>.75){const fh=flowerHue??p.hue;g.fillStyle=hsl(fh,82,night?58:64);
    if(p.type===0){[[-1,0],[1,0],[0,-1],[0,1]].forEach(o=>g.fillRect(x+o[0]*px*1.4-px/2,topY+o[1]*px*1.4-px/2,px*1.3,px*1.3));g.fillStyle='#ffd94d';g.fillRect(x-px/2,topY-px/2,px,px);}
    else if(p.type===1){g.beginPath();g.arc(x,topY,px*1.7,0,7);g.fill();}
    else{g.fillRect(x-px,topY-px*2.2,px*2,px*2.6);}}});
  if(season==='冬'){g.fillStyle='#fff';for(let i=0;i<60;i++)g.fillRect((i*61+t*22)%W,(i*43+t*36)%H,3,3);}
  if(season==='秋'){g.fillStyle='#e39a3b';for(let i=0;i<26;i++)g.fillRect((i*79+t*18)%W,(i*47+t*24)%H,5,3);}
  g.fillStyle=night?'#e2e8f0':'#17324a';g.font='700 13px system-ui';g.fillText(`${season}季 · ${night?'夜晚':'白天'} · 生长速度 ${P.growth}`,10,20);
  raf=requestAnimationFrame(step);}
 step();return{update(p){Object.assign(P,p);},destroy(){cancelAnimationFrame(raf);}};},

/* 25 campus-market */
'campus-market':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 let goods=store.get('campus-goods',null)||[
  {id:1,t:'高等数学教材 第七版',c:'教材',p:28,s:'在售',fav:false,d:'九成新，有少量笔记',hue:210},
  {id:2,t:'宿舍小风扇 USB充电',c:'电器',p:35,s:'在售',fav:true,d:'三档风力，续航一晚',hue:160},
  {id:3,t:'山地自行车 26寸',c:'出行',p:260,s:'已预约',fav:false,d:'刚换刹车片，校内自提',hue:20},
  {id:4,t:'机械键盘 青轴',c:'数码',p:120,s:'在售',fav:false,d:'87键，灯效正常',hue:280},
  {id:5,t:'四六级真题全套',c:'教材',p:18,s:'在售',fav:false,d:'含听力音频码',hue:45},
  {id:6,t:'瑜伽垫 8mm',c:'生活',p:22,s:'已完成',fav:false,d:'已售出示例',hue:330}];
 let wants=store.get('campus-wants',[{t:'求购二手显示器 24寸',p:300},{t:'求购考研英语资料',p:50}]);
 let q='',cat='全部',tab='商品',chats={};
 const save=()=>{store.set('campus-goods',goods);store.set('campus-wants',wants);};
 ['商品','发布','求购','收藏'].forEach(x=>CH(bar,x,b=>{tab=x;[...bar.querySelectorAll('.eb-chip')].forEach(y=>y.classList.toggle('on',y===b));render();},x===tab));
 const search=IN(bar,'搜索商品','', 'flex:1;min-width:100px');search.oninput=()=>{q=search.value;if(tab!=='商品')tab='商品';render();};
 function chat(g){modal(r,'和卖家聊 · '+g.t,bd=>{const log=E('div',null,null,bd,'max-height:180px;overflow:auto;margin-bottom:8px');
   const msgs=chats[g.id]||(chats[g.id]=[{me:false,x:'你好，东西还在的，校内可自提。'}]);
   const draw=()=>{log.innerHTML='';msgs.forEach(m=>E('div',null,m.x,log,`max-width:82%;margin:6px ${m.me?'0 6px auto':'auto 6px 0'};padding:8px 11px;border-radius:13px;background:${m.me?'var(--acc)':'var(--card2)'};color:${m.me?'#fff':'var(--ink)'}`));log.scrollTop=9999;};
   draw();const row=E('div','eb-row',null,bd),inp=IN(row,'输入消息','','flex:1');
   const send=()=>{if(!inp.value.trim())return;msgs.push({me:true,x:inp.value});inp.value='';draw();setTimeout(()=>{msgs.push({me:false,x:'可以的，你预约后我们约时间地点见面交易。'});draw();},600);};
   BT(row,'发送',send,'pri');inp.onkeydown=e=>{if(e.key==='Enter')send();};});}
 function card(g,parent){const c=E('div','eb-card',null,parent);
  E('div',null,g.t.slice(0,2),c,`height:74px;border-radius:10px;background:linear-gradient(135deg,${hsl(g.hue,70,62)},${hsl(g.hue+50,70,45)});color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800`);
  c.innerHTML+=`<div style="margin-top:6px"><b>${esc(g.t)}</b></div><div class="eb-sub">${esc(g.d||'')}</div><div class="eb-row" style="margin:4px 0"><b style="color:var(--acc);font-size:17px">¥${g.p}</b><span class="eb-tag">${g.c}</span><span class="eb-tag ${g.s==='在售'?'on':''}">${g.s}</span></div>`;
  const row=E('div','eb-row',null,c);
  BT(row,g.fav?'已收藏':'收藏',()=>{g.fav=!g.fav;save();render();});
  BT(row,'聊天',()=>chat(g));
  if(g.s==='在售')BT(row,'预约购买',()=>{g.s='已预约';save();ctx.toast('已预约，状态：在售 → 已预约');render();},'pri');
  else if(g.s==='已预约'){BT(row,'确认完成',()=>{g.s='已完成';save();ctx.toast('交易完成');render();},'pri');BT(row,'取消预约',()=>{g.s='在售';save();render();});}
  else E('span','eb-sub','交易已结束',row);}
 function render(){body.innerHTML='';
  if(tab==='发布'){const c=E('div','eb-card',null,body);E('b',null,'发布闲置',c);
   const t=IN(c,'商品标题','','width:100%;margin:6px 0'),p=IN(c,'价格（元）','','width:100%;margin:6px 0');p.type='number';
   const cs=SEL(c,[['教材','教材'],['数码','数码'],['电器','电器'],['生活','生活'],['出行','出行']]);const d=IN(c,'描述：成色、取货方式','','width:100%;margin:6px 0');
   BT(c,'发布',()=>{if(!t.value.trim()||!(+p.value>0))return ctx.toast('填标题和有效价格');goods.unshift({id:Date.now(),t:t.value,c:cs.value,p:+p.value,s:'在售',fav:false,d:d.value,hue:Math.random()*360});save();tab='商品';ctx.toast('发布成功');render();},'pri');return;}
  if(tab==='求购'){const c=E('div','eb-card',null,body);E('b',null,'发布求购',c);const t=IN(c,'想买什么','','width:100%;margin:6px 0'),p=IN(c,'预算','','width:100%;margin:6px 0');p.type='number';
   BT(c,'发布求购',()=>{if(!t.value.trim())return ctx.toast('写明想买什么');wants.unshift({t:t.value,p:+p.value||0});save();render();},'pri');
   wants.forEach((w,i)=>{const row=E('div','eb-card eb-row',null,body);row.innerHTML=`<b>${esc(w.t)}</b><span class="eb-tag">预算 ¥${w.p}</span>`;BT(row,'我有货，联系',()=>ctx.toast('已通知求购者（演示）'));BT(row,'删除',()=>{wants.splice(i,1);save();render();});});return;}
  const cats=['全部','教材','数码','电器','生活','出行'],row=E('div','eb-row',null,body,'margin-bottom:8px');
  cats.forEach(x=>CH(row,x,b=>{cat=x;render();},x===cat));
  let list=goods.filter(g=>(cat==='全部'||g.c===cat)&&(g.t.includes(q)||g.d.includes(q)));
  if(tab==='收藏')list=list.filter(g=>g.fav);
  E('div','eb-sub',`${list.length} 件 · 数据存本机 localStorage`,body);
  const grid=E('div','eb-grid',null,body,'margin-top:6px');list.forEach(g=>card(g,grid));
  if(!list.length)E('div','eb-card',tab==='收藏'?'还没有收藏，点商品上的收藏。':'没有符合条件的商品。',body);}
 render();return{update(){},destroy(){}};},

/* 26 food-order */
'food-order':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';
 const menu=[{c:'招牌',items:[['黄焖鸡米饭',22,['微辣','中辣','不辣']],['番茄牛腩饭',26,['大份','小份']],['香菇滑鸡饭',21,['加蛋','不加蛋']]]},
  {c:'面食',items:[['兰州拉面',16,['细面','宽面']],['重庆小面',15,['微辣','麻辣']],['葱油拌面',13,['加煎蛋','原味']]]},
  {c:'小吃',items:[['炸鸡排',14,['甘梅','孜然','原味']],['薯条',10,['大份','小份']],['卤蛋',3,['一个','两个']]]},
  {c:'饮品',items:[['柠檬茶',9,['少冰','去冰','正常冰']],['珍珠奶茶',12,['三分糖','五分糖','全糖']],['酸梅汤',7,['冰镇','常温']]]}];
 let cart=[]; // {name,spec,price,qty}
 E('b',null,'校园食堂 · 演示店',bar);E('span','eb-sub','满30减5 · 满50减12',bar);
 const cartBtn=BT(bar,'购物车 ¥0',openCart,'pri');
 const wrap=E('div',null,null,body,'display:flex;height:100%');
 const nav=E('div',null,null,wrap,'width:76px;flex:none;overflow:auto;background:var(--card2);border-right:1px solid var(--line)');
 const list=E('div',null,null,wrap,'flex:1;overflow:auto;padding:10px;scroll-behavior:smooth');
 const navBtns=menu.map((g,i)=>{const b=E('button',null,g.c,nav,'display:block;width:100%;min-height:48px;border:0;background:transparent;color:var(--ink);cursor:pointer');b.onclick=()=>{document.getElementById('eb-food-'+i).scrollIntoView({behavior:'smooth'});};return b;});
 menu.forEach((g,i)=>{const sec=E('div',null,null,list);sec.id='eb-food-'+i;E('b',null,g.c,sec);
  g.items.forEach(([name,price,specs])=>{const c=E('div','eb-card eb-row',null,sec,'margin-top:6px');
   E('div',null,name.slice(0,1),c,`width:52px;height:52px;border-radius:12px;background:linear-gradient(135deg,${hsl(name.length*47,75,60)},${hsl(name.length*47+60,75,45)});color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;flex:none`);
   const mid=E('div',null,null,c,'flex:1');mid.innerHTML=`<b>${name}</b><div class="eb-sub">月售 ${300+name.length*137} · 好评 ${92+name.length%7}%</div><b style="color:var(--acc)">¥${price}</b>`;
   BT(c,'选规格',()=>pickSpec(name,price,specs),'pri');});});
 list.onscroll=()=>{let cur=0;menu.forEach((g,i)=>{const s=document.getElementById('eb-food-'+i);if(s&&s.offsetTop-list.scrollTop<90)cur=i;});
  navBtns.forEach((b,i)=>{b.style.background=i===cur?'var(--card)':'transparent';b.style.fontWeight=i===cur?'700':'400';b.style.color=i===cur?'var(--acc)':'var(--ink)';});};
 list.onscroll();
 function pickSpec(name,price,specs){modal(r,name,bd=>{let spec=specs[0],qty=1;const row=E('div','eb-row',null,bd);
   specs.forEach((s,i)=>CH(row,s,b=>{spec=s;[...row.children].forEach(x=>x.classList.toggle('on',x===b));},i===0));
   const qr=E('div','eb-row',null,bd,'margin:10px 0');const qlab=E('b',null,'数量 1',qr);
   BT(qr,'-',()=>{qty=Math.max(1,qty-1);qlab.textContent='数量 '+qty;});BT(qr,'+',()=>{qty++;qlab.textContent='数量 '+qty;});
   BT(bd,`加入购物车 ¥${price}`,()=>{const ex=cart.find(x=>x.name===name&&x.spec===spec);if(ex)ex.qty+=qty;else cart.push({name,spec,price,qty});sync();bd.closest('.eb-modal').remove();ctx.toast('已加入购物车');},'pri');},'bottom');}
 const total=()=>cart.reduce((s,x)=>s+x.price*x.qty,0),discount=()=>total()>=50?12:total()>=30?5:0;
 function sync(){cartBtn.textContent=`购物车 ¥${total()-discount()}（${cart.reduce((s,x)=>s+x.qty,0)}件）`;}
 function openCart(){modal(r,'购物车',bd=>{const draw=()=>{bd.innerHTML='';
   if(!cart.length){E('div','eb-sub','购物车是空的，先选几样吃的。',bd);return;}
   cart.forEach((x,i)=>{const row=E('div','eb-row',null,bd,'padding:6px 0;border-bottom:1px solid var(--line)');
    E('div',null,null,row,'flex:1').innerHTML=`<b>${x.name}</b> <span class="eb-sub">${x.spec}</span><div>¥${x.price*x.qty}</div>`;
    BT(row,'-',()=>{x.qty--;if(x.qty<1)cart.splice(i,1);sync();draw();});E('b',null,String(x.qty),row);BT(row,'+',()=>{x.qty++;sync();draw();});});
   const t=total(),d=discount(),fee=t>=25?0:3;
   E('div',null,null,bd,'margin:10px 0').innerHTML=`小计 ¥${t} · 满减 -¥${d} · 配送费 ¥${fee}${fee?'（满25免配送）':''}<br><b style="font-size:17px">应付 ¥${t-d+fee}</b>${t<30?`<div class="eb-sub">再买 ¥${30-t} 可享满30减5</div>`:t<50?`<div class="eb-sub">再买 ¥${50-t} 可享满50减12</div>`:''}`;
   BT(bd,'确认下单（演示，不真实支付）',()=>{bd.closest('.eb-modal').remove();progress(t-d+fee);cart=[];sync();},'pri');};draw();},'bottom');}
 function progress(amount){modal(r,'订单已确认 ¥'+amount,bd=>{const steps=['商家接单','制作中','骑手取餐','配送中','已送达'];let i=0;
   const box=E('div',null,null,bd);const draw=()=>{box.innerHTML='';steps.forEach((s,j)=>E('div',null,(j<i?'已完成 · ':j===i?'进行中 · ':'待进行 · ')+s,box,`padding:9px;border-radius:10px;margin:5px 0;background:${j===i?'var(--card2)':'transparent'};color:${j<=i?'var(--ink)':'var(--sub)'};font-weight:${j===i?'700':'400'}`));};
   draw();const iv=setInterval(()=>{i++;if(i>=steps.length){clearInterval(iv);ctx.toast('演示订单已送达');}draw();},1100);
   E('div','eb-sub','配送进度为本地演示动画，不产生真实订单。',bd);});}
 sync();return{update(){},destroy(){}};},

/* 27 travel-plan */
'travel-plan':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 let plan=store.get('travel-plan',null)||{spots:[{n:'杭州东站集合',t:'15:30',c:0,done:true},{n:'酒店入住',t:'16:30',c:652,done:false},{n:'灵隐寺',t:'08:00',c:75,done:false},{n:'西湖断桥',t:'15:00',c:0,done:false}],checks:[['身份证',true],['充电宝',false],['雨伞',false],['换洗衣物',false]]};
 const save=()=>store.set('travel-plan',plan);
 E('b',null,'旅行规划',bar);const sum=E('span','eb-sub','',bar);BT(bar,'复制行程',()=>ctx.copy(plan.spots.map((s,i)=>`${i+1}. ${s.t} ${s.n}（¥${s.c}）`).join('\n')+`\n预算合计 ¥${plan.spots.reduce((a,s)=>a+s.c,0)}`));
 function render(){body.innerHTML='';const total=plan.spots.reduce((a,s)=>a+s.c,0);sum.textContent=`预算合计 ¥${total} · ${plan.spots.filter(s=>s.done).length}/${plan.spots.length} 已完成`;
  const add=E('div','eb-card eb-row',null,body);const n=IN(add,'地点/事项','','flex:2;min-width:110px'),t=IN(add,'时间 09:00','','width:96px'),c=IN(add,'预算','','width:76px');c.type='number';
  BT(add,'添加行程',()=>{if(!n.value.trim())return ctx.toast('填地点');plan.spots.push({n:n.value,t:t.value||'09:00',c:+c.value||0,done:false});save();render();},'pri');
  plan.spots.forEach((s,i)=>{const card=E('div','eb-card eb-row',null,body);card.draggable=true;
   card.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i));
   card.ondragover=e=>e.preventDefault();card.ondrop=e=>{e.preventDefault();const from=+e.dataTransfer.getData('text/plain');const[m]=plan.spots.splice(from,1);plan.spots.splice(i,0,m);save();render();};
   const chk=E('input',null,null,card,'width:22px;height:22px');chk.type='checkbox';chk.checked=s.done;chk.onchange=()=>{s.done=chk.checked;save();render();};
   E('div',null,null,card,'flex:1;min-width:110px').innerHTML=`<b style="${s.done?'text-decoration:line-through;color:var(--sub)':''}">${esc(s.n)}</b><div class="eb-sub">${esc(s.t)} · 预算 ¥${s.c} · 可拖动排序</div>`;
   BT(card,'上移',()=>{if(i>0){[plan.spots[i-1],plan.spots[i]]=[plan.spots[i],plan.spots[i-1]];save();render();}});
   BT(card,'下移',()=>{if(i<plan.spots.length-1){[plan.spots[i+1],plan.spots[i]]=[plan.spots[i],plan.spots[i+1]];save();render();}});
   BT(card,'删除',()=>{plan.spots.splice(i,1);save();render();});});
  const ck=E('div','eb-card',null,body);E('b',null,'出行清单',ck);
  plan.checks.forEach((item,i)=>{const row=E('label','eb-row',null,ck,'min-height:40px;cursor:pointer');const box=E('input',null,null,row,'width:20px;height:20px');box.type='checkbox';box.checked=item[1];
   box.onchange=()=>{item[1]=box.checked;save();render();};E('span',null,item[0],row,item[1]?'text-decoration:line-through;color:var(--sub)':'');
   BT(row,'删除',e=>{e.preventDefault();plan.checks.splice(i,1);save();render();});});
  const row=E('div','eb-row',null,ck),inp=IN(row,'新增清单项','','flex:1');
  BT(row,'添加',()=>{if(inp.value.trim()){plan.checks.push([inp.value.trim(),false]);save();render();}});
  E('div','eb-sub','行程与清单保存在本机 localStorage，刷新不丢。',body);}
 render();return{update(){},destroy(){}};},

/* 28 booking */
'booking':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 const services=['自习室座位','羽毛球场','理发','健身私教','心理咨询'];
 let svc=services[0],day=0,slot=null,mine=store.get('booking-mine',[]),taken=store.get('booking-taken',{});
 const slots=['09:00','10:30','13:00','14:30','16:00','19:00'];
 const save=()=>{store.set('booking-mine',mine);store.set('booking-taken',taken);};
 const dateOf=i=>{const d=new Date();d.setDate(d.getDate()+i);return d;};
 const key=()=>svc+'|'+dateOf(day).toDateString()+'|'+slot;
 const left=(s)=>{const base=2+((svc.length+s.length+day)%4);return base-(taken[svc+'|'+dateOf(day).toDateString()+'|'+s]||0);};
 E('b',null,'在线预约',bar);E('span','eb-sub','名额实时增减 · 本地演示数据',bar);
 function render(){body.innerHTML='';
  const sr=E('div','eb-row',null,body);services.forEach(s=>CH(sr,s,()=>{svc=s;slot=null;render();},s===svc));
  E('b',null,'选择日期（未来 14 天）',body,'display:block;margin:10px 0 6px');
  const dr=E('div','eb-row',null,body,'flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px');
  for(let i=0;i<14;i++){const d=dateOf(i),b=CH(dr,`${d.getMonth()+1}/${d.getDate()} ${'日一二三四五六'[d.getDay()]}`,()=>{day=i;slot=null;render();},i===day);b.style.flex='none';}
  E('b',null,'选择时间段',body,'display:block;margin:10px 0 6px');
  const tr=E('div','eb-grid',null,body);
  slots.forEach(s=>{const l=left(s),b=BT(tr,`${s} · 余 ${Math.max(0,l)}`,()=>{if(l>0){slot=s;render();}},slot===s?'on':'');b.disabled=l<=0;if(l<=0)b.textContent=s+' · 已满';});
  const name=IN(body,'预约人姓名','','width:100%;margin:10px 0');
  BT(body,'确认预约',()=>{if(!slot)return ctx.toast('先选时间段');if(left(slot)<=0)return ctx.toast('该时段已满');
   taken[key()]=(taken[key()]||0)+1;mine.unshift({id:Date.now(),svc,date:dateOf(day).toLocaleDateString(),slot,name:name.value||'我',k:key()});save();ctx.toast('预约成功');slot=null;render();},'pri');
  E('b',null,'我的预约',body,'display:block;margin:14px 0 6px');
  if(!mine.length)E('div','eb-sub','暂无预约。',body);
  mine.forEach((m,i)=>{const row=E('div','eb-card eb-row',null,body);row.innerHTML=`<div style="flex:1"><b>${esc(m.svc)}</b><div class="eb-sub">${m.date} ${m.slot} · ${esc(m.name)}</div></div>`;
   BT(row,'取消预约',()=>{taken[m.k]=Math.max(0,(taken[m.k]||1)-1);mine.splice(i,1);save();ctx.toast('已取消，名额已释放');render();});});}
 render();return{update(){},destroy(){}};},

/* 29 prd-generator (local rules) */
'prd-generator':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 E('b',null,'产品需求生成器',bar);E('span','eb-tag','本地规则生成 · 非 AI',bar);
 let sel={type:'工具类小程序',user:'大学生',platform:'微信小程序',feats:new Set(['搜索筛选','收藏','表单提交'])};
 const groups=[['type','产品类型',['工具类小程序','电商商城','内容社区','预约服务','效率工具','校园服务']],
  ['user','目标用户',['大学生','上班族','商家','家长','创作者']],
  ['platform','平台',['微信小程序','移动 Web','桌面 Web','双端']]];
 function render(){body.innerHTML='';
  const name=IN(body,'产品名称，如：校易集','校易集','width:100%');const idea=IN(body,'一句话想法，如：校园二手交易','校园二手交易','width:100%;margin:6px 0');
  groups.forEach(([k,label,opts])=>{E('b',null,label,body,'display:block;margin:8px 0 5px');const row=E('div','eb-row',null,body);
   opts.forEach(o=>CH(row,o,()=>{sel[k]=o;renderKeep(name.value,idea.value);},sel[k]===o));});
  E('b',null,'核心功能（多选）',body,'display:block;margin:8px 0 5px');const fr=E('div','eb-row',null,body);
  ['搜索筛选','收藏','表单提交','购物车','在线支付','消息通知','数据统计','地图定位','图片上传','评价'].forEach(f=>CH(fr,f,()=>{sel.feats.has(f)?sel.feats.delete(f):sel.feats.add(f);renderKeep(name.value,idea.value);},sel.feats.has(f)));
  const out=E('div',null,null,body,'margin-top:10px');
  BT(body,'生成需求文档',()=>{const txt=gen(name.value||'未命名产品',idea.value);out.innerHTML='';outBox(out,txt);BT(out,'复制全文',()=>ctx.copy(txt),'pri');},'pri');
  function renderKeep(n,i){const nv=n,iv=i;render();const ins=body.querySelectorAll('input');ins[0].value=nv;ins[1].value=iv;}}
 function gen(name,idea){const f=[...sel.feats];return `# ${name} 产品需求文档（本地规则生成）
## 1. 产品定位
- 一句话：面向${sel.user}的${sel.type}，解决「${idea||'核心场景'}」问题。
- 平台：${sel.platform}；首版目标：核心流程跑通、真实可用、不做假按钮。
## 2. 目标用户与场景
- 用户：${sel.user}；高频场景：打开即用、3 步内完成核心任务、结果可分享/可回查。
- 痛点假设：现有方式步骤多、信息散、反馈不明确（上线后用数据验证）。
## 3. 页面结构
- 首页：核心入口 + ${f[0]||'主要功能'} + 状态概览
- 列表/详情页：${f.includes('搜索筛选')?'搜索、分类筛选、排序；':''}详情展示与主要操作
- 操作页：${f.includes('表单提交')?'表单填写、校验、提交反馈；':''}${f.includes('购物车')?'购物车与结算确认；':''}结果页
- 我的：${f.includes('收藏')?'收藏、':''}历史记录、设置
## 4. 功能清单（首版）
${f.map((x,i)=>`${i+1}. ${x}：入口明确、操作有反馈、空状态有引导、失败可重试`).join('\n')||'1. 核心功能待选'}
## 5. 非功能要求
- 移动端触控区 ≥40px；加载有状态提示；数据保存策略明确（本地/云端）。
- 隐私：只收集完成功能所需信息，敏感信息不明文展示。
## 6. 验收标准
- [ ] 核心流程在真机完整走通，无假按钮、无死链
- [ ] 每项功能：正常、空、错误、边界四种情况均有处理
- [ ] 文案与实际能力一致，未实现项明确标注
- [ ] 关键数据刷新/重进后不丢失（按保存策略）
## 7. 后续迭代
- 数据埋点后按使用频次排序；先补高频缺口，再扩新功能。`;}
 render();return{update(){},destroy(){}};},

/* 30 ui-prompt (local template) */
'ui-prompt':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 E('b',null,'UI 提示词生成器',bar);E('span','eb-tag','本地模板生成 · 非 AI',bar);
 let sel={style:'液态玻璃',color:'浅色蓝紫',platform:'移动端小程序',layout:'卡片列表',motion:'丝滑弹性'};
 const groups=[['style','风格',['液态玻璃','极简扁平','新拟态','深色霓虹','清新自然','商务专业']],
  ['color','配色',['浅色蓝紫','浅色清新绿','暖橙活力','黑白灰','粉紫渐变','深蓝科技']],
  ['platform','平台',['移动端小程序','移动 Web','桌面 Web','平板']],
  ['layout','布局',['卡片列表','底部导航','侧边栏','瀑布流','仪表盘网格','单列沉浸']],
  ['motion','交互动效',['丝滑弹性','轻微淡入','滑动切换','无动画优先性能']]];
 function render(keep){body.innerHTML='';const page=IN(body,'页面名称，如：商品详情页',keep||'商品详情页','width:100%');
  groups.forEach(([k,label,opts])=>{E('b',null,label,body,'display:block;margin:8px 0 5px');const row=E('div','eb-row',null,body);
   opts.forEach(o=>CH(row,o,()=>{sel[k]=o;render(page.value);},sel[k]===o));});
  const out=E('div',null,null,body,'margin-top:10px');
  BT(body,'生成设计指令',()=>{const txt=gen(page.value||'页面');out.innerHTML='';outBox(out,txt);BT(out,'复制提示词',()=>ctx.copy(txt),'pri');},'pri');}
 function gen(page){const dark=sel.color.includes('深')||sel.style==='深色霓虹';
  return `请设计并实现「${page}」的完整 UI（${sel.platform}），要求如下：
【风格】${sel.style}；${dark?'深色底、霓虹强调色、发光描边克制使用':'默认浅色主题，支持深色/跟随系统切换'}。
【配色】${sel.color}。用 CSS 变量管理：--ink 主文字、--sub 次级文字、--line 分隔线、--card 卡片底、--acc 主强调色、--acc2 次强调色；禁止硬编码散落颜色。
【布局】${sel.layout}。信息层级：标题 > 核心数据/主操作 > 辅助信息；间距用 4 的倍数，卡片圆角 12-16px，内容不贴边。
【组件】按钮、输入框、卡片、标签、弹窗风格统一；触控区不小于 40px；图标用线性 SVG，不用 emoji 做功能图标。
【交互】${sel.motion}：页面切换、按钮按压、弹窗出现、列表加载都要有连贯过渡（200-350ms，ease-out 为主），动画不阻塞操作；支持下拉/滑动手势时不与页面滚动冲突。
【状态】必须包含：加载中、空状态（有引导文案和操作）、错误可重试、操作成功反馈；所有按钮真实可用，不做假按钮。
【适配】360px 到桌面宽度不溢出、不重叠；文字不截断关键信息；长列表可滚动且滚动顺畅。
【交付】给出可直接运行的代码，标注每个交互的实现方式；未实现项明确说明，不要用占位图冒充功能。`;}
 render();return{update(){},destroy(){}};},

/* 31 project-breakdown (local rules) */
'project-breakdown':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 E('b',null,'项目拆解',bar);E('span','eb-tag','本地规则生成 · 非 AI',bar);
 let type='Web 应用',size='中型（2-4周）';
 function render(keep){body.innerHTML='';const req=E('textarea','eb-ta',null,body);req.placeholder='输入需求，如：做一个校园二手交易小程序，支持发布、搜索、收藏、预约';req.value=keep||'';
  E('b',null,'项目类型',body,'display:block;margin:8px 0 5px');const r1=E('div','eb-row',null,body);
  ['Web 应用','微信小程序','移动 App','数据工具','小游戏'].forEach(o=>CH(r1,o,()=>{type=o;render(req.value);},type===o));
  E('b',null,'规模',body,'display:block;margin:8px 0 5px');const r2=E('div','eb-row',null,body);
  ['小型（1周内）','中型（2-4周）','大型（1个月+）'].forEach(o=>CH(r2,o,()=>{size=o;render(req.value);},size===o));
  const out=E('div',null,null,body,'margin-top:10px');
  BT(body,'生成拆解计划',()=>{if(!req.value.trim())return ctx.toast('先输入需求');const txt=gen(req.value.trim());out.innerHTML='';outBox(out,txt);BT(out,'复制计划',()=>ctx.copy(txt),'pri');},'pri');}
 function gen(req){const feats=[];const kw=[['发布|新增|创建','内容发布表单（含校验与图片处理）'],['搜索|筛选','搜索与分类筛选'],['收藏','收藏与收藏列表'],['购物车|下单|支付','购物车/下单流程（支付需合规接入）'],['预约|报名','预约时段与名额管理'],['聊天|消息','消息列表与对话'],['统计|图表|报表','数据统计与图表'],['登录|账号|用户','账号与权限'],['地图|定位','地图与定位'],['导出|下载','导出/下载']];
  kw.forEach(([re,name])=>{if(new RegExp(re).test(req))feats.push(name);});if(!feats.length)feats.push('核心功能流程','列表与详情','表单提交');
  const weeks=size.startsWith('小型')?1:size.startsWith('中型')?3:6;
  return `# 项目拆解（本地规则生成）
需求：${req}
类型：${type} · 规模：${size} · 建议周期约 ${weeks} 周

## 阶段 1：需求与原型（约 ${Math.max(1,Math.round(weeks*1.5))} 天）
- [ ] 明确用户、核心流程、首版范围（只做能跑通的最小闭环）
- [ ] 页面清单与跳转关系；数据字段定义
- 依赖：需求确认后才能进入开发

## 阶段 2：基础框架（约 ${Math.max(1,Math.round(weeks*1.5))} 天）
- [ ] ${type}项目脚手架、路由/页面结构、主题变量、通用组件（按钮/卡片/弹窗/空状态）
- [ ] 数据层：本地存储或接口封装，统一错误处理
- 依赖：阶段 1 的页面与字段定义

## 阶段 3：核心功能（约 ${weeks*3} 天）
${feats.map((f,i)=>`- [ ] ${i+1}. ${f}（依赖：框架与数据层；完成标准：正常/空/错误状态齐全）`).join('\n')}

## 阶段 4：联调与体验（约 ${Math.max(1,Math.round(weeks*1.5))} 天）
- [ ] 全流程串联、状态流转检查、移动端适配、触控区 ≥40px
- [ ] 性能：长列表、图片、动画不卡顿

## 阶段 5：测试计划
- [ ] 功能：每项功能正常/边界/异常用例
- [ ] 兼容：目标设备与浏览器真机验证（未验证项明确标注）
- [ ] 数据：刷新/重进后数据一致；删除与取消可恢复或有确认
- [ ] 发布检查：文案与实际能力一致，无假按钮、无测试数据冒充

## 风险
- 范围膨胀：新需求进待办，不打断当前阶段
- 外部依赖（支付/审核/接口）：提前确认资质与周期`;}
 render();return{update(){},destroy(){}};},

/* 32 motion-prompt (local template) */
'motion-prompt':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 E('b',null,'动效提示词',bar);E('span','eb-tag','本地模板生成 · 非 AI',bar);
 let sel={fx:'液态玻璃弹性',trigger:'页面进入',dur:'300ms',platform:'Web（CSS/JS）'};
 const groups=[['fx','效果',['液态玻璃弹性','淡入上浮','左右滑入','缩放弹出','骨架屏闪烁','数字滚动','卡片翻转','波纹扩散']],
  ['trigger','触发',['页面进入','点击','滚动到可见','悬停','数据变化','弹窗打开']],
  ['dur','时长',['150ms','300ms','500ms','800ms']],
  ['platform','平台',['Web（CSS/JS）','微信小程序','React','Vue']]];
 function render(keep){body.innerHTML='';const target=IN(body,'目标元素，如：商品卡片列表',keep||'商品卡片列表','width:100%');
  groups.forEach(([k,label,opts])=>{E('b',null,label,body,'display:block;margin:8px 0 5px');const row=E('div','eb-row',null,body);
   opts.forEach(o=>CH(row,o,()=>{sel[k]=o;render(target.value);},sel[k]===o));});
  // live preview
  const pv=E('div','eb-card',null,body,'margin-top:10px;overflow:hidden');E('div','eb-sub','实时预览',pv);
  const demo=E('div',null,target.value||'预览元素',pv,'margin:10px auto;width:70%;padding:18px;text-align:center;border-radius:14px;background:var(--acc);color:#fff;font-weight:700');
  const play=()=>{demo.style.transition='none';const from={'淡入上浮':'opacity:0;transform:translateY(24px)','左右滑入':'opacity:0;transform:translateX(-60px)','缩放弹出':'opacity:0;transform:scale(.8)','液态玻璃弹性':'opacity:0;transform:translateY(18px) scale(.94)','卡片翻转':'opacity:0;transform:rotateY(80deg)','骨架屏闪烁':'opacity:.35','数字滚动':'opacity:0;transform:translateY(10px)','波纹扩散':'opacity:0;transform:scale(.9)'}[sel.fx]||'opacity:0';
   demo.style.cssText+=from;requestAnimationFrame(()=>requestAnimationFrame(()=>{demo.style.transition=`all ${sel.dur} cubic-bezier(.22,1,.36,1)`;demo.style.opacity='1';demo.style.transform='none';}));};
  BT(pv,'播放预览',play);play();
  const out=E('div',null,null,body,'margin-top:6px');
  BT(body,'生成开发提示词',()=>{const txt=gen(target.value||'目标元素');out.innerHTML='';outBox(out,txt);BT(out,'复制提示词',()=>ctx.copy(txt),'pri');},'pri');}
 function gen(target){return `为「${target}」实现动效（${sel.platform}），要求：
- 效果：${sel.fx}；触发时机：${sel.trigger}；时长：${sel.dur}；缓动：cubic-bezier(.22,1,.36,1)（丝滑减速），弹性类可用 cubic-bezier(.34,1.56,.64,1) 但不过冲失控。
- 只动画 transform 与 opacity，不动画 width/height/top/left，避免布局抖动；列表项依次入场时每项延迟 40-70ms，上限封顶。
- 动画期间不阻塞点击与滚动；快速重复触发时能正确打断/重播，不残留中间状态。
- 尊重 prefers-reduced-motion：系统开启减少动效时降级为直接显示。
- 移动端 60fps：元素加 will-change 仅在动画期间，结束后移除；阴影/模糊动画要克制。
- 交付：给出可复用的代码片段（类名/函数封装），说明触发方式与参数（时长、延迟、位移）如何调整，并实际运行验证。`;}
 render();return{update(){},destroy(){}};},

/* ===== small engines ===== */
'button-designer':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);let P=Object.assign({radius:12,hue:222},params||{}),shadow=10,press='scale',label='立即购买';
 E('b',null,'按钮设计器',bar);BT(bar,'复制 CSS',()=>ctx.copy(css()),'pri');
 const inp=IN(bar,'按钮文字',label,'width:110px');inp.oninput=()=>{label=inp.value;draw();};
 const stage=E('div','eb-card',null,body,'text-align:center;padding:34px 10px');const btn=E('button',null,label,stage);
 const ctr=E('div','eb-card',null,body);
 const mkRange=(lab,min,max,val,fn)=>{const row=E('div','eb-row',null,ctr);E('span','eb-lab',lab,row);const rg=E('input','eb-range',null,row);rg.type='range';rg.min=min;rg.max=max;rg.value=val;const v=E('span','eb-sub',val,row);rg.oninput=()=>{v.textContent=rg.value;fn(+rg.value);};};
 mkRange('阴影',0,30,shadow,v=>{shadow=v;draw();});
 const pr=E('div','eb-row',null,ctr,'margin-top:6px');E('span','eb-lab','按压动效',pr);
 [['scale','缩放'],['sink','下沉'],['glow','发光'],['none','无']].forEach(([k,n])=>CH(pr,n,b=>{press=k;[...pr.querySelectorAll('.eb-chip')].forEach(x=>x.classList.toggle('on',x===b));draw();},k===press));
 const pp=E('div','eb-row',null,ctr,'margin-top:6px');E('span','eb-lab','预设',pp);
 [['主按钮',222,12],['胶囊',160,99],['方角',20,4],['紫色',275,16]].forEach(([n,h,rad])=>CH(pp,n,()=>{P.hue=h;P.radius=rad;draw();}));
 const code=outBox(body,'');code.style.minHeight='110px';
 function css(){const c=hslHex(P.hue,78,52);return `.btn{\n  background:${c};color:#fff;border:0;cursor:pointer;\n  padding:12px 28px;font-size:15px;font-weight:600;\n  border-radius:${P.radius}px;\n  box-shadow:0 ${Math.round(shadow/2)}px ${shadow}px ${hsl(P.hue,78,52)}66;\n  transition:transform .15s ease,box-shadow .15s ease;\n}\n.btn:active{${press==='scale'?'transform:scale(.95);':press==='sink'?'transform:translateY(2px);box-shadow:none;':press==='glow'?`box-shadow:0 0 0 6px ${hsl(P.hue,78,52)}44;`:''}}`;}
 function draw(){btn.textContent=label||'按钮';btn.style.cssText=`background:${hsl(P.hue,78,52)};color:#fff;border:0;cursor:pointer;padding:14px 34px;min-height:48px;font-size:15px;font-weight:600;border-radius:${P.radius}px;box-shadow:0 ${shadow/2}px ${shadow}px ${hsl(P.hue,78,52)}66;transition:all .15s`;
  btn.onpointerdown=()=>{btn.style.transform=press==='scale'?'scale(.95)':press==='sink'?'translateY(2px)':'none';if(press==='glow')btn.style.boxShadow=`0 0 0 8px ${hsl(P.hue,78,52)}44`;};
  btn.onpointerup=btn.onpointerleave=()=>draw();code.value=css();}
 draw();return{update(p){Object.assign(P,p);draw();},destroy(){}};},

'modal-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);E('b',null,'弹窗实验室',bar);E('span','eb-sub','点遮罩或关闭按钮关闭',bar);
 const kinds=[['center','居中弹窗','最常用：确认、表单、详情'],['bottom','底部抽屉','移动端操作菜单、购物车'],['side','侧滑面板','筛选、设置、详情'],['full','全屏页','复杂表单、沉浸内容']];
 kinds.forEach(([k,n,d])=>{const c=E('div','eb-card eb-row',null,body);E('div',null,null,c,'flex:1').innerHTML=`<b>${n}</b><div class="eb-sub">${d}</div>`;
  BT(c,'打开',()=>modal(r,n,bd=>{E('p',null,'这是「'+n+'」的真实演示：带入场动画、遮罩点击关闭、内容可滚动。',bd);
   const inp=IN(bd,'在弹窗里输入点什么','','width:100%;margin:8px 0');
   BT(bd,'确认并关闭',()=>{ctx.toast(inp.value?('已提交：'+inp.value):'已确认');bd.closest('.eb-modal').remove();},'pri');
   BT(bd,'再叠一层确认',()=>modal(r,'二次确认',b2=>{E('p',null,'嵌套弹窗也可用。',b2);BT(b2,'知道了',()=>b2.closest('.eb-modal').remove(),'pri');}));
  },k==='center'?null:k),'pri');});
 return{update(){},destroy(){}};},

'entrance-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);let P=Object.assign({duration:500,delay:80,distance:36},params||{}),dir='up',ease='cubic-bezier(.22,1,.36,1)',fade=true;
 E('b',null,'入场动画实验室',bar);BT(bar,'重播',play,'pri');
 const dirs=[['up','上浮'],['down','下落'],['left','左滑入'],['right','右滑入'],['zoom','缩放']];
 const row=E('div','eb-row',null,body);dirs.forEach(([k,n])=>CH(row,n,b=>{dir=k;[...row.children].forEach(x=>x.classList.toggle('on',x===b));play();},k===dir));
 const er=E('div','eb-row',null,body,'margin:8px 0');[['cubic-bezier(.22,1,.36,1)','丝滑'],['cubic-bezier(.34,1.56,.64,1)','弹性'],['ease','标准'],['linear','匀速']].forEach(([k,n])=>CH(er,n,b=>{ease=k;[...er.children].forEach(x=>x.classList.toggle('on',x===b));play();},k===ease));
 CH(er,'透明度渐入',b=>{fade=!fade;b.classList.toggle('on',fade);play();},true);
 const stage=E('div',null,null,body,'margin-top:6px');const items=[];
 for(let i=0;i<5;i++){const c=E('div','eb-card eb-row',null,stage);c.innerHTML=`<div style="width:42px;height:42px;border-radius:11px;background:${hsl(210+i*36,75,56)};flex:none"></div><div><b>列表项 ${i+1}</b><div class="eb-sub">依次入场，延迟 ${'由参数控制'}</div></div>`;items.push(c);}
 const code=outBox(body,'');code.style.minHeight='90px';
 function from(){const d=P.distance;return{up:`translateY(${d}px)`,down:`translateY(${-d}px)`,left:`translateX(${-d}px)`,right:`translateX(${d}px)`,zoom:'scale(.8)'}[dir];}
 function play(){items.forEach((c,i)=>{c.style.transition='none';c.style.opacity=fade?'0':'1';c.style.transform=from();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transition=`all ${P.duration}ms ${ease} ${i*P.delay}ms`;c.style.opacity='1';c.style.transform='none';}));});
  code.value=`/* 入场：${dir} 时长${P.duration}ms 间隔${P.delay}ms 位移${P.distance}px */\n.item{opacity:${fade?0:1};transform:${from()};transition:all ${P.duration}ms ${ease};}\n.item.show{opacity:1;transform:none;}\n/* JS: items.forEach((el,i)=>setTimeout(()=>el.classList.add('show'),i*${P.delay})) */`;}
 play();return{update(p){Object.assign(P,p);play();},destroy(){}};},

'unit-converter':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 const cats={长度:{m:1,km:1000,cm:.01,mm:.001,英里:1609.344,英尺:.3048,英寸:.0254,里:500},重量:{kg:1,g:.001,吨:1000,斤:.5,磅:.453592,盎司:.0283495},
  面积:{'平方米':1,'平方千米':1e6,'亩':666.667,'公顷':1e4,'平方英尺':.092903},时间:{秒:1,分钟:60,小时:3600,天:86400,周:604800},
  速度:{'米/秒':1,'千米/时':1/3.6,'英里/时':.44704,'节':.514444},体积:{升:1,毫升:.001,'立方米':1000,加仑:3.78541},
  数据:{B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776},温度:null};
 let cat='长度';
 E('b',null,'万能单位换算',bar);
 const row=E('div','eb-row',null,body);Object.keys(cats).forEach(c=>CH(row,c,b=>{cat=c;[...row.children].forEach(x=>x.classList.toggle('on',x===b));build();},c===cat));
 const area=E('div',null,null,body,'margin-top:10px');let inputs={};
 function build(){area.innerHTML='';inputs={};const units=cat==='温度'?['摄氏度','华氏度','开尔文']:Object.keys(cats[cat]);
  units.forEach(u=>{const r2=E('div','eb-row',null,area,'margin-bottom:6px');E('span','eb-lab',u,r2);
   const inp=IN(r2,'输入数值','','flex:1');inp.type='number';inp.inputMode='decimal';inputs[u]=inp;
   inp.oninput=()=>convert(u,parseFloat(inp.value));});
  const first=units[0];inputs[first].value=cat==='温度'?25:1;convert(first,parseFloat(inputs[first].value));}
 function convert(from,val){if(isNaN(val))return;
  if(cat==='温度'){const c=from==='摄氏度'?val:from==='华氏度'?(val-32)*5/9:val-273.15;
   const vals={'摄氏度':c,'华氏度':c*9/5+32,'开尔文':c+273.15};
   Object.entries(inputs).forEach(([u,inp])=>{if(u!==from)inp.value=+vals[u].toFixed(4);});return;}
  const base=val*cats[cat][from];
  Object.entries(inputs).forEach(([u,inp])=>{if(u!==from){const v=base/cats[cat][u];inp.value=Math.abs(v)>=1e12||(Math.abs(v)<1e-6&&v!==0)?v.toExponential(4):+v.toFixed(6);}});}
 build();return{update(){},destroy(){}};},

'cart-case':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 const goods=[['无线耳机',199,210],['机械键盘',329,275],['保温杯',59,160],['双肩包',159,25],['台灯',89,45],['手机支架',29,330]];
 let cart={};E('b',null,'电商购物车案例',bar);const cb=BT(bar,'购物车（0）',openCart,'pri');
 const grid=E('div','eb-grid',null,body);
 goods.forEach(([n,p,hue])=>{const c=E('div','eb-card',null,grid);
  E('div',null,n[0],c,`height:70px;border-radius:10px;background:linear-gradient(135deg,${hsl(hue,72,60)},${hsl(hue+50,72,45)});color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800`);
  c.innerHTML+=`<div style="margin-top:6px"><b>${n}</b></div><b style="color:var(--acc)">¥${p}</b>`;
  const row=E('div','eb-row',null,c,'margin-top:6px');
  BT(row,'详情',()=>modal(r,n,bd=>{E('p',null,`${n}：演示商品详情。支持规格、库存与售后说明的真实详情结构。`,bd);E('div','eb-sub','库存 128 · 销量 2.3k · 好评 97%',bd);
   BT(bd,'加入购物车',()=>{add(n,p);bd.closest('.eb-modal').remove();},'pri');}));
  BT(row,'加购',()=>add(n,p),'pri');});
 const count=()=>Object.values(cart).reduce((s,x)=>s+x.qty,0),sum=()=>Object.values(cart).reduce((s,x)=>s+x.qty*x.price,0);
 function add(n,p){cart[n]=cart[n]||{price:p,qty:0};cart[n].qty++;cb.textContent=`购物车（${count()}）¥${sum()}`;ctx.toast(n+' 已加入购物车');}
 function openCart(){modal(r,'购物车',bd=>{const draw=()=>{bd.innerHTML='';const names=Object.keys(cart);
   if(!names.length){E('div','eb-sub','购物车是空的。',bd);return;}
   names.forEach(n=>{const x=cart[n],row=E('div','eb-row',null,bd,'padding:6px 0;border-bottom:1px solid var(--line)');
    E('div',null,null,row,'flex:1').innerHTML=`<b>${n}</b><div class="eb-sub">¥${x.price} × ${x.qty} = ¥${x.price*x.qty}</div>`;
    BT(row,'-',()=>{x.qty--;if(x.qty<1)delete cart[n];cb.textContent=`购物车（${count()}）¥${sum()}`;draw();});
    E('b',null,String(x.qty),row);BT(row,'+',()=>{x.qty++;cb.textContent=`购物车（${count()}）¥${sum()}`;draw();});});
   const s=sum(),ship=s>=99?0:8;E('div',null,null,bd,'margin:10px 0').innerHTML=`小计 ¥${s} · 运费 ¥${ship}${ship?'（满99包邮）':''}<br><b style="font-size:17px">合计 ¥${s+ship}</b>`;
   BT(bd,'去结算',()=>{bd.innerHTML='';E('b',null,'确认订单（演示）',bd);
    E('div','eb-sub',`收货地址：演示地址 · 共 ${count()} 件 · 合计 ¥${s+ship}`,bd,'margin:8px 0');
    BT(bd,'提交订单（不真实支付）',()=>{cart={};cb.textContent='购物车（0）';bd.closest('.eb-modal').remove();ctx.toast('演示订单提交成功');},'pri');},'pri');};draw();},'bottom');}
 return{update(){},destroy(){}};},

'chart-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);let type='bar',data=[42,68,35,80,56,72],labels=['一','二','三','四','五','六'],raf=0,prog=0;
 [['bar','柱状'],['line','折线'],['pie','饼图'],['radar','雷达']].forEach(([k,n])=>CH(bar,n,b=>{type=k;[...bar.querySelectorAll('.eb-chip')].forEach(x=>x.classList.toggle('on',x===b));animate();},k===type));
 BT(bar,'随机数据',()=>{data=data.map(()=>15+Math.floor(Math.random()*80));syncInputs();animate();});
 const cv=E('canvas',null,null,body,'width:100%;height:250px;display:block');
 const edit=E('div','eb-row',null,body,'margin-top:6px');let ins=[];
 function syncInputs(){edit.innerHTML='';ins=data.map((v,i)=>{const w=E('label','eb-sub',labels[i],edit);const inp=IN(w,'',v,'width:56px;margin-left:3px');inp.type='number';inp.oninput=()=>{data[i]=clamp(+inp.value||0,0,200);animate();};return inp;});}
 function animate(){cancelAnimationFrame(raf);prog=0;const step=()=>{prog=Math.min(1,prog+.045);draw();if(prog<1)raf=requestAnimationFrame(step);};step();}
 function draw(){const d=Math.min(2,devicePixelRatio||1),rect=cv.getBoundingClientRect();cv.width=rect.width*d;cv.height=250*d;const g=cv.getContext('2d');g.scale(d,d);
  const W=rect.width,H=250,max=Math.max(...data,10)*1.15,ink=getComputedStyle(el).getPropertyValue('--ink')||'#222',sub=getComputedStyle(el).getPropertyValue('--sub')||'#888';
  g.clearRect(0,0,W,H);g.font='12px system-ui';
  if(type==='bar'||type==='line'){const pad=34,bw=(W-pad*2)/data.length;
   g.strokeStyle='rgba(127,127,127,.3)';for(let i=0;i<=4;i++){const y=H-30-(H-60)*i/4;g.beginPath();g.moveTo(pad,y);g.lineTo(W-pad,y);g.stroke();}
   if(type==='bar')data.forEach((v,i)=>{const h=(H-60)*v/max*prog,x=pad+bw*i+bw*.22;g.fillStyle=hsl(215+i*28,78,55);g.beginPath();g.roundRect(x,H-30-h,bw*.56,h,6);g.fill();
    g.fillStyle=ink;g.textAlign='center';g.fillText(v,x+bw*.28,H-36-h);g.fillStyle=sub;g.fillText(labels[i],x+bw*.28,H-12);});
   else{const pts=data.map((v,i)=>[pad+bw*i+bw/2,H-30-(H-60)*v/max*prog]);
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=hsl(222,80,55);g.lineWidth=3;g.stroke();
    g.lineTo(pts[pts.length-1][0],H-30);g.lineTo(pts[0][0],H-30);g.closePath();g.fillStyle='hsla(222,80%,55%,.16)';g.fill();
    pts.forEach((p,i)=>{g.fillStyle=hsl(222,80,55);g.beginPath();g.arc(p[0],p[1],4.5,0,7);g.fill();g.fillStyle=ink;g.textAlign='center';g.fillText(data[i],p[0],p[1]-10);g.fillStyle=sub;g.fillText(labels[i],p[0],H-12);});}}
  else if(type==='pie'){const total=data.reduce((a,b)=>a+b,0),cx=W/2-50,cy=H/2,R=92;let a=-Math.PI/2;
   data.forEach((v,i)=>{const sw=v/total*Math.PI*2*prog;g.fillStyle=hsl(210+i*42,76,56);g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,a,a+sw);g.closePath();g.fill();a+=sw;});
   g.fillStyle=getComputedStyle(el).getPropertyValue('--card')||'#fff';g.beginPath();g.arc(cx,cy,R*.52,0,7);g.fill();
   g.fillStyle=ink;g.textAlign='center';g.font='700 16px system-ui';g.fillText(total,cx,cy+5);
   data.forEach((v,i)=>{g.fillStyle=hsl(210+i*42,76,56);g.fillRect(cx+R+24,44+i*30,13,13);g.fillStyle=ink;g.textAlign='left';g.font='12px system-ui';g.fillText(`${labels[i]} ${v}（${Math.round(v/total*100)}%）`,cx+R+44,55+i*30);});}
  else{const cx=W/2,cy=H/2,R=92,n=data.length;
   for(let ring=1;ring<=4;ring++){g.strokeStyle='rgba(127,127,127,.3)';g.beginPath();for(let i=0;i<=n;i++){const a=-Math.PI/2+i/n*Math.PI*2,x=cx+Math.cos(a)*R*ring/4,y=cy+Math.sin(a)*R*ring/4;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
   g.beginPath();data.forEach((v,i)=>{const a=-Math.PI/2+i/n*Math.PI*2,x=cx+Math.cos(a)*R*v/max*prog,y=cy+Math.sin(a)*R*v/max*prog;i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();
   g.fillStyle='hsla(262,80%,60%,.28)';g.fill();g.strokeStyle=hsl(262,80,58);g.lineWidth=2.5;g.stroke();
   data.forEach((v,i)=>{const a=-Math.PI/2+i/n*Math.PI*2;g.fillStyle=sub;g.textAlign='center';g.fillText(labels[i]+' '+v,cx+Math.cos(a)*(R+20),cy+Math.sin(a)*(R+20)+4);});}}
 syncInputs();animate();return{update(){animate();},destroy(){cancelAnimationFrame(raf);}};},

'form-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);E('b',null,'表单校验实验室',bar);E('span','eb-sub','输入即实时校验',bar);
 const fields={};
 function field(key,label,ph,test,hint){const c=E('div','eb-card',null,body);E('b',null,label,c);
  const inp=IN(c,ph,'','width:100%;margin:6px 0');const msg=E('div','eb-sub',hint,c);fields[key]={inp,test,msg,hint};
  inp.oninput=()=>check(key);return inp;}
 function check(key){const f=fields[key],v=f.inp.value,res=f.test(v);
  f.msg.textContent=v?(res.ok?'通过：'+res.msg:'不通过：'+res.msg):f.hint;
  f.msg.style.color=v?(res.ok?'#16a34a':'#dc2626'):'var(--sub)';
  f.inp.style.borderColor=v?(res.ok?'#16a34a':'#dc2626'):'var(--line)';return res.ok;}
 field('phone','手机号','11 位手机号',v=>({ok:/^1[3-9]\d{9}$/.test(v),msg:/^1[3-9]\d{9}$/.test(v)?'格式正确':'需 1 开头、第二位 3-9、共 11 位'}),'例：138 开头 11 位');
 field('email','邮箱','name@example.com',v=>({ok:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),msg:'需包含 @ 与域名后缀'}),'例：a@b.com');
 const pw=field('pw','密码','至少 8 位',v=>{let s=0;if(v.length>=8)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
  return{ok:v.length>=8&&s>=3,msg:'强度 '+['很弱','弱','中','强','很强'][s]+'（长度/大小写/数字/符号）'};},'混合大小写、数字、符号更强');
 pw.type='password';
 const barWrap=E('div',null,null,body,'height:8px;border-radius:99px;background:var(--card2);overflow:hidden;margin:-2px 0 8px');
 const barFill=E('div',null,null,barWrap,'height:100%;width:0;background:#dc2626;transition:all .25s');
 pw.addEventListener('input',()=>{const v=pw.value;let s=0;if(v.length>=8)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
  barFill.style.width=(s*25)+'%';barFill.style.background=['#dc2626','#f97316','#eab308','#22c55e','#16a34a'][s];});
 const pw2=field('pw2','确认密码','再输一次',v=>({ok:v===pw.value&&v.length>0,msg:v===pw.value?'两次一致':'两次输入不一致'}),'与上一项相同');pw2.type='password';
 BT(body,'提交注册（演示）',()=>{const ok=Object.keys(fields).map(check).every(Boolean);
  ctx.toast(ok?'全部校验通过，演示提交成功':'还有字段未通过，看红色提示');},'pri');
 return{update(){},destroy(){}};},

'carousel-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';body.style.overflow='hidden';
 let idx=0,timer=null,auto=true;const slides=[['液态玻璃',215],['丝滑动效',275],['真实交互',155],['移动优先',25],['本地运行',335]];
 E('b',null,'轮播实验室',bar);
 BT(bar,'自动播放：开',b=>{auto=!auto;b.textContent='自动播放：'+(auto?'开':'关');restart();});
 const view=E('div',null,null,body,'position:relative;height:100%;overflow:hidden;touch-action:pan-y');
 const track=E('div',null,null,view,'display:flex;height:100%;transition:transform .45s cubic-bezier(.22,1,.36,1)');
 slides.forEach(([t,hue],i)=>{const s=E('div',null,null,track,`flex:0 0 100%;height:100%;background:linear-gradient(135deg,${hsl(hue,78,58)},${hsl(hue+55,78,42)});color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px`);
  E('div',null,t,s,'font-size:34px;font-weight:800');E('div',null,`第 ${i+1} / ${slides.length} 张 · 左右滑动试试`,s,'opacity:.85');});
 const prev=BT(view,'‹',()=>go(idx-1),'');prev.style.cssText='position:absolute;left:10px;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.85)';
 const next=BT(view,'›',()=>go(idx+1),'');next.style.cssText='position:absolute;right:10px;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.85)';
 const dots=E('div','eb-row',null,view,'position:absolute;bottom:14px;left:0;right:0;justify-content:center');
 const dotEls=slides.map((_,i)=>{const d=E('button',null,'',dots,'width:26px;height:26px;border:0;background:transparent;cursor:pointer;padding:8px');d.innerHTML='<span style="display:block;height:8px;border-radius:99px;background:rgba(255,255,255,.55)"></span>';d.onclick=()=>go(i);return d.firstChild;});
 function go(i){idx=(i+slides.length)%slides.length;track.style.transform=`translateX(${-idx*100}%)`;
  dotEls.forEach((d,j)=>{d.style.background=j===idx?'#fff':'rgba(255,255,255,.55)';d.style.width=j===idx?'22px':'8px';});restart();}
 function restart(){clearInterval(timer);if(auto)timer=setInterval(()=>go(idx+1),2600);}
 let sx=null;view.onpointerdown=e=>sx=e.clientX;
 view.onpointerup=e=>{if(sx==null)return;const dx=e.clientX-sx;if(Math.abs(dx)>42)go(idx+(dx<0?1:-1));sx=null;};
 go(0);return{update(){},destroy(){clearInterval(timer);}};},

'calendar-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 let cur=new Date();cur.setDate(1);let start=null,end=null;const marks=new Set();
 const today=new Date();marks.add(today.toDateString());
 const m2=new Date(today);m2.setDate(m2.getDate()+3);marks.add(m2.toDateString());
 E('b',null,'日历组件',bar);E('span','eb-sub','点两天选范围 · 长按/双击标记',bar);
 const head=E('div','eb-row',null,body,'justify-content:space-between');BT(head,'‹ 上月',()=>{cur.setMonth(cur.getMonth()-1);render();});
 const title=E('b',null,'',head);BT(head,'下月 ›',()=>{cur.setMonth(cur.getMonth()+1);render();});
 const grid=E('div',null,null,body,'display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px');
 const info=E('div','eb-card',null,body,'margin-top:10px');
 function render(){grid.innerHTML='';title.textContent=`${cur.getFullYear()} 年 ${cur.getMonth()+1} 月`;
  '日一二三四五六'.split('').forEach(d=>E('div','eb-sub',d,grid,'text-align:center;padding:4px'));
  const first=new Date(cur.getFullYear(),cur.getMonth(),1).getDay(),days=new Date(cur.getFullYear(),cur.getMonth()+1,0).getDate();
  for(let i=0;i<first;i++)E('div',null,'',grid);
  for(let d=1;d<=days;d++){const date=new Date(cur.getFullYear(),cur.getMonth(),d),key=date.toDateString();
   const inRange=start&&end&&date>=start&&date<=end,isEdge=(start&&key===start.toDateString())||(end&&key===end.toDateString());
   const b=E('button',null,String(d),grid,`min-height:42px;border:1px solid ${key===today.toDateString()?'var(--acc)':'transparent'};border-radius:11px;cursor:pointer;position:relative;background:${isEdge?'var(--acc)':inRange?'var(--card2)':'transparent'};color:${isEdge?'#fff':'var(--ink)'};font-weight:${key===today.toDateString()?'800':'400'}`);
   if(marks.has(key))E('span',null,'',b,'position:absolute;bottom:4px;left:50%;transform:translateX(-50%);width:6px;height:6px;border-radius:50%;background:#f59e0b;display:block');
   b.onclick=()=>{if(!start||(start&&end)){start=date;end=null;}else if(date<start){end=start;start=date;}else end=date;render();};
   b.ondblclick=()=>{marks.has(key)?marks.delete(key):marks.add(key);render();};}
  const f=d=>d?`${d.getMonth()+1}月${d.getDate()}日`:'未选';
  info.innerHTML=start?`已选：<b>${f(start)}</b>${end?` → <b>${f(end)}</b>，共 ${Math.round((end-start)/86400000)+1} 天`:'，再点一天确定结束'}<div class="eb-sub">带橙点为标记日（双击日期切换标记）</div>`:'点一个日期开始选择范围。';}
 render();return{update(){},destroy(){}};},

'search-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 const data=[['液态玻璃按钮','UI',98],['丝滑页面切换','动效',92],['购物车抽屉','电商',87],['表单实时校验','表单',84],['Canvas 粒子','图形',95],['日历范围选择','组件',78],['图片批量压缩','工具',90],['配色对比度','工具',76],['轮播手势滑动','组件',88],['图表动画','数据',93]];
 let q='',tag='全部',sort='hot';E('b',null,'搜索筛选组件',bar);
 const inp=IN(body,'搜索关键词，如：玻璃 / 工具 / 滑动','','width:100%');inp.oninput=()=>{q=inp.value.trim();render();};
 const tr=E('div','eb-row',null,body,'margin:8px 0');['全部','UI','动效','电商','表单','图形','组件','工具','数据'].forEach(t=>CH(tr,t,b=>{tag=t;[...tr.children].forEach(x=>x.classList.toggle('on',x===b));render();},t===tag));
 const sr=E('div','eb-row',null,body);[['hot','按热度'],['name','按名称']].forEach(([k,n])=>CH(sr,n,b=>{sort=k;[...sr.children].forEach(x=>x.classList.toggle('on',x===b));render();},k===sort));
 const list=E('div',null,null,body,'margin-top:8px');
 function hl(text){if(!q)return esc(text);const i=text.toLowerCase().indexOf(q.toLowerCase());if(i<0)return esc(text);
  return esc(text.slice(0,i))+'<mark>'+esc(text.slice(i,i+q.length))+'</mark>'+esc(text.slice(i+q.length));}
 function render(){let rows=data.filter(d=>(tag==='全部'||d[1]===tag)&&(!q||d[0].includes(q)||d[1].includes(q)));
  rows.sort((a,b)=>sort==='hot'?b[2]-a[2]:a[0].localeCompare(b[0],'zh'));
  list.innerHTML='';E('div','eb-sub',`${rows.length} 条结果`,list);
  rows.forEach(d=>{const c=E('div','eb-card eb-row',null,list,'margin-top:6px');
   c.innerHTML=`<div style="flex:1"><b>${hl(d[0])}</b><div class="eb-sub">${hl(d[1])} · 热度 ${d[2]}</div></div><span class="eb-tag">${d[1]}</span>`;});
  if(!rows.length)E('div','eb-card','没有匹配结果，换个关键词或标签。',list);}
 render();return{update(){},destroy(){}};},

'text-tools':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);E('b',null,'文字工具',bar);BT(bar,'复制结果',()=>ctx.copy(out.value),'pri');
 const inp=E('textarea','eb-ta',null,body);inp.placeholder='粘贴或输入文字（每行一条时可去重/排序）';inp.value='MiniLab 让界面更丝滑\n第二行示例文字\nMiniLab 让界面更丝滑';
 const stat=E('div','eb-card',null,body,'margin:8px 0');
 const row=E('div','eb-row',null,body);
 const out=E('textarea','eb-ta',null,body,'margin-top:8px');out.placeholder='处理结果';
 function stats(){const v=inp.value;stat.innerHTML=`字符 <b>${v.length}</b> · 不含空格 <b>${v.replace(/\s/g,'').length}</b> · 中文 <b>${(v.match(/[\u4e00-\u9fff]/g)||[]).length}</b> · 单词 <b>${(v.match(/[A-Za-z]+/g)||[]).length}</b> · 行数 <b>${v?v.split('\n').length:0}</b>`;}
 inp.oninput=stats;stats();
 [['转大写',v=>v.toUpperCase()],['转小写',v=>v.toLowerCase()],['首字母大写',v=>v.replace(/\b\w/g,c=>c.toUpperCase())],
  ['去重行',v=>[...new Set(v.split('\n'))].join('\n')],['行排序',v=>v.split('\n').sort((a,b)=>a.localeCompare(b,'zh')).join('\n')],
  ['去空行',v=>v.split('\n').filter(x=>x.trim()).join('\n')],['去多余空格',v=>v.replace(/[ \t]+/g,' ').trim()],
  ['加行号',v=>v.split('\n').map((x,i)=>`${i+1}. ${x}`).join('\n')],['反转文字',v=>[...v].reverse().join('')]]
  .forEach(([n,f])=>BT(row,n,()=>{out.value=f(inp.value);ctx.toast(n+' 完成');}));
 BT(row,'结果放回输入',()=>{inp.value=out.value;stats();});
 return{update(){},destroy(){}};},

'json-tools':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);E('b',null,'JSON 工具',bar);BT(bar,'复制结果',()=>ctx.copy(out.value),'pri');
 const inp=E('textarea','eb-ta',null,body);inp.value='{"name":"MiniLab","version":2,"features":["glass","motion"],"nested":{"ok":true,"count":2600}}';inp.style.minHeight='96px';
 const msg=E('div','eb-sub','',body,'margin:6px 0');const row=E('div','eb-row',null,body);
 const out=E('textarea','eb-ta',null,body,'margin-top:8px');out.readOnly=true;out.style.minHeight='130px';
 function parse(){try{const v=JSON.parse(inp.value);msg.textContent='校验通过：合法 JSON（'+(Array.isArray(v)?'数组，'+v.length+' 项':typeof v==='object'?'对象，'+Object.keys(v).length+' 个键':typeof v)+'）';msg.style.color='#16a34a';return v;}
  catch(e){msg.textContent='校验失败：'+e.message;msg.style.color='#dc2626';return undefined;}}
 inp.oninput=parse;parse();
 BT(row,'格式化',()=>{const v=parse();if(v!==undefined)out.value=JSON.stringify(v,null,2);},'pri');
 BT(row,'压缩',()=>{const v=parse();if(v!==undefined){out.value=JSON.stringify(v);ctx.toast('已压缩为一行，'+out.value.length+' 字符');}});
 BT(row,'键排序',()=>{const v=parse();if(v===undefined)return;const sort=o=>Array.isArray(o)?o.map(sort):o&&typeof o==='object'?Object.fromEntries(Object.keys(o).sort().map(k=>[k,sort(o[k])])):o;out.value=JSON.stringify(sort(v),null,2);});
 BT(row,'转义为字符串',()=>{out.value=JSON.stringify(inp.value);});
 BT(row,'示例（故意写错）',()=>{inp.value='{"a":1,}';parse();});
 return{update(){},destroy(){}};},

'regex-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);E('b',null,'正则测试',bar);
 const pat=IN(body,'正则表达式','1[3-9]\\d{9}','width:100%');
 const flags=E('div','eb-row',null,body,'margin:6px 0');let flagSet=new Set(['g']);
 ['g 全局','i 忽略大小写','m 多行'].forEach(f=>CH(flags,f,b=>{const k=f[0];flagSet.has(k)?flagSet.delete(k):flagSet.add(k);b.classList.toggle('on',flagSet.has(k));run();},flagSet.has(f[0])));
 const presets=E('div','eb-row',null,body);
 [['手机号','1[3-9]\\d{9}','联系我 13812345678 或 19987654321'],['邮箱','[\\w.]+@[\\w.]+\\.\\w+','邮箱 a@test.com 和 b@demo.cn'],['日期','(\\d{4})-(\\d{2})-(\\d{2})','活动 2026-12-31 到 2027-01-03'],['金额','¥(\\d+(\\.\\d+)?)','价格 ¥199.50，原价 ¥299']]
  .forEach(([n,p,t])=>CH(presets,n,()=>{pat.value=p;text.value=t;run();}));
 const text=E('textarea','eb-ta',null,body,'margin-top:8px');text.value='联系我 13812345678 或 19987654321';
 const hl=E('div','eb-card',null,body,'margin-top:8px;white-space:pre-wrap;word-break:break-all');
 const info=E('div','eb-sub','',body);
 function run(){let re;try{re=new RegExp(pat.value,[...flagSet].join(''));}catch(e){hl.textContent='正则错误：'+e.message;info.textContent='';return;}
  const t=text.value;let out='',last=0,count=0,groups=[];re.lastIndex=0;let m;
  const rx=new RegExp(pat.value,[...flagSet].join('').includes('g')?[...flagSet].join(''):[...flagSet].join('')+'g');
  while((m=rx.exec(t))&&count<200){out+=esc(t.slice(last,m.index))+'<mark>'+esc(m[0])+'</mark>';last=m.index+m[0].length;count++;
   if(m.length>1)groups.push(m.slice(1));if(m[0]==='')rx.lastIndex++;}
  out+=esc(t.slice(last));hl.innerHTML=out||esc(t);
  info.textContent=`匹配 ${count} 处`+(groups.length?' · 分组：'+groups.map(g=>'['+g.join(', ')+']').join(' '):'');}
 pat.oninput=text.oninput=run;run();return{update(){},destroy(){}};},

'password-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);E('b',null,'密码生成与强度',bar);E('span','eb-sub','本地生成，不上传',bar);
 let len=16;const opts={upper:true,lower:true,digit:true,symbol:true};
 const row=E('div','eb-row',null,body);E('span','eb-lab','长度',row);
 const rg=E('input','eb-range',null,row);rg.type='range';rg.min=6;rg.max=32;rg.value=len;const lv=E('b',null,String(len),row);
 rg.oninput=()=>{len=+rg.value;lv.textContent=len;gen();};
 const orow=E('div','eb-row',null,body,'margin:6px 0');
 [['upper','大写'],['lower','小写'],['digit','数字'],['symbol','符号']].forEach(([k,n])=>CH(orow,n,b=>{opts[k]=!opts[k];b.classList.toggle('on',opts[k]);gen();},true));
 const out=IN(body,'','', 'width:100%;font-family:monospace;font-size:16px');out.readOnly=true;
 const meter=E('div',null,null,body,'height:9px;border-radius:99px;background:var(--card2);overflow:hidden;margin:8px 0');
 const fill=E('div',null,null,meter,'height:100%;transition:all .3s');
 const info=E('div','eb-sub','',body);
 const brow=E('div','eb-row',null,body,'margin-top:8px');
 BT(brow,'重新生成',gen,'pri');BT(brow,'复制密码',()=>ctx.copy(out.value));
 function gen(){let pool='';if(opts.upper)pool+='ABCDEFGHJKLMNPQRSTUVWXYZ';if(opts.lower)pool+='abcdefghjkmnpqrstuvwxyz';
  if(opts.digit)pool+='23456789';if(opts.symbol)pool+='!@#$%^&*_-+=?';
  if(!pool){out.value='';info.textContent='至少选一种字符类型';fill.style.width='0';return;}
  const buf=new Uint32Array(len);crypto.getRandomValues(buf);
  out.value=[...buf].map(n=>pool[n%pool.length]).join('');
  const bits=Math.round(len*Math.log2(pool.length));
  const level=bits<40?['弱','#dc2626',25]:bits<65?['中','#eab308',50]:bits<90?['强','#22c55e',78]:['很强','#16a34a',100];
  fill.style.width=level[2]+'%';fill.style.background=level[1];
  info.textContent=`强度 ${level[0]} · 约 ${bits} bit 熵 · 字符池 ${pool.length} 个 · 建议不同网站用不同密码并开启两步验证`;}
 gen();return{update(){},destroy(){}};},

'markdown-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);E('b',null,'Markdown 预览',bar);E('span','eb-sub','简易本地解析',bar);
 const wrap=E('div',null,null,body,'display:grid;grid-template-columns:1fr 1fr;gap:10px;height:100%');
 const inp=E('textarea','eb-ta',null,wrap,'height:100%;min-height:260px');
 inp.value='# 标题一\n\n这是 **加粗** 和 *斜体*，还有 `行内代码`。\n\n## 列表\n- 第一项\n- 第二项\n- [x] 已完成\n- [ ] 待办\n\n> 引用一句话\n\n```js\nconst x = 1;\n```\n\n[链接文字](https://example.com)';
 const prev=E('div','eb-card',null,wrap,'overflow:auto;margin:0');
 function inline(s){return esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<i>$1</i>')
  .replace(/`([^`]+)`/g,'<code style="background:var(--card2);padding:1px 5px;border-radius:5px">$1</code>')
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener" style="color:var(--acc)">$1</a>');}
 function render(){const lines=inp.value.split('\n');let html='',inCode=false,inList=false;
  const closeList=()=>{if(inList){html+='</ul>';inList=false;}};
  lines.forEach(line=>{if(line.startsWith('```')){closeList();html+=inCode?'</pre>':'<pre style="background:var(--card2);padding:10px;border-radius:10px;overflow:auto">';inCode=!inCode;return;}
   if(inCode){html+=esc(line)+'\n';return;}
   const h=line.match(/^(#{1,3})\s+(.*)/);if(h){closeList();const lv=h[1].length;html+=`<div style="font-size:${26-lv*4}px;font-weight:800;margin:10px 0 6px">${inline(h[2])}</div>`;return;}
   if(/^>\s?/.test(line)){closeList();html+=`<div style="border-left:3px solid var(--acc);padding:4px 10px;color:var(--sub);margin:6px 0">${inline(line.replace(/^>\s?/,''))}</div>`;return;}
   const li=line.match(/^-\s+(\[( |x)\]\s+)?(.*)/);if(li){if(!inList){html+='<ul style="margin:6px 0;padding-left:20px">';inList=true;}
    html+=`<li>${li[2]!=null?(li[2]==='x'?'[已完成] ':'[待办] '):''}${inline(li[3])}</li>`;return;}
   closeList();if(line.trim()==='---')html+='<hr style="border:0;border-top:1px solid var(--line)">';
   else if(line.trim())html+=`<p style="margin:6px 0">${inline(line)}</p>`;});
  closeList();if(inCode)html+='</pre>';prev.innerHTML=html||'<span class="eb-sub">左侧输入 Markdown</span>';}
 inp.oninput=render;render();return{update(){},destroy(){}};},

'draw-board':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';body.style.overflow='hidden';
 let color='#2563eb',size=5,eraser=false,strokes=[],cur=null;
 const colors=['#111827','#2563eb','#dc2626','#16a34a','#f59e0b','#9333ea','#ec4899'];
 colors.forEach(c=>{const b=E('button',null,'',bar,`width:40px;height:40px;border-radius:50%;border:3px solid ${c===color?'var(--acc)':'var(--line)'};background:${c};cursor:pointer`);b.onclick=()=>{color=c;eraser=false;[...bar.querySelectorAll('button')].forEach(x=>x.style.borderColor='var(--line)');b.style.borderColor='var(--acc)';};});
 const rg=E('input','eb-range',null,bar,'max-width:110px');rg.type='range';rg.min=1;rg.max=24;rg.value=size;rg.oninput=()=>size=+rg.value;
 BT(bar,'橡皮',b=>{eraser=!eraser;b.classList.toggle('on',eraser);});
 BT(bar,'撤销',()=>{strokes.pop();redraw();});BT(bar,'清空',()=>{strokes=[];redraw();});
 BT(bar,'导出 PNG',()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(cv,0,0);c.toBlob(b=>dl(b,'drawing.png'));},'pri');
 const cv=E('canvas','eb-cv',null,body,'background:#fff');
 function redraw(){const{W,H,g}=fitCanvas(cv);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.lineCap=g.lineJoin='round';
  strokes.forEach(s=>{g.strokeStyle=s.color;g.lineWidth=s.size;g.beginPath();s.pts.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));if(s.pts.length===1)g.lineTo(s.pts[0].x+.1,s.pts[0].y);g.stroke();});}
 const pos=e=>{const rect=cv.getBoundingClientRect();return{x:e.clientX-rect.left,y:e.clientY-rect.top};};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);cur={color:eraser?'#ffffff':color,size:eraser?size*3:size,pts:[pos(e)]};strokes.push(cur);redraw();};
 cv.onpointermove=e=>{if(cur){cur.pts.push(pos(e));redraw();}};
 cv.onpointerup=()=>cur=null;
 requestAnimationFrame(redraw);return{update(){redraw();},destroy(){}};},

'snake-game':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.padding='0';body.style.overflow='hidden';
 const N=18;let snake,dir,nextDir,food,score,timer=null,speed=160;
 const scoreEl=E('b',null,'分数 0',bar);BT(bar,'开始/重开',start,'pri');
 BT(bar,'加速',()=>{speed=Math.max(70,speed-30);restartTimer();ctx.toast('速度 '+speed+'ms/步');});
 E('span','eb-sub','方向键/WASD 或下方按钮',bar);
 const wrap=E('div',null,null,body,'display:flex;flex-direction:column;height:100%');
 const cv=E('canvas',null,null,wrap,'flex:1;width:100%;display:block;background:#0f172a;touch-action:none');
 const pad=E('div',null,null,wrap,'display:grid;grid-template-columns:repeat(3,56px);justify-content:center;gap:4px;padding:8px;background:var(--card2)');
 const mkPad=(label,dx,dy,col)=>{const b=BT(pad,label,()=>setDir(dx,dy));b.style.gridColumn=col;b.style.minHeight='48px';return b;};
 mkPad('↑',0,-1,2);mkPad('←',-1,0,1);mkPad('↓',0,1,2);mkPad('→',1,0,3);
 function placeFood(){do{food={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*N)};}while(snake.some(s=>s.x===food.x&&s.y===food.y));}
 function start(){snake=[{x:8,y:9},{x:7,y:9},{x:6,y:9}];dir={x:1,y:0};nextDir=dir;score=0;scoreEl.textContent='分数 0';placeFood();restartTimer();draw();}
 function restartTimer(){clearInterval(timer);timer=setInterval(step,speed);}
 function setDir(x,y){if(dir.x===-x&&dir.y===-y)return;nextDir={x,y};}
 const keyH=e=>{const k=e.key.toLowerCase();const map={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
  if(map[k]){e.preventDefault();setDir(map[k][0],map[k][1]);}};
 document.addEventListener('keydown',keyH);
 let ts=null;cv.onpointerdown=e=>ts={x:e.clientX,y:e.clientY};
 cv.onpointerup=e=>{if(!ts)return;const dx=e.clientX-ts.x,dy=e.clientY-ts.y;if(Math.max(Math.abs(dx),Math.abs(dy))>24)setDir(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0,Math.abs(dx)>Math.abs(dy)?0:Math.sign(dy));ts=null;};
 function step(){dir=nextDir;const head={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
  if(head.x<0||head.y<0||head.x>=N||head.y>=N||snake.some(s=>s.x===head.x&&s.y===head.y)){clearInterval(timer);ctx.toast('游戏结束，分数 '+score+'，点开始重开');draw(true);return;}
  snake.unshift(head);
  if(head.x===food.x&&head.y===food.y){score+=10;scoreEl.textContent='分数 '+score;placeFood();}else snake.pop();
  draw();}
 function draw(over){const rect=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=rect.width*d;cv.height=rect.height*d;
  const g=cv.getContext('2d');g.scale(d,d);const W=rect.width,H=rect.height,cell=Math.min(W,H)/N,ox=(W-cell*N)/2,oy=(H-cell*N)/2;
  g.fillStyle='#0f172a';g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.06)';
  for(let i=0;i<=N;i++){g.beginPath();g.moveTo(ox+i*cell,oy);g.lineTo(ox+i*cell,oy+cell*N);g.stroke();g.beginPath();g.moveTo(ox,oy+i*cell);g.lineTo(ox+cell*N,oy+i*cell);g.stroke();}
  g.fillStyle='#f43f5e';g.beginPath();g.arc(ox+(food.x+.5)*cell,oy+(food.y+.5)*cell,cell*.36,0,7);g.fill();
  snake.forEach((s,i)=>{g.fillStyle=i===0?'#4ade80':hsl(145,70,55-i*2);g.beginPath();g.roundRect(ox+s.x*cell+1.5,oy+s.y*cell+1.5,cell-3,cell-3,5);g.fill();});
  if(over){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='700 26px system-ui';g.textAlign='center';g.fillText('游戏结束 · '+score+' 分',W/2,H/2);}}
 start();return{update(){},destroy(){clearInterval(timer);document.removeEventListener('keydown',keyH);}};},

'memory-game':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);
 let pairs=8,cards=[],open=[],matched=0,steps=0,sec=0,timer=null,lock=false;
 const stat=E('b',null,'',bar);BT(bar,'重开',start,'pri');
 [['简单 6对',6],['普通 8对',8],['困难 12对',12]].forEach(([n,p])=>CH(bar,n,b=>{pairs=p;[...bar.querySelectorAll('.eb-chip')].forEach(x=>x.classList.toggle('on',x===b));start();},p===pairs));
 const grid=E('div',null,null,body,'display:grid;gap:8px');
 const symbols=['星','月','山','水','风','云','花','雪','松','海','光','梦'];
 function start(){clearInterval(timer);sec=0;steps=0;matched=0;open=[];lock=false;
  const deck=[...symbols.slice(0,pairs),...symbols.slice(0,pairs)].sort(()=>Math.random()-.5);
  cards=deck.map(s=>({s,up:false,done:false}));
  grid.style.gridTemplateColumns=`repeat(${pairs<=6?4:pairs<=8?4:6},1fr)`;
  timer=setInterval(()=>{sec++;sync();},1000);render();sync();}
 function sync(){stat.textContent=`步数 ${steps} · 用时 ${sec}s · 已配 ${matched}/${pairs}`;}
 function render(){grid.innerHTML='';cards.forEach((c,i)=>{const b=E('button',null,c.up||c.done?c.s:'?',grid,
   `min-height:64px;border:0;border-radius:14px;cursor:pointer;font-size:24px;font-weight:800;color:${c.up||c.done?'#fff':'var(--sub)'};background:${c.done?'#22c55e':c.up?'var(--acc)':'var(--card2)'};transition:all .25s;transform:${c.up?'rotateY(0)':'rotateY(0)'}`);
   b.onclick=()=>flip(i);});}
 function flip(i){const c=cards[i];if(lock||c.up||c.done)return;c.up=true;open.push(i);render();
  if(open.length===2){steps++;sync();const[a,b]=open;
   if(cards[a].s===cards[b].s){cards[a].done=cards[b].done=true;matched++;open=[];sync();render();
    if(matched===pairs){clearInterval(timer);ctx.toast(`完成！${steps} 步 · ${sec} 秒`);}}
   else{lock=true;setTimeout(()=>{cards[a].up=cards[b].up=false;open=[];lock=false;render();},650);}}}
 start();return{update(){},destroy(){clearInterval(timer);}};},

'metronome':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.textAlign='center';
 let bpm=90,beats=4,beat=0,playing=false,timer=null,ac=null;
 E('b',null,'节拍器',bar);E('span','eb-sub','WebAudio 发声',bar);
 const bpmEl=E('div',null,'90',body,'font-size:64px;font-weight:800;line-height:1.1');E('div','eb-sub','BPM',body);
 const dots=E('div','eb-row',null,body,'justify-content:center;margin:14px 0');
 let dotEls=[];function drawDots(){dots.innerHTML='';dotEls=Array.from({length:beats},(_,i)=>E('div',null,'',dots,
  `width:${i===0?22:16}px;height:${i===0?22:16}px;border-radius:50%;background:var(--card2);border:2px solid var(--line);transition:all .08s`));}
 drawDots();
 const rg=E('input','eb-range',null,body,'width:80%');rg.type='range';rg.min=40;rg.max=200;rg.value=bpm;
 rg.oninput=()=>{bpm=+rg.value;bpmEl.textContent=bpm;if(playing)restart();};
 const row=E('div','eb-row',null,body,'justify-content:center;margin:8px 0');
 [2,3,4,6].forEach(n=>CH(row,n+' 拍',b=>{beats=n;beat=0;[...row.children].forEach(x=>x.classList.toggle('on',x===b));drawDots();},n===beats));
 const tempo=E('div','eb-row',null,body,'justify-content:center');
 [['慢板 60',60],['行板 76',76],['中板 96',96],['快板 132',132]].forEach(([n,v])=>CH(tempo,n,()=>{bpm=v;rg.value=v;bpmEl.textContent=v;if(playing)restart();}));
 const playBtn=BT(body,'开始',toggle,'pri');playBtn.style.cssText='min-width:140px;min-height:52px;font-size:17px;margin-top:12px';
 function click(accent){if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=accent?1560:1040;o.type='sine';
  g.gain.setValueAtTime(.5,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.09);
  o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.1);}
 function tick(){dotEls.forEach((d,i)=>{d.style.background=i===beat?(i===0?'#f43f5e':'var(--acc)'):'var(--card2)';d.style.transform=i===beat?'scale(1.35)':'none';});
  click(beat===0);beat=(beat+1)%beats;}
 function restart(){clearInterval(timer);timer=setInterval(tick,60000/bpm);}
 function toggle(){playing=!playing;playBtn.textContent=playing?'停止':'开始';
  if(playing){beat=0;tick();restart();}else{clearInterval(timer);dotEls.forEach(d=>{d.style.background='var(--card2)';d.style.transform='none';});}}
 return{update(){},destroy(){clearInterval(timer);if(ac)ac.close();}};},

'timer-lab':function(el,params,ctx){const r=rootOf(el),bar=barOf(r),body=bodyOf(r);body.style.textAlign='center';
 let focusMin=25,restMin=5,remain=focusMin*60,total=remain,mode='专注',running=false,timer=null,rounds=0;
 E('b',null,'番茄钟',bar);const roundEl=E('span','eb-sub','已完成 0 轮',bar);
 const cv=E('canvas',null,null,body,'width:230px;height:230px;display:block;margin:6px auto');cv.width=460;cv.height=460;
 const row=E('div','eb-row',null,body,'justify-content:center');
 const startBtn=BT(row,'开始专注',toggle,'pri');startBtn.style.minWidth='120px';
 BT(row,'重置',()=>{stop();mode='专注';remain=total=focusMin*60;draw();});
 BT(row,'跳过本段',next);
 const cfg=E('div','eb-row',null,body,'justify-content:center;margin-top:10px');
 [['专注',()=>focusMin,v=>focusMin=v],['休息',()=>restMin,v=>restMin=v]].forEach(([n,get,set])=>{
  E('span','eb-lab',n+'(分)',cfg);const inp=IN(cfg,'',get(),'width:64px');inp.type='number';inp.min=1;inp.max=90;
  inp.onchange=()=>{set(clamp(+inp.value||get(),1,90));inp.value=get();if(!running){remain=total=(mode==='专注'?focusMin:restMin)*60;draw();}};});
 const quick=E('div','eb-row',null,body,'justify-content:center;margin-top:6px');
 [['演示 10秒',()=>{stop();mode='专注';remain=total=10;draw();}],['25/5 经典',()=>{focusMin=25;restMin=5;stop();mode='专注';remain=total=1500;draw();}],['50/10 深度',()=>{focusMin=50;restMin=10;stop();mode='专注';remain=total=3000;draw();}]]
  .forEach(([n,f])=>CH(quick,n,f));
 function draw(){const g=cv.getContext('2d');g.clearRect(0,0,460,460);
  g.lineWidth=26;g.strokeStyle=getComputedStyle(el).getPropertyValue('--card2')||'#e5e7eb';
  g.beginPath();g.arc(230,230,190,0,7);g.stroke();
  g.strokeStyle=mode==='专注'?'#f43f5e':'#22c55e';g.lineCap='round';
  g.beginPath();g.arc(230,230,190,-Math.PI/2,-Math.PI/2+Math.PI*2*(total?remain/total:0));g.stroke();
  g.fillStyle=getComputedStyle(el).getPropertyValue('--ink')||'#111';g.textAlign='center';
  g.font='800 84px system-ui';const mm=String(Math.floor(remain/60)).padStart(2,'0'),ss=String(remain%60).padStart(2,'0');
  g.fillText(mm+':'+ss,230,248);g.font='600 30px system-ui';g.fillStyle=mode==='专注'?'#f43f5e':'#22c55e';
  g.fillText(mode+(running?'中':' · 已暂停'),230,300);}
 function beep(){try{const ac=new(window.AudioContext||window.webkitAudioContext)(),o=ac.createOscillator(),g=ac.createGain();
  o.frequency.value=880;g.gain.setValueAtTime(.4,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.6);
  o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.65);}catch(e){}}
 function next(){beep();if(mode==='专注'){rounds++;roundEl.textContent='已完成 '+rounds+' 轮';mode='休息';remain=total=restMin*60;ctx.toast('专注完成，休息一下');}
  else{mode='专注';remain=total=focusMin*60;ctx.toast('休息结束，开始专注');}draw();}
 function stop(){running=false;clearInterval(timer);startBtn.textContent='开始'+mode;}
 function toggle(){if(running){stop();draw();return;}running=true;startBtn.textContent='暂停';
  clearInterval(timer);timer=setInterval(()=>{remain--;if(remain<=0){remain=0;draw();next();}else draw();},1000);draw();}
 draw();return{update(){},destroy(){clearInterval(timer);}};}
};
})();
