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
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),base=document.createElement('canvas'),btn=document.querySelector('figcaption button');
const field=([x,y,z])=>[10*(y-x),x*(28-z)-y,x*y-8*z/3];
const add=(a,b,h)=>a.map((v,i)=>v+h*b[i]);
let v=[1,1,1],points=[];
for(let i=0;i<19000;i++){
 const k=field(v),l=field(add(v,k,.004)),m=field(add(v,l,.004)),n=field(add(v,m,.008));
 v=v.map((x,j)=>x+.008*(k[j]+2*l[j]+2*m[j]+n[j])/6);
 if(i>1800)points.push([v[0]+.72*v[1],-v[2]+.22*(v[0]-v[1])]);
}
const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
let path=[],index=2440;
function stroke(c,start,end){c.beginPath();for(let i=start;i<=end;i++)c.lineTo(...path[i]);c.stroke()}
function resize(){
 const scale=Math.min(3,devicePixelRatio||1),w=canvas.width=base.width=Math.round(canvas.clientWidth*scale),h=canvas.height=base.height=Math.round(canvas.clientHeight*scale);
 path=points.map(([x,y])=>[w*(.03+.94*(x-xmin)/(xmax-xmin)),h*(.04+.92*(y-ymin)/(ymax-ymin))]);
 const c=base.getContext('2d');c.lineWidth=.68*scale;
 for(let j=0;j<path.length-1;j+=160){c.strokeStyle=j%480?'rgba(238,53,43,.46)':'rgba(255,92,72,.65)';stroke(c,j,Math.min(j+160,path.length-1))}
 draw();
}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(base,0,0);let s=canvas.width/canvas.clientWidth;
 ctx.lineWidth=1.4*s;ctx.strokeStyle='#ffada2';stroke(ctx,index-85,index);ctx.beginPath();ctx.arc(...path[index],2.6*s,0,7);ctx.fillStyle='#fff1df';ctx.fill()}
let play=!matchMedia('(prefers-reduced-motion: reduce)').matches, frame,last=0,shown=true;
function animate(t){if(t-last>29){last=t;index=index+1>=path.length?85:index+1;draw()}frame=requestAnimationFrame(animate)}
function sync(){cancelAnimationFrame(frame);btn.title=(play?'Pause':'Play')+' trajectory';btn.setAttribute('aria-label',btn.title);btn.querySelector('path').setAttribute('d',play?'M5 3V13M11 3V13':'M4 3L12 8L4 13Z');if(play&&shown)frame=requestAnimationFrame(animate)}
btn.onclick=()=>{play=!play;sync()};resize();new ResizeObserver(resize).observe(canvas);new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;sync()}).observe(canvas);sync();
