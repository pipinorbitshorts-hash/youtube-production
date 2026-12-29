import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,shake,tex,rng} from './kit7.js';
import TL from '../tl/mugs.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#ffe2b8');const key=sun([-5,8,10],2.1,'#fff2dc',8);scene.add(new THREE.HemisphereLight('#fff3e0','#8a6a5a',.55));
{const w=mesh(new THREE.PlaneGeometry(24,18),mat('#fff',{roughness:.9,map:tex(1024,1024,(c,W,H)=>{c.fillStyle='#f2a65e';c.fillRect(0,0,W,H);for(let y=0;y<16;y++)for(let x=0;x<16;x++){c.fillStyle=(x+y)%2?'#f5b06c':'#f0a055';c.beginPath();c.roundRect(x*64+3,y*64+3,58,58,8);c.fill()}})}),[0,0,-1.9],scene);w.castShadow=false}
const wood=mat('#8a5232',{roughness:.6}),Y=[1.2,-.72,-2.65],TH=.16;
Y.forEach(y=>{box(5.4,TH,2.0,.04,wood,[0,y-TH/2,-.75],scene);for(const k of[-1,1])box(.12,.4,1.2,.03,mat('#6d3f26'),[k*2.2,y-.34,-1.1],scene)});
const MX=.35,blue=mat('#3a8fd9',{roughness:.3}),lidm=mat('#f7f2e6',{roughness:.45});
const lbl=(s,bg,fg)=>tex(420,220,(c,w,h)=>{c.fillStyle=bg;c.beginPath();c.roundRect(0,0,w,h,34);c.fill();c.fillStyle=fg;c.font='160px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2+10)});
const hotT=lbl('HOT','#e8323f','#fff');
const mugs=Y.map((y,i)=>{const g=new THREE.Group();g.position.set(MX,y,-.35);scene.add(g);cyl(.55,.5,1.02,blue,[0,.51,0],g);const h=mesh(new THREE.TorusGeometry(.27,.075,14,32),blue,[.6,.52,0],g);cyl(.6,.6,.1,lidm,[0,1.07,0],g);cyl(.11,.11,.1,lidm,[0,1.16,0],g);
 const p=mesh(new THREE.CylinderGeometry(.541,.521,.4,24,1,true,-.62,1.24),new THREE.MeshStandardMaterial({map:hotT,transparent:true,roughness:.5}),[0,.55,0],g);p.castShadow=false;const spin=new THREE.Group();g.add(spin);spin.add(p);spin.rotation.y=i===1?0:Math.PI;
 const tag=mesh(new THREE.PlaneGeometry(.55,.55),new THREE.MeshBasicMaterial({transparent:true,map:tex(256,256,(c,w,h)=>{c.fillStyle='#22242e';c.beginPath();c.arc(128,128,122,0,7);c.fill();c.fillStyle='#fff';c.font='170px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('ABC'[i],128,138)})}),[-1.9,y+.42,.1],scene);tag.castShadow=false;return{g,spin,h}});
// a chocolate bar leans on each mug: a slab bent by its own weight. k = 0 solid, 1 fully melted
const choc=mat('#5a2d18',{roughness:.28});const W=.62,Lc=1.12,nx=16,ny=26;
const chs=Y.map((y,i)=>{const geo=new THREE.BoxGeometry(1,1,1,nx,ny,2);const P0=geo.attributes.position.clone();const m=mesh(geo,choc,null,scene);m.frustumCulled=false;
 const set=k=>{const p=geo.attributes.position;const lean=.42; // leans to the right, onto the mug
  for(let j=0;j<p.count;j++){const u=P0.getX(j),v=P0.getY(j)+.5,w=P0.getZ(j);// u along depth-ish width, v up the bar, w thickness
   const sq=(Math.abs(Math.sin((u+.5)*Math.PI*2))**.4)*(Math.abs(Math.sin(v*Math.PI*3))**.4);const L=Lc*(1-.22*k),thick=.12*(1+.9*k*(1-v))+.03*sq*(1-k*.8);
   // centre line: straight when solid, slumped into an S when soft
   const H=Lc*Math.cos(lean)*(1-.36*k),sg=k*Math.sin(v*Math.PI);let cx=lerp(-1.1-k*.1,-.66,v)+sg*.13,cy=H*v-sg*.24*(.4+.6*v)+.05;
   const wid=W*(1+.28*k*(1-v)**2+.10*k*Math.sin(v*9+u*3));p.setXYZ(j,MX+cx+w*thick*Math.cos(lean),y+Math.max(.012,cy-w*thick*Math.sin(lean)*1.0),.05+u*wid)}
  p.needsUpdate=true;geo.computeVertexNormals()};
 const pud=sph(.3,choc,[MX-1.02,y+.005,.1],scene);pud.scale.set(1,.12,1);return{set,pud,y}});
// kettle hiding behind mug A, on the same shelf, towards the wall
const KT=new THREE.Group();KT.position.set(MX+.1,Y[0],-1.3);KT.scale.setScalar(.62);scene.add(KT);{const m=mat('#d8433c',{roughness:.25,metalness:.2}),d=mat('#22242e');const b=sph(.62,m,[0,.5,0],KT);b.scale.y=.85;cyl(.66,.7,.1,d,[0,.05,0],KT);sph(.1,d,[0,1.08,0],KT);const h=mesh(new THREE.TorusGeometry(.42,.06,12,32,Math.PI),d,[0,.95,0],KT);const s=cyl(.07,.13,.55,m,[-.62,.75,0],KT);s.rotation.z=.75}
// steam
const steam=[...Array(16)].map((_,i)=>{const s=mesh(new THREE.SphereGeometry(.17,16,12),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.5,depthWrite:false}),null,scene);s.castShadow=false;s.userData.i=i;return s});
// hand
const HD=new THREE.Group();scene.add(HD);{const s=mat('#d99a72',{roughness:.55});cap(.2,1.6,mat('#7a5cff',{roughness:.6}),[1.55,0,0],HD).rotation.z=Math.PI/2;const p=sph(.27,s,[.45,0,0],HD);p.scale.set(1.15,.9,.8);for(let i=0;i<4;i++){const f=cap(.07,.3,s,[.1,.18-i*.125,.02],HD);f.rotation.z=Math.PI/2}const th=cap(.075,.22,s,[.35,.28,.08],HD);th.rotation.z=.7}
const re=E.a+.25,rv=T.r-.05,sd=T.s-.15,lb=T.l-.2,ck=T.k-.25,en=T.e-.2,W0=T.b;
music('think',0,E.q,.85);music('tense',E.q,T.r,.9);music('win',T.r,T.s-.2,.8);music('think',T.s-.2,T.e,.8);music('chill',T.e,TL.dur,.85);
sfx(.15,'whoosh',.35,.4);sfx(.75,'bonk',.35);sfx(.8,'hush',.4);sfx(re,'whoosh',.3);['A','B','C'].forEach((x,i)=>sfx(T.c+[.1,.85,1.5][i],'pop',.4,0,i));ticks(E.q+.15,5);sfx(rv,'reveal',.6);sfx(sd,'whoosh',.5);sfx(sd+.9,'bubbles',.4,0,1.2);sfx(lb,'whoosh',.45);sfx(lb+1.3,'ratchet',.3,0,.6);sfx(ck,'whoosh',.45);sfx(T.w+.1,'droop',.4);sfx(en,'whoosh',.35);sfx(E.e+.5,'squeak',.3);sfx(E.e+.9,'ding',.4);
const sag=t=>t<re?.42:kf(t,[[re,.40],[T.r,.58],[T.k,.62],[E.w,.7],[T.e,.72],[TL.dur,.86]]);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,5,540,290,text,120);
 const lab=(s,v,t0,t1,col='#ffd23f',z=62)=>{if(t>t0&&t<t1){const q=K.project(v);text(s,q[0],q[1],z,col,ease.back(clamp((t-t0)/.2)))}}; lab('KETTLE',V(MX+.35,Y[0]+1.5,-1.3),sd+.9,lb,'#ff6a5a',84);
 const ring=(v,R,col,a)=>{const[x,y]=K.project(v);c.save();c.globalAlpha=a;c.lineCap='round';for(const[cc,w]of[['#14121f',22],[col,12]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.ellipse(x,y,R,R*.95,0,-1.6,-1.6+6.3*a);c.stroke()}c.restore()};
 if(t>rv+.05&&t<sd)ring(V(MX,Y[2]+.6,.2),205,'#ff5a4a',ease.out(seg(t,rv+.05,rv+.35)));if(t>T.w&&t<en)ring(V(MX-.72,Y[2]+.42,.2),250,'#ffd23f',ease.out(seg(t,T.w,T.w+.35)));
 if(t>E.e+.9)text('Mmm.',540,1560,110,'#ffd23f',ease.back(clamp((t-E.e-.9)/.2)))};
K.expose(t=>{
 chs.forEach((c,i)=>{const k=i===2?sag(t):0;c.set(k);c.pud.visible=i===2;c.pud.scale.set(.55+.9*k,.1,.5+.85*k);});
 steam.forEach((s,i)=>{const u=((t*.45+i/16)%1);s.position.set(MX-.25+Math.sin(u*5+i*2)*.16*(1+u),Y[0]+.72+u*1.25,-1.3+.1*Math.sin(i));s.scale.setScalar(.55+u*1.3);s.material.opacity=.42*Math.sin(u*Math.PI)});
 const sp=ease.io(seg(t,lb+1.3,lb+2.0))*(1-ease.io(seg(t,ck-.5,ck)));mugs.forEach((m,i)=>{if(i!==1){m.g.rotation.y=Math.PI*sp;}});
 const hx=t<re+.5?kf(t,[[0,3.4],[.62,1.35,'out'],[.75,1.32],[.95,2.2,'out'],[1.5,2.3],[re+.4,6]]):9;HD.position.set(hx,Y[1]+.62+(t>.75&&t<1.6?Math.sin(t*45)*.05*(1.6-t):0),.35);HD.visible=t<re+.45;
 // finale: finger-free smile, one drop slides down mug C
 const p=kf(t,[[0,[.3,-.45,0,8.6]],[1.2,[.2,-.45,0,9]],[re,[.1,-.45,0,9.6]],[re+.45,[0,.62,0,13.6]],[E.q,[0,.62,0,13.6]],[rv,[0,.62,0,13.0]],[rv+.4,[0,-1.2,0,9]],[sd,[0,-1.2,0,8.8]],[sd+.8,[.1,1.85,-1.0,7.4]],[lb-.05,[.1,1.85,-1.03,7.2]],[lb+.7,[0,.62,0,13]],[ck,[0,.62,0,12.8]],[ck+.6,[-.3,-1.75,.0,6.2]],[en,[-.3,-1.75,0,5.9]],[en+.6,[0,.62,0,13.4]],[E.e+.1,[0,.62,0,13.3]],[E.e+.7,[-.25,-1.7,0,6.6]],[TL.dur,[-.25,-1.7,0,6.2]]]);
 const[x,y,a,d]=p;cam.position.set(x+Math.sin(a)*d,y+.55,-.4+Math.cos(a)*d);cam.lookAt(x,y,-.4);cam.fov=36;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
