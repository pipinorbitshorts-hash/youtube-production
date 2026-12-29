import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,person} from './kit7.js';
import TL from '../tl/gears.json';
const K=scene7(TL,{env:.36,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#2b2140');const key=sun([-5,8,11],2.1,'#fff0da',8);scene.add(new THREE.HemisphereLight('#ffeeda','#4a3a68',.6));
{const w=mesh(new THREE.PlaneGeometry(22,22),mat('#fff',{roughness:.9,map:tex(1024,1024,(c,W,H)=>{c.fillStyle='#6a4a8c';c.fillRect(0,0,W,H);for(let i=0;i<8;i++){c.fillStyle=i%2?'#70509a':'#664688';c.fillRect(i*128+3,0,122,H)}c.fillStyle='rgba(30,15,50,.5)';for(let y=0;y<16;y++)for(let x=0;x<16;x++){c.beginPath();c.arc(x*64+32,y*64+32,5,0,7);c.fill()}})}),[0,0,-.7],scene);w.castShadow=false}
box(12,.5,4,.08,mat('#c98a56',{roughness:.7}),[0,-4.35,.6],scene);
const brass=mat('#e9c46a',{metalness:.6,roughness:.3}),dark=mat('#2a2438',{roughness:.6});
const M=.1;function gear(N,col,z=0){const r=N*M/2,ro=r+M*.85,ri=r-M*1.0,s=new THREE.Shape();for(let i=0;i<N;i++){const a=i/N*2*Math.PI,p=Math.PI/N;for(const[k,R]of[[-.62,ri],[-.26,ro],[.26,ro],[.62,ri]]){const x=Math.cos(a+k*p)*R,y=Math.sin(a+k*p)*R;i===0&&k===-.62?s.moveTo(x,y):s.lineTo(x,y)}}s.closePath();const n=r>.6?5:4;for(let i=0;i<n;i++){const h=new THREE.Path(),a=(i+.5)/n*2*Math.PI;h.absarc(Math.cos(a)*r*.52,Math.sin(a)*r*.52,r*.2,0,Math.PI*2,true);s.holes.push(h)}
 const g=new THREE.Group();const e=new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.015,bevelThickness:.02,bevelSegments:2,curveSegments:24});mesh(e,mat(col,{roughness:.35,metalness:.15}),[0,0,-.1],g);const c=cyl(.12,.12,.34,brass,[0,0,.03],g);c.rotation.x=Math.PI/2;scene.add(g);return{g,N,r}}
const D=(d,a)=>[Math.cos(a*Math.PI/180)*d,Math.sin(a*Math.PI/180)*d];const add=(p,q)=>[p[0]+q[0],p[1]+q[1]];
const p1=[-1.72,-2.75],p2=add(p1,D(1.2,12)),p3=add(p2,D(1.4,42)),p4=add(p3,D(1.4,118)),p5=[-1.72,.35],p6=add(p5,D(1.25,52));
const Gs=[gear(14,'#ff5a5f'),gear(10,'#ffb02e'),gear(18,'#5fd068'),gear(10,'#45b8ff'),gear(12,'#a77bff'),gear(13,'#ff7fc4')],PS=[p1,p2,p3,p4,p5,p6];Gs.forEach((q,i)=>q.g.position.set(PS[i][0],PS[i][1],0));
const phase=(a,b,tA)=>{const f=Math.atan2(PS[b][1]-PS[a][1],PS[b][0]-PS[a][0]),A=Gs[a].N,B=Gs[b].N;return f+Math.PI-(Math.PI-A*(f-tA))/B};
// crank
const CK=new THREE.Group();CK.position.set(p1[0],p1[1],.2);scene.add(CK);box(.16,.95,.1,.04,brass,[0,-.36,.06],CK);const kn=cyl(.13,.13,.36,mat('#e8323f',{roughness:.35}),[0,-.76,.26],CK);kn.rotation.x=Math.PI/2;
// belt on two equal pulleys
const PR=.3;[3,4].forEach(i=>{const c=cyl(PR,PR,.12,dark,[0,0,.2],Gs[i].g);c.rotation.x=Math.PI/2;const d=cyl(PR+.05,PR+.05,.03,brass,[0,0,.13],Gs[i].g);d.rotation.x=Math.PI/2;const mk=box(.1,.05,.03,.01,mat('#fff'),[PR*.6,0,.27],Gs[i].g)});
const beltGeo=cross=>{const a=V(...p4,.21),b=V(...p5,.21),d=b.clone().sub(a),L=d.length(),u=d.clone().normalize(),n=V(-u.y,u.x,0),pts=[];const f=cross?Math.acos(2*PR/L):Math.PI/2;const arc=(c,s,e,k)=>{for(let i=0;i<=20;i++){const w=lerp(s,e,i/20);pts.push(c.clone().addScaledVector(u,Math.cos(w)*PR).addScaledVector(n,Math.sin(w)*PR).setZ(.21+(k||0)))}};if(!cross){arc(a,Math.PI/2,3*Math.PI/2);arc(b,-Math.PI/2,Math.PI/2)}else{arc(a,f,2*Math.PI-f,.02);arc(b,Math.PI-f,f-Math.PI,-.02);}
 const cv=new THREE.CurvePath();for(let i=0;i<pts.length;i++)cv.add(new THREE.LineCurve3(pts[i],pts[(i+1)%pts.length]));return{geo:new THREE.TubeGeometry(cv,240,.05,10,true),cv}};
const b0=beltGeo(false),b1=beltGeo(true),bm=mat('#f4f0ff',{roughness:.6});const belt=mesh(b0.geo,bm,null,scene),beltX=mesh(b1.geo,bm,null,scene);const dots=[...Array(10)].map(()=>{const s=sph(.062,mat('#e8323f'),null,scene);s.castShadow=false;return s});
// winch drum on the last gear, rope over a pulley, basket below, bucket above
const DR=.36;{const c=cyl(DR,DR,.26,mat('#8d5d33'),[0,0,.27],Gs[5].g);c.rotation.x=Math.PI/2;box(.5,.06,.03,.01,mat('#fff'),[0,0,.42],Gs[5].g)}
const PU=[1.8,p6[1]+DR-.17,.27],rope=mat('#f3e3c2',{roughness:.9});box(.12,.9,.12,.03,dark,[PU[0]-.05,PU[1]+.35,-.1],scene);const pu=cyl(.17,.17,.12,brass,PU,scene);pu.rotation.x=Math.PI/2;{const a=V(p6[0],p6[1]+DR,.27),b=V(PU[0],PU[1]+.17,.27),r=cyl(.025,.025,a.distanceTo(b),rope,a.clone().add(b).multiplyScalar(.5).toArray(),scene);r.rotation.z=Math.PI/2}
const BX=PU[0]+.17,rp=cyl(.025,.025,1,rope,null,scene);const BK=new THREE.Group();scene.add(BK);{const w=mat('#d9a05c',{roughness:.8});box(.72,.38,.5,.06,w,[0,-.55,0],BK);for(const y of[-.62,-.48])box(.74,.04,.52,.02,mat('#b97f3e'),[0,y,0],BK);const h=mesh(new THREE.TorusGeometry(.3,.03,8,24,Math.PI),w,[0,-.38,0],BK);sph(.15,mat('#e8323f',{roughness:.3}),[-.18,-.34,.05],BK);const s=box(.36,.12,.26,.03,mat('#f0cf8a'),[.12,-.32,.02],BK);box(.38,.04,.28,.01,mat('#6ccf4c'),[.12,-.3,.02],BK)}
const BU=new THREE.Group();BU.position.set(BX,PU[1]-.62,.27);scene.add(BU);{}
const Bu=new THREE.Group();scene.add(Bu);{const m=mat('#7fa6c8',{metalness:.4,roughness:.35});mesh(new THREE.CylinderGeometry(.33,.24,.5,28,1,true),mat('#7fa6c8',{metalness:.4,roughness:.35,side:THREE.DoubleSide}),[0,0,0],Bu);cyl(.24,.24,.03,m,[0,-.24,0],Bu);cyl(.31,.31,.02,mat('#2f9df0',{roughness:.1}),[0,.18,0],Bu)}box(.7,.07,.5,.02,dark,[BX-.02,PU[1]-.62,-.35],scene);
const SM=person({color:'#4bc0a8',skin:'#c98a62',hair:'#3a2418',style:2});scene.add(SM.g);SM.g.position.set(1.72,-4.1,.55);SM.g.scale.setScalar(.72);
const drops=[...Array(70)].map((_,i)=>{const s=sph(.06,mat('#4fb4ff',{roughness:.1}),null,scene);s.castShadow=false;return s});const RR=rng(6);const dr=drops.map(()=>[RR()-.5,RR(),RR()-.5]);
// crank angle: positive = turned to the right (clockwise). ratio crank to last gear
const RT=14/13*(12/10)*1.0*(10/10)*1,FULL=1.88/(DR*(14/10)*(12/13)); // rope paid out per crank radian
const c1=T.b-.15,c2=T.c-.15,r1=E.r-.05,ang=t=>t<c1?FULL*kf(t,[[0,.45],[1.7,1,'out']]):t<c2?kf(t,[[c1,0],[c1+.9,-.62,'in']]):t<T.r-.1?0:t<E.h+.3?FULL*ease.io(seg(t,r1-.3,r1+1.75)):t<E.e?FULL:FULL;
const spill=c1+.95,cr=E.e-.2;
music('funk',0,T.q,.8);music('tense',T.q,T.r,.95);music('win',T.r,T.f-.1,.85);music('think',T.f-.1,TL.dur,.8);
sfx(0,'ratchet',.4,-.1,1.4);sfx(1.65,'ding',.45,.3);sfx(c1,'ratchet',.35,-.1,.9);sfx(spill,'clunk',.6,.3);sfx(spill+.3,'splash',.7,.3);sfx(c2,'whoosh',.3);sfx(T.d+.4,'click',.4);sfx(T.d+.8,'click',.4);sfx(E.d-.5,'pop',.4);ticks(E.q+.15,5);sfx(T.r,'reveal',.4);sfx(r1-.2,'ratchet',.5,-.2,1.9);sfx(r1+1.75,'ding',.5,.3);sfx(r1+1.85,'crowd',.35,.3);[0,1,2,3].forEach(i=>sfx(T.f+.75+i*.42,'pop',.4,0,i));sfx(T.g+.9,'whoosh',.4);sfx(E.g-.4,'pop',.4,0,4);sfx(E.h-.4,'pop',.45,0,6);sfx(cr,'snap',.5);sfx(cr+.05,'boing',.4);
const dirCol={R:'#5ff0a0',L:'#ffd23f'};
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,5,540,290,text,120);
 const P=(i,z=.35)=>K.project(V(PS[i][0],PS[i][1],z));const px=i=>{const a=P(i),b=K.project(V(PS[i][0]+Gs[i].r,PS[i][1],.35));return b[0]-a[0]};
 const arr=(i,dir,k,col,rad)=>{if(k<=0)return;const[x,y]=P(i),r=(rad||Math.max(62,px(i)*.8)),s=dir==='R'?1:-1;const a0=s>0?-2.6:-.54,a1=a0+s*2.6*k;c.save();c.lineCap='round';c.lineJoin='round';for(const[cc,w]of[['#14121f',34],[col||dirCol[dir],20]]){c.strokeStyle=cc;c.fillStyle=cc;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a0,a1,s<0);c.stroke();const hx=x+Math.cos(a1)*r,hy=y+Math.sin(a1)*r,ta=a1+s*Math.PI/2,q=w>30?52:40;c.beginPath();c.moveTo(hx+Math.cos(ta)*q,hy+Math.sin(ta)*q);c.lineTo(hx+Math.cos(ta+2.35)*q,hy+Math.sin(ta+2.35)*q);c.lineTo(hx+Math.cos(ta-2.35)*q,hy+Math.sin(ta-2.35)*q);c.closePath();c.fill()}c.restore()};
 const e=u=>ease.out(clamp(u/.35));
 if(t>T.c+.2&&t<T.r)arr(5,'R',e(t-T.c-.2),'#fff');
 if(t>T.q+.1&&t<T.r){const[x,y]=P(0);text('LEFT?',190,y+345,92,'#ffd23f',ease.back(clamp((t-T.q-.1)/.2)));text('RIGHT?',500,y+345,92,'#5ff0a0',ease.back(clamp((t-T.q-.35)/.2)))}
 if(t>T.r&&t<T.f)arr(0,'R',e(t-T.r),null,150);
 if(t>T.f)['R','L','R','L','L','R'].forEach((d,i)=>{const t0=i<4?T.f+.75+i*.42:i===4?E.g-.4:E.h-.4;const x=t>cr&&i>3;if(!x)arr(i,d,e(t-t0))});
 if(t>T.g&&t<T.h){const[x,y]=K.project(V((p4[0]+p5[0])/2,(p4[1]+p5[1])/2+.75,.3));text('SAME WAY',x,y,58,'#fff',ease.back(clamp((t-T.g-.5)/.2)))}
 if(t>T.d+.3&&t<T.q-.1){const f=(a,b,k)=>{const x=lerp(PS[a][0],PS[b][0],Gs[a].r/(Gs[a].r+Gs[b].r)),y=lerp(PS[a][1],PS[b][1],Gs[a].r/(Gs[a].r+Gs[b].r)),q=K.project(V(x,y,.3));c.save();c.strokeStyle='#ffd23f';c.lineWidth=10;c.beginPath();c.arc(q[0],q[1],46*k,0,7);c.stroke();c.restore()};f(0,1,e(t-T.d-.3));f(1,2,e(t-T.d-.5));f(2,3,e(t-T.d-.7));f(4,5,e(t-T.d-.9));const q=K.project(V((p4[0]+p5[0])/2,(p4[1]+p5[1])/2+.75,.3));text('BELT',q[0],q[1],64,'#fff',ease.back(clamp((t-E.d+.5)/.2)))}
 if(t>cr+.1){const q=K.project(V((p4[0]+p5[0])/2,(p4[1]+p5[1])/2,.3));text('CROSSED!',q[0],q[1]-135,70,'#ff7a6a',ease.back(clamp((t-cr-.1)/.2)));text('Left or right?',540,1720,92,'#ffd23f',ease.back(clamp((t-cr-.45)/.2)))}};
K.expose(t=>{
 const a=ang(t),X=t>cr;let th=[-a];th[1]=phase(0,1,th[0]);th[2]=phase(1,2,th[1]);th[3]=phase(2,3,th[2]);const d4=th[3];th[4]=d4;th[5]=phase(4,5,th[4]);Gs.forEach((q,i)=>q.g.rotation.z=th[i]);CK.rotation.z=-a;
 const hk=t<c2;Gs.forEach(q=>q.g.visible=!hk);CK.visible=!hk;belt.visible=!X&&!hk;beltX.visible=X;const B=X?b1:b0,L=B.cv.getLength();const off=(a*14/10*PR)/L;dots.forEach((s,i)=>{const p=B.cv.getPointAt((((i/10+off)%1)+1)%1);s.visible=!hk;s.position.set(p.x,p.y,p.z+.03)});
 // rope length follows the last gear exactly
 const out=a*(14/10)*(12/13)*DR,by=PU[1]-.95-out;BK.position.set(BX,by,.27);const h=PU[1]-.05-(by-.1);rp.scale.y=h;rp.position.set(BX,by-.1+h/2,.27);
 const inHook=t<c2;const sp=t>=c1&&t<c2?ease.back(seg(t,spill,spill+.3)):0;Bu.position.set(BX-.02,PU[1]-.28,-.25+.3*sp);Bu.rotation.set(sp*2.0,0,0);
 const wt=t-spill-.18;drops.forEach((s,i)=>{const q=dr[i],u=wt-q[1]*.35;s.visible=t<c2&&u>0&&u<1.1;if(!s.visible)return;const y0=PU[1]-.3,yy=y0-.5*u-9*u*u,hd=-2.35;s.position.set(BX-.05+q[0]*.35+(yy<hd?q[0]*3*(u-.4):0),yy<hd?hd+.6*Math.sin(Math.max(0,u-.45)*6)-3*(u-.45):yy,.75+q[2]*.3)});
 const wet=t>=spill+.6&&t<c2,win=(t<c1&&t>1.5)||(t>r1+1.6&&t<T.f+.4);SM.set({t,seed:.5,look:win?[0,.2]:wet?[0,-.2]:t<T.r||t<r1+1.6?[-.1,.9]:[-.6,.6],mood:wet?-1:win?2:1,open:wet?.6:1.05,mh:win?1.5:wet?.2:undefined,mw:win?1.6:1.1,arms:win?[2.3+.2*Math.sin(t*12),2.3-.2*Math.sin(t*12)]:t<1.6?[1.9,1.9]:[.3,.3],nod:wet?.25:win?0:-.2,turn:t>T.f?-.35:0});
 const v=kf(t,[[0,[1.25,-1.55,8.2]],[c1,[1.3,-1.75,7.9]],[c1+.25,[1.25,-1.2,8.8]],[c2,[1.25,-1.55,8.2]],[c2+.6,[0,-.6,14.0]],[T.q,[0,-.6,13.8]],[E.q+.2,[0,-.6,14]],[T.r,[0,-.6,13.7]],[T.f,[0,-.6,13.7]],[T.f+.6,[-.35,-.75,12.6]],[T.g,[-.35,-.7,12.4]],[T.g+.6,[-.4,.15,11.4]],[E.h,[-.4,.2,11.2]],[T.e+.2,[-.2,-.2,13]],[cr,[-.2,-.25,12.8]],[TL.dur,[0,-.6,13.6]]]);
 const[sx,sy]=t>spill&&t<spill+.3?shake(t,.05,60):[0,0];cam.position.set(v[0]+sx,v[1]+.4+sy,v[2]);cam.lookAt(v[0],v[1]+.25,0);cam.fov=36;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
