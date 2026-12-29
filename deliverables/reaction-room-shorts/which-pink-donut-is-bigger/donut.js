import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,rng,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/donut.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#ffd9a8');const key=sun([-4,9,9],2.0,'#fff2dc',8);scene.add(new THREE.HemisphereLight('#fff4e0','#b98a68',.65));
{const w=mesh(new THREE.PlaneGeometry(18,20),mat('#fff',{roughness:.9,map:tex(900,1000,(c,W,H)=>{for(let i=0;i<18;i++){c.fillStyle=i%2?'#ffe2bd':'#ffd19c';c.fillRect(i*50,0,50,H)}})}),[0,2,-3],scene);w.castShadow=false}
const fl=mesh(new THREE.PlaneGeometry(18,14),mat('#8a4f3a',{roughness:.7}),[0,-3.2,0],scene);fl.rotation.x=-Math.PI/2;
const BY=1.0;box(5.1,4.5,.24,.2,mat('#3a2a5e',{roughness:.5}),[0,BY,-1.3],scene);const bd=box(4.85,4.25,.12,.16,mat('#fdf6ea',{roughness:.8}),[0,BY,-1.16],scene);
const Rn=rng(5),sprC=['#ffffff','#ffd23f','#5fd0ff','#8dff9a','#ff6b5a'];
const donut=(r,ic,o={})=>{const g=new THREE.Group();scene.add(g);const a=mesh(new THREE.TorusGeometry(r*.66,r*.34,20,48),mat('#d99a55',{roughness:.7}),null,g);a.scale.z=.8;const b=mesh(new THREE.TorusGeometry(r*.66,r*.3,20,48),mat(ic,{roughness:.3}),[0,0,r*.09],g);b.scale.z=.8;if(!o.plain)for(let i=0;i<18;i++){const t=i/18*6.28+Rn()*.2,q=r*(.5+Rn()*.32);const s=cap(r*.028,r*.09,mat(sprC[i%5]),[Math.cos(t)*q,Math.sin(t)*q,r*.33-Math.abs(q/r-.66)*r*.35],g);s.rotation.z=Rn()*3;s.castShadow=false}return g};
const Z=-.82,RC=.36,CL=[-1.02,BY+.02],CR=[1.42,BY+.02]; // both middle donuts are built with the same radius
const L=donut(RC,'#ff6fae'),R=donut(RC,'#ff6fae');
const big=[...Array(6)].map((_,i)=>{const a=i/6*6.283+.52,g=donut(.5,'#6b3f2a',{plain:1});g.userData={a,x:CL[0]+Math.cos(a)*1.03,y:CL[1]+Math.sin(a)*1.03};return g}),sml=[...Array(8)].map((_,i)=>{const a=i/8*6.283,g=donut(.135,'#6b3f2a',{plain:1});g.userData={a,x:CR[0]+Math.cos(a)*.56,y:CR[1]+Math.sin(a)*.56};return g});
const M=person({color:'#ff6b4a',skin:'#c98a62',hair:'#1d1420',style:3}),B=person({color:'#8a5cff',skin:'#f4c8a4',hair:'#d0482a',style:1});for(const[p,k]of[[M,-1],[B,1]]){scene.add(p.g);p.g.position.set(k*1.3,-3.3,.8);p.g.scale.setScalar(.92)}{const g=mat('#20242e',{roughness:.3});for(const s of[-1,1])mesh(new THREE.TorusGeometry(.17,.03,10,30),g,[s*.21,.05,.56],B.head).castShadow=false}
box(7,.8,1,.1,mat('#ff9f7a',{roughness:.5}),[0,-3.45,1.9],scene);
const lm=new THREE.MeshBasicMaterial({color:'#16b36a',toneMapped:false});const G=[-1,1].map(k=>{const m=mesh(new THREE.BoxGeometry(2.6,.035,.02),lm,[0,BY+k*RC,Z+.5],scene);m.castShadow=false;return m});
const go=T.r+.55,sl=T.s+.75,mt=sl+.85,bk=T.w+.1,ch=T.n;
music('funk',0,T.c+1.9,.85);music('tense',E.q-.8,T.r,.95);music('think',T.r,mt,.85);music('win',mt,T.w,.7);music('think',T.w,T.f,.85);music('funk',T.f,TL.dur,.9);
sfx(.1,'pop',.35);sfx(T.c,'pop',.3);ticks(E.q+.15,3);sfx(go,'whoosh',.45);for(let i=0;i<6;i++)sfx(go+.05+i*.07,'pop',.25,-.3,i);for(let i=0;i<8;i++)sfx(go+.55+i*.05,'pop',.2,.3,i);sfx(sl,'whoosh',.4);sfx(mt,'ding',.6);sfx(mt+.1,'reveal',.4);sfx(bk,'whoosh',.35);sfx(ch+.3,'droop',.3,-.3);sfx(ch+1.6,'fill',.3,.3,.5);sfx(T.e+.1,'boing',.45);sfx(E.e+.3,'crowd',.3);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,290,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22)),P=(x,y)=>K.project(V(x,y,Z+.4));
 const pill=(s,X,Y,bg,k,z=60)=>{if(k<=0)return;c.save();c.translate(X,Y);c.scale(k,k);c.font=z+'px Lilita';const w=c.measureText(s).width+60;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-54,w+16,108,36);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-46,w,92,30);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 if(t>T.q+.2&&t<T.r){pill('LEFT',215,1780,'#ff6b4a',a(T.q+.2));pill('SAME',540,1780,'#16b36a',a(T.q+.75));pill('RIGHT',865,1780,'#8a5cff',a(T.q+.45))}
 if(t>mt+.1&&t<bk)text('SAME SIZE',540,1810,124,'#5ff0a0',a(mt+.1));
 if(t>ch+.5&&t<T.f){const q=P(CL[0],CL[1]),r=P(CR[0],CR[1]);text('SHRINKS',q[0]+10,1780,82,'#ffb08a',a(ch+.5));text('GROWS',r[0]-10,1780,82,'#c9b0ff',a(ch+1.8))}};
K.expose(t=>{const o=ease.io(seg(t,go,go+.5)),o2=ease.io(seg(t,go+.5,go+1.0)),b=ease.back(seg(t,bk,bk+.55)),s=ease.io(seg(t,sl,mt))*(1-ease.io(seg(t,bk,bk+.45)));
 L.position.set(lerp(CL[0],-RC-.02,s),CL[1],Z);R.position.set(lerp(CR[0],RC+.02,s),CR[1],Z);for(const g of[L,R])g.rotation.z=Math.sin(t*.9)*.05;
 big.forEach((g,i)=>{const u=g.userData,k=t<bk?1-ease.io(seg(t,go+i*.06,go+.3+i*.06)):b;g.visible=k>.01;g.scale.setScalar(Math.max(.01,k));g.position.set(u.x,u.y,Z-.02)});sml.forEach((g,i)=>{const u=g.userData,k=t<bk?1-ease.io(seg(t,go+.5+i*.05,go+.75+i*.05)):b;g.visible=k>.01;g.scale.setScalar(Math.max(.01,k));g.position.set(u.x,u.y,Z)});
 const gk=ease.io(seg(t,mt-.05,mt+.25))*(t<bk?1:0);G.forEach(m=>{m.visible=gk>.01;m.scale.x=Math.max(.01,gk)});
 const a1=talk(t,'a','c','t','e'),b1=talk(t,'b','r','s','f'),sh=t>mt&&t<bk;const end=t>T.f-.1;
 M.set({t,seed:.4,talk:a1,look:t<T.b?[.8,.7]:sh?[.55,.8]:end?(t<T.e?[.9,.1]:[.8,.7]):[.6,.75],mood:sh?2:t>T.c&&t<T.q?1:end&&t<T.e?0:1,open:sh?1.4:1,mh:sh&&!a1?.9:undefined,arms:t<T.b?[.3,2.3]:t>T.c&&t<T.q?[.3,2.4]:sh?[2.4,2.4]:t>T.e-.05?[.3,2.5]:[.3,.3],turn:.3,nod:-.05});
 B.set({t,seed:1.4,talk:b1,look:t>T.b&&t<T.c||end?[-.9,.1]:[-.55,.8],mood:t>T.e+.6?2:1,open:t>T.e+.6?1.25:1,arms:t>T.r&&t<T.t?[2.2,.3]:[.3,.3],turn:end?-.4:-.25,nod:t>E.e+.2?.2:-.05});
 const v=kf(t,[[0,[.15,-.25,10.2]],[T.q-.1,[.1,-.3,10.3]],[T.q+.4,[0,-.1,10.6]],[T.r-.1,[0,-.1,10.3]],[go+1.2,[0,-.1,10.2]],[sl,[0,-.05,10.1]],[mt+.1,[0,-.05,9.9]],[bk,[0,-.05,9.7]],[bk+.5,[0,-.1,10.4]],[T.f-.1,[0,-.1,10.2]],[T.f+.4,[0,-.6,9.9]],[TL.dur,[0,-.6,9.5]]]);
 cam.position.set(v[0],v[1]+1.0,v[2]+.6);cam.lookAt(v[0],v[1]+.95,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
