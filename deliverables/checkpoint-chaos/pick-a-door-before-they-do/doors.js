import {c,L,clamp,lerp,p,pop,G,rr,circ,line,poly,txt,bg,vig,flash,stamp,captions,tag,expose,PI,io} from './lib.js';
const X=i=>108+216*i,FL=1100,COL=['#ff5a5a','#ffa33a','#ffd23f','#35d07f','#4aa8ff'];
const man=(x,y,col,o={})=>G(()=>{const s=o.run?Math.sin(o.run*16)*26:0;line([[0,-60],[-22-s,0]],'#111',20);line([[0,-60],[22+s,0]],'#111',20);rr(-42,-150,84,100,40,col,'#111',7);circ(0,-188,46,'#ffe0bd','#111',7);circ(-14,-194,7,'#111');circ(16,-194,7,'#111');if(o.scared)circ(2,-168,12,'#111');else line([[-12,-170],[14,-170]],'#111',7)},{x,y,r:o.r||0,s:o.s??1,sy:o.sy});
const door=(i,o={})=>G(()=>{rr(-82,-360,164,360,14,COL[i],'#1a1208',10);rr(-58,-330,116,120,10,'rgba(255,255,255,.22)');rr(-58,-180,116,140,10,'rgba(0,0,0,.14)');circ(48,-180,13,'#f6e27a','#1a1208',5);txt(i+1,0,-270,90,{font:'Anton',color:'#fff',stroke:'#1a1208'});if(o.lock){rr(-36,-150,72,64,10,'#cfd6e0','#1a1208',7);c.beginPath();c.arc(0,-150,24,PI,0);c.lineWidth=13;c.strokeStyle='#cfd6e0';c.stroke()}},{x:X(i),y:FL,sy:o.sy??1,s:1});
expose(t=>{bg('#6fc3ff','#cfeaff');rr(-20,FL,1120,900,0,'#3b2f55');rr(-20,FL,1120,46,0,'#8d79c9');
 const T=[3,4,5,6,7].map(n=>L['d'+n].t0);
 for(let i=0;i<5;i++){const t0=T[i],u=t-t0;const openT=t0+.55;let flat=0;
  if(i==3)flat=p(t,openT,.45,x=>x*x);
  if(i==0&&t>openT){rr(X(0)-82,FL-360,164,360,14,'#8a4b3a','#1a1208',10);for(let k=0;k<6;k++){line([[X(0)-82,FL-360+k*60],[X(0)+82,FL-360+k*60]],'#e8c7ae',6);for(let j=0;j<2;j++)line([[X(0)-30+j*70+(k%2)*30,FL-360+k*60],[X(0)-30+j*70+(k%2)*30,FL-300+k*60]],'#e8c7ae',6)}}
  else if((i==1||i==2)&&t>openT){rr(X(i)-82,FL-360,164,360,14,'#161022','#1a1208',10)}
  else if(i==3){if(flat<1)door(3,{sy:1-flat});if(flat>=1){rr(X(3)-82,FL-360,164,360,14,'#161022','#1a1208',10);rr(X(3)-100,FL,200,46,8,COL[3],'#1a1208',8);txt('4',X(3),FL+24,38,{font:'Anton'})}}
  else door(i,{lock:i==4&&t>openT})}
 // trap under door 2
 const u2=t-(T[1]+.55);if(u2>0)rr(X(1)-90,FL,180,46,0,'#161022');
 for(let i=0;i<5;i++){const t0=T[i],u=t-t0,home=X(i),col=COL[i];if(u<0){man(home,1330,col,{s:.9,scared:t>L.d2.t1});continue}
  const k=p(t,t0,.55,x=>x),y=lerp(1330,FL,k);
  if(u<.55){man(home,y,col,{run:t,s:.9});continue}const v=u-.55;
  if(i==0)man(home,FL+Math.min(v*500,200),col,{r:Math.min(v*5,1.5),s:.9,scared:true});
  else if(i==1){if(v<.7)man(home,FL+v*v*1700,col,{r:v*4,s:.9,scared:true})}
  else if(i==2){const h=v*2400-v*v*1500;if(v<1.6)man(home+v*60,FL-h,col,{r:v*9,s:.9,scared:true});if(v<.8){const a=clamp(v*6);const pts=[];for(let j=0;j<=8;j++)pts.push([home+(j%2?45:-45),FL-j*18*a]);line(pts,'#cfd6e0',14)}}
  else if(i==3){man(home,FL-Math.abs(Math.sin(v*7))*70,col,{s:.9})}
  else{const w=L.d8.t0;if(t<w)man(home,FL+40+Math.min(v*120,60),col,{s:.9,scared:true});else{const k=p(t,w,1.8,x=>x);man(lerp(home,1190,k),lerp(FL+100,1420,Math.min(1,k*3)),col,{run:t,s:1.05})}}}
 ['WALL','TRAPDOOR','SPRING','IT’S A FLOOR','LOCKED'].forEach((s,i)=>stamp(s,clamp(X(i),170,910),560+(i%2)*100,48,t,T[i]+.65,'#ff4d4d'));
 if(t>L.d2.t1&&t<T[0]){const n=Math.ceil(T[0]-t);txt(String(Math.min(3,n)),540,520,240,{font:'Anton',color:'#fff',stroke:'#000'})}
 const head=t<T[0]?'PICK A DOOR':t<L.d8.t0?'WHO MADE IT?':t<L.d9.t0?'...OR DO THIS':'WHICH DID YOU PICK?';
 G(()=>txt(head,0,0,110,{font:'Anton',stroke:'#000',max:1010}),{x:540,y:300,s:t<.4?1:.8+.2*pop(t,[L.d9.t0,L.d8.t0,T[0],0].find(a=>t>=a),.25)});
 captions(t,{y:1570,size:66,font:'Archivo'});tag('Checkpoint Chaos',{y:1700})});
