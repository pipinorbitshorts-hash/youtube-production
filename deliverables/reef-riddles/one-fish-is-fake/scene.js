import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,blink,rng,W} from './common.js';import {V,blob,felt} from './animals.js';import {seg,shots,puffs} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles,octopus} from './reef.js';import {fish} from './reef2.js';
const K=setup({dur:35,env:.42,exposure:.95,captions:[{t0:0,t1:2.9,s:'One of these\nfish is *fake*'},{t0:5.8,t1:8.7,s:'A *wind-up* toy!'},{t0:8.9,t1:11.2,s:'Round *2*\nWatch them turn'},{t0:14.8,t1:17.9,s:'*Cardboard!*'},{t0:18.1,t1:20.9,s:'Round *3*\nthe sneaky one'},{t0:24.0,t1:26.2,s:'Its tail\n*never* moved'},{t0:26.4,t1:28.5,s:'It is a *puppet*'},{t0:28.9,t1:31.4,s:'Wait… *how many?!*'},{t0:32.0,t1:35,s:'How many did\n*you* catch?'}]});
const{scene,cam,sun}=K;sun([-3,9,6],1.7,'#eefcff',7);scene.add(new THREE.HemisphereLight('#bff2ff','#c9a56a',.5));const w=water(scene,{caust:.4,top:'#6fe0dc',mid:'#218fb8',bot:'#0f5688'});sand(scene);
fan(scene,[2.1,0,-3.2],'#ff7f6e',1.7);branch(scene,[-2.4,0,-2.4],2.3,'#ffb03d',9);brain(scene,[2.6,0,-1.3],.6,'#9c7bff');tubes(scene,[-1.2,0,-3.8],'#ff7fb8',1.3);branch(scene,[.7,0,-4.2],1.8,'#5fd0b0',12);brain(scene,[-2.5,0,-.6],.4,'#ff8fa8');
const kp=kelp(scene,[[-3.4,0,-4.6,6],[3.6,0,-4.4,5.6]]),bb=bubbles(scene,20,[-3,3,-5,-1],8);
const R=rng(12),P=[];for(let j=0;j<4;j++)for(let i=0;i<(j%2?2:3);i++)P.push([(i-(j%2?.5:1))*.92+(R()-.5)*.16,3.12-j*.68+(R()-.5)*.14,(R()-.5)*.5]);
const ST=[{c:'#ff8a2a',s:'#fff',f:'#ffb03a',pat:0},{c:'#ffd23f',s:'#3f7fd6',f:'#3f7fd6',pat:1},{c:'#ff6f9f',s:'#7a4fd0',f:'#a87bff',pat:2}],FK=[6,3,6];const A=ST.map(o=>P.map(()=>fish(scene,o)));
// wind-up key
const key=new THREE.Group();const g0=mat('#f2c542',{metalness:.7,roughness:.25});cyl(.022,.022,.2,g0,[0,.1,0],key);const kr=new THREE.Group();kr.position.y=.24;key.add(kr);for(const k of[-1,1]){const q=mesh(new THREE.TorusGeometry(.06,.022,10,24),g0,[k*.065,0,0],kr)}A[0][FK[0]].b.add(key);key.position.set(-.06,.27,0);key.scale.setScalar(1.15);
for(const x of[-.05,.1,.25])sph(.017,g0,[x-.05,-.12,.175],A[0][FK[0]].b);
// cardboard backing with a stick
const cb=mat('#b98a55',{roughness:.95});const OC=octopus(scene,{c:'#8f5fd6',c2:'#ffd6ee'});
const pf=puffs(scene,[{t:7.4,p:[P[6][0],P[6][1]+.2,.6],n:10,v:.7,up:1.2,g:.6}],'#eafcff',{r:.05});
const CD=[[2.9,5.6],[11.9,14.6],[21.0,23.7]];
window.hud=(c,t,text)=>{for(const[a,b]of CD)if(t>=a&&t<b){const u=(t-a)/.9,n=3-Math.floor(u),k=u%1;c.save();c.translate(W/2,1500);c.fillStyle='rgba(20,18,31,.6)';c.beginPath();c.arc(0,0,104,0,7);c.fill();c.strokeStyle='#ffd23f';c.lineWidth=16;c.beginPath();c.arc(0,0,104,-1.57,-1.57+6.283*(1-k));c.stroke();c.restore();text(String(n),W/2,1504,130,'#fff',1+.25*(1-ease.out(clamp(k*4))))}
  const ring=(p,a,b)=>{if(t<a||t>b)return;const q=V(...p).project(cam);const k=Math.max(0,ease.back(clamp((t-a)/.25)));c.strokeStyle='#14121f';c.lineWidth=26;const x=(q.x+1)*540,y=(1-q.y)*960;for(const[s,l]of[['#14121f',28],['#ffd23f',15]]){c.strokeStyle=s;c.lineWidth=l;c.beginPath();c.arc(x,y,165*k,0,7);c.stroke()}};ring(P[6],5.6,6.35);ring(P[3],14.6,15.3);ring(P[6],23.7,24.7)};
K.expose(t=>{w(t);kp(t);bb(t);pf(t);const r=t<8.8?0:t<18?1:2,u=t;
  A.forEach((S,q)=>S.forEach((f,i)=>{f.root.visible=q===r;if(q!==r)return;const p=P[i],fk=i===FK[q];const y=p[1]+Math.sin(t*1.7+i*1.3)*.05,x=p[0]+Math.sin(t*.9+i*2)*.06;let o={pos:[x,y,p[2]],t:t+i*.37,open:blink(t,i*.61),sc:.74};
    if(q===0){if(fk){key.rotation.y=0;const run=t<7.0?t:7.0+(1-Math.exp(-(t-7)*2.5))*.4;kr.rotation.y=run*5;o.t=Math.floor(run*7)/7;o.open=1;o.pos=[p[0],p[1]+Math.floor(run*7)%2*.02,p[2]+.02];if(t>6.4){o.roll=0;o.pitch=0;const s=seg(t,7.3,8.2);o.pos[1]+=s*.0;o.roll=s*2.9;o.tail=0}}else if(t>6.0){const T=P[6],a=Math.atan2(-(T[2]-p[2])-.4,T[0]-p[0]);o.look=[.0,0];o.yaw=(T[0]<p[0]?Math.PI:0)*seg(t,6.0+i*.05,6.5+i*.05)}}
    if(q===1){const tn=seg(t,10.6+i*.03,11.5+i*.03),t2=seg(t,12.7+i*.03,13.6+i*.03),t3=t>14.6?seg(t,14.9,16.2):0;o.yaw=Math.PI*tn+Math.PI*t2;if(fk){o.flat=.045;o.tail=0;o.open=1;o.yaw=Math.PI*tn+Math.PI*t2+t3*Math.PI*2.5;o.roll=Math.sin(t*2)*.03}else if(t>15.4){o.yaw=P[3][0]<p[0]?Math.PI:0;o.yaw=lerp(0,o.yaw,seg(t,15.4,15.9))}}
    if(q===2){const pup=[6,1,8,3].indexOf(i);const lift=t>25?seg(t,25.2,26.4):0;if(fk){o.tail=0;o.open=1;o.pos=[p[0]+Math.sin(t*2.2)*.05,p[1]+Math.sin(t*2.2)*.03,p[2]]}
      if(t>28.6&&pup>0){o.tail=0;o.open=1}
      if(pup<0&&t>29.2){const s=ease.in(clamp((t-29.2-i*.05)/1.6));o.pos[0]+=s*5;o.sp=2.5}
      if(pup>=0&&t>25){const jig=Math.sin(t*(t>29?9:5)+pup*1.6);const T=[[-1.0,2.2,.5],[.92,2.85,.2],[1.0,2.0,.5],[-.88,2.9,.2]][pup];const m=pup===0?lift:seg(t,28.3,29.3);o.pos=o.pos.map((v,k)=>lerp(v,T[k]+(k===1?jig*.1:0),m));o.pitch=jig*.18*m;if(pup===0||t>28.6)o.yaw=(T[0]>0?Math.PI:0)*m}}
    f.pose(o);f.w=o.pos}));
  const up=seg(t,24.9,25.9,'back');OC.root.visible=t>=19.0&&r===2;const oy=lerp(-2.6,0,up);const S=A[2],at=i=>{const q=S[i].w;return q?[q[0],q[1]-.12,q[2]-.12]:null};const arm=Array(8).fill(null);if(r===2){arm[6]=at(6);if(t>28.2){arm[1]=at(8);arm[0]=at(1)&&null;arm[2]=at(1);arm[5]=at(3)}}
  if(r===2)OC.pose({pos:[.0,oy,-.55],t,open:t>27.6&&t<27.8?.1:blink(t,1),look:t<28.2?[-.5,.4]:t<30?[.5*Math.sin(t*4),.5]:[0,0],pu:t>28.4&&t<29.6?.35:.65,smile:!(t>28.4&&t<29.4),arms:arm});
  if(!OC.root.visible)OC.pose({pos:[0,-30,0],t});
  shots(cam,t,r===0?[[0,5.6,[0,2.3,7.8],[0,2.1,0],[0,2.3,7.3],[0,2.1,0],40],[5.6,8.8,[0,2.3,7.1],[0,2.15,0],[P[6][0]+.1,1.9,4.3],[P[6][0]+.25,1.8,0],40]]:r===1?[[8.8,14.6,[0,2.3,7.3],[0,2.15,0],[0,2.3,7.1],[0,2.15,0],40],[14.6,18,[0,2.3,7.1],[0,2.15,0],[P[3][0]*.6,2.6,4.8],[P[3][0]*.6,2.5,0],40]]:[[18,23.7,[0,2.3,7.4],[0,2.05,0],[0,2.3,7.1],[0,2.05,0],40],[23.7,25,[0,2.3,7.1],[0,2.05,0],[-.2,2.0,6.2],[-.2,1.75,0],40],[25,28.2,[-.2,2.0,6.2],[-.2,1.75,0],[0,2.0,7.0],[0,1.8,0],40],[28.2,35,[0,2.0,7.2],[0,1.9,0],[0,2.0,7.6],[0,1.95,0],40]])});
