import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/trick.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#0f3f4a');const key=sun([-4,8,9],2.0,'#fff0d8',7);scene.add(new THREE.HemisphereLight('#c8fff4','#1d4a55',.6));
mesh(new THREE.PlaneGeometry(18,18),mat('#177a80',{roughness:.9}),[0,2,-3],scene);const fl=mesh(new THREE.PlaneGeometry(18,14),mat('#0e4a55',{roughness:.6}),[0,-3.2,0],scene);fl.rotation.x=-Math.PI/2;
for(let i=0;i<7;i++){const r=mesh(new THREE.TorusGeometry(1.6+i*.95,.05,8,80),mat('#1f8f92'),[0,1.4,-2.95],scene);r.castShadow=false}
// board
const BZ=-.9;box(4.75,4.15,.25,.18,mat('#ff8a3d',{roughness:.4}),[0,1.2,BZ-.12],scene);box(4.4,3.8,.12,.1,mat('#fff8e6',{roughness:.7}),[0,1.2,BZ+.02],scene);
const U=.28,Z=BZ+.16,ink=mat('#22304a',{roughness:.45}),Y1=2.25,Y2=.55;
const line=(n,y,out)=>{const g=new THREE.Group();g.position.set(0,y,Z);scene.add(g);const L=n*U;const b=cyl(.06,.06,L,ink,null,g);b.rotation.z=Math.PI/2;const fins=[];for(const e of[-1,1])for(const k of[-1,1]){const p=new THREE.Group();p.position.set(e*L/2,0,0);g.add(p);const f=cyl(.055,.055,.62,mat(out?'#ff4f5e':'#2f7de0',{roughness:.45}),[0,.31,0],p);p.rotation.z=out?-e*(k>0?.75:Math.PI-.75):e*(k>0?.75:Math.PI-.75);fins.push({p,a:p.rotation.z,k,e})}return{g,L,fins,y}};
const A1=line(11,Y1,1),A2=line(10,Y2,0),C1=line(10,Y1,0),C2=line(10,Y2,1);
// ruler
const RU=new THREE.Group();scene.add(RU);box(12.4*U,.4,.05,.02,mat('#ffd23f',{roughness:.4}),[6*U,0,0],RU);const rf=mesh(new THREE.PlaneGeometry(12.4*U,.4),new THREE.MeshBasicMaterial({transparent:true,map:tex(1488,172,(c,w,h)=>{c.fillStyle='#14121f';c.strokeStyle='#14121f';c.font='72px Lilita';c.textAlign='center';for(let i=0;i<=12;i++){const x=(i+.2)*120;c.lineWidth=8;c.beginPath();c.moveTo(x,0);c.lineTo(x,58);c.stroke();if(i)c.fillText(i,x,138);if(i<12){c.lineWidth=5;c.beginPath();c.moveTo(x+60,0);c.lineTo(x+60,34);c.stroke()}}})}),[6*U,0,.031],RU);rf.castShadow=false;
const X=person({color:'#ff5a4a',skin:'#c68a5e',hair:'#1d1420',style:3}),B=person({color:'#7a5cff',skin:'#f4c8a4',hair:'#b5482a',style:1});for(const[p,x]of[[X,-1.12],[B,1.12]]){scene.add(p.g);p.g.position.set(x,-3.05,2.0);p.g.scale.setScalar(1.02)}
// Bea's glasses
for(const k of[-1,1]){const r=mesh(new THREE.TorusGeometry(.185,.022,10,32),mat('#22304a'),[k*.2,.07,.6],B.head);r.castShadow=false}cyl(.018,.018,.06,mat('#22304a'),[0,.09,.61],B.head).rotation.z=Math.PI/2;
box(5.2,.95,.8,.12,mat('#ff8a3d',{roughness:.4}),[0,-3.0,2.95],scene);
[['MAX',-1.12,'#ff8f80'],['BEA',1.12,'#c0b0ff']].forEach(([s,x,c])=>{const m=mesh(new THREE.PlaneGeometry(1.3,.48),new THREE.MeshBasicMaterial({transparent:true,map:tex(520,192,(g,w,h)=>{g.fillStyle='#0f2f3a';g.beginPath();g.roundRect(4,4,w-8,h-8,50);g.fill();g.fillStyle=c;g.font='130px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+8)})}),[x,-2.95,3.37],scene);m.castShadow=false});
const fallT=T.r+.15,m1=T.r+.95,m2=T.r+2.0,nd=T.n-.45,dv=E.n+.1,n1=dv+.45,n2=T.e+.75,L=m=>m;
music('think',0,E.q,.9);music('tense',E.q,T.r,.95);music('funk',T.r,T.x,.8);music('calm',T.x+.2,T.n-.4,.8);music('funk',T.n-.4,TL.dur,.85);
sfx(.12,'thud',.7,-.1);sfx(.3,'thud',.7,.1);ticks(E.q+.15,3);for(let i=0;i<4;i++)sfx(fallT+.45+i*.06,'click',.4,(i-1.5)*.3);sfx(m1-.35,'whoosh',.4);sfx(m1,'ding',.45);sfx(m2-.3,'whoosh',.35);sfx(m2,'ding',.4);sfx(T.x-.3,'droop',.45);sfx(T.z+.25,'squeak',.25);sfx(nd+.4,'thud',.6);sfx(nd+.5,'thud',.6);sfx(dv,'whoosh',.6,.3);sfx(n1,'ding',.45);sfx(n2,'ding',.45);sfx(E.e+.35,'boing',.35,-.3);sfx(E.e+.6,'crowd',.35);
window.hud=(c,t,text)=>{const P=(x,y)=>K.project(V(x,y,Z));
 countdown(c,t,E.q+.15,3,540,P(0,(Y1+Y2)/2)[1],text,92);
 const pill=(s,x,y,bg,a)=>{if(a<=0)return;c.save();c.translate(x,y);c.scale(a,a);c.font='58px Lilita';const w=c.measureText(s).width+64;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-54,w+16,108,36);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-46,w,92,30);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 const a=ease.back(clamp((t-T.q)/.25))*(t<T.r?1:1-clamp((t-T.r)/.2));if(t>T.q){pill('MAX: LONGER',285,1650,'#e8483a',a);pill('BEA: EQUAL',795,1650,'#6d50f0',a)}
 const num=(s,y,t0,t1,col)=>{const k=ease.back(clamp((t-t0)/.2));if(t>t0&&t<t1){const q=P(0,y+.37);text(s,q[0],q[1],110,col,k)}};num('11',Y1,m1,T.x-.15,'#ff6a5a');num('10',Y2,m2,T.x-.15,'#4f9dff');num('10',Y1,n1,99,'#4f9dff');num('10',Y2,n2,99,'#4f9dff')};
const drop=(t,t0)=>{const u=(t-t0)/.3;return u<0?6:u<1?6*(1-u*u):Math.max(0,Math.sin((u-1)*7)*.12*Math.exp(-(u-1)*3))};
K.expose(t=>{
 const old=t<nd+.2;for(const[l,i]of[[A1,0],[A2,1]]){const y0=drop(t,-.18+i*.18);l.g.visible=old;l.g.position.y=l.y+(t<nd-.1?y0:0);l.g.position.x=t>nd-.25?-Math.pow(Math.max(0,(t-nd+.25))/.4,2)*7:0;l.fins.forEach((f,j)=>{const u=t-fallT-j*.05;if(u<0){f.p.visible=true;f.p.position.y=0;f.p.rotation.z=f.a}else{f.p.position.y=-7*u*u;f.p.rotation.z=f.a+u*4*f.e;f.p.visible=u<1}})}
 [C1,C2].forEach((l,i)=>{l.g.visible=t>nd;l.g.position.y=l.y+drop(t,nd+.1+i*.1)});
 // ruler: zero always sits on the left end of the line being measured
 const at=(l)=>[-l.L/2,l.y-.27,Z+.1],off=[4,Y1-.3,1.2];let p;if(t<nd-.3)p=kf(t,[[m1-.4,off],[m1-.05,at(A1)],[m2-.35,at(A1)],[m2-.05,at(A2)]]);else p=kf(t,[[nd-.3,at(A2)],[nd,[4.5,Y2-.3,1]],[dv,[4,-.5,1.5]],[n1-.05,at(C1)],[T.e+.4,at(C1)],[n2-.05,at(C2)]]);RU.position.set(...p);RU.visible=t>m1-.45;RU.rotation.z=t>dv&&t<n1?.5*Math.sin(seg(t,dv,n1)*Math.PI):0;
 const xt=talk(t,'a','d','r','y','n'),bt=talk(t,'b','c','x','z','e'),shock=t>m1+.1&&t<T.y,up=[.1,.8];
 const face2=t>T.b&&t<T.c||t>T.d-.1&&t<T.q||t>T.x&&t<nd;const bow=ease.io(seg(t,E.e+.3,E.e+.6))*(1-ease.io(seg(t,E.e+1.15,E.e+1.5)));
 X.set({t,talk:xt,look:face2?[.9,.1]:up,mood:1,turn:face2?.5:.15,nod:face2?0:-.12,seed:.6,arms:[t<E.a||t>T.n&&t<E.n?2.4:.25,xt>.1&&t>T.d?1.2:t>T.y&&t<T.z?1.4:.25]});X.b.rotation.x=bow*.75;
 const dive=Math.sin(seg(t,dv-.1,n1+.1)*Math.PI);B.set({t,talk:bt,look:face2?[-.9,.1]:shock?[-.1,.9]:up,mood:shock?2:t>T.z-.2&&t<nd?-1:t<T.r?1:0,open:shock?1.35:t>T.b&&t<E.b?.75:1,turn:face2?-.5:-.15,nod:t>T.z&&t<E.z?.2:face2?0:-.12,seed:1.4,arms:[.25+dive*2.2,t>T.c&&t<E.c?1.8+.2*Math.sin(t*7):.25+dive*2.3],mh:shock&&bt<.05?.22:undefined});B.g.position.set(1.12-dive*.3,-3.05+dive*.75,2.0-dive*.4);B.b.rotation.z=dive*.35;
 X.g.position.y=-3.05+Math.abs(Math.sin(t*9))*xt*.1;
 const p2=kf(t,[[0,[0,.5,11.2]],[.5,[0,.35,11.8]],[T.c,[0,.35,11.6]],[T.q-.1,[0,.35,11.4]],[T.q+.5,[0,.75,10.2]],[E.q+3.1,[0,.8,9.9]],[T.r+.2,[0,.8,10]],[T.x-.2,[0,.75,10.2]],[T.x+.2,[0,.1,10.6]],[nd-.3,[0,.05,10.4]],[nd+.2,[0,.35,11.5]],[TL.dur,[0,.35,11.2]]]);
 const[sx,sy]=t<.6||t>nd+.35&&t<nd+.7?shake(t,.07*(t<.6?1-t/.6:1-(t-nd-.35)/.35),60):[0,0];cam.position.set(p2[0]+sx,p2[1]+.1+sy,p2[2]);cam.lookAt(p2[0],p2[1],0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
