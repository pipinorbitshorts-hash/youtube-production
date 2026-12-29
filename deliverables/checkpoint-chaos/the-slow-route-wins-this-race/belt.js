import {THREE,V,scene7,sfx,music,seg,ticks,mat,mesh,sph,box,cyl,face,kf,clamp,lerp,ease,rng,tex,confetti,blink} from './kit7.js';
import TL from '../tl/belt.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff7a59');g.addColorStop(.5,'#ffb86b');g.addColorStop(1,'#ffe9b8');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#ffc078',28,75);
const key=sun([-6,14,6],2.3,'#fff0d8',14);scene.add(new THREE.HemisphereLight('#ffe9d8','#7a5a90',.7));
const stud=col=>mat('#fff',{roughness:.55,map:tex(256,256,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);c.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<4;i++)c.fillRect(i*64,i%2?0:128,64,128)})});
const RX=-1.75,BX=1.75,LG=30,SP=10;
// red lane: fixed ledges at 0, 10, 20 and the finish pad at 30, with three shuttling platforms
const plat=(x,z,w,d,col,h=.6)=>box(w,h,d,.08,stud(col),[x,-h/2,z],scene);
plat(RX,.3,2.4,2.0,'#f4f0ff');plat(BX,.3,2.4,2.0,'#f4f0ff');plat(RX,-SP,2.0,1.4,'#f4f0ff');plat(RX,-2*SP,2.0,1.4,'#f4f0ff');
const pad=new THREE.Group();scene.add(pad);box(2.6,.6,2.2,.08,stud('#ffd23f'),[0,-.3,0],pad);plat(BX,-LG-.4,2.6,2.2,'#ffd23f');
const pl=[0,1,2].map(i=>{const g=new THREE.Group();scene.add(g);box(1.7,.45,1.5,.1,stud('#ff4f5e'),[0,-.225,0],g);const a=mesh(new THREE.ConeGeometry(.28,.5,3),mat('#fff'),[0,.012,0],g);a.scale.set(1,1,.04);a.rotation.x=-Math.PI/2;a.castShadow=false;return g});
for(let i=0;i<3;i++)for(const k of[-.55,.55]){const r=cyl(.05,.05,SP-1.4,mat('#5b4a86'),[RX+k,-.55,-SP*(i+.5)],scene);r.rotation.x=Math.PI/2}
// blue lane: one belt from ledge to ledge
const B0=-.75,B1=-LG+.7,BL=B0-B1;const btex=tex(256,512,(c,w,h)=>{c.fillStyle='#2f6fe0';c.fillRect(0,0,w,h);c.strokeStyle='#a9d0ff';c.lineWidth=40;c.lineJoin='miter';for(let i=-1;i<3;i++){c.beginPath();c.moveTo(30,i*256+190);c.lineTo(w/2,i*256+90);c.lineTo(w-30,i*256+190);c.stroke()}});btex.wrapS=btex.wrapT=THREE.RepeatWrapping;btex.repeat.set(1,BL/3.2);
{const m=mesh(new THREE.PlaneGeometry(1.7,BL),mat('#fff',{map:btex,roughness:.7}),[BX,-.02,(B0+B1)/2],scene);m.rotation.x=-Math.PI/2;box(1.7,.36,BL,.05,mat('#24418c'),[BX,-.22,(B0+B1)/2],scene);for(const k of[-1,1])box(.16,.42,BL,.04,mat('#ffffff'),[BX+k*.95,-.16,(B0+B1)/2],scene)}
const label=(s,w,p,par=scene,col='#14121f',bg='#fff')=>{const m=mesh(new THREE.PlaneGeometry(w,w*.28),new THREE.MeshBasicMaterial({transparent:true,map:tex(800,224,(c,W,H)=>{c.fillStyle=bg;c.beginPath();c.roundRect(6,6,W-12,H-12,70);c.fill();c.fillStyle=col;c.font='140px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(s,W/2,H/2+8)})}),p,par);m.castShadow=false;return m};
const arch=(par,x,z)=>{for(const k of[-1,1])cyl(.07,.07,2.9,mat('#fff'),[x+k*1.1,1.4,z],par);label('FINISH',2.4,[x,3.05,z+.02],par,'#14121f','#ffd23f')};arch(pad,0,-.9);arch(scene,BX,-LG-1.3);label('RED',1.3,[RX,-.3,1.32],scene,'#fff','#ff4f5e');label('BLUE',1.3,[BX,-.3,1.32],scene,'#fff','#2f6fe0');
{const R=rng(8);for(let i=0;i<20;i++){const g=new THREE.Group();g.position.set((R()<.5?-1:1)*(6+R()*10),-5+R()*8,4-R()*60);scene.add(g);const m=mat('#fff3e2',{roughness:1});for(let k=0;k<4;k++)box(1.4+R(),.8+R()*.5,1.1,.25,m,[(k-1.5)*.9,R()*.4,R()*.4],g).castShadow=false}
 for(let i=0;i<14;i++)box(1+R()*1.8,1.5+R()*4,1+R()*1.8,.1,stud(['#c56bd6','#ff8f6b','#7a6bf0'][i%3]),[(R()<.5?-1:1)*(6+R()*7),-7-R()*4,-R()*46],scene)}
const runner=(col,hat,crest)=>{const A=new THREE.Group();scene.add(A);const body=new THREE.Group();A.add(body);const tm=mat(col,{roughness:.5}),pm=mat('#2d3268',{roughness:.6}),hm=mat('#ffd7a8',{roughness:.5});box(.62,.62,.36,.08,tm,[0,.88,0],body);const hd=new THREE.Group();hd.position.set(0,1.5,0);body.add(hd);box(.56,.54,.52,.13,hm,null,hd);box(.6,.2,.56,.08,mat(hat),[0,.24,0],hd);box(.1,.28,.62,.04,mat(crest),[0,.38,-.02],hd);const fc=face(hd,{z:.27,y:0,s:.75,gap:.17});
 const lim=(x,y,w,h,m)=>{const g=new THREE.Group();g.position.set(x,y,0);body.add(g);box(w,h,w,.06,m,[0,-h/2+.05,0],g);return g};return{A,body,hd,fc,la:lim(-.42,1.12,.2,.6,hm),ra:lim(.42,1.12,.2,.6,hm),ll:lim(-.17,.58,.25,.6,pm),rl:lim(.17,.58,.25,.6,pm)}};
const R1=runner('#ff4f5e','#b81f3a','#ffd23f'),B2=runner('#3d8bff','#1f3f9e','#7dffcf');const conf=confetti(scene);
// Race clock. Every platform leaves on the same six-second beat: 2 s out, 1 s stop, 2 s back, 1 s stop.
const r0=T.go+.02,TB=14,TR=18;const NEAR=1.5,TRAV=SP-3;
const off=tau=>{const u=(((tau-4)%6)+6)%6;return u<2?u/2:u<3?1:u<5?1-(u-3)/2:0};
const pz=(i,tau)=>-(i*SP+NEAR+TRAV*off(tau));
const introT=E.a+.28;const tauAt=t=>t<introT?t+13.05:t-r0; // the opening shot is the real finish, 0.95 s before Blue gets there
const slide=t=>{const u=Math.max(0,t-T.e-.55);return u<=0?0:-Math.min(9,.38*u*u)};
const hop=(a,b,k,h=.7)=>V(lerp(a.x,b.x,k),lerp(a.y,b.y,k)+4*h*k*(1-k),lerp(a.z,b.z,k));
const red=(tau)=>{if(tau<0)return{p:V(RX,0,.1),wait:tau>-.01};const i=Math.min(3,Math.floor(tau/6)),u=tau-i*6,home=V(RX,0,i?-i*SP:.1);
 if(i===3){const k=clamp(u/.45);return{p:hop(V(RX,0,pz(2,18)),V(RX,0,-LG),k),air:k<1,done:u}}
 if(i&&u<.35)return{p:hop(V(RX,0,-(i*SP-NEAR)),home,u/.35),air:1,wait:1};if(u<3.25)return{p:home,wait:1,idle:u};if(u<3.65)return{p:hop(home,V(RX,0,pz(i,tau)),(u-3.25)/.4),air:1,wait:1};return{p:V(RX,0,pz(i,tau)),wait:u<4,ride:u>=4}};
const blue=tau=>{if(tau<0)return{p:V(BX,0,.1)};if(tau<TB)return{p:V(BX,tau<.3?.5*4*(tau/.3)*(1-tau/.3):0,-LG*tau/TB*.985+.1*(1-tau/TB)),ride:1};const k=clamp((tau-TB)/.4);return{p:hop(V(BX,0,-LG*.985),V(BX,0,-LG-.35),k,.4),done:tau-TB}};
const waited=tau=>{const i=Math.min(3,Math.floor(Math.max(0,tau)/6));return i*4+(i<3?Math.min(4,Math.max(0,tau-i*6)):0)};
music('win',0,introT,.8);music('think',introT,r0,.75);music('run',r0,r0+TB,.85);music('win',r0+TB,T.l-.2,.7);music('chill',T.l-.2,T.e,.8);music('think',T.e,TL.dur,.8);
sfx(.95,'reveal',.6);sfx(1.0,'crowd',.45);sfx(introT,'rewind',.4);sfx(r0-.02,'horn',.35);for(let i=0;i<3;i++){const s=r0+i*6;sfx(s+3.25,'jump',.35);sfx(s+3.65,'step',.4);sfx(s+4,'whoosh',.6,-.3);sfx(s+6,'clunk',.45,-.3);if(i<2)sfx(s+6.35,'step',.35);sfx(s+1,'tick',.3,-.3);sfx(s+1.8,'tick',.3,-.3);sfx(s+2.6,'tick',.3,-.3)}
sfx(r0+TB,'reveal',.6);sfx(r0+TB+.05,'crowd',.4);sfx(r0+TR,'ding',.5);sfx(T.e+.55,'ratchet',.35,-.2);sfx(T.e+1.9,'fall',.4,-.5);
window.hud=(c,t,text)=>{const tau=tauAt(t);const pill=(s,x,y,bg,fg,z=54,a=1)=>{c.save();c.translate(x,y);c.scale(a,a);c.font=z+'px Lilita';const w=c.measureText(s).width+64;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-52,w+16,104,36);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-44,w,88,30);c.fill();c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 const f=(v,m)=>clamp(v,0,m).toFixed(1)+'s',dn=(v)=>v>0?1+.25*Math.max(0,1-v/.3):1;pill('RED  '+f(tau,TR),280,560,tau>=TR?'#ffd23f':'#ff4f5e',tau>=TR?'#14121f':'#fff',56,dn(tau-TR));pill('BLUE  '+f(tau,TB),800,560,tau>=TB?'#ffd23f':'#2f6fe0',tau>=TB?'#14121f':'#fff',56,dn(tau-TB));
 if(t>introT&&tau>.2&&t<T.e){pill('WAITED  '+waited(tau).toFixed(1)+'s',280,1510,'#fff','#14121f',44);pill('WAITED  0.0s',800,1510,'#fff','#14121f',44)}};
const setW=(r,o,t,sk)=>{const w=o.p;r.A.position.copy(w);r.body.position.set(0,0,0);r.hd.rotation.set(0,0,0);r.la.rotation.set(0,0,-.06);r.ra.rotation.set(0,0,.06);r.ll.rotation.set(0,0,0);r.rl.rotation.set(0,0,0);let ry=Math.PI,mh=.4,mw=1,op=1,look=[0,.1];
 if(o.air){r.la.rotation.x=r.ra.rotation.x=-2.5;r.ll.rotation.x=-.7;r.rl.rotation.x=.6}
 return{ry,mh,mw,op,look}};
const fin=(r,s,t,k)=>{r.A.rotation.y=s.ry;r.fc.set({open:s.op*blink(t,k),look:s.look,mw:s.mw,mh:s.mh})};
K.expose(t=>{
 const tau=tauAt(t),intro=t<introT;pl.forEach((g,i)=>g.position.set(RX,0,pz(i,tau)));btex.offset.y=-((tau*(LG*.985/TB))/3.2)%1;const dx=slide(t);pad.position.set(RX+dx,0,-LG);
 const o=red(tau);if(o.done!==undefined)o.p.x+=dx;const s=setW(R1,o,t);
 if(o.idle!==undefined&&tau>0){const u=o.idle;const k=ease.io(clamp((u-.35)/.3))*(1-ease.io(clamp((u-2.7)/.35)));s.ry=lerp(Math.PI,.35,k);R1.rl.rotation.x=-.25*Math.max(0,Math.sin(t*14))*k;R1.la.rotation.set(-.9*k,0,.5*k);R1.ra.rotation.set(-.9*k,0,-.5*k);s.op=lerp(1,.6,k);s.mh=.3;s.look=[Math.sin(t*2.2)*.6,.2]}
 if(o.ride){R1.body.rotation.x=0;R1.la.rotation.x=.5;R1.ra.rotation.x=.5;R1.body.position.z=0}
 if(o.done!==undefined){const k=ease.io(clamp((o.done-.4)/.4));s.ry=lerp(Math.PI,.25,k);const mv=dx<-.02;if(mv){s.op=1.4;s.mh=2.2;s.look=[-.8,-.2];R1.la.rotation.set(-1.4,0,-1.2+Math.sin(t*22)*.35);R1.ra.rotation.set(-1.4,0,1.2+Math.sin(t*22+1)*.35);R1.body.rotation.z=Math.sin(t*13)*.09}else{R1.body.rotation.z=0;s.mh=.3;s.op=.75;s.look=[.8,.1]}}else R1.body.rotation.z=0;
 fin(R1,s,t,.4);
 const b=blue(tau),q=setW(B2,b,t);if(b.ride&&tau>.3){const k=ease.io(clamp((tau-.5)/.5));q.ry=lerp(Math.PI,-.3,k);q.mw=1.4;q.mh=.7;q.look=[-.5,0];if((tau%5)>3.2&&tau>3){B2.ra.rotation.set(0,0,2.6+Math.sin(t*12)*.3)}}
 if(b.done!==undefined){q.ry=-.2;const h=b.done<2.6?Math.abs(Math.sin(b.done*8)):0;B2.body.position.y=h*.32;if(b.done<2.6){B2.la.rotation.set(0,0,-2.6);B2.ra.rotation.set(0,0,2.6);q.mh=1.6;q.mw=1.7}else{q.mw=1.4;q.mh=.7;q.look=[-.8,0];if(dx<-.1)B2.ra.rotation.set(0,0,2.6+Math.sin(t*10)*.3)}}
 fin(B2,q,t,2.3);
 conf(intro?tau-TB:t-(r0+TB),[BX,1.6,-LG]);
 // camera: follows the middle of the race, then moves in on the two finish pads
 const zs=u=>(red(u).p.z*.62+blue(u).p.z*.38);let z=0;const n=12;for(let i=0;i<n;i++)z+=zs(Math.max(0,Math.min(TR,tau)-i*.07));z/=n;const end=ease.io(seg(t,r0+TR+.1,r0+TR+1.0));
 let px=0,py=6.3,pz_=z+9.2,ly=.2,lz=z-3.2;if(intro){px=.9;py=3.0;pz_=-LG+8.2;ly=1.75;lz=-LG-.3}else if(t<r0+.8){const k=ease.io(seg(t,r0-.4,r0+.8));const pan=Math.sin(seg(t,introT+.15,T.q+.3)*Math.PI)*3.2;pz_=lerp(9.6-pan,pz_,k);py=lerp(6.6+pan*.5,py,k);lz=lerp(-3.6-pan*1.6,lz,k)}
 px=lerp(px,0,end);py=lerp(py,3.0,end);pz_=lerp(pz_,-LG+9.0,end);ly=lerp(ly,1.75,end);lz=lerp(lz,-LG-.3,end);
 cam.position.set(px,py,pz_);cam.lookAt(px*.6,ly,lz);cam.fov=54;cam.updateProjectionMatrix();cam.updateMatrixWorld();key.position.set(-6,14,lz+6);key.target.position.set(0,0,lz);
});
