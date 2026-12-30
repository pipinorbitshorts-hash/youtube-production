import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/spin.json';
const K=scene7(TL,{env:.3,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#2a0f2e');const key=sun([-4,8,9],1.9,'#ffe9d0',7);scene.add(new THREE.HemisphereLight('#ffd0ec','#4a1f45',.6));
mesh(new THREE.PlaneGeometry(18,18),mat('#7d2f6e',{roughness:.95}),[0,2,-3],scene);const fl=mesh(new THREE.PlaneGeometry(18,14),mat('#4a1a45',{roughness:.6}),[0,-3.2,0],scene);fl.rotation.x=-Math.PI/2;
// curtains
for(let i=0;i<9;i++)for(const s of[-1,1]){const c=cyl(.2,.24,8,mat(i%2?'#c43a6b':'#a92d5c',{roughness:.8}),[s*(2.75+i*.36),1.5,-2.2],scene);c.castShadow=false}
box(4.7,4.9,.2,.16,mat('#ffc23d',{roughness:.35}),[0,1.25,-1.2],scene);
const W=900,H=960,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),ct=new THREE.CanvasTexture(cv);ct.colorSpace=THREE.SRGBColorSpace;const scr=mesh(new THREE.PlaneGeometry(4.3,4.587),new THREE.MeshBasicMaterial({map:ct,toneMapped:false,fog:false}),[0,1.25,-1.08],scene);scr.castShadow=scr.receiveShadow=false;
// The figure is points at (radius, height, angle). The projection has no perspective, so x = r cos(angle) for both spin directions; only the depth order differs.
const D=Math.PI/180,LIMB=[// name, colour, width, points
 ['legS','#3f6fe0',50,[[.02,0,0],[.05,1.0,180],[.08,1.9,0]]],['shoeS','#ffffff',54,[[.02,.02,0],[.34,.02,8]]],
 ['legO','#3f6fe0',50,[[.08,1.9,0],[.8,1.62,150],[1.35,2.0,158]]],['shoeO','#ffffff',52,[[1.35,2.0,158],[1.55,2.26,158]]],
 ['body','#ff7a3d',112,[[.02,2.0,0],[.02,2.95,0]]],['skirt','#ffd23f',90,[[.34,1.98,90],[.34,1.98,270]]],
 ['armA','#ff7a3d',40,[[.2,3.02,80],[.85,3.25,62],[1.25,3.85,52]]],['armB','#ff7a3d',40,[[.2,3.02,260],[.95,2.85,285],[1.42,3.1,300]]],
 ['head','#e0a070',170,[[.03,3.62,0],[.05,3.66,0]]],['nose','#e0a070',40,[[.36,3.6,0],[.47,3.58,0]]],['tail','#4a2a18',62,[[.3,3.85,180],[.72,3.7,182],[.86,3.2,186]]]];
const S=192,X0=W/2,Y0=900;
const fig=(th,mode)=>{const pr=p=>{const a=th+p[2]*D;return[X0+S*p[0]*Math.cos(a),Y0-S*p[1],p[0]*Math.sin(a)]};// mode 0 black, +1 near side is +sin, -1 near side is -sin
 const L=LIMB.map(([n,c,w,p])=>{const q=p.map(pr);return{n,c,w,q,z:q.reduce((s,v)=>s+v[2],0)/q.length*(mode||1)}});if(mode)L.sort((a,b)=>a.z-b.z);
 x.lineCap='round';x.lineJoin='round';for(const l of L){const line=(w,col)=>{x.lineWidth=w;x.strokeStyle=col;x.beginPath();l.q.forEach((v,i)=>i?x.lineTo(v[0],v[1]):x.moveTo(v[0],v[1]));x.stroke()};if(!mode){line(l.w,'#17101f');continue}const k=clamp(.72+l.z*.38,.42,1);const c=new THREE.Color(l.c).multiplyScalar(k);line(l.w,'#17101f');line(l.w-12,'#'+c.getHexString());
  if(l.n==='head')for(const s of[-1,1]){const a=th+s*26*D,z=Math.sin(a)*mode;if(z>.25){const ex=X0+S*.4*Math.cos(a),ey=Y0-S*3.7;x.fillStyle='#fff';x.beginPath();x.ellipse(ex,ey,22*z,26,0,0,7);x.fill();x.fillStyle='#17101f';x.beginPath();x.ellipse(ex+5*Math.cos(a),ey,11*z,14,0,0,7);x.fill()}}}};
const arrow=dir=>{x.lineWidth=20;x.strokeStyle=dir<0?'#e8323f':'#1f9d5a';x.fillStyle=x.strokeStyle;x.beginPath();x.ellipse(X0,Y0-8,250,42,0,dir<0?.25:Math.PI-.25,dir<0?Math.PI-.5:.5,dir>0);x.stroke();const px=X0+dir*235,py=Y0+12;x.beginPath();x.moveTo(px+dir*48,py-34);x.lineTo(px-dir*20,py-26);x.lineTo(px+dir*14,py+32);x.closePath();x.fill()};
const M=person({color:'#ff6b4a',skin:'#c98a62',hair:'#1d1420',style:3}),B=person({color:'#8a5cff',skin:'#f4c8a4',hair:'#d0482a',style:1});for(const[p,k]of[[M,-1],[B,1]]){scene.add(p.g);p.g.position.set(k*1.3,-3.2,.8);p.g.scale.setScalar(.92)}{const g=mat('#20242e',{roughness:.3});for(const s of[-1,1])mesh(new THREE.TorusGeometry(.17,.03,10,30),g,[s*.21,.05,.56],B.head).castShadow=false}
box(7,.8,1,.1,mat('#ffb255',{roughness:.5}),[0,-3.35,1.9],scene);
music('funk',0,T.c,.85);music('think',T.c,E.q,.85);music('tense',E.q,T.r,.95);music('think',T.r,T.l,.85);music('run',T.l,T.y,.7);music('think',T.y,T.e,.85);music('funk',T.e,TL.dur,.9);
const lp=T.l+1.3,hp=T.h+1.35;sfx(.05,'whoosh',.35);sfx(T.b,'pop',.35);sfx(T.c+2.3,'buzz',.3);ticks(E.q+.15,4);sfx(T.r,'reveal',.5);sfx(T.r+1.9,'ding',.35);sfx(lp-.9,'fill',.4,0,.6);sfx(lp-.2,'ding',.4,-.3);sfx(T.h-.05,'whoosh',.3);sfx(hp-.9,'fill',.4,0,.6);sfx(hp-.2,'ding',.4,.3);sfx(T.y-.1,'droop',.3);sfx(T.e+.1,'boing',.45);sfx(E.e+.4,'buzz',.3);
const om=2.35;
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,4,540,290,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));const at=(X,Y,Z)=>K.project(V(X,Y,Z));
 const pill=(s,X,Y,bg,k)=>{if(k<=0)return;c.save();c.translate(X,Y);c.scale(k,k);c.font='64px Lilita';const w=c.measureText(s).width+64;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-56,w+16,112,38);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-48,w,96,32);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 if(t<T.r){pill('← LEFT',285,1785,'#e8323f',a(.5));pill('RIGHT →',795,1785,'#1f9d5a',a(T.b+.3))}
 if(t>T.r&&t<T.s-.05){pill('← LEFT',285,1785,'#e8323f',1);pill('RIGHT →',795,1785,'#1f9d5a',1);text('BOTH',540,1640,120,'#ffd23f',a(T.r+.1))}
 if(t>lp-.2&&t<T.h-.1)pill('← LEFT',540,1785,'#e8323f',a(lp-.2));if(t>hp-.2&&t<T.y-.1)pill('RIGHT →',540,1785,'#1f9d5a',a(hp-.2));
 if(t>T.y+.3&&t<T.e-.1)text('SAME OUTLINE',540,1800,92,'#ffd23f',a(T.y+.3))};
K.expose(t=>{const th=om*t+.6;
 // the paper, then the shadow; paint fades in on the "painted" passes
 const g=x.createRadialGradient(W/2,H*.45,60,W/2,H*.5,640);g.addColorStop(0,'#fffdf2');g.addColorStop(1,'#ffdf9e');x.globalAlpha=1;x.fillStyle=g;x.fillRect(0,0,W,H);
 const kl=ease.io(seg(t,lp-.9,lp-.3))*(1-ease.io(seg(t,T.h-.15,T.h+.2))),kr=ease.io(seg(t,hp-.9,hp-.3))*(1-ease.io(seg(t,T.y-.15,T.y+.25)));
 fig(th,0);if(kl>0){x.globalAlpha=kl;fig(th,1);arrow(-1);x.globalAlpha=1}if(kr>0){x.globalAlpha=kr;fig(th,-1);arrow(1);x.globalAlpha=1}
 ct.needsUpdate=true;
 const mt=talk(t,'a','e'),bt=talk(t,'b'),end=t>T.e-.1;const up=[.55,.75];
 M.set({t,seed:.5,talk:mt,look:t<T.b?[.5,.7]:t<T.c?[.9,.1]:end?[Math.sin(t*5)*.8,.5*Math.cos(t*5)]:t>T.r&&t<T.s?[.9,.1]:up,mood:t<T.c&&t>T.b?-1:end||(t>T.r&&t<T.s)?2:1,open:end||(t>T.r&&t<T.s)?1.35:1,arms:t<T.b?[2.2,.3]:end?[2.6,2.6]:[.3,.3],turn:t>T.b&&t<T.c?.4:end?0:.25,nod:-.05});
 B.set({t,seed:1.6,talk:bt,look:t<T.b-.1?[-.9,.1]:t>T.r&&t<T.s?[-.9,.1]:end?[-.9,.1]:[-.55,.75],mood:t<T.b?-1:t>T.r&&t<T.s?2:1,open:t>T.r&&t<T.s?1.35:1,arms:t>T.b-.1&&t<T.c?[.3,2.2]:end?[.3,.3]:[.3,.3],turn:t<T.b||end?-.4:-.25,nod:-.05});
 const v=kf(t,[[0,[-.2,-.35,10.2]],[T.b,[-.2,-.35,9.9]],[T.b+.3,[.2,-.35,9.9]],[T.c,[.1,-.3,10.6]],[T.q-.1,[0,-.15,10.4]],[T.q+.4,[0,-.1,10.4]],[T.r-.1,[0,-.1,10.2]],[T.r+.4,[0,-.3,10.8]],[T.s,[0,-.25,10.5]],[T.s+.5,[0,-.1,10.2]],[T.y,[0,-.1,10]],[T.e-.2,[0,-.1,10.2]],[T.e+.2,[-.4,-.4,10]],[TL.dur,[-.4,-.4,9.6]]]);
 cam.position.set(v[0],v[1]+1.12,v[2]);cam.lookAt(v[0],v[1]+1.12,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
