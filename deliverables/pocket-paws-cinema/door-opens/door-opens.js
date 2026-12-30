// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,kf} from '../src/story.js';
import {box} from './_snackprops.js';
PROPS.opendoor=()=>{const g=new THREE.Group(),w=1.9,h=2.7,f=mat('#fff',{roughness:.4});for(const k of[-1,1])box(.18,h+.1,.3,.04,f,[k*(w/2+.09),h/2,0],g);box(w+.36,.18,.3,.04,f,[0,h+.09,0],g);const p=new THREE.Group();p.position.set(-w/2,0,.05);g.add(p);box(w,h,.12,.04,mat('#e8586b',{roughness:.5}),[w/2,h/2,0],p);for(const y of[.8,1.95])box(w*.66,.8,.04,.03,mat('#d5475b',{roughness:.5}),[w/2,y,.07],p);sph(.1,mat('#ffcf3f',{metalness:.6,roughness:.3}),[w-.22,1.25,.14],p);return{g,h,set:k=>p.rotation.y=-k*1.9}};
const S=story({dur:31,set:'living',time:'day',meta:{title:'The Door Keeps Opening By Itself 😳🚪 #Shorts',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:.45,thumbText:'*WHO IS THERE?*',description:'',tags:[]}});
const door=S.add('opendoor',{at:[0,0,-.4]});
const cat=S.add('cat',{at:[-.75,0,1.1],scale:.9}),dog=S.add('dog',{at:[.3,0,-1.45],scale:.95}),boxp=S.add('box',{at:[4,0,1],w:1.0,h:.8,d:.7,open:false}),ham=S.add('hamster',{at:[-4,0,1.2],scale:.6});
dog.hide(0).show(19,false);dog.turn(0,2.3,.01).pose(0,'sneak').feel(0,'asleep');
const D=[[0,0],[.25,0],[.45,.5,'out'],[1.1,0,'in'],[2.6,0],[2.8,.45,'out'],[3.4,0,'in'],[4.6,0],[4.8,.5,'out'],[5.4,0,'in'],[9.4,0],[9.6,.45,'out'],[10.3,0,'in'],[13.4,0],[13.6,.5,'out'],[14.2,0,'in'],[19,0],[19.7,.85,'io'],[29.4,.85],[30.0,0,'in'],[30.3,0],[30.55,.5,'out'],[31,.15,'in']];
S.each(t=>door.rig.set(kf(t,D)));
let tail;S.each(t=>{if(!tail)dog.rig.g.traverse(o=>{if(!tail&&Math.abs(o.position.y-.1)<1e-6&&Math.abs(o.position.z+.5)<1e-6)tail=o});if(tail)tail.rotation.set(0,Math.sin(t*9)*.85,0)});for(const t of[20.4,21.1,21.8,22.5])S.sfx(t,'step',.7);
for(const t of[.3,2.65,4.65,9.45,13.45,30.35]){S.sfx(t,'thud',.8).sfx(t+.1,'squeak',.3).shake(t,.06,.25)}
cat.feel(0,'focus').look(0,door).hop(.35,.95,[-.85,0,1.35],{h:.9}).feel(.45,'shock').emote(.6,'!').pose(1.0,'scared').turn(1.0,2.6,.2).pose(2.7,'panic').pose(3.5,'sneak').feel(3.5,'focus').hop(4.75,5.2,[-1.2,0,1.3],{h:.5}).feel(4.8,'shock');
// block it with a box
boxp.place(6,[1.9,0,.9]).slide(6.4,8.2,[.15,0,.35]);cat.walk(6,6.4,[1.35,0,.9]).pose(6.4,'idle').walk(6.5,8.2,[.85,0,.55]).look(8.4,'cam').turn(8.3,0,.2).pose(8.4,'sit').feel(8.4,'smug');S.sfx(8.3,'ding',.5);
boxp.toss(9.5,10.3,[1.55,0,1.7],{h:.8,spin:1,land:'thud'});cat.feel(9.5,'shock').emote(9.7,'!').pose(9.6,'scared');
// block it yourself
cat.pose(10.6,'idle').run(10.7,11.5,[0,0,.25]).turn(11.5,0,.15).pose(11.6,'sit').feel(11.6,'angry').look(11.6,'cam');
cat.hop(13.5,14.1,[-.7,0,1.5],{h:1.4,sfx:false}).feel(13.5,'shock').pose(14.2,'sad').feel(14.3,'sad');S.sfx(13.55,'meow',.7).sfx(14.1,'thud',.5);
// peek
cat.feel(15.2,'focus').look(15.2,door).turn(15.2,null,.1).pose(15.2,'sneak').walk(15.4,17.6,[.95,0,.45]).pose(17.7,'pounce').look(17.6,dog);for(const t of[15.6,16.3,17.0,17.6])S.sfx(t,'tick',.5);S.sfx(18.2,'drum',.6).sfx(18.7,'drum',.7);
// reveal
cat.pose(18.9,'reach').hop(19,19.5,[1.35,0,.9],{h:.4}).feel(19.6,'shock').pose(19.7,'idle').look(19.7,dog);S.sfx(19,'whoosh',.8).sfx(20,'purr',.6).sfx(21.2,'purr',.5);dog.emote(20.3,'z z z');
cat.look(21.8,'cam').feel(21.8,'neutral').feel(23,'happy');
cat.walk(23.4,25.2,[-.55,0,-.55]).turn(25.2,.9,.3).pose(25.4,'sleep').feel(25.4,'asleep').look(25.4,null);S.sfx(25.6,'purr',.7).fx(25.8,'sparkle',[-.4,1.0,-.4]);
ham.place(27,[-1.9,0,1.4]).walk(27.1,28.6,[-.75,0,1.45]).feel(27.1,'happy').look(28.6,door).feel(30.4,'shock').emote(30.45,'!');
S.cam(0,'mid',[0,1.05,0],0,{d:8.4}).cam(1.4,'mid',[-.6,.7,1],.3,{d:5.6}).cam(2.6,'mid',[0,1.1,0],0,{d:8.2}).cam(6,'mid',[.5,.85,.4],.3,{d:8}).cam(9.4,'mid',[.3,1.0,.5],.2,{d:8}).cam(11.6,'mid',[0,.85,.3],.3,{d:6.4}).cam(13.45,'mid',[-.2,1.0,.5],0,{d:8}).cam(15.2,'mid',[.3,.85,.3],.4,{d:6.8}).cam(18,'close',cat,.6,{d:4}).cam(19,'mid',[.25,1.0,-.3],.2,{d:7.6}).cam(20.3,'mid',[.3,.75,-1.2],.5,{d:5.6}).cam(21.8,'mid',[.5,.85,-.3],.4,{d:7}).cam(23.4,'mid',[0,.85,-.4],.5,{d:6.8}).cam(27,'mid',[-.3,.9,.3],.4,{d:8.2});
S.cap(0,1.9,'*WHO* opened that?!').cap(2.7,4.4,'Again?!').cap(4.7,5.9,'*AGAIN?!*',{size:140}).cap(6.2,9.3,'Plan A:\n*the box*').cap(9.6,11.2,'Plan A *failed.*').cap(11.6,13.3,'Plan B:\n*be the lock*').cap(13.7,15.1,'Plan B *also failed.*').cap(15.5,18.8,'Time to *look.*').cap(19.8,21.7,'…it\'s the *dog?*').cap(21.9,23.3,'Tail: *wide awake.*').cap(23.6,26.8,'Fine.\n*Nap time.*').cap(27.2,30.2,'Finally, *quiet.*').cap(30.4,31,'*WHO?!*',{size:150});
S.song('sneaky',0,6).song('playful',6,13.3).song('sneaky',15.2,19).song('calm',19.8,30.2);
S.play();
