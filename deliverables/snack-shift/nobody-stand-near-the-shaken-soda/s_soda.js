import {THREE,setup,mat,mesh,box,cyl,cap,face,tex,kf,clamp,lerp,ease,rng,shake} from './common.js';
import {gummy,donut,cookie,bag,soda,popcorn,juice,arms,brows,kitchen,steel,V,bl,seg,hop,wob} from './cast.js';
const D=33.4,CY=225;
const K=setup({dur:D,env:.4,exposure:.93,captions:[
 {t0:0,t1:.75,s:'So *close…*',size:130,y:CY},{t0:1.25,t1:3.1,s:'Pop got\n*shaken*',size:120,y:CY},{t0:3.5,t1:5.1,s:'Nobody. *Move.*',size:120,y:CY},{t0:6.6,t1:8.7,s:'Chips\n*volunteered*',size:112,y:CY},{t0:11.6,t1:13.6,s:'*Easy…*',size:130,y:CY},
 {t0:15.0,t1:16.5,s:'*pfft.*',size:110,y:CY},{t0:17.2,t1:19.3,s:'That’s *it?!*',size:130,y:CY},{t0:21.9,t1:23.6,s:'…is that\na *mint?*',size:120,y:CY},{t0:24.5,t1:26.0,s:'*FWOOOSH!*',size:165,y:CY},{t0:31.0,t1:33.4,s:'Got *there.*',size:130,y:CY}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#2b2350');
const key=sun([-5,13,12],2.3,'#fff0d8',10),hemi=new THREE.HemisphereLight('#e8efff','#b98a6a',.62);scene.add(hemi);
const kit=kitchen(scene,{tile:'#5a50c8',grout:'#4038a0',top:'#f3dfbf',front:'#ff9d3c'});
const sp=(r,m,p,par)=>mesh(new THREE.SphereGeometry(r,26,20),m,p,par);
const SY=5.4;box(12,.3,2.6,.08,mat('#ffb765',{roughness:.45}),[0,SY-.15,-1.7],kit);for(const x of[-2.9,2.9]){const b=box(.22,1.2,1.7,.06,mat('#e88a35'),[x,SY-.85,-2.1],kit)}
// cookie jar
const JX=1.95,JZ=-1.45,JAR=new THREE.Group();JAR.position.set(JX,SY,JZ);scene.add(JAR);const gl=new THREE.MeshStandardMaterial({color:'#e2f6ff',transparent:true,opacity:.2,roughness:.05,side:THREE.DoubleSide,depthWrite:false});
{const w=mesh(new THREE.CylinderGeometry(.92,.92,1.65,48,1,true),gl,[0,.88,0],JAR);w.castShadow=false;cyl(.92,.9,.1,mat('#cfe9f5'),[0,.05,0],JAR);const t=mesh(new THREE.TorusGeometry(.92,.055,12,60),steel,[0,1.7,0],JAR);t.rotation.x=Math.PI/2;const r=rng(3);for(let i=0;i<11;i++){const c=cyl(.4,.4,.13,mat('#d99a55',{roughness:.7}),[(r()-.5)*.85,.2+Math.floor(i/3)*.19,(r()-.5)*.8],JAR);c.rotation.set((r()-.5)*.5,0,(r()-.5)*.5);for(let j=0;j<4;j++)sp(.05,mat('#4a2a1a'),[(r()-.5)*.5,.07,(r()-.5)*.5],c)}
const l=mesh(new THREE.PlaneGeometry(1.15,.42),new THREE.MeshStandardMaterial({map:tex(512,186,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#d6336c';c.font='120px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('COOKIES',w/2,h/2+6)}),roughness:.5}),[0,.62,.94],JAR);l.castShadow=false}
const LID=new THREE.Group();JAR.add(LID);cyl(.98,.98,.16,mat('#ff5a7a',{roughness:.3}),[0,0,0],LID);sp(.17,mat('#ff5a7a',{roughness:.3}),[0,.2,0],LID);
const ck=cookie();JAR.add(ck.g);ck.b=brows(ck.f,{y:.2});ck.a=arms(ck.g,'#d99a55',{sh:[.45,-.05,.02],r:.055,hr:.1});
// mint
const MINT=new THREE.Group();scene.add(MINT);{const m=cyl(.3,.3,.17,mat('#f4fffb',{roughness:.35}),[0,0,0],MINT);m.rotation.x=Math.PI/2;for(let i=0;i<6;i++){const s=box(.07,.34,.18,.02,mat('#37c98b',{roughness:.35}),[Math.cos(i*1.047)*.13,Math.sin(i*1.047)*.13,0],MINT);s.rotation.z=i*1.047+.6}const h=cyl(.3,.3,.1,mat('#fff'),[0,0,0],MINT);h.rotation.x=Math.PI/2}
// mug to hide behind
const MUG=new THREE.Group();MUG.position.set(-2.35,0,.35);scene.add(MUG);cyl(1.0,.92,1.75,mat('#fff',{roughness:.2,map:tex(1024,256,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<8;i++){c.beginPath();c.arc(64+i*128,128,34,0,7);c.fill()}})}),[0,.88,0],MUG);{const h=mesh(new THREE.TorusGeometry(.42,.11,12,30),mat('#ffd23f',{roughness:.2}),[-1.05,.9,0],MUG)}
// cast
const S=1.12;const mk=(f,x)=>{const s=f();s.g.scale.setScalar(S);scene.add(s.g);s.H=s.hh*S;return Object.assign(s,x)};
const corn=mk(popcorn,{i:0}),jui=mk(juice,{i:1}),chp=mk(bag,{i:2}),pop=mk(soda,{i:3}),gum=mk(gummy,{i:4}),don=mk(donut,{i:5});
const all=[corn,jui,chp,pop,gum,don];all.forEach(s=>s.b=brows(s.f,{gap:s===pop?.155:.17,y:.2}));
const gm=gum.g.children[0].material;gum.g.children.filter(o=>o.isMesh&&Math.abs(Math.abs(o.position.x)-.33)<.001).forEach(o=>o.visible=false);gum.a=arms(gum.g,null,{sh:[.29,-.03,.08],r:.085,hr:.13,m:gm});chp.a=arms(chp.g,'#ffb81c',{sh:[.55,-.12,.1],r:.06,hr:.12});
// tab and mouth on the can
const tab=new THREE.Group();tab.position.set(0,.6,-.02);pop.g.add(tab);{const r=mesh(new THREE.TorusGeometry(.11,.032,10,24),mat('#e9edf5',{metalness:.8,roughness:.2}),[0,0,.12],tab);r.rotation.x=Math.PI/2;box(.12,.03,.14,.01,steel,[0,0,-.02],tab)}const hole=cyl(.13,.13,.02,mat('#171226'),[0,.592,-.1],pop.g);
// helmet and spoon for Chips
const HEL=new THREE.Group();scene.add(HEL);{const h=mesh(new THREE.SphereGeometry(.74,40,20,0,6.283,0,1.45),mat('#d5dbe8',{metalness:.75,roughness:.25,side:THREE.DoubleSide}),null,HEL);h.scale.set(1.05,.85,.85);const t=mesh(new THREE.TorusGeometry(.76,.05,10,50),steel,[0,.06,0],HEL);t.rotation.x=Math.PI/2;t.scale.set(1.03,.86,1);const dk=mat('#4b4f66');for(let j=0;j<3;j++)for(let i=0;i<11;i++){const a=i/11*6.283+j*.3,p=.45+j*.33;const d=sp(.045,dk,[Math.sin(p)*Math.cos(a)*.775,Math.cos(p)*.625,Math.sin(p)*Math.sin(a)*.63],HEL)}}
const SPO=new THREE.Group();scene.add(SPO);{const w=mat('#c98a4b',{roughness:.7});const st=cyl(.05,.065,2.5,w,[0,0,0],SPO);const b=sp(.24,w,[0,1.4,0],SPO);b.scale.set(1,1.3,.4)}
// napkin parachute
const PAR=new THREE.Group();scene.add(PAR);{const c=mesh(new THREE.SphereGeometry(1.35,40,14,0,6.283,0,1.15),mat('#ff7f9f',{roughness:.9,side:THREE.DoubleSide,map:tex(512,128,(c,w,h)=>{for(let i=0;i<12;i++){c.fillStyle=i%2?'#ff6f91':'#fff';c.fillRect(i*w/12,0,w/12+1,h)}})}),[0,.9,0],PAR);c.scale.y=.85;for(let i=0;i<6;i++){const a=i/6*6.283;const A=V(Math.cos(a)*1.22,1.38,Math.sin(a)*1.22),B=V(Math.cos(a)*.3,-.05,Math.sin(a)*.3);const l=cyl(.012,.012,1,mat('#fff'),null,PAR);const d=V().subVectors(B,A);l.position.copy(A).addScaledVector(d,.5);l.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());l.scale.y=d.length()}}
// foam: an instanced fountain
const NF=620,FM=new THREE.InstancedMesh(new THREE.SphereGeometry(.3,14,10),mat('#fff4e2',{roughness:.6,emissive:'#caa477',emissiveIntensity:.18}),NF);FM.castShadow=false;FM.receiveShadow=true;FM.frustumCulled=false;scene.add(FM);const R=rng(8);const FP=[...Array(NF)].map(()=>({p:R(),a:R()*6.283,r:Math.sqrt(R()),s:.5+R()*1.1,u:R()}));const dm=new THREE.Object3D();
// foam caps left on everybody after the soaking
const wet=[];const wetOn=(s,y,n=6,w=.32)=>{const g=new THREE.Group();g.position.y=y;s.g.add(g);const r=rng(s.i+30);for(let i=0;i<n;i++)sp(.12+r()*.1,FM.material,[(r()-.5)*2*w,(r())*.14,(r()-.5)*w],g);wet.push(g)};wetOn(corn,.62);wetOn(jui,.45);wetOn(chp,.72,8,.4);wetOn(gum,.66);wetOn(don,.6,6,.28);
const bub=mesh(new THREE.SphereGeometry(.16,24,18),new THREE.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.55,roughness:.05}),null,scene);
const arc=(k,a,b,h)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)+4*h*k*(1-k),lerp(a[2],b[2],k)];
const P0=[.35,pop.H,1.1]; // where Pop lands
// tower: base heights
const TX=.75,TZ=.2;let yy=0;const TW=new Map();for(const s of[corn,jui,chp,pop,gum]){TW.set(s,yy+s.H);yy+=s.H*2*.965}
const FALL={corn:[-.7,.9],jui:[2.6,1.0],chp:[-1.9,1.5],gum:[2.3,2.2]};corn.L=FALL.corn;jui.L=FALL.jui;chp.L=FALL.chp;gum.L=FALL.gum;don.L=[-3.0,1.9];
corn.HD=[-1.55,-.95,.35];jui.HD=[-3.15,-.95,.55];chp.HD=[-2.35,-1.05,1.05];gum.HD=[-1.15,-.2,0];don.HD=[-3.45,-.1,.0];
corn.GA=[-1.15,.6];jui.GA=[1.85,.7];chp.GA=[-.75,1.9];gum.GA=[1.65,2.0];don.GA=[-2.0,1.6];
corn.SH=-2.95;jui.SH=-2.15;chp.SH=-1.2;gum.SH=.52;don.SH=-.24;
const T0=.62,TP=15.0,TB=24.35,SHZ=-1.25;
function mintAt(t){const E=[.62,SY+.31,-.62];if(t<20.6){return{p:[E[0]+.05*Math.sin(t*2.2)*(t>1.3?1:0),E[1],E[2]],r:.35*Math.sin(t*2.2)*(t>1.3?1:0)}}if(t<21.7){const k=seg(t,20.6,21.7);return{p:[E[0]-.12*k,E[1]-.02,E[2]+.35*k*k],r:.5*Math.sin((t-20.6)*6)-k*.8}}const k=seg(t,21.7,23.85);const a=[E[0]-.12,E[1]-.02,E[2]+.35];const e=k<.75?k*.62:.465+(k-.75)*2.14;return{p:[lerp(a[0],P0[0],ease.io(k)),lerp(a[1],P0[1]+.62*S+.1,e),lerp(a[2],P0[2]-.1,ease.io(k))],r:-.8-k*9}}
K.expose(t=>{
 const calm=ease.io(seg(t,20.0,20.8))*(1-seg(t,24.3,24.4));key.intensity=lerp(2.3,1.6,calm);hemi.intensity=lerp(.62,.45,calm);
 const sway=Math.sin(t*9)*.05*(t<T0?1:0);const after=t>27.6;
 wet.forEach(g=>g.visible=t>24.7);
 for(const s of all){
  let p,r=[0,0,0],q=[1,1,1],f={open:bl(t,s.i),look:[0,0],mw:1.2,mh:.35},b=[.05,.02],h=[[-.42,-.1,.22],[.42,-.1,.22]];if(s===chp)h=[[-.62,-.35,.2],[.62,-.35,.2]];
  const L=s.L;const toPop=(x)=>clamp((P0[0]-x)*.8,-1,1);
  if(s===pop){
   const bulge=ease.back(seg(t,2.2,2.6))*(1-ease.out(seg(t,TP,TP+.35)));const trem=(t>2.2&&t<TP?1:0)*Math.sin(t*72)*.028*(1+.6*seg(t,12.5,14.8));
   if(t<T0)p=[TX+sway*2.4,TW.get(s),TZ],r=[0,0,-sway*1.2],f={open:1.1,look:[.3,1],mw:1.3,mh:.5};
   else if(t<1.95){const k=seg(t,T0,1.95);const n=[[TX,TW.get(s),TZ],[-.6,2.3,1.0],[1.0,1.35,1.4],P0];const i=Math.min(2,Math.floor(k*3)),u=k*3-i;p=arc(u,n[i],n[i+1],[.55,.7,.6][i]);r=[0,0,-k*Math.PI*6];f={open:1.6,look:[Math.sin(t*20),Math.cos(t*20)],mw:1.3,mh:2.2};b=[.35,.07]}
   else p=[...P0];
   if(t>=1.95){q=[1+.3*bulge+trem,1+.07*bulge-trem,1+.3*bulge+trem];p[1]=P0[1]*q[1]+Math.abs(wob(t,1.95,18,5))*.4;p[0]+=trem*.8;
    if(t<2.3){f={open:.6,look:[.7*Math.sin(t*16),.6*Math.cos(t*16)],mw:1.5,mh:.3}}else if(t<TP){const n=t>9?-1:0;f={open:1.5,look:[clamp(n*seg(t,9,9.4),-1,0)+Math.sin(t*50)*.08,t>11.5?.7:0],mw:1.9,mh:.35+.2*Math.abs(Math.sin(t*20))};b=[.4,.09]}
    else if(t<16.7){f={open:t<15.5?.5:1.1,look:[0,t<15.5?0:1],mw:.8,mh:t<15.5?.7:.3};b=[.2,.04]}
    else if(t<20.6){f={open:bl(t,3)*.95,look:[.5*Math.sin(t*2),0],mw:2,mh:.7};b=[.12,.04];p[1]+=Math.abs(Math.sin(t*9))*.06}
    else if(t<TB){const w=seg(t,21.9,22.2);const gulp=wob(t,23.88,16,5);f={open:lerp(1,1.5,w)*(t>23.86&&t<24.05?.1:1),look:[.1*w,w*(t<23.9?1:0)],mw:lerp(1.8,.8,w),mh:lerp(.6,.9,w)};b=[.35*w,.07*w];q=[1-.1*gulp,1+.14*gulp,1-.1*gulp];if(t>24.05){const z=seg(t,24.05,TB);q=[1+.45*z+Math.sin(t*90)*.04,1+.05*z,1+.45*z];f={open:1.65,look:[0,0],mw:2.2*(1-z*.4),mh:.3}}}
    else if(t<28.9){p[0]+=Math.sin(t*80)*.05;q=[1.05,.96,1.05];f={open:.25,look:[0,0],mw:1.5,mh:1.4};b=[.3,.05];if(t>25.0)p[1]=P0[1]+(t-25)**2*3.2}
    if(t>28.9){const k=seg(t,28.9,31.0);p=[3.3+Math.sin((1-k)*7)*.45*(1-k),lerp(SY+5.6,SY+pop.H,k),SHZ+.1];r=[0,0,Math.sin(t*2.6)*.16*(1-k)];q=[1,1,1];p[1]+=Math.abs(wob(t,31.0,18,6))*.1;f={open:t<31?.75*bl(t,3):bl(t,3),look:[-.5,t<31?-.5:0],mw:2.1,mh:.65};b=[.08,.04]}}
  }else{
   if(t<T0){if(s===don){p=[L[0],s.H+hop(seg(t,0,.6),2)*.2,L[1]];f={open:1.2,look:[.8,1],mw:1,mh:1};r=[0,.4,0]}
    else{const y=TW.get(s);p=[TX+sway*(y*.5),y,TZ];r=[0,0,-sway*(y*.22)];f=s===gum?{open:1.1,look:[.8,.5],mw:1.8,mh:.9}:{open:s.i==0?.35:.8,look:[0,.9],mw:1.5,mh:.25};b=s===gum?[.1,.05]:[-.3,-.04];if(s===gum){h=[[-.45,.1,.2],[lerp(.75,.98,hop(seg(t,.05,.6),1)),.5,-.55]];r[2]-=.12}}}
   else if(t<3.2||s===don&&t<3.2){if(s===don){p=[L[0],s.H,L[1]];r=[0,.4,0];f={open:1.5,look:[.8,t<1.9?.5:-.1],mw:1,mh:1.4};b=[.3,.06]}
    else{const y=TW.get(s);const d=T0+[0,.05,.1,0,.16][s.i];const te=1.4+[-.25,0,.05,0,.2][s.i];const k=seg(t,d,te);p=arc(k,[TX,y,TZ],[L[0],s.H,L[1]],.55);const w=Math.PI*2*(L[0]>TX?-1:1);r=[0,0,w*ease.io(k)];p[1]+=Math.abs(wob(t,te,17,5))*.3;f=k<1?{open:1.6,look:[0,-1],mw:1.3,mh:2.1}:{open:t<2.2?.5:1.3,look:[toPop(L[0]),0],mw:1.1,mh:t<2.2?.25:.8};b=[.3,.05];if(k<1)h=[[-.5,.55,.1],[.5,.55,.1]]}}
   else if(t<6.0){const st=seg(t,3.3,3.6);const dx=Math.sign(L[0]-P0[0])*.35;const go=4.7+s.i*.09,k=seg(t,go,go+.55);const a=[L[0]+dx*st,s.H,L[1]-.1*st],c=[s.HD[0],s.H+s.HD[2],s.HD[1]];p=arc(k,a,c,1.5);if(k<=0)p[1]+=hop(st)*.18;f={open:1.45,look:[toPop(L[0]),0],mw:k>0&&k<1?1.3:.8,mh:k>0&&k<1?1.6:.5};b=[.35,.07];if(k>0&&k<1){r[2]=(L[0]>-2?1:-1)*k*6.283;h=[[-.5,.5,0],[.5,.5,0]]}}
   else if(s!==chp&&t<16.6){p=[s.HD[0],s.H+s.HD[2]-(t>14.95&&t<15.6?.45*hop(seg(t,14.95,15.6)):0)+Math.sin(t*2+s.i)*.02,s.HD[1]];const tense=seg(t,11.3,12);f={open:lerp(1.05,1.35,tense)*bl(t,s.i),look:[.9,0],mw:.9,mh:.35};b=[.3,.04];if(s===don&&t>8.6&&t<15.4){f={open:.08,look:[0,0],mw:1,mh:.3};b=[.35,-.03];p[0]+=Math.sin(t*46)*.015}if(t>15.6){f={open:1.1,look:[1,.3],mw:.9,mh:.4};b=[.1,.06]}}
   else if(s===chp&&t<16.6){const up=seg(t,6.0,6.5);const wk=kf(t,[[6.6,0],[9.0,.62],[9.6,.62],[11.2,1]]);const c=[s.HD[0],s.H+s.HD[2],s.HD[1]],w0=[-2.35,s.H,1.95],w1=[-1.55,s.H,1.75];if(up<1)p=arc(up,c,w0,1.0);else p=[lerp(w0[0],w1[0],wk),s.H+Math.abs(Math.sin(wk*Math.PI*5))*.14,lerp(w0[2],w1[2],wk)];const ln=ease.io(seg(t,11.4,13.4));r=[0,.35,-.16*ln+Math.sin(t*40)*.008*ln];p[0]+=.12*ln;f={open:lerp(1.1,1.35,ln)*bl(t,2),look:[.8,.1],mw:lerp(1.5,1.1,ln),mh:lerp(.3,.45,ln)};b=[lerp(-.1,.32,ln),.03];if(t<7.6&&t>6.5){f.look=[0,0];f.mw=2;f.mh=.3;b=[-.35,-.02]}h='spoon';if(t>14.9){f={open:t<15.4?.08:1.1,look:[1,.4],mw:.9,mh:.4};r[2]=.12;b=[.15,.05]}}
   else if(t<TB){const go=16.6+s.i*.12,k=seg(t,go,go+.7);const a=s===chp?[-1.43,s.H,1.75]:[s.HD[0],s.H+s.HD[2],s.HD[1]],c=[s.GA[0],s.H,s.GA[1]];p=arc(k,a,c,s===chp?.3:1.2);const la=t>17.3&&t<20.3?1:0;p[1]+=la*Math.abs(Math.sin(t*11+s.i))*.16;r=[0,-toPop(c[0])*-.35,la*Math.sin(t*11+s.i)*.1];f={open:la?.35:bl(t,s.i),look:[toPop(c[0]),0],mw:2.1,mh:la?1.0+.4*Math.sin(t*22+s.i):.5};b=[.15,.05];h=la?[[-.3,-.05,.38],[.3,-.05,.38]]:h;
    const w=seg(t,20.9+s.i*.12,21.2+s.i*.12);if(w>0){f={open:lerp(1,1.45,w),look:[toPop(c[0])*(t<23.6?.4:1),t<23.5?1:-.2],mw:.9,mh:lerp(.4,1.0,w)};b=[.3*w,.07*w];if(t>23.95){f.open=1.6;f.mh=1.8;p[1]+=.0}}}
   else if(t<27.6){const d=TB+.05+s.i*.07,k=clamp((t-d)/1.15);const a=[s.GA[0],s.H,s.GA[1]];const e=k*k*(2.2-1.2*k);p=[lerp(a[0],s.SH*.8,k)+Math.sin(k*8+s.i)*.5,a[1]+e*13,lerp(a[2],s.i%2?6.5:3.2,k)];r=[k*3*(s.i%2?1:-1),0,(s.i%2?1:-1)*k*7];f={open:1.65,look:[0,-1],mw:1.4,mh:2.4};b=[.35,.08];h=[[-.6,.5,.1],[.6,.5,.1]]}
   else{const d=27.75+s.i*.13,k=seg(t,d,d+.42);const c=[s.SH,SY+s.H,SHZ];p=[c[0],lerp(SY+7,c[1],k*k)+(k>=1?Math.abs(wob(t,d+.42,17,6))*.22:0),c[2]];f={open:bl(t,s.i+1)*1.15,look:[0,0],mw:1.0,mh:.25};b=[.12,.05];if(k<1){f={open:1.6,look:[0,-1],mw:1.3,mh:2};h=[[-.5,.55,.1],[.5,.55,.1]]}
    if(t>29.1){f.look=[.9,t<31?lerp(1,-.0,seg(t,29.5,31)):0];f.mw=1.2}if(t>31.5){f.look=[s.SH<JX?.8:-.8,.3];f={...f,mw:2.1,mh:.7};p[1]+=t>32?Math.abs(Math.sin(t*9+s.i))*.12:0}}
  }
  s.g.position.set(...p);s.g.rotation.set(...r);s.g.scale.set(...q.map(x=>x*S));s.f.set(f);s.b(...b);s.g.updateMatrixWorld(true);
  if(s===chp){const I=new THREE.Matrix4().copy(s.g.matrixWorld).invert();const wear=t>6.0&&t<17.0;HEL.visible=wear;SPO.visible=t>6.0&&t<16.7;
   if(wear){const u=ease.bounce(seg(t,6.3,6.75)),of=seg(t,16.6,17);HEL.position.set(p[0]+.1*0,p[1]+(.52+(1-u)*2.4+of*3)*1,p[2]);HEL.rotation.set(-.08,0,r[2]-.06+of*2);}
   if(SPO.visible){const ln=ease.io(seg(t,11.4,14.2)),lift=ease.back(seg(t,14.55,14.85)),back=seg(t,14.95,15.2);const hand=V(p[0]+.62,p[1]-.15,p[2]+.42);const rest=V(p[0]+.95,p[1]+2.1,p[2]+.3),tip=V(P0[0]-.12,P0[1]+.66*S+.08*lift,P0[2]+.12);const tr=ln*(1-back)*.02;const T=rest.clone().lerp(tip,ln).lerp(rest,back);T.x+=Math.sin(t*55)*tr;const d=V().subVectors(T,hand).normalize();const c=hand.clone().addScaledVector(d,hand.distanceTo(T)-1.66);SPO.position.copy(c);SPO.quaternion.setFromUnitVectors(V(0,1,0),d);const h1=c.clone().addScaledVector(d,-.55),h2=c.clone().addScaledVector(d,-1.05);if(h==='spoon')h=[h2.applyMatrix4(I),h1.applyMatrix4(I)]}
   if(h==='spoon')h=[[-.62,-.35,.2],[.62,-.35,.2]]}
  if(s.a)s.a.pose(h[0],h[1]);
 }
 // can tab
 {const k=ease.back(seg(t,14.6,14.9));tab.rotation.x=-1.1*k;hole.visible=t>14.7}
 // the one sad bubble
 {const k=seg(t,15.05,16.45);bub.visible=k>0&&k<1;const s=ease.out(clamp(k*4))*(1+.05*Math.sin(t*20));bub.scale.setScalar(s);bub.position.set(P0[0]+Math.sin(t*4)*.12,P0[1]+.75+k*2.1,P0[2]-.05)}
 {const m=mintAt(t);MINT.visible=t<23.86;MINT.position.set(...m.p);MINT.rotation.set(0,0,m.r)}
 // foam
 {const e=t-TB;FM.visible=e>0&&t<29.6;if(FM.visible){const src=[pop.g.position.x,Math.min(pop.g.position.y,30)+.6,P0[2]];const front=e*26;const stop=t>26.9;for(let i=0;i<NF;i++){const o=FP[i];let x,y,z,s=o.s;
    if(i<520){const c=(o.p+e*1.05)%1;y=c*16;const born=e-c/1.05;const w=.18+c*1.5+Math.max(0,c-.45)*3.4;x=P0[0]+Math.cos(o.a+e*2)*o.r*w;z=P0[2]-.1+Math.sin(o.a+e*2)*o.r*w*.8;y+=.9;if(y>front+1||born<0||born>2.5)s=0;s*=.45+c*1.3}
    else{const k=clamp(e/1.2);const w=5.5*ease.out(k)*Math.sqrt(o.u);x=P0[0]+Math.cos(o.a)*w;z=1+Math.sin(o.a)*w*.45;y=.05;s*=k*(1.1-o.u*.4)*(1+.1*Math.sin(t*5+i));if(z>3.9)s=0;if(z<-2.6)s=0}
    dm.position.set(x,y,z);dm.scale.setScalar(Math.max(.0001,s));dm.updateMatrix();FM.setMatrixAt(i,dm.matrix)}FM.instanceMatrix.needsUpdate=true}}
 // parachute over Pop
 PAR.visible=t>28.8&&t<32.2;{const k=seg(t,31.05,31.7);PAR.position.set(pop.g.position.x+k*.7,pop.g.position.y+.6-k*.3,pop.g.position.z-.1*k);PAR.rotation.z=pop.g.rotation.z-k*1.2;PAR.scale.set(1,1-k*.75,1);if(t>31.7)PAR.position.x+=(t-31.7)*2,PAR.position.y-=(t-31.7)*3}
 // jar: Cookie was in there all along
 {const w=wob(t,T0+.1,20,4)*.05;JAR.rotation.z=w;const u=ease.back(seg(t,31.45,31.8));LID.position.set(.12*u,1.79+.62*u,0);LID.rotation.z=-.3*u;ck.g.visible=t>31.3;ck.g.position.set(0,lerp(.75,1.72,u),.12);ck.g.scale.setScalar(1.12);ck.f.set({open:bl(t,2),look:[t<32.2?-.9:0,.1],mw:2,mh:.7});ck.b(.1,.04);const wv=Math.sin(t*15)*.16;ck.a.pose([-.62,-.05,.4],[.62+wv,t>31.8?.5:-.1,.25])}
 let am=0;for(const[a,v,d]of[[T0,.05,.3],[1.4,.07,.3],[1.95,.1,.35],[14.9,.03,.2],[23.88,.03,.2],[27.0,.05,.4]])if(t>a&&t<a+d)am=Math.max(am,v*(1-(t-a)/d));if(t>TB&&t<27.0)am=.13;if(t>24.05&&t<TB)am=.05;const[sx,sy]=shake(t,am,58);
 const c=kf(t,[[0,[.6,5.8,13.6,5.0,.6]],[.62,[.6,5.7,13.8,4.9,.6]],[1.5,[0,4.2,16.8,2.7,0],'out'],[3.2,[-.3,3.8,16.4,2.4,-.3]],[6.0,[-.6,3.5,14.0,2.2,-.6]],[8.8,[-.6,3.3,12.8,2.1,-.6]],[11.6,[-.35,3.0,10.8,1.9,-.35]],[14.6,[-.15,2.7,8.6,1.75,-.15]],[14.95,[-.15,2.7,8.6,1.75,-.15]],[16.2,[-.1,3.0,10.2,2.3,-.1]],[17.6,[0,3.4,13.6,2.0,0]],[20.0,[0,3.3,13.0,2.1,0]],[20.7,[.6,6.0,8.4,5.7,.6],'io'],[21.7,[.55,5.8,7.8,5.6,.55]],[23.6,[.35,3.1,9.0,2.1,.35]],[24.3,[.35,2.8,8.4,1.7,.35]],[24.75,[0,4.0,17.6,3.8,0],'out'],[26.6,[0,6.0,17.4,6.6,0]],[27.6,[.1,7.4,15.0,6.9,.1]],[31.0,[.15,7.3,14.3,6.8,.15]],[33.4,[.15,7.1,13.6,6.7,.15]]]);
 cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(c[4]+sx,c[3]+sy,0);
});
