import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,rng,shake,tex} from './common.js';
import * as C from 'cannon-es';
const V=(...a)=>new THREE.Vector3(...a);
const K=setup({dur:22.8,env:.5,exposure:1.05,captions:[
 {t0:.0,t1:.62,s:'One bag of chips…',size:92},
 {t0:.62,t1:1.9,s:'*STUCK!*',size:150},
 {t0:1.9,t1:3.5,s:'Shaking it?\n*Nope.*'},
 {t0:3.5,t1:4.9,s:'The customer\n*gave up*'},
 {t0:4.9,t1:6.6,s:'So the *night shift*\nclocks in'},
 {t0:6.6,t1:8.6,s:'Plan A: *candy*'},
 {t0:8.6,t1:10.1,s:'Plan B: *donut*'},
 {t0:10.1,t1:11.6,s:'Now *two* are stuck'},
 {t0:11.6,t1:13.9,s:'Plan C:\n*EVERYBODY*',size:112},
 {t0:14.0,t1:15.6,s:'*JUMP!*',size:160},
 {t0:16.95,t1:18.4,s:'*Everybody*\nmade it!'},
 {t0:18.75,t1:20.2,s:'Except\nthe *chips*.',size:112},
 {t0:21.0,t1:23,s:'…*seriously?*',size:120}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#120d24');
const key=sun([-3.5,8,13],2.6,'#fff4e0',7);const hemi=new THREE.HemisphereLight('#dfe8ff','#7a5a9a',.9);scene.add(hemi);
const glow=new THREE.PointLight('#ffdf9a',0,9,1.5);glow.position.set(0,-2.6,3);scene.add(glow);
// machine
const SY=[2.6,.5,-1.6],CX=[-1.45,0,1.45],FL=-4.0;
const M_=new THREE.Group();scene.add(M_);
const red=mat('#e8344e',{roughness:.3}),inner=mat('#8cc3f7',{roughness:.6}),steel=mat('#c9d0de',{metalness:.7,roughness:.3});
box(5.0,11.6,.2,.05,inner,[0,.6,-2.5],M_);for(const k of[-1,1]){box(.8,12,4.6,.2,red,[k*2.72,.6,-.4],M_);const st=box(.07,8.4,.07,.03,new THREE.MeshBasicMaterial({color:'#fff6d8'}),[k*2.26,.5,.9],M_);st.castShadow=false;M_['s'+k]=st}
box(6.4,1.3,4.6,.2,red,[0,5.75,-.4],M_);box(6.4,.9,4.6,.15,red,[0,FL-.55,-.4],M_);
SY.forEach((y,r)=>{box(4.6,.14,2.4,.04,mat('#f7f9ff',{roughness:.4}),[0,y-.07,-1.25],M_);box(4.6,.34,.1,.03,mat('#38456b'),[0,y-.13,-.02],M_);CX.forEach((x,c)=>{const l=mesh(new THREE.PlaneGeometry(.62,.24),mat('#fff',{map:tex(256,100,(g,w,h)=>{g.fillStyle='#ffe07a';g.fillRect(0,0,w,h);g.fillStyle='#2a2140';g.font='78px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText('ABC'[r]+(c+1),w/2,h/2+4)})}),[x,y-.13,.04],M_)})});
const coils=[];SY.forEach((y,r)=>CX.forEach((x,c)=>{const pts=[];for(let i=0;i<=120;i++){const a=i/120*Math.PI*2*4;pts.push(V(Math.cos(a)*.52,Math.sin(a)*.52,-i/120*1.9))}const m=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),180,.028,8),steel,[x,y+.56,-.25],M_);coils.push(m)}));
// tray at the bottom
box(4.7,.8,.16,.06,mat('#3a3358',{roughness:.35}),[0,FL+.05,1.75],M_);box(1.7,.36,.08,.05,mat('#ffcf3f'),[0,FL+.08,1.85],M_);{const p=mesh(new THREE.PlaneGeometry(1.5,.3),new THREE.MeshBasicMaterial({transparent:true,map:tex(500,100,(g,w,h)=>{g.fillStyle='#2a2140';g.font='84px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText('PUSH',w/2,h/2+4)})}),[0,FL+.08,1.9],M_);p.castShadow=false}
const glass=mesh(new THREE.PlaneGeometry(4.7,9.4),new THREE.MeshBasicMaterial({transparent:true,opacity:.1,depthWrite:false,map:tex(256,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.moveTo(20,h);g.lineTo(150,0);g.lineTo(210,0);g.lineTo(80,h);g.fill();g.beginPath();g.moveTo(110,h);g.lineTo(230,0);g.lineTo(250,0);g.lineTo(130,h);g.fill()})}),[0,.7,1.72],M_);glass.castShadow=glass.receiveShadow=false;
// --- snacks (centre at 0, half-height hh)
const lbl=(bg,fg,t,s=90,fn)=>tex(512,256,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);fn&&fn(c,w,h);c.fillStyle=fg;c.font=s+'px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2)});
const plate=(t,fg,w,h,pos,par)=>{const p=mesh(new THREE.PlaneGeometry(w,h),mat('#fff',{transparent:true,map:tex(512,Math.round(512*h/w),(c,W,H)=>{c.fillStyle=fg;c.font=`${H*.85}px Lilita`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,H/2+4)})}),pos,par);p.castShadow=false;return p};
function bag(){const g=new THREE.Group();const G=new THREE.BoxGeometry(1.15,1.45,.6,30,36,8),p=G.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const u=Math.abs(y)/.725,v=Math.abs(x)/.575;const b=Math.sqrt(Math.max(0,1-u**3.2))*Math.sqrt(Math.max(0,1-v**4*.8));z*=b*1.15+.05;x*=1-.07*(1-u*u)+.015*Math.sin(y*40)*(u>.85?1:0);p.setXYZ(i,x,y+(u>.95?Math.sin(x*42)*.018:0),z)}G.computeVertexNormals();mesh(G,mat('#ffb81c',{roughness:.28,metalness:.12}),null,g);for(const k of[-1,1])box(1.17,.13,.05,.02,mat('#e8344e',{roughness:.3}),[0,k*.68,0],g);plate('CHIPS','#d32640',.85,.3,[0,-.33,.415],g);return{g,f:face(g,{y:.2,z:.33,s:1.05}),hh:.72,shape:[.52,.68,.27]}}
function donut(){const g=new THREE.Group();const b=mesh(new THREE.TorusGeometry(.36,.22,28,64),mat('#e3a55c'),null,g);b.scale.z=.9;const ic=mesh(new THREE.TorusGeometry(.36,.215,28,64),mat('#ff7fb8',{roughness:.2}),[0,0,.05],g);ic.scale.z=.9;const R=rng(5);for(let i=0;i<34;i++){const a=R()*6.28,q=(R()-.5)*1.7;const rr=.36+Math.sin(q)*.2,z=.05+Math.cos(q)*.2;if(Math.abs(a-1.57)<.75)continue;const s=cap(.018,.06,mat(['#fff','#ffe14d','#6ad1ff','#8bff9a'][i%4]),[Math.cos(a)*rr,Math.sin(a)*rr,z],g);s.rotation.set(R()*3,R()*3,R()*3)}return{g,f:face(g,{y:.37,z:.24,s:.9,mouth:false}),hh:.58,shape:[.5,.5,.2]}}
function candy(){const g=new THREE.Group();sph(.33,mat('#b04dff',{roughness:.15}),null,g);for(let i=0;i<3;i++){const t=mesh(new THREE.TorusGeometry(.325,.03,10,40),mat('#ffd6ff',{roughness:.2}),null,g);t.rotation.y=Math.PI/2;t.rotation.x=.0;t.position.x=0;t.scale.setScalar([1,.8,.8][i]);t.position.x=[0,.2,-.2][i]}for(const k of[-1,1]){const c=mesh(new THREE.ConeGeometry(.22,.28,16),mat('#d99bff',{roughness:.25}),[k*.42,0,0],g);c.rotation.z=k*Math.PI/2}return{g,f:face(g,{y:.05,z:.3,s:.75,gap:.18}),hh:.34,shape:[.42,.3,.3]}}
function gummy(){const g=new THREE.Group();const m=mat('#4fdc5a',{roughness:.12,emissive:'#0d5c1c',emissiveIntensity:.5});sph(.33,m,[0,.3,0],g);for(const k of[-1,1]){sph(.12,m,[k*.24,.58,0],g);sph(.13,m,[k*.33,-.05,.12],g);sph(.16,m,[k*.2,-.48,.12],g)}const b=sph(.36,m,[0,-.2,0],g);b.scale.y=1.05;return{g,f:face(g,{y:.36,z:.29,s:.82}),hh:.62,shape:[.36,.6,.3]}}
function cookie(){const g=new THREE.Group();const c=cyl(.52,.52,.2,mat('#d99a55',{roughness:.7}),null,g);c.rotation.x=Math.PI/2;const R=rng(6);for(let i=0;i<13;i++){const a=i*2.4,r=.13+.035*i;const y=Math.sin(a)*r;if(y>-.05&&y<.3&&Math.abs(Math.cos(a)*r)<.33)continue;sph(.06,mat('#4a2a1a'),[Math.cos(a)*r,y,.1],g)}return{g,f:face(g,{y:.14,z:.11,s:.95}),hh:.52,shape:[.45,.45,.12]}}
function soda(){const g=new THREE.Group();const c=cyl(.36,.36,1.0,mat('#fff',{roughness:.22,metalness:.2,map:tex(1024,512,(c,w,h)=>{c.fillStyle='#2378ff';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,330,w,20);c.font='120px Lilita';c.textAlign='center';for(let i=0;i<5;i++)c.fillText('POP',w*(i*.25),460)})}),null,g);cyl(.3,.36,.09,steel,[0,.54,0],g);cyl(.36,.3,.09,steel,[0,-.54,0],g);return{g,f:face(g,{y:.17,z:.35,s:.95,gap:.155}),hh:.58,shape:[.33,.56,.33]}}
function popcorn(){const g=new THREE.Group();const b=mesh(new THREE.CylinderGeometry(.56,.44,.85,4,1),mat('#fff',{roughness:.5,map:tex(512,128,(c,w,h)=>{for(let i=0;i<16;i++){c.fillStyle=i%2?'#fff':'#ff3d4f';c.fillRect(i*32,0,32,h)}})}),[0,-.15,0],g);b.rotation.y=Math.PI/4;const R=rng(7);for(let i=0;i<24;i++)sph(.11+R()*.05,mat(i%3?'#fff4cf':'#ffe08a',{roughness:.8}),[(R()-.5)*.72,.3+R()*.22,(R()-.5)*.6],g);const f=face(g,{y:-.05,z:.385,s:.9});return{g,f,hh:.58,shape:[.4,.55,.36]}}
function choc(){const g=new THREE.Group();box(.72,.75,.24,.05,mat('#7b3ff2',{roughness:.25}),[0,-.2,0],g);const cm=mat('#5b2f1a',{roughness:.35});box(.66,.5,.2,.04,cm,[0,.33,0],g);for(const x of[-.16,.16])box(.28,.2,.06,.03,cm,[x,.44,.1],g);plate('CHOCO','#ffe07a',.6,.2,[0,-.4,.13],g);return{g,f:face(g,{y:.0,z:.12,s:.85}),hh:.58,shape:[.35,.56,.13]}}
function juice(){const g=new THREE.Group();box(.72,.95,.5,.04,mat('#ff8a1f',{roughness:.35}),[0,-.05,0],g);box(.74,.2,.52,.03,mat('#fff'),[0,-.38,0],g);const s=cyl(.035,.035,.42,mat('#fff'),[.18,.55,0],g);s.rotation.z=-.25;plate('JUICE','#ff6a00',.55,.17,[0,-.38,.265],g);return{g,f:face(g,{y:.12,z:.25,s:.9}),hh:.53,shape:[.36,.5,.25]}}
const at=(mk,r,c)=>{const s=mk();s.home=V(CX[c],SY[r]+s.hh,-.55);scene.add(s.g);return s};
const candyS=at(candy,0,0),chips=at(bag,0,1),donutS=at(donut,0,2),gum=at(gummy,1,0),cook=at(cookie,1,1),pop=at(soda,1,2),corn=at(popcorn,2,0),cho=at(choc,2,1),jui=at(juice,2,2);
const crew=[candyS,chips,donutS,gum,cook,pop,corn,cho,jui];crew.forEach((s,i)=>s.i=i);
// extra snacks that join the avalanche
const ex=[];{const R=rng(17),mk=[candy,donut,cookie,gummy,juice,choc,soda];for(let i=0;i<21;i++){const s=mk[i%7]();const k=.68+R()*.16;s.g.scale.setScalar(k);s.k=k;s.x=(R()-.5)*3.4;s.t=14.7+i*.075;scene.add(s.g);ex.push(s)}}
// --- physics, precomputed
const J=14.0,DROP=20.25,JAM={p:V(.05,1.28,.72),r:[.1,0,.3]},DJAM={p:V(.42,1.95,.86),r:[.25,.1,-.55]};
const HOP=.32,jt=s=>J+[0,0,0,.05,.55,0,.22,.38,.3][s.i];
const TR=new Map(),EV=[];{
 const w=new C.World({gravity:new C.Vec3(0,-13,0)});w.allowSleep=true;w.solver.iterations=20;w.defaultContactMaterial.friction=.35;w.defaultContactMaterial.restitution=.28;
 const wall=(x,y,z,a,b,c)=>{const o=new C.Body({mass:0,shape:new C.Box(new C.Vec3(a,b,c))});o.position.set(x,y,z);w.addBody(o)};
 wall(0,FL-1,0,5,1,6);wall(0,2,2.1,5,14,.42);wall(-3.25,2,0,1,14,6);wall(3.25,2,0,1,14,6);
 SY.forEach(y=>wall(0,y-.1,-1.55,3,.12,1.45));wall(0,2,-1.6,3,0.01,.01);wall(0,-3,-2.6,4,2,.9);
 const eul=(b,r)=>b.quaternion.setFromEuler(...r);
 const add=(s,p,r,t,v=[0,0,0],av=[0,0,0])=>{const k=s.k||1;const b=new C.Body({mass:1*k,shape:new C.Box(new C.Vec3(...s.shape.map(x=>x*k))),linearDamping:.05,angularDamping:.25});b.angularFactor.set(.25,.25,1);if(s===chips){b.angularFactor.set(0,0,1);b.linearFactor.set(1,1,0)}b.position.set(p.x,p.y,p.z);eul(b,r);s.b=b;s.st=t;s.v=v;s.av=av;TR.set(s,[])};
 const R=rng(3);
 add(candyS,V(-1.5,FL+.3,.75),[0,0,.3],J);
 add(chips,JAM.p,JAM.r,DROP,[0,-.5,0],[0,0,-.9]);const hold=new C.Body({mass:0});hold.addShape(new C.Sphere(.5),new C.Vec3(0,.12,0));hold.addShape(new C.Sphere(.5),new C.Vec3(0,-.25,0));hold.position.set(JAM.p.x,JAM.p.y,JAM.p.z);w.addBody(hold);add(donutS,DJAM.p,DJAM.r,J+.4,[1,1,0],[0,0,-3]);
 for(const s of[gum,cook,pop,corn,cho,jui])add(s,V(s.home.x,s.home.y+.25,.62),[0,0,0],jt(s)+HOP,[-s.home.x*.5+(R()-.5),1.2,.2],[(R()-.5)*1.5,(R()-.5)*1,(R()-.5)*4]);
 for(const s of ex)add(s,V(s.x,6.3,.6),[R()*.6,R()*.6-.3,R()*6],s.t,[0,-3,0],[0,0,(R()-.5)*6]);
 const all=[...crew,...ex],H=1/240;let last=0;
 for(let n=0;n<=(22.4-J)*240;n++){const t=J+n*H;for(const s of all)if(!s.on&&t>=s.st){s.on=1;if(s===chips)w.removeBody(hold);s.b.velocity.set(...s.v);s.b.angularVelocity.set(...s.av);w.addBody(s.b);s.b.addEventListener('collide',e=>{const v=Math.abs(e.contact.getImpactVelocityAlongNormal());if(v>2.2)EV.push([+(w.T).toFixed(3),+v.toFixed(2),s.i??9])})}
  w.T=t;if(n)w.step(H);if(n%4==0)for(const s of all)TR.get(s).push([...s.b.position.toArray(),...s.b.quaternion.toArray()])}
}
window.EVENTS=EV;
const applyTR=(s,t)=>{const a=TR.get(s),f=(t-J)*60,i=Math.min(a.length-2,Math.floor(f)),k=clamp(f-i);const A=a[i],B=a[i+1];s.g.position.set(lerp(A[0],B[0],k),lerp(A[1],B[1],k),lerp(A[2],B[2],k));s.g.quaternion.set(A[3],A[4],A[5],A[6]).slerp(new THREE.Quaternion(B[3],B[4],B[5],B[6]),k)};
const bl=(t,i)=>{const x=(t+i*.83)%3.1;return x<.12?.1:1};
window.warp=T=>T<14.2?T:kf(T,[[14.2,14.2],[15.4,14.75,'lin'],[22.8,22.15,'lin']]);
K.expose(t=>{
 const dark=clamp((t-3.9)/.25)*(1-.0)*(t>18.3?1-clamp((t-18.3)/.15):1);const fl=t>3.7&&t<4.15?(Math.sin(t*70)>0?1:.35):1;const L=lerp(1,.32,dark)*fl;
 key.intensity=2.6*L;key.color.set(dark>.5?'#9fb4ff':'#fff4e0');hemi.intensity=lerp(.95,.45,dark)*fl;scene.environmentIntensity=lerp(.5,.25,dark)*fl;for(const k of[-1,1])M_['s'+k].material.color.set(dark>.5||fl<1?'#5a5f8a':'#fff6d8');
 glow.intensity=0;
 // machine shake (customer)
 const cs=t>1.95&&t<3.5?Math.sin((t-1.95)*26)*.13*Math.sin(clamp((t-1.95)/1.55)*Math.PI):0;M_.position.x=cs;M_.rotation.z=cs*.12;
 coils[1].rotation.z=-kf(t,[[0,0],[.45,2.5,'lin']]);
 const awake=i=>t>4.9+i*.09;
 crew.forEach((s,i)=>{const g=s.g;g.scale.set(1,1,1);const idle=Math.sin(t*3+i)*.02;
  let open=awake(i)?bl(t,i)*1.1:.09,look=[0,0],mw=1,mh=.4;
  if(s===chips){open=t<.62?1.2:1.35*bl(t,1);mw=1.2;mh=1.5}
  if(t<J||(t<s.st&&s!==chips&&s!==donutS&&s!==candyS)){
   g.position.copy(s.home);g.position.x+=cs;g.rotation.set(0,0,0);
   if(awake(i)&&s!==chips){const w=clamp((t-4.9-i*.09)/.3);g.position.y+=Math.sin(w*Math.PI)*.16;look=[Math.sign(chips.g.position.x-g.position.x)*(Math.abs(s.home.x)>.1?1:0),clamp((1.3-s.home.y)/1.5,-1,1)]}
   if(t>11.6&&s!==chips&&s!==donutS&&s!==candyS){const k=clamp((t-11.8-i*.12)/.9);g.position.z=lerp(-.55,-.12,k);g.position.y+=Math.abs(Math.sin(k*Math.PI*3))*.1;const c=clamp((t-13.4)/.5);g.scale.set(1+c*.13,1-c*.2,1+c*.1);g.position.y-=c*.2*s.hh;open=k>=1?.75:1;mw=1.5;mh=.4;
    const h=(t-jt(s))/HOP;if(h>0){g.scale.set(1,1,1);g.position.set(s.home.x,s.home.y+.25*h+Math.sin(h*Math.PI)*.35,lerp(-.12,.62,h));open=1.4;mh=1.6}}
  }else applyTR(s,t);
  if(s===chips&&t<DROP){const f=clamp(t/.56);if(t<.56){g.position.set(0,kf(t,[[0,3.32],[.16,3.3],[.56,1.28,'in']]),kf(t,[[0,-.15],[.2,.72,'lin']]));g.rotation.set(kf(t,[[0,.0],[.3,.5],[.56,.1]]),0,kf(t,[[.16,0],[.56,.3,'in']]))}else{const q=Math.exp(-(t-.56)*6)*Math.sin((t-.56)*30)*.13;g.position.copy(JAM.p);g.position.x+=cs*.8;g.rotation.set(JAM.r[0],0,JAM.r[2]+q+cs*.7);const sq=Math.exp(-(t-.56)*9);g.scale.set(1+.14*sq,1-.16*sq,1);
    const h1=t-7.55,h2=t-9.62;if(h1>0)g.rotation.z+=Math.exp(-h1*5)*Math.sin(h1*26)*.12;if(h2>0){g.rotation.z+=Math.exp(-h2*5)*Math.sin(h2*24)*.14;g.position.y-=.05}
    look=t<4.9?[Math.sin(t*3),.2]:t<7.4?[-.8,1]:t<8.6?[-.9,-.6]:t<11.6?[.8,1]:[Math.sin(t*4),-.3];if(t>14.4&&t<16.6)g.rotation.z+=Math.sin(t*31)*.05;if(t>16.7){look=t<18.7?[0,-1]:t<19.5?[.8*Math.sin((t-18.7)*9),-.7]:[0,.1];open=(t>19.5?.8:1.1)*bl(t,1);mh=.35;mw=1.4}if(t>20)g.rotation.z+=Math.sin(t*50)*.03}}
  if(s===candyS&&t>6.6&&t<J){const p=kf(t,[[6.6,[-1.45,2.94,-.55]],[7.0,[-1.3,2.94,.1]],[7.1,[-1.25,2.85,.4]]]);if(t<7.1){g.position.set(...p);g.position.y+=Math.abs(Math.sin((t-6.6)*12))*.12}else if(t<7.55){const k=(t-7.1)/.45;g.position.set(lerp(-1.25,-.3,k),2.85+1.3*k-2.1*k*k,lerp(.4,.85,k));g.rotation.z=-k*3}else{const k=t-7.55;const x=Math.max(-1.5,-.3-k*1.5);let y=2.05+3.4*k-6*k*k;const y0=FL+.3;const tl=1.35;if(k>tl){const m=k-tl;y=y0+Math.abs(Math.sin(m*8))*.55*Math.exp(-m*3)}g.position.set(x,Math.max(y0,y),lerp(.85,.75,clamp(k)));g.rotation.z=-3+Math.min(k,1.6)*(3.3/1.6)+Math.max(0,1.6-k)*2-0}open=1.3;mh=1.4;look=[.8,-.4]}
  if(s===candyS&&t>10&&t<J){open=bl(t,0);look=[1,1];mh=.4}
  if(s===donutS&&t>8.6&&t<J){if(t<9.25){const k=clamp((t-8.6)/.65);g.position.set(lerp(1.45,1.1,k),s.home.y,lerp(-.55,.8,k));g.rotation.z=k*.9}else if(t<9.62){const k=(t-9.25)/.37;g.position.set(lerp(1.1,DJAM.p.x,k),lerp(s.home.y,DJAM.p.y,k*k)+Math.sin(k*Math.PI)*.3,lerp(.8,DJAM.p.z,k));g.rotation.set(DJAM.r[0]*k,DJAM.r[1]*k,lerp(.9,-.55,k))}else{const k=t-9.62,q=Math.exp(-k*5)*Math.sin(k*24)*.2;g.position.copy(DJAM.p);g.position.y-=.05;g.rotation.set(DJAM.r[0],DJAM.r[1],DJAM.r[2]+q)}look=t>9.9?[0,-.1]:[-.8,-.8];open=t>9.9&&t<11.6?.5*bl(t,2):1.3}
  if(t>=J+.3&&s!==chips){open=1.35;mh=1.6;mw=1.3;if(t>16.6){open=bl(t,i)*1.05;mw=2.1;mh=.45}if(t>18.3){look=[0,1];mw=1;mh=.5}if(t>20.7){open=.5;look=[0,0];mw=1.6;mh=.22}}if(s===chips&&t>=DROP){open=1.4;mh=1.6;if(t>20.95){open=bl(t,3);mw=2.2;mh=.5}}
  s.f.set({open,look,mw,mh})});
 ex.forEach((s,i)=>{s.g.visible=t>=s.st;if(t>=J)applyTR(s,t);let open=1.3,mh=1.5,mw=1.2;if(t>16.8){open=bl(t,i+4);mw=2;mh=.45}let look=[0,0];if(t>18.3){look=[0,1];mw=1;mh=.5}if(t>20.7){open=.5;look=[0,0];mw=1.6;mh=.22}s.f.set({open,mw,mh,look})});
 const E=dark*(t>4.9?1:0);[...crew,...ex].forEach(s=>{s.f.wm.emissive.set('#ffffff');s.f.wm.emissiveIntensity=.55*E});
 // camera
 let a=t>.56&&t<.9?.09*(1-(t-.56)/.34):0;a+=cs*.0;if(t>14.4&&t<16.8)a=.035;const[sx,sy]=shake(t,a,58);
 const k=kf(t,[[0,[0,1.9,9.6]],[.56,[0,1.5,9.4]],[1.7,[0,.75,13.2]],[4.9,[0,.75,13.2]],[6.6,[-.2,1.4,11.2]],[7.55,[-.1,1.3,10.6]],[8.4,[-.1,.6,12.2]],[9.3,[.15,1.4,10.4]],[11.4,[.1,1.45,10]],[12,[0,.6,13.2]],[14.4,[0,.6,13.2]],[15.8,[0,-1.1,11.2]],[17.0,[0,-2.5,8.8]],[18.3,[0,-2.55,8.5]],[18.9,[0,1.15,9]],[20.2,[0,1.3,7.8]],[20.75,[0,-1.3,10]],[22.15,[0,-1.35,9.4]]]);
 cam.position.set(k[0]+sx,k[1]+sy+.3,k[2]);cam.lookAt(k[0]+sx,k[1]+sy,.3);
});
