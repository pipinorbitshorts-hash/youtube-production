import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/doors3.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#401233');const key=sun([-4,9,10],2.0,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#ffdcec','#5a2348',.65));
mesh(new THREE.PlaneGeometry(26,24),mat('#a3345f',{roughness:.9}),[0,3,-3.2],scene);const fl=mesh(new THREE.PlaneGeometry(26,16),mat('#5b1c42',{roughness:.4}),[0,-3.4,1],scene);fl.rotation.x=-Math.PI/2;
for(let i=-6;i<=6;i++){const b=box(.5,24,.05,.02,mat(i%2?'#b43d6c':'#94305a'),[i*1.05,3,-3.16],scene);b.castShadow=false}
const DX=[-1.62,0,1.62],DY=-1.35,DH=2.9,DW=1.24,DC=['#2f9be0','#28b57a','#f08a2c'];
box(5.5,.3,1.3,.08,mat('#ffc93a',{metalness:.4,roughness:.3}),[0,DY-.15,-2.1],scene);box(5.5,.42,.5,.1,mat('#ffc93a',{metalness:.4,roughness:.3}),[0,DY+DH+.3,-2.15],scene);
const duck=par=>{const g=new THREE.Group();par.add(g);const y=mat('#ffd52e',{roughness:.4});const b=sph(.34,y,[0,.3,0],g);b.scale.set(.95,.78,1.15);sph(.23,y,[0,.7,.14],g);const k=sph(.1,mat('#ff7a1f'),[0,.66,.38],g);k.scale.set(1.3,.5,1);for(const s of[-1,1]){sph(.045,mat('#14121f'),[s*.1,.78,.33],g);const w=sph(.18,y,[s*.3,.34,-.02],g);w.scale.set(.4,.7,1.1)}return g};
const prize=par=>{const g=new THREE.Group();par.add(g);const m=mat('#ffcf3f',{metalness:.7,roughness:.2});cyl(.26,.3,.14,mat('#3a2150'),[0,.07,0],g);cyl(.06,.11,.34,m,[0,.3,0],g);const c=mesh(new THREE.LatheGeometry([[.05,0],[.2,.06],[.32,.28],[.36,.6],[.32,.6],[.27,.3],[.05,.1]].map(q=>new THREE.Vector2(...q)),32),m,[0,.42,0],g);for(const s of[-1,1]){const h=mesh(new THREE.TorusGeometry(.15,.035,10,24),m,[s*.4,.75,0],g)}return g};
const D=DX.map((x,i)=>{const g=new THREE.Group();g.position.set(x,DY,-2.05);scene.add(g);box(DW+.24,DH+.16,.12,.05,mat('#fff3dc'),[0,DH/2+.04,-.12],g);box(DW,DH,.08,.02,mat('#2a0f26'),[0,DH/2,-.03],g);const h=new THREE.Group();h.position.set(-DW/2,0,.1);g.add(h);const pm=mat(DC[i],{roughness:.4,transparent:true});box(DW,DH-.04,.1,.04,pm,[DW/2,DH/2,0],h);const nm=new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,map:tex(256,256,(c,w)=>{c.font='220px Lilita';c.textAlign='center';c.textBaseline='middle';c.lineWidth=26;c.lineJoin='round';c.strokeStyle='#14121f';c.strokeText(i+1,128,140);c.fillStyle='#fff';c.fillText(i+1,128,140)})});const n=mesh(new THREE.PlaneGeometry(.95,.95),nm,[DW/2,DH*.6,.06],h);n.castShadow=false;const kn=sph(.075,mat('#ffd23f',{metalness:.6,roughness:.25}),[DW-.14,DH*.42,.1],h);
 const du=duck(g),pr=prize(g);for(const q of[du,pr]){q.position.set(0,.18,.28)}return{g,h,pm,nm,du,pr}});
const HOST=person({color:'#2b2f6b',skin:'#f0c39c',hair:'#2a1a14',style:0}),MIA=person({color:'#ffd23f',skin:'#a9714c',hair:'#191319',style:1});for(const[p,x]of[[HOST,-1.5],[MIA,1.3]]){scene.add(p.g);p.g.position.set(x,-3.45,.9);p.g.scale.setScalar(.86)}{const m=mat('#ff4f6a');for(const s of[-1,1]){const c=mesh(new THREE.ConeGeometry(.12,.2,4),m,[s*.12,1.33,.33],HOST.b);c.rotation.z=s*Math.PI/2}}
const hd=duck(scene),hp=prize(scene);const conf=confetti(scene);
const re=E.a+.2,o3=T.d+2.55,win=T.r+.3,cs=[T.x-.15,T.y-.1,T.z-.1],end=T.w-.15,HO=[1,2,1]; // which door the host opens when the prize is behind 1, 2, 3 (in the first case either would do)
const mark=mesh(new THREE.ConeGeometry(.2,.34,4),new THREE.MeshBasicMaterial({color:'#ffd23f',toneMapped:false}),null,scene);mark.rotation.x=Math.PI;mark.castShadow=false;
music('win',0,re,.75);music('funk',re,T.d,.85);music('think',T.d,E.q,.8);music('tense',E.q,T.r,.95);music('think',T.r+1.3,T.w,.85);music('win',T.w,T.e,.8);music('funk',T.e,TL.dur,.85);
sfx(.05,'crowd',.45);sfx(.1,'reveal',.4);sfx(re,'whoosh',.35);sfx(T.b+.3,'pop',.3,-.3);sfx(T.b+.5,'pop',.3);sfx(T.b+.7,'pop',.3,.3);sfx(T.c+.35,'ding',.35,-.3);sfx(o3,'creak',.45,.3);sfx(o3+.45,'quack',.5,.3);ticks(E.q+.15,3);sfx(T.r,'whoosh',.35);sfx(win,'creak',.4);sfx(win+.35,'ding',.6);sfx(win+.4,'crowd',.35);cs.forEach((t,i)=>{sfx(t,'whoosh',.3);sfx(t+.95,'creak',.3,i===1?.3:0);sfx(t+1.5,i?'ding':'buzz',.4)});sfx(T.w+.7,'ding',.45);sfx(T.e+1.0,'quack',.5,.2);sfx(E.e+.2,'crowd',.3);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,290,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22)),P=(x,y,z=-1.9)=>K.project(V(x,y,z));
 const pill=(s,X,Y,bg,k,z=58)=>{if(k<=0)return;c.save();c.translate(X,Y);c.scale(k,k);c.font=z+'px Lilita';const w=c.measureText(s).width+56;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-52,w+16,104,34);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-44,w,88,28);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 if(t>T.q&&t<T.r){const p=P(DX[0],DY+.35),q=P(DX[1],DY+.35);pill('STAY',p[0],p[1],'#e8465a',a(T.q+.5));pill('SWITCH',q[0],q[1],'#16b36a',a(T.q+1.1),52)}
 if(t>cs[0]&&t<T.e-.1){const L=[['1','LOSES','#e8465a'],['2','WINS','#16b36a'],['3','WINS','#16b36a']];L.forEach(([n,s,col],i)=>pill(s,205+i*335,1640,col,a(cs[i]+1.5),62));if(t<T.w+.6)text('IF SHE SWITCHES',540,1760,72,'#fff',a(cs[0]+.2))}
 if(t>T.w+.6&&t<T.e-.1)text('2 OUT OF 3',540,1780,120,'#ffd23f',a(T.w+.6))};
K.expose(t=>{const hook=t<re,cases=t>cs[0]&&t<end+0,ci=t<cs[1]?0:t<cs[2]?1:2,fin=t>=end;
 // door state: open amounts, how see-through, and what stands behind each one
 let op=[0,0,0],al=[1,1,1],pz=1,pick=-1;
 if(hook){op=[0,1,1];pick=1}else if(t<cs[0]){op=[0,ease.io(seg(t,win,win+.5)),ease.io(seg(t,o3,o3+.55))];pick=t>T.c+.3?(t>T.r+.05?1:0):-1}
 else if(cases){const c0=cs[ci],k=ease.io(seg(t,c0+.95,c0+1.35));op[HO[ci]]=k;const g=ease.io(seg(t,c0,c0+.3));al=[0,1,2].map(i=>lerp(1,.24,g));pz=ci;const sw=ease.io(seg(t,c0+1.35,c0+1.65));pick=sw<.5?0:3-HO[ci]}
 else{op=[0,1,1];pick=-1}
 D.forEach((d,i)=>{d.h.rotation.y=-op[i]*1.95;d.pm.opacity=al[i];d.pm.depthWrite=al[i]>.9;d.nm.opacity=al[i]>.9?1:.75;const see=op[i]>.02||al[i]<.95;d.pr.visible=see&&i===pz&&!(hook||fin&&i===1);d.du.visible=see&&i!==pz&&!(fin&&t>T.e-.1&&i===2);for(const q of[d.du,d.pr])q.rotation.y=Math.sin(t*1.5+i)*.25;d.g.position.y=DY+(t>T.b+.2&&t<T.b+1.1?Math.max(0,Math.sin((t-T.b-.25-i*.18)*9))*.12*(t-T.b-.25-i*.18<.35?1:0):0)});
 mark.visible=pick>=0&&!hook;if(pick>=0){mark.position.set(DX[pick],DY+DH+.85+Math.sin(t*6)*.07,-1.8);mark.rotation.y=t*2}
 const has=hook||fin;hp.visible=has;hp.position.set(1.3-.95,-2.75,1.6);hp.scale.setScalar(.8);hd.visible=fin&&t>T.e+.7;hd.position.set(2.1,-2.75,1.55);hd.scale.setScalar(.85*ease.back(seg(t,T.e+.7,T.e+1.0)));
 const mt=talk(t,'e'),show=t>o3-.3&&t<T.q;
 HOST.set({t,seed:.5,talk:hook||fin?0:talk(t,'b','c','d','q'),look:hook||fin?[.8,.1]:t>T.d&&t<T.q?[.6,.6]:cases?[.3,.7]:[.2,.2],mood:t>T.e+.8?2:1,open:t>T.e+.8?1.3:1,arms:show?[.3,2.2]:t>T.b&&t<T.c?[1.7,1.7]:[.3,.3],turn:.2});
 const joy=hook||(t>win+.3&&t<T.x-.2);MIA.set({t,seed:1.4,talk:mt,look:hook||fin?[-.1,.1]:cases?[-.4,.75]:t>T.q&&t<T.r?[Math.sin(t*3)*.8-.3,.6]:[-.5,.6],mood:t>o3+.4&&t<T.q?2:1,open:joy?1.2:1,mh:joy?1.1:undefined,arms:has?[.75,t>T.e+.7?.75:.3]:joy?[2.5,2.5]:t>T.c+.2&&t<T.d?[2.2,.3]:[.3,.3],fwd:has?[.9,.9]:[0,0],turn:-.15});MIA.g.position.y=-3.45+(joy?Math.abs(Math.sin(t*8))*.14:0);
 conf(hook?t:t>win+.3&&t<cs[0]?t-win-.3:-1,[.6,-.5,.5]);
 const v=kf(t,[[0,[.7,-1.0,8.6]],[re-.05,[.7,-1.0,8.3]],[re+.4,[0,.2,12.2]],[T.c,[0,.2,11.9]],[T.d,[0,.2,11.7]],[o3+.4,[.3,.25,10.8]],[T.q,[0,.2,11.4]],[T.r,[0,.2,11]],[win+.5,[0,.2,11]],[cs[0]+.3,[0,.05,11.9]],[end,[0,.05,11.7]],[T.e-.1,[0,.05,11.6]],[T.e+.4,[.75,-1.0,8.8]],[TL.dur,[.75,-1.0,8.4]]]);
 cam.position.set(v[0],v[1]+.5,v[2]+.4);cam.lookAt(v[0],v[1]+.45,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
