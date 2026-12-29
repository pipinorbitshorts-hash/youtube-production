import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex} from './common.js';
const V=(...a)=>new THREE.Vector3(...a);
const K=setup({dur:27.4,env:.45,exposure:1.0,captions:[
 {t0:0,t1:1.95,s:'*Who wins?*',size:140},
 {t0:1.95,t1:5.5,s:'Same ramp.\nSame height.'},
 {t0:5.5,t1:6.9,s:'*Lock it in!*',size:125},
 {t0:7.2,t1:8.9,s:'Empty can is\nin *trouble*'},
 {t0:9.05,t1:10.9,s:'*BROTH WINS!*',size:130},
 {t0:10.95,t1:12.5,s:'The can *spins*…'},
 {t0:12.5,t1:14.2,s:'…the broth\n*barely does*'},
 {t0:14.2,t1:16.05,s:'It just *slides along*\nfor the ride'},
 {t0:16.05,t1:18.3,s:'Almost all of it\ngoes into *speed*'},
 {t0:18.3,t1:20,s:'Empty can?\n*All rim*'},
 {t0:20,t1:22.1,s:'*Half* its energy\njust spins it'},
 {t0:22.5,t1:25,s:'Chicken broth.\n*Undefeated.*',size:112}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#ffd9a8');scene.fog=new THREE.Fog('#ffd9a8',22,50);
const key=sun([-6,12,7],3,'#fff0d6',9);scene.add(new THREE.HemisphereLight('#fff','#c98d5a',.8));
// --- kitchen
const TH=.27,L=10,X=[-1.74,-.58,.58,1.74],TOP=V(0,L*Math.sin(TH),-L*Math.cos(TH));
const wood=tex(1024,1024,(c,w,h)=>{c.fillStyle='#d9985a';c.fillRect(0,0,w,h);const R=rng(3);for(let i=0;i<150;i++){c.strokeStyle=`rgba(${R()>.5?'120,65,25':'255,205,140'},${.08+R()*.14})`;c.lineWidth=1+R()*5;const x=R()*w;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+R()*40-20,h*.3,x+R()*40-20,h*.7,x,h);c.stroke()}});
const wm=mat('#fff',{map:wood,roughness:.5});
const counter=box(26,1,30,.1,mat('#f4efe6',{roughness:.3}),[0,-.5,0],scene);
const tile=tex(512,512,(c,w,h)=>{c.fillStyle='#e9f3ee';c.fillRect(0,0,w,h);const R=rng(5);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=['#58b8a8','#69c4b4','#4faea0'][Math.floor(R()*3)];c.beginPath();c.roundRect(x*128+5,y*128+5,118,118,12);c.fill()}});tile.wrapS=tile.wrapT=THREE.RepeatWrapping;tile.repeat.set(5,3);
const wall=mesh(new THREE.PlaneGeometry(40,24),mat('#fff',{map:tile,roughness:.25}),[0,10,-13.5],scene);
// shelf + jars
box(13,.25,1.6,.08,wm,[0,8.0,-12.6],scene);[['#ff7a59',-4.6,1.5],['#ffd05c',-2.6,1.1],['#8fd15f',-.6,1.7],['#6aa9ff',1.6,1.2],['#ff9ecb',3.7,1.5]].forEach(([c,x,h])=>{cyl(.62,.62,h,mat(c,{roughness:.25}),[x,8.13+h/2,-12.6],scene);cyl(.5,.5,.22,wm,[x,8.2+h,-12.6],scene)});
// ramp
const ramp=new THREE.Group();ramp.rotation.x=TH;scene.add(ramp); // local -z goes up the ramp
box(4.9,.22,L+.9,.06,wm,[0,-.11,-L/2-.15],ramp);
for(let i=0;i<5;i++)box(.09,.26,L+.7,.04,mat('#b8703a'),[-2.32+i*1.16,.1,-L/2-.1],ramp);
box(4.9,4.2,.4,.08,mat('#b8703a'),[0,.9,TOP.z-.15],scene).scale.y=.75;
const gate=box(4.8,.5,.12,.04,mat('#ff5a4a'),[0,.3,-L+.62],ramp);
const chk=tex(512,64,(c,w,h)=>{for(let y=0;y<2;y++)for(let x=0;x<16;x++){c.fillStyle=(x+y)%2?'#16161f':'#fff';c.fillRect(x*32,y*32,32,32)}});
const fin=mesh(new THREE.PlaneGeometry(4.9,.65),mat('#fff',{map:chk}),[0,.012,.55],scene);fin.rotation.x=-Math.PI/2;
// --- racers (axis along x), radius .5
const RAD=.5,CW=1.02;
const lab=(bg,fg,txt,extra)=>tex(1024,320,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);extra&&extra(c,w,h);c.fillStyle=fg;c.font='98px Lilita';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<4;i++){c.save();c.translate(w*(.125+i*.25),h/2);c.rotate(Math.PI/2);c.fillText(txt,0,4);c.restore()}});
const steel=mat('#d5dae4',{metalness:.85,roughness:.28});steel.side=THREE.DoubleSide;
function canMesh(map,open){const g=new THREE.Group(),r=new THREE.Group();r.rotation.z=Math.PI/2;g.add(r);
 const m=cyl(RAD,RAD,CW*.9,mat('#fff',{map,roughness:.35}),null,r,true);
 if(open){cyl(RAD-.03,RAD-.03,CW,steel,null,r,true)}
 for(const s of[-1,1]){const t=mesh(new THREE.TorusGeometry(RAD-.01,.035,12,48),steel,[0,s*CW*.48,0],r);t.rotation.x=Math.PI/2;if(!open){const d=cyl(RAD-.05,RAD-.05,.02,steel,[0,s*CW*.46,0],r);const q=mesh(new THREE.TorusGeometry(.27,.015,8,40),steel,[0,s*CW*.475,0],r);q.rotation.x=Math.PI/2;box(.34,.03,.05,.01,mat('#7d8596'),[0,s*CW*.48,0],r)}}
 return g}
const broth=canMesh(lab('#ffc22e','#a3341c','BROTH',(c,w,h)=>{c.fillStyle='#e8432f';c.fillRect(0,0,w,16);c.fillRect(0,h-16,w,16);for(let i=0;i<4;i++)c.fillRect(w*i/4-16,0,32,h);c.fillRect(w-16,0,16,h)}));
const dough=canMesh(lab('#7a4a2b','#ffe7c2','DOUGH',(c,w,h)=>{const R=rng(8);c.fillStyle='#4d2b17';for(let i=0;i<50;i++){c.beginPath();c.arc(R()*w,R()*h,9+R()*10,0,7);c.fill()}c.fillStyle='#7a4a2b';for(let i=0;i<4;i++)c.fillRect(w*(.125+i*.25)-60,0,120,h)}));
const empty=canMesh(lab('#4aa3ff','#ffffff','EMPTY',(c,w,h)=>{c.fillStyle='#2a6fd0';c.fillRect(0,0,w,14);c.fillRect(0,h-14,w,14);for(let i=0;i<4;i++)c.fillRect(w*i/4-16,0,32,h);c.fillRect(w-16,0,16,h)}),true);
const ball=new THREE.Group();{const g=new THREE.SphereGeometry(RAD,96,72),p=g.attributes.position,R=rng(2);const n=[...Array(26)].map(()=>[R()*2-1,R()*2-1,R()*2-1]);for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i);let d=0;n.forEach((q,j)=>d+=Math.sin(v.x*q[0]*22+v.y*q[1]*22+v.z*q[2]*22+j));v.multiplyScalar(1+d*.0035);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();mesh(g,mat('#8a4527',{roughness:.6}),null,ball);for(let i=0;i<40;i++){const v=V(R()-.5,R()-.5,R()-.5).normalize().multiplyScalar(RAD*.985);const q=sph(.035,mat(i%2?'#4f9a3a':'#e9c98f'),v.toArray(),ball);q.scale.set(1.3,.7,1)}}
const RC=[{o:ball,a:1/(1+.4),n:'MEATBALL',c:'#ff9d6b',t:2.0,stop:1.7},{o:dough,a:1/(1+.5),n:'COOKIE\nDOUGH',c:'#e6b27a',t:2.75,stop:1.45},{o:empty,a:1/(1+1),n:'EMPTY\nCAN',c:'#7cc0ff',t:3.55,stop:1.15},{o:broth,a:1/(1+.13),n:'CHICKEN\nBROTH',c:'#ffd23f',t:4.4,stop:2.3}];
const order=[0,1,2,3];RC.forEach(r=>scene.add(r.o));
const LEN=L-1.1; // from gate to base
const tau=t=>window.REP?lerp(.93,1.06,clamp(window.REP/2.4)):t<10.9?kf(t,[[0,.13],[1.5,.56,'lin'],[1.7,.585,'out'],[6.2,.585],[6.5,.62,'in'],[9.0,1,'lin'],[10.9,1.22,'lin']]):kf(t,[[22.05,1.22],[23.0,1.36,'lin'],[24.2,1.5,'out']]);
const FL=V(0,RAD,.55),dirUp=V(0,Math.sin(TH),-Math.cos(TH)),nrm=V(0,Math.cos(TH),Math.sin(TH));
function place(i,t){const r=RC[i],T=tau(t),s=r.a/RC[3].a*T*T; // 1 = reaches base
 let d;const o=r.o;if(s<1){d=s*LEN;o.position.copy(dirUp).multiplyScalar(LEN-d).addScaledVector(nrm,RAD);o.position.y=Math.max(o.position.y,RAD)}else{const T1=Math.sqrt(RC[3].a/r.a),v=2*LEN*r.a/RC[3].a*T1;const x=(T-T1)*v/(r.stop*2);const f=r.stop*2*(1-Math.exp(-x))*.75;d=LEN+f;o.position.set(0,RAD,f+.13)}
 o.position.x=X[i];o.rotation.set(d/RAD+i,0,0);return{s,p:o.position}}
// --- cutaway set at x=60
const SX=60,cut=new THREE.Group();cut.position.set(SX,0,0);scene.add(cut);
const cw=mesh(new THREE.PlaneGeometry(40,40),mat('#2b2450',{roughness:.9}),[0,0,-3],cut);
function wheel(y,full){const g=new THREE.Group();g.position.set(0,y,0);cut.add(g);const rot=new THREE.Group();g.add(rot);const R=1.55;
 const ring=mesh(new THREE.TorusGeometry(R,.14,24,96),steel,null,rot);const rm=mat(full?'#e8432f':'#4aa3ff');for(let i=0;i<8;i++){const a=i*Math.PI/4;const b=box(.34,.22,.36,.06,rm,[Math.cos(a)*R,Math.sin(a)*R,0],rot);b.rotation.z=a+Math.PI/2}
 let liq;if(full){liq=new THREE.Group();g.add(liq);const d=cyl(R-.12,R-.12,.2,mat('#ea9a1c',{roughness:.35}),null,liq);d.rotation.x=Math.PI/2;const Q=rng(12);for(let i=0;i<9;i++){const a=i*.7*2.4,r=.35+(i/9)*.8;const c=cyl(.17,.17,.08,mat('#e2470c'),[Math.cos(a)*r,Math.sin(a)*r,.13],liq);c.rotation.x=Math.PI/2}for(let i=0;i<12;i++){const a=i*1.9+1,r=.25+(i/12)*.95;const n=mesh(new THREE.TorusGeometry(.13,.032,8,20,3.9),mat('#fff0c4'),[Math.cos(a)*r,Math.sin(a)*r,.14],liq);n.rotation.z=i}for(let i=0;i<9;i++){const a=i*2.3+2,r=.4+(i/9)*.75;sph(.05,mat('#5db33d'),[Math.cos(a)*r,Math.sin(a)*r,.14],liq)}}
 const belt=new THREE.Group();g.add(belt);box(9,.16,1,.05,wm,[0,-R-.26,0],belt);const ticks=[...Array(14)].map((_,i)=>box(.12,.05,1.02,.02,mat('#8a4f25'),[0,-R-.16,0],belt));
 return{g,rot,liq,ticks,R}}
const wb=wheel(0,true),we=wheel(0,false);
window.warp=T=>{window.REP=T>=10.9&&T<13.3?T-10.9+1e-6:0;return window.REP?8.96:T<10.9?T:T-2.4};
window.hud=(c,t,text)=>{if(window.REP){text('REPLAY',540,300,120,'#ffd23f');c.fillStyle='#ff4d4d';c.beginPath();c.arc(235,300,26,0,7);if(window.REP%.6<.4)c.fill();return}const D=(p)=>{const q=p.clone().project(cam);return[(q.x+1)*540,(1-q.y)*960]};
 if(t>1.9&&t<6.9)RC.forEach((r,i)=>{if(t<r.t)return;const[x,y]=D(r.o.position.clone().add(V(0,.0,0)));const a=ease.back(clamp((t-r.t)/.2));const f=t>6.2?1-clamp((t-6.2)/.4):1;c.save();c.globalAlpha=f;text(r.n,x,y+190,49,r.c,a);c.restore()});
 if(t>16.0&&t<22.05){const e=t>18.3;const t0=e?19.6:16.1;const a=clamp((t-t0)/.6);if(a>0){const x=140,y=1330,w=800,h=100,sp=e?.5:.12;c.save();c.globalAlpha=Math.min(1,a*3);c.fillStyle='#14121f';c.beginPath();c.roundRect(x-14,y-14,w+28,h+28,40);c.fill();c.beginPath();c.roundRect(x,y,w,h,28);c.clip();c.fillStyle='#5ff0a0';c.fillRect(x,y,w,h);c.fillStyle='#ff6b5a';const k=ease.io(a)*sp;c.fillRect(x+w*(1-k),y,w*k,h);c.restore();c.save();c.globalAlpha=Math.min(1,a*3);text('SPEED',x+w*(1-sp)/2,y+h/2+2,58,'#fff');text('SPIN',e?x+w*.75:x+w-60,e?y+h/2+2:y-60,58,'#ffb0a4');c.restore()}}};
const crown=new THREE.Group();scene.add(crown);{const gm=mat('#ffc928',{metalness:.75,roughness:.22});cyl(.36,.32,.24,gm,[0,0,0],crown);for(let i=0;i<6;i++){const a=i*Math.PI/3;const k=mesh(new THREE.ConeGeometry(.13,.3,20),gm,[Math.cos(a)*.29,.24,Math.sin(a)*.29],crown);sph(.055,mat('#ff4d5e'),[Math.cos(a)*.29,.41,Math.sin(a)*.29],crown)}}
const NC=140,conf=new THREE.InstancedMesh(new THREE.BoxGeometry(.11,.16,.02),mat('#fff'),NC);conf.frustumCulled=false;scene.add(conf);const R=rng(33),cf=[...Array(NC)].map((_,i)=>{conf.setColorAt(i,new THREE.Color(['#ffd23f','#ff6b5a','#5ff0a0','#6ab8ff','#fff'][i%5]));return[R()-.5,R(),R()-.5,R()]});
K.expose(t=>{
 const g=clamp(t/.22);gate.position.y=.3+ease.out(g)*.95;gate.visible=t<1.6||t<10.9;
 const pl=RC.map((_,i)=>place(i,t));
 // at the very end
 if(t>23.5){const k=ease.bounce(clamp((t-23.5)/.7));const o=empty;o.rotation.set(0,0,0);o.rotation.z=0;o.position.y=lerp(RAD,.51,k);o.rotation.set(tau(23.5)*10,k*.9,k*0)}
 crown.visible=t>22.5;crown.position.copy(broth.position).add(V(0,lerp(3.2,.62,ease.bounce(clamp((t-22.55)/.75))),0));crown.rotation.y=.3;
 const M=new THREE.Matrix4(),q=new THREE.Quaternion();for(let i=0;i<NC;i++){const f=cf[i];let k=t-9.0;if(t>22)k=t-22.5;const on=k>0&&k<2.6;q.setFromEuler(new THREE.Euler(k*7*f[0]+i,k*9*f[2],k*5));M.compose(V(X[3]+f[0]*4.6*Math.min(k,.6)*1.6-(k>0?.4*Math.min(k,.6):0),.6+f[1]*6.5*k-4.2*k*k+1.5*k,1.2+f[2]*5*Math.min(k,.8)+k*.5),q,V(1,1,1).multiplyScalar(on?1:0));conf.setMatrixAt(i,M)}conf.instanceMatrix.needsUpdate=true;
 if(window.REP){conf.visible=false}else conf.visible=true;
 const inCut=t>=10.9&&t<22.05;let sx=0,sy=0;
 if(inCut){key.position.set(SX-5,8,10);key.target.position.set(SX,0,0);
  const a=ease.io(clamp((t-17.95)/.45));wb.g.position.x=lerp(0,-6,a);we.g.position.x=lerp(6,0,a);
  const sp=(t-10.9)*3.6;for(const w of[wb,we]){w.rot.rotation.z=-sp;w.ticks.forEach((k,i)=>{k.position.x=((i*.65-sp*w.R)%9.1+9.1)%9.1-4.55})}wb.liq.rotation.z=-(t-10.9)*.07+Math.sin(t*2)*.03;const bob=Math.sin(t*12)*.015;wb.rot.position.y=we.rot.position.y=bob;
  scene.fog.far=80;const z=kf(t,[[10.9,8.2],[12.4,9.2,'out'],[17.9,8.6],[18.4,9.2],[22,8.6]]);cam.position.set(SX,-.1,z);cam.lookAt(SX,-.1,0);scene.background.set('#2b2450')}
 else{key.position.set(-6,12,7);key.target.position.set(0,0,-2);scene.background.set('#ffd9a8');
  if(t>9&&t<9.4)[sx,sy]=shake(t,.07*(1-(t-9)/.4),60);
  const pos=t<11?kf(t,[[0,[.5,6.3,.6]],[1.5,[.2,6.9,2.3]],[6.2,[0,7.1,2.6]],[8.6,[.3,4.8,9.6]],[9.0,[.5,4.2,9.9]],[10.9,[.9,3.3,9.3]]]):kf(t,[[22,[.3,4.2,10.6]],[25,[.75,3.5,10.4]]]);
  const tgt=t<11?kf(t,[[0,[.1,1.9,-8]],[1.5,[0,1.0,-7]],[6.2,[0,.9,-6.8]],[8.6,[.2,.9,-1.2]],[9,[.2,1,0]],[10.9,[.45,1.1,.6]]]):kf(t,[[22,[.05,1.3,.3]],[25,[.42,1.3,.8]]]);
  cam.position.set(pos[0]+sx,pos[1]+sy,pos[2]);cam.lookAt(tgt[0]+sx,tgt[1]+sy,tgt[2])}
 if(window.REP){const u=window.REP/2.4;cam.position.set(lerp(6.4,5.6,u),2.5,lerp(5.6,5.2,u));cam.lookAt(.75,.7,-.2)}
 cam.fov=inCut?45:52;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
