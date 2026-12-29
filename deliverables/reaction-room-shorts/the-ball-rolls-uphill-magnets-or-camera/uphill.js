import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person,Poly} from './kit7.js';
import TL from '../tl/uphill.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#1c7f86');const key=sun([-5,11,7],2.1,'#fff1da',8);scene.add(new THREE.HemisphereLight('#d9fbff','#1d5a5c',.75));
// The trick: the camera looks down at PH degrees. A track that drops while running away from it still climbs on screen.
const PH=.62,A=V(-1.75,1.35,1.9),B=V(1.75,.45,-2.3); // A is the high end, B is the low end. B is further away.
const fl=mesh(new THREE.CylinderGeometry(4.2,4.4,.5,80),mat('#22959b',{roughness:.7}),[0,-1.6,0],scene);
const G=new THREE.Group();scene.add(G);const wood=mat('#ffb347',{roughness:.45}),wd=mat('#e08a2b',{roughness:.5});
const dir=B.clone().sub(A),L=dir.length(),q=new THREE.Quaternion().setFromUnitVectors(V(1,0,0),dir.clone().normalize());
const yaw=Math.atan2(-(B.z-A.z),B.x-A.x),pitch=Math.atan2(B.y-A.y,Math.hypot(B.x-A.x,B.z-A.z));
const tr=new THREE.Group();tr.position.copy(A).add(B).multiplyScalar(.5);tr.rotation.set(0,yaw,pitch,'YZX');G.add(tr);
box(L+1.1,.14,.86,.04,wood,[0,-.07,0],tr);for(const k of[-1,1])box(L+1.1,.26,.08,.03,wd,[0,.06,k*.43],tr);for(const k of[-1,1])box(.1,.42,.94,.03,wd,[k*(L/2+.52),.1,0],tr);
for(let i=0;i<9;i++)box(.05,.01,.7,.004,mat('#fff3da'),[-L/2+i*L/8,.006,0],tr);
const post=(u,top)=>{const p=A.clone().lerp(B,u);const h=p.y-.18+1.35;box(.3,h,.3,.05,mat('#fff3da',{roughness:.5}),[p.x,p.y-.18-h/2,p.z],G)};post(-.02);post(.5);post(1.02);
const R=.27,ball=sph(R,mat('#fff',{roughness:.25,map:tex(512,256,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#ff3f6c';c.fillRect(i*64,0,64,h)}})}),null,scene);
const Z=person({color:'#ff9d1c',skin:'#f0b088',hair:'#2a1a12',style:0}),N=person({color:'#19b8a6',skin:'#9c6644',hair:'#1c1220',style:1});
// Zip and Nova sit in a foreground layer that travels with the camera, like viewers in front of the model
const fg=new THREE.Group();scene.add(fg);const lt=new THREE.DirectionalLight('#fff4e0',.0);fg.add(Z.g,N.g);
// ball: real rolling, faster as it goes down
const runs=[[-.55,1.9],[T.w+.35,2.2],[T.r+1.5,2.4],[T.why+.5,2.4],[T.why2+.4,2.6]];
const bu=t=>{let u=0,r=null;for(const[a,d]of runs)if(t>=a){const k=(t-a)/d;u=k<1?k*k*.94+.0:.94;r=[a,d]}return u};
const up=V(0,Math.cos(pitch),0);
const orb=t=>ease.io(seg(t,T.r+.1,T.r+1.7))*(1-ease.io(seg(t,T.why2+.1,T.why2+1.5)));
music('think',0,T.w,.9);music('think',T.w,E.q,.75);music('tense',E.q,T.r,.9);music('run',T.r+.1,T.z5,.75);music('think',T.z5,TL.dur,.9);
runs.forEach(([a,d])=>{sfx(Math.max(0,a),'hush',.55,0,a<0?a+d:d);sfx(a+d,'clunk',.5,.4)});ticks(E.q+.05,3);sfx(T.w,'rewind',.35);sfx(T.r,'whoosh',.6,0,1.4);sfx(T.z4,'boing',.35);sfx(T.why+1.2,'pop',.4,-.4,2);sfx(T.why+1.7,'pop',.4,.4);sfx(T.why2+.1,'whoosh',.5,0,1.3);sfx(E.n3+.15,'droop',.4);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.05,3,540,1180,text,95);
 const D=v=>K.project(v),tag=(s,p,col,a)=>{if(a<=0)return;const[x,y]=D(p);text(s,clamp(x,190,890),y,72,col,ease.back(clamp(a)))};
 if(t>T.z4&&t<T.why2+.1){const a=(t-T.z4)/.25;tag('HIGH',A.clone().add(V(0,.75,0)),'#ffd23f',a);tag('LOW',B.clone().add(V(0,.75,0)),'#6fe3ff',a);
  const[x0,y0]=D(A.clone().add(V(0,.38,0))),[x1,y1]=D(B.clone().add(V(0,.38,0)));c.save();c.strokeStyle='#fff';c.lineWidth=7;c.setLineDash([22,14]);c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.stroke();c.restore()}
 if(t>T.q&&t<E.q+3){const a=ease.back(clamp((t-T.q)/.2));text('MAGNETS',290,1330,84,'#ffb84d',a);text('CAMERA',800,1330,84,'#4fe0cf',a)}};
K.expose(t=>{
 const u=bu(t),p=A.clone().lerp(B,lerp(.02,1,u));const n=V(0,1,0).applyEuler(tr.rotation);ball.position.copy(p).addScaledVector(n,R+.01);ball.rotation.set(0,yaw,-(u*L)/R,'YZX');
 const o=orb(t);const az=lerp(0,-.02+.72,o),el=lerp(PH,.03,o),dist=lerp(26,26,o); // long lens keeps the illusion clean
 const tgt=V(0,lerp(.34,1.0,o),lerp(-.2,0,o));cam.position.set(tgt.x+Math.sin(az)*Math.cos(el)*dist,tgt.y+Math.sin(el)*dist,tgt.z+Math.cos(az)*Math.cos(el)*dist);
 const z=kf(t,[[0,17],[T.w,18.5],[T.w+.5,16.5],[E.q,16.5],[T.r+.2,18.5],[T.why2,18],[T.why2+1.6,18.2],[TL.dur,17.8]]);cam.fov=z*1.09;cam.up.set(0,1,0);cam.lookAt(tgt);cam.translateY(-.55);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 // foreground pair, fixed to the lens
 fg.position.copy(cam.position);fg.quaternion.copy(cam.quaternion);const d=16,hh=Math.tan(z*1.09/2*Math.PI/180)*d,s=hh*.30;
 const zt=talk(t,'z1','z2','z3','z4','z5'),nt=talk(t,'n1','n2','n3');[[Z,-1,zt],[N,1,nt]].forEach(([q2,k,tk])=>{q2.g.position.set(k*hh*.30,-hh*1.03+Math.abs(Math.sin(t*9))*tk*hh*.02,-d);q2.g.scale.setScalar(s*.62);q2.g.rotation.set(.0,0,0)});
 const wow=t>T.z4-.1&&t<T.why+1,arg=t>T.n1-.1&&t<T.w||t>T.z3-.1&&t<T.q||t>T.z5-.1;
 Z.set({t,seed:.6,talk:zt,look:arg?[.9,.1]:[.3,.8],turn:arg?.4:.12,nod:arg?0:-.15,mood:wow?2:t<T.n1?2:arg?(t>T.z5-.1?1:-1):0,open:wow||t<T.n1?1.3:1,arms:t<T.n1||wow?[2.4,2.4]:[.25,zt>.1?1.2:.25],mw:t>T.z5?1.6:1.1});
 N.set({t,seed:1.4,talk:nt,look:arg?[-.9,.1]:[-.3,.8],turn:arg?-.4:-.12,nod:arg?0:-.15,mood:arg?-1:1,open:arg?.8:1,arms:[nt>.1?1.2:.25,.25]});
 key.position.set(-5,11,7);
});
