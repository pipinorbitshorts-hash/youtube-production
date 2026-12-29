// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease} from '../src/story.js';
import {snack} from '../src/cast.js';import {face} from '../src/common.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:34,set:'park',exposure:.84,captions:[],meta:{title:"Baguette Won't Fit in the Photo 🥖📸 #Shorts",channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:4.6,thumbText:'*TOO TALL*',description:'',tags:[]}});
function baguette(){const g=new THREE.Group(),c=mat('#dc9648',{roughness:.7}),k=mat('#f6d59a',{roughness:.9});const b=mesh(new THREE.CapsuleGeometry(.36,2.7,16,40),c,null,g);b.scale.z=.85;for(let i=0;i<5;i++){const s=mesh(new THREE.CapsuleGeometry(.075,.42,8,16),k,[0,-1.25+i*.44,.27],g);s.rotation.z=-.95;s.scale.z=.5}return{g,f:face(g,{y:1.12,z:.3,s:1.0,gap:.155}),hh:1.71}}
CAST.baguette=snack(baguette);
const bag=S.add('baguette',{at:[0,0,-.45]}),donut=S.add('donut',{at:[-.8,0,.1]}),chips=S.add('chips',{at:[.8,0,-.05]}),candy=S.add('candy',{at:[-.05,0,.75],scale:1.15}),bunny=S.add('bunny',{at:[-9,0,0],hidden:true,scale:.8});
const team=[donut,chips,candy];
// ---- viewfinder and prints. Each print freezes the moment of the flash.
const SHOTS=[[1.55,3.35],[8.1,9.8],[13.55,15.2],[18.5,20.4],[28.6,34]];window.warp=T=>{for(const[a,b]of SHOTS)if(T>=a+.12&&T<b&&a<20)return a+.12;return T};
const R=[90,520,900,820];const VF=[[0,1.67],[5.9,8.22],[11.0,13.67],[16.4,18.62],[26.2,28.72]];
S.hud((c,t,text)=>{const p=SHOTS.find(([a,b])=>t>=a+.05&&t<b);const v=VF.some(([a,b])=>t>=a&&t<b);const[x,y,w,h]=R;
 if(p&&t>=p[0]+.1){c.save();c.beginPath();c.rect(0,0,1080,1920);c.rect(x,y,w,h);c.fillStyle='#3b2f7a';c.fill('evenodd');c.beginPath();c.rect(x-42,y-42,w+84,h+250);c.rect(x,y,w,h);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=40;c.fillStyle='#fffdf6';c.fill('evenodd');c.restore()}
 else if(v){c.save();c.strokeStyle='#fff';c.lineWidth=12;c.lineCap='round';c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=10;const L=90;for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){const X=x+i*w,Y=y+j*h,dx=i?-1:1,dy=j?-1:1;c.beginPath();c.moveTo(X+dx*L,Y);c.lineTo(X,Y);c.lineTo(X,Y+dy*L);c.stroke()}c.restore()}
 for(const[a]of SHOTS){const n=Math.ceil((a-t)/.5);if(t<a&&n<=3)text('*'+n+'*',880,640,120,'#fff',1)}
 for(const[a]of SHOTS){const u=t-a;if(u>=0&&u<.1){c.fillStyle=`rgba(255,255,255,${.95-u*5})`;c.fillRect(0,0,1080,1920)}}});
for(const[a]of SHOTS){S.sfx(a,'shutter',.9);for(const k of[1.5,1,.5])if(a-k>=0)S.sfx(a-k,'tick',.55)}
const CAM=t=>S.cam(t,'mid',[0,.82,0],0,{d:7.4,h:.6});
// 0 the first photo
team.forEach(a=>a.feel(0,'joy').pose(0,'cheer').look(0,'cam'));bag.pose(0,'wave').feel(0,'joy');CAM(0);
// 3.35 too tall
team.forEach(a=>a.pose(3.35,'idle').feel(3.35,'neutral').look(3.4,bag));bag.pose(3.35,'idle').feel(3.35,'sad').look(3.5,'cam').pose(4.4,'shrug');S.cam(3.35,'mid',[0,1.55,0],0,{d:8.4,h:.7});S.sfx(3.6,'wrong',.35);
// 5.9 lean in
CAM(5.9);bag.pose(5.9,'idle').feel(5.9,'focus').feel(6.5,'happy').spin(6.3,6.9,-.105,'z').slide(6.3,6.9,[-.75,0,-.45]);S.sfx(6.3,'zip',.4);team.forEach(a=>a.feel(5.9,'happy').look(5.9,'cam').pose(7,'cheer'));
// 9.8 everybody up
bag.spin(9.8,9.81,.105,'z').place(9.8,[0,0,-.45]);S.cam(9.8,'mid',[0,1.6,0],0,{d:8.6,h:.7});team.forEach(a=>a.pose(9.8,'idle').look(9.8,bag).feel(9.8,'neutral').feel(10.3,'joy'));bag.look(9.8,donut).feel(9.8,'sad');donut.emote(10.3,'!');
S.cam(11.0,'mid',[0,1.85,0],0,{d:7.4,h:.6});chips.place(11.0,[.82,0,.15]).pose(11,'cheer').feel(11,'focus');donut.place(11.0,[.82,1.44,.15]).feel(11,'focus');candy.place(11.0,[-.9,0,.6]).feel(11,'joy').hop(11.3,11.75,[.2,1.0,.9],{h:.8}).hop(11.75,12.2,[.82,2.6,.15],{h:.7}).look(12.3,'cam');bag.feel(11.0,'happy').look(11.0,'cam').pose(12.4,'cheer').feel(12.4,'joy');
S.each(t=>{if(t<11||t>13.4)return;const w=Math.sin((t-11)*8)*.05*clamp((t-12)*1.2);donut.rig.g.position.x+=w;candy.rig.g.position.x+=w*2.4;chips.rig.g.rotation.z+=w*.5});
S.sfx(12.6,'rise',.35,0,.7);donut.feel(13.0,'shock').toss(13.25,13.9,[1.9,0,.7],{h:.5,land:'thud'});candy.feel(13.0,'shock').toss(13.25,14.1,[1.0,.2,1.8],{h:.5,land:'thud'});chips.feel(13.2,'shock').spin(13.25,13.8,-.24,'z').slide(13.25,13.8,[1.7,-.3,.3]);
// 15.2 I'll take it
S.cam(15.2,'mid',[0,1.5,0],0,{d:8.4,h:.7});chips.spin(15.2,15.21,.24,'z').place(15.2,[.82,0,.1]).feel(15.2,'sad').pose(15.2,'idle').look(15.2,bag);donut.place(15.2,[-.85,0,.1]).feel(15.2,'sad').pose(15.2,'idle').look(15.2,bag);candy.place(15.2,[-.35,0,.85]).feel(15.2,'sad').pose(15.2,'idle').look(15.2,bag);
bag.pose(15.2,'idle').feel(15.2,'sad').look(15.2,'cam').walk(15.7,16.6,[1.9,0,1.6]).walk(16.6,17.2,[4,0,3.5]);CAM(17.0);team.forEach((a,i)=>{a.look(17.3,'cam');a.feel(17.6,i==2?'sad':'neutral')});donut.feel(18.0,'sad');chips.feel(18.0,'sad');
// 20.4 the idea
S.cam(20.4,'mid',[0,1.0,0],0,{d:6.6});team.forEach((a,i)=>a.look(20.5,[0,.6,0]).feel(20.5,'sad'));candy.look(21.0,donut);donut.look(21.1,chips).feel(21.2,'neutral');chips.look(21.2,donut).feel(21.6,'smug').emote(21.5,'!');donut.feel(21.8,'smug');candy.feel(21.9,'joy');
S.cam(22.4,'mid',[.4,1.5,0],0,{d:9.6,h:.8});bag.place(22.4,[1.25,0,0]).turn(22.4,0,.01).feel(22.4,'neutral').look(22.4,donut);donut.place(22.4,[3.5,0,.4]).pose(22.9,'push').run(22.5,23.1,[1.95,0,.25]).feel(22.4,'focus').turn(23.1,-1);chips.place(22.4,[4.2,0,-.2]).run(22.5,23.15,[2.3,0,-.3]).pose(23,'push').feel(22.4,'focus').turn(23.1,-1);candy.place(22.4,[3.9,0,1.1]).run(22.6,23.3,[1.55,0,.95]).feel(22.4,'joy').look(23.3,bag);
bag.look(23.0,donut).feel(23.0,'shock').pose(23.2,'panic').spin(23.35,24.35,.25,'z').slide(23.35,24.35,[.1,-1.35,0],{e:'in'}).pose(24.4,'idle').feel(24.6,'neutral').look(24.6,'cam');S.sfx(23.35,'fall',.6,0,1).sfx(24.35,'bigthud',1).shake(24.35,.16,.5).fx(24.35,'dust',[-1,.1,.4]).fx(24.36,'dust',[1.2,.1,.4]);
// 26.2 all in
S.cam(26.2,'mid',[0,.95,0],0,{d:9.5,h:.5});bag.place(26.2,[0,-1.35,0]).feel(26.2,'happy').look(26.2,'cam').pose(26.2,'idle');const top=.72;donut.place(26.2,[-2.6,0,.6]).pose(26.2,'idle').hop(26.3,26.8,[-.1,top,0],{h:.9}).feel(26.2,'joy').turn(26.2,0,.01).look(26.2,'cam').pose(27.2,'cheer');chips.place(26.2,[2.7,0,.5]).pose(26.2,'idle').hop(26.55,27.05,[.98,top,0],{h:.9}).feel(26.2,'joy').turn(26.2,0,.01).look(26.2,'cam').pose(27.4,'cheer');candy.place(26.2,[2.2,0,1.2]).hop(26.8,27.2,[.5,0,.95],{h:.6}).feel(26.2,'joy').look(26.2,'cam').pose(27.3,'cheer');bag.feel(27.6,'joy');S.fx(28.75,'confetti',[0,2.4,.5]);
// one more in the picture
bunny.show(29.9,false).place(29.9,[3.4,0,.2]).walk(30.0,30.9,[2.15,0,.35]).turn(30.9,-1.3).feel(30,'neutral').pose(31.1,'sniff').feel(31.4,'happy');for(const t of[31.5,31.95,32.4,32.85]){S.sfx(t,'snap',.5);S.fx(t,'dust',[1.7,.35,.4],7)};bag.look(31.6,bunny).feel(31.6,'shock').pose(31.8,'panic');team.forEach(a=>a.look(32.0,bunny).feel(32.0,'shock').pose(32.0,'idle'));
S.cap(0,3.3,'Say *cheese!*',{size:115}).cap(3.4,5.7,'Baguette\n*never* fits').cap(6.4,9.7,'Lean *in!*',{size:125}).cap(11.2,15.1,'Everybody *UP!*',{size:115}).cap(15.4,20.3,'“I’ll just\n*take* it.”').cap(23.4,24.8,'*TIMBER!*',{size:150}).cap(27.0,30.2,'*Everybody* fits!',{size:108}).cap(31.2,34,'…who’s *that?*',{size:120});
S.caps.forEach(k=>{if(!(k.t0>3.3&&k.t0<6)&&k.t0!=23.4)k.y=k.t0<10&&k.t0!=3.4?215:k.s.includes('\n')?270:290});
S.song('playful',0,1.5).song('playful',3.5,13.2).song('sad',15.4,20.3).song('playful',21.4,23.3).song('triumph',26.2,31.1);
S.play();
