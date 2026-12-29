// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'plain',exposure:.84,look:{color:'#c9b2ec',floor:'#b98ad6',light:'day'},captions:[],meta:{title:'Cookie Has a Very Late Reflection 🍪🪞 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:12.1,thumbText:'*WAIT...*',description:'',tags:[]}});
const Sc=S.scene;
// a wall with a frame in it; the room behind is the same room, back to front
const wl=mat('#b79be6',{roughness:.95});const HW=1.42,HT=2.75;{const h=new THREE.Shape();h.moveTo(-8,0);h.lineTo(-HW,0);h.lineTo(-HW,HT);h.lineTo(HW,HT);h.lineTo(HW,0);h.lineTo(8,0);h.lineTo(8,9);h.lineTo(-8,9);h.closePath();mesh(new THREE.ShapeGeometry(h),wl,[0,0,-.95],Sc)}const gd=mat('#f2b93a',{metalness:.35,roughness:.3});for(const k of[-1,1])box(.22,HT+.2,.34,.07,gd,[k*(HW+.02),HT/2,-.94],Sc);box(HW*2+.3,.24,.34,.07,gd,[0,HT+.03,-.94],Sc);box(HW*2+.3,.12,.34,.05,gd,[0,.05,-.94],Sc);for(const x of[-HW,0,HW])sph(.17,gd,[x,HT+.13,-.86],Sc);
box(9,7,.1,.01,mat('#cdb6f0',{roughness:.95}),[0,3.5,-4.4],Sc);
const pane=mesh(new THREE.PlaneGeometry(HW*2,HT),new THREE.MeshStandardMaterial({color:'#dff3ff',transparent:true,opacity:.13,roughness:.05}),[0,HT/2,-1.0],Sc);pane.castShadow=false;const gl=[];for(const[x,w]of[[-.75,.16],[-.42,.07]]){const g=mesh(new THREE.PlaneGeometry(w,HT*.9),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.28}),[x,HT/2,-.98],Sc);g.rotation.z=-.28;gl.push(g)}
// plant on both sides
for(const[z,x]of[[-.55,1.95],[-2.6,1.15]]){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(z<-1?.8:.9);Sc.add(g);cyl(.24,.18,.4,mat('#ff8a5c'),[0,.2,0],g);for(let i=0;i<7;i++){const l=sph(.2,mat(i%2?'#4fb85a':'#7ad36a'),[Math.cos(i*.9)*.2,.62+.12*(i%3),Math.sin(i*.9)*.16],g);l.scale.set(.6,1.5,.4);l.rotation.z=-Math.cos(i*.9)*.6}}
// C is seen from the side and back; R is behind the frame and faces us
const C=S.add('cookie',{at:[-2.9,0,.35]}),R=S.add('cookie',{at:[-2.9,0,-2.3]}),D=S.add('donut',{at:[3.4,0,.5]});
const bow=(a,c)=>{const g=new THREE.Group();g.position.set(0,.55,.12);a.rig.s.g.add(g);for(const k of[-1,1]){const p=sph(.13,mat(c),[k*.14,0,0],g);p.scale.set(1.1,.8,.5)}sph(.06,mat('#fff'),[0,0,.05],g)};bow(C,'#3fa7e0');bow(R,'#3fa7e0');for(const a of[C,R])for(const[x,y]of[[-.25,.2],[.2,.28],[.05,-.05],[-.3,-.2],[.28,-.18],[0,-.35]]){const q=sph(.065,mat('#4a2a1a'),[x,y,-.1],a.rig.s.g);q.scale.z=.6}
// everything Cookie does, the reflection does later
const both=(t,lag,f)=>{f(C,t,1);if(lag!=null)f(R,t+lag,-1)};
C.feel(0,'happy').walk(.05,1.2,[-.62,0,.35]).turn(1.3,2.5).look(1.4,R);R.feel(0,'happy').look(0,'cam');R.walk(.45,1.7,[.35,0,-2.0]).turn(1.75,0).look(1.8,C);
// 2.6 wave ... wave back
C.pose(2.5,'wave').pose(3.9,'idle');R.pose(3.5,'wave').pose(4.8,'idle');S.sfx(2.6,'whoosh',.3).sfx(3.5,'whoosh',.3);C.feel(3.5,'neutral').turn(4.6,.5).look(4.7,'cam').feel(4.7,'neutral').feel(5.1,'focus');S.sfx(4.8,'squeak',.35);R.feel(4.9,'neutral').feel(5.5,'happy');
// 6 jump ... and later, jump
C.turn(5.9,2.5).look(5.9,R).hop(6.3,6.8,null,{h:.8}).feel(6.8,'happy');R.hop(7.7,8.2,null,{h:.8}).feel(7.7,'joy');C.turn(7.8,.6).look(7.85,'cam').feel(7.75,'shock').hop(7.75,8.0,[-.75,0,.6],{h:.15,sfx:false});
// 9 a trap: duck and pop up fast
C.turn(9.0,2.4).feel(9.0,'focus').hop(9.0,9.35,[-1.9,0,.5],{h:.12,sfx:false}).look(9.3,R);R.look(9.2,C).feel(9.3,'neutral').feel(10.0,'sleepy').pose(10.2,'tap');S.sfx(9.05,'whoosh',.3).sfx(10.25,'tick',.3).sfx(10.6,'tick',.3).sfx(10.95,'tick',.3);C.hop(11.2,11.6,[-.65,0,.35],{h:.5}).feel(11.2,'angry').pose(11.3,'point').pose(12.8,'idle');R.feel(11.6,'shock').pose(11.6,'idle').look(11.7,'cam').feel(12.6,'neutral').pose(12.4,'point').look(12.6,C);S.sfx(11.6,'alert',.7).sfx(12.4,'whoosh',.3);
// 13.8 dance-off
C.feel(13.6,'smug').hop(13.8,14.15,[-.85,0,.35],{h:.25}).hop(14.2,14.55,[-.45,0,.35],{h:.25}).spin(14.7,15.4,1).turn(15.4,.4).look(15.5,'cam').pose(15.5,'cheer').feel(15.5,'joy').pose(16.6,'idle').turn(16.6,2.4).feel(16.6,'smug');R.feel(13.8,'neutral').feel(16.4,'smug');S.sfx(14.7,'whoosh',.4).sfx(15.5,'ding',.5);
R.hop(16.9,17.2,[.65,0,-2.0],{h:.3}).hop(17.25,17.55,[.05,0,-2.0],{h:.3}).spin(17.6,18.2,2).hop(18.2,19.2,[.35,0,-2.0],{h:1.15}).spin(18.25,19.15,1,'z').pose(19.25,'cheer').feel(19.2,'joy').pose(20.6,'idle').feel(20.6,'smug');C.look(16.8,R).feel(17.6,'neutral').feel(18.4,'shock').turn(19.4,.5).look(19.5,'cam').feel(20.2,'sad');S.sfx(17.6,'whoosh',.45).sfx(18.2,'whoosh',.5).sfx(19.25,'tada',.7).fx(19.25,'confetti',[.3,3.0,-1.7]);
// 21 there is no glass
C.turn(20.9,2.4).look(20.9,R).feel(21.0,'angry').hop(21.3,21.7,[-.35,0,-.25],{h:.15}).pose(21.8,'reach').feel(22.4,'shock');R.look(21.3,C).feel(21.7,'neutral').hop(21.8,22.2,[.4,0,-1.45],{h:.15}).pose(22.3,'reach').feel(22.5,'shock');S.sfx(22.4,'pop',.6).sfx(22.45,'alert',.5);S.each(t=>{const k=1-clamp((t-22.4)/.4);pane.material.opacity=.13*k;gl.forEach(g=>g.material.opacity=.28*k)});
C.pose(23.2,'idle').hop(23.3,23.6,[-.75,0,.2],{h:.2}).look(23.6,R);R.pose(23.2,'idle').hop(23.9,24.7,[.55,0,.25],{h:.55}).turn(24.75,-.35).look(24.8,C).feel(24.6,'happy');S.sfx(24.7,'thud',.3);C.turn(24.0,.5).feel(24.9,'neutral').feel(25.8,'joy');
R.feel(25.9,'joy').pose(26.2,'cheer');C.pose(26.2,'cheer');S.sfx(26.3,'ding',.6).fx(26.4,'sparkle',[0,1.4,.6]).sfx(26.4,'heart',.4);C.pose(27.4,'idle').turn(27.4,null).walk(27.5,28.7,[-3.6,0,.5]);R.pose(27.4,'idle').turn(27.4,null).walk(27.5,29.3,[-3.4,0,.9]);
// 28.6 donut looks in: nobody
D.feel(28.4,'happy').walk(28.6,29.9,[.45,0,.4]).turn(30.0,2.55).look(30.0,[0,.9,-3]).pose(30.3,'wave').pose(31.4,'idle').turn(31.7,.25).look(31.8,'cam').feel(31.8,'neutral').feel(32.4,'shock').pose(32.9,'panic').feel(33.4,'scared');S.sfx(30.4,'whoosh',.25).sfx(31.8,'tick',.35).sfx(32.4,'alert',.7).sfx(33.0,'squeak',.6);
const m=(t,d,x=0,y=1.45,e=0)=>S.cam(t,'mid',[x,y,-.6],e,{d,h:.45});m(0,8.8,0,1.5);m(2.4,7.6,-.1,1.35,.6);m(4.6,6.4,-.35,1.15,.4);m(5.9,7.8,-.1,1.4,.4);m(9.0,8.4,-.3,1.45,.3);m(11.2,7.4,-.1,1.35,.2);m(13.6,7.8,-.1,1.45,.4);m(16.8,7.4,.15,1.45,.5);m(20.9,6.8,0,1.3,.5);m(23.6,8.4,0,1.45,.5);m(28.5,8.4,.1,1.45,.4);m(31.6,6.8,.3,1.25,.4);
S.cap(.05,1.9,'Hello, *handsome!*',{size:108}).cap(2.6,3.45,'*Hi!*',{size:160}).cap(3.5,4.4,'...*hi!*',{size:130}).cap(4.8,5.8,'That was *late*',{size:115}).cap(6.2,7.2,'*Jump!*',{size:155}).cap(7.7,8.8,'...*jump!*',{size:130}).cap(9.2,11.0,'Is it still *there?*',{size:108}).cap(11.55,12.9,'*AHA!*',{size:180}).cap(13.7,15.4,'Copy *this!*',{size:130}).cap(17.6,19.1,'Oh, it’s *good*',{size:115}).cap(19.3,20.7,'*SHOW-OFF!*',{size:140}).cap(22.45,24.4,'There’s no *glass!*',{size:105}).cap(24.9,26.1,'It’s a *twin!*',{size:125}).cap(30.1,31.4,'*Hi!*',{size:160}).cap(32.4,35,'Where am *I?!*',{size:125});S.caps.forEach(k=>k.y=260);
S.song('playful',0,2.4).song('sneaky',4.6,11.1).song('show',13.7,20.6).song('sneaky',21.0,22.3).song('triumph',24.8,27.4).song('playful',28.6,31.6);
S.play();
