import {THREE,V,scene7,sfx,music,seg,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,shake,tex,person,blink} from './kit7.js';
import TL from '../tl/fair.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
const CD='#ff8a5c',CM='#4aa8ff';
scene.background=new THREE.Color('#e9c79f');const key=sun([-4,8,9],2.1,'#fff0d8',7);scene.add(new THREE.HemisphereLight('#fff3df','#a06a4a',.6));
// kitchen
const wl=mesh(new THREE.PlaneGeometry(18,18),mat('#f0b67a',{roughness:.95}),[0,3,-3],scene);const fl=mesh(new THREE.PlaneGeometry(18,14),mat('#9c5f3b',{roughness:.7}),[0,-3.7,1],scene);fl.rotation.x=-Math.PI/2;
for(let i=0;i<10;i++)box(.9,.02,.02,.01,mat('#8a5333'),[-6+i*1.4,-3.69,2],scene);
{const w=new THREE.Group();w.position.set(0,2.3,-2.9);scene.add(w);box(3.1,2.5,.15,.08,mat('#fff4e2'),null,w);const s=mesh(new THREE.PlaneGeometry(2.8,2.2),new THREE.MeshBasicMaterial({map:tex(560,440,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a6fd0');g.addColorStop(1,'#ffb48a');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#39407e';for(let i=0;i<9;i++){const h=90+((i*73)%130);c.fillRect(i*64,H-h,58,h)}c.fillStyle='#ffe08a';for(let i=0;i<34;i++)c.fillRect((i*97)%540,H-30-((i*41)%130),9,12)})}),[0,0,.09],w);s.castShadow=false;box(.1,2.3,.08,.02,mat('#fff4e2'),[0,0,.12],w);box(2.9,.1,.08,.02,mat('#fff4e2'),[0,0,.12],w)}
for(const k of[-1,1]){const l=cyl(.03,.03,1.8,mat('#553'),[k*2.3,4.6,0],scene);const s=mesh(new THREE.ConeGeometry(.5,.5,32,1,true),mat(k<0?CD:CM,{side:THREE.DoubleSide}),[k*2.3,3.6,0],scene)}
// table + pizza
box(5.4,.22,2.4,.1,mat('#c9824a',{roughness:.5}),[0,-2.2,1.3],scene);for(const k of[-1,1])box(.25,1.5,.25,.05,mat('#a8662f'),[k*2.3,-3,1.3],scene);
const bx=new THREE.Group();bx.position.set(0,-2.05,1.45);scene.add(bx);const cd=mat('#e9d0a4',{roughness:.8});box(2.3,.09,2.0,.03,cd,null,bx);for(const k of[-1,1]){box(.07,.26,2.0,.02,cd,[k*1.12,.12,0],bx)}box(2.3,.26,.07,.02,cd,[0,.12,.97],bx);const lid=new THREE.Group();lid.position.set(0,.2,-.98);bx.add(lid);box(2.3,2.0,.07,.02,cd,[0,1.0,0],lid);lid.rotation.x=-.28;const lb=mesh(new THREE.PlaneGeometry(1.7,.75),new THREE.MeshBasicMaterial({transparent:true,map:tex(680,300,(c,w,h)=>{c.fillStyle='#d8412f';c.font='210px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('PIZZA',w/2,h/2)})}),[0,1.05,.05],lid);lb.castShadow=false;
const sl=[];for(let i=0;i<8;i++){const g=new THREE.Group();bx.add(g);const a=i/8*Math.PI*2,s=new THREE.Shape();s.moveTo(0,0);s.absarc(0,0,.86,-.36,.36,false);s.lineTo(0,0);const mk=(d,m,y,k)=>{const q=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:16});q.rotateX(-Math.PI/2);const z=mesh(q,m,[.03,y,0],g);z.scale.set(k,1,k);return z};mk(.05,mat('#d99a4a'),.06,1);mk(.03,mat('#ffcf4d',{roughness:.35}),.125,.88);
 const cr=mesh(new THREE.TorusGeometry(.86,.065,12,20,.7),mat('#c9823a',{roughness:.6}),[.03,.12,0],g);cr.rotation.set(-Math.PI/2,0,-.35);[[.6,.13],[.42,-.07],[.62,-.16]].forEach(([x,z])=>cyl(.08,.08,.03,mat('#c8322b',{roughness:.4}),[x,.175,z],g));g.rotation.y=a;sl.push({g,a})}
// people
const D=person({color:CD,skin:'#e8b48e',hair:'#7a2f1d',style:1}),Mo=person({color:CM,skin:'#8f5b3c',hair:'#17131c',style:3});D.g.position.set(-1.5,-3.0,.1);Mo.g.position.set(1.5,-3.0,.1);scene.add(D.g,Mo.g);
// the dog
const dog=new THREE.Group();scene.add(dog);const dm=mat('#c98a4b',{roughness:.7}),dk=mat('#7a4a26',{roughness:.7});{const h=sph(.52,dm,null,dog);h.scale.set(1.05,.95,.95);const sn=sph(.3,mat('#f0d3a8',{roughness:.7}),[0,-.13,.42],dog);sn.scale.set(1.1,.75,.9);sph(.09,mat('#17131c',{roughness:.2}),[0,0,.68],dog);for(const k of[-1,1]){const e=sph(.2,dk,[k*.5,.0,-.02],dog);e.scale.set(.5,1.6,.8);e.rotation.z=k*.35;sph(.13,dm,[k*.42,-.52,.45],dog)}}
const df=face(dog,{z:.44,y:.16,s:.9,gap:.2,mouth:false});const tongue=sph(.09,mat('#ff7f93'),[.03,-.3,.62],dog);tongue.scale.set(.8,1,.4);
// split panel between the speakers in the explanation
const EX=T.df-.2,EX2=T.fix-.1,W0=T.m4;
music('chill',0,T.stop,.85);music('think',T.df-.1,T.fix,.8);music('chill',T.fix,T.m4-.1,.85);music('win',E.m4+.7,TL.dur,.9);
sfx(T.d1+.02,'thud',.3);sfx(T.m1-.05,'whoosh',.35,.4);sfx(T.d2,'pop',.4,-.4);sfx(T.m2,'pop',.4,.4,3);sfx(T.stop-.02,'tape',.6);sfx(T.stop+.65,'rewind',.45,0,.7);sfx(T.df-.1,'whoosh',.4,-.4);sfx(T.df+.9,'coin',.4,-.3);sfx(T.mf-.1,'whoosh',.4,.4);sfx(T.mf+1.2,'pop',.4,.3,2);sfx(T.split+.2,'snap',.6);sfx(T.split+.2,'thud',.7);sfx(T.after+.3,'whoosh',.35,-.3);sfx(T.after+.9,'whoosh',.35,.3);sfx(T.fix+.5,'ding',.4);sfx(T.d3-.05,'bell',.4,0,1046);
for(let i=0;i<5;i++)sfx(T.d3+.35+i*.13,'step',.35,0);sfx(E.m4+.15,'droop',.4);sfx(E.m4+.55,'boing',.45);
const wrap=(c,x,y,w,h,col,a,tail)=>{c.save();c.translate(x,y);c.scale(a,a);c.fillStyle='rgba(20,18,31,.35)';c.beginPath();c.roundRect(-w/2,-h/2+12,w,h,44);c.fill();c.fillStyle='#fffaf0';c.strokeStyle=col;c.lineWidth=12;c.beginPath();c.roundRect(-w/2,-h/2,w,h,44);c.fill();c.stroke();if(tail){c.beginPath();c.moveTo(tail*w*.12-34,h/2-4);c.lineTo(tail*w*.12+34,h/2-4);c.lineTo(tail*w*.24,h/2+62);c.closePath();c.fillStyle=col;c.fill()}c.restore()};
const plain=(c,s,x,y,z,col,a=1)=>{c.save();c.translate(x,y);c.scale(a,a);c.font=z+'px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,0,0);c.restore()};
const pop=(t,t0)=>ease.back(clamp((t-t0)/.22));
const slices=(c,x,y,n,tot,a)=>{for(let i=0;i<tot;i++){c.save();c.translate(x-(tot-1)*27+i*54,y);c.scale(a,a);c.fillStyle=i<n?'#ffb52e':'rgba(20,18,31,.14)';c.beginPath();c.moveTo(-22,-24);c.lineTo(22,-24);c.lineTo(0,30);c.closePath();c.fill();if(i<n){c.fillStyle='#c9823a';c.fillRect(-24,-32,48,11)}c.restore()}};
window.hud=(c,t,text)=>{
 // speech cards while they argue
 const card=(t0,t1,side,l1,l2,n)=>{if(t<t0||t>t1)return;const a=pop(t,t0),x=side<0?292:788;wrap(c,x,650,470,210,side<0?CD:CM,a,side<0?-1:1);plain(c,l1,x,605,58,'#14121f',a);if(n)slices(c,x,697,n,8,a*.98);else plain(c,l2,x,690,64,side<0?'#e0582a':'#1c7be0',a)};
 card(T.d1+.1,T.m1-.05,-1,'DEE WANTS','',4);card(T.m1,T.d2-.02,1,'MOE WANTS','',6);card(T.d2,T.stop,-1,'"I paid','the same!"');card(T.m2,T.stop,1,'"I\'m','hungrier!"');
 if(t>=T.stop+.6&&t<T.df-.15){text('◀◀',540,700,190,'#ffd23f',1+.08*Math.sin(t*30))}
 if(t>=EX&&t<EX2){const spl=t>T.split+.2,ad=ease.io(seg(t,T.after+.2,T.after+1.3));
  const a=pop(t,T.df-.1),b=pop(t,T.mf-.1);const dx=spl?18*ease.out(seg(t,T.split+.2,T.split+.5)):0;
  wrap(c,285-dx,690,470,300,CD,a);plain(c,'DEE: "FAIR"',285-dx,590,62,'#e0582a',a);plain(c,'paid the same',285-dx,668,52,'#14121f',a);plain(c,'= SAME SHARE',285-dx,735,56,'#14121f',a);slices(c,285-dx,800,4,8,a*.9);
  if(b>0){wrap(c,795+dx,690,470,300,CM,b);plain(c,'MOE: "FAIR"',795+dx,590,62,'#1c7be0',b);plain(c,'needs more',795+dx,668,52,'#14121f',b);plain(c,'= BIGGER SHARE',795+dx,735,56,'#14121f',b);slices(c,795+dx,800,6,8,b*.9)}
  if(spl){const k=pop(t,T.split+.2);c.save();c.translate(540,690);c.scale(1,k);c.strokeStyle='#14121f';c.lineWidth=26;c.lineJoin='round';const z=()=>{c.beginPath();[[0,-210],[-22,-120],[20,-40],[-20,45],[22,130],[0,215]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};z();c.strokeStyle='#ff4b4b';c.lineWidth=13;z();c.restore();if(t<T.after)text('SPLIT HERE',540,930,76,'#ff6b5a',pop(t,T.split+.5))}
  if(ad>0){const ar=(x0,y0,ex,ey,col)=>{const x=lerp(x0,ex,ad),y=lerp(y0,ey,ad);c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',30],[col,17]]){c.strokeStyle=cc;c.fillStyle=cc;c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.lineTo(x,y);c.stroke();const r=Math.atan2(ey-y0,ex-x0);c.beginPath();c.moveTo(x-44*Math.cos(r-.55),y-44*Math.sin(r-.55));c.lineTo(x,y);c.lineTo(x-44*Math.cos(r+.55),y-44*Math.sin(r+.55));c.stroke()}c.restore()};ar(330,1010,690,900,CD);ar(750,1010,390,900,CM);if(ad>.95)text('MISSED',540,1010,72,'#ff6b5a',pop(t,T.after+1.3))}}
 if(t>=T.fix+.5&&t<T.d3+.1){const a=pop(t,T.fix+.5),two=t>T.m3;wrap(c,540,690,820,190,'#5ac46a',a);if(!two){plain(c,'what we PAID',310,690,54,'#e0582a',a);plain(c,'or',530,690,48,'#14121f',a);plain(c,'what we NEED',765,690,54,'#1c7be0',a)}else{slices(c,540,690,5,8,a*1.35)}}
 if(t>E.m4+.6)text('Fair enough.',540,345,118,'#ffd23f',pop(t,E.m4+.6))};
K.expose(t=>{
 const fz=t>=T.stop&&t<T.fix;const wt=fz?T.stop:t;
 const dt=talk(t,'d1','d2','d3'),mt=talk(t,'m1','m2','m3','m4');
 const mad=t>T.d2-.1&&t<T.fix-.1,ok=t>T.fix&&t<T.m4;const look=t>T.m4-.45;const see=t>E.m4+.25;
 const bs={t:wt};
 D.set({...bs,seed:.7,talk:fz?.3:dt,look:look?(see?[.5,-.7]:[.4,-1]):[.9,-.05],turn:look?.2:.5,nod:look?.28:0,mood:look?2:ok?1:mad||dt>0?-1:0,open:look?1.3:1,mw:ok?1.5:1.1,arms:mad?[.6,1.35]:[.25,t<E.d1?1.0+dt*.5:.25],fwd:[0,t<E.d1?.9:0]});
 Mo.set({...bs,seed:1.9,talk:fz?.25:mt,look:look?(see?[-.5,-.7]:[-.4,-1]):[-.9,-.05],turn:look?-.2:-.5,nod:look?.28:0,mood:look?2:ok?1:mad||mt>0?-1:0,open:look?1.3:1,mw:ok?1.5:1.1,arms:mad?[1.35,.6]:look?[1.9,1.9]:[mt>0&&!ok?1.1+mt*.4:.25,.25],fwd:[mt>0&&t<E.m1?.6:0,0]});
 const hop=(x)=>Math.abs(Math.sin(wt*13))*x*.1;D.g.position.y=-3.0+hop(fz?0:dt);Mo.g.position.y=-3.0+hop(fz?0:mt);const lean=mad?.2:0;D.g.position.x=-1.5+lean;Mo.g.position.x=1.5-lean;
 const eat=T.d3+.3;sl.forEach((s,i)=>{const k=seg(t,eat+i*.11,eat+i*.11+.3);s.g.visible=k<1;s.g.position.set(k*1.2,Math.sin(k*3.14)*.25-.25*k*k,k*1.2);const d=t<E.m1?(i%2?.0:.0):0;s.g.scale.setScalar(1-.5*k)});
 const up=ease.back(seg(t,E.m4+.12,E.m4+.5));const pk=ease.io(seg(t,eat-.15,eat+.15))*(1-ease.io(seg(t,eat+1.05,eat+1.3)));dog.position.set(lerp(1.0,.0,up*0),lerp(-3.05,-1.28,Math.max(up,pk*.42)),lerp(2.6,2.75,up));dog.visible=dog.position.y>-3;dog.rotation.set(0,Math.sin(t*3)*.12,up>.5?Math.sin(t*5)*.09:0);dog.scale.setScalar(1);
 df.set({open:up>.3?(t%1.3<.12?.1:.8):1.1,look:up>.3?[0,.2]:[-1,.4]});tongue.visible=up>.3;tongue.position.y=-.3+Math.sin(t*12)*.03;
 const p=kf(t,[[0,[-.25,.15,9.6]],[T.m1-.2,[-.15,.15,9.9]],[T.m1+.25,[.25,.15,9.9]],[T.d2-.05,[.2,.15,10]],[T.d2+.15,[0,-.05,9.2]],[T.stop,[0,-.1,8.8]],[T.stop+.6,[0,-.1,8.8]],[T.df-.1,[0,.3,10.9]],[T.fix,[0,.3,10.7]],[T.m4-.2,[0,.1,10.2]],[T.m4+.2,[0,-.35,9.2]],[E.m4+.1,[0,-.35,9.1]],[E.m4+.55,[.1,-.2,9.6]],[TL.dur,[.1,-.2,9.3]]]);
 const[sx,sy]=mad&&!fz?shake(t,.02,50):t>T.split+.2&&t<T.split+.5?shake(t,.05,60):[0,0];cam.position.set(p[0]+sx,p[1]+1.0+sy,p[2]);cam.lookAt(p[0],p[1]-.25,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
