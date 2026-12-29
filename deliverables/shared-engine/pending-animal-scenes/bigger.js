import {THREE,setup,mat,mesh,sph,box,kf,clamp,lerp,ease,blink,rng,W} from './common.js';import {V,blob,felt} from './animals.js';import {seg,shots,puffs} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles} from './reef.js';import {fish,puffer} from './reef2.js';
const K=setup({dur:35,env:.5,exposure:.98,captions:[{t0:0,t1:3.1,s:'Which *orange* fish\nis *bigger?*'},{t0:6.3,t1:9.4,s:'*Same* size!'},{t0:10.0,t1:12.6,s:'Which one *now?*'},{t0:16.0,t1:19.2,s:'*Same* again!'},{t0:19.8,t1:22.6,s:'This one is *easy*'},{t0:26.4,t1:30.2,s:'He was just\nreally *close*'},{t0:32.3,t1:35,s:'*I’M HUGE*',size:150}]});
const{scene,cam}=K;K.sun([-3,9,8],1.7,'#fff6e6',7);scene.add(new THREE.HemisphereLight('#d4f7ff','#d0ac70',.8));const w=water(scene,{caust:.3,top:'#7fe0e8',mid:'#2f9ac6',bot:'#155f94'});sand(scene);
const deco=new THREE.Group();scene.add(deco);fan(deco,[-2.0,0,-3.6],'#ff8fb0',1.5);branch(deco,[2.0,0,-3.4],1.8,'#9b7bea',9);tubes(deco,[-.3,0,-4.8],'#ffcf4f',1.1);brain(deco,[1.1,0,-2.4],.42,'#7fd38a');const kp=kelp(scene,[[-2.9,0,-5,6.4],[2.9,0,-5.2,6]]),bb=bubbles(scene,18,[-2.4,2.4,-5,-1.6],8);
const A=fish(scene,{}),B=fish(scene,{});const mini=fish(scene,{c:'#3f8cf2',s:'#ffe08a',f:'#ffc62e',pat:1});
// neighbours: big puffers around the top fish, tiny fish around the bottom one
const cT=[0,3.3],cB=[0,1.12];const big=Array.from({length:6},(_,i)=>puffer(scene,{c:'#6d7ff0',belly:'#dfe4ff'}));const sm=Array.from({length:8},()=>fish(scene,{c:'#7a5ce0',s:'#cfc0ff',f:'#b9a4ff',pat:2}));
// tunnel of shell arches
const tun=new THREE.Group();scene.add(tun);const ac=['#ff8fb0','#ffd27a','#8fe0c0','#9db6ff','#d6a4ff'];for(let i=0;i<13;i++){const z=2.6-i*2.0;const m=mesh(new THREE.TorusGeometry(2.45,.2,18,64),felt(ac[i%5]),[0,1.95,z],tun);m.castShadow=false}
const path=mesh(new THREE.PlaneGeometry(1.5,30),mat('#ffe3a6',{roughness:1}),[0,.02,-10],tun);path.rotation.x=-Math.PI/2;for(let i=0;i<15;i++){const s=mesh(new THREE.PlaneGeometry(1.5,.09),mat('#d99a5a',{roughness:1}),[0,.03,3-i*2],tun);s.rotation.x=-Math.PI/2}
const pf=puffs(scene,[{t:7.0,p:[0,2.5,.8],n:22,v:2,up:.6,g:-.3,life:1.2},{t:16.8,p:[0,2.5,1.4],n:22,v:2,up:.6,g:-.3,life:1.2}],'#eafcff',{r:.06});
const cd=[[3.2,6.2],[12.8,15.8],[22.8,25.8]];
window.hud=(c,t,text)=>{for(const[a,b]of cd)if(t>=a&&t<b){const u=t-a,n=3-Math.floor(u),k=u%1;c.save();c.translate(W/2,1640);c.fillStyle='rgba(20,18,31,.6)';c.beginPath();c.arc(0,0,96,0,7);c.fill();c.strokeStyle='#ffd23f';c.lineWidth=16;c.beginPath();c.arc(0,0,96,-1.57,-1.57+6.283*(1-k));c.stroke();c.restore();text(String(n),W/2,1644,120,'#fff',1+.25*(1-ease.out(clamp(k*4))))}
  // ruler lines through the tops and bottoms of both fish
  for(const[a,b,z]of[[7.0,9.5,.8],[16.8,19.4,1.4]])if(t>a&&t<b){const k=ease.out(clamp((t-a)/.35));const v=new THREE.Vector3();c.strokeStyle='#fff';c.lineWidth=9;c.setLineDash([26,18]);for(const y of[2.5+.31*SZ,2.5-.31*SZ]){v.set(0,y,z).project(cam);const Y=(-v.y*.5+.5)*1920;c.beginPath();c.moveTo(540-480*k,Y);c.lineTo(540+480*k,Y);c.stroke()}c.setLineDash([])}
  if(t>9.45&&t<9.95||t>19.25&&t<19.75){const s=t<12?9.45:19.25,u=(t-s)/.5;c.fillStyle='#0f4b78';const r=1250*Math.sin(u*Math.PI);c.beginPath();c.arc(540,960,Math.max(0,r),0,7);c.fill()}};
const SZ=.92;K.expose(t=>{w(t);kp(t);bb(t);pf(t);const r=t<9.7?0:t<19.5?1:2;tun.visible=r===1;deco.visible=r!==1;mini.root.visible=r===2;
  const y=Math.sin(t*2)*.03;let a={sc:SZ,t,open:blink(t,.3)},b={sc:SZ,t:t+.4,open:blink(t,1.1)};B.root.visible=r<2;
  if(r===0){const k=seg(t,6.35,6.95);a.pos=[lerp(cT[0],-.55,k),lerp(cT[1],2.5,k)+y*(1-k),k*.8];b.pos=[lerp(cB[0],.55,k),lerp(cB[1],2.5,k)-y*(1-k),k*.8];b.yaw=Math.PI*k}
  else if(r===1){const k=seg(t,16.1,16.75);a.pos=[lerp(.12,-.55,k),lerp(3.0,2.5,k)+y*(1-k)*.5,1.4];b.pos=[lerp(-.35,.55,k),lerp(.95,2.5,k)-y*(1-k)*.5,1.4];b.yaw=Math.PI*k;a.yaw=0}
  else{const p=kf(t,[[19.5,[.62,3.05,0]],[26.0,[.62,3.05,0]],[27.6,[.35,2.75,0]],[35,[.35,2.75,0]]]);a.pos=[p[0],p[1]+y,p[2]];a.sc=.85;a.yaw=t>27.3?Math.PI-.4:Math.PI;a.look=[0,0];
    // the small fish: sits right in front of the lens, then swims back to stand next to the other one
    const q=kf(t,[[19.5,[-.06,2.2,6.72]],[26.0,[-.06,2.2,6.72]],[28.2,[-.95,2.5,.1]],[31.0,[-.95,2.5,.1]],[32.3,[0,2.28,7.05]],[35,[0,2.28,7.08]]]);const mv=(t>26&&t<28.1);const back=t>31&&t<32.2;const fr=seg(t,31,31.5);
    mini.pose({pos:[q[0],q[1]+Math.sin(t*2.6)*.006*(q[2]>3?1:4),q[2]],sc:.27,t,sp:mv||back?2:1,yaw:mv?Math.PI/2*Math.sin(clamp((t-26)/2.1)*Math.PI):t>=31?lerp(0,-1.15,fr):0,open:t>32.3?1.1:blink(t,.7)})}
  A.pose(a);if(r<2)B.pose(b);
  const off=r===0?seg(t,6.3,7.1,'in'):0;big.forEach((p,i)=>{p.root.visible=r===0&&off<1;if(!p.root.visible)return;const an=i*Math.PI/3+.52;const R=[1.38,.98];p.pose({pos:[cT[0]+Math.cos(an)*R[0]*(1+off*3),cT[1]+Math.sin(an)*R[1]+Math.sin(t*2+i)*.03,-.3],puff:.85,t:t+i,sc:.8,open:blink(t,i*.5),look:[-Math.cos(an)*.7,-Math.sin(an)*.6]})});
  sm.forEach((p,i)=>{p.root.visible=r===0&&off<1;if(!p.root.visible)return;const an=i*Math.PI/4;p.pose({pos:[cB[0]+Math.cos(an)*.72+off*4*(Math.cos(an)>=0?1:-1),cB[1]+Math.sin(an)*.5+Math.sin(t*2.4+i)*.02,0],yaw:Math.cos(an)>=0?0:Math.PI,sc:.27,t:t+i,open:1})});
  shots(cam,t,[[0,9.7,[0,2.55,9.6],[0,2.5,0],[0,2.55,9.1],[0,2.5,0],40],[9.7,19.5,[0,2.3,9.6],[0,2.25,0],[0,2.3,9.1],[0,2.25,0],40],[19.5,26.0,[0,2.4,8.0],[0,2.4,0],[0,2.4,8.0],[0,2.4,0],40],[26,35,[0,2.4,8.0],[0,2.4,0],[0,2.4,8.0],[0,2.4,0],40]])});
