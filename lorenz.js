// Each study is drawn in a 660 × 400 coordinate space. No external assets.
(()=>{
'use strict';
const {sin,cos,PI,exp}=Math,T=2*PI;
const hero=document.querySelector('.intro figure');
if(!hero)return;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!motion.matches,active='',order=[],clock=0,last=0,frame;
const studies=new Map(),views=new Map();
const sample=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i));
function build(id){
 const base=document.createElement('canvas');base.width=1320;base.height=800;
 const g=base.getContext('2d');g.scale(2,2);g.lineCap='round';g.lineJoin='round';
 const red='#ff5748',pale='#ffb6a3';
 const tracks=[],marks=[];
 let title='',duration=8;
 function line(pts,opacity=.6,w=1.5,color=red){
  g.globalAlpha=opacity;g.lineWidth=w;g.strokeStyle=color;g.beginPath();
  for(const [x,y] of pts)g.lineTo(x,y);g.stroke();g.globalAlpha=1;
 }
 function circle(x,y,r,alpha=1,color=red){
  g.fillStyle=color;g.globalAlpha=alpha;g.beginPath();g.arc(x,y,r,0,T);g.fill();g.globalAlpha=1;
 }
 const ring=(x,y,r,h=r)=>sample(160,t=>[x+r*cos(T*t),y+h*sin(T*t)]);
 function track(pts,alpha=.29,w=1.65){
  line(pts,alpha,w);tracks.push(pts);
 }
 function grid(){
  for(let x=55;x<=605;x+=55)line([[x,25],[x,357]],.1,1,pale);
  for(let y=27;y<=357;y+=55)line([[55,y],[621,y]],.1,1,pale);
  line([[55,16],[55,357],[634,357]],.48,1.25,pale);
 }
 function label(t,x,y){g.fillStyle='#c5b7b2';g.font='18px monospace';g.fillText(t,x,y)}
 switch(id){
 case 'neutrophils':{
  title='A neutrophil chasing and engulfing bacteria';duration=9;break;
 }
 case 'leancap':{
  title='Continuation · illustrative fold curve';duration=11;
  grid();label('λ',622,381);label('u',27,29);
  // A solution of F(u,λ) = λ − [0.36u + 0.32 sin(12πu)] = 0.
  // The horizontal coordinate reverses at each simple zero of dλ/du.
  const k=6*T,amp=.32,slope=.36;
  const curve=t=>[330+500*(slope*(t-.5)+amp*sin(k*t)),342-301*t];
  const a=Math.acos(-slope/(amp*k));
  for(let j=0;j<6;j++)for(const angle of [a,T-a]){
   const t=(j*T+angle)/k,[x,y]=curve(t);
   line([[x,y-13],[x,y+13]],.42,1.25,pale);
   line(ring(x,y,5),.7,1.35,pale);marks.push([t,x,y]);
  }
  track(sample(2400,curve),.34,2.5);break;
 }
 case 'stommel-model':{
  title='Ocean circulation · two-box sketch';duration=8;
  for(const x of [44,359])line([[x,68],[x,337],[x+257,337],[x+257,68]],.57,2,pale);
  for(let j=0;j<17;j++){
   const r=260-7*j,h=106-4.7*j;
   const loop=sample(500,t=>[330+r*cos(T*t),206+h*sin(T*t)+13*sin(2*T*t)]);
   if(j===4||j===12)track(loop);else line(loop,.5,1.2);
  }
  for(let j=0;j<4;j++)line(sample(300,t=>[44+t*572,62+j*6+5*sin(T*8*t)]),.42);
  break;
 }
 case 'newhouse-theorem':{
  title='Nested attracting cycles · illustration';duration=7;
  for(let j=0;j<6;j++){
   const scale=.61**j,x=608-377*scale;
   for(let q=0;q<19;q++)line(ring(x,200,scale*(126+q*2.3),scale*(102+q*3)),.23+.023*q,1);
   track(sample(500,t=>[x+scale*126*cos(T*t+j),200+scale*102*sin(T*t+j)]));
  }break;
 }
 case 'ricker-model':{
  title='Ricker map · illustrative bifurcation diagram';duration=12;
  grid();label('r',623,380);label('N',27,29);
  // Scalar reference map, not the multi-trait research model.
  const sweep=sample(1000,t=>{
   let x=.37;const r=1.6+1.45*t;
   for(let j=0;j<350;j++){
    x=x*exp(r*(1-x));
    if(j>235)circle(57+560*t,354-113*x,.66,.13,red);
   }
   return [57+t*560,354-x*113];
  });
  for(let j=0;j<sweep.length;j+=2)circle(...sweep[j],.93,.68);
  tracks.push(sweep);break;
 }
 case 'judicial-language':{
  title='District opinions → appellate decisions';duration=6;
  for(let j=0;j<25;j++){
   const from=48+12.6*j,to=78+40*(Math.floor(j/4));
   const p=sample(270,t=>[105+450*t,from+(to-from)*(3*t*t-2*t*t*t)]);
   line(p,.55,1.4);circle(105,from,3);circle(555,to,5,.84,pale);
   if(j===2||j===13||j===21)tracks.push(p);
  }break;
 }
 case 'lemmalab':{
  title='Lemma dependencies · illustration';duration=6;
  for(let j=0;j<16;j++){
   const path=sample(400,t=>{
    const d=Math.min(3,Math.floor(4*t)),s=4*t-d;
    const pos=l=>[330+Math.pow(2,4-l)*35*(Math.floor(j/2**(4-l))+.5-2**l/2),355-l*77];
    const [x,y]=pos(d),[a,b]=pos(d+1);return [x+(a-x)*s,y+(b-y)*s];
   }).reverse();
   line(path,.5,1.8);for(let k=0;k<=400;k+=100)circle(...path[k],5,.85,pale);
   if([1,6,9,14].includes(j))tracks.push(path);
  }break;
 }
 case 'bell-correlations':{
  title='Paired measurement settings · sketch';duration=9;
  for(const x of [174,486]){
   for(let j=0;j<12;j++){
    const a=j*PI/12;line([[x-124*cos(a),200-124*sin(a)],[x+124*cos(a),200+124*sin(a)]],.36);
   }
   for(let r=118;r<=132;r+=7)line(ring(x,200,r),.8);
   track(sample(500,t=>[x+125*cos(T*t),200+125*sin(T*t)]));
  }
  for(let j=0;j<16;j++){
   const a=T*j/16;line([[174+125*cos(a),200+125*sin(a)],[486-125*cos(a),200-125*sin(a)]],.36,1);
  }break;
 }
 case 'pileup':{
  title='Campus · crossing witness routes';duration=10;
  for(const x of [65,250,435])for(const y of [51,230]){
   line([[x,y],[x+160,y],[x+160,y+117],[x,y+117],[x,y]],.62,2);
   for(let j=1;j<4;j++)line([[x+j*40,y],[x+j*40,y+42]],.4);
   line([[x,y+42],[x+160,y+42]],.4);line([[x+84,y+78],[x+84,y+117]],.5);
  }
  for(const path of [[[90,130],[232,130],[232,202],[477,202],[477,293],[567,293]],[[525,124],[423,124],[423,202],[204,202],[204,294],[90,294]],[[310,120],[310,202],[365,202],[365,300]]]){
   const way=[];path.slice(1).forEach(([x,y],i)=>{const [a,b]=path[i];way.push(...sample(Math.ceil(Math.hypot(x-a,y-b)),t=>[a+t*(x-a),b+t*(y-b)]))});
   track(way,.6,2.2);circle(...path[0],6);line(ring(...path.at(-1),8),.9,2);
  }break;
 }
 case 'still-in-the-timing':{
  title='Six beats · a stage bell';duration=6;
  for(let i=0;i<6;i++){
   const a=(i-2.5)*.29,x=330+260*sin(a),y=47+260*cos(a);
   line([[330,47],[x,y]],.52);line(ring(x,y,16),.8,2);
  }
  circle(330,47,7,1,pale);
  track(sample(480,t=>[330+260*sin(.725*cos(T*t)),47+260*cos(.725*cos(T*t))]));break;
 }
 case 'the-weavers':{
  title='The Weavers · generations branching into interwoven threads';duration=12;break;
 }
 case 'puzzled':{
  title='Voice · illustrative waveform';duration=6;
  for(let j=-13;j<=13;j++){
   const wave=sample(930,t=>[37+t*586,200+(141-6*Math.abs(j))*sin(PI*t)*sin(7*PI*t)*sin(29*PI*t+j*.18)]);
   if(j===0)track(wave);else line(wave,.46,1.2);
  }break;
 }
 case 'diary':{
  title='A page from the diary';duration=9;
  for(const sign of [-1,1]){
   const page=(t,y)=>[330+sign*t*253,y-28*sin(PI*t)];
   for(let k=0;k<4;k++)line(sample(140,t=>page(t,342+4*k)),.65);
   line(sample(140,t=>page(t,80)),.9,2);line([page(1,80),page(1,355)],.85,2);
   for(let j=0;j<10;j++){
    const p=sample(420,t=>{
     const u=sign===1?t:1-t;
     return page(.09+(.74+.075*sin(j*7))*u,113+22*j+3*sin(45*T*t)*sin(19*T*t)+1.8*sin(t*100));
    });
    if(j===4||j===7)track(p);else line(p,.6,1.25);
   }
  }
  line([[330,80],[330,355]],.85,2);break;
 }
 default:{
  title='Lorenz attractor';duration=480;
  const field=([x,y,z])=>[10*(y-x),x*(28-z)-y,x*y-8*z/3];
  const add=(a,b,h)=>a.map((v,i)=>v+h*b[i]);
  let v=[1,1,1],points=[];
  for(let i=0;i<19000;i++){
   const k=field(v),l=field(add(v,k,.004)),m=field(add(v,l,.004)),n=field(add(v,m,.008));
   v=v.map((x,j)=>x+.008*(k[j]+2*l[j]+2*m[j]+n[j])/6);
   if(i>1800)points.push([v[0]+.72*v[1],-v[2]+.22*(v[0]-v[1])]);
  }
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
  const path=points.map(([x,y])=>[20+620*(x-xmin)/(xmax-xmin),16+368*(y-ymin)/(ymax-ymin)]);
  for(let j=0;j<path.length-1;j+=160)line(path.slice(j,j+161),j%480?.51:.67,.85,j%480?'#ee352b':'#ff5c48');
  tracks.push(path);
 }
 }
 return {base,title,tracks,marks,duration};
}
function study(id){
 if(!studies.has(id))studies.set(id,build(id));
 return studies.get(id);
}
// A tracking view. The next bacterium swims in as the previous one fades.
function phagocytosis(c,t){
 const a=T*t;
 const ease=(lo,hi,u=t)=>{const q=Math.max(0,Math.min(1,(u-lo)/(hi-lo)));return q*q*(3-2*q)};
 const mix=(x,y,u)=>x+(y-x)*u;
 const wrap=ease(.44,.68),seal=ease(.63,.75),relax=ease(.75,.98);
 const x=228+112*ease(0,.63)-112*ease(.68,1),y=200+26*sin(a-.6);
 const tilt=.14*cos(a-.6);
 c.save();
 c.translate(x,y);c.rotate(tilt);
 c.lineCap='round';c.lineJoin='round';
 // Undulating membrane, with two extensions wrapping around the rod.
 const edge=new Path2D();
 const rim=(u)=>{
  const r=103+7*sin(3*u+a)+3*cos(5*u-2*a);
  return [1.13*r*cos(u),r*sin(u)];
 };
 for(let i=0;i<=100;i++)edge.lineTo(...rim(PI/3+4*PI*i/300));
 const tip=mix(109+54*wrap+13*seal,112,relax);
 const gap=(31+9*sin(PI*wrap))*(1-seal);
 const middle=mix(104+2*cos(3*a),tip,ease(.695,.75));
 const shoulder=mix(100+46*wrap,100,relax);
 edge.bezierCurveTo(shoulder,-74,tip-2,-gap-25,tip,-gap);
 if(gap>0){
  edge.bezierCurveTo(tip+2,-gap*.54,middle,-gap*.96,middle,0);
  edge.bezierCurveTo(middle,gap*.96,tip+2,gap*.54,tip,gap);
 }
 edge.bezierCurveTo(tip-2,gap+25,shoulder,74,...rim(PI/3));
 edge.closePath();
 // Nested contours echo the orbit drawings in the other studies.
 c.strokeStyle='#ff5748';
 for(let j=0;j<6;j++){
  c.save();c.scale(1-j*.037,1-j*.037);
  c.globalAlpha=j?(.58-.08*j):1;c.lineWidth=j?1.4:2.7;c.stroke(edge);c.restore();
 }
 c.save();c.translate(-12-10*wrap*(1-relax),3*sin(a));c.rotate(.18*sin(a));
 for(let j=0;j<5;j++){
  c.beginPath();
  for(let k=0;k<=180;k++){
   const u=T*k/180,r=46-3.4*j-16*cos(3*u+.16*sin(a));
   c.lineTo(r*cos(u),r*sin(u));
  }
  c.globalAlpha=.92-.15*j;c.lineWidth=j?1.4:2.4;c.stroke();
 }
 c.restore();
 function prey(u){
  const caught=ease(.715,.95,u),near=ease(.03,.47,u);
  const bx=139+196*(1-near)+370*ease(0,.27,-u)-82*caught;
  const by=(1-near)*(45*sin(2*a+1.2))+(1-caught)*4*sin(6*a);
  if(bx+x>800||u>=.99)return;
  c.save();c.translate(bx,by);c.rotate(.58+near*.41+.49*sin(2*a)*(1-near)-caught*.9);
  c.globalAlpha=1-ease(.87,.99,u);
  if(u>.755){
   c.strokeStyle='#ffc5a2';c.lineWidth=2*ease(.755,.82,u)+.01;
   c.beginPath();c.ellipse(0,0,26,18,0,0,T);c.stroke();
  }
  const scale=1-.65*ease(.845,.995,u);
  c.scale(scale,scale);
  c.lineWidth=3;c.strokeStyle='#ffc0ab';c.beginPath();
  c.roundRect(-16,-6,32,12,6);c.stroke();
  c.fillStyle='#ff5748';c.fill();
  c.restore();
 }
 prey(t);prey(t-1);c.restore();
}
function paint(view){
 const {canvas,ctx,id}=view;
 if(!canvas.width)return;
 const {base,tracks,marks,duration}=study(id);
 const t=(!playing&&clock===view.start&&id)?.87:((clock-view.start)/1000/duration+(id?0:.142))%1;
 ctx.setTransform(canvas.width/660,0,0,canvas.height/400,0,0);
 ctx.clearRect(0,0,660,400);ctx.drawImage(base,0,0,660,400);
 ctx.lineJoin='round';ctx.lineCap='round';
 const stroke=(path,from,to,w,color)=>{
  ctx.lineWidth=w;ctx.strokeStyle=color;ctx.beginPath();
  for(let i=from;i<=to;i++)ctx.lineTo(...path[i]);ctx.stroke();
 };
 const dot=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.fill()};
 if(id==='neutrophils'){phagocytosis(ctx,!playing && clock===view.start ? .61 : t);return}
 if(id==='the-weavers'){
  // A common thread divides into families of smaller waves.
  ctx.save();
  for(let i=0;i<16;i++){
   const thread=sample(240,u=>{
    const split=(delay,rate,offset)=>{
     const v=Math.max(0,u-delay);
     return (1-exp(-72*v*v))*sin(rate*v+offset+.28*sin(T*t+delay*8));
    };
    const y=200+19*sin(T*(u-t))+86*(i&1?1:-1)*split(.045,9,.35)
     +43*(i&2?1:-1)*split(.25,12,.9)+21*(i&4?1:-1)*split(.47,15,.6)
     +10*(i&8?1:-1)*split(.68,16,.3);
    return [39+582*u,y];
   });
   ctx.globalAlpha=.5;
   stroke(thread,0,240,1.45,'#ff5748');
   const u=(t*2+(i%4)*.25)%1,k=Math.floor(240*u);
   ctx.globalAlpha=Math.min(1,12*u,12*(1-u));
   stroke(thread,Math.max(0,k-28),k,2,'#ff7158');
   stroke(thread,Math.max(0,k-7),k,2,'#ffc0ab');
   if(i<4)dot(...thread[k],3.8,'#fff0d8');
  }
  ctx.restore();return;
 }
 tracks.forEach((path,i)=>{
  const u=id==='leancap'?Math.min(1,t*1.07):(t+i*.21)%1;
  const k=Math.floor(u*(path.length-1)),[x,y]=path[k];
  if(id==='ricker-model'){
   stroke([[x,26],[x,356]],0,1,1.4,'#ff957c');
  }else{
   if(id){
    ctx.globalAlpha=id==='leancap'?Math.min(1,(1-t)*20):.85;
    stroke(path,0,k,id==='leancap'?3:2.2,'#ff5748');
    for(const [at,a,b] of marks)if(at<=u)dot(a,b,4.7,'#ffb298');
    ctx.globalAlpha=1;
   }
   stroke(path,Math.max(0,k-(id?Math.ceil(path.length*.043):85)),k,id?3:1.8,'#ffc0ab');
  }
  dot(x,y,9,'#ff593e44');dot(x,y,3.8,'#fff0d8');
 });
}
function size(view){
 const {canvas}=view;
 const w=Math.round(canvas.clientWidth*Math.min(2.5,window.devicePixelRatio||1));
 if(!w)return;
 if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w/1.65)}
 paint(view);
}
function setButton(view){
 const title=(playing?'Pause':'Play')+' animation';
 view.button.title=title;view.button.setAttribute('aria-label',title);
 view.button.querySelector('path').setAttribute('d',playing?'M5 3V13M11 3V13':'M4 3L12 8L4 13Z');
}
function tick(now){
 if(now-last>=1000/32){
  clock+=last?Math.min(80,now-last):0;last=now;
  for(const v of views.values())if(v.visible&&!v.figure.hidden)paint(v);
 }
 frame=requestAnimationFrame(tick);
}
function sync(){
 cancelAnimationFrame(frame);last=0;
 for(const v of views.values())setButton(v);
 if(playing&&!document.hidden&&[...views.values()].some(v=>v.visible&&!v.figure.hidden))frame=requestAnimationFrame(tick);
}
const resize=new ResizeObserver(entries=>{for(const e of entries){const v=views.get(e.target);if(v)size(v)}});
let headerVisible=true;
const observer=new IntersectionObserver(entries=>{
 for(const e of entries){
  const v=views.get(e.target);if(!v)continue;
  v.visible=e.isIntersecting;
  if(v.figure===hero)headerVisible=e.intersectionRatio>.4;
 }
 for(const v of views.values())if(v.figure!==hero)v.figure.hidden=window.innerWidth>740&&headerVisible&&active===v.id;
 sync();
},{threshold:[0,.4,.41]});
function select(v,id,start=clock){
 v.id=id;v.start=start;
 const title=study(id).title;
 v.figure.querySelector('figcaption span').textContent=title;
 v.canvas.setAttribute('aria-label',title);
 size(v);
}
function mount(figure,id){
 const canvas=figure.querySelector('canvas'),button=figure.querySelector('button');
 const view={canvas,figure,button,ctx:canvas.getContext('2d'),visible:false};
 views.set(figure,view);select(view,id);setButton(view);
 button.onclick=()=>{playing=!playing;sync()};
 observer.observe(figure);resize.observe(figure);
 return view;
}
const main=mount(hero,'');
function reconcile(preferred){
 const entries=[...document.querySelectorAll('#work details[open],#creative details[open]')];
 const ids=entries.map(d=>d.id);
 order=order.filter(id=>ids.includes(id));
 for(const d of entries){
  if(!order.includes(d.id))order.push(d.id);
  if(!d.querySelector('.project-art')){
   const figure=hero.cloneNode(true);figure.className='project-art';
   d.querySelector('.body').prepend(figure);mount(figure,d.id);
  }
 }
 if(preferred&&ids.includes(preferred))order=[...order.filter(id=>id!==preferred),preferred];
 for(const [figure,v] of views){
  if(figure!==hero&&(!figure.isConnected||!figure.closest('details')?.open)){
   observer.unobserve(figure);resize.unobserve(figure);views.delete(figure);figure.remove();
  }
 }
 const id=order.at(-1)||'';
 if(id!==active){
  active=id;
  const twin=[...views.values()].find(v=>v!==main&&v.id===id);
  select(main,id,twin?.start??clock);
 }
 for(const v of views.values())if(v!==main)v.figure.hidden=window.innerWidth>740&&headerVisible&&active===v.id;
 sync();
}
document.addEventListener('toggle',e=>{
 const d=e.target;
 if(d.matches?.('#work details,#creative details'))reconcile(d.open?d.id:'');
},true);
document.addEventListener('visibilitychange',sync);
motion.addEventListener('change',()=>{playing=!motion.matches;sync()});
window.addEventListener('resize',()=>reconcile());
window.addEventListener('hashchange',()=>reconcile(location.hash.slice(1)));
document.addEventListener('portfolio-render',()=>reconcile());
reconcile(location.hash.slice(1));
})();
