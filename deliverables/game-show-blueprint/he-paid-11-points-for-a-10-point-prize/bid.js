import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/bid.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#0d3b2e');const key=sun([-4,9,10],2.0,'#fff0d8',8);scene.add(new THREE.HemisphereLight('#d8ffe8','#1d4a3c',.6));
mesh(new THREE.PlaneGeometry(20,20),mat('#17614a',{roughness:.9}),[0,2,-4],scene);const fl=mesh(new THREE.PlaneGeometry(20,16),mat('#0f4a3a',{roughness:.45}),[0,-3.25,1],scene);fl.rotation.x=-Math.PI/2;
for(let y=0;y<8;y++)for(let x=-4;x<=4;x++){const d=box(.62,.62,.05,.02,mat((x+y)%2?'#1b6d54':'#14553f'),[x*1.05+(y%2)*.52,-1.6+y*1.0,-3.95],scene);d.rotation.z=Math.PI/4;d.castShadow=false}
const gold=mat('#ffc93a',{metalness:.65,roughness:.25});
const G=person({color:'#ff7a3d',skin:'#f2bd97',hair:'#7a4a24',style:2}),I=person({color:'#ffd23f',skin:'#8a5a3c',hair:'#191319',style:1});const SX=1.35;[[G,-SX],[I,SX]].forEach(([p,x])=>{scene.add(p.g);p.g.position.set(x,-3.25,.2);p.g.scale.setScalar(1.02)});
const dcv=[0,1].map(i=>{const cv=document.createElement('canvas');cv.width=420;cv.height=260;const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return{cv,c:cv.getContext('2d'),t,last:''}});
[0,1].forEach(i=>{const x=i?SX:-SX;box(2.1,1.15,.7,.12,mat(i?'#c9861a':'#c4472a',{roughness:.4}),[x,-2.78,1.25],scene);const m=mesh(new THREE.PlaneGeometry(1.15,.71),new THREE.MeshBasicMaterial({map:dcv[i].t,transparent:true,toneMapped:false}),[x,-2.72,1.615],scene);m.castShadow=false});
const show=(i,s,bg,fg)=>{const d=dcv[i],k=s+bg;if(d.last===k)return;d.last=k;d.c.fillStyle=bg;d.c.clearRect(0,0,420,260);d.c.beginPath();d.c.roundRect(0,0,420,260,36);d.c.fill();d.c.fillStyle=fg;d.c.textAlign='center';d.c.textBaseline='middle';d.c.font='44px Lilita';d.c.fillText(i?'IVY':'GUS',210,38);d.c.font='190px Lilita';d.c.fillText(s,210,158);d.t.needsUpdate=true};
// the prize block
const PZ=new THREE.Group();scene.add(PZ);const pf=n=>tex(300,300,(c,w,h)=>{c.fillStyle='#ffc93a';c.fillRect(0,0,w,h);c.strokeStyle='#fff3c0';c.lineWidth=18;c.strokeRect(16,16,w-32,h-32);c.fillStyle='#5a3200';c.font='190px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(n,w/2,h/2+12)});const pm=[pf('10'),pf('20')];const pmat=mat('#fff',{map:pm[0],roughness:.35,metalness:.15});box(1.15,1.15,1.15,.12,pmat,null,PZ);
const PD=cyl(.75,.9,.28,mat('#f4efe0',{roughness:.4}),[0,-.72,-.9],scene);
// coins: one per point bid, and a box that takes both stacks
const coin=()=>{const g=new THREE.Group();scene.add(g);cyl(.21,.21,.07,gold,null,g);cyl(.15,.15,.076,mat('#ffe08a',{metalness:.5,roughness:.3}),null,g);return g};const CO=[[...Array(11)].map(coin),[...Array(10)].map(coin)];
const HB=new THREE.Group();scene.add(HB);HB.position.set(0,-3.0,2.1);{const m=mat('#3b2a78',{roughness:.4});box(1.15,.62,.8,.1,m,null,HB);box(.62,.05,.16,.02,mat('#14121f'),[0,.31,0],HB);const l=mesh(new THREE.PlaneGeometry(1,.34),new THREE.MeshBasicMaterial({transparent:true,map:tex(400,136,(c,w,h)=>{c.fillStyle='#fff';c.font='96px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('HOUSE',w/2,h/2+6)})}),[0,-.02,.405],HB);l.castShadow=false}
const conf=confetti(scene);
const re=E.a+.25,TB=[T.g1+.05,T.i1+.05];for(let k=3;k<=10;k++)TB.push(T.d+.75+(k-3)*.225);TB.push(T.i2+.05);const sett=T.w+1.7; // when each bid lands; when the stacks are paid
const bidN=t=>{if(t<re)return 11;let n=0;TB.forEach((x,i)=>{if(t>=x)n=i+1});return n};
const cur=(i,t)=>{const n=bidN(t);if(t>T.e-.1)return 0;return i===0?(n%2?n:Math.max(0,n-1)):(n%2?Math.max(0,n-1):n)};
music('win',0,re,.7);music('funk',re,T.d,.8);music('run',T.d,T.q,.85);music('tense',T.q,T.i2,.95);music('think',T.i2,T.e-.1,.85);music('win',T.e-.1,TL.dur,.85);
sfx(.1,'reveal',.45);sfx(1.6,'droop',.35);sfx(re,'whoosh',.35);sfx(T.b+.3,'ding',.35);sfx(T.c+1.0,'buzz',.35);TB.forEach((x,i)=>{sfx(x,'coin',i<2||i===10?.5:.32,i%2?.35:-.35)});ticks(E.q+.15,3);sfx(sett,'whoosh',.45);for(let i=0;i<6;i++)sfx(sett+.35+i*.08,'click',.35);sfx(sett+.5,'fill',.3,0,.6);sfx(T.w+.3,'ding',.35,-.3);sfx(T.e-.05,'boing',.4);sfx(E.e+.1,'crowd',.4);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,285,text,118);
 const at=(x,y,z)=>K.project(V(x,y,z||1));
 if(t<re){const a=ease.back(clamp((t-1.5)/.25));text('Paid 11, won 10',735,610,76,'#ff7a6a',a)}
 if(t>T.c+.9&&t<T.g1){text('2ND PAYS TOO',540,1745,96,'#ff7a6a',ease.back(clamp((t-T.c-.9)/.2)))}
 if(t>T.q+.6&&t<T.i2){const q=at(-SX,.1);text('LOSES 9?',q[0]+20,q[1]-55,70,'#ff7a6a',ease.back(clamp((t-T.q-.6)/.2)))}
 if(t>sett+.7&&t<T.e-.1){const a=ease.back(clamp((t-sett-.7)/.25)),q=at(-SX,-.05),r=at(SX,-.05),h=at(0,-3.45,2.1);text('-1',q[0]+215,q[1]-130,130,'#ff7a6a',a);text('-10',r[0],r[1]-40,130,'#ff7a6a',a);text('+11',540,h[1]+40,96,'#5ff0a0',a)}};
K.expose(t=>{
 const n=bidN(t),hook=t<re,after=t>T.e-.1;pmat.map=pm[after?1:0];
 const won=hook?1:t>T.w+.2&&!after?ease.io(seg(t,T.w+.2,T.w+.8)):0;PZ.position.set(lerp(0,-SX+.05,won),lerp(.08,.55,won)+Math.sin(t*2)*.04+(won?.0:0),lerp(-.9,.55,won));PZ.scale.setScalar(after?ease.back(seg(t,T.e-.1,T.e+.25)):lerp(1,.62,won));PZ.rotation.y=Math.sin(t*1.2)*.35;
 const paid=hook?0:seg(t,sett,sett+.95);CO.forEach((S,i)=>{const k=cur(i,t);S.forEach((g,j)=>{g.visible=j<k&&(!after);if(!g.visible)return;const x=i?.52:-.52;const y0=-2.17+j*.074;let t0=0;TB.forEach((b,q)=>{if((q%2)===i&&q+1>j&&!t0)t0=b});const dr=hook?1:clamp((t-t0)/.14);const u=ease.io(clamp(paid*1.9-j*.06));const px=(i?SX-.62:-SX+.62);g.position.set(lerp(px,0,u),lerp(y0+(1-dr)*.5,-2.66,u)+Math.sin(u*Math.PI)*.6,lerp(1.2,2.1,u));g.scale.setScalar(u>.97?.001:1);g.rotation.set(u*4,0,0)})});
 [0,1].forEach(i=>{const v=cur(i,t),lead=n>0&&((n%2)===(i?0:1));show(i,v?''+v:'–',v&&lead?'#35d07a':v?'#ff4b4b':'#14203a',v&&lead?'#0c2a1a':v?'#fff':'#6f86c8')});
 const hot=t>=T.d+.7&&t<T.q,gt=talk(t,'g1','i2','e'),it=talk(t,'i1');const jb=i=>{let b=0;TB.forEach((x,q)=>{if((q%2)===i&&t>=x&&t<x+.3)b=Math.sin((t-x)/.3*Math.PI)});return b};
 const g0=jb(0),i0=jb(1),sad=t>sett+.4&&!after;
 G.set({t,seed:.4,talk:gt,look:hook?[.2,t<1.5?.6:-.2]:t<T.g1?[.4,.5]:t>T.q&&t<T.i2?[Math.sin(t*3)*.8,-.2]:sad?[.1,-.3]:after?[.4,.4]:[.9,0],mood:hook?(t<1.4?1:2):t>T.q&&t<T.i2?2:sad?0:g0||hot?-1:1,open:hook&&t>1.4||sad?1.3:1,mh:hook?(t<1.4?1.2:.25):sad?.2:undefined,mw:hook&&t<1.4?1.6:1.1,arms:[after?2.5:hook&&t<1.4?2.3:.3+g0*2.1,after?2.5:hook&&t<1.4?2.3:.3],turn:t>T.g1&&!sad&&!after?.3:.1,nod:sad?.12:0});G.g.position.y=-3.25+g0*.12+(after?Math.abs(Math.sin(t*8))*.15:0);
 I.set({t,seed:1.3,talk:it,look:hook?[-.7,.1]:t<T.g1?[-.4,.5]:sad?[0,-.5]:after?[-.4,.4]:[-.9,0],mood:sad?2:hot||i0?-1:hook?0:1,open:sad?1.2:1,arms:[.3,after?2.5:.3+i0*2.1],turn:t>T.g1&&!sad&&!after?-.3:-.1,nod:sad?.15:0,mh:sad?.2:undefined});I.g.position.y=-3.25+i0*.12+(after?Math.abs(Math.sin(t*8+1))*.15:0);
 conf(hook?t-.05:-1,[-SX,.6,1]);
 const p=kf(t,[[0,[-.35,-1.25,9.6]],[re,[-.3,-1.2,9.2]],[re+.4,[0,-1.05,12]],[T.b+1.2,[0,-.95,11.2]],[T.g1-.2,[0,-1.15,11.6]],[T.d,[0,-1.15,11.4]],[T.q-.1,[0,-1.25,10.6]],[T.q+.4,[-.45,-1.25,9.9]],[E.q+3.1,[-.4,-1.25,9.4]],[T.i2+.2,[0,-1.2,11]],[sett,[0,-1.35,11.2]],[T.m,[0,-1.35,11.3]],[T.e-.2,[0,-1.35,10.8]],[T.e+.2,[0,-1.05,11.8]],[TL.dur,[0,-1.05,11.4]]]);
 cam.position.set(p[0],p[1]+1.0,p[2]);cam.lookAt(p[0],p[1]+.35,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
