// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'moon',meta:{title:'A MONSTER Joined the Moon Car Race 👾🏁 #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:9.6,thumbText:'*BEHIND YOU*',description:'',tags:[]}});
const Sc=S.scene;
function monster(){const g=new THREE.Group(),m=mat('#8f4dff',{roughness:.85}),b=sph(.62,m,null,g);b.scale.set(1,1.05,.85);const be=sph(.42,mat('#c9a4ff',{roughness:.9}),[0,-.2,.24],g);be.scale.z=.75;for(const k of[-1,1]){const h=mesh(new THREE.ConeGeometry(.11,.34,20),mat('#ffe08a'),[k*.32,.68,0],g);h.rotation.z=-k*.35}
 for(let i=0;i<9;i++){const a=i/9*6.283;sph(.13,m,[Math.cos(a)*.56,Math.sin(a)*.58,-.12],g)}for(const k of[-1,1]){const t=mesh(new THREE.ConeGeometry(.045,.12,12),mat('#fff'),[k*.1,-.08,.57],g);t.rotation.x=Math.PI}return{g,f:face(g,{y:.2,z:.5,s:1.35}),hh:.72}}
Object.assign(AR,{monster:[.6,-.05,'#8f4dff']});CAST.monster=snack(monster);
PROPS.rover=({c='#ff6b4a',n='1'}={})=>{const g=new THREE.Group();box(1.0,.34,1.35,.12,mat(c,{roughness:.35}),[0,.42,0],g);box(.8,.3,.12,.05,mat('#fff'),[0,.5,.7],g);label(n,.4,.28,{color:'#38456b',par:g,pos:[0,.5,.77]});box(.75,.5,.1,.05,mat(c),[0,.75,-.55],g);const w=[];for(const x of[-.55,.55])for(const z of[-.45,.45]){const q=new THREE.Group();q.position.set(x,.27,z);g.add(q);const y=cyl(.27,.27,.2,mat('#2b2d3a',{roughness:.8}),[0,0,0],q);y.rotation.z=Math.PI/2;const h=box(.22,.1,.36,.02,mat('#cfd6e2'),[0,0,0],q);w.push(q)}g.userData.w=w;return{g,h:.6}};
// distance driven. The cars stay near the middle and the moon slides past
const V=[[0,7],[8.0,7],[8.8,12],[20.5,12],[22.6,0]];const dist=t=>{let d=0;for(let i=1;i<V.length;i++){const[a,va]=V[i-1],[b,vb]=V[i];if(t<=a)break;const e=Math.min(t,b),v=va+(vb-va)*(e-a)/(b-a);d+=(va+v)/2*(e-a)}return d};
const L=44,moving=[];const put=(o,z0)=>moving.push([o,z0]);
const road=mesh(new THREE.PlaneGeometry(5.2,90),mat('#7d7aa6',{roughness:1}),[0,.015,-20],Sc);road.rotation.x=-Math.PI/2;road.castShadow=false;
for(let i=0;i<22;i++){for(const x of[-.85,.85]){const s=box(.12,.02,.9,.01,mat('#fff'),[x,.03,0],Sc);put(s,i*2)}for(const x of[-2.6,2.6])put(box(.24,.12,1,.04,mat(i%2?'#fff':'#ff5a6e'),[x,.06,0],Sc),i*2)}
for(let i=0;i<16;i++){const x=(i%2?-1:1)*(3.6+(i*7%5)*.7),r=sph(.35+(i%3)*.22,mat('#9f9cc4',{roughness:.95}),[x,.1,0],Sc);put(r,i*2.75)}
// finish arch
const FD=dist(21.3),fin=new THREE.Group();Sc.add(fin);for(const k of[-1,1])cyl(.12,.12,4,mat('#fff'),[k*2.75,2,0],fin);box(5.8,.9,.16,.05,mat('#1b1b26'),[0,3.9,0],fin);for(let i=0;i<14;i++)for(let j=0;j<2;j++)if((i+j)%2)box(.4,.42,.05,.01,mat('#fff'),[-2.6+i*.4,3.69+j*.42,.08],fin);
S.each(t=>{const d=dist(t);for(const[o,z0]of moving)o.position.z=((z0-d)%L+L)%L-L+8;const z=2.2+FD-d;fin.position.z=z;fin.visible=z<9});
const cars=[['pip',-0,'#ff8a2b','2',{}],['moonfox',-1.42,'#4fdc9a','1',{scale:.62}],['penguin',1.42,'#3fb0ff','3',{scale:.72}]];
const LZ=[t=>kf(t,[[0,.2],[4,1.0],[8.6,.6],[10,1.3],[14,.9],[18,1.5],[22.6,.4]]),t=>kf(t,[[0,1.0],[4,.2],[8.6,1.3],[12,.7],[17,1.2],[22.6,.0]]),t=>kf(t,[[0,-.3],[4,.4],[9,1.0],[13,1.3],[18,.6],[22.6,.0]])];
const [P,F,N]=cars.map(([k,x,c,n,o],i)=>{const R=S.add('rover',{at:[x,0,0],c,n}),A=S.add(k,{at:[x,0,0],...o,...(k==='pip'?{}:{})});A.rig.g.scale;S.each(t=>{const z=LZ[i](t),v=t<22.6?1:0,b=v*Math.abs(Math.sin(t*(9+i)+i))*.05,g=R.rig.g,sw=v*Math.sin(t*1.7+i*2)*.12;g.position.set(x+sw,b,z);g.rotation.y=v*Math.cos(t*1.7+i*2)*.1;g.userData.w.forEach(q=>q.rotation.x=dist(t)/.27);const a=A.rig.g;if(t<A.out){a.position.x=x+sw;a.position.y+=.42+b;a.position.z=z-.12;if(k==='pip'){a.scale.multiplyScalar(.72)}}else if(k==='pip')a.scale.multiplyScalar(.72)});A.out=1e9;return A});
S.sfx(0,'engine',.45,0,4).sfx(4,'engine',.4,0,4).sfx(8,'engine',.55,0,5).sfx(13,'engine',.5,0,5).sfx(18,'engine',.5,0,4);
P.feel(0,'joy').look(0,'cam').pose(0,'hold');F.feel(0,'focus');N.feel(0,'happy');
// the monster: rises over the horizon, then gains
const M=S.add('monster',{at:[0,-6,-18],scale:3.0});M.feel(0,'happy');
const mz=t=>kf(t,[[3.0,-17],[8.5,-9],[12,-6.2],[17.3,-4.6]]),steps=[];
S.each(t=>{const g=M.rig.g;if(t<17.4){g.position.set(Math.sin(t*1.1)*.5,kf(t,[[3.0,-5.2],[4.6,-.2]])+Math.abs(Math.sin(t*5.2))*.45,mz(t));g.rotation.z=Math.sin(t*5.2)*.09}});
for(let t=3.2;t<17.2;t+=.604)S.sfx(t,'bigthud',.3+.25*clamp((t-3)/8)).shake(t,.02+.02*clamp((t-3)/8),.2);
F.look(4.7,M).feel(5.1,'shock').look(5.6,'cam').feel(5.7,'scared');N.look(5.0,M).feel(5.3,'shock').look(5.8,'cam').feel(5.9,'scared');S.sfx(5.1,'alert',.5).sfx(5.3,'squeak',.5);
P.look(6.6,F).feel(6.6,'neutral').look(7.2,M).feel(7.6,'shock').emote(7.65,'!',.5).pose(7.7,'panic').look(8.2,'cam').feel(8.2,'scared').pose(8.7,'push').feel(8.8,'focus');M.feel(7.3,'joy').pose(7.3,'wave');S.sfx(7.7,'alert',.8);
M.pose(8.8,'cheer');
// things fall off the cars, and he picks up every one
const hel=S.add('helmet',{at:[0,-9,0]}),flg=S.add('flag',{at:[0,-9,0],text:'4',color:'#ff4d8d'});
hel.place(10.39,[1.7,1.5,.4]).hop(10.4,11.3,[.3,3.6,-6.4],{h:1.6,sfx:false,spin:1});hel.scale(0,1.0,.01).scale(10.9,2.0,.5);N.look(10.5,hel).look(11.6,M);S.sfx(10.4,'whoosh',.5).sfx(11.3,'pop',.8);
M.feel(11.4,'love');flg.place(13.39,[-1.7,.8,.2]).hop(13.4,14.3,[1.9,1.4,-5.0],{h:2.4,sfx:false,spin:1});flg.scale(0,.9,.01).scale(13.9,1.35,.4);F.look(13.5,flg).look(14.6,M).feel(14.4,'neutral').feel(15.4,'scared');S.sfx(13.4,'whoosh',.5).sfx(14.3,'pop',.8);M.feel(14.4,'joy');
P.look(11.7,M).feel(11.8,'neutral').look(12.6,'cam').feel(13,'scared').look(14.8,M).feel(14.9,'shock').look(16,'cam').feel(16.2,'scared');
// one enormous jump
M.feel(16.8,'focus').pose(16.8,'idle').feel(17.5,'joy').pose(17.5,'cheer');S.sfx(17.4,'boing',1).sfx(17.5,'whoosh',.9).sfx(18.9,'bigthud',1).shake(18.9,.16,.5);
S.each(t=>{const g=M.rig.g;if(t>=17.4){const u=clamp((t-17.4)/1.5);let z=lerp(-4.6,3.1,u),y=Math.sin(u*Math.PI)*6.6;if(t>18.9){z=kf(t,[[18.9,3.1],[21.0,2.7],[23.5,-3.2]]);y=t<21.6?Math.abs(Math.sin((t-18.9)*5.2))*.4:0}const k=t>17.9?kf(t,[[17.9,1],[18.7,.52],[22,.52],[23.5,.8]]):1;g.scale.multiplyScalar(k);g.position.set(kf(t,[[17.4,Math.sin(17.4*1.1)*.5],[18.9,0]]),y,z);g.rotation.z=t<21.6?Math.sin(t*5.2)*.07:0}});
P.look(17.6,M).feel(17.6,'shock').pose(17.6,'panic');F.look(17.6,M).feel(17.6,'shock');N.look(17.6,M).feel(17.6,'shock');
S.sfx(20.6,'tada',.9).fx(20.9,'confetti',[0,3.6,2.4]).fx(21.3,'confetti',[-1.2,3.2,1.8]);S.sfx(21.9,'squeak',.8);
S.each(t=>{const g=M.rig.g,k=g.scale.y;if(t>=11.3){hel.rig.g.position.set(g.position.x,g.position.y+3.75*k,g.position.z+.1);hel.rig.g.scale.multiplyScalar(k);hel.rig.g.rotation.set(-.15,0,g.rotation.z)}if(t>=14.3){flg.rig.g.position.set(g.position.x+1.95*k,g.position.y+1.35*k,g.position.z+.6);flg.rig.g.scale.multiplyScalar(k);flg.rig.g.rotation.set(0,0,-.12+Math.sin(t*6)*.08)}});
// he was only racing
P.pose(22.6,'idle').feel(23,'neutral').look(23.2,M).look(24.6,'cam').feel(24.6,'neutral');F.feel(23,'neutral').look(23.2,M);N.feel(23,'neutral').look(23.2,M);M.feel(22,'joy').pose(22.4,'dance');S.fx(24.0,'confetti',[0,4.6,-2.6]);
P.feel(26.2,'joy').pose(26.2,'cheer').look(26.2,M);F.feel(26.4,'joy').pose(26.4,'dance');N.feel(26.3,'joy').pose(26.3,'dance');M.pose(26.2,'cheer').feel(26.2,'love');
// one more racer
const MM=S.add('monster',{at:[0,-20,-24],scale:8,name:'mom'});MM.feel(0,'happy');S.each(t=>{MM.rig.g.position.set(1.2,kf(t,[[29.2,-14],[31.4,2.2,'out']])+(t>31.4&&t<33?Math.abs(Math.sin((t-31.4)*5))*.3:0),-22)});MM.show(29,false);
for(const t of[28.6,29.4,30.2,31.0])S.sfx(t,'bigthud',1).shake(t,.1,.35);M.pose(28.9,'idle').look(29.2,'cam').feel(29.2,'neutral').feel(30.8,'joy');for(const A of[P,F,N])A.pose(28.8,'idle').feel(28.8,'neutral').look(28.8,'cam');P.look(30.6,[1,7,-20]).feel(31.2,'shock').look(32.2,'cam').feel(32.3,'scared').pose(32.3,'panic');F.look(30.8,[1,7,-20]).feel(31.3,'shock');N.look(30.9,[1,7,-20]).feel(31.3,'shock');MM.pose(32.0,'wave').feel(32,'joy');S.sfx(32,'tada',.5);
const m=(t,d,x,y,e=0,h=1.3)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,9.8,0,1.7);m(4.2,10.6,0,2.1,1.2);m(8.6,11.2,0,2.5,.8);m(17.3,12.2,0,3.0,.5);m(20.0,12.0,0,2.6,.8);m(23.0,10.2,0,2.2,.9);m(29.6,12.4,0,3.9,1.6);
S.cap(.05,2.4,'The *Moon Grand Prix*',{size:108}).cap(3.4,5.0,'What was *that?*',{size:125}).cap(5.6,7.5,'Nobody tell *Pip*',{size:120}).cap(8.6,10.2,'*GO GO GO!*',{size:150}).cap(11.4,13.2,'He took a *helmet?*',{size:112}).cap(14.4,16.6,'...and *number 4?*',{size:115}).cap(17.6,19.0,'*AAAAAH!*',{size:165}).cap(20.9,22.8,'*FINISH!*',{size:160}).cap(23.4,26.0,'He was *in the race*',{size:112}).cap(26.4,28.4,'Good game, *big guy*',{size:108}).cap(29.6,31.2,'Wait. *What is THAT?*',{size:104}).cap(32.0,35,'It’s *his mom*',{size:135});S.caps.forEach(k=>k.y=290);
S.song('chase',0,3.0).song('sneaky',3.6,7.4).song('chase',8.6,17.2).song('triumph',21.0,28.4).song('spooky',29.0,31.8);
S.play();
