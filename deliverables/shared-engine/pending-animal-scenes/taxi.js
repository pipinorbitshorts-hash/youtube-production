import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,blink,rng,tex,W} from './common.js';import {V,blob,felt} from './animals.js';import {seg,shots,puffs} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles,crab,turtle} from './reef.js';import {snail,weed} from './reef2.js';
const K=setup({dur:37,env:.46,exposure:.98,captions:[{t0:0,t1:3.1,s:'3 passengers.\n*1 seat*'},{t0:3.4,t1:6.6,s:'Crab + snail\n= *lunch thief*'},{t0:6.9,t1:9.8,s:'Snail + seaweed\n= *salad*'},{t0:10.1,t1:13.4,s:'Who goes *first?*'},{t0:13.7,t1:16.4,s:'The *snail!*'},{t0:18.0,t1:20.2,s:'Now the *crab*'},{t0:20.4,t1:23.2,s:'Bring the snail *back!*'},{t0:23.4,t1:25.6,s:'Seaweed *over*'},{t0:27.3,t1:29.6,s:'Snail, *again*'},{t0:30.0,t1:32.0,s:'*Everybody* made it!'},{t0:32.2,t1:34.4,s:'Did you *solve* it?'},{t0:35.0,t1:37,s:'…*SNAIL!*'}]});
const{scene,cam}=K;K.sun([-3,9,6],1.8,'#fff6e6',7);scene.add(new THREE.HemisphereLight('#c4f4ff','#d0ac70',.7));const w=water(scene,{caust:.4,top:'#7fe0e8',mid:'#2f9ac6',bot:'#155f94'});sand(scene);
fan(scene,[-.9,0,-4.4],'#ff8fb0',1.5);branch(scene,[.9,0,-4.0],1.7,'#ff8f5e',9);tubes(scene,[.1,0,-5.4],'#ffcf4f',1.2);brain(scene,[-.35,0,-2.6],.4,'#7fd38a');const kp=kelp(scene,[[-1.0,0,-5.6,6.2],[1.3,0,-5.8,6.8]]),bb=bubbles(scene,20,[-1,1,-5,-1.4],8);
// two rock towers, three shelves each. colour of the shelf shows who lives there
const SY=[3.95,2.5,1.12],SC=['#ff7a5e','#ffc24a','#62c56e'];const RX=1.52;for(const s of[-1,1]){const P=[];const R=rng(s+4);for(let i=0;i<9;i++)P.push({c:[s*(RX+.75+R()*.12),i*.62,-.35+R()*.2],r:[.5+R()*.12,.5,.6]});const g=blob(P,{k:.18,res:.07,m:felt('#8f86b8',{fz:16}),parent:scene,color:p=>{const k=.85+.18*Math.sin(p[1]*5+p[0]*3);return[k,k,k]}});SY.forEach((y,i)=>{blob([{c:[0,0,0],r:[.66,.13,.52]},{c:[s*.35,-.05,-.1],r:[.5,.2,.5]}],{k:.08,res:.04,m:felt(SC[i],{fz:20}),parent:scene,pos:[s*RX,y-.13,0],color:()=>[1,1,1]})})}
// goal flag on the right tower
const gx=1.95,gy=4.85;const TU=turtle(scene),CR=crab(scene,'#ff5a45'),SN=snail(scene),WD=weed(scene);
// taxi sign on the shell
const sign=new THREE.Group();TU.root.add(sign);sign.position.set(0,.06,.62);
const hat=new THREE.Group();TU.H.add(hat);hat.position.set(0,.31,.18);cyl(.17,.19,.12,mat('#ffcf33',{roughness:.5}),[0,.05,0],hat);const vis=cyl(.15,.17,.025,mat('#2a2233',{roughness:.4}),[0,0,.11],hat);vis.scale.z=1.1;const top=sph(.18,mat('#ffcf33',{roughness:.5}),[0,.1,0],hat);top.scale.set(1.08,.42,1.08);for(let i=0;i<10;i++){const a=i/10*6.283;box(.055,.05,.02,.004,mat(i%2?'#2a2233':'#fff'),[Math.sin(a)*.185,.04,Math.cos(a)*.185],hat).rotation.y=a}hat.rotation.x=-.12;
// lunch box of the snail
const lb=new THREE.Group();scene.add(lb);box(.3,.17,.2,.03,mat('#4d9df0',{roughness:.5}),[0,.085,0],lb);const hd=mesh(new THREE.TorusGeometry(.06,.015,8,18,Math.PI),mat('#fff'),[0,.17,0],lb);sph(.035,mat('#ffcf33'),[0,.1,.1],lb).scale.z=.3;
// trips: [who, from side, start, depart, arrive, done]
const TR=[['s',-1,13.9,14.5,15.9,16.4],[null,1,16.5,16.6,17.7,17.8],['c',-1,17.9,18.4,19.7,20.2],['s',1,20.5,21.0,22.3,22.8],['w',-1,23.0,23.5,24.8,25.3],[null,1,25.4,25.5,26.8,26.9],['s',-1,27.1,27.6,29.0,29.5]];const LV={c:0,s:1,w:2};const DK=.74;
const tp=(()=>{const k=[[0,[-.1,1.65,.35]],[3.2,[.05,1.75,.35]],[12.9,[-.05,1.6,.35]],[13.7,[-DK,SY[1]-.42,.35]]];for(let i=0;i<TR.length;i++){const[q,s,a,b,c,d]=TR[i];const nx=TR[i+1];const y0=q?SY[LV[q]]-.42:k[k.length-1][1][1];const y1=q?y0:nx?SY[LV[nx[0]]]-.42:y0;k.push([a,[s*DK,y0,.35]],[b,[s*DK,y0,.35]],[(b+c)/2,[0,(y0+y1)/2+.22,.35],'in'],[c,[-s*DK,y1,.35],'out'],[d,[-s*DK,y1,.35]])}k.push([30.2,[.0,2.05,.6]],[34.3,[.0,2.0,.6]],[37,[.0,2.0,.6]]);return k})();
const sideOf=(q,t)=>{let s=-1,m=null;for(const[a,f,t0,t1,t2,t3]of TR)if(a===q){if(t>=t3)s=-f;else if(t>=t0)m=[f,t0,t1,t2,t3]}return[s,m]};
const pf=puffs(scene,TR.flatMap(([q,s,a,b,c,d])=>q?[{t:c+.02,p:[-s*DK,SY[LV[q]],.3],n:6,v:.9,up:.5,g:-.3,life:.9}]:[]).concat([4.75,8.0].map((t,i)=>({t,p:[-1.35,SY[1+i]+.3,.4],n:10,v:1.1,up:.5,g:-.3,life:.9})),[{t:30.1,p:[0,3.2,.8],n:40,v:3,up:.8,g:-.4,life:1.6}]),'#eafcff',{r:.05});
const trip=t=>TR.filter(x=>t>=x[3]).length;
window.hud=(c,t,text)=>{const X=(px,py,s)=>{c.save();c.translate(px,py);c.scale(s,s);c.lineCap='round';for(const[lw,col]of[[46,'#14121f'],[28,'#ff4040']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.moveTo(-60,-60);c.lineTo(60,60);c.moveTo(60,-60);c.lineTo(-60,60);c.stroke()}c.restore()};for(const[a,b,y]of[[5.5,6.7,960],[8.8,9.9,1330]])if(t>a&&t<b)X(560,y,Math.max(0,ease.back(clamp((t-a)/.25)))*1.25);
  if(t>=10.6&&t<13.6){const u=t-10.6,n=3-Math.floor(u),k=u%1;c.save();c.translate(W/2,1610);c.fillStyle='rgba(20,18,31,.6)';c.beginPath();c.arc(0,0,100,0,7);c.fill();c.strokeStyle='#ffd23f';c.lineWidth=16;c.beginPath();c.arc(0,0,100,-1.57,-1.57+6.283*(1-k));c.stroke();c.restore();text(String(n),W/2,1614,126,'#fff',1+.25*(1-ease.out(clamp(k*4))))}
  if(t>=14.5&&t<34.6){const n=trip(t);const q=TR[n-1];const k=clamp((t-q[3])/.25);text('Trip '+n,W/2,1700,84,'#fff',1+.18*(1-ease.out(k)))}};
K.expose(t=>{w(t);kp(t);bb(t);pf(t);const p=kf(t,tp);const pb=kf(Math.max(0,t-.12),tp),vx=(p[0]-pb[0])/.12;const bob=Math.sin(t*2)*.03;
  // turtle
  const cur=TR.find(x=>t>=x[2]-.01&&t<x[5]+.1);let yaw=t<13.2?.35*Math.sin(t*.9):0;const dirs=TR.map(x=>[x[2],-x[1]]);if(t>=13.1){let d=1;let td=13.1,pr=0;for(let i=0;i<TR.length;i++){const ts=i?TR[i-1][5]-.12:13.1;if(t>=ts){pr=i?-TR[i-1][1]:0;d=-TR[i][1];td=ts}}yaw=lerp(pr*1.12,d*1.12,seg(t,td,td+.4))}if(t>29.5)yaw=lerp(1.12,0,seg(t,29.6,30.1));
  TU.root.position.set(p[0],p[1]+bob,p[2]);TU.root.rotation.set(t>30.2&&t<34.4?.12:0,yaw,-vx*.03);TU.root.scale.setScalar(.92);TU.pose({t,flap:Math.abs(vx)>.3?2.2:1,open:t>32&&t<34.6?.45:blink(t,.4),look:t<10&&t>3.3?[-.8,t<6.7?.4:-.3]:[0,0],hy:t<10&&t>3.3?-.5:0,hp:t>32&&t<34.6?.3:0});
  // passengers
  const seat=()=>V(0,.33,-.12).applyEuler(TU.root.rotation).multiplyScalar(.92).add(TU.root.position);
  const place=q=>{const[s,m]=sideOf(q,t);const L=LV[q],hx=f=>[f*(RX-.05),SY[L],.12];if(!m)return{p:hx(s),s};const[f,a,b,c,d]=m;const S=seat();if(t<b){const u=clamp((t-a)/(b-a-.05));const h=hx(f);return{p:[lerp(h[0],S.x,ease.io(u)),lerp(h[1],S.y,u)+Math.sin(u*Math.PI)*.4,lerp(h[2],S.z,u)],s:f,ride:1}}if(t<c)return{p:[S.x,S.y,S.z],s:f,ride:1};const u=clamp((t-c)/(d-c));const h=hx(-f);return{p:[lerp(S.x,h[0],ease.io(u)),lerp(S.y,h[1],u)+Math.sin(u*Math.PI)*.4,lerp(S.z,h[2],u)],s:-f,ride:1}};
  const A=place('c'),B=place('s'),C=place('w');const happy=t>30.1?1:0;
  // the two "what if" jokes at the start
  let cp=A.p,co={claw:[.35+.15*Math.sin(t*3),.35+.15*Math.sin(t*3+1)],snap:[.3,.3]},sp=B.p,so={},wo={},lp=null;const face=s=>s<0?1:-1;
  if(t>3.3&&t<6.75){const k=seg(t,3.6,4.3)*(1-seg(t,6.45,6.75));const h=A.p;cp=[lerp(h[0],-1.05,k),lerp(h[1],SY[1]+.0,k)+Math.sin(k*Math.PI)*.15,lerp(h[2],.75,k)];co={claw:t>4.6?[1.1,.9]:[.5,.5],snap:[.5+.5*Math.sin(t*14),.5+.5*Math.sin(t*14+2)],mouth:t>4.9?.5+.5*Math.sin(t*16):0};lp=t>4.75&&t<6.45?1:null;so={open:1.15,sq:t>4.75?.5:0,look:[0,.2]}}
  const eat=t>7.2&&t<9.85;let lv=[1,1,1,1,1];if(eat||t>34.6){const T0=eat?7.9:35.0,n=eat?.24:.3;lv=lv.map((_,i)=>1-seg(t,T0+(4-i)*n*(eat?1:1),T0+(4-i)*n+.12)*(eat||i>2?.86:0));if(eat){const r=seg(t,9.6,9.85);lv=lv.map(x=>lerp(x,1,r))}}
  if(eat){const k=seg(t,7.2,7.8)*(1-seg(t,9.55,9.85));const h=B.p;sp=[lerp(h[0],-1.0,k),lerp(h[1],SY[2],k),lerp(h[2],.55,k)];so={yaw:Math.PI,sq:.5+.5*Math.sin(t*18)};if(k<.5)so.yaw=0;wo={worry:1,open:1.2,look:[.7,0]}}
  // the ending: the snail slides down and takes a bite
  if(t>34.2){const k=seg(t,34.2,34.9);const h=B.p;sp=[lerp(h[0],1.12,k),lerp(h[1],SY[2],k),lerp(h[2],.6,k)];so={yaw:0,sq:t>34.9?.5+.5*Math.sin(t*18):0};wo=t>34.9?{worry:1,open:1.2,look:[-.7,0]}:{}}
  if(eat)C.p[0]-=.16*seg(t,7.2,7.6)*(1-seg(t,9.5,9.85));if(t>34.2)C.p[0]+=.24*seg(t,34.2,34.7);
  const hop=(o)=>happy&&t<34?Math.abs(Math.sin(t*6+o))*.16:0;
  CR.pose({pos:[cp[0],cp[1]+.02+hop(0),cp[2]],sc:.62,t,open:blink(t,.8),yaw:-Math.sign(cp[0]||1)*.35,look:[0,0],mouth:happy?.4:0,...co,...(happy?{claw:[1.1,1.1],snap:[.5+.5*Math.sin(t*12),.5+.5*Math.sin(t*12+2)]}:{})});
  const sf=so.yaw??(B.ride?(TU.root.rotation.y>0?0:Math.PI):(sp[0]<0?0:Math.PI));SN.pose({pos:[sp[0],sp[1]+hop(1),sp[2]],sc:.82,t,open:blink(t,.1),eyeYaw:sf>1?-.8:.8,...so,yaw:sf+(sf>1?.35:-.35)});
  WD.pose({pos:[C.p[0],C.p[1]+hop(2),C.p[2]],sc:.78,t,yaw:-Math.sign(C.p[0]||1)*.3,open:blink(t,.5),leaves:lv,...wo});
  const lk=lp?1:0;lb.visible=t<6.45||t>6.75?t<14:true;if(lk){lb.position.set(cp[0]+.05,cp[1]+.68+Math.sin(t*10)*.04,cp[2]+.2);lb.rotation.z=Math.sin(t*10)*.2}else{lb.position.set(-1.2,SY[1],.42);lb.rotation.z=0}lb.visible=t<13.9;
  const z=t>34.4;shots(cam,t,[[0,3.3,[0,2.9,9.4],[0,2.75,0],[0,3.0,10.6],[0,2.85,0],40],[3.3,10.0,[-.2,3.0,9.9],[-.15,2.85,0],[-.2,3.0,9.6],[-.15,2.8,0],40],[10.0,34.4,[0,3.0,10.6],[0,2.85,0],[0,3.0,10.3],[0,2.85,0],40],[34.4,37,[.9,2.1,5.8],[1.05,1.8,0],[1.0,1.95,4.8],[1.2,1.6,0],40]])});
