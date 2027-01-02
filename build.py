import json,pathlib
root=pathlib.Path(__file__).parent
data=json.loads((root/'parts/data.json').read_text())
css=(root/'parts/style.css').read_text()
engines=''
for f in ['engines-a.js','engines-b.js','engines-c.js']:
    p=root/'parts'/f
    engines+=p.read_text()+'\n' if p.exists() else ''
app=(root/'parts/app.js').read_text()
html=f'''<!doctype html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="MiniLab 2.0 微效工坊：109 个质量收录的动画、组件、3D、图表、工具、趣味互动、产品案例与 AI 工具，全部可实际体验、调参、复制代码。">
<title>MiniLab 2.0 微效工坊</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='24' fill='%235b5bd6'/%3E%3Ctext x='50' y='66' font-size='52' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='bold'%3EM%3C/text%3E%3C/svg%3E">
<style>{css}</style>
</head>
<body>
<header class="topbar"><div class="topbar-in">
<a class="logo" href="#/"><span class="logo-mark"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" fill="currentColor"/></svg></span>MiniLab<span style="color:var(--acc);font-size:13px">2.0</span></a>
<div class="top-search"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="top-q" placeholder="搜索动画、组件、工具、案例…" aria-label="全局搜索"></div>
<button class="icon-btn" id="theme-btn" aria-label="切换主题"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4 7 7 0 0 0 20 13.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>
<a class="icon-btn" href="#/favs" aria-label="收藏"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 6.8 5.1 4.8 7.7 4.8c1.7 0 3.3.9 4.3 2.3 1-1.4 2.6-2.3 4.3-2.3 2.6 0 4.7 2 4.7 4.8 0 3.7-3 6.9-9 10.9z" fill="none" stroke="currentColor" stroke-width="1.9"/></svg></a>
<a class="icon-btn" href="#/me" aria-label="个人中心"><svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4.5 20c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></a>
</div></header>
<main class="wrap" id="app"><div class="skel" style="margin-top:40px"></div></main>
<nav class="bottom-nav">
<a href="#/" data-route="home">发现</a><a href="#/cat/animation" data-route="cat">分类</a><a href="#/composer" data-route="composer">组合器</a><a href="#/favs" data-route="favs">收藏</a><a href="#/me" data-route="me">我的</a>
</nav>
<div class="toast" id="toast" role="status"></div>
<script>
const CATS={json.dumps(data['cats'],ensure_ascii=False)};
const PROJECTS={json.dumps(data['projects'],ensure_ascii=False)};
{engines}
{app}
</script>
</body>
</html>'''
(root/'index.html').write_text(html)
print('built',len(html))
