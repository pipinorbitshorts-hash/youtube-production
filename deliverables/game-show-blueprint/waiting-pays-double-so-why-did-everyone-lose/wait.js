import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/wait.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#0d2b5e');const key=sun([-4,9,10],2.0,'#fff0dc',8);scene.add(new THREE.HemisphereLight('#c6dcff','#1b2a66',.6));
mesh(new THREE.PlaneGeometry(20,20),mat('#16408a',{roughness:.9}),[0,2,-4],scene);const fl=mesh(new THREE.PlaneGeometry(20,16),mat('#2456a8',{roughness:.4}),[0,-3.25,1],scene);fl.rotation.x=-Math.PI/2;
for(let i=-5;i<=5;i++){const b=box(.5,12,.06,.02,mat(i%2?'#1d4c9e':'#1a4594'),[i*1.1,2,-3.9],scene);b.rotation.z=.35;b.castShadow=false}
box(5.6,2.4,1.6,.15,mat('#ff7a3d',{roughness:.4}),[0,-2.25,-1.6],scene);
const P=[{n:'DOT',x:-1.05,r:0,c:'#ff5f98',skin:'#c98a62',hair:'#2b1712',s:1},{n:'GUS',x:1.05,r:0,c:'#35c9a0',skin:'#f2bd97',hair:'#7a4a24',s:2},{n:'IVY',x:-1.05,r:1,c:'#ffcf3a',skin:'#8a5a3c',hair:'#191319',s:1},{n:'MO',x:1.05,r:1,c:'#a07bff',skin:'#e9b58d',hair:'#22202a',s:3}];
const scoreMap=(s,bg,fg)=>tex(420,240,(c,w,h)=>{c.fillStyle=bg;c.beginPath();c.roundRect(0,0,w,h,36);c.fill();c.fillStyle=fg;c.font='200px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2+12)});
const M={'-':scoreMap('–','#14204a','#6f86c8'),'0':scoreMap('0','#ff4b4b','#fff'),'10':scoreMap('10','#35d07a','#0c2a1a'),'20':scoreMap('20','#ffd23f','#2a1a00')};
P.forEach((p,i)=>{const y=p.r?-1.05:-3.25,z=p.r?-1.6:1.0,k=p.r?.8:.9;p.y=y;p.m=person({color:p.c,skin:p.skin,hair:p.hair,style:p.s});p.m.g.position.set(p.x,y,z);p.m.g.scale.setScalar(k);scene.add(p.m.g);
 box(1.55,.95,.6,.1,mat(p.c,{roughness:.4}),[p.x,y+.42,z+.85],scene);const sc=mesh(new THREE.PlaneGeometry(.98,.56),new THREE.MeshBasicMaterial({map:M['-'],transparent:true,toneMapped:false}),[p.x-.2,y+.5,z+1.16],scene);sc.castShadow=false;p.sc=sc;
 const nm=mesh(new THREE.PlaneGeometry(.6,.2),new THREE.MeshBasicMaterial({transparent:true,map:tex(360,120,(c,w,h)=>{c.fillStyle='#fff';c.font='96px Lilita';c.textAlign='center';c.textBaseline='middle';c.lineWidth=16;c.strokeStyle='#14204a';c.lineJoin='round';c.strokeText(p.n,w/2,h/2+5);c.fillText(p.n,w/2,h/2+5)})}),[p.x-.2,y+.1,z+1.17],scene);nm.castShadow=false;
 cyl(.24,.27,.1,mat('#1a2550'),[p.x+.48,y+.94,z+.9],scene);p.bm=new THREE.MeshStandardMaterial({color:'#e02c3c',emissive:'#ff2038',emissiveIntensity:.1,roughness:.35});p.bz=sph(.19,p.bm,[p.x+.48,y+1.0,z+.9],scene);p.bz.scale.y=.7});
// Dot's sandwich
const SW=new THREE.Group();scene.add(SW);{const br=mat('#e3a95c',{roughness:.8});const mk=(y,h,m,s=1)=>{const g=box(.52*s,h,.34*s,.04,m,[0,y,0],SW);return g};mk(.12,.11,br);mk(.035,.05,mat('#6ccf4c'),1.08);mk(-.015,.05,mat('#ff5a4a'),1.0);mk(-.06,.04,mat('#ffd23f'),1.06);mk(-.14,.11,br)}
// timeline
const re=T.b-.1,r0=T.go+.05,dotB=r0+5,late=[0,9.2,9.45,9.3].map(x=>r0+x),z0=r0+10,q2=T.r2-.05,f2=2.5,s2=T.r2+.25,bz2=s2+(5-1.5)/f2,dmB=T.d+.65;
const demo=t=>t>=T.d-.1&&t<T.q-.05;
const elapsed=t=>t<re?10:t<T.c?0:t<T.d-.1?kf(t,[[T.c+.1,0],[T.c+1.45,8.99,'io'],[T.c+1.75,9.0],[T.c+2.7,10,'lin']]):t<T.q-.05?5:t<r0?0:t<q2?Math.min(10,t-r0):t<s2?1.5:Math.min(5,1.5+(t-s2)*f2);
const pressed=(i,t)=>{if(t<re)return 1;if(demo(t))return(i===1||i===2)&&t>dmB?t-dmB+.001:0;if(t<r0)return 0;if(t<q2){const x=i?late[i]:dotB;return t>=x?t-x+.001:0}return t>=bz2?t-bz2+.001:0};
const score=(i,t)=>{if(t<re)return i?'0':'10';if(demo(t))return(i===1||i===2)&&t>dmB+.35?'0':'-';if(t<r0)return'-';if(t<q2)return i?(t>=z0-.1?'0':'-'):(t>=dotB+.25?'10':'-');return t>bz2+.4?'0':'-'};
music('win',0,re,.75);music('funk',re,T.q,.8);music('tense',T.q,r0,.9);music('tense',r0,z0-.1,.95);music('calm',z0+.1,T.r2-.1,.85);music('funk',T.r2-.1,bz2,.85);music('think',bz2+.3,TL.dur,.75);
sfx(0,'buzz',.5);sfx(.1,'droop',.35);sfx(re-.05,'rewind',.35);sfx(T.c+1.5,'tick',.4);sfx(T.c+2.7,'ding',.35);sfx(dmB,'click',.6);sfx(dmB+.35,'buzz',.5);ticks(E.q+.15,3);sfx(r0,'bell',.4,0,880);for(let i=1;i<9;i++)if(i!==5)sfx(r0+i,'tick',.35);sfx(dotB,'click',.6,-.3);sfx(dotB+.25,'ding',.5,-.3);sfx(r0+9,'bell',.45,0,1318);late.slice(1).forEach((x,i)=>sfx(x,'click',.7,(i-1)*.3));sfx(z0-.1,'buzz',.6);sfx(z0+.1,'droop',.4);[0,1,2].forEach(i=>sfx(s2+i*.4,'tick',.3));sfx(bz2,'click',.8);sfx(bz2+.4,'buzz',.6);sfx(bz2+.7,'droop',.45);
window.hud=(c,t,text)=>{if(t>bz2+1.1)return;const e=elapsed(t),x=540,y=585,r=122;c.save();c.fillStyle='#14121f';c.beginPath();c.arc(x,y,r+16,0,7);c.fill();c.fillStyle='#1c2f6b';c.beginPath();c.arc(x,y,r,0,7);c.fill();
 const A=v=>-Math.PI/2+v/10*Math.PI*2;c.lineWidth=34;c.strokeStyle='#35d07a';c.beginPath();c.arc(x,y,r-22,A(0),A(9)-.03);c.stroke();c.strokeStyle='#ffd23f';c.beginPath();c.arc(x,y,r-22,A(9)+.03,A(10)-.02);c.stroke();
 c.strokeStyle='rgba(14,18,46,.72)';if(e>0){c.beginPath();c.arc(x,y,r-22,A(0),A(Math.min(e,10)));c.stroke()}c.lineCap='round';c.lineWidth=12;c.strokeStyle='#fff';c.beginPath();c.moveTo(x+Math.cos(A(e))*(r-40),y+Math.sin(A(e))*(r-40));c.lineTo(x+Math.cos(A(e))*(r+4),y+Math.sin(A(e))*(r+4));c.stroke();c.restore();text(Math.max(0,10-e).toFixed(e>=9&&e<10?1:0),x,y+8,e>=9&&e<10?84:100,e>=9?'#ffd23f':'#fff');
 if(t>T.c+.3&&t<T.q-.05||t>r0&&t<dotB){text('10 pts',x+250,y+20,70,'#5ff0a0',ease.back(clamp((t-(t<T.q?T.c+.3:r0))/.2)))}if(t>T.c+1.7&&t<T.q-.05||t>r0&&t<z0)text('20 pts',x-250,y+20,70,'#ffd23f',ease.back(clamp((t-(t<T.q?T.c+1.7:r0))/.2)));
 if(t>s2-.2&&t<bz2)text('▶▶',x+270,y,80,'#fff');countdown(c,t,E.q+.15,3,540,1130,text,95)};
K.expose(t=>{
 P.forEach((p,i)=>{const pr=pressed(i,t),sc=score(i,t);if(p.sc.material.map!==M[sc]){p.sc.material.map=M[sc];p.sc.material.needsUpdate=true}p.bz.position.y=p.y+1.0-(pr?.05:0);p.bm.emissiveIntensity=pr?1.6:.1;p.bm.color.set(pr?'#ff5a5a':'#e02c3c');
  const out=sc==='0';let o={t,seed:.5+i*.8,look:[Math.sin(t*.8+i*2)*.5,0],mood:1,arms:[.3,.35],fwd:[0,.9]};
  const slam=pr&&pr<.35;if(slam)o={...o,fwd:[0,1.1],nod:.15,mood:-1};
  if(t>=r0&&t<q2&&i&&!out){const u=(t*.9+i*1.3)%2.4;o={...o,mood:0,look:[p.x<0?(u<1.2?.9:0):(u<1.2?-.9:0),p.r?-.35:.35],open:t>r0+7?1.3:.9,fwd:[0,1.0+.12*Math.sin(t*(t>r0+7?26:9)+i)],turn:p.x<0?.25:-.25}}
  if(out)o={...o,mood:t<re||t<z0+1.2||i===0?2:-1,open:1.25,look:[0,-.3],nod:.12,mh:t<re+0||(t>z0&&t<z0+1.3)||(t>bz2&&t<bz2+1.2)?1.5:.3,fwd:[0,.2],arms:[.3,.3]};
  if(i===0){const eat=t<re||(t>dotB+.7&&t<q2+.0)||t>bz2+1.0;SW.visible=eat;if(eat){const sad=t>bz2;const ch=sad?0:Math.abs(Math.sin(t*7));const lift=sad?ease.io(seg(t,bz2+1,bz2+1.4)):ease.io(t<re?1:seg(t,dotB+.7,dotB+1.1));o={...o,fwd:[sad?1.55*lift:2.25*lift,.1],arms:[-.12,.3],look:sad?[-.1,-.8]:[.5*Math.sin(t*1.1),.1],mood:sad?0:1,mh:sad?.3:.35+ch*.6,mw:sad?.9:1.3,nod:sad?.2:0,open:sad?.8:t>T.w?.75:1};SW.position.set(p.x-.12,p.y+(sad?1.28:1.5)*lift+.2*(1-lift)+(sad?0:.03*ch),1.0+(sad?.95:.82));SW.rotation.set(.2,.25,sad?.1:.06*Math.sin(t*7));SW.scale.setScalar(.95*(t>=dotB&&t<q2?1-.25*seg(t,dotB,q2):1))}}
  p.m.set(o);p.m.g.position.y=p.y+(slam?-.05:0)});
 const v=kf(t,[[0,[-.35,-.9,9.6]],[re,[-.25,-.75,10.2]],[re+.4,[0,-.35,11.9]],[T.q,[0,-.35,11.6]],[r0,[0,-.4,11.3]],[dotB-.2,[0,-.4,11.2]],[dotB+.3,[-.45,-.75,9.9]],[dotB+2.0,[-.4,-.75,9.9]],[dotB+2.5,[0,-.35,11.2]],[z0-.6,[0,-.35,10.7]],[z0+.4,[0,-.35,11.4]],[T.p,[0,-.35,11.2]],[q2,[0,-.35,11.2]],[bz2,[0,-.38,11.0]],[bz2+1.0,[0,-.4,11.1]],[bz2+1.6,[-.55,-1.5,9]],[TL.dur,[-.55,-1.55,8.6]]]);
 const hit=[dmB,z0-.1,bz2+.4].find(h=>t>=h&&t<h+.3);const[sx,sy]=hit?shake(t,.06,60):[0,0];cam.position.set(v[0]+sx,v[1]+1.85+sy,v[2]);cam.lookAt(v[0],v[1]+.6,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
