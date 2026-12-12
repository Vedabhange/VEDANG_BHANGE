// Contact details: they fill every contact link on the site.
const C={email:'bhangevedang@gmail.com',li:'https://www.linkedin.com/in/vedang-bhange/',gh:'https://github.com/Vedabhange'};
const RESUME='assets/vedang-bhange-resume.pdf';
const IEEE='https://ieeexplore.ieee.org/document/10146655';

// Extra photos for the "Moments" section. Put the files in assets/ and list them here.
// The section stays hidden while this list is empty. Example: {src:'assets/talk.jpg',alt:'Presenting at a team demo',cap:'Team demo day'}
const PHOTOS=[];

// Lenses: the three ways of working the site is organized around.
const LENS={
 Engineering:{h:'I build systems other engineers can rely on.',p:'API architecture, shared frameworks, migrations and CI tooling, with the gains measured.',pts:['Re-architected the REST API layer in .NET Core and led the move onto EF Core','Reusable C# attribute framework for authentication, privilege checks and audit logging','Integration testing in Jenkins CI that lifted API test coverage to 60%']},
 Product:{h:'I sit between Product, Engineering and Research.',p:'I scope solutions, groom the backlog with research and clinical stakeholders, and treat what users rely on as a constraint.',pts:['Designed and shipped Content Engine, replacing a manual document process end to end','Migrated a live frontend to React without breaking product behavior','Mentor two junior engineers through code review']},
 Research:{h:'I investigate before I commit.',p:'Published research, proofs of concept and documented trade-offs, so decisions rest on evidence.',pts:['Published peer-reviewed research on <a href="'+IEEE+'" target="_blank" rel="noopener">IEEE Xplore ↗</a>','Evaluated Elasticsearch indexing, scoring, highlighting, caching and GET vs POST limits','Analyzed legacy architecture and migration risk before the React move']}
};

// Project content. Empty or missing fields are simply not shown.
// l = lenses, r = role labels, m = headline metric [value, label], x = story sections, i = impact lines, k = how impact was measured.
const P=[
{s:'api-rearchitecture',t:'REST API Re-architecture & EF Core Migration',d:'Re-architected the platform\'s REST API layer in .NET Core and led the migration off .NET Framework.',l:['Engineering'],r:['Led'],m:['25%','fewer request failures'],
 x:{Context:'HealthLevel\'s healthcare data and workflow platform serves high-throughput API traffic across platform endpoints.',Problem:'The API layer ran on .NET Framework, with failure rates and response times that held the platform back.',Approach:'Re-architected the REST API layer in .NET Core and led the data-access migration onto Entity Framework Core.'},
 i:['25% fewer request failures','20% faster median response times across platform endpoints'],k:'Reported',tech:['.NET Core','EF Core','C#','REST']},
{s:'elasticsearch',t:'Elasticsearch Integration',d:'Moving enterprise search from SQL text matching to Elasticsearch, working with architects on the design.',l:['Research','Engineering'],r:['Investigated','Collaborated'],m:['1,000 → 50','Elasticsearch calls in the interaction flow'],
 x:{Context:'Search for enterprise content, including the Ink knowledge product.',Problem:'SQL text matching is limited when users expect relevant results, highlighted matches, scoped search and fast retrieval.',Investigation:'Indexing, query construction, scoring, highlighting, guide-scoped search, authentication, caching, environment configuration, and GET versus POST given request-length limits.',Approach:'Explored and implemented Elasticsearch-based search, working with architects on the design.'},
 i:['~1,000 to ~50 Elasticsearch calls in the relevant interaction flow'],k:'Reported (development measurement)',tech:['Elasticsearch','.NET','React']},
{s:'react-migration',t:'Frontend Modernization: Backbone to React',d:'Owned the largest slice of moving a live enterprise frontend to React, Redux and TypeScript.',l:['Engineering','Product','Research'],r:['Owned'],m:['35%','less UI maintenance effort (projected)'],
 x:{Context:'An established enterprise frontend was built on Backbone.js, jQuery, Handlebars and older JavaScript patterns.',Problem:'Legacy architecture raised maintenance effort, and a clean rewrite was not an option because product behavior had to be preserved.',Investigation:'Legacy architecture analysis, migration risk and which business behavior had to stay intact.',Approach:'Migrate functionality incrementally toward React and TypeScript while balancing new architecture against existing product constraints.',Implementation:'Defined the component and state-management patterns the team adopted, plus TypeScript adoption and API integration.'},
 i:['35% reduction in UI maintenance effort'],k:'Projected',tech:['React','Redux','TypeScript','Backbone.js']},
{s:'content-engine',t:'Content Engine',d:'An end-to-end enablement platform for customer training content: authoring, review, versioning and publishing.',l:['Product','Engineering'],r:['Designed','Shipped'],m:['End to end','manual document process replaced'],yr:'2026',
 x:{Context:'Customer training content was produced and released through a manual document process.',Problem:'Without a system for authoring, review and versioning, content was slow to produce and hard to keep current.',Approach:'Designed and shipped a platform covering the full workflow: authoring, review, versioning and publishing.'},
 i:['Replaced a manual document process with one end-to-end workflow'],k:'Outcome',tech:[]},
{s:'auth',t:'Authorization & Auditing Framework',d:'A reusable C# attribute framework that standardized authentication, privilege checks and audit logging across services.',l:['Engineering'],r:['Designed'],m:['40%','less debugging time on access issues'],
 x:{Context:'Enterprise healthcare services need consistent authentication, authorization, privilege validation and audit behavior.',Problem:'Without a shared mechanism, this logic gets duplicated, which makes behavior inconsistent and access failures harder to debug.',Approach:'Reusable custom C# attributes that handle authentication, privilege checks and audit logging in one place.'},
 i:['30% better compliance coverage','40% less debugging time on access issues'],k:'Reported',tech:['C#','.NET']},
{s:'bootstrapper',t:'Schema Bootstrapper',d:'Automated database provisioning and versioned migrations, plus connection-pool tuning.',l:['Engineering'],r:['Built'],m:['90%','less manual setup effort'],
 x:{Context:'Setting up databases for development and new environments required repetitive manual work.',Problem:'Manual setup cost developer time and made environments less consistent.',Approach:'A C# schema bootstrapper that automates database provisioning and versioned migrations. Connection pooling was tuned alongside it.'},
 i:['90% less manual setup effort','15% throughput gain from connection-pool tuning'],k:'Reported',tech:['C#','SQL Server','Migrations']},
{s:'notification-service',t:'Notification Service',d:'An in-house, role-aware notification module with templated events and per-role routing.',l:['Engineering','Product'],r:['Built'],m:['Platform-wide','used across platform modules'],yr:'2025',
 x:{Problem:'Modules needed to notify the right people about events, and each one would otherwise build its own delivery logic.',Approach:'A shared notification service with templated events and routing per role.'},
 i:['Now used across platform modules'],k:'Adoption',tech:[]},
{s:'integration-testing',t:'Integration Testing in Jenkins CI',d:'Integration tests in CI so regressions surface before release instead of in QA.',l:['Engineering','Product'],r:['Built'],m:['60%','API test coverage'],
 x:{Problem:'Regressions were often found late, in QA, which slowed releases.',Approach:'Stood up integration testing in Jenkins CI to exercise the API on every build.'},
 i:['API test coverage raised to 60%','Regressions visible before release rather than in QA'],k:'Reported',tech:['Jenkins','Integration testing','.NET']},
{s:'query-generator',t:'Search Query Generator',d:'Consistent query construction so users get reliable search results.',l:['Product','Engineering'],r:['Contributed'],m:['~25%','better search accuracy'],
 x:{Problem:'Search behavior depended on how queries were constructed, and inconsistent queries made results unreliable.',Approach:'A search query generation mechanism that makes queries more consistent and aligned with application requirements.'},
 i:['~25% better accuracy'],k:'Reported',tech:['Elasticsearch','Query design']}];

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pill=l=>'<span class="pill p-'+l.toLowerCase()+'">'+l+'</span>';

// Navigation
const NAV=[['lenses','How I work'],['work','Work'],['experience','Experience'],['skills','Toolkit'],['contact','Contact']];
document.getElementById('nav').innerHTML='<div class="c"><a class="logo" href="index.html" aria-label="Vedang Bhange, home">VB<span>.</span></a><button class="menu" aria-expanded="false" aria-controls="lk">Menu</button><ul class="links" id="lk">'+NAV.map(l=>'<li><a href="index.html#'+l[0]+'">'+l[1]+'</a></li>').join('')+'<li><a class="btn sm" data-c="resume" href="#resume">Resume</a></li></ul></div>';
const mb=document.querySelector('.menu'),lk=document.getElementById('lk'),nav=document.getElementById('nav');
mb.onclick=()=>{const o=lk.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
lk.onclick=e=>{if(e.target.tagName==='A'){lk.classList.remove('open');mb.setAttribute('aria-expanded',false)}};
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>8),{passive:true});
document.querySelectorAll('[data-c]').forEach(a=>{const k=a.dataset.c;
 if(k==='resume'){a.href='#resume';a.addEventListener('click',e=>{e.preventDefault();openResume()});return}
 a.href=k==='email'?'mailto:'+C.email:C[k];if(k==='li'||k==='gh'){a.target='_blank';a.rel='noopener'}});
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

// Résumé viewer: shown in a dialog on this page, rendered with PDF.js so it works on phones too.
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
document.body.insertAdjacentHTML('beforeend','<dialog class="rv-dlg" id="resume-dlg" aria-labelledby="rv-title"><div class="rv-bar"><strong id="rv-title">Résumé · Vedang Bhange</strong><div class="rv-act"><a class="btn sm" href="'+RESUME+'" download="Vedang-Bhange-Resume.pdf">Download PDF</a><button class="rv-x" type="button" aria-label="Close résumé">✕</button></div></div><div class="rv-body" id="rv-body"><p class="rv-load">Loading résumé…</p></div></dialog>');
const dlg=document.getElementById('resume-dlg'),rvBody=document.getElementById('rv-body');let rvDone=false;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function renderResume(){
 try{
  if(!window.pdfjsLib)await loadScript(PDFJS+'pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';
  const pdf=await pdfjsLib.getDocument({url:RESUME,cMapUrl:PDFJS+'cmaps/',cMapPacked:true,standardFontDataUrl:PDFJS+'standard_fonts/'}).promise;rvBody.innerHTML='';
  const w=Math.min(rvBody.clientWidth-32,900),dpr=Math.min(devicePixelRatio||1,2);
  for(let n=1;n<=pdf.numPages;n++){const pg=await pdf.getPage(n),base=pg.getViewport({scale:1}),vp=pg.getViewport({scale:w/base.width*dpr});
   const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;cv.style.width=w+'px';cv.className='rv-page';cv.setAttribute('role','img');cv.setAttribute('aria-label','Résumé page '+n);
   rvBody.appendChild(cv);await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;
   // Keep links in the PDF clickable
   const ann=await pg.getAnnotations(),wrap=document.createElement('div');wrap.className='rv-pagewrap';cv.replaceWith(wrap);wrap.appendChild(cv);
   const sv=pg.getViewport({scale:w/base.width});
   ann.filter(a=>a.subtype==='Link'&&a.url).forEach(a=>{const r=sv.convertToViewportRectangle(a.rect),l=document.createElement('a');l.href=a.url;l.target='_blank';l.rel='noopener';l.className='rv-link';
    l.style.cssText='left:'+Math.min(r[0],r[2])+'px;top:'+Math.min(r[1],r[3])+'px;width:'+Math.abs(r[2]-r[0])+'px;height:'+Math.abs(r[3]-r[1])+'px';l.setAttribute('aria-label',a.url);wrap.appendChild(l)})}
  rvDone=true;
 }catch(err){rvBody.innerHTML='<iframe class="rv-frame" src="'+RESUME+'#view=FitH" title="Résumé"></iframe>';rvDone=true}
}
function openResume(){if(!dlg.open){dlg.showModal();document.body.classList.add('lock')}if(history.replaceState&&location.hash!=='#resume')history.replaceState(null,'','#resume');if(!rvDone)renderResume()}
function closeResume(){dlg.close()}
dlg.addEventListener('close',()=>{document.body.classList.remove('lock');if(location.hash==='#resume')history.replaceState(null,'',location.pathname+location.search)});
dlg.querySelector('.rv-x').onclick=closeResume;
dlg.addEventListener('click',e=>{if(e.target===dlg)closeResume()});
if(location.hash==='#resume')openResume();
addEventListener('hashchange',()=>{if(location.hash==='#resume')openResume()});

// Work grid + filters
const grid=document.getElementById('work-grid'),filters=document.getElementById('filters');
let active='All';
function renderWork(){
 if(!grid)return;
 grid.innerHTML=P.map(p=>{const on=active==='All'||p.l.includes(active);
  return '<a class="card work'+(on?'':' dim')+'" href="project.html?p='+p.s+'"'+(on?'':' tabindex="-1" aria-hidden="true"')+'><div class="pills">'+p.l.map(pill).join('')+(p.yr?'<span class="yr">'+p.yr+'</span>':'')+'</div><h3>'+esc(p.t)+'</h3><p>'+esc(p.d)+'</p><div class="metric"><strong>'+esc(p.m[0])+'</strong><span>'+esc(p.m[1])+'</span></div>'+(p.tech.length?'<p class="tags">'+p.tech.map(esc).join(' · ')+'</p>':'')+'<span class="more">Read case study →</span></a>'}).join('');
 if(filters)filters.innerHTML=['All','Engineering','Product','Research'].map(f=>'<button aria-pressed="'+(f===active)+'" data-f="'+f+'">'+f+'</button>').join('');
}
if(filters)filters.onclick=e=>{const f=e.target.dataset.f;if(f){setLens(f==='All'?null:f,f)}};

// Lens tabs
const panel=document.getElementById('lens-panel'),tabs=document.querySelectorAll('[data-lens]');
function setLens(l,f){
 if(l){tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.lens===l));const d=LENS[l],ex=P.filter(p=>p.l.includes(l));
  panel.innerHTML='<div class="lens-body"><h3>'+d.h+'</h3><p>'+d.p+'</p></div><ul class="lens-pts">'+d.pts.map(x=>'<li>'+x+'</li>').join('')+'</ul><p class="lens-foot">'+ex.length+' case stud'+(ex.length===1?'y':'ies')+' use this lens · <a href="#work">see them</a></p>'}
 active=f||l;renderWork();
}
if(panel){tabs.forEach(t=>t.onclick=()=>setLens(t.dataset.lens));
 document.querySelector('.tabs').onkeydown=e=>{const a=[...tabs],i=a.findIndex(t=>t.getAttribute('aria-selected')==='true');
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=a[(i+(e.key==='ArrowRight'?1:a.length-1))%a.length];n.focus();n.click()}};
 setLens('Engineering','All');
}

// Photos
const gal=document.getElementById('gallery');
if(gal&&PHOTOS.length){gal.innerHTML=PHOTOS.map(p=>'<figure><img src="'+esc(p.src)+'" alt="'+esc(p.alt||'')+'" loading="lazy">'+(p.cap?'<figcaption>'+esc(p.cap)+'</figcaption>':'')+'</figure>').join('');document.getElementById('moments').hidden=false}

// Reveal on scroll
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.sec .c, .stats .c').forEach(el=>{el.classList.add('rv');io.observe(el)})}

// Case study page
const det=document.getElementById('detail');
if(det){const idx=P.findIndex(q=>q.s===new URLSearchParams(location.search).get('p')),p=P[idx];
 if(!p)det.innerHTML='<h1>Project not found</h1><p><a href="index.html#work">Back to selected work</a></p>';
 else{document.title=p.t+' | Vedang Bhange';const nx=P[(idx+1)%P.length];
  det.innerHTML='<a class="back" href="index.html#work">← All case studies</a><div class="pills" style="margin-top:28px">'+p.l.map(pill).join('')+p.r.map(r=>'<span class="role">'+r+'</span>').join('')+(p.yr?'<span class="yr">'+p.yr+'</span>':'')+'</div><h1 class="cs-title">'+esc(p.t)+'</h1><p class="lede">'+esc(p.d)+'</p>'+
  '<div class="cs-hero"><div><strong>'+esc(p.m[0])+'</strong><span>'+esc(p.m[1])+'</span></div>'+(p.tech.length?'<div><span class="lab">Stack</span><p class="tags">'+p.tech.map(esc).join(' · ')+'</p></div>':'')+'</div><div>'+
  Object.entries(p.x).map(([k,v])=>'<div class="blk"><h3>'+k+'</h3><p>'+esc(v)+'</p></div>').join('')+
  '<div class="blk"><h3>Impact</h3><ul class="imp">'+p.i.map(i=>'<li>'+esc(i)+'<small>'+esc(p.k)+'</small></li>').join('')+'</ul></div></div>'+
  '<a class="card next" href="project.html?p='+nx.s+'"><span class="lab">Next case study</span><h3>'+esc(nx.t)+' →</h3></a>'}}
