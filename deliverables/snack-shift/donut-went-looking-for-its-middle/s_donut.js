import {THREE,setup,mat,mesh,box,cyl,cap,face,tex,kf,clamp,lerp,ease,rng,shake} from './common.js';
import {donut,cookie,arms,brows,kitchen,windowBox,steel,V,bl,seg,hop,wob} from './cast.js';
const D=35.4,CY=235;
const K=setup({dur:D,env:.42,exposure:.95,captions:[
 {t0:.45,t1:2.5,s:'Something’s\n*missing.*',size:120,y:CY},{t0:3.0,t1:4.7,s:'A *coin?*',size:120,y:CY},{t0:5.0,t1:6.7,s:'A *button?*',size:120,y:CY},{t0:7.0,t1:9.1,s:'A *grape?*',size:120,y:CY},
 {t0:10.3,t1:13.2,s:'Cookie gave up\na *chip.*',y:CY},{t0:16.4,t1:18.8,s:'Meanwhile…',size:112,y:CY},{t0:23.6,t1:25.0,s:'*Wait.*',size:140,y:CY},{t0:26.4,t1:28.4,s:'*Perfect fit!*',size:120,y:CY},{t0:28.9,t1:30.7,s:'…can’t *see.*',size:115,y:CY},{t0:32.0,t1:35.4,s:'*Better.*',size:145,y:CY}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#2b2350');
const key=sun([-6,12,11],2.3,'#ffeccd',12),hemi=new THREE.HemisphereLight('#e8f3ff','#c59a72',.62);scene.add(hemi);
const kit=kitchen(scene,{tile:'#e8952a',grout:'#c47718',top:'#eaf0f2',front:'#38a88f'});kit.position.x=7;windowBox(kit,[-4.3,6.0,-2.9],3.0,3.2).set(1);windowBox(kit,[8.4,6.0,-2.9],3.0,3.2).set(1);
const sp=(r,m,p,par)=>mesh(new THREE.SphereGeometry(r,36,26),m,p,par);
const glow=new THREE.PointLight('#ffd98a',0,9,1.4);scene.add(glow);
// the counter as a landscape
const SX=9.2,BOWL=new THREE.Group();BOWL.position.set(SX,0,-.9);scene.add(BOWL);{const pts=[[.75,0],[.8,.08],[1.35,.5],[1.62,1.05],[1.7,1.45],[1.6,1.45],[1.5,1.05]].map(a=>new THREE.Vector2(...a));mesh(new THREE.LatheGeometry(pts,56),mat('#4f8df5',{roughness:.2,side:THREE.DoubleSide}),null,BOWL);const s=sp(1.52,mat('#fff',{roughness:.95}),[0,1.3,0],BOWL);s.scale.y=.72;const st=cyl(.05,.05,1.9,steel,[.75,2.35,0],BOWL);st.rotation.z=-.5;const r=rng(6);for(let i=0;i<14;i++){const c=box(.24,.24,.24,.03,mat('#fff',{roughness:.9}),[(r()-.5)*4.4,.12,1.0+r()*1.1],BOWL);c.rotation.y=r()*3}}
const board=box(3.6,.18,2.6,.08,mat('#c98a4b',{roughness:.7}),[13.6,.0,.6],scene);
const mug=(x,z,c)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);cyl(.8,.74,1.5,mat(c,{roughness:.2}),[0,.75,0],g);cyl(.72,.72,.02,mat('#5a3520',{roughness:.2}),[0,1.46,0],g);mesh(new THREE.TorusGeometry(.35,.09,12,26),mat(c,{roughness:.2}),[.85,.78,0],g)};mug(-3.3,-1.5,'#ff6f91');mug(18.3,-1.4,'#8d6bff');
// spoon standing up like a mirror
const SPN=new THREE.Group();SPN.position.set(-1.75,0,.35);scene.add(SPN);{const m=mat('#dfe6f0',{metalness:.95,roughness:.12});const b=sp(.85,m,[0,2.25,0],SPN);b.scale.set(1,1.3,.22);cyl(.09,.13,1.4,m,[0,.65,0],SPN);const j=cyl(.45,.5,.3,mat('#ff5a4d',{roughness:.3}),[0,.15,0],SPN)}
const S=1.45;
const d=donut();d.g.scale.setScalar(S);scene.add(d.g);d.b=brows(d.f,{y:.2});d.a=arms(d.g,'#e3a55c',{sh:[.52,-.1,.05],r:.05,hr:.1});
const mo=mesh(new THREE.SphereGeometry(.055,20,16),mat('#1b1b26',{roughness:.15}),[0,-.36,.26],d.g); // Donut's mouth sits on the lower ring
const refl=donut();refl.g.scale.setScalar(.62);scene.add(refl.g);refl.b=brows(refl.f,{y:.2});
const ck=cookie();ck.g.scale.setScalar(1.4);scene.add(ck.g);ck.b=brows(ck.f,{y:.2});ck.a=arms(ck.g,'#d99a55',{sh:[.46,-.08,.02],r:.05,hr:.1});
// the little donut hole: same glaze, same sprinkles
const HR=.205;const h={g:new THREE.Group()};scene.add(h.g);sp(HR,mat('#e3a55c'),[0,0,-.01],h.g);{const i=sp(HR*1.0,mat('#ff7fb8',{roughness:.2}),[0,.012,.02],h.g);const r=rng(12);for(let j=0;j<11;j++){const a=r()*6.283,q=.5+r()*.8;const s=cap(.011,.035,mat(['#fff','#ffe14d','#6ad1ff','#8bff9a'][j%4]),[Math.cos(a)*Math.sin(q)*HR,Math.sin(a)*Math.sin(q)*HR+.012,Math.cos(q)*HR+.02],h.g);if(Math.abs(s.position.x)<.13&&s.position.y>-.1&&s.position.y<.12)s.visible=false;s.rotation.set(r()*3,r()*3,r()*3)}}
h.f=face(h.g,{y:.03,z:.185,s:.55,gap:.16});h.b=brows(h.f,{y:.21});h.a=arms(h.g,'#ff7fb8',{sh:[.18,-.05,.03],r:.022,hr:.045});
// props
const coin=new THREE.Group();scene.add(coin);{const c=cyl(.25,.25,.05,mat('#ffc933',{metalness:.7,roughness:.25}),null,coin);c.rotation.x=Math.PI/2;const t=mesh(new THREE.TorusGeometry(.2,.018,8,40),mat('#e0a010',{metalness:.7,roughness:.3}),[0,0,.026],coin);const p=mesh(new THREE.PlaneGeometry(.26,.26),new THREE.MeshBasicMaterial({transparent:true,map:tex(128,128,(c,w)=>{c.fillStyle='#b87a00';c.font='118px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('1',64,70)})}),[0,0,.032],coin)}
const btn=new THREE.Group();scene.add(btn);{const c=cyl(.3,.3,.09,mat('#36b5ff',{roughness:.3}),null,btn);c.rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(.26,.035,10,40),mat('#1d93dd',{roughness:.3}),[0,0,.045],btn);for(const x of[-1,1])for(const y of[-1,1]){const k=cyl(.04,.04,.11,mat('#0c2e4a'),[x*.08,y*.08,0],btn);k.rotation.x=Math.PI/2}}
const gr={g:new THREE.Group()};scene.add(gr.g);{const s=sp(.3,mat('#7a3fd1',{roughness:.18}),null,gr.g);s.scale.y=1.12;cyl(.02,.025,.16,mat('#5c8a2a'),[0,.4,0],gr.g);gr.f=face(gr.g,{y:.04,z:.265,s:.62});gr.b=brows(gr.f,{y:.2})}
const chip=mesh(new THREE.ConeGeometry(.1,.15,20),mat('#4a2a1a',{roughness:.4}),null,scene);
// rings the little one tries
const rings=[[.95,.09,'#ffd23f',.75],[.62,.16,'#ff5a4d',.4],[.3,.11,'#cfd6e4',.5]].map(([r,t,c,ro],i)=>{const g=new THREE.Group();scene.add(g);mesh(new THREE.TorusGeometry(r,t,16,60),mat(c,{metalness:i==1?0:.75,roughness:.25}),null,g);if(i==0)for(let j=0;j<9;j++)sp(.09,mat(j%2?'#ff5a8a':'#4fd0ff',{roughness:.15}),[Math.cos(j*.698)*r,Math.sin(j*.698)*r,.1],g);g.r=r;return g});
const spk=[...Array(26).keys()].map(i=>{const s=mesh(new THREE.OctahedronGeometry(.075),new THREE.MeshBasicMaterial({color:['#fff','#ffe66b','#ff9fd0'][i%3]}),null,scene);s.castShadow=s.receiveShadow=false;return s});
const FL=.58*S,GX=13.6;
// Donut rolls: angle follows distance
const DX=t=>kf(t,[[0,-.35],[9.3,-.35],[10.1,.75,'io'],[13.7,.75],[16.2,4.6,'io'],[21.0,5.6],[23.2,GX-1.0,'out'],[25.0,GX-1.0],[25.7,GX-.72,'io'],[40,GX-.72]]);
const HX=t=>kf(t,[[0,GX+1.5],[17.4,GX+1.5],[22.0,GX+2.6],[23.2,GX+.35,'out']]);
K.expose(t=>{
 const fit=t>25.95&&t<31.0;const mag=kf(t,[[25.9,0],[26.2,1],[28.3,1],[28.8,0]]);key.intensity=lerp(2.3,1.5,mag);hemi.intensity=lerp(.62,.45,mag);glow.intensity=mag*8;
 // --- Donut
 let dx=DX(t),dy=FL,ry=0,rz=0,sq=[1,1,1],f={open:bl(t,0),look:[0,0]},b=[.1,.03],mw=1.1,mh=.45,ha=[[-.68,-.28,.12],[.68,-.28,.12]];
 const roll=(a,c)=>-(DX(t)-DX(a))/(FL)*1.0;
 if(t<2.7){ry=-.55;const g=wob(t,.4,20,4);dy+=.2*hop(seg(t,.35,.7));sq=[1-.08*g,1+.1*g,1];f={open:t<.35?1:1.5,look:[-.8,.2]};mw=t<.35?1.2:1.4;mh=t<.35?.4:1.7;b=[.3,t<.35?.02:.08];const u=seg(t,1.2,1.6);if(u>0){ry=lerp(-.55,0,u);f={open:1.3*bl(t,0),look:[0,-1]};mw=1;mh=.6;ha=[[lerp(-.68,-.3,u),lerp(-.28,-.12,u),lerp(.12,.34,u)],[lerp(.68,.3,u),lerp(-.28,-.12,u),lerp(.12,.34,u)]]}}
 else if(t<9.3){f={open:bl(t,0),look:[.5,-.9]};mw=1.3;mh=.4;
  const put=(a,x)=>{const k=seg(t,a,a+.45);ha[1]=[lerp(.9,.18,k),lerp(-.1,-.12,k),.42]};
  if(t<4.8){put(2.9);if(t>3.6){f.look=[0,-1];mw=1.8;b=[.1,.05]}if(t>4.05){f={open:1.3,look:[0,-1]};mw=1;mh=.8;b=[.35,.05];ha[1]=[.68,-.28,.12]}}
  else if(t<6.8){put(4.9);if(t>5.5){f={open:t>5.9?.7:1.1,look:[0,-1]};mw=1.4;mh=.2;b=t>5.9?[-.2,-.02]:[.2,.04]}if(t>6.45)rz=Math.sin((t-6.45)*26)*.1*(1-seg(t,6.45,6.8))}
  else{put(6.95);if(t>7.55){f={open:bl(t,1)*1.1,look:[0,-1]};mw=1.9;mh=.6}if(t>8.1){f={open:1.35,look:[clamp((t-8.3)*2),-.7]};mw=1;mh=.9;b=[.35,.06];ha[1]=[.68,-.28,.12]}}}
 else if(t<13.7){if(t<10.1){rz=-(dx+.35)/FL*0;dy+=hop(seg(t,9.3,10.1),2)*.2}f={open:bl(t,2)*.95,look:[.8,t<10.2?.2:-.2]};mw=1;mh=.3;b=[.3,.02];
  if(t>11.3){const k=seg(t,11.3,11.8);ha[1]=[lerp(.68,.3,k),lerp(-.28,-.12,k),.4];f.look=[0,-1]}if(t>12.0&&t<12.7){f={open:1.2,look:[0,-1]};mw=1.4;mh=.5}if(t>12.7){f={open:1,look:[.7,-.1]};mw=1.9;mh=.45;b=[.35,.02];ry=.35;ha[1]=[.9+.1*Math.sin(t*14),.15,.3];if(t>13.3){f.look=[0,-.8];mw=.9}}}
 else if(t<23.2){rz=roll(13.7);const vis=1;f={open:.7*bl(t,0),look:[0,-.3]};mw=.8;mh=.3;b=[.4,0];ha=[[-.62,-.1,.12],[.62,-.1,.12]]}
 if(t>=20.9&&t<23.2){const k=(DX(23.2)-DX(t))/FL;rz=k}
 if(t>=23.2){const bump=wob(t,23.2,17,5);rz=bump*.12;sq=[1-.1*bump,1+.08*bump,1];f={open:t<23.5?.4:1.35*bl(t,0),look:[1,-.6]};mw=1;mh=.5;b=[.25,.06];
  if(t>24.2){f={open:1.45,look:[t<24.7?1:.7,-.75]};mw=1.1;mh=1.0}
  if(t>25.0){f={open:.9*bl(t,0),look:[.5,-1]};mw=1.6;mh=.6;b=[.1,.05];ha=[[-.75,.05,.2],[.75,.05,.2]]}
  if(fit){const ck_=wob(t,25.97,24,6);sq=[1+.1*ck_,1-.1*ck_,1];f={open:t<28.4?.08:1.2,look:[0,-1]};mw=2.0;mh=.55;b=[.05,.05];dy+=mag*.28*Math.sin(clamp((t-26.0)/2.6)*Math.PI);rz=mag*Math.sin(t*2.2)*.06;ha=[[-.78,lerp(-.1,.35,mag),.2],[.78,lerp(-.1,.35,mag),.2]];
   if(t>28.6){f={open:.55,look:[Math.sin(t*7)*.5,-1]};mw=1;mh=.25;b=[-.1+.3*Math.sin(t*4),-.04];rz=Math.sin(t*8)*.05;ha=[[-.7,-.05+.12*Math.sin(t*11),.25],[.7,-.05-.12*Math.sin(t*11),.25]]}}
  if(t>31.0){f={open:bl(t,0),look:[t<32.2?.9:clamp((HP(t)[0]-dx)*.8,-1,1),t<32.2?-.5:clamp(HP(t)[1]-dy,-1,1)*.8]};mw=2.1;mh=.9;b=[.1,.06];dy+=Math.abs(Math.sin(t*8))*.05*(t<32?1:.5);ry=lerp(0,.55,ease.io(seg(t,31.7,32.2)));ha=[[-.8,.2,.15],[.8,.2,.15]];if(t>33.2)ha=[[-.7,.55+.1*Math.sin(t*16),.1],[.7,.55-.1*Math.sin(t*16),.1]]}}
 d.g.position.set(dx,dy*(sq[1]),.9);d.g.rotation.set(0,ry,rz);d.g.scale.set(...sq.map(x=>x*S));d.f.set(f);d.b(b[0],b[1]);d.a.pose(...ha);mo.scale.set(mw,mh,.45);
 // reflection in the spoon
 refl.g.visible=t<9.5;refl.g.position.set(-1.72,2.25,.56);refl.g.rotation.y=.1;refl.f.set({open:t<.35?1:1.5,look:[.4,0]});refl.b(.3,.05);
 // --- Cookie
 {const vis=t>8.5&&t<18;ck.g.visible=vis;const g=t>12.7;ck.g.position.set(2.55,.52*1.4+Math.abs(wob(t,12.75,14,4))*.0,.85);ck.g.rotation.set(0,-.35,0);const k=seg(t,10.3,10.7),u=seg(t,10.9,11.4);ck.f.set({open:t>10.55&&t<10.8?.1:bl(t,3),look:[-.8,.15],mw:g?1.9:1.3,mh:g?.55:.35});ck.b(.2,.03);const hd=[lerp(.5,.12,k),lerp(-.25,.05,k),lerp(.1,.25,k)];const give=[-.72,-.05,.45];ck.a.pose(t<10.9?[-.6,-.25,.1]:[lerp(-.6,give[0],u),lerp(-.25,give[1],u),lerp(.1,give[2],u)],g?[.62,.3+.12*Math.sin(t*13),.15]:[lerp(hd[0],.6,u),lerp(hd[1],-.25,u),hd[2]])}
 // --- props inside the hole: hole centre is Donut's own centre
 const HC=[dx,dy,.9+.12];
 {coin.visible=t>2.7&&t<5.4;const k=ease.io(seg(t,2.9,3.35)),q=seg(t,4.0,4.35);let p=[lerp(dx+1.35,HC[0],k),lerp(FL-.1,HC[1],k),lerp(1.5,HC[2],k)],r=[0,0,0];if(q>0){p=[HC[0]+.15*q,lerp(HC[1],.05,q*q),lerp(HC[2],1.75,q)];r=[-q*4.7,0,0]}if(t>4.35){const m=t-4.35;p=[HC[0]+.15+m*1.6,.28,1.75];r=[0,.5,-m*6];if(m>.9)coin.visible=false}coin.position.set(...p);coin.rotation.set(...r);const lz=t>3.35&&t<4?Math.sin(t*30)*.04:0;coin.rotation.x+=lz}
 {btn.visible=t>4.8&&t<7.4;const k=ease.io(seg(t,4.95,5.4)),q=seg(t,6.5,6.9);let p=[lerp(dx+1.35,HC[0],k),lerp(FL-.1,HC[1],k),lerp(1.6,HC[2]+.16,k)];if(q>0)p=[HC[0]-.5*q,lerp(HC[1],.12,q*q)+hop(q)*.3,lerp(HC[2]+.16,2.4,q)];btn.position.set(...p);btn.rotation.set(-q*1.5,0,q*3)}
 {gr.g.visible=t>6.8&&t<10.4;const k=ease.io(seg(t,6.95,7.45)),q=seg(t,8.05,8.4);let p=[lerp(dx+1.35,HC[0],k),lerp(FL-.1,HC[1],k),lerp(1.6,HC[2]+.22,k)],r=0;if(q>0)p=[HC[0]+.55*q,lerp(HC[1],.34,q)+hop(q)*.45,lerp(HC[2]+.22,1.8,q)];if(t>8.7){const m=(t-8.7);p[0]+=m*m*2.4;r=-(m*m*2.4)/.32}gr.g.position.set(...p);gr.g.rotation.set(0,0,r);gr.f.set({open:t<7.55?1:t<8.05?1.5:.55,look:[t<8.05?0:-.7,t<8.05?.5:.6],mw:1.4,mh:t>7.55&&t<8.05?1.6:.25});gr.b(t>7.55?-.5:.1,t>7.55?-.03:.03)}
 {const k=seg(t,10.55,11.0),k2=ease.io(seg(t,11.1,11.75)),q=seg(t,12.0,12.35);chip.visible=t>10.5&&t<16;const a=[2.45,.8,1.3],c=[1.7,.72,1.45];let p=[lerp(a[0],c[0],k),lerp(a[1],c[1],k),lerp(a[2],c[2],k)];p=[lerp(p[0],HC[0],k2),lerp(p[1],HC[1],k2),lerp(p[2],HC[2]+.1,k2)];if(q>0)p=[.75,lerp(FL,.08,q*q)+.12*Math.abs(wob(t,12.35,18,5)),lerp(1.1,1.4,q)];chip.position.set(...p);chip.rotation.set(0,0,q>0?q*2:0);chip.scale.setScalar(1.15)}
 // --- the little one
 {let p,r=[0,0,0],s=1.45,fc={open:bl(t,1),look:[0,0],mw:1.2,mh:.4},bb=[.15,.03],hh=[[-.27,-.1,.1],[.27,-.1,.1]];const R0=HR*1.45;const fy=.09+R0;
  if(t<21.6){const spots=[GX-1.15,GX+.35,GX+1.5];const st=[17.2,18.6,20.0];let i=t<18.2?0:t<19.6?1:2;const x=spots[i];const jp=seg(t,st[i]-.25,st[i]+.2);const from=i?spots[i-1]:GX-2.3;p=[lerp(from,x,jp),fy+hop(jp)*.8,1.2];const inn=seg(t,st[i]+.2,st[i]+.4);p[1]+=[.45,.3,.0][i]*inn*(i<2?1:0);hh=[[-.2,-.12,.18],[.2,-.12,.18]];const te=st[i]+.45;
   if(t>te&&t<st[i]+1.15){if(i==0){fc={open:1.1,look:[Math.sin(t*9),.3],mw:1,mh:.4};bb=[.3,.04]}else if(i==1){p[1]-=.28*ease.bounce(seg(t,te,te+.35));fc={open:1.2,look:[0,1],mw:1,mh:.8};bb=[.35,.05]}else{fc={open:.35,look:[0,0],mw:1.4,mh:.25};bb=[-.4,-.04];r[2]=Math.sin(t*40)*.12;s=1.45}}
   if(t>21.0){fc={open:.75,look:[0,-.9],mw:.8,mh:.3};bb=[.42,.02]}}
  else p=HP(t);
  if(t>=21.6&&t<25.0){r=[0,-.3,t<23.2?-(HX(t)-(GX+.35))/R0*.0:0];fc={open:.75,look:[0,-.8],mw:.8,mh:.3};bb=[.42,.02];if(t>23.2){fc={open:t<23.5?.3:1.4*bl(t,2),look:[-1,.7],mw:1,mh:.7};bb=[.3,.07]}if(t>24.2)fc.mh=1.3}
  if(t>=25.0&&t<31.0){fc=t<25.95?{open:1.3,look:[-.5,.6],mw:1.6,mh:1}:t<28.4?{open:.08,look:[0,0],mw:2,mh:.6}:{open:.6,look:[0,Math.sin(t*6)],mw:1,mh:.3};bb=t<28.4?[.1,.05]:[.3+.2*Math.sin(t*5),0];if(fit){r=[0,0,d.g.rotation.z];hh=[[-.2,-.08,.12],[.2,-.08,.12]]}}
  if(t>=31.0){fc={open:bl(t,2),look:[clamp((dx-p[0]),-1,1)*.8,.4],mw:2,mh:.8};bb=[.1,.05];hh=[[-.27,.12,.08],[.27,.12,.08]];const j=JP(t);if(j){r=[0,0,-j.k*6.283*j.d];fc={open:1.3,look:[j.d,0],mw:1.9,mh:1.4};hh=[[-.3,.2,0],[.3,.2,0]]}}
  h.g.visible=t>16;h.g.position.set(...p);h.g.rotation.set(...r);h.g.scale.setScalar(s);h.f.set(fc);h.b(...bb);h.a.pose(...hh)}
 rings.forEach((g,i)=>{const x=[GX-1.15,GX+.35,GX+1.5][i];const st=[17.2,18.6,20.0][i];const stuck=i==2&&t>20.45&&t<20.95;const w=wob(t,st+.2,20,5)*.07;const gone=ease.io(seg(t,22.0,22.8));const rr=g.r+[.09,.16,.11][i];g.position.set(x+[-.6,0,1.3][i]*gone,.09+rr,1.05-gone*1.7);g.rotation.set(0,0,w);if(i==2){const q=ease.io(seg(t,20.3,20.5))*(1-seg(t,20.95,21.1));g.position.y=lerp(.09+rr,.09+HR*1.45+.05,q)+(stuck?Math.sin(t*40)*.03:0);g.position.z=lerp(1.05,1.3,q)-gone*1.7;const o=seg(t,20.95,21.4);g.position.x+=o*.75;g.position.y+=hop(o)*.7;g.rotation.z-=o*5}});
 // magic when the two meet
 glow.position.set(dx,dy+.1,2.4);
 spk.forEach((s,i)=>{const t0=i<16?25.97+i*.035:32.75+(i-16)*.02;const k=seg(t,t0,t0+(i<16?1.6:.9));s.visible=k>0&&k<1;const a=i*2.4;const rr=.8+k*(1.3+(i%4)*.25);s.position.set(dx+Math.cos(a+k)*rr,dy+Math.sin(a+k)*rr+.2*k,1.5);s.scale.setScalar(Math.sin(k*Math.PI)*1.5);s.rotation.y=t*6});
 let am=0;for(const[a,v]of[[.4,.05],[23.2,.07],[25.97,.05],[32.8,.02]])if(t>a&&t<a+.3)am=Math.max(am,v*(1-(t-a)/.3));const[sx,sy]=shake(t,am,58);
 const c=t<16.2?kf(t,[[0,[-1.0,2.3,8.4,1.75]],[1.2,[-.8,2.2,7.6,1.55]],[2.6,[-.1,2.1,7.6,1.35]],[8.6,[.0,2.1,7.2,1.3]],[10.2,[1.55,2.5,9.8,1.6]],[13.6,[1.6,2.3,9.0,1.5]],[16.2,[4.6,3.4,13.5,2.6]]])
  :kf(t,[[16.2,[GX+.1,2.6,10.2,1.5]],[18.4,[GX+.1,2.3,9.0,1.25]],[21.0,[GX+.4,2.2,8.4,1.1]],[22.2,[GX+.2,2.9,11.2,1.7]],[23.2,[GX-.4,2.6,9.8,1.5]],[24.3,[GX-.4,2.1,7.2,1.15]],[25.9,[GX-.65,2.0,6.8,1.15]],[28.2,[GX-.72,2.0,6.4,1.2]],[30.8,[GX-.72,2.0,7.0,1.2]],[32.0,[GX-.7,2.5,8.9,1.55]],[35.4,[GX-.7,2.3,8.2,1.45]]]);
 cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(c[0]+sx,c[3]+sy,.6);
});
// where the little one is from the moment it sets off
function JP(t){for(const[a,b,d]of[[32.45,33.15,1],[33.65,34.3,-1],[34.75,35.4,1]])if(t>=a&&t<b)return{k:(t-a)/(b-a),d};return null}
function HP(t){const R0=HR*1.45,fy=.09+R0,X=GX-.72,hc=[X,FL,1.02];
 if(t<23.2)return[HX(t),fy+Math.abs(Math.sin(t*7))*.12,1.2];
 if(t<25.0)return[GX+.35+.25*ease.out(seg(t,23.2,23.5)),fy+hop(seg(t,23.2,23.5))*.35+(t>24.2?hop(seg(t,24.25,24.55))*.2:0),1.2];
 if(t<25.97){const k=seg(t,25.35,25.95);const a=[GX+.6,fy,1.2];if(k<=0)return[a[0],fy-.0,1.2];return[lerp(a[0],hc[0],k),lerp(a[1],hc[1],k)+hop(k)*.55,lerp(1.5,hc[2],k*k)]}
 if(t<31.0)return[hc[0]+.0,FL+(t<28.8?kf(t,[[25.9,0],[26.2,1],[28.3,1],[28.8,0]])*.28*Math.sin(clamp((t-26.0)/2.6)*Math.PI):0),hc[2]];
 if(t<31.5){const k=seg(t,31.0,31.5);return[lerp(hc[0],X+1.7,k),lerp(hc[1],fy,k)+hop(k)*.8,lerp(hc[2],1.6,k)]}
 // run-up, then back and forth through the hoop
 const L=X-1.75,Rr=X+1.75;const y0=Math.abs(Math.sin(t*9))*.1;
 if(t<32.0)return[X+1.7,fy+y0,1.6];if(t<32.45){const k=ease.io(seg(t,32.0,32.45));return[lerp(X+1.7,L,k),fy+hop(k)*.25,lerp(1.6,2.2,Math.sin(k*Math.PI))-.0-.7*k]}
 const j=JP(t);const side=(k,d)=>{const s=d>0?k:1-k;return[lerp(L,Rr,s),fy+4*(FL-fy)*1.05*k*(1-k)+.0,lerp(1.95,-.15,s)]};if(j)return side(j.k,j.d);
 if(t<33.65)return[...side(1,1).map((v,i)=>i==1?fy+y0:v)];return[...side(1,-1).map((v,i)=>i==1?fy+y0:v)]}
