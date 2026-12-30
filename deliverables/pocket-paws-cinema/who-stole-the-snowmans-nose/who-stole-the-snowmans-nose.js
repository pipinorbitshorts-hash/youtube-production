// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:34,set:'snow',time:'day',exposure:.92,meta:{title:'Who Keeps STEALING The Snowman’s Nose? ⛄🥕',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:2.9,thumbText:'*WHERE’S HIS NOSE?*',description:'',tags:[]}});
const Sc=S.scene,SX=.55,SZ=-.35;
const sn=mat('#f7fbff',{roughness:.75}),bk=mat('#23283a',{roughness:.5}),or=mat('#ff8a2b',{roughness:.5}),gr=mat('#4fb85a',{roughness:.8});
const carrot=(g=new THREE.Group())=>{const c=mesh(new THREE.ConeGeometry(.1,.55,20),or,[0,0,.27],g);c.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const l=box(.03,.03,.2,.01,gr,[(i-1)*.04,.02,-.08],g);l.rotation.y=(i-1)*.4;l.rotation.x=-.2}return g};
const man=(x,z,k,scarf,hatc)=>{const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(k);Sc.add(g);const b=sph(.78,sn,[0,.62,0],g);b.scale.y=.9;sph(.56,sn,[0,1.52,0],g);for(let i=0;i<3;i++)sph(.055,bk,[0,1.35+i*.2,.53-Math.abs(i-1)*.02],g);
 const head=new THREE.Group();head.position.set(0,2.2,0);g.add(head);sph(.43,sn,[0,.08,0],head);const eyes=[-1,1].map(s=>sph(.062,bk,[s*.16,.2,.385],head));const mouth=[];for(let i=0;i<5;i++){const a=(i-2)*.32;mouth.push(sph(.032,bk,[Math.sin(a)*.23,-.09+Math.abs(i-2)**2*.02,.4-Math.abs(i-2)*.018],head))}
 const sc=mesh(new THREE.TorusGeometry(.36,.11,14,40),mat(scarf,{roughness:.9}),[0,1.93,0],g);sc.rotation.x=Math.PI/2;box(.2,.55,.1,.04,mat(scarf,{roughness:.9}),[.24,1.68,.42],g).rotation.z=.12;
 const hat=new THREE.Group();hat.position.set(0,.42,0);head.add(hat);cyl(.52,.52,.06,mat(hatc),[0,0,0],hat);cyl(.33,.36,.5,mat(hatc),[0,.27,0],hat);cyl(.367,.372,.12,mat(scarf),[0,.1,0],hat);
 const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.5,1.62,0);g.add(a);const c=cyl(.035,.045,.95,mat('#7a5236'),[s*.42,.12,0],a);c.rotation.z=-s*1.25;const f=cyl(.022,.026,.28,mat('#7a5236'),[s*.8,.34,0],a);f.rotation.z=-s*.5;return a});return{g,head,eyes,mouth,hat,arms}};
const M=man(SX,SZ,1,'#ff4d5e','#2b3350');const N=carrot();M.head.add(N);N.position.set(0,.08,.38);
// basket with spare carrots
const bs=new THREE.Group();bs.position.set(-1.25,0,1.15);Sc.add(bs);cyl(.42,.32,.42,mat('#c48c55',{roughness:.9}),[0,.21,0],bs);const spare=[0,1,2,3].map(i=>{const c=carrot();bs.add(c);c.position.set(-.18+i*.12,.42,.05-(i%2)*.1);c.rotation.set(-1.9,0,(i-1.5)*.18);return c});
const D=S.add('dog',{at:[-.75,0,.55],scale:.9}),P=S.add('penguin',{at:[-6,0,-1.6],scale:.8}),C=S.add('cat',{at:[7,0,-1.4],scale:.75,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),B=S.add('bunny',{at:[SX,0,SZ],scale:.8,hidden:true});
// when the nose is there. gone at these times, back at these
const GONE=[2.35,8.0,13.2,20.6],BACK=[5.4,11.2,16.4,30.4];const nose=t=>{let v=true;for(let i=0;i<4;i++){if(t>=GONE[i])v=false;if(t>=BACK[i])v=true}return v};
const used=t=>BACK.slice(0,3).filter(b=>t>=b-.9).length;
S.each(t=>{N.visible=nose(t)||(t>=20.6&&t<22.4);spare.forEach((c,i)=>c.visible=i<4-used(t)-(t>28.6&&t<32?1:0)||t>=32.6);});
// dog carrying a new nose
const K=carrot();Sc.add(K);const kp=new THREE.Vector3();S.each(t=>{const j=BACK.findIndex(b=>t>=b-.9&&t<b);K.visible=j>=0;if(j<0)return;D.rig.g.updateMatrixWorld(true);(D.rig.mouth||D.rig.g).getWorldPosition(kp);K.position.copy(kp);K.rotation.set(0,1.57+D.rig.g.rotation.y*0,0)});
const place=(b)=>{D.pose(b-1.6,'idle').walk(b-1.6,b-.95,[-1.0,0,.75]).look(b-1.6,[-1.25,.4,1.2]).look(b-.85,[SX,2.2,0]).hop(b-.55,b-.02,[-.12,.0,.35],{h:.95}).look(b,[SX,2.1,0]).feel(b,'joy');S.sfx(b-.9,'pop',.5).sfx(b,'click',.7)};
const lookaway=(a,z)=>{D.turn(a,-1.1,.22).look(a,[-4,.8,2]).turn(z,null,.22)};
// 1
D.feel(0,'joy').look(0,[SX,2.1,0]).pose(0,'cheer').pose(1.2,'idle').look(1.5,'cam').feel(1.5,'happy');lookaway(1.75,3.0);S.sfx(.1,'bark',.5).sfx(2.35,'pop',.6).sfx(2.5,'slurp',.4);
D.look(3.05,[SX,2.2,0]).feel(3.15,'shock').emote(3.2,'!',.7);S.sfx(3.2,'wrong',.4);place(5.4);
// 2: a suspect walks by
P.feel(6,'happy').walk(6.6,9.4,[-1.55,0,-1.5],{e:'lin'});D.look(6.2,'cam').feel(6.3,'smug');lookaway(7.0,8.6);D.look(7.05,P);S.sfx(8.0,'pop',.6).sfx(8.15,'slurp',.4);D.look(8.7,[SX,2.2,0]).feel(8.8,'shock').turn(9.2,-1.0,.2).look(9.2,P).feel(9.2,'angry');P.look(9.4,D).feel(9.5,'shock').pose(9.5,'shrug');S.sfx(9.3,'bark',.7);D.turn(9.7,null,.1);
place(11.2);P.pose(10.6,'idle').feel(10.6,'neutral').look(11.3,[SX,2,0]);
// 3: another suspect
C.feel(11,'smug').walk(11.6,13.4,[1.75,0,.75],{e:'lin'}).look(13.4,'cam').pose(13.5,'sit').turn(13.5,-.3,.2);D.feel(12.0,'focus').turn(12.4,.9,.2).look(12.4,C);P.look(12.3,C);S.sfx(13.2,'pop',.6).sfx(13.35,'slurp',.4);D.turn(13.9,null,.2).look(14.0,[SX,2.2,0]).feel(14.0,'shock').emote(14.05,'!!',.7);C.look(14.1,[SX,2.2,0]).feel(14.2,'shock').look(14.8,D).pose(14.6,'idle');P.feel(14.1,'shock');S.sfx(14.0,'wrong',.5);place(16.4);
// 4: everybody pretends not to look
D.feel(17,'smug').look(17,'cam').turn(17.4,-1.9,.3).look(17.5,[-3,1,-1]).feel(17.5,'neutral');P.turn(17.4,-1.6,.3).look(17.4,[-4,1,-2]);C.turn(17.4,1.9,.3).look(17.4,[5,1,1]);for(let i=0;i<5;i++)S.sfx(17.8+i*.45,'tick',.4);
S.each(t=>{const wob=t>18.6&&t<19.5?Math.sin(t*26)*.05:0;M.head.rotation.z=wob;const look=t>19.5&&t<20.6?Math.sin((t-19.5)*5.7)*.55:0;M.head.rotation.y=look;const g=t>=20.6&&t<22.4;const u=clamp((t-20.6)/.45),e=clamp((t-21.1)/1.2);M.arms[0].rotation.set(0,0,0);M.arms[1].rotation.set(0,0,0);if(t>20.1&&t<22.6){const k=ease.io(clamp((t-20.1)/.45))*(1-ease.io(clamp((t-22.2)/.35)));M.arms[1].rotation.y=-1.35*k;M.arms[1].rotation.z=.32*k}
 if(g){N.position.set(.0,lerp(.08,-.09,u),lerp(.38,.5,u)-.45*e);N.scale.setScalar(1-e*.75)}else{N.position.set(0,.08,.38);N.scale.setScalar(1)}
 const ch=t>21.1&&t<23.4?Math.abs(Math.sin(t*13))*.05:0;M.mouth.forEach((m,i)=>m.position.y=-.09+Math.abs(i-2)**2*.02-ch*(i>0&&i<4?1:0));
 M.eyes.forEach(q=>q.scale.y=t>19.5&&t<24&&(t%1.1)<.1?.1:1);
 // the hat comes off, somebody looks out
 const h=ease.back(clamp((t-25.4)/.35))*(1-ease.io(clamp((t-29.9)/.4)));M.hat.position.y=.42+h*.95;M.hat.rotation.z=h*.18;const up=ease.out(clamp((t-25.45)/.35))*(1-ease.io(clamp((t-29.8)/.35)));B.rig.g.position.set(SX,1.05+up*1.0,SZ);B.rig.g.visible=up>.03});
S.sfx(18.6,'squeak',.4).sfx(19.6,'squeak',.35).sfx(20.6,'pop',.8);for(let i=0;i<8;i++)S.sfx(21.15+i*.27,'snap',.5);
D.turn(21.7,null,.2).look(21.8,[SX,2.2,0]).feel(21.8,'shock').pose(21.9,'panic').pose(22.9,'idle');P.turn(21.8,null,.2).look(21.8,[SX,2.2,0]).feel(21.8,'shock');C.turn(21.8,null,.2).look(21.8,[SX,2.2,0]).feel(21.8,'shock').pose(21.8,'scared').pose(24.0,'idle');S.sfx(21.9,'alert',.7);
D.pose(23.8,'sniff').look(24.0,[SX,.9,0]).hop(24.3,24.75,[-.25,0,.45],{h:.3}).pose(24.8,'tap').feel(24.8,'focus').pose(25.4,'idle');S.sfx(24.9,'click',.7).sfx(25.1,'click',.7).sfx(25.42,'boing',.8);
B.feel(25,'joy').look(25.5,'cam').feel(26.4,'neutral').look(26.4,D).feel(27.3,'smug');S.sfx(25.6,'tada',.6);for(const t of[26.0,26.3,26.6,27.6,27.9])S.sfx(t,'snap',.4);
D.feel(25.5,'shock').look(25.5,[SX,2.9,0]).feel(27.0,'neutral').look(27.2,'cam').feel(27.9,'love');P.feel(26,'joy').pose(26.3,'dance').pose(28.8,'idle');C.feel(26,'joy').pose(26.3,'dance').pose(28.8,'idle');
place(30.4);S.sfx(29.95,'pop',.5);
// again
D.look(31.0,'cam').feel(31.0,'happy');lookaway(31.6,33.0);S.sfx(32.3,'pop',.6).sfx(32.45,'slurp',.4);S.each(t=>{if(t>=32.3)N.visible=false});D.look(33.05,[SX,2.2,0]).feel(33.1,'shock').emote(33.15,'!',.7);P.turn(31.4,-1.2,.2);C.turn(31.4,1.6,.2);
const m=(t,d,x,y,e=0,h=1.8)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,7.8,-.05,1.5);m(9.0,8.4,.0,1.5,.5);m(11.4,8.4,.15,1.5,.5);m(18.4,6.0,.4,1.75,.9);m(21.6,7.8,.1,1.55,.4);m(24.2,7.9,.2,2.05,.5);m(28.7,7.8,-.05,1.5,.5);
S.cap(0,2.0,'Watch *his nose*',{size:125}).cap(3.1,4.7,'Where did it *go?*',{size:112}).cap(5.6,7.6,'New nose. *Fixed.*',{size:112}).cap(8.9,10.4,'It was *YOU!*',{size:140}).cap(11.5,13.1,'Or was it *him?*',{size:122}).cap(14.0,15.4,'*GONE AGAIN?!*',{size:128}).cap(16.6,18.3,'Everybody *look away...*',{size:92}).cap(18.6,20.4,'...did he *move?*',{size:118}).cap(20.7,23.2,'*THE SNOWMAN?!*',{size:115}).cap(25.6,28.2,'Somebody *lives in there*',{size:88}).cap(28.7,30.3,'Okay. *One more.*',{size:118}).cap(33.05,34,'*Hey!*',{size:170});S.caps.forEach(k=>k.y=290);
S.song('playful',0,2.3).song('sneaky',3.4,8).song('sneaky',11.4,13.9).song('spooky',17.6,20.6).song('playful',25.8,34);
S.play();
