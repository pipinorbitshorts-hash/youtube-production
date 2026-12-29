import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,blink,rng,tex,W} from './common.js';import {V,blob,felt} from './animals.js';import {seg,shots,puffs,woodTex} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles,crab,turtle} from './reef.js';import {snail,starfish} from './reef2.js';
const K=setup({dur:33.5,env:.46,exposure:.98,captions:[{t0:0,t1:2.9,s:'How many *snails*\n= 1 *turtle?*'},{t0:3.2,t1:6.4,s:'1 crab = *2 snails*'},{t0:6.9,t1:10.9,s:'1 turtle =\n*2 crabs + 1 snail*'},{t0:11.2,t1:15.2,s:'So… how many\n*snails?*'},{t0:15.6,t1:17.6,s:'Swap each *crab*'},{t0:19.3,t1:21.0,s:'*FIVE!*',size:150},{t0:21.1,t1:22.8,s:'Perfectly *balanced*'},{t0:23.3,t1:25.4,s:'…he can *swim*'},{t0:27.0,t1:28.6,s:'*Oops*'},{t0:30.4,t1:33.5,s:'New *bus route*'}]});
const{scene,cam}=K;K.sun([-3,9,6],1.8,'#fff6e6',6);scene.add(new THREE.HemisphereLight('#c4f4ff','#d0ac70',.7));const w=water(scene,{caust:.4,top:'#7fe0e8',mid:'#2f9ac6',bot:'#155f94'});sand(scene);
fan(scene,[-2.0,0,-3.6],'#ff8fb0',1.7);branch(scene,[2.0,0,-3.4],2.1,'#ff8f5e',9);tubes(scene,[-.4,0,-4.8],'#ffcf4f',1.3);brain(scene,[1.5,0,-1.7],.42,'#7fd38a');brain(scene,[-1.7,0,-1.8],.36,'#b48af0');const kp=kelp(scene,[[-2.9,0,-5,6.4],[2.9,0,-5.2,6]]),bb=bubbles(scene,20,[-2.4,2.4,-5,-1.6],8);
// seesaw: a plank on a round coral
const PY=1.18;const bs=brain(scene,[0,0,0],.62,'#ff9ab0');const bd=new THREE.Group();bd.position.set(0,PY,0);scene.add(bd);box(3.7,.13,.86,.05,mat('#fff',{map:woodTex(1024,'#c98d55','#b87a45'),roughness:.8}),[0,0,0],bd);for(const s of[-1,1])box(.12,.2,.9,.04,mat('#4fc1d8',{roughness:.5}),[s*1.8,.01,0],bd);cyl(.1,.3,.75,mat('#ff9ab0',{roughness:.8}),[0,.78,0],scene);cyl(.13,.13,1.0,mat('#ffd23f',{roughness:.4}),[0,-.06,0],bd).rotation.x=Math.PI/2;
const TU=turtle(scene),CR=[crab(scene,'#ff5a45'),crab(scene,'#ff8b2e')];const SH=[['#e8578f','#ffd0e2'],['#5a8df0','#d4e4ff'],['#35b39a','#d2fff0'],['#8f5ce0','#ecdcff'],['#ff9f2e','#fff0c8']];const SN=SH.map(([a,b])=>snail(scene,{shell:a,band:b}));
// right-arm seats
const S5=[[.62,0],[1.1,0],[1.58,0],[.86,.52],[1.34,.52]];const T0=.065;
const pf=puffs(scene,[{t:17.2,p:[.75,1.75,.3],n:26,v:1.7,up:.7,g:-.3,life:1},{t:18.0,p:[1.35,1.9,.3],n:26,v:1.7,up:.7,g:-.3,life:1},{t:25.35,p:[1.5,.2,.3],n:22,v:1.5,up:1,g:.3,life:1.2},{t:28.35,p:[-1.5,.2,.3],n:24,v:1.8,up:1,g:.3,life:1.2},{t:19.3,p:[0,3.2,.4],n:30,v:2.4,up:.5,g:-.3,life:1.3}],'#eafcff',{r:.06});
const wob=(t,a,A=.05)=>t<a?0:A*Math.exp(-(t-a)*1.7)*Math.sin((t-a)*7);
window.hud=(c,t,text)=>{if(t>=11.2&&t<15.4)text('?',740,990,300,'#ffd23f',1+.06*Math.sin(t*6));
  if(t>=12.2&&t<15.2){const u=t-12.2,n=3-Math.floor(u),k=u%1;c.save();c.translate(W/2,1560);c.fillStyle='rgba(20,18,31,.6)';c.beginPath();c.arc(0,0,100,0,7);c.fill();c.strokeStyle='#ffd23f';c.lineWidth=16;c.beginPath();c.arc(0,0,100,-1.57,-1.57+6.283*(1-k));c.stroke();c.restore();text(String(n),W/2,1564,126,'#fff',1+.25*(1-ease.out(clamp(k*4))))}};
K.expose(t=>{w(t);kp(t);bb(t);pf(t);
  // tilt: positive lowers the left side
  const MX=.30;let a;if(t<3)a=MX+.012*Math.sin(t*5);else if(t<6.7)a=wob(t,3.1,.12);else if(t<11)a=wob(t,6.8,.12);else if(t<15.5)a=MX*seg(t,11.0,11.4)+.01*Math.sin(t*4);else if(t<24.7)a=MX*(1-seg(t,15.5,15.9))+wob(t,15.9,.08)+wob(t,17.2,.06)+wob(t,18.0,.06);else if(t<28.3)a=-MX*ease.in(clamp((t-24.75)/.6))+(t>25.35?.04*Math.exp(-(t-25.35)*3)*Math.abs(Math.sin((t-25.35)*9)):0);else a=lerp(-MX,MX,ease.out(clamp((t-28.3)/.18)));
  bd.rotation.z=a;const on=(x,y=0,z=.05)=>{const v=V(x,T0+y,z).applyAxisAngle(V(0,0,1),a);return[v.x,v.y+PY,v.z]};
  // turtle
  const tv=t<3||t>=6.7;TU.root.visible=tv;let T=on(-1.12,.17),ty=.45,tr=a,tp={t,flap:.6,amp:.25,open:blink(t,.3),look:[.3,0]};
  if(t>=6.7&&t<7.0)T[1]+=(1-seg(t,6.7,7))*1.6;if(t>21.0&&t<23.2)tp.open=t<22.8?lerp(1,.35,seg(t,21,21.5)):1.25;
  if(t>=23.2&&t<24.6){tp.look=[0,.4];tp.hp=-.2*seg(t,23.2,23.5);tp.open=1.2;tp.amp=.25+.75*seg(t,24,24.6)}
  if(t>=24.6){const u=t-24.6;const P=kf(t,[[24.6,[-1.12,PY+.24,.05]],[26.6,[-.75,3.35,.3]],[27.7,[-.95,3.4,.3]],[28.3,[-1.12,PY-.1,.05],'in']]);T=P;tr=t<28.3?a*Math.max(0,1-u*3):MX;if(t<27.9)tr=-.06*Math.sin(t*2);tp.amp=1;tp.flap=1.4;tp.hp=t>26.4&&t<28?.5:0;tp.look=t>26.4&&t<28?[.7,-.6]:[0,0];tp.open=1;ty=.45;if(t>=28.3){tp.amp=.2;T=on(-1.12,.17)}
    if(t>=30.1){const k=seg(t,30.1,31);T=[lerp(T[0],-.25+Math.sin((t-31)*.9)*.25,k),lerp(T[1],2.0+Math.sin(t*2)*.05,k),lerp(.05,1.0,k)];tr=lerp(MX,.03*Math.sin(t*2),k);tp.amp=lerp(.2,.9,k);tp.look=[0,0];ty=lerp(.45,.75,k);tp.mouth=1}}
  TU.root.position.set(...T);TU.root.rotation.set(0,ty,tr);TU.root.scale.setScalar(.8);TU.pose(tp);TU.root.updateMatrixWorld(true);
  // crabs
  const cs=(i,p,o={})=>CR[i].pose({pos:p,sc:.5,t:t+i,open:blink(t,.6+i),claw:[.4+.2*Math.sin(t*4+i),.4+.2*Math.sin(t*4+i+1)],snap:[.3,.3],roll:a,...o});
  CR[0].root.visible=(t>=3&&t<11)||(t>=15.5&&t<17.2);CR[1].root.visible=(t>=6.7&&t<11)||(t>=15.5&&t<18.0);
  if(t<6.7){const p=on(-1.12,.0);p[1]+=(1-seg(t,3,3.3))*1.4;cs(0,p,{yaw:.25})}else{const d=t<11?1-seg(t,6.75,7.05):0;const p=on(.62,.0),q=on(1.3,.0);p[1]+=d*1.4;q[1]+=d*1.7;cs(0,p,{yaw:-.15});cs(1,q,{yaw:-.15})}
  // snails: [visible, position]
  SN.forEach((s,i)=>{let v=false,p=[0,0,0],r=a,yw=Math.PI,o={},sc=.62;
    if(t<3){v=i===0;p=on(1.3);p[1]+=Math.abs(Math.sin(t*5))*.22}
    else if(t<6.7){v=i<2;p=on(i?1.42:.86);p[1]+=(1-seg(t,3+i*.08,3.3+i*.08))*1.5}
    else if(t<11){v=i===0;p=on(1.3,.52);p[1]+=(1-seg(t,6.85,7.15))*1.6}
    else if(t<15.5)v=false;
    else if(t<24.75){const h=t<17.2?[0]:t<18?[0,1,2]:[0,1,2,3,4];v=h.includes(i);if(t<17.2)p=on(1.3,.52);else if(t<18)p=i===0?on(1.3,.52):on(i===1?.5:.88,i===1?0:.0);else p=on(...S5[[4,0,1,2,3][i]]);if(t>=17.2&&t<18&&i===2)p=on(.86,.0);const born=i===0?0:i<3?17.2:18.0;if(i)sc*=ease.back(clamp((t-born)/.3));if(t>19.3&&t<20.6)p[1]+=Math.abs(Math.sin(t*9+i))*.08}
    else if(t<28.4){v=true;p=on(...S5[[4,0,1,2,3][i]]);if(t>25.35){const u=t-25.35;p[1]+=Math.max(0,Math.sin(clamp(u/.5)*Math.PI))*.3*(1+i*.12)}o.open=t<25.4?1.2:blink(t,i);o.eyeYaw=-.5}
    else{v=true;const u=t-28.4,D=1.35+i*.07,k=clamp(u/D);const f=on(...S5[[4,0,1,2,3][i]]);const st=V(...[[0,.34,.1],[-.24,.3,-.12],[.24,.3,-.12],[-.02,.32,-.36],[0,.74,-.12]][i]).applyMatrix4(TU.root.matrixWorld);const s0=[1.0+i*.05,.95,.1];p=[lerp(s0[0],st.x,ease.io(k)),lerp(s0[1],st.y,k)+Math.sin(k*Math.PI)*(3.0+i*.22),lerp(s0[2],st.z,k)];r=k<1?Math.sin(k*Math.PI*2)*.5*(i%2?1:-1):TU.root.rotation.z;yw=k<1?Math.PI:Math.PI+.0;o.open=k<1?1.2:blink(t,i);if(i===4)yw=0}
    s.root.visible=v;if(v)s.pose({pos:p,sc,t:t+i,open:blink(t,i*.7),eyeYaw:yw>1?-.8:.8,hr:0,...o,yaw:yw+(yw>1?.3:-.3)});if(v){s.root.rotation.order='ZYX';s.root.rotation.z=r}});
  shots(cam,t,[[0,3.0,[0,2.1,9.2],[0,1.95,0],[0,2.1,10],[0,1.95,0],40],[3.0,6.7,[0,2.1,10],[0,1.95,0],[0,2.1,9.6],[0,1.95,0],40],[6.7,11,[0,2.1,10],[0,1.95,0],[0,2.1,9.7],[0,1.95,0],40],[11,15.5,[0,2.1,10],[0,1.95,0],[0,2.1,9.8],[0,1.95,0],40],[15.5,21,[0,2.1,10],[0,1.95,0],[0,2.1,9.5],[0,1.95,0],40],[21,24.5,[-.35,2.1,8.0],[-.3,1.95,0],[-.6,2.0,7.0],[-.55,1.8,0],40],[24.5,28.3,[0,2.3,9.9],[0,2.15,0],[0,2.4,9.9],[0,2.25,0],40],[28.3,30.1,[0,2.5,9.8],[0,2.4,0],[0,2.5,9.6],[0,2.35,0],40],[30.1,33.5,[0,2.5,8.4],[-.1,2.35,0],[-.1,2.6,6.6],[-.15,2.35,0],40]])});
