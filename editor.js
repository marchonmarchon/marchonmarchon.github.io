'use strict';
(()=>{
const $=id=>document.getElementById(id), repo='marchonmarchon/marchonmarchon.github.io', endpoint='https://api.github.com/repos/'+repo+'/contents/_data/portfolio.json';
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const groups={research:'Research and software',creative:'Creative projects'};
const labels={name:'Name',email:'Email',intro:'Introduction',current:'Current work',about:'About',contact:'Contact invitation',title:'Project title',summary:'One-line summary',category:'Category',description:'Description'};
let data,original,sha,preview=false,busy=false,past=[],future=[],applyEdit;
const opened=new Set(),art=$('art').content.firstElementChild.cloneNode(true);
function el(parent,tag,text,cls){
 const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;
}
function button(parent,text,fn,cls){
 const b=el(parent,'button',text,cls);b.type='button';b.onclick=fn;return b;
}
function urlOK(value){
 try{return /^(https?:|mailto:)$/i.test(new URL(value).protocol)}catch{return false}
}
function link(parent,text,url){
 const a=el(parent,'a',text);if(url.startsWith('#')||urlOK(url))a.href=url;return a;
}
function prose(parent,text){
 for(const paragraph of text.trim().split(/\n\s*\n/)){
  const p=el(parent,'p');let pos=0;
  for(const m of paragraph.matchAll(/\[([^\]]+)\]\(([^)]+)\)|\*([^*]+)\*/g)){
   p.append(paragraph.slice(pos,m.index));
   if(m[3])el(p,'em',m[3]);else link(p,m[1],m[2].replace('EMAIL_ADDRESS',data.email));
   pos=m.index+m[0].length;
  }
  p.append(paragraph.slice(pos));
 }
}
function dirty(){return data&&!eq(data,original)}
function status(note){
 $('status').textContent=note||(dirty()?'Unpublished changes · Save to commit':'Open a project to edit it, or choose Edit introduction.');
 $('save').disabled=$('reset').disabled=!dirty()||busy;
 $('undo').disabled=!past.length||busy;$('redo').disabled=!future.length||busy;
 $('preview').disabled=$('export').disabled=!data||busy;
 $('preview').textContent=preview?'Edit':'Preview';
}
function update(next,focus){
 if(eq(data,next))return;
 past.push(data);if(past.length>60)past.shift();future=[];data=next;render(focus);
}
function move(key,i,dir){
 const next=structuredClone(data),items=next[key];
 items.splice(i+dir,0,items.splice(i,1)[0]);update(next,items[i+dir].id);
}
function render(focus){
 const page=$('page');page.replaceChildren();
 const head=el(page,'header');head.id='top';el(head,'h1',data.name);
 const nav=el(head,'nav');
 for(const [key,name] of Object.entries({work:'Research',creative:'Creative',about:'About',contact:'Contact'}))link(nav,name,'#'+key);
 link(nav,'GitHub ↗','https://github.com/marchonmarchon');
 const intro=el(page,'section',null,'intro'),left=el(intro,'div');el(left,'p',data.intro);prose(el(left,'div',null,'now'),data.current);
 if(!preview)button(left,'Edit introduction',()=>edit(['name','intro','current']),'edit');
 intro.append(art);
 for(const [key,title] of Object.entries(groups)){
  const section=el(page,'section');section.id=key==='research'?'work':key;
  const heading=el(section,'div',null,'heading');el(heading,'h2',title);
  const rows=[],all=button(heading,'Expand all',()=>{const expand=rows.some(d=>!d.open);for(const d of rows)d.open=expand});
  const sync=()=>{all.textContent=rows.length&&rows.every(d=>d.open)?'Collapse all':'Expand all'};
  data[key].forEach((item,i)=>{
   const d=el(section,'details');rows.push(d);d.id=item.id;d.open=opened.has(d.id);
   d.ontoggle=()=>{if(!d.isConnected)return;if(d.open)opened.add(d.id);else opened.delete(d.id);sync()};
   const sum=el(d,'summary');el(sum,'b',item.title);el(sum,'span',item.summary);el(sum,'small',item.category);
   const body=el(d,'div',null,'body');
   if(!preview){
    const controls=el(body,'div',null,'controls');
    button(controls,'Edit project',()=>edit(null,key,i));
    button(controls,'↑ Move up',()=>move(key,i,-1)).disabled=i===0;
    button(controls,'↓ Move down',()=>move(key,i,1)).disabled=i===data[key].length-1;
   }
   prose(body,item.description);
   for(const entry of item.links||[])link(body,entry.label,entry.url);
  });
  sync();all.disabled=!rows.length;
  if(!preview)button(section,'+ Add '+(key==='research'?'research':'creative')+' project',()=>edit(null,key,-1),'add');
 }
 for(const id of ['about','contact']){
  const section=el(page,'section');section.id=id;el(section,'h2',labels[id]==='About'?'About':'Contact');
  const div=el(section,'div');
  if(id==='about')prose(div,data.about);
  else{el(div,'p',data.contact);link(div,data.email,'mailto:'+data.email)}
  if(!preview){const line=el(div,'div');button(line,'Edit '+id,()=>edit(id==='about'?['about']:['contact','email']),'edit')}
 }
 const foot=el(page,'footer');link(foot,data.name+' on GitHub ↗','https://github.com/marchonmarchon');link(foot,'Back to top ↑','#top');
 status();if(focus)$(focus)?.scrollIntoView({block:'nearest'});
}
function field(parent,key,value,caption=labels[key]){
 const label=el(parent,'label',caption),lines={description:8,about:7,current:4,intro:3}[key];
 const input=el(label,lines?'textarea':'input');if(lines)input.rows=lines;
 if(key==='email')input.type='email';
 input.value=value||'';input.required=true;
 input.oninput=()=>input.setCustomValidity(!input.value.trim()?'Enter text.':key==='url'&&!urlOK(input.value.trim())?'Use https:// or mailto: links.':'');
 return input;
}
function edit(keys,group,index){
 const project=!!group,isNew=index===-1;
 const record=project?(data[group][index]||{}):data;
 const fields=$('fields');fields.replaceChildren();
 $('heading').textContent=project?(isNew?'New project':'Edit project'):'Edit '+labels[keys[0]].toLowerCase();
 const inputs={};
 for(const k of keys||['title','summary','category','description'])inputs[k]=field(fields,k,record[k]);
 const links=[];
 if(inputs.description||inputs.current||inputs.about)el(fields,'small','Leave a blank line between paragraphs. Use *italics* or [link text](https://example.com).');
 if(project){
  const box=el(fields,'div');
  function addLink(entry={}){
   const row=el(box,'div',null,'linkrow'),label=field(row,'label',entry.label,'Link text'),url=field(row,'url',entry.url,'Link address');
   links.push({row,label,url});button(row,'Remove link',()=>row.remove());
  }
  for(const l of record.links||[])addLink(l);
  button(fields,'+ Add link',()=>addLink());
 }
 $('delete').hidden=!project||isNew;
 $('delete').onclick=()=>{
  if(!confirm('Remove “'+record.title+'” from the draft?'))return;
  const next=structuredClone(data);next[group].splice(index,1);$('panel').close();update(next);
 };
 applyEdit=()=>{
  const next=structuredClone(data),target=project?(isNew?{}:next[group][index]):next;
  for(const [k,v] of Object.entries(inputs))target[k]=v.value.trim();
  if(project){
   if(isNew){
    let slug=target.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'project';
    target.id=slug;for(let j=2;$(target.id);j++)target.id=slug+'-'+j;
    next[group].push(target);
   }
   target.links=links.filter(l=>l.row.isConnected).map(l=>({label:l.label.value.trim(),url:l.url.value.trim()}));
   if(!target.links.length)delete target.links;
   opened.add(target.id);
  }
  $('panel').close();update(next,project?target.id:null);
 };
 $('panel').showModal();fields.querySelector('input,textarea').focus();$('panel').scrollTop=0;
}
$('form').onsubmit=e=>{e.preventDefault();applyEdit()};
$('cancel').onclick=()=>$('panel').close();
$('undo').onclick=()=>{future.push(data);data=past.pop();render()};
$('redo').onclick=()=>{past.push(data);data=future.pop();render()};
$('preview').onclick=()=>{preview=!preview;render()};
$('reset').onclick=()=>{if(confirm('Discard all unpublished changes?')){data=structuredClone(original);past=[];future=[];render()}};
$('export').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([serialize(data)],{type:'application/json'}));a.download='portfolio-draft.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
window.addEventListener('beforeunload',e=>{if(dirty()||$('panel').open){e.preventDefault();e.returnValue=''}});
function serialize(value){return JSON.stringify(value,null,2)+'\n'}
function encode(value){
 const bytes=new TextEncoder().encode(serialize(value));
 let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);return btoa(binary);
}
async function request(token,body){
 const headers={Accept:'application/vnd.github+json'};
 if(token)headers.Authorization='Bearer '+token;
 const opt={headers,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(25000)};
 if(body){opt.method='PUT';headers['Content-Type']='application/json';opt.body=JSON.stringify(body)}
 const res=await fetch(endpoint+(body?'':'?ref=main'),opt);
 if(!res.ok)throw new Error(({401:'GitHub rejected the token. Check its expiration.',403:'Access denied or rate limited. Check repository access and Contents permission.',404:'Check the repository selected for this token.',409:'A newer version exists. Download your draft and reload before merging your changes.',422:'GitHub declined this update. Check branch rules and the latest version.'})[res.status]||'GitHub returned '+res.status+'. Check the repository before retrying.');
 return res.json();
}
async function read(token){
 const file=await request(token);
 if(!file.sha||file.encoding!=='base64')throw new Error('Could not verify the GitHub file.');
 const bytes=Uint8Array.from(atob(file.content),c=>c.charCodeAt(0));
 return {sha:file.sha,value:JSON.parse(new TextDecoder().decode(bytes))};
}
$('save').onclick=()=>{
 const changes=$('changes');changes.replaceChildren();
 for(const k of Object.keys(data)){
  if(eq(data[k],original[k]))continue;
  if(!groups[k]){el(changes,'li',labels[k]||k);continue}
  for(const item of data[k]){
   const old=original[k].find(x=>x.id===item.id);
   if(!eq(item,old))el(changes,'li',(old?'Edit ':'Add ')+item.title);
  }
  for(const item of original[k])if(!data[k].some(x=>x.id===item.id))el(changes,'li','Remove '+item.title);
  if(!eq(data[k].map(x=>x.id),original[k].map(x=>x.id)))el(changes,'li',groups[k]+' list changed');
 }
 $('error').textContent='';$('publish').showModal();
};
$('dismiss').onclick=()=>$('publish').close();
$('publish').oncancel=e=>{if(busy)e.preventDefault()};
$('publish').onclose=()=>{$('key').value=''};
$('confirm').onclick=async()=>{
 const token=$('key').value.trim(),message=$('message').value.trim();$('key').value='';
 if(!token.startsWith('github_pat_')||!message){$('error').textContent='Enter a fine-grained GitHub token and a commit message.';return}
 if(message.includes(token)||serialize(data).includes(token)){ $('error').textContent='Remove the token from your content or message.';return }
 busy=true;$('confirm').disabled=$('dismiss').disabled=true;$('key').disabled=true;
 $('error').textContent='Checking the latest GitHub version…';
 let attempted=false;
 try{
  const current=await read(token);
  if(!eq(current.value,original)||(sha&&current.sha!==sha))throw new Error('The site changed since you opened it. Cancel, download your draft, then reload and merge your edits. Nothing was overwritten.');
  $('error').textContent='Committing changes…';attempted=true;
  const result=await request(token,{branch:'main',sha:current.sha,message,content:encode(data)});
  if(!result.content?.sha||!result.commit?.sha)throw new Error('Check the repository for the result.');
  sha=result.content.sha;original=structuredClone(data);past=[];future=[];
  $('commit').href='https://github.com/'+repo+'/commit/'+result.commit.sha;$('commit').hidden=false;
  $('publish').close();
 }catch(e){
  $('error').textContent=e instanceof TypeError||e.name==='TimeoutError'?(attempted?'Connection interrupted. Check GitHub for a commit before retrying.':'Cannot reach GitHub. Your draft is still open.'):e.message;
 }finally{
  busy=false;$('confirm').disabled=$('dismiss').disabled=$('key').disabled=false;
  status(dirty()?'Draft still open.':'Committed to main. GitHub Pages will publish the update shortly.');
 }
};
async function start(){
 try{
  try{const current=await read();original=current.value;sha=current.sha}
  catch{
   const res=await fetch('portfolio-data.json',{cache:'no-store'});
   if(!res.ok)throw new Error();original=await res.json();
  }
  data=structuredClone(original);render();
  const script=document.createElement('script');script.src='lorenz.js';document.head.append(script);
 }catch{$('status').textContent='Could not load the portfolio. Reload when GitHub Pages finishes building.'}
}
start();
})();
