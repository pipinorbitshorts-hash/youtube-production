// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {snack,AR} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'plain',exposure:.84,look:{color:'#e9cfa6',floor:'#a9744a',light:'day'},captions:[],meta:{title:'Chips Went to the Library 🤫📚 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:4.9,thumbText:'*SHHH!*',description:'',tags:[]}});
const Sc=S.scene,PAL=['#e8445a','#3fa7e0','#ffc52e','#58b368','#8b5fd6','#ff8a3d','#f3ead8'];
// ---- shelves
const wood=mat('#8a5530',{roughness:.8});box(16,8,.2,.02,mat('#e2c08e',{roughness:.95}),[0,4,-3.6],Sc);let q=7;const R=()=>(q=(q*16807)%2147483647)/2147483647;for(const y of[1.0,2.45,3.9,5.35])box(12,.12,.8,.02,wood,[0,y,-3.1],Sc);for(const x of[-4.6,-1.55,1.55,4.6])box(.14,6.4,.85,.02,wood,[x,3.2,-3.1],Sc);
for(const y of[0,1.06,2.51,3.96])for(let x=-4.4;x<4.4;){const w=.14+R()*.14,h=(y?1.0:.72)*(.72+R()*.28);if(Math.abs(Math.abs(x+w/2)-1.55)>.2&&R()>.08)box(w,h,.5,.02,mat(PAL[Math.floor(R()*7)],{roughness:.8}),[x+w/2,y+h/2+(y?0:.02),-3.05],Sc);x+=w+.015}
const sign=box(1.9,.6,.08,.05,mat('#2f6b4f'),[0,4.75,-2.55],Sc);label('QUIET PLEASE',1.7,.36,{color:'#fff',par:Sc,pos:[0,4.75,-2.5]});
// a row of giant books standing like dominoes
const dom=[];for(let i=0;i<9;i++){const g=new THREE.Group();g.position.set(-2.05+i*.5,0,-1.75);Sc.add(g);const c=PAL[i%6];box(.24,2.5,1.05,.03,mat(c,{roughness:.7}),[-.12,1.25,0],g);for(const y of[.5,2.0])box(.25,.12,1.06,.01,mat('#fff3c4'),[-.12,y,0],g);dom.push(g)}
S.each(t=>dom.forEach((g,i)=>{const u=t-(26.4+i*.17);const last=i===8;g.rotation.z=u>0?-Math.min(last?1.55:1.36,3.2*u*u*3):0}));
function novel(){const g=new THREE.Group();box(.95,1.2,.3,.05,mat('#2f6bd6',{roughness:.6}),[0,0,0],g);box(.9,1.1,.24,.02,mat('#fff8e8'),[.05,0,-.01],g);box(.1,1.2,.31,.03,mat('#ffc52e'),[-.4,0,.005],g);const m=mat('#1b1b26',{roughness:.3});for(const k of[-1,1])mesh(new THREE.TorusGeometry(.165,.02,10,36),m,[k*.17+.03,.16,.24],g);return{g,f:face(g,{y:.02,z:.16,s:.95}),hh:.6}}
AR.novel=[.48,-.1,'#2f6bd6'];CAST.novel=snack(novel);
const H=S.add('chips',{at:[-3.2,0,.5]}),N=S.add('novel',{at:[3.6,0,.2]}),K=S.add('cookie',{at:[1.35,0,-.5],scale:.92}),J=S.add('juice',{at:[-1.3,0,-.7],scale:.92});
// readers with little open books
for(const[a,x,z]of[[K,1.35,.05],[J,-1.3,-.15]]){const g=new THREE.Group();g.position.set(x,.36,z);Sc.add(g);g.rotation.x=.5;for(const k of[-1,1]){const p=box(.34,.44,.04,.01,mat(a===K?'#e8445a':'#58b368'),[k*.17,0,0],g);p.rotation.y=k*.28}a.pose(0,'hold').feel(0,'neutral').look(0,[x,.2,1.4])}
// crinkle: a shiver through the bag, with a noise
const cr=[];const crink=(t,g=.6,n=3)=>{cr.push([t,g]);for(let i=0;i<n;i++)S.sfx(t+i*.05,'snap',g*(.8-.12*i)).sfx(t+.02+i*.05,'click',g*.7)};S.each(t=>{for(const[a,g]of cr){const u=t-a;if(u>0&&u<.28){const k=(1-u/.28)*g*.16;H.rig.g.scale.x*=1+Math.sin(u*90)*k;H.rig.g.scale.y*=1-Math.sin(u*80)*k}}});
const stare=(t,m='shock')=>[K,J].forEach((a,i)=>a.look(t+i*.06,H).feel(t+i*.06,m));const read=t=>[[K,1.35],[J,-1.3]].forEach(([a,x])=>a.look(t,[x,.2,1.4]).feel(t,'neutral'));
const shh=(t,g=.7,o='SHHH!')=>{N.feel(t,'angry').pose(t,'point');S.sfx(t,'fizz',g,0,.7).sfx(t,'puff',g*.8)};
// 0 three loud steps
H.feel(0,'happy').look(0,'cam').walk(.05,2.2,[0,0,.5],{sfx:false});[.15,.55,.95,1.35,1.75,2.15].forEach(t=>crink(t,.75));stare(.6);H.look(2.4,K).feel(2.5,'scared').look(3.2,J);
N.walk(3.0,4.1,[1.35,0,.95],{sfx:false}).look(3.2,H).feel(3.0,'angry');[3.2,3.6,4.0].forEach(t=>S.sfx(t,'step',.4));shh(4.3);H.look(4.2,N).feel(4.3,'shock').feel(5.2,'sad');K.look(4,H);
// 5.8 tiptoe
N.pose(5.5,'idle').walk(5.6,6.6,[3.4,0,.2],{sfx:false}).feel(5.6,'smug');read(6.2);H.feel(6.0,'focus').look(6.0,'cam').hop(6.7,7.1,[-.18,0,.55],{h:.12,sfx:false}).hop(7.9,8.3,[-.36,0,.6],{h:.12,sfx:false});crink(7.1,.9,4);H.feel(7.12,'scared');stare(7.2);H.feel(7.7,'focus');crink(8.3,1,5);H.feel(8.32,'shock');stare(8.35,'angry');
N.walk(8.5,9.1,[1.4,0,.95],{sfx:false});shh(9.2,.8);H.look(9.1,N);
// 10.2 only blinking
N.pose(10.1,'idle').feel(10.2,'neutral').look(9.4,H);H.look(10.3,'cam').feel(10.4,'neutral').feel(11.5,'asleep').feel(11.68,'neutral');crink(11.5,.8,3);H.feel(11.8,'shock');K.feel(11.6,'angry');J.feel(11.6,'angry');shh(12.2,.8);H.feel(12.6,'sad');
// 13.6 an idea: wrap up soft
N.pose(13.2,'idle').walk(13.3,14.1,[3.4,0,.2],{sfx:false});read(13.8);H.feel(13.6,'smug').look(13.6,'cam');S.sfx(13.6,'ding',.5);
const wrap=new THREE.Group();H.rig.s.g.add(wrap);const bm=new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.55,roughness:.08});for(let r=0;r<4;r++)for(let i=0;i<20;i++){const a=i/20*6.283;const b=sph(.09,bm,[Math.cos(a)*.62,-.36+r*.17-(0),Math.sin(a)*.42],wrap);b.castShadow=false}wrap.position.y=-.12;
S.each(t=>{wrap.visible=t>14.6&&t<33&&t<19.3;wrap.scale.setScalar(t<14.6?0.01:ease.out(clamp((t-14.6)/.35))*1)});H.pose(14.3,'think').pose(14.9,'idle').feel(14.9,'happy').look(15.0,'cam');S.sfx(14.6,'whoosh',.5).sfx(15.1,'sparkle',.4);
H.feel(16.1,'focus').hop(16.4,16.8,[-.1,0,.6],{h:.15,sfx:false}).feel(16.85,'shock').hop(17.3,17.6,[.1,0,.6],{h:.2,sfx:false}).hop(17.7,18.0,[-.1,0,.6],{h:.2,sfx:false}).hop(18.1,18.4,[0,0,.6],{h:.25,sfx:false}).pose(17.2,'panic').pose(18.9,'idle').feel(18.9,'sad');for(let i=0;i<16;i++)S.sfx(16.8+i*.12,'pop',.45+.03*(i%4));stare(16.9);K.feel(18,'angry');J.feel(18.1,'angry');
// 19.6 very, very slowly, sits
const st=box(.95,.34,.8,.08,mat('#ff8a3d',{roughness:.7}),[0,.17,-.6],Sc);H.feel(19.7,'focus').look(19.8,'cam').slide(19.8,21.6,[0,.0,.35]).hop(21.7,22.6,[0,.34,-.55],{h:.25,sfx:false}).feel(22.0,'happy').feel(22.62,'shock');S.sfx(20.0,'tick',.35).sfx(20.6,'tick',.35).sfx(21.2,'tick',.35).sfx(21.9,'tick',.35);crink(22.6,1.3,9);S.sfx(22.6,'bigthud',.5).shake(22.6,.05,.4);stare(22.7,'shock');
// 23.6 the librarian has had enough
N.look(22.7,H).feel(22.7,'angry').walk(23.2,24.4,[.95,0,.75],{sfx:false}).look(24.4,H);[23.4,23.8,24.2].forEach(t=>S.sfx(t,'step',.7));H.look(23.0,N).feel(23.3,'scared');S.sfx(24.6,'rise',.6,0,1.2);N.feel(24.6,'strain').scale(24.6,1.28,1.1).scale(25.9,1,.12).turn(24.5,-.4).pose(25.9,'cheer').feel(25.9,'shock');S.sfx(25.9,'fizz',1,0,.9).sfx(25.9,'whoosh',.9).sfx(25.9,'puff',.9).shake(25.9,.08,.5);S.each(t=>{const u=t-25.9;if(u>0&&u<.7)[H,K,J].forEach((a,i)=>{a.rig.g.rotation.z+=(i===1?-.18:.2)*Math.sin(u/.7*3.14)})});
for(let i=0;i<9;i++)S.sfx(26.55+i*.17,'thud',.45+.05*i);S.sfx(28.05,'bigthud',.9).sfx(28.1,'alert',.8).shake(28.05,.09,.5).fx(28.05,'dust',[2.4,.5,-1.2]);
[H,K,J,N].forEach((a,i)=>a.look(26.6,[-1.8,1,-1.7]).look(27.6,[2.2,.6,-1.6]).feel(26.65,'shock'));N.pose(26.8,'idle').turn(26.7,2.6).turn(29.6,0).look(29.7,'cam').feel(29.8,'scared');[H,K,J].forEach((a,i)=>a.look(30.2+i*.1,N).feel(30.3+i*.1,'angry'));S.sfx(29.4,'tick',.3).sfx(30.0,'tick',.3);
H.pose(31.0,'point').feel(31.0,'smug');K.pose(31.0,'point');J.pose(31.0,'point');S.sfx(31.0,'fizz',.8,0,.9).sfx(31.0,'puff',.6);N.feel(31.1,'sad').scale(31.2,.88,.4).look(31.2,H);H.look(32.6,'cam').pose(32.6,'idle').feel(32.6,'happy');crink(33.4,.8,3);H.feel(33.42,'scared');N.look(33.5,H).feel(33.6,'angry').scale(33.6,1,.2);S.sfx(34.1,'fizz',.5,0,.5);
const m=(t,d,x=0,y=1.35,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.5});m(0,8.6,0,1.55);m(4.1,7.4,.5,1.3,.4);m(6.0,7.0,-.1,1.25,.5);m(8.6,7.6,.4,1.35,.4);m(10.6,5.6,-.3,1.1,.8);m(12.1,7.6,.4,1.35,.3);m(13.6,6.8,-.1,1.25,.5);m(19.6,6.4,0,1.15,.8);m(22.6,8.0,0,1.4,.15);m(26.2,9.8,.2,1.75,.3);m(29.6,8.0,.1,1.4,.5);m(32.5,6.8,.2,1.25,.5);
S.cap(.05,2.2,'*CRINKLE CRINKLE*',{size:105}).cap(4.3,5.5,'*SHHH!*',{size:180}).cap(6.0,7.05,'On *tiptoe*',{size:125}).cap(7.12,8.2,'*CRINKLE!*',{size:135}).cap(8.32,9.1,'*CRUNCH!*',{size:150}).cap(9.2,10.2,'*SHHH!*',{size:180}).cap(10.4,11.45,'Don’t *move*',{size:120}).cap(11.5,12.15,'*crinkle*',{size:100}).cap(12.2,13.3,'*SHHH!*',{size:180}).cap(14.7,16.3,'*Bubble wrap!*',{size:120}).cap(16.8,18.8,'*POP POP POP!*',{size:125}).cap(19.9,21.6,'Very... *slowly...*',{size:105}).cap(22.6,23.8,'*CRUNCH!*',{size:190}).cap(25.9,26.6,'*SHHHHH!!*',{size:175}).cap(28.05,29.2,'*BOOM!*',{size:200}).cap(31.0,32.5,'*Shhh.*',{size:150}).cap(33.4,34.2,'*crinkle*',{size:100});S.caps.forEach(k=>k.y=270);
S.song('sneaky',6.0,7.0).song('sneaky',13.6,16.3).song('sneaky',19.6,22.4).song('playful',31.6,33.3);
S.play();
