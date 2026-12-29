import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/show.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#0f1440');const key=sun([-4,9,10],2.0,'#fff0dc',8);scene.add(new THREE.HemisphereLight('#a9b8ff','#2d2360',.55));
const fl=mesh(new THREE.PlaneGeometry(20,16),mat('#27308a',{roughness:.35}),[0,-3.6,1],scene);fl.rotation.x=-Math.PI/2;mesh(new THREE.PlaneGeometry(20,20),mat('#1c2470',{roughness:.9}),[0,3,-3.2],scene);
for(let i=0;i<7;i++){const r=mesh(new THREE.TorusGeometry(4.4+i*.62,.07,8,80,Math.PI),new THREE.MeshStandardMaterial({color:'#5a7bff',emissive:i%2?'#ff4fa0':'#4f7bff',emissiveIntensity:.8}),[0,-2.2,-3.0],scene);r.castShadow=false}
// scoreboard
const BD=new THREE.Group();BD.position.set(0,.98,-1.4);BD.scale.setScalar(.9);scene.add(BD);box(5.6,3.15,.3,.16,mat('#ffb52e',{roughness:.35}),[0,0,0],BD);
const cv=document.createElement('canvas');cv.width=1080;cv.height=594;const g=cv.getContext('2d'),ct=new THREE.CanvasTexture(cv);ct.colorSpace=THREE.SRGBColorSpace;ct.anisotropy=8;const sc=mesh(new THREE.PlaneGeometry(5.3,2.915),new THREE.MeshBasicMaterial({map:ct,toneMapped:false}),[0,0,.17],BD);sc.castShadow=false;
const P=[{n:'MAYA',c:'#ff6fa5',x:-1.55,o:{color:'#ff5f98',skin:'#c98a62',hair:'#2b1712',style:1}},{n:'THEO',c:'#5ab4ff',x:0,o:{color:'#3f9dff',skin:'#f2bd97',hair:'#8a4b22',style:0}},{n:'RIX',c:'#7be36b',x:1.55,o:{color:'#57c94a',skin:'#8a5a3c',hair:'#1a1216',style:2}}];
P.forEach((p,i)=>{p.m=person(p.o);p.m.g.position.set(p.x,-3.15,.9);p.m.g.scale.setScalar(.76);scene.add(p.m.g);const d=new THREE.Group();d.position.set(p.x,-3.6,1.7);d.scale.setScalar(.82);scene.add(d);box(1.55,1.5,.8,.12,mat(p.c,{roughness:.4}),[0,.75,0],d);
 const l=mesh(new THREE.PlaneGeometry(1.35,.5),new THREE.MeshBasicMaterial({transparent:true,map:tex(540,200,(c,w,h)=>{c.fillStyle='#10153f';c.beginPath();c.roundRect(4,4,w-8,h-8,44);c.fill();c.fillStyle='#fff';c.font='130px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(p.n,w/2,h/2+8)})}),[0,.95,.42],d);l.castShadow=false;
 cyl(.3,.34,.12,mat('#e8ecff',{metalness:.4,roughness:.3}),[0,1.55,0],d);p.b=mesh(new THREE.SphereGeometry(.24,32,20,0,7,0,1.57),new THREE.MeshStandardMaterial({color:'#ff3b3b',emissive:'#ff2020',emissiveIntensity:.15,roughness:.25}),[0,1.6,0],d)});
const tro=new THREE.Group();scene.add(tro);{const m=mat('#ffc928',{metalness:.75,roughness:.22});const c=mesh(new THREE.SphereGeometry(.36,32,24,0,7,1.45,1.7),m,[0,.72,0],tro);m.side=THREE.DoubleSide;cyl(.36,.36,.05,m,[0,.76,0],tro);cyl(.06,.1,.3,m,[0,.25,0],tro);cyl(.26,.3,.14,mat('#5a3517'),[0,.07,0],tro);for(const k of[-1,1])mesh(new THREE.TorusGeometry(.17,.04,10,24),m,[k*.4,.6,0],tro)}
const conf=confetti(scene);
// timeline of what the board shows
const tb=T.norm+1.55,tr=T.norm+2.55,tw=T.norm+3.35,rs=T.rule-.1,mb=T.miss+.25,mw=T.miss+1.35,dr=T.drop+.15;
const score=(i,t)=>{if(t<T.sc+.25)return i===0?90:i===1?70:45;if(i===1&&t>=tr&&t<rs)return Math.round(lerp(70,100,ease.out(seg(t,tr,tr+.45))));if(i===0&&t>=dr-.15)return Math.round(lerp(90,60,ease.out(seg(t,dr-.15,dr+.5))));if(i===2&&t>=T.rix+1.0&&t<E.rix+.25)return 75;return[90,70,45][i]};
const rule2=t=>t<T.sc-.1||t>=T.rule+1.0;
const winner=t=>t<T.sc-.1?1:t>=tw&&t<rs?1:t>=T.win-.1?0:-1;
const hlRow=t=>t>=T.theo&&t<E.theo+.1?1:t>=T.rix&&t<E.rix+.3?2:t>=T.maya&&t<T.drop?0:t>=T.norm&&t<rs?1:-1;
const Yp=[0,0,0];
function rankY(t){const r=[0,1,2].map(i=>({i,s:score(i,t)})).sort((a,b)=>b.s-a.s||a.i-b.i);const o=[];r.forEach((x,k)=>o[x.i]=k);return o}
function smooth(t){let y=[0,0,0];const n=8;for(let k=0;k<n;k++){rankY(t-k*.045).forEach((v,i)=>y[i]+=v/n)}return y}
function board(t){g.fillStyle='#10153f';g.fillRect(0,0,1080,594);const y=smooth(t),rk=rankY(t),w=winner(t),h=hlRow(t),r2=rule2(t);
 g.textBaseline='middle';g.textAlign='left';g.font='46px Lilita';const ch=clamp((t-T.rule-1.0)/.25);
 g.fillStyle=r2?'#ffd23f':'#8fa3ff';g.beginPath();g.roundRect(30,22,1020,86,26);g.fill();g.fillStyle='#10153f';g.textAlign='center';g.font='56px Lilita';g.fillText(r2?'PRIZE GOES TO: 2ND PLACE':'PRIZE GOES TO: 1ST PLACE',540,68);
 if(ch>0&&ch<1){g.fillStyle=`rgba(255,255,255,${1-ch})`;g.fillRect(0,0,1080,594)}
 P.forEach((p,i)=>{const yy=130+y[i]*150,pz=rk[i]===(r2?1:0);g.fillStyle=i===w?'#ffd23f':i===h?'#3b4bb8':'#1e2768';g.beginPath();g.roundRect(30,yy,1020,136,28);g.fill();if(pz){g.lineWidth=9;g.strokeStyle='#ffd23f';g.stroke()}
  g.textAlign='left';g.font='64px Lilita';g.fillStyle=i===w?'#10153f':pz?'#ffd23f':'#8b98dd';g.fillText(['1ST','2ND','3RD'][rk[i]],62,yy+72);g.fillStyle=i===w?'#10153f':p.c;g.font='86px Lilita';g.fillText(p.n,240,yy+73);g.textAlign='right';g.fillStyle=i===w?'#10153f':'#fff';g.font='104px Lilita';g.fillText(score(i,t),1010,yy+74);
  if(pz&&w<0){g.textAlign='center';g.font='44px Lilita';g.fillStyle='#ffd23f';g.fillText('PRIZE',700,yy+72)}if(i===w){g.textAlign='center';g.font='64px Lilita';g.fillText('WINS',680,yy+73)}});ct.needsUpdate=true}
music('funk',0,T.rule,.85);music('tense',T.rule+1,T.theo,.8);music('think',T.theo,E.maya,.85);music('tense',E.maya,T.miss,.9);music('think',T.miss,T.win-.1,.7);music('win',T.win-.1,TL.dur,1);
sfx(.02,'reveal',.4);[0,1,2].forEach(i=>sfx(T.sc+[.35,1.3,2.0][i],'pop',.4,[-.5,0,.5][i],i));sfx(T.pm+.2,'coin',.35);sfx(T.pm+1.2,'buzz',.3);sfx(tb,'thud',.6);sfx(tb+.05,'bell',.45,0,700);sfx(tr,'ding',.5);sfx(tr+.1,'whoosh',.35);sfx(tw,'crowd',.4);sfx(rs-.1,'rewind',.35);sfx(T.rule+1.0,'clunk',.8);sfx(T.rule+1.05,'reveal',.45);sfx(T.theo+1.6,'boing',.35);sfx(T.rix+1,'ding',.35,.4);ticks(E.maya+.05,2);sfx(mb,'thud',.7,-.3);sfx(mb+.05,'bell',.45,-.3,700);sfx(mw,'buzz',.55,-.2);sfx(dr,'droop',.5);sfx(dr+.35,'whoosh',.4);sfx(T.win-.1,'reveal',.5);sfx(T.win,'crowd',.5);sfx(E.win+.35,'boing',.35);
window.hud=(c,t,text)=>{const D=v=>K.project(v);countdown(c,t,E.maya+.05,2,540,1200,text,85);
 const bub=(i,s,col,t0,t1,dy=0)=>{if(t<t0||t>t1)return;const[x,y]=D(V(P[i].x,-.82+dy,.9));text(s,clamp(x,170,900),y,96,col,ease.back(clamp((t-t0)/.2)))};
 bub(1,'+30','#5ff0a0',tr,tr+1.1);bub(0,'−30','#ff6b5a',dr-.15,T.win-.2);bub(2,'+30','#5ff0a0',T.rix+1,E.rix+.2);bub(0,'WRONG!','#ff6b5a',mw,dr-.2);bub(0,'?','#ffd23f',T.maya+.3,T.miss-.1);bub(1,'NOPE','#ffd23f',T.theo+1.6,E.theo+.05)};
K.expose(t=>{
 board(Math.floor(t*30)/30);
 const press=(i)=>{const t0=i===1?tb:i===0?mb:99;const u=t-t0;return u>-.18&&u<.45?Math.sin(clamp((u+.18)/.63)*Math.PI):0};
 P.forEach((p,i)=>{const pr=press(i),lit=(i===1&&t>tb&&t<rs)||(i===0&&t>mb&&t<T.win-.2);p.b.material.emissiveIntensity=lit?1.8:.12;p.b.scale.y=pr>.75?.6:1;
  const w=winner(t)===i;let o={t,seed:.6+i*.8,look:[0,.15],mood:1,arms:[.25,.25],fwd:[0,0]};
  if(w)o={...o,arms:[2.6+Math.sin(t*14)*.2,2.6-Math.sin(t*14)*.2],talk:.35,mood:2,mw:1.6};
  else if(i===1&&t>T.theo&&t<E.rix)o={...o,arms:[-.35,-.35],fwd:[-.3,-.3],look:[Math.sin(t*3)*.8,-.2],mood:0};
  else if(i===2&&t>T.rix&&t<E.rix+.2)o={...o,fwd:[0,1.0+Math.sin(t*16)*.12],look:[0,-.4],mood:-1,open:.85};
  else if(i===0&&t>T.maya&&t<mb-.18)o={...o,look:[Math.sin(t*1.5)*.7,.7],arms:[.25,.25],fwd:[0,1.9],nod:-.08,mood:0};
  else if(i===0&&t>=mb&&t<T.win)o={...o,look:[t>mw?.9:0,.1],mood:t>mw?1:2,mw:t>mw?1.7:1.1,turn:t>mw?.35:0};
  else if(i===1&&t>dr)o={...o,look:[-.6,.7],mood:2,open:1.3,mh:1.5,arms:[1.9,1.9]};
  else if(i===0&&t>tr&&t<rs)o={...o,mood:-1,look:[.9,0],turn:.3};
  else if(t<T.sc)o={...o,look:[i?-.8:.8,.2],turn:i===1?0:i?-.3:.3,mood:i===0?2:-1,open:i===0?1.25:1};
  if(pr)o.fwd=[0,1.25*pr];p.m.set(o);p.m.g.position.y=-3.15+(w?Math.abs(Math.sin(t*8))*.25:0)});
 const wn=winner(t),wt=t<T.sc?-.3:t<rs?tw:T.win-.1;tro.visible=wn>=0;if(wn>=0){tro.position.set(P[wn].x,lerp(1.5,-.42,ease.bounce(clamp((t-wt)/.6)))-.62+Math.abs(Math.sin(t*8))*.25,.95);tro.rotation.y=t*2.5;tro.scale.setScalar(.8)}
 conf(t-(t<T.rule?tw:T.win-.05),[wn>=0?P[wn].x:0,.3,1.6]);
 const p=kf(t,[[0,[0,.15,10.6]],[T.sc,[0,.2,11.6]],[T.sc+.4,[0,.28,11]],[T.one+.3,[0,.15,11.4]],[tb-.4,[0,.15,11.3]],[tb,[0,.1,10.8]],[tr+.3,[0,.15,11.2]],[T.rule+1,[0,.3,10.8]],[T.theo-.1,[0,.3,10.7]],[T.theo+.4,[0,.15,11.1]],[T.maya-.1,[0,.15,11.1]],[T.maya+.4,[-.22,.1,10.6]],[mw+.1,[-.25,.1,10.4]],[dr+.1,[0,.15,11.2]],[TL.dur,[0,.12,10.9]]]);
 const sh=[tb,mb,T.rule+1].find(x=>t>x&&t<x+.3);const[sx,sy]=sh?shake(t,.045,60):[0,0];cam.position.set(p[0]+sx,p[1]+.45+sy,p[2]);cam.lookAt(p[0],p[1]+.2,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
