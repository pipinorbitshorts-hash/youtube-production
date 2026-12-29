// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'kitchen',exposure:.82,captions:[],meta:{title:'Sandwich Cannot Agree on the Order 🥪 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:20.2,thumbText:'*INSIDE OUT?!*',description:'',tags:[]}});
const Sc=S.scene,H=.44;
cyl(1.25,1.05,.09,mat('#ffffff',{roughness:.25}),[0,.045,0],Sc);const ring=mesh(new THREE.TorusGeometry(1.12,.035,10,60),mat('#5fb0ff'),[0,.095,0],Sc);ring.rotation.x=Math.PI/2;
const slab=(w,h,d,c,r,f=.62,fz=0)=>()=>{const g=new THREE.Group();const m=typeof c==='function'?c(g):box(w,h,d,r,mat(c,{roughness:.55}),[0,0,0],g);return{g,f:face(g,{y:-.03,z:d/2+fz,s:f}),hh:H/2}};
const mBread=slab(1.5,.42,1.05,g=>{box(1.5,.42,1.05,.14,mat('#c07a35',{roughness:.8}),[0,0,0],g);box(1.38,.435,.94,.12,mat('#f7e2b4',{roughness:.9}),[0,0,0],g);box(1.32,.33,.06,.02,mat('#f3d59c',{roughness:.9}),[0,0,.51],g)},0,.62,.02);
const mCheese=slab(1.42,.36,1.0,g=>{box(1.42,.36,1.0,.05,mat('#ffc52e',{roughness:.45}),[0,0,0],g);for(const[x,y,r]of[[-.55,.05,.07],[.56,-.06,.085],[.42,.1,.045],[-.42,-.1,.05]]){const q=cyl(r,r,.02,mat('#e39a12'),[x,y,.5],g);q.rotation.x=Math.PI/2}for(const k of[-1,1]){const t=mesh(new THREE.ConeGeometry(.13,.22,3),mat('#ffc52e'),[k*.5,-.2,.42],g);t.rotation.z=Math.PI}},0,.6,.01);
const mTomato=slab(1.4,.36,1.0,g=>{const a=cyl(.68,.68,.38,mat('#f0412f',{roughness:.25}),[0,0,0],g);a.scale.z=.76;const b=cyl(.58,.58,.4,mat('#ff8a6b',{roughness:.3}),[0,0,0],g);b.scale.z=.74;for(let i=0;i<6;i++){const q=sph(.11,mat('#ffd98a'),[Math.cos(i*1.047)*.36,.19,Math.sin(i*1.047)*.26],g);q.scale.y=.25}},0,.6,.03);
const mLettuce=slab(1.5,.3,1.0,g=>{const l=mat('#6ecb3c',{roughness:.6}),d=mat('#9be35f',{roughness:.6});const a=cyl(.62,.62,.3,l,[0,0,0],g);a.scale.z=.7;for(let i=0;i<20;i++){const t=i/20*6.283;const q=sph(.17,i%2?l:d,[Math.cos(t)*.68,Math.sin(i*2.1)*.06,Math.sin(t)*.44],g);q.scale.y=.85}},0,.6,.1);
function bread(){return mBread()}function cheese(){return mCheese()}function tomato(){return mTomato()}function lettuce(){return mLettuce()}
Object.assign(AR,{bread:[.74,-.04,'#c07a35'],cheese:[.7,-.04,'#ffc52e'],tomato:[.67,-.04,'#f0412f'],lettuce:[.8,-.04,'#6ecb3c']});Object.assign(CAST,{breadA:snack(bread),breadB:snack(bread),cheese:snack(cheese),tomato:snack(tomato),lettuce:snack(lettuce)});
const y0=.1,Y=i=>y0+i*H;
const A=S.add('breadA',{at:[0,Y(0),0]}),B=S.add('breadB',{at:[4,0,-.4]}),C=S.add('cheese',{at:[0,2.6,0]}),T=S.add('tomato',{at:[-1.6,0,.55]}),L=S.add('lettuce',{at:[1.75,0,.5]}),D=S.add('donut',{at:[4,0,.6]});
const all=[A,B,C,T,L];
C.feel(0,'joy').hop(.02,.5,[0,Y(1),0],{h:.2,sfx:false}).feel(.6,'smug').look(.6,'cam');S.sfx(.02,'whoosh',.4).sfx(.5,'thud',.6).sfx(1.0,'sparkle',.35);A.feel(0,'happy').feel(.5,'strain').feel(1.0,'neutral').look(0,'cam');T.feel(0,'neutral').look(.5,C).feel(1.0,'angry');L.feel(0,'neutral').look(.5,C).feel(1.3,'angry');
T.hop(2.0,2.6,[0,Y(2),0],{h:1.2}).feel(2.6,'smug').look(2.6,'cam');C.feel(2.6,'shock').feel(3.2,'angry');A.feel(2.6,'strain').feel(3.2,'neutral');
L.hop(3.6,4.2,[0,Y(3),0],{h:1.2}).feel(4.2,'smug').look(4.2,'cam');T.feel(4.2,'shock').feel(4.8,'angry');A.feel(4.2,'strain');
// the lowest one slides out and climbs back on top, again and again
let ord=[C,T,L];const climb=(t,d,base,side)=>{const a=ord.shift();ord.push(a);a.feel(t,'focus').slide(t,t+d*.35,[side*1.55,a._end().y,.35]).hop(t+d*.36,t+d,[0,Y(base+2),0],{h:.9,sfx:false}).feel(t+d,'smug').look(t+d,'cam');ord.slice(0,2).forEach((o,i)=>{o.slide(t+d*.36,t+d*.6,[0,Y(base+i),0]).feel(t+d*.4,'shock').feel(t+d,'angry')});S.sfx(t,'whoosh',.35).sfx(t+d*.38,'boing',.35).sfx(t+d*.6,'pop',.3).sfx(t+d,'thud',.45)};
[[5.2,.95],[6.4,.85],[7.4,.75],[8.25,.6],[8.95,.5],[9.52,.45]].forEach(([t,d],i)=>climb(t,d,1,i%2?-1:1));A.feel(5.2,'neutral').feel(6.4,'sad').feel(8.2,'scared');
// 10.4 order!
B.feel(10,'angry').place(10.0,[2.9,0,.2]).slide(10.1,10.6,[1.5,0,.35]).hop(10.7,11.35,[0,Y(4),0],{h:1.4,sfx:false}).look(11.4,'cam').feel(12.3,'happy');ord.forEach(o=>o.look(10.3,B).feel(10.5,'shock').feel(11.35,'strain').look(11.4,'cam').feel(12.4,'neutral'));A.look(10.3,B).feel(10.6,'neutral').feel(11.35,'strain').look(11.4,'cam').feel(12.3,'joy');S.sfx(10.1,'step',.6).sfx(10.35,'step',.6).sfx(10.7,'whoosh',.6).sfx(11.35,'bigthud',.8).sfx(12.4,'tada',.6).shake(11.35,.06,.35).fx(12.4,'sparkle',[0,2.6,.5]);
const sq=(t0)=>S.each(t=>{const u=t-t0;if(u>0&&u<.5){const k=Math.sin(u/.5*3.14)*(1-u/.5);all.forEach(a=>{const y=a.rig.g.position.y;a.rig.g.position.y=y0+(y-y0)*(1-.18*k);a.rig.g.scale.y*=1-.18*k;a.rig.g.scale.x*=1+.1*k})}});sq(11.35);
// 14 nobody can see us in here
ord.forEach((o,i)=>o.feel(14.0+i*.12,'sad').feel(14.9,'angry').feel(15.4,'strain'));A.feel(15.3,'scared');B.feel(15.3,'scared').look(15.3,[0,0,1]);S.sfx(14.9,'squeak',.5).sfx(15.3,'rise',.6,0,1.1).sfx(15.5,'squeak',.5).sfx(16.0,'squeak',.5);S.each(t=>{if(t>14.9&&t<16.4)all.forEach((a,i)=>{a.rig.g.position.x+=Math.sin(t*38+i*1.7)*.045*(t-14.9);a.rig.g.position.y+=Math.max(0,Math.sin(t*19+i))*.03*(t-14.9)*i})});
S.sfx(16.4,'boing',.9).sfx(16.42,'whoosh',.8).shake(16.4,.07,.4);
[[T,0,1.0],[A,1,1.7],[B,2,1.3],[C,3,1.9],[L,4,1.6]].forEach(([a,i,h],n)=>{const x=[-1.15,1.1,-.2,-1.0,.95][n];a.feel(16.4,'shock').hop(16.4,17.25,[x,2.4+[.1,.6,1.6,1.15,1.7][n]*.75,.1*n],{h:.7,sfx:false}).hop(17.3+i*.12,17.9+i*.16,[0,Y(i),0],{h:.15,sfx:false});S.sfx(17.9+i*.16,'thud',.5)});S.sfx(17.3,'fall',.4);
// 19 inside out
all.forEach((a,i)=>a.look(18.7,'cam').feel(18.8,'neutral'));T.feel(19.6,'shock');L.feel(19.7,'shock').look(19.7,[0,0,1]);C.feel(19.8,'shock');A.feel(19.6,'shock').feel(21.9,'happy').feel(22.6,'love');B.feel(19.6,'shock').feel(22.0,'happy').feel(22.7,'love');S.sfx(19.6,'wrong',.5).sfx(22.3,'heart',.6).sfx(23.1,'heart',.5);S.each(t=>{if(t>22.2&&t<25.8)[A,B].forEach((a,i)=>a.rig.g.position.x+=Math.sin(t*4+i*3.14)*.05)});
T.look(22.6,A).feel(22.8,'neutral').feel(24.3,'shock').feel(25.2,'focus');C.look(22.6,B).feel(22.8,'neutral').feel(24.3,'shock').feel(25.2,'focus');L.feel(22.8,'neutral').feel(24.3,'shock').feel(25.2,'focus');[T,C,L].forEach(a=>a.look(25.0,'cam'));S.sfx(24.3,'ding',.4).sfx(25.2,'alert',.5);
// 26 now everybody wants the middle
let st=[T,A,B,C,L];const wedge=(t,d,a,side)=>{const old=st.indexOf(a);st=st.filter(x=>x!==a);st.splice(2,0,a);a.feel(t,'focus').slide(t,t+d*.4,[side*1.6,Y(old>2?3:1),.4]).slide(t+d*.45,t+d,[0,Y(2),0]).feel(t+d,'joy');st.forEach((o,i)=>{if(o!==a){if(Math.abs(o._end().y-Y(i))>.01)o.slide(t+d*.42,t+d*.7,[0,Y(i),0]);o.feel(t+d*.5,i===0?'strain':'angry')}});S.sfx(t,'whoosh',.4).sfx(t+d*.5,'squeak',.45).sfx(t+d,'pop',.5)};
[[26.0,.85,C],[26.95,.75,T],[27.8,.65,L],[28.55,.5,A],[29.1,.45,C],[29.6,.4,B]].forEach(([t,d,a],i)=>wedge(t,d,a,i%2?-1:1));
S.each(t=>{if(t>28&&t<30.3){const k=(t-28)*.5;all.forEach(a=>{const y=a.rig.g.position.y;a.rig.g.position.x+=Math.sin(t*7)*.11*k*y})}});
// 30.2 collapse
const land=[[-.98,0,.75],[.98,0,.7],[0,.1,.1],[-.95,.44,-.1],[.95,.44,-.15]];st.forEach((a,i)=>{const p=[2,0,1,3,4][i];a.feel(30.2,'shock').hop(30.2+i*.03,30.85+i*.06,land[p],{h:.6,sfx:false}).look(31.2,'cam').feel(31.3,'strain').feel(32.2,'sad');S.sfx(30.85+i*.06,'thud',.5)});S.sfx(30.2,'fall',.4).fx(30.9,'dust',[0,.4,.6]);
all.forEach(a=>a.feel(32.6,'neutral').feel(33.0,'happy'));S.sfx(32.0,'sadtrombone',.35).sfx(32.7,'ding',.6);
const m=(t,d,x=0,y=1.35,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.75});m(0,7.6,0,1.25);m(3.4,8,0,1.45,.5);m(10,8.6,.1,1.55,.4);m(12.2,7,0,1.4,.6);m(14.2,6.2,0,1.35,.8);m(16.4,9.4,0,2.0,.15);m(18.0,7.6,0,1.45,.5);m(21.8,6.3,0,1.3,.6);m(25.9,8.4,0,1.5,.4);m(30.3,8.8,0,1.3,.4);
S.cap(.1,1.8,'I go on *top!*',{size:125}).cap(2.2,3.5,'No, *me!*',{size:140}).cap(3.8,5.1,'Nope, *me!*',{size:135}).cap(5.3,7.2,'*Me!*',{size:170}).cap(7.4,8.9,'No, *ME!*',{size:170}).cap(8.95,10.1,'*ME! ME! ME!*',{size:145}).cap(10.7,12.0,'*ORDER!*',{size:180}).cap(12.3,13.8,'A real *sandwich!*',{size:112}).cap(14.1,16.2,'Nobody can *see* me',{size:102}).cap(18.9,19.6,'Um...',{size:140}).cap(19.7,21.8,'It’s *inside out!*',{size:115}).cap(22.2,24.1,'The middle is *cozy*',{size:102}).cap(24.3,25.7,'*Cozy?*',{size:150}).cap(26.0,27.9,'I want the *middle!*',{size:105}).cap(28.0,30.1,'*Mine! Mine! Mine!*',{size:112}).cap(32.2,34,'Let’s order *pizza*',{size:110});S.caps.forEach(k=>k.y=250);
S.song('playful',0,5.1).song('chase',5.2,10.1).song('triumph',12.3,14.0).song('sneaky',14.0,16.3).song('calm',21.9,25.2).song('chase',26.0,30.1).song('playful',32.4,34);
S.play();
