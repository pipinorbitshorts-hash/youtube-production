import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/low.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#3a1246');const key=sun([-4,9,10],2.0,'#fff0dc',8);scene.add(new THREE.HemisphereLight('#ffc6f2','#46205a',.6));
mesh(new THREE.PlaneGeometry(20,20),mat('#5a1d6b',{roughness:.9}),[0,2,-4],scene);const fl=mesh(new THREE.PlaneGeometry(20,16),mat('#7a2a86',{roughness:.4}),[0,-3.25,1],scene);fl.rotation.x=-Math.PI/2;
for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const r=box(.5,12,.05,.02,mat(i%2?'#6e2480':'#7d2f90'),[Math.sin(a)*6,1.2+Math.cos(a)*6,-3.9],scene);r.rotation.z=-a;r.castShadow=false}
const st=box(5.6,2.6,1.6,.15,mat('#ffb52e',{roughness:.4}),[0,-2.05,-1.6],scene);
const P=[{n:'DOT',x:-1.5,r:0,c:'#ff5f98',skin:'#c98a62',hair:'#2b1712',s:1},{n:'ABE',x:0,r:0,c:'#3f9dff',skin:'#f2bd97',hair:'#c9742b',s:0},{n:'KIT',x:1.5,r:0,c:'#57c94a',skin:'#8a5a3c',hair:'#1a1216',s:2},{n:'LOU',x:-.85,r:1,c:'#ffcf3a',skin:'#f0c39c',hair:'#6a3c8c',s:2},{n:'ZED',x:.85,r:1,c:'#8f7bff',skin:'#b87850',hair:'#101018',s:0}];
const R1=[1,2,1,3,2],R2=[1,3,4,3,4]; // round one: 3 is the lowest single number. Round two: 1 is.
const face_=(s,bg,fg)=>tex(300,360,(c,w,h)=>{c.fillStyle=bg;c.beginPath();c.roundRect(0,0,w,h,40);c.fill();c.lineWidth=16;c.strokeStyle='rgba(20,18,31,.18)';c.strokeRect(20,20,w-40,h-40);c.fillStyle=fg;c.font='270px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2+14)});
P.forEach((p,i)=>{const y=p.r?-.75:-3.25,z=p.r?-1.6:1.0,k=p.r?.72:.8;p.y=y;p.m=person({color:p.c,skin:p.skin,hair:p.hair,style:p.s});p.m.g.position.set(p.x,y,z);p.m.g.scale.setScalar(k);scene.add(p.m.g);
 const pd=box(1.25,1.0,.5,.1,mat(p.c,{roughness:.4}),[p.x,y+.45,z+.75],scene);const l=mesh(new THREE.PlaneGeometry(.8,.24),new THREE.MeshBasicMaterial({transparent:true,map:tex(400,120,(c,w,h)=>{c.fillStyle='#2a0f35';c.beginPath();c.roundRect(2,2,w-4,h-4,40);c.fill();c.fillStyle='#fff';c.font='88px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(p.n,w/2,h/2+5)})}),[p.x,y+.14,z+1.015],scene);l.castShadow=false;
 const cg=new THREE.Group();cg.position.set(p.x,y+.72,z+1.1);scene.add(cg);const cd=new THREE.Group();cg.add(cd);box(.78,.94,.05,.025,mat('#fffaf0'),null,cd);const mk=(m,z,ry)=>{const q=mesh(new THREE.PlaneGeometry(.72,.87),new THREE.MeshBasicMaterial({map:m,transparent:true}),[0,0,z],cd);q.rotation.y=ry;q.castShadow=false;return q};p.f=mk(face_('1','#fffaf0','#2a0f35'),.03,0);mk(face_('?','#ff4fa0','#fff'),-.03,Math.PI);p.maps=[1,2,3,4,5].map(n=>face_(''+n,'#fffaf0','#2a0f35'));p.cd=cd;p.cg=cg});
const conf=confetti(scene);
const re=T.b-.1,out1={1:T.d+.35,2:T.e+.35},w1=T.f+.2,r2=T.g-.1,up2=T.h+.05,out2={3:T.i+.25,4:T.i+1.15},w2=T.j+.1;
// state per player: 0 hidden, 1 shown; cancelled time; winning
const S=(i,t)=>{if(t<re)return{n:R1[i],up:1,x:R1[i]===3?0:-1,w:R1[i]===3?0:null};if(t<r2){const n=R1[i];return{n,up:ease.io(seg(t,T.d-.45,T.d-.1)),x:n in out1&&t>out1[n]?t-out1[n]:null,w:n===3&&t>w1?t-w1:null}}const n=R2[i];return{n,up:ease.io(seg(t,up2+i*.05,up2+i*.05+.3)),x:n in out2&&t>out2[n]?t-out2[n]:null,w:n===1&&t>w2?t-w2:null}};
music('win',0,re,.9);music('funk',re,T.g,.8);music('tense',E.g,T.h,.9);music('funk',T.h,T.j,.8);music('win',T.j,TL.dur,.95);
sfx(0,'reveal',.45);sfx(re-.1,'rewind',.4);sfx(T.d-.42,'whoosh',.4);[T.d,T.e].forEach((x,i)=>{sfx(x+.35,'buzz',.5,-.2);sfx(x+.6,'droop',.3)});sfx(w1,'ding',.6);sfx(r2,'whoosh',.45);ticks(E.g+.1,4);for(let i=0;i<5;i++)sfx(up2+i*.05+.1,'pop',.3,(i-2)*.3,i);sfx(out2[3],'buzz',.5,.2);sfx(out2[4],'buzz',.5,-.2);sfx(w2,'reveal',.6);sfx(w2+.1,'crowd',.5);sfx(T.k+.2,'pop',.3);
window.hud=(c,t,text)=>{countdown(c,t,E.g+.1,4,540,1015,text,100);
 P.forEach((p,i)=>{const s=S(i,t);const[x,y]=K.project(p.cg.position);if(s.x!==null&&s.x>=0&&t>=re){const k=ease.back(clamp(s.x/.18)),r=p.r?46:62;c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';for(const[cc,w]of[['#14121f',26],['#ff4b4b',14]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.moveTo(-r,-r);c.lineTo(r,r);c.moveTo(r,-r);c.lineTo(-r,r);c.stroke()}c.restore()}
  if(s.w!==null&&s.w>=0){const a=ease.back(clamp(s.w/.25+(t<re?1:0)));text('WINS',x,y+(p.r?118:165),p.r?62:74,'#ffd23f',a)}})};
K.expose(t=>{
 P.forEach((p,i)=>{const s=S(i,t);p.cd.rotation.y=Math.PI*(1-s.up);const m=p.maps[s.n-1];if(p.f.material.map!==m){p.f.material.map=m;p.f.material.needsUpdate=true}const won=s.w!==null&&s.w>=0,lost=s.x!==null&&(s.x>=0||t<re);p.cg.scale.setScalar(won?1.12+.06*Math.sin(t*10):lost&&t>=re?.92:1);
  let o={t,seed:.5+i*.7,look:[Math.sin(t*.9+i*2)*.6,0],arms:[.3,.3],mood:1};
  if(won)o={...o,arms:[2.6+.2*Math.sin(t*14),2.6-.2*Math.sin(t*14)],talk:.4,mood:2,mw:1.6,look:[0,.1]};else if(lost)o={...o,mood:-1,open:.8,look:[t<re||t>w1&&t<r2?(p.x<0?.8:-.8):0,p.r?-.2:.5],nod:.12};
  else if(t>r2&&t<T.h)o={...o,look:[Math.sin(t*2+i*1.7)*.9,.1],mood:0,arms:[.3,i%2?.3:1.9],fwd:[0,i%2?0:.9]};
  if(t>T.k&&i!==0){o.look=[p.x>-1.5?-.9:0,p.r?-.6:0];o.mood=2;o.open=1.2}
  p.m.set(o);p.m.g.position.y=p.y+(won?Math.abs(Math.sin(t*8))*.28:0)});
 conf(t-(t<re?0:w2-0),t<re?[P[3].x,.4,0]:[P[0].x,-1.3,2]);
 const p=kf(t,[[0,[0,-.3,10.8]],[re,[0,-.25,11.5]],[T.d-.2,[0,-.35,11]],[w1-.1,[0,-.35,11]],[w1+.4,[-.12,-.2,10.3]],[r2,[-.12,-.2,10.3]],[r2+.5,[0,-.25,11.5]],[T.h,[0,-.35,10.9]],[w2-.1,[0,-.35,11]],[w2+.45,[-.2,-.6,10.3]],[T.k,[-.2,-.6,10.2]],[T.k+.6,[0,-.3,11.3]],[TL.dur,[0,-.3,11]]]);
 cam.position.set(p[0],p[1]+1.2,p[2]);cam.lookAt(p[0],p[1]-.1,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
