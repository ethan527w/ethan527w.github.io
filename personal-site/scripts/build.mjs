import {profile as p, projects, publications} from '../site/content.mjs'
import {writing} from '../site/writing.mjs'
import {mkdirSync,readFileSync,writeFileSync,cpSync,rmSync} from 'node:fs'
const origin = 'https://ethan527w.github.io/'
const absolute = path => origin + (path === 'index.html' ? '' : path)
const canonicalPages = []
const events=readFileSync("site/assets/events.csv","utf8").trim().split(/\r?\n/).slice(1).map(row=>row.split(','))
rmSync("dist",{recursive:true,force:true})
mkdirSync('dist')
// Only copy public assets used by the site, including font licenses.
mkdirSync('dist/assets')
for(const asset of [
  'DMSans_400Regular.ttf','DMSans_700Bold.ttf','Lora_400Regular.ttf',
  'dm-sans-license.txt','lora-license.txt','Ethan_Wu_Academic_CV.pdf',
  'style.css','trace.js','timing.js','events.csv','ew.svg','bridge.webp',
  ...projects.slice(0,3).map(p=>p.art+'.webp')
]) cpSync('site/assets/'+asset,'dist/assets/'+asset)
const icons={
  globe:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4" ry="9.4"/><path d="M3 12h18"/>',
  mail:'<rect x="2" y="4.3" width="20" height="15.4" rx="2.6"/><path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6"/>',
  cv:'<path d="M14.2 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 12h8m-8 4h6"/>',
  git:'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.635 22.41c.575.106.785-.25.785-.556v-2.14c-3.2.694-3.871-1.356-3.871-1.356-.523-1.328-1.278-1.681-1.278-1.681-1.045-.714.08-.699.08-.699 1.155.08 1.763 1.186 1.763 1.186 1.026 1.756 2.69 1.25 3.345.955.104-.74.401-1.25.729-1.537-2.55-.29-5.237-1.276-5.237-5.687 0-1.256.45-2.28 1.181-3.084-.118-.291-.511-1.46.113-3.04 0 0 .963-.308 3.161 1.177a11.1 11.1 0 0 1 5.756 0c2.195-1.486 3.157-1.177 3.157-1.177.625 1.58.233 2.749.114 3.04.735.804 1.18 1.828 1.18 3.084 0 4.423-2.693 5.394-5.253 5.679.413.356.782 1.057.782 2.131v3.149c0 .31.208.668.793.555A11.5 11.5 0 0 0 12 .7Z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
}
const icon=id=>`<svg class="icon ${id}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const url=(name,zh)=> (zh?'zh-'+name:({projects:'work',research:'studies',about:'bio'}[name]??name))+'.html'
for(const zh of [false,true]){
  const l=(en,cn)=>zh?cn:en
  const t=a=>Array.isArray(a)?a[+zh]:a
  const go=key=>url(key,zh)
  const nav={index:l("Home","首页"),projects:l("Projects","项目"),research:l("Research","研究"),writing:l("Writing","文集"),about:l("About","关于")}
  function page(name,section,title,html,description=t(p.intro)){
    const en=url(name,false),cn=url(name,true)
    const canonical=absolute(go(name))
    canonicalPages.push(canonical)
    const result=`<!doctype html>
<html lang="${l("en","zh-CN")}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name==='index'?l('Ethan Wu · Engineering and Writing','吴奕辰 · 工程与写作'):esc(title)+' · Ethan Wu'}</title>
<meta name="description" content="${esc(description).replaceAll('"','&quot;')}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${absolute(en)}"><link rel="alternate" hreflang="zh-CN" href="${absolute(cn)}">
<meta property="og:site_name" content="Ethan Wu">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${name==='index'?l('Ethan Wu · Engineering and Writing','吴奕辰 · 工程与写作'):esc(title)+' · Ethan Wu'}">
<meta property="og:description" content="${esc(description).replaceAll('"','&quot;')}">
<meta property="og:type" content="${section==='writing' && name!=='writing'?'article':'website'}">
<meta property="og:image" content="${origin}assets/bridge.webp">
<link rel="icon" type="image/svg+xml" href="assets/ew.svg"><link rel="stylesheet" href="assets/style.css">
${name==='tickflow'?'<script src="assets/trace.js" defer></script>':name==='mosaic'?'<script src="assets/timing.js" defer></script>':''}</head><body>
<a href="#content" class="skip">${l("Skip to content","跳到正文")}</a>
<header><div class="wrap mast">
<a href="${go('index')}" class="brand" aria-label="${l('Ethan Wu home','吴奕辰的首页')}"><img src="assets/ew.svg" width="65" height="39" alt="EW"></a>
<nav aria-label="${l('Main navigation','主导航')}">${Object.entries(nav).map(([key,value])=>`<a href="${go(key)}" ${section===key?'aria-current="'+(name===key?'page':'true')+'"':''}>${value}</a>`).join('')}</nav>
<a class="switch" lang="${l('zh-CN','en')}" href="${url(name,!zh)}">${icon('globe')}${l('中文','English')}</a>
</div></header>
<main class="wrap" id="content">${html}</main>
<footer class="wrap"><span>© 2026 Ethan Wu</span><span>${l('Updated ','更新于 ')}${t(p.updated)}</span>
<a href="mailto:${p.email}">${p.email}</a><a href="${p.github}">GitHub</a><a href="${p.linkedin}">LinkedIn</a></footer></body></html>`
    writeFileSync('dist/'+go(name),result)
  }
  const socials=`<div class="actions"><a class="primary" href="assets/Ethan_Wu_Academic_CV.pdf" aria-label="${l('Academic CV (PDF)','英文学术简历 PDF')}">${icon('cv')}${l('Academic CV','学术简历')}</a>
    <a href="${p.github}">${icon('git')}GitHub</a><a href="mailto:${p.email}">${icon('mail')}${l('Email','邮件')}</a></div>`
  function heading(title,key,label){
    return `<div class="section-title"><h2>${title}</h2><a class="more" href="${go(key)}">${key==='projects'?icon("grid"):''}${label}</a></div>`
  }
  const art=q=>`<div class="art ${q.art}"><img src="assets/${q.art}.webp" alt="" width="1100" height="733"></div>`
  const cards=`<div class="cards">${projects.slice(0,3).map(q=>`<a class="card" href="${go(q.slug)}">${art(q)}<div class="meta">${t(q.area)}</div><h3>${t(q.title)}</h3><p>${t(q.summary)}</p></a>`).join('')}</div>`
  const pubs=n=>publications.slice(0,n).map(w=>`<article class="pub" id="${w.id}"><div class="meta">${t(w.type)}</div>
  <h3 lang="en"><a href="${w.href}">${w.title}</a></h3><p>${w.authors.replace('Yichen Wu','<strong>Yichen Wu</strong>')}</p><div class="byline">${w.venue}${w.extra?`<a href="${w.extra}">${l('Code','代码')}</a>`:''}</div></article>`).join('')
  const essays=n=>writing.slice(0,n).map(w=>`<a href="${go(w.slug)}" class="row"><div class="meta">${t(w.type)}${w.date?'<small>'+w.date+'</small>':''}</div><div><h3 lang="${w.language}">${w.title}</h3><p>${t(w.summary)}</p></div></a>`).join('')
  const next=(slug,text)=>`<div class="next"><a class="more" href="${go(slug)}">${text}</a></div>`
  const lead=(title,desc)=>`<div class="lead"><h1>${title}</h1><p>${desc}</p></div>`
  page('index','index',nav.index,`<section class="hero">
    <div class="intro"><h1>${l('Ethan Wu','吴奕辰')} <span lang="${l('zh','en')}">${l('吴奕辰','Ethan Wu')}</span></h1>
    <p>${t(p.intro).replace(l('NYU Tandon','纽约大学坦登工程学院'),'<a href="https://engineering.nyu.edu/">'+l('NYU Tandon','纽约大学坦登工程学院')+'</a>')}</p>
    ${socials}</div>
    <img class="bridge" src="assets/bridge.webp" width="1536" height="1024" fetchpriority="high" alt="${l('Brooklyn Bridge and the Manhattan skyline in blue ink','蓝色钢笔画中的布鲁克林大桥与曼哈顿天际线')}">
  </section>
  <section class="block">${heading(l('Selected work','精选项目'),'projects',l('All projects','全部项目'))}${cards}</section>
  <section class="block">${heading(l('Selected publications','精选研究成果'),'research',l('All research','全部研究'))}${pubs(2)}</section>
  <section class="block">${heading(nav.writing,'writing',l('All writing','完整目录'))}${essays(3)}</section>`)
  page('projects','projects',nav.projects,`${lead(nav.projects,l('Digital hardware, wearable robotics and a little music.','数字电路、可穿戴机器人，还有一点音乐。'))}
  ${cards}<section class="block"><h2>${l('Earlier projects','早期项目')}</h2>${projects.slice(3).map(q=>`<a class="row" href="${go(q.slug)}"><div class="meta">${t(q.area)}</div><div><h3>${q.title}</h3><p>${t(q.summary)}</p></div></a>`).join('')}</section>`)
  page('research','research',nav.research,`<div class="reading wide">${lead(l('Research','研究'),l('I publish as Yichen Wu. My work on wearable robotics asks how early a sensor can detect a change in someone’s gait.','我的论文使用 Yichen Wu 署名。我关注可穿戴设备能提前多久发现一个人步态的变化。'))}
    <div class="refs"><a href="assets/Ethan_Wu_Academic_CV.pdf">${icon('cv')}${l('Academic CV (PDF)','英文学术简历 (PDF)')}</a><a href="${go("gait")}">${l("Gait experiments","步态实验")}</a></div>
    <section class="block"><h2>${l('Publications and reports','论文与报告')}</h2>${pubs(4)}</section>
    <section class="block prose"><h2>${l('Earlier research','早期研究')}</h2>
    <h3>Chiel Lab · Case Western Reserve University</h3><p>${l('I worked on simulation and analysis code for studies of compound action potentials in the nervous system of Aplysia, a sea slug.','我参与了海兔神经系统复合动作电位的研究，改进模拟和数据分析代码。')}</p>
    <h3>${l('Tsinghua University','清华大学')}</h3><p>${l('At the State Key Laboratory of Low-Dimensional Quantum Physics, I ran simulations in MATLAB and Mathematica and compared the edge-burst dynamics with theoretical predictions.','在低维量子物理国家重点实验室，我用 MATLAB 和 Mathematica 进行数值模拟，比较边缘爆发现象与理论预测。')}</p></section></div>`)
  page('writing','writing',nav.writing,`<div class="reading wide">${lead(l('Writing','文集'),l('Essays and poems in their original languages. I write about technology, growing up and the places I remember.','有些文章谈技术和人的身体，有些记下成长途中经过的地方。这里收录的是中英文原作。'))}${essays(99)}</div>`)
  for(const w of writing)page(w.slug,"writing",w.title,`<article class="reading essay"><div class="meta">${[t(w.type),w.date,w.language==='zh'?'中文':'English'].filter(Boolean).join(' · ')}</div><h1 lang="${w.language}">${w.title}</h1>
    ${zh!==(w.language==='zh')?`<p class="translation">${t(w.summary)}</p>`:''}
    <div class="original ${w.slug}" lang="${w.language}">${w.sub?'<h2>'+w.sub+'</h2>':''}${w.paragraphs.map(a=>'<p>'+esc(a)+'</p>').join('')}</div>${next('writing',l('All writing','返回文集'))}</article>`,t(w.summary))
  page('about','about',nav.about,`<div class="reading about prose"><h1>${l('About me','关于我')}</h1>
    <p>${l('I’m Ethan Wu (吴奕辰). I use Yichen Wu on research papers. I graduated cum laude from The Storm King School in the Hudson Valley in June 2026 and will start electrical engineering at NYU Tandon in Brooklyn in January 2027.','我是吴奕辰，英文名 Ethan，学术署名 Yichen Wu。2026 年 6 月，我以 Cum Laude 荣誉从哈德逊河谷的 The Storm King School 毕业。2027 年 1 月，我将前往布鲁克林，在纽约大学坦登工程学院学习电气工程。')}</p>
    <p>${l('I like problems where timing changes the answer. A quote is useful only while the order book can be trusted. A cue from a wearable robot has to arrive early enough for the person wearing it to act.','我喜欢研究那些会被时间改变答案的问题。订单簿还可信，报价才有用。可穿戴机器人的提示，也得早到足以让佩戴者作出反应。')}</p>
    <p>${l('Right now I’m building <a href="tickflow.html">TickFlow</a>. In the long run I want to build hardware that helps people move, from powered prostheses to exoskeletons. Away from the workbench, I <a href="writing.html">write in Chinese and English</a> and play the piano.','最近我在做 <a href="zh-tickflow.html">TickFlow</a>。长远来看，我希望能做帮助人们行动的硬件，从动力假肢到外骨骼。离开工作台，我也弹琴，用中英文<a href="zh-writing.html">写点东西</a>。')}</p>
    ${socials}</div>`)
  function trace(){
    const views=['normal','gap','gap-restart']
    const labels=[l('Normal','正常回放'),l('Missing #8','缺少序号 8'),l('After reset','复位重放')]
    const notes=[l('Nine frames produced nine quotes. The last was accepted at sample 1,421.','九帧共输出九次报价，最后一次在采样点 1,421 被接收。'),l('Sequence 9 arrived where 8 was expected. The book became invalid at sample 953 and suppressed the remaining quotes.','应当收到序号 8 时收到了 9。订单簿在采样点 953 失效，后续报价被抑制。'),l('I restarted without reprogramming the board and replayed the gap. All 4,096 samples matched the previous gap capture.','我没有重新烧录，而是复位后再次回放缺序数据。两份记录的 4,096 个采样点完全一致。')]
    return `<section class="trace"><div class="meta">AX7103B · 50 MHz · 2026.12.28</div><h2>${l('Three hardware captures','三次上板采集')}</h2>
    <div class="tabs" role="group" aria-label="${l('Select a capture','选择采集记录')}">${views.map((key,i)=>`<button type="button" aria-pressed="${!i}" data-trace="${key}">${labels[i]}</button>`).join('')}</div>
    <div aria-live="polite">${views.map((key,i)=>{
      const rows=events.filter(a=>a[0]===key&&a[8])
      return `<div data-run="${key}" ${i?'hidden':''}>
      <div class="stats"><b>${rows.length} ${l('quotes','次报价')}</b><span class="${i?'warn':''}">${i?l('Invalid at 953','采样点 953 失效'):l("Book valid","订单簿有效")}</span></div>
      <div class="timeline" aria-hidden="true">${rows.map(r=>`<i style="left:${+r[8]/16}%"></i>`).join('')}${i?'<i class="loss" style="left:59.5625%"></i>':''}</div>
      <div class="axis"><span>0</span><span>400</span><span>800</span><span>1,200</span><span>1,600</span></div>
      <small>${l('ILA samples · Each blue mark is one accepted quote.','ILA 采样点 · 每个蓝色标记表示一次被接收的报价。')}</small>
      <p>${notes[i]}</p>
      <details><summary>${l('Quote data','逐笔报价数据')}</summary><table><thead><tr><th>${l('Sample','采样点')}</th><th>${l('Message','类型')}</th><th>${l('Bid','买价')}</th><th>${l('Ask','卖价')}</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[8]}</td><td>${r[3]}</td><td>${r[10]||'—'}</td><td>${r[12]||'—'}</td></tr>`).join('')}</tbody></table><small>${l('Prices in raw ITCH units. A dash means no order on that side.','价格为 ITCH 原始整数。横线表示该侧没有挂单。')}</small></details></div>`
    }).join('')}</div></section>`
  }
  const timing = () => `<section id="timing" class="trace timing">
    <div class="meta">${l('Timing explorer · Calculated','时序计算器 · 理论值')}</div>
    <h2>${l('From clock cycles to time','从时钟周期到延迟')}</h2>
    <label for="clock">${l('Core frequency','核心频率')}<output id="clock-text" for="clock">100 MHz</output></label>
    <input type="range" id="clock" min="25" max="250" step="25" value="100">
    <label for="cycles">${l('Processing cycles','处理周期数')}<output id="cycle-text" for="cycles">32</output></label>
    <input type="range" id="cycles" min="4" max="64" step="4" value="32">
    <div class="stats"><output id="latency" for="clock cycles">320 ns</output><button id="restore" type="button">${l('Reset to MOSAIC','恢复 MOSAIC 参数')}</button></div>
    <p>${l('Divide the cycle count by the frequency in MHz to get microseconds. This estimate excludes buffering and serial transport.','周期数除以频率（MHz）即为微秒数。此处估算不包括缓冲和串口传输时间。')}</p>
  </section>`
  for(const q of projects)page(q.slug,'projects',t(q.title),`<article class="reading project">
    <div class="meta">${t(q.area)}</div><h1>${t(q.title)}</h1>
    <p class="summary">${t(q.summary)}</p><p class="tags">${q.tags}</p>
    <div class="refs">${q.links.map(([link,label])=>`<a href="${link}">${label==='GitHub'?icon("git"):''}${t(label)}</a>`).join('')}</div>
    <div class="prose">${q.sections.map(([title,...body],idx)=>`<h2>${t(title)}</h2>${body.map(s=>'<p>'+t(s)+'</p>').join('')}${q.slug==='tickflow'&&idx===0?trace():''}`).join('')}</div>
    ${q.slug==='mosaic'?timing():''}
    ${next('projects',l('All projects','全部项目'))}</article>`,t(q.summary))
}

// The October 2026 Pages build used directory URLs. Preserve old bookmarks.
const aliases={projects:'projects',research:'research',publications:'research',now:'tickflow',about:'about',contact:'about',lab:'mosaic',writing:'writing'}
for(const key of projects.map(p=>p.slug))aliases['projects/'+key]=key
for (const [key,target] of Object.entries(aliases)) {
  const path='../'.repeat(key.split('/').length)+url(target,false)+(key==='lab'?'#timing':'')
  mkdirSync('dist/'+key,{recursive:true})
  writeFileSync('dist/'+key+'/index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ethan Wu</title><link rel="canonical" href="${absolute(url(target,false))}"><meta http-equiv="refresh" content="0;url=${path}"><a href="${path}">Continue to Ethan Wu’s site</a></html>`)
}
mkdirSync('dist/cv',{recursive:true})
writeFileSync('dist/cv/index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><title>Ethan Wu · Academic CV</title><meta http-equiv="refresh" content="0;url=../assets/Ethan_Wu_Academic_CV.pdf"><a href="../assets/Ethan_Wu_Academic_CV.pdf">Academic CV (PDF)</a></html>`)
writeFileSync('dist/.nojekyll','')
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml\n')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${canonicalPages.map(link=>'<url><loc>'+link+'</loc></url>').join('\n')}
</urlset>\n`)
writeFileSync('dist/404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found · Ethan Wu</title><link href="/assets/style.css" rel="stylesheet"><main class="wrap reading"><h1>Page not found</h1><div class="refs"><a href="/">Ethan Wu’s home page</a><a href="/zh-index.html" lang="zh">中文首页</a></div></main></html>`)
