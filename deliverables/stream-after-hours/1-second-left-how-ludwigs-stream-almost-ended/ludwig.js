import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,txt,bg,vig,flash,stamp,captions,tag,expose,rng,PI} from './lib.js';
const tD=at('s4','clock'),t0=L.s5.t1+3.45,tS=at('s6','landed'); // t0: shows 1s
const f=s=>{s=Math.max(0,Math.ceil(s-1e-6));const h=s/3600|0,m=(s%3600)/60|0;return[h,m,s%60].map(x=>String(x).padStart(2,'0')).join(':')};
function secs(t){if(t<L.s2.t0)return t<.9?lerp(4,1,clamp(t/.75)):1;if(t<tD)return lerp(3*3600+1800,60*22,clamp((t-L.s2.t0)/(tD-L.s2.t0)))+20*Math.sin(t*3);if(t<tD+1)return lerp(300,19,io(clamp((t-tD)/1)));if(t<t0)return lerp(19,1,(t-tD-1)/(t0-tD-1));if(t<tS)return 1;return lerp(1,205,outq(clamp((t-tS)/.9)))}
const msgs=[['mod_1','uh'],['viewer','is it going to end??'],['mod_2','18 seconds'],['viewer','WHERE IS HE'],['mod_1','oh no'],['viewer','someone sub'],['mod_2','TEN'],['viewer','noooo'],['mod_1','five'],['viewer','it is over'],['mod_2','...']];
const R=rng(3),conf=[...Array(90)].map(()=>[R()*2-1,R(),R(),R()]);
expose(t=>{const S=secs(t),dz=(t<L.s2.t0||(t>=tD&&t<tS)),red=dz?1:0,ps=dz?.5+.5*Math.sin(t*9):0;bg('#150f2e','#080512');
 for(let i=0;i<40;i++){const x=(i*197)%W,y=(i*331+t*18)%H;circ(x,y,2+i%3,'rgba(150,120,255,.25)')}
 if(red){const g=c.createRadialGradient(W/2,480,100,W/2,480,1100);g.addColorStop(0,`rgba(255,40,70,${.18+.2*ps})`);g.addColorStop(1,'rgba(255,40,70,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 const tl=t>=L.s7.t0;
 const sc=t<L.s2.t0?lerp(1.25,1,outq(clamp(t/.5))):t>=t0-.05&&t<tS?1.05+.015*Math.sin(t*40):1;
 // clock
 if(!tl)G(()=>{rr(-490,-150,980,300,44,'#0b0918',S<20?'#ff3b57':'#8f6bff',10);txt(f(S),0,10,142,{font:'Orbitron',color:S<20?'#ff4d66':'#fff'});if(t<tS)txt('TIME LEFT IN STREAM',0,-196,44,{font:'InterB',color:'#b9a9ff'})},{x:W/2,y:520,s:sc});
 // room
 if(!tl&&(t<L.s5.t0||t>=tS)){G(()=>{rr(110,760,860,500,40,'#1d1640','#3a2c78',6);rr(160,800,330,200,16,'#0a0716');rr(170,810,310,180,12,`hsl(${260+20*Math.sin(t*2)},60%,${38+6*Math.sin(t*7)}%)`);rr(110,1130,860,40,8,'#4a3a8a');rr(310,1000,30,130,4,'#0a0716');
   const away=t>=at('s4',"wasn't")-.2||t<L.s2.t0;const gx=away&&t>=L.s2.t0?p(t,at('s4',"wasn't")-.2,.5)*420:0;const pres=t<L.s2.t0?0:1;
   rr(620,890,190,250,50,'#322660');rr(700,1130,30,90,6,'#322660');
   if(pres&&t<tS)G(()=>{c.beginPath();c.rect(110,760,860,372);c.clip();rr(620+gx,960,190,220,80,'#8f6bff');circ(715+gx,900+Math.sin(t*3)*5,72,'#f0c8a0');rr(640+gx,828,150,50,25,'#4a2f1d')});
   if(t>=at('s4','room')-.1||t>=tS)stamp(t>=tS?'STILL LIVE':'EMPTY CHAIR',715,900,58,t,t>=tS?tS+.3:at('s4','room')-.1,t>=tS?'#4dffa6':'#ff4d66',-.1)
   if(t<L.s2.t0){stamp('1 SECOND',560,1000,150,t,.75,'#ff4d66',-.08)}
   if(t>=at('s2','sub')-.2&&t<L.s3.t0+.2){for(let i=0;i<4;i++){const a=(t-at('s2','sub')+i*.42);if(a>0&&a<1.3)txt('+ TIME',330+i*140,1050-a*380,64,{font:'InterB',color:'#4dffa6',a:1.3-a})}}
  })}
 if(t>=L.s3.t0&&t<tD){G(()=>{rr(190,1010,700,130,30,'#8f6bff');txt('DAY 28',W/2,1078,92,{font:'Orbitron'})},{s:1,a:p(t,L.s3.t0,.3)})}
 // mod chat while it drops
 if(t>=L.s5.t0&&t<tS){rr(110,760,860,500,36,'#120d28','#3a2c78',6);c.save();c.beginPath();c.rect(110,770,860,480);c.clip();const n=(t-L.s5.t0)/(t0-L.s5.t0)*msgs.length;for(let i=0;i<Math.min(n,msgs.length);i++){const y=1210-(Math.min(n,msgs.length)-1-i)*84;circ(170,y,26,msgs[i][0][0]==='m'?'#4dffa6':'#8f6bff');txt(msgs[i][0],212,y,38,{align:'left',color:msgs[i][0][0]==='m'?'#4dffa6':'#b9a9ff',font:'InterB'});txt(msgs[i][1],400,y,44,{align:'left',font:'InterM'})}c.restore();rr(590,775,360,46,23,'rgba(0,0,0,.7)');txt('Dramatized chat',770,799,30,{font:'InterM',color:'#cfc6ff'})}
 if(t>=tS&&!tl){conf.forEach(([a,b,d,e],i)=>{const k=(t-tS)*(.7+b);if(k<2.4)G(()=>{rr(-12,-8,24,16,3,['#4dffa6','#8f6bff','#ffd23f','#ff6b9a'][i%4])},{x:W/2+a*620*Math.min(1,k),y:560-420*k*(1-k*.8)*(.5+d)+260*k*k,r:t*5+e*6})});txt('+10 SUBS',W/2,255,110,{font:'Orbitron',color:'#4dffa6',a:p(t,tS,.2)})}
 // timeline
 if(tl){const X0=130,X1=950,Y=700,d=x=>lerp(X0,X1,x/30);txt('31 DAYS LIVE',W/2,270,100,{font:'Orbitron'});const cut=t>=L.s8.t0&&t<L.s9.t0;const k=p(t,L.s7.t0,.9);line([[X0,Y],[X1,Y]],'#3a2c78',28);line([[X0,Y],[lerp(X0,cut?d(27):X1,k),Y]],cut?'#ff4d66':'#8f6bff',28);
  const pt=(x,l,s,col,up,a)=>{const e=pop(t,a,.3);if(e>0)G(()=>{circ(0,0,30,col,'#080512',8);txt(l,0,up?-110:110,46,{font:'InterB'});txt(s,0,up?-58:160,40,{font:'InterM',color:col})},{x:d(x),y:Y,s:e})};
  pt(0,'MAR 14','start','#b9a9ff',0,L.s7.t0+.1);pt(27,'APR 10','1 second','#ff4d66',1,L.s7.t0+.4);if(!cut)pt(30,'APR 13','record','#4dffa6',0,at('s7','Three'));
  if(t>=at('s7','Ninjas')-.1&&!cut){const a=pop(t,at('s7','Ninjas')-.1,.35);G(()=>{rr(-430,-150,860,300,40,'#0b0918','#ffd23f',8);txt('RECORD TO BEAT',0,-86,46,{color:'#ffd23f'});txt(Math.round(269154*outq(clamp((t-at('s7','Ninjas'))/2.6))).toLocaleString('en-US'),0,16,130,{font:'Orbitron'});txt('Twitch subscribers (Ninja, 2018)',0,108,38,{font:'InterM',color:'#cfc6ff'})},{x:W/2,y:1070,s:a})}
  if(cut){stamp('SHOW OVER\n3 DAYS SHORT',W/2,1070,120,t,at('s8','ends')-.1,'#ff4d66',-.07)}
  if(t>=L.s9.t0)stamp('SAVED AT 00:00:01',W/2,460,78,t,at('s9','Saved'),'#4dffa6',-.04,'Orbitron')}
 flash(t,tS,.35,'77,255,166',.7);vig(.5);captions(t,{size:82,y:1430,hi:dz?'#ff6b80':'#4dffa6'});tag('Fan recap, not affiliated · sources in description',{y:1630})});
