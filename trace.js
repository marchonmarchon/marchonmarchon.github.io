function portfolioProse(parent,text,email){
 const add=(p,tag)=>p.appendChild(document.createElement(tag));
 function write(p,s,allowLinks=true){
  const pattern=/\[([^\]\n]+)\]\(([^)\n]+)\)|\*([^*\n]+)\*|\n/g;
  let at=0;
  for(const m of s.matchAll(pattern)){
   p.append(s.slice(at,m.index));at=m.index+m[0].length;
   if(m[0]==='\n'){add(p,'br');continue}
   if(m[3]){
    const trimmed=m[3].trim();
    if(!trimmed){p.append(m[0]);continue}
    const i=m[3].indexOf(trimmed);
    p.append(m[3].slice(0,i));
    write(add(p,'em'),trimmed,allowLinks);
    p.append(m[3].slice(i+trimmed.length));
    continue;
   }
   const url=m[2].replaceAll('EMAIL_ADDRESS',email);
   if(!allowLinks||! /^(?:https?:\/\/|mailto:|#)/i.test(url)){p.append(m[0]);continue}
   const a=add(p,'a');a.href=url;a.dataset.template=m[2];write(a,m[1],false);
  }
  p.append(s.slice(at));
 }
 parent.replaceChildren();
 for(const part of text.replace(/\r\n?/g,'\n').trim().split(/\n\s*\n/))write(add(parent,'p'),part.trim());
}


const page=document.getElementById('page');
const bio=JSON.parse(page.dataset.portfolio);
const projects=bio.research.concat(bio.creative);
function esc(value){const el=document.createElement('div');el.textContent=value;return el.innerHTML.replaceAll('"','&quot;')}
const url=(id='')=>id?'?project='+encodeURIComponent(id==='leancap'?'leandog':id):'./';
const sub=v=>'?view='+v;
function prose(text){let elem=document.createElement('div');portfolioProse(elem,text,bio.email);return elem.innerHTML}
const motion='<button data-motion></button>',github='<a href="https://github.com/marchonmarchon">GitHub ↗</a>',email='<a href="mailto:'+esc(bio.email)+'">'+esc(bio.email)+'</a>';
function art(id=''){return '<canvas role="img" data-plot="'+esc(id)+'"></canvas>'}
const projectKey=new URLSearchParams(location.search).get('project');
const active=projects.find(p=>p.id===(projectKey==='leandog'?'leancap':projectKey));
const kinds=['research','creative'],titleOf=k=>k==='research'?'Research':'Creative work';
function menuGroup(k){
 return '<div><strong>'+titleOf(k)+'</strong>'+bio[k].map(p=>'<a href="'+url(p.id)+'" '+(p===active?'aria-current="page"':'')+'><span>'+esc(p.title)+'</span><small>'+esc(p.summary)+'</small></a>').join('')+'</div>'
}
function contents(k){
 return '<section class="contents" id="'+k+'"><h2>'+titleOf(k)+'</h2>'+bio[k].map(p=>'<a class="entry" href="'+url(p.id)+'"><b>'+esc(p.title)+'</b><span>'+esc(p.summary)+'</span><i>↗</i></a>').join('')+'</section>'
}
function detail(p){
 const n=projects.indexOf(p),prev=projects.at(n-1),next=projects[(n+1)%projects.length],k=bio.research.includes(p)?'research':'creative';
 document.title=p.title+' · '+bio.name;
 return '<article class="detail"><div class="crumb"><a href="'+sub('projects')+'#'+k+'">'+titleOf(k)+'</a>'+(p.category===titleOf(k)?'':' / '+esc(p.category))+'</div><h1>'+esc(p.title)+'</h1><div class="deck">'+esc(p.summary)+'</div><div class="spread"><div>'+prose(p.description)+(p.links||[]).map(l=>'<a class="source" href="'+esc(/^(https?:|mailto:)/i.test(l.url)?l.url:'#')+'">'+esc(l.label)+'</a>').join('')+'</div>'+art(p.id)+'</div><div class="adjacent"><a href="'+url(prev.id)+'">← '+esc(prev.title)+'</a><a href="'+url(next.id)+'">'+esc(next.title)+' →</a></div></article>'
}
const key=new URLSearchParams(location.search).get('view');
const view=!active&&['about','contact','projects'].includes(key)?key:'';

{
 const tabs='<nav><details><summary>Projects</summary><div class="drop"><button class="dismiss" aria-label="Close projects">×</button><a class="all" href="'+sub('projects')+'">All projects →</a>'+kinds.map(menuGroup).join('')+'</div></details><a href="'+sub('about')+'">About</a><a href="'+sub('contact')+'">Contact</a></nav>';
 const header='<header id="top"><a class="home" href="'+url()+'">'+esc(bio.name)+'</a>'+tabs+'<div class="tools">'+github+(active?motion:'')+'</div></header>';
 if(active||view){
  let body;
  if(active)body=detail(active);
  else{
   const label=view[0].toUpperCase()+view.slice(1);
   document.title=label+' · '+bio.name;
   body=view==='projects'?'<div class="directory">'+kinds.map(contents).join('')+'</div>':'<section class="single"><h1>'+label+'</h1><div>'+(view==='about'?prose(bio.about)+'<div class="now">'+prose(bio.current)+'</div>':esc(bio.contact)+' '+email+'.<p>'+github+'</p>')+'</div></section>';
  }
  page.innerHTML=header+'<main>'+body+'</main>';
 }else{
  document.body.classList.add('front');
  page.innerHTML='<main class="cover"><div class="words"><h1>'+esc(bio.name).replace(/(\S+)$/, '<i>$1</i>')+'</h1><div class="lead">'+prose(bio.intro)+'</div>'+tabs+'</div><div class="drawing">'+art('phase')+'</div>'+motion+'</main>';
 }
 const menu=page.querySelector('details');
 menu.querySelector(".dismiss").onclick=()=>{menu.open=false;menu.querySelector("summary").focus()};
 document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false});
 document.addEventListener('focusin',e=>{if(!menu.contains(e.target))menu.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
 page.querySelectorAll('a[href^="#"]').forEach(a=>{if(projects.some(p=>'#'+p.id===a.hash))a.href=url(a.hash.slice(1))});
}
function route(){
 let id=location.hash.slice(1);if(id==='work')id='research';if(id==='leandog')id='leancap';
 if(!view&&['about','contact','creative','research'].includes(id)){location.replace(['about','contact'].includes(id)?sub(id):sub('projects')+'#'+id);return}
 if(projects.some(p=>p.id===id)){location.replace(url(id));return}
 if(id==="top")window.scrollTo(0,0);else if(id)document.getElementById(id)?.scrollIntoView();
}
mountTraces();route();window.addEventListener('hashchange',route);
document.fonts.ready.then(route);
