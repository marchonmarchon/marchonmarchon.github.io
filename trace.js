for (const section of document.querySelectorAll('#work,#creative')){
 const entries=[...section.querySelectorAll('details')], all=section.querySelector('.heading button');
 const label=()=>{
  all.textContent=entries.every(d=>d.open)?'Collapse all':'Expand all';
  all.setAttribute('aria-label',all.textContent+' '+(section.id==='work'?'research':'creative')+' projects');
 };
 entries.forEach(d=>d.addEventListener('toggle',label));
 all.onclick=()=>{const expand=entries.some(d=>!d.open);entries.forEach(d=>d.open=expand);label()};
}
function reveal(){let d=document.getElementById(location.hash.slice(1));if(d instanceof HTMLDetailsElement)d.open=true}
window.addEventListener('hashchange',reveal);reveal();
