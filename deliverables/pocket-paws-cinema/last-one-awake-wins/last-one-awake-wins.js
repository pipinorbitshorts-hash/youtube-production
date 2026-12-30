// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,tex} from './_snackprops.js';
const S=story({dur:35,set:'living',time:'night',exposure:1.45,look:{rug:'#6a7fe0',sofa:'#e0719a'},meta:{title:'Last One AWAKE Wins 😴🐰 (Look At The Bunny)',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:14.9,thumbText:'*STILL AWAKE?*',description:'',tags:[]}});
const Sc=S.scene,DAY=k=>k;
// wall clock and window: the night goes by
const TM=[[0,'9:00 PM'],[2.6,'9:04 PM'],[4.6,'11:00 PM'],[8.3,'1:00 AM'],[10.5,'2:00 AM'],[14,'3:30 AM'],[16.6,'5:00 AM'],[19.2,'6:00 AM'],[30,'7:00 AM'],[33.0,'9:00 PM']];
box(1.9,.72,.16,.08,mat('#23284a'),[0,2.95,-4.35],Sc);const ds=TM.map(([,s])=>{const p=mesh(new THREE.PlaneGeometry(1.75,.6),new THREE.MeshBasicMaterial({map:tex(512,176,(c,w,h)=>{c.fillStyle='#141730';c.fillRect(0,0,w,h);c.fillStyle='#ffcf4a';c.font='112px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2+6)}),toneMapped:false}),[0,2.95,-4.25],Sc);return p});
const sky=new THREE.MeshBasicMaterial({map:tex(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6cc4ff');g.addColorStop(1,'#ffe3a8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff6c8';c.beginPath();c.arc(70,180,34,0,7);c.fill();c.fillStyle='#fff';c.fillRect(w/2-5,0,10,h);c.fillRect(0,h/2-5,w,10)}),transparent:true,opacity:0});mesh(new THREE.PlaneGeometry(2.1,2.1),sky,[0,4.7,-4.3],Sc).castShadow=false;
const K0=S.lights.key.intensity,H0=S.lights.hemi.intensity,kc=S.lights.key.color.clone(),hc=S.lights.hemi.color.clone(),kd=new THREE.Color('#ffe2b0'),hd=new THREE.Color('#fff4e6');
S.each(t=>{let i=0;TM.forEach(([a],k)=>{if(t>=a)i=k});ds.forEach((p,k)=>p.visible=k===i);const k=t>33?0:ease.io(clamp((t-18.6)/1.6));sky.opacity=k;S.lights.key.intensity=lerp(K0,2.2,k);S.lights.hemi.intensity=lerp(H0,.9,k);S.lights.key.color.copy(kc).lerp(kd,k);S.lights.hemi.color.copy(hc).lerp(hd,k)});
for(const[a]of TM.slice(1,8))S.sfx(a,'tick',.6);
const D=S.add('dog',{at:[-1.2,0,.95],scale:.85,face:.15}),C=S.add('cat',{at:[-.32,0,1.25],scale:.78,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),B=S.add('bear',{at:[-.62,0,-.75],scale:1.2}),U=S.add('bunny',{at:[.55,0,.95],scale:.85,face:-.12}),H=S.add('hamster',{at:[1.35,.2,-.75],scale:.62});
// hamster wheel
const wh=new THREE.Group();wh.position.set(1.35,.98,-.75);Sc.add(wh);const wm=mat('#ff8a3d',{roughness:.4}),wm2=mat('#ffd23f',{roughness:.5});for(const z of[-.34,.34])mesh(new THREE.TorusGeometry(.82,.05,12,56),wm,[0,0,z],wh);for(let i=0;i<16;i++){const a=i/16*6.283,b=box(.07,.07,.68,.02,wm2,[Math.cos(a)*.82,Math.sin(a)*.82,0],wh);b.rotation.z=a}for(let i=0;i<4;i++){const b=box(1.6,.05,.05,.02,wm,[0,0,-.36],wh);b.rotation.z=i*.785}
for(const k of[-1,1]){const l=box(.08,1.15,.1,.03,mat('#5b6da6'),[1.35+k*.3,.5,-1.16],Sc);l.rotation.z=k*.35}
const WA=[[0,0],[26.0,-150,'lin'],[27.2,-153.5,'out'],[33,-153.5],[35,-165,'lin']];
S.each(t=>{wh.rotation.z=kf(t,WA)});
H.feel(0,'joy');H.run(0,26.2,[1.35+130,.2,-.75],{sfx:false,e:'lin'});for(let t=0;t<26;t+=.24)S.sfx(t,'step2',.07);
S.each(t=>{if(t<27.2||t>33){const g=H.rig.g;g.position.set(1.35,.26+(g.position.y-.2),-.75);g.rotation.set(0,1.25,0)}});
// everyone starts wide awake
for(const A of[D,C,B])A.look(0,'cam').feel(0,'joy');D.pose(0,'cheer');C.pose(0,'sit').feel(0,'smug');B.pose(0,'dance');S.sfx(.1,'bark',.5);
const Z=(A,L)=>L.forEach(t=>A.emote(t,'z',1.0)); // quiet snores
const flop=(A,t0,t1,s)=>{S.each(t=>{if(t>t0&&t<t1){const k=ease.in(clamp((t-t0)/.35))*(1-ease.io(clamp((t-(t1-.35))/.35)));A.rig.g.rotation.z+=s*k;A.rig.g.position.y+=.28*k*A.rig.h*.5}})};
// 9:04 dog
D.feel(1.9,'sleepy').pose(1.9,'idle').feel(2.35,'asleep').pose(2.35,'sleep');flop(D,2.4,30.4,1.35);S.sfx(2.72,'bigthud',.7).fx(2.72,'dust',[-1.2,.1,1.2]).sfx(3.4,'puff',.35);C.look(2.8,D).look(4.2,'cam');B.look(2.8,D).feel(2.8,'shock').feel(4.2,'neutral').pose(2.8,'idle').look(4.3,'cam');
// 11 cat
C.feel(4.7,'neutral').pose(4.8,'stretch').pose(5.7,'sleep').feel(5.8,'sleepy').look(5.5,'cam').feel(6.6,'smug').feel(7.1,'asleep').look(7.1,null);S.sfx(5.0,'meow',.35).sfx(6.0,'purr',.5).sfx(7.2,'purr',.5);S.each(t=>{if(t>5.7&&t<30.7)C.rig.g.rotation.y+=-.5*clamp((t-5.7)/.3)});
// 1 AM bear fights it
B.feel(8.3,'sleepy');const nod=t=>{let k=0;for(const[a,b]of[[8.6,9.5],[10.0,11.0],[11.3,12.0]])if(t>a&&t<b+.12)k=ease.in(clamp((t-a)/(b-a)))*(1-clamp((t-b)/.12));return k};S.each(t=>{const k=nod(t);if(k){B.rig.g.rotation.x+=.42*k;B.rig.g.rotation.z+=.12*k}});
for(const b of[9.5,11.0])B.feel(b,'shock').feel(b+.45,'sleepy');S.sfx(9.5,'alert',.45).sfx(11.0,'alert',.5).sfx(8.7,'fall',.2).sfx(10.1,'fall',.25);B.feel(11.6,'asleep').pose(12.0,'sleep');flop(B,12.1,30.6,-1.35);S.sfx(12.1,'fall',.5).sfx(12.46,'bigthud',1).shake(12.46,.16,.5).fx(12.46,'dust',[-.1,.2,-.5]);
S.each(t=>{const u=(t-12.48)/.4;if(u>0&&u<1){const y=4*.45*u*(1-u);for(const A of[D,C,U])A.rig.g.position.y+=y}});
// bunny: not a single blink. The eyes are paper
const pe=[];const pm=mat('#ffffff',{roughness:.9}),pk=mat('#1b1b26',{roughness:.6});
const mk=()=>{const g=new THREE.Group();Sc.add(g);const c=cyl(.15,.15,.012,pm,[0,0,0],g);c.rotation.x=Math.PI/2;c.scale.z=1.2;const q=cyl(.085,.085,.014,pk,[0,-.005,.006],g);q.rotation.x=Math.PI/2;q.scale.z=1.25;const w=cyl(.03,.03,.016,pm,[.03,.045,.009],g);w.rotation.x=Math.PI/2;return g};pe.push(mk(),mk());
const uu=U.update.bind(U);U.update=(t,s)=>{const k=s.t,q=(t>30.9&&t<33)?t:t>21.5&&t<=30.9?100+t*.0:1.0;s.t=1.0;uu(t>30.9&&t<33?t:t<21.5||t>=33?1:t,s);s.t=k};
U.feel(0,'asleep').pose(0,'sit').turn(0,-.12,.01);
const eyeW=new THREE.Vector3();window.EYE=[.165,1.1,.555];
S.each(t=>{const g=U.rig.g;g.updateMatrixWorld(true);pe.forEach((p,i)=>{const k=i?1:-1,off=[22.6,23.5][i];const e=window.EYE;eyeW.set(k*e[0],e[1],e[2]);g.localToWorld(eyeW);p.visible=t<30.9||t>=33;p.position.copy(eyeW);p.rotation.set(-.08,g.rotation.y+k*.3,0);p.scale.setScalar(.85);if(t>off&&t<33){const u=clamp((t-off)/1.1),sw=Math.sin(u*9)*(1-u);p.position.y=lerp(eyeW.y,.05,ease.in(u));p.position.x+=k*.12*u+sw*.16;p.position.z+=.5*u;p.rotation.set(-1.5*u,g.rotation.y+k*.3,sw*.7)}})});
S.sfx(14.6,'tick',.35).sfx(15.1,'tick',.35).sfx(15.6,'tick',.35).sfx(22.6,'pop',.6).sfx(23.5,'pop',.6).sfx(24.6,'wrong',.5);for(let t=1.5;t<21;t+=3.1)S.sfx(t,'puff',.09);
// morning
S.sfx(19.3,'ding',.7).sfx(19.7,'sparkle',.4);
S.each(t=>{if(t>25.6&&t<30.9){const k=ease.in(clamp((t-25.6)/.4));U.rig.g.rotation.z-=1.35*k;U.rig.g.position.y+=.3*k}});S.sfx(25.98,'thud',.7).fx(25.98,'dust',[.8,.1,1.2]);
// winner
H.feel(20,'joy').place(27.19,[1.35,.2,-.75]).hop(27.2,27.8,[1.2,0,1.0],{h:.9}).turn(27.2,-.2,.1).pose(27.9,'cheer').look(27.8,'cam').feel(27.8,'joy');const ST=S.add('star',{at:[1.2,1.5,1.0],r:.42,hidden:true});ST.show(27.9,false).place(27.89,[1.2,3.0,1.0]).slide(27.9,28.4,[1.2,1.12,1.0],{e:'out'});S.sfx(28.0,'tada',.9).fx(28.1,'confetti',[1.1,1.0,1.0]);S.each(t=>{if(t>28.4&&t<29.4)ST.rig.g.rotation.y=Math.sin((t-28.4)*3)*.25});
H.feel(29.2,'sleepy').pose(29.2,'idle').feel(29.6,'asleep').pose(29.6,'sleep');S.each(t=>{if(t>29.65&&t<33){const k=ease.in(clamp((t-29.65)/.3));H.rig.g.rotation.z+=1.35*k;H.rig.g.position.y+=.2*k}});ST.slide(29.6,29.95,[1.1,.0,1.35],{e:'in'});S.sfx(29.95,'thud',.6);S.each(t=>{if(t>29.6){const k=clamp((t-29.6)/.35);ST.rig.g.rotation.x=-1.4*k;ST.rig.g.position.y+=.1*k}});ST.hide(33);
// the others wake up fresh
D.pose(30.5,'stretch').feel(30.5,'happy').pose(31.4,'sit').look(31.3,H).feel(31.6,'neutral').feel(32.2,'shock');C.pose(30.7,'stretch').feel(30.7,'happy').pose(31.5,'sit').look(31.5,H).feel(31.6,'neutral').look(32.3,'cam');B.pose(30.6,'cheer').feel(30.6,'joy').pose(31.6,'idle').look(31.6,H).feel(31.8,'neutral');U.pose(31.0,'stretch').feel(31.0,'happy').look(31.5,H);S.sfx(30.6,'ding',.6).sfx(30.7,'bark',.5).sfx(32.2,'tick',.5);
// again
for(const A of[D,C,B])A.look(33,'cam').feel(33,'joy');D.pose(33,'cheer');C.pose(33,'sit').feel(33,'smug');B.pose(33,'dance');U.feel(33,'asleep').pose(33,'sit');H.place(33,[1.35,.2,-.75]).run(33.01,35,[12,.2,-.75],{sfx:false}).feel(33,'joy').pose(33,'idle').turn(33,1.25,.01);S.sfx(33,'pop',.8).sfx(33.1,'bark',.5);
const m=(t,d,x,y,e=0,h=1.9)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,7.9,.05,1.45);m(2.3,7.0,-.75,1.2,.4);m(4.4,6.6,-.35,1.15,.4);m(8.2,7.4,-.2,1.45,.5);m(14.0,4.9,.5,1.15,.5);m(16.6,6.6,.8,1.2,.5);m(19.2,7.9,.05,1.45,.6);m(21.8,4.9,.5,1.1,.6);m(26.9,6.8,.55,1.25,.5);m(30.3,7.9,.05,1.4,.5);m(33,7.9,.05,1.45);
S.cap(0,1.9,'Last one awake *WINS*',{size:104}).cap(2.75,4.3,'Dog: *4 minutes*',{size:122}).cap(4.9,6.5,'“Just *resting my eyes*”',{size:92}).cap(7.0,8.2,'Cat is *OUT*',{size:145}).cap(8.6,10.9,'Bear is *fighting it...*',{size:98}).cap(12.3,13.7,'*TIMBER!*',{size:170}).cap(14.1,16.4,'Bunny *hasn’t blinked*',{size:100}).cap(16.8,18.9,'He *won’t stop*',{size:135}).cap(19.4,21.6,'*6 AM.* Two left',{size:125}).cap(22.7,24.4,'Wait... is that *PAPER?*',{size:90}).cap(24.6,26.8,'Asleep *since 9 PM*',{size:112}).cap(28.0,29.4,'*HAMSTER WINS!*',{size:120}).cap(29.6,30.4,'...oh',{size:150}).cap(30.9,32.8,'Good morning! *Who won?*',{size:84}).cap(33.0,35,'Last one awake *WINS*',{size:104});S.caps.forEach(k=>k.y=[14.1,22.7,24.6].includes(k.t0)?195:290);
S.song('playful',0,2.3).song('lofi',4.5,8.2).song('sneaky',8.4,12.0).song('sneaky',14,18.9).song('playful',19.4,22.3).song('triumph',28,29.5).song('playful',30.6,35);
S.play();
