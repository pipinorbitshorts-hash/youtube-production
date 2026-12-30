// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'park',time:'day',look:{seed:5},meta:{title:'The Cat Wants OUT. No, IN. No, OUT. 🚪🐱',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:.7,thumbText:'*LET ME OUT*',description:'',tags:[]}});
const Sc=S.scene;
// one wall with one door, and a floor in front of it
const wl=mat('#ffd9b0',{roughness:.9}),trim=mat('#ffffff',{roughness:.6}),WZ=-.55,WH=5.6,WW=5.6,DW=1.75,DH=2.35;
for(const k of[-1,1])box((WW-DW)/2,WH,.22,.02,wl,[k*(DW/2+(WW-DW)/4),WH/2,WZ],Sc);box(DW,WH-DH,.22,.02,wl,[0,DH+(WH-DH)/2,WZ],Sc);
for(const k of[-1,1])box(.16,DH+.1,.34,.03,trim,[k*(DW/2+.05),DH/2,WZ],Sc);box(DW+.42,.16,.34,.03,trim,[0,DH+.08,WZ],Sc);for(const k of[-1,1])box((WW-DW)/2-.1,.28,.06,.02,trim,[k*(DW/2+(WW-DW)/4+.05),.16,WZ+.14],Sc);
box(WW,.05,4.6,.02,mat('#c98a55',{roughness:.7}),[0,.025,WZ+2.3],Sc);for(let i=-6;i<=6;i++)box(.02,.012,4.55,.004,mat('#a86c3d'),[i*.42,.052,WZ+2.3],Sc);
const mat0=cyl(.8,.8,.03,mat('#5b8def',{roughness:1}),[0,.06,.55],Sc);mat0.scale.z=.6;
// picture and coat hook, so it looks like a home
box(.95,.75,.08,.03,mat('#b8703a'),[-1.75,2.9,WZ+.15],Sc);const pc=box(.78,.58,.05,.01,mat('#8fd3ff'),[-1.75,2.9,WZ+.18],Sc);sph(.13,mat('#ffd23f'),[-1.93,3.02,WZ+.2],Sc).scale.z=.2;const hl=sph(.26,mat('#62bf5e'),[-1.65,2.72,WZ+.2],Sc);hl.scale.set(1.2,.55,.12);
box(.6,.6,.1,.05,mat('#ff7a8a'),[1.75,2.85,WZ+.15],Sc);label('HOME',.52,.2,{color:'#fff',par:Sc,pos:[1.75,2.85,WZ+.22]});
const leaf=new THREE.Group();leaf.position.set(-DW/2,.05,WZ+.02);Sc.add(leaf);box(DW-.04,DH-.06,.12,.03,mat('#d9455f',{roughness:.5}),[DW/2,DH/2,0],leaf);for(const y of[.65,1.7])box(DW*.62,.72,.03,.03,mat('#c2354f'),[DW/2,y,.065],leaf);sph(.09,mat('#ffcf3f',{metalness:.5,roughness:.3}),[DW-.2,1.15,.12],leaf);
const flapF=box(.86,.9,.04,.03,mat('#ffd23f',{roughness:.5}),[DW/2,.5,.09],leaf),flap=box(.68,.74,.05,.03,mat('#7d8fc4',{roughness:.6}),[DW/2,.48,.12],leaf);
// door: 0 shut, 1 open
const OP=[[0,0],[1.55,0],[1.85,1,'out'],[4.3,1],[4.6,0,'in'],[6.0,0],[6.25,1,'out'],[7.7,1],[7.95,0,'in'],[9.0,0],[9.25,1,'out'],[13.0,1],[13.2,0,'in']];
const quick=[];for(let i=0;i<8;i++){const a=14.0+i*.5;quick.push([a,1],[a+.28,0]);OP.push([a,0],[a+.12,1,'out'],[a+.28,1],[a+.42,0,'in'])}
OP.push([28.0,0],[33.6,0]);
S.each(t=>{leaf.rotation.y=kf(t,OP)*1.75;const f=t>=19.6&&t<33.0;flapF.visible=flap.visible=f});
for(const[a,b]of[[1.55,4.58],[6,7.93],[9,13.18]])S.sfx(a,'click',.6).sfx(b,'thud',.6);quick.forEach(([a,o])=>S.sfx(a,o?'click':'thud',.45));
const C=S.add('cat',{at:[.1,.05,.5],scale:.85,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),D=S.add('dog',{at:[-3.6,.05,1.0],scale:.88}),P=S.add('penguin',{at:[-8,0,.4],scale:.9});
const meow=(...t)=>t.forEach(x=>S.sfx(x,'meow',.75));
// 1 out!
C.feel(0,'strain').turn(0,2.75,.01).pose(0,'tap').look(0,null);meow(.1,.8);D.feel(0,'happy').run(.35,1.4,[-1.25,.05,.55]).turn(1.4,.7,.1).look(1.5,C);
C.turn(1.9,0,.3).pose(1.95,'sit').feel(2.1,'neutral').look(2.3,[0,1,-3]).look(2.7,'cam').feel(2.9,'smug');D.feel(2.4,'neutral').look(2.4,C).look(3.4,'cam');S.sfx(2.6,'tick',.4).sfx(3.1,'tick',.4);
// 2 out! really
C.turn(4.75,2.75,.2).pose(4.8,'tap').feel(4.8,'strain');meow(4.85,5.4);D.look(4.8,C).feel(4.9,'shock').feel(6.3,'neutral');
C.pose(6.3,'idle').turn(6.3,null,.1).walk(6.4,7.5,[.05,.0,-1.7]).hide(7.95);D.look(7.6,'cam').feel(7.6,'happy').feel(8.5,'neutral');
// 3 now in
S.sfx(8.3,'meow',.45).sfx(8.75,'meow',.5);for(const t of[8.35,8.5,8.65])S.sfx(t,'click',.3);D.look(8.4,[0,.8,-.4]).feel(8.8,'strain');
C.place(8.96,[.05,0,-1.5]).show(8.97,false).turn(8.96,0,.01).feel(9,'happy').walk(9.35,9.9,[.05,.05,-.6]).pose(9.95,'sleep').feel(10.0,'smug').look(10.0,'cam').turn(9.95,1.35,.3);D.look(9.6,C).feel(10.4,'shock').look(11.0,'cam').feel(11.1,'sad').pose(11.3,'sit');S.sfx(10.2,'purr',.6).sfx(11.4,'purr',.5);
C.pose(12.2,'idle').turn(12.2,null,.2).walk(12.3,12.95,[.3,.05,.7]).feel(12.4,'neutral');
// 4 all day
D.pose(13.3,'idle').look(13.4,C).feel(13.5,'strain');S.each(t=>{if(t>=14&&t<18.05){const i=Math.floor((t-14)/.5),u=((t-14)%.5)/.5,g=C.rig.g;const a=i%2?-1.5:.75,b=i%2?.75:-1.5;g.position.set(.05,.05,lerp(a,b,ease.io(clamp((u-.12)/.55))));g.rotation.set(0,(b<a?Math.PI:0),0);g.visible=true}});
C.feel(14,'joy');D.pose(14,'panic').feel(14,'strain').feel(17,'asleep').pose(18.05,'sleep').feel(18.05,'sad');for(let i=0;i<8;i++)if(i%2)S.sfx(14.1+i*.5,'meow',.35);
let n=0;S.hud((c,t,text)=>{if(t>=14&&t<18.4){const k=Math.min(8,Math.floor((t-14)/.5)+1);text('x '+(k*12),W/2,560,130,'#ffffff',1)}});
C.place(18.05,[.75,.05,.8]).turn(18.05,-.3,.01).pose(18.05,'sit').feel(18.05,'smug').look(18.05,'cam');
// 5 a cat door
D.feel(18.9,'happy').emote(18.9,'!',.6).pose(19,'idle').turn(19.0,1.9,.2).pose(19.2,'dig').pose(20.0,'cheer').turn(20.0,.5,.2).feel(20,'joy').look(20,'cam');S.sfx(19.25,'drum',.5).sfx(19.4,'click',.6).sfx(19.6,'pop',1).fx(19.6,'dust',[0,.6,-.3]).sfx(20.1,'tada',.8);
C.look(20.6,[0,.5,-.4]).feel(20.8,'neutral').look(21.8,'cam').walk(22.0,22.6,[.1,.05,.5]).turn(22.6,2.75,.2).pose(22.7,'tap').feel(22.7,'strain');meow(22.9,23.5,24.1);D.pose(22.6,'idle').look(22.6,C).feel(23.0,'neutral').look(23.8,'cam').feel(23.9,'sad');S.sfx(22.0,'tick',.5);
// 6 pull back
S.sfx(24.9,'rise',.4,0,1.2).sfx(26.2,'wrong',.7);C.pose(25.0,'sit').turn(25.0,.2,.3).look(25.4,D).feel(25.4,'neutral');D.look(25.6,[2,1,1]).feel(26.3,'shock').look(26.4,[-3,1,0]).look(27.1,[3,1,0]);C.look(26.4,'cam').feel(26.5,'smug');
P.place(26.2,[-5.4,0,.9]).feel(26,'happy').look(26.2,[0,.6,.5]).walk(26.4,28.2,[-3.35,0,-.5],{e:'lin'}).walk(28.2,28.9,[-3.2,0,-1.7]).walk(28.9,30.3,[-.9,0,-2.2]).walk(30.3,31.6,[3.4,0,-2.2]).walk(31.6,32.3,[4.2,0,-.2]).pose(32.4,'wave').look(32.3,'cam');
D.look(28.3,P).turn(27.4,-.5,.3).feel(28.6,'neutral').walk(29.2,30.0,[-3.0,0,.9],{}).walk(30.0,30.7,[-3.6,0,-2.3]).walk(30.7,31.9,[-.75,0,-2.3]);
C.look(29.4,D).feel(29.5,'neutral').turn(31.6,2.75,.2).pose(31.7,'tap').feel(31.7,'strain').look(31.7,null);meow(31.8,32.5,33.3,34.1);
D.place(32.95,[-3.6,.05,1.0]).run(33.3,34.4,[-1.25,.05,.55]).feel(33,'happy').look(34.4,C);
const m=(t,d,x,y,e=0,h=1.5)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,6.6,0,1.25);m(9.2,6.0,0,1.05,.5);m(13.2,6.6,0,1.25,.4);m(18.2,6.2,0,1.05,.5);m(22.0,6.6,0,1.25,.5);m(24.9,15.5,0,2.1,1.8,3.0);m(32.95,6.6,0,1.25);
S.cap(0,2.2,'The cat wants *OUT*',{size:115}).cap(2.7,4.5,'...never mind',{size:130}).cap(4.8,6.4,'*OUT!* For real!',{size:125}).cap(8.3,9.7,'Now he wants *IN*',{size:115}).cap(10.0,12.1,'Or... *BOTH*',{size:145}).cap(13.9,17.9,'*IN. OUT. IN. OUT.*',{size:112}).cap(20.0,21.8,'A *CAT DOOR!* Solved!',{size:98}).cap(22.8,24.6,'...he wants *that* door',{size:98}).cap(25.9,28.4,'There’s *NO HOUSE*',{size:112}).cap(28.9,31.3,'You can just *walk around?!*',{size:80}).cap(33.0,35,'The cat wants *OUT*',{size:115});S.caps.forEach(k=>k.y=290);
S.song('playful',0,2.2).song('playful',4.8,8).song('chase',13.9,18).song('triumph',20,21.9).song('spooky',26,28.6).song('playful',28.8,35);
S.play();
