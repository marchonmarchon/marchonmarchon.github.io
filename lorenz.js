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
  title='A neutrophil chasing and engulfing bacteria';duration=7.5;break;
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
  title='An imagined family tree flickers across a 1950s television, then loses the signal';duration=10;
  // Cabinet, rabbit ears and a convex picture tube.
  const tube=(w,h)=>sample(240,t=>{
   const shape=x=>Math.sign(x)*Math.abs(x)**.47;
   return [282+w*shape(cos(T*t)),218+h*shape(sin(T*t))];
  });
  const cabinet=(x,y,w,h,r)=>[...Array(4)].flatMap((_,j)=>sample(14,t=>{
   const angle=(j+t)*PI/2;
   return [x+(j===0||j===3?w-r:r)+r*cos(angle),y+(j<2?h-r:r)+r*sin(angle)];
  }));
  for(const [x,y] of [[206,11],[422,18]]){
   line([[315,85],[x,y]],.92,2.7,pale);circle(x,y,4,1,pale);
  }
  line(sample(60,t=>[315+31*cos(PI*t),86-17*sin(PI*t)]),.9,3);
  for(const x of [139,519])line([[x-10,351],[x-18,382],[x-8,382],[x+12,351]],.8,3);
  for(const inset of [0,7]){
   const edge=cabinet(74+inset,86+inset,512-2*inset,265-2*inset,23-inset);
   line([...edge,edge[0]],inset?.52:.93,inset?1.5:3.5);
  }
  line(tube(184,113),.9,3);line(tube(176,106),.65,1.6,pale);
  line([[479,94],[479,344]],.7,2);
  for(const y of [145,219]){
   line(ring(532,y,28),.85,2.6);line(ring(532,y,21),.65,1.5,pale);
   for(let j=0;j<11;j++){
    const a=PI*(.72+.156*j);
    line([31,34].map(r=>[532+r*cos(a),y+r*sin(a)]),.8,1.6);
   }
  }
  for(let j=0;j<10;j++)line([[502,267+j*6],[562,267+j*6]],.65,2);
  for(let j=0;j<37;j++){
   const y=119+j*5.5,w=169*Math.pow(1-Math.pow(Math.abs(y-218)/101,4),.25);
   line([[282-w,y],[282+w,y]],.105,1.3,pale);
  }
  // Four generations. Alternate the last connections with each tuning pass.
  for(let level=0;level<3;level++)for(let i=0;i<2**(level+1);i++){
   const pos=(d,k)=>282+280*((k+.5)/2**d-.5);
   const a=pos(level,i>>1),b=pos(level+1,i),y=141+50*level;
   tracks.push(sample(120,t=>[a+(b-a)*Math.max(0,Math.min(1,2*t-.5)),y+50*t]));
  }
  break;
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
 const x=228+112*ease(0,.63)-112*ease(.68,1),y=200+31*sin(a*2-.6);
 const tilt=.24*cos(2*a-.6);
 function spot(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,T);c.fill();
 }
 c.save();
 // Suspended particles flow past in two layers.
 for(let i=1;i<=78;i++){
  const px=((i*317.77-740*t*(1+i%2))%740+740)%740-40;
  spot(px,15+i*97%370+6*sin(a+i),1+i%4*.64,i%2?'#ff927535':'#ff998822');
 }
 c.translate(x,y);c.rotate(tilt);
 c.lineCap='round';c.lineJoin='round';
 // Undulating membrane, with two extensions wrapping around the rod.
 const edge=new Path2D();
 const rim=(u)=>{
  const r=103+5*sin(5*u+3*a)+3*cos(9*u-4*a)+1.6*sin(14*u+5*a);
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
 const wash=c.createRadialGradient(0,0,8,0,0,142);
 wash.addColorStop(0,'#341b20');wash.addColorStop(.69,'#552525');wash.addColorStop(1,'#9a392b');
 c.fillStyle=wash;c.fill(edge);
 c.strokeStyle='#ff543533';c.lineWidth=12;c.stroke(edge);
 c.strokeStyle='#ff8266';c.lineWidth=3.4;c.stroke(edge);
 c.save();c.clip(edge);
 for(let i=0;i<175;i++){
  const u=i*2.4+.08*sin(i+a*2),r=109*Math.sqrt(i/175);
  spot(1.15*r*cos(u)+9*sin(a+i),r*sin(u)+4*cos(i+2*a),1+i%5*.48,i%3?'#ff997c88':'#ffcc9cc4');
 }
 // Three connected lobes, displaced slightly as the vesicle moves inward.
 c.save();c.translate(-17-10*wrap*(1-relax),3*sin(a*3));c.rotate(.16*sin(a*2));
 const lobes=[[29,-38,-.45],[-33,-6,.5],[15,41,-.85]];
 c.strokeStyle='#ff6048';c.lineWidth=10;c.beginPath();
 c.moveTo(28,-37);c.bezierCurveTo(-10,-47,-41,-30,-31,-6);
 c.bezierCurveTo(-26,36,-7,49,18,41);c.stroke();
 for(const [lx,ly,angle] of lobes){
  c.save();c.translate(lx,ly);c.rotate(angle+.14*cos(a*3+ly));
  c.beginPath();c.ellipse(0,0,24,34,0,0,T);c.fillStyle='#b63332';c.fill();
  c.lineWidth=3;c.strokeStyle='#ff654d';c.stroke();
  for(let i=0;i<24;i++)spot(18*sin(i*13)*cos(i*3),26*sin(i*3),1.5+i%3,'#641c285c');
  c.restore();
 }
 c.restore();c.restore();
 function prey(u){
  const caught=ease(.715,.95,u),near=ease(.03,.47,u);
  const bx=139+196*(1-near)+370*ease(0,.27,-u)-82*caught;
  const by=(1-near)*(56*sin(2*a+1.2)-30*sin(3*a))+(1-caught)*4*sin(6*a);
  if(bx+x>800||u>=.99)return;
  c.save();c.translate(bx,by);c.rotate(.58+near*.41+.56*sin(4*a)*(1-near)-caught*.9);
  c.globalAlpha=1-ease(.87,.99,u);
  if(u>.69){
   c.strokeStyle='#ffc5a2';c.lineWidth=2.6*ease(.69,.75,u)+.01;
   c.beginPath();c.ellipse(0,0,32,24,0,0,T);c.stroke();
  }
  const scale=1-.65*ease(.845,.995,u);
  c.scale(scale,scale);
  const tail=1-ease(.38,.59,u);
  if(tail>0){
   c.lineWidth=2;c.strokeStyle='#ffd2a7';c.beginPath();
   for(let j=0;j<=35;j++)c.lineTo(-16-j*tail,6*sin(j*.27-12*a)*tail*j/35);
   c.stroke();
  }
  c.lineWidth=21;c.strokeStyle='#ffedc8';c.beginPath();c.moveTo(-11,0);c.lineTo(11,0);c.stroke();
  c.lineWidth=13;c.strokeStyle='#ff8965';c.stroke();
  for(let j=-1;j<=1;j++)spot(8*j,2*cos(j*3),2.35,'#74352d');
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
 if(id==='neutrophils'){phagocytosis(ctx,!playing&&clock===view.start?.61:t);return}
 if(id==='the-weavers'){
  const cycle=t*2,phase=cycle%1,alternate=cycle>=1;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const fade=clamp((.97-phase)*9)*clamp(phase*10);
  const tune=alternate?1-clamp((phase-.88)*9):clamp((phase-.88)*9);
  for(const [y,a] of [[145,-2.3+1.8*tune],[219,-1.1]])
   stroke([-15,16].map(r=>[532+r*cos(a),y+r*sin(a)]),0,1,4,'#ffbd9f');
  ctx.save();
  ctx.beginPath();ctx.roundRect(107,113,350,210,54);ctx.clip();
  const snow=1-fade;
  if(snow>.01){
   for(let i=0;i<420;i++){
    const x=282+173*sin(i*78.3+Math.floor(t*90)),y=218+103*sin(i*42.6);
    ctx.fillStyle='rgba(255,138,110,'+(.33*snow)+')';ctx.fillRect(x,y,4+i%17,1.6);
   }
  }
  ctx.globalAlpha=fade;
  const node=(x,y,r)=>{
   dot(x,y,r+2,'#ff7558');dot(x,y,r,'#241718');dot(x,y,r*.55,'#ffe1c6');
  };
  const nodes=[[282,141,7]];
  tracks.forEach((branch,i)=>{
   const depth=i<2?0:i<6?1:2;
   if(depth===2&&[alternate?6:8,alternate?11:13].includes(i))return;
   const progress=clamp((phase-.04-depth*.17-i*.006)*5.9);
   if(!progress)return;
   const k=Math.floor(progress*120),[x,y]=branch[k];
   stroke(branch,0,k,2.7,'#ff654c');
   if(k===120)nodes.push([x,y,depth===2?4:5.5]);else dot(x,y,3.5,'#fff0db');
  });
  for(const n of nodes)node(...n);
  const scan=113+(cycle*3%1)*210;
  ctx.fillStyle='rgba(255,153,123,.13)';ctx.fillRect(107,scan,350,8);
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
