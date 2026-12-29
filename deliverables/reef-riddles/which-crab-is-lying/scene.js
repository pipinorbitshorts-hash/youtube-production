import {THREE,setup,mat,mesh,sph,kf,clamp,lerp,ease,blink,W} from './common.js';import {V,blob,felt} from './animals.js';import {seg,shots,puffs} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles,school,pearl,cup,crab} from './reef.js';
const TT={bub:[4.0,5.9,8.0],guess:10.3,cd:11.9,a:14.6,b:19.0,c:23.0,rev:25.2,look:28.0,end:31.2};
const K=setup({dur:34.5,env:.42,exposure:.92,captions:[{t0:0,t1:3.7,s:'Exactly *one* crab\nis lying',size:104},{t0:10.2,t1:14.3,s:'*Who* has\nthe pearl?',size:104},{t0:14.6,t1:18.7,s:'If *Red* has it…'},{t0:19.0,t1:22.8,s:'If *Yellow* has it…'},{t0:23.0,t1:25.1,s:'If *Blue* has it…'},{t0:25.2,t1:27.8,s:'*BUSTED!*',size:150},{t0:28.0,t1:31.0,s:'Blue was sitting\n*taller* all along'},{t0:31.3,t1:34.6,s:'Did you *catch* it?'}]});
const{scene,cam,sun}=K;sun([-3,9,5],1.6,'#e8fbff',7);scene.add(new THREE.HemisphereLight('#bff2ff','#c9a56a',.45));const w=water(scene,{caust:.42,top:'#7be3d8',mid:'#2aa3b8',bot:'#136a94'});sand(scene).material.color.set('#e6c48e');
fan(scene,[2.0,0,-3.2],'#ff7f6e',1.7);branch(scene,[-2.4,0,-2.4],2.3,'#ff9b3d',9);brain(scene,[2.7,0,-1.6],.7,'#9c7bff');tubes(scene,[-1.1,0,-3.6],'#ff7fb8',1.3);branch(scene,[.6,0,-4.2],1.9,'#5fd0b0',12);brain(scene,[-3.0,0,-.9],.45,'#ffd35a');
const kp=kelp(scene,[[-3.6,0,-4.6,6],[3.6,0,-4.4,5.6],[3.0,0,-5,6.5]]),bb=bubbles(scene,24,[-3,3,-5,-1],8),sc=school(scene,10,'#ff9d3f',9);
const X=[-1.38,0,1.38],C=[crab(scene,'#ff4f45'),crab(scene,'#3d86ff'),crab(scene,'#ffc52e')];const P=pearl(scene,.2);P.gl.scale.setScalar(.65);
// empty clam in front
const clam=new THREE.Group();clam.position.set(0,.1,1.75);scene.add(clam);const lo=cup(clam,'#8fd3c8',.46),hi=cup(clam,'#8fd3c8',.46);lo.rotation.x=Math.PI;lo.scale.y=.5;hi.scale.y=.55;const cu=mesh(new THREE.SphereGeometry(.38,32,12,0,6.3,0,1.57),mat('#ff9db5',{roughness:.5}),[0,-.03,0],clam);cu.rotation.x=Math.PI;cu.scale.y=.35;
const pf=puffs(scene,[{t:25.45,p:[0,.2,.6],n:20,v:1.2,up:1.6,g:2}],'#fff0b0',{r:.05});
const TX=['*Blue*\nhas it!','*Yellow*\nhas it!','*Not*\nme!'],BY=.0;
const claims={a:[0,0,1],b:[0,1,0],c:[1,0,1]};// is each statement true in that case
window.hud=(c,t,text)=>{const show=t<TT.rev;if(show)TT.bub.forEach((b,i)=>{if(t<b)return;const k=ease.back(clamp((t-b)/.25));const p=V(X[i],1.55,.0).project(cam);const x=clamp((p.x+1)*540,175,905),y=(1-p.y)*960-120;c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#fff';c.strokeStyle='#14121f';c.lineWidth=9;c.beginPath();c.roundRect(-158,-92,316,176,46);c.fill();c.stroke();c.beginPath();c.moveTo(-26,80);c.lineTo((540-x)*0+4,132);c.lineTo(34,80);c.fill();c.beginPath();c.moveTo(-26,84);c.lineTo(4,132);c.lineTo(34,84);c.stroke();c.fillRect(-22,70,52,16);
  c.font='66px Lilita';c.textAlign='center';c.textBaseline='middle';const L=TX[i].split('\n');L.forEach((l,j)=>{const hot=l.includes('*');c.fillStyle=hot?['#2f6fe0','#d99a00','#d43a33'][i]:'#14121f';c.fillText(l.replace(/\*/g,''),0,(j-.5)*70-2)});c.restore();
  const cs=t>=TT.c?['c',TT.c]:t>=TT.b?['b',TT.b]:t>=TT.a?['a',TT.a]:null;if(cs&&t<(cs[0]=='a'?18.8:cs[0]=='b'?22.8:27.9)){const st=cs[1]+(cs[0]=='c'?.55:1.0)+i*(cs[0]=='c'?.4:.75);if(t>st){const q=ease.back(clamp((t-st)/.2));const ok=claims[cs[0]][i];text(ok?'TRUE':'LIE',x,y+(ok?0:0)-128,74,ok?'#6dff8f':'#ff6b6b',q,ok?0:-.08)}}});
  if(t>TT.a+2.8&&t<18.8)text('2 liars. *Nope.*',W/2,1500,92,'#fff',ease.back(clamp((t-TT.a-2.8)/.2)));if(t>TT.b+2.8&&t<22.8)text('2 liars *again*',W/2,1500,92,'#fff',ease.back(clamp((t-TT.b-2.8)/.2)));if(t>TT.c+1.7&&t<27.8)text('Just *1* liar!',W/2,1500,100,'#fff',ease.back(clamp((t-TT.c-1.7)/.2)));
  const u=t-TT.cd;if(u>=0&&u<2.4){const n=3-Math.floor(u/.8),f=u%.8/.8;c.save();c.translate(W/2,1560);c.fillStyle='rgba(14,20,50,.55)';c.beginPath();c.arc(0,0,122,0,7);c.fill();c.lineWidth=20;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(0,0,122,0,7);c.stroke();c.strokeStyle='#ffd23f';c.beginPath();c.arc(0,0,122,-Math.PI/2,-Math.PI/2+6.283*(1-u/2.4));c.stroke();c.restore();text(''+n,W/2,1567,150,'#fff',1+.25*(1-ease.out(clamp(f*3))))}
  if(t>28.3&&t<31){const a=(1-V(0,1.45,.2).project(cam).y)*960,b=(1-V(1.38,1.2,.2).project(cam).y)*960;const k=clamp((t-28.3)/.4);c.save();c.lineWidth=9;c.setLineDash([26,18]);c.strokeStyle='#ffd23f';for(const yy of[a,b]){c.beginPath();c.moveTo(540-480*k,yy);c.lineTo(540+480*k,yy);c.stroke()}c.restore()}};
K.expose(t=>{w(t);kp(t);bb(t);sc(t,[-4.5,3.9,-4]);
  const talk=(i)=>t>TT.bub[i]&&t<TT.bub[i]+1.5;const look=i=>t<3.6?[0,-.2]:null;const rev=t>=TT.rev;
  C.forEach((c,i)=>{const o={pos:[X[i],0,i===1?-.05:0],t:t+i*1.7,yaw:-X[i]*.13,open:blink(t,i*.9),claw:[.1,.1],look:[0,0]};
    if(t<3.6){o.look=[-X[i]*.4+0,-.7];o.stalk=1}
    const sp=[0,1,2].find(talk);if(sp!==undefined&&sp!==i)o.look=[Math.sign(X[sp]-X[i])*.9,.1];
    if(sp===i){const u=(t-TT.bub[i])*5;o.mouth=.3+.5*Math.abs(Math.sin(u*2.6));if(i===0)o.claw=[.1,1.1+.15*Math.sin(u*3)];if(i===1)o.claw=[.1,1.1+.15*Math.sin(u*3)];if(i===2)o.claw=[1,1];o.snap=[Math.abs(Math.sin(u*2)),Math.abs(Math.sin(u*2))];o.yaw+=[.3,.35,0][i]}
    if(t>TT.guess&&t<14.5){o.look=[Math.sin(t*1.8+i*2)*.7,0];o.tilt=i===1?0:0}
    const cs=t>TT.a&&t<18.8?0:t>TT.b&&t<22.8?2:t>TT.c&&t<TT.rev?1:-1;if(cs===i){o.up=.0;o.claw=[.7,.7];o.open=1;o.pu=.4;o.look=[0,.2]}else if(cs>=0)o.look=[Math.sign(X[cs]-X[i])*.8,0];
    if(i===1){o.up=.24;if(rev&&(t<28||t>31.1)){const k=seg(t,TT.rev,TT.rev+.35,'back');o.up=lerp(.24,.5,k)*(1-seg(t,31.2,31.6))+.0;o.claw=[1.2*k,1.2*k];o.smile=0;o.open=1;o.look=[Math.sin(t*2.2)*.5,t>28?.3:-.6];if(t>31.2){o.claw=[.2,.2];o.look=[0,-.7];o.tilt=.25}}}
    else if(rev&&t<28){o.look=[Math.sign(-X[i])*.9,0];o.claw=t<28?[1+.15*Math.sin(t*12),1+.15*Math.cos(t*12)]:[.2,.2];o.snap=t<28?[Math.abs(Math.sin(t*10)),Math.abs(Math.cos(t*10))]:[0,0];o.mouth=t<26.6?.6:0}
    if(t>31.2)o.look=[-X[i]*.4,-.6];c.pose(o)});
  // pearl: hidden under Blue (only the top shows as extra height), then rolls out and back to the clam
  const k=seg(t,TT.rev+.1,TT.rev+.8),b=seg(t,31.5,32.2);P.visible=t>TT.rev-.05&&(t<28||t>31.45);P.position.set(lerp(0,.0,k),lerp(.2,.2,k)+Math.sin(b*Math.PI)*.8,lerp(.05,.95,k)+b*.8);P.rotation.x=k*5;P.gl.material.opacity=.6;
  const shut=seg(t,32.5,32.7,'in');hi.rotation.x=lerp(-1.25,-.0,shut);hi.position.set(0,lerp(.12,.05,shut),lerp(-.42,0,shut));clam.position.y=.13+(t>32.65&&t<33.1?Math.abs(Math.sin((t-32.65)*14))*.05*(33.1-t)/.45:0);if(t>32.68)P.visible=false;
  clam.scale.setScalar(1);pf(t);
  shots(cam,t,t<3.6?[[0,3.6,[0,1.9,8.0],[0,.85,.6],[0,2.2,9.6],[0,.95,0],38]]:t<TT.rev?[[3.6,5,[0,2.2,9.6],[0,.95,0],[0,2.2,9.9],[0,.98,0],38]]:t<28?[[TT.rev,TT.rev+.6,[0,2.2,9.9],[0,.98,0],[0,1.7,7.6],[0,.85,.2],38]]:t<31.1?[[28,31,[0,1.0,9.8],[0,.9,0],[0,1.0,9.4],[0,.9,0],38]]:[[31.1,34.5,[0,2.3,8.4],[0,.8,.6],[0,2.1,7.4],[0,.72,.8],38]])});
