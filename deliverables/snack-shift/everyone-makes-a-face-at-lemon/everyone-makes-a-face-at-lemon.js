// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp} from '../src/story.js';
import {snack} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'street',time:'day',exposure:.84,captions:[],meta:{title:'Everyone Makes a Face at Lemon 🍋 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:1.9,thumbText:'*TOO SOUR*',description:'',tags:[]}});
function sugar(){const g=new THREE.Group(),m=mat('#ffffff',{roughness:.85});box(.92,.92,.8,.09,m,null,g);for(let i=0;i<26;i++){const a=(i*.618)%1-.5,b=(i*.377)%1-.5;if(Math.abs(a)<.3&&b>-.2)continue;box(.05,.05,.03,.01,mat('#dfefff',{roughness:.1}),[a*.8,b*.8,.41],g)}return{g,f:face(g,{y:.1,z:.4,s:1}),hh:.46}}
CAST.sugar=snack(sugar);
PROPS.glass=()=>{const g=new THREE.Group();const gm=new THREE.MeshStandardMaterial({color:'#e8faff',transparent:true,opacity:.28,roughness:.05,side:THREE.DoubleSide,depthWrite:false});const o=cyl(1.12,.95,2.0,gm,[0,1.0,0],g,true);o.castShadow=false;const rim=mesh(new THREE.TorusGeometry(1.12,.045,12,64),mat('#fff',{roughness:.1}),[0,2.0,0],g);rim.rotation.x=Math.PI/2;cyl(.97,.97,.1,mat('#e8faff',{roughness:.1}),[0,.05,0],g);const wm=new THREE.MeshStandardMaterial({color:'#9fdcff',transparent:true,opacity:.55,roughness:.1,depthWrite:false});const w=cyl(1.04,.93,1.4,wm,[0,.8,0],g);w.castShadow=false;w.renderOrder=2;o.renderOrder=3;const a=new THREE.Color('#9fdcff'),b=new THREE.Color('#ffe24a');return{g,h:2,init:0,set:k=>{wm.color.copy(a).lerp(b,k);wm.opacity=lerp(.5,.68,k)}}};
PROPS.straw=()=>{const g=new THREE.Group();for(let i=0;i<9;i++)cyl(.07,.07,.24,mat(i%2?'#fff':'#ff4d6d'),[0,.12+i*.24,0],g);g.children.forEach(c=>c.castShadow=true);return{g,h:2.2}};
PROPS.kernel=()=>{const g=new THREE.Group();const s=sph(.17,mat('#ffb52e',{roughness:.3}),[0,.17,0],g);s.scale.set(1,1.15,.8);sph(.08,mat('#fff4cf'),[0,.05,.05],g);return{g,h:.35}};
const lemon=S.add('lemon',{at:[-1.9,0,.2],scale:1.25}),donut=S.add('donut',{at:[.45,0,0],scale:1.15}),chips=S.add('chips',{at:[9,0,0],scale:1.05}),corn=S.add('popcorn',{at:[9,0,0],scale:1.15}),sugarC=S.add('sugar',{at:[9,0,0],scale:1.05});
const hugs=S.add('sign',{at:[-1.0,0,-.5],text:'FREE\nHUGS',w:1.5,h:1.15,bg:'#ff6b8a',hidden:true}),lsign=S.add('sign',{at:[-1.45,0,-1.2],text:'LEMON\nADE',w:1.5,h:1.15,bg:'#f2b600',hidden:true}),glass=S.add('glass',{at:[0,0,-.7],hidden:true}),straw=S.add('straw',{hidden:true}),ker=S.add('kernel',{hidden:true});
const pucker=(a,t,t1,k=.86)=>{a.feel(t,'sour').pose(t,'tremble').scale(t,k,.18).squash(t,.35);S.sfx(t,'squeak',.6);if(t1)a.scale(t1,1,.3).pose(t1,'idle')};
// 0 hug one
lemon.feel(0,'joy').run(.05,.85,[-.42,0,.25]).look(0,donut).pose(.5,'hold').turn(.85,.8).squash(.9,.25).feel(.9,'love');S.sfx(.9,'pop',.5).fx(.92,'sparkle',[0,1.2,.6]);donut.feel(0,'happy').look(0,lemon).pose(.6,'hold').turn(.6,-.3);pucker(donut,1.25);donut.turn(1.2,0);
// 2.9 hug two
S.cam(2.9,'mid',[0,.95,0],0,{d:6.4});donut.place(2.9,[-9,0,0]);lemon.place(2.9,[-1.7,0,.2]).feel(2.9,'joy').turn(2.9,null,.01).pose(2.9,'idle').run(2.95,3.5,[-.42,0,.25]).pose(3.3,'hold').turn(3.5,.8).feel(3.5,'love');chips.place(2.9,[.5,0,0]).feel(2.9,'happy').look(2.9,lemon).pose(3.2,'hold');pucker(chips,3.85,0,.62);S.sfx(3.95,'puff',.6).sfx(4.1,'zip',.4);
// 5.5 hug three
S.cam(5.5,'mid',[0,.95,0],0,{d:6.4});chips.place(5.5,[9,0,0]).scale(5.5,1,.01);lemon.place(5.5,[-1.7,0,.2]).feel(5.5,'joy').turn(5.5,null,.01).pose(5.5,'idle').run(5.55,6.1,[-.42,0,.25]).pose(5.9,'hold').turn(6.1,.8).feel(6.1,'love');corn.place(5.5,[.5,0,0]).feel(5.5,'neutral').look(5.5,lemon);pucker(corn,6.4,0,.75);corn.scale(6.75,.12,.25).hide(7.0);ker.show(6.98).place(6.98,[.5,0,.1]);S.sfx(6.75,'zip',.6).sfx(7.0,'pop',.7);lemon.look(6.9,ker).feel(7.0,'shock').pose(7.0,'idle').look(7.7,'cam').feel(7.7,'sad');
// 8.3 free hugs
S.cam(8.3,'mid',[0,1.1,0],0,{d:7.4});ker.hide(8.3);hugs.show(8.3,false);lemon.place(8.3,[.55,0,.1]).turn(8.3,0,.01).feel(8.3,'happy').pose(8.3,'wave').look(8.3,'cam');corn.scale(8.3,1,.01).place(8.3,[9,0,0]);
donut.scale(8.3,1,.01).pose(8.3,'idle').turn(8.3,null,.01).feel(8.3,'happy').walk(8.5,9.5,[-1.0,0,1.35]).feel(9.6,'shock').emote(9.6,'!',.5).look(9.6,lemon).run(9.85,10.5,[-9,0,1.2]);S.fx(9.9,'dust',[-1.0,.1,1.3]);
lemon.look(9.2,donut).feel(10.3,'sad').pose(10.3,'idle').look(10.7,[0,0,1]).pose(11.0,'sit');S.sfx(10.9,'puff',.3);S.cam(10.8,'close',[.4,.8,.1],.6,{d:5});
// 12.8 sugar
S.cam(12.8,'mid',[.6,1.0,0],.3,{d:7.4});sugarC.place(12.8,[3.4,0,.4]).feel(12.8,'happy').walk(12.82,14.0,[1.7,0,.3]).look(13.0,hugs).look(14.0,lemon).pose(14.2,'hold').feel(14.2,'joy').turn(14.0,-.6);lemon.look(13.3,sugarC).feel(13.5,'neutral').pose(14.4,'idle').feel(14.5,'scared').pose(14.6,'panic').slide(14.7,15.1,[.05,0,.1]);
sugarC.hop(16.0,16.45,[.78,0,.25],{h:.5}).pose(16.45,'hold').turn(16.45,-.7);lemon.pose(16.45,'scared').feel(16.45,'asleep').turn(16.4,.35).squash(16.45,.25);S.sfx(16.45,'pop',.5);
S.cam(16.9,'close',[.42,.75,.2],.35,{d:4.5});sugarC.feel(16.45,'asleep').feel(18.0,'love').look(18.0,lemon);lemon.feel(17.5,'sleepy').look(17.5,sugarC).feel(18.3,'shock').feel(18.9,'love').pose(18.9,'hold');S.sfx(17.9,'ding',.5).fx(18.0,'sparkle',[.45,1.3,.5]).sfx(18.4,'heart',.4);
// 20 dancing, then the glass
S.cam(20.0,'mid',[-.1,1.25,-.2],0,{d:8.2});hugs.hide(20.0);glass.show(20.0,false).place(20.0,[-.9,0,-.6]);lemon.place(20.0,[.7,0,.5]).pose(20.0,'dance').feel(20,'joy').turn(20,.4,.01).look(20,sugarC);sugarC.place(20.0,[1.75,0,.5]).pose(20.0,'dance').feel(20,'joy').turn(20,-.4,.01).look(20,lemon);
lemon.hop(20.4,20.8,[.5,0,.5],{h:.4}).hop(21.3,22.0,[-1.3,.62,-.6],{h:2.0,land:'splash'}).pose(21.3,'panic').feel(21.3,'shock');sugarC.hop(20.4,20.8,[1.5,0,.5],{h:.4}).hop(21.45,22.2,[-.5,.68,-.6],{h:1.9,land:'splash'}).pose(21.4,'panic').feel(21.4,'shock');lemon.spin(21.3,22.0,1,'z');sugarC.spin(21.45,22.2,1,'z');S.fx(22.0,'splash',[-1.2,1.7,-.4]).fx(22.2,'splash',[-.5,1.7,-.4]);
glass.set(22.3,1,1.1);S.sfx(22.4,'bubble',.5).sfx(22.9,'bubble',.5);lemon.pose(22.3,'idle').turn(22.3,.2).look(22.9,'cam').feel(22.6,'neutral');sugarC.pose(22.4,'idle').turn(22.4,-.2).look(23.0,'cam').feel(22.7,'neutral');
// 24 a sip
donut.place(23.5,[3.2,0,.5]).turn(23.5,null,.01).feel(23.5,'neutral').walk(23.6,24.5,[.85,0,.3]).turn(24.5,-.6).look(24.3,glass);S.cam(23.9,'mid',[-.1,1.2,-.1],.5,{d:7});
straw.show(24.7,false);S.sfx(24.7,'pop',.4);S.each(t=>{if(t<24.7||t>27)return;straw.rig.g.position.set(-.42,.35,-.15);straw.rig.g.rotation.set(.1,0,-.52)});
donut.pose(24.9,'lean').feel(24.9,'asleep');S.sfx(25.0,'slurp',.7,0,.7);donut.pose(25.8,'tremble').feel(25.75,'sour').feel(26.45,'joy').pose(26.45,'cheer').look(26.4,'cam').hop(26.5,26.9,null,{h:.5});S.sfx(25.75,'squeak',.4).sfx(26.45,'tada',.5);[lemon,sugarC].forEach(a=>a.look(24.6,donut).feel(26.6,'joy'));
// 27.4 the stand
S.cam(27.4,'mid',[0,1.2,0],0,{d:8.2});straw.hide(27.4);lsign.show(27.4,false);glass.place(27.4,[.35,0,-1.0]);lemon.place(27.4,[-.15,.62,-1.0]).pose(27.4,'cheer').feel(27.4,'joy').look(27.4,'cam').turn(27.4,0,.01);sugarC.place(27.4,[.8,.68,-1.0]).pose(27.4,'cheer').feel(27.4,'joy').look(27.4,'cam').turn(27.4,0,.01);
donut.place(27.4,[-.95,0,.65]).turn(27.4,.2,.01).pose(27.4,'cheer').feel(27.4,'joy').hop(27.6,28.0,null,{h:.35,sfx:false});corn.place(27.4,[.2,0,.9]).show(27.4,false).pose(27.4,'cheer').feel(27.4,'joy').look(27.4,'cam').turn(27.4,0,.01).hop(27.75,28.15,null,{h:.35,sfx:false});chips.place(27.4,[1.3,0,.6]).pose(27.4,'cheer').feel(27.4,'joy').look(27.4,'cam').turn(27.4,0,.01).hop(27.9,28.3,null,{h:.35,sfx:false});S.fx(27.5,'confetti',[0,2.4,.2]);
// 30 group hug
[donut,corn,chips].forEach(a=>a.look(30.0,lemon).pose(30.0,'idle').feel(30.0,'happy'));lemon.look(29.8,donut).hop(30.2,30.9,[-.38,0,1.05],{h:1.3}).pose(30.9,'hold').feel(30.9,'love').squash(30.95,.25);donut.slide(30.7,31.0,[-1.15,0,.75]);corn.slide(30.7,31.0,[.42,0,.75]);chips.slide(30.8,31.1,[1.35,0,.6]);
[donut,corn,chips].forEach((a,i)=>pucker(a,31.5+i*.13,0,.86));sugarC.feel(31.8,'neutral').pose(31.8,'shrug');lemon.look(32.2,'cam').feel(32.4,'happy');S.cam(31.0,'mid',[.1,1.05,.3],.4,{d:7.9});
S.cap(0,2.8,'Lemon loves *hugs*',{size:108}).cap(3.3,5.4,'But everyone\n*makes a face*').cap(6.9,8.2,'Even *Popcorn.*',{size:115}).cap(8.6,10.8,'*Free* hugs?',{size:120}).cap(14.4,16.2,'“I’m too *SOUR!*”',{size:105}).cap(18.3,19.9,'Sugar *likes* it',{size:115}).cap(22.5,24.0,'…*oops.*',{size:130}).cap(26.5,27.35,'It’s *GOOD!*',{size:130}).cap(27.7,30.1,'Lemon just\nneeded *Sugar*').cap(32.0,34,'Still *sour.*',{size:130});
S.cams.unshift({t:0,d:6.4,h:1.9,at:.55,on:[0,.95,0],dur:0});
S.song('playful',0,1.2).song('playful',2.9,6.3).song('playful',8.3,9.5).song('sad',10.6,16.3).song('playful',18.0,21.3).song('playful',23.5,25.6).song('triumph',27.4,31.4);
S.play();
