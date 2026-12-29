import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,rng,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/cake.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#f3b27a');const key=sun([-5,9,9],2.1,'#fff1dc',9);scene.add(new THREE.HemisphereLight('#fff0de','#b07a58',.62));
{const w=mesh(new THREE.PlaneGeometry(22,20),mat('#fff',{roughness:.6,map:tex(1100,1000,(c,W,H)=>{c.fillStyle='#e9f1ea';c.fillRect(0,0,W,H);for(let y=0;y<20;y++)for(let x=0;x<22;x++){c.fillStyle=(x*7+y*5)%9===0?'#9fd0bd':'#dfeae2';c.fillRect(x*50+2,y*50+2,46,46)}})}),[0,3,-3],scene);w.castShadow=false}
const fl=mesh(new THREE.PlaneGeometry(22,14),mat('#a8573c',{roughness:.7}),[0,-3.3,0],scene);fl.rotation.x=-Math.PI/2;
box(7.6,.22,2.0,.08,mat('#c98a52',{roughness:.5}),[0,-1.62,1.2],scene);box(7.2,1.7,.2,.05,mat('#f7ead2'),[0,-2.5,1.9],scene);
const C=person({color:'#ffffff',skin:'#f2bd97',hair:'#2a1a14',style:0}),N=person({color:'#2fb7a5',skin:'#8a5a3c',hair:'#191319',style:1});for(const[p,x]of[[C,-1.35],[N,1.35]]){scene.add(p.g);p.g.position.set(x,-2.45,-.3);p.g.scale.setScalar(1.02)}
{const w=mat('#fff',{roughness:.7});cyl(.5,.46,.5,w,[0,.72,-.05],C.head);for(let i=0;i<9;i++){const a=i/9*6.28;sph(.24,w,[Math.cos(a)*.36,1.02,Math.sin(a)*.36-.05],C.head)}sph(.4,w,[0,1.08,-.05],C.head);const m=mat('#2a1a14');for(const s of[-1,1]){const e=sph(.13,m,[s*.14,-.13,.52],C.head);e.scale.set(1.4,.5,.6);e.rotation.z=-s*.35}}
// a sardine: body, tail, eye
const sm=mat('#7fa6c4',{metalness:.45,roughness:.3}),belly=mat('#e8f1f6',{metalness:.3,roughness:.35});const fish=(par,p,r,s=1)=>{const g=new THREE.Group();g.position.set(...p);g.rotation.set(...r);g.scale.setScalar(s);par.add(g);const b=sph(.16,sm,null,g);b.scale.set(.75,1.9,.55);const c=sph(.15,belly,[0,-.02,.03],g);c.scale.set(.6,1.6,.5);for(const k of[-1,1]){sph(.045,mat('#fff'),[k*.09,.17,.055],g);sph(.026,mat('#101018'),[k*.105,.175,.085],g)}const m=sph(.03,mat('#33475a'),[0,.28,.05],g);m.scale.set(1.3,.8,1);return g};
const CK=new THREE.Group();scene.add(CK);CK.position.set(0,-1.5,1.35);cyl(.86,.74,.07,mat('#fff'),[0,.04,0],CK);cyl(.66,.66,.34,mat('#ffb6c8',{roughness:.6}),[0,.24,0],CK);cyl(.67,.67,.08,mat('#fff6ef'),[0,.42,0],CK);cyl(.66,.66,.3,mat('#ffb6c8',{roughness:.6}),[0,.6,0],CK);cyl(.69,.67,.1,mat('#fff6ef'),[0,.78,0],CK);for(let i=0;i<12;i++){const a=i/12*6.28;sph(.09,mat('#fff6ef'),[Math.cos(a)*.6,.83,Math.sin(a)*.6],CK)}const FS=[[-.32,0],[.02,.18],[.36,-.02],[-.05,-.28]].map(([x,z],i)=>fish(CK,[x,1.0,z],[0,(i-1)*.35,(i-1)*-.18],1.05));
// ice cream for the last joke
const IC=new THREE.Group();scene.add(IC);{const c=mesh(new THREE.ConeGeometry(.3,.85,28),mat('#d99a4e',{roughness:.7}),[0,0,0],IC);c.rotation.x=Math.PI;sph(.36,mat('#9fc3d8',{roughness:.6}),[0,.55,0],IC);sph(.31,mat('#ffb6c8',{roughness:.6}),[0,.95,0],IC);fish(IC,[.02,1.38,.02],[0,0,.2],1.1);fish(IC,[.3,.72,.12],[0,0,-.9],.75)}
// answer cards on the wall
const card=(a,b,col,w=2.05,h=1.0)=>{const g=new THREE.Group();scene.add(g);box(w,h,.1,.09,mat(col,{roughness:.5}),null,g);const m=mesh(new THREE.PlaneGeometry(w-.12,h-.12),new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,map:tex(Math.round((w-.12)*300),Math.round((h-.12)*300),(c,W,H)=>{c.fillStyle='#fff';c.strokeStyle='rgba(20,18,31,.85)';c.lineWidth=16;c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';const L=b?[a,b]:[a];let z=b&&h<1?104:130;c.font=z+'px Lilita';while(Math.max(...L.map(s=>c.measureText(s).width))>W-40){z-=4;c.font=z+'px Lilita'}L.forEach((s,i)=>{const y=H/2+(i-(L.length-1)/2)*z*1.02+6;c.strokeText(s,W/2,y);c.fillText(s,W/2,y)})})}),[0,0,.06],g);m.castShadow=false;return g};
const BX=[card('LOVES','MY CAKE','#ff5a72',2.1,1.5),card('HATES','ALL FOOD','#4b57d8',2.1,1.5)];
const EX=[['LIKES FOOD,','NOT THIS CAKE','#17a673'],['NOT','HUNGRY','#f08a24'],['JUST','ATE','#a14fd0'],['ALLERGIC','TO FISH','#1f8fd6'],['MAYBE','LATER','#d94f8a'],['WANTS','SOUP','#c9a227']].map(q=>card(...q,1.62,.86));
const EP=[[0,2.75],[-1.72,1.75],[0,1.75],[1.72,1.75],[-.88,3.75],[.88,3.75]],BP=[[-1.15,2.4],[1.15,2.4]],BE=[[-1.72,2.75],[1.72,2.75]];
const re=T.c-.1,rv=T.r+.05,nt=[T.n-.05,T.n+1.55,T.n+2.35,T.n+3.1,T.r+.75,T.r+1.0];
music('funk',0,re,.85);music('think',re,E.q,.85);music('tense',E.q,T.r,.95);music('win',T.r,T.n,.7);music('think',T.n,T.t-.1,.85);music('funk',T.t-.1,TL.dur,.9);
sfx(.1,'boing',.4);sfx(.95,'pop',.3);sfx(T.b,'pop',.3);sfx(re,'whoosh',.4);sfx(T.d,'thud',.5,-.3);sfx(T.d+1.0,'thud',.5,.3);ticks(E.q+.15,3);sfx(rv,'reveal',.55);nt.forEach((x,i)=>sfx(x,'pop',.42,EP[i][0]*.25,i));sfx(T.f+.9,'buzz',.35);sfx(T.k+1.2,'ding',.4);sfx(T.t+.5,'ding',.35);sfx(T.e-.1,'boing',.5);sfx(E.e+.35,'droop',.4);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,300,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));
 if(t>T.q&&t<T.r){const q=K.project(V(0,2.15,-2));text('?',540,q[1]+260+Math.sin(t*6)*10,230,'#ff4f5e',a(T.q+.2))}
 if(t>T.f+.85&&t<T.k-.05)text('FALSE CHOICE',540,1690,112,'#ff5a5a',a(T.f+.85));
 if(t>T.k+1.1&&t<T.t-.1)text('WHAT ELSE?',540,1690,122,'#5ff0a0',a(T.k+1.1))};
K.expose(t=>{const op=ease.io(seg(t,rv,rv+.6)),out=ease.io(seg(t,T.t-.35,T.t));
 BX.forEach((g,i)=>{const k=ease.back(clamp((t-T.d-i*1.0)/.3))*(1-out);g.visible=k>.001;g.scale.setScalar(Math.max(.001,k*lerp(1,.68,op)*(t>T.d&&t<T.r?1+.04*Math.sin(t*7+i*3):1)));g.position.set(lerp(BP[i][0],BE[i][0],op),lerp(BP[i][1],BE[i][1],op)+(i?0:0),-1.7);g.rotation.z=(i?1:-1)*.03});
 EX.forEach((g,i)=>{const k=ease.back(clamp((t-nt[i])/.28))*(1-out);g.visible=k>.001;const hot=t>nt[i]&&t<nt[i]+.6?1.12:1;g.scale.setScalar(Math.max(.001,k*hot));g.position.set(EP[i][0],EP[i][1],-1.65);g.rotation.z=(i%2?1:-1)*.03});
 const ct=talk(t,'a','t','e'),nn=talk(t,'b'),ice=ease.back(clamp((t-T.e+.15)/.35));
 IC.visible=t>T.e-.15;IC.position.set(-.38,lerp(-1.8,-.7,ice)+Math.sin(t*3)*.02,1.25);IC.scale.setScalar(1.0);CK.visible=t<T.e-.1;
 FS.forEach((f,i)=>{f.rotation.z=(i-1)*-.18+Math.sin(t*2.2+i*1.7)*.09;f.position.y=1.0+(t>T.b&&t<T.b+2.4?Math.abs(Math.sin(t*9+i))*.07:0)});
 const mad=t<T.b-.05;
 C.set({t,seed:.4,talk:ct,look:mad?[.8,0]:t<T.c?[.7,.1]:t>rv&&t<T.t?[.35,.8]:t>T.t?[.6,.1]:[.1,.1],mood:mad?-1:t>rv&&t<T.t?2:1,open:mad?1.15:t>rv&&t<rv+2?1.35:1,arms:mad?[1.5,1.2]:t>T.d&&t<T.q?[t<T.d+1?2.3:.3,t>T.d+1?1.9:.3]:t>T.e-.1?[.4,.6]:t>T.t-.1?[.3,2.5]:[.3,.3],fwd:t>T.e-.1?[0,1.1]:[0,0],turn:mad||t>T.t?.35:.1});
 const hor=t>E.e-.4;N.set({t,seed:1.5,talk:nn,look:t<T.b?[-.7,-.2]:t<T.b+1?[-.7,.1]:t<T.c?[-.55,-.6]:t>rv&&t<T.t?[-.35,.8]:t>T.t?[-.8,hor?-.2:.1]:[-.1,.1],mood:t<T.c?2:t>rv&&t<T.t?1:hor?2:0,open:t<T.b?1.25:hor?1.45:1,mh:hor?.9:undefined,arms:t>T.b&&t<T.c?[1.3,.4]:hor?[2.0,2.0]:t>rv&&t<rv+1.4?[2.4,2.4]:[.3,.3],turn:t<T.c||t>T.t?-.35:-.1});N.g.position.x=1.35+(hor?ease.out(seg(t,E.e-.4,E.e+.1))*.35:0);
 const v=kf(t,[[0,[-.25,-.45,9.4]],[T.b-.1,[-.1,-.45,9.1]],[T.b+.3,[.4,-.5,8.8]],[T.b+1.5,[.3,-.6,8]],[re,[.3,-.6,7.8]],[re+.5,[0,.55,12.8]],[T.q,[0,.6,12.4]],[T.r-.1,[0,.6,12]],[rv+.5,[0,.95,14.2]],[T.f,[0,.95,14]],[T.t-.3,[0,.95,13.8]],[T.t+.1,[-.15,-.45,9.4]],[T.e-.1,[-.15,-.45,9.2]],[T.e+.4,[0,-.3,9.6]],[TL.dur,[0,-.3,9.9]]]);
 cam.position.set(v[0],v[1]+.75,v[2]);cam.lookAt(v[0],v[1]+.55,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
