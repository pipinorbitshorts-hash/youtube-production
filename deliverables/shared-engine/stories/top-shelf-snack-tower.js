// FORMAT: short
import {story,THREE,mat,mesh,sph,clamp,lerp,ease} from '../src/story.js';
import {box,cyl} from '../src/common.js';
import {narrate} from './_narr.js';
const S=story({dur:33,set:'kitchen',time:'day',meta:{title:'Three Snacks, One Very High Shelf 🍪⭐ #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:11,thumbText:'*TOO HIGH*',description:'A snack tower, a golden star, and one very sleepy egg.\n\nOriginal animation, music and sound. Narration is a computer voice.',tags:['snacks','animation','funny','tower','shorts']}});
const wood=mat('#a8683a',{roughness:.5});const shelf=new THREE.Group();S.scene.add(shelf);box(1.5,.12,.5,.03,wood,[.4,3,-.5],shelf);box(.12,.35,.4,.02,wood,[-.2,2.8,-.55],shelf);box(.12,.35,.4,.02,wood,[1,2.8,-.55],shelf);
const star=S.add('star',{at:[.4,3.06,-.4],scale:.8});
const D=S.add('donut',{at:[-1.3,0,.3],scale:.65}),C=S.add('cookie',{at:[1.3,0,.3],scale:.65}),L=S.add('lemon',{at:[-1.4,0,.9],scale:.6}),E=S.add('egg',{at:[-.9,0,1.3],scale:.6});
E.pose(0,'sleep').feel(0,'asleep');
D.look(0,[.4,3,-.4]).feel(0,'love').walk(1,2.4,[.2,0,0]).feel(3,'focus').hop(3.4,4,[.2,0,0],{h:.9}).hop(4.4,5,[.2,0,0],{h:1}).feel(5.2,'sad');
C.look(0,[.4,3,-.4]).walk(6,7.4,[1.1,0,.2]).hop(8,9,[.22,.88,0],{h:1}).feel(9,'smug');
L.walk(9.8,11.4,[-.75,0,.2]).feel(11.4,'focus').hop(12,13.2,[.24,1.72,0],{h:1.5}).feel(13.2,'joy').pose(14,'reach');
D.feel(9.1,'scared').pose(9.1,'tremble');C.feel(13.3,'scared');L.feel(16,'shock').pose(16,'panic');
S.sfx(13.6,'tick',.6).sfx(15,'squeak',.7).sfx(16.4,'squeak',.8).sfx(17.6,'alert',.6);S.shake(16,.04,2.4);
D.fall?.call;D.toss(18.6,19.4,[-.9,0,-.2],{h:.4,land:false});C.toss(18.6,19.6,[1.15,0,.5],{h:1.2,spin:1});L.toss(18.6,19.8,[1.1,0,-.6],{h:1.8,spin:2});
S.sfx(18.6,'whoosh',.8).sfx(19.6,'bigthud',1);S.shake(19.6,.12,.5);S.fx(19.6,'dust',[0,.2,.2],30);
for(const a of[D,C,L]){a.feel(19.8,'sad')}
star.toss(20.6,22.6,[-.9,1.05,1.3],{h:.5,spin:2,land:false});S.sfx(20.6,'whoosh',.5).sfx(22.6,'ding',.9);
E.feel(23.4,'shock').pose(23.4,'idle').feel(25,'happy').hop(25.4,26,[-.9,0,1.3],{h:.6}).feel(26.6,'smug').pose(28.6,'sleep').feel(28.6,'asleep');
for(const a of[D,C,L]){a.look(22.8,E);a.feel(23.6,'shock')}
S.fx(22.7,'sparkle',[-.9,1.2,1.3],30);
narrate(S,[[.1,'There is a gold star on the top shelf.','A *gold star* on the top shelf.'],[3.2,'Donut jumps. Not even close.'],[6,'So Cookie climbs on top.'],[9.8,'Still too low. Lemon, your turn.'],[12.9,'Just one more inch.'],[15.2,'the tower starts to wobble.','the tower starts to *wobble.*'],[17.6,'Hold it. Hold it.'],[19.5,'Crash!','*CRASH!*'],[20.7,'The bump shakes the star loose,'],[23.2,'and it lands on a sleeping egg.','and it lands on a *sleeping egg.*'],[26,'Egg did nothing at all.','Egg did *nothing* at all.'],[28.7,'Egg wins, goes back to sleep, and'],[31.1,'up on the shelf,']]);
S.cam(0,'wide',[0,1.6,0],0,{d:9}).cam(3.2,'mid',[.2,1.4,0],0,{d:8}).cam(6,'wide',[.3,1.3,0]).cam(9.8,'wide',[0,1.6,0],0,{d:9}).cam(12.9,'mid',[.3,2,0],.5,{d:7}).cam(15.2,'wide',[.2,1.6,0],0,{d:8.5}).cam(17.6,'mid',[.25,1.5,0],0,{d:7.5}).cam(19.5,'wide',[0,1,0]).cam(20.7,'wide',[-.3,1.6,.2],0,{d:9}).cam(23.2,'close',E).cam(26,'mid',[-.6,.9,1]).cam(28.7,'wide',[0,1.2,0],0,{d:8}).cam(31.1,'wide',[0,1.6,0],1,{d:9});
S.song('playful',0,12).song('sneaky',12.5,19).song('triumph',22.6,27).song('calm',28,33);
S.play();
