import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,tex,confetti,stud,runner} from './kit7.js';
import TL from '../tl/door.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff8f6b');g.addColorStop(.5,'#ffc27a');g.addColorStop(1,'#fff0b8');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#ffd08c',24,60);
const key=sun([-6,12,10],2.1,'#fff0d8',12);scene.add(new THREE.HemisphereLight('#fff2dc','#a0603c',.7));
// floor: tiles 1 unit long from x=-7 to 9, a wall at 9
const X0=-8,XW=5.5;const WG=new THREE.Group(),FG=new THREE.Group();scene.add(WG,FG);for(let i=0;i<26;i++)for(let j=0;j<3;j++)box(.98,.5,.98,.05,stud((i+j)%2?'#39b59a':'#2f9f8c'),[X0+(i<14?0:-.5)+.5+i,-.25,(j-1)],i<14?scene:FG);
for(let y=0;y<5;y++)for(let j=0;j<3;j++)box(.7,.98,.98,.06,stud((y+j)%2?'#7a5cc9':'#6a4bb8'),[XW+.35,.49+y*.98,(j-1)],WG);
{const R=rng(8);for(let i=0;i<30;i++){const s=sph(1.2+R()*1.6,mat('#ffe9cf',{roughness:1}),[(R()-.5)*44,-7-R()*3,-12+R()*14],scene);s.castShadow=false}for(let i=0;i<14;i++)box(1.2+R()*1.6,1+R()*2.4,1.2,.1,stud(['#ff6f91','#5b8cff','#ffd23f','#8f7bff'][i%4]),[-14+i*2.4,-3+R()*8,-8-R()*5],scene)}
const DOOR=(col,dark)=>{const g=new THREE.Group();scene.add(g);const f=mat(dark,{roughness:.5});const b=new THREE.Group();g.add(b);for(const k of[-1,1])box(.22,2.0,.16,.04,f,[0,1.3,k*.62],b);box(.24,.18,1.42,.05,f,[0,2.36,0],b);box(.24,.12,1.42,.04,f,[0,.36,0],b);const hg=new THREE.Group();hg.position.set(0,1.32,-.54);b.add(hg);box(.12,1.82,1.06,.05,mat(col,{roughness:.45}),[0,0,.53],hg);for(const y of[-.42,.42])box(.15,.6,.74,.04,mat(dark,{roughness:.5}),[0,y,.53],hg);for(const s of[-1,1])sph(.08,mat('#ffd23f',{metalness:.6,roughness:.25}),[s*.12,0,.92],hg);
 // two eyes above the frame, and two legs
 const ey=[-1,1].map(k=>{const e=new THREE.Group();e.position.set(-.1,2.62,k*.24);b.add(e);sph(.2,mat('#fff'),null,e);const p=sph(.1,mat('#14121f'),[-.14,0,0],e);e.userData.p=p;return e});const lg=[-1,1].map(k=>{const l=new THREE.Group();l.position.set(0,.36,k*.4);g.add(l);cyl(.07,.07,.34,f,[0,-.14,0],l);box(.34,.13,.22,.05,mat('#ff5a4a'),[.05,-.3,0],l);return l});
 return{g,b,hg,set({x,t,mv=0,fear=0,open=0,turn=0}){g.position.set(x,0,0);g.rotation.y=turn;const s=t*(9+mv*9);lg.forEach((l,i)=>l.rotation.z=mv?Math.sin(s+i*Math.PI)*.7:0);b.position.y=mv?Math.abs(Math.sin(s))*.08:0;b.rotation.z=mv?-.09*mv:fear?Math.sin(t*46)*.02:0;hg.rotation.y=-open*1.9;ey.forEach(e=>{const u=fear?1.25:1;e.scale.setScalar(u);e.userData.p.position.set(-.14,fear?.03:0,.03*Math.sin(t*1.3))})}}};
const D=DOOR('#ff9f2e','#a84a18'),D2=DOOR('#4aa8ff','#1f4f9e');
const R=runner(scene,'#ff4f5e','#b81f3a','#ffd23f'),B=runner(scene,'#3d8bff','#1f3f9e','#7dffcf');const SC=.78;R.A.scale.setScalar(SC);B.A.scale.setScalar(SC);const conf=confetti(scene);
// the door keeps exactly GAP ahead of whoever is walking at it, until the wall stops it
const GAP=2.6,DMAX=4.95;const rs=T.b-.25;const s1=T.b+.55,s2=T.c+.2,s3=T.d-.1;
const S=-6.2,Q=-.15; // start, and the place where Red gives up
const red=t=>t<rs?lerp(-3.2,.4,seg(t,0,rs-.35)):kf(t,[[rs,[S]],[s1,[S]],[s1+1.15,[S+3.3]],[s2,[S+3.3]],[E.c+.35,[Q]]],x=>x)[0];
const bs=T.s-.05,bw=T.g+1.5;const X1=DMAX-GAP; // Blue arrives where the door is pinned
const blue=t=>t<T.q-.2?null:t<T.q+.9?lerp(-7.2,-2.1,seg(t,T.q-.2,T.q+.9)):t<bs?-2.1:lerp(-2.1,DMAX-.95,seg(t,bs,bw));
const lead=t=>{const r=red(t);if(t<T.q+.9)return r;const b=blue(t);return Math.max(r,b)};const doorX=t=>Math.min(DMAX,lead(t)+GAP);const pin=(()=>{for(let t=bs;t<bw;t+=.02)if(doorX(t)>=DMAX)return t;return bw})();
const op=bw+.1,thr=T.h+99;const rg=T.h+1.15,re=T.e+.15,rt=T.e+1.35; // Red runs up and through the open door
music('run',0,rs,.9);music('funk',rs,T.q,.85);music('tense',T.q,T.r-.05,.95);music('think',T.r,bs,.85);music('run',bs,op,.8);music('win',op,T.h,.85);music('funk',T.h,TL.dur,.9);
for(let x=.05;x<rs-.4;x+=.17){sfx(x,'step',.28,-.1);sfx(x+.08,'step',.25,.2)}sfx(rs-.02,'respawn',.4);for(let x=s1;x<s1+1.1;x+=.14){sfx(x,'step',.3,-.2);sfx(x+.07,'step',.27,.2)}for(let x=s2;x<E.c+.3;x+=.42)sfx(x,'click',.3,-.2);sfx(T.d+.2,'droop',.35);ticks(E.q+.15,3);sfx(T.r+1.5,'reveal',.45);for(let x=bs;x<bw;x+=.34){sfx(x,'step',.32,-.2);if(x<pin)sfx(x+.1,'step',.28,.2)}sfx(pin,'thud',.75,.3);sfx(pin+.12,'boing',.35,.3);sfx(op,'creak',.5,.3);sfx(op+.3,'ding',.5);sfx(op+.35,'crowd',.35);for(let x=rg;x<rt;x+=.17)sfx(x,'step',.28);sfx(rt+.5,'reveal',.3);for(let x=E.e+.35;x<TL.dur-.2;x+=.15)sfx(x,'step',.27,.4);sfx(E.e+.35,'whoosh',.4,.3);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,300,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));const P=(x,y,z=0)=>K.project(V(x,y,z));
 if(t>T.q+.5&&t<T.r){const q=P((lead(t)+doorX(t))/2,0,1.5);text('same gap',q[0],q[1]+80,66,'#fff',a(T.q+.6))}
 if(t>T.r+1.45&&t<bs+.1){const q=P(XW,4.1,0);text('WALL',Math.min(q[0]+10,930),q[1]-60,96,'#c9a8ff',a(T.r+1.45))}
 if(t>pin&&t<T.g+1.6){const q=P(DMAX,3.2);text('BONK',Math.min(q[0]-60,850),q[1]-40,100,'#ffd23f',a(pin))}
 if(t>T.h+.1&&t<rg+.35){const p=P(Q,2.0,0),q=P(X1,0,1.4);text('RED QUIT HERE',Math.max(p[0],300),p[1]-70,62,'#ff5a5a',a(T.h+.1));}};
const mark=box(.12,.04,3,.01,mat('#ff3b4a'),[Q+.35,.02,0],scene);const mk2=box(.12,.04,3,.01,mat('#ffd23f'),[X1+.35,.02,0],scene);
K.expose(t=>{const r0=red(t),b0=blue(t);let dx=doorX(t),mv=clamp((doorX(t+.03)-doorX(t-.03))/.06/4);
 const o=ease.io(seg(t,op,op+.45));const afterR=t>rg;let rx=r0,rz=t>T.q-.6&&!afterR?lerp(0,-.75,ease.io(seg(t,T.q-.7,T.q-.2))):t>=T.q?-.75:0,rrun=clamp((red(t+.04)-red(t-.04))/.08/3);
 if(afterR){const u=seg(t,rg,rt);rx=lerp(Q,DMAX+.0,u);rz=lerp(-.75,0,ease.io(clamp(u*1.5)));rrun=u<1?1:0}
 // through the door, the next room: same floor again, so the picture jumps to the far side
 const nxt=t>rt;D.set({x:nxt?-3.4:dx,t,mv:t<pin&&mv>.05?mv:0,fear:t>pin&&t<op+.5,open:nxt?1:o});D.g.visible=true;
 const u2=t-(E.e+.35),d2=nxt?(u2<0?.6:.6+4.6*u2):0;D2.g.visible=nxt;D2.set({x:d2,t,mv:u2>0?1:0,fear:u2<=0&&t>E.e});
 if(nxt){rx=lerp(-3.4,-2.2,ease.out(seg(t,rt,rt+.4)))+(u2>.15?4.2*(u2-.15):0);rz=0;rrun=u2>.15||t<rt+.35?1:0}
 const quit=t>T.d-.05&&t<T.h;R.A.visible=!(t>rs-.25&&t<rs);R.A.position.set(rx,0,rz);R.A.rotation.y=Math.PI/2*(quit&&t>T.q-.7?.45:.8);const sneak=t>s2&&t<E.c+.3;R.pose({t,run:sneak?.55:rrun>.05?(rrun>.8?2:1):0,arms:sneak?.35:0,seed:.3,look:sneak?[0,-.4]:nxt&&u2<0?[0,.1]:[.2,.1],open:nxt&&u2<.4?1.45:t>pin&&t<T.h?1.3:1,mh:nxt&&u2<.4?1.3:quit?.25:undefined,nod:quit&&t<T.q?.35:sneak?.15:0});if(sneak)R.A.position.y=-.02+Math.abs(Math.sin(t*7.5))*.05;
 B.A.visible=b0!==null&&!nxt;if(b0!==null){const w=t<T.q+.9||t>bs&&t<bw;B.A.position.set(t>T.h+.2?lerp(DMAX-.95,DMAX-1.6,ease.io(seg(t,T.h+.2,T.h+.7))):b0,0,t>T.h+.2?lerp(0,1,ease.io(seg(t,T.h+.2,T.h+.7))):0);B.A.rotation.y=Math.PI/2*(t>op+.4?.25:.8);B.pose({t,run:w?1:0,arms:t>op+.3&&t<T.h?.95:0,seed:1.5,look:t>T.q+1&&t<bs?[.5,.25]:[.1,.1],nod:t>E.q&&t<T.r?.08*Math.sin(t*5):0,mw:t>op?1.5:1,mh:t>op?.8:undefined});if(t>op+.4&&t<T.h)B.A.position.y=Math.abs(Math.sin(t*8))*.18}
 mark.visible=mk2.visible=t>T.h+.05&&!nxt;conf(t>op&&t<T.h+1?t-op-.1:-1,[DMAX-1,1,.5]);
 const m=(lead(t)+doorX(t))/2;const f=t<rs?[(red(t)+doorX(t))/2+.05,1.55,9]:kf(t,[[rs,[S+1.35,1.5,9]],[s1,[S+1.35,1.5,8.8]],[s1+1.15,[S+4.6,1.5,9]],[s2,[S+4.6,1.5,8.6]],[E.c+.35,[Q+1.35,1.5,8.4]],[T.d+.6,[Q+1.3,1.45,7.8]],[T.q-.2,[Q+1.3,1.45,7.8]],[T.q+.9,[1.5,2.3,20.5]],[T.r-.1,[1.6,2.3,20]],[T.r+1.5,[4.4,2.0,11.5]],[bs-.1,[4.4,2.0,11.3]],[bs+.7,[1.7,2.1,18.5]],[pin,[4.0,1.8,10.5]],[bw,[4.5,1.7,8.8]],[T.h-.1,[4.5,1.7,8.6]],[T.h+.5,[2.5,1.9,14.6]],[rg+.2,[2.5,1.9,14.4]],[rt-.02,[4.6,1.7,8.8]]]);
 WG.visible=!nxt;FG.visible=nxt;const g=nxt?[(R.A.position.x+d2)/2-.05,1.55,lerp(9.6,11.2,ease.io(seg(t,E.e,TL.dur)))]:f;
 cam.position.set(g[0]-g[2]*.3,g[1]+g[2]*.17,g[2]*.98);cam.lookAt(g[0],g[1]+.45,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();key.position.set(g[0]-6,12,10);key.target.position.set(g[0],0,0);key.target.updateMatrixWorld();
});
