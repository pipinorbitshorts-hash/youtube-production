// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'park',time:'day',meta:{title:'Do NOT Take The Biscuit 🍪🐶',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:.75,thumbText:'*IT’S A TRAP*',description:'',tags:[]}});
const Sc=S.scene,cb=mat('#cf9a62',{roughness:.9}),cb2=mat('#b98450',{roughness:.9});
// the trap: an upside-down box hinged at its back edge, held up by a stick
const TW=2.3,TH=1.55,TD=2.1,tr=new THREE.Group();Sc.add(tr);const lid=new THREE.Group();tr.add(lid);
box(TW,.06,TD,.02,cb,[0,TH,TD/2],lid);for(const k of[0,1])box(TW,TH,.06,.02,cb,[0,TH/2,k*TD],lid);for(const k of[-1,1])box(.06,TH,TD,.02,cb,[k*TW/2,TH/2,TD/2],lid);box(.5,TH,.07,.01,mat('#e8c896'),[0,TH/2,TD+.01],lid);
const stick=cyl(.05,.06,1.42,mat('#8a5a3a'),[-1.0,.71,.95],tr);
const T=[[0,.75],[1.75,.75],[1.95,0,'in'],[3.5,0],[3.9,.75,'back'],[8.5,.75],[8.7,0,'in'],[10.0,0],[10.4,.75,'back'],[15.6,.75],[15.85,0,'in'],[17.0,0],[17.35,.75,'back'],[21.0,.75],[21.2,.38,'in'],[31.4,.75]];
const TX=[[0,0],[13.2,0],[15.5,1.45,'io'],[17.0,1.45],[17.9,0,'io']];
const hole=mesh(new THREE.CircleGeometry(.95,48),new THREE.MeshBasicMaterial({color:'#1a1024'}),[0,.03,-.05],Sc);hole.rotation.x=-Math.PI/2;hole.castShadow=false;
const drops=[1.95,8.7,15.85];
S.each(t=>{const up=t>=31.2||kf(t,T)>.7;lid.rotation.x=-(t>=31.2?.75:kf(t,T));tr.position.set(t>=31.2?0:kf(t,TX),0,-1.05);let r=0;for(const d of drops)if(t>d+.15&&t<d+1.2)r=Math.sin(t*34)*.035*(1-(t-d)/1.3);tr.rotation.z=r;tr.position.y=Math.abs(r)*2;stick.visible=up&&!(t>13.2&&t<17.9);
 if(t>21.2&&t<31.2){tr.position.set(0,1.78-(t>21.75?.38*ease.out(clamp((t-21.75)/.2)):0),-.55);lid.rotation.x=0;tr.scale.setScalar(.62);tr.rotation.z=Math.sin(t*3)*.03}else tr.scale.setScalar(1);tr.visible=true;hole.visible=t>21.6&&t<31.2});
const Bi=S.add('biscuit',{at:[0,0,0],s:.85});
const D=S.add('dog',{at:[-1.95,0,1.0],scale:.72}),C=S.add('cat',{at:[-9,0,1],scale:.72,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),P=S.add('penguin',{at:[-9,0,1],scale:.72}),B=S.add('bear',{at:[-9,0,0],scale:1.25}),H=S.add('hamster',{at:[-9,0,0],scale:.55}),U=S.add('bunny',{at:[-9,0,0],scale:.72});
// 1 dog
D.feel(0,'joy').look(0,Bi).run(.05,1.0,[-1.05,0,.75]).walk(1.05,1.6,[-.35,0,.1]).pose(1.6,'sniff').hide(1.97);S.sfx(.1,'bark',.6).sfx(1.95,'bigthud',.9).shake(1.95,.08,.3).fx(1.95,'dust',[0,.15,1.1]).sfx(2.2,'bark',.35).sfx(2.7,'rise',.0);
S.sfx(3.15,'slurp',.4).sfx(3.6,'whoosh',.4).sfx(4.3,'ding',.5);
// 2 cat
C.place(4.6,[-3.1,0,1.2]).feel(4.6,'smug').walk(4.7,5.7,[-1.25,0,1.1]).look(5.7,Bi).pose(5.8,'sit').feel(5.8,'focus').look(6.4,'cam').feel(6.5,'smug').pose(6.9,'idle').look(6.9,[0,1.2,0]).feel(7.1,'love').walk(7.2,8.0,[-.15,0,.05]).pose(8.05,'sleep').feel(8.1,'asleep').turn(8.0,.5,.2).hide(8.72);
S.sfx(6.4,'tick',.4).sfx(7.1,'heart',.6).sfx(8.1,'purr',.6).sfx(8.7,'bigthud',.9).shake(8.7,.08,.3).fx(8.7,'dust',[0,.15,1.1]).sfx(9.1,'meow',.35).sfx(9.6,'slurp',.4).sfx(10.1,'whoosh',.4);
// 3 penguin takes it and leaves. The box follows him
P.place(10.9,[-3.1,0,1.2]).feel(10.9,'focus').walk(11,11.8,[-.75,0,.75]).pose(11.85,'reach').feel(12.2,'smug').look(12.4,'cam').pose(12.45,'hold').turn(12.6,1.2,.2).walk(12.7,15.3,[1.5,0,.25],{stay:1}).turn(12.62,null,.1).feel(14.3,'neutral').look(14.4,[0,1.5,-1]).feel(14.75,'shock').hide(15.87);
Bi.heldBy(P,12.35,15.87,{off:[-.1,-.1,.35]}).place(15.9,[0,0,0]).hide(15.87).show(17.95,false);
S.sfx(12.35,'pop',.5).sfx(12.5,'ding',.4);for(let t=13.3;t<15.4;t+=.3)S.sfx(t,'tick',.5);S.sfx(14.75,'alert',.5).sfx(15.85,'bigthud',1).shake(15.85,.1,.35).fx(15.85,'dust',[1.45,.15,1.1]).sfx(16.5,'slurp',.4).sfx(17.05,'whoosh',.4).sfx(17.9,'click',.5);
// 4 bear: too big
B.place(18.3,[-4.2,0,1.0]).feel(18.3,'happy').look(18.3,Bi).walk(18.4,20.0,[-1.4,0,.7],{sfx:false}).walk(20.0,20.9,[0,0,.15],{sfx:false}).turn(20.9,0,.25).pose(20.9,'sit').feel(21.2,'neutral').look(21.3,'cam');for(let i=0;i<5;i++)S.sfx(18.5+i*.5,'bigthud',.4);
S.sfx(21.2,'pop',.9).sfx(21.25,'thud',.6).sfx(21.7,'click',.6).sfx(21.8,'fall',.4);Bi.hide(20.6);B.look(21.9,[0,-1,2]).feel(21.9,'shock').pose(22.1,'panic');S.sfx(22.2,'squeak',.6);
S.each(t=>{if(t>21.75&&t<23)B.rig.g.position.y-=.38*ease.out(clamp((t-21.75)/.2))});
// below: the club
const X=30,rm=new THREE.Group();rm.position.x=X;Sc.add(rm);const wl=mat('#8a4fd0',{roughness:.9});box(12,.1,12,.02,mat("#6b3aa8"),[0,.0,2.5],rm);box(9,6,.2,.02,wl,[0,3,-2.6],rm);box(9,.3,2.05,.02,mat('#5e3290'),[0,4.0,-1.75],rm);box(9,.3,1.9,.02,mat('#5e3290'),[0,4.0,1.95],rm);for(const k of[-1,1])box(3.6,.3,1.9,.02,mat('#5e3290'),[k*2.75,4.0,.1],rm);
box(9,4,.3,.02,mat('#4a2675'),[0,6.1,2.9],rm);
const bulbs=[];for(let i=0;i<11;i++){const m=new THREE.MeshBasicMaterial({color:['#ff5a8a','#ffd23f','#5ff0c0','#6ab8ff'][i%4],toneMapped:false});const x=-2.8+i*.56;bulbs.push(sph(.1,m,[x,3.2-Math.sin(i/10*Math.PI*2.999)**2*.28,-2.35],rm))}
const sg=S.add('sign',{at:[X,1.5,-2.35],text:'BISCUIT CLUB',w:3.0,h:.75,bg:'#ff5a6e',post:false});
for(let i=0;i<15;i++){const row=i<7?0:i<12?1:2,k=i<7?i-3:i<12?i-9:i-13;S.add('biscuit',{at:[X+k*.42,row*.38,-1.75+row*.05],s:.5,name:'bs'+i})}
S.each(t=>{bulbs.forEach((b,i)=>b.scale.setScalar(.8+.5*Math.max(0,Math.sin(t*8+i*1.7))))});
const at=(x,z,y=0)=>[X+x,y,z];
D.place(23,at(-1.45,.5)).show(23,false).pose(23,'dance').feel(23,'joy').look(23,'cam');C.place(23,at(1.45,.5)).show(23,false).pose(23,'dance').feel(23,'smug').turn(23,-.2,.01);P.place(23,at(-.75,-.7)).show(23,false).pose(23,'dance').feel(23,'joy');H.place(23,at(.55,1.3)).pose(23,'dance').feel(23,'joy').turn(23,0,.01);
B.place(23,at(0,.1,3.35)).pose(23,'panic').turn(23,0,.01);S.sfx(23.0,'tada',.6);
for(const A of[D,C,P,H])A.pose(25.2,'idle').feel(25.2,'shock').look(25.2,at(0,0,3.6));S.sfx(25.1,'squeak',.8).sfx(25.5,'tick',.4).sfx(26,'tick',.4);S.each(t=>{if(t>=23&&t<26.9)B.rig.g.position.y-=clamp((t-25.2)/1.5)*.35+Math.abs(Math.sin(t*6))*.05});
B.fall(26.9,27.3,at(0,.1),{sfx:false,land:'thud'}).pose(27.3,'sit').feel(27.3,'shock').feel(28.0,'joy').pose(28.3,'dance').look(27.6,'cam').squash(27.3,.4);S.sfx(26.85,'pop',1).sfx(27.3,'bigthud',1).shake(27.3,.14,.45).fx(27.3,'dust',at(0,.6,.2));
for(const A of[D,C,P,H])A.hop(27.32,27.75,null,{h:.5,sfx:false}).look(27.8,B).feel(27.9,'joy').pose(28.3,'dance');S.fx(28.3,'confetti',at(0,.4,2)).sfx(28.4,'bark',.5);
H.pose(29.6,'idle').look(29.6,'cam').feel(29.6,'smug').pose(29.8,'reach');S.sfx(30.2,'click',.7).sfx(30.4,'ding',.6);
// up again: next guest. It loops
Bi.place(31.2,[0,0,0]).show(31.2,false);U.place(31.2,[-3.4,0,1.1]).feel(31.2,'happy').look(31.2,Bi).run(31.4,32.5,[-1.35,0,.95]).pose(32.5,'sniff').feel(32.6,'love').look(33.1,'cam');S.sfx(31.25,'whoosh',.4).sfx(32.6,'heart',.5);
const m=(t,d,x,y,e=0,h=1.7)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,7.6,-.35,1.2);m(3.4,6.6,0,1.1,.4);m(4.6,7.6,-.35,1.2,.4);m(10.8,7.8,-.2,1.25,.4);m(13,8.2,.4,1.25,.8);m(17.2,8.4,-.2,1.4,.7);m(21.4,6.8,0,1.5,.4);S.cam(23,'mid',at(0,0,1.75),0,{d:9.4,h:1.2});S.cam(27.6,'mid',at(0,0,1.5),.5,{d:8.6,h:1.2});S.cam(29.6,'mid',at(.3,0,.95),.5,{d:5.6,h:1.2});m(31.2,7.6,-.35,1.2);
S.cap(.0,1.7,'Do *NOT* take the biscuit',{size:96}).cap(2.0,3.3,'*TRAP!*',{size:190}).cap(3.95,5.6,'Wait... *where is he?*',{size:102}).cap(6.0,7.0,'I know *it’s a trap*',{size:110}).cap(7.2,8.6,'...but *it’s a box*',{size:115}).cap(10.4,12.2,'Penguin has *a plan*',{size:108}).cap(12.5,14.0,'Got it. *Bye!*',{size:130}).cap(14.3,15.7,'Uh... *behind you*',{size:112}).cap(18.5,20.5,'Now a *BIG* one',{size:130}).cap(21.3,22.9,'He doesn’t *fit!*',{size:125}).cap(23.05,25.1,'So THAT’S *where they go*',{size:92}).cap(25.3,26.8,'...is that *a bear?*',{size:112}).cap(28.2,29.9,'*Everyone’s invited!*',{size:106}).cap(31.3,34,'Do *NOT* take the biscuit',{size:96});S.caps.forEach(k=>k.y=290);
S.song('sneaky',0,1.7).song('sneaky',4.6,8.5).song('sneaky',10.6,14.6).song('spooky',18.2,20.9).song('playful',23,25.1).song('triumph',28.2,31.1).song('sneaky',31.3,34);
S.play();
