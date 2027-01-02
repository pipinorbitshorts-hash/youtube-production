import {THREE,setup,mat,mesh,sph,kf,clamp,lerp,ease,blink,rng,W} from './common.js';import {V} from './animals.js';import {seg,shots,puffs} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles} from './reef.js';import {fish} from './reef2.js';
const K=setup({dur:34.5,env:.5,exposure:.98,captions:[{t0:0,t1:2.9,s:'Find the *twins*'},{t0:6.4,t1:8.6,s:'*These* two!'},{t0:9.0,t1:11.2,s:'*Harder*'},{t0:15.0,t1:17.2,s:'*Got them!*'},{t0:17.7,t1:20.2,s:'*Nobody* gets this one'},{t0:25.0,t1:27.2,s:'*There* they are'},{t0:28.2,t1:30.2,s:'Wait… *triplets?*'},{t0:31.2,t1:34.5,s:'How big is\nthis *family?!*'}]});
const{scene,cam}=K;K.sun([-3,9,8],1.7,'#fff6e6',6);scene.add(new THREE.HemisphereLight('#d4f7ff','#d0ac70',.8));const w=water(scene,{caust:.3,top:'#7fe0e8',mid:'#2f9ac6',bot:'#155f94'});sand(scene);
fan(scene,[-2.0,0,-3.6],'#ff8fb0',1.3);branch(scene,[2.0,0,-3.4],1.5,'#9b7bea',9);tubes(scene,[-.2,0,-4.8],'#ffcf4f',1);brain(scene,[1.0,0,-2.4],.42,'#7fd38a');const kp=kelp(scene,[[-2.9,0,-5,6.4],[2.9,0,-5.2,6]]),bb=bubbles(scene,20,[-2.4,2.4,-5,-1.6],8);
const O='#ff8a2a',Wh='#ffffff',Y='#ffc62e',B='#3f7fe8',P='#ff5fa0',G='#38b878',N='#23305e',T='#35c4c8',V2='#8f5ce0',R='#f0463c';
const RD=[{t0:0,cd:3,n:3,rv:6.1,out:8.7,cols:2,dx:1.75,dy:1.25,y0:3.35,sc:1.12,L:[[O,Wh,Y,0],[O,Wh,B,0],[O,N,Y,1],[O,Wh,Y,1],[O,N,Y,0],[O,Wh,B,0]]},
{t0:9.0,cd:11.6,n:3,rv:14.7,out:17.3,cols:2,dx:1.75,dy:1.0,y0:3.7,sc:1.0,L:[[B,Y,O,0],[B,Wh,Y,0],[B,Y,Y,1],[B,Y,O,2],[B,Wh,O,2],[B,Y,Y,0],[B,Y,O,1],[B,Y,O,2]]},
{t0:17.7,cd:20.4,n:4,rv:24.5,out:99,cols:3,dx:1.24,dy:1.0,y0:3.7,sc:.8,L:[[T,Wh,P,0],[V2,Y,T,1],[T,P,Y,2],[V2,Wh,P,0],[T,Wh,Y,0],[V2,Y,P,0],[T,P,Y,0],[V2,Wh,P,1],[T,Wh,P,2],[V2,Y,P,1],[T,P,Y,2],[V2,Y,T,0]]}];
for(const r of RD){const k=r.L.map(x=>x.join());const d=k.filter((x,i)=>k.indexOf(x)!==i);if(d.length!==1)throw new Error('pairs '+d.length);r.pair=[k.indexOf(d[0]),k.lastIndexOf(d[0])]}
for(const r of RD)r.F=r.L.map(([c,s,f,pat])=>fish(scene,{c,s,f,pat}));
const Rn=rng(4);const tw=RD[2].L[RD[2].pair[0]];const third=fish(scene,{c:tw[0],s:tw[1],f:tw[2],pat:tw[3]});
const FAM=Array.from({length:34},(_,i)=>{const g=third.root.clone();scene.add(g);g.visible=false;const s=.35+Rn()*.75;return{g,s,x:-1.9+3.8*Rn(),y:.7+4.2*(i/34),z:-1.8+Rn()*2.4,d:Rn()*.9,p:Rn()*6,dir:Rn()<.5?1:-1}});FAM.sort((a,b)=>a.z-b.z);
const pf=puffs(scene,RD.map(r=>({t:r.rv+.75,p:[0,2.4,.8],n:26,v:2.0,up:.7,g:-.3,life:1.2})),'#eafcff',{r:.06});
const pos=(r,i)=>{const c=i%r.cols,q=Math.floor(i/r.cols);return[(c-(r.cols-1)/2)*r.dx,r.y0-q*r.dy,0]};
window.hud=(c,t,text)=>{for(const r of RD){if(t>=r.cd&&t<r.cd+r.n){const u=t-r.cd,n=r.n-Math.floor(u),k=u%1;c.save();c.translate(W/2,1620);c.fillStyle='rgba(20,18,31,.6)';c.beginPath();c.arc(0,0,96,0,7);c.fill();c.strokeStyle='#ffd23f';c.lineWidth=16;c.beginPath();c.arc(0,0,96,-1.57,-1.57+6.283*(1-k));c.stroke();c.restore();text(String(n),W/2,1624,120,'#fff',1+.25*(1-ease.out(clamp(k*4))))}
  if(t>=r.rv-.1&&t<r.rv+.55){const v=new THREE.Vector3();r.pair.forEach(i=>{const p=pos(r,i);v.set(...p).project(cam);const x=(v.x*.5+.5)*1080,y=(-v.y*.5+.5)*1920;c.strokeStyle='#ffd23f';c.lineWidth=16;c.beginPath();c.arc(x,y,Math.max(0,150*r.sc*ease.back(clamp((t-r.rv+.1)/.25))),0,7);c.stroke()})}}};
K.expose(t=>{w(t);kp(t);bb(t);pf(t);
  RD.forEach((r,ri)=>{r.F.forEach((f,i)=>{const on=t>=r.t0-.01&&t<r.out+.8;f.root.visible=on;if(!on)return;const h=pos(r,i);const col=i%r.cols,sd=ri===2&&(i*7)%5<2?-1:1;const inn=ri===0?1:ease.out(clamp((t-r.t0-i*.05)/.7));let p=[h[0]+Math.sin(t*1.3+i*1.7)*.05-(1-inn)*4.2*sd,h[1]+Math.sin(t*1.8+i*2.1)*.05,0],yaw=sd>0?0:Math.PI,sc=r.sc,sp=1;const pr=r.pair.indexOf(i);
    if(t>r.rv+.45&&pr<0){const u=(t-r.rv-.45);p[0]+=sd*u*u*5+sd*u;sp=2;if(Math.abs(p[0])>5)f.root.visible=false}
    if(pr>=0&&t>r.rv+.45){const k=seg(t,r.rv+.45,r.rv+1.0);const s=pr?1:-1;const kiss=t>r.rv+1.1&&t<r.rv+1.7?Math.sin((t-r.rv-1.1)/.6*Math.PI)*.12:0;p=[lerp(p[0],s*(.72-kiss),k),lerp(p[1],2.55+Math.sin(t*3)*.05,k),lerp(0,1.2,k)];yaw=s<0?0:Math.PI;sc=lerp(sc,1.15,k);
      if(t>r.out){const u=t-r.out;p[1]+=u*u*8;}
      if(ri===2&&t>27.4){const k2=seg(t,27.4,28.0);p[1]+=.55*k2*(s<0?1:1);p[0]+=s*.02*k2;if(t>30.6)yaw=s<0?.35*Math.sin(t*3):Math.PI-.35*Math.sin(t*3)}}
    f.pose({pos:p,yaw,t:t+i*.31,sc,sp,open:blink(t,i*.6),look:[0,0]});if(pr>=0&&ri===2&&t>28.2)f.eyes.forEach(e=>e.set({open:1.15,look:[0,.7],pu:.6}))})});
  const u3=ease.out(clamp((t-27.5)/.7));third.root.visible=t>27.4;third.pose({pos:[lerp(-3.6,0,u3),2.1+Math.sin(t*2.4)*.05,1.35],yaw:t>28.3&&t<30.8?-.9*seg(t,28.3,28.6)*(1-seg(t,30.5,30.8)):0,t,sc:1.15,open:blink(t,.2)});
  FAM.forEach((m,i)=>{const s=30.3+m.d;const u=ease.out(clamp((t-s)/1.0));m.g.visible=t>s;if(!m.g.visible)return;const near=Math.abs(m.x)<1.4&&Math.abs(m.y-2.55)<.75&&m.z>-.2;m.g.position.set(lerp(-m.dir*4.5,m.x,u)+Math.sin(t*1.2+m.p)*.08,m.y+Math.sin(t*2+m.p)*.07,near?-1:m.z);m.g.rotation.set(0,m.dir>0?0:Math.PI,Math.sin(t*2.5+m.p)*.08,'YXZ');m.g.scale.setScalar(m.s);m.g.children[0].rotation.y=Math.sin(t*9+m.p)*.12});
  shots(cam,t,[[0,8.9,[0,2.35,9.4],[0,2.3,0],[0,2.35,8.8],[0,2.3,0],40],[8.9,17.6,[0,2.35,9.4],[0,2.3,0],[0,2.35,8.8],[0,2.3,0],40],[17.6,27.2,[0,2.35,9.6],[0,2.3,0],[0,2.35,9.0],[0,2.3,0],40],[27.2,30.4,[0,2.45,8.2],[0,2.4,0],[0,2.45,7.4],[0,2.4,0],40],[30.4,34.5,[0,2.45,7.4],[0,2.4,0],[0,2.45,9.6],[0,2.4,0],40]])});
