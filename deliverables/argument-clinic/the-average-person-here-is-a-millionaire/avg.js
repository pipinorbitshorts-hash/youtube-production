import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/avg.json';
const K=scene7(TL,{env:.33,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#f7d9a8');const key=sun([-5,10,10],2.1,'#fff1da',10);scene.add(new THREE.HemisphereLight('#fff3df','#a87a5a',.62));
{const w=mesh(new THREE.PlaneGeometry(24,40),mat('#fff',{roughness:.95,map:tex(1024,1706,(c,W,H)=>{c.fillStyle='#5fa7a0';c.fillRect(0,0,W,H);for(let y=0;y<20;y++)for(let x=0;x<12;x++){c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.arc((x+(y%2)/2)*85+42,y*85+42,20,0,7);c.fill()}})}),[0,12,-2.6],scene);w.castShadow=false}
const fl=mesh(new THREE.PlaneGeometry(24,12),mat('#b9774a',{roughness:.7}),[0,-3.3,2],scene);fl.rotation.x=-Math.PI/2;box(24,.3,.1,.03,mat('#fff6e8'),[0,-3.15,-2.5],scene);
// ten people: one unit of height is one million dollars, for every stack
const cols=['#ff7a59','#4aa8ff','#ffc233','#57c98a','#b07bff','#ff8fb8','#35bfc9','#e0a458','#8ea2ff'],sk=['#f2bd97','#8a5a3c','#d99a72','#f0c39c','#6f4630','#e9b58d','#c98a62','#a9714c','#f4c8a4'],hr=['#3a2418','#191319','#b5482a','#c9a23a','#1d1420','#5a3a22','#2b1712','#101018','#7a4a24'];
const N=10,RI=7,LX=i=>-2.34+i*.52;// the rich one stands eighth
const P=[...Array(N)].map((_,i)=>{const r=i===RI,q=i>RI?i-1:i;const p=r?person({color:'#22242e',skin:'#f2bd97',hair:'#8a8d99',style:0}):person({color:cols[q],skin:sk[q],hair:hr[q],style:[1,0,2,3,1,2,0,3,1][q]});scene.add(p.g);p.g.scale.setScalar(.42);
 if(r){const k=mat('#17171f',{roughness:.4});cyl(.62,.62,.07,k,[0,.42,-.02],p.head);cyl(.4,.42,.62,k,[0,.72,-.02],p.head);cyl(.43,.43,.12,mat('#e8323f'),[0,.5,-.02],p.head);const m=mat('#8a8d99');for(const s of[-1,1]){const e=sph(.12,m,[s*.13,-.12,.52],p.head);e.scale.set(1.3,.55,.6);e.rotation.z=-s*.3}}return p});
const DEE=2;const coupon=mesh(new THREE.BoxGeometry(.72,.42,.03),[mat('#fff'),mat('#fff'),mat('#fff'),mat('#fff'),mat('#fff',{map:tex(360,210,(c,w,h)=>{c.fillStyle='#fff7df';c.fillRect(0,0,w,h);c.strokeStyle='#e8323f';c.lineWidth=10;c.setLineDash([24,14]);c.strokeRect(12,12,w-24,h-24);c.fillStyle='#e8323f';c.font='76px Lilita';c.textAlign='center';c.fillText('SOUP',w/2,95);c.font='56px Lilita';c.fillText('50% OFF',w/2,160)})}),mat('#fff')],[.42,1.22,.62],P[DEE].b);coupon.rotation.z=.12;
// money stacks: note-green blocks
const nm=tex(256,256,(c,w,h)=>{c.fillStyle='#58b86c';c.fillRect(0,0,w,h);c.fillStyle='#4aa55e';for(let y=0;y<8;y++)c.fillRect(0,y*32,w,7);c.fillStyle='#fff6d8';c.fillRect(104,0,48,h)});nm.wrapS=nm.wrapT=THREE.RepeatWrapping;
const ST=[...Array(N)].map((_,i)=>{const t=nm.clone();t.needsUpdate=true;const m=mesh(new THREE.BoxGeometry(.42,1,.42),mat('#fff',{map:t,roughness:.7}),null,scene);m.userData.t=t;return m});
const re=E.b+.15,lev=T.r-.15,un=T.n+1.1,sort=T.m-.05,en=T.e-.25;const BY=-1.72,UN=.62; // UN = scene units per million
box(5.6,.14,.7,.04,mat('#fff6e8'),[0,BY-.09,-.95],scene);for(const k of[-1,1])box(.14,1.6,.5,.03,mat('#8d5d33'),[k*2.65,BY-.9,-.95],scene);
const line=mesh(new THREE.BoxGeometry(5.5,.05,.05),new THREE.MeshBasicMaterial({color:'#ff4b4b',toneMapped:false}),[0,0,-.6],scene);line.castShadow=false;
music('funk',0,re,.85);music('think',re,E.q,.85);music('tense',E.q,T.r,.95);music('think',T.r,T.e,.8);music('win',T.e,TL.dur,.85);
sfx(.05,'reveal',.4);sfx(T.b+.1,'droop',.35);sfx(re,'whoosh',.4);for(let i=0;i<9;i++)sfx(T.c+.35+i*.12,'pop',.28,(i-4)*.12,i);sfx(T.d+.2,'fill',.5,.3,1.2);sfx(T.d+1.3,'ding',.4,.3);ticks(E.q+.15,3);sfx(lev,'whoosh',.4);sfx(lev+.2,'fill',.4,0,1);sfx(lev+1.2,'reveal',.5);sfx(un,'whoosh',.4);sfx(un+.6,'buzz',.35);sfx(sort,'whoosh',.4);sfx(T.md-.1,'ding',.5);sfx(T.k,'pop',.3);sfx(en+.4,'boing',.35);sfx(E.e+.15,'crowd',.4);
const M=i=>i===RI?10:.05;const hAt=(i,t)=>{const g=i===RI?ease.io(seg(t,T.d+.2,T.d+1.4)):ease.back(seg(t,T.c+.35+(i>RI?i-1:i)*.12,T.c+.6+(i>RI?i-1:i)*.12));const k=ease.io(seg(t,lev,lev+1.1))*(1-ease.io(seg(t,un,un+.7)));return Math.max(.0001,lerp(M(i)*g,1.045,k))};
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,285,text,118);const at=v=>K.project(v);
 const a=(t0,t1=99)=>t<t0||t>t1?0:ease.back(clamp((t-t0)/.22));
 if(t>T.c+1.5&&t<T.q){const q=at(V(LX(3),BY+.05,-.6));text('$50,000 each',q[0],q[1]-75,66,'#fff',a(T.c+1.5))}
 if(t>T.d+1.2&&t<lev){const q=at(V(LX(RI),BY+2.6,-.6));text('$10 MILLION',Math.min(q[0],800),q[1]-10,72,'#ffd23f',a(T.d+1.2))}
 if(t>T.q&&t<T.r){text('$50,000?',540,1610,74,'#fff',a(T.q+.5));text('$500,000?',300,1730,74,'#fff',a(T.q+.8));text('$1 million?',780,1730,74,'#fff',a(T.q+1.1))}
 if(t>lev+1.1&&t<un){const q=at(V(0,BY+1.045*UN,-.6));text('AVERAGE',540,q[1]-70,92,'#ff6a5a',a(lev+1.1))}
 if(t>un+.7&&t<sort){const q=at(V(0,BY+1.045*UN,-.6));text('nobody has this',430,q[1]-60,74,'#ff6a5a',a(un+.7))}
 if(t>T.m+1.2&&t<en){const q=at(V((LX(4)+LX(5))/2,-2.0,.5));c.save();c.globalAlpha=Math.min(1,a(T.m+1.2));c.fillStyle='#ffd23f';c.strokeStyle='#14121f';c.lineWidth=12;c.lineJoin='round';c.beginPath();const y=q[1]-150+Math.sin(t*7)*8;c.moveTo(q[0],y+70);c.lineTo(q[0]-60,y);c.lineTo(q[0]-24,y);c.lineTo(q[0]-24,y-80);c.lineTo(q[0]+24,y-80);c.lineTo(q[0]+24,y);c.lineTo(q[0]+60,y);c.closePath();c.stroke();c.fill();c.restore();text('MIDDLE',q[0],y-130,80,'#ffd23f',a(T.m+1.2))}
 if(t>T.k&&t<en){text('mean  $1,045,000',540,1640,70,'#ff8a7a',a(T.k+.5));text('median  $50,000',540,1740,70,'#ffd23f',a(T.k+.9))}};
K.expose(t=>{
 // in the line-up everybody sorts by money, so the rich one goes last
 const k=ease.io(seg(t,sort,sort+.8)),slot=i=>i===RI?9:i>RI?i-1:i;
 P.forEach((p,i)=>{const x=lerp(LX(i),LX(slot(i)),k),mv=k>0&&k<1;p.g.position.set(x,-3.3+(mv&&i>=RI?Math.abs(Math.sin(t*14))*.12:0),.35+(mv&&i===RI?.4*Math.sin(k*Math.PI):0)+(i%2?.12:0));
  const talkA=i===RI?talk(t,'a'):i===DEE?talk(t,'b','e'):0;const rich=i===RI;const hook=t<re,out=t>en;
  let o={t,seed:.4+i*.9,talk:talkA,look:[Math.sin(t*.7+i*1.9)*.5,.05],mood:rich?1:0,arms:[.25,.25],turn:0};
  if(hook)o={...o,look:rich?[0,.1]:[clamp((RI-i)*.4,-.9,.9),.2],mood:rich?1:-1,arms:rich?(t<E.a?[2.2,2.2]:[.3,.3]):o.arms};
  if(t>T.d+.3&&t<lev&&!rich)o={...o,look:[clamp((RI-i)*.4,-.9,.9),.9],mood:2,open:1.2,mh:t<T.d+2?1.1:.3};
  if(t>lev+.4&&t<un)o={...o,look:[0,.9],mood:2,mh:.9,mw:1.3};if(t>un+.4&&t<sort&&!rich)o={...o,mood:-1,look:[0,.5]};
  if(t>T.m+1.2&&t<en&&(slot(i)===4||slot(i)===5))o={...o,arms:[2.3,.3],mood:1};
  if(out)o={...o,look:rich?[-.6,.1]:[clamp((9-slot(i))*.3,0,.9),.1],mood:rich?2:1,arms:rich?[.4,.4]:t>E.e?[2.4,2.4]:[.3,.3],open:rich?1.35:1,mh:!rich&&t>E.e?1.3:undefined};
  if(i===DEE&&(t<re||out))o={...o,fwd:[0,1.3],arms:[.3,.15],mood:out?1:-1};
  p.set(o)});coupon.visible=t<re||t>en;
 ST.forEach((s,i)=>{const h=hAt(i,t)*UN,x=lerp(LX(i),LX(slot(i)),k);s.scale.y=h;s.position.set(x,BY+h/2,-.95);s.userData.t.repeat.set(1,Math.max(.05,h*1.3));s.visible=t>re&&h>.001});
 const lk=ease.io(seg(t,lev+.9,lev+1.3));line.visible=t>lev+.9&&t<sort+.2;line.scale.x=Math.max(.001,lk);line.position.y=BY+1.045*UN+.03;
 const v=kf(t,[[0,[LX(RI)-.15,-2.15,4.6]],[E.a,[LX(RI)-.15,-2.15,4.4]],[E.a+.3,[LX(DEE)+.1,-2.15,4.3]],[re-.05,[LX(DEE)+.1,-2.15,4.1]],[re+.35,[0,-1.05,12.6]],[T.d+.1,[0,-1.05,12.4]],[T.d+1.4,[.3,1.6,16.5]],[T.q-.1,[.3,1.6,16.5]],[T.q+.5,[0,-1.05,12.6]],[lev,[0,-1.05,12.4]],[un,[0,-1.05,12.3]],[sort,[0,-1.05,12.3]],[T.md,[0,-1.05,12.1]],[T.k,[0,-1.05,12.4]],[en,[0,-1.05,12.4]],[en+.4,[1.75,-2.05,5.6]],[E.e,[1.75,-2.05,5.4]],[E.e+.5,[.2,-1.5,12.2]],[TL.dur,[.2,-1.5,12.4]]]);
 const shift=t>en||t<re?1.0:0;cam.position.set(v[0],v[1]+.5,v[2]+.35);cam.lookAt(v[0],v[1]+.2,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
