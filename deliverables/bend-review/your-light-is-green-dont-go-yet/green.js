import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,person} from './kit7.js';
import TL from '../tl/green.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#58a6d8');g.addColorStop(.5,'#d9eef5');g.addColorStop(1,'#eef7f5');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#dcecf0',50,170);
const key=sun([-12,22,14],2.2,'#fff6e4',24);scene.add(new THREE.HemisphereLight('#e8f4ff','#6d6a66',.7));
const flat=(w,d,m,x,y,z)=>{const q=mesh(new THREE.PlaneGeometry(w,d),m,[x,y,z],scene);q.rotation.x=-Math.PI/2;q.castShadow=false;return q};
const asp=mat('#5a5e68',{roughness:.95}),wl=mat('#f6f2e8',{roughness:.8}),yl=mat('#ffc42e',{roughness:.8}),kerb=mat('#cfcac0',{roughness:.95});
flat(300,400,mat('#8dab84',{roughness:1}),0,-.06,-60);flat(15.4,400,asp,-2.3,0,-60);flat(300,11,asp,0,.002,-10.5);
for(let z=60;z>1.5;z-=5)flat(.13,2.4,wl,1.75,.014,z);flat(.12,60,yl,-2.05,.014,31.5);flat(.12,60,yl,-4.25,.014,31.5);for(let z=-20;z>-150;z-=5)flat(.13,2.4,wl,1.75,.014,z);flat(7.2,.42,wl,1.6,.014,.35);
for(let x=-9.2;x<5.2;x+=1.05)flat(.55,2.7,wl,x,.015,-2.5);
for(const s of[-1,1]){const x=s>0?7.4:-12;box(4,.2,70,.04,kerb,[x,.05,34.2],scene);box(4,.2,200,.04,kerb,[x,.05,-117],scene)}
box(1.7,.22,60,.05,kerb,[-3.15,.05,29.9],scene);box(1.7,.22,1.5,.05,kerb,[-3.15,.05,-3.0+.6-.1],scene); // the island in the middle
{const R=rng(21),cols=['#d98c5f','#8fb7c9','#e3c27a','#b88fc0','#7fae9a','#e9ded0'];const win=mat('#35506b',{roughness:.2});const block=(x,z0,n,dir)=>{let z=z0;for(let i=0;i<n;i++){const w=8+R()*5,h=9+R()*10;const b=box(7,h,w-.3,.08,mat(cols[Math.floor(R()*6)],{roughness:.9}),[x,h/2,z-w/2],scene);b.castShadow=false;const fx=x-Math.sign(x)*3.52;for(let f=0;f<Math.floor(h/3)-0;f++)for(let k=0;k<3;k++)box(.08,1.5,1.5,.03,win,[fx,2.0+f*3,z-w*(.2+.3*k)],scene).castShadow=false;z-=w}};block(13.6,58,6);block(-18,58,6);block(13.6,-17,9);block(-18,-17,9)}
// signals over the far side
const GL=new THREE.MeshStandardMaterial({color:'#1fe07a',emissive:'#19ff86',emissiveIntensity:2.2}),off=mat('#22262b');cyl(.14,.18,7,mat('#5b6470'),[6.0,3.5,-16.5],scene);box(7.6,.16,.16,.04,mat('#5b6470'),[2.4,6.7,-16.5],scene);for(const x of[0,3.4]){box(.75,1.9,.4,.1,mat('#1b1f26'),[x,5.75,-16.4],scene);for(let i=0;i<3;i++){const q=sph(.25,i===2?GL:off,[x,6.32-i*.57,-16.18],scene);q.scale.z=.4;q.castShadow=false}}
const glassM=new THREE.MeshPhysicalMaterial({color:'#bfe0f2',transparent:true,opacity:.24,roughness:.05,depthWrite:false});const blk=mat('#1b1c24',{roughness:.7}),rim=mat('#c9ced8',{metalness:.5,roughness:.3});
function car(col,o={}){const g=new THREE.Group();scene.add(g);const m=mat(col,{roughness:.3,metalness:.15});box(1.82,.62,4.3,.22,m,[0,.68,0],g);box(1.74,.16,4.1,.05,blk,[0,.36,0],g);
 // glass house: pillars, roof, clear glass, seats
 for(const x of[-.72,.72])for(const[z,r]of[[-1.02,-.5],[.05,0],[1.2,.35]]){const p=box(.08,.66,.1,.02,m,[x*.97,1.26,z],g);p.rotation.x=r}box(1.5,.08,1.75,.04,m,[0,1.56,.12],g);const gl=box(1.46,.56,2.1,.1,glassM,[0,1.24,.1],g);gl.castShadow=false;for(const x of[-.38,.38]){box(.46,.62,.14,.06,blk,[x,1.12,.35],g);box(.26,.18,.1,.04,blk,[x,1.5,.36],g)}
 const wh=(x,z)=>{const p=new THREE.Group();p.position.set(x,.35,z);g.add(p);const w=cyl(.35,.35,.24,blk,null,p);w.rotation.z=Math.PI/2;const r=cyl(.2,.2,.26,rim,null,p);r.rotation.z=Math.PI/2;for(let i=0;i<5;i++){const b=box(.02,.3,.05,.01,blk,[x>0?.135:-.135,0,0],p);b.rotation.x=i/5*Math.PI}return p};const fl=wh(-.86,-1.35),frw=wh(.86,-1.35);wh(-.86,1.35);wh(.86,1.35);
 const red=new THREE.MeshStandardMaterial({color:'#c81e2c',emissive:'#ff2030',emissiveIntensity:.25}),amb=new THREE.MeshStandardMaterial({color:'#d98a1a',emissive:'#ffa210',emissiveIntensity:0});for(const x of[-.7,.7]){box(.3,.18,.08,.03,red,[x,.82,2.14],g);box(.14,.18,.09,.03,amb,[x*.68,.82,2.14],g)}const side=box(.06,.12,.2,.02,amb,[-.92,.8,-1.75],g);box(.52,.16,.05,.02,mat('#fff'),[0,.62,2.16],g);
 const mir=k=>{const p=new THREE.Group();p.position.set(k*.92,1.03,-.75);g.add(p);const b=box(.3,.2,.12,.05,m,[k*.16,0,0],p);return p};const ml=mir(-1);mir(1);if(o.fold){ml.rotation.y=-1.35}
 if(o.driver){const sk=mat('#d99a72',{roughness:.6});const h=sph(.21,sk,[-.78,1.33,-.02],g);sph(.222,mat('#3a2418'),[-.765,1.375,.035],g);const bd=cyl(.18,.24,.5,mat('#ffcf3a'),[-.56,1.02,.05],g);bd.rotation.z=.55;const arm=new THREE.Group();arm.position.set(-.72,1.12,-.1);g.add(arm);const a=cyl(.065,.065,.62,mat('#ffcf3a'),[-.0,.3,0],arm);const hnd=sph(.12,sk,[0,.68,0],arm);for(let i=-1;i<2;i++)cyl(.03,.03,.16,sk,[i*.06,.8,0],arm);arm.visible=false;g.userData.arm=arm}
 return{g,fl,frw,amb,red}}
const OWN=car('#d9465a');const JX=car('#5c86d6');JX.g.position.set(-6.4,0,-22);JX.g.rotation.y=Math.PI;
// the delivery truck: white box, green cab, driver at the wheel
const TR=new THREE.Group();scene.add(TR);TR.position.set(3.5,0,.75);{const cb=mat('#2fa36b',{roughness:.35}),bx=mat('#f5f1e6',{roughness:.6});box(2.5,2.75,5.6,.1,bx,[0,2.0,5.0],TR);for(const s of[-1,1]){const m=mesh(new THREE.PlaneGeometry(4.6,1.5),new THREE.MeshBasicMaterial({transparent:true,map:tex(920,300,(c,w,h)=>{c.fillStyle='#e8703a';c.font='170px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('FRESH EGGS',w/2,h/2)})}),[s*1.262,2.1,5.0],TR);m.rotation.y=s*Math.PI/2;m.castShadow=false}
 box(2.3,1.0,1.9,.16,cb,[0,1.02,1.05],TR);box(2.24,.14,1.75,.06,cb,[0,2.62,1.12],TR);for(const x of[-1.05,1.05])for(const z of[.35,1.92])box(.12,1.2,.14,.03,cb,[x,2.02,z],TR);box(2.24,1.15,.1,.03,cb,[0,2.0,1.95],TR);for(const q of[box(2.0,1.0,.04,.01,glassM,[0,2.03,.32],TR),box(.04,1.0,1.4,.01,glassM,[-1.09,2.03,1.12],TR)])q.castShadow=false;box(2.36,.3,.2,.05,blk,[0,.5,.1],TR);for(const x of[-.85,.85])box(.32,.24,.08,.04,mat('#fff7cf',{emissive:'#fff0b0',emissiveIntensity:.4}),[x,.95,.09],TR);for(const x of[-1.08,1.08])for(const z of[1.0,5.0,6.4]){const w=cyl(.48,.48,.32,blk,[x,.48,z],TR);w.rotation.z=Math.PI/2;const r=cyl(.24,.24,.34,rim,[x,.48,z],TR);r.rotation.z=Math.PI/2}}
const drv=person({color:'#ffb52e',skin:'#8a5a3c',hair:'#e0462f',style:3});TR.add(drv.g);drv.g.position.set(-.45,1.2,1.35);drv.g.scale.setScalar(.5);drv.g.rotation.y=Math.PI;
// the driver's bonnet
const hood=new THREE.Group();scene.add(hood);{const g=new THREE.SphereGeometry(1.7,48,24,0,7,0,1.2),h=mesh(g,mat('#d9465a',{roughness:.3,metalness:.2}),[0,-2.42,-2.3],hood);h.scale.set(1.75,.66,1.3);h.castShadow=false}
// the man with his shopping
const MAN=new THREE.Group();scene.add(MAN);const man=person({color:'#7a5cc9',skin:'#f0c39c',hair:'#e6e6ea',style:0});MAN.add(man.g);man.g.scale.setScalar(.6);man.g.position.y=.34;const legs=[];for(const k of[-1,1]){const g=new THREE.Group();g.position.set(k*.15,.58,0);MAN.add(g);cyl(.09,.08,.46,mat('#4b5568'),[0,-.22,0],g);const s=sph(.13,mat('#3a2418'),[0,-.5,.06],g);s.scale.set(.95,.6,1.5);legs.push(g)}
{const m=mat('#e6e6ea');for(const s of[-1,1]){const e=sph(.12,m,[s*.13,-.12,.52],man.head);e.scale.set(1.3,.5,.6);e.rotation.z=-s*.3}}
const bag=new THREE.Group();man.b.add(bag);bag.position.set(.05,.78,.62);box(.62,.72,.42,.05,mat('#d8a566',{roughness:.9}),null,bag);const bg=cyl(.09,.09,.9,mat('#e3a24a',{roughness:.7}),[.14,.5,0],bag);bg.rotation.z=-.25;for(let i=0;i<3;i++)sph(.14,mat(['#ff9a2e','#ff9a2e','#e23b3b'][i]),[-.2+i*.13,.4,.08-(i%2)*.12],bag);{const l=mesh(new THREE.ConeGeometry(.16,.5,10),mat('#58b04c'),[-.16,.58,-.08],bag);l.rotation.z=.2}
// timeline
const rw=T.b-.2,fz=T.q-.1,go=T.r-.1,top=T.s-.15,drive=T.w-.2,FZ=12;
const roll=u=>u<.35?FZ-6*u:u<2.2?(x=>FZ-2.1-6*x+6/3.7*x*x)(u-.35):4.35;
const camZ=t=>t<rw?roll(t+.1):t<fz?FZ+2.4*(fz-t):t<go?FZ:t<top?roll(t-go):4.35;const frozen=t=>t>=fz&&t<go;const spd=t=>Math.max(0,(camZ(Math.max(0,t-.03))-camZ(t))/.03);
const mu=t=>t<rw?t+1.05:t<fz?0:t<go?0:t<top?t-go+.75:t<drive?0:t-drive+2.5; // seconds the man has walked
const MX=t=>Math.max(-3.15,4.15-1.35*mu(t));const arr=drive-1.9+(3.35+3.15)/1.35;
music('tense',0,rw,.9);music('drive',rw,T.c,.75);music('think',T.c,T.q-.1,.8);music('tense',fz,go,.95);music('think',go,T.e-.1,.85);music('chill',T.e-.1,TL.dur,.9);
sfx(.02,'skid',.5,0,1.4);sfx(rw-.05,'rewind',.45);sfx(rw+.3,'engine',.35,0,fz-rw-.4);sfx(T.a+.3,'ding',.25);sfx(T.b+1.9,'pop',.3,.4);sfx(T.c+1.7,'buzz',.3,.3);sfx(fz,'tape',.6);ticks(E.q+.15,3);sfx(go,'skid',.4,0,1.2);sfx(T.r+.4,'reveal',.5,.2);sfx(top,'whoosh',.4);sfx(T.s+.25,'ding',.4,.3);sfx(T.s+1.55,'buzz',.35,-.2);sfx(drive,'whoosh',.35);sfx(E.w-.5,'ding',.4);sfx(T.f+.2,'whoosh',.3,.3);sfx(T.f+1.8,'pop',.4,.3);sfx(E.e+.1,'ding',.45,-.3);
window.hud=(c,t,text)=>{const tp=t>top&&t<drive;if(frozen(t)){c.fillStyle='rgba(20,24,60,.10)';c.fillRect(0,0,1080,1920)}const P=v=>K.project(v),a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));
 const mode=tp?'TOP VIEW':frozen(t)?'PAUSED':t>rw&&t<fz?'HALF SPEED':Math.round(spd(t)*2.237)+' MPH';c.save();c.font='34px Lilita';c.textAlign='left';c.fillStyle='rgba(12,12,20,.6)';c.beginPath();c.roundRect(50,1450,mode==='HALF SPEED'?500:430,66,18);c.fill();c.fillStyle='#fff';c.fillText('SIMULATION  ·  '+mode,76,1495);c.restore();
 countdown(c,t,E.q+.15,3,540,1270,text,110);
 const line=(p,q,col,k,dash)=>{if(k<=0)return;const A=P(p),B=P(q);c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',26],[col,15]]){c.strokeStyle=cc;c.lineWidth=w;if(dash)c.setLineDash([34,30]);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(lerp(A[0],B[0],k),lerp(A[1],B[1],k));c.stroke()}c.restore()};
 const ring=(v,rx,ry,col,t0)=>{if(t<t0)return;const[X,Y]=P(v),k=ease.out(clamp((t-t0)/.35));c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',24],[col,13]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.ellipse(X,Y,rx,ry,0,-1.6,-1.6+6.3*k);c.stroke()}c.restore()};
 if(t>T.c+1.7&&t<T.r-.1){const q=P(V(3.3,3.7,3));text(t<T.q?'0 MPH':'WHY?',Math.min(q[0]-20,850),Math.max(q[1]-60,t<T.q?600:420),t<T.q?92:130,'#ffd23f',a(t<T.q?T.c+1.7:T.q+.2))}
 if(tp){line(V(3.1,2.6,1.9),V(MAN.position.x-.0,1.6,-2.3),'#35d07a',seg(t,T.s+.1,T.s+.45));const k=seg(t,T.s+1.4,T.s+1.8);line(V(0,1.7,FZ-1),V(2.35,1.7,2.4),'#ff4b4b',k,1);if(k>=1){const q=P(V(2.35,1.7,2.4));c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',34],['#ff4b4b',20]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.moveTo(q[0]-34,q[1]-34);c.lineTo(q[0]+34,q[1]+34);c.moveTo(q[0]+34,q[1]-34);c.lineTo(q[0]-34,q[1]+34);c.stroke()}c.restore()}
  const y=P(V(0,1.6,FZ+1.2));text('YOU',y[0]-190,Math.min(y[1],1690),74,'#fff',a(top+.2));const m=P(V(MAN.position.x,1.6,-2.4));text('HIM',m[0]+135,m[1],74,'#fff',a(top+.2))}
 if(t>drive+.3&&t<T.f-.05){const ok=t>E.w-.55;text(ok?'CLEAR':'CLEAR?',540,1640,120,ok?'#5ff0a0':'#ffd23f',a(ok?E.w-.55:drive+.4))}
 if(t>T.f+1.75&&t<T.e-.15){ring(V(3.0,2.2,2.05),190,170,'#ffd23f',T.f+1.75)}};
K.expose(t=>{const tp=t>top&&t<drive,x=MX(t),walk=mu(t)>0&&x>-3.14&&!tp,wv=t>E.e-.2;
 MAN.visible=mu(t)>0||tp||t>=fz;MAN.position.set(x,x<-2.3?.16:0,-2.35);MAN.rotation.y=x<=-3.14?lerp(-Math.PI/2,.35,ease.io(seg(t,T.e-.5,T.e))):-Math.PI/2+(t<rw&&t>.7?.55:0);legs.forEach((l,i)=>l.rotation.x=walk?Math.sin(t*8.5+i*Math.PI)*.55:0);
 man.set({t,seed:.7,look:t<rw?[.3,.05]:wv?[0,.1]:[0,.1],mood:t<rw&&t>.7?2:1,open:t<rw&&t>.7?1.35:1,arms:wv?[2.5+.3*Math.sin(t*11),.15]:[.15,.15],fwd:wv?[0,1.25]:[1.25,1.25],mw:wv?1.6:1.1,mh:wv?.8:undefined,turn:t<rw&&t>.7?.5:0});
 drv.set({t,seed:1.2,look:[clamp((3-x)*.18,-.3,.8),0],turn:clamp((3-x)*.14,-.2,.75),mood:1,arms:[.5,.5],fwd:[1.1,1.1],nod:t>T.f+2&&t<T.e?.14*Math.sin(t*8):0});
 const z=camZ(t),mv=!frozen(t)&&spd(t)>.3,b=mv?Math.sin(t*21)*.01:0,dv=t<rw?.03*Math.sin(clamp((t+.1)/2.2)*Math.PI):t>go&&t<top?.03*Math.sin(clamp((t-go)/2.2)*Math.PI):0;OWN.g.visible=tp;OWN.g.position.set(0,0,FZ+1);
 const zz=z;
 if(tp){const p=seg(t,top,drive);cam.position.set(1.5,28-p*.8,4.6);cam.up.set(0,1,0);cam.lookAt(1.5,0,2.4);cam.fov=46;hood.visible=false}
 else{const L=kf(t,[[0,[-.07,-.05,52]],[1.6,[-.06,-.06,50]],[rw,[-.06,-.06,50]],[rw+.01,[-.06,.0,56]],[T.c,[-.06,.0,54]],[T.c+1.4,[-.16,.0,40]],[fz,[-.14,.0,40]],[go-.1,[-.13,.0,38]],[go+.4,[-.09,-.05,50]],[top,[-.13,-.06,50]],[drive,[.0,-.05,56]],[T.f-.1,[.1,-.05,56]],[T.f+.8,[-.96,.1,44]],[T.f+1.7,[-.98,.1,40]],[T.e-.35,[-.98,.1,39]],[T.e+.25,[.3,-.04,40]],[E.e+.9,[.3,-.04,36]],[TL.dur,[.31,-.04,33]]]);
 cam.position.set(-.4,1.75+b,zz);cam.rotation.set(L[1]-dv,L[0],0,'YXZ');cam.fov=L[2];hood.position.copy(cam.position);hood.rotation.set(-.04,0,0);hood.visible=cam.fov>45&&Math.abs(L[0])<.5}
 cam.updateProjectionMatrix();cam.updateMatrixWorld();key.position.set(-12,22,zz+4);key.target.position.set(0,0,zz-8);key.target.updateMatrixWorld();
});
