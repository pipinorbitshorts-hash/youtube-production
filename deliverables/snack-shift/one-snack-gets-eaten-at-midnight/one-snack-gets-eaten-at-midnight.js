// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:43,set:'plain',exposure:.86,look:{color:'#2b3a78',floor:'#d99a5e',light:'day'},captions:[],meta:{title:'One Snack Gets Eaten at Midnight 🍩🕛 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:37.6,thumbText:'*WHO’S LEFT?*',description:'',tags:[]}});
const Sc=S.scene,PI=Math.PI;
// ---- counter at night: wall, window with moon, shelf, clock, diet note, flour
box(30,9,.2,.02,mat('#34509c',{roughness:.9}),[3,4.5,-2.5],Sc);box(30,1.05,.12,.03,mat('#6fc3c9',{roughness:.5}),[3,.5,-2.38],Sc);for(let i=0;i<34;i++)box(.04,1.05,.02,.005,mat('#a9e2e2'),[-10+i*.8,.5,-2.3],Sc);box(30,.12,.22,.03,mat('#f7efe0'),[3,1.08,-2.32],Sc);
const CK=new THREE.Group();CK.position.set(0,2.95,-2.25);Sc.add(CK);{const r=cyl(.86,.86,.16,mat('#ff5a4a',{roughness:.3}),[0,0,0],CK);r.rotation.x=PI/2;const f=cyl(.74,.74,.18,mat('#fffaf0',{roughness:.6}),[0,0,.01],CK);f.rotation.x=PI/2;for(let i=0;i<12;i++){const a=i/12*2*PI,b=box(i%3?.04:.07,i%3?.1:.17,.02,.004,mat('#2a2140'),[Math.sin(a)*.61,Math.cos(a)*.61,.11],CK);b.rotation.z=-a}}
const hnd=(w,l,c,z)=>{const g=new THREE.Group();g.position.z=z;CK.add(g);box(w,l,.03,.01,mat(c),[0,l/2-.05,0],g);return g};const hH=hnd(.1,.4,'#2a2140',.13),mH=hnd(.07,.6,'#2a2140',.16),sH=hnd(.03,.64,'#ff3d4f',.19);sph(.06,mat('#ff3d4f'),[0,0,.2],CK);
S.each(t=>{const bong=t>23.2&&t<25?Math.sin(t*46)*.06*(1-(t-23.2)/1.8):0;CK.rotation.z=bong;const m=t<23.2?-(1-clamp(t/23.2))*.5:0;mH.rotation.z=-m;hH.rotation.z=-m/12;sH.rotation.z=-Math.floor(t*2)*PI/6});
{const n=box(.95,1.05,.03,.01,mat('#ffe97a',{roughness:.9}),[1.62,3.05,-2.36],Sc);n.rotation.z=-.06;label('MY DIET\nDAY 1',.86,.72,{color:'#d32640',par:n,pos:[0,-.02,.03]});sph(.07,mat('#ff3d4f'),[0,.44,.05],n)}
// flour bag and pile round x=6
const FB=new THREE.Group();FB.position.set(7.1,0,-1.1);Sc.add(FB);box(1.3,1.75,.75,.12,mat('#fff4dc',{roughness:.9}),[0,.88,0],FB);label('FLOUR',1.15,.42,{color:'#2f6fd6',par:FB,pos:[0,1.0,.385]});FB.rotation.z=.08;
const fm=mat('#fffdf8',{roughness:1});for(const[x,z,r,h]of[[5.9,.2,.95,.2],[5.3,.35,.6,.13],[6.5,.1,.7,.2],[6.1,-.45,.7,.2],[6.7,.6,.4,.1],[4.9,.0,.35,.07]]){const p=sph(r,fm,[x,0,z],Sc);p.scale.y=h}
// ---- broccoli
function broc(){const g=new THREE.Group(),st=mat('#a9d873',{roughness:.6}),fl=mat('#2f9a48',{roughness:.95}),f2=mat('#3fb257',{roughness:.95});cyl(.36,.29,.95,st,[0,-.42,0],g);for(const k of[-1,1]){const b=cyl(.13,.17,.5,st,[k*.36,-.02,0],g);b.rotation.z=-k*.8}
 for(const[x,y,z,r]of[[0,.55,0,.52],[-.52,.33,0,.4],[.52,.33,0,.4],[-.27,.72,-.05,.34],[.3,.72,-.05,.34],[0,.35,-.35,.42]]){sph(r,fl,[x,y,z],g);for(let i=0;i<16;i++){const a=i*2.4,u=1-(i+.5)/16*1.5,q=Math.sqrt(1-u*u);sph(r*.3,i%2?f2:fl,[x+Math.cos(a)*q*r*.88,y+u*r*.88,z+Math.sin(a)*q*r*.88],g)}}return{g,f:face(g,{y:-.3,z:.33,s:1.0}),hh:.9}}
AR.broc=[.33,-.45,'#a9d873'];CAST.broccoli=snack(broc);
const D=S.add('donut',{at:[0,0,.3]}),C=S.add('cookie',{at:[-1.2,0,-.2]}),B=S.add('broccoli',{at:[1.2,0,-.25],scale:1.02}),Y=S.add('candy',{at:[-.6,0,1.25],scale:1.05});
// flour coat on Donut
const coat=[];{const skip=new Set();D.rig.s.f.g.traverse(o=>skip.add(o));D.rig.s.g.traverse(o=>{if(o.isMesh&&!skip.has(o)){o.material=o.material.clone();coat.push([o.material,o.material.color.clone(),o.material.roughness])}})}const wh=new THREE.Color('#fffaf2');
S.each(t=>{const k=t<26.6?clamp((t-14.6)/1.5):1-clamp((t-26.6)/.5);for(const[m,c,r]of coat){m.color.copy(c).lerp(wh,k*.88);m.roughness=lerp(r,1,k)}});
// ---- the human hand, fingers down; origin is the fingertips
const HD=new THREE.Group();Sc.add(HD);const sk=mat('#f0b48c',{roughness:.55}),sl=mat('#7b5be0',{roughness:.85});
const palm=box(1.12,1.0,.46,.2,sk,[0,1.45,0],HD);cyl(.36,.42,.9,sk,[0,2.2,0],HD);cyl(.62,.7,5,sl,[0,5.0,0],HD);const cf=mesh(new THREE.TorusGeometry(.6,.14,14,40),mat('#fff'),[0,2.55,0],HD);cf.rotation.x=PI/2;
const FN=[];const finger=(x,y,l,r,rz)=>{const a=new THREE.Group();a.position.set(x,y,0);a.rotation.z=rz;HD.add(a);const c1=mesh(new THREE.CapsuleGeometry(r,l*.5,8,18),sk,[0,-l*.25,0],a);const b=new THREE.Group();b.position.y=-l*.52;a.add(b);mesh(new THREE.CapsuleGeometry(r*.95,l*.42,8,18),sk,[0,-l*.21,0],b);const n=sph(r*.62,mat('#ffd9c4',{roughness:.3}),[0,-l*.4,r*.62],b);n.scale.set(1,1.3,.4);FN.push([a,b,rz])};
[-.42,-.14,.14,.42].forEach((x,i)=>finger(x,1.1,[.82,1,1.02,.88][i],.135,x*.45));finger(.62,1.62,.85,.15,.75);
const HP=[[0,[1.2,8,.35]],[28.6,[-1.2,8,.5]],[29.5,[-1.2,2.0,.5]],[30.7,[-1.2,2.0,.5]],[31.5,[-.2,2.3,.5]],[33.3,[-.2,2.3,.5]],[34.1,[1.2,2.55,.35]],[34.9,[1.2,1.7,.3]],[35.7,[1.2,1.7,.3]],[36.5,[1.2,2.35,.35]],[38.8,[1.2,2.35,.35]],[39.8,[0,1.75,.4]],[42.1,[0,1.55,.4]],[43,[0,8,.4]]];
S.each(t=>{HD.visible=t>28.5;const p=kf(t,HP);HD.position.set(p[0]+Math.sin(t*2.1)*.03,p[1]+Math.sin(t*2.7)*.04,p[2]);HD.rotation.z=Math.sin(t*1.7)*.03;const w=t>29.5&&t<34?1:t>40?.8:0;const g=kf(t,[[0,.1],[34.1,.1],[34.5,-.25],[34.9,.35],[35.7,.35],[36.2,-.1],[43,0]]);FN.forEach(([a,b,rz],i)=>{const q=w*Math.sin(t*9-i*.9)*.22;a.rotation.x=-.12-q-g*.4;b.rotation.x=.25+q+g*.8;a.rotation.z=rz*(1-g*.6)})});
// 0 hook: Donut points at the clock
D.feel(0,'scared').hop(.05,.5,null,{h:.35}).pose(0,'wave').look(0,'cam').look(.75,[0,3,-2]).look(1.7,'cam').pose(2.9,'idle');C.feel(0,'neutral').look(0,D).feel(.6,'shock').look(.8,[0,3,-2]).look(2,'cam');Y.feel(0,'neutral').look(0,D).feel(.75,'shock').hop(.75,1.1,null,{h:.3,sfx:false}).look(1.1,[0,3,-2]).look(2.1,'cam');B.feel(0,'sleepy').look(0,'cam');
S.sfx(.02,'ding',.6).sfx(.5,'alert',.45);for(let i=0;i<5;i++)S.sfx(1+i*.5,'tick',.5);
// 3 it is usually the freshest: everyone brags about being old
C.look(3.1,Y).feel(3.1,'scared');Y.look(3.2,C).feel(3.2,'scared').pose(3.2,'panic').pose(4.8,'idle');D.feel(3.2,'neutral').look(3.3,C);S.sfx(3.1,'whoosh',.3);
C.feel(5.0,'smug').look(5.0,'cam').pose(5.0,'point').pose(6.5,'idle').look(7,Y);S.sfx(5.05,'pop',.5).fx(5.2,'dust',C);Y.hop(6.6,7.0,null,{h:.4}).feel(6.6,'joy').look(6.6,'cam').pose(6.6,'cheer').pose(7.9,'idle');S.sfx(6.6,'pop',.5);
// 8 fresh sprinkles land on Donut
const spr=[];['#ffffff','#ffe14d','#6ad1ff','#8bff9a','#ff7fb8'].forEach(c=>{for(let i=0;i<11;i++){const m=mesh(new THREE.CapsuleGeometry(.032,.1,4,8),mat(c),[0,0,0],Sc);spr.push([m,Math.sin(i*7.3+c.length*3+spr.length)*.62,8.0+((spr.length*37)%55)/55*1.3,spr.length])}});
S.each(t=>{for(const[m,x,t0,i]of spr){const u=(t-t0)/.55;m.visible=u>0&&u<1.7;if(u<=1)m.position.set(x*.75,4.6-3.5*u*u,.35);else{const v=u-1;m.position.set(x*.75+x*v*1.3,1.1+v*1.6-v*v*4.5,.45+v*.6)}m.rotation.set(i+u*5,i*2,i+u*4)}});
S.sfx(8.0,'sparkle',.6).sfx(8.6,'sparkle',.5).sfx(9.2,'sparkle',.5);D.look(8.0,[0,4,.4]).feel(8.0,'shock').feel(9.9,'sad').look(9.9,'cam');C.look(8.2,D).feel(8.3,'shock').pose(9.9,'point').feel(9.9,'neutral');Y.look(8.2,D).feel(8.4,'love');B.feel(8.6,'smug').look(8.6,D);S.sfx(9.9,'wrong',.5);D.feel(10.9,'scared').pose(10.9,'panic').hop(11.2,11.5,null,{h:.3});
// 12 flour disguise
D.pose(11.9,'idle').place(12,[4.1,0,.35]).feel(12,'focus').look(12,[6,.2,.3]).look(13.0,'cam').feel(13.0,'smug').look(13.9,[6,.2,.3]).slide(14.2,15.5,[7.0,0,.45]).spin(14.2,15.5,-1,'z').slide(15.6,16.7,[5.6,0,.75]).spin(15.6,16.7,1,'z').feel(14.2,'joy').feel(16.8,'smug').look(16.8,'cam').pose(17.1,'wave').pose(18.6,'idle');
for(const x of[[14.6,5.1],[15.0,6.0],[15.4,6.8],[16.0,6.3],[16.6,5.6]])S.fx(x[0],'dust',[x[1],.3,.6]);S.sfx(16.75,'tada',.4);
C.pose(11.9,'idle').place(12,[3.0,0,-.5]).walk(17.6,18.5,[4.45,0,-.35]).feel(17.6,'neutral').look(17.6,D).feel(18.9,'love').feel(21.3,'joy').pose(21.3,'cheer').pose(22.8,'idle');Y.place(12,[8.6,0,.6]).walk(17.7,18.6,[6.75,0,.9]).look(17.7,D).feel(18.9,'love').hop(19.4,19.8,null,{h:.35}).hop(20.4,20.8,null,{h:.35}).feel(21.3,'love');
S.sfx(14.2,'roll',.5,0,1.3).sfx(15.6,'roll',.5,0,1.1).sfx(18.9,'heart',.6);D.look(18.7,C).feel(19.0,'neutral').look(19.7,Y).feel(20.5,'shock').look(20.5,'cam').feel(21.6,'sad');S.sfx(20.5,'alert',.4).sfx(21.7,'sadtrombone',.5);
// 23.2 midnight
S.sfx(23.2,'ding',.9).sfx(23.2,'bigthud',.4).sfx(24.0,'ding',.9).sfx(24.8,'ding',.9);
C.place(23.1,[-1.2,0,-.2]).feel(23.2,'shock').look(23.2,[0,3,-2]).look(25,'cam').feel(25,'scared').pose(25,'scared');Y.place(23.1,[-.6,0,1.25]).feel(23.2,'shock').look(23.2,[0,3,-2]).pose(23.5,'panic').pose(26,'scared').feel(26,'scared').look(26,'cam');
D.place(23.1,[0,0,.3]).feel(23.2,'shock').look(23.2,[0,3,-2]).pose(23.6,'panic').feel(24.6,'scared').pose(24.6,'idle').walk(24.7,25.4,[-.15,0,-1.15],{run:1}).walk(25.4,26.2,[1.0,0,-1.15],{run:1}).spin(26.5,27.1,2,'y');S.fx(26.6,'smoke',[1.1,1.0,-.9]);D.slide(27.2,27.6,[.3,0,-1.05]).feel(27.2,'smug').look(27.2,'cam');B.feel(23.2,'neutral').look(24.9,D).feel(27,'smug').look(27.3,'cam');
S.sfx(26.55,'puff',.5);
// 28.6 the hand
S.sfx(28.6,'whoosh',.6).sfx(29.4,'bigthud',.35).shake(29.4,.05,.3);D.slide(28.7,28.95,[1.15,0,-1.15]).feel(28.7,'scared').look(28.8,[-1,2.5,.5]);C.feel(28.7,'shock').look(28.7,[-1.2,4,.5]).feel(29.6,'asleep').pose(29.6,'tremble');Y.look(28.7,[-1.2,4,.5]).look(31.2,[-.2,3,.5]).feel(31.0,'shock').pose(31.2,'tremble');C.feel(31.7,'neutral').pose(31.7,'idle').look(31.8,[0,3,.5]);
for(const x of[29.8,30.2,31.7,32.1])S.sfx(x,'tick',.35);
// 32 the note: on a diet, so it wants the broccoli
S.sfx(32.0,'ding',.5);B.look(32.0,[1.6,3.4,-2.3]).feel(32.3,'neutral').look(33.2,[0,3,.5]).feel(33.4,'shock').look(34,[1.2,3.5,.4]).feel(34.2,'scared').pose(34.3,'panic').pose(34.9,'scared');D.slide(33.4,33.7,[.3,0,-1.05]).feel(33.4,'shock').look(33.4,[.8,3,.4]);S.sfx(33.4,'alert',.5).sfx(34.0,'rise',.5,0,.9).sfx(34.9,'boing',.4).sfx(35.7,'pop',.5);
// 35.7 diet starts tomorrow
Y.look(34,B).feel(36,'neutral').pose(36,'idle');C.look(34,B).feel(34,'shock').feel(36.2,'neutral');S.sfx(36.5,'wrong',.45);B.look(35.8,[1.2,3.5,.4]).pose(36.2,'idle').feel(36.2,'neutral').feel(37.3,'joy').look(37.4,'cam').pose(37.4,'cheer').pose(39.2,'point').feel(39.2,'smug').look(39.2,D);S.sfx(37.3,'tada',.5).fx(37.4,'sparkle',B);
// 38.6 so who is left?
D.feel(37.3,'joy').slide(37.9,38.6,[0,0,.3]).look(37.9,'cam').feel(39.5,'shock').look(39.5,[0,3.2,.4]).look(40.6,'cam').feel(40.8,'scared').pose(41.6,'wave').hop(41.9,42.2,null,{h:.2,sfx:false});C.look(39.5,D).pose(39.8,'point').feel(39.8,'smug').pose(42.2,'idle').feel(42.3,'neutral');Y.look(39.5,D).feel(39.8,'love').feel(42.4,'neutral');B.pose(42.2,'idle').feel(42.3,'sleepy').look(42.4,'cam');
S.sfx(39.0,'whoosh',.4).sfx(39.9,'alert',.5).sfx(42.2,'whoosh',.4);for(let i=0;i<4;i++)S.sfx(40.4+i*.5,'tick',.5);
const m=(t,d,x=0,y=1.5,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.35});
m(0,8.0,0,1.65);m(2.9,7.2,-.45,1.2,.5);m(7.9,8.0,0,1.6,.4);m(9.9,6.4,0,1.15,.3);m(12,7.4,4.8,1.2);m(14.2,8.0,5.8,1.2,.8);m(16.8,6.4,5.6,1.05,.4);m(18.0,7.8,5.6,1.2,.6);m(20.5,5.6,5.6,1.0,.25);m(22,7.8,5.6,1.2,.4);m(23.1,8.0,0,1.65);m(26.3,6.6,.85,1.2,.5);m(28.6,8.8,0,1.8,.4);m(32.0,6.6,.95,2.3,.5);m(33.4,8.2,.3,1.7,.4);m(34.6,7.2,.85,1.5,.5);m(36.4,8.2,.3,1.7,.5);m(39.8,6.8,0,1.4,.7);m(42,8.0,0,1.65,.9);
S.cap(0,2.9,'One of us gets\n*eaten* at *midnight*',{size:100}).cap(3.0,4.9,'It’s usually\nthe *freshest*',{size:112}).cap(5.0,6.5,'“I’m *stale!*”',{size:125}).cap(6.6,7.9,'“*Same!*”',{size:140}).cap(8.1,11.8,'But Donut *just*\ngot *sprinkles*',{size:110}).cap(12.1,14.1,'So Donut tries\nto look *stale*',{size:112}).cap(16.8,18.7,'Dusty. *Perfect.*',{size:115}).cap(19.0,21.4,'But now he’s\n*powdered sugar!*',{size:105}).cap(21.6,23.0,'Even *tastier*',{size:125}).cap(23.2,24.8,'*MIDNIGHT!*',{size:150}).cap(25.6,28.4,'So he hides behind\n*broccoli*',{size:102}).cap(29.0,31.6,'The *human!*',{size:130}).cap(32.0,34.0,'But the human’s\non a *diet*',{size:108}).cap(34.3,36.0,'*Uh-oh...*',{size:140}).cap(36.4,38.6,'“Diet starts\n*tomorrow*”',{size:112}).cap(38.8,40.3,'Broccoli is *saved*',{size:104}).cap(40.5,42.95,'So guess\n*who’s left?*',{size:120});S.caps.forEach(k=>k.y=270);
S.song('sneaky',.6,7.8).song('sneaky',12,16.6).song('spooky',25,33.9).song('sneaky',38.8,43);
S.play();
