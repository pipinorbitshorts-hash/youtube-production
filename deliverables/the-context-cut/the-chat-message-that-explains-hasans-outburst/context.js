import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,arrow,txt,bg,vig,flash,stamp,captions,tag,expose,rng,PI} from './lib.js';
const tR=at('c1','rewind'),tQ=at('c3','same'),tOff=at('c7','Without'),tOn=at('c7','With'),tE=L.c8.t0;
const names=['viewer_12','viewer_88','viewer_31','viewer_07','viewer_54'],fill=['good point','what bill is this','hi from Ohio','W stream','can you turn it up','this is wild','first time here','what did she say','true','LUL','source?','ok that is fair'];
const R=rng(8),chat=[];{let T=L.c2.t0-6;let i=0;while(T<TL.dur+2){const spam=T>tQ-.3&&(i%3===0);chat.push([T,spam?'viewer_19':names[Math.floor(R()*5)],spam?'Do you own guns?':fill[Math.floor(R()*fill.length)],spam]);T+=(T>tQ-.3&&T<L.c4.t0)?.36:.62+R()*.3;i++}}
function streamer(t,mad){const y=Math.sin(t*2)*5,k=mad?Math.sin(t*34)*4:0;G(()=>{rr(-170,30,340,320,110,'#2b2f45');circ(0,-60,105,'#d9a57c');c.beginPath();c.arc(0,-78,110,PI,2*PI);c.fillStyle='#1b1510';c.fill();rr(-104,-84,208,26,10,'#1b1510');rr(-78,-10,156,62,34,'#1b1510');
 const e=mad?1:0;[-42,42].forEach(q=>{circ(q,-38,10,'#111');line([[q-24,-66+(q<0?0:14)*e],[q+24,-66+(q<0?14:0)*e]],'#1b1510',10)});c.beginPath();c.ellipse(0,14,26,mad?16+8*Math.sin(t*16):6,0,0,2*PI);c.fillStyle='#5a1f1f';c.fill();
 line([[-118,-60],[-122,-10]],'#7a5cff',34);line([[118,-60],[122,-10]],'#7a5cff',34);c.beginPath();c.arc(0,-70,128,PI*1.05,PI*1.95);c.strokeStyle='#7a5cff';c.lineWidth=16;c.stroke()},{x:k,y})}
expose(t=>{const on=t<tR?0:t<tOff?1:t<tOn?0:1;bg(on?'#101b3a':'#2a0f1e','#07070f');
 const rew=t>=tR&&t<L.c2.t0;
 // stream window
 const S=t<.5?lerp(1.15,1,outq(t/.5)):1;
 G(()=>{rr(50,270,980,560,30,'#0c1022',on?'#57b6ff':'#ff4a6b',8);c.save();c.beginPath();c.roundRect(54,274,972,552,26);c.clip();
  // hearing feed
  c.fillStyle='#18264d';c.fillRect(54,274,972,552);G(()=>{c.fillStyle='#e9eef7';c.beginPath();c.arc(0,0,70,PI,2*PI);c.fill();rr(-90,0,180,20,4,'#e9eef7');for(let i=0;i<6;i++)rr(-80+i*29,22,14,60,2,'#e9eef7');rr(-190,84,380,70,4,'#cfd8ea');rr(-6,-105,12,40,3,'#e9eef7')},{x:300,y:470});txt('HEARING COVERAGE',300,690,38,{color:'#e9eef7'});rr(54,730,500,96,0,'#0b1530');for(let i=0;i<3;i++)rr(80+i*150,765,120,18,9,'#3d5594');
  c.fillStyle=on?'#1d2140':'#3a1626';c.fillRect(554,274,480,552);G(()=>streamer(t,t<tR||(t>=tOff&&t<tOn)),{x:795,y:560});c.restore();
  rr(80,295,130,52,10,'#ff3b4e');txt('LIVE',145,322,34);rr(225,295,200,52,10,'rgba(0,0,0,.6)');txt('36,000',325,322,34)},{x:540*(1-S),y:550*(1-S),s:S});
 // bubble
 const bub=(s,a,col='#fff',tc='#111')=>{const k=pop(t,a,.22);if(k>0)G(()=>{rr(-430,-80,860,160,36,col);poly([[190,76],[250,76],[270,130]],col);txt(s,0,4,60,{color:tc,max:800})},{x:W/2,y:150,s:k})};
 // chat panel
 const show=t>=tR;rr(50,860,980,430,30,'#0e1226',show&&on?'#57b6ff':'#40283a',6);c.save();c.beginPath();c.rect(56,868,968,414);c.clip();
 if(!on){txt('CHAT HIDDEN',W/2,1075,90,{font:'Bebas',color:'#6b3a4d'});for(let i=0;i<5;i++)rr(100,900+i*80,300+((i*137)%400),26,13,'rgba(255,255,255,.05)')}
 else{const tt=rew?L.c2.t0-(t-tR)*4+2:t;const vis=chat.filter(m=>m[0]<=tt).slice(-7);const lastA=vis.length?clamp((tt-vis[vis.length-1][0])/.15):1;vis.forEach((m,i)=>{const y=1250-(vis.length-1-i)*66+(1-lastA)*66;if(m[3])rr(70,y-31,940,62,12,'rgba(255,210,63,.95)');txt(m[1],100,y+2,36,{align:'left',color:m[3]?'#5b4200':'#8fb8ff'});txt(m[2],330,y+2,m[3]?44:38,{align:'left',font:m[3]?'InterB':'InterM',color:m[3]?'#111':'#dfe6f5'})})}
 c.restore();rr(720,874,290,44,22,'rgba(0,0,0,.75)');txt('Chat recreated',865,897,28,{font:'InterM',color:'#aab6d6'});
 // captions on top
 if(t<tR)bub('"Stop asking dumb questions, dude."',.15);
 if(rew){G(()=>{txt('◀◀',W/2,560,260,{font:'DejaVu Sans',color:'#fff'})},{a:.55+.45*Math.sin(t*20)});for(let i=0;i<8;i++){c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,(i*260+t*2600)%H,W,14)}}
 if(t>=L.c2.t0&&t<tQ-.1){G(()=>{txt('JULY 27, 2022',W/2,155,120,{font:'Bebas',color:'#57b6ff'})},{a:p(t,L.c2.t0,.25)})}
 if(t>=tQ-.1&&t<L.c4.t0){const n=chat.filter(m=>m[3]&&m[0]<=t).length;txt('SAME QUESTION ×'+Math.max(1,n),W/2,155,110,{font:'Bebas',color:'#ffd23f'})}
 if(t>=L.c4.t0&&t<L.c5.t0)bub('"my favorite type of chatter"',at('c4','spam')-.1);
 if(t>=L.c5.t0&&t<L.c6.t0){txt('HIS REASON: SECURITY',W/2,155,104,{font:'Bebas',color:'#57b6ff'});[['GUN AT HOME?',at('c5','whether')],['HOW IS IT STORED?',at('c5','how')]].forEach(([s,a],i)=>{const k=pop(t,a,.25);if(k>0)G(()=>{rr(-235,-58,470,116,24,'#0a0f22','#57b6ff',6);G(()=>{rr(-20,-6,40,32,6,'#ffd23f');c.beginPath();c.arc(0,-8,14,PI,0);c.strokeStyle='#ffd23f';c.lineWidth=8;c.stroke()},{x:-190,y:0});txt(s,28,4,42)},{x:300+i*480,y:770,s:k})})}
 // toggle
 if(t>=L.c6.t0&&t<tE){const k=on?p(t,tOn,.2):1-p(t,tOff-.1,.2);G(()=>{rr(-330,-62,660,124,62,'#0a0a14',on?'#4dffa6':'#ff4a6b',7);circ(lerp(-268,268,t<tOff?1:k),0,46,on?'#4dffa6':'#ff4a6b');txt(on?'CONTEXT ON':'CONTEXT OFF',on?-40:40,4,60)},{x:W/2,y:155});
  if(t>=tOff){const s=t<tOn?'YELLING AT A FAN':'REFUSING A\nSECURITY QUESTION';stamp(s,W/2,560,t<tOn?100:92,t,t<tOn?at('c7','yelling')-.1:at('c7','refusing')-.1,t<tOn?'#ff4a6b':'#4dffa6',-.06)}}
 if(t>=tE)txt(t<at('c8','now')-.1?'TOO HARSH? FAIR ARGUMENT.':'JUDGE THE WHOLE EXCHANGE',W/2,155,96,{font:'Bebas',color:t<at('c8','now')-.1?'#fff':'#4dffa6'});
 flash(t,tOff,.2,'255,74,107',.5);flash(t,tOn,.2,'77,255,166',.5);captions(t,{size:78,y:1435,hi:on?'#57d0ff':'#ff7a92'});tag('Fan review, not affiliated · sources in description',{y:1630})});
