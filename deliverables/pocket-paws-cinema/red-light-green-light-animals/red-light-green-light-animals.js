// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,tex} from './_snackprops.js';
const S=story({dur:35,set:'park',time:'day',meta:{title:'RED LIGHT, Green Light... But Watch The Box 📦🐧',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:3.2,thumbText:'*DON’T MOVE*',description:'',tags:[]}});
const Sc=S.scene;
// a path that runs toward the camera, start and finish lines, a traffic light
const path=box(4.4,.03,14,.01,mat('#ecd3a4',{roughness:1}),[0,.02,-2],Sc);path.castShadow=false;
const chk=tex(512,64,(c,w,h)=>{for(let i=0;i<16;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#fff':'#22253a';c.fillRect(i*32,j*32,32,32)}});const FL=1.7;const fin=mesh(new THREE.PlaneGeometry(4.4,.5),mat('#fff',{map:chk}),[0,.045,FL],Sc);fin.rotation.x=-Math.PI/2;fin.castShadow=false;const st=mesh(new THREE.PlaneGeometry(4.4,.14),mat('#fff'),[0,.045,-6.1],Sc);st.rotation.x=-Math.PI/2;st.castShadow=false;
const TL=new THREE.Group();TL.position.set(-1.72,0,-1.1);Sc.add(TL);cyl(.07,.09,2.5,mat('#38405e'),[0,1.25,0],TL);box(.72,1.35,.4,.12,mat('#2a3050',{roughness:.5}),[0,3.0,0],TL);
const rM=new THREE.MeshBasicMaterial({toneMapped:false}),gM=new THREE.MeshBasicMaterial({toneMapped:false});for(const[m,y]of[[rM,3.3],[gM,2.7]]){const q=sph(.25,m,[0,y,.17],TL);q.scale.z=.5;q.castShadow=false}
// red periods
const RED=[[2.1,6.0],[7.8,11.9],[13.4,18.0],[21.0,22.4],[23.0,24.4]];const isRed=t=>RED.some(([a,b])=>t>=a&&t<b);
S.each(t=>{const r=isRed(t);rM.color.set(r?'#ff2f45':'#5a2030');gM.color.set(r?'#1c4a35':'#35f08a')});
RED.forEach(([a,b],i)=>{S.sfx(a,'wrong',.55);if(i<3)S.sfx(b,'ding',.55)});
const P=S.add('penguin',{at:[1.2,0,2.3],scale:.85}),D=S.add('dog',{at:[-1.0,0,-6.4],scale:.85}),C=S.add('cat',{at:[-.2,0,-6.4],scale:.85,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),B=S.add('bunny',{at:[.6,0,-6.4],scale:.85}),H=S.add('hamster',{at:[1.45,0,-6.4],scale:.62});
// a box with feet
const boxes=[];const mkBox=(k,c)=>{const g=new THREE.Group();Sc.add(g);const m=mat(c||'#cf9a62',{roughness:.9}),w=1.0*k,h=1.0*k;box(w,.05,w,.02,m,[0,h,0],g);for(const s of[-1,1]){box(w,h,.05,.02,m,[0,h/2,s*w/2],g);box(.05,h,w,.02,m,[s*w/2,h/2,0],g)}box(.2*k,h*.98,.06,.01,mat('#ecd0a2'),[0,h/2,w/2+.01],g);for(const s of[-1,1]){const e=box(.2*k,.1*k,.04,.01,new THREE.MeshBasicMaterial({color:'#241812'}),[s*.24*k,.62*k,w/2+.035],g);e.castShadow=false}return g};
const BX=mkBox(1);
// the box goes when it is red, and only then
const BZ=[[0,-6.4],[2.9,-6.4],[4.9,-5.0,'lin'],[9.0,-5.0],[11.0,-3.5,'lin'],[14.4,-3.5],[17.0,-1.9,'lin'],[20.0,-1.9],[20.9,-.9,'lin'],[22.45,-.9],[22.95,.25,'lin'],[24.45,.25],[25.3,2.05,'lin']];
const bz=t=>kf(t,BZ),moving=t=>Math.abs(bz(t+.03)-bz(t-.03))>.005;
S.each(t=>{const z=bz(t),mv=moving(t),up=t>26?ease.back(clamp((t-26)/.35)):0;const x=lerp(1.45,.35,clamp((z+1.9)/3.2));BX.position.set(x,(mv?.12+Math.abs(Math.sin(t*22))*.06:0)+up*.98,z);BX.rotation.z=mv?Math.sin(t*22)*.05:0;const g=H.rig.g;if(t<29.6){g.position.x=x;g.position.z=z-(t<26?.3:.0)}BX.rotation.x=-up*.0});
for(let t=0;t<25.4;t+=.14)if(moving(t))S.sfx(t,'step2',.16);
H.feel(0,'focus').feel(26,'joy').look(26,'cam').pose(26.1,'cheer');
// freezing: an actor's own clock stops
const freeze=(A,L)=>{const u=A.update.bind(A);A.update=(t,s)=>{const q=L.find(([a,b])=>t>=a&&t<b);if(!q)return u(t,s);const k=s.t;s.t=q[0];u(q[0],s);s.t=k}};
freeze(D,[[2.1,3.5]]);freeze(C,[[2.15,6],[7.85,8.9]]);freeze(B,[[2.05,6],[7.8,11.9],[13.45,16.2]]);
// referee: back to them on green, turns on red
P.feel(0,'happy').look(0,'cam').turn(0,-.25,.01);for(const[a,b]of RED){P.turn(a-.05,2.75,.16).look(a,null).feel(a,'focus').turn(b-.05,-.25,.2)}
// go 1
D.feel(0,'joy').run(.15,2.15,[-1.0,0,-4.3],{sfx:false});C.feel(0,'focus').run(.15,2.2,[-.2,0,-4.5],{sfx:false});B.feel(0,'joy').hop(.15,.75,[.6,0,-5.7],{h:.6,sfx:false}).hop(.8,1.45,[.6,0,-5.0],{h:.6,sfx:false}).hop(1.5,2.12,[.6,0,-4.3],{h:.6,sfx:false}).feel(1.9,'neutral');for(let t=.2;t<2.1;t+=.13)S.sfx(t,'step2',.2);S.sfx(.15,'whoosh',.4).shake(2.1,.04,.2);
D.pose(3.5,'cheer').feel(3.5,'strain').feel(4.1,'joy').pose(4.3,'dance').look(3.6,'cam');S.sfx(3.6,'squeak',.4).sfx(4.0,'squeak',.4).sfx(4.4,'bark',.6);P.pose(4.75,'point').pose(5.7,'idle');D.pose(4.9,'sad').feel(4.9,'sad').look(4.9,P);S.sfx(4.8,'alert',.7);
D.pose(6.0,'idle').walk(6.0,7.2,[-2.0,0,-2.6]).pose(7.3,'sit').feel(7.4,'neutral').turn(7.3,.4);
// go 2
C.run(6.05,7.9,[-.25,0,-2.3],{sfx:false});B.hop(6.05,6.6,[.55,0,-3.6],{h:.6,sfx:false}).hop(6.65,7.2,[.5,0,-2.9],{h:.6,sfx:false}).hop(7.25,7.8,[.5,0,-2.3],{h:.6,sfx:false});for(let t=6.1;t<7.8;t+=.13)S.sfx(t,'step2',.2);
// butterfly
const bf=new THREE.Group();Sc.add(bf);const wm=mat('#ff7ad1',{side:THREE.DoubleSide,roughness:.6,emissive:'#ff4db8',emissiveIntensity:.25});const wings=[-1,1].map(k=>{const p=new THREE.Group();bf.add(p);for(const[y,r]of[[.1,.17],[-.1,.12]]){const c=mesh(new THREE.CircleGeometry(r,24),wm,[k*r*.95,y,0],p)}return p});sph(.045,mat('#38234a'),[0,0,0],bf).scale.set(.8,3,.8);
S.each(t=>{bf.visible=t>8.0&&t<13;const u=t-8;bf.position.set(kf(t,[[8,-2.2],[9.2,-.55,'io'],[10.4,.05,'io'],[11.0,-.1],[12.6,2.6,'in']]),kf(t,[[8,2.6],[9.2,1.75,'io'],[10.4,1.7,'io'],[11.0,2.0,'out'],[12.6,3.6]])+Math.sin(t*5)*.09,-1.55);wings.forEach((w,i)=>w.rotation.y=(i?-1:1)*(.3+Math.abs(Math.sin(t*16))*.95));if(t>=8.9&&t<10.6){}});
C.look(8.9,[-.55,1.75,-1.5]).feel(8.9,'strain').look(9.6,[.1,1.7,-1.4]).pose(9.7,'tremble').feel(10.0,'love').pose(10.2,'pounce').hop(10.55,11.05,[-.1,0,-1.5],{h:.95,sfx:false}).pose(11.05,'idle').feel(11.1,'neutral').look(11.1,P).feel(11.7,'sad');S.sfx(8.3,'sparkle',.4).sfx(9.7,'tick',.4).sfx(10.1,'tick',.45).sfx(10.55,'boing',.6).sfx(10.6,'meow',.7).sfx(11.2,'alert',.7);P.pose(11.15,'point').pose(11.8,'idle');
C.walk(12.0,13.0,[-1.35,0,-1.9]).pose(13.1,'sit').turn(13.1,.4);
// go 3: bunny is caught in the air
B.feel(11.9,'joy').hop(11.95,12.5,[.4,0,-1.6],{h:.6,sfx:false}).hop(12.55,13.05,[.35,0,-1.0],{h:.6,sfx:false}).hop(13.1,13.8,[.3,0,-.4],{h:1.35,sfx:false}).feel(13.3,'shock').look(13.4,'cam').feel(16.2,'sad');for(const t of[12,12.55,13.1])S.sfx(t,'boing',.35);
const oB=B.update;B.update=(t,s)=>{oB(t,s);if(t>=16.2&&t<16.9){const g=B.rig.g;const u=clamp((t-16.2)/.5);g.position.set(.3,1.33*(1-u*u),-.7);g.visible=true}else if(t>=16.9&&t<18){B.rig.g.position.set(.3,0,-.7)}};
S.sfx(14.2,'tick',.4).sfx(14.7,'tick',.4).sfx(15.2,'tick',.45).sfx(15.7,'tick',.45).sfx(16.2,'fall',.5).sfx(16.7,'bigthud',.7).fx(16.7,'dust',[.3,.1,-.6]).sfx(17.1,'alert',.7);P.pose(17.0,'point').pose(17.8,'idle');
B.place(17.9,[.3,0,-.7]).walk(18.05,18.9,[-1.6,0,-.7]).pose(19,'sit').turn(19,.5);
// referee thinks it is over
P.feel(18.1,'joy').pose(18.2,'cheer').look(18.2,'cam').pose(19.9,'idle').feel(19.9,'neutral').look(20.2,[1.2,1,-3]);S.sfx(18.2,'tada',.7);for(const A of[D,C,B])A.look(19.4,[1.3,.6,-1.5]).feel(19.6,'shock');
P.feel(20.9,'shock');S.sfx(20.95,'alert',.6);P.feel(22.4,'neutral').look(22.5,'cam').feel(24.4,'scared').look(24.45,'cam');
for(const t of[21.4,21.9,23.4,23.9])S.sfx(t,'tick',.45);
P.pose(25.3,'panic').feel(25.3,'shock').look(25.4,[.4,.5,2.2]);S.sfx(25.35,'ding',.9).sfx(26.0,'pop',.9).sfx(26.05,'tada',.9).sfx(26.2,'squeak',.7).fx(26.05,'confetti',[.35,1.0,2.0]);P.pose(26.8,'shrug');for(const A of[D,C,B])A.pose(26.1,'dance').feel(26.1,'joy').look(26.1,[.4,.5,2.2]);
// rematch: now everyone has a box
const xs=[-1.25,-.42,.42,1.25],B4=xs.map((x,i)=>{const g=mkBox(i===3?.8:1.12,['#cf9a62','#c48c55','#d8a873','#cf9a62'][i]);g.visible=false;return g});
S.each(t=>{const on=t>=29.4;if(on){BX.visible=false;for(const A of[D,C,B,H])A.rig.g.visible=false}else BX.visible=true;B4.forEach((g,i)=>{g.visible=on;const red=t>=31.2&&t<32.9;const z=kf(t,[[29.4,-5.2],[31.2,-5.2],[32.9,-1.2,'lin'],[33.0,-1.2],[34.4,1.9,'lin'],[35,1.9]]);const mv=(t>31.2&&t<32.9)||(t>33&&t<34.4);g.position.set(xs[i],mv?.1+Math.abs(Math.sin(t*22+i))*.08:0,z+[0,.35,-.2,.5][i]*(t>31.2?1:0));g.rotation.z=mv?Math.sin(t*22+i*2)*.06:0})});
P.place(29.4,[1.45,0,2.7]).pose(29.4,'idle').feel(29.4,'neutral').look(29.4,'cam').turn(29.4,-.25,.01).feel(31.2,'strain').turn(31.15,2.75,.16).look(31.2,null).pose(31.9,'scared').turn(32.95,-.25,.16).feel(33.0,'scared').look(33.0,'cam').pose(33.0,'panic');for(let t=31.2;t<34.4;t+=.1)S.sfx(t,'step2',.2);S.sfx(29.4,'pop',.5).sfx(31.2,'wrong',.5);
RED.push([31.2,32.95]);
const m=(t,d,x,y,z,e=0,h=3.4)=>S.cam(t,'mid',[x,y,z],e,{d,h});m(0,9.6,0,.9,-2.5);m(3.4,8.4,-.4,1.0,-2.6,.5);m(5.9,9.6,0,.9,-1.9,.5);m(8.8,8.2,-.1,1.1,-1.6,.6);m(11.8,9.6,.0,1.0,-.9,.5);m(13.5,8.2,.2,1.25,-.4,.4);m(17.9,8.6,.35,1.1,.4,.5);m(20.8,8.0,.45,1.0,.6,.4);m(25.9,6.6,.45,.95,1.9,.4,2.4);m(29.4,10.4,0,.9,-1.9);m(33.0,8.6,.2,.95,.3,.7);
S.cap(0,2.0,'Move and you’re *OUT*',{size:105}).cap(2.15,3.4,'*RED LIGHT!*',{size:150}).cap(3.55,4.7,'Dog... *your tail*',{size:115}).cap(4.8,5.9,'*OUT!*',{size:180}).cap(6.05,7.7,'Green light!',{size:120}).cap(8.0,10.5,'Don’t look *at it...*',{size:108}).cap(11.1,11.9,'*OUT!*',{size:180}).cap(13.5,16.1,'Bunny... *how?!*',{size:120}).cap(16.8,17.9,'*OUT!*',{size:180}).cap(18.2,19.8,'Nobody left. *I win!*',{size:104}).cap(20.95,22.3,'Was that *box* there?',{size:104}).cap(23.0,24.3,'It got *CLOSER*',{size:122}).cap(26.05,28.0,'*THE BOX WINS!*',{size:128}).cap(28.1,29.35,'Did you *notice it?*',{size:112}).cap(29.5,31.1,'Rematch.',{size:140}).cap(31.3,32.9,'*Oh no...*',{size:150}).cap(33.1,35,'*EVERYBODY RUN*',{size:125});S.caps.forEach(k=>k.y=290);
S.song('chase',0,2.1).song('sneaky',2.6,4.6).song('chase',6,7.8).song('sneaky',8.2,10.4).song('chase',11.95,13.4).song('sneaky',18.9,25).song('triumph',26.1,29.3).song('chase',31.2,35);
S.play();
