// FORMAT: short
import {story} from '../src/story.js';
import './_snackprops.js';
const S=story({dur:31,set:'kitchen',exposure:.84,captions:[],meta:{title:'One Donut Refused to Take Off Its Hat 🍩🎩 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:1.2,thumbText:'*HAT STAYS ON*',description:'',tags:[]}});
const donut=S.add('donut',{at:[0,0,.3],scale:1.3}),lemon=S.add('lemon',{at:[-1.5,0,.3],scale:1.15}),cookie=S.add('cookie',{at:[1.55,0,.3],scale:1.2}),toast=S.add('toast',{at:[4.5,0,-.4],scale:1.15});
const hat=S.add('partyhat',{name:'hat'}),baby=S.add('candy',{at:[0,-3,0],scale:.62,hidden:true});
hat.heldBy(donut,0,21.3,{hand:'head',off:[0,-.12,0]});
donut.pose(0,'hold').feel(0,'scared').look(0,'cam');
lemon.feel(0,'angry').look(0,donut).pose(0,'reach').hop(.1,.45,[-.95,0,.6],{h:.5}).pose(1.4,'point');
cookie.feel(0,'angry').look(0,donut).pose(0,'reach').hop(.2,.55,[.95,0,.6],{h:.5}).pose(2.2,'idle');
S.sfx(.05,'squeak',.55).sfx(.45,'boing',.5).shake(.45,.05,.3);donut.squash(.45,.25).emote(.6,'!');donut.feel(2.0,'angry').pose(2.0,'hold');
// ask nicely
lemon.pose(4,'think').feel(4,'happy').walk(4.2,4.8,[-.95,0,.5]).pose(4.9,'wave');donut.look(4.3,lemon).feel(5.6,'angry').turn(5.6,.7,.2);S.sfx(5.6,'wrong',.5);donut.turn(6.8,null,.2);
// bribe
toast.walk(6.6,7.8,[1.55,0,.6]).look(7.8,donut).feel(7.8,'love').pose(7.9,'reach');cookie.walk(6.8,7.6,[2.2,0,-.3]);donut.look(7.8,toast).feel(8.2,'love').feel(9.4,'angry').turn(9.4,-.7,.2);S.sfx(8.2,'sparkle',.4).sfx(9.4,'wrong',.5);
// sneak
toast.walk(9.8,10.6,[2.6,0,-.2]);lemon.walk(10,11.2,[-.7,0,-.45]).feel(10,'focus').pose(11.3,'reach');donut.turn(10.2,null,.2).look(10.2,'cam').feel(10.2,'happy');
donut.feel(12.4,'shock').hop(12.5,13.1,[.0,0,.9],{h:.9}).pose(12.5,'hold');lemon.feel(12.6,'shock').pose(12.6,'panic').hop(12.6,13,[-1.6,0,0],{h:.4});S.sfx(12.45,'squeak',.6).sfx(13.1,'thud',.6).shake(13.1,.06,.3);
donut.feel(13.6,'angry').pose(13.6,'hold').emote(13.7,'!');
// gang up
lemon.pose(15.2,'idle').walk(15.2,16,[-1.15,0,.9]).pose(16.2,'reach').feel(15.2,'angry');cookie.walk(15.2,16,[1.15,0,.9]).pose(16.2,'reach').feel(15.2,'angry').look(15.2,donut);toast.walk(15.2,16,[.0,0,-.5]).pose(16.2,'reach').feel(15.2,'angry').look(15.2,donut);
donut.feel(16.3,'scared').pose(16.3,'tremble').look(16.3,'cam');for(const t of[16.4,17.1,17.8])S.sfx(t,'squeak',.4).shake(t,.04,.25);
// it whispers
donut.feel(18.8,'sad').pose(18.8,'hold').emote(19,'...');lemon.pose(19.2,'idle').feel(19.2,'neutral');cookie.pose(19.2,'idle').feel(19.2,'neutral');toast.pose(19.2,'idle').feel(19.2,'neutral');
// reveal
S.sfx(21.3,'sparkle',.6);hat.place(21.3,[-.8,0,1.3]);baby.place(21.31,[0,1.47,.3]).show(21.31,false).feel(21.31,'asleep');
donut.feel(21.3,'love').pose(21.3,'idle').look(21.3,'cam');lemon.feel(21.6,'shock').look(21.6,baby);cookie.feel(21.6,'shock').look(21.6,baby);toast.feel(21.6,'shock').look(21.6,baby);lemon.feel(23,'love');cookie.feel(23,'love');toast.feel(23,'love');
// wakes, hat back
baby.feel(26,'shock').squash(26,.4).emote(26.1,'!');S.sfx(26,'squeak',.7);lemon.feel(26.2,'scared').pose(26.2,'panic');cookie.feel(26.2,'scared').pose(26.2,'panic');toast.feel(26.2,'scared').pose(26.2,'panic');
lemon.pose(27.2,'idle');cookie.pose(27.2,'idle');toast.pose(27.2,'idle');donut.feel(26.3,'scared');
S.sfx(27.6,'whoosh',.5);hat.heldBy(donut,27.8,99,{hand:'head',off:[0,-.12,0]});baby.hide(27.8);donut.feel(28,'happy').pose(28,'hold').look(28,'cam');S.sfx(28,'ding',.5);
lemon.feel(28.4,'sleepy').look(28.4,'cam');cookie.feel(28.4,'sleepy').look(28.4,'cam');toast.feel(28.4,'sleepy').look(28.4,'cam');
S.cam(0,'mid',[0,1.05,0],0,{d:8}).cam(1.5,'close',donut,.2,{d:5}).cam(3.0,'mid',[0,.95,0],.25,{d:8.6}).cam(6.6,'mid',[.6,.9,0],.3,{d:8.4}).cam(9.8,'mid',[-.1,.95,0],.3,{d:8}).cam(12.4,'mid',[-.2,1.2,0],.2,{d:7}).cam(13.7,'close',donut,.2).cam(15.2,'mid',[0,.95,0],0,{d:8.4}).cam(18.8,'close',donut,.3).cam(21.3,'close',[0,1.45,.3],0,{d:3.6}).cam(23.2,'mid',[0,1.05,0],.6,{d:7.8}).cam(25.8,'close',[0,1.5,.3],0,{d:4}).cam(26.6,'mid',[0,.95,0],.2,{d:8.4}).cam(28.2,'mid',[0,1.05,0],.3,{d:7.6});
S.cap(0,1.6,'*HATS OFF*\nfor the photo!').cap(1.7,3.8,'Donut says *NO.*',{size:120}).cap(4.1,6.3,'They asked *nicely.*').cap(6.8,9.6,'They offered *snacks.*').cap(10,12.3,'Time for\nPlan *Sneaky*').cap(12.6,14.9,'*NOPE.*',{size:160}).cap(15.3,18.4,'*Three* against one!').cap(18.9,21.1,'“Promise\nyou’ll *whisper?*”').cap(21.6,23.4,'…*oh.*',{size:150}).cap(23.5,25.7,'It was\n*nap time.*').cap(26,27.6,'*UH OH.*',{size:160}).cap(28.1,31,'Hats *ON*\nfor the photo.');
S.song('chase',0,3.8).song('sneaky',3.9,18.5).song('calm',21.3,25.8).song('chase',26,27.6).song('playful',28,31);
S.play();
