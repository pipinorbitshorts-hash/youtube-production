import {THREE,V,scene8,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,rng,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/stroop.json';
const K=scene8(TL,{env:.42,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#bfe6e0');sun([-4,9,9],1.9,'#fff2dc',8);scene.add(new THREE.HemisphereLight('#f2fffb','#7d9a8c',.65));
{const w=mesh(new THREE.PlaneGeometry(18,20),mat('#fff',{roughness:.9,map:tex(900,1000,(c,W,H)=>{c.fillStyle='#9fd8cf';c.fillRect(0,0,W,H);c.fillStyle='#b4e4dc';for(let y=0;y<14;y++)for(let x=0;x<13;x++){c.beginPath();c.arc(x*75+(y%2)*37,y*75+20,16,0,7);c.fill()}})}),[0,2,-3],scene);w.castShadow=false}
const fl=mesh(new THREE.PlaneGeometry(18,14),mat('#4f7f86',{roughness:.7}),[0,-3.2,0],scene);fl.rotation.x=-Math.PI/2;
const BY=.95;box(5.0,4.7,.24,.2,mat('#7a4b2c',{roughness:.6}),[0,BY,-1.3],scene);box(4.72,4.42,.12,.12,mat('#23303a',{roughness:.9}),[0,BY,-1.16],scene);
const M=person({color:'#ff6b4a',skin:'#c98a62',hair:'#1d1420',style:3}),B=person({color:'#8a5cff',skin:'#f4c8a4',hair:'#d0482a',style:1});for(const[p,k]of[[M,-1],[B,1]]){scene.add(p.g);p.g.position.set(k*1.3,-3.35,.8);p.g.scale.setScalar(.92)}{const g=mat('#20242e',{roughness:.3});for(const s of[-1,1])mesh(new THREE.TorusGeometry(.17,.03,10,30),g,[s*.21,.05,.56],B.head).castShadow=false}
const C={RED:'#ff4a4a',BLUE:'#4a9dff',GREEN:'#3ddc7c',YELLOW:'#ffd93b',PINK:'#ff7fd0'};
const L1={RED:'#ff8a7d',BLUE:'#8cc6ff',GREEN:'#8df5b4',YELLOW:'#fff0a0',PINK:'#ffc0ec'};
const EASY=[['RED','RED'],['BLUE','BLUE'],['GREEN','GREEN'],['YELLOW','YELLOW'],['PINK','PINK'],['BLUE','BLUE']];
const MEAN=[['GREEN','RED'],['PINK','BLUE'],['RED','YELLOW'],['BLUE','GREEN'],['YELLOW','PINK'],['RED','BLUE'],['GREEN','YELLOW'],['BLUE','RED'],['PINK','GREEN'],['YELLOW','BLUE']];
const UP=[['BLUE','PINK'],['RED','GREEN'],['YELLOW','RED'],['GREEN','BLUE'],['PINK','YELLOW'],['BLUE','GREEN']];
const e0=E.c+.2,eN=6,eD=.5,m0=E.q+.45,mN=10,mD=.57,u0=E.u+.25,uN=6,uD=.47; // when each word is highlighted
const XT=T.s+2.0,fb=T.f+.5,sw=TL.dur-.34;
const OOPS=[[1,'PINK!'],[4,'YELLOW!'],[7,'BLUE!'],[9,'YELLOW… NO!']];
music('funk',0,T.c,.9);music('think',T.c,T.q,.85);music('tense',T.q,E.q+.3,.9);music('run',E.q+.3,T.r,.85);music('think',T.r,T.u,.85);music('funk',T.u,TL.dur,.9);
sfx(.1,'pop',.4);sfx(T.b+1.0,'buzz',.35,-.3);sfx(T.c,'whoosh',.35);for(let i=0;i<eN;i++)sfx(e0+i*eD,'tick',.4);sfx(T.q,'whoosh',.4);sfx(T.q+.5,'droop',.3);for(let i=0;i<mN;i++)sfx(m0+i*mD,'tick',.45);sfx(T.r-.15,'ding',.4);sfx(T.s+.5,'pop',.35);sfx(XT,'buzz',.35);OOPS.forEach(([i])=>sfx(m0+i*mD+.2,'buzz',.28,-.3));sfx(fb,'whoosh',.4);sfx(sw,'pop',.4);sfx(T.u+.6,'whoosh',.45);for(let i=0;i<uN;i++)sfx(u0+i*uD,'tick',.4);sfx(E.e-.3,'boing',.45);sfx(E.e+.4,'crowd',.3);
window.hud=(c,t,text)=>{const p=K.project(V(0,BY,-1.09)),q=K.project(V(2.36,BY+2.21,-1.09)),w=(q[0]-p[0])*2,h=(p[1]-q[1])*2,sc=w/900;const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));
 const word=(s,col,x,y,z,k=1,on=0,rot=0)=>{if(k<=0)return;c.save();c.translate(p[0]+x*sc,p[1]+y*sc);if(on){c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.roundRect(-212*sc,-66*sc,424*sc,132*sc,34*sc);c.fill();c.lineWidth=7*sc;c.strokeStyle='#fff';c.stroke()}c.rotate(rot);c.scale(k*sc,k*sc);c.font=z+'px Lilita';c.textAlign='center';c.textBaseline='middle';{const g=c.createLinearGradient(0,-z*.45,0,z*.45);g.addColorStop(0,L1[col]);g.addColorStop(.55,C[col]);g.addColorStop(1,C[col]);c.lineJoin='round';c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=z*.12;c.shadowOffsetY=z*.09;c.lineWidth=z*.13;c.strokeStyle='#0f161c';c.strokeText(s,0,z*.05);c.shadowColor='transparent';c.fillStyle=g;c.fillText(s,0,z*.05)}c.restore()};
 const grid=(L,t0,n,d,rows,rot=0,pop)=>L.forEach(([s,col],i)=>{const r=Math.floor(i/2),x=(i%2?1:-1)*220,y=(r-(rows-1)/2)*150;const on=t>=t0+i*d&&t<t0+(i+1)*d;word(s,col,x,y,104,a(pop+i*.04)*(on?1.08+.14*Math.exp(-(t-t0-i*d)*9):t>=t0&&t<t0+n*d+.2?.94:1),on,rot)});
 if(t<T.c-.05||t>=sw)word('RED','BLUE',0,0,330,t>=sw?ease.back(clamp((t-sw)/.22)):1+.03*Math.sin(t*7));
 else if(t<T.q-.05)grid(EASY,e0,eN,eD,3,0,T.c+.05);
 else if(t<T.s-.05)grid(MEAN,m0,mN,mD,5,0,T.q+.05);
 else if(t<T.u-.05){word('GREEN','RED',0,-190,230,a(T.s));const k1=a(T.s+1.7),k2=a(T.s+2.1);const lab=(s,x,y,col,k)=>{if(k<=0)return;c.save();c.translate(p[0]+x*sc,p[1]+y*sc);c.scale(k*sc,k*sc);c.font='70px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(s,0,0);c.restore()};
  const bar=(y,s,t0,d,col,stop)=>{const k=clamp((t-t0)/d);if(t<t0)return;c.save();c.translate(p[0]-400*sc,p[1]+y*sc);c.scale(sc,sc);c.fillStyle='rgba(255,255,255,.15)';c.beginPath();c.roundRect(0,-42,800,84,42);c.fill();c.fillStyle=stop&&t>XT?'#6b7680':col;c.beginPath();c.roundRect(0,-42,Math.max(84,800*k),84,42);c.fill();c.font='54px Lilita';c.fillStyle='#fff';c.textBaseline='middle';c.fillText(s,34,4);if(stop&&t>XT){const K1=a(XT);c.translate(700,0);c.scale(K1,K1);c.strokeStyle='#ff4a4a';c.lineWidth=24;c.lineCap='round';c.beginPath();c.moveTo(-40,-40);c.lineTo(40,40);c.moveTo(40,-40);c.lineTo(-40,40);c.stroke()}c.restore()};
  bar(60,'READ: GREEN',T.s+.5,.45,'#5b6f7f',1);bar(180,'SEE: RED',T.s+.5,2.3,'#ff4a4a',0)}
 else grid(UP,u0,uN,uD,3,Math.PI*(ease.back(seg(t,T.u+.4,T.u+.9))+ease.io(seg(t,fb,fb+.5))),T.u);
 const strip=(t0,n,d,s)=>{if(t<t0||t>t0+n*d+.1)return;const k=1-clamp((t-t0)/(n*d));c.fillStyle='#14121f';c.beginPath();c.roundRect(182,1752,716,56,28);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.roundRect(190,1760,Math.max(40,700*k),40,20);c.fill();if(t>t0+.52)text(s,540,340,104,'#fff',ease.back(clamp((t-t0-.52)/.2)))};
 OOPS.forEach(([i,w])=>{const t0=m0+i*mD+.18,u=t-t0;if(u<0||u>1.0)return;const k=ease.back(clamp(u/.18))*(1-clamp((u-.85)/.15)),h=K.project(M.head.getWorldPosition(V(0,0,0)));c.save();c.translate(h[0]+165,h[1]-205);c.scale(k,k);c.rotate(-.04);c.font='72px Lilita';const w2=c.measureText(w).width+64;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w2/2-8,-62,w2+16,124,46);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(-w2/2+40,40);c.lineTo(-w2/2+92,40);c.lineTo(-w2/2+18,104);c.closePath();c.fill();c.beginPath();c.roundRect(-w2/2,-54,w2,108,40);c.fill();c.fillStyle='#e0343f';c.textAlign='center';c.textBaseline='middle';c.fillText(w,0,5);c.restore()});
 strip(e0,eN,eD,'SAY THE *COLOR*');strip(m0,mN,mD,'SAY THE *COLOR*');strip(u0,uN,uD,'SAY THE *COLOR*')};
K.expose(t=>{const strug=t>m0&&t<T.r,mt=talk(t,'b','e'),bt=talk(t,'a','c','q','r','u','f'),read=t>e0&&t<e0+eN*eD||strug||t>u0&&t<u0+uN*uD;const bab=read?.25+.25*Math.sin(t*(strug?23:13)):0;
 M.set({t,seed:.4,talk:mt||bab,look:t<T.b?[.4,.75]:strug?[Math.sin(t*5)*.8,.75]:t>T.f?[.4,.75]:[.45,.75],mood:strug||t>T.b&&t<T.c?2:1,open:strug?1.35:t>T.b&&t<T.c?1.3:1,arms:t>T.b&&t<T.c?[2.4,.4]:strug?[2.4+.2*Math.sin(t*9),2.4]:t>T.e&&t<T.f?[2.5,2.5]:[.3,.3],turn:strug?.2*Math.sin(t*6):.2,nod:-.05,mw:t>T.e?1.6:1.1});
 M.g.rotation.z=t>u0-.6?ease.io(seg(t,u0-.6,u0-.2))*.0:0;
 B.set({t,seed:1.4,talk:bt,look:strug||t>T.b&&t<T.c?[-.9,.05]:t<T.b||t>T.c&&t<T.r?[-.1,.05]:[-.55,.7],mood:1,open:1,arms:t<T.b?[2.3,.3]:t>T.q&&t<E.q?[2.3,.3]:t>T.u&&t<E.u||t>T.f?[2.3,.3]:[.3,.3],turn:strug?-.4:-.15,mw:strug?1.6:1.1});
 const v=kf(t,[[0,[0,-.1,10.4]],[T.b,[0,-.1,10.1]],[T.c-.1,[0,-.15,9.9]],[T.c+.3,[0,-.1,10.4]],[T.q,[0,-.1,10.3]],[m0,[0,.05,10.0]],[T.r-.1,[0,.05,9.8]],[T.s,[0,-.1,10.4]],[T.u,[0,-.1,10.2]],[T.e,[0,-.1,10.1]],[TL.dur,[0,-.1,10.4]]]);
 cam.position.set(v[0],v[1]+1.0,v[2]+.6);cam.lookAt(v[0],v[1]+.95,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
