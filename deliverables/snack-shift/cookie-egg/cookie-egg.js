// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph} from '../src/story.js';
import './_snackprops.js';
PROPS.chick=()=>{const g=new THREE.Group(),y=mat('#ffd92e',{roughness:.8}),o=mat('#ff8a1f'),k=mat('#14121f',{roughness:.2});sph(.3,y,[0,.3,0],g);sph(.22,y,[0,.68,.04],g);const b=mesh(new THREE.ConeGeometry(.09,.2,16),o,[0,.64,.3],g);b.rotation.x=Math.PI/2;for(const s of[-1,1]){sph(.045,k,[s*.09,.74,.23],g);const w=sph(.14,y,[s*.29,.32,0],g);w.scale.set(.45,1,.8);sph(.07,o,[s*.12,.03,.08],g).scale.set(1,.4,1.5)}return{g,h:.9}};
const S=story({dur:31,set:'kitchen',exposure:.84,captions:[],meta:{title:'One Cookie Refused to Get Up 🍪 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:1.2,thumbText:'*NOT MOVING*',description:'',tags:[]}});
const ck=S.add('cookie',{at:[0,0,.3],scale:1.25}),lemon=S.add('lemon',{at:[-1.3,0,.5],scale:1.1}),donut=S.add('donut',{at:[1.3,0,.5],scale:1.15}),pop=S.add('popcorn',{at:[4.5,0,-.2],scale:1.1});
const egg=S.add('whiteball',{name:'egg',at:[0,0,.35],scale:.62,hidden:true}),chick=S.add('chick',{at:[0,-5,.5],hidden:true});
// hook: friends pull, cookie will not budge
ck.pose(0,'sit').feel(0,'angry').look(0,'cam').squash(.45,.25);
lemon.feel(0,'angry').look(0,ck).pose(0,'reach').hop(.1,.45,[-.9,0,.55],{h:.5});donut.feel(0,'angry').look(0,ck).pose(0,'reach').hop(.2,.55,[.9,0,.55],{h:.5});
S.sfx(.05,'squeak',.6).sfx(.45,'boing',.6).shake(.45,.06,.3).sfx(1.3,'squeak',.5).shake(1.3,.04,.3);ck.emote(1.5,'NO.');
// ask
lemon.pose(3.4,'wave').feel(3.4,'happy');donut.pose(3.4,'idle').feel(3.4,'neutral');ck.turn(4.4,.7,.2).feel(4.4,'smug');S.sfx(4.4,'wrong',.5);ck.turn(5.8,null,.2).feel(5.8,'angry');
// bribe
donut.walk(5.8,6.4,[2.3,0,-.3]);pop.walk(6,7.2,[1.15,0,.6]).look(7.2,ck).feel(7.2,'love').pose(7.3,'reach');ck.look(7.2,pop).feel(7.6,'love').feel(8.8,'angry').turn(8.8,-.7,.2);S.sfx(7.6,'sparkle',.5).sfx(8.8,'wrong',.5);ck.turn(9.8,null,.2);
// force
pop.walk(9.6,10.3,[1.9,0,-.5]).pose(10.5,'reach');donut.walk(9.6,10.4,[1.0,0,.55]).pose(10.5,'reach').feel(9.8,'angry');lemon.walk(9.8,10.4,[-.95,0,.55]).pose(10.5,'reach').feel(9.8,'angry');pop.feel(9.8,'angry');
ck.feel(10.5,'scared').pose(10.5,'tremble');for(const t of[10.8,11.5,12.2])S.sfx(t,'squeak',.45).shake(t,.05,.25);
// crack
ck.pose(13,'sit').feel(13,'shock').look(13,egg).emote(13.1,'!');S.sfx(13,'snap',.8).shake(13,.05,.2).sfx(14.2,'snap',.8).shake(14.2,.06,.2);ck.feel(14.3,'scared').look(14.3,'cam');
lemon.feel(13.2,'shock').pose(13.2,'idle');donut.feel(13.2,'shock').pose(13.2,'idle');pop.feel(13.2,'shock').pose(13.2,'idle');
// hop off, chick appears
ck.hop(15.4,16.1,[-.05,0,-.35],{h:1.1});ck.pose(16.2,'idle').feel(16.2,'love').look(16.3,chick);egg.show(15.45,false).hide(16.4);chick.place(16.4,[.05,0,.75]).show(16.4,false).squash(16.4,.5);S.sfx(16.4,'pop',.9).sfx(17,'sparkle',.6).fx(16.4,'confetti',[0,.9,.8]);
lemon.feel(16.6,'love').look(16.6,chick);donut.feel(16.6,'love').look(16.6,chick);pop.feel(16.6,'love').look(16.6,chick);
for(const t of[17.8,18.6])S.sfx(t,'squeak',.7);chick.hop(18.0,18.5,null,{h:.3}).hop(19,19.5,null,{h:.3});ck.pose(19.2,'hold').feel(19.2,'love');
// chick notices the cookie crumbs
chick.hop(20.4,21.0,[.0,0,.4],{h:.35}).hop(21.4,22.0,[.0,0,.1],{h:.35});ck.feel(22.2,'happy');S.sfx(22.6,'drum',.6).sfx(23.2,'drum',.7);
chick.hop(23.6,24.1,[.0,.6,-.1],{h:.6}).hop(24.2,24.5,[.0,.45,-.1],{h:.1});ck.feel(23.9,'shock').pose(23.9,'panic').emote(24,'!');S.sfx(24.1,'snap',.9).shake(24.1,.08,.3);
ck.run(24.8,26,[-.75,0,1.5]).run(26.1,27.4,[.75,0,1.5]).run(27.5,28.8,[-.1,.0,.5]);chick.hop(25,25.5,[-.1,0,1.7],{h:.6}).hop(25.9,26.4,[-.7,0,1.7],{h:.6}).hop(26.8,27.3,[.0,0,1.7],{h:.6}).hop(27.8,28.3,[.5,0,1.3],{h:.6});
for(const t of[25,25.9,26.8,27.8])S.sfx(t,'squeak',.5);
// now the cookie will not get down
ck.hop(29,29.6,[0,.9,-.5],{h:1.0}).pose(29.6,'hold').feel(29.7,'angry').look(29.7,'cam');chick.hop(29.2,29.8,[0,0,.8],{h:.4}).hop(30,30.5,null,{h:.3});lemon.feel(29,'neutral').look(29,ck).pose(29.8,'reach');donut.feel(29,'neutral').look(29,ck).pose(29.8,'reach');S.sfx(30,'ding',.5);
S.cap(0,1.5,'Cookie will\n*NOT* get up.').cap(1.7,3.2,'*Pull harder!*').cap(3.5,5.7,'They asked *nicely.*').cap(6.1,9.4,'They brought *snacks.*').cap(9.8,12.7,'*Three* against one!').cap(13.1,14.1,'*CRACK.*',{size:150}).cap(14.3,15.9,'“I was keeping\nit *warm!*”').cap(16.5,20,'*Awww!*',{size:150}).cap(20.5,23.4,'It thinks Cookie\nis *mom.*').cap(23.7,24.8,'*CHOMP.*',{size:160}).cap(25,28.6,'Chicks *love*\ncookies.').cap(29.1,31,'Cookie will\n*NOT* get down.');
S.cam(0,'mid',[0,1.05,0],0,{d:8}).cam(1.6,'close',ck,.2,{d:5}).cam(3.4,'mid',[0,1.0,0],.25,{d:8.2}).cam(5.9,'mid',[.4,1.0,0],.3,{d:7.8}).cam(9.6,'mid',[0,1.0,0],.3,{d:8.4}).cam(13,'close',[0,.75,.4],0,{d:4.6}).cam(15.3,'mid',[0,1.0,0],.2,{d:8}).cam(16.4,'close',[.05,.55,.7],.2,{d:4.4}).cam(18,'mid',[0,.9,.2],.4,{d:6.6}).cam(22.4,'close',[0,.8,.2],.5,{d:4.8}).cam(24.8,'mid',[0,.9,.2],.2,{d:9}).cam(29,'mid',[0,1.15,0],.2,{d:8});
S.song('chase',0,3.2).song('playful',3.4,9.5).song('sneaky',9.6,13).song('calm',16.4,22.3).song('sneaky',22.4,24).song('chase',24.8,29).song('playful',29.1,31);
S.play();
