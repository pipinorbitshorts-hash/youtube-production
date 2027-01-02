import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,blink,rng,tex} from './common.js';import {V,blob,felt,quad,bone,kitten} from './animals.js';import {seg,shots,puffs,woodTex} from './kit.js';
const K=setup({dur:36,env:.42,exposure:.97,captions:[{t0:0,t1:2.5,s:'Who is *that?*'},{t0:3.0,t1:5.4,s:'He does *everything* I do'},{t0:9.3,t1:11.4,s:'…did he *blink?*'},{t0:12.0,t1:14.6,s:'Okay. Walk away.'},{t0:14.9,t1:16.9,s:'*…*'},{t0:18.4,t1:20.8,s:'He has a *BONE?!*'},{t0:23.6,t1:26.0,s:'For *me?*'},{t0:27.4,t1:29.8,s:'Fair *trade*'},{t0:32.0,t1:36,s:'Best friend *ever*'}]});
const{scene,cam}=K;K.sun([-4,8,7],1.9,'#fff2dc',7);scene.add(new THREE.HemisphereLight('#fff4e6','#b98f78',.8));
const wt=tex(512,512,(c,w)=>{c.fillStyle='#9fc7b8';c.fillRect(0,0,w,w);c.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<8;i++)c.fillRect(i*64,0,30,w)});wt.wrapS=wt.wrapT=THREE.RepeatWrapping;const wm=mat('#fff',{map:wt,roughness:1});const MZ=-.6,MW=1.12,MH=2.75;
const wp=(w,h,x,y,z)=>{const g=new THREE.PlaneGeometry(w,h);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(p.getX(i)+x)/3,(p.getY(i)+y)/3);return mesh(g,wm,[x,y,z],scene)};wp(8,8,-MW-4,4,MZ);wp(8,8,MW+4,4,MZ);wp(MW*2,6,0,MH+3,MZ);wp(12,8,0,4,-5.6);
const ft=woodTex(1024,'#cf9c6c','#c08b5c');ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(3,2.4);const fl=mesh(new THREE.PlaneGeometry(20,20),mat('#fff',{map:ft,roughness:.7}),[0,0,0],scene);fl.rotation.x=-Math.PI/2;for(const x of[-MW-4,MW+4])box(8,.28,.08,.02,mat('#fff',{roughness:.6}),[x,.14,MZ+.04],scene);box(12,.28,.08,.02,mat('#fff',{roughness:.6}),[0,.14,-5.55],scene);
// golden frame, glass
const gd=mat('#d9a441',{roughness:.35,metalness:.35});for(const s of[-1,1])box(.17,MH+.2,.16,.05,gd,[s*(MW+.05),MH/2,MZ+.04],scene);box(MW*2+.27,.18,.16,.05,gd,[0,MH+.05,MZ+.04],scene);box(MW*2+.27,.1,.18,.04,gd,[0,.05,MZ+.05],scene);for(const[x,y]of[[-MW-.05,MH+.05],[MW+.05,MH+.05]])sph(.14,gd,[x,y,MZ+.08],scene);const gl=mesh(new THREE.PlaneGeometry(MW*2,MH),mat('#bfe6ff',{transparent:true,opacity:.13,roughness:.05,depthWrite:false}),[0,MH/2,MZ],scene);gl.castShadow=gl.receiveShadow=false;const shine=mesh(new THREE.PlaneGeometry(.22,3.6),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.16,depthWrite:false}),[.55,1.4,MZ+.01],scene);shine.rotation.z=-.5;shine.visible=false;
// matching rugs and plants on both sides
const rug=(z,m)=>{cyl(1.05,1.05,.03,felt('#e8846a',{fz:20}),[.1,.015,z],scene);cyl(.82,.82,.034,felt('#f4b48e',{fz:20}),[.1,.017,z],scene)};rug(1.0);rug(-2.2);const ripple=mesh(new THREE.TorusGeometry(.3,.015,8,48),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.8}),[0,.6,MZ+.02],scene);
const o={style:'dog',base:'#e0a35c',light:'#fff1dc',dark:'#a5652c',iris:'#5a3a22',collar:'#3f8fe0',patch:1};const D=quad({...o}),M2=quad({...o,collar:'#3f8fe0'});scene.add(D.root,M2.root);const BN=bone(scene,'#fff6e0',.9);const ball=sph(.17,mat('#e8483f',{roughness:.45}),null,scene);
const mir=p=>{const f={};if(p.feet)for(const k in p.feet){const j=[1,0,3,2][k];const v=p.feet[k];f[j]=[-v[0],v[1],v[2],...v.slice(3)]}return{...p,pos:[p.pos[0],p.pos[1],2*MZ-p.pos[2]],yaw:Math.PI-(p.yaw||0),hy:-(p.hy||0),hr:-(p.hr||0),roll:-(p.roll||0),look:[-(p.look?.[0]||0),p.look?.[1]||0],tw:-(p.tw||0),feet:p.feet?f:undefined}};
const pf=puffs(scene,[{t:23.0,p:[.1,.7,MZ+.05],n:14,v:1.0,up:.3,g:.5,life:.7},{t:28.0,p:[-.43,.3,MZ+.05],n:12,v:1.0,up:.3,g:.5,life:.7}],'#e8f8ff',{r:.035});
const base=t=>{const p={pos:[.1,0,.95],yaw:Math.PI,sit:1,sc:.86,tw:Math.sin(t*3)*.4,open:blink(t,.4),look:[0,0],ear:0};
  if(t<3)p.hr=.0,p.ear=t<1?.5:0;
  if(t>=2.8&&t<6){p.hr=.38*Math.sin(clamp((t-2.9)/.3)*1.57)*(t<4.2?1:-1)*(t<4.2?1:seg(t,4.2,4.5))+(t>=4.2&&t<4.5?.38*(1-seg(t,4.2,4.5)):0);if(t>5.6)p.hr*=1-seg(t,5.6,5.9)}
  if(t>=6&&t<8.2){const w=Math.sin(t*5);p.feet={1:[.24,.78+.14*w,.66]};p.tw=Math.sin(t*12)*.5;if(t>7.9)p.feet=undefined}
  if(t>=8.2&&t<11.8){p.hp=.12*seg(t,8.4,9.0);p.pos=[.1,0,.95-.42*seg(t,8.4,9.2)];p.open=1}
  if(t>=11.8&&t<12.4)p.pos=[.1,0,.53+.42*seg(t,11.8,12.4)];
  return p};
K.expose(t=>{pf(t);let d=base(t),m=mir(d);ripple.visible=false;
  if(t>10.0&&t<10.35)m.open=0; // the reflection blinks on its own
  if(t>10.4&&t<11.8){d.open=1.25;d.ear=.6;m.ear=.6}
  const awayYaw=.35;const turn=(p,k,dir)=>{p.sit=1-Math.sin(k*Math.PI)};
  if(t>=12.4&&t<17.4){ // he leaves. the reflection forgets to
    const a=seg(t,12.4,13.0),z=seg(t,13.0,14.6,'lin');d={...d,sit:1-a,yaw:lerp(Math.PI,awayYaw,a),pos:[lerp(.1,.75,z),0,lerp(.95,1.9,z)],walk:t<14.6?t*2.0:null,hy:0,hp:0};
    if(t>14.6){d.walk=null;d.hy=t>15.6?-1.05*seg(t,15.6,16.0):0;d.look=t>15.6?[-.8,0]:[0,0];d.ear=.5*seg(t,15.6,15.9)}
    m.sit=1;m.yaw=0;m.pos=[.1,0,2*MZ-.95];m.feet=undefined;m.hy=.2;m.look=[.6,0];m.tw=Math.sin(t*3)*.4;m.open=blink(t,.4);if(t>15.7){m.feet=t<17.4?{0:[-.22,.82+.13*Math.sin(t*10),.66]}:undefined;m.mouth=.3;m.tongue=1}}
  if(t>=17.4){ // back to the glass. now they are simply two dogs
    const a=seg(t,17.4,18.2,'lin');d={pos:[lerp(.75,.1,a),0,lerp(1.9,.72,a)],yaw:t<18.2?-2.45:lerp(-2.45,-Math.PI,seg(t,18.2,18.5)),sit:seg(t,18.2,18.6),walk:t<18.2?t*2.6:null,gallop:0,sc:.86,tw:Math.sin(t*(t>22?14:4))*.5,open:t<21?1.2:blink(t,.4),ear:t<21?.6:0,look:[0,0]};
    m={pos:[.1,0,2*MZ-.72],yaw:0,sit:1,sc:.86,tw:Math.sin(t*9)*.5,open:blink(t,1.4),look:[0,0],mouth:0,hp:t<18.2?.35:.1};
    if(t>20.8&&t<23.6){const k=seg(t,20.9,21.4)*(1-seg(t,23.2,23.6));m.hp=.1+.5*k;m.pos[2]+=.22*k;d.hp=.3*seg(t,21.4,21.8)}
    if(t>23.6&&t<26.4){d.hp=.35;d.look=[0,-.4];if(t>24.4){d.hp=lerp(.35,0,seg(t,24.4,24.8));d.mouth=.3}m.mouth=.3;m.tongue=1}
    if(t>26.4&&t<30.6){const k=seg(t,26.6,27.1)*(1-seg(t,28.4,28.9));d.hp=.45*k;m.hp=t>28.2?.4*(1-seg(t,29.0,29.5)):.1;m.open=t>27.4?1.15:1;m.mouth=t>28.9?.4:0;m.tongue=t>28.9?1:0}
    if(t>=30.4){const k=seg(t,30.4,31.6);const T=(p,s)=>{p.sit=1-k;p.lie=k;p.hp=lerp(0,.35,seg(t,32,33));p.open=1-seg(t,32.0,32.8);p.mouth=0;p.tongue=0;p.tw=t>33?.2:p.tw;p.ear=0};T(d);T(m);d.yaw=lerp(-Math.PI,-.75,k);m.yaw=lerp(0,-.15,k);d.pos=[lerp(.1,.42,k),0,lerp(.72,.55,k)];m.pos=[lerp(.1,-.1,k),0,2*MZ-.72+.25*k]}}
  D.pose(d);M2.pose(m);
  // bone: starts with the reflection, slides through the glass
  BN.visible=t>17.6;BN.scale.setScalar(.9);{const z0=2*MZ-.72+.72;let z=z0-.05,x=.1,y=.09;if(t>21.4)z=lerp(z0-.05,.12,seg(t,21.5,23.4));if(t>30.4){x=lerp(.1,-.45,seg(t,30.4,31.4));z=lerp(.12,.75,seg(t,30.4,31.4))}BN.position.set(x,y,z);BN.rotation.y=.25+(t>30.4?.5*seg(t,30.4,31.4):0)}
  // ball: goes the other way
  ball.visible=t>25.8;{const roll=seg(t,25.9,26.5);let z=lerp(1.5,.42,roll),x=lerp(-1.9,-.4,roll);if(t>27.0){const k=seg(t,27.1,28.9);z=lerp(.42,-1.45,k);x=lerp(-.4,-.5,k)}if(t>30.4)x=lerp(-.5,-.62,seg(t,30.4,31.4));ball.position.set(x,.17,z);ball.rotation.set(z*5,0,-x*5)}
  for(const[a,b]of[[22.6,23.4],[27.8,28.5]])if(t>a&&t<b){const k=(t-a)/(b-a);ripple.visible=true;ripple.position.set(a<25?.1:-.43,.25,MZ+.02);ripple.scale.setScalar(.4+2.4*k);ripple.material.opacity=.8*(1-k)}
  shots(cam,t,[[0,2.9,[-2.1,1.95,4.7],[-.12,1.1,-.6],[-2.05,1.9,4.4],[-.12,1.1,-.6],42],[2.9,8.3,[-2.15,1.95,4.7],[-.1,1.1,-.6],[-2.1,1.9,4.5],[-.1,1.1,-.6],42],[8.3,12.2,[-2.0,1.6,3.3],[-.15,1.05,-.8],[-1.9,1.5,2.9],[-.15,1.05,-.8],42],[12.2,17.6,[-1.1,2.1,6.8],[.3,1.15,0],[-1.0,2.05,6.4],[.35,1.15,0],42],[17.6,30.3,[-2.2,1.9,4.5],[-.1,.9,-.6],[-2.1,1.7,3.9],[-.08,.82,-.55],42],[30.3,36,[-1.5,2.3,5.2],[.0,.85,-.5],[-1.3,2.0,4.6],[.0,.75,-.5],42]])});
