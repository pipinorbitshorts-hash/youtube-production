// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:35,set:'living',time:'night',exposure:1.05,captions:[],meta:{title:'Three Peas, One Very Small Pod 🫛 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:13.7,thumbText:'*SQUEEZE*',description:'',tags:[]}});
const Sc=S.scene;const dbl=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.45,side:THREE.DoubleSide,...o});
// ---- three peas
const pea=(col,extra)=>{const g=new THREE.Group();sph(.42,mat(col,{roughness:.35}),null,g);for(const k of[-1,1]){const c=sph(.07,mat('#ff9aa8',{roughness:.8}),[k*.27,-.07,.32],g);c.scale.z=.3}extra(g);return{g,f:face(g,{y:.08,z:.37,s:.9}),hh:.42}};
function peaA(){return pea('#6fcf3f',g=>{const m=mat('#ff5a7a',{roughness:.9});const c=mesh(new THREE.ConeGeometry(.3,.5,28),m,[.03,.52,0],g);c.rotation.z=-.25;sph(.09,mat('#fff',{roughness:1}),[.12,.78,0],g);const r=mesh(new THREE.TorusGeometry(.28,.06,12,32),mat('#fff',{roughness:1}),[-.02,.32,0],g);r.rotation.x=Math.PI/2;r.rotation.y=-.2})}
function peaB(){return pea('#8bdc55',g=>{for(const k of[-1,1]){const l=sph(.13,mat('#3f9d3a'),[k*.13,.48,0],g);l.scale.set(1.3,.3,.7);l.rotation.z=k*.5}cyl(.025,.03,.14,mat('#3f9d3a'),[0,.45,0],g)})}
function peaC(){return pea('#54b83a',g=>{const m=mat('#3f8cff',{roughness:.9});const b=mesh(new THREE.TorusGeometry(.4,.045,12,40),m,[0,.27,0],g);b.rotation.x=Math.PI/2;b.scale.set(.86,.86,1);sph(.07,m,[.32,.3,.12],g);sph(.07,m,[.36,.2,.1],g)})}
Object.assign(AR,{peaA:[.38,-.12,'#6fcf3f'],peaB:[.38,-.12,'#8bdc55'],peaC:[.38,-.12,'#54b83a']});CAST.peaA=snack(peaA);CAST.peaB=snack(peaB);CAST.peaC=snack(peaC);
// ---- the pod: two halves of a long shell
const half=up=>{const g=new THREE.Group();const s=mesh(new THREE.SphereGeometry(1,56,24,0,6.2832,up?0:Math.PI/2,Math.PI/2),dbl('#4fae3a'),null,g);s.scale.set(1.28,.62,.62);const r=mesh(new THREE.TorusGeometry(1,.045,12,72),mat('#8fe06a'),null,g);r.rotation.x=Math.PI/2;r.scale.set(1.28,.62,1);return g};
const podLo=half(false),podHi=half(true);Sc.add(podLo,podHi);{const st=cyl(.05,.08,.4,mat('#3f8f30'),[1.42,.08,0],podLo);st.rotation.z=-1.1}
const Y0=.64;S.each(t=>{const vis=t<20.8;podLo.visible=podHi.visible=vis;let sh=0;if(t>13.2&&t<17.6)sh=Math.sin(t*44)*.012*clamp((t-13.2)/2);const bulge=t>14.6&&t<17.6?1+.05*clamp((t-15)/2.5)+.03*Math.sin(t*20)*clamp((t-15)/2):1;const hit=HITS.reduce((a,h)=>{const u=t-h;return u>0&&u<.4?a+.1*Math.sin(u*25)*Math.exp(-u*9):a},0);podLo.position.set(sh,Y0,0);podLo.scale.set(1+hit,(1-hit)*bulge,bulge);podLo.rotation.set(0,0,0);
 podHi.position.set(sh,Y0,0);podHi.scale.set(1,bulge,bulge);const k=kf(t,[[0,1],[14.2,1],[14.7,0,'in']]);podHi.rotation.set(-1.95*k,0,0);podHi.position.z=-.6*k;podHi.position.y=Y0+.05*k;
 if(t>17.6){const u=t-17.6;podHi.position.set(-u*3.4,Math.max(.1,Y0+u*6-5.5*u*u),-u*1.4);podHi.rotation.set(0,0,u*7);podLo.position.set(u*3.2,Math.max(.1,Y0+u*2.4-6*u*u),-u*1.2);podLo.rotation.z=-u*5}});
// ---- the egg carton, over on the other side of the room
const EX=9,cups=[-1.12,0,1.12].map(d=>EX+d);{const m=dbl('#b9b3c9',{roughness:.95});for(const z of[0,-1.05])for(const x of cups){const pts=[[.0,.03],[.3,.03],[.44,.22],[.52,.5],[.56,.5]].map(p=>new THREE.Vector2(...p));mesh(new THREE.LatheGeometry(pts,40),m,[x,0,z],Sc)}for(const x of[-.56,.56])for(const z of[-.52]){mesh(new THREE.ConeGeometry(.2,.6,20),m,[EX+x,.4,z],Sc)}box(3.5,.06,2.2,.03,m,[EX,.03,-.52],Sc);const lid=box(3.5,1.5,.12,.08,m,[EX,.85,-1.75],Sc);lid.rotation.x=-.2}
const A=S.add('peaA',{at:[-.46,.3,0]}),B=S.add('peaB',{at:[.46,.3,0]}),C=S.add('peaC',{at:[-3,0,.1]});const all=[A,B,C];
// 0 two asleep, one more
A.feel(0,'asleep').look(0,null);B.feel(0,'asleep').look(0,null);S.sfx(.1,'purr',.35,0,.6);C.feel(0,'sleepy').run(.05,.9,[-1.55,0,.15]).look(.9,A).feel(1.0,'happy').pose(1.1,'wave').look(1.7,'cam').pose(2.2,'idle');A.feel(1.2,'sleepy').look(1.3,C).feel(1.9,'happy');B.feel(1.4,'sleepy').look(1.5,C);S.sfx(1.15,'pop',.4);
// 2.6 in one side, out the other
const HITS=[];let L=A,R=B,O=C;const steps=[[2.6,2.3],[4.9,1.7],[6.6,1.2],[7.8,.9],[8.7,.7],[9.4,.6],[10.0,.55],[10.55,.55],[11.1,.55]];
steps.forEach(([t,d],i)=>{const f=k=>+(t+k*d).toFixed(3);if(i)O.run(f(.0),f(.28),[-1.55,0,.15],{sfx:false});O.hop(f(.3),f(.58),[-.46,.3,0],{h:.75,sfx:false}).feel(f(.3),'joy');L.slide(f(.5),f(.62),[.46,.3,0],{sfx:false}).feel(f(.55),'shock');R.hop(f(.56),f(.9),[i==steps.length-1?1.75:3.1,0,.15],{h:.9,sfx:false}).feel(f(.56),'shock');S.sfx(f(.3),'boing',.45).sfx(f(.57),'pop',.75);HITS.push(f(.57));[L,R,O].forEach(a=>a.look(f(.02),'cam'));if(i<steps.length-1)R.place(f(.94),[-3.1,0,.15]);const r=R;R=L;L=O;O=r});
// 11.7 out of breath
[L,R,O].forEach(a=>a.feel(11.75,'strain').look(11.75,'cam').feel(12.3,'neutral'));for(const t of[11.8,12.15,12.5])S.sfx(t,'puff',.35);O.look(12.2,[0,.6,0]).feel(12.4,'focus').emote(12.4,'!',.6);
O.hop(12.9,13.35,[0,.78,.12],{h:.9}).feel(13.35,'strain').look(13.4,'cam');L.feel(13.35,'strain');R.feel(13.35,'strain');S.sfx(13.36,'squeak',.8).sfx(13.9,'squeak',.6);
O.slide(13.6,14.2,[0,.34,.14],{sfx:false}).scale(13.6,.84,.5);L.slide(13.6,14.2,[-.66,.36,0],{sfx:false}).scale(13.6,.8,.5);R.slide(13.6,14.2,[.66,.36,0],{sfx:false}).scale(13.6,.8,.5);
S.sfx(14.68,'click',1).sfx(14.7,'thud',.6);all.forEach(a=>a.hide(14.68).show(17.6,false));for(const[i,t]of[15.4,16.0,16.5,16.85,17.1,17.3].entries())S.sfx(t,'squeak',.25+i*.08);
// 17.6 pop
S.sfx(17.6,'bigthud',1).sfx(17.6,'pop',1).sfx(17.65,'whoosh',.9).shake(17.6,.2,.6).fx(17.6,'smoke',[0,.9,.5]).fx(17.65,'stars',[0,1.6,.5]);[[L,-1.25],[O,.05],[R,1.3]].forEach(([a,x],i)=>{a.scale(17.55,1,.05).place(17.6,[x*.3,.7,0]).feel(17.6,'shock').pose(17.6,'panic').look(17.6,null).toss(17.62,18.9+i*.15,[x,0,.3],{h:3.0-.5*i,spin:2,land:'thud',sfx:false}).pose(19.2,'idle').feel(19.2,'asleep').feel(19.9,'sleepy').look(20.0,'cam').feel(20.5,'sad')});S.sfx(17.8,'rise',.4,0,.6);
// 21 something over there
all.forEach((a,i)=>a.look(21.3+i*.1,[5,.5,0]).feel(21.4+i*.1,'neutral').emote(21.5+i*.1,'!',.6));S.sfx(21.5,'alert',.6).sfx(22.4,'sparkle',.7);
[[L,0],[O,1],[R,2]].forEach(([a,i])=>{a.place(23.7,[EX-3.4-i*.5,0,.9]).feel(23.7,'joy').look(23.7,[EX,.5,0]).hop(23.8+i*.22,24.5+i*.22,[cups[2-i],.1,0],{h:1.5,land:'pop'}).look(24.9,'cam').pose(25.0+i*.05,'cheer').pose(26.4,'idle').feel(26.6,'sleepy').feel(27.0,'asleep').look(26.9,null)});S.sfx(25.0,'tada',.5).sfx(27.1,'purr',.3,0,.6);
O.feel(27.9,'neutral').look(28.0,[EX-3,.5,0]).look(28.5,[EX+3,.5,0]).look(29.0,'cam').feel(29.0,'sad');
R.feel(29.0,'sleepy').look(29.1,O);L.feel(29.0,'sleepy').look(29.1,O).feel(29.8,'happy').hop(29.9,30.4,[EX+.36,.42,.08],{h:.8,land:'pop'}).scale(30.4,.92,.1);R.feel(29.9,'happy').hop(30.2,30.7,[EX-.38,.42,.06],{h:.8,land:'pop'}).scale(30.7,.92,.1);O.feel(30.4,'love').squash(30.4,.4).squash(30.75,.4);
[L,O,R].forEach((a,i)=>a.look(31,'cam').feel(31.0,'joy').feel(32.2+i*.15,'sleepy').feel(32.8+i*.15,'asleep').look(32.8,null));L.turn(31,-.25);R.turn(31,.25);S.sfx(31.0,'sparkle',.6).fx(31.0,'sparkle',[EX,1.7,.4]).sfx(33.2,'purr',.45,0,.7).sfx(34.2,'purr',.4,0,.6);
S.each(t=>all.forEach(a=>{const p=a.rig.g.position;const inn=(t<14.7&&Math.abs(p.x)<.95&&p.y<.7)||(a===O?t>26.45:t>26.45&&t<29.9);a.rig.aL.visible=a.rig.aR.visible=!inn}));
const v=(t,d,x=0,y=1.1,m=0)=>S.cam(t,'mid',[x,y,0],m,{d,h:.9});v(0,8.8,-.2);v(2.6,8.8,0,1.15,.3);v(11.75,8.2,.2,1.05,.3);S.cam(13.4,'close',[0,.75,.1],.25,{d:5,h:.6});S.cam(17.58,'mid',[0,1.7,0],.12,{d:8.6,h:.6});v(19.4,8.4,0,1,.4);v(22.3,7.2,EX,1.05,.35);v(23.75,8.8,EX,1.2);v(26.6,8.4,EX,1.0,.4);S.cam(30.8,'close',[EX,.8,.1],.4,{d:4.9,h:.6});
S.cap(.3,2.5,'Room for *one more?*',{size:102}).cap(4.0,4.85,'*Oops.*',{size:140}).cap(5.0,7.7,'In one side…\n*out the other*').cap(8.8,11.6,'*AGAIN! AGAIN!*',{size:115}).cap(12.5,13.4,'Unless…',{size:130}).cap(13.5,14.6,'*Squeeeeze!*',{size:125}).cap(15.0,17.4,'Nobody *breathe*',{size:115}).cap(17.65,18.6,'*POP!*',{size:190}).cap(20.0,21.3,'Bye, *bed.*',{size:125}).cap(22.4,23.65,'Wait…',{size:130}).cap(24.9,26.6,'*One each!*',{size:130}).cap(28.4,30.0,'…too *far*',{size:125}).cap(31.1,33.0,'*Perfect.*',{size:135});
S.sfx(18.92,'thud',.7).sfx(19.05,'thud',.7).sfx(19.2,'thud',.7).sfx(20.0,'sadtrombone',.4).sfx(20.6,'puff',.3);
S.song('calm',0,2.5).song('playful',2.6,8.6).song('chase',8.7,11.7).song('sneaky',14.9,17.4).song('playful',23.7,26.5).song('calm',27.0,35);
S.play();
