import {THREE,setup,mat,mesh,box,cyl,cap,face,kf,clamp,lerp,ease,rng,shake} from './common.js';
import {gummy,donut,cookie,bag,soda,arms,brows,kitchen,windowBox,steel,V,bl,seg,hop,wob} from './cast.js';
const D=31.6,CY=250;
const K=setup({dur:D,env:.4,exposure:.95,captions:[
 {t0:.35,t1:1.9,s:'*Nope.*',size:150,y:CY},{t0:2.1,t1:4.1,s:'Everyone else\n*popped*',y:CY},{t0:4.4,t1:6.3,s:'More *heat?*',size:120,y:CY},{t0:7.0,t1:8.7,s:'Still *nope.*',size:130,y:CY},
 {t0:12.6,t1:15.6,s:'Not stubborn.\nJust *scared.*',y:CY},{t0:18.7,t1:21.1,s:'“I popped\n*weird* too.”',y:CY},{t0:22.3,t1:24.1,s:'Okay. *Ready.*',size:120,y:CY},{t0:27.0,t1:27.9,s:'*POP!*',size:210,y:CY},{t0:28.7,t1:31.6,s:'Worth the *wait*',size:120,y:CY}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#2b2350');
const key=sun([-5,11,12],2.2,'#fff0d8',9),hemi=new THREE.HemisphereLight('#e8efff','#b98a6a',.6);scene.add(hemi);
const heat=new THREE.PointLight('#ff7a2a',0,9,1.6);heat.position.set(0,.4,1.5);scene.add(heat);
const sp=(r,m,p,par)=>mesh(new THREE.SphereGeometry(r,30,22),m,p,par);
const Y0=-.95;const kit=kitchen(scene,{tile:'#c93a63',grout:'#9c2349',top:'#f4e3c6',front:'#4a6fd0'});kit.position.y=Y0;windowBox(kit,[-2.6,8.4,-2.9],2.8,3).set(.0);
// stove
box(7,.16,6,.08,mat('#262335',{roughness:.3}),[0,Y0+.08,0],scene);for(let i=0;i<4;i++){const b=box(4.7,.1,.16,.04,mat('#4a475c',{metalness:.5}),[0,-.1,0],scene);b.rotation.y=i*Math.PI/4}
const fl=[...Array(18).keys()].map(i=>{const a=i/18*6.283;const g=new THREE.Group();g.position.set(Math.cos(a)*2.15,Y0+.16,Math.sin(a)*2.15);scene.add(g);const o=mesh(new THREE.ConeGeometry(.2,1,12),new THREE.MeshBasicMaterial({color:'#3f8cff',transparent:true,opacity:.8}),[0,.5,0],g),n=mesh(new THREE.ConeGeometry(.1,.6,10),new THREE.MeshBasicMaterial({color:'#d9f3ff'}),[0,.3,0],g);o.castShadow=n.castShadow=o.receiveShadow=n.receiveShadow=false;g.o=o;return g});
// glass pot
const POT=new THREE.Group();scene.add(POT);const R=2.45,HT=2.7;const gl=new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.08,roughness:.05,metalness:.1,side:THREE.DoubleSide,depthWrite:false});
const wall=mesh(new THREE.CylinderGeometry(R,R*.96,HT,64,1,true),gl,[0,HT/2,0],POT);wall.castShadow=wall.receiveShadow=false;cyl(R*.97,R*.95,.12,mat('#8f96a8',{metalness:.6,roughness:.35}),[0,0,0],POT);
for(const y of[.08,HT]){const t=mesh(new THREE.TorusGeometry(R*(y>1?1:.965),.07,14,80),steel,[0,y,0],POT);t.rotation.x=Math.PI/2}for(const k of[-1,1]){const h=mesh(new THREE.TorusGeometry(.42,.1,12,30,Math.PI),mat('#ff5a4d',{roughness:.3}),[k*R,HT*.72,0],POT);h.rotation.z=-k*Math.PI/2}
const LID=new THREE.Group();scene.add(LID);{const d=mesh(new THREE.SphereGeometry(R*1.55,48,16,0,6.283,0,.69),gl,[0,-R*1.2,0],LID);d.castShadow=d.receiveShadow=false;const t=mesh(new THREE.TorusGeometry(R,.07,14,80),steel,[0,0,0],LID);t.rotation.x=Math.PI/2;sp(.24,mat('#ff5a4d',{roughness:.3}),[0,.95,0],LID)}
// one stubborn kernel
const kg=()=>{const p=[[0,-.5],[.2,-.49],[.38,-.38],[.5,-.12],[.49,.12],[.36,.36],[.2,.5],[.08,.57],[0,.585]].map(a=>new THREE.Vector2(...a));return new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(40),40)};const KG=kg();
const kern=()=>{const g=new THREE.Group();const m=mat('#f5a70f',{roughness:.22,emissive:'#ff5a00',emissiveIntensity:0});const b=mesh(KG,m,null,g);b.scale.z=.8;const tip=sp(.25,mat('#fff0c4',{roughness:.5}),[0,-.36,0],g);tip.scale.set(1.35,.62,1.08);return{g,m}};
const H=kern();scene.add(H.g);H.f=face(H.g,{y:.12,z:.36,s:1.0});H.b=brows(H.f,{y:.21});H.a=arms(H.g,null,{sh:[.44,-.05,.05],r:.055,hr:.1,m:mat('#ffbf2e',{roughness:.3})});
const shades=(par,s=1)=>{const g=new THREE.Group();par.add(g);const m=mat('#14121f',{roughness:.08,metalness:.3});for(const k of[-1,1]){box(.3,.22,.05,.06,m,[k*.18,0,0],g);const q=box(.09,.03,.02,.01,mat('#fff'),[k*.18-.05,.05,.03],g);q.rotation.z=.6}box(.7,.05,.05,.02,m,[0,.09,-.01],g);g.scale.setScalar(s);return g};
const SG=shades(H.g,1.12);
// popped friends
const cream=mat('#fff3cf',{roughness:.75}),but=mat('#ffdf85',{roughness:.6}),burnt=mat('#6b3a1c',{roughness:.9}),burn2=mat('#a86a35',{roughness:.9});
const pc=(seed,bad)=>{const g=new THREE.Group(),r=rng(seed);sp(.33,cream,[0,0,0],g);for(let i=0;i<8;i++){const a=i/8*6.283+r()*.4,q=.3+r()*.08;sp(.17+r()*.09,i%3==1?but:cream,[Math.cos(a)*q,Math.sin(a)*q*.92,-.05+r()*.1],g)}for(let i=0;i<4;i++)sp(.2,bad?(i%2?burnt:burn2):cream,[(i%2-.5)*.4,(i>1?.2:-.2),-.24],g);if(bad){sp(.16,burnt,[.02,.02,-.42],g);sp(.13,burnt,[.34,-.3,-.2],g)}
 const f=face(g,{y:.05,z:.31,s:.8});const a=arms(g,null,{sh:[.38,-.05,.05],r:.05,hr:.095,m:cream});return{g,f,a,b:brows(f,{y:.21})}};
const SP=[[-1.72,.55],[1.72,.55],[-1.0,-.35],[1.0,-.35],[-1.85,-.7],[1.85,-.7],[0,-1.1],[-.75,-1.5],[.8,-1.5]],PT=[.08,.3,.62,.8,1.0,1.18,.46,1.4,1.62];
const OUT=[[-3.0,2.2],[3.55,2.3],[-1.6,3.3],[2.2,3.2],[-3.9,1.2],[3.9,1.0],[0,3.6],[-2.3,3.9],[1.1,3.9]];
const FR=SP.map((p,i)=>{const o=pc(20+i,i==2);scene.add(o.g);const k=kern();k.g.scale.setScalar(.8);scene.add(k.g);k.f=face(k.g,{y:.12,z:.36,s:1});return{...o,p,k,t:PT[i],i}});
const BAD=FR[2];
// the snacks on the counter for the wide shot
const crew=[[donut,-2.3,2.9],[bag,-3.75,2.7],[gummy,1.35,3.0],[soda,2.75,2.8],[cookie,3.95,2.6]].map(([m,x,z],i)=>{const s=m();scene.add(s.g);s.x=x;s.z=z;s.i=i;s.g.scale.setScalar(1.35);s.y=Y0+s.hh*1.35;return s});
// the giant
const BIG=new THREE.Group();scene.add(BIG);{const r=rng(9);sp(1.75,cream,[0,0,0],BIG);for(let i=0;i<13;i++){const a=i/13*6.283,q=1.6+r()*.35;sp(.8+r()*.45,i%4==1?but:cream,[Math.cos(a)*q*1.02,Math.sin(a)*q*1.1,-.2+r()*.5],BIG)}for(let i=0;i<7;i++){const a=i*2.4;sp(.7,i%3==1?but:cream,[Math.cos(a)*1.05,Math.sin(a)*1.05,1.05],BIG)}for(let i=0;i<5;i++){const h=sp(.3,mat('#d98b1c',{roughness:.4}),[Math.cos(i*1.3+.4)*1.75,Math.sin(i*1.3+.4)*1.75,1.15],BIG);h.scale.set(1.2,.7,.4)}}
const pad=sp(.95,cream,[0,.05,1.2],BIG);const bf=face(BIG,{y:.15,z:2.1,s:1.35}),bb=brows(bf,{y:.21}),ba=arms(BIG,null,{sh:[.75,-.35,1.75],r:.085,hr:.16,m:mat('#ffbf2e',{roughness:.3})});const S2=shades(BIG,1.5);
const flash=mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshBasicMaterial({color:'#fffbe8',transparent:true,opacity:0,depthTest:false,depthWrite:false}),null,scene);flash.renderOrder=9;flash.castShadow=flash.receiveShadow=false;
const crumbs=[...Array(46).keys()].map(i=>{const r=rng(100+i);const g=new THREE.Group();const m=i%3?cream:but;for(let j=0;j<4;j++)mesh(new THREE.SphereGeometry(.12,14,10),m,[(r()-.5)*.24,(r()-.5)*.24,(r()-.5)*.2],g);scene.add(g);const a=r()*6.283,v=2.2+r()*4;return{g,x:Math.cos(a)*v,z:Math.abs(Math.sin(a))*v*.75+.6,u:8+r()*7,s:.8+r()*.9,w:r()*9}});
const BOOM=27.0;
K.expose(t=>{
 const B=t>=24.4;
 const hot=kf(t,[[0,.45],[4.3,.45],[5.0,1.7],[8.6,1.6],[9.6,.4],[16,.32],[22.4,.35],[26.8,1.25],[27,.15]]);
 const quiet=ease.io(seg(t,10.2,12.2))*(1-ease.io(seg(t,17.6,20)));const tension=seg(t,22.4,27)*(t<27?1:0);
 key.intensity=lerp(2.2,1.15,quiet)*(1-.35*tension);hemi.intensity=lerp(.62,.36,quiet)*(1-.3*tension);scene.environmentIntensity=lerp(.4,.24,quiet)*(1-.25*tension);
 heat.intensity=hot*7*(1+.1*Math.sin(t*31));
 fl.forEach((g,i)=>{const h=hot*(.62+.16*Math.sin(t*23+i*2.1)+.1*Math.sin(t*37+i));g.scale.set(1.15,Math.min(.8,h),1.15);g.o.material.color.set(hot>.9?'#ff8a2a':'#3f8cff')});
 const boom=t-BOOM;const rat=t>23.2&&t<27?seg(t,23.2,27):0;const rx=Math.sin(t*70)*.05*rat;POT.position.x=rx;POT.children.forEach((o,i)=>{if(i!=1)o.visible=boom<0});POT.rotation.z=Math.sin(t*61)*.018*rat;
 // lid: off at the start (the pan is open), pushed up by the tremble, then gone
 LID.visible=t<28.5;if(boom<0){LID.position.set(t<22?-9:rx,HT+.02+Math.abs(Math.sin(t*38))*.22*rat*rat,0);LID.rotation.z=Math.sin(t*44)*.05*rat;if(t>=22&&t<22.75){const k=ease.io(seg(t,22,22.7));LID.position.set(lerp(-5,0,k),HT+.02+2.0*(1-k)*1,0);LID.rotation.z=.4*(1-k)}}else{LID.position.set(1.5*boom,HT+15*boom-4*boom*boom,-1);LID.rotation.z=-boom*7}
 // hero
 {let y=.5,x=0,s=[1,1,1],ry=0,rz=0,f={open:bl(t,.5),look:[0,0],mw:1.1,mh:.25},b=[-.3,-.04],h=[[.2,-.2,.45],[-.2,-.14,.5]],sg=null;const tr=FR.reduce((a,o)=>Math.max(a,t>o.t?Math.exp(-(t-o.t)*9):0),0);y+=.05*tr;
  if(t<2){f={open:.62*bl(t,.5),look:[0,0],mw:1.2,mh:.22}}
  else if(t<4.4){const a=t>2.5&&t<4.1?Math.sin((t-2.5)*11.8)*.55:0;ry=a;f={open:.3,look:[0,0],mw:1.2,mh:.22}}
  else if(t<6.5){const w=seg(t,4.9,5.4);f={open:lerp(.6,1.1,w)*bl(t,1),look:[w*.8*Math.sin(t*3),-.7*w],mw:1,mh:.3};b=[lerp(-.3,.15,w),0]}
  else if(t<9.2){const k=seg(t,6.5,6.95);sg=[lerp(2.6,.13,k<1?k*k:1)+.05*Math.abs(wob(t,6.95,22,8)),0];f={open:.6,look:[0,0],mw:1.7,mh:.25};rz=t>7.2?Math.sin((t-7.2)*7)*.07:0;if(t<6.95){f={open:1,look:[0,1],mw:1,mh:.25}}}
  else if(t<12){const k=ease.io(seg(t,9.6,11.4));const l=kf(t,[[9.2,0],[9.7,-1],[10.3,1],[10.9,-1],[11.6,0]]);sg=t<11.5?[lerp(.13,-.02,k)-1.1*seg(t,11.1,11.5)**2,k*.25]:null;f={open:1.05*bl(t,2),look:[l,.4],mw:.9,mh:.28};b=[lerp(-.1,.3,k),.03*k];const u=seg(t,10.8,11.8);h=[[lerp(.2,-.36,u),-.28,.38],[lerp(-.2,.36,u),-.28,.38]]}
  else if(t<17){const k=seg(t,12,13);s=[1+.05*k,1-.08*k,1];y-=.04*k;f={open:.9*bl(t,1),look:[.15*Math.sin(t*1.3),-.75],mw:.75,mh:.28+.06*Math.sin(t*9)};b=[.42,.03];h=[[-.1,-.3,.46],[.1,-.27,.46]];rz=.04*Math.sin(t*1.4);x+=Math.sin(t*38)*.006;if(t>16.4){f.look=[-.8,.9];f.open=1.15}}
  else if(t<22.3){const k=seg(t,17.7,18.1);const hp=seg(t,21.0,21.4);ry=-.5*k*(1-seg(t,21.7,22.2));f={open:1.05*bl(t,2),look:[-.7*k,t<17.7?.9:.05],mw:lerp(.8,2.1,hp),mh:lerp(.3,.65,hp)};b=[lerp(.35,.08,hp),.03+.03*hp];h=[[-.36,-.28,.38],[.36,-.28,.38]];y+=.0}
  else{const k=seg(t,22.6,23.2);const w=seg(t,23,27);x+=Math.sin(t*76)*.035*w;f={open:lerp(1,.08,k),look:[0,0],mw:lerp(1.4,1.9,k),mh:lerp(.3,.16,k)};b=[-.35*k,-.05*k];h=[[-.52,-.2,.2],[.52,-.2,.2]];s=[1+.28*w+.03*Math.sin(t*30)*w,1+.22*w,1+.28*w];y=.5*s[1]}
  H.m.emissiveIntensity=clamp((t-23)/4)*1.1*(t<27?1:0)+(t>4.6&&t<8.6?.12:0);
  H.g.visible=boom<0;H.g.position.set(x,.06+y,1.15);H.g.rotation.set(0,ry,rz);H.g.scale.set(...s);H.f.set(f);H.b(b[0],b[1],!sg||t<6.95);H.a.pose(...h);SG.visible=!!sg;if(sg){SG.position.set(0,sg[0],.47);SG.rotation.z=sg[1]}}
 // friends
 FR.forEach(o=>{const{i}=o,[px,pz]=o.p;const pop=t>=o.t;o.k.g.visible=!pop;o.g.visible=pop;const jit=Math.sin(t*60+i*3)*.03;
  if(!pop){o.k.g.position.set(px+jit,.46+Math.abs(Math.sin(t*22+i))*.08,pz);o.k.g.rotation.z=jit*2;const n=seg(t,o.t-.25,o.t);o.k.g.scale.setScalar(.8+n*.2);o.k.f.set({open:1.3,mw:1.3,mh:1.2});return}
  const dt=t-o.t;let x=px,y=.5,z=pz,s=1,f={open:bl(t,i),look:[0,0],mw:1.8,mh:.7},b=[.1,.04],h=[[-.45,-.15,.2],[.45,-.15,.2]],ry=0,rz=0;const tl=.75;
  if(dt<tl){const k=dt/tl;y=.5+4*1.15*k*(1-k);rz=(i%2?1:-1)*(1-k)*4;s=lerp(.4,1,ease.back(clamp(dt/.16)));h=[[-.5,.4,0],[.5,.4,0]];f={open:1.4,mw:1.4,mh:1.5}}
  else y+=.12*Math.abs(wob(t,o.t+tl,18,6));
  const toward=[clamp(-px*.6,-1,1),clamp(pz<0?-.5:-.1,-1,1)];
  if(t>2.1&&t<9.2)f.look=toward;
  if(t>2.1&&t<4.2){y+=Math.abs(Math.sin(t*8.5+i*1.1))*.3;h=[[-.48,.42,.1],[.48,.42,.1]];f={open:1.1,look:toward,mw:1.9,mh:1.1}}
  if(t>4.4&&t<6.5){const a=Math.sin(t*17+i)*.25;h=[[-.5,-.25+a,.25],[.5,-.25+a,.25]];f={open:.9,look:toward,mw:1.4,mh:.35};b=[-.3,-.03]}
  if(t>6.95&&t<9.0){f={open:1.3*bl(t,i),look:toward,mw:.8,mh:.9};b=[.25,.08];if(t>8.0){f={open:.45,look:[toward[0],-.4],mw:1.1,mh:.22};b=[.2,-.02];y-=.05}}
  const e=9.0+[.9,1.1,1.75,1.5,.3,.5,.0,.15,.7][i];const ox=OUT[i][0],oz=OUT[i][1];
  if(t>e){const k=seg(t,e,e+.75);x=lerp(px,ox,k);z=lerp(pz,oz,k);y=lerp(.5,Y0+.5,k)+4*2.7*k*(1-k);rz=-Math.sign(ox||1)*k*6.283;if(k>=1){y=Y0+.5;rz=0;f={open:bl(t,i),look:[-Math.sign(ox)*.8,.3],mw:1.2,mh:.3}}}
  if(o===BAD&&t>16.3&&t<27){ // climbs back in and sits beside the kernel
   if(t<17.2){const k=ease.out(seg(t,16.3,16.75));x=-1.15;z=0;y=HT+.55-1.1*(1-k)-.0;y=lerp(HT-1.2,HT+.42,k);z=-R*.93;h=[[-.35,-.36,.38],[.35,-.36,.38]];f={open:1.1*bl(t,1),look:[.7,-1],mw:1.1,mh:.3};b=[.25,.04]}
   else{const k=seg(t,17.2,17.65);x=-1.18;y=lerp(HT+.42,.5,k*k)+hop(k)*.5;z=lerp(-R*.93,1.05,k);if(k>=1)y=.48-.12*Math.abs(wob(t,17.65,18,6));f={open:bl(t,1),look:[.8,.05],mw:1.4,mh:.35};b=[.2,.04];
    const u=ease.io(seg(t,18.6,19.2))-ease.io(seg(t,20.2,20.75));ry=.45*seg(t,17.7,18)+u*2.75;if(t>19.2&&t<20.2)rz=Math.sin((t-19.2)*12.5)*.1;if(t>20.75){const q=hop(seg(t,20.75,21.3));h=[[-.6,-.05+q*.25,.2],[.6,-.05+q*.25,.2]];f={open:.9*bl(t,1),look:[.7,.1],mw:2,mh:.55}}
    if(t>22.6){const w=seg(t,23.4,26.6);f={open:1.2+.2*w,look:[.9,0],mw:1.0,mh:.5+.6*w};b=[.3,.06];ry=.45;x-=.28*w}}}
  if(boom>=0){if(o===BAD){x=-1.02;y=2.55;z=2.62;rz=.5+wob(t,27,14,2.5)*.4;s=1.05;f={open:t<28.4?.5:bl(t,1)*1.1,look:[.9,.2],mw:2,mh:.9};b=[.1,.05];h=[[-.45,.3,.1],[.4,-.2,.3]]}
   else{const w=t<28.4?wob(t,27.05,9,2):0;y=Y0+.5+Math.abs(w)*1.1;rz+=w*.6;ry=0;f={open:1.35,look:[-Math.sign(ox)*.6,1],mw:1.3,mh:1.6};b=[.25,.07];if(t>28.5){y=Y0+.5+Math.abs(Math.sin(t*8+i))*.35;h=[[-.48,.42,.1],[.48,.42,.1]];f={open:1.1,look:[-Math.sign(ox)*.4,.6],mw:2,mh:1.1}}}}
  else if(B&&o!==BAD){const tn=seg(t,25.0+i*.08,25.6+i*.08);ry=lerp(0,-Math.sign(ox||1)*2.3,tn);y+=Math.abs(Math.sin(t*30+i))*.05*rat}
  if(o!==BAD&&t>12.4&&t<24.4)o.g.visible=false;
  o.g.position.set(x,y,z);o.g.rotation.set(0,ry,rz);o.g.scale.setScalar(s);o.f.set(f);o.b(...b);o.a.pose(...h)});
 // snacks in the wide shot
 crew.forEach(s=>{s.g.visible=t>24;let ry,y=s.y,rz=0,x=s.x,f={open:bl(t,s.i),look:[0,0],mw:1.2,mh:.35};if(boom<0){const k=ease.io(seg(t,25.2+s.i*.1,26.2+s.i*.1));ry=lerp(0,-Math.sign(s.x)*2.0,k);y+=Math.abs(Math.sin(t*31+s.i))*.04*rat;f.look=[-Math.sign(s.x)*seg(t,24.7,25.2),.3]}
  else{const w=wob(t,27.03,8,2.2);ry=t<28.3?-Math.sign(s.x)*.5:0;y+=Math.abs(w)*1.0;rz=w*.45*Math.sign(s.x);x+=Math.sign(s.x)*.25*ease.out(seg(t,27,27.4));f={open:1.4,look:[-Math.sign(s.x)*.7,1],mw:1.3,mh:1.7};if(t>28.4){f={open:bl(t,s.i)*1.1,look:[-Math.sign(s.x)*.5,.8],mw:2.1,mh:.9};y+=Math.abs(Math.sin(t*7.5+s.i*1.3))*.28}}
  s.g.position.set(x,y,s.z);s.g.rotation.set(0,ry,rz);s.f.set(f)});
 // the giant
 BIG.visible=boom>=0;if(boom>=0){const k=clamp(boom/.22);const sc=lerp(.15,1,ease.back(k))+wob(t,27.22,20,4)*.06;BIG.scale.set(sc*(1+wob(t,27.3,17,3)*.03),sc,sc);BIG.position.set(0,2.75,0);BIG.rotation.z=wob(t,27.2,10,2)*.05;
  let f={open:.12,look:[0,0],mw:1.2,mh:.2},b=[.2,0];if(t>27.9)f={open:lerp(.2,1.45,seg(t,27.9,28.1))*bl(t,1),look:[0,-.4],mw:1.1,mh:1.0},b=[.25,.08];if(t>28.7)f={open:bl(t,1)*1.1,look:[-.7*(t<29.6?1:0),0],mw:2.2,mh:.8},b=[.08,.06];const sh=t>30.0;if(t>29.8)f={open:1,look:[0,t<30.3?1:0],mw:1.9,mh:.35};
  const u=ease.io(seg(t,30.2,30.6));ba.pose([lerp(-1.35,.28,u),lerp(-.1,-.55,u),lerp(2.0,2.55,u)],[lerp(1.35,-.28,u),lerp(-.1,-.48,u),lerp(2.0,2.62,u)]);
  bf.set(f);bb(b[0],b[1],t<30.35);S2.visible=sh;const d=seg(t,30.0,30.4);S2.position.set(0,lerp(3.6,.17,d*d)+.05*Math.abs(wob(t,30.4,22,8)),2.27)}
 flash.material.opacity=boom>=0?Math.exp(-boom*7):0;
 crumbs.forEach(c=>{c.g.visible=boom>.02;if(boom>.02){const k=Math.min(boom,3);const y=2.5+c.u*k-9*k*k;const yl=Y0+.14;const tt=(c.u+Math.sqrt(c.u*c.u+36*(2.5-yl)))/18;const kk=Math.min(k,tt);c.g.position.set(c.x*kk*.75,Math.max(yl,y),Math.min(3.7,c.z*kk*.7+.5));c.g.rotation.set(c.w+kk*6,kk*5,0);c.g.scale.setScalar(c.s)}});
 // camera
 let am=0;FR.forEach(o=>{if(t>o.t&&t<o.t+.2)am=Math.max(am,.035)});if(t>6.95&&t<7.2)am=.05;if(rat)am=Math.max(am,(B?.05:.025)*rat);if(boom>=0&&boom<.7)am=.32*(1-boom/.7);const[sx,sy]=shake(t,am,58);
 const c=B?kf(t,[[24.4,[0,4.6,19.6,2.2]],[27,[0,4.2,17.6,2.0]],[27.25,[0,4.4,20.8,3.0],'out'],[28.6,[0,4.2,20,2.9]],[31.6,[0,3.6,15.8,2.95]]])
  :kf(t,[[0,[0,3.0,9.6,1.25]],[2,[0,3.0,10.6,1.45]],[6.4,[0,2.9,10.4,1.4]],[6.95,[0,2.0,7.0,1.15],'out'],[8.7,[0,2.0,6.8,1.15]],[9.3,[0,3.2,11.6,1.8]],[11.6,[0,3.2,11.6,1.7]],[14,[0,1.5,6.2,1.0]],[16.2,[0,1.5,6.0,1.0]],[16.9,[-.45,2.4,9.4,1.75]],[18,[-.5,1.7,7.2,1.0]],[22,[-.45,1.6,6.6,1.0]],[22.8,[0,2.0,8.4,1.4]],[24.4,[0,1.4,5.6,1.0]]]);
 cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(c[0]+sx,c[3]+sy,.6);flash.position.copy(cam.position).add(V(0,0,-2).applyQuaternion(cam.quaternion));flash.quaternion.copy(cam.quaternion);
});
