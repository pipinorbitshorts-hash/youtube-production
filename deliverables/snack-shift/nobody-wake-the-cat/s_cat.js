import {THREE,setup,mat,mesh,box,cyl,cap,face,tex,kf,clamp,lerp,ease,rng,shake} from './common.js';
import {gummy,donut,juice,bag,popcorn,arms,brows,kitchen,windowBox,steel,V,bl,seg,hop,wob,link} from './cast.js';
const D=35.6,CY=235;
const K=setup({dur:D,env:.3,exposure:1.0,captions:[
 {t0:.35,t1:2.3,s:'Do NOT wake\n*the cat.*',size:112,y:CY},{t0:3.2,t1:5.4,s:'Home is *that* way',size:100,y:CY},{t0:6.0,t1:7.6,s:'Donut. *No.*',size:120,y:CY},{t0:11.4,t1:13.6,s:'Chips had\nan *idea*',size:112,y:CY},{t0:17.4,t1:19.4,s:'ah… *AH…*',size:130,y:CY},{t0:22.6,t1:24.4,s:'Wait. Where’s\n*Popcorn?*',size:112,y:CY},{t0:24.9,t1:26.4,s:'Do. Not. *Laugh.*',size:112,y:CY},{t0:32.6,t1:35.6,s:'The cat just\nwanted to *pop*',size:112,y:CY}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#141433');
const key=sun([-6,12,9],1.9,'#b9c8ff',10),hemi=new THREE.HemisphereLight('#a9b8ff','#5a4a86',.75);scene.add(hemi);const lamp=new THREE.PointLight('#ffc36b',16,9,1.5);lamp.position.set(3.4,2.6,2.6);scene.add(lamp);
const kit=kitchen(scene,{tile:'#3d5bb8',grout:'#2c4390',top:'#c9b8e8',front:'#7a4fc0',wallZ:-3.6,edge:4.4});windowBox(kit,[-2.7,5.3,-3.5],2.5,2.8).set(0);
const sp=(r,m,p,par,s)=>{const x=mesh(new THREE.SphereGeometry(r,40,30),m,p,par);if(s)x.scale.set(...s);return x};
// --- the cat
const fur=mat('#ff9a3c',{roughness:.85}),fur2=mat('#e0761c',{roughness:.85}),cream=mat('#ffe6c4',{roughness:.85}),dark=mat('#3a2230',{roughness:.4}),pink=mat('#ff8fa3',{roughness:.5});
const CAT=new THREE.Group();CAT.position.set(.1,0,-1.5);scene.add(CAT);const bod=new THREE.Group();CAT.add(bod);sp(1.6,fur,[.75,1.45,-.55],bod,[1.6,.95,.95]);for(let i=0;i<4;i++){const s=mesh(new THREE.TorusGeometry(1.52,.12,10,50,2.1),fur2,[.2+i*.62,1.45,-.55],bod);s.rotation.set(0,Math.PI/2,.5);s.scale.set(.95*[.94,1,.97,.83][i],[.97,1,.97,.85][i],1)}
const tl=new THREE.CatmullRomCurve3([V(2.9,.6,-.7),V(3.5,.45,.1),V(2.6,.33,1.1),V(1.9,.3,1.25)]);mesh(new THREE.TubeGeometry(tl,40,.27,16),fur,null,CAT);sp(.3,fur2,[2.1,.3,1.25],CAT);
const HD=new THREE.Group();CAT.add(HD);sp(1.0,fur,[0,0,0],HD,[1.16,.92,.92]);for(const k of[-1,1]){const e=mesh(new THREE.ConeGeometry(.36,.62,4),fur,[k*.7,.9,-.05],HD);e.rotation.set(0,Math.PI/4,-k*.28);HD['e'+k]=e;const i=mesh(new THREE.ConeGeometry(.2,.4,4),pink,[0,-.04,.13],e);i.rotation.y=0;sp(.3,cream,[k*.2,-.34,.78],HD,[1,.78,.7]);for(let j=0;j<3;j++){const w=cyl(.012,.012,.95,mat('#fff'),[k*.86,-.3-.1*j+.08,.8],HD);w.rotation.z=Math.PI/2+k*(j-1)*.17}}
sp(.13,pink,[0,-.18,1.0],HD,[1.2,.8,.7]);for(let i=-1;i<2;i++){const s=box(.09,.36,.06,.03,fur2,[i*.24,.62-.05*Math.abs(i),.68],HD);s.rotation.x=-.62}
const shut=[-1,1].map(k=>{const a=mesh(new THREE.TorusGeometry(.2,.035,8,24,Math.PI),dark,[k*.42,.13,.83],HD);a.rotation.set(-.1,k*.35,Math.PI);return a});
const eyes=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.42,.12,.74);g.rotation.y=k*.3;HD.add(g);sp(.27,mat('#d8ff6a',{roughness:.12,emissive:'#8fb52a',emissiveIntensity:.45}),null,g,[1,1.08,.5]);const p=sp(.15,dark,[0,0,.09],g,[.6,1.2,.5]);sp(.05,mat('#fff',{emissive:'#fff'}),[.07,.1,.16],g);g.p=p;return g});
const mouth=sp(.13,dark,[0,-.46,.98],HD,[1,.4,.4]);
const paws=[-1,1].map(k=>{const a=mesh(new THREE.CylinderGeometry(1,1,1,20),fur,null,CAT),p=new THREE.Group();CAT.add(p);sp(.36,cream,[0,0,0],p,[1,.72,1.15]);for(const i of[-1,0,1]){const l=box(.03,.2,.05,.01,fur2,[i*.12,.02,.4],p);l.rotation.x=-.3}return{a,p,s:V(k*.75-.45,.75,.1),k}});
// --- bubble wrap, one instance per bubble
const X0=-2.55,X1=2.6,Z0=.55,Z1=2.95,STEP=.36;const B=[];for(let j=0;Z0+j*STEP*.88<=Z1;j++)for(let i=0;X0+i*STEP<=X1;i++)B.push({x:X0+i*STEP+(j%2)*STEP/2,z:Z0+j*STEP*.88,t:1e9});
const sheet=box(X1-X0+.45,.04,Z1-Z0+.4,.015,mat('#3f9be0',{roughness:.25}),[(X0+X1)/2+.05,.03,(Z0+Z1)/2],scene);sheet.castShadow=false;
const BM=new THREE.InstancedMesh(new THREE.SphereGeometry(.165,16,10,0,6.283,0,Math.PI/2),mat('#d3efff',{roughness:.04,transparent:true,opacity:.6,metalness:.05}),B.length);BM.frustumCulled=false;BM.receiveShadow=true;scene.add(BM);
const LANE=1.75;const near=(x,z,n=1,t,r=9)=>B.filter(b=>b.t>1e8).map(b=>[Math.hypot(b.x-x,b.z-z),b]).sort((a,b)=>a[0]-b[0]).slice(0,n).forEach(([d,b],i)=>{if(d<r)b.t=t+i*.012});
const POPS=[];const pp=(x,z,t,n=1)=>{near(x,z,n,t);POPS.push([+t.toFixed(3),+(x/3).toFixed(2),n])};
pp(-2.5,2.0,.12,3);const dR=t=>kf(t,[[6.9,-3.2],[8.9,2.9,'lin']]);for(let t=7.13;t<8.8;t+=.075)pp(dR(t),1.45,t,1);
const R=rng(5);const popAt=[26.5,26.75,26.95,27.08,27.2,27.3,27.38,27.45,27.52,27.58,27.65];
pp(-1.35,2.1,30.35,5);const party=[];for(let t=31.6;t<35.4;t+=.085+R()*.06){const x=X0+.2+R()*4.7,z=.75+R()*2.0;party.push([t,x,z]);pp(x,z,t,2)}
window.EVENTS=POPS;
const zz=[...Array(5).keys()];
// --- snacks
const S=.92;const mk=(f,i)=>{const s=f();s.g.scale.setScalar(S);scene.add(s.g);s.H=s.hh*S+.05;s.i=i;s.b=brows(s.f,{y:.2});return s};
const chp=mk(bag,0),don=mk(donut,1),gum=mk(gummy,2),jui=mk(juice,3),cor=mk(popcorn,4),all=[chp,don,gum,jui,cor];const gm=gum.g.children[0].material;gum.g.children.filter(o=>o.isMesh&&Math.abs(Math.abs(o.position.x)-.33)<.001).forEach(o=>o.visible=false);gum.a=arms(gum.g,null,{sh:[.29,-.03,.08],r:.085,hr:.13,m:gm});
// home: a bread box with a warm light inside
const HM=new THREE.Group();HM.position.set(3.35,0,-.05);scene.add(HM);box(1.6,1.9,1.7,.25,mat('#ff6f61',{roughness:.35}),[.25,.95,0],HM);const hole=box(.12,1.35,1.3,.2,new THREE.MeshBasicMaterial({color:'#ffd98a'}),[-.6,.72,.25],HM);const sg=box(1.35,.5,.1,.06,mat('#fff3d6'),[.1,2.2,.95],HM);{const p=mesh(new THREE.PlaneGeometry(1.2,.42),new THREE.MeshStandardMaterial({transparent:true,map:tex(400,140,(c,w,h)=>{c.fillStyle='#d6336c';c.font='120px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('HOME',w/2,h/2+6)})}),[.1,2.2,1.01],HM);p.castShadow=false}
const kern=[...Array(34).keys()].map(i=>{const r=rng(i+60);const g=new THREE.Group();const m=mat(i%3?'#fff4cf':'#ffe08a',{roughness:.8});for(let j=0;j<4;j++)mesh(new THREE.SphereGeometry(.075,12,9),m,[(r()-.5)*.15,(r()-.5)*.15,(r()-.5)*.13],g);scene.add(g);return{g,t:popAt[i%11]+.01*i/11,a:r()*6.283,v:.6+r()*1.7,u:4+r()*3.5}});
const raft=t=>kf(t,[[14.0,-3.15],[17.2,-2.05,'io'],[20.4,-1.9,'lin'],[22.2,2.55,'io']]);
const M4=new THREE.Object3D();
K.expose(t=>{
 const alarm=seg(t,27.75,27.85);const joy=t>30.5;const party_=t>31.5;
 key.intensity=1.9+(joy?.5*seg(t,30.5,31.5):0);hemi.intensity=.75+(joy?.3*seg(t,30.5,31.5):0);
 // cat
 const br=Math.sin(t*1.7)*(alarm?.3:1);bod.scale.set(1+.012*br,1+.03*br,1+.012*br);
 const snort=t>8.95&&t<10.8?ease.io(seg(t,8.95,9.3))*(1-ease.io(seg(t,10.1,10.7))):0;const sn=t>17.1&&t<20.4?1:0;const inhale=sn?kf(t,[[17.1,0],[17.7,.45],[18.0,.3],[18.8,1],[19.35,1.05],[19.6,.95],[20.3,0]]):0;const up=Math.max(snort,alarm);
 const hx=lerp(-.55,-.65,alarm),hy=.93+.03*br+up*.75+inhale*.35,hz=.55;HD.position.set(hx,hy+(party_?Math.abs(Math.sin(t*9))*.1:0),hz);HD.rotation.set(-.05*up-inhale*.28+(alarm&&!joy?.1:0),(alarm?lerp(0,-.35,seg(t,28.3,28.8)):0)+(party_?Math.sin(t*4.5)*.2:0),lerp(.13,0,up)+(party_?Math.sin(t*9)*.07:0));
 for(const k of[-1,1]){let tw=0;for(const a of[.12,.35])tw+=wob(t,a,30,6);if(t>7.1&&t<9)tw=Math.sin(t*40+k)*.5;HD['e'+k].rotation.z=-k*.28+tw*.28*(k>0?1:.4)+(alarm&&!joy?-k*.1:0)}
 const wide=t>27.75;const peek=t>9.35&&t<9.95?.34:0;shut.forEach(a=>a.visible=!wide&&!peek);const happy=joy?1:0;eyes.forEach((e,i)=>{e.visible=wide||!!peek;let o=wide?lerp(.2,1.1,ease.back(seg(t,27.75,27.95))):peek;if(t>29&&t<29.12)o=.1;if(party_&&(t%1.9)<.12)o=.1;e.scale.set(1.08,o,1);const tx=t<30.2?-.5:party_?Math.sin(t*4)*.5:-.4;e.p.position.set(tx*.09,-.05,.09);e.p.scale.set(happy?1.35:kf(t,[[28,.5],[30.4,.55],[30.7,1.35]]),1.2,.5)});
 mouth.scale.set(joy?1.9:1,joy?1.0+.3*Math.sin(t*12):sn?.4+inhale*1.4:snort?.7:.3,.4);
 // paws: tucked, then the slow press
 paws.forEach(o=>{let p=V(o.k*.62-.5,.27,1.25);if(o.k<0&&t>28.6){const w=[-1.45,.38,3.6];const y=kf(t,[[28.6,.27],[29.4,2.7],[30.2,2.75],[30.35,.3,'in'],[30.9,.3],[31.2,1.1],[31.55,.9]]),k=ease.io(seg(t,28.6,29.4));p=V(lerp(p.x,w[0],k),y,lerp(p.z,w[2],k))}if(o.k>0&&t>31.0){const k=ease.io(seg(t,31.0,31.5));p=V(lerp(p.x,1.05,k),lerp(.27,.9,k),lerp(p.z,3.5,k))}if(party_){const q=Math.abs(Math.sin(t*7+(o.k>0?1.57:0)));p.y=.3+q*1.0;p.x+=Math.sin(t*1.7+o.k)*.5}
  o.p.position.copy(p);const s=o.s.clone();link(o.a,s,p.clone().add(V(0,.02,-.12)),.3)});
 // bubbles
 B.forEach((b,i)=>{const d=t-b.t;const s=d<0?1:1+.5*Math.exp(-d*14);M4.position.set(b.x,.045,b.z);M4.scale.set(s,d<0?1:Math.max(.12,.12+.9*Math.exp(-d*30)),s);M4.updateMatrix();BM.setMatrixAt(i,M4.matrix)});BM.instanceMatrix.needsUpdate=true;
 // snacks
 const rx=raft(t);
 all.forEach(s=>{const w0=[-2.75,-3.75,-3.35,-4.2,-3.05][s.i],z0=[1.95,1.0,2.9,1.9,.3][s.i];let p=[w0,s.H,z0],r=[0,.45,0],q=[1,1,1],f={open:bl(t,s.i),look:[.8,.1],mw:1.1,mh:.3},b=[.15,.03],h=[[-.42,-.1,.22],[.42,-.1,.22]];const cat=t>.12&&t<2.8;
  if(cat){f={open:1.5,look:[.75,.55],mw:.8,mh:.8};b=[.35,.08];if(s===chp){p[0]-=.0;p[1]+=.18*hop(seg(t,.12,.4));r[2]=.05*wob(t,.12,24,5);h=0;q=[1,1-.12*seg(t,0,.12)*(1-seg(t,.12,.3)),1]}}
  if(t>=2.8&&t<6.9)f.look=[.9,.15];
  if(s===don&&t>5.6){if(t<6.9){const k=seg(t,5.8,6.8);f={open:.7,look:[.9,0],mw:1,mh:.3};b=[-.4,-.03];p[0]=lerp(w0,-3.2,k);p[2]=lerp(z0,1.45,k);r[2]=.25*Math.sin(clamp(k*1.2)*Math.PI)}else if(t<8.95){p=[dR(t),s.H+.05,1.45];r=[0,.15,-(dR(t)+3.2)/(.58*S)];f={open:1.4,look:[0,0],mw:1,mh:1};b=[.1,.05]}else{p=[2.95+.1*seg(t,8.9,9.1),s.H,1.45];r=[0,-.5,0];f=t<10.8?{open:1.5,look:[-.8,.6],mw:1,mh:.5}:{open:bl(t,1),look:[-.8,0],mw:2,mh:.6};b=t<10.8?[.4,.08]:[0,.03]}}
  else if(t>6.0&&t<11.0){f={open:1.45,look:[t<8.9?clamp((dR(t)+3)*.4,-.2,1):.7,t>8.9?.6:0],mw:1,mh:1.1};b=[.38,.08];if(t>10.75){f.open=.5;p[1]-=.05}}
  if(s===chp&&t>11.2){const k=ease.io(seg(t,12.2,12.9));if(t<14){f={open:bl(t,2)*1.1,look:[.3,0],mw:2,mh:.5};b=[-.1,.05];p[1]=lerp(s.H,.26,k)+hop(seg(t,12.0,12.9))*.5;p[0]=lerp(w0,-3.15,k);p[2]=lerp(z0,1.75,k);r=[-Math.PI/2*k*.93,.45*(1-k),0]}else if(t<22.6){p=[rx,.26+.02*Math.sin(t*5),1.75];r=[-Math.PI/2*.93,0,0];f={open:bl(t,2),look:[.2,.6],mw:1.5,mh:.3}}else{const k=seg(t,22.6,23.1);p=[2.55,lerp(.26,s.H,k)+hop(k)*.3,1.75];r=[-Math.PI/2*.93*(1-k),-.5*k,0];f={open:1.2,look:[-.9,0],mw:1,mh:.5};b=[.3,.06]}}
  if((s===gum||s===jui)&&t>13.0){const o=s===gum?.28:-.32;const k=seg(t,13.05+(s===jui?.35:0),13.6+(s===jui?.35:0));const on=[rx+o,s.H+.42,1.62];if(t<22.3){p=[lerp(w0,on[0],k),lerp(s.H,on[1],k)+hop(k)*.8,lerp(z0,on[2],k)];r=[0,.35,t>14?Math.sin(t*4+s.i)*.05:0];f={open:1.2*bl(t,s.i),look:[.4,.5],mw:1,mh:.35};b=[.28,.05]}else{const k2=seg(t,22.3+(s===jui?.15:0),22.8+(s===jui?.15:0));const c=s===gum?[2.75,s.H,2.75]:[3.0,s.H,.85];p=[lerp(on[0],c[0],k2),lerp(on[1],c[1],k2)+hop(k2)*.5,lerp(on[2],c[2],k2)];r=[0,-.5*k2,0];f={open:1.2,look:[-.9,0],mw:1.2,mh:.4};b=[.2,.05]}
   if(sn){f={open:1.55,look:[0,.95],mw:1,mh:1.4};b=[.4,.09]}}
  if(s===cor&&t>11){f={open:bl(t,4),look:[.8,.0],mw:1,mh:.35};b=[.35,.02];if(t>23.0&&t<24.8){f={open:1.1,look:[.9,0],mw:.9,mh:.3};b=[.42,.03]}if(t>=24.8&&t<27.75){const g=seg(t,24.8,27.2);r=[0,.45,Math.sin(t*34)*.05*g];p[1]+=Math.abs(Math.sin(t*17))*.07*g;q=[1+.16*g,1-.05*g+.1*g*Math.sin(t*30),1+.16*g];f={open:lerp(.6,.1,g),look:[.5,0],mw:2.2,mh:lerp(.2,1.7,clamp((t-26.4)/.5))};b=[.15,.0]}}
  if(s!==cor&&t>24.6&&t<27.75){f={open:1.5,look:[-.9,0],mw:.9,mh:.9};b=[.42,.09]}
  if(t>=27.75&&t<30.6){f={open:1.6,look:s===cor?[.8,.9]:[-.6,.8],mw:.8,mh:.35};b=[.42,.1];p[0]+=Math.sin(t*50+s.i)*.012;if(t>29.3&&s===cor)f.look=[.5,1]}
  if(t>=30.6){f={open:1.3*bl(t,s.i),look:s===cor?[.7,.4]:[-.7,.4],mw:1,mh:.7};b=[.2,.06]}
  if(t>31.7+s.i*.12){const k=seg(t,31.7+s.i*.12,32.3+s.i*.12);const tg=[[1.0,1.7],[1.95,1.3],[.15,2.5],[2.0,2.6],[-1.9,1.6]][s.i];const a=[...p];p=[lerp(a[0],tg[0],k)+(k>=1?Math.sin(t*2.1+s.i)*.25:0),s.H+(k<1?hop(k)*1.1:Math.abs(Math.sin((t+s.i*.21)*7.5))*.62),lerp(a[2],tg[1],k)];r=[0,Math.sin(t*3+s.i)*.4,Math.sin(t*7+s.i)*.1];f={open:bl(t,s.i)*1.05,look:[0,0],mw:2.2,mh:1.1};b=[.08,.06];h=[[-.48,.42,.1],[.48,.42,.1]]}
  s.g.position.set(...p);s.g.rotation.set(...r);s.g.scale.set(...q.map(x=>x*S));s.f.set(f);s.b(...b);
  if(s===gum){s.g.updateMatrixWorld(true);const I=new THREE.Matrix4().copy(s.g.matrixWorld).invert();HD.updateMatrixWorld(true);if(t>18.95&&t<20.6){const k=ease.out(seg(t,19.0,19.35))*(1-ease.io(seg(t,20.25,20.6)));const n=V(0,-.2,1.12).applyMatrix4(HD.matrixWorld);h=[V(-.42,-.12,.22).lerp(n.clone().add(V(-.1,0,.05)).applyMatrix4(I),k),V(.42,-.12,.22).lerp(n.clone().add(V(.12,0,.05)).applyMatrix4(I),k)]}s.a.pose(...(h||[[-.42,-.1,.22],[.42,-.1,.22]]))}});
 kern.forEach(k=>{const d=t-k.t;k.g.visible=d>0;if(d>0){const T=(k.u+Math.sqrt(k.u*k.u+4*9*.9))/18;const d2=Math.min(d,T);k.g.position.set(-3.05+Math.cos(k.a)*k.v*d2,Math.max(.1,1.0+k.u*d2-9*d2*d2),.45+Math.sin(k.a)*k.v*.7*d2);k.g.rotation.set(d2*7,d2*5,0)}});
 let am=0;for(const[a,v,d]of[[.12,.05,.2],[27.75,.06,.4],[30.35,.09,.35]])if(t>a&&t<a+d)am=Math.max(am,v*(1-(t-a)/d));const[sx,sy]=shake(t,am,58);
 const c=kf(t,[[0,[-2.0,2.3,8.6,1.35]],[1.8,[-1.7,2.4,9.4,1.5]],[3.0,[.2,4.1,18.6,2.3]],[5.6,[.2,4.0,18.2,2.25]],[6.8,[-.3,3.6,16.2,2.1]],[8.9,[.3,3.5,15.6,2.1]],[9.3,[-.2,2.9,11.8,1.9]],[10.6,[-.2,2.9,11.6,1.9]],[11.6,[-1.7,2.8,10.6,1.5]],[14.0,[-1.6,2.8,10.8,1.5]],[17.0,[-1.1,2.7,9.8,1.6]],[19.4,[-1.05,2.6,9.0,1.65]],[20.6,[-.9,2.8,10.4,1.6]],[22.2,[1.3,3.1,13.2,1.8]],[23.4,[1.5,2.8,11.4,1.6]],[24.0,[1.4,2.8,11.4,1.6]],[24.7,[-2.3,2.3,8.8,1.35],'io'],[27.6,[-2.3,2.1,7.6,1.25]],[27.95,[-1.0,2.7,11.4,1.9],'out'],[30.2,[-1.15,2.9,11.0,1.9]],[30.8,[-.9,2.6,10.0,1.6]],[31.8,[0,3.9,16.8,2.1]],[35.6,[0,3.7,15.4,2.0]]]);
 cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(c[0]+sx,c[3]+sy,.5);
});
// sleepy letters drawn over the picture
window.hud=(c,t,text)=>{if(t>27.6||t>17&&t<20.4||t>8.95&&t<10.7)return;const v=new THREE.Vector3(.2,2.0,-.9);for(let i=0;i<3;i++){const k=((t*.42+i/3)%1);const q=v.clone().add(new THREE.Vector3(k*.9+Math.sin(k*6)*.15,k*1.7,0)).project(cam);c.globalAlpha=Math.sin(k*Math.PI)*.9;text('z',(q.x*.5+.5)*1080,(.5-q.y*.5)*1920,60+k*70,'#cfe0ff',1,.15);c.globalAlpha=1}};
