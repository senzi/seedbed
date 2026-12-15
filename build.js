import {readdirSync,unlinkSync,readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
const site=JSON.parse(readFileSync('seeds.json','utf8'))
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const ids=new Set()
function check(obj,fields){
 for(const key of fields.split(' ')) if(typeof obj[key]!=='string'||!obj[key].trim()) throw Error('缺少字段 '+key)
 if(new URL(obj.url).protocol!=='https:') throw Error(obj.url)
}
check(site,'name author slogan excerpt content url')
const num=n=>String(n).padStart(2,'0')
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const theme=`<button class="theme" aria-label="切换主题">
 ${icon('M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z')}
 ${icon('M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.2 2.2m11.6 11.6L20 20M4 20l2.2-2.2M17.8 6.2 20 4')}
</button>`
const copy=`<button class="copy">${icon('M9 8h11v13H9z M15 6V3H4v13h3')}<span aria-live="polite">复制</span></button>`
const figure=s=>`<canvas width="180" height="144" data-shape="${esc(s.icon||'sphere')}" aria-hidden="true"></canvas>`
const pages=new Map()
function reader(s,i){
 const idea=s===site
 const title=idea?'种子理念':s.title
 const body=idea?s.content:s.prompt
 const paragraphs=body.split(/\n\n+/).map(p=>`<p>${esc(p).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')}</p>`).join('')
 const credit=idea?'':`<a class="source" href="${esc(s.url)}" target="_blank" rel="noopener">微博原帖</a>`
 const id=idea?'idea':'seed-'+s.id
 pages.set(id,[title,`<main class="reader">
 <a class="dismiss" href="./${idea?'':'#library'}" aria-label="返回首页"></a>
 <div class="actions">${theme}${idea?'':copy}</div>
 <article>
 <div class="meta">${idea?'<img src="mark.svg" alt="">':figure(s)}${idea?'SEEDBED　/　序':'SEED / '+num(i+1)}${credit}</div>
 <h1>${esc(title)}</h1>
 <div class="prose" ${idea?'':'data-text="'+esc(body)+'"'}>${paragraphs}</div>
 </article></main>`])
 return id+'.html'
}
const idea=reader(site)
const cards=site.seeds.map((s,i)=>{
 check(s,'id title summary prompt url')
 if(!/^[\w-]+$/.test(s.id)||ids.has(s.id.toLowerCase()))throw Error(s.id)
 ids.add(s.id.toLowerCase())
 const tags=(s.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')
 return `<a class="card" href="${reader(s,i)}"><div class="meta">${figure(s)}SEED / ${num(i+1)}</div><h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p><div class="tags">${tags}</div></a>`
}).join('')
pages.set('index',['种子提示词',`<nav><div class="wrap"><a class="brand" href="./"><img src="mark.svg" alt="">${esc(site.name)} <small>SEEDBED</small></a><a href="${idea}">种子理念</a><a href="#library">种子库</a>${theme}</div></nav>
<main><div class="hero"><div class="wrap"><canvas id="art" aria-hidden="true"></canvas><div class="intro">
<div class="label">种子提示词　 /　 SEED PROMPTS</div>
<h1>${esc(site.slogan)}</h1><p>${esc(site.excerpt)}</p>
<a class="read" href="${idea}">阅读理念全文 ${icon('M4 12h16m-7-7 7 7-7 7')}</a></div></div></div>
<div class="wrap" id="library"><header><h2>种子库</h2><small>[ ${num(ids.size)} ]</small></header>
<div class="grid">${cards}</div></div></main>`])
mkdirSync('dist',{recursive:true})
for(const file of readdirSync('dist')){
 if(/^seed-[\w-]+\.html$/.test(file)&&!pages.has(file.slice(0,-5))) unlinkSync('dist/'+file)
}
for(const f of ['style.css','app.js','mark.svg'])copyFileSync(f,'dist/'+f)
for(const [id,[title,content]] of pages){
 writeFileSync('dist/'+id+'.html',`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script>try{if(localStorage.getItem('seedbed-theme')==='dark') document.documentElement.dataset.theme='dark'}catch{}</script>
<title>${esc(title)} · ${esc(site.name)}</title><link rel="icon" href="mark.svg"><link rel="stylesheet" href="style.css">
<body>${content}<script type="module" src="app.js"></script></body></html>`)
}
