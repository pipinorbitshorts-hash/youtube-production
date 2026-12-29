import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,arrow,txt,bg,vig,flash,stamp,captions,tag,expose,PI} from './lib.js';
const A='#4d8dff',B='#ff9a3d',tQ=L.d2.t0,tL=L.d3.t0,tLa=L.d4.t0,tS=L.d5.t0,tF=L.d6.t0,tT=L.d7.t0,tJ=L.d8.t0,tE=L.d9.t0;
function speaker(x,y,col,t,talk,s=1){G(()=>{const n=talk?Math.sin(t*9)*6:0;rr(-105,-40,210,300,80,col);circ(0,-120+n*.4,86,'#f3efe6');rr(-16,-118+n*.4,32,talk?10+Math.abs(Math.sin(t*13))*24:8,8,'#1b1b26');line([[0,150],[0,20]],'#1b1b26',12);rr(-20,-20,40,64,20,'#1b1b26');if(talk)for(let i=0;i<3;i++){c.beginPath();c.arc(0,-90,130+i*36+(t*50%36),-.5,.5);c.strokeStyle=col;c.globalAlpha=1-i*.28;c.lineWidth=9;c.stroke()}},{x,y,s})}
function walker(x,y,t,col='#f3efe6',s=1){const w=Math.sin(t*8);G(()=>{line([[0,-50],[-14*w,0]],col,13);line([[0,-50],[14*w,0]],col,13);line([[0,-95],[0,-50]],col,20);line([[0,-88],[20*w,-58]],col,10);line([[0,-88],[-20*w,-58]],col,10);circ(0,-120,20,col)},{x,y,s})}
function ladder(x,y,n,t){for(let i=0;i<n;i++){const k=clamp(n-i);G(()=>rr(-105,-22,210,44,10,i%2?'#7fb0ff':A,'#dfeaff',4),{x:x-90+i*36,y:y-i*76-(1-k)*120,a:k})}}
function star(x,y,s,t){G(()=>{const P=[];for(let i=0;i<10;i++){const r=i%2?34:80,a=-PI/2+i*PI/5;P.push([Math.cos(a)*r,Math.sin(a)*r])}c.shadowColor='#ffd23f';c.shadowBlur=50;poly(P,'#ffd23f')},{x,y,s:s*(1+.05*Math.sin(t*5)),r:.08*Math.sin(t*2)})}
function fence(x,y,w,k){const n=9;line([[x,y-40],[x+w*k,y-40]],B,16);line([[x,y-110],[x+w*k,y-110]],B,16);for(let i=0;i<=n;i++){const q=clamp(k*n-i+1);if(q>0)G(()=>poly([[-17,0],[17,0],[17,-135],[0,-168],[-17,-135]],'#ffc58a'),{x:x+i*w/n,y,sy:q,s:1})}}
expose(t=>{bg('#14141f','#0a0a10');
 const half=(x,col,on)=>{c.fillStyle=col;c.globalAlpha=on?.2:.07;c.fillRect(x,250,540,1050);c.globalAlpha=1};
 const both=t<tL||t>=tT;half(0,A,both||t<tS);half(540,B,both||(t>=tS));line([[540,250],[540,1300]],'rgba(255,255,255,.35)',5,[22,18],t*40);
 // header
 const hd=t<tQ?'GOVERNMENT\'S JOB?':t<tL?'SAME QUESTION':t<tS?'ANSWER 1: DESTINY':t<tT?'ANSWER 2: SHAPIRO':t<tJ?'WHERE THEY AGREE':t<tE?'WHERE THEY SPLIT':'LADDER OR FENCE?';
 txt(hd,W/2,165,88,{font:'Grotesk',color:t<tL||t>=tJ?'#fff':t<tS?'#8fb8ff':t<tT?'#ffbd80':'#ffd23f',stroke:'#0a0a10'});
 const quote=(s,a,x,col)=>{const k=pop(t,a,.3);if(k>0)G(()=>{rr(-245,-190,490,380,30,'#f3efe6');rr(-245,-190,16,380,8,col);txt('“',-195,-128,120,{font:'Grotesk',color:col});txt(s,6,18,43,{color:'#15151f',lh:1.24})},{x,y:510,s:k})};
 const q1="ensure that\neverybody is able\nto achieve as much\nas possible",q2='preserve certain\nkey liberties';
 if(t<tQ){const k=pop(t,.0,.35);speaker(270,840,A,t,(t*2|0)%2===0,1.25*lerp(.8,1,k));speaker(810,840,B,t,(t*2|0)%2===1,1.25*lerp(.8,1,k));if(t>at('d1','one')-.1)stamp('ONE JOB',W/2,510,130,t,at('d1','one')-.1,'#ffd23f',-.07,'Grotesk');else{txt('?',270,480,230*pop(t,.15),{font:'Grotesk',color:A});txt('!',810,480,230*pop(t,.3),{font:'Grotesk',color:B})}}
 else if(t<tL){G(()=>{rr(-430,-130,860,260,34,'#f3efe6');txt('What values underpin\nyour politics?',0,4,70,{font:'Grotesk',color:'#15151f'})},{x:W/2,y:480,s:pop(t,tQ+.1,.35)});speaker(270,945,A,t,false,1.0);speaker(810,945,B,t,false,1.0);txt('Destiny',270,1240,56,{color:'#8fb8ff',a:p(t,at('d2','Destiny'),.2)});txt('Ben Shapiro',810,1240,56,{color:'#ffbd80',a:p(t,at('d2','Shapiro'),.2)});txt('Lex Fridman Podcast #410 · Jan 2024',W/2,648,36,{font:'InterM',color:'#cfcfe0'})}
 else{
  // left panel
  const da=t>=tS&&t<tT?.35:1,db=t<tS?0:1;
  G(()=>{if(t<tLa){speaker(270,960,A,t,t<L.d3.t1,1.1);quote(q1,at('d3','goal'),270,A)}else{const n=clamp((t-tLa)/2.2)*8;ladder(215,1200,n,t);star(455,500,.8,t);const cl=clamp((t-tLa-.8)/2.4)*6.6;const st=t<tT?cl:6.6;walker(125+st*36,1178-st*76,t<tLa+3.3?t:0,'#f3efe6',.95);if(t<tT)txt('BUILD THE STEPS',270,300,48,{color:'#8fb8ff'})}},{a:da});
  if(db)G(()=>{if(t<tF){speaker(810,960,B,t,t<L.d5.t1,1.1);quote(q2,at('d5','preserve')-.1,810,B)}else{const k=clamp((t-tF)/1.8);for(let i=0;i<3;i++){const hk=p(t,tF+1.7+i*.45,.5);const x=665+i*145,h=[190,260,150][i]*hk;rr(x-50,1130-h,100,h,8,['#ffd9b0','#ffc58a','#ffe7cc'][i]);if(hk>0)poly([[x-62,1130-h],[x+62,1130-h],[x,1130-h-66*hk]],'#d96c1a')}walker(620+((t*70)%380),1170,t,'#f3efe6',.85);fence(590,1235,440,k);star(990,500,t>=tT?.8:0,t);if(t<tT)txt('GUARD THE SPACE',810,300,48,{color:'#ffbd80'})}});
  if(t>=tT&&t<tJ){const k=pop(t,at('d7','share')-.1,.4);G(()=>{rr(-440,-170,880,340,40,'rgba(18,18,30,.95)','#ffd23f',8);star(-330,0,.9,t);txt('"as much opportunity\nas possible"',75,-28,58,{font:'Grotesk',color:'#ffd23f'});txt('Shapiro, on common ground',70,108,36,{font:'InterM',color:'#cfcfe0'})},{x:W/2,y:760,s:k})}
  if(t>=tJ&&t<tE){const a=at('d8','help')-.1,b=at('d8','overreach')-.1;G(()=>{rr(-190,-62,380,124,20,'#f3efe6');txt('ONE POLICY',0,4,56,{font:'Grotesk',color:'#15151f'})},{x:W/2,y:360,s:pop(t,at('d8','one')-.1,.3)});stamp('HELP',270,760,110,t,a,'#4dffa6',-.08,'Grotesk');stamp('OVERREACH',810,760,76,t,b,'#ff5a67',.07,'Grotesk')}
  if(t>=tE){G(()=>{rr(-200,-70,400,140,24,A);txt('LADDER',0,4,72,{font:'Grotesk'})},{x:270,y:760,s:pop(t,at('d9','Ladder')-.1,.3)});G(()=>{rr(-200,-70,400,140,24,B);txt('FENCE',0,4,72,{font:'Grotesk',color:'#15151f'})},{x:810,y:760,s:pop(t,at('d9','fence')-.1,.3)})}
 }
 flash(t,tS,.18,'255,154,61',.35);captions(t,{size:78,y:1430,hi:'#ffd23f'});tag('Fan review, not affiliated · ladder and fence are our pictures',{y:1630})});
