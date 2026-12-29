import {THREE,V,scene7,sfx,music,seg,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/goal.json';
const K=scene7(TL,{env:.33,exposure:1.0,cap:{n3:{size:80},n4:{size:86}}}),{scene,cam,sun,T,E,talk}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f7fd8');g.addColorStop(.6,'#a9dcff');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#a9dcff',24,60);
const key=sun([-7,12,7],2.3,'#fff3da',10);scene.add(new THREE.HemisphereLight('#e2f3ff','#4c7a3a',.7));
const gr=mesh(new THREE.PlaneGeometry(80,80),mat('#fff',{roughness:.95,map:tex(1024,1024,(c,w,h)=>{const R=rng(3);for(let i=0;i<20;i++){c.fillStyle=i%2?'#57b04a':'#4aa03f';c.fillRect(0,i*w/20,w,w/20+1)}for(let i=0;i<9000;i++){c.fillStyle=R()>.5?'rgba(255,255,255,.05)':'rgba(0,40,0,.07)';c.fillRect(R()*w,R()*h,2,5)}})}),[0,0,-20],scene);gr.rotation.x=-Math.PI/2;
const ln=(w,d,x,z)=>{const m=mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:'#f5fff0',fog:true}),[x,.01,z],scene);m.rotation.x=-Math.PI/2;m.castShadow=false};ln(30,.12,0,-4.0);ln(.12,5,-3.6,-1.5);ln(.12,5,3.6,-1.5);ln(7.3,.12,0,1);
const spot=mesh(new THREE.RingGeometry(1.55,1.7,48),new THREE.MeshBasicMaterial({color:'#ffd23f',transparent:true}),[0,.015,-3.6],scene);spot.rotation.x=-Math.PI/2;spot.scale.y=.45;spot.castShadow=false;
{const R=rng(8);for(let i=0;i<26;i++){const x=(i-13)*2.6+R(),z=-34-R()*6,s=1.6+R()*1.4;cyl(.2,.28,2,mat('#6a4a30'),[x,1,z],scene);const t=sph(s,mat(['#3f8f45','#4fa34e','#37803f'][i%3],{roughness:.95}),[x,2+s*.8,z],scene);t.castShadow=false}}
// stands
for(let r=0;r<3;r++){box(26,.8,1.2,.06,mat('#7d8bb8'),[0,.4+r*.8,-24-r*1.2],scene);const R=rng(20+r);for(let i=0;i<22;i++)sph(.33,mat(['#ff6b5a','#ffd23f','#5ff0a0','#6ab8ff','#fff'][Math.floor(R()*5)]),[-11.5+i*1.1,1.15+r*.8,-24-r*1.2],scene)}
// the goal, with the claim written on its banner
const G=new THREE.Group();scene.add(G);G.scale.setScalar(.8);const wh=mat('#fff',{roughness:.35});for(const k of[-1,1]){cyl(.075,.075,2.3,wh,[k*1.5,1.15,0],G);const b=cyl(.05,.05,2.5,wh,[k*1.5,1.1,-.55],G);b.rotation.x=-.46}const cb=cyl(.075,.075,3.15,wh,[0,2.3,0],G);cb.rotation.z=Math.PI/2;
const net=mesh(new THREE.PlaneGeometry(3,2.5),new THREE.MeshBasicMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,map:tex(600,480,(c,w,h)=>{c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;for(let i=0;i<=20;i++){c.beginPath();c.moveTo(i*30,0);c.lineTo(i*30,h);c.stroke()}for(let i=0;i<=16;i++){c.beginPath();c.moveTo(0,i*30);c.lineTo(w,i*30);c.stroke()}})}),[0,1.12,-.55],G);net.rotation.x=.46;net.castShadow=false;
const BT=['NOBODY READS','NOBODY READS BOOKS','NOBODY READS FOR FUN','NOBODY FINISHES THEM','I MEANT: FEWER PEOPLE'],bm=BT.map((s,i)=>tex(1200,240,(c,w,h)=>{c.fillStyle=i===4?'#1f9d63':'#e2364b';c.beginPath();c.roundRect(4,4,w-8,h-8,40);c.fill();c.fillStyle='#fff';let z=150;do{c.font=z+'px Lilita';z-=4}while(c.measureText(s).width>w-90);c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2+8)}));
const ban=mesh(new THREE.PlaneGeometry(3.3,.66),new THREE.MeshBasicMaterial({map:bm[0],transparent:true}),[0,2.78,.06],G);
const D=person({color:'#ff7a3c',skin:'#e9b48c',hair:'#3a2418',style:2,pants:'#2b2f55'}),M=person({color:'#8b6bff',skin:'#a86d48',hair:'#141019',style:1,pants:'#fff'});scene.add(D.g,M.g);D.g.scale.setScalar(.8);M.g.scale.setScalar(.9);
const btex=tex(512,256,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#1b1b26';for(let y=0;y<4;y++)for(let x=0;x<6;x++){c.beginPath();c.arc(x*85+(y%2)*42+20,y*64+32,17,0,7);c.fill()}});
const balls=[...Array(6)].map(()=>sph(.24,mat('#fff',{map:btex,roughness:.35}),null,scene));const pile=[[-2.0,2.2],[-2.45,2.0],[-2.25,1.7]].map(([x,z])=>sph(.24,mat('#fff',{map:btex,roughness:.35}),[x,.24,z],scene));
const conf=confetti(scene);
// shots: time, landing point, where the goal goes, which claim appears
const FT=.55,sh=[{t:-.12,to:[0,-3.9]},{t:E.m1+.05,to:[.1,-3.9]},{t:E.m2+.05,to:[1.4,-4.4]},{t:E.m3+.05,to:[-1.4,-5.4]},{t:E.m4+.05,to:[1.5,-7.2]},{t:T.m5-.35,to:[0,-4.0]}];
const re=T.c0-.42,back=T.d4-.9;
const GX=t=>{if(t<re)return kf(t,[[0,[0,0,-3.6]],[.3,[1.45,0,-3.6],'out']]);return kf(t,[[re+.01,[0,0,-3.6]],[sh[1].t+.08,[0,0,-3.6]],[sh[1].t+.5,[1.4,0,-4.1],'out'],[sh[2].t+.08,[1.4,0,-4.1]],[sh[2].t+.5,[-1.4,0,-5.1],'out'],[sh[3].t+.08,[-1.4,0,-5.1]],[sh[3].t+.5,[1.5,0,-6.9],'out'],[sh[4].t+.05,[1.5,0,-6.9]],[sh[4].t+2.2,[2.6,0,-19],'in'],[back,[2.6,0,-19]],[T.d4+.1,[0,0,-3.6],'out']])};
const moving=t=>{const a=GX(t),b=GX(Math.max(0,t-.034));return Math.hypot(a[0]-b[0],a[2]-b[2])>.012};
const cl=t=>t<T.d1+.1?0:t<T.d2+.1?1:t<T.d3+.1?2:t<T.n3+1.4?3:4;
const mv=t=>t<re?0:sh.slice(1,5).filter(s=>t>s.t+.25).length;
music('run',0,re,.9);music('think',re+.3,T.m4,.85);music('run',sh[4].t,T.n1,.8);music('think',T.n1,back,.7);music('run',back,T.m5,.8);music('win',T.m5,TL.dur,1);
sh.forEach((s,i)=>{const x=Math.max(0,s.t);sfx(x,'thud',.75,0,170);sfx(x+.05,'whoosh',.4);if(i<5)sfx(x+(i?.12:.02),'ratchet',.4,0,.36)});sfx(re-.05,'rewind',.45);['d1','d2','d3'].forEach(k=>sfx(T[k]+.1,'clunk',.55));for(let i=0;i<12;i++)sfx(sh[4].t+.2+i*.16,'step',.3*(1-i/14),.3);sfx(T.n2+.2,'bell',.3,0,880);sfx(T.n3+1.4,'ding',.4);for(let i=0;i<5;i++)sfx(back+.1+i*.18,'step',.15+.05*i);sfx(T.m5+.18,'crowd',.6);sfx(T.m5+.15,'reveal',.5);
window.hud=(c,t,text)=>{if(t>re+.3&&t<back){const n=mv(t);if(n>0){const last=sh[n].t+.25,a=t-last<.3?1+.5*(1-(t-last)/.3):1;text('GOAL MOVES: '+n,540,1500,92,'#ffd23f',a)}}
 if(t<re&&t>.35){const[x,y]=K.project(V(0,1.1,-3.9));text('MISS',x,y,130,'#ff6b5a',ease.back(clamp((t-.35)/.2)))}
 if(t>T.n2&&t<T.d4-.2){const a=clamp((t-T.n2)/.3);spot.material.opacity=a;const[x,y]=K.project(V(0,.1,-3.6));text('claim was here',x,y-70,62,'#ffd23f',ease.back(a))}};
K.expose(t=>{
 const g=GX(t),mvg=moving(t);G.position.set(g[0],mvg?.28+Math.abs(Math.sin(t*22))*.12:0,g[2]);G.rotation.z=mvg?Math.sin(t*20)*.04:0;const b=bm[cl(t)];if(ban.material.map!==b){ban.material.map=b;ban.material.needsUpdate=true}const ct=[T.d1,T.d2,T.d3,T.n3+1.3].map(x=>t-x-.1).find(x=>x>0&&x<.25);ban.scale.setScalar(ct!==undefined?1+.25*(1-ct/.25):1);
 spot.visible=t>T.n2&&t<T.d4+.2;
 const dt=talk(t,'x0','c0','d1','d2','d3','d4'),mt=talk(t,'m1','m2','m3','m4','m5'),fin=t>T.m5+.15;
 const off=t<T.m5-.45||1?1.0:1;D.g.position.set(g[0]+(mvg?0:lerp(0,off,1))*(g[0]>1?-1.6:1.6)*(mvg?0:1)*.97,mvg?Math.abs(Math.sin(t*22))*.1:0,g[2]+.55);
 D.set({t,seed:.6,talk:dt,look:[mvg?0:-.3,-.15],mood:t>T.d4-.1?1:mvg?2:-1,open:mvg?1.25:.9,arms:mvg?[2.9,2.9]:dt>0?[1.3+dt*.4,.4]:[.35,.35],mw:t>T.d4?1.5:1.1});
 const ns=sh.find(s=>t>s.t-.4&&t<s.t+.35),kick=ns?Math.sin(clamp((t-ns.t+.4)/.75)*Math.PI):0;const nar=t>T.n1&&t<back+.3;
 M.g.position.set(-1.05,fin?Math.abs(Math.sin(t*9))*.35:kick*.12,1.7);const face=ns||fin&&t<T.m5+.4?1:0;const tw=ns?ease.io(clamp((t-ns.t+.4)/.2)):t<re?1:0;const lastS=sh.filter(s=>t>=s.t+.35).pop(),sb=lastS?1-ease.io(clamp((t-lastS.t-.35)/.25)):0;M.g.rotation.set(-kick*.25,Math.max(tw,sb)*2.75+.35,0);
 M.set({t,seed:1.5,talk:mt,look:nar?[.5,.3]:[.6,.1],mood:fin?2:nar?0:1,arms:fin?[2.6,2.6]:kick>.1?[.9,1.4]:mt>0?[.3,1.4+mt*.4]:[.3,.3],open:fin?1.2:1,mw:fin?1.7:1.2});
 balls.forEach((o,i)=>{const s=sh[i],k=(t-s.t)/FT;const redo=i===0&&t>re;o.visible=!redo&&(k>-.8&&k<0?true:k>=0&&(i===5||k<3.2))&&!(i>0&&t<re);const p0=[-.55,.24,1.2];if(k<0)o.position.set(...p0);else{const u=Math.min(k,1),x=lerp(p0[0],s.to[0],u),z=lerp(p0[2],s.to[1],u);const roll=k>1&&i<5?(k-1)*FT*7*Math.exp(-(k-1)*.4):0;o.position.set(x,.24+(k<1?4*u*(1-u)*.95+(i===5?u*.5:0):i===5?.74*Math.max(0,1-(k-1)*1.6)**2:Math.abs(Math.sin((k-1)*4))*.35*Math.exp(-(k-1)*1.4)),z-roll)}o.rotation.x=-t*13*(k>0&&k<3?1:0)});
 conf(t-T.m5-.2,[0,1.6,-3]);
 const p=kf(t,[[0,[0,1.55,6.6,0]],[re,[0,1.6,7.0,0]],[re+.05,[0,1.6,7.6,0]],[T.d1,[.1,1.6,7.2,0]],[T.d2,[-.1,1.6,7.0,0]],[T.d3,[.1,1.65,6.7,0]],[sh[4].t+.3,[.1,1.7,6.6,0]],[T.n1+.8,[.3,1.8,6.9,0]],[T.n2+.4,[0,1.6,7.4,0]],[T.d4-.6,[0,1.6,7.2,0]],[T.d4+.2,[0,1.55,7.0,0]],[T.m5,[0,1.6,6.6,0]],[TL.dur,[0,1.7,6.0,0]]]);
 const[sx,sy]=fin&&t<T.m5+.5?shake(t,.05,60):[0,0];cam.position.set(p[0]+sx,p[1]+1.0+sy,p[2]);cam.lookAt(p[0]*.8,1.75,-3.5);cam.fov=52;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 key.position.set(-7,12,5);key.target.position.set(0,0,-3);
});
