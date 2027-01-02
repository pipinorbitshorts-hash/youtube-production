import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,blink,rng,tex} from './common.js';import {V,blob,felt,quad,col,mix3,ss,eye} from './animals.js';import {seg,shots,puffs} from './kit.js';import {sky,grassTex,tufts,tree,flower,hills,cloud} from './garden.js';import {strawHat} from './critters.js';
const K=setup({dur:36,env:.42,exposure:1.0,captions:[{t0:0,t1:2.6,s:'First day *on the job*'},{t0:3.2,t1:5.6,s:'That is a *sock*'},{t0:9.4,t1:11.8,s:'That is a *hat*'},{t0:15.2,t1:17.6,s:'That is a *kitten*'},{t0:18.6,t1:20.8,s:'*Boop*'},{t0:23.2,t1:25.6,s:'Look *behind you*'},{t0:28.0,t1:30.6,s:'So *many!*'},{t0:32.0,t1:36,s:'…still a *sock*'}]});
const{scene,cam}=K;K.sun([-5,9,6],2.1,'#fff1d4',9);scene.add(new THREE.HemisphereLight('#eaf6ff','#88b065',.75));sky(scene);hills(scene);const g=mesh(new THREE.PlaneGeometry(60,60),mat('#fff',{map:grassTex(),roughness:1}),[0,0,0],scene);g.rotation.x=-Math.PI/2;
tufts(scene,420,[-5,5,-6,3.4],(x,z)=>x*x+(z-.5)**2<1.2);tree(scene,[-3.6,0,-6],1.1,'#5da64d',2);tree(scene,[4.2,0,-7],1.2,'#6cb35a',5);const cl=cloud(scene,[-2.5,5.4,-13],.9),cl2=cloud(scene,[3.4,6.3,-14],.7);
// washing line with three socks
const wood=mat('#c49463',{roughness:.8});for(const x of[-2.05,2.05])cyl(.05,.06,2.5,wood,[x,1.25,-.6],scene);const ln=cyl(.012,.012,4.1,mat('#fff'),[0,2.4,-.6],scene);ln.rotation.z=Math.PI/2;
import {sock} from './critters.js';const SK=[[-.95,'#e8564a','#fff3e0'],[-.05,'#ff8fc0','#fff3e0'],[.85,'#5aa8e6','#fff3e0']].map(([x,a,b],i)=>{const s=sock(scene,a,b,i);s.scale.setScalar(1.35);s.position.set(x,2.36,-.56);s.rotation.y=.9;box(.05,.16,.06,.01,wood,[x,2.42,-.56],scene);return s});
// hat on a stool, with a painted flower on the band
cyl(.34,.34,.08,wood,[.55,.72,.75],scene);for(let i=0;i<3;i++){const a=i*2.09+.5;const l=cyl(.03,.035,.72,wood,[.55+Math.cos(a)*.22,.36,.75+Math.sin(a)*.22],scene)}const HT=strawHat(scene);HT.position.set(.55,.78,.75);HT.scale.setScalar(1.05);const hf=flower(HT,[0,-.12,.25],'#ff5fa0',.0001);{const q=new THREE.Group();HT.add(q);q.position.set(.08,.13,.27);for(let i=0;i<6;i++){const a=i*1.047;sph(.055,mat('#ff6fae'),[Math.cos(a)*.075,Math.sin(a)*.075,0],q).scale.z=.4}sph(.045,mat('#ffd23f'),[0,0,.02],q)}
// kitten asleep on the grass
const C=quad({style:'cat',base:'#f0a35a',light:'#fff3e2',dark:'#c8702c',iris:'#4fae6a',nose:'#ff7fae'});scene.add(C.root);
// meadow full of flowers, back right, out of view until the camera turns
const MX=9.5,MZ=-1.5;const FL=[];{const R=rng(4),cs=['#ff7fb0','#ffb13b','#c58bff','#ff6a5e','#fff','#7fb8ff'];for(let i=0;i<90;i++){const x=MX+(R()-.5)*5.6,z=MZ+(R()-.65)*5.6;if(Math.hypot(x-MX,z-MZ-1.7)<.55)continue;const f=flower(scene,[x,0,z],cs[Math.floor(R()*6)],1.25+R()*1.0);f.rotation.y=R()*6;f.k=R()*6;FL.push(f)}}tufts(scene,240,[MX-4,MX+4,-6,3],()=>false,'#74b84f',.26,5);hills(scene,-16);
const FR=flower(scene,[MX,0,MZ+1.6],'#ff7fb0',3.2);
// the bee: faces +z, origin at body middle
function bee(){const r=new THREE.Group(),b=new THREE.Group();scene.add(r);r.add(b);const Y=col('#ffc72e'),D=col('#3a2a24');blob([{c:[0,0,-.02],r:[.21,.2,.27]},{c:[0,.04,.2],r:[.18,.175,.16]}],{k:.07,res:.02,m:felt('#fff',{fz:60}),parent:b,color:p=>{if(p[2]>.1)return Y;const s=Math.sin((p[2]+.02)*30);return mix3(Y,D,ss(-.1,.25,s))}});const lid=felt('#ffc72e');
  const eyes=[-1,1].map(k=>{const e=eye(b,[k*.085,.085,.31],.062,'#3a2418',lid,k);e.g.rotation.y=k*.25;return e});for(const k of[-1,1]){sph(.028,mat('#ff9c7a'),[k*.135,.0,.3],b).scale.set(1,.7,.5);const an=cyl(.009,.012,.17,mat('#3a2a24'),[k*.06,.27,.24],b);an.rotation.set(.35,0,-k*.35);sph(.026,mat('#3a2a24'),[k*.093,.35,.275],b)}
  const mo=mesh(new THREE.TorusGeometry(.03,.008,8,16,Math.PI),mat('#5a2a20'),[0,.005,.365],b);mo.rotation.z=Math.PI;const st=mesh(new THREE.ConeGeometry(.03,.1,10),mat('#3a2a24'),[0,-.01,-.32],b);st.rotation.x=-Math.PI/2;
  const wm=mat('#eaf7ff',{transparent:true,opacity:.62,roughness:.2,side:THREE.DoubleSide});const w=[-1,1].map(k=>{const q=new THREE.Group();q.position.set(k*.06,.17,-.04);b.add(q);for(const[l,z,s]of[[.21,0,1],[.16,-.1,.75]]){const o=sph(.15*s,wm,[k*l,.0,z],q);o.scale.set(1.25,.06,.75);o.castShadow=false}return q});
  const bk=new THREE.Group();b.add(bk);bk.position.set(0,-.24,.12);const bu=mesh(new THREE.CylinderGeometry(.085,.062,.12,20,1,true),mat('#5ab0e8',{side:THREE.DoubleSide,roughness:.5}),null,bk);cyl(.062,.062,.01,mat('#3f8fc4'),[0,-.055,0],bk);const hd=mesh(new THREE.TorusGeometry(.08,.008,8,20,Math.PI),mat('#eee'),[0,.06,0],bk);const po=sph(.08,mat('#ffb31f',{roughness:1}),[0,.04,0],bk);po.scale.y=.6;
  return{r,b,po,pose({pos,yaw=0,pitch=0,roll=0,open=1,look=[0,0],t,fast=1,sq=0,rest=0,sad=0,fill=0}){r.position.set(pos[0],pos[1]+(rest?0:.035*Math.sin(t*7)),pos[2]);r.rotation.set(pitch,yaw,roll,'YXZ');b.scale.set(1+sq*.3,1-sq*.4,1+sq*.3);w.forEach((q,i)=>q.rotation.z=(i?1:-1)*(rest?.25:.35+.65*Math.sin(t*61*fast)));bk.rotation.x=.18*Math.sin(t*5);po.visible=fill>0;po.scale.setScalar(fill);po.scale.y=.6*fill;eyes.forEach(e=>e.set({open,look,pu:.8}));mo.rotation.z=sad?0:Math.PI}}}
const B=bee();
const pf=puffs(scene,[{t:4.9,p:[-.6,1.75,-.25],n:7,v:.6,up:.3,g:.6,life:.6},{t:29.9,p:[MX,1.35,MZ+1.6],n:26,v:1.4,up:.9,g:1.2,life:1.2}],'#ffcf3a',{r:.03});
const path=[[0,-.75,2.12,1.3],[1.2,-.55,1.95,.9],[2.4,-.1,1.72,.2],[3.6,-.28,1.72,.02],[6.0,-.28,1.72,.02],[6.4,-.15,1.85,.3],[7.6,-.15,1.85,.3],[8.4,.45,1.6,1.4],[9.3,.63,1.12,1.36],[12.4,.63,1.12,1.36],[12.9,.72,1.62,1.1],[13.8,.72,1.62,1.1],[14.6,-.75,1.15,1.75],[15.4,-.75,.95,1.72],[17.6,-.75,.9,1.72],[18.3,-.72,.7,1.64],[19.0,-.7,.52,1.78],[20.4,.22,1.5,1.2],[23.0,.25,1.55,1.2],[25.2,.25,1.55,1.2]];
const P=(t,i)=>{let k=0;while(k<path.length-2&&t>path[k+1][0])k++;const a=path[k],b=path[k+1];return lerp(a[i],b[i],seg(t,a[0],b[0]))};
K.expose(t=>{pf(t);cl.position.x=-2.5+t*.03;SK.forEach((s,i)=>s.rotation.z=.07*Math.sin(t*1.7+i)+(i===1&&t>4.4&&t<6.4?.25*Math.sin((t-4.4)*9)*Math.exp(-(t-4.4)*1.6):0));HT.rotation.z=t>10.4&&t<12?.09*Math.sin((t-10.4)*14)*Math.exp(-(t-10.4)*2):0;
  let p={pos:[P(t,1),P(t,2),P(t,3)],yaw:.0,t,open:blink(t,1.3),look:[0,0],fill:0};
  const face=[[0,.1],[1.1,.2],[1.7,2.7],[2.4,3.3],[3.6,3.14-.35],[5.8,3.14-.35],[6.4,.1],[7.4,.1],[8.4,3.0],[9.3,3.14],[12.0,3.14],[12.7,0],[13.6,0],[14.6,3.0],[17.8,3.14],[20.0,3.14],[20.6,.25],[25.2,.25]];p.yaw=kf(t,face);
  if(t>4.2&&t<5.6)p.pitch=.25*Math.sin((t-4.2)*9)**2,p.sq=.3*Math.sin((t-4.2)*9)**2;
  if(t>10&&t<11.8)p.pitch=.2+.25*Math.sin((t-10)*8)**2,p.sq=.3*Math.sin((t-10)*8)**2;
  if((t>6.2&&t<7.6)||(t>12.5&&t<14)||(t>20.6&&t<23.4)){p.sad=1;p.look=[0,-.5];p.open=.7}
  // kitten
  const wake=seg(t,18.75,19.0),up=seg(t,19.6,20.4);let c={pos:[-.75,0,.62],yaw:.05,lie:1-up,sit:up,sc:.8,open:lerp(0,1.25,wake),look:t<20.4?[0,.35]:[.4,.4],hp:lerp(.25,-.1,wake),tw:Math.sin(t*2)*.3,squint:0};
  if(t>18.72&&t<19.4)c.hr=.12*Math.sin((t-18.72)*18)*Math.exp(-(t-18.72)*4);
  if(t>18.4&&t<18.9)p.pitch=.3;
  if(t>22.6&&t<26){const k=seg(t,22.8,23.3);c.feet={0:[.36*k,lerp(0,.62,k),.5]};c.hy=.5*k;c.look=[.6,.2]}
  if(t>=24.6&&t<26){p.sad=0;p.yaw=lerp(.25,1.7,seg(t,24.7,25.2));p.open=1.3}
  // the real meadow
  if(t>=26){const a=seg(t,26,27.6);p.pos=[lerp(MX-3.2,MX-.5,a),lerp(1.9,1.75,a),lerp(MZ+2.6,MZ+2.4,a)];p.yaw=lerp(1.7,.3,seg(t,27.2,27.9));p.open=1.3;p.sad=0;
    if(t>29){const q=seg(t,29,29.9);p.pos=[lerp(MX-.5,MX,q),lerp(1.75,1.62,q),lerp(MZ+2.4,MZ+1.62,q)];p.sq=t>29.85?.6*Math.exp(-(t-29.85)*5):0;p.fill=seg(t,29.9,30.6);if(t>29.9){p.rest=1;p.yaw=.1;p.open=t<31?.0:1}}
    c.pos=[MX+.95,0,MZ+1.7];c.yaw=-.45;c.sit=1;c.lie=0;c.open=blink(t,.6);c.look=[-.4,.35];c.feet=undefined;c.hp=-.1}
  // last gag: proud delivery to the sock
  if(t>=31.6){const q=seg(t,31.6,33.0);p={pos:[lerp(1.3,.2,q),lerp(2.0,1.72,q),lerp(1.4,.12,q)],yaw:lerp(-2.2,-2.6,q),t,open:1,fill:1,look:[0,0],pitch:t>33?.22*Math.sin((t-33)*7)**2*(t<34.4?1:0):0,sq:t>33&&t<34.4?.3*Math.sin((t-33)*7)**2:0};if(t>34.5)p.yaw=lerp(-2.6,.15,seg(t,34.5,34.9));c={pos:[-.75,0,.62],yaw:.15,sit:1,lie:0,sc:.8,open:t>33.4&&t<35?.45:blink(t,.5),look:[.4,.6],hp:-.25,tw:Math.sin(t*2)*.3,hr:.12*seg(t,33.2,33.6)}}
  C.pose(c);C.root.visible=t>7.95;B.pose(p);FL.forEach(f=>f.rotation.z=.05*Math.sin(t*1.6+f.k));FR.rotation.z=t>29.9&&t<31.6?.06*Math.sin((t-29.9)*9)*Math.exp(-(t-29.9)*2):0;
  shots(cam,t,[[0,2.7,[-.9,2.2,4.6],[-.45,1.85,0],[-.7,2.1,3.6],[-.35,1.8,0],40],[2.7,8.0,[1.2,2.0,2.7],[-.2,1.78,-.2],[1.0,1.95,2.4],[-.2,1.78,-.1],42],[8.0,13.9,[2.7,1.65,3.5],[.62,1.12,.95],[2.5,1.55,3.1],[.62,1.15,.95],40],[13.9,18.2,[-3.1,1.3,3.9],[-.72,.72,1.15],[-2.9,1.2,3.4],[-.72,.72,1.2],40],[18.2,20.4,[-2.5,1.1,3.2],[-.72,.7,1.2],[-2.3,1.05,3.0],[-.72,.72,1.2],40],[20.4,26,[.1,1.5,5.4],[-.28,1.0,.9],[.0,1.4,4.8],[-.26,1.0,.9],40],[26,29,[MX-1.2,2.7,MZ+7.0],[MX-.1,1.1,MZ],[MX-.6,2.3,MZ+6.0],[MX+.1,1.15,MZ],44],[29,31.6,[MX-.9,2.0,MZ+5.6],[MX+.35,1.15,MZ+1.6],[MX-.6,1.9,MZ+5.2],[MX+.35,1.2,MZ+1.6],42],[31.6,36,[.8,1.7,5.4],[-.25,1.3,.2],[.7,1.65,4.7],[-.25,1.35,.2],42]])});
