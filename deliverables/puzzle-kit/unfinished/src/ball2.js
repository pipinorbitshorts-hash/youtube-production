import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,confetti,stud,runner} from './kit7.js';
import TL from '../tl/ball2.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1b5e74');g.addColorStop(.6,'#3fa79b');g.addColorStop(1,'#bfe39a');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#5fb8a0',26,60);
const key=sun([-4,11,9],2.1,'#fff0d4',11);scene.add(new THREE.HemisphereLight('#e2fff4','#4a6a4a',.7));
// corridor: floor, one gap, a door at the end
const G0=1.2,G1=2.45,GC=(G0+G1)/2,DEEP=1.75,DX=8.6,BR=1.75,SMALL=.6;
const slab=(a,b)=>{const n=Math.max(1,Math.round((b-a)/1.6)),w=(b-a)/n;for(let i=0;i<n;i++){const x=a+w*(i+.5);box(w-.02,.5,2.8,.06,stud(i%2?'#f2b544':'#e8a030'),[x,-.25,0],scene);box(w-.02,2.6,2.7,.06,stud('#9a6a3c'),[x,-1.82,0],scene)}};slab(-13,G0);slab(G1,14);box(G1-G0+.4,.4,2.7,.05,stud('#4fc2ff'),[GC,-DEEP-.2,-.02],scene);
{const back=mesh(new THREE.PlaneGeometry(40,9),mat('#fff',{roughness:.95,map:tex(2000,450,(c,w,h)=>{c.fillStyle='#2f6f62';c.fillRect(0,0,w,h);const R=rng(5);for(let y=0;y<6;y++)for(let x=-1;x<20;x++){c.fillStyle=['#3a8070','#347565','#428a78'][Math.floor(R()*3)];c.beginPath();c.roundRect(x*105+(y%2)*52+4,y*75+4,97,67,12);c.fill()}})}),[0,1.6,-2.4],scene);back.castShadow=false;for(let i=0;i<7;i++){const x=-11+i*4;cyl(.05,.05,.5,mat('#5a3a22'),[x,3.0,-2.2],scene);const f=mesh(new THREE.ConeGeometry(.13,.4,10),new THREE.MeshBasicMaterial({color:'#ffb02e',toneMapped:false}),[x,3.42,-2.2],scene);f.castShadow=false}}
const DOOR=new THREE.Group();scene.add(DOOR);DOOR.position.set(DX,0,0);{for(const z of[-1.35,1.35])box(.5,3.4,.35,.08,mat('#6d4aa8'),[0,1.7,z],DOOR);box(.6,.45,3.1,.1,mat('#6d4aa8'),[0,3.55,0],DOOR)}
const planks=[...Array(5)].map((_,i)=>{const g=new THREE.Group();DOOR.add(g);box(.22,.64,2.4,.05,mat(i%2?'#b5722f':'#c98440',{roughness:.7}),null,g);g.position.set(0,.35+i*.66,0);return g});const lock=new THREE.Group();DOOR.add(lock);lock.position.set(-.3,1.5,.7);box(.2,.5,.55,.08,mat('#ffd23f',{metalness:.5,roughness:.3}),null,lock);{const a=mesh(new THREE.TorusGeometry(.18,.05,10,24,Math.PI),mat('#c9ced8',{metalness:.6,roughness:.3}),[0,.25,0],lock);a.rotation.y=Math.PI/2}
const glow=box(.1,3.2,2.3,.02,new THREE.MeshBasicMaterial({color:'#f2ffe0',toneMapped:false}),[1.4,1.65,0],DOOR);glow.castShadow=false;
const mkBall=(r,ev)=>{const g=new THREE.Group();scene.add(g);const m=mesh(new THREE.IcosahedronGeometry(r,3),mat('#fff',{roughness:.85,flatShading:true,map:tex(1024,512,(c,w,h)=>{c.fillStyle=ev?'#c9665a':'#8f98a8';c.fillRect(0,0,w,h);const R=rng(9);for(let i=0;i<90;i++){c.fillStyle=ev?['#d97a6a','#b85548'][i%2]:['#a4adbc','#7d8696'][i%2];c.beginPath();c.arc(R()*w,R()*h,14+R()*36,0,7);c.fill()}})}),null,g);const f=new THREE.Group();g.add(f);for(const k of[-1,1]){const e=sph(r*.2,mat('#fff'),[k*r*.32,r*.22,r*.86],f);e.scale.z=.5;sph(r*.1,mat('#17131d'),[k*r*.27,r*.2,r*.97],f);const b=box(r*.42,r*.1,r*.1,.02,mat('#2a2430'),[k*r*.32,r*.47,r*.9],f);b.rotation.z=k*.4}const mo=box(r*.7,r*.13,r*.1,.02,mat('#2a2430'),[0,-r*.25,r*.95],f);return{g,m,f}};
const BIG=mkBall(BR,0),SM=mkBall(SMALL,1);
const R=runner(scene,'#ff4f5e','#b81f3a','#ffd23f'),B=runner(scene,'#3d8bff','#1f3f9e','#7dffcf');const SC=.66;const conf=confetti(scene);
// how far a ball of radius r sinks while it crosses the gap
const sink=(x,r)=>{const h=(G1-G0)/2,d=Math.abs(x-GC);return d<h?r-Math.sqrt(r*r-(h-d)*(h-d)):0};
const a1=2.65,c0=T.c-.1,c1=E.c-.15,rs=T.r-.05,dropT=T.s+.45,over0=T.t+.1,over1=T.t+2.35,smash=T.g+.35,e0=T.e-.15,ej=T.e+1.15,sm=E.e+.15;
// Red and the big ball in each scene
const ballX=t=>t<T.b-.1?lerp(-5.85,1.6,seg(t,0,a1))+Math.max(0,t-a1)*2.2:t<c0?-6.6+1.6*seg(t,T.b-.1,c0)+0:t<T.q-.05?lerp(-6.6,DX-2.35,Math.pow(seg(t,c0,c1),1.05)):t<rs?-3.7:t<over0?lerp(-3.7,-1.35,ease.io(seg(t,rs,over0))*.85+.15*seg(t,rs,over0)):t<over1?lerp(-1.35,4.0,seg(t,over0,over1)):lerp(4.0,DX+4.2,Math.pow(seg(t,over1,smash+.7),1.3));
const jump=(x,a=G0-.5,b=G1+.5,h=1.0)=>x>a&&x<b?Math.sin((x-a)/(b-a)*Math.PI)*h:0;
music('run',0,T.b,.95);music('think',T.b,T.c,.8);music('run',T.c,T.q-.1,.9);music('tense',T.q-.1,T.r,.9);music('run',T.r,T.s,.95);music('tense',T.s,smash,.85);music('win',smash,T.h,.8);music('think',T.h,T.e,.85);music('funk',T.e,TL.dur,.9);
sfx(0,'truck',.5,-.4,2.6);for(let x=.05;x<a1;x+=.18)sfx(x,'step',.25);sfx(a1,'bonk',.7);sfx(a1+.1,'droop',.35);sfx(T.b+1.9,'clunk',.45,.4);sfx(c0,'truck',.45,-.3,2.3);for(let x=c0;x<c1;x+=.14)sfx(x,'step',.3);sfx(c0+1.05,'jump',.4);sfx(c1,'bonk',.8,.3);sfx(T.q+.9,'ding',.4);ticks(E.q+.15,3);sfx(rs,'truck',.5,-.4,2.6);for(let x=rs+.1;x<dropT-.35;x+=.17)sfx(x,'step',.3);sfx(dropT-.3,'jump',.4);sfx(dropT+.1,'thud',.45);sfx(over0,'truck',.6,0,3);sfx(over0+1.0,'creak',.4);sfx(smash,'thud',.8,.4);sfx(smash+.05,'snap',.6,.4);sfx(smash+.5,'ding',.5);sfx(smash+.6,'crowd',.35);sfx(T.h+.3,'jump',.35);sfx(T.h+1.0,'pop',.35);sfx(e0,'respawn',.4);sfx(ej,'jump',.4);sfx(ej+.42,'thud',.35);sfx(T.e+1.9,'truck',.35,-.4,1.6);sfx(sm,'fall',.35);sfx(sm+.28,'bonk',.8);sfx(sm+.5,'droop',.4);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,290,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22)),P=v=>K.project(v);
 const ring=(v,rx,ry,col,t0)=>{if(t<t0)return;const[X,Y]=P(v),k=ease.out(clamp((t-t0)/.35));c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',24],[col,13]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.ellipse(X,Y,rx,ry,0,-1.6,-1.6+6.3*k);c.stroke()}c.restore()};
 for(const[s,e]of[[a1,a1+1.1],[c1,c1+.75],[sm+.28,TL.dur]])if(t>s&&t<e)text(s===sm+.28?'BONK!':'SQUISH!',540,s===sm+.28?700:1560,150,'#ff5a5a',a(s));
 if(t>T.b+1.85&&t<c0)text('LOCKED',540,1560,130,'#ffd23f',a(T.b+1.85));
 if(t>T.q+.9&&t<rs)ring(V(GC,-.5,1.3),165,215,'#ffd23f',T.q+.9);
 if(t>over0+.35&&t<over1){const l=P(V(GC-BR,BR*2+.35,0)),r=P(V(GC+BR,BR*2+.35,0));const p=P(V(G0,-DEEP-.65,1.35)),q=P(V(G1,-DEEP-.65,1.35));const line=(A,B,col,s)=>{c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',26],[col,14]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.moveTo(A[0],A[1]-24);c.lineTo(A[0],A[1]+24);c.moveTo(...A);c.lineTo(...B);c.moveTo(B[0],B[1]-24);c.lineTo(B[0],B[1]+24);c.stroke()}c.restore()};const bx=P(V(ballX(t),BR*2+.35,0));const half=(r[0]-l[0])/2;if(bx[0]+half<1070&&bx[0]-half>10)line([bx[0]-half,bx[1]],[bx[0]+half,bx[1]],'#ff8a7a');line(p,q,'#5fd4ff');text('GAP',(p[0]+q[0])/2,p[1]+80,76,'#8fe0ff',a(over0+.35))}
 if(t>smash+.4&&t<T.h-.1)text('OPEN!',540,1600,140,'#5ff0a0',a(smash+.4))};
K.expose(t=>{const x=ballX(t),wait=t>=T.q-.05&&t<rs;BIG.g.visible=t<smash+.75;const bb=t<a1+.25&&t>a1?.12:0;BIG.g.position.set(x,BR-sink(x,BR)+bb,0);BIG.m.rotation.z=-x/BR;BIG.f.rotation.set(0,x>DX?0:.45,Math.sin(t*9)*.05*(wait?0:1));
 const br=seg(t,smash,smash+.9);planks.forEach((p,i)=>{const u=br;p.position.set(u*(2.2+i*.5),.35+i*.66+u*(1.6-i*.2)*1.6-5.2*u*u*(.5+i*.12),(i%2?1:-1)*u*1.6);p.rotation.set(u*(i-2)*1.5,0,-u*(3+i));p.visible=u<.98});lock.visible=br<.02;glow.visible=t>smash;const rat=t>T.b+1.85&&t<T.b+2.4?Math.sin(t*60)*.05:0;DOOR.position.x=DX+rat;
 // Red
 R.A.visible=true;R.body.rotation.set(0,0,0);R.body.scale.set(1,1,1);R.body.position.y=0;let sy=1,rp={x:0,y:0,z:.1,ry:Math.PI/2-.4,p:{run:2,mh:1.5,open:1.3}};
 if(t<T.b-.1){const rx=Math.min(lerp(-2.9,2.9,seg(t,0,a1)),2.9);rp.x=rx;rp.y=t<a1?jump(rx,.6,3.0,1.1):0;rp.air=rp.y>.05;if(t>=a1){sy=.14;rp.p={run:0,mh:1.6,open:1.4}}}
 else if(t<c0){rp.x=lerp(5.9,DX-.75,seg(t,T.b,T.b+.9));rp.p={run:t<T.b+.9?1:0,arms:t>T.b+1.7?.75+.2*Math.sin(t*30):0,mh:.9}}
 else if(t<T.q-.05){const u=seg(t,c0,c1-.35);rp.x=lerp(-4.0,DX-.75,u);rp.y=jump(rp.x);rp.air=rp.y>.05;if(u>=1)rp.p={run:0,arms:1,mh:2,open:1.4};if(t>=c1){sy=.14}}
 else if(t<e0){R.A.visible=t>=T.h+.6;rp.x=lerp(-.9,GC-1.55,seg(t,T.h+.6,T.h+1.2));rp.p={run:t<T.h+1.2?1:0,look:[.5,-.8],mh:.5,nod:.25}}
 else if(t<ej){rp.x=lerp(-1.1,G0-.35,seg(t,e0+.2,ej));rp.p={run:1,mw:1.6,mh:.7}}
 else{const u=seg(t,ej,ej+.42);rp.x=lerp(G0-.35,GC,u);rp.y=lerp(0,-DEEP,u*u)+Math.sin(u*Math.PI)*.7;rp.air=u<1;rp.ry=.05;const hit=t>sm+.28;rp.p={run:0,arms:u>=1&&t<E.e-.5?1:0,mw:hit?1:1.8,mh:hit?1.8:.7,look:t>E.e-.4&&!hit?[-.4,1]:[0,.1],nod:t>E.e-.4&&!hit?-.4:0,open:t>E.e-.4?1.4:1};if(hit)sy=.62}
 R.A.position.set(rp.x,rp.y,rp.z);R.A.rotation.y=rp.ry;R.A.scale.set(SC*(sy<1?1+(1-sy)*.6:1),SC*sy,SC*(sy<1?1+(1-sy)*.6:1));R.pose({t,seed:.4,air:rp.air,look:[.2,.1],...rp.p});
 // Blue
 let b={x:0,y:0,ry:Math.PI/2-.4,p:{run:0}};B.A.visible=true;let bs=1;
 if(t<T.b-.1){const u=Math.min(t,a1);b.x=lerp(-1.6,4.4,u/a1)+(t>a1?(t-a1)*1.5:0);b.y=jump(b.x,.7,2.95,1.1);b.air=b.y>.05;b.p={run:2,mh:1.3,open:1.3}}
 else if(t<c0){b.x=lerp(5.0,DX-1.75,seg(t,T.b,T.b+.9));b.p={run:t<T.b+.9?1:0,look:t>T.b+2?[-.6,0]:[.5,0]}}
 else if(t<T.q-.05)B.A.visible=false;
 else if(t<rs){b.x=4.1;b.ry=-.35;b.p={look:t>T.q+.9?[-.9,-.6]:[-.8,.1],nod:t>T.q+.9?.15:0,mw:t>T.q+1.6?1.6:1}}
 else if(t<dropT){const st=dropT-.4;b.ry=-Math.PI/2+.4;b.x=t<st?lerp(4.1,G1+.45,seg(t,rs,st)):lerp(G1+.45,GC,seg(t,st,dropT));const u=seg(t,st,dropT);b.y=u?lerp(0,-DEEP,u*u)+Math.sin(u*Math.PI)*.75:0;b.air=u>0;b.p={run:2,mh:.9}}
 else if(t<T.h+.25){b.x=GC;b.y=-DEEP;b.ry=.05;const du=t>over0+.2&&t<over1-.3;b.p={look:t<over1?[clamp((x-GC)*.4,-.9,.9),.9]:[.6,.5],nod:du?-.25:0,mw:1.5,mh:du?.4:.6,open:du?1.25:1,arms:t>smash+.3?1:0};bs=du?.93:1}
 else if(t<e0){const u=seg(t,T.h+.25,T.h+.75);b.x=lerp(GC,G1+.9,u);b.y=lerp(-DEEP,0,ease.out(u))+Math.sin(u*Math.PI)*.5;b.air=u<1;b.ry=u<1?.8:-.3;b.p={look:[-.7,-.3],mw:1.6,mh:.6}}
 else{b.x=G1+.95;b.ry=-.45;b.p={look:t>E.e-.6&&t<sm+.3?[-.8,.7]:[-.8,-.8],mw:t>sm?1:1.5,mh:t>sm+.28?1.5:.5,open:t>E.e-.6?1.4:1}}
 B.A.position.set(b.x,b.y,t<T.b-.1?.75:.1);B.A.rotation.y=b.ry;B.A.scale.setScalar(SC*bs);B.pose({t,seed:1.3,air:b.air,look:[.2,.1],...b.p});
 // the small one
 SM.g.visible=t>e0;{const go=T.e+1.8,sx=lerp(-5.2,GC,ease.io(seg(t,go,sm+.02))*.0+seg(t,go,sm+.1)),f=clamp((t-sm+.08)/.34);const top=-DEEP+1.86*SC*.62+SMALL+.02;SM.g.position.set(sx,sx<G0-.02?SMALL:lerp(SMALL,top,f*f)+(t>sm+.28?.18*Math.abs(Math.sin((t-sm-.28)*9))*Math.exp(-(t-sm-.28)*4):0),.1);SM.m.rotation.z=-sx/SMALL;SM.f.rotation.set(0,.15,0)}
 conf(t>smash+.5&&t<T.h+.4?t-smash-.5:-1,[DX-.8,2.2,.8]);
 const fx=t<T.b-.1?lerp(-1.2,2.6,seg(t,0,a1)):0;const v=kf(t,[[0,[-1.6,.35,12.2]],[a1,[1.9,.2,11.6]],[T.b-.11,[2.4,.2,11.4]],[T.b-.1,[7.2,.35,11.8]],[c0-.01,[7.3,.35,11]],[c0,[-3.0,.3,12.6]],[c1-.25,[6.4,.3,12.2]],[T.q-.06,[6.6,.3,11.8]],[T.q-.05,[1.2,.05,17]],[rs-.01,[1.2,.05,16.6]],[rs,[1.2,.05,16.6]],[dropT,[1.0,0,13.5]],[over0,[1.2,-.1,11.6]],[over1,[1.9,-.05,11.6]],[smash-.1,[6.9,.3,14.5]],[smash+.9,[7.3,.3,13.6]],[T.h+.1,[2.4,-.1,11.6]],[e0-.01,[2.2,-.2,11.2]],[e0,[1.2,-.1,11.6]],[E.e-.4,[1.6,-.3,10.8]],[TL.dur,[1.95,-.45,9.8]]]);
 const h=[a1,c1,smash,sm+.28].find(q=>t>q&&t<q+.35);const[sx,sy2]=h?shake(t,.1,60):[0,0];cam.position.set(v[0]+sx,v[1]+1.7+sy2,v[2]);cam.lookAt(v[0],v[1]+.75,0);cam.fov=40;cam.updateProjectionMatrix();cam.updateMatrixWorld();key.position.set(v[0]-4,11,9);key.target.position.set(v[0],0,0);
});
