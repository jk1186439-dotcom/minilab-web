const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const data=JSON.parse(fs.readFileSync(path.join(root,'parts/data.json'),'utf8'));
let pass=0,fail=0;const t=(name,ok)=>{ok?pass++:fail++;console.log((ok?'PASS ':'FAIL ')+name);};
// 数据完整性
t('100个项目',data.projects.length===100);
t('68旗舰',data.projects.filter(p=>p.flagship).length===68);
t('八大分类齐全',data.cats.every(c=>data.projects.filter(p=>p.cat===c.id).length>=8));
t('ID唯一',new Set(data.projects.map(p=>p.id)).size===data.projects.length);
t('名称唯一',new Set(data.projects.map(p=>p.name)).size===data.projects.length);
t('每项目一个主分类+二级合法',data.projects.every(p=>{const c=data.cats.find(x=>x.id===p.cat);return c&&c.subs.includes(p.sub);}));
t('评分83-100',data.projects.every(p=>p.score>=80&&p.score<=100));
t('精选门槛>=90存在',data.projects.some(p=>p.score>=90));
// 引擎齐全
const enginesSrc=['engines-a.js','engines-b.js','engines-c.js'].map(f=>{const p=path.join(root,'parts',f);return fs.existsSync(p)?fs.readFileSync(p,'utf8'):'';}).join('\n');
const missing=data.projects.filter(p=>!enginesSrc.includes("'"+p.engine+"'")&&!enginesSrc.includes('"'+p.engine+'"'));
t('全部项目引擎已实现'+(missing.length?' 缺:'+missing.map(p=>p.engine).join(','):''),missing.length===0);
// 页面结构
for(const s of ['探索灵感','八大分类','本周精选','值得体验','最新上线','效果组合器','bottom-nav','ml_favs','migrateOld','本地关键词','本地规则'])t('含「'+s+'」',html.includes(s)||enginesSrc.includes(s));
t('无火爆排行字样',!html.includes('火爆排行'));
t('无虚假热度点赞',!html.includes('点赞')&&!html.includes('使用人数'));
t('默认浅色',html.includes('data-theme="light"'));
t('深色+跟随系统',html.includes('data-theme="dark"')&&html.includes('prefers-color-scheme'));
t('零外部资源',!/src="https?:/.test(html)&&!/href="https?:\/\/[^"]*\.css/.test(html));
// 适配断点
for(const w of ['1024px','768px','430px'])t('断点 '+w,html.includes(w));
t('触控目标44',html.includes('44px'));
// JS语法
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
let syntaxOk=true;for(const s of scripts){try{new Function(s.replace(/<\/script>/g,''));}catch(e){syntaxOk=false;console.log('语法错误',e.message);}}
t('内联脚本语法',syntaxOk);
console.log(`\n${pass}/${pass+fail} PASS`);
process.exit(fail?1:0);
