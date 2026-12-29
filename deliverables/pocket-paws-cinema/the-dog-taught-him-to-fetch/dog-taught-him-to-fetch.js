// FORMAT: short
import {story} from '../src/story.js';
const S=story({dur:35,set:'park',captions:[],meta:{title:'The Dog Taught Him to Fetch',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:19.3,thumbText:'*WHO*\nthrew it?',description:'He threw the ball. The dog had a better idea.\n\nOriginal animation, narration, music and sound.',tags:['dogs','animation','funnyanimals','shorts']}});
const man=S.add('person',{name:'man',at:[-1.15,0,0],top:'#3f7cf0',style:'curly'}),dog=S.add('dog',{at:[.75,0,.35]}),ball=S.add('ball',{at:[-.6,1.5,.3],r:.22}),treat=S.add('biscuit',{at:[.9,.4,.8],s:.42,hidden:true});
// 0-3 the throw, already in the air
man.feel(0,'joy').pose(0,'cheer').pose(.9,'point').look(.2,ball);
ball.toss(0,1.0,[3.1,0,-1.6],{h:1.5,land:'pop'});dog.feel(0,'neutral').look(0,ball).look(1.7,'cam').feel(1.7,'smug');
// 3-8 nothing happens
man.look(2.0,dog).feel(2.4,'neutral').pose(2.4,'idle').pose(3.4,'point').emote(3.4,'!').look(5.6,dog).pose(5.6,'shrug').feel(5.6,'sad');
dog.look(3.6,ball).look(4.5,man).pose(4.9,'sit').feel(5.0,'neutral');S.sfx(4.95,'puff',.3);
// 8-14 he gets it himself
man.look(8,null).pose(7.9,'idle').walk(8,10.3,[2.7,0,-1.3]).pose(10.4,'reach').turn(10.3,.5);ball.heldBy(man,10.8,15.2);S.sfx(10.8,'pop',.3);
man.pose(10.9,'idle').turn(10.9,null).walk(11.1,13.6,[-1.0,0,.1]).look(13.7,dog).feel(13.7,'neutral');dog.look(8,man).feel(9.2,'smug');
// 14-19 the dog takes the ball
man.pose(14.2,'reach').turn(14.2,.9);dog.pose(14.5,'idle').walk(14.5,15.2,[-.05,0,.4]).turn(14.4,-1.2);ball.heldBy(dog,15.2,18.6,{hand:'mouth'});S.sfx(15.2,'squeak',.45);
man.pose(15.4,'idle').turn(15.5,null).feel(15.4,'happy').pose(16.4,'shrug').feel(17.2,'shock');
dog.walk(15.7,16.5,[.55,0,.4]).turn(15.6,null).feel(16.3,'focus').pose(16.8,'pounce').look(16.8,[3,0,-1]);S.sfx(16.9,'drum',.4,0,1.6);
// 18.6 the dog throws it
dog.pose(18.6,'cheer').feel(18.6,'joy').hop(18.6,19.1,[.55,0,.4],{h:.35});ball.place(18.55,[.7,1.0,.9]).toss(18.6,20,[3.2,0,-1.6],{h:1.9,land:'pop'});S.sfx(18.6,'whoosh',.6);
man.look(18.7,ball).emote(18.8,'!?',1.1);dog.pose(19.4,'idle').feel(20,'smug').look(20,man);
// 20-27 he runs
man.feel(20.1,'joy').look(20.4,null).run(20.4,21.7,[2.75,0,-1.3]).pose(21.8,'reach').turn(21.7,.5);S.fx(20.45,'dust',[-.9,.1,.1]);ball.heldBy(man,22.0,24.2);S.sfx(22,'pop',.3);
man.pose(22.1,'cheer').turn(22.1,null).run(22.5,23.9,[-1.0,0,.3]).look(24,dog).pose(24.1,'reach');dog.look(22,man).feel(23.9,'love');
ball.place(24.15,[-.45,0,.75]).toss(24.2,24.6,[-.3,0,.95],{h:.2,land:'pop',spin:.5});man.pose(24.7,'cheer').feel(24.4,'joy');
// 26 reward
treat.show(25.9).toss(26.3,26.9,[-1.05,1.75,.55],{h:.6,land:'pop'}).hide(26.95);dog.pose(26.2,'tap').pose(27,'sit').feel(27,'happy');man.pose(26.6,'idle').feel(26.95,'love');S.fx(26.95,'sparkle',[-1.0,1.8,.6]);
// 29 again
dog.pose(29.3,'idle').walk(29.4,30,[.15,0,.75]).turn(29.4,-.6).look(29.4,ball);ball.heldBy(dog,30.1,31,{hand:'mouth'});dog.turn(30.3,.3).pose(30.4,'pounce');man.pose(30,'tremble').look(30,dog);
dog.pose(31,'cheer').feel(31,'joy');ball.place(30.95,[.4,1,1.1]).toss(31,32.4,[3.3,0,-1.7],{h:1.9,land:'pop'});S.sfx(31,'whoosh',.6);
man.pose(31.2,'idle').look(31.2,null).run(31.3,32.6,[2.8,0,-1.3]);S.fx(31.35,'dust',[-.9,.1,.3]);S.sfx(33.1,'bark',.6);dog.look(31.6,man).look(32.6,'cam').feel(32.6,'smug');
S.cam(0,'wide',[.45,1.1,0]).cam(1.7,'close',dog).cam(3.35,'mid',[-.2,1.05,0]).cam(4.9,'close',dog).cam(5.6,'mid',[-.2,1.05,0]).cam(8,'wide',[.7,1,-.2],.6).cam(13.7,'mid',[-.35,1.05,.2],.5).cam(16.7,'close',dog,.4).cam(17.3,'close',man).cam(18.45,'wide',[.45,1.2,0]).cam(20.35,'wide',[.75,1,-.2],.5).cam(24,'mid',[-.25,1.05,.2],.4).cam(27.4,'close',man).cam(29.3,'mid',[-.2,1.05,.2]).cam(31,'wide',[.9,1.1,0]).cam(32.7,'close',dog,.25);
S.shake(18.6,.05,.3);
S.vo(.15,'He threw the ball.',{voice:'bm_george'}).vo(2.2,'The dog did not move.',{voice:'bm_george'}).vo(8.1,'So he fetched it himself.',{voice:'bm_george'}).vo(11.3,'Which gave the dog an idea.',{voice:'bm_george'}).vo(20.3,'He learns so quickly.',{voice:'bm_george'}).vo(27.3,'Good boy.',{voice:'bm_george'});
S.cap(0,1.7,'He *threw* the ball').cap(2.0,3.9,'The dog\n*did not move*').cap(5.6,7.6,'“Go *get it?*”').cap(8,10.3,'So he fetched it\n*himself*').cap(11.2,13.6,'Which gave the dog\nan *idea*…').cap(18.7,20.1,'*WHO* threw it?!').cap(20.3,22.4,'He learns\n*so quickly*').cap(27.2,29.2,'Good *boy.*',{size:130}).cap(32.8,35,'*Again.*',{size:140});
S.song('playful',0,16.6).song('triumph',18.6,29).song('playful',29.2,30.4).song('triumph',31,35);
S.play();
