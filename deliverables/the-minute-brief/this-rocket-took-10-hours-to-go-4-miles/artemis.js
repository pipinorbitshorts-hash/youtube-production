import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,txt,stamp,flash,expose,rng} from './lib.js';import {briefBar,head,RED,BLU,GRN,AMB} from './frames.js';
const R=rng(5),st=[...Array(70)].map(()=>[R()*W,R()*800,R()*2+.6]);
function rocket(x,y,s,full,ghost=0,t=0){G(()=>{ // y = base
 rr(-62,-620,124,600,20,'#d9762b');for(let i=0;i<5;i++)line([[-62,-520+i*110],[62,-520+i*110]],'rgba(120,55,10,.35)',4);
 [-1,1].forEach(k=>{rr(k*96-28,-560,56,540,10,'#f2f4f8');poly([[k*96-28,-556],[k*96+28,-556],[k*96,-640]],'#f2f4f8');rr(k*96-28,-440,56,14,0,'#30384a');rr(k*96-28,-180,56,14,0,'#30384a')});
 for(const k of[-34,0,34])poly([[k-10,-24],[k+10,-24],[k+18,14],[k-18,14]],'#8a94a6');
 if(ghost){c.save();c.setLineDash([16,12]);c.lineDashOffset=-t*30;c.strokeStyle=RED;c.lineWidth=7;c.globalAlpha=ghost;c.strokeRect(-46,-770,92,142);c.beginPath();c.moveTo(-46,-772);c.lineTo(-20,-880);c.lineTo(20,-880);c.lineTo(46,-772);c.stroke();c.beginPath();c.moveTo(0,-880);c.lineTo(0,-960);c.stroke();c.restore()}},{x,y,s})}
function crawler(x,y,s,t){G(()=>{rr(-330,-70,660,56,10,'#7d889b');rr(-360,-116,720,50,8,'#aab4c4');[-250,-110,110,250].forEach(q=>{rr(q-62,-20,124,64,30,'#3b4457');for(let i=0;i<3;i++)G(()=>{circ(0,0,17,'#8a94a6');line([[-12,0],[12,0]],'#3b4457',5)},{x:q-36+i*36,y:12,r:t*1.6})});rr(-300,-560,44,450,4,'#c43d2e');for(let i=0;i<6;i++)line([[-300,-540+i*72],[-256,-470+i*72]],'#8e2519',7)},{x,y,s})}
function walker(x,y,t){const w=Math.sin(t*9);G(()=>{line([[0,-60],[-22*w,0]],'#fff',14);line([[0,-60],[22*w,0]],'#fff',14);line([[0,-110],[0,-60]],AMB,24);line([[0,-104],[22*w,-68]],'#fff',10);circ(0,-138,22,'#fff')},{x,y})}
expose(t=>{const g=c.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#0c1838');g.addColorStop(.7,'#36507f');g.addColorStop(1,'#f0a062');c.fillStyle=g;c.fillRect(0,0,W,H);st.forEach(([x,y,r])=>circ(x,y,r,'rgba(255,255,255,.7)'));
 const gy=1180;c.fillStyle='#24364a';c.fillRect(0,gy,W,H);c.fillStyle='#8d8574';c.fillRect(0,gy+24,W,54);const roll=t<L.a4.t0;const off=t*(roll?26:0);for(let i=-1;i<12;i++)rr(((i*110-off*1)%1210+1210)%1210-60,gy+48,50,6,3,'#6d6657');
 for(let i=0;i<7;i++)G(()=>{poly([[-60,0],[60,0],[0,-70]],'#1c2c3e')},{x:((i*190-off*.5)%1330+1330)%1330-90,y:gy});
 if(t<L.a4.t0){const s=.88;crawler(560+Math.sin(t*5)*1.5,gy+20,s,t);rocket(560+Math.sin(t*5)*2.5,gy-90,s,0);
  if(t<L.a2.t0){head('10 HOURS. 4 MILES.',AMB)}else if(t<L.a3.t0){head('ARTEMIS III, DEC 28')}else{head(t<at('a3','walk')-.1?'TOP SPEED: 0.82 MPH':'YOU: ABOUT 3× FASTER',t<at('a3','walk')-.1?'#fff':GRN);if(t>at('a3','You')-.1){const k=(t-at('a3','You')+.1);walker(-60+k*520,gy+70,t)}}
  // odometer
  if(t<L.a2.t0){const k=outq(clamp(t/2.2));rr(140,1000,360,130,20,'rgba(6,14,32,.9)',AMB,5);txt((4*k).toFixed(1)+' mi',320,1068,84,{font:'Barlow'});rr(580,1000,360,130,20,'rgba(6,14,32,.9)',AMB,5);txt((10*k).toFixed(0)+' hr',760,1068,84,{font:'Barlow'})}}
 else if(t<L.a5.t0){rr(260,gy-20,560,40,6,'#8a94a6');rocket(540,gy-30,.78,0,p(t,at('a4','upper')-.1,.4),t);head(t<at('a4','launch')-.4?'SOMETHING IS MISSING':'NOT A LAUNCH',t<at('a4','launch')-.4?'#fff':RED);if(t>at('a4','upper')-.1)txt('no upper stage',800,520,50,{font:'Barlow',color:RED,stroke:'#0c1838'});if(t>at('a4','capsule')-.2)txt('no crew capsule',800,440,50,{font:'Barlow',color:RED,stroke:'#0c1838'})}
 else{ // connection close-up
  rr(60,420,330,760,20,'#d9762b');for(let i=0;i<4;i++)line([[60,560+i*180],[390,560+i*180]],'rgba(120,55,10,.4)',6);rr(840,420,180,760,16,'#7d889b');txt('TOWER',930,1110,54,{font:'Barlow',color:'#1c2636'});
  const nw=t>=at('a6','redesigned')-.1,k=nw?p(t,at('a6','redesigned')-.1,.6):0;const y=760;const pipe=nw?GRN:'#c9d2df';rr(390,y-44,150,88,10,'#aab4c4');rr(lerp(640,540,nw?k:1),y-60,130,120,18,pipe,'#30384a',7);line([[670,y],[850,y]],'#c9d2df',64);const f=(t*160)%60;line([[690,y],[850,y]],BLU,26,[34,26],f);if(!nw||t>at('a6','fill')-.1){line([[400,y],[660,y]],BLU,22,[34,26],f)}
  if(!nw)for(let i=0;i<26;i++){const q=((t*1.1+i*.077)%1),a=-1.57+(i%7-3)*.28;circ(545+Math.cos(a)*q*260,y-60+Math.sin(a)*q*260,10+q*34,`rgba(225,240,255,${.55*(1-q)})`)}
  const lv=p(t,at('a6','fill')-.1,2.2);if(lv>0){c.save();c.beginPath();c.roundRect(60,420,330,760,20);c.clip();c.fillStyle='rgba(77,184,255,.55)';c.beginPath();c.moveTo(60,1180);for(let x=60;x<=390;x+=15)c.lineTo(x,1180-lv*640+Math.sin(x*.04+t*4)*10);c.lineTo(390,1180);c.fill();c.restore()}
  txt('ROCKET',225,1110,60,{font:'Barlow',color:'#fff',stroke:'#5a2806'});
  if(t<L.a6.t0){head('A LEAK TEST',AMB);['ARTEMIS I','ARTEMIS II'].forEach((s,i)=>{const a=i?at('a5','again')-.1:at('a5','leaked')-.1;stamp(s+' LEAKED',W/2+(i?60:-20),480+i*120,58,t,a,RED,i?.03:-.04,'Barlow')})}
  else if(t<L.a7.t0){head('REDESIGNED CONNECTION',GRN)}
  else if(t<L.a8.t0){head('RESULT: NOT YET KNOWN',AMB);txt('?',W/2+10,560,240*pop(t,L.a7.t0+.2),{font:'Barlow',color:AMB,stroke:'#0c1838'})}
  else{head('DOES IT LEAK?',AMB);const a=(t-L.a8.t0);G(()=>{circ(0,0,120,'rgba(6,14,32,.9)',AMB,10);line([[0,0],[80*Math.cos(-2+a*1.1+Math.sin(t*12)*.12),80*Math.sin(-2+a*1.1)]],RED,12);circ(0,0,14,'#fff')},{x:545,y:520})}}
 briefBar(t,'Source: NASA · Illustration, not to scale')});
