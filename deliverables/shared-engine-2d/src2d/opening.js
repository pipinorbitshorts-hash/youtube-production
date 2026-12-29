import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,txt,flash,stamp,captions,tag,expose,rng,PI} from './lib.js';
const tJ=at('w4','stranger'),tP=at('w4','There'),tC=L.w5.t0,tY=L.w6.t0,tA=at('w7','attacks'),tW=L.w8.t0;
const R=rng(4),stones=[...Array(26)].map((_,i)=>({x:R()*1500-200,z:R(),k:Math.floor(R()*3),r:(R()-.5)*.16})).sort((a,b)=>a.z-b.z);
const grain=[...Array(5)].map((_,k)=>{const g=document.createElement('canvas');g.width=270;g.height=480;const x=g.getContext('2d'),d=x.createImageData(270,480),r=rng(90+k);for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26}x.putImageData(d,0,0);return g});
function man(x,y,s,t,lurch=1,reach=0){const w=Math.sin(t*3.2)*lurch;G(()=>{c.fillStyle='#0d0d0d';c.strokeStyle='#0d0d0d';c.lineCap='round';c.lineJoin='round';
 line([[-8,-80],[-16-w*14,-38],[-20-w*20,0]],'#0d0d0d',22);line([[8,-80],[18+w*12,-40],[16+w*20,0]],'#0d0d0d',22);
 poly([[-30,-168],[28,-172],[24,-74],[-24,-72]],'#0d0d0d');
 line([[-26,-160],[lerp(-44,-60,reach),lerp(-118,-170,reach)],[lerp(-40,-110,reach),lerp(-76,-190,reach)]],'#0d0d0d',17);line([[24,-162],[lerp(46,-20,reach),lerp(-120,-150,reach)],[lerp(52+w*6,-100,reach),lerp(-80,-152,reach)]],'#0d0d0d',17);
 G(()=>{c.beginPath();c.ellipse(0,0,20,25,0,0,2*PI);c.fill()},{x:w*5-4,y:-196,r:.22+w*.06})},{x,y,s,r:w*.05})}
function person(x,y,s,o){G(()=>{const f=o.f||'#161616';c.fillStyle=f;c.beginPath();c.moveTo(-95,0);c.bezierCurveTo(-95,-150,-70,-190,0,-195);c.bezierCurveTo(70,-190,95,-150,95,0);c.fill();rr(-22,-235,44,60,16,f);c.beginPath();c.ellipse(0,-280,56,68,0,0,2*PI);c.fill();
 if(o.hair){c.beginPath();c.ellipse(-4,-296,70,72,0,0,2*PI);c.fill();rr(-74,-300,40,110,20,f);rr(30,-300,44,110,20,f);rr(-70,-235,140,70,30,f)}else{c.beginPath();c.ellipse(4,-320,60,40,0,0,2*PI);c.fill();line([[-30,-262],[30,-262]],'#6f6f6f',5);circ(-20,-272,14,null,'#6f6f6f',5);circ(20,-272,14,null,'#6f6f6f',5)}
 if(o.point>0)line([[70,-150],[70+150*o.point,-185-20*o.point]],f,34)},{x,y,s,r:o.r||0})}
function stone(s,cam,y0){const d=.35+s.z*.9,x=540+(s.x-540-cam*60*d),y=y0+s.z*430,h=60+s.z*150,g=Math.round(lerp(120,52,s.z));G(()=>{const f=`rgb(${g},${g},${g})`;if(s.k===0){rr(-h*.34,-h,h*.68,h,[h*.34,h*.34,0,0],f)}else if(s.k===1){rr(-h*.09,-h*1.1,h*.18,h*1.1,3,f);rr(-h*.35,-h*.85,h*.7,h*.17,3,f)}else rr(-h*.38,-h*.72,h*.76,h*.72,6,f);poly([[-h*.4,0],[h*.4,0],[h*1.3,20],[h*.3,18]],'rgba(0,0,0,.22)')},{x,y,r:s.r})}
expose(t=>{const cam=t*.12;let z=1,fx=640,fy=880;
 if(t<L.w2.t0){z=lerp(1.0,1.9,io(clamp((t-.6)/2.6)));}
 const jit=[Math.sin(t*47)*1.2,Math.cos(t*39)*1.2];
 G(()=>{c.translate(fx+jit[0],fy+jit[1]);c.scale(z,z);c.translate(-fx,-fy);
  const g=c.createLinearGradient(0,0,0,900);g.addColorStop(0,'#6d6d6d');g.addColorStop(1,'#dcdcdc');c.fillStyle=g;c.fillRect(-200,-200,1500,1200);
  for(let i=0;i<7;i++){c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.ellipse((i*260+t*9)%1700-250,170+(i%3)*120,240,46,0,0,2*PI);c.fill()}
  // tree line + bare tree
  c.fillStyle='#8f8f8f';c.beginPath();c.moveTo(-200,900);for(let x=-200;x<1300;x+=30)c.lineTo(x,810+Math.sin(x*.02)*22+Math.sin(x*.11)*12);c.lineTo(1300,900);c.fill();
  c.fillStyle='#a9a9a9';c.fillRect(-200,872,1500,1100);const gg=c.createLinearGradient(0,872,0,1500);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=gg;c.fillRect(-200,872,1500,1100);
  const br=(x,y,a,l,w)=>{if(w<2)return;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;line([[x,y],[X,Y]],'#2b2b2b',w);br(X,Y,a-.42,l*.74,w*.66);br(X,Y,a+.36,l*.76,w*.66)};br(150,960,-1.5,170,34);
  // where the man is
  const far=clamp(t/tA),y=lerp(885,1010,Math.pow(far,1.6)),s=lerp(.42,1.05,Math.pow(far,1.6)),x=lerp(640,600,far)+Math.sin(t*.7)*10;
  stones.filter(q=>865+q.z*430<y).forEach(q=>stone(q,cam,865));if(t<tA)man(x,y,s,t);else if(t>=tW)man(lerp(420,470,(t-tW)/5),885,.42,t);
  stones.filter(q=>865+q.z*430>=y).forEach(q=>stone(q,cam,865));
 });
 const inS=t>=L.w3.t0?p(t,L.w3.t0,.5,outq):0;
 if(inS&&t<tW+.2){const sh=t>=tA?p(t,tA,.35):0;person(lerp(-250,190,inS)-sh*300,1330,1.35,{hair:1,f:'#1c1c1c',r:t>at('w3','nervous')&&t<tJ?Math.sin(t*22)*.012:0});person(lerp(1350,900,inS)+sh*120,1330,1.4,{f:'#121212',point:-p(t,tJ,.4)*(1-p(t,tP+2,.4)),r:-.04*Math.sin(t*2)})}
 // attack: figure fills frame
 if(t>=tA&&t<tW+.1){const k=outq(clamp((t-tA)/.45));man(560,lerp(1050,1640,k),lerp(1.05,6.4,k),t*2.2,1,k);flash(t,tA,.12,'255,255,255',.9)}
 if(t>=tW){const k=p(t,tW,.4)}
 // grade
 const v=c.createRadialGradient(W/2,850,350,W/2,850,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.82)');c.fillStyle=v;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,1330,W,590);c.drawImage(grain[Math.floor(t*12)%5],0,0,W,H);
 if((t*3|0)%7===0){c.fillStyle='rgba(255,255,255,.12)';c.fillRect((t*911|0)%W,0,2,H)}
 // hook circle
 if(t<L.w2.t0){const a=pop(t,at('w1','already')-.1,.4);if(a>0){c.save();c.setLineDash([]);circ(643,820,150*a,null,'#ff2b3d',12);c.restore()}}
 const T=(s,col='#fff')=>txt(s,W/2,200,104,{font:'Typewriter',color:col,stroke:'#000',lw:22});
 if(t<L.w2.t0)T('FIND THE MONSTER');else if(t<L.w3.t0){T('NIGHT OF THE\nLIVING DEAD');txt('1968',W/2,360,74,{font:'Typewriter',color:'#ff5a67',stroke:'#000',lw:16})}
 const bub=(s,x,y,a,tx)=>{const k=pop(t,a,.25);if(k<=0)return;G(()=>{c.font='58px Typewriter';const w=Math.max(...s.split('\n').map(q=>c.measureText(q).width))+70,h=s.split('\n').length*68+50;poly([[tx-22,h/2-6],[tx+22,h/2-6],[tx+30,h/2+60]],'#f4f1e8');rr(-w/2,-h/2,w,h,24,'#f4f1e8');txt(s,0,4,58,{font:'Typewriter',color:'#111'})},{x,y,s:k})};
 if(t>=at('w3',"They're")&&t<L.w3.t1+.35)bub("They're coming to\nget you, Barbra.",640,560,at('w3',"They're"),180);
 if(t>=tP&&t<L.w4.t1+.4)bub('There comes one\nof them now.',640,560,tP,180);
 if(t>=tC&&t<tY)stamp('THREAT = PUNCHLINE',W/2,300,88,t,at('w5','threat'),'#ff5a67',-.05,'Typewriter');
 if(t>=tY&&t<tA-.1){['YOU SEE HIM','YOU HEAR A JOKE','YOU RELAX'].forEach((s,i)=>{const a=[at('w6','man'),at('w6','joke'),at('w6','relax')][i],k=p(t,a-.1,.25,outq);if(k>0)G(()=>{rr(150,170+i*120,780,96,14,'rgba(0,0,0,.72)');txt((i<2?'✓ ':'✗ ')+s,190,220+i*120,60,{font:'Typewriter',align:'left',color:i<2?'#fff':'#ff5a67'})},{a:k,x:(1-k)*-80})})}
 if(t>=tW){stamp('WORTH A WATCH: YES',W/2,330,84,t,at('w8','Yes')-.05,'#7dffb0',-.05,'Typewriter')}
 captions(t,{font:'Typewriter',size:80,y:1450,hi:'#ff5a67',stroke:'#000'});tag('Original illustration · spoilers for the opening scene',{y:1650})});
