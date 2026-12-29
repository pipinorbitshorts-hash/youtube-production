// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'plain',exposure:.78,look:{color:'#f7c6d0',floor:'#f1f1f6'},captions:[],meta:{title:'Fry Asked for a Small Trim 🍟✂️ #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:5.3,thumbText:'*CRINKLE CUT?!*',description:'',tags:[]}});
const Sc=S.scene,FC='#ffcf4a',fm=()=>mat(FC,{roughness:.5});
// ---- the same fry, five haircuts
function crinkle(){const g=new THREE.Group(),G=new THREE.BoxGeometry(.36,1.5,.3,4,60,4),p=G.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+Math.asin(Math.sin(p.getY(i)*19))*.075);G.computeVertexNormals();mesh(G,fm(),null,g);return{g,f:face(g,{y:.36,z:.15,s:.72,gap:.12}),hh:.75}}
function curly(){const g=new THREE.Group();const c=new THREE.CatmullRomCurve3([...Array(90)].map((_,i)=>{const k=i/89,a=k*Math.PI*2*3.6,r=.34+.1*Math.sin(k*Math.PI);return new THREE.Vector3(Math.sin(a)*r,-.8+k*1.6,Math.cos(a)*r)}));mesh(new THREE.TubeGeometry(c,360,.13,14),mat('#ffb63a',{roughness:.5}),null,g);for(const k of[0,1]){const q=c.getPoint(k);sph(.13,mat('#ffb63a',{roughness:.5}),q.toArray(),g)}return{g,f:face(g,{y:.2,z:.5,s:.95,gap:.17}),hh:.93}}
function shoe(){const g=new THREE.Group();box(.12,2.7,.12,.04,fm(),null,g);return{g,f:face(g,{y:1.05,z:.07,s:.62,gap:.12}),hh:1.35}}
function tot(){const g=new THREE.Group();cyl(.26,.26,.42,mat('#e9a83c',{roughness:.9}),null,g);for(let i=0;i<20;i++)sph(.06,mat(i%2?'#f2bb55':'#d18f2c',{roughness:.95}),[Math.sin(i*2.4)*.24,((i*.37)%1-.5)*.4,Math.cos(i*2.4)*.2],g);return{g,f:face(g,{y:.03,z:.25,s:.72,gap:.13}),hh:.23}}
function mash(){const g=new THREE.Group(),m=mat('#fff0c2',{roughness:.95});for(const[x,y,z,r]of[[0,.0,0,.5],[-.42,-.12,.05,.33],[.42,-.12,.05,.35],[.1,.22,-.05,.36],[-.12,-.12,.32,.33],[.02,.48,-.05,.18]]){const q=sph(r,m,[x,y,z],g);q.scale.y=.72}box(.22,.12,.2,.03,mat('#ffd83a',{roughness:.3}),[.08,.6,-.02],g);return{g,f:face(g,{y:.08,z:.55,s:.9}),hh:.36}}
Object.assign(AR,{crinkle:[.2,-.1,FC],curly:[.42,-.12,'#ffb63a'],shoe:[.07,.3,FC],tot:[.24,-.02,'#e9a83c'],mash:[.6,-.05,'#fff0c2']});for(const f of[crinkle,curly,shoe,tot,mash])CAST[f.name]=snack(f);
// ---- the shop
{const w=flat(box(16,11,.2,.02,mat('#6fd0c4',{roughness:.9}),[0,5.5,-2.6],Sc));function flat(o){o.castShadow=false;return o}for(let i=0;i<9;i++)flat(box(.7,2.1,.06,.02,mat('#fff',{roughness:.8}),[-6.4+i*1.6,1.05,-2.47],Sc));flat(box(16,.14,.14,.04,mat('#fff'),[0,2.15,-2.45],Sc));
 box(2.5,2.9,.14,.12,mat('#ffcf3f',{roughness:.35}),[.35,3.95,-2.45],Sc);flat(box(2.2,2.6,.1,.08,mat('#cfeeff',{roughness:.08,metalness:.35}),[.35,3.95,-2.38],Sc));for(const[x,h]of[[-.1,1.7],[.35,1.1]]){const s=flat(box(.1,h,.02,.01,new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.5}),[x,4.0,-2.31],Sc));s.rotation.z=-.5}
 const pole=mesh(new THREE.CylinderGeometry(.2,.2,1.7,32),mat('#fff',{roughness:.3}),[-2.0,3.7,-2.2],Sc);const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,256,256);for(let i=-2;i<4;i++){c.fillStyle=i%2?'#ff3d4f':'#3a7bff';c.beginPath();c.moveTo(0,i*85.3);c.lineTo(256,i*85.3+256);c.lineTo(256,i*85.3+300);c.lineTo(0,i*85.3+44);c.fill()}const T=new THREE.CanvasTexture(cv);T.wrapS=T.wrapT=THREE.RepeatWrapping;T.colorSpace=THREE.SRGBColorSpace;pole.material.map=T;S.each(t=>T.offset.y=t*.35%1);for(const y of[2.8,4.6])sph(.24,mat('#ffcf3f',{metalness:.5,roughness:.3}),[-2.0,y,-2.2],Sc)}
PROPS.chair=()=>{const g=new THREE.Group(),r=mat('#e8344e',{roughness:.35}),s=mat('#d5dae4',{metalness:.8,roughness:.25});cyl(.5,.6,.1,s,[0,.05,0],g);cyl(.1,.1,.4,s,[0,.25,0],g);cyl(.68,.62,.24,r,[0,.55,0],g);box(1.15,1.0,.2,.1,r,[0,1.15,-.55],g);return{g,h:.67}};
PROPS.scissors=()=>{const g=new THREE.Group(),s=mat('#e6ebf3',{metalness:.7,roughness:.2});const L=[-1,1].map(k=>{const b=new THREE.Group();g.add(b);box(.09,.62,.04,.02,s,[0,.36,k*.02],b);const h=mesh(new THREE.TorusGeometry(.12,.035,10,24),mat('#3a7bff'),[k*.09,-.16,0],b);return b});g.L=L;return{g,h:.24}};
const Y=.67,chair=S.add('chair',{at:[.45,0,-.2]}),sc=S.add('scissors',{});const at=[.45,Y,-.15];
const toast=S.add('toast',{at:[-1.05,0,.35],scale:1.2}),fry=S.add('fry',{at,scale:1.1}),cr=S.add('crinkle',{at,scale:1.1,hidden:true}),to=S.add('tot',{at,scale:1.25,hidden:true}),sh=S.add('shoe',{at,hidden:true}),ma=S.add('mash',{at,scale:1.05,hidden:true}),cu=S.add('curly',{at,scale:1.0,hidden:true});
sc.heldBy(toast,0,99,{hand:'R',off:[.02,.3,.1]});S.each(t=>{const busy=CUTS.some(([a,b])=>t>=a&&t<b);const o=busy?Math.abs(Math.sin(t*26))*.55:.18+.1*Math.sin(t*3);sc.rig.g.children;sc.rig.g.L.forEach((b,i)=>b.rotation.z=(i?-1:1)*o);sc.rig.g.rotation.z=-.55});
// each haircut: a cloud of snips, then the new look
const CUTS=[[2.6,3.7],[6.5,7.3],[10.0,10.8],[13.4,14.3],[17.4,19.6]];const LOOK=[fry,cr,to,sh,ma,cu];
CUTS.forEach(([a,b],i)=>{const o=LOOK[i],n=LOOK[i+1];toast.pose(a,'tap').feel(a,'focus').turn(a,.9);for(let t=a;t<b-.05;t+=.16)S.sfx(+t.toFixed(2),'snap',.32);S.fx(a+.1,'dust',[.5,1.5,.3]).fx(b-.35,'smoke',[.45,1.35,.4]);if(b-a>1.5)S.fx(a+.9,'smoke',[.45,1.35,.4]).fx(a+1.5,'smoke',[.45,1.35,.4]);o.pose(a,'tremble').feel(a,'asleep').hide(b-.12);n.show(b-.12,false).squash(b,.3);S.sfx(b-.05,'pop',.6);toast.pose(b,'idle').turn(b+.1,.45)});
const bitsN=36,bits=[...Array(bitsN)].map((_,i)=>{const m=box(.05,.22,.05,.01,fm(),null,Sc);m.i=i;return m});S.each(t=>bits.forEach(b=>{const c=CUTS.find(([a,e])=>t>=a&&t<e+.9);b.visible=false;if(!c)return;const u=(t-c[0]-(b.i*.031)%(c[1]-c[0]));if(u<0||u>.8)return;b.visible=true;const a=b.i*2.4;b.position.set(.45+Math.cos(a)*(.3+u*1.6),Math.max(.05,1.5+u*2.2-6*u*u),.1+Math.sin(a)*.4+u*.6);b.rotation.set(u*9+a,a,u*7)}));
// 0
fry.feel(0,'happy').look(0,toast).pose(.3,'point').look(1.4,'cam');toast.feel(0,'happy').look(0,fry).turn(0,.5,.01).pose(1.7,'cheer').feel(1.7,'smug');S.sfx(1.8,'ding',.3);
// 3.7 crinkle
cr.feel(3.7,'neutral').look(3.8,'cam').feel(4.3,'shock').pose(4.4,'panic').look(5.5,toast).feel(5.6,'angry').pose(5.6,'idle');toast.look(4.0,cr).feel(4.0,'happy').feel(5.7,'shock').pose(5.8,'shrug');S.sfx(4.35,'boing',.5);
// 7.3 tot
to.feel(7.3,'neutral').look(7.4,'cam').look(8.0,[.45,3.5,2]).feel(8.2,'shock').emote(8.3,'!').hop(8.4,8.75,null,{h:.5}).hop(8.8,9.15,null,{h:.5}).feel(9.2,'angry').look(9.2,toast);toast.look(7.5,to).feel(8.3,'shock');S.sfx(7.35,'squeak',.5);
// 10.8 shoestring
sh.feel(10.8,'neutral').look(11.0,'cam').feel(11.4,'shock');S.each(t=>{if(t<10.7||t>14.3)return;const k=Math.exp(-(t-10.8)*.25);sh.rig.g.rotation.z+=Math.sin((t-10.8)*6)*.22*k});for(const t of[10.9,11.95,13.0])S.sfx(t,'boing',.4);toast.look(11.0,sh).feel(11.2,'scared');sh.feel(12.6,'angry').look(12.6,toast);
// 14.3 mashed
ma.feel(14.3,'neutral').look(14.6,'cam').feel(15.3,'sad').pose(15.4,'sad');toast.look(14.5,ma).feel(14.7,'shock').look(15.6,'cam').feel(15.6,'scared').feel(16.7,'focus').look(16.8,ma).emote(16.7,'!',.6);S.sfx(14.35,'splash',.5).sfx(15.4,'sadtrombone',.35).sfx(17.4,'drum',.45,0,2.1);
// 19.6 curly
cu.feel(19.6,'asleep').feel(20.3,'sleepy').look(20.4,'cam').feel(21.0,'shock').spin(21.5,22.5,1,'y').feel(21.6,'love').pose(22.0,'cheer').feel(22.6,'joy');S.fx(20.9,'sparkle',[.45,2,.4]).fx(21.8,'sparkle',[.45,1.6,.6]).sfx(20.95,'tada',.7);toast.look(20,cu).feel(20.0,'scared').feel(21.2,'joy').pose(21.3,'cheer');
// 23.6 home again: three plain friends
const pals=[0,1,2].map(i=>S.add('fry',{name:'pal'+i,at:[9,0,0],hidden:true,scale:1.05+.08*(i%2)}));const curl=[0,1,2].map(i=>S.add('curly',{name:'cpal'+i,at:[9,0,0],hidden:true,scale:.62}));
S.K.scene;chair.hide(23.6);toast.hide(23.6);sc.hide(23.6);
pals.forEach((p,i)=>p.place(23.6,[.35+i*.55,0,-.35+.25*(i%2)]).show(23.6,false).feel(23.6,'neutral').look(23.6,'cam').look(24.7+i*.12,cu).feel(24.8+i*.12,'shock').emote(25.0+i*.12,'!',.6).look(26.3+i*.1,'cam').feel(26.3+i*.1,'smug'));
cu.place(23.6,[-3.2,0,.3]).pose(23.6,'idle').feel(23.6,'smug').look(23.6,null).walk(23.65,24.7,[-.95,0,.3]).turn(24.8,.3).spin(25.2,25.9,1,'y').look(25.9,'cam');
// 27.3 everybody wants one
chair.show(27.3,false);toast.show(27.3,false).place(27.3,[-1.15,0,.15]).turn(27.3,.2,.01).pose(27.3,'sad').feel(27.3,'sleepy').look(27.3,'cam');sc.show(27.3,false);pals.forEach(p=>p.hide(27.3));cu.hide(27.3);
curl.forEach((p,i)=>{p.place(27.3,[[1.0,0,1.35],[1.75,0,.8],[1.75,0,-.6]][i]).show(27.3,false).feel(27.3,'joy').pose(27.3,'dance').look(27.3,'cam');p.look(30.6+i*.08,[.45,2,-.15]).pose(30.6,'idle').feel(30.8,'shock')});S.fx(27.4,'confetti',[.3,2.8,.4]);
fry.place(29.9,[.45,Y,-.15]).pose(29.9,'idle');cu.place(29.4,[3.4,0,-.5]).show(29.4,false).hop(29.45,30.0,[.45,Y,-.15],{h:1.3,land:'pop'}).feel(29.6,'happy').turn(29.6,0,.01).look(30.2,toast).pose(30.3,'point').look(31.2,'cam').feel(31.2,'smug');
toast.look(30.2,cu).feel(31.4,'shock').pose(31.4,'idle').feel(32.4,'asleep').spin(32.4,33.0,.25,'z').slide(32.4,33.0,[-1.25,-.12,.15],{e:'in'});S.sfx(32.4,'fall',.5,0,.6).sfx(33.0,'bigthud',.9).shake(33.0,.1,.35).fx(33.0,'dust',[-1.3,.1,.3]);
S.cam(0,'mid',[-.2,1.35,0],0,{d:7.7,h:.7}).cam(3.75,'close',[.45,1.45,0],.2,{d:4.8,h:.4}).cam(5.5,'mid',[-.2,1.35,0],.25,{d:7.7,h:.7}).cam(7.35,'close',[.4,1.05,0],.2,{d:4.8,h:.5}).cam(9.2,'mid',[-.2,1.35,0],.25,{d:7.7,h:.7}).cam(10.8,'mid',[-.1,1.85,0],.25,{d:7.4,h:.4}).cam(14.35,'close',[.35,1.05,0],.2,{d:5,h:.5}).cam(15.6,'mid',[-.2,1.3,0],.3,{d:6.8,h:.7}).cam(19.9,'close',[.45,1.55,0],.4,{d:5,h:.4}).cam(21.3,'mid',[-.1,1.45,0],.3,{d:7,h:.6}).cam(23.6,'mid',[.1,1.15,0],0,{d:8.2,h:.7}).cam(27.3,'mid',[.15,1.4,0],0,{d:9,h:.7}).cam(30.2,'mid',[.15,1.4,0],.3,{d:9,h:.7});
S.cap(.2,2.5,'“Just a\n*small trim*”').cap(4.3,6.3,'*CRINKLE CUT?!*',{size:112}).cap(8.1,9.8,'*TATER TOT?!*',{size:118}).cap(11.3,13.2,'*SHOESTRING?!*',{size:115}).cap(14.8,16.6,'…*mashed.*',{size:125}).cap(17.5,19.4,'One *last* try',{size:115}).cap(20.9,23.3,'Ooooh. *CURLY!*',{size:112}).cap(24.9,27.1,'His friends\ngot *jealous*').cap(27.5,29.5,'Now they’re *all* curly',{size:94}).cap(30.3,32.3,'“Can you put\nit *back?*”').cap(33.1,35,'*No.*',{size:150});
S.song('playful',0,4.2).song('sneaky',6,14.2).song('playful',16.7,19.5).song('triumph',21,23.6).song('playful',23.6,29.6);
S.play();
