// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:36,set:'plain',exposure:.84,look:{color:'#2f2a5a',floor:'#6a5acd',light:'day'},captions:[],meta:{title:'The Photo Booth Has a Fifth Face 📸😱 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:17.6,thumbText:'*WHO IS THAT?!*',description:'',tags:[]}});
const Sc=S.scene;
// ---- inside the booth
box(12,10,.1,.01,new THREE.MeshBasicMaterial({color:'#17132e'}),[0,5,-3.4],Sc).castShadow=false;const cm=mat('#ff9f1c',{roughness:.85}),CU=[];for(let i=0;i<17;i++){const x=-3.2+i*.4,g=new THREE.Group();g.position.set(x,0,-1.35);Sc.add(g);cyl(.25,.27,3.9,i%2?cm:mat('#f58a07',{roughness:.85}),[0,1.95,0],g);CU.push([g,x])}cyl(.06,.06,9,mat('#d8dee8',{metalness:.7,roughness:.25}),[0,3.95,-1.35],Sc).rotation.z=1.57;box(9,3.4,.2,.02,mat('#3fb8af',{roughness:.7}),[0,5.75,-1.3],Sc);
S.each(t=>{const o=ease.io(clamp((t-22.6)/.9));CU.forEach(([g,x],i)=>{const k=x<0?-1:1;g.position.x=lerp(x,k*(1.75+Math.abs(x)*.42),o)+(t>20.6&&t<22.4?Math.sin(t*26+i)*.035*Math.exp(-Math.abs(x)*.5):0);g.rotation.z=Math.sin(t*1.1+i)*.008})});
// ---- the fifth face
function berry(){const g=new THREE.Group();const m=mat('#4f63d8',{roughness:.45});sph(.46,m,null,g);for(let i=0;i<6;i++){const a=i/6*6.283,p=mesh(new THREE.ConeGeometry(.075,.16,8),mat('#3546a8'),[Math.cos(a)*.13,.45,Math.sin(a)*.13],g);p.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6)}return{g,f:face(g,{y:.04,z:.42,s:.95}),hh:.46}}AR.berry=[.44,-.03,'#4f63d8'];CAST.berry=snack(berry);
const C=S.add('cookie',{at:[-1.25,0,.35],scale:.92}),D=S.add('donut',{at:[-.42,0,-.1],scale:.92}),G=S.add('gummy',{at:[.42,0,.4],scale:.88}),O=S.add('soda',{at:[1.25,0,0],scale:.92}),B=S.add('berry',{at:[0,0,-2.2]});const A=[C,D,G,O];
// ---- a flash, a freeze, a white border
const FL=mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,depthTest:false,toneMapped:false}),null,Sc);FL.renderOrder=998;const FR=new THREE.Group();Sc.add(FR);const PX=2.02,PY0=-.32,PY1=3.05,wm=new THREE.MeshBasicMaterial({color:'#fffdf6',depthTest:false,toneMapped:false});const pl=(w,h,x,y,m=wm,ro=900)=>{const p=mesh(new THREE.PlaneGeometry(w,h),m,[x,y,0],FR);p.renderOrder=ro;p.castShadow=false;return p};
const SH=[[3.0,5.6],[9.2,11.4],[16.3,19.2],[27.2,29.6],[31.2,36]];
S.each(t=>{let f=0;SH.forEach(([a])=>{const u=(t-a)/.45;if(u>=0&&u<1)f=Math.max(f,1-u)});FL.visible=f>.01;FL.material.opacity=f*.95});
const FW=1.36,FH=2.95,cy=1.2,b=.13;pl(FW*2+b*2,b,0,cy+FH/2+.02);pl(FW*2+b*2,.5,0,cy-FH/2-.22);pl(b,FH,-FW-b/2,cy);pl(b,FH,FW+b/2,cy);
const cam0=[0,1.35];const shot=t=>SH.findIndex(([a,z])=>t>=a&&t<z);S.each(t=>{const k=shot(t);FR.visible=k>=0;FR.position.set(0,0,1.7);FL.position.set(0,2,3);if(k>=0){const u=clamp((t-SH[k][0])/.3);FR.scale.setScalar(1);}});
const nl=['1','2','3','4','5'].map((n,i)=>{const l=label('SNACKS  •  No. '+n,1.6,.24,{color:'#2f2a5a',par:FR,pos:[0,cy-FH/2-.24,.01]});l.traverse(o=>{if(o.material){o.material.depthTest=false;o.material.toneMapped=false}o.renderOrder=901});return l});S.each(t=>{const k=shot(t);nl.forEach((l,i)=>l.visible=i===k)});
// countdown
const cd=(t0,ts)=>ts.forEach((t,i)=>S.sfx(t,'tick',.5));const snap=(t)=>S.sfx(t,'shutter',.95);
// 0 squeeze in
A.forEach((a,i)=>{a.feel(0,'joy').look(0,'cam').hop(.15+i*.13,.6+i*.13,null,{h:.4})});S.sfx(.1,'boing',.35).sfx(1.5,'tick',.5).sfx(2.0,'tick',.5).sfx(2.5,'tick',.5);snap(3.0);C.pose(2.6,'cheer').pose(6.0,'idle');D.pose(2.6,'wave').feel(2.6,'love').pose(6.0,'idle');G.pose(2.6,'point').feel(2.6,'smug').pose(6.0,'idle');O.pose(2.6,'cheer').pose(6.0,'idle');
// what the photo shows: just eyes, high up over the curtain rail
const put=(t0,t1,p,s,mood,rot=0)=>{S.each(t=>{if(t>=t0&&t<t1){B.rig.g.visible=true;B.rig.g.position.set(...p);B.rig.g.scale.setScalar(s);B.rig.g.rotation.set(0,0,rot)}})};S.each(t=>{if(t<22.5)B.rig.g.visible=false;else B.rig.g.visible=true});
put(3.0,5.6,[.44,.98,-.8],.9,'happy');B.feel(3.0,'happy').look(3.0,'cam');S.sfx(4.1,'ding',.35).sfx(4.4,'wrong',.35);
const ar=new THREE.Group();Sc.add(ar);const am=new THREE.MeshBasicMaterial({color:'#ff2f4f',toneMapped:false,depthTest:false});const rg=mesh(new THREE.TorusGeometry(.62,.05,12,50),am,null,ar);rg.renderOrder=902;S.each(t=>{const on=t>4.1&&t<5.6;ar.visible=on;ar.position.set(.42,1.42,.6);ar.scale.setScalar((.72+.06*Math.sin(t*9))*ease.out(clamp((t-4.1)/.25)))});
// 5.6 count again
C.feel(5.65,'shock').look(5.7,D);D.feel(5.7,'shock').look(5.8,G);G.feel(5.75,'shock').look(5.8,D);O.feel(5.8,'shock').look(5.8,G);A.forEach((a,i)=>{a.turn(6.5+i*.06,Math.PI*(i<2?1:-1),.35).turn(7.6+i*.06,0,.35).feel(7.7,'neutral').look(7.8,'cam')});S.sfx(5.65,'alert',.55).sfx(6.55,'whoosh',.3).sfx(7.65,'whoosh',.3);
cd(0,[8.3,8.6,8.9]);snap(9.2);A.forEach((a,i)=>a.feel(8.3,i%2?'joy':'happy').pose(8.5,['wave','cheer','think','point'][i]).pose(11.45,'idle'));
// photo two: closer, bunny ears behind Donut
put(9.2,11.4,[-.86,.86,-.7],1.0,'smug',.12);B.feel(9.2,'smug').pose(9.0,'cheer').pose(11.4,'idle');S.sfx(9.9,'ding',.35).sfx(10.4,'sadtrombone',.3);
// 11.4 full panic, then a plan
A.forEach((a,i)=>a.feel(11.42,'shock').pose(11.45,'panic').hop(11.45+i*.05,11.95+i*.05,null,{h:.5}).pose(12.8,'idle').feel(13.0,'focus'));S.sfx(11.45,'alert',.8).shake(11.45,.06,.4);[[C,-1],[D,-1],[G,1],[O,1]].forEach(([a,k],i)=>a.turn(13.2+i*.08,Math.PI*k,.35).feel(13.3,'focus').turn(17.0+(19.25-17.0)+i*.03,0,.35));S.sfx(13.3,'whoosh',.35);S.sfx(14.9,'tick',.5).sfx(15.4,'tick',.5).sfx(15.9,'tick',.5);snap(16.3);
// photo three: right up against the lens
put(16.3,19.2,[0,.42,1.35],1.72,'joy',-.1);B.feel(16.3,'joy').pose(16.0,'wave').pose(19.2,'idle');S.sfx(16.9,'boing',.6).sfx(17.5,'ding',.35);
A.forEach((a,i)=>a.feel(19.25,'shock').look(19.6,'cam').pose(19.6,'hold').feel(20.4,'scared'));S.sfx(19.3,'alert',.6);
// 20.6 the curtain moves
S.sfx(20.6,'squeak',.45).sfx(21.3,'squeak',.5).sfx(22.0,'squeak',.5);[[C,-1.5,.55,1],[D,-.85,-.35,1],[G,1.0,.5,-1],[O,1.62,-.2,-1]].forEach(([a,x,z,k])=>a.slide(21.3,21.8,[x,0,z]).turn(21.4,k*.75).look(21.6,[0,.8,-1.6]));S.sfx(22.65,'whoosh',.6);A.forEach(a=>a.feel(22.7,'shock'));
B.place(22.45,[0,0,-2.1]).feel(22.5,'scared').look(22.5,'cam').pose(22.5,'hold').feel(24.0,'sad').look(23.8,[0,0,1]);A.forEach((a,i)=>a.pose(23.4,'idle').feel(23.9+i*.05,'neutral'));S.sfx(23.6,'boing',.3).sfx(24.0,'squeak',.25);
A.forEach((a,i)=>a.feel(25.0,'love').look(25.2,B));D.pose(25.1,'wave').pose(26.3,'idle');B.feel(25.4,'joy').look(25.3,D).pose(25.4,'idle').hop(25.7,26.05,[0,0,-.9],{h:.3}).hop(26.1,26.5,[0,0,.75],{h:.4});S.sfx(25.1,'heart',.6).sfx(26.5,'pop',.4);
[[C,-1.25,.35],[D,-.6,-.35],[G,.72,-.2],[O,1.3,.1]].forEach(([a,x,z])=>a.slide(26.1,26.5,[x,0,z]).turn(26.4,0).look(26.6,'cam').feel(26.6,'joy').pose(26.7,'cheer').pose(29.7,'idle'));B.look(26.6,'cam').pose(26.75,'cheer').pose(29.7,'idle');S.sfx(26.6,'tick',.5).sfx(26.9,'tick',.5);snap(27.2);S.sfx(27.6,'tada',.6);
// 29.6 one more! ... with a guest
S.sfx(29.8,'tick',.5).sfx(30.3,'tick',.5).sfx(30.8,'tick',.5);[...A,B].forEach((a,i)=>a.feel(29.8,'love').pose(30.2+i*.05,['wave','cheer','point','cheer','wave'][i]).look(33.2,'cam').feel(33.4,'neutral').feel(34.2,'scared'));snap(31.2);
const MON=new THREE.Group();Sc.add(MON);const dk=mat('#1d5b3f',{roughness:.7});const hd=sph(1.5,dk,[0,0,0],MON);hd.scale.set(1.05,1,.6);for(const k of[-1,1]){sph(.42,mat('#fff',{roughness:.2}),[k*.52,.25,.75],MON);sph(.2,mat('#141414',{roughness:.1}),[k*.48,.2,1.12],MON);sph(.055,new THREE.MeshBasicMaterial({color:'#fff'}),[k*.48+.07,.28,1.3],MON);const h=sph(.3,dk,[k*.95,1.15,0],MON)}const mo=mesh(new THREE.TorusGeometry(.62,.07,12,30,Math.PI),mat('#0c2b1d'),[0,-.28,.86],MON);mo.rotation.z=Math.PI;for(let i=0;i<4;i++){box(.13,.16,.06,.02,mat('#fff'),[-.33+i*.22,-.78+Math.abs(i-1.5)*.05,.86],MON)}S.each(t=>{MON.visible=t>=31.2;MON.position.set(.0,1.72,-2.15);MON.rotation.z=.06});S.sfx(32.3,'boing',.4).sfx(32.4,'drum',.5).sfx(33.4,'wrong',.4).sfx(34.2,'alert',.5);
const rg2=mesh(new THREE.TorusGeometry(1.0,.05,12,50),am,[0,1.95,1.0],Sc);rg2.renderOrder=902;S.each(t=>{const u=clamp((t-32.4)/.25);rg2.visible=t>32.4;rg2.position.set(0,1.78,0);rg2.scale.setScalar(ease.out(u)*(1.18+.05*Math.sin(t*9)))});
const m=(t,d,x=0,y=1.45,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.15});m(0,8.6,0,1.55);m(2.95,8.6,0,1.5,.01);m(5.65,7.8,0,1.4,.01);m(9.15,8.6,0,1.5,.01);m(11.45,8.2,0,1.45,.01);m(14.6,8.6,0,1.5,.6);m(19.25,7.6,0,1.4,.01);m(21.2,8.8,0,1.55,.6);m(23.4,7.4,0,1.35,.8);m(26.0,8.6,0,1.5,.6);
S.cap(.05,1.4,'*Photo* time!',{size:130}).cap(1.5,2.9,'*3... 2... 1...*',{size:125}).cap(3.2,4.0,'*Cute!*',{size:145}).cap(4.2,5.55,'*Who* is that?',{size:125}).cap(5.7,6.7,'*WHO?!*',{size:160}).cap(6.8,8.0,'*Nobody* there',{size:120}).cap(9.7,11.3,'It’s *closer!*',{size:135}).cap(11.45,12.8,'*AAAH!*',{size:170}).cap(13.4,15.0,'*Watch* the curtain',{size:105}).cap(16.8,19.0,'*HI!!!*',{size:180}).cap(19.35,20.5,'*In FRONT?!*',{size:135}).cap(20.8,22.4,'It’s *moving...*',{size:125}).cap(23.7,25.0,'Can I *join?*',{size:130}).cap(25.1,26.3,'*Of course!*',{size:135}).cap(27.6,29.5,'*Perfect!*',{size:145}).cap(29.7,31.0,'*One more!*',{size:135}).cap(32.5,34.0,'Then who’s *THAT?*',{size:105}).cap(34.2,36,'*RUN!*',{size:180});S.caps.forEach(k=>k.y=200);
S.song('playful',0,2.9).song('sneaky',5.9,9.0).song('spooky',13.0,16.1).song('spooky',19.8,22.5).song('playful',25.2,29.5).song('spooky',32.4,35.8);
S.play();
