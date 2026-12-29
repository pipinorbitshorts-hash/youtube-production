// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:35,set:'kitchen',exposure:.82,captions:[],meta:{title:'Pancake Is Stuck to the Ceiling 🥞 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:5.7,thumbText:'*…HI.*',description:'',tags:[]}});
const Sc=S.scene,CY=7.3; // ceiling height
{const c=box(30,.3,20,.05,mat('#fff3df',{roughness:.95,emissive:'#fff3df',emissiveIntensity:.35}),[0,CY+.15,0],Sc);c.castShadow=false;c.receiveShadow=false;for(let i=-3;i<4;i++){const b=box(.12,.08,20,.03,mat('#ecd2ac',{emissive:'#ecd2ac',emissiveIntensity:.3}),[i*1.9+.95,CY-.02,0],Sc);b.castShadow=false}}
function pancake(){const g=new THREE.Group(),e=mat('#f4d08a',{roughness:.7}),m=mat('#d08a3c',{roughness:.65}),l=mat('#dd9c4d',{roughness:.65});const b=mesh(new THREE.TorusGeometry(.5,.13,20,56),e,null,g);const f1=cyl(.55,.55,.22,m,[0,0,0],g);f1.rotation.x=Math.PI/2;for(const[x,y,r]of[[-.3,-.25,.12],[.28,-.3,.09],[.36,.2,.07],[-.4,.12,.06],[0,.42,.08]]){const s=cyl(r,r,.02,l,[x,y,.115],g);s.rotation.x=Math.PI/2}return{g,f:face(g,{y:.04,z:.12,s:1.05}),hh:.63}}
AR.pancake=[.58,-.05,'#e3b064'];CAST.pancake=snack(pancake);
PROPS.pan=()=>{const g=new THREE.Group(),d=mat('#3a3f52',{roughness:.4,metalness:.4}),p=new THREE.Group();g.add(p);cyl(.78,.66,.2,d,[0,.1,0],p);cyl(.7,.7,.03,mat('#262a3a',{roughness:.25}),[0,.2,0],p);const h=box(1.0,.12,.2,.05,mat('#ff6b4a',{roughness:.4}),[-1.2,.16,0],p);return{g,h:.2}};
PROPS.plate=()=>{const g=new THREE.Group();cyl(1.15,.75,.12,mat('#fff',{roughness:.2}),[0,.06,0],g);cyl(.8,.8,.02,mat('#8fc7ff',{roughness:.2}),[0,.125,0],g);return{g,h:.13}};
PROPS.syrup=()=>{const g=new THREE.Group(),a=mat('#8a4312',{roughness:.12});cyl(.34,.38,.85,a,[0,.43,0],g);sph(.34,a,[0,.86,0],g);cyl(.12,.14,.25,a,[0,1.2,0],g);cyl(.16,.16,.14,mat('#ff3d4f'),[0,1.38,0],g);box(.5,.36,.04,.02,mat('#fff4dc'),[0,.46,.37],g);sph(.09,mat('#ff3d4f'),[0,.46,.4],g);return{g,h:1.45}};
const PX=.45,pan=S.add('pan',{at:[PX,.35,.1]}),P=S.add('pancake',{at:[PX,.58,.1],scale:1.02}),T=S.add('toast',{at:[-1.0,0,.1],scale:1.1}),D=S.add('donut',{at:[9,0,0],scale:1.0}),C=S.add('candy',{at:[9,0,0],scale:1.05}),G=S.add('gummy',{at:[9,0,0],scale:1.05}),pl=S.add('plate',{at:[.45,0,.2],hidden:true}),sy=S.add('syrup',{at:[9,0,0],hidden:true});
const flips=[[.35,1.15,.9],[1.65,2.7,2.1]];
S.each(t=>{const g=pan.rig.g;if(t<3.75){let k=0;for(const a of[.35,1.65,3.45]){const u=t-a;if(u>-.22&&u<.28)k+=u<0?-.16*Math.sin((u+.22)/.22*1.57):.34*Math.sin(u/.28*3.14)}g.position.y=.35+k;g.rotation.z=k*.35;if(t<3.42&&!flips.some(([a,b])=>t>=a&&t<b))P.rig.g.position.y+=k}});
const stuckAt=(a,x,z,r=0)=>a.place; // (names the idea: a stuck snack is flat against the ceiling, facing down)
// 0 flips
P.feel(0,'joy').look(0,'cam').pose(0,'cheer');T.feel(0,'happy').look(0,P).turn(0,.5,.01).pose(0,'hold');
flips.forEach(([a,b,h])=>{P.hop(a,b,[PX,.58,.1],{h,land:'pop'}).spin(a+.05,b-.05,1,'x');S.sfx(a,'boing',.6)});T.look(1.2,'cam').feel(1.2,'smug').look(1.6,P);P.pose(2.9,'point').feel(2.8,'focus').look(2.8,T);T.feel(2.9,'focus');
P.fall(3.45,3.8,[PX,5.6,.1],{sfx:false});P.spin(3.45,3.8,.25,'x');S.sfx(3.45,'whoosh',1).sfx(3.45,'boing',.7);T.look(3.5,[PX,7,.1]).feel(3.6,'shock');pan.toss(3.75,4.6,[2.15,CY-.24,-.6],{h:.1,spin:1,land:null,sfx:false});
// on the ceiling: centre sits just under it. feet are at y, so allow for the body being turned
const CE=CY-.17;const hold=(a,t0,t1,x,z,hh,r=0)=>S.each(t=>{if(t<t0||t>=t1)return;const g=a.rig.g;const pk=clamp((t-20.4)/2.6),wob=Math.exp(-(t-t0)*3.2)*Math.sin((t-t0)*26)*.12;g.rotation.set(Math.PI/2-.34*pk-.05*Math.sin(t*7+x)*pk,0,r,'YXZ');g.position.set(x,CE-(1-Math.cos(.34*pk))*hh-pk*.12,z-hh);g.scale.set(g.scale.x*(1+wob),g.scale.y*(1+wob),g.scale.z)});
hold(P,3.8,23.3,-.15,.15,.63);hold(D,8.75,23.35,-1.12,.75,.6,.35);hold(C,11.15,23.4,.92,.95,.42,-.3);hold(G,13.35,23.45,.3,2.15,.62,.2);
P.place(3.81,[-.15,5,0]).feel(3.81,'asleep').pose(3.81,'stretch').feel(5.0,'neutral').look(5.0,'cam').pose(5.6,'wave').feel(5.6,'happy');S.sfx(4.05,'splash',.8).sfx(4.05,'bigthud',.8).shake(4.05,.12,.4).sfx(4.6,'thud',.8).sfx(5.05,'pop',.4);
// 6.8 the rescue party
T.place(6.7,[-1.35,0,-.1]).pose(6.7,'idle').turn(6.7,.2,.01).feel(6.7,'scared').look(6.7,[0,7,.5]);D.place(6.7,[.3,0,.2]).feel(6.7,'shock').look(6.7,[0,7,.5]).pose(7.1,'point');C.place(6.7,[1.35,0,.3]).feel(6.7,'shock').look(6.7,[0,7,.5]);G.place(6.7,[-.45,0,-.9]).feel(6.7,'shock').look(6.7,[0,7,.5]);D.pose(7.8,'idle').feel(7.8,'focus').squash(8.0,.7);
const up=(a,t,x)=>{S.sfx(t,'boing',.9).sfx(t+.05,'whoosh',.6);a.fall(t,t+.4,[x,7,.3],{sfx:false})};up(D,8.3,.1);
D.place(8.75,[-1.25,5,.5]).feel(8.75,'asleep').pose(8.75,'stretch').feel(9.5,'neutral').look(9.5,'cam').look(10.0,P);P.look(8.9,D).feel(8.9,'shock').feel(9.8,'neutral');S.sfx(8.95,'splash',.7).sfx(8.95,'thud',.9).shake(8.95,.08,.3);
C.look(10.4,'cam').feel(10.4,'joy').pose(10.4,'cheer').spin(10.45,10.75,1,'y');up(C,10.8,1);
C.place(11.15,[.95,5,.7]).feel(11.15,'asleep').pose(11.15,'stretch').feel(11.9,'neutral').look(11.9,'cam');P.look(11.3,C).feel(11.3,'sour');S.sfx(11.35,'splash',.7).sfx(11.35,'thud',.9).shake(11.35,.08,.3);
G.place(12.5,[.3,0,.2]).look(12.5,'cam').feel(12.5,'focus').pose(12.5,'stretch').squash(12.65,.8);up(G,13.0,.2);
G.place(13.35,[.1,5,1]).feel(13.35,'asleep').pose(13.35,'stretch').feel(14.0,'happy').look(14.0,'cam');S.sfx(13.5,'splash',.7).sfx(13.5,'squeak',.7).shake(13.5,.08,.3);[P,D,C].forEach(a=>a.look(13.6,G).feel(13.7,'sleepy').look(14.2,'cam'));
// 14.8 toast alone
T.place(14.8,[0,0,.2]).turn(14.8,0,.01).feel(14.8,'sleepy').look(14.8,[0,7,1]).look(15.4,'cam').feel(16.6,'neutral').emote(16.9,'!').feel(16.9,'joy').run(17.4,17.9,[-3.5,0,.2]);S.sfx(15.3,'sadtrombone',.35).sfx(16.9,'alert',.6);
pl.show(18.1,false);T.place(18.1,[-1.05,0,.1]).turn(18.1,.3,.01).feel(18.1,'smug').pose(18.1,'hold').look(18.1,[.45,.3,.2]);sy.show(18.1,false).place(18.1,[-.35,1.15,.35]).spin(18.3,18.7,-.3,'z').spin(20.0,20.25,.3,'z').hide(20.3);
const sm=mat('#a5531a',{roughness:.08});const stream=cyl(.06,.09,1,sm,null,Sc),pud=cyl(.72,.75,.07,sm,[.45,.15,.2],Sc);S.each(t=>{const k=clamp((t-18.75)/1.3);stream.visible=t>18.7&&t<20.05;stream.scale.y=1.42;stream.position.set(.47,.87,.3);pud.visible=t>18.8;pud.scale.set(Math.max(.05,k),1,Math.max(.05,k))});S.sfx(18.75,'bubble',.5).sfx(19.2,'bubble',.5).sfx(19.7,'bubble',.5);
// 20.3 the smell
[P,D,C,G].forEach((a,i)=>a.feel(20.3+i*.12,'love').look(20.4,[.45,0,.6]).pose(20.4,'idle').pose(21.5,'tremble'));for(const[i,t]of[21.2,21.8,22.3,22.7,23].entries())S.sfx(t,'squeak',.35+.07*i);S.sfx(20.5,'sparkle',.4);
const drool=[[-.15,-.1],[-1.25,.35],[.95,.7],[.3,1.9]].map(([x,z],i)=>{const q=sph(.05,mat('#dff4ff',{roughness:.05}),null,Sc);S.each(t=>{const u=((t-20.9-i*.2)%1.1+1.1)%1.1;q.visible=t>20.9&&t<23.2;q.position.set(x,CE-.25-u*u*3,z);q.scale.y=1.5});return q});
// 23.3 down they come
P.spin(23.3,23.32,-.25,'x');T.look(23.2,[.4,7,.4]).feel(23.2,'shock').pose(23.2,'idle').turn(23.2,0,.01);const PLX=.45;[[P,23.5,24.05,.16],[D,23.8,24.45,1.36],[C,24.1,24.85,2.46],[G,24.4,25.2,3.22]].forEach(([a,s,e,y],i)=>{a.place(23.46,[PLX,7.5,.2]).pose(23.46,'panic').turn(23.46,0,.01).fall(s,e,[PLX+[0,.04,-.04,.02][i],y,.2],{sfx:false}).pose(e+.02,'idle').feel(e+.02,'asleep').squash(e,.5).feel(25.7,'happy').look(25.7,'cam');S.sfx(e,i?'thud':'splash',.9).shake(e,.06,.2)});S.fx(24.05,'splash',[PLX,.4,.6],24);S.sfx(23.5,'fall',.5,0,.6);
T.feel(24.2,'scared').feel(25.7,'joy').pose(25.7,'cheer').look(25.7,'cam');S.sfx(25.7,'tada',.7).fx(25.8,'confetti',[0,5.2,.5]);
// 28.3 and the pan
T.pose(28.2,'idle').feel(28.3,'neutral').look(28.4,[1,.5,1]).look(28.9,[-2,.5,1]).pose(28.7,'shrug');S.each(t=>{if(t>=4.6&&t<31.5){const g=pan.rig.g;const w=t>30.0?.05*Math.sin(t*34)*(t-30):0;g.position.set(t>29.6?-.9:2.15,CY-.24,t>29.6?.3:-.6);g.rotation.set(0,0,w)}});for(const t of[30.1,30.6,31.0])S.sfx(t,'squeak',.5);
T.pose(29.7,'idle').look(31.45,[-1,6,.3]).feel(31.45,'shock');pan.place(31.5,[-1.0,CY-.24,.15]).fall(31.55,31.95,[-1.02,1.22,.12],{sfx:false});S.sfx(31.55,'fall',.5,0,.35).sfx(31.95,'ding',1).sfx(31.95,'bigthud',1).shake(31.95,.14,.4).fx(31.97,'stars',[-1.0,1.9,.3]);T.squash(31.95,.9).feel(31.95,'asleep').feel(33.2,'sleepy').look(33.2,'cam');[P,D,C,G].forEach(a=>a.look(31.6,T).feel(32,'shock').feel(33.0,'joy'));P.pose(33.0,'cheer').look(33.1,'cam');S.sfx(33.0,'boing',.6);
const gr=(t,d=6.8,x=0,y=1.35,m=0)=>S.cam(t,'mid',[x,y,0],m,{d,h:.6}),ce=(t,d=6.5,x=-.1,m=.15)=>S.cam(t,'mid',[x,CY-.35,.55],m,{d,h:-4.4});
gr(0,7.4,-.1,1.7);ce(3.82,5.6);gr(6.7,8.2);ce(8.72);gr(10.35,8.2);ce(11.12);gr(12.45,7.4,0,1.3);ce(13.32);gr(14.8,5.6,0,1.1);gr(18.1,7.4,.05,1.35,.2);ce(20.3,6.5);gr(23.4,9.4,0,2.3);gr(28.2,8.6,-.1,2.1);ce(29.6,4.8,-.7);gr(31.45,9.0,-.1,2.2);
S.cap(.1,1.5,'“*Higher!*”',{size:120}).cap(1.75,3.0,'“*HIGHER!*”',{size:150}).cap(4.05,4.95,'*SPLAT*',{size:160}).cap(5.1,6.6,'…hi.',{size:140}).cap(6.9,8.2,'We’ll *save* you!',{size:112}).cap(9.2,10.3,'*…or not*',{size:125}).cap(11.6,12.4,'*Two.*',{size:140}).cap(13.9,14.75,'*Three.*',{size:140}).cap(15.4,16.7,'*Seriously?*',{size:125}).cap(18.6,20.1,'Fresh *syrup!*',{size:118}).cap(20.9,23.1,'*mmmmmm*',{size:130}).cap(25.8,27.9,'Perfect *stack!*',{size:115}).cap(28.4,29.5,'Where’s the *pan?*',{size:105}).cap(33.1,35,'“*Again!*”',{size:140});
S.song('playful',0,3.4).song('sneaky',6.7,8.0).song('playful',9.2,14.7).song('sneaky',18.1,23.2).song('triumph',25.7,28.1);
S.play();
