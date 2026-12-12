// Edit these three values: they fill every contact link on the site.
const C={email:'your.email@example.com',li:'https://www.linkedin.com/in/your-handle',gh:'https://github.com/your-handle'};
const RESUME='assets/vedang-bhange-resume.pdf';
// Project content. Empty or missing fields are simply not shown. Role labels: Built, Investigated, Proposed, Collaborated, Contributed.
const P=[
{s:'auth',t:'Authorization & Auditing Framework',d:'Custom C# attributes for authorization, privilege management and auditing.',g:['Engineering','Security','Architecture'],r:['Contributed'],
 x:{Context:'Enterprise applications need consistent authentication, authorization, privilege validation and audit behavior across the codebase.',Problem:'Without a shared mechanism, this logic gets duplicated, which makes behavior inconsistent and failures harder to debug.',Approach:'Reusable custom C# attributes that handle authentication, privilege validation and auditing in one place.'},
 i:['25% fewer failures','20% faster response times','30% better compliance','40% less debugging time'],k:'Reported',tech:['C#','.NET']},
{s:'bootstrapper',t:'Database Bootstrapper',d:'Automating database initialization and reducing manual effort.',g:['Automation','Database','Efficiency'],r:['Contributed'],
 x:{Context:'Setting up a database for development and environments required repetitive manual work.',Problem:'Manual setup cost developer time and made environments less consistent.',Approach:'A database bootstrapper approach that automates and simplifies initial database setup.'},
 i:['~90% less manual effort'],k:'Reported',tech:['Database setup','Automation']},
{s:'react-migration',t:'Frontend Modernization: Backbone to React',d:'Backbone.js to React, TypeScript and modern state management.',g:['Modernization','React','Maintainability'],r:['Contributed'],
 x:{Context:'An established enterprise frontend was built on Backbone.js, jQuery, Handlebars and older JavaScript patterns.',Problem:'Legacy architecture raised maintenance effort, and a clean rewrite was not an option because product behavior had to be preserved.',Investigation:'Legacy architecture analysis, migration risk and which business behavior had to stay intact.',Approach:'Migrate functionality incrementally toward React and TypeScript while balancing new architecture against existing product constraints.',Implementation:'Component-based design, TypeScript adoption, state management and API integration.'},
 i:['~35% less maintenance effort'],k:'Projected',tech:['React','TypeScript','Redux Toolkit','RTK Query']},
{s:'query-generator',t:'Search Query Generator',d:'Improving search query generation and accuracy.',g:['Problem solving','Search','Product improvement'],r:['Contributed'],
 x:{Problem:'Search behavior depended on how queries were constructed, and inconsistent queries made results unreliable.',Approach:'A search query generation mechanism that makes queries more consistent and aligned with application requirements.'},
 i:['~25% better accuracy'],k:'Reported',tech:['Elasticsearch','Query design']},
{s:'elasticsearch',t:'Elasticsearch Integration',d:'Technical investigation and integration in collaboration with architects.',g:['Research','Integration','Collaboration'],r:['Investigated','Collaborated'],
 x:{Context:'Search for enterprise content, including the Ink knowledge product.',Problem:'SQL text matching is limited when users expect relevant results, highlighted matches, scoped search and fast retrieval.',Investigation:'Indexing, query construction, scoring, highlighting, guide-scoped search, authentication, caching, environment configuration, and GET versus POST given request-length limits.',Approach:'Explored and implemented Elasticsearch-based search, working with architects on the design.'},
 i:['~1,000 to ~50 Elasticsearch calls in the relevant interaction flow'],k:'Reported (development measurement)',tech:['Elasticsearch','.NET','React']}];
const L=[['about','About'],['capabilities','Capabilities'],['work','Work'],['experience','Experience'],['contact','Contact']];
document.getElementById('nav').innerHTML='<div class="c"><a class="logo" href="index.html">VB.</a><button class="menu" aria-expanded="false" aria-controls="lk">Menu</button><ul class="links" id="lk">'+L.map(l=>'<li><a href="index.html#'+l[0]+'">'+l[1]+'</a></li>').join('')+'<li><a class="btn sm" href="'+RESUME+'">Resume</a></li></ul></div>';
const mb=document.querySelector('.menu'),lk=document.getElementById('lk');
mb.onclick=()=>{const o=lk.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
lk.onclick=e=>{if(e.target.tagName==='A'){lk.classList.remove('open');mb.setAttribute('aria-expanded',false)}};
document.querySelectorAll('[data-c]').forEach(a=>{const k=a.dataset.c;a.href=k==='email'?'mailto:'+C.email:k==='resume'?RESUME:C[k]});
const grid=document.getElementById('work-grid');
if(grid)grid.innerHTML=P.map(p=>'<a class="card" href="project.html?p='+p.s+'"><p class="tags">'+p.g.join(' · ')+'</p><h3>'+p.t+'</h3><p>'+p.d+'</p></a>').join('');
const det=document.getElementById('detail');
if(det){const p=P.find(q=>q.s===new URLSearchParams(location.search).get('p'));
 if(!p)det.innerHTML='<h1>Project not found</h1><p><a href="index.html#work">Back to selected work</a></p>';
 else{document.title=p.t+' | Vedang Bhange';
  det.innerHTML='<a class="back" href="index.html#work">Back to selected work</a><h1 style="margin-top:24px">'+p.t+'</h1><p>'+p.r.map(r=>'<span class="role">'+r+'</span>').join('')+'<span class="tags">'+p.g.join(' · ')+'</span></p><p style="max-width:60ch;color:var(--tx2)">'+p.d+'</p><div style="margin-top:40px">'+
  Object.entries(p.x).map(([k,v])=>'<div class="blk"><h3>'+k+'</h3><p>'+v+'</p></div>').join('')+
  '<div class="blk"><h3>Impact</h3><ul class="imp">'+p.i.map(i=>'<li>'+i+'<small>'+p.k+'</small></li>').join('')+'</ul></div>'+
  '<div class="blk"><h3>Technologies</h3><p class="tags">'+p.tech.join(' · ')+'</p></div></div>'}}
