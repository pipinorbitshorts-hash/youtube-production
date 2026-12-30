// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'living',time:'day',look:{props:false,rug:'#c98a55',wall:'#b9dcc9'},meta:{title:'WHOSE Muddy Footprints Are These?! 👣🐶',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:7.2,thumbText:'*WHO DID THIS?*',description:'',tags:[]}});
const Sc=S.scene;for(const o of[...Sc.children])if(o.geometry?.parameters?.radiusTop>2)Sc.remove(o);
for(const o of Sc.children){if(!o.isMesh)continue;const z=new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3());if(z.x>39&&z.x<41&&z.z<1)o.position.x+=10}
const fl=box(40,.02,12,.005,mat('#f3e3c6',{roughness:.6}),[6,.01,0],Sc);fl.castShadow=false;for(let i=-10;i<30;i++)box(.025,.004,12,.001,mat('#dcc59c'),[i*.9,.022,0],Sc).castShadow=false;
// muddy prints
const mud=new THREE.MeshLambertMaterial({color:'#6b3f22',side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2});
const print=(x,z,s,a,par=Sc)=>{const g=new THREE.Group();g.position.set(x,.028,z);g.rotation.y=a;par.add(g);const c=(px,pz,rx,rz)=>{const m=mesh(new THREE.CircleGeometry(1,28),mud,[px*s,0,pz*s],g);m.rotation.x=-Math.PI/2;m.scale.set(rx*s,rz*s,1);m.castShadow=false};c(0,.2,.25,.36);c(0,-.36,.19,.2);return g};
// steps go right (+x). sizes: small, medium, huge
const row=[];const line=(x0,x1,n,s,z=.55)=>{for(let i=0;i<n;i++)row.push(print(lerp(x0,x1,i/(n-1)),z+(i%2?1:-1)*.3*Math.sqrt(s),s,Math.PI/2))};
line(-1.9,1.9,7,.62);line(3.1,6.3,5,1.0);line(7.7,11.2,4,1.7);
// then up the wall, across and down again
const wall=new THREE.Group();Sc.add(wall);const wp=(x,y,a,s=1.1)=>{const g=print(0,0,s,0,wall);g.position.set(x,y,-4.43);g.rotation.set(Math.PI/2,0,0,'ZXY');g.rotation.z=a};
row.push(print(12.1,-.6,1.5,Math.PI*.8),print(12.9,-1.9,1.3,Math.PI*.9),print(13.0,-3.2,1.2,Math.PI));
wp(12.7,1.0,0);wp(13.3,1.9,0);wp(12.8,2.9,-.2);wp(13.6,3.7,-.8);wp(14.4,3.5,-1.57);wp(15.2,3.9,-1.6);wp(15.9,3.3,-2.3);wp(16.0,2.3,-3.0);wp(16.7,1.4,-3.14);
row.push(print(16.4,-3.2,1.2,0),print(17.0,-2.1,1.3,.2),print(17.0,-.9,1.4,.5));
// biscuits on a low table, and the owner of the prints
const TX=19.3;box(1.7,.12,1.1,.04,mat('#b8703a'),[TX+.95,.72,-1.2],Sc);for(const x of[-.7,.7])for(const z of[-.4,.4])cyl(.06,.06,.7,mat('#9c5c2e'),[TX+.95+x,.35,-1.2+z],Sc);const jar=cyl(.46,.46,.85,mat('#ffffff',{transparent:true,opacity:.5,roughness:.15}),[TX+.95,1.21,-1.2],Sc);const jl=cyl(.48,.48,.12,mat('#ff5a6e'),[TX+.95,1.7,-1.2],Sc);jl.rotation.z=.0;label('BISCUITS',.7,.2,{color:'#ff5a6e',par:Sc,pos:[TX+.95,1.15,-.73]});const crumbs=[];for(let i=0;i<9;i++)crumbs.push(sph(.045,mat('#d99a55'),[TX+.3+(i*.37)%1.5,.05,-.35+(i*.23)%.6],Sc));
const boot=(s,c)=>{const g=new THREE.Group();g.scale.setScalar(s);Sc.add(g);const m=mat(c,{roughness:.4}),so=mat('#3b2a22',{roughness:.8});const f=sph(.42,m,[0,.34,.32],g);f.scale.set(.95,.75,1.3);cyl(.37,.36,.95,m,[0,.75,-.12],g);const r=mesh(new THREE.TorusGeometry(.37,.06,14,40),mat('#fff'),[0,1.22,-.12],g);r.rotation.x=Math.PI/2;const q=box(.8,.14,1.35,.06,so,[0,.07,.2],g);const d=cyl(.32,.32,.02,mat('#2a1d18'),[0,1.225,-.12],g);d.castShadow=false;return g};
const bL=boot(1.15,'#ff4d4d'),small=boot(.36,'#3f9dff'),med=boot(.62,'#ffd23f');
const H=S.add('hamster',{at:[TX,1.0,.3],scale:.56}),D=S.add('dog',{at:[-1.25,0,-.75],scale:.85}),C=S.add('cat',{at:[-.1,0,-.95],scale:.8,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),P=S.add('penguin',{at:[-30,0,0],scale:.88}),Bk=S.add('biscuit',{at:[TX,0,0],s:.55});
// 1 small ones
D.feel(0,'shock').look(0,[-.6,0,.6]).turn(0,.3,.01).pose(0,'sniff').feel(1.4,'neutral').look(1.6,'cam').pose(1.6,'idle').feel(1.7,'smug');C.feel(0,'neutral').look(0,[.4,0,.6]).look(1.4,D).feel(2.0,'smug');S.sfx(.1,'alert',.5).sfx(.5,'puff',.3).sfx(.9,'puff',.3);
const go=(A,t0,t1,x,z)=>A.walk(t0,t1,[x,0,z],{e:'lin'});
go(D,2.6,4.4,3.7,-.8);go(C,2.8,4.6,5.0,-1.0);D.turn(4.5,.3,.2).look(4.5,[4.6,0,.5]).feel(4.6,'neutral').look(5.4,C).feel(5.4,'shock');C.turn(4.7,-.1,.2).look(4.7,[4.8,0,.5]).feel(4.8,'neutral').look(5.5,D);S.sfx(5.0,'drum',.4);
go(D,6.3,8.0,8.35,-.95);go(C,6.45,8.1,10.0,-1.05);D.turn(8.1,.2,.2).look(8.1,[9.3,0,.5]).feel(8.1,'shock').emote(8.2,'!',.6).pose(8.9,'tremble');C.turn(8.2,-.1,.2).look(8.2,[9.4,0,.5]).feel(8.2,'shock').emote(8.3,'!',.6).look(9.2,D);S.sfx(8.1,'bigthud',.6).sfx(8.7,'drum',.6).sfx(9.2,'drum',.6);
C.feel(9.6,'smug');D.feel(9.9,'scared').look(9.9,C);
// one of them hops into a print to compare
C.hop(10.0,10.45,[9.35,.0,.85],{h:.5}).pose(10.5,'sit').turn(10.45,0,.15).look(10.7,'cam').feel(10.7,'shock');S.sfx(10.7,'tick',.5);
// up the wall
C.pose(11.5,'idle').turn(11.5,null,.1);go(C,11.6,13.0,13.9,.3);D.pose(11.4,'idle').turn(11.4,null,.1);go(D,11.5,13.0,12.4,.55);D.turn(13.0,2.5,.25).look(13.1,null).feel(13.1,'shock');C.turn(13.0,-2.6,.25).look(13.1,null).feel(13.1,'shock');S.sfx(13.2,'rise',.45,0,1.2);S.each(t=>{const k=clamp((t-13.3)/.5)*(1-clamp((t-15.8)/.3));if(k>0)for(const A of[D,C])A.rig.g.rotation.x-=.22*k});
D.turn(15.3,0,.3).look(15.4,'cam').feel(15.4,'neutral');C.turn(15.4,0,.3).look(15.5,'cam').feel(15.5,'neutral');S.sfx(15.5,'tick',.5);
// the trail ends at the biscuits
D.turn(16.2,null,.1).pose(16.2,'sneak');C.turn(16.2,null,.1).pose(16.2,'sneak');D.walk(16.3,18.2,[TX-1.55,0,.55],{e:'lin'});C.walk(16.4,18.3,[TX-1.0,0,1.65],{e:'lin'});D.feel(16.3,'scared').turn(18.3,.75,.2).look(18.3,[TX+.6,.8,.1]);C.feel(16.3,'focus').turn(18.4,.9,.2).look(18.4,[TX+.6,.8,.1]);
const BM=t=>{const n=[18.7,19.35,20.0,20.65];let y=0;for(const a of n)if(t>a-.4&&t<a)y=Math.sin((t-a+.4)/.4*Math.PI)*.45;return y};
S.each(t=>{const x=kf(t,[[18.3,TX+1.55],[18.7,TX+1.25],[18.95,TX+1.25],[19.35,TX+.95],[19.6,TX+.95],[20.0,TX+.8],[20.25,TX+.8],[20.65,TX+.7]]);const tip=t>21.4&&t<22.2?Math.sin((t-21.4)*24)*.1:0;const w=t>=30.3;bL.visible=!w;bL.position.set(x,.03+BM(t),.05);bL.rotation.set(0,-.5,tip,'XYZ');small.visible=med.visible=t>=24.6&&!w;const k=ease.back(clamp((t-24.6)/.3)),k2=ease.back(clamp((t-25.0)/.3));med.position.set(TX+1.2,.03,1.35);med.rotation.y=-.3;med.scale.setScalar(.62*Math.max(.01,k));small.position.set(TX+.35,.03,1.75);small.rotation.y=-.2;small.scale.setScalar(.36*Math.max(.01,k2));
 const up=ease.back(clamp((t-22.2)/.35));if(t>=18&&t<27.0){H.rig.g.visible=t>22.2;H.rig.g.position.set(x+.02,.42+up*.72,-.08)}});
for(const a of[18.7,19.35,20.0,20.65]){S.sfx(a,'bigthud',.9).shake(a,.05,.2)}D.pose(18.75,'scared').feel(18.7,'shock');C.pose(19.4,'scared').feel(19.35,'shock');S.sfx(21.4,'squeak',.4).sfx(21.8,'squeak',.45).sfx(22.2,'pop',1);
H.turn(20,-.35,.01).feel(22,'joy').look(22.3,'cam').look(23.0,D).feel(23.2,'neutral').feel(24.3,'happy');Bk.place(22.0,[TX+.7,1.55,.42]);S.each(t=>{Bk.rig.g.visible=t>22.25&&t<27;if(t>22.25&&t<27){const g=H.rig.g.position;Bk.rig.g.position.set(g.x-.1,g.y+.02,g.z+.42);Bk.rig.g.rotation.set(0,-.35,0)}});for(const t of[23.4,23.7,24.0])S.sfx(t,'snap',.45);
D.pose(22.5,'idle').feel(22.6,'neutral').look(22.6,H);C.pose(22.6,'idle').feel(22.7,'neutral').look(22.7,H).look(23.6,'cam');S.sfx(24.65,'pop',.7).sfx(25.05,'pop',.7).sfx(25.4,'ding',.6);D.look(24.8,[TX+1,.4,1]).feel(25.2,'shock').look(26.2,H).feel(26.4,'smug');C.look(24.9,[TX+.5,.3,1.4]).feel(25.4,'shock').look(26.2,D).feel(26.5,'smug');
// how he did the wall
H.place(26.99,[TX,.0,-1]).hide(27.0);
S.each(t=>{if(t>=27&&t<30.3){const u=clamp((t-27.15)/2.7),n=Math.floor(u*6),f=(u*6)%1,y=lerp(.6,3.3,(n+ease.io(clamp(f/.6)))/6.0);bL.visible=true;bL.position.set(14.3,y,-4.35+Math.sin(clamp(f/.6)*Math.PI)*.35);bL.rotation.set(Math.PI/2,0,Math.PI,'ZYX');small.visible=med.visible=false;H.rig.g.visible=true;H.rig.g.position.set(14.3,y-.42,bL.position.z+1.15);H.rig.g.rotation.set(0,0,0)}});for(let i=0;i<6;i++)S.sfx(27.4+i*.45,i%2?'pop':'squeak',.55);
D.place(27,[13.2,0,-1.0]).pose(27,'idle').feel(27,'shock').turn(27,2.4,.01).look(27,null);C.place(27,[15.3,0,-.9]).pose(27,'idle').feel(27,'shock').turn(27,-2.5,.01).look(27,null);S.each(t=>{if(t>=27&&t<30.3)for(const A of[D,C])A.rig.g.rotation.x-=.22});
// next morning: somebody else finds the trail
P.place(30.3,[-1.2,0,-.6]).feel(30.3,'shock').look(30.3,[-.5,0,.6]).turn(30.3,.2,.01).look(31.4,'cam').feel(31.4,'neutral').look(32.3,[.8,0,.6]);S.sfx(30.4,'alert',.5);
const W2=[bL,med,small];S.each(t=>{if(t>=30.3){bL.visible=med.visible=small.visible=false;H.rig.g.visible=false}});
D.place(30.3,[7,0,-1]).walk(32.4,33.4,[2.6,0,-1.6]).walk(33.4,34.0,[1.3,0,-1.2]).turn(34.0,-.1,.15).feel(32,'smug').look(33.6,'cam');const db=boot(.62,'#ffd23f'),cb=boot(.62,'#3f9dff');S.each(t=>{const on=t>=32.4;db.visible=cb.visible=on;if(on){const g=D.rig.g.position;db.position.set(g.x-.0,g.y+1.22,g.z+.05);db.rotation.set(0,D.rig.g.rotation.y,0);cb.visible=false}});S.sfx(33.4,'squeak',.5).sfx(34.1,'ding',.5);
const m=(t,d,x,y,e=0,h=5.0)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,6.4,0,.75);m(2.8,7.2,4.6,.9,1.7);m(6.4,7.8,9.3,.95,1.7);m(11.6,8.4,13.4,1.2,1.3);m(13.4,8.8,14.3,2.35,.9,1.6);m(15.3,8.4,13.4,1.2,.6);m(16.4,7.6,TX-.1,1.1,1.7);m(22.1,6.6,TX+.1,1.15,.4);m(27.0,8.0,14.3,2.0,0,2.2);m(30.3,7.2,0,.85);
S.cap(0,2.5,'*WHOSE* are these?',{size:122}).cap(4.6,6.2,'They got *bigger*',{size:115}).cap(8.1,9.8,'*A LOT* bigger',{size:135}).cap(10.6,11.8,'Oh no.',{size:160}).cap(13.2,15.4,'*UP THE WALL?!*',{size:118}).cap(16.6,18.3,'He’s at *the biscuits*',{size:98}).cap(18.7,20.8,'*STOMP. STOMP.*',{size:122}).cap(22.3,24.3,'*HIM?!*',{size:185}).cap(24.7,26.8,'He has *every size*',{size:110}).cap(27.2,30.1,'And they *STICK*',{size:125}).cap(30.4,33.2,'*WHOSE* are these?',{size:122}).cap(33.5,35,'No idea.',{size:145});S.caps.forEach(k=>k.y=290);
S.song('sneaky',0,8.0).song('sneaky',11.6,13.1).song('spooky',16.4,20.8).song('playful',22.4,30.2).song('sneaky',30.5,35);
S.play();
