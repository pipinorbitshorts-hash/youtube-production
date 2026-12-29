import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,rng,kf,clamp,lerp,ease,shake,tex} from './kit7.js';
import TL from '../tl/cube.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#1f6f78');const key=sun([-4,11,5],2.1,'#fff2dc',8);scene.add(new THREE.HemisphereLight('#e8fbff','#2c5a60',.7));
const tb=mesh(new THREE.PlaneGeometry(40,40),mat('#fff',{roughness:.85,map:tex(1024,1024,(c,w,h)=>{c.fillStyle='#2a8c93';c.fillRect(0,0,w,h);c.strokeStyle='#46a7ab';for(let i=0;i<=32;i++){c.lineWidth=i%4?1.5:4;c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke()}})}),[0,-.04,0],scene);tb.rotation.x=-Math.PI/2;
// a few things on the desk
{const p=new THREE.Group();scene.add(p);p.position.set(2.75,.12,1.7);p.rotation.set(0,.5,0);const a=cyl(.11,.11,2.6,mat('#ffb52e'),null,p);a.rotation.x=Math.PI/2;const b=mesh(new THREE.ConeGeometry(.11,.32,16),mat('#f2d3a4'),[0,0,-1.45],p);b.rotation.x=-Math.PI/2;const e=cyl(.115,.115,.22,mat('#ff7f9b'),[0,0,1.4],p);e.rotation.x=Math.PI/2}
const S=1.42,IC={
 star:['#ffd23f',c=>{c.fillStyle='#fff';c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?82:190;c.lineTo(256+Math.cos(a)*r,268+Math.sin(a)*r)}c.closePath();c.lineJoin='round';c.lineWidth=34;c.strokeStyle='#fff';c.stroke();c.fill();ey(c,256,262,'#c98500')}],
 heart:['#ff5a6e',c=>{c.fillStyle='#fff';c.beginPath();c.moveTo(256,430);c.bezierCurveTo(40,280,80,90,190,100);c.bezierCurveTo(235,104,256,150,256,165);c.bezierCurveTo(256,150,277,104,322,100);c.bezierCurveTo(432,90,472,280,256,430);c.fill();ey(c,256,235,'#c22c43')}],
 fish:['#3d8bff',c=>{c.fillStyle='#fff';c.beginPath();c.ellipse(225,256,150,105,0,0,7);c.fill();c.beginPath();c.moveTo(345,256);c.lineTo(450,165);c.lineTo(450,347);c.closePath();c.fill();c.fillStyle='#1f55b8';c.beginPath();c.arc(150,232,20,0,7);c.fill();c.strokeStyle='#1f55b8';c.lineWidth=12;c.lineCap='round';c.beginPath();c.arc(160,275,34,.3,1.7);c.stroke();c.beginPath();c.arc(250,256,46,-1,1);c.stroke()}],
 moon:['#7a55e0',c=>{c.fillStyle='#fff';c.beginPath();c.arc(270,256,175,0,7);c.fill();c.fillStyle='#7a55e0';c.beginPath();c.arc(360,205,150,0,7);c.fill();ey(c,165,285,'#4c2fa8',.7)}],
 tree:['#28b57a',c=>{c.fillStyle='#fff';c.fillRect(228,350,56,90);for(const[y,w]of[[80,110],[165,150],[250,185]]){c.beginPath();c.moveTo(256,y);c.lineTo(256+w,y+130);c.lineTo(256-w,y+130);c.closePath();c.fill()}ey(c,256,300,'#157a50')}],
 cup:['#ff9130',c=>{c.fillStyle='#fff';c.beginPath();c.roundRect(120,170,220,230,40);c.fill();c.strokeStyle='#fff';c.lineWidth=34;c.beginPath();c.arc(345,275,62,-1.4,1.4);c.stroke();c.lineWidth=20;c.lineCap='round';for(const x of[185,275]){c.beginPath();c.moveTo(x,135);c.quadraticCurveTo(x-30,105,x,75);c.stroke()}ey(c,230,270,'#c9600c')}]};
function ey(c,x,y,col,s=1){c.fillStyle=col;for(const k of[-1,1]){c.beginPath();c.arc(x+k*46*s,y,17*s,0,7);c.fill()}c.strokeStyle=col;c.lineWidth=12*s;c.lineCap='round';c.beginPath();c.arc(x,y+16*s,28*s,.4,2.75);c.stroke()}
const pic={},tx=n=>tex(512,512,(c,w)=>{const[b,f]=IC[n];c.fillStyle=b;c.fillRect(0,0,w,w);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=10;c.setLineDash([26,20]);c.strokeRect(22,22,468,468);c.setLineDash([]);f(c)});
const ROOT=new THREE.Group();scene.add(ROOT);
// every square is a card with its picture printed on both sides; g is the hinge
const card=(par,hx,hz,cx,cz,n)=>{const g=new THREE.Group();g.position.set(hx,0,hz);par.add(g);const c=new THREE.Group();c.position.set(cx,0,cz);g.add(c);box(S-.03,.05,S-.03,.02,mat(IC[n][0],{roughness:.6}),null,c);const m=mat('#fff',{roughness:.6,map:tx(n)});const a=mesh(new THREE.PlaneGeometry(S-.09,S-.09),m,[0,.027,0],c);a.rotation.x=-Math.PI/2;const b=mesh(new THREE.PlaneGeometry(S-.09,S-.09),m,[0,-.027,0],c);b.rotation.x=Math.PI/2;a.castShadow=b.castShadow=false;pic[n]=c;return g};
const h=S/2;const star=card(ROOT,0,0,0,0,'star'),heart=card(star,0,-h,0,-h,'heart'),fish=card(heart,0,-S,0,-h,'fish'),cup=card(star,0,h,0,h,'cup'),moon=card(star,-h,0,-h,0,'moon'),tree=card(heart,h,-h,h,0,'tree');
const s0=T.r+.55,f0=T.s+.05,un=T.t-.1,Q=T.q;
music('think',0,E.q,.85);music('tense',E.q,T.r,.95);music('think',T.r,E.s-.4,.85);music('win',E.s-.4,T.t-.1,.75);music('funk',T.t-.1,T.e,.85);music('think',T.e,TL.dur,.9);
sfx(.05,'whoosh',.45);sfx(.42,'thud',.45);sfx(T.b+.1,'pop',.3);for(let i=1;i<6;i++)sfx(T.b+.1+i*.17,'pop',.28,0,i);sfx(T.b+1.8,'ding',.35);sfx(T.c+1.7,'pop',.35);[0,.35,.8].forEach(d=>sfx(Q+.15+d,'pop',.3));ticks(E.q+.15,5);[0,.3,.6].forEach(d=>{sfx(s0+d,'whoosh',.3);sfx(s0+d+.32,'click',.4)});sfx(f0+.1,'whoosh',.35);sfx(f0+.7,'click',.45);sfx(f0+.95,'whoosh',.35);sfx(f0+1.5,'thud',.45);sfx(E.s-.35,'reveal',.5);sfx(E.s+.35,'whoosh',.3);sfx(E.s+.8,'ding',.45);sfx(un,'whoosh',.4);sfx(un+.65,'thud',.35);sfx(T.u+.2,'ding',.35);sfx(T.u+.85,'whoosh',.35);sfx(T.u+1.5,'ding',.45);sfx(T.e+.3,'pop',.4);sfx(T.e+1.2,'boing',.4);
const wp=(n,y=.05)=>{const v=new THREE.Vector3(0,y,0);pic[n].localToWorld(v);return v};
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,5,540,250,text,104);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22)),P=n=>K.project(wp(n));
 const chip=(n,X,Y,k,sz=210)=>{if(k<=0)return;c.save();c.translate(X,Y);c.scale(k*sz/512,k*sz/512);c.translate(-256,-256);c.fillStyle='#14121f';c.beginPath();c.roundRect(-22,-22,556,556,90);c.fill();c.beginPath();c.roundRect(0,0,512,512,70);c.clip();c.fillStyle=IC[n][0];c.fillRect(0,0,512,512);IC[n][1](c);c.restore()};
 if(t>Q&&t<T.r-.05){chip('moon',240,1650,a(Q+.15));chip('heart',540,1650,a(Q+.5));chip('fish',840,1650,a(Q+.95))}
 const ring=(n,r,col,t0,sy=.8)=>{if(t<t0)return;const[X,Y]=P(n),k=ease.out(clamp((t-t0)/.35));c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',26],[col,14]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.ellipse(X,Y,r,r*sy,0,-1.6,-1.6+6.3*k);c.stroke()}c.restore()};
 if(t>T.b+1.75&&t<T.c-.1){ring('star',165,'#fff',T.b+1.75)}
 if(t>E.s-.35&&t<un)text(t<E.s+.65?'FISH!':'STAR BELOW',540,1700,t<E.s+.65?150:120,t<E.s+.65?'#5fb0ff':'#ffd23f',a(t<E.s+.65?E.s-.35:E.s+.65));
 if(t>T.u+.1&&t<T.e-.1){const A=P('star'),B=P('fish'),H=P('heart');ring('star',150,'#ffd23f',T.u+.1,.72);ring('fish',135,'#ffd23f',T.u+1.35,.72);const k=ease.io(seg(t,T.u+.8,T.u+1.35));if(k>0){c.save();c.lineCap='round';const xo=290;const q=u=>{const v=1-u;return[v*v*(A[0]+130)+2*u*v*(A[0]+xo+60)+u*u*(B[0]+120),v*v*A[1]+2*u*v*H[1]+u*u*B[1]]};for(const[cc,w]of[['#14121f',34],['#ffd23f',19]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();for(let i=0;i<=30;i++){const p=q(i/30*k);i?c.lineTo(...p):c.moveTo(...p)}c.stroke();if(k>.95){const e=q(1);c.beginPath();c.moveTo(e[0]+62,e[1]-22);c.lineTo(...e);c.lineTo(e[0]+58,e[1]+48);c.stroke()}}c.restore()}text('SKIP',H[0],H[1],96,'#fff',a(T.u+.65));text('OPPOSITE',540,1720,120,'#ffd23f',a(T.u+1.9))}
 if(t>T.e+.25){ring('moon',145,'#fff',T.e+.25,.8);text('MOON  ↔  ?',540,1720,130,'#fff',a(T.e+1.1))}};
K.expose(t=>{const f=(a,d)=>ease.io(seg(t,a,a+d))*(1-ease.io(seg(t,un,un+.6))),R=Math.PI/2,drop=ease.out(seg(t,.02,.42));
 moon.rotation.z=-R*f(s0,.36);tree.rotation.z=R*f(s0+.3,.36);cup.rotation.x=-R*f(s0+.6,.36);heart.rotation.x=R*f(f0+.05,.65);fish.rotation.x=R*f(f0+.9,.6);
 const fl=t<2.8?(1-drop)*.5+.5*Math.sin(seg(t,.9,2.5)*Math.PI):0;if(fl){moon.rotation.z=-fl;tree.rotation.z=fl;cup.rotation.x=-fl;heart.rotation.x=fl*.7;fish.rotation.x=fl}
 const lift=ease.io(seg(t,E.s+.3,E.s+.75))*(1-ease.io(seg(t,un-.45,un-.02)));ROOT.position.set(0,.03+(1-drop)*3+lift*1.0,0);ROOT.rotation.set(lift*.0,0,0);ROOT.position.z=lift*.4;
 // tip the box up so the star underneath shows while the fish is still in view next to it
 ROOT.rotation.x=-lift*1.15;ROOT.rotation.y=0;
 Object.values(pic).forEach((c,i)=>{const d=t-(T.b+.1+i*.17);c.scale.setScalar(d>0&&d<.3?1+.12*Math.sin(d/.3*Math.PI):1);c.position.y=d>0&&d<.3?.1*Math.sin(d/.3*Math.PI):0});
 // flat view from above, lower view while it folds
 const v=kf(t,[[0,[0,-.86,14.6,1.22]],[T.b,[0,-.86,14.1,1.24]],[T.c,[0,-.86,14.1,1.24]],[Q,[0,-.8,14.4,1.22]],[T.r-.1,[0,-.8,14.2,1.22]],[s0+.2,[0,-.5,10.4,.92]],[f0,[0,-.3,9.6,.86]],[f0+1.5,[0,.1,9.2,.86]],[E.s+.2,[0,.1,8.8,.9]],[E.s+.8,[0,.7,8.4,.62]],[un-.45,[0,.7,8.4,.62]],[un+.4,[0,-.86,14.2,1.22]],[T.e,[0,-.86,14.1,1.22]],[TL.dur,[0,-.8,13.6,1.22]]]);
 const yaw=kf(t,[[0,[0]],[T.r,[0]],[f0,[.42]],[E.s,[.42]],[E.s+.8,[.55]],[un-.4,[.6]],[un+.3,[0]],[TL.dur,[0]]])[0];const tz=v[1],el=v[3],r=v[2];const ty=t>f0&&t<un+.2?1.0*ease.io(seg(t,f0,f0+1))*(1-ease.io(seg(t,un-.3,un+.2)))+lift*1.0:0;
 cam.position.set(Math.sin(yaw)*r*Math.cos(el),ty+r*Math.sin(el),tz+Math.cos(yaw)*r*Math.cos(el));cam.lookAt(0,ty,tz);cam.fov=38;cam.updateProjectionMatrix();cam.updateMatrixWorld();ROOT.updateMatrixWorld(true);
});
