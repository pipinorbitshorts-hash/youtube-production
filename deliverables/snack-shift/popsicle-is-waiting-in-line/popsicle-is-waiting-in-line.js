// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'plain',exposure:.84,look:{color:'#8fdcff',floor:'#f2c27e',light:'day'},captions:[],meta:{title:'Popsicle Is Waiting in Line 🥵🍭 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:15.8,thumbText:'*HURRY!*',description:'',tags:[]}});
const Sc=S.scene;
// ---- a very hot day and one cold box
const sun=new THREE.Group();sun.position.set(-1.35,4.35,-3);Sc.add(sun);const sm=new THREE.MeshBasicMaterial({color:'#ff9a1f',toneMapped:false}),sm2=new THREE.MeshBasicMaterial({color:'#ffd23f',toneMapped:false});const disc=mesh(new THREE.CircleGeometry(.72,48),sm2,[0,0,.02],sun);for(let i=0;i<12;i++){const a=i/12*6.283,r=mesh(new THREE.ConeGeometry(.15,.42,3),sm,[Math.cos(a)*1.05,Math.sin(a)*1.05,0],sun);r.rotation.z=a-Math.PI/2}S.each(t=>{sun.rotation.z=t*.25;sun.scale.setScalar(1+.05*Math.sin(t*3)+.18*clamp((t-13.4)/4)*(t<21?1:0))});
const FX=1.2,FZ=-1.35,wm=mat('#f4fbff',{roughness:.35}),dk=mat('#2d6ea8',{roughness:.8});for(const k of[-1,1])box(.1,2.6,1.1,.03,wm,[FX+k*.72,1.3,FZ],Sc);box(1.54,.12,1.1,.03,wm,[FX,2.6,FZ],Sc);box(1.5,.12,1.1,.03,wm,[FX,.06,FZ],Sc);box(1.4,2.5,.06,.01,dk,[FX,1.3,FZ-.5],Sc);box(1.35,.05,.6,.01,wm,[FX,1.85,FZ-.2],Sc);
const sg=box(1.6,.5,.12,.06,mat('#38a7ee'),[FX,2.95,FZ+.3],Sc);label('FREEZER',1.4,.34,{color:'#fff',par:Sc,pos:[FX,2.95,FZ+.37]});
const door=new THREE.Group();door.position.set(FX+.74,0,FZ+.56);Sc.add(door);box(1.5,2.5,.12,.05,mat('#cfeaff',{roughness:.3}),[-.75,1.32,.02],door);box(.07,.7,.1,.03,mat('#8fa6bd',{metalness:.5,roughness:.3}),[-1.33,1.3,.12],door);
const note=new THREE.Group();door.add(note);box(.95,.62,.03,.01,mat('#fffdf4'),[-.7,1.72,.1],note);label('BACK IN\n5 MINUTES',.85,.46,{color:'#e8445a',par:note,pos:[-.7,1.72,.12]});
const DK=[[0,0],[2.2,0],[2.5,1],[3.9,1],[4.2,0]];let dp=[[2.3,4.3],[5.9,6.8],[7.3,8.1],[8.6,9.3],[9.9,10.9],[21.0,26.2],[28.4,31.4]];S.each(t=>{let v=0;for(const[a,b]of dp)v=Math.max(v,ease.io(clamp((t-a)/.3))*(1-ease.io(clamp((t-b)/.25))));door.rotation.y=v*1.95;note.visible=t>12.1&&t<21});for(const[a,b]of dp)S.sfx(a,'whoosh',.3).sfx(b+.2,'thud',.45);
// ---- popsicle: ice that shrinks down its stick
const mk=(col,hi)=>{const g=new THREE.Group();box(.2,.8,.1,.05,mat('#e2b777',{roughness:.8}),[0,-.26,0],g);const ice=new THREE.Group();ice.position.y=-.32;g.add(ice);const m=mat(col,{roughness:.16});const b=box(.82,1.06,.4,.19,m,[0,.53,0],ice);for(const k of[-1,1])box(.07,.62,.04,.02,mat(hi,{roughness:.2}),[k*.31,.55,.19],ice);const f=face(g,{y:.3,z:.22,s:1.0});return{g,ice,f,hh:.66}};
function popsicle(){return mk('#ff5b93','#ff9dc0')}function mini(){return mk('#ff5b93','#ff9dc0')}AR.popsicle=[.42,.05,'#ff5b93'];AR.mini=[.42,.05,'#ff5b93'];CAST.popsicle=snack(popsicle);CAST.mini=snack(mini);
const O=S.add('soda',{at:[.55,0,.15]}),G=S.add('gummy',{at:[-.35,0,.3],scale:.95}),P=S.add('popsicle',{at:[-1.25,0,.5]});
const melt=t=>kf(t,[[0,1],[5,.93],[10,.78],[13.4,.7],[18.2,.2],[19.4,.02],[60,.02]]);
S.each(t=>{const k=melt(t),s=P.rig.s;s.ice.scale.set(1+(1-k)*.08,Math.max(.01,k),1+(1-k)*.1);s.ice.visible=k>.04;s.f.g.position.y=lerp(-.16,.3,clamp(k/.8));const fs=lerp(.62,1,clamp(k/.35));s.f.g.scale.setScalar(fs);s.f.g.position.z=lerp(.09,.22,clamp(k/.15));for(const a of[P.rig.aL,P.rig.aR])a.position.y=lerp(-.2,.05,clamp(k/.8));const sx=lerp(.13,.42,clamp(k/.15));P.rig.aL.position.x=-sx;P.rig.aR.position.x=sx});
const gm=mat('#ff5b93',{roughness:.12});const pud=new THREE.Group();Sc.add(pud);for(const[x,z,r]of[[0,0,.6],[.45,.12,.4],[-.45,.1,.42],[.12,.25,.42],[-.2,-.2,.35]]){const q=sph(r,gm,[x,.005,z],pud);q.scale.y=.07}
S.each(t=>{const p=P.rig.g.position;const g=clamp((1-melt(t))*1.05)*(1-ease.io(clamp((t-23.6)/1.2)));pud.visible=g>.02;pud.position.set(lerp(p.x,-.05,t>13?1:1)*0+(t<11?p.x:.35),0,(t<11?p.z:.55)+.12);pud.scale.set(.2+g*1.05,.4+g*.6,.2+g*.85)});
// drips
const dr=[];for(let i=0;i<30;i++){const a=1.2+i*.85-(i>14?(i-14)*.45:0);if(a<19)dr.push(a)}dr.forEach((a,i)=>{const d=sph(.055,gm,null,Sc);S.each(t=>{const u=(t-a)/.35;d.visible=u>0&&u<1;const p=P.rig.g.position;d.position.set(p.x+Math.sin(i*2.3)*.34,p.y+.42*(1-u*u),p.z+.22)});S.sfx(a+.33,'bubble',.28)});
// 0 the line
P.feel(0,'strain').look(0,'cam').pose(.2,'panic').pose(1.7,'idle').feel(1.8,'neutral').look(1.9,[1.2,1,-1]);O.look(0,[1.2,1,-1]).feel(0,'happy');G.look(0,[1.2,1,-1]).feel(0,'happy');S.sfx(.05,'fizz',.35,0,.8).sfx(.4,'squeak',.4);
O.hop(2.7,3.3,[1.15,.12,-.55],{h:.5}).slide(3.4,3.9,[1.2,.12,-1.35]).feel(3.3,'joy');S.each(t=>{const inn=(t>4.4&&t<21.1);O.rig.g.visible=!inn});S.sfx(4.6,'sparkle',.3);
G.walk(4.6,5.1,[.45,0,.25]).feel(5.2,'neutral');P.hop(4.7,5.2,[-.6,0,.5],{h:.15}).feel(5.2,'happy');
// 6 gummy: in, out, in, out
G.hop(6.2,6.7,[1.1,.12,-.6],{h:.4}).feel(6.7,'scared').hop(7.35,7.85,[.45,0,.25],{h:.4}).feel(7.9,'neutral').hop(8.65,9.1,[1.1,.12,-.6],{h:.4}).feel(9.1,'scared');G.hop(9.95,10.3,[1.15,.12,-.6],{h:.1,sfx:false}).slide(10.35,10.75,[1.2,.12,-1.35]).feel(10.3,'joy');S.each(t=>{if(t>10.95&&t<21.1)G.rig.g.visible=false});S.sfx(7.1,'squeak',.5).sfx(7.95,'ding',.25);
P.look(6.3,G).feel(6.4,'joy').feel(7.5,'shock').feel(8.0,'sad').feel(8.8,'happy').feel(9.35,'angry').feel(10.4,'joy').pose(10.4,'cheer').pose(11,'idle');
P.hop(11.15,11.5,[-.1,0,.55],{h:.15}).hop(11.55,11.9,[.35,0,.55],{h:.15}).look(11.2,[1.2,1.3,-1]).look(12.1,[1.2,1.7,-1]).feel(12.15,'shock');S.sfx(12.1,'thud',.6).sfx(12.3,'wrong',.5);
// 13.4 five minutes is a long time
P.look(13.4,'cam').feel(13.4,'sad').pose(14.4,'panic').feel(14.4,'scared').feel(15.6,'strain').pose(16.6,'idle').feel(16.6,'sleepy').feel(18.3,'scared').feel(19.4,'shock').feel(20.2,'sad');S.sfx(14.4,'squeak',.5).sfx(15.2,'squeak',.45).sfx(16,'squeak',.4).sfx(18.6,'slurp',.5).sfx(19.4,'pop',.6).sfx(20.1,'sadtrombone',.45);
// 21 next!
S.sfx(21.0,'ding',.6);O.slide(21.15,21.5,[1.55,.12,-.6]).hop(21.55,22.0,[1.45,0,.1],{h:.3}).feel(21.2,'happy').look(22,P).feel(22.1,'shock');G.slide(21.15,21.5,[.95,.12,-.6]).hop(21.5,22.0,[-.75,0,.2],{h:.5}).feel(21.2,'happy').look(22,P).feel(22.15,'shock').feel(23.1,'focus').pose(23.1,'point').pose(24.9,'idle');P.look(21.6,G).feel(22.4,'sad');
// 23.3 the ice tray
const TR=new THREE.Group();Sc.add(TR);const tm=mat('#38a7ee',{roughness:.4});box(1.5,.08,.5,.02,tm,[0,.04,0],TR);for(let i=0;i<=5;i++)box(.05,.3,.5,.01,tm,[-.725+i*.29,.17,0],TR);for(const z of[-.24,.24])box(1.5,.3,.04,.01,tm,[0,.17,z],TR);const fl=[];for(let i=0;i<5;i++)fl.push(box(.24,.22,.42,.02,gm,[-.58+i*.29,.15,0],TR));
S.each(t=>{TR.visible=t>23.2&&t<26.45;const k=ease.out(clamp((t-23.2)/.35)),h=clamp((t-25.2)/.6);TR.position.set(lerp(.3,1.2,ease.io(h)),(1-k)*1.6+Math.sin(h*3.14)*.6+h*.14,lerp(1.15,-1.2,ease.io(h)));fl.forEach((f,i)=>{const v=clamp((t-23.8-i*.2)/.3);f.scale.y=Math.max(.02,v);f.position.y=.08+.1*v;f.visible=v>0})});S.sfx(23.55,'thud',.45);for(let i=0;i<5;i++)S.sfx(23.8+i*.2,'bubble',.5);
for(let i=0;i<5;i++){const d=sph(.09,gm,null,Sc);S.each(t=>{const u=(t-23.65-i*.2)/.35;d.visible=u>0&&u<1;d.position.set(lerp(.2,.3-.58+i*.29,u),.1+Math.sin(u*3.14)*.75+.15*u,lerp(.65,1.15,u))})}
S.sfx(25.2,'whoosh',.5);P.feel(24.0,'neutral').look(23.6,[.3,.2,1.15]).hop(25.3,25.9,[1.2,.3,-1.1],{h:.8,sfx:false});S.each(t=>{if(t>26.45)P.rig.g.visible=false});G.look(25.3,[1.2,1,-1]).feel(25.3,'neutral');O.look(25.3,[1.2,1,-1]).feel(25.3,'neutral');
[26.8,27.2,27.6].forEach(t=>S.sfx(t,'tick',.45));S.sfx(28.1,'ding',.7);S.each(t=>{if(t>26.6&&t<28.2)door.position.x=FX+.74+Math.sin(t*50)*.012});
// 28.4 five of them
const M=[];for(let i=0;i<5;i++){const a=S.add('mini',{at:[1.2,.12,-1.3],scale:.56,hidden:true}),x=-1.28+i*.6,t=28.6+i*.24;M.push(a);a.show(t,false).hop(t,t+.5,[x,0,1.15],{h:.9,sfx:false}).feel(t,'joy').look(t+.5,'cam');S.sfx(t,'pop',.5).sfx(t+.5,'boing',.3);a.pose(30.2,'cheer').pose(31.7,'idle').feel(31.9+i*.05,'neutral').feel(32.6+i*.08,'strain').look(31.9,sun.position.toArray()).look(32.7,'cam').pose(32.9+i*.05,'panic');S.each(tt=>{const k=1-.16*clamp((tt-32.2)/2.5);a.rig.s.ice.scale.y=k})}
S.sfx(30.1,'tada',.7).fx(30.1,'confetti',[0,4.2,.8]);G.feel(28.8,'shock').feel(30.2,'joy').look(28.8,M[1]);O.feel(28.8,'shock').feel(30.2,'joy').look(28.8,M[3]);G.feel(32.7,'shock');O.feel(32.7,'shock');S.sfx(32.4,'fizz',.4,0,.8);for(let i=0;i<5;i++)S.sfx(32.7+i*.35,'bubble',.45);
for(let i=0;i<5;i++)for(let j=0;j<2;j++){const a=32.6+i*.17+j*.95,d=sph(.04,gm,null,Sc);S.each(t=>{const u=(t-a)/.3;d.visible=u>0&&u<1;d.position.set(-1.28+i*.6+.12,.26*(1-u*u),1.3)})}
const m=(t,d,x=0,y=1.6,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.6});m(0,9,0,1.75);m(5.6,8.4,.15,1.65,.6);m(11.0,8.4,.4,1.65,.5);m(13.4,8.8,0,1.75,.5);m(16.2,6.6,.3,1.05,1.6);m(19.3,5.4,.35,.75,.6);m(21.0,8.6,.25,1.6,.3);m(23.2,7.4,.25,1.2,.5);m(25.2,8.6,.25,1.6,.4);m(30.0,8.8,0,1.65,.5);m(32.4,7.6,-.05,1.2,.6);
S.cap(.05,1.9,'So... *hot...*',{size:130}).cap(2.4,4.2,'*Next!*',{size:155}).cap(5.95,7.0,'*Next!*',{size:155}).cap(7.2,8.4,'Too *cold!*',{size:125}).cap(8.7,9.9,'*Hurry up!*',{size:125}).cap(10.4,11.4,'*My turn!*',{size:135}).cap(12.2,13.4,'*WHAT?!*',{size:170}).cap(14.4,16.4,'*Drip... drip...*',{size:120}).cap(19.5,20.9,'Too *late.*',{size:140}).cap(21.05,22.1,'*Next!*',{size:155}).cap(23.3,25.0,'*Scoop them up!*',{size:110}).cap(26.7,28.0,'Please *work...*',{size:115}).cap(28.4,29.9,'*DING!*',{size:170}).cap(30.0,31.8,'Now there are *five!*',{size:102}).cap(32.7,35,'So... *hot...*',{size:130});S.caps.forEach(k=>k.y=270);
S.song('island',0,11.8).song('sad',13.6,19.2).song('sneaky',23.2,26.4).song('triumph',30.0,32.0).song('island',32.6,35);
S.play();
