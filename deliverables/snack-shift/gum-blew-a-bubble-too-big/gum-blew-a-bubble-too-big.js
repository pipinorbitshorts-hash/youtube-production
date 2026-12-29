// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:36,set:'park',time:'day',exposure:.82,captions:[],meta:{title:'Gum Blew a Bubble Too Big 🎈 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:19.6,thumbText:'*DON’T MOVE*',description:'',tags:[]}});
const Sc=S.scene,SKY=60;
function gum(){const g=new THREE.Group(),m=mat('#ff7fb8',{roughness:.28});box(.92,.84,.7,.24,m,null,g);box(.96,.3,.74,.12,mat('#fff',{roughness:.5}),[0,-.3,0],g);for(let i=0;i<5;i++)box(.09,.31,.745,.02,mat('#5ad0c0'),[-.36+i*.18,-.3,0],g);return{g,f:face(g,{y:.12,z:.35,s:.95}),hh:.46}}
AR.gum=[.47,-.05,'#ff7fb8'];CAST.gum=snack(gum);
const G=S.add('gum',{at:[0,0,.1],scale:1.1}),D=S.add('donut',{at:[-1.2,0,-.3]}),H=S.add('chips',{at:[1.25,0,-.4],scale:.95}),B=S.add('gummy',{at:[9,0,0],scale:1.0});const pals=[D,H,B];
// ---- the bubble
const bm=new THREE.MeshStandardMaterial({color:'#ff86bf',transparent:true,opacity:.74,roughness:.32,envMapIntensity:.35,emissive:'#ff5fa8',emissiveIntensity:.18,depthWrite:false}),bub=mesh(new THREE.SphereGeometry(1,48,32),bm,null,Sc);bub.castShadow=true;bub.renderOrder=3;const hi=sph(.13,new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.85}),[-.42,.5,.72],bub);hi.scale.set(1.5,1,.4);hi.rotation.z=.6;hi.castShadow=false;const neck=mesh(new THREE.ConeGeometry(.16,.5,20),mat('#ff8fc4',{roughness:.2}),null,Sc);
const R=t=>kf(t,[[0,.05],[.15,.08],[1.05,.36],[1.35,.38],[1.36,0],[3.0,0],[3.1,.1],[4.2,.62],[5.6,.95],[7.4,1.35],[13.2,1.5],[23.95,1.5],[24.0,0]]);const upK=t=>ease.io(clamp((t-4.7)/1.4));
// how high Gum is, and everybody hanging underneath
const LIFT=t=>t<13.2?kf(t,[[7.0,0],[8.0,.35],[8.9,.75],[9.2,.55],[10.0,1.35],[10.3,1.15],[11.2,2.4],[11.5,2.2],[13.2,5.6,'in']]):0;
const chain=[[D,8.9,1.02],[H,10.05,2.08],[B,11.25,3.2]];
S.each(t=>{const g=G.rig.g,air=t>7.0&&t<24.9;const sky=t>=13.2&&t<29.2;const sw=air?Math.sin(t*1.7)*.12:0;
 let y=t<13.2?LIFT(t):sky?SKY+1.2+(t<24.9?Math.sin(t*1.3)*.1:0):null;if(y!==null&&t>7.0){g.position.y=y;g.position.x=sw;g.rotation.z+=sw*.6}
 chain.forEach(([a,s,d],i)=>{if(t<s||t>=29.2)return;const q=a.rig.g;if(t<13.2||sky){const k=clamp((t-s)/.2);q.position.set(lerp(q.position.x,sw+Math.sin(t*1.7-.5*(i+1))*.14*(t<24.9?1:.3),k),Math.max(t<13.2?0:-99,y-d*(t>25.6?1:1)),.1);q.rotation.z+=Math.sin(t*1.7-.6*(i+1))*.12}});
 if(t>=25.6&&t<29.2){[G,D,H,B].forEach((a,i)=>{const q=a.rig.g,u=t-25.6;q.position.x=[0,-.95,.95,-.1][i]*clamp(u*2)+Math.sin(t*6+i)*.08;q.position.y=SKY+[1.6,.6,-.3,-1.6][i]+Math.sin(t*5+i*2)*.12;q.rotation.z=Math.sin(t*5+i)*.5+u*(i%2?2.2:-2.6)})}
 const r=R(t),k=upK(t),p=g.position;bub.visible=neck.visible=r>.02;const w=t>18.6&&t<24?1:0;const wob=.03*Math.sin(t*9)+(TAP.reduce((a,h)=>{const u=t-h;return u>0&&u<.6?a+.07*Math.sin(u*30)*Math.exp(-u*6):a},0));bub.scale.set(r*(1-wob),r*(1+wob),r*(1-wob));
 const fx=0,fy=lerp(.42,1.18+r,k),fz=lerp(.42+r,.1,k);bub.position.set(p.x+fx,p.y+fy,p.z+fz);neck.scale.setScalar(clamp(r*2.2));neck.position.set(p.x,p.y+lerp(.42,1.12,k),p.z+lerp(.45,.1,k));neck.rotation.set(lerp(-Math.PI/2,Math.PI,k),0,0)});
const TAP=[20.1,20.9,21.6];
// ---- sky: clouds that drift, then rush past
const cl=[...Array(12)].map((_,i)=>{const g=new THREE.Group();Sc.add(g);const m=mat('#fff',{roughness:1,emissive:'#dfeeff',emissiveIntensity:.25});for(let j=0;j<5;j++){const s=sph(.55+.25*((i+j)%3),m,[(j-2)*.62,.18*((j*i)%3),0],g);s.castShadow=false}g.scale.setScalar(.5+.22*(i%3));return g});
S.each(t=>cl.forEach((g,i)=>{g.visible=t>=13.2&&t<29.2;const run=t<25.6?t*.12:25.6*.12+(t-25.6)*13;const sp=26;const y=((i*2.17+run)%sp+sp)%sp-13;g.position.set(((i*3.7)%9)-4.5+Math.sin(t*.2+i)*.3,SKY+y,-3.5-(i%4)*1.4+(i%5===0&&t>25.6?5.2:0))}));
// ---- a bird with a very pointy beak
const bird=new THREE.Group();Sc.add(bird);{const b=mat('#4aa8ff',{roughness:.6});sph(.3,b,[0,.3,0],bird);sph(.2,mat('#fff'),[-.06,.22,.16],bird).scale.set(1,1,.7);for(const k of[-1,1]){sph(.07,mat('#fff'),[-.14+k*.09,.42,.24],bird);sph(.038,mat('#15151f'),[-.16+k*.09,.42,.3],bird)}}const beak=mesh(new THREE.ConeGeometry(.065,.42,14),mat('#ffb02e',{roughness:.4}),[-.42,.3,.12],bird);beak.rotation.z=Math.PI/2;const wings=[-1,1].map(k=>{const w=new THREE.Group();w.position.set(.05,.36,k*.22);bird.add(w);const m=sph(.2,mat('#2f86e0'),[0,0,k*.16],w);m.scale.set(.8,.2,1.1);return w});for(const k of[-1,1])cyl(.015,.015,.14,mat('#ffb02e'),[.02,.02,k*.08],bird);bird.scale.setScalar(1.25);
S.each(t=>{bird.visible=t>17.9&&t<24;const p=bub.position,r=bub.scale.y;const top=[p.x+.1,p.y+r*.99,p.z+.1];const a=ease.out(clamp((t-18.0)/1.1)),o=ease.in(clamp((t-22.4)/1.0));bird.position.set(lerp(3.2,top[0],a)-o*3.6,lerp(top[1]+2.2,top[1],a)+o*2.6,lerp(.8,top[2],a));const fl=a<1||o>0;wings.forEach((w,i)=>w.rotation.x=(i?1:-1)*(fl?Math.sin(t*40)*.9:.1));let n=0;for(const h of TAP){const u=t-h+.12;if(u>0&&u<.3)n=Math.sin(u/.3*3.14)}bird.rotation.z=n*.75;bird.rotation.y=.25});
// 0 a little bubble
G.feel(0,'focus').look(0,'cam').feel(1.36,'shock').squash(1.36,.5).feel(2.0,'joy').pose(2.0,'cheer');S.sfx(.1,'rise',.3,0,.9).sfx(1.36,'pop',1);D.feel(0,'happy').look(0,G);H.feel(0,'happy').look(0,G);D.feel(1.4,'joy');H.feel(1.4,'joy');S.fx(1.38,'splash',[0,.7,.8],10);
// 3 a big one
G.pose(2.9,'idle').feel(2.95,'strain').look(2.9,'cam');S.sfx(3.05,'rise',.4,0,1.2).sfx(4.4,'squeak',.4).sfx(5.2,'squeak',.5).sfx(6.0,'squeak',.6).sfx(4.2,'rise',.35,0,1.6);D.feel(3.8,'shock').look(3.8,bubP(1));H.feel(4.2,'shock').look(4.2,bubP(1));function bubP(y){return[0,1.2+y,.2]}
G.feel(6.4,'smug').look(6.5,'cam').feel(7.5,'neutral').look(7.6,[0,-2,1.5]).feel(8.0,'shock').pose(8.1,'panic').emote(8.0,'!',.6);S.sfx(7.1,'zip',.4).sfx(8.0,'alert',.6);
// grab on
D.look(7.8,G).hop(8.45,8.9,[0,.02,.1],{h:.5}).pose(8.9,'panic').feel(9.0,'strain').feel(9.5,'shock').look(9.5,[0,-2,1]);H.look(9.0,D).feel(9.2,'shock').hop(9.6,10.05,[0,.02,.1],{h:.5}).pose(10.05,'panic').feel(10.2,'strain').feel(10.7,'shock').look(10.7,[0,-2,1]);B.place(9.8,[2.6,0,.1]).feel(9.8,'shock').run(9.85,10.6,[.9,0,.1]).look(10.5,H).hop(10.8,11.25,[0,.02,.1],{h:.4}).pose(11.25,'panic').feel(11.3,'strain').feel(12.1,'shock').look(12.1,[0,-3,1]);S.sfx(8.9,'pop',.5).sfx(10.05,'pop',.5).sfx(11.25,'squeak',.7).sfx(11.6,'whoosh',.6);
// 13.2 up here
[G,D,H,B].forEach((a,i)=>a.pose(13.3,'idle').feel(13.3,'scared').look(13.3,[0,40,3]).feel(15.0+i*.1,'neutral').look(15.0+i*.1,'cam').feel(15.8+i*.1,'happy'));S.sfx(13.3,'whoosh',.25,0,1.4).sfx(15.7,'sparkle',.4);
[G,D,H,B].forEach((a,i)=>a.look(18.1+i*.05,[1.5,SKY+4,.5]).feel(18.9+i*.08,'shock').feel(19.6,'scared').pose(19.6,'tremble'));S.sfx(18.1,'meow',0).sfx(18.05,'squeak',.5).sfx(18.35,'squeak',.5).sfx(19.1,'pop',.35).sfx(19.1,'tick',.5);TAP.forEach(t=>S.sfx(t,'tick',.9).sfx(t+.02,'squeak',.35));S.sfx(22.4,'whoosh',.5);
[G,D,H,B].forEach((a,i)=>a.pose(22.6,'idle').feel(22.7+i*.05,'sleepy').feel(23.2,'happy').look(23.1,'cam'));S.sfx(22.8,'puff',.7).sfx(24.0,'pop',1).sfx(24.0,'snap',.9).shake(24,.1,.3).fx(24.0,'splash',[0,SKY+3.6,.4],40).fx(24.02,'stars',[0,SKY+3.4,.4]);
[G,D,H,B].forEach((a,i)=>a.feel(24.05,'neutral').look(24.3+i*.1,[0,SKY+6,1]).look(25.0,'cam').feel(25.55,'scared').pose(25.6,'panic').look(25.9,null).feel(25.9,'shock'));S.sfx(25.6,'fall',.9,0,2.6).sfx(25.65,'whoosh',.8).sfx(27,'whoosh',.6);
// 29.2 landing
G.place(29.2,[0,6.5,.2]).turn(29.2,0,.01).look(29.2,'cam').fall(29.25,29.7,[0,0,.2],{sfx:false}).pose(29.72,'stretch').feel(29.72,'asleep');S.sfx(29.7,'splash',1).sfx(29.7,'bigthud',.9).shake(29.7,.16,.5).fx(29.7,'dust',[0,.2,.9]);
S.each(t=>{if(t<29.7)return;const u=t-29.7;const b=BN.reduce((a,h)=>{const q=t-h;return q>0&&q<.8?a+.16*Math.sin(q*20)*Math.exp(-q*5):a},0);const k=Math.exp(-u*7)*Math.cos(u*24)*.18;G.rig.g.scale.x*=2.35-k-b;G.rig.g.scale.z*=1.6;G.rig.g.scale.y*=Math.max(.2,.52+k+b)});
const BN=[30.05,30.35,30.65,30.95,31.15,31.35];[[D,30.05,-.8,30.95],[H,30.35,.05,31.15],[B,30.65,.85,31.35]].forEach(([a,t,x,t2],i)=>{a.place(29.21,[x,7,-.15]).turn(29.21,0,.01).pose(29.22,'panic').look(29.21,'cam').fall(t-.5,t,[x,.5,-.15],{sfx:false}).hop(t+.01,t2,[x,.5,-.15],{h:1.9,sfx:false}).squash(t2,.5).pose(t2+.05,'idle').feel(t2,'asleep').feel(32.0+i*.1,'neutral').feel(33.0,'sleepy').look(33.0,G);S.sfx(t,'boing',.9).sfx(t2,'splash',.4)});
G.feel(31.9,'sleepy').feel(32.4,'joy').look(32.4,'cam');[D,H,B].forEach((a,i)=>a.feel(34.0,'angry').look(34.3,'cam'));S.sfx(33.95,'wrong',.6);
const gr=(t,d,y,m=0)=>S.cam(t,'mid',[0,y,0],m,{d,h:.8});gr(0,7,1.25);gr(3.0,7.6,1.5,.3);gr(5.0,8.6,1.95,.8);gr(8.2,9.2,2.2,.5);gr(9.9,10.6,2.8,.6);gr(11.3,11.6,3.3,.6);S.cam(13.2,'mid',[0,SKY+1.1,0],0,{d:11.4,h:.2});S.cam(17.6,'mid',[.1,SKY+3.5,0],.8,{d:13.2,h:.3});S.cam(24.05,'mid',[0,SKY+.6,0],.25,{d:10,h:.2});gr(29.2,8.2,1.9);S.cam(31.7,'mid',[0,1.2,0],.4,{d:7,h:.7});
S.cap(.05,1.3,'Watch *this*',{size:125}).cap(1.45,2.8,'*pop!*',{size:150}).cap(3.2,4.6,'*Bigger…*',{size:135}).cap(5.0,6.7,'*BIGGER…*',{size:160}).cap(7.6,8.9,'My *feet!*',{size:135}).cap(9.2,11.0,'*GRAB ON!*',{size:140}).cap(11.8,13.1,'…oh *no*',{size:130}).cap(15.2,17.4,'Kind of *nice*',{size:118}).cap(18.9,21.8,'Nobody *move*',{size:120}).cap(22.8,23.9,'*Phew.*',{size:140}).cap(24.0,24.6,'*POP*',{size:180}).cap(26.0,28.8,'*AAAAAAAH!*',{size:130}).cap(32.4,33.8,'“*Again?*”',{size:140}).cap(34.0,36,'*NO.*',{size:180});
S.song('playful',0,6.8).song('chase',8.4,13.0).song('calm',13.4,18.0).song('sneaky',19,22.3).song('chase',25.7,29.1).song('playful',31.9,33.9);
S.play();
