import {THREE,setup,mat,mesh,sph,kf,clamp,lerp,ease,blink,W} from './common.js';import {V,blob,felt} from './animals.js';import {seg,shots,puffs} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles,school,octopus,turtle} from './reef.js';import {puffer,starfish} from './reef2.js';
const RD=8.5,T=[0,1,2,3].map(i=>i*RD),RV=4.7;const NM=['SEA TURTLE!','PUFFERFISH!','SEA STAR!','OCTOPUS!'],FX=['Its shell is part\nof its *skeleton*','It gulps *water*\nto puff up','No brain.\nNo *blood*','It has *three*\nhearts'];
const K=setup({dur:36.5,env:.42,exposure:.95,captions:[{t0:0,t1:2.3,s:'Name the animal\nfrom *one clue*'},...T.flatMap((a,i)=>[...(i?[{t0:a+.05,t1:a+2.3,s:i===3?'Clue 4\n*the hard one*':`Clue *${i+1}*`}]:[]),{t0:a+RV,t1:a+RV+1.7,s:`*${NM[i]}*`,size:128},{t0:a+RV+1.8,t1:a+RD-.05,s:FX[i]}]),{t0:34.05,t1:36.5,s:'How many out\nof *four*?'}]});
const{scene,cam,sun}=K;sun([-3,9,6],1.7,'#eefcff',7);scene.add(new THREE.HemisphereLight('#bff2ff','#c9a56a',.5));const w=water(scene,{caust:.4,top:'#74dbe6',mid:'#2592c4',bot:'#125b94'});sand(scene);
fan(scene,[-2.0,0,-3.4],'#ff7f6e',1.7);branch(scene,[2.5,0,-2.6],2.2,'#ff9b3d',9);brain(scene,[-2.6,0,-1.4],.65,'#9c7bff');tubes(scene,[1.0,0,-3.8],'#ff7fb8',1.3);branch(scene,[-.8,0,-4.4],1.8,'#5fd0b0',12);
const kp=kelp(scene,[[-3.6,0,-4.6,6],[3.6,0,-4.4,5.6]]),bb=bubbles(scene,24,[-3,3,-5,-1],8),sc=school(scene,10,'#ffcf3f',9);
const rock=blob([{c:[0,.7,0],r:[1.05,1.15,.6]},{c:[.6,.3,.1],r:[.7,.7,.6]}],{k:.2,res:.07,m:felt('#8a7f9a',{fz:14}),parent:scene,pos:[0,0,-.75]});
const TU=turtle(scene),PF=puffer(scene),SF=starfish(scene),OC=octopus(scene,{c:'#c2559a',c2:'#ffd6ee'});
const pf=puffs(scene,T.map(a=>({t:a+RV,p:[0,1.1,1.3],n:16,v:1.6,up:1.4,g:1.2,floor:.05})),'#eafcff',{r:.06});
window.hud=(c,t,text)=>{const r=Math.min(3,Math.floor(t/RD)),u=t-r*RD;if(t<34&&u>2.2&&u<RV){const n=3-Math.floor((u-2.2)/.83),k=((u-2.2)%.83)/.83;c.save();c.translate(W/2,1430);c.fillStyle='rgba(20,18,31,.6)';c.beginPath();c.arc(0,0,104,0,7);c.fill();c.strokeStyle='#ffd23f';c.lineWidth=16;c.beginPath();c.arc(0,0,104,-1.57,-1.57+6.283*(1-k));c.stroke();c.restore();text(String(Math.max(1,n)),W/2,1434,130,'#fff',1+.25*(1-ease.out(clamp(k*4))))}
  if(t<34)for(let i=0;i<4;i++){c.beginPath();c.arc(W/2+(i-1.5)*62,190,18,0,7);c.fillStyle=i<r||(i===r&&u>RV)?'#ffd23f':'rgba(255,255,255,.45)';c.fill();c.lineWidth=5;c.strokeStyle='#14121f';c.stroke()}};
K.expose(t=>{const r=t<34?Math.min(3,Math.floor(t/RD)):4,u=t-Math.min(3,r)*RD,rv=u>=RV;w(t);kp(t);bb(t);sc(t,[-3.4,2.7,-3.6],1,.3);
  const fin=t>=34;TU.root.visible=r===0||fin;PF.root.visible=r===1||fin;SF.root.visible=r===2||fin;rock.visible=r===2;OC.root.visible=r===3||fin;OC.root.parent.children.forEach(()=>{});
  const hidden=!(r===3||fin);
  if(r===0||fin){const k=seg(u,RV,RV+1.2);TU.root.position.set(fin?-1.0:0,fin?2.55:1.15+Math.sin(t*1.6)*.05,fin?-.3:.3);TU.root.rotation.set(fin?.35:lerp(.95,.15,k),fin?.35:lerp(.5,.55+Math.sin(t)*.08,k),0,'YXZ');TU.root.scale.setScalar(fin?.75:1);TU.pose({t,amp:rv||fin?1:.12,open:blink(t),hp:rv?-.05:0})}
  if(r===1||fin)PF.pose({pos:fin?[1.05,2.6,-.2]:[0,1.25+Math.sin(t*1.8)*.05,.3],yaw:fin?-.3:rv?.15*Math.sin(t*1.2):-1.9*(1-seg(u,RV-.05,RV+.35)),t,sc:fin?.8:1.05,puff:fin?.5+.5*Math.sin(t*3)**2:rv?kf(u,[[RV,1],[RV+1.8,1],[RV+2.2,0],[RV+2.9,0],[RV+3.2,1.08],[RV+3.4,1]]):1,open:rv||fin?blink(t):.02,mouth:rv&&u>RV+2.2&&u<RV+3?.8:0,look:[0,0]});
  if(r===2||fin)SF.pose({pos:fin?[-.85,.62,1.3]:[0,1.15,0.0],rot:fin?[-.1,.25,Math.sin(t*4)*.12]:[-.08,rv?.12*Math.sin(t*1.4):0,rv?Math.sin((u-RV)*3)*.14*seg(u,RV,RV+.4):.5],sc:fin?.72:1.15,open:rv||fin?blink(t,.4):.02,t});
  if(r===3||fin)OC.pose({pos:fin?[.25,0,-.6]:[0,0,-.1],t,open:!rv&&u>1.2&&u<1.32?.1:blink(t,rv?0:9),look:rv||fin?[0,0]:[.5*Math.sin(u*1.7),.1],pu:.55,arms:rv||fin?[,,,,,,,,].fill(null).map((_,i)=>i===1?[1.45,2.0+Math.sin(t*6)*.14,-.3]:i===6?[-1.45,2.0+Math.sin(t*6+1)*.14,-.3]:null):[]});
  if(hidden)OC.pose({pos:[0,-30,0],t});
  if(!rv||fin)pf(t);else pf(t);
  const z=seg(u,RV,RV+.55,'out');const CL=[[[.5,2.35,1.55],[0,1.32,.28],.0],[[-.05,1.35,1.75],[0,1.3,.6]],[[.35,1.5,1.0],[.3,1.42,.12]],[[.45,1.0,1.45],[.29,.95,.3]]];
  if(fin){shots(cam,t,[[34,36.5,[0,1.9,7.6],[0,1.75,0],[0,1.8,7.0],[0,1.7,0],40]])}
  else{const c=CL[r],wide=[[.2,1.6,5.4],[0,1.3,.2]];const dr=1+.12*u/RV;const a=c[0].map((v,i)=>c[1][i]+(v-c[1][i])*dr);const p=a.map((v,i)=>lerp(v,lerp(wide[0][i],wide[0][i]*(i===2?.93:1),(u-RV)/3.8),z)),l=c[1].map((v,i)=>lerp(v,wide[1][i],z));cam.position.set(...p);cam.fov=40;cam.updateProjectionMatrix();cam.lookAt(...l)}});
