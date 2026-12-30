// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'park',time:'day',exposure:.95,meta:{title:'3 Slides. 1 Is a TRAP. 🛝🍩 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:11.6,thumbText:'*1 TRAP*',description:'',tags:[]}});
const Sc=S.scene,X=[-1.4,0,1.4],C=['#ff5a6e','#ffc928','#3f9dff'];
const TOP=[3.3,-3.4],BOT=[.42,.2]; // [y,z]
const ang=Math.atan2(TOP[0]-BOT[0],BOT[1]-TOP[1]),len=Math.hypot(TOP[0]-BOT[0],BOT[1]-TOP[1]);
X.forEach((x,i)=>{const m=mat(C[i],{roughness:.3});const g=new THREE.Group();g.position.set(x,(TOP[0]+BOT[0])/2-.1,(TOP[1]+BOT[1])/2);g.rotation.x=ang;Sc.add(g);box(1.1,.1,len,.04,m,[0,0,0],g);for(const k of[-1,1])box(.12,.34,len,.05,m,[k*.55,.15,0],g);
 // tunnel mouth at the bottom
 const t=new THREE.Group();t.position.set(x,0,.55);Sc.add(t);const a=mesh(new THREE.TorusGeometry(.62,.13,18,48),m,[0,.72,.35],t);const tube=cyl(.68,.68,.75,mat(C[i],{roughness:.35,side:THREE.DoubleSide}),[0,.72,0],t,true);tube.rotation.x=Math.PI/2;const dark=mesh(new THREE.CircleGeometry(.6,40),new THREE.MeshBasicMaterial({color:'#1a1536'}),[0,.72,.3],t);dark.castShadow=false;label('?',.6,.8,{color:'#ffffff',par:t,pos:[0,.74,.33]});
 // pipe mouth at the top
 const p=mesh(new THREE.TorusGeometry(.6,.12,18,48),m,[x,TOP[0]+.62,TOP[1]-.1],Sc);const d=mesh(new THREE.CircleGeometry(.56,40),new THREE.MeshBasicMaterial({color:'#1a1536'}),[x,TOP[0]+.62,TOP[1]-.12],Sc);d.castShadow=false;box(.2,TOP[0],.2,.05,mat('#d9dde8'),[x-.5,TOP[0]/2,TOP[1]],Sc);box(.2,TOP[0],.2,.05,mat('#d9dde8'),[x+.5,TOP[0]/2,TOP[1]],Sc)});
// landings: a pillow and a tub of milk
const pil=new THREE.Group();pil.position.set(X[0],0,2.0);Sc.add(pil);const ps=sph(.72,mat('#fff',{roughness:.9}),[0,.22,0],pil);ps.scale.set(1.05,.36,.75);
cyl(.72,.6,.42,mat('#8b6bd9',{roughness:.4}),[X[2],.21,2.0],Sc);cyl(.64,.64,.03,mat('#fdfdff',{roughness:.15}),[X[2],.4,2.0],Sc);
const top=i=>[X[i],TOP[0]+.02,TOP[1]+.25],bot=i=>[X[i],BOT[0]+.05,BOT[1]];
const K=S.add('cookie',{at:top(0)}),G=S.add('gummy',{at:top(2)}),D=S.add('donut',{at:top(1)});
const ride=(A,i,t0,t1)=>{A.slide(t0,t1,bot(i),{e:'in'}).hide(t1);S.sfx(t0,'whoosh',.45).sfx(t1,'thud',.4)};
const lean=[];S.each(t=>{for(const[A,a,b]of lean)if(t>a&&t<b)A.rig.g.rotation.x-=.35});
// 1: Cookie, red
K.feel(0,'joy').pose(0,'cheer');G.feel(0,'happy').look(0,K);D.feel(0,'happy').look(0,K);ride(K,0,.1,1.5);lean.push([K,.1,1.5]);
for(let i=0;i<3;i++)S.sfx(1.7+i*.28,'roll',.35,0,.25);
K.place(2.6,[X[0],.6,1.0]).show(2.62,false).hop(2.65,3.2,[X[0],.42,2.0],{h:.9,land:'puff'}).fx;S.fx(3.2,'dust',[X[0],.5,2.0]);K.squash(3.2,.35).feel(2.65,'shock').feel(3.4,'love').pose(3.5,'cheer').look(3.5,'cam');
// 2: Gummy, blue
G.look(4.4,'cam').feel(4.6,'joy').pose(4.6,'cheer');K.pose(4.6,'idle').look(4.8,G).feel(4.7,'happy');D.look(4.6,G);ride(G,2,5.1,6.4);lean.push([G,5.1,6.4]);for(let i=0;i<3;i++)S.sfx(6.6+i*.28,'bubble',.5);
G.place(7.5,[X[2],.6,1.0]).show(7.52,false).hop(7.55,8.1,[X[2],.25,2.0],{h:.9,land:'splash'}).feel(7.55,'shock').feel(8.6,'strain').look(8.6,'cam').feel(9.5,'joy');S.fx(8.1,'splash',[X[2],.5,2.0]);
// 3: Donut works out what is left
K.look(9.6,D);G.look(9.7,D);D.look(9.7,K).feel(9.8,'neutral').look(10.5,'cam').feel(10.7,'scared').pose(10.8,'tremble');S.sfx(9.8,'tick',.4).sfx(10.2,'tick',.4).sfx(10.6,'alert',.5);K.feel(10.8,'scared');G.feel(10.8,'scared');
D.pose(12.4,'panic').feel(12.4,'shock');S.sfx(12.3,'squeak',.7);ride(D,1,12.5,13.7);lean.push([D,12.5,13.7]);
// nothing comes out
K.walk(14.3,15.2,[-.75,0,2.2]).look(14.2,[0,.7,.9]).pose(15.2,'sneak');G.hop(14.3,14.9,[.8,0,2.2],{h:.5}).look(14.2,[0,.7,.9]);S.sfx(15.6,'tick',.35).sfx(16.0,'tick',.35).sfx(16.4,'tick',.35);
// back out of the top, again and again
const laps=[[17.1,18.1],[18.7,19.6],[20.1,20.9],[21.3,22.0],[22.3,22.95],[23.2,23.8],[24.0,24.55],[24.75,25.3],[25.5,26.05],[26.25,26.8],[27.0,27.55]];
laps.forEach(([a,b],i)=>{D.place(a-.12,top(1)).show(a-.1,false);D.slide(a,b,bot(1),{e:'in'}).hide(b);S.sfx(a-.1,'pop',.5).sfx(a,'whoosh',.3);lean.push([D,a,b])});
D.pose(17.0,'panic').feel(17.0,'shock').feel(18.6,'strain').feel(20.0,'neutral').feel(21.2,'joy').pose(21.2,'cheer');
K.pose(17.1,'panic').look(17.1,D).feel(17.1,'shock').pose(18.7,'idle').feel(20,'neutral');G.look(17.1,D).feel(17.1,'shock').feel(20,'neutral');
K.look(24.3,G).feel(24.4,'smug');G.look(24.3,K).feel(24.4,'smug');K.look(25.2,'cam').feel(25.4,'joy');G.look(25.2,'cam').feel(25.4,'joy');
K.run(25.7,26.6,[-3.6,0,1.6]);G.run(25.7,26.6,[3.6,0,1.6]);
// everybody on the trap
const trio=[[D,28.0],[K,28.42],[G,28.84]];K.hide(26.7);G.hide(26.7);
trio.forEach(([A,s])=>{for(let i=0;i<5;i++){const a=s+i*1.26,b=a+.98;if(a>33.9)break;A.place(a-.05,top(1)).show(a-.04,false).slide(a,b,bot(1),{e:'lin'}).hide(b);lean.push([A,a,b]);S.sfx(a,'pop',.35)}A.feel(s-.1,'joy').pose(s-.1,'cheer').look(s-.1,'cam')});S.sfx(28.0,'tada',.7);
const m=(t,d,x,y,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:2.2});m(0,10.6,0,2.0);m(9.6,8.2,0,2.7,.7);m(12.6,9.6,0,2.1,.6);m(14.2,7.2,0,1.3,.7);m(16.95,10.6,0,2.1);m(24.1,7.4,0,1.2,.4);m(25.8,10.6,0,2.1,.5);m(28.0,9.0,0,2.1,.7);
S.cap(.05,2.4,'3 slides. *1 trap.*',{size:122}).cap(3.2,4.6,'*Soft!*',{size:160}).cap(8.1,9.4,'*Milk!*',{size:160}).cap(9.9,12.2,'So the trap is...',{size:112}).cap(12.5,13.8,'*NOOO!*',{size:170}).cap(14.6,16.8,'...*Donut?*',{size:140}).cap(17.1,18.5,'*WAIT.*',{size:165}).cap(20.0,21.9,'It *never ends?!*',{size:120}).cap(24.3,26.9,'...are you thinking\nwhat *I’m* thinking?',{size:92}).cap(28.1,31,'*BEST. TRAP. EVER.*',{size:115}).cap(31.2,34,'Lap *4,812*',{size:130});S.caps.forEach(k=>k.y=290);
S.song('playful',0,9.4).song('sneaky',9.9,12.2).song('spooky',14.0,16.5).song('chase',18.6,24.0).song('triumph',28.0,34);
S.play();
