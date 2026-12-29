import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,blink,rng,tex,W} from './common.js';import {V,blob,felt} from './animals.js';import {seg,shots,puffs,stars} from './kit.js';import {penguin} from './critters.js';import {sky} from './garden.js';
const K=setup({dur:36,env:.4,exposure:.96,captions:[{t0:0,t1:2.6,s:'Nobody scores\non *Gary*'},{t0:3.0,t1:4.4,s:'*Nope*',size:130},{t0:6.6,t1:7.9,s:'*Nope*',size:130},{t0:10.2,t1:11.8,s:'Double *nope*',size:120},{t0:12.4,t1:14.6,s:'Go *bigger*'},{t0:16.4,t1:18.6,s:'…*still* nope'},{t0:19.4,t1:21.8,s:'*New* player'},{t0:23.0,t1:25.6,s:'So… *close…*'},{t0:29.2,t1:31.6,s:'*GOAL!!!*',size:140},{t0:32.4,t1:36,s:'Best goalie *ever*'}]});
const{scene,cam}=K;sky(scene,'#7fb8ea','#eef6fd');K.sun([-4,8,6],2.0,'#fff3e0',6);scene.add(new THREE.HemisphereLight('#dcebff','#a9c4e8',.75));
const SN=mat('#f4f8ff',{roughness:.9});const ice=mesh(new THREE.PlaneGeometry(60,60),mat('#dcebfa',{roughness:.35}),null,scene);ice.rotation.x=-Math.PI/2;
for(const[x,z,r,h]of[[-3.2,-6,1.8,2.6],[-1.0,-8,1.5,1.7],[2.2,-7,2.0,3.0],[4.4,-6,1.6,1.8]]){const m=blob([{c:[0,h*.3,0],r:[r,h*.6,r*.8]},{c:[r*.4,h*.55,0],r:[r*.45,h*.5,r*.5]}],{k:.2,res:.12,m:felt('#cfe2f6',{fz:12}),parent:scene,pos:[x,0,z],color:p=>{const k=.92+.08*Math.sin(p[1]*4);return[k,k,1]}});m.castShadow=false}
for(const s of[-1,1])for(let i=0;i<5;i++){const b=blob([{c:[0,.12,0],r:[.45,.3,.35]}],{res:.06,m:SN,parent:scene,pos:[s*(2.3+.1*(i%2)),0,-2.4+i*.95]})}
// painted goal line and goal
const gl=mesh(new THREE.PlaneGeometry(3.0,.09),mat('#ff6a6a',{roughness:.6}),[0,.006,-1.0],scene);gl.rotation.x=-Math.PI/2;const red=mat('#e8483f',{roughness:.45});const GW=1.42,GH=2.1;for(const s of[-1,1]){cyl(.075,.075,GH,red,[s*GW,GH/2,-1.0],scene);cyl(.04,.04,1.25,red,[s*GW,1.6,-1.55],scene).rotation.x=.95}const cb=cyl(.075,.075,GW*2+.15,red,[0,GH,-1.0],scene);cb.rotation.z=Math.PI/2;
const nm=mat('#ffffff',{roughness:.9});const net=new THREE.Group();scene.add(net);const nb=[];for(let i=0;i<=10;i++){const x=lerp(-GW,GW,i/10);const c=cyl(.012,.012,1.62,nm,[x,.8,-2.1],net);const d=cyl(.012,.012,1.2,nm,[x,GH-.25,-1.52],net);d.rotation.x=1.13}for(let j=0;j<=6;j++){const c=cyl(.012,.012,GW*2,nm,[0,.1+j*.25,-2.1],net);c.rotation.z=Math.PI/2}for(let j=1;j<4;j++){const c=cyl(.012,.012,GW*2,nm,[0,GH-.125*j,-1.0-.27*j],net);c.rotation.z=Math.PI/2}for(const s of[-1,1])for(let j=0;j<5;j++){cyl(.012,.012,1.62-.0*j,nm,[s*GW,.8,-1.25-j*.2],net)}
net.children.forEach(m=>m.castShadow=false);
// scoreboard
const sb=new THREE.Group();sb.position.set(0,2.92,-1.6);scene.add(sb);box(1.7,.7,.1,.05,mat('#2c3145',{roughness:.6}),[0,0,0],sb);
const G=penguin(scene,{scarf:'#3f8cf2'}),PA=penguin(scene,{scarf:'#ff8a2a'}),PB=penguin(scene,{scarf:'#38b878'}),PC=penguin(scene,{scarf:'#8f5ce0'}),CH=penguin(scene,{chick:true,scarf:'#ffcf33'});
// goalie cap
const cap=new THREE.Group();G.H.add(cap);const FANS=[PA,PB,PC];
const ball=()=>{const m=mesh(new THREE.IcosahedronGeometry(1,4),SN,null,scene);const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i));const k=1+.03*Math.sin(v.x*7+1)*Math.sin(v.y*8)*Math.sin(v.z*7);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}m.geometry.computeVertexNormals();return m};
const B1=ball(),B2=ball(),B3=ball(),B4=ball(),BIG=ball(),TB=ball();const r=.16;
const cf=[];['#ff5a5f','#ffd23f','#3f8cf2','#5cc46a','#ff8fd0'].forEach((c,i)=>cf.push(puffs(scene,[{t:29.0,p:[-1.1,2.5,-.2],n:14,v:2.6,up:3.0,g:4,floor:.02,life:3},{t:29.2,p:[1.1,2.5,-.2],n:14,v:2.6,up:3.0,g:4,floor:.02,life:3}],c,{r:.05,seed:i+3,geo:new THREE.BoxGeometry(1.4,.3,1)})));
const pf=puffs(scene,[{t:2.45,p:[.98,.75,-.45],n:20,v:2.2,up:.8,g:5,floor:.02},{t:6.35,p:[-.3,1.9,-.45],n:20,v:2.2,up:.8,g:5,floor:.02},{t:9.95,p:[-.75,.9,-.4],n:16,v:2.2,up:.8,g:5,floor:.02},{t:9.95,p:[.75,.9,-.4],n:16,v:2.2,up:.8,g:5,floor:.02},{t:15.4,p:[0,1.2,-.3],n:46,v:3.4,up:1.6,g:5,floor:.02,life:1.4},{t:17.05,p:[0,2.15,-.3],n:20,v:1.8,up:1.4,g:5,floor:.02}],'#ffffff',{r:.06});
const sc=(x,c)=>{const m=mesh(new THREE.PlaneGeometry(1.5,.55),new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,map:tex(768,282,(g)=>{g.font='230px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(x,384,150)})}),[0,0,.056],sb);m.castShadow=false;return m};const S0=sc('0 : 0','#ffffff'),S1=sc('1 : 0','#ffd23f');
const kick=(t,a)=>t<a-.35||t>a+.4?0:t<a?-.35*seg(t,a-.35,a-.08):.45*Math.sin(clamp((t-a)/.4)*Math.PI);
K.expose(t=>{pf(t);S0.visible=t<28.75;S1.visible=!S0.visible;S1.scale.setScalar(t<30?1+.3*Math.abs(Math.sin(t*12))*Math.max(0,1-(t-28.75)):1);cf.forEach(f=>f(t));sb.rotation.z=t>28.75&&t<31?Math.sin(t*16)*.05:0;
  // balls
  const fly=(b,a,d,p0,p1,h=.3,R=r)=>{b.visible=t<a+d&&t>a-1.6;if(!b.visible)return;const u=clamp((t-a)/d);b.scale.setScalar(R);b.position.set(lerp(p0[0],p1[0],u),lerp(p0[1],p1[1],u)+Math.sin(u*Math.PI)*h,lerp(p0[2],p1[2],u));b.rotation.set(-u*9,0,u*3)};
  fly(B1,1.95,.5,[-.55,r,1.6],[1.0,.75,-.5]);fly(B2,5.85,.5,[.5,r,1.6],[-.3,1.9,-.5]);fly(B3,9.45,.5,[-.7,r,1.6],[-.75,.9,-.45]);fly(B4,9.45,.5,[.7,r,1.6],[.75,.9,-.45]);
  // goalie
  const bob=Math.sin(t*5)*.05;let g={pos:[bob*3,0,-.62],sc:1.05,flap:[.5+.1*Math.sin(t*5),.5+.1*Math.sin(t*5)],open:blink(t,.2),by:Math.abs(Math.sin(t*5))*.03,look:[0,0]};G.root.visible=true;
  if(t>1.9&&t<3.1){const k=t<2.6?seg(t,2.0,2.4,'out'):1-seg(t,2.7,3.1);g.pos=[.62*k,.1*k,-.62];g.roll=-.75*k;g.flap=[.6,1.6];g.beak=.5*k}
  else if(t>=3.1&&t<4.6){g.flap=[.2,.2];g.squint=.35;g.hr=Math.sin(t*9)*.1}
  if(t>5.8&&t<6.9){const u=clamp((t-5.95)/.85);g.pos=[-.3*Math.sin(u*Math.PI),Math.sin(u*Math.PI)*.75,-.62];g.flap=[1.9,1.9];g.beak=.4}
  else if(t>=6.9&&t<8.2){g.squint=.35;g.hy=Math.sin((t-6.9)*7)*.45}
  if(t>9.4&&t<10.7){const k=t<10.2?seg(t,9.5,9.85,'out'):1-seg(t,10.3,10.7);g.pos=[0,.05*k,-.62];g.flap=[lerp(.5,1.55,k),lerp(.5,1.55,k)];g.beak=.5*k;g.sq=-.05*k}
  else if(t>=10.7&&t<12.2){g.squint=.4;g.flap=[.2,.2];g.hr=.1}
  if(t>13.4&&t<15.38){g.open=1.2;g.look=[0,.1];g.flap=[.9,.9];g.beak=.4;g.pos=[0,0,-.62]}
  // giant snowball
  BIG.visible=t>12.3&&t<19.2;if(BIG.visible){const z=kf(t,[[12.3,3.9],[13.4,2.5,'out'],[15.4,-.25,'in'],[19,-.25]]);const R=1.15;BIG.position.set(0,R-.05,z);BIG.scale.setScalar(R*(t>15.4?1+.05*Math.exp(-(t-15.4)*5)*Math.sin((t-15.4)*30):1));BIG.rotation.x=-(3.9-z)/R*-1*-1;if(t>18.7){const k=seg(t,18.7,19.15,'in');BIG.scale.multiplyScalar(1-k);}}
  if(t>=15.38&&t<18.9){const h=ease.back(clamp((t-17.0)/.4));G.root.visible=t>17;g.pos=[0,lerp(.6,1.72,h),-.25];g.squint=.35;g.flap=[.35,.35];g.hr=Math.sin(t*4)*.06}
  if(t>=18.9&&t<19.6){const u=clamp((t-18.9)/.5);g.pos=[0,lerp(1.72,0,u*u),lerp(-.25,-.62,u)];g.flap=[1.4,1.4]}
  // the slow ball
  const bz=kf(t,[[19,2.1],[21.95,2.1],[24.6,-.72,'out'],[27.4,-.72],[28.7,-1.45,'io'],[36,-1.45]]);TB.visible=t>19.5;const tx=t<21.3&&t>19.5?lerp(-2.6,.0,seg(t,19.6,21.0,'lin')):0;TB.position.set(tx+(t<21?.0:0),.11,t<21.3?1.75:Math.min(1.75,bz));TB.scale.setScalar(.11);TB.rotation.x=-TB.position.z*8;TB.rotation.z=-tx*8;
  if(t>21.9&&t<29){g.pos=[t<26.4?lerp(0,.55,seg(t,22.2,23.0)):.55,0,-.62];g.flap=[.25,.25];g.yaw=-.35;g.hp=.35;g.hy=-.2;g.look=[-.2,-.5];g.by=0;g.open=t>24.6?1.15:1;
    if(t>25.0&&t<26.4){g.hp=0;g.hy=Math.sin((t-25)*4.6)*.8;g.yaw=0;g.look=[Math.sin((t-25)*4.6)*.8,0]}
    if(t>26.4){const k=seg(t,26.4,26.8);g.pos=[.55,0,-.5];g.yaw=lerp(-.35,-2.0,k);g.hp=.35;if(t>27.0&&t<28.0){g.pitch=.28*Math.sin(clamp((t-27)/.9)*Math.PI);g.flap=[.9,.9]}g.hy=0;g.beak=t>27.2&&t<27.9?.4:0}
    if(t>28.4){g.yaw=lerp(-2.0,.0,seg(t,28.4,28.8));g.hp=0}}
  if(t>=29){g.pos=[.62,Math.abs(Math.sin(t*7))*.12*(t<32?1:0),-.62];g.yaw=t<32?0:.0;g.flap=t<32?[1.5+.4*Math.sin(t*14),1.5+.4*Math.sin(t*14)]:[.2,.2];g.beak=t<32?.6:0;if(t>32.2){g.hy=-.25;g.look=[-.4,-.2]}if(t>34.0&&t<35.0)g.tilt=0,g.squint=.55}
  G.pose(g);
  // shooters come in from the front, seen from behind
  const sh=(p,i)=>{const h=[-.9,.9,0][i];let q={pos:[h*2.2,0,3.6],yaw:Math.PI,sc:.95,flap:[.2,.2],open:blink(t,i),visible:false};const walkTo=(a,b,p0,p1)=>{const k=seg(t,a,b,'lin');q.pos=[lerp(p0[0],p1[0],k),0,lerp(p0[1],p1[1],k)];if(k<1&&k>0)q.walk=t*11;const dx=p1[0]-p0[0],dz=p1[1]-p0[1];if(k<1&&k>0)q.yaw=Math.atan2(dx,dz)};
    if(i===0){if(t<3.6){q.visible=true;q.pos=[-.55,0,2.15];q.pitch=kick(t,1.95);if(t>2.6)q.hp=.4}else if(t<4.4){q.visible=true;walkTo(3.6,4.4,[-.55,2.15],[-2.6,2.6])}else if(t>8.0&&t<11.2){q.visible=true;q.pos=[-.7,0,2.15];if(t<8.9)walkTo(8.0,8.9,[-2.7,2.6],[-.7,2.15]);q.pitch=kick(t,9.45);if(t>10.1)q.hp=.4}}
    if(i===1){if(t>4.2&&t<7.4){q.visible=true;q.pos=[.5,0,2.15];if(t<5.2)walkTo(4.2,5.2,[2.7,2.6],[.5,2.15]);q.pitch=kick(t,5.85);if(t>6.5)q.hp=.4}else if(t>=7.4&&t<11.2){q.visible=true;q.pos=[.7,0,2.15];q.pitch=kick(t,9.45);if(t>10.1)q.hp=.4}}
    if(t>=11.2&&t<19.3){q.visible=true;const X=[-.75,.75,0][i];if(t<12.3){if(i<2)walkTo(11.2,12.2,[i?.7:-.7,2.15],[X*3.4,4.2]);else q.visible=false}else if(t<18.2){const z=BIG.position.z+1.35;q.pos=[X,0,t<15.45?z+(i===2?.45:0):lerp(1.4+(i===2?.45:0),2.0,seg(t,15.8,16.6))];q.flap=t<15.45?[1.3,1.3]:[.2,.2];q.walk=t<15.4?t*10:null;q.pitch=t<15.4?.22:0;if(t>17.3)q.hp=-.1}else walkTo(18.2,19.2,[X,2.0],[(i===2?1:Math.sign(X))*2.75,.9+i*.5])}
    if(t>=19.3){q.visible=true;const X=[-1.6,1.55,1.95][i],Z=[.5,.55,-.35][i];q.pos=[X,0,Z];q.yaw=X<0?.85:-.85;q.sc=.9;if(t<21.9)q.look=[X<0?.6:-.6,-.2];else if(t<28.8){q.yaw=X<0?1.3:-1.3;q.beak=t>24.4&&t<25.4?.4:0;q.flap=t>24.6&&t<28.4?[.7,.7]:[.2,.2]}else{q.pos[1]=Math.abs(Math.sin(t*8+i))*.28*(t<32.4?1:.25);q.flap=[1.5+.4*Math.sin(t*15+i),1.5+.4*Math.sin(t*15+i)];q.beak=.6;q.yaw=X<0?.6:-.6}}
    p.root.visible=q.visible;if(q.visible){delete q.visible;p.pose(q)}};
  FANS.forEach(sh);
  // the chick
  CH.root.visible=t>19.5;if(CH.root.visible){let q={sc:.5,yaw:Math.PI,open:blink(t,.4),flap:[.3,.3]};if(t<21.0){q.pos=[lerp(-2.95,-.02,seg(t,19.6,21.0,'lin')),0,2.0];q.yaw=Math.PI/2+.3;q.walk=t*15}else if(t<22.4){q.pos=[0,0,2.0];q.pitch=kick(t,21.95)*1.2;q.yaw=t<21.4?lerp(Math.PI/2+.3,Math.PI,seg(t,21.0,21.35)):Math.PI}else if(t<28.8){q.pos=[0,Math.abs(Math.sin(t*7))*.04*(t<24.6?1:0),2.0];q.flap=t<24.6?[.9,.9]:[.15,.15];q.hp=t>24.8&&t<27?.35*seg(t,24.8,25.2):0}else if(t<32.3){q.pos=[0,Math.abs(Math.sin(t*8))*.4,lerp(2.0,.55,seg(t,29.4,30.6))];q.flap=[1.6+.4*Math.sin(t*20),1.6+.4*Math.sin(t*20)];q.beak=.7;q.yaw=Math.PI-(t>29.4?1:0)*Math.PI*seg(t,29.4,30.0)}else{const k=seg(t,32.3,33.3);q.pos=[lerp(0,.02,k),0,lerp(.55,-.4,k)];q.walk=k<1?t*13:null;q.yaw=k<1?Math.PI:lerp(Math.PI,2*Math.PI+.2,seg(t,33.3,33.7));q.flap=t>33.8?[.2,1.5+.3*Math.sin(t*12)]:[.3,.3];if(t>33.8)q.beak=.4}CH.pose(q)}
  shots(cam,t,[[0,12.2,[0,2.3,8.4],[0,1.5,-.3],[0,2.3,8.0],[0,1.5,-.3],40],[12.2,19.3,[0,2.5,9.0],[0,1.65,-.3],[0,2.5,8.6],[0,1.65,-.3],40],[19.3,22.3,[0,2.2,8.4],[0,1.4,-.2],[0,2.0,7.6],[0,1.35,-.2],40],[22.3,26.4,[-1.1,1.0,4.2],[.1,.7,-.5],[-.95,.95,3.6],[.15,.62,-.6],42],[26.4,28.75,[-.95,.95,3.6],[.15,.6,-.7],[-.8,1.0,3.4],[.1,.6,-.8],42],[28.75,32.3,[0,2.3,8.6],[0,1.65,-.2],[0,2.3,9.4],[0,1.65,-.2],40],[32.3,36,[0,1.7,6.0],[.2,1.15,-.4],[.2,1.45,4.4],[.35,.95,-.4],40]])});
