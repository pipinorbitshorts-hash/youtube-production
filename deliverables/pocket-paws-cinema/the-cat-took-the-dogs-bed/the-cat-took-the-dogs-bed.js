// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'living',time:'day',look:{rug:'#8b6fd6',sofa:'#3fae9f',wall:'#ffd7c2'},meta:{title:'The Cat STOLE The Dog’s Bed 🐱🛏️ (He Has A Plan)',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:1.0,thumbText:'*MY BED!*',description:'',tags:[]}});
const Sc=S.scene;
const bed=(x,z,r,c1,c2,txt)=>{const g=new THREE.Group();g.position.set(x,.05,z);Sc.add(g);const o=mesh(new THREE.TorusGeometry(r,r*.27,20,56),mat(c1,{roughness:.95}),[0,r*.25,0],g);o.rotation.x=Math.PI/2;o.scale.z=1.15;const q=sph(r*.95,mat(c2,{roughness:1}),[0,r*.12,0],g);q.scale.y=.22;label(txt,r*.8,r*.3,{color:'#fff',par:g,pos:[0,r*.27,r*1.285]});return g};
const BX=-.55,BZ=-.35,big=bed(BX,BZ,1.02,'#3f7cf0','#ffe9c4','DOG'),sm=bed(1.2,.95,.42,'#ff6b8a','#fff1de','CAT');const SY=.33,sY=.16;
const C=S.add('cat',{at:[BX-.12,SY,BZ],scale:.82,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),D=S.add('dog',{at:[.85,0,.2],scale:.92}),B=S.add('bear',{at:[-7,0,.5],scale:1.45}),H=S.add('hamster',{at:[7,0,1.3],scale:.5});
// treat tin
const tin=new THREE.Group();Sc.add(tin);cyl(.24,.24,.42,mat('#ffcf3f',{metalness:.3,roughness:.35}),[0,.21,0],tin);cyl(.26,.26,.07,mat('#ff5a6e'),[0,.45,0],tin);label('TREATS',.42,.16,{color:'#ff5a6e',par:tin,pos:[0,.22,.245]});
S.each(t=>{const on=t>8.8&&t<13.6;tin.visible=on;if(!on)return;const k=t>10.0&&t<11.6?1:0;const p=new THREE.Vector3();D.rig.g.updateMatrixWorld(true);(D.rig.mouth||D.rig.g).getWorldPosition(p);const u=clamp((t-12.4)/.7);tin.position.set(lerp(p.x,4.6,ease.out(u)),lerp(p.y-.25,.0,u)+Math.sin(u*3.1)*1.6+(k?Math.sin(t*34)*.09:0),p.z+.1);tin.rotation.z=k?Math.sin(t*34)*.3:u*-9});
// 1 mine!
C.feel(0,'asleep').pose(0,'sleep').turn(0,.35,.01);D.feel(0,'shock').look(0,C).turn(0,-.75,.01);S.sfx(.1,'alert',.5).sfx(.5,'purr',.5);D.look(1.2,'cam').feel(1.3,'neutral').look(1.9,C).feel(2.0,'strain').pose(2.0,'tap');S.sfx(2.1,'bark',.5).sfx(2.6,'bark',.5);C.feel(2.4,'smug').look(2.5,'cam').feel(3.4,'asleep').look(3.4,null);S.sfx(3.4,'purr',.6);
// 2 the small bed
D.pose(3.6,'idle').feel(3.6,'sad').look(3.6,[1.2,.3,.95]).turn(3.6,null,.2).walk(3.8,4.4,[1.0,0,.4]).hop(4.5,4.95,[1.2,sY,.9],{h:.4}).pose(5.0,'sit').turn(4.95,0,.2).look(5.1,'cam').feel(5.0,'strain').squash(4.95,.3);S.sfx(4.95,'squeak',.8);S.each(t=>{if(t>4.95&&t<8.3){sm.scale.set(1.18,.6,1.18);D.rig.g.rotation.z+=Math.sin(t*3.2)*.09}else{sm.scale.set(1,1,1)}});D.feel(6.2,'sad').look(6.6,C).look(7.4,'cam').feel(7.5,'smug').emote(7.55,'!',.6);S.sfx(7.55,'ding',.7);
// 3 treats
D.pose(8.2,'idle').hop(8.3,8.65,[.75,0,.7],{h:.3}).look(8.7,'cam').feel(8.8,'smug').turn(9.6,-.5,.2).look(9.7,C).feel(10,'joy');S.sfx(8.8,'pop',.6);for(let i=0;i<9;i++)S.sfx(10.05+i*.17,i%2?'click':'snap',.5);
C.feel(10.4,'shock').look(10.5,D).emote(10.5,'!',.6).pose(11.0,'idle').feel(11.0,'love').turn(11,null,.1).look(12.3,[5,1,1]).hop(12.0,12.4,[.25,0,.95],{h:.6}).run(12.75,13.5,[4.6,0,1.1]);S.sfx(11.0,'meow',.7).sfx(12.4,'whoosh',.6).sfx(13.1,'click',.5);D.pose(12.35,'pounce').look(12.5,[4,.5,.5]);
D.pose(13.2,'idle').turn(13.2,null,.1).run(13.3,13.9,[.1,0,.6]).hop(13.9,14.45,[BX,SY,BZ],{h:.9}).pose(14.5,'sleep').feel(14.5,'love').turn(14.45,.6,.2).feel(15.4,'asleep');S.sfx(14.45,'puff',.5).sfx(14.6,'heart',.6);big.scale.set(1,1,1);
// 4 the cat answers
C.place(15.3,[4.4,0,1.2]).walk(15.6,16.7,[1.35,0,.75]).feel(15.6,'neutral').turn(16.7,-.7,.2).look(16.8,D).look(17.6,'cam').feel(17.7,'smug').emote(17.75,'!',.6).turn(18.1,null,.1).walk(18.2,18.9,[4.0,0,.5]);S.sfx(17.75,'ding',.7);
S.sfx(19.3,'ding',1).sfx(19.62,'ding',.8);D.feel(19.4,'shock').emote(19.4,'!',.6).pose(19.6,'idle').feel(19.7,'joy').look(19.7,[-5,1,1]).turn(19.6,null,.1).hop(20.0,20.4,[-1.1,0,.95],{h:.6}).run(20.4,21.0,[-5,0,1.1]);S.sfx(19.7,'bark',.8).sfx(20.1,'bark',.8).sfx(20.6,'bark',.6);
C.walk(20.6,21.3,[.8,0,.4]).hop(21.3,21.8,[BX,SY,BZ],{h:.8}).turn(21.8,.3,.1).pose(21.85,'sit').feel(21.5,'smug').look(21.8,'cam');S.sfx(22.0,'purr',.6);
// 5 somebody is at the door
S.sfx(23.2,'ding',1).sfx(23.52,'ding',.8);C.look(23.4,[-5,1,1]).feel(23.4,'neutral');for(let i=0;i<5;i++)S.sfx(24.0+i*.42,'bigthud',.6);S.shake(24,.05,2.2);D.place(23.6,[-5,0,1.7]);
B.feel(23,'sleepy').walk(24.0,25.9,[-1.75,0,.45],{sfx:false});C.feel(24.6,'shock').look(24.6,B).pose(25.6,'idle').feel(25.8,'scared').turn(26,null,.1).hop(26.1,26.5,[.75,0,1.0],{h:.7,sfx:false});S.sfx(26.1,'meow',.7);
B.hop(26.3,26.9,[BX,SY-.05,BZ],{h:.5,sfx:false}).turn(26.9,.35,.2).pose(26.95,'sleep').feel(26.95,'asleep').squash(26.9,.35);S.sfx(26.9,'bigthud',1).shake(26.9,.14,.45).fx(26.9,'dust',[BX,.3,.8]);S.each(t=>{const k=t>26.9?1:0;big.scale.set(1+.12*k,1-.35*k,1+.12*k)});for(const t of[28,29.6,31.2,32.8])S.sfx(t,'purr',.8);
D.walk(26.6,28.0,[-.35,0,1.75],{sfx:false}).turn(28,-.1,.2).look(27.4,B).feel(27.4,'shock');C.turn(26.6,-.6,.2).look(26.6,B).feel(27.3,'neutral').look(28.4,D);D.look(28.5,C).feel(28.8,'neutral').look(29.2,'cam');C.look(29.2,'cam');S.sfx(28.6,'tick',.5).sfx(29.2,'tick',.5);
// 6 one small bed for two
D.turn(29.7,null,.1).look(29.7,[1.2,.3,.9]).walk(29.7,30.3,[.55,0,1.2]).hop(30.35,30.75,[1.02,sY,.98],{h:.35}).pose(30.8,'sit').turn(30.75,.1,.1).look(30.9,'cam').feel(30.9,'strain');C.look(29.7,D).turn(30.7,null,.1).hop(30.85,31.3,[1.18,1.42,.9],{h:.5}).pose(31.35,'sit').turn(31.3,-.1,.1).look(31.4,'cam').feel(31.4,'strain');S.sfx(30.75,'squeak',.7).sfx(31.3,'squeak',.8);
S.each(t=>{if(t>30.75){sm.scale.set(1.18,.6,1.18);const w=Math.sin(t*3)*.05;D.rig.g.rotation.z+=w;if(t>31.3){C.rig.g.rotation.z+=w;C.rig.g.position.x-=w*1.4}}});D.feel(32.4,'neutral');C.feel(32.4,'neutral').look(32.6,B);D.look(32.7,B);S.sfx(32.6,'tick',.5);
const m=(t,d,x,y,e=0,h=2.3)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,7.4,0,1.15);m(4.6,6.8,.35,1.05,.6);m(8.6,7.4,.1,1.2,.5);m(13.4,7.0,-.2,1.15,.5);m(16.0,7.4,.1,1.15,.5);m(23.4,8.2,-.2,1.4,.6);m(29.6,7.8,.1,1.35,.6);
S.cap(0,2.2,'That’s *MY BED!*',{size:125}).cap(2.5,3.6,'Was.',{size:160}).cap(5.0,7.3,'This one is *yours*',{size:115}).cap(7.55,9.4,'Dog has *a plan*',{size:122}).cap(10.0,12.0,'*TREATS!*',{size:175}).cap(14.6,16.6,'*Victory.*',{size:160}).cap(17.75,19.1,'Cat has *a plan*',{size:122}).cap(19.35,21.2,'*DING DONG!*',{size:150}).cap(21.9,23.2,'Too *easy*',{size:145}).cap(23.4,25.8,'Wait... *who rang?*',{size:112}).cap(27.0,29.0,'It’s *HIS* bed now',{size:120}).cap(31.35,34,'We *don’t talk about it*',{size:95});S.caps.forEach(k=>k.y=290);
S.song('playful',0,3.4).song('sneaky',7.6,9.8).song('triumph',13.9,16.4).song('sneaky',17.0,19.2).song('chase',19.8,21.3).song('spooky',23.9,26.8).song('lofi',28.4,34);
S.play();
