// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'snow',time:'day',exposure:.95,meta:{title:'The Penguin Took a SKATEBOARD Down the Stairs 🐧🛹',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:12.9,thumbText:'*OH NO*',description:'',tags:[]}});
const Sc=S.scene,N=8,SD=.55,SH=.34,TOPY=N*SH,TZ=-N*SD-.45;
for(let i=0;i<N;i++){const h=(i+1)*SH;box(3.3,h,SD+(i===N-1?1.6:0),.03,mat(i%2?'#ff8f6b':'#ffb08f',{roughness:.7}),[0,h/2,-(i+.5)*SD-(i===N-1?.8:0)],Sc)}
for(const k of[-1,1]){for(let i=0;i<N;i+=2)cyl(.05,.05,.8,mat('#fff'),[k*1.55,(i+1)*SH+.4,-(i+.5)*SD],Sc);const r=cyl(.07,.07,Math.hypot(N*SD,N*SH),mat('#5b8def'),[k*1.55,TOPY/2+.95,-N*SD/2],Sc);r.rotation.x=-Math.atan2(SD,SH)}
const stair=z=>z>=0?0:Math.min(N,Math.ceil(-z/SD))*SH,smooth=z=>z>=.25?0:clamp((-z+.25)*SH/SD,0,TOPY+.05);
PROPS.pillow=()=>{const g=new THREE.Group();const s=sph(.62,mat('#ff9ecb',{roughness:.9}),[0,.16,0],g);s.scale.set(1,.27,1.15);return{g,h:.32}};
PROPS.board=()=>{const g=new THREE.Group();const b=box(.62,.08,1.5,.04,mat('#7b3ff2',{roughness:.4}),[0,.24,0],g);for(const z of[-.5,.5])for(const x of[-.22,.22]){const w=cyl(.1,.1,.09,mat('#ffd23f'),[x,.1,z],g);w.rotation.z=Math.PI/2}return{g,h:.28}};
const D=S.add('dog',{at:[0,TOPY,TZ],scale:.82}),pil=S.add('pillow',{at:[0,TOPY,TZ]}),C=S.add('cat',{at:[-.9,TOPY,TZ-.5],scale:.82,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),bx=S.add('box',{at:[-9,0,0],w:1.0,h:.6,d:1.3,color:'#cf9a62',open:true}),P=S.add('penguin',{at:[.95,TOPY,TZ-.6],scale:.82}),B=S.add('board',{at:[-9,0,0]}),H=S.add('hamster',{at:[1.55,0,1.9],scale:.62,face:-.5}),pod=S.add('podium',{at:[1.55,0,1.15],text:'?',color:'#ff5a6e'});pod.scale(0,.62,.01);H.place(0.001,[1.55,.78,1.1]);
// going down the stairs: bumps on every step, or smooth
const runs=[];const down=(A,t0,t1,to,o={})=>{A.slide(t0,t1,to,{e:'lin'});runs.push({A,t0,t1,z0:o.z0??TZ,z1:to[2],...o})};
S.each(t=>{for(const r of runs)if(t>=r.t0&&t<r.t1){const u=ease[r.e||'in']((t-r.t0)/(r.t1-r.t0))*.6+((t-r.t0)/(r.t1-r.t0))*.4,z=lerp(r.z0,r.z1,u),g=r.A.rig.g,f=((-z/SD)%1+1)%1;let y;if(r.smooth)y=smooth(z);else{y=stair(z)+(z<0?Math.sin((1-f)*Math.PI)*.2:0);g.rotation.x=(z<0?.28+Math.sin(f*6.28)*.17:0);g.rotation.z=Math.sin(z*7)*.09}g.position.set(lerp(r.x0??0,r.x1??0,u),y+(r.dy||0),z)}});
const bumps=(t0,t1,v=.45)=>{for(let i=0;i<N;i++){const k=(i+.8)/(N+1.5);S.sfx(t0+(t1-t0)*(.12+.88*Math.pow(k,.72)),i%2?'thud':'click',v)}};
H.feel(0,'happy').look(0,D);C.feel(0,'happy').look(0,D);P.feel(0,'happy').look(0,D);
// 1: dog on a pillow
down(D,.1,2.1,[0,0,1.0],{dy:.2});down(pil,.1,2.1,[0,0,1.0]);D.pose(0,'sit').feel(0,'joy').feel(.9,'scared');bumps(.1,2.1);S.sfx(.2,'bark',.6);
D.hop(2.12,2.8,[-1.3,0,1.25],{h:.7,sfx:false}).pose(2.1,'panic').feel(2.1,'shock').pose(2.8,'sit').feel(3.0,'strain').turn(2.9,.4).look(3.4,H);S.sfx(2.8,'bigthud',.6).fx(2.8,'dust',[-1.3,.2,1.25]);pil.hop(2.12,2.9,[-3.6,0,1.2],{h:.8,sfx:false});pil.hide(3);
pod.set(3.7,'3');S.sfx(3.7,'wrong',.6);H.feel(3.6,'neutral').pose(3.6,'tap').pose(4.2,'idle').look(3.6,'cam');D.feel(4.0,'sad');
// 2: cat in a box
pod.set(5.3,'?');bx.place(4.9,[0,TOPY,TZ]);C.place(4.9,[0,TOPY,TZ]).feel(5,'smug').pose(4.9,'sit').look(5,'cam');H.look(5.2,C).feel(5.2,'happy');D.look(5.2,C).feel(5.2,'neutral');S.sfx(5.0,'pop',.4);
down(C,5.7,7.6,[0,0,1.1],{dy:.12});down(bx,5.7,7.6,[0,0,1.1]);bumps(5.7,7.6);C.feel(6.6,'shock');S.sfx(6.5,'meow',.7);
C.hop(7.62,8.3,[.15,0,1.75],{h:1.1,sfx:false}).pose(7.6,'panic').pose(8.3,'sit').turn(8.3,0);bx.hop(7.62,8.5,[.15,2.0,1.75],{h:1.0,sfx:false});S.each(t=>{const g=bx.rig.g;if(t>7.62&&t<10.9){const u=clamp((t-7.62)/.88);g.rotation.z=u*Math.PI;g.scale.setScalar(.92);g.position.y=lerp(g.position.y,1.62,u);if(t>8.5)g.position.y=1.62+Math.abs(Math.sin((t-8.5)*9))*.12*Math.exp(-(t-8.5)*3)}});S.sfx(8.3,'thud',.6).sfx(8.5,'pop',.6);C.feel(8.5,'neutral').look(8.6,'cam');
pod.set(9.2,'5');S.sfx(9.2,'ding',.6);H.look(9.0,'cam').feel(9.2,'smug');C.walk(10.2,10.9,[-.6,0,1.45]);bx.hide(10.2);S.sfx(10.2,'pop',.3);C.turn(10.9,.3);
// 3: penguin. The skateboard leaves without him
pod.set(10.9,'?');P.place(10.9,[0,TOPY,TZ-.35]);B.place(10.9,[0,TOPY,TZ+.35]);H.look(11,P).feel(11,'happy');C.look(11,P).feel(11,'shock');D.look(11,P).feel(11,'shock');P.feel(11,'focus').look(11,B).look(12.0,'cam').feel(12.0,'smug').pose(12.0,'wave').pose(12.7,'idle').look(12.8,B);
S.sfx(13.1,'click',.6).sfx(13.15,'roll',.6,0,2);down(B,13.2,15.0,[0,0,1.6],{z0:TZ+.35});bumps(13.2,15.0,.6);P.feel(13.3,'shock').pose(13.3,'panic');B.slide(15.0,15.8,[5,0,2.6]).hide(15.9);S.sfx(15.8,'splash',.0);H.look(13.4,B);C.look(13.4,B);D.look(13.4,B);
P.pose(14.8,'idle').feel(15.0,'neutral').look(15.2,[4,0,3]).look(16.2,'cam');H.look(16,P);C.look(16,P);D.look(16,P);S.sfx(16.3,'tick',.4).sfx(16.8,'tick',.4).sfx(17.3,'tick',.4);P.pose(17.2,'shrug').feel(17.2,'neutral').pose(18.1,'stretch').feel(18.1,'focus');
// belly slide: this is what penguins are for
P.hop(18.7,19.2,[0,TOPY,TZ+.3],{h:.55,sfx:false});down(P,19.2,21.4,[.35,0,1.5],{z0:TZ+.3,smooth:1,x1:.35});S.sfx(18.7,'boing',.5).sfx(19.2,'whoosh',.7).sfx(19.9,'whoosh',.5).sfx(20.6,'whoosh',.6);P.feel(19.0,'joy').pose(18.7,'fly');
P.slide(21.4,22.6,[.42,0,2.35],{e:'out'});S.sfx(21.5,'roll',.4,0,1);
S.each(t=>{if(t>18.75&&t<22.9){const g=P.rig.g,k=clamp((t-18.8)/.35)*(1-clamp((t-22.5)/.35)),sp=clamp((t-21.4)/1.1);g.rotation.order='YXZ';g.rotation.y=ease.out(sp)*Math.PI*4;g.rotation.x=1.2*k+(t>19.2&&t<21.4?.28:0)*k;g.position.y+=.22*k}else P.rig.g.rotation.order='XYZ'});
P.pose(22.6,'cheer').feel(22.6,'joy').look(22.9,'cam');S.sfx(22.7,'tada',.9);D.feel(20,'shock').feel(22.7,'joy').pose(22.7,'dance');C.feel(20,'shock').feel(22.7,'love').pose(22.7,'dance');H.feel(20,'shock').feel(22.9,'love');pod.set(23.3,'10');S.sfx(23.3,'ding',.9).fx(23.35,'confetti',[1.3,1.6,1.1]);H.pose(23.3,'dance');
// 4: the board comes back
D.pose(26,'idle').look(26.3,[4,0,2]);C.pose(26,'idle').look(26.3,[4,0,2]);H.pose(26,'idle').look(26.3,[4,0,2]);P.pose(26.0,'idle').look(26.4,[4,0,2]).feel(26.4,'neutral');
S.sfx(26.0,'roll',.6,0,1.5);B.place(26.0,[4.2,0,2.75]).show(26.01,false).slide(26.1,27.0,[1.2,0,2.75],{e:'lin'}).hop(27.0,28.4,[-.55,0,2.55],{h:2.0,sfx:false});S.each(t=>{if(t>27&&t<28.4){const u=(t-27)/1.4,g=B.rig.g;g.rotation.y=u*Math.PI*4+1.57;g.rotation.x=u*Math.PI*2}else if(t>26&&t<27)B.rig.g.rotation.y=1.57;else if(t>=28.4)B.rig.g.rotation.y=1.57});S.sfx(27.0,'whoosh',.7).sfx(27.6,'whoosh',.5).sfx(28.4,'click',.9).sfx(28.45,'thud',.5);
for(const A of[D,C,P])A.look(26.8,B).feel(27.4,'shock');H.look(26.8,B).feel(27.4,'love');pod.set(29.4,'11');S.sfx(29.4,'tada',.9).fx(29.45,'confetti',[1.3,1.6,1.1]);H.pose(29.4,'dance').feel(29.4,'joy');P.look(29.8,pod).feel(30.0,'sad').look(31.4,'cam').feel(31.4,'neutral');S.sfx(31.4,'sadtrombone',.5);
const m=(t,d,x,y,e=0,h=2.2)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,10.6,.1,1.8);m(3.0,9.0,.25,1.3,.5);m(4.9,10.6,.1,1.9,.4);m(8.7,8.8,.3,1.3,.5);m(10.9,10.0,0,2.35);m(13.3,10.6,.1,1.8,.8);m(16.0,8.4,0,2.8,.8);m(18.6,10.6,.1,1.8,.7);m(22.6,8.6,.25,1.25,.6);m(25.9,9.0,.2,1.35,.5);m(31.2,8.0,.1,1.2,.7);
S.cap(.05,2.0,'Stairs. *No rules.*',{size:122}).cap(3.7,4.8,'*3* out of 10',{size:135}).cap(5.0,6.6,'Next: *cat in a box*',{size:108}).cap(9.2,10.6,'*5.* Nice hat.',{size:130}).cap(11.0,12.9,'Uh... *skateboard?*',{size:110}).cap(13.4,15.2,'It *left without him!*',{size:105}).cap(16.2,18.0,'So now what?',{size:120}).cap(19.3,21.4,'He’s *a penguin*',{size:130}).cap(23.3,25.4,'*PERFECT 10!*',{size:145}).cap(26.2,27.6,'Wait... is that...',{size:110}).cap(29.4,31.2,'*ELEVEN?!*',{size:165}).cap(31.5,34,'Beaten by *his own board*',{size:90});S.caps.forEach(k=>k.y=290);
S.song('chase',0,2.8).song('playful',4.9,8.3).song('sneaky',10.9,13.1).song('triumph',19.2,25.8).song('playful',26.2,31.2);
S.play();
