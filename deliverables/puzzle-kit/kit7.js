// Helpers for the puzzle and game Shorts, on top of common.js
import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
export * from './common.js';
export const V=(...a)=>new THREE.Vector3(...a);
export function scene7(TL,o={}){ // captions come straight from the narration timing
  const k=Object.entries(TL.L),caps=k.map(([id,x],i)=>({t0:i?x.t0:0,t1:Math.min(k[i+1]?k[i+1][1].t0:TL.dur,x.t1+(id==='q'?.12:o.hold||.7)),s:x.s,...(o.cap?.[id]||{})}));
  window.SFX=[];window.MUSIC=[];
  const K=setup({dur:TL.dur,captions:caps,shadow:1024,...o});
  K.T=Object.fromEntries(k.map(([i,x])=>[i,x.t0]));K.E=Object.fromEntries(k.map(([i,x])=>[i,x.t1]));K.dur=TL.dur;
  K.talk=(t,...ids)=>{for(const i of ids){const x=TL.L[i];if(t>=x.t0&&t<x.t1)return x.e[Math.floor((t-x.t0)*30)]||0}return 0};
  K.project=p=>{const q=p.clone().project(K.cam);return[(q.x+1)*540,(1-q.y)*960]};
  return K}
export const sfx=(t,n,g=.5,p=0,a)=>window.SFX.push([t,n,g,p,a]);
export const music=(...a)=>window.MUSIC.push(a); // [style,t0,t1,gain]
export const seg=(t,a,b)=>clamp((t-a)/(b-a));
export function countdown(c,t,t0,n,x,y,text,r=105){const u=t-t0;if(u<0||u>=n)return;const f=u%1,k=n-Math.floor(u);c.save();c.lineCap='round';c.fillStyle='rgba(20,18,31,.72)';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.lineWidth=17;c.strokeStyle='rgba(255,255,255,.22)';c.beginPath();c.arc(x,y,r-14,0,7);c.stroke();c.strokeStyle='#ffd23f';c.beginPath();c.arc(x,y,r-14,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-u/n));c.stroke();c.restore();text(''+k,x,y+6,r*1.15,'#fff',lerp(1.35,1,ease.out(clamp(f/.25))))}
export const ticks=(t0,n)=>{for(let i=0;i<n;i++)sfx(t0+i,'tick',.4,0,i)};
export function person({color='#ff7a59',skin='#f2b48c',hair='#3a2418',style=0,pants='#38456b'}={}){
  const g=new THREE.Group(),b=new THREE.Group();g.add(b);const m=mat(color,{roughness:.55}),sk=mat(skin,{roughness:.5}),hm=mat(hair,{roughness:.6});
  const body=cyl(.34,.5,1.15,m,[0,.62,0],b);sph(.34,m,[0,1.19,0],b).scale.y=.6;cyl(.5,.5,.12,mat(pants),[0,.06,0],b);
  const head=new THREE.Group();head.position.set(0,1.95,0);b.add(head);const h=sph(.56,sk,null,head);h.scale.set(1,1.02,.95);for(const k of[-1,1])sph(.12,sk,[k*.55,-.04,0],head);
  if(style===0){const x=mesh(new THREE.SphereGeometry(.6,48,32,0,7,0,1.25),hm,[0,.05,-.06],head);x.rotation.x=-.32}
  if(style===1){const x=mesh(new THREE.SphereGeometry(.61,48,32,0,7,0,1.3),hm,[0,.04,-.07],head);x.rotation.x=-.4;sph(.27,hm,[0,.7,-.12],head);for(const k of[-1,1])cap(.13,.45,hm,[k*.5,-.2,-.18],head)}
  if(style===2){for(let i=0;i<16;i++){const a=i*2.4,r=.1+.028*i;sph(.2,hm,[Math.cos(a)*r,.5-.3*r*r*1.6,Math.sin(a)*r-.1],head)}}
  if(style===3){const x=mesh(new THREE.SphereGeometry(.61,48,32,0,7,0,1.12),hm,[0,.08,-.05],head);x.rotation.x=-.3;const v=cyl(.36,.36,.05,hm,[0,.42,.42],head);v.scale.z=.8;v.rotation.x=.12}
  const f=face(head,{z:.47,y:.06,s:1.12,gap:.185});const brow=[-1,1].map(k=>{const x=cap(.03,.16,hm,[k*.21,.33,.53],head);x.rotation.z=Math.PI/2;x.castShadow=false;return x});
  const arm=[-1,1].map(k=>{const p=new THREE.Group();p.position.set(k*.4,1.12,0);b.add(p);cap(.115,.5,m,[0,-.32,0],p);sph(.145,sk,[0,-.68,0],p);return p});
  return{g,b,head,f,arm,set({t=0,talk=0,look=[0,0],mood=0,open=1,arms=[.25,.25],fwd=[0,0],nod=0,turn=0,seed=0,mw=1.1,mh}={}){
    f.set({open:open*blink(t,seed),look,mw:mw+talk*.5,mh:mh??(.35+talk*2.1)});brow.forEach((x,i)=>{const k=i?1:-1;x.position.y=.33+(mood>1?.09:0)+talk*.03;x.rotation.z=Math.PI/2+(mood<0?k*.45:mood===1?-k*.15:0)});
    arm.forEach((p,i)=>{const k=i?1:-1;p.rotation.z=k*arms[i];p.rotation.x=-fwd[i]});b.scale.y=1+Math.sin(t*3+seed)*.012;head.rotation.set(nod+talk*.06*Math.sin(t*17),turn,Math.sin(t*2+seed)*.03)}}}
export function confetti(scene,n=130,colors=['#ffd23f','#ff6b5a','#5ff0a0','#6ab8ff','#fff']){const m=new THREE.InstancedMesh(new THREE.BoxGeometry(.1,.15,.02),mat('#fff'),n);m.frustumCulled=false;scene.add(m);const R=rng(33),f=[...Array(n)].map((_,i)=>{m.setColorAt(i,new THREE.Color(colors[i%5]));return[R()-.5,R(),R()-.5]});const M=new THREE.Matrix4(),q=new THREE.Quaternion();
  return(k,o,s=1)=>{for(let i=0;i<n;i++){const a=f[i],on=k>0&&k<3?1:0;q.setFromEuler(new THREE.Euler(k*7*a[0]+i,k*9*a[2],k*5));M.compose(V(o[0]+a[0]*5*s*(1-Math.exp(-3*k)),o[1]+(6*a[1]+1)*k*s-4*k*k*s,o[2]+a[2]*3*s*(1-Math.exp(-3*k))),q,V(on,on,on).multiplyScalar(s));m.setMatrixAt(i,M)}m.instanceMatrix.needsUpdate=true}}
export class Poly extends THREE.Curve{ // rounded polyline, arc-length parameterised
  constructor(p,r=.22){super();const P=p.map(q=>V(...q)),o=[P[0]];for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i],c=P[i+1],rr=Math.min(r,a.distanceTo(b)/2,c.distanceTo(b)/2),s=b.clone().add(a.clone().sub(b).setLength(rr)),e=b.clone().add(c.clone().sub(b).setLength(rr));for(let k=0;k<=8;k++){const u=k/8;o.push(s.clone().multiplyScalar((1-u)**2).addScaledVector(b,2*u*(1-u)).addScaledVector(e,u*u))}}o.push(P[P.length-1]);this.p=o.filter((q,i)=>!i||q.distanceTo(o[i-1])>1e-5);this.d=[0];for(let i=1;i<this.p.length;i++)this.d.push(this.d[i-1]+this.p[i].distanceTo(this.p[i-1]));this.len=this.d[this.d.length-1]}
  getPoint(u,t=new THREE.Vector3()){const s=u*this.len;let i=1;while(i<this.d.length-1&&this.d[i]<s)i++;return t.lerpVectors(this.p[i-1],this.p[i],clamp((s-this.d[i-1])/(this.d[i]-this.d[i-1])))}}
export const stud=col=>mat('#fff',{roughness:.55,map:tex(256,256,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);c.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<4;i++)c.fillRect(i*64,i%2?0:128,64,128)})});
export const runner=(scene,col,hat,crest)=>{const A=new THREE.Group();scene.add(A);const body=new THREE.Group();A.add(body);const tm=mat(col,{roughness:.5}),pm=mat('#2d3268',{roughness:.6}),hm=mat('#ffd7a8',{roughness:.5});box(.62,.62,.36,.08,tm,[0,.88,0],body);const hd=new THREE.Group();hd.position.set(0,1.5,0);body.add(hd);box(.56,.54,.52,.13,hm,null,hd);box(.6,.2,.56,.08,mat(hat),[0,.24,0],hd);box(.1,.28,.62,.04,mat(crest),[0,.38,-.02],hd);const fc=face(hd,{z:.27,y:0,s:.75,gap:.17});
 const lim=(x,y,w,h,m)=>{const g=new THREE.Group();g.position.set(x,y,0);body.add(g);box(w,h,w,.06,m,[0,-h/2+.05,0],g);return g};const r={A,body,hd,fc,la:lim(-.42,1.12,.2,.6,hm),ra:lim(.42,1.12,.2,.6,hm),ll:lim(-.17,.58,.25,.6,pm),rl:lim(.17,.58,.25,.6,pm)};
 // pose: run/walk phase, air, arms up
 r.pose=({t,run=0,air=0,arms=0,seed=0,look=[0,.1],open=1,mw=1,mh=.4,nod=0,turn=0})=>{const sw=Math.sin(t*(run>1?17:10))*Math.min(run,1)*(run>1?1:.6);r.ll.rotation.x=air?-.7:sw;r.rl.rotation.x=air?.6:-sw;r.la.rotation.set(air?-2.5:-sw,0,-.06-arms*2.4);r.ra.rotation.set(air?-2.5:sw,0,.06+arms*2.4);r.hd.rotation.set(nod,turn,0);r.fc.set({open:open*blink(t,seed),look,mw,mh})};return r};
