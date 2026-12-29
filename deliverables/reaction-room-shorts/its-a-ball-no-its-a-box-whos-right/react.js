import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/react.json';
const Y='#ffd23f',P='#ff9ecb';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#1b1538');const key=sun([-4,8,9],2.0,'#ffe9d0',7);scene.add(new THREE.HemisphereLight('#b9a8ff','#3a2a55',.5));
// room
mesh(new THREE.PlaneGeometry(16,18),mat('#4a3391',{roughness:.9}),[0,2,-3],scene);const fl=mesh(new THREE.PlaneGeometry(16,12),mat('#2e2163',{roughness:.6}),[0,-3.2,0],scene);fl.rotation.x=-Math.PI/2;
for(let i=0;i<9;i++)box(.12,14,.1,.04,mat('#5a40ab',{roughness:.8}),[-4+i,3,-2.95],scene);
// projection screen
const S=new THREE.Group();S.position.set(0,1.25,-1.2);S.scale.setScalar(.86);scene.add(S);
const frame=mat('#ffb02e',{roughness:.35});for(const k of[-1,1]){box(.22,4.4,.4,.08,frame,[k*2.12,0,0],S);box(4.46,.22,.4,.08,frame,[0,k*2.1,0],S)}
for(let i=0;i<18;i++){const a=i/18*4;const s=a<1?[-2.12+a*4.24,2.1]:a<2?[2.12,2.1-(a-1)*4.2]:a<3?[2.12-(a-2)*4.24,-2.1]:[-2.12,-2.1+(a-3)*4.2];const b=sph(.075,new THREE.MeshStandardMaterial({color:'#fff3c4',emissive:'#ffdf80',emissiveIntensity:1.2}),[s[0],s[1],.24],S);b.castShadow=false;S['b'+i]=b}
const cv=document.createElement('canvas');cv.width=cv.height=768;const cx=cv.getContext('2d'),ct=new THREE.CanvasTexture(cv);ct.colorSpace=THREE.SRGBColorSpace;
const scr=mesh(new THREE.PlaneGeometry(4.1,4.1),new THREE.MeshBasicMaterial({map:ct,toneMapped:false}),[0,0,.05],S);scr.castShadow=false;
mesh(new THREE.PlaneGeometry(4.2,4.2),mat('#241a4d',{roughness:.9}),[0,0,-.35],S);
const roll=cyl(.16,.16,4.1,mat('#e9e4ff'),[0,1.95,.1],S);roll.rotation.z=Math.PI/2;
// the object: a disc extruded along Y and cut by two slanted planes. Circle along Y, square along X, triangle along Z.
function plug(R=1.12){const m=56,f=8,n=2*(m+f),rows=64,pos=[],idx=[];const ring=j=>{const y=-1+2*j/rows,w=Math.max(.0005,(1-y)/2),a0=Math.acos(w),zc=Math.sin(a0),a=[];
 for(let i=0;i<m;i++){const th=lerp(a0,Math.PI-a0,i/m);a.push([Math.cos(th)*R,y*R,Math.sin(th)*R])}for(let i=0;i<f;i++)a.push([-w*R,y*R,lerp(zc,-zc,i/f)*R]);
 for(let i=0;i<m;i++){const th=Math.PI+lerp(a0,Math.PI-a0,i/m);a.push([Math.cos(th)*R,y*R,Math.sin(th)*R])}for(let i=0;i<f;i++)a.push([w*R,y*R,lerp(-zc,zc,i/f)*R]);return a};
 for(let j=0;j<=rows;j++)ring(j).forEach(p=>pos.push(...p));for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;idx.push(a,c,b,b,c,d)}
 const c0=pos.length/3;pos.push(0,-R,0);for(let i=0;i<n;i++)idx.push(c0,i,(i+1)%n);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);const h=g.toNonIndexed();h.computeVertexNormals();return h}
const obj=mesh(plug(),mat('#ff5c8a',{roughness:.3,side:THREE.DoubleSide}),[0,1.2,.35],scene);
const ped=cyl(.9,1.05,.3,mat('#ffb02e',{roughness:.35}),[0,-.42,.3],scene);
// commentators
const Z=person({color:'#ff9d1c',skin:'#f0b088',hair:'#2a1a12',style:0}),N=person({color:'#19b8a6',skin:'#9c6644',hair:'#1c1220',style:1});for(const[p,x]of[[Z,-1.12],[N,1.12]]){scene.add(p.g);p.g.position.set(x,-3.05,2.0);p.g.scale.setScalar(1.02)}
const desk=box(5.2,.95,.8,.12,mat('#6d4be0',{roughness:.4}),[0,-3.0,2.95],scene);
[['ZIP',-1.12,'#ffb84d'],['NOVA',1.12,'#4fe0cf']].forEach(([s,x,c])=>{const m=mesh(new THREE.PlaneGeometry(1.3,.48),new THREE.MeshBasicMaterial({transparent:true,map:tex(520,192,(g,w,h)=>{g.fillStyle='#1b1538';g.beginPath();g.roundRect(4,4,w-8,h-8,50);g.fill();g.fillStyle=c;g.font='130px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+8)})}),[x,-2.95,3.37],scene);m.castShadow=false});
const conf=confetti(scene);
// turns: 0 circle, 1 square, 2 triangle; the lamp clicks off while it turns
const t1=E.n1+.1,t2=E.t3+.0,on1=t1+.45,on2=t2+.45,rv=T.rev+.45;
const state=t=>t<t1?0:t<on1?-1:t<t2?1:t<on2?-1:2;
music('think',0,t1,.9);music('think',on1,E.q,.9);music('tense',E.q,T.t3,.9);music('think',on2,T.rev,.8);music('win',rv,T.c-.05,1);music('run',T.c,TL.dur,.7);
[t1,t2].forEach(x=>{sfx(x,'clunk',.6);sfx(x+.05,'ratchet',.4,0,.36);sfx(x+.45,'clunk',.6);sfx(x+.47,'bell',.25,0,660)});ticks(E.q+.05,3);sfx(T.rev+.3,'whoosh',.6);sfx(rv,'bell',.45,0,1046);sfx(rv+.12,'bell',.45,0,1568);
['c','s','t'].forEach((k,i)=>{sfx(T[k]-.45,'whoosh',.4);sfx(T[k]+.55,'bell',.35,0,[880,1046,1318][i])});sfx(T.z3-.02,'boing',.35);sfx(E.n4+.1,'droop',.45);
function shape(k){cx.fillStyle='#fff1c9';cx.fillRect(0,0,768,768);const g=cx.createRadialGradient(384,384,60,384,384,560);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,190,80,.55)');cx.fillStyle=g;cx.fillRect(0,0,768,768);if(k<0){cx.fillStyle='#191232';cx.fillRect(0,0,768,768);ct.needsUpdate=true;return}
 cx.fillStyle='#1a1233';cx.beginPath();const r=235,c=384;if(k===0)cx.arc(c,c,r,0,7);if(k===1)cx.rect(c-r,c-r,2*r,2*r);if(k===2){cx.moveTo(c,c-r);cx.lineTo(c+r,c+r);cx.lineTo(c-r,c+r);cx.closePath()}cx.fill();ct.needsUpdate=true}
let lastK=9;
window.hud=(c,t,text)=>{countdown(c,t,E.q+.05,3,540,1010,text,100);
 const lab=(id,s,ch)=>{const k=clamp((t-T[id]-.5)/.2);if(k>0&&t<E[id]+.32){const[x,y]=K.project(V(0,1.2,.35));c.save();c.strokeStyle='#fff';c.lineWidth=12;c.setLineDash([30,16]);c.globalAlpha=k;const R=K.R2;c.beginPath();if(ch===0)c.arc(x,y,R,0,7);if(ch===1)c.rect(x-R,y-R,2*R,2*R);if(ch===2){c.moveTo(x,y-R);c.lineTo(x+R,y+R);c.lineTo(x-R,y+R);c.closePath()}c.stroke();c.restore()}};
 const[,a]=K.project(V(0,1.2,.35)),[,b]=K.project(V(0,1.2+1.12,.35));K.R2=(a-b)*1.12;lab('c','CIRCLE',0);lab('s','SQUARE',1);lab('t','TRIANGLE',2);
 if(t>TL.dur)text('Both were.',540,1090,96,'#ffd23f',ease.back(clamp((t-E.n4-.15)/.2)))};
const q=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z,'YXZ'));
const QS=[q(.45,.6,0),q(-Math.PI/2,0,0),q(0,Math.PI/2,0),q(0,0,0)];
K.expose(t=>{
 const s=state(t);if(s!==lastK){shape(s);lastK=s}
 const up=ease.io(seg(t,T.rev+.25,rv+.25));scr.scale.y=Math.max(.001,1-up);scr.position.y=2.05*up;scr.visible=up<.995;roll.scale.x=roll.scale.z=1+up*.7;
 obj.visible=ped.visible=up>.02;
 if(t<T.c-.45){obj.quaternion.copy(q(.45,.6+(t-rv)*1.6-1.2*1.6,0))}else{const k=[T.c,T.s,T.t].filter(x=>t>=x-.45).length,t0=[T.c,T.s,T.t][k-1]-.45;const from=k===1?q(.45,.6+(t0-rv)*1.6-1.92,0):QS[k-1];obj.quaternion.copy(from.clone().slerp(QS[k],ease.io(clamp((t-t0)/.7))));if(t>T.z4-.1){obj.quaternion.copy(q(.42*seg(t,T.z4-.1,T.z4+.6),(t-T.z4+.1)*1.5,0))}}
 for(let i=0;i<18;i++)S['b'+i].material.emissiveIntensity=((Math.floor(t*4)+i)%3===0)?2.2:.5;
 const zt=talk(t,'z1','z2','z3','z4'),nt=talk(t,'n1','n2','n3','n4','n5');
 const shock=t>on2&&t<T.rev-.2,arg=t>T.z4-.1,up2=[-.1,.75];
 const lz=t>T.z2-.1&&t<T.q||arg?[1,.1]:up2,ln=t>T.z2+.2&&t<T.q||arg?[-1,.1]:up2;
 Z.set({t,talk:zt,look:[lz[0]<0?.3:lz[0],lz[1]],mood:shock?2:(t>on1&&t<T.q)||arg?-1:1,open:shock?1.3:1,turn:lz[0]>.5?.55:.18,nod:lz[0]>.5?0:-.12,seed:.6,arms:shock?[2.5,2.5]:[t<E.z1||(t>T.z4&&t<E.z4)?2.3:.25,zt>.1&&t>T.z2?1.1:.25]});
 N.set({t,talk:nt,look:[ln[0]<-.5?-1:-.3,ln[1]],mood:shock?2:t<on1?0:arg?-1:1,open:shock?1.3:1,turn:ln[0]<-.5?-.55:-.18,nod:ln[0]<-.5?0:-.12,seed:1.3,arms:[nt>.1?1.1:.25,shock&&t<T.n3?2.5:(t>T.n2&&t<E.n2)||(t>T.n4)?2.3:.25]});
 Z.g.position.y=-3.05+Math.abs(Math.sin(t*9))*zt*.1;N.g.position.y=-3.05+Math.abs(Math.sin(t*9))*nt*.1;
 conf(t-rv,[0,1.5,.8]);
 const p=kf(t,[[0,[0,.85,10.9]],[1.0,[0,.62,11.8]],[T.z2,[0,.6,11.6]],[T.z2+.35,[0,.35,10.6]],[T.q-.1,[0,.35,10.5]],[T.q+.3,[0,.62,11.7]],[T.t3,[0,.66,11.2]],[on2+.1,[0,.6,11.7]],[T.rev,[0,.6,11.5]],[T.c-.3,[0,.8,10.7]],[T.z4-.1,[0,.8,10.5]],[T.z4+.3,[0,.55,11.4]],[TL.dur,[0,.55,11]]]);
 const[sx,sy]=t>on2&&t<on2+.4?shake(t,.06,60):[0,0];cam.position.set(p[0]+sx,p[1]+.1+sy,p[2]);cam.lookAt(p[0],p[1],0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
