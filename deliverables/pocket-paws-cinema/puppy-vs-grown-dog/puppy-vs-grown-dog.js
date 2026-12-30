// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:35,set:'living',time:'day',look:{rug:'#4fb3a5',sofa:'#6f86d6',wall:'#ffd9a8'},meta:{title:'Puppy vs. GROWN Dog 🐶 (Wait For The Last One)',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:1.9,thumbText:'*PUPPY*',description:'',tags:[]}});
const Sc=S.scene;
const U=S.add('dog',{at:[-3.6,0,.5],scale:.52,name:'pup'}),D=S.add('dog',{at:[-.7,0,.2],scale:1,hidden:true,name:'grown'});
PROPS.bigbowl=()=>{const g=new THREE.Group();cyl(.55,.42,.34,mat('#ff5a6e',{roughness:.3}),[0,.17,0],g);const f=sph(.47,mat('#a5673a',{roughness:1}),[0,.3,0],g);f.scale.y=.3;return{g,h:.45,set:k=>{f.visible=k<.5},init:0}};
PROPS.balloon=()=>{const g=new THREE.Group();const b=sph(.42,mat('#ff4d8d',{roughness:.2}),[0,1.35,0],g);b.scale.y=1.15;cyl(.012,.012,.9,mat('#fff'),[0,.45,0],g);return{g,h:1.8}};
const B=S.add('bigbowl',{at:[.75,0,.6]}),Ba=S.add('ball',{at:[9,0,0],r:.36,color:'#3f9dff'}),Bl=S.add('balloon',{at:[9,0,0]});
const H=S.add('person',{at:[6,0,0],face:-.6,top:'#7b3ff2',style:'curly'});
// --- dinner
U.feel(0,'joy').run(.1,.95,[-.35,0,.6]).hop(.95,1.4,[.62,.28,.6],{h:.75,land:'splash'}).feel(1.4,'shock');S.sfx(.1,'bark',.6);B.set(1.4,1);S.fx(1.4,'dust',[.75,.5,.6]);
S.each(t=>{if(t>1.4&&t<3){U.rig.g.rotation.set(1.15,.0,Math.sin(t*22)*.12);U.rig.g.position.set(.72,.72,.35)}});for(let i=0;i<5;i++)S.sfx(1.6+i*.25,i%2?'slurp':'pop',.35);
U.hide(3.0);D.show(3.0,false);B.set(3.0,0);D.pose(3.0,'sit').feel(3.0,'smug').turn(3.0,.5,.01).look(3.1,B).look(4.0,'cam').feel(4.0,'neutral').look(4.8,B).pose(4.9,'sniff').feel(5.0,'happy');S.sfx(3.05,'ding',.35).sfx(5.2,'pop',.3).sfx(5.6,'pop',.3);
// --- the ball
D.hide(6.2);B.hide(6.2);U.place(6.2,[-1.2,0,.6]).show(6.21,false);Ba.place(6.2,[.4,0,.6]);U.feel(6.2,'focus').pose(6.2,'pounce').look(6.2,Ba).hop(6.9,7.35,[.4,.6,.6],{h:.7}).feel(7.3,'joy');Ba.roll(7.35,8.3,[-.5,0,.6]);S.each(t=>{if(t>7.35&&t<8.3){const u=(t-7.35)/.95,g=U.rig.g;g.rotation.set(0,1.57,u*-6.28);g.position.y=.95}});
U.hop(7.36,8.3,[.95,.0,.8],{h:.15,sfx:false}).squash(8.3,.4).feel(8.3,'strain').feel(8.8,'joy').look(8.7,'cam');S.sfx(7.4,'roll',.5,0,.8).sfx(8.3,'squeak',.7).sfx(8.32,'thud',.6);
U.hide(9.4);D.place(9.4,[.55,0,.1]).show(9.41,false).pose(9.4,'sit').turn(9.4,-.35,.01).feel(9.4,'neutral').look(9.4,'cam');Ba.place(9.4,[-3.5,0,.75]).roll(9.7,10.9,[.0,0,.8],{e:'out'});D.pose(10.75,'tap').pose(11.0,'sit').feel(11.1,'smug');S.sfx(10.85,'pop',.6).sfx(11.1,'ding',.4);
// --- the balloon
D.hide(12.4);Ba.hide(12.4);U.place(12.4,[-1.0,0,.7]).show(12.41,false);Bl.place(12.4,[.55,0,.5]);U.feel(12.4,'neutral').look(12.4,Bl).pose(12.4,'idle').walk(12.7,13.5,[-.15,0,.7]).pose(13.5,'sniff').feel(13.5,'happy');
Bl.hide(14.1);S.sfx(14.1,'snap',1).sfx(14.1,'pop',1).fx(14.1,'stars',[.55,1.35,.5]);U.pose(14.1,'panic').feel(14.1,'shock').hop(14.12,14.6,[-.5,0,.7],{h:1.2,sfx:false}).run(14.65,15.4,[-4,0,.4]);S.sfx(14.3,'squeak',.8);
U.hide(15.6);D.place(15.6,[-.55,0,.2]).show(15.61,false).turn(15.6,.35,.01).pose(15.6,'sleep').feel(15.6,'asleep');Bl.place(15.6,[.95,0,.5]).show(15.61,false);Bl.hide(16.9);S.sfx(16.9,'snap',1).sfx(16.9,'pop',1).fx(16.9,'stars',[.95,1.35,.5]);D.feel(17.3,'sleepy').look(17.3,'cam').feel(18.1,'asleep');S.sfx(18.2,'puff',.3);
// --- somebody is home
const zoom=(A,t0,t1,n)=>{const p=A._end();A.run(t0,t1,[p.x+n*7,0,p.z],{sfx:false});for(let t=t0;t<t1;t+=.1)S.sfx(t,'step2',.2);A.place(t1,[-.55,0,.6]);S.each(t=>{if(t>=t0&&t<t1){const u=(t-t0)/(t1-t0),a=u*n*6.283,g=A.rig.g;g.position.x=-.35+Math.sin(a)*1.35;g.position.z=.1+Math.cos(a)*.75;g.rotation.set(0,Math.atan2(Math.cos(a)*1.35,-Math.sin(a)*.75),-.12)}})};
D.hide(19.2);U.place(19.2,[-.4,0,.6]).show(19.21,false).pose(19.2,'sit').feel(19.2,'neutral').turn(19.2,.3,.01);S.sfx(19.35,'ding',.9).sfx(19.7,'ding',.7);U.feel(19.5,'shock').emote(19.55,'!',.5).pose(19.9,'idle').feel(20.0,'joy');zoom(U,20.1,22.5,3);S.sfx(20.2,'bark',.6).sfx(21.0,'bark',.6).sfx(21.8,'bark',.6);
H.feel(0,'happy').walk(21.6,22.6,[1.25,0,.3]).look(22,U).pose(22.65,'hold').feel(22.9,'joy');U.hop(22.6,23.2,[.95,.95,.8],{h:.9}).feel(22.6,'love').pose(23.2,'idle').turn(23.2,.9,.1);S.sfx(23.2,'heart',.6);H.place(24.4,[6,0,0]);H.pose(24.4,'idle');
U.hide(24.4);D.place(24.4,[-.4,0,.3]).show(24.41,false).pose(24.4,'sit').feel(24.4,'neutral').turn(24.4,.3,.01);S.sfx(24.6,'ding',.9).sfx(24.95,'ding',.7);D.feel(24.8,'smug').look(24.9,[4,1,1]).look(25.6,'cam').feel(26.4,'strain').pose(26.5,'tremble');for(let i=0;i<4;i++)S.sfx(26.4+i*.2,'tick',.35+i*.1);S.sfx(26.4,'rise',.5,0,.9);
D.pose(27.3,'idle').feel(27.3,'joy');zoom(D,27.4,29.8,3);S.sfx(27.4,'bark',.9).sfx(28.2,'bark',.8).sfx(29,'bark',.8).shake(27.4,.04,2.2);
H.walk(28.8,29.8,[1.3,0,.0]).look(29,D).feel(29.8,'shock').pose(29.95,'panic');D.hop(29.85,30.5,[.45,.5,.1],{h:1.1}).feel(29.8,'love');H.pose(30.5,'cheer').feel(30.9,'joy');S.sfx(30.5,'bigthud',.8).fx(30.5,'dust',[.4,.3,.7]).shake(30.5,.09,.35).sfx(31.0,'heart',.6);
S.each(t=>{if(t>30.4){const k=ease.out(clamp((t-30.4)/.2)),g=H.rig.g;g.rotation.y=0;g.rotation.z=1.45*k;g.position.y+=.3*k;g.position.z+=.45*k}});D.pose(30.55,'dance').turn(30.6,.5,.2).look(31.6,'cam');
const m=(t,d,x,y,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.9});m(0,7.0,0,1.05);m(3,7.4,0,1.15);m(6.2,7.0,-.1,1.05);m(9.4,7.4,.1,1.15);m(12.4,7.0,0,1.15);m(15.6,7.4,.1,1.15);m(19.2,7.2,0,1.1);m(20.0,8.0,.1,1.2,.4);m(24.4,7.0,0,1.15);m(25.6,5.6,-.2,1.15,1.5);m(27.35,8.6,.1,1.25,.2);m(31.2,7.4,.05,1.05,.8);
S.cap(.05,2.9,'*Puppy* at dinner',{size:120}).cap(3.05,6.1,'*Grown dog* at dinner',{size:104}).cap(6.25,9.3,'*Puppy* vs. ball',{size:122}).cap(9.45,12.3,'*Grown dog* vs. ball',{size:108}).cap(12.45,15.5,'*Puppy* vs. balloon',{size:112}).cap(15.65,19.1,'*Grown dog* vs. balloon',{size:96}).cap(19.25,22.4,'*Puppy:* you’re *HOME!*',{size:100}).cap(24.5,26.3,'*Grown dog:* so mature',{size:100}).cap(27.4,29.7,'*YOU’RE HOME!!!*',{size:130}).cap(31.0,35,'Some things *never change*',{size:92});S.caps.forEach(k=>k.y=290);
S.song('playful',0,18.9).song('chase',20.0,24.2).song('sneaky',24.9,26.4).song('triumph',27.4,35);
S.play();
