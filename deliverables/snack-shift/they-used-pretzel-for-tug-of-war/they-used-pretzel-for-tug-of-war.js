// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:35,set:'park',time:'day',exposure:.8,captions:[],meta:{title:'They Used Pretzel for Tug of War 🥨 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:26.2,thumbText:'*VERY STUCK*',description:'',tags:[]}});
const Sc=S.scene,V=(...a)=>new THREE.Vector3(...a);
// ---- pretzel: one strand of dough that can be pulled out straight
const KN=[[-.36,-.36,.13],[-.1,-.02,.13],[.12,.2,.07],[.38,.44,0],[.64,.28,0],[.6,-.12,0],[.32,-.48,0],[0,-.56,0],[-.32,-.48,0],[-.6,-.12,0],[-.64,.28,0],[-.38,.44,0],[-.12,.2,-.05],[.1,-.02,-.03],[.36,-.36,.13]].map(a=>V(...a));
const HALF=1.75,LN=KN.map((_,i)=>V(-HALF+i*2*HALF/14,0,0));let strand,caps2,salt,fg;const dough=mat('#b8662a',{roughness:.42});
function pretzel(){const g=new THREE.Group();strand=mesh(new THREE.BufferGeometry(),dough,null,g);caps2=[0,1].map(()=>sph(1,dough,null,g));salt=[...Array(26)].map((_,i)=>{const q=box(.05,.05,.05,.01,mat('#fff',{roughness:.4}),null,g);q.rotation.set(i,i*2,i*3);return q});fg=new THREE.Group();g.add(fg);return{g,f:face(fg,{y:0,z:0,s:.95}),hh:.68}}
AR.pretzel=[.66,-.1,'#b8662a'];CAST.pretzel=snack(pretzel);
const bend=(k,wig=0)=>{const pts=KN.map((p,i)=>{const q=p.clone().lerp(LN[i],k);const s=(i-7)/7;q.y+=k*(-.12*(1-s*s)+wig*Math.sin(s*3.1));return q});const c=new THREE.CatmullRomCurve3(pts),r=lerp(.13,.085,k);strand.geometry.dispose();strand.geometry=new THREE.TubeGeometry(c,120,r,12);caps2.forEach((s,i)=>{s.position.copy(pts[i?14:0]);s.scale.setScalar(r*1.03)});salt.forEach((q,i)=>{const p=c.getPoint((i+.5)/26);q.position.set(p.x+Math.sin(i*5)*r*.35,p.y+Math.cos(i*7)*r*.3,p.z+r*.92)});fg.position.set(0,lerp(.12,.13,k),lerp(.29,.15,k))};
const U=V(.86,0,-.51),YAW=Math.atan2(.51,.86); // the rope runs back into the picture so both teams fit
const at=(d,z=0)=>[U.x*d+U.z*-z,0,U.z*d+U.x*z];
const P=S.add('pretzel',{at:[7,0,0],scale:1.05}),A=S.add('chips',{at:at(-1.0),scale:.95}),B=S.add('gummy',{at:at(-1.95,.1),scale:.95}),D=S.add('donut',{at:at(1.0),scale:1.0}),C=S.add('candy',{at:at(1.95),scale:1.05});const team=[A,B,D,C];
const line=box(.09,.02,1.5,.005,mat('#fff',{roughness:.9}),[0,.02,0],Sc);line.rotation.y=YAW;S.each(t=>line.visible=t<21.9);
// 0 no rope
team.forEach((a,i)=>{const s=i<2?1:-1;a.turn(0,s*.55,.01).feel(0,'focus').look(0,i<2?D:A).pose(0,'hold')});S.sfx(.1,'drum',.4,0,1.4);
team.forEach((a,i)=>a.feel(1.7+i*.05,'neutral').look(1.7+i*.05,[0,.4,0]).pose(1.9,'idle').look(2.4+i*.08,'cam'));A.pose(2.3,'shrug');D.pose(2.5,'shrug').feel(2.4,'shock');S.sfx(1.75,'sadtrombone',.35);
// 4 look who is asleep over there
A.pose(3.9,'idle').look(3.9,[7,.6,0]).feel(4.0,'neutral').emote(4.0,'!');[B,D,C].forEach((a,i)=>a.look(4.1+i*.08,[7,.6,0]).pose(4.0,'idle').emote(4.2+i*.08,'!'));S.sfx(4.0,'alert',.6);P.feel(0,'asleep').look(0,null);for(const t of[4.9,6.1])S.sfx(t,'purr',.55,0,.8);
[A,B,D,C].forEach(a=>a.feel(6.4,'smug'));
// 6.8 perfect rope
P.place(6.8,[0,.18,0]).turn(6.8,YAW,.01);const pull=t=>kf(t,[[6.8,0],[8.9,0],[9.3,.22,'out'],[10.2,.2],[10.7,.42,'out'],[11.7,.4],[12.2,.62,'out'],[13.6,.6],[15.0,.85,'io'],[16.2,.92],[16.9,1,'out'],[21.55,1],[21.75,-.18,'in'],[21.95,.12],[22.15,-.05],[22.4,0]]);
const sway=t=>t>9.2&&t<18.2?Math.sin(t*2.7)*.16*clamp((t-9.2)/.6)*(1-clamp((t-17.4)/.8)):0;
const reach=k=>lerp(.62,HALF,Math.max(0,k))*1.05+.42;
S.each(t=>{const k=pull(t);const big=t>23.2?1.85/1.05:t>22?lerp(1,1.85/1.05,ease.out(clamp((t-22.1)/.5))):1;bend(k,t>17&&t<21.55?.03*Math.sin(t*40)*(t<19?1:.2):0);const g=P.rig.g;g.scale.multiplyScalar(big);if(t>=6.8&&t<21.98){g.position.x+=U.x*sway(t);g.position.z+=U.z*sway(t);
 team.forEach((a,i)=>{const s=i<2?-1:1,back=i%2;const d=s*(reach(k)+back*.78)+sway(t);const p=at(d,back?.05:0);const q=a.rig.g;q.position.x=p[0];q.position.z=p[2];if(t>9.2&&t<18.4)q.rotation.z+=s*-.2*(.7+.3*Math.sin(t*9+i))})}});
team.forEach((a,i)=>{const s=i<2?1:-1;a.place(6.8,at(-s*1.1)).turn(6.8,s*.55,.01).pose(6.8,'hold').feel(6.8,'joy').look(6.8,P).look(7.8,'cam').look(8.5,i<2?D:A).feel(8.6,'focus').feel(9.2,'strain')});
S.sfx(8.0,'tick',.7).sfx(8.45,'tick',.7).sfx(8.9,'ding',.8);for(const t of[9.2,10.6,12.1,14,15.4,16.8])S.sfx(t,'squeak',.5).sfx(t+.05,'thud',.4);S.fx(9.3,'dust',at(-1.2)).fx(10.7,'dust',at(1.3)).fx(12.2,'dust',at(-1.4)).fx(16.9,'dust',at(1.8));for(const t of[10.2,13.0])S.sfx(t,'purr',.5,0,.7);
// 18.4 it wakes up
P.feel(18.6,'sleepy').look(18.6,'cam').feel(19.4,'neutral').look(19.7,at(-2)).look(20.3,at(2)).feel(20.0,'angry').look(20.9,'cam');S.sfx(18.6,'pop',.4).sfx(19.4,'pop',.4).sfx(20.0,'wrong',.4);
team.forEach((a,i)=>{const s=i<2?1:-1;a.feel(18.9,'shock').look(18.9,P).feel(20.4,'scared').pose(20.6,'tremble')});
// 21.55 snap
S.sfx(21.55,'whoosh',1).sfx(21.7,'snap',1).sfx(21.75,'bigthud',1).sfx(21.95,'boing',.8).shake(21.75,.18,.6);for(let i=0;i<4;i++)S.fx(21.72+i*.1,i%2?'dust':'smoke',[(i-1.5)*.5,1.0,.7]);S.fx(22.0,'smoke',[0,1.6,.7]).fx(22.1,'stars',[0,2.4,.6]).fx(22.15,'smoke',[.4,1.1,.8]);
P.turn(22.0,0,.15).feel(22.0,'smug').look(22.0,'cam');P.place(22.05,[0,0,0]);
// everybody ends up in a hole
const K=1.85,H=.68*K;[[A,[-.4*K,H+.02*K-.42,-.12],.62],[D,[.4*K,H+.02*K-.46,-.12],.66],[C,[0,H-.33*K-.24,-.12],.62],[B,[0,H+.36*K,-.05],.8]].forEach(([a,p,s],i)=>{a.scale(22.0,s,.02).place(22.0,p).turn(22.0,0,.01).pose(22.0,'idle').feel(22.0,'asleep').feel(23.6+i*.1,'neutral').look(23.6+i*.1,'cam').feel(24.6,'shock').pose(25.2,'panic').feel(25.3,'strain').pose(27.2,'idle').feel(27.2,'sad')});for(const t of[25.2,25.7,26.2,26.7])S.sfx(t,'squeak',.55);S.each(t=>{if(t>25.2&&t<27.1)team.forEach((a,i)=>{a.rig.g.position.x+=Math.sin(t*40+i)*.02;a.rig.g.rotation.z+=Math.sin(t*23+i*2)*.1})});
// 27.6 the winner
S.sfx(28.0,'drum',.5,0,.9).sfx(28.9,'tada',.8).fx(28.9,'confetti',[0,4.2,.6]);P.pose(28.9,'cheer').feel(28.9,'joy').feel(31.0,'smug').pose(31.4,'idle').feel(32.2,'sleepy').feel(33.0,'asleep').look(32.4,null);[A,D,C,B].forEach(a=>a.look(29.2,P).look(30.6,'cam').feel(30.6,'sleepy').look(33.1,P).feel(33.2,'shock'));
const crown=new THREE.Group();Sc.add(crown);{const m=mat('#ffcf3f',{metalness:.5,roughness:.25});cyl(.2,.2,.12,m,[0,.06,0],crown,true);cyl(.19,.19,.03,m,[0,.02,0],crown);for(let i=0;i<5;i++){const a=i/5*6.28,c=mesh(new THREE.ConeGeometry(.07,.16,12),m,[Math.cos(a)*.17,.18,Math.sin(a)*.17],crown);sph(.035,mat('#ff4d6d'),[Math.cos(a)*.17,.28,Math.sin(a)*.17],crown)}}crown.scale.setScalar(1.5);S.each(t=>{crown.visible=t>28.7;const u=clamp((t-28.7)/.35);crown.position.set(-.38*K,lerp(5,H+.44*K+.18,ease.in(u)),0);crown.rotation.z=.18});S.sfx(29.05,'ding',.5);
for(const t of[33.2,34.2])S.sfx(t,'purr',.55,0,.7);
const w=(t,d=8,x=0,y=1.2,m=0)=>S.cam(t,'mid',[x,y,0],m,{d,h:1.0});w(0,9);S.cam(4.75,'close',[7,.7,0],.3,{d:4.8,h:.4});w(6.8,9);w(9.2,10,0,1.2,.2);w(12.0,11.4,0,1.25,.2);w(15,12.6,0,1.3,.2);S.cam(18.4,'close',[0,.75,.2],.25,{d:4.2,h:.35});w(20.35,12.6,0,1.3,.2);w(22.0,8,0,1.55,.4);S.cam(27.6,'mid',[0,1.75,0],.2,{d:8.4,h:.6});S.cam(32.0,'mid',[0,1.5,0],.4,{d:7,h:.6});
S.cap(.1,1.6,'*Tug of war!*',{size:125}).cap(1.9,3.8,'…with *no rope*',{size:115}).cap(4.95,6.6,'Oh. *Hello.*',{size:130}).cap(6.95,7.9,'*Perfect.*',{size:130}).cap(9.2,11.0,'*PULL!*',{size:165}).cap(12.1,14.4,'Still *asleep*',{size:120}).cap(15.3,18.2,'*HEAAAAVE!*',{size:135}).cap(19.4,21.2,'“*Excuse me?*”',{size:120}).cap(23.7,25.0,'Uh oh.',{size:140}).cap(25.3,27.2,'*Very* stuck',{size:125}).cap(28.95,31.4,'Winner: *Pretzel*',{size:112}).cap(32.8,35,'*zzz…*',{size:140});
S.song('playful',0,1.6).song('sneaky',4.0,8.0).song('chase',9.2,18.2).song('sneaky',23.4,27.4).song('triumph',28.9,32).song('calm',32,35);
S.play();
