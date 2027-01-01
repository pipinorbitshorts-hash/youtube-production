// FORMAT: short
import {story,THREE,mat,mesh,sph,clamp,ease} from '../src/story.js';
import {box,cyl} from '../src/common.js';
import {narrate} from './_narr.js';
const S=story({dur:33,set:'park',time:'day',meta:{title:'Popcorn Cannot Play Red Light, Green Light 🍿🚦 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:9,thumbText:'*FREEZE!*',description:'Everyone can freeze except Popcorn.\n\nOriginal animation, music and sound. Narration is a computer voice.',tags:['snacks','popcorn','redlightgreenlight','animation','shorts']}});
box(.9,.9,.7,.05,mat('#38456b'),[.75,.45,-2.4],S.scene);const ref=S.add('lemon',{at:[.75,.9,-2.4],scale:.8}),pop=S.add('popcorn',{at:[-1.05,0,1.4],scale:.7}),don=S.add('donut',{at:[0,0,1.4],scale:.7}),cook=S.add('cookie',{at:[1.05,0,1.4],scale:.7});
const line=new THREE.Group();S.scene.add(line);for(let i=0;i<14;i++)box(.26,.02,.22,.005,mat(i%2?'#ffffff':'#17131f'),[-1.7+i*.26,.02,-1.1],line);
ref.turn(0,Math.PI).turn(5.4,null).turn(8.6,Math.PI).turn(12.4,null).turn(15.4,Math.PI).turn(19.6,null).turn(22.4,Math.PI).turn(29,null);
ref.feel(0,'happy').feel(5.6,'angry').pose(5.8,'point').pose(8.6,'idle').feel(12.6,'angry').pose(13,'point').pose(15.4,'idle').feel(19.8,'shock').feel(29.2,'shock');
pop.feel(0,'happy');don.feel(0,'focus');cook.feel(0,'focus');
for(const[a,x]of[[don,0],[cook,1.05]]){a.slide(3,5.3,[x,0,.6]).feel(5.5,'scared').slide(9,12.2,[x,0,-.1]).feel(12.5,'scared').slide(16,19.4,[x,0,-.5]).feel(19.7,'scared')}
pop.slide(3,5.3,[-1.05,0,.6]).hop(5.9,6.5,[-1.05,0,1.4],{h:1.2}).feel(5.9,'shock').feel(6.8,'sad').slide(9,12.2,[-1.05,0,.1]).feel(9,'focus').hop(13.2,13.9,[-1.05,0,1.5],{h:1.5}).feel(13.2,'shock').feel(14.2,'sad').slide(16,19.4,[-1.05,0,.2]).feel(16,'focus');
pop.hop(20.4,20.9,[-1,0,.2],{h:.7}).hop(21.4,22,[-.95,0,.1],{h:1}).feel(20.4,'scared').slide(22.6,24,[-.95,0,.1],{sfx:false}).hop(25.2,26.6,[-.75,0,-1.9],{h:2.6}).feel(25.2,'joy').hop(28,28.5,[-.75,0,-1.9],{h:.6});
don.slide(24,26,[0,0,-.6]).feel(27,'shock').look(26.5,[-.75,.8,-1.9]);cook.slide(24,26,[1.05,0,-.6]).feel(27,'shock').look(26.5,[-.75,.8,-1.9]);
for(const t of[5.9,13.2,20.4,21.4,25.2])S.sfx(t,'pop',.9);S.sfx(26.6,'tada',.8).sfx(5.4,'alert',.6).sfx(12.4,'alert',.6).sfx(19.6,'alert',.6).sfx(29,'wrong',.4);
S.fx(25.2,'confetti',[-.8,.4,-.8],40);S.shake(13.2,.05,.4);
narrate(S,[[.1,'Red light, green light. One problem.','Red light, green light. *One problem.*'],[3,'Green light! Everybody sneaks.','*Green light!* Everybody sneaks.'],[5.5,'Red light! Pop.','*Red light!* POP.'],[7,'Popcorn goes back to start.'],[9,'Green light. Slow and careful.'],[12.5,'Red light! Pop again.','*Red light!* POP again.'],[14.3,'That is the second time.'],[16,'Third try. So close now.'],[19.7,'Do not pop. Do not pop.','Do *not* pop.'],[22.6,'The referee turns away, and then,'],[25.4,'one giant pop, over the finish line!','One *giant pop*, over the line!'],[29.3,'Is that allowed? We may need a rematch of,']]);
S.cam(0,'wide',[0,.8,0],0,{d:9}).cam(3,'mid',[0,.8,.6],.4).cam(5.5,'wide',[0,.9,0],0,{d:9}).cam(6.9,'mid',[-1,.9,1],0,{d:9}).cam(9,'wide',[0,.8,0],0,{d:9}).cam(12.5,'mid',[-.6,1,.4],0,{d:9}).cam(14.3,'close',pop).cam(16,'wide',[0,.8,0],0,{d:9}).cam(19.7,'close',pop).cam(22.6,'mid',[0,.9,-.6],0,{d:9}).cam(25.2,'wide',[0,1.3,-.4],0,{d:9}).cam(27,'mid',[-.5,.9,-1.2],0,{d:9}).cam(29.3,'close',ref).cam(31.4,'wide',[0,.8,0],0,{d:9});
S.song('playful',0,12).song('sneaky',14,22).song('triumph',25.4,29).song('playful',29,33);
S.play();
