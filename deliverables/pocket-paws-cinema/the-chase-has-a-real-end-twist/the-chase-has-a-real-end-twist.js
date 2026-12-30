// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:34,set:'living',time:'day',look:{rug:'#5b8def',sofa:'#e8586b',wall:'#a9d6c4'},meta:{title:'The Cat Chased Him All Day... Real End Twist 🐱🐹 #Shorts',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:18.95,thumbText:'*WAIT...*',description:'',tags:[]}});
const Sc=S.scene;
// a round coffee table to run around, with a plant that wobbles whenever they pass
const wd=mat('#b8703a',{roughness:.6});cyl(.82,.82,.1,wd,[0,.78,-.7],Sc);for(let i=0;i<4;i++){const a=i*Math.PI/2+.785;cyl(.06,.05,.76,wd,[Math.cos(a)*.55,.38,-.7+Math.sin(a)*.55],Sc)}
const plant=new THREE.Group();plant.position.set(0,.83,-.7);Sc.add(plant);cyl(.2,.15,.3,mat('#ff7a8a',{roughness:.5}),[0,.15,0],plant);for(let i=0;i<7;i++){const a=i*.9,l=sph(.13,mat(i%2?'#4fb85a':'#6fce62',{roughness:.8}),[Math.cos(a)*.14,.45+(i%3)*.1,Math.sin(a)*.14],plant);l.scale.set(.55,1.5,.35);l.rotation.z=-Math.cos(a)*.6}
const C=S.add('cat',{at:[0,0,0],scale:.92,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),H=S.add('hamster',{at:[0,0,0],scale:.52}),D=S.add('dog',{at:[1.35,1.1,-3.15],scale:.95,face:-.35});
D.pose(0,'sleep').feel(0,'asleep');
// laps: angle over time, measured round the table. The hamster gains until he is BEHIND the cat.
const RX=1.55,RZ=1.25,CZ=-.7;
const at=a=>[Math.sin(a)*RX,0,CZ+Math.cos(a)*RZ];
const TAU=Math.PI*2;
// [time, angle]
const HA=[[0,.2],[4.2,8.4,'lin']],CA=[[0,-.75],[4.2,7.3,'lin']];
const HB=[[8.6,8.4],[9.0,8.9,'in'],[16.6,8.9+24.2,'lin']],CB=[[8.7,7.0],[9.1,7.5,'in'],[16.6,7.5+20.4,'lin']];
// the toolkit animates running legs from distance covered, so each lap is one long run and the position is then bent round the table
const lap=(A,t0,t1,k)=>{const s=A._end(),d=kf(t1,k)-kf(t0,k);A.run(t0,t1,[s.x+d*1.4,0,s.z],{sfx:false})};
const LAPS=[];const orbit=(A,t0,t1,k)=>{lap(A,t0,t1,k);LAPS.push([A,t0,t1,k]);A.place(t1,at(kf(t1,k)))};
S.each(t=>{for(const[A,t0,t1,k]of LAPS)if(t>=t0&&t<t1){const a=kf(t,k),b=kf(t+.03,k),p=at(a),q=at(b+.002),g=A.rig.g,y=g.position.y;g.position.set(p[0],y,p[2]);g.rotation.set(0,Math.atan2(q[0]-p[0],q[2]-p[2]),-.13)}
 let w=0;for(const[A,t0,t1]of LAPS)if(t>t0&&t<t1)w=1;plant.rotation.z=w*Math.sin(t*19)*.07;plant.rotation.x=w*Math.sin(t*15)*.05});
const steps=(t0,t1,d)=>{for(let t=t0;t<t1;t+=d)S.sfx(t,'step2',.2)};
// 1: the chase
orbit(H,0,4.2,HA);orbit(C,0,4.2,CA);H.feel(0,'scared');C.feel(0,'focus');steps(0,4.2,.11);S.sfx(.05,'meow',.5).sfx(2.2,'squeak',.4);
// 2: hamster hops on the table, cat looks everywhere else
const hp=at(8.4),cp=at(7.3);
H.hop(4.25,4.75,[-.38,.83,-.35],{h:.7,sfx:false}).feel(4.8,'smug').look(5,C).turn(4.8,.3);S.sfx(4.25,'boing',.5).sfx(4.75,'thud',.3);
C.walk(4.5,5.3,[.75,0,.75]).turn(5.3,.1).feel(4.6,'neutral').look(5.4,[-4,.2,2]).look(6.0,[4,.2,2]).look(6.6,[0,.1,3]).pose(5.4,'sniff').emote(5.5,'?').pose(6.9,'idle').feel(6.9,'neutral').look(7.0,'cam');
H.pose(5.6,'wave').pose(6.6,'dance').feel(6.6,'joy');S.sfx(6.7,'squeak',.45).sfx(7.1,'squeak',.45);
C.look(7.5,H).feel(7.65,'shock').emote(7.7,'!').feel(8.2,'focus');H.pose(7.6,'idle').look(7.6,C).feel(7.8,'shock').look(8.0,'cam');
H.hop(8.05,8.55,at(8.4),{h:.6,sfx:false});C.slide(8.1,8.65,at(7.0));S.sfx(8.05,'boing',.5).sfx(8.6,'meow',.6);
// 3: faster and faster, one lap too many
orbit(H,8.6,16.6,HB);orbit(C,8.7,16.6,CB);H.feel(8.9,'scared').feel(12.4,'focus').feel(14.4,'joy');C.feel(12.4,'strain').feel(15.6,'neutral');steps(8.7,16.6,.085);S.sfx(10.4,'whoosh',.35).sfx(12.0,'whoosh',.35).sfx(13.6,'whoosh',.4).sfx(15,'whoosh',.4);
// 4: the cat works it out
const he=at(kf(16.6,HB)),ce=at(kf(16.6,CB));window.DBGP=[he,ce];
C.slide(16.62,17.2,[.75,0,.7],{e:'out'}).turn(16.7,.55,.3);H.slide(16.62,17.2,[-.75,0,.8],{e:'out'}).turn(16.7,.75,.3);S.sfx(16.65,'squeak',.7);
C.feel(17.0,'neutral').look(17.2,'cam').look(18.1,H).feel(18.4,'shock').emote(18.5,'!');H.feel(17,'smug').look(17.2,C).pose(18.8,'pounce').feel(18.8,'focus');S.sfx(17.4,'tick',.4).sfx(17.8,'tick',.4);
// 5: now the cat runs
C.feel(19.3,'scared').turn(19.3,1.57,.2).run(19.45,20.2,[1.55,0,-.9],{sfx:false}).run(20.2,21.3,[-1.3,0,-1.95],{sfx:false}).run(21.3,22.1,[-1.55,0,.55],{sfx:false});C.turn(19.46,null,.1);S.sfx(19.4,'meow',.8);
H.pose(19.4,'idle').turn(19.5,null,.1).run(19.7,20.4,[1.4,0,-.7],{sfx:false}).run(20.4,21.5,[-1.2,0,-1.75],{sfx:false}).run(21.5,22.1,[.2,0,.75],{sfx:false}).run(22.1,22.6,[1.1,0,.6],{sfx:false});steps(19.5,22.5,.1);
// cornered, small and slow
C.turn(22.15,1.25,.25).pose(22.2,'scared').feel(22.2,'scared').look(22.4,H);H.turn(22.6,-1.3,.2).feel(22.6,'focus').look(22.6,C).walk(23.1,24.6,[-.12,0,.62],{e:'lin',stay:1});
S.sfx(23.2,'drum',.4).sfx(23.7,'drum',.45).sfx(24.2,'drum',.5).sfx(24.7,'drum',.55);C.feel(24.6,'asleep');
H.pose(25.0,'reach');S.sfx(25.35,'pop',.9).sfx(25.4,'squeak',.6).fx(25.4,'sparkle',[-.65,.75,.7]);C.squash(25.35,.15);
// 6: tag
H.feel(25.4,'joy').pose(26.0,'cheer').look(26,'cam');C.feel(26.0,'neutral').look(26.2,'cam').pose(26.0,'idle').feel(26.9,'joy').pose(26.9,'dance');S.sfx(25.9,'tada',.8);
// 7: the cat needs someone to tag
H.pose(28.0,'idle').feel(28,'happy').look(28,D).walk(28.1,29.2,[-.75,0,.75]).turn(29.3,2.0);C.pose(27.9,'idle').feel(27.9,'smug').look(27.9,D).pose(28.1,'sneak').walk(28.2,29.0,[-1.35,0,-1.2]).walk(29.0,29.95,[.62,0,-2.2]).turn(29.95,1.9,.2);
C.pose(30.1,'tap').pose(30.6,'idle').feel(30.6,'joy').look(30.7,'cam');S.sfx(30.3,'pop',.9);D.pose(30.5,'idle').feel(30.5,'shock').emote(30.55,'!').look(31.0,C).feel(31.3,'joy').pose(31.4,'pounce');S.sfx(31.3,'bark',.8);
C.turn(31.2,null,.1).feel(31.3,'scared').run(31.4,32.2,[-1.35,0,-1.7],{sfx:false}).run(32.2,33.4,[-5,0,-.2],{sfx:false});H.feel(31.3,'joy').turn(31.4,null,.1).run(31.5,32.9,[-5,0,-.3],{sfx:false});
D.pose(31.8,'idle').turn(31.8,null,.1).hop(31.8,32.3,[1.45,0,-1.5],{h:.5}).run(32.35,33.3,[-.9,0,.7],{sfx:false}).run(33.3,34,[-5,0,.4],{sfx:false});steps(31.5,34,.1);S.sfx(32.4,'bark',.7).sfx(33.2,'bark',.5);
// then back through, order swapped again

const m=(t,d,x,y,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.9});m(0,8.4,0,1.25);m(4.9,6.6,.1,1.25,.5);m(8.3,8.4,0,1.25,.4);m(13.6,7.4,0,1.15,2);m(16.7,7.2,.3,1.1,.35);m(19.35,8.4,0,1.25,.35);m(22.5,7.6,-.5,1.05,.5);m(24.6,5.4,-.7,.9,.9);m(26.1,6.6,-.6,1.05,.35);m(28.1,8.2,0,1.3,.7);m(29.9,7.0,.7,1.45,.5);m(31.2,8.4,0,1.25,.4);
S.shake(25.35,.04,.2);
S.cap(.05,2.0,'He’s been chased *all day*',{size:90}).cap(2.2,4.2,'*Lap 48*',{size:140}).cap(5.4,7.0,'Where did he *go?*',{size:112}).cap(7.7,8.6,'*THERE!*',{size:160}).cap(9.2,11.2,'*Faster...*',{size:130}).cap(11.6,13.6,'*FASTER...*',{size:150}).cap(14.3,16.5,'Wait. Who’s *behind* who?',{size:90}).cap(17.2,18.4,'...*uh oh*',{size:140}).cap(19.4,21.8,'*RUN, CAT!*',{size:145}).cap(22.9,24.8,'Nowhere *left to go*',{size:108}).cap(25.4,26.8,'*TAG!*',{size:200}).cap(26.95,28.2,'You’re *it!*',{size:140}).cap(28.6,30.1,'They needed *one more*',{size:98}).cap(30.35,31.7,'*TAG!*',{size:180}).cap(32.0,34,'Now it’s *a game*',{size:115});S.caps.forEach(k=>k.y=290);
S.song('chase',0,4.3).song('sneaky',4.9,7.5).song('chase',8.6,16.5).song('chase',19.4,22.2).song('playful',25.9,30.2).song('chase',31.3,34);
S.play();
