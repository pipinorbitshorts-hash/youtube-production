import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,txt,stamp,flash,expose,rng,PI} from './lib.js';import {briefBar,head,RED,BLU,GRN,AMB} from './frames.js';
const R=rng(6),st=[...Array(160)].map(()=>[R()*W,R()*H,R()*2.4+.5,R()*6]),pt=[...Array(170)].map(()=>[R(),R(),R(),R()]);
const SX=250,SY=760;
function star(t,r){const g=c.createRadialGradient(SX,SY,r*.3,SX,SY,r*2.4);g.addColorStop(0,'rgba(255,190,80,.85)');g.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=g;c.fillRect(-300,0,W+300,1400);const k=c.createRadialGradient(SX-r*.3,SY-r*.3,r*.1,SX,SY,r);k.addColorStop(0,'#fff6d0');k.addColorStop(.6,'#ffc23e');k.addColorStop(1,'#f47a1c');circ(SX,SY,r,k);for(let i=0;i<14;i++){const a=i*PI/7+t*.15,q=r+16+10*Math.sin(t*3+i*2);line([[SX+Math.cos(a)*r,SY+Math.sin(a)*r],[SX+Math.cos(a)*q,SY+Math.sin(a)*q]],'rgba(255,190,80,.7)',12)}}
function planet(x,y,r,t){const g=c.createRadialGradient(x-r*.6,y-r*.2,r*.1,x,y,r*1.1);g.addColorStop(0,'#c9f3ff');g.addColorStop(.5,'#4a9bd8');g.addColorStop(1,'#173d70');circ(x,y,r,g);c.save();c.beginPath();c.arc(x,y,r,0,2*PI);c.clip();for(let i=0;i<4;i++){c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.ellipse(x+Math.sin(t+i)*8,y-r*.6+i*r*.4,r*1.1,r*.09,.1,0,2*PI);c.fill()}c.restore()}
expose(t=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#080616');g.addColorStop(1,'#161036');c.fillStyle=g;c.fillRect(0,0,W,H);st.forEach(([x,y,r,o])=>circ(x,y,r,`rgba(255,255,255,${.5+.4*Math.sin(t*2+o)})`));
 const ok=t>=L.h2.t0&&t<L.h3.t0?p(t,L.h2.t0,.5)*(1-p(t,L.h3.t0-.6,.5)):0;c.save();c.translate(ok*230,0);const tw=L.h4.t0,orb=t>=L.h2.t0+2.6&&t<L.h3.t0-.1;let px=820,py=760,pr=105;
 if(t>=L.h2.t0&&t<L.h3.t0){const a=(t-L.h2.t0)*1.5;const k=p(t,L.h2.t0,.5)*(1-p(t,L.h3.t0-.6,.5));px=lerp(820,SX+Math.cos(a)*400,k);py=lerp(760,SY+Math.sin(a)*170,k);pr=lerp(105,78+Math.sin(a)*20,k);c.save();c.globalAlpha=k*.6;c.setLineDash([14,14]);c.beginPath();c.ellipse(SX,SY,400,170,0,0,2*PI);c.strokeStyle='#8fb8ff';c.lineWidth=5;c.stroke();c.restore()}
 if(t>=L.h6.t0){const k=p(t,L.h6.t0,4);pr=lerp(105,84,k)}
 const behind=py<SY-20&&t<L.h3.t0;if(behind)planet(px,py,pr,t);star(t,150);
 const inn=t<L.h2.t0||t>=tw,out=t>=L.h3.t0&&t<tw;
 // magnetic field lines
 if(t>=L.h5.t0-.1){const k=p(t,at('h5','magnetic')-.2,.8);for(let i=0;i<4;i++)for(const s of[-1,1]){c.save();c.globalAlpha=k*(.75-.12*i);c.beginPath();c.ellipse(SX+60+i*62,SY,120+i*88,(210+i*46),0,s<0?PI:0,s<0?2*PI:PI);c.setLineDash([22,14]);c.lineDashOffset=t*60*s;c.strokeStyle='#b48cff';c.lineWidth=6;c.stroke();c.restore()}}
 // gas
 if(inn||out)pt.forEach(([a,b,d,e],i)=>{const q=((t*(.35+.35*d)+a)%1);let x,y;if(out){x=px+pr*.6+q*420;y=py+(b-.5)*pr*2*(1+q*1.1)}else{const s=b<.5?-1:1,m=t>=at('h5','grabs')-.1?1:.25;const u=io(q);x=lerp(px-pr*.5,SX+60,u);y=py+(b-.5)*pr*1.5*(1-u)+s*Math.sin(u*PI*.62)*lerp(40,205,m)*(.75+.5*e)}
  circ(x,y,5+9*d*(1-q*.4),`rgba(${out?'150,220,255':'140,230,255'},${.75*(1-Math.abs(q-.5)*1.3)+.12})`)});
 if(!behind)planet(px,py,pr,t);
 if(out)for(let i=0;i<5;i++){const x=SX+190+((t*230+i*130)%520);txt('›',x,560+i*95,90,{font:'Barlow',color:'rgba(255,194,71,.65)'})}
 c.restore();if(t<L.h2.t0){head('A STAR IS STEALING AIR',AMB);if(t>at('h1','wrong')-.1)stamp('WRONG WAY',620,1080,100,t,at('h1','wrong')-.1,RED,-.07,'Barlow')}
 else if(t<L.h3.t0)head(t<at('h2','Its')-.1?'140 LIGHT-YEARS AWAY':'1 YEAR = 8 DAYS');
 else if(t<tw)head('EXPECTED: BLOWN OUTWARD','#9fdcff');
 else if(t<L.h5.t0){head('HUBBLE SAW: PULLED IN',RED);const a=at('h4','60')-.1;if(t>a){const v=Math.round(lerp(60,250,io(clamp((t-a)/1.6))));rr(230,1030,620,130,22,'rgba(6,14,32,.92)',RED,6);txt(v+' miles / second',540,1098,70,{font:'Barlow'})}}
 else if(t<L.h6.t0){head('BEST FIT: MAGNETIC FUNNEL','#c9adff');if(t>at('h5','poles')-.2){[-1,1].forEach(s=>{circ(SX,SY+s*150,26+6*Math.sin(t*10),'#c9adff')})}}
 else if(t<L.h7.t0){head('4+ EARTHS PER BILLION YEARS',AMB);const n=t-at('h6','four')+.1;for(let i=0;i<4;i++){const k=pop(n,i*.16);if(k>0)G(()=>{circ(0,0,56,'#3d8fdc');poly([[-30,-20],[4,-34],[14,-4],[-10,14]],'#63c37b');poly([[8,16],[34,6],[24,36]],'#63c37b')},{x:300+i*160,y:1120,s:k})}}
 else if(t<L.h8.t0){head('STILL OPEN',AMB);[['Will all its air go?',at('h7','whether')],['How common is this?',at('h7','how')]].forEach(([s,a],i)=>{const k=pop(t,a-.1);if(k>0)G(()=>{rr(-340,-52,680,104,22,'rgba(6,14,32,.92)',AMB,5);txt('?  '+s,0,4,62,{font:'Barlow'})},{x:560,y:1040+i*125,s:k})})}
 else head('NOT BLOWN AWAY. PULLED IN.',RED);
 briefBar(t,'Source: NASA / Nature Astronomy · Illustration')});
