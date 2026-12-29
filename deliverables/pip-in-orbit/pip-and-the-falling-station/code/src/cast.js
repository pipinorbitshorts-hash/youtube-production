import {THREE,V,G,mat,glow,mesh,sph,box,cyl,cap,tor,tex,rng,clamp,lerp,back,scene,pl,spr} from './engine.js';
export function bot({main='#fdfdff',trim='#ff8a2b',chest='#19b5a5',eye='#aef6ff',top='ant',fat=1}={}){const g=G(scene),inner=G(g);const white=mat(main,{roughness:.3}),or=mat(trim),head=G(inner);head.position.y=.42;
 sph(.62,white,[0,0,0],head,96,72);const v=sph(.53,mat('#131a3d',{roughness:.12,metalness:.2}),[0,0,.17],head,96,72);v.scale.set(1,.84,.9);const vr=tor(.505,.05,or,[0,0,.31],head);vr.scale.y=.85;
 const em=glow(eye);const eyes=[-1,1].map(k=>{const e=sph(.105,em,[k*.19,.02,.615],head,20,16);e.castShadow=false;e.rotation.y=k*.28;return e});const mouth=sph(.06,em,[0,-.25,.585],head,16,12);mouth.castShadow=false;
 for(const k of[-1,1]){const e=cyl(.17,.17,.1,or,[k*.6,0,0],head);e.rotation.z=Math.PI/2}
 let spinner=null;
 if(top=='ant'){cyl(.025,.025,.25,or,[0,.7,0],head);sph(.085,or,[0,.85,0],head)}
 if(top=='leaf'){cyl(.03,.03,.28,mat('#3f9d4f'),[0,.7,0],head);for(const k of[-1,1]){const l=sph(.2,mat('#6fd36b'),[k*.18,.86,0],head);l.scale.set(1,.28,.55);l.rotation.z=k*.5}const f=G(head);f.position.set(0,.9,.02);for(let i=0;i<6;i++){const p=sph(.075,mat('#ff8fc0'),[Math.cos(i*1.047)*.1,Math.sin(i*1.047)*.1,0],f,14,10);p.scale.z=.5}sph(.06,mat('#ffd23f'),[0,0,.04],f,14,10)}
 if(top=='key'){cyl(.03,.03,.2,or,[0,.68,0],head);spinner=G(head);spinner.position.y=.86;for(const k of[-1,1]){const r=tor(.11,.04,or,[k*.12,0,0],spinner)}}
 const body=sph(.4,white,[0,-.32,0],inner);body.scale.set(fat,1.05,.85*fat);
 if(top=='key'){const d=cyl(.2,.2,.06,mat('#fff'),[0,-.26,.34*fat],inner);d.rotation.x=Math.PI/2-.12;tor(.2,.03,or,[0,-.26,.37*fat],inner);box(.03,.15,.02,.01,mat('#222'),[0,-.2,.385*fat],inner);box(.1,.03,.02,.01,mat('#222'),[.04,-.27,.385*fat],inner)}else box(.3,.2,.1,.04,mat(chest),[0,-.28,.33],inner);
 box(.55,.6,.28,.1,or,[0,-.22,-.4],inner);
 const limb=(x,y,isLeg)=>{const p=G(inner);p.position.set(x,y,0);cap(.12,.22,white,[0,-.2,0],p);const e=sph(isLeg?.17:.145,or,[0,-.4,isLeg?.05:0],p,24,18);if(isLeg)e.scale.set(1,.8,1.3);p.hand=G(p);p.hand.position.y=-.45;return p};
 const badge=mesh(new THREE.CircleGeometry(.1,5),glow('#ffd23f'),[.2,-.12,.36],inner);badge.visible=false;
 const o={g,inner,head,badge,aL:limb(-.36*fat,-.12),aR:limb(.36*fat,-.12),lL:limb(-.18,-.6,1),lR:limb(.18,-.6,1),spinner,
  expr(open,mw,mh,lx=0,ly=0){eyes.forEach((e,i)=>{e.scale.set(1,Math.max(.12,1.45*Math.min(open,1.2)),.3);e.position.x=(i?1:-1)*.19+lx*.065;e.position.y=.02+ly*.055});mouth.scale.set(mw,Math.min(mh,2),.3);mouth.position.x=lx*.05;mouth.position.y=-.225+ly*.03}};return o}
export const pip=bot(),moss=bot({main:'#cfeccb',trim:'#4c9a5a',chest:'#ff8fc0',eye:'#fff3a8',top:'leaf'}),tock=bot({main:'#ffd65c',trim:'#3d4d8f',eye:'#d8f4ff',top:'key',fat:1.15});
const ARMS={idle:[[0,0,-.35],[0,0,.35]],out:[[0,0,-1.3],[0,0,1.3]],up:[[0,0,-2.7],[0,0,2.7]],hold:[[-1.25,0,.3],[-1.25,0,-.3]],hipR:[[0,0,-.35],[-1.5,0,-.2]],salute:[[0,0,-.3],[-.4,0,2.55]],press:[[0,0,-.3],[-1.35,0,0]],hang:[[-.3,0,-3.0],[-.2,0,.4]],hangLamp:[[-.3,0,-3.0],[-1.4,0,.5]],lampUp:[[0,0,-.4],[-2.3,0,.25]],lampF:[[0,0,-.7],[-1.55,0,.15]],face:[[-2.0,0,.5],[-2.0,0,-.5]],fly:[[0,0,-1.9],[0,0,1.9]]};
const MOOD={ok:[1,1.3,.6],happy:[.8,2.1,1.1],worry:[1.15,.9,.8],scared:[1.35,1.3,1.9],focus:[.55,1.7,.35],sad:[.6,1.4,.35],awe:[1.4,.9,1.5],flat:[.5,1.8,.3],joy:[.35,2.4,1.7]};
// place a character: everything is set from scratch each frame
export function put(b,t,{p=[0,0,0],r=[0,0,0],s=1,arm='idle',arm2,ak=0,mood='ok',look=[0,0],head=[0,0,0],walk=0,talk=0,float=0,wave=0,kick=0,sq=0,tremble=0,badge=false}={}){
 b.g.visible=true;b.g.position.set(p[0]+(tremble?Math.sin(t*47)*tremble:0),p[1]+(float?Math.sin(t*1.7+p[0])*float:0),p[2]);b.g.rotation.set(...r);b.g.scale.set(s*(1+sq*.5),s*(1-sq),s*(1+sq*.5));
 const A=ARMS[arm],B=arm2?ARMS[arm2]:A;const m=(i,j)=>lerp(A[i][j],B[i][j],ak);b.aL.rotation.set(m(0,0),m(0,1),m(0,2)+Math.sin(t*2)*.05);b.aR.rotation.set(m(1,0),m(1,1),m(1,2)-Math.sin(t*2)*.05+(wave?Math.sin(t*9)*.4*wave:0));
 b.lL.rotation.set(0,0,-.05);b.lR.rotation.set(0,0,.05);b.inner.position.y=Math.sin(t*2.2)*.008;b.inner.rotation.set(0,0,0);
 if(walk){const w=Math.sin(t*9)*walk;b.lL.rotation.x=w*.7;b.lR.rotation.x=-w*.7;if(arm=='idle'){b.aL.rotation.x=-w*.6;b.aR.rotation.x=w*.6}b.inner.position.y=Math.abs(Math.cos(t*9))*.05*walk;b.inner.rotation.z=w*.05}
 if(float){b.lL.rotation.x=.25+Math.sin(t*1.4)*.2;b.lR.rotation.x=.1+Math.cos(t*1.2)*.2}
 if(kick){const f=t*11;b.lL.rotation.x=Math.sin(f)*kick;b.lR.rotation.x=-Math.sin(f)*kick}
 b.head.rotation.set(head[0]-look[1]*.12,head[1]+look[0]*.25,head[2]);const bl=(t+p[0])%3.1<.11?.1:1;const e=MOOD[mood];b.expr(e[0]*bl,e[1]*(talk?1.15:1),e[2]+talk*2.4,look[0],look[1]);if(b.spinner)b.spinner.rotation.y=t*(mood=='scared'?9:2.5);b.badge.visible=badge;b.g.updateMatrixWorld(true)}
// ---- ship
export const ship=G(scene);{const s=ship;const cream=mat('#fff4e2',{roughness:.35}),coral=mat('#ff6b4a'),grey=mat('#8b90a8',{metalness:.5,roughness:.35}),teal=mat('#19b5a5',{emissive:'#19ffe0',emissiveIntensity:0});s.teal=teal;
 const hull=sph(1.25,cream,[0,0,0],s,56,40);hull.scale.set(1.15,1,1);const band=tor(1.31,.1,teal,[0,0,0],s);band.rotation.x=Math.PI/2;band.scale.set(1.08,.97,1);mesh(new THREE.ConeGeometry(.5,.7,40),coral,[0,1.28,0],s);sph(.12,coral,[0,1.68,0],s);
 for(const k of[0,1,2]){const a=k*2.094+Math.PI;const f=box(.16,.8,.75,.07,coral,[Math.sin(a)*1.05,-.95,Math.cos(a)*.95],s);f.rotation.y=a}
 s.eng=[-1,1].map(k=>{const e=G(s);e.position.set(k*1.62,-.35,0);box(.5,.16,.3,.06,coral,[-k*.3,.1,0],e);cap(.27,.55,grey,[0,0,0],e);cyl(.2,.3,.24,mat('#5b6079',{metalness:.5}),[0,-.62,0],e);const f=mesh(new THREE.ConeGeometry(.22,1.3,24),glow('#ffb347',{transparent:true,opacity:.9}),[0,-1.35,0],e);f.rotation.x=Math.PI;f.castShadow=false;const f2=mesh(new THREE.ConeGeometry(.12,.8,20),glow('#fff6cf'),[0,-1.1,0],e);f2.rotation.x=Math.PI;f2.castShadow=false;e.f=f;e.f2=f2;e.k=k;return e});
 const port=(dir,r,rm,inner)=>{const g=G(s),d=V(...dir).normalize();g.position.copy(d.clone().multiply(V(1.4,1.22,1.22)));g.quaternion.setFromUnitVectors(V(0,0,1),d);tor(r,.09,rm,[0,0,.05],g);const i=mesh(new THREE.CircleGeometry(r,40),inner,[0,0,.06],g);i.castShadow=false;return g};
 s.win=port([.0,.22,.95],.55,grey,glow('#28406e'));s.hatch=port([-.9,-.1,.5],.4,coral,mat('#19b5a5'));
 s.mini=[pip,moss,tock].map(()=>0);
 // little heads in the window
 const mk=(main,trim,x)=>{const h=G(s.win);h.position.set(x,-.12,.0);sph(.27,mat(main),[0,0,0],h,24,18).scale.z=.35;const v=sph(.22,mat('#131a3d'),[0,0,.05],h,24,18);v.scale.set(1,.8,.3);h.e=[-1,1].map(k=>{const e=sph(.045,glow('#aef6ff'),[k*.08,0,.12],h,12,10);e.scale.set(1,1.4,.3);return e});tor(.215,.02,mat(trim),[0,0,.07],h).scale.y=.82;return h};
 s.heads={pip:mk('#fdfdff','#ff8a2b',0),moss:mk('#cfeccb','#4c9a5a',-.24),tock:mk('#ffd65c','#3d4d8f',.24)}}
export function putShip(t,{p=[0,0,0],r=[0,0,0],s=1,f=[1,1],talk=0,heads=['pip'],hurt=false,look=0}={}){ship.visible=true;ship.position.set(...p);ship.rotation.set(...r);ship.scale.setScalar(s);ship.teal.emissiveIntensity=.05+talk*.9;ship.eng.forEach((e,i)=>{const k=f[i]*(.85+.15*Math.sin(t*61+i*2)+.1*Math.sin(t*37));e.f.visible=e.f2.visible=f[i]>.02;e.f.scale.set(1,k||.01,1);e.f.position.y=-.72-.65*k;e.f2.scale.set(1,k||.01,1);e.f2.position.y=-.72-.4*k;e.rotation.z=hurt&&i==0?.35:0});
 for(const h in ship.heads){const q=ship.heads[h];q.visible=heads.includes(h);q.position.x=(heads.length==1?0:{pip:0,moss:-.26,tock:.26}[h])+look*.08;q.position.y=-.12+Math.sin(t*2+q.position.x*5)*.02;const b=(t+q.position.x*3)%3<.11?.15:1;q.e.forEach(e=>e.scale.y=1.4*b)}ship.updateMatrixWorld(true);
 ship.eng.forEach((e,i)=>{if(f[i]>.05)spr(V(0,-.9,0).applyMatrix4(e.matrixWorld),1.7*s*f[i],'#ff9a3c',.55)})}
export const engPos=(i,y=0)=>V(0,y,0).applyMatrix4(ship.eng[i].matrixWorld);
// ---- props
const stripe=tex(64,256,(c,w,h)=>{const C=['#ff5d8f','#fff','#5ad1ff','#fff'];for(let i=0;i<12;i++){c.fillStyle=C[i%4];c.fillRect(0,i*h/12,w,h/12+1)}});
export const sock=G(scene);{const m=mat('#fff',{map:stripe,roughness:.9});const l=cap(.13,.42,m,[0,.12,0],sock);const f=cap(.13,.24,m,[.13,-.17,0],sock);f.rotation.z=1.25;const cuff=tor(.12,.045,mat('#ff5d8f',{roughness:.9}),[0,.4,0],sock);cuff.rotation.x=Math.PI/2;sph(.1,mat('#ffd23f',{roughness:.9}),[.27,-.21,0],sock,18,14)}
export const lamp=G(scene);{const m=mat('#ff8a2b');cyl(.14,.17,.08,m,[0,-.2,0],lamp);cyl(.1,.14,.08,m,[0,.2,0],lamp);lamp.bulb=glow('#fff');sph(.15,lamp.bulb,[0,0,0],lamp,20,16).castShadow=false;for(let i=0;i<4;i++)cyl(.012,.012,.36,m,[Math.cos(i*1.57)*.15,0,Math.sin(i*1.57)*.15],lamp);tor(.1,.02,m,[0,.3,0],lamp)}
export function putLamp(p,on=1,s=1,gl=1){lamp.visible=true;const q=p.isVector3?p:V(...p);lamp.position.copy(q);lamp.scale.setScalar(s);lamp.bulb.color.set('#6a5a48').lerp(new THREE.Color('#fff3c4'),clamp(on));pl.position.copy(q);pl.intensity=on*14*s*gl;pl.color.set('#ffd890');spr(q,3.2*s*on*gl+.01,'#ffcf70',.75*on);spr(q,8*s*on*gl+.01,'#ffb050',.22*on)}
export const handPos=(b,side='aR',d=[0,-.18,0])=>V(...d).applyMatrix4(b[side].hand.matrixWorld);
export const batt=G(scene);{cyl(.14,.14,.36,mat('#2fd07a',{emissive:'#0a5a30'}),[0,0,0],batt);cyl(.145,.145,.09,mat('#222b44'),[0,-.16,0],batt);cyl(.05,.05,.07,mat('#dfe5f0',{metalness:.8}),[0,.2,0],batt)}
export function tomatoPlant(par,p,s=1,n=4,seed=1){const R=rng(seed),g=G(par);g.position.set(...p);g.scale.setScalar(s);const gr=mat('#4bb56d',{roughness:.7}),gr2=mat('#7ad67f',{roughness:.7}),re=mat('#ff4a3d',{roughness:.2});cyl(.03,.04,.8,gr,[0,.4,0],g);for(let i=0;i<9;i++){const a=i*2.4,y=.25+i*.075;const l=sph(.17,i%2?gr:gr2,[Math.cos(a)*.18,y,Math.sin(a)*.18],g,14,10);l.scale.set(1,.35,.7);l.rotation.set(R(),a,.5)}for(let i=0;i<n;i++){const a=i*2.1+R();sph(.085,re,[Math.cos(a)*.23,.25+R()*.45,Math.abs(Math.sin(a))*.2+.06],g,16,12)}return g}
export const pot=G(scene);cyl(.2,.14,.26,mat('#d9733f'),[0,.13,0],pot);tomatoPlant(pot,[0,.24,0],.8,3,5);
// rope
const ropeM=mat('#ffd23f',{roughness:.6});const ropes=[];let rn=0;
export function rope(pts,r=.05,seg=48){let m=ropes[rn];if(!m){m=mesh(new THREE.BufferGeometry(),ropeM,null,scene);ropes.push(m)}rn++;m.geometry.dispose();m.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>p.isVector3?p:V(...p))),seg,r,8);m.visible=true}
export const ropeReset=()=>{ropes.forEach(r=>r.visible=false);rn=0};
export function sagRope(a,b,sag=.5,r=.05,w=0,t=0){const P=[];for(let i=0;i<=6;i++){const k=i/6;const p=a.clone().lerp(b,k);p.y-=Math.sin(k*Math.PI)*sag;if(w){p.x+=Math.sin(t*4+k*7)*w*Math.sin(k*Math.PI);p.z+=Math.cos(t*3.3+k*6)*w*Math.sin(k*Math.PI)}P.push(p)}rope(P,r)}
// ---- whale
const prof=u=>u<.6?.045+.375*Math.pow(Math.sin(u/.6*Math.PI/2),1.5):.42*Math.pow(Math.max(0,1-((u-.6)/.4)**2.6),.5);
export function whale(seed,big){const g=G(scene),RN=rng(seed);
 const base=new THREE.SphereGeometry(1,big?96:56,big?72:44);base.rotateZ(-Math.PI/2);const N=base.attributes.position.count,src=base.attributes.position.array.slice();
 const draw=(em,sad)=>(c,w,h)=>{if(em){c.fillStyle='#000';c.fillRect(0,0,w,h)}else{const gr=c.createLinearGradient(0,0,w,0);[[0,'#2b2f86'],[.22,'#343a9c'],[.36,'#6f7fe0'],[.42,'#cfd8ff'],[.58,'#cfd8ff'],[.64,'#6f7fe0'],[.78,'#343a9c'],[1,'#2b2f86']].forEach(([a,b])=>gr.addColorStop(a,b));c.fillStyle=gr;c.fillRect(0,0,w,h);c.strokeStyle='rgba(90,105,200,.55)';c.lineWidth=w/420;for(let i=0;i<13;i++){const x=w*(.43+i*.0117);c.beginPath();c.moveTo(x,h*.2);c.lineTo(x,h*.56);c.stroke()}
  c.strokeStyle='#1c1e5c';c.lineWidth=w/170;c.lineCap='round';for(const s of[0,1]){c.beginPath();const X=x=>w*(s?1-x:x);c.moveTo(X(.36),h*.12);sad?c.quadraticCurveTo(X(.315),h*.2,X(.375),h*.285):c.quadraticCurveTo(X(.37),h*.25,X(.31),h*.315);c.stroke()}}
  const q=rng(seed+5),pts=[];for(let i=0;i<(big?520:190);i++){let x=q();if(x>.34&&x<.66)x=(x+.4)%1;const y=.08+q()*.9,r=(.3+q()**4*1.7)*w/(big?1000:560);c.fillStyle=em?`rgba(190,240,255,${.5+q()*.5})`:'#dff6ff';c.beginPath();c.ellipse(x*w,y*h,r*.8,r*1.1,0,0,7);c.fill();if(r>w/(big?800:440))pts.push([x*w,y*h])}
  c.strokeStyle=em?'rgba(130,215,255,.75)':'rgba(170,220,255,.6)';c.lineWidth=w/(big?900:500);for(let i=0;i<pts.length;i++){let b=-1,bd=1e9;for(let j=0;j<i;j++){const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(d<bd){bd=d;b=j}}if(b>=0&&bd<w*.2){c.beginPath();c.moveTo(...pts[i]);c.lineTo(...pts[b]);c.stroke()}}};
 const S=big?2048:1024;const sadMap=big?null:tex(S,S,draw(0,1));let okMap;const m=mat('#fff',{map:tex(S,S,draw(0)),emissiveMap:tex(S,S,draw(1)),emissive:'#8fe4ff',emissiveIntensity:.9,roughness:.5});const body=mesh(base,m,null,g);body.frustumCulled=false;
 const dk=mat('#343a9c',{roughness:.5});const fin=k=>{const f=G(g);const a=sph(1,dk,[-.06,0,k*.24],f,28,20);a.scale.set(.12,.022,.27);a.rotation.y=k*.45;return f};const fl=fin(1),fr=fin(-1);
 const tail=G(g);for(const k of[-1,1]){const a=sph(1,dk,[-.09,0,k*.13],tail,28,20);a.scale.set(.1,.02,.2);a.rotation.y=-k*.65}
 const eyes=[1,-1].map(k=>{const e=G(g);const w=sph(.052,mat('#fff',{roughness:.15}),[0,0,0],e,24,18),p=sph(.036,mat('#141433',{roughness:.05}),[0,0,k*.026],e,24,18),h=sph(.011,glow('#fff'),[.012,.016,k*.056],e,12,10),h2=sph(.006,glow('#fff'),[-.012,-.012,k*.057],e,10,8);const lid=mesh(new THREE.SphereGeometry(.057,24,14,0,6.2832,0,1.5708),mat('#4a50b8'),[0,0,0],e);e.w=w;e.lid=lid;e.p=p;e.h=h;e.k=k;[w,p,h,h2,lid].forEach(x=>x.castShadow=x.receiveShadow=false);return e});
 const pos=base.attributes.position;
 const o={g,m,prof,axis:(u,A,ph)=>{const q=(1-u)**2;return A*q*Math.sin(ph-(1-u)*2.4)},
 put(t,{p=[0,0,0],r=[0,0,0],s=1,amp=.16,sp=2,lid=.12,glowk=1,lookx=0,flap=1,rad=1,sad=false,fins=true}={}){fl.visible=fr.visible=fins;g.visible=true;okMap=okMap||m.map;m.map=sad&&sadMap?sadMap:okMap;g.position.set(...p);g.rotation.set(...r);g.scale.setScalar(s);const ph=t*sp;const a=pos.array;for(let i=0;i<N;i++){const x=src[i*3],y=src[i*3+1],z=src[i*3+2];const u=(x+1)/2,q=Math.hypot(y,z)||1e-6,rr=prof(u)*rad;a[i*3]=x;a[i*3+1]=y/q*rr*.92+o.axis(u,amp,ph);a[i*3+2]=z/q*rr}pos.needsUpdate=true;base.computeVertexNormals();
  tail.position.set(-1,o.axis(0,amp,ph),0);tail.rotation.z=(o.axis(.12,amp,ph)-o.axis(0,amp,ph))/.24*.9+Math.sin(ph-1.2)*amp;fl.position.set(.25,-.16+o.axis(.62,amp,ph),.33);fr.position.set(.25,-.16+o.axis(.62,amp,ph),-.33);const f=Math.sin(ph*.7)*.35*flap;fl.rotation.set(.35+f,0,0);fr.rotation.set(-.35-f,0,0);
  eyes.forEach(e=>{const u=.795;e.position.set(u*2-1,-.02+o.axis(u,amp,ph),e.k*prof(u)*rad*.955);e.p.position.x=lookx*.014;e.h.position.x=lookx*.014+.012;const b=(t+.7)%4.3<.16?1:lid;e.lid.rotation.set(e.k*lerp(-.55,1.35,b),0,0)});m.emissiveIntensity=.9*glowk;g.updateMatrixWorld(true)},
 at:(x,y,z)=>V(x,y,z).applyMatrix4(g.matrixWorld)};return o}
export const calf=whale(3,false),mother=whale(11,true);
