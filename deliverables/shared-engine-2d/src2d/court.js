import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,arrow,txt,bg,vig,flash,stamp,captions,tag,expose,PI} from './lib.js';
const I=window.IMGS,fr=s=>I[clamp(Math.round(s*30),0,I.length-1)];
const tV=L.j3.t1+.1,tR=L.j4.t0,tG=at('j9','guilty')-.1;
function src(t){ // which moment of the source clip is on screen
 if(t<tV)return 16.05+((t*.62)%2.5);if(t<tR)return 17.6;if(t<L.j5.t0)return lerp(0,3.4,clamp((t-tR)/(L.j5.t0-tR)));if(t<L.j6.t0)return lerp(7.9,11.6,clamp((t-L.j5.t0)/(L.j6.t0-L.j5.t0)));if(t<L.j7.t0)return lerp(12.5,14.1,clamp((t-L.j6.t0)/(L.j7.t0-L.j6.t0)));
 if(t<L.j8.t0)return lerp(14.2,18.6,clamp((t-L.j7.t0)/(L.j8.t0-L.j7.t0)));if(t<L.j9.t0)return lerp(18.6,20.6,clamp((t-L.j8.t0)/(L.j9.t0-L.j8.t0)));return lerp(20.6,22.4,clamp((t-L.j9.t0)/(TL.dur-L.j9.t0)))}
const X=140,Y=270,w=800,h=1010;
expose(t=>{bg('#5a2f1b','#2b140b');for(let i=0;i<9;i++){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(i*120+56,0,8,H)}
 rr(0,1290,W,40,0,'#7b4526');rr(0,1330,W,590,0,'#34190e');
 rr(X-26,Y-26,w+52,h+52,30,'#1a0d07','#d9a441',10);const im=fr(src(t));
 const ctx=t>=tR&&t<L.j7.t0;
 G(()=>{c.beginPath();c.roundRect(X,Y,w,h,14);c.clip();const z=t<.6?lerp(1.25,1.08,outq(t/.6)):1.08,sw=im.width/z,sh=sw*h/w,sy=clamp(im.height*.56-sh/2,0,im.height-sh);c.drawImage(im,(im.width-sw)/2,sy,sw,sh,X,Y,w,h);
  if(ctx){c.strokeStyle='rgba(77,190,255,.9)';c.lineWidth=16;c.strokeRect(X,Y,w,h)}
  if(t>=tV&&t<tR){c.fillStyle='rgba(20,8,4,.55)';c.fillRect(X,Y,w,h)}
 });
 // labels
 const lab=(s,col)=>{c.font='46px Slab';const q=c.measureText(s).width+56;rr(X+24,Y+24,q,78,14,col);txt(s,X+24+q/2,Y+64,46,{font:'Slab',color:'#fff'})};
 if(t<tR)lab('EXHIBIT A: THE CLIP','#c0392b');else if(ctx)lab(['20 SECONDS EARLIER'][0]&&'JUST BEFORE THE CLIP','#1f7fc4');else if(t<L.j9.t0)lab('THE SAME CLIP','#c0392b');
 txt(t<tR?'GUILTY OF LITTERING?':ctx?'THE MISSING CONTEXT':t<L.j9.t0?'WATCH THE ROBOT':'THE VERDICT',W/2,165,t<tR||ctx?70:88,{font:'Slab',color:'#ffe3a3',stroke:'#1a0d07',lw:20});
 if(t>=tV&&t<tR){const k=(t-tV)/(tR-tV);[['GUILTY','#c0392b',-1],['NOT GUILTY','#1e8e5a',1]].forEach(([s,col,d],i)=>G(()=>{rr(-190,-90,380,180,26,col,'#ffe3a3',8);txt(s,0,4,i?54:68,{font:'Slab'})},{x:W/2+d*200,y:760,s:pop(t,tV+i*.1,.3)*(1+.03*Math.sin(t*10+i*3))}));rr(X+60,920,(w-120)*(1-k),24,12,'#ffd23f')}
 const tA=L.j7.t0+(16.3-14.2)/4.4*(L.j8.t0-L.j7.t0);if(t>=tA&&t<L.j9.t0){const b=12*Math.sin(t*9);G(()=>{arrow(225,960+b,225,1130+b,'#fff',22);txt('FOAM',240,1200,64,{font:'Slab',stroke:'#1a0d07'});arrow(850,1130-b,850,960-b,'#ffd23f',22);txt('ROBOT',805,1200,64,{font:'Slab',color:'#ffd23f',stroke:'#1a0d07'})},{a:p(t,tA,.3)})}
 if(t>=L.j8.t0&&t<L.j9.t0)stamp('ROCKET',W/2,560,150,t,at('j8','rocket')-.1,'#ffd23f',-.1,'Slab');
 if(t>=tG){stamp('NOT GUILTY',W/2,720,128,t,tG,'#5dff9f',-.12,'Slab');const g=clamp((t-tG+.25)/.25);G(()=>{rr(-14,-10,28,250,10,'#8a5a2f');rr(-90,-60,180,96,16,'#a96f3b','#5c3517',6)},{x:890,y:1130,r:lerp(-1.3,-.55,g)})}
 const sh=t>=tG&&t<tG+.3;if(sh)c.translate(Math.sin(t*90)*8,0);flash(t,tG,.2,'255,227,163',.6);flash(t,tR,.25,'77,190,255',.6);flash(t,L.j7.t0,.2,'255,255,255',.5);
 captions(t,{font:'Slab',size:76,y:1455,hi:'#ffd23f',stroke:'#1a0d07'});tag('Footage: our own Pip in Orbit animation',{y:1650})});
