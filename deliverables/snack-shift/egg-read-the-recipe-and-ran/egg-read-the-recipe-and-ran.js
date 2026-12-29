// FORMAT: short
import {story,THREE,mat,sph} from '../src/story.js';
import './_snackprops.js';
const S=story({dur:34,set:'kitchen',exposure:.84,captions:[],meta:{title:'Egg Read the Recipe and Ran 🥚 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:1.55,thumbText:'*1 EGG?!*',description:'',tags:[]}});
const egg=S.add('egg',{at:[.72,0,.5],scale:1.15}),cookie=S.add('cookie',{at:[-3.6,0,1.1],scale:1.25}),lemon=S.add('lemon',{at:[-9,0,0],scale:1.15}),toast=S.add('toast',{at:[9,0,0],scale:1.25});
const card=S.add('recipe',{at:[-.72,0,-.1]}),balls=[0,1,2,3].map(i=>S.add('whiteball',{name:'ball'+i,at:[-1.45+i*.98+(i==2?.98:i==3?0:0),0,-.2],hidden:true}));
const bx=[-1.5,-.5,1.5];balls.forEach((b,i)=>i<3?b.place(.01,[bx[i],0,-.2]):b.hide(0));
const hat=S.add('lemonhat',{hidden:true}),party=S.add('partyhat',{hidden:true}),cake=S.add('cake',{at:[-9,0,0],hidden:true}),mix=S.add('flourbox',{at:[9,0,0],hidden:true}),tbl=S.add('table',{at:[0,0,-1.5],w:3.6,h:1.25,hidden:true});
// 0-3 the recipe
egg.feel(0,'neutral').look(0,card).pose(0,'think').feel(.75,'shock').pose(.8,'panic').emote(.8,'!').look(1.1,'cam').feel(1.6,'scared').hop(1.0,1.35,[.72,0,.5],{h:.35}).pose(2.3,'idle').run(2.3,3.0,[3.6,0,.9]);S.sfx(.85,'squeak',.5).fx(2.35,'dust',[.8,.1,.6]);
// 3-9 hiding among the balls
balls.slice(0,3).forEach(b=>b.show(3.02,false));card.hide(3.02);
egg.place(3.02,[.5,0,-.2]).pose(3.02,'scared').feel(3.02,'asleep').look(3.02,null);
cookie.place(3.03,[-3.4,0,.75]).walk(3.4,4.3,[-1.5,0,.75]).look(4.2,balls[0]).turn(4.2,2.7).walk(4.75,5.1,[-.5,0,.75]).walk(5.35,5.8,[.5,0,.75]);
S.sfx(4.4,'tick',.5).sfx(5.15,'tick',.5);cookie.emote(4.4,'1',.5).emote(5.15,'2',.4);
cookie.walk(5.85,6.3,[1.5,0,.75]).emote(6.0,'3',.5);
cookie.turn(6.55,-.35).feel(6.55,'focus').look(6.55,'cam').pose(6.5,'think');
cookie.pose(7.2,'idle').walk(7.2,7.65,[1.05,0,.65]).turn(7.65,-1.9).look(7.6,egg).pose(7.75,'reach').turn(7.7,-1.2);
egg.feel(7.0,'sleepy').look(7.0,cookie).feel(8.0,'shock').pose(8.0,'panic').emote(8.0,'!').hop(8.05,8.4,[.0,0,.6],{h:.6}).pose(8.45,'idle').run(8.45,9.2,[-3.5,0,.9]);S.sfx(8.02,'squeak',.55).fx(8.5,'dust',[-.1,.1,.6]);cookie.feel(8.05,'shock').turn(8.6,-.9);
// 9-15 just a lemon
balls.slice(0,3).forEach(b=>b.hide(9.25));cookie.place(9.25,[-4,0,.4]).pose(9.25,'idle').turn(9.25,null,.01).feel(9.25,'neutral').look(9.25,null);
lemon.place(9.25,[-.55,0,.1]).feel(9.25,'neutral');egg.place(9.25,[.62,0,.1]).pose(9.25,'idle').feel(9.25,'smug').look(9.25,'cam');hat.show(9.25,false).heldBy(egg,9.25,14.55,{hand:'head',off:[0,-.32,0]});
lemon.look(10.1,egg).feel(10.6,'shock').look(11.2,'cam').feel(11.2,'neutral').look(11.75,egg).slide(11.9,12.35,[-1.25,0,.1],{sfx:'squeak'});
egg.look(10.7,lemon).look(11.2,'cam').slide(12.7,13.1,[-.05,0,.1],{sfx:'squeak'});lemon.feel(13.2,'angry').look(13.2,egg);egg.look(13.1,'cam').feel(13.2,'happy');
lemon.pose(13.7,'point').emote(13.75,'!');egg.feel(14.0,'shock').pose(14.1,'panic').look(14,lemon);hat.toss(14.55,15.1,[.9,0,.9],{h:.9,land:'pop'}).hide(15.25);egg.pose(14.5,'idle').run(14.55,15.2,[3.5,0,.7]);S.fx(14.6,'dust',[0,.1,.4]).sfx(14.1,'squeak',.5);
// 15-21 cornered
lemon.place(15.3,[-2.9,0,.5]).pose(15.3,'idle');tbl.show(15.3,false);egg.place(15.3,[1.9,0,-.1]).run(15.35,15.85,[.05,0,-.35]).turn(15.9,null).feel(15.4,'scared').look(15.9,[3,.8,0]);
toast.place(15.31,[3.2,0,.55]).walk(15.9,16.7,[1.35,0,.5]).turn(16.7,-.6).look(16.7,egg).feel(15.9,'focus');cookie.place(15.31,[-3.2,0,.55]).walk(16.2,17.0,[-1.25,0,.5]).turn(17,.6).look(17,egg).feel(16.2,'focus');lemon.hide(15.3);
egg.look(16.9,cookie).pose(17.0,'scared').look(17.6,'cam').feel(17.6,'sad').pose(18.9,'tremble').feel(18.9,'asleep').look(18.9,null);S.sfx(17.1,'heart',.6).sfx(17.8,'heart',.6).sfx(18.5,'heart',.6).sfx(19.0,'drum',.4,0,1.1);
cookie.walk(19.0,19.6,[-.75,0,.25]).pose(19.6,'reach');party.show(19.4,false).heldBy(cookie,19.4,20.2);party.show(20.2,false).place(20.2,[0.05,1.13,-.35]).squash(20.2,.4);S.sfx(20.2,'boing',.5);cookie.pose(20.4,'idle').feel(20.4,'happy');
party.heldBy(egg,20.21,99,{hand:'head',off:[0,-.13,0]});
egg.pose(20.6,'idle').feel(20.6,'sleepy').look(20.6,[0,3,.6]).feel(21.1,'neutral');
// 21-28 read it again
card.place(21.6,[.1,0,-.2]).show(21.6,false);tbl.hide(21.6);egg.place(21.6,[1.42,0,.55]).look(21.6,card).turn(21.6,-.5,.01).feel(21.6,'neutral');cookie.place(21.6,[-1.35,0,.25]).turn(21.6,.6,.01).look(21.6,card).feel(21.6,'happy').pose(21.6,'idle').pose(22.3,'reach').hop(22.3,22.8,[-1.2,0,.25],{h:.5});toast.hide(21.6);
card.set(22.55,1,.45);S.sfx(22.55,'whoosh',.6).sfx(23.0,'ding',.5);cookie.pose(23.3,'tap').turn(23.3,.8).pose(24.3,'idle');card.set(23.75,2,.6);S.sfx(23.75,'zip',.35).sfx(24.35,'ding',.6);
egg.feel(22.9,'shock').look(24.4,card).feel(25.2,'love').look(25.6,'cam').pose(25.2,'hold');
// 26.4 party
card.hide(26.4);cake.show(26.4,false).place(26.4,[-.15,0,-.35]);egg.place(26.4,[.95,0,.55]).turn(26.4,null,.01).pose(26.4,'cheer').feel(26.4,'joy').look(26.4,cake);
cookie.place(26.4,[-1.35,0,.2]).turn(26.4,.3,.01).pose(26.4,'cheer').feel(26.4,'joy').look(26.4,egg);lemon.show(26.4,false).place(26.4,[-.75,0,-1.4]).pose(26.4,'cheer').feel(26.4,'joy').look(26.4,egg);toast.show(26.4,false).place(26.4,[.95,0,-1.3]).pose(26.4,'cheer').feel(26.4,'joy').look(26.4,egg);
lemon.hop(26.5,27,null,{sfx:false}).hop(27.1,27.6,null,{sfx:false});toast.hop(26.7,27.2,null,{sfx:false}).hop(27.3,27.8,null,{sfx:false});S.fx(26.45,'confetti',[0,2.0,.2]).fx(27.2,'confetti',[.3,2.3,0]);
mix.show(26.4,false).place(26.4,[3.2,0,.2]);
// 28.4 wait
egg.pose(28.5,'idle').feel(28.5,'shock').look(28.5,'cam').emote(28.6,'?');[cookie,lemon,toast].forEach(a=>a.pose(28.9,'idle').feel(28.9,'neutral'));mix.place(29.3,[1.75,0,.1]);cake.hide(29.55);cake.place(29.55,[-3,0,0]);
egg.place(29.55,[.55,0,.6]).turn(29.55,.75,.01).look(29.55,mix).feel(29.55,'focus').pose(29.55,'think');[cookie,lemon,toast].forEach(a=>a.hide(29.55));
egg.feel(31.0,'happy').pose(31.0,'idle');
// 31.6 the bite
mix.hide(31.6);cake.show(31.6,false).place(31.6,[-.35,0,-.1]);egg.place(31.6,[.95,0,.5]).turn(31.6,-.6,.01).look(31.6,cake).feel(31.6,'joy').hop(31.75,32.1,[.2,0,.75],{h:.35});cookie.show(31.6,false).place(31.6,[-1.6,0,-.2]).look(31.6,cake).feel(31.6,'happy');toast.show(31.6,false).place(31.6,[1.45,0,-1.1]).feel(31.6,'happy').look(31.6,egg);lemon.show(31.6,false).place(31.6,[-.5,0,-1.6]).feel(31.6,'happy').look(31.6,egg);
cake.set(32.15,1).squash(32.15,.25);S.sfx(32.12,'snap',.7).sfx(32.2,'puff',.4);egg.squash(32.15,.35).feel(32.2,'asleep').turn(32.3,0).look(32.6,'cam').feel(32.75,'joy').pose(32.8,'cheer');cookie.feel(32.3,'shock').look(32.3,'cam');lemon.feel(32.3,'shock');toast.feel(32.3,'shock');
const cream=[[-.17,.0,.1],[.18,-.03,.11],[.02,-.13,.1]].map(([x,y,r])=>{const q=sph(r,mat('#ff9ac4',{roughness:.5}),[x,-.12+y,.43],egg.rig.s.g);q.scale.z=.4;return q});S.each(t=>cream.forEach(c=>c.visible=t>32.15));
S.cam(0,'mid',[-.15,.95,0],0,{d:7.4}).cam(.75,'close',egg,.18).cam(1.75,'mid',[.3,.95,0],.3,{d:6.8}).cam(3.02,'mid',[0,.8,0],0,{d:9.4}).cam(6.6,'mid',[.75,.8,0],.35,{d:6.8}).cam(8.4,'mid',[0,.85,0],.25,{d:8}).cam(9.25,'mid',[0,.85,0],0,{d:6.3}).cam(11.85,'mid',[-.4,.85,0],.4,{d:6.4}).cam(14.5,'mid',[0,.9,0],.2,{d:7.2}).cam(15.3,'mid',[0,.95,0],0,{d:7.6}).cam(17.6,'close',[.05,.75,-.35],.3,{d:4.2}).cam(19.0,'mid',[-.2,.85,-.2],.35,{d:5.6}).cam(20.7,'close',[.05,.85,-.35],.3,{d:4.2}).cam(21.6,'mid',[.05,1.05,0],0,{d:7.4}).cam(25.15,'close',[1.42,.75,.5],.25,{d:4}).cam(26.4,'mid',[0,1.05,0],0,{d:7.8}).cam(28.45,'close',[.95,.75,.5],.2,{d:4}).cam(29.55,'mid',[1.15,.8,.2],0,{d:5.2}).cam(31.6,'mid',[-.05,.95,0],0,{d:7}).cam(32.5,'mid',[.15,.8,.5],.35,{d:4.8});
S.shake(.8,.05,.35).shake(32.15,.05,.25);
S.cap(0,.75,'The recipe says…').cap(.8,2.3,'*ONE EGG?!*',{size:140}).cap(3.1,4.3,'Act *natural.*',{size:115}).cap(6.5,7.9,'*Three* balls.\nAnd… *hm.*').cap(9.4,11.1,'Just a *lemon.*',{size:115}).cap(12.8,14.0,'*Very* sour.',{size:115}).cap(15.4,16.9,'Nowhere\nto *run*').cap(17.5,18.9,'“I’m so *young!*”').cap(20.5,21.5,'…a *hat?*',{size:120}).cap(21.7,23.6,'Read it\n*again.*',{size:115}).cap(25.0,26.35,'*Ohhh.*',{size:140}).cap(26.5,28.3,'It’s cake *for*\none egg!').cap(28.5,29.5,'…*wait.*',{size:130}).cap(29.7,31.5,'What’s *in* it?',{size:115}).cap(32.6,34,'*Phew.*',{size:150});
S.song('sneaky',0,.75).song('chase',.8,3).song('sneaky',3.1,14).song('chase',14.1,16.9).song('playful',21.6,26.3).song('triumph',26.4,28.4).song('playful',31.0,34);
S.play();
