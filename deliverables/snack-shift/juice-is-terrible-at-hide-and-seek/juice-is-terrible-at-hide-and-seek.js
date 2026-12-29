// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:35,set:'living',exposure:.86,captions:[],look:{props:false,wall:'#7f9bd8',rug:'#ffb84d'},meta:{title:'Juice Is Terrible at Hide and Seek 🧃🙈 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:16.9,thumbText:'*DON’T. SLURP.*',description:'',tags:[]}});
const Sc=S.scene;
// hiding places
PROPS.plant=()=>{const g=new THREE.Group();cyl(.5,.38,.65,mat('#e8734a'),[0,.33,0],g);for(let i=0;i<11;i++){const a=i*2.4,l=sph(.34,mat(['#3fa35c','#56bd6b','#2f8c50'][i%3],{roughness:.7}),[Math.cos(a)*.42,1.0+(i%4)*.3,Math.sin(a)*.3],g);l.scale.set(.55,1.25,.3);l.rotation.set(Math.sin(a)*.4,a,Math.cos(a)*-.7)}return{g,h:1.9}};
PROPS.couch=()=>{const g=new THREE.Group(),m=mat('#e8586b',{roughness:.9});box(2.5,.62,1.1,.2,m,[0,.5,0],g);box(2.5,1.3,.4,.18,m,[0,1.0,-.5],g);for(const k of[-1,1])box(.4,.95,1.15,.18,m,[k*1.25,.62,0],g);return{g,h:1.6}};
PROPS.shade=()=>{const g=new THREE.Group();cyl(.34,.62,.72,mat('#ffe6a8',{emissive:'#ffc860',emissiveIntensity:.5,side:THREE.DoubleSide}),[0,.36,0],g,true);return{g,h:.72}};
const chips=S.add('chips',{at:[0,0,.9],scale:1.15}),juice=S.add('juice',{at:[-1.0,0,-.6],scale:1.2}),gummy=S.add('gummy',{at:[.95,0,-.6]}),candy=S.add('candy',{at:[.2,0,-1.3],scale:1.1});
const couch=S.add('couch',{at:[1.1,0,-2.2]}),plant=S.add('plant',{at:[-1.75,0,-2.0]}),crate=S.add('box',{at:[-.45,0,-.6],w:1.35,h:1.3,d:1.2,open:false,hidden:true}),shade=S.add('shade',{hidden:true});
// the straw: extra noodle straw that grows for the finale, plus a wiggly SLURP written across the picture
const word=(t0,t1,x,y,size=150)=>S.hud((c,t,text)=>{if(t<t0||t>t1)return;const u=t-t0;'SLURP!'.split('').forEach((ch,i)=>{const k=clamp((u-i*.06)/.12);if(k>0)text(ch,x+(i-2.5)*size*.62,y+Math.sin(t*16+i*1.1)*16,size,'#ffb347',ease.back(k)*(t>t1-.12?clamp((t1-t)/.12):1))})});
const slurp=(t,d,g=.8)=>S.sfx(t,'slurp',g,0,d);
// 0-3 counting
chips.feel(0,'asleep').pose(0,'scared');juice.feel(0,'joy').look(0,gummy).run(.5,1.3,[-3.4,0,-.8]);gummy.feel(0,'joy').run(.35,1.3,[3.4,0,-1.2]);candy.feel(0,'joy').hop(.3,.7,[1.1,0,-1.5],{h:.5}).run(.7,1.4,[1.1,0,-3.2]);
chips.pose(2.3,'idle').feel(2.3,'happy').look(2.3,'cam').pose(2.5,'cheer');
for(const[t,n]of[[.15,'3'],[.8,'2'],[1.45,'1']])chips.emote(t,n,.5);
S.cam(0,'mid',[0,1.0,0],0,{d:7});
// 3-7.6 the box
S.cam(3.0,'mid',[.2,.95,-.3],0,{d:7.8});crate.show(3.0,false);juice.hide(3.0);juice.place(3.0,[-.45,.06,-.6]);gummy.place(3.0,[1.95,0,-3.0]).hide(3.0);candy.hide(3.0);
chips.place(3.0,[-3.2,0,.5]).pose(3.0,'idle').feel(3.0,'focus').walk(3.1,5.0,[1.1,0,.5]).look(3.6,[-.45,.6,-.6]).look(4.2,[1.4,1,-1]);
slurp(5.15,.75);word(5.15,6.1,480,720);S.each(t=>{if(t>5.15&&t<5.95)crate.rig.g.position.x+=Math.sin(t*70)*.03});
chips.look(5.3,'cam').feel(5.4,'smug').walk(5.95,6.4,[.55,0,.2]).turn(6.4,-1.0).look(6.3,[-.45,1.2,-.6]);crate.set(6.6,1,.25);S.sfx(6.6,'whoosh',.4);juice.show(6.62,false).feel(6.6,'shock').look(6.6,chips).hop(6.65,6.95,[-.45,.75,-.6],{h:.35,sfx:false}).feel(7.3,'sad').emote(6.7,'!',.8);S.sfx(6.7,'pop',.5);chips.pose(6.8,'point');
// 8-12.6 the lamp
crate.hide(8.0);S.cam(8.0,'mid',[.05,1.15,-.3],0,{d:7.4});juice.place(8.0,[-.75,0,-.35]).feel(8.0,'asleep').look(8,null).turn(8,0,.01);shade.show(8.0,false).heldBy(juice,8.0,14,{hand:'head',off:[0,-.42,0]});
chips.place(8.0,[-3.3,0,.5]).pose(8.0,'idle').turn(8.0,null,.01).feel(8.0,'focus').walk(8.1,9.5,[.72,0,.45]).look(8.8,[-.75,1.2,-.7]).pose(9.6,'think').look(9.7,'cam').feel(9.7,'neutral');
juice.feel(10.0,'strain');slurp(10.45,.35,.5);chips.look(10.5,juice).feel(10.5,'shock');slurp(11.1,.9);word(11.1,12.1,470,760);juice.feel(11.1,'shock').look(11.2,chips);chips.feel(11.2,'smug').look(11.9,'cam');S.each(t=>{if(t>11.1&&t<12)shade.rig.g.position.y+=Math.abs(Math.sin(t*30))*.06});juice.feel(12.1,'sad');
// 12.8-19.6 holding it in
S.cam(12.8,'mid',[0,1.05,-.4],0,{d:7});shade.hide(12.8);plant.place(12.8,[-.75,0,.05]);juice.place(12.8,[-.75,0,-.85]).turn(12.8,0,.01).feel(12.8,'focus').look(12.8,'cam').pose(12.8,'idle').feel(13.5,'strain').pose(13.4,'tremble');couch.hide(12.8);
chips.place(12.8,[3.3,0,.6]).pose(12.8,'idle').turn(12.8,null,.01).feel(12.8,'focus').look(12.8,null).walk(13.4,15.2,[.75,0,.45]).look(15.2,[-.75,1,-.8]).pose(15.3,'think');
juice.scale(14.0,1.12,.6).scale(15.4,1.3,.6).scale(16.4,1.5,.5).scale(17.3,1.75,.4);S.sfx(14.0,'squeak',.25).sfx(15.4,'squeak',.35).sfx(16.4,'squeak',.45).sfx(17.3,'squeak',.55).sfx(17.0,'drum',.4,0,1.2);
S.cam(15.9,'close',[-.72,.95,-.8],.35,{d:4.6});
// 18.2 off it goes
S.cam(18.15,'mid',[0,1.6,-.4],.12,{d:9});juice.scale(18.25,1.0,.9).pose(18.2,'panic').feel(18.2,'shock').slide(18.2,18.6,[1.2,2.6,-1.2],{e:'lin'}).slide(18.6,18.95,[-1.6,2.9,-.6],{e:'lin'}).slide(18.95,19.3,[1.3,1.2,-1],{e:'lin'}).slide(19.3,19.65,[-1.2,3.3,-1],{e:'lin'}).fall(19.65,20.1,[-.55,0,.7]).spin(18.2,19.65,4,'z').pose(20.1,'idle').feel(20.15,'sad');S.sfx(18.2,'raspberry',.9,0,1.45).sfx(20.1,'splash',.4);chips.look(18.2,juice).feel(18.3,'shock').look(20.2,juice).feel(20.6,'smug').emote(20.4,'!',.6);
const drops=[...Array(26)].map((_,i)=>{const d=sph(.07,mat('#ffa62b',{roughness:.15}),null,Sc);d.i=i;return d});S.each(t=>{drops.forEach(d=>{const t0=18.25+d.i*.053,u=t-t0;d.visible=u>0&&u<.7;if(!d.visible)return;const p=juice.posAt(t0);d.position.set(p.x+Math.sin(d.i*2.4)*u*1.6,Math.max(.05,p.y+.6+Math.cos(d.i*1.7)*u-4*u*u),p.z+.3)})});
// 21.2 juice seeks
S.cam(21.2,'mid',[0,.95,0],.4,{d:6.4});juice.look(21.4,chips).pose(21.3,'sad');chips.walk(21.5,22.1,[.45,0,.55]).look(22.1,juice).feel(22.2,'happy').pose(22.4,'point');juice.pose(22.7,'idle').feel(22.7,'neutral').look(22.8,'cam').feel(23.5,'smug');
plant.place(24.0,[-1.6,0,-1.6]);couch.show(24.0,false).place(24.0,[1.25,0,-1.9]);crate.show(24.0,false).set(24.0,0).place(24.0,[-.35,0,-2.4]);S.cam(24.0,'mid',[0,1.2,-.6],0,{d:8.4});
juice.place(24.0,[0,0,.4]).pose(24.0,'idle').feel(24.0,'smug').look(24.0,'cam').turn(24,0,.01);chips.place(24.0,[1.2,.55,-2.75]).feel(24.0,'happy').turn(24,0,.01).pose(24,'idle').look(24.0,'cam');gummy.show(24.0,false).place(24.0,[-1.6,.1,-2.1]).feel(24.0,'happy').turn(24,0,.01).look(24,'cam');candy.place(24.01,[-.35,.1,-2.4]);
juice.feel(25.0,'strain').pose(25.0,'reach').squash(25.3,.2);
slurp(25.6,1.1,.9);slurp(26.7,1.5,1);word(25.65,28.1,540,560,175);S.shake(25.7,.07,2.4);S.sfx(25.6,'whoosh',.5).sfx(26.6,'whoosh',.6).sfx(27.0,'whoosh',.6);
crate.slide(25.8,26.9,[-.35,0,-1.6]);candy.show(26.5,false).feel(26.5,'shock').pose(26.5,'panic');gummy.feel(26,'shock').pose(26,'panic');chips.feel(26.2,'shock').pose(26.2,'panic');
crate.set(26.45,1,.1);const AT=[[candy,26.6,27.05,[-.52,1.12,.5]],[gummy,26.9,27.4,[.58,.95,.45]],[chips,27.4,28.0,[.12,1.62,.3]]];for(const[a,x,y,p]of AT){a.slide(x,y,p,{e:'in'}).spin(x,y,1,'z');S.sfx(y,'pop',.7);a.squash(y,.35)}
S.each(t=>{if(t<28||t>35)return;});juice.squash(28.0,.35).pose(28.1,'idle').feel(28.1,'joy');[candy,gummy,chips].forEach(a=>a.feel(28.3,'neutral').pose(28.3,'idle').look(28.4,'cam').feel(29.4,'sleepy'));
S.cam(28.2,'mid',[0,1.7,.2],.35,{d:7.8});juice.pose(28.9,'cheer');S.fx(28.2,'confetti',[0,2.8,.2]);
// 31.4 one more
S.cam(31.3,'mid',[0,1.7,.2],0,{d:8.2});juice.pose(31.2,'idle').feel(31.2,'strain').look(31.2,'cam');slurp(31.75,1.0,1);word(31.75,32.8,540,400,150);S.shake(31.75,.06,1);couch.slide(31.9,32.6,[1.45,0,-.75],{e:'in'}).squash(32.6,.2);plant.slide(31.9,32.65,[-1.35,0,-.65],{e:'in'}).squash(32.65,.25);S.sfx(32.6,'bigthud',.8);[candy,gummy,chips].forEach(a=>a.feel(32.0,'shock'));juice.feel(32.9,'smug').pose(33.0,'shrug');
S.cap(.05,2.2,'Hide and *seek!*',{size:115}).cap(3.2,5.0,'Juice hid in *here*').cap(6.7,7.9,'*Found* you.',{size:120}).cap(8.2,10.2,'Round 2:\n*be a lamp*').cap(12.95,15.0,'Round 3:\ndo *NOT* slurp').cap(16.2,17.9,'*Hold it…*',{size:130}).cap(20.4,21.6,'*So* close.',{size:120}).cap(22.3,23.9,'“*You* seek.”',{size:120}).cap(24.2,25.5,'Oh *no.*',{size:130}).cap(28.6,31.0,'Found\n*EVERYBODY*',{size:120}).cap(33.0,35,'And the *couch.*',{size:120});
S.song('playful',0,5.1).song('sneaky',8,10.4).song('sneaky',12.8,18).song('playful',21.3,25.4).song('triumph',28.2,31.2).song('playful',33.0,35);
S.play();
