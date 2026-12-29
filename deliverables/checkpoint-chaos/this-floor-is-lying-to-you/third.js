import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,tex,confetti,stud,runner} from './kit7.js';
import TL from '../tl/third.json';
const K=scene7(TL,{env:.35,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1689c9');g.addColorStop(.55,'#66cdf0');g.addColorStop(1,'#d8f7ff');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#8fdcf5',20,48);
sun([-6,12,14],2.2,'#fff3dc',14);scene.add(new THREE.HemisphereLight('#e6f7ff','#4a9ac0',.7));
const D=1.3,Z=i=>i*D,N=15,FZ=Z(16)+.5;const SC=.68;
// numbered tiles
const TI=[];for(let i=1;i<=N;i++){const g=new THREE.Group();g.position.z=Z(i);scene.add(g);const m=stud(i%2?'#ffb52e':'#ff8f3a');const b=box(2.0,.42,1.14,.07,m,[0,-.21,0],g);
 const nm=new THREE.MeshBasicMaterial({transparent:true,map:tex(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.font='190px Lilita';c.textAlign='center';c.textBaseline='middle';c.lineWidth=26;c.lineJoin='round';c.strokeStyle='#3a1a08';c.strokeText(i,w/2,h/2+8);c.fillStyle='#fff';c.fillText(i,w/2,h/2+8)}),toneMapped:false});const p=mesh(new THREE.PlaneGeometry(.92,.92),nm,[0,.012,0],g);p.rotation.x=-Math.PI/2;p.castShadow=false;
 const gm=new THREE.MeshBasicMaterial({transparent:true,opacity:0,color:'#fff',toneMapped:false,depthWrite:false});const q=mesh(new THREE.PlaneGeometry(1.94,1.08),gm,[0,.007,0],g);q.rotation.x=-Math.PI/2;q.castShadow=false;TI.push({g,gm,i})}
for(const x of[-.55,.55])for(const z of[-.35,.95])box(1.08,.6,1.28,.07,stud('#4fd08a'),[x*1.0,-.3,z-.95],scene);
for(const x of[-1.1,0,1.1])for(const k of[0,1])box(1.08,.6,1.28,.07,stud('#5ff0a0'),[x,-.3,FZ+k*1.3],scene);
{const a=mat('#fff');for(const s of[-1,1])cyl(.08,.08,2.4,a,[s*1.5,1.2,FZ+1.6],scene);}
{const R=rng(9);for(let i=0;i<34;i++){const s=sph(1.2+R()*1.6,mat('#fff',{roughness:1}),[(R()-.5)*30,-7-R()*3,-12+R()*42],scene);s.castShadow=false}for(let i=0;i<16;i++)box(1.2+R()*1.4,1+R()*2,1.2,.1,stud(['#ff6f91','#8f7bff','#38d0c0','#ffd23f'][i%4]),[(i%2?-1:1)*(3.6+R()*4),-3+R()*3.5,-8+R()*30],scene)}
const R=runner(scene,'#ff4f5e','#b81f3a','#ffd23f'),B=runner(scene,'#3d8bff','#1f3f9e','#7dffcf');R.A.scale.setScalar(SC);B.A.scale.setScalar(SC);const conf=confetti(scene);
const zOf=i=>i===0?-.7:i===16?FZ+.5:Z(i);
// hops: [landing time, place]; Red falls exactly twice before the ending, on 3 and on 6
const H1=[[-1,1],[.55,2],[1.15,3]],f1=1.4,re1=2.6;
const H2=[[re1,0],[T.c-.25,1],[T.c+.15,2],[T.c+.75,4],[T.d+.55,5],[E.d-.55,6]],f2=E.d-.3,re2=f2+1.7;
const seqg=[1,2,4,5,7,8,10,11,13,14,15],g0=T.g-.1,gs=.37;const H3=[[re2,0],...seqg.map((p,i)=>[g0+gs*(i+1),p])],arr=g0+gs*11,f3=E.e+.12;
const b0=T.q-1.0;const seqb=[7,8,10,11,13,14,16],s0=T.s-.45,ss=.56;const HB=[[b0-.6,0],[b0,1],[b0+.3,2],[b0+.7,4],[b0+1.05,5],...seqb.map((p,i)=>[s0+ss*(i+1),p])],fin=s0+ss*7;
const drops=[[3,f1],[6,f2],[15,f3]];
const at=(H,t)=>{let k=0;while(k<H.length-1&&t>=H[k+1][0])k++;const a=H[k],n=H[k+1];if(!n)return{z:zOf(a[1]),y:0,on:a[1],since:t-a[0]};const far=Math.abs(n[1]-a[1])>1&&n[1]!==16||n[1]===16;const du=Math.min(far?.42:.28,(n[0]-a[0])*.85),u=(t-(n[0]-du))/du;if(u<=0)return{z:zOf(a[1]),y:0,on:a[1],since:t-a[0]};return{z:lerp(zOf(a[1]),zOf(n[1]),u),y:(far?.95:.28)*4*u*(1-u),air:1,far}};
const redAt=t=>{const[H,f]=t<re1?[H1,f1]:t<re2?[H2,f2]:[H3,f3];if(t>=f){const u=t-f;return{...at(H,f),y:-6.5*u*u,fall:u,air:1}}return at(H,t)};
music('run',0,b0,.85);music('tense',b0,T.r-.1,.9);music('run',T.r,fin,.9);music('win',fin,T.g-.3,.75);music('funk',T.g-.3,f3,.85);music('chill',f3+.3,TL.dur,.85);
for(const H of[H1,H2,H3,HB])H.forEach(([t,p],i)=>{if(i&&t>0){sfx(t,'step',.42);if(p-H[i-1][1]===2)sfx(t-.4,'jump',.36)}});
drops.forEach(([i,t],k)=>{sfx(t-.02,'buzz',.32);sfx(t+.08,'fall',.6)});sfx(re1,'respawn',.4);sfx(re2,'respawn',.35);
const bt=[T.b+.15,T.b+1.05,T.b+1.9].map(x=>Math.min(x,E.b));sfx(bt[0],'ding',.35);sfx(bt[1],'ding',.35);sfx(bt[2],'buzz',.35);ticks(E.q+.15,3);sfx(T.r+.02,'reveal',.45);sfx(T.r+.25,'pop',.35);sfx(T.r+.6,'pop',.35);sfx(fin,'crowd',.4);sfx(arr,'crowd',.35);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,300,text,112);const a=(t0,t1=99)=>t<t0||t>t1?0:ease.back(clamp((t-t0)/.2));const p=(i,y=.1)=>K.project(V(0,y,Z(i)));
 const pill=(s,x,y,bg,fg,z=60)=>{c.save();c.translate(x,y);c.font=z+'px Lilita';const w=c.measureText(s).width+70;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-56,w+16,112,38);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-48,w,96,32);c.fill();c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 bt.forEach((b,k)=>{if(t>b&&t<T.c-.3){const q=p(k+1);text(k<2?'SAFE':'DROPS',q[0]+(k<2?250:270),q[1]+10,70,k<2?'#7dffb0':'#ff6a6a',a(b))}});
 if(t>f1&&t<f1+1)text('OOPS',800,900,110,'#ff5a5a',a(f1));if(t>f2&&t<f2+.9)text('AGAIN',790,900,110,'#ff5a5a',a(f2));
 if(t>T.q&&t<T.r)for(let i=7;i<=12;i++){const q=p(i);text('?',q[0]+230+(i-7)*14,q[1]+6,60+(i-7)*8,'#ffd23f',a(T.q+.3+(i-7)*.07))}
 if(t>T.r&&t<T.s-.3)[9,12].forEach((i,k)=>{const q=p(i);text('TRAP',q[0]+260+k*25,q[1]+8,72+k*12,'#ff5a5a',a(T.r+.2+k*.4))});
 if(t>T.s-.4&&t<fin){const b=at(HB,t);const q=K.project(V(0,2.2,b.z));if(b.air)text(b.far?'JUMP':'STEP',820,q[1]+60,84,b.far?'#ffd23f':'#fff')}
 if(t>g0+gs&&t<arr-.05){const k=Math.min(10,Math.floor((t-g0)/gs)-1);const s=seqg[k];const w=s%3===1?'one':'two';text(w+'…',820,960,92,'#ffb3ba')}
 if(t>fin&&t<T.g-.35)pill('BLUE: 0 FALLS',540,1640,'#3d8bff','#fff');if(t>f3+.5)pill('RED: 3 FALLS',540,1640,'#ff4f5e','#fff')};
K.expose(t=>{const r=redAt(t),b=at(HB,t),bv=t>b0-.6;
 const pose=(o,s,isR)=>{o.A.position.set(s.x||0,s.y,s.z);o.A.rotation.set(0,0,0);if(s.fall!==undefined){o.A.rotation.x=-.5*Math.min(1,s.fall*2)}
  const cel=isR?(t>arr+.1&&t<f3+.4):(t>fin+.05&&t<fin+2.2);o.pose({t,run:0,air:s.air&&s.fall===undefined?1:0,arms:s.fall!==undefined?.7:cel?1+.12*Math.sin(t*16):0,seed:isR?.3:1.7,look:isR?[0,s.fall!==undefined?.9:-.3]:t<T.s-.5?[Math.sin(t*2)*.5,-.6]:[0,-.1],open:s.fall!==undefined?1.5:1,mh:s.fall!==undefined?1.4:cel?1.1:undefined,mw:cel?1.2:undefined,nod:!isR&&t>T.q&&t<T.r?.12*Math.sin(t*6):0,turn:0});
  if(cel&&!s.air)o.A.position.y+=Math.abs(Math.sin(t*9))*.22};
 pose(R,r,1);R.A.visible=!(r.fall>1.15)&&(t<re2||t>T.g-.7);pose(B,b,0);B.A.visible=bv;if(t>fin+.3){const k=ease.io(seg(t,fin+2.3,fin+2.7));B.A.position.x=lerp(0,1.05,k);if(t>T.g)B.A.rotation.y=lerp(0,-2.6,ease.io(seg(t,T.g-.6,T.g-.2)))}
 TI.forEach(o=>{let y=0,rx=0;for(const[i,f]of drops)if(i===o.i&&t>f-.1){const u=t-f;const back=i===15?99:1.45;if(u<0)y=-.04;else if(u<back){y=-7*u*u;rx=u*1.2}else y=lerp(-3,0,ease.out(seg(u,back,back+.35)))}o.g.position.y=y;o.g.rotation.x=rx;
  let op=0,col='#ff2f3f';if(t>T.b&&t<T.c-.3&&o.i<=3&&t>bt[o.i-1]){op=.55;col=o.i===3?'#ff2f3f':'#2ee27a'}if(t>T.q&&t<T.s+99&&(o.i===3||o.i===6)&&t>T.q)op=.6;if(t>T.r+.1&&o.i%3===0&&o.i<=12)op=.45+.25*Math.sin(t*10)*(t<T.s?1:0);if(t>T.i&&o.i%3===0)op=.6;if(o.i===15&&t>T.s-.4)op=.6;if(o.i===3&&t>.5&&t<f1+.2)op=.35+.3*Math.sin(t*18);if(o.i===6&&t>f2-.25&&t<f2+.5)op=.6;o.gm.opacity=Math.max(0,op);o.gm.color.set(col)});
 conf(t,[0,0]);
 // camera faces the runners; k = how high and far
 const v=kf(t,[[0,[Z(2)+.3,3.7,5.6]],[f1,[Z(2)+.5,3.5,5.4]],[f1+.8,[Z(2)+.4,3.2,5.4]],[re1+.3,[Z(1.6),4.0,6.2]],[T.c-.2,[Z(1.8),4.0,6.2]],[T.c+.8,[Z(3.6),3.8,6.2]],[T.d+.6,[Z(4.6),3.8,6.0]],[E.d-.4,[Z(5.2),3.6,5.8]],[f2+.5,[Z(5.2),3.6,5.8]],[b0-.1,[Z(3),4.2,7]],[T.q-.2,[Z(5.2),4.3,7]],[T.q+.6,[Z(9.1),7.0,9.0]],[T.s-.5,[Z(9.1),7.0,8.7]],[s0+ss,[Z(8),4.8,7.4]],[fin-.3,[Z(14.6),4.4,7.2]],[fin+.3,[FZ+.2,3.0,6.2]],[T.g-.4,[FZ+.2,2.9,5.9]],[T.g-.1,[Z(1.5),4.0,6.6]],[arr-.3,[Z(14),3.9,6.6]],[arr+.2,[Z(15),3.2,6.0]],[f3,[Z(15),3.1,5.6]],[f3+.8,[Z(15.2),3.6,6.2]],[TL.dur,[Z(15.4),3.7,6.4]]]);
 cam.position.set(.9,v[1]+1.0,v[0]+v[2]);cam.lookAt(0,1.15,v[0]);cam.fov=44;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
