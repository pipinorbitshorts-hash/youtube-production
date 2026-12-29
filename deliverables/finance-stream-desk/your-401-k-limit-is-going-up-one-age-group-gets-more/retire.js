import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,txt,stamp,flash,expose,PI} from './lib.js';import {deskBg,deskBar,dhead,coin,ink,paper,G1,R1,Y1} from './frames.js';
const f=n=>'$'+Math.round(n).toLocaleString('en-US');
const JX=600,JB=1230,U=700/37250;
const seg=(t)=>{let base=24500,cu=0;if(t<L.r2.t0){base=25500;cu=t<1?0:11750*p(t,1,1)}else{base=lerp(24500,25500,p(t,at('r2','to')-.1,1.2));cu=0;if(t>=at('r3','add')-.1)cu=8500*p(t,at('r3','add')-.1,.8);if(t>=at('r4','jumps')-.1)cu=lerp(8500,11750,p(t,at('r4','jumps')-.1,.8));if(t>=at('r5','disappears')-.2)cu=lerp(11750,8500,p(t,at('r5','disappears')-.2,.5));if(t>=L.r7.t0)cu=11750}return[base,cu]};
const age=t=>t<L.r2.t0?(t<1?59:60):t<L.r3.t0?35:t<L.r4.t0?50:t<L.r5.t0?60+Math.min(3,Math.max(0,Math.floor((t-at('r4','60'))/.35))):t<L.r6.t0?64:t<L.r7.t0?64:60+(Math.floor((t-L.r7.t0)/.3)%4);
expose(t=>{deskBg(t);const[b,cu]=seg(t),ira=t>=L.r6.t0&&t<L.r7.t0;
 if(!ira){// jar
  const hb=b*U,hc=cu*U;c.save();c.beginPath();c.roundRect(JX-230,JB-760,460,760,[60,60,70,70]);c.clip();c.fillStyle='rgba(120,190,200,.18)';c.fillRect(JX-230,JB-760,460,760);c.fillStyle=G1;c.fillRect(JX-230,JB-hb,460,hb);c.fillStyle=Y1;c.beginPath();c.moveTo(JX-230,JB-hb);for(let x=0;x<=460;x+=20)c.lineTo(JX-230+x,JB-hb-hc+Math.sin(x*.03+t*4)*6*(hc>2));c.lineTo(JX+230,JB-hb);c.fill();
  for(let i=0;i<22;i++){const y=JB-24-Math.floor(i/6)*58;if(JB-hb<y-20)coin(JX-180+(i%6)*72,y,28)}c.restore();
  c.beginPath();c.roundRect(JX-230,JB-760,460,760,[60,60,70,70]);c.strokeStyle=ink;c.lineWidth=12;c.stroke();rr(JX-250,JB-800,500,56,16,ink);
  txt('BASIC',JX,JB-hb+110,54,{font:'Archivo',color:'#fff'});if(hc>60)txt('CATCH-UP',JX,JB-hb-hc/2,50,{font:'Archivo',color:ink});
  for(let i=0;i<4;i++){const q=(t*1.6+i*.25)%1;const pouring=(t>=at('r3','add')-.2&&t<at('r3','add')+1)||(t>=at('r4','jumps')-.2&&t<at('r4','jumps')+1)||(t>=at('r2','to')-.1&&t<at('r2','to')+1.2)||(t>.9&&t<2.1);if(pouring)coin(JX+Math.sin(i*3)*70,lerp(360,JB-hb-hc,q*q),34)}
  // age candle card
  G(()=>{rr(-150,-190,300,380,30,'#fff',ink,8);txt('AGE',0,-120,60,{font:'Archivo',color:R1});txt(''+age(t),0,20,170,{font:'Archivo',color:ink});for(let i=0;i<3;i++){rr(-70+i*60,116,20,44,4,[R1,G1,Y1][i]);circ(-60+i*60,104+Math.sin(t*12+i)*3,9,'#ff9a2b')}},{x:200,y:640,r:Math.sin(t*3)*.02});
  if(t>=L.r2.t0){const lab=(y,s,col)=>{rr(40,y-46,300,92,18,col);txt(s,190,y+4,56,{font:'Archivo',color:col===Y1?ink:'#fff'})};lab(1010,f(b),G1);if(cu>100)lab(900,'+'+f(cu),Y1);lab(1140,f(b+cu),ink);txt('TOTAL',190,1205,34,{font:'Archivo',color:ink})}
  dhead(t<L.r2.t0?'ONE BIRTHDAY = MORE ROOM':t<L.r3.t0?'BASIC LIMIT: UP $1,000':t<L.r4.t0?'50 AND OVER':t<L.r5.t0?'60 TO 63: THE ODD ONE':t<L.r7.t0?'AT 64, IT SHRINKS':'FOUR BIRTHDAYS, BIGGER JAR',t>=L.r5.t0&&t<L.r7.t0?R1:ink);
  if(t>=at('r5','disappears')-.1&&t<L.r6.t0)stamp('-$3,250',JX,560,100,t,at('r5','disappears'),'#ff8a7a',-.08,'Archivo')}
 else{dhead('IRA LIMIT: NO CHANGE');[['2026',300],['2027',780]].forEach(([y,x],i)=>{const k=pop(t,L.r6.t0+i*.25);G(()=>{rr(-170,-280,340,560,50,'rgba(120,190,200,.2)',ink,10);rr(-164,-60,328,334,[0,0,44,44],G1);txt('$7,500',0,110,78,{font:'Archivo',color:'#fff'});txt(y,0,-160,90,{font:'Archivo',color:ink})},{x,y:800,s:Math.max(0,k)})});txt('=',540,800,150*pop(t,at('r6','stays')),{font:'Archivo',color:R1})}
 deskBar(t,'Source: IRS, Nov 2026 · Information, not advice')});
