// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:36,set:'plain',exposure:.95,look:{color:'#2b1645',floor:'#3a1f55',light:'warm'},captions:[],meta:{title:'Popcorn Picked the Wrong Movie 🍿🎬 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:12.3,thumbText:'*WRONG MOVIE*',description:'',tags:[]}});
const Sc=S.scene,AX=20;
// ---- what is on the screen, drawn by hand each frame
const cv=document.createElement('canvas');cv.width=960;cv.height=720;const c=cv.getContext('2d'),T=new THREE.CanvasTexture(cv);T.colorSpace=THREE.SRGBColorSpace;
document.fonts&&document.fonts.load('80px Lilita');const el=(x,y,a,b,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill()},rr=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},bg=(a,b)=>{const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,960,720)};
const txt=(s,x,y,z,f)=>{c.font=`${z}px Lilita`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y)};
const eyes=(x,y,s,mood)=>{for(const k of[-1,1]){if(mood=='love'){txt('♥',x+k*34*s,y,70*s,'#ff3d6e');continue}el(x+k*32*s,y,27*s,34*s,'#fff');el(x+k*32*s,y+4*s,13*s,18*s,'#16121f')}mood=='shock'?el(x,y+58*s,13*s,19*s,'#16121f'):(c.strokeStyle='#16121f',c.lineWidth=8*s,c.beginPath(),c.arc(x,y+38*s,20*s,.3,2.84),c.stroke())};
const tub=(x,y,s,mood,n=14)=>{for(let i=0;i<n;i++)el(x+((i*67)%190-95)*s,y-105*s-((i*41)%60)*s,30*s,28*s,i%3?'#fff4cf':'#ffe08a');for(let i=0;i<6;i++){c.fillStyle=i%2?'#fff':'#ff3d4f';c.beginPath();const a=-120+i*40,b=-92+i*30.7;c.moveTo(x+a*s,y-85*s);c.lineTo(x+(a+40)*s,y-85*s);c.lineTo(x+(b+30.7)*s,y+125*s);c.lineTo(x+b*s,y+125*s);c.fill()}eyes(x,y-20*s,s,mood)};
const paw=(x,y,s,grab=0)=>{const k='#f0b48c';c.save();c.translate(x,y);c.scale(s,s);rr(-70,-700,140,560,50,'#4a78e0');rr(-55,-230,110,130,40,k);el(0,-80,95,85,k);for(let i=0;i<4;i++){c.save();c.translate(-72+i*48,-25);c.rotate((1.5-i)*.16*(1-grab*1.6));rr(-22,-15,44,120-grab*25,22,k);c.restore()}c.restore()};
function film(t){
 if(t<3.0){bg('#120c22','#120c22');return}
 if(t<4.9){bg('#e9dfc8','#cbbf9f');const n=3-Math.floor((t-3)/.63);c.strokeStyle='#3a3226';c.lineWidth=8;c.beginPath();c.arc(480,360,240,0,7);c.stroke();c.fillStyle='rgba(60,50,35,.25)';c.beginPath();c.moveTo(480,360);c.arc(480,360,236,-1.57,-1.57+6.28*(((t-3)/.63)%1));c.fill();txt(Math.max(1,n),480,375,330,'#2a241a');return}
 if(t<6.6){bg('#3b0610','#0c0206');txt('SNACK',480,265,190,'#ff3d4f');txt('TIME',480,455,190,'#ff3d4f');for(let i=0;i<7;i++){rr(150+i*105,535,20,30+60*clamp((t-5.1-i*.07)*1.4)*(1+(i%3)*.4),10,'#ff3d4f')}return}
 if(t<9.4){bg('#7fe0d0','#3aa79c');rr(0,560,960,160,0,'#a8643a');const u=t-6.6;const k=ease.io(clamp((u-.5)/1.3));const lift=ease.io(clamp((u-1.95)/.7));tub(480,430,1.35,u>.8?'shock':'happy',14-Math.round(lift*5));paw(480+lift*60,lerp(-60,235,k)-lift*330,1.25,clamp((u-1.6)*4));if(u>1.9)for(let i=0;i<5;i++)el(440+i*32+lift*60,330-lift*330+(i%2)*22,34,31,'#fff4cf');return}
 if(t<14.2){ // a mouth, chewing
  bg('#f6c39c','#eaa377');const u=t-11.0,o=.5+.5*Math.cos(u*9);el(480,-20,80,120,'#e59a72');el(480,380,330,120+140*o,'#c33a4e');el(480,380,285,75+140*o,'#4a0d1c');c.save();c.beginPath();c.ellipse(480,380,285,75+140*o,0,0,7);c.clip();el(480,560+40*o,190,120,'#ff7f93');for(let i=0;i<7;i++){rr(222+i*75,380-230*(.35+.65*o),70,120,18,'#fff');rr(222+i*75,380+130*(.3+.7*o),70,150,18,'#fff')}for(let i=0;i<9;i++)el(330+i*37,390+Math.sin(u*9+i*2)*45,30,27,i%3?'#fff4cf':'#ffe08a');c.restore();return}
 if(t<18.4){ // a can and a straw
  bg('#8fe0ff','#4aa8e8');rr(0,570,960,150,0,'#e9c08a');const u=t-14.5,k=clamp(u/.35),dr=clamp((u-.7)/2);c.save();c.translate(480,420);const sq=1-dr*.32+Math.sin(u*30)*.02*clamp(u-.7);c.scale(sq,1);rr(-140,-190,280,370,46,'#2378ff');rr(-140,-150,280,22,0,'#fff');rr(-140,120,280,22,0,'#fff');rr(-120,-214,240,42,20,'#dfe5ee');eyes(0,-30,1.35,'shock');c.restore();c.save();c.translate(540,lerp(-500,225,ease.in(k)));c.rotate(.14);for(let i=0;i<12;i++)rr(-19,-i*50,38,50,0,i%2?'#fff':'#ff4d6d');c.restore();return}
 if(t<23.9){ // a wrapper comes off
  bg('#ffb3dd','#d77bff');const u=t-18.5,k=clamp((u-.6)/1);c.save();c.translate(480,370);c.rotate(Math.sin(u*22)*.06*(1-k));el(0,0,150,135,k<1?'#a24bff':'#ff9ecb');for(const s of[-1,1]){c.fillStyle='#c98aff';c.beginPath();c.moveTo(s*(135+k*330),0);c.lineTo(s*(270+k*330),-95);c.lineTo(s*(270+k*330),95);c.fill()}eyes(0,-15,1.45,'shock');if(k>=1){c.fillStyle='#fff';el(0,140,0,0,'#fff')}c.restore();return}
 // the right movie
 bg('#ffd1e3','#ff9ec4');const u=t-24.0;for(let i=0;i<12;i++)txt('♥',(i*173)%960,760-((u*90+i*77)%800),50+(i%3)*22,'rgba(255,70,120,.55)');const n=ease.io(clamp((u-.3)/1.3));tub(lerp(200,350,n),440,1.15,u>1.4?'love':'happy');{const x=lerp(800,625,n),y=440;rr(x-120,y-70,240,190,26,'#ffd84a');rr(x-120,y-92,240,60,22,'#ffe98a');eyes(x,y+5,1.1,u>1.4?'love':'happy')}if(u>1.9)txt('THE END',480,120,120,'#fff');
}
S.each(t=>{film(t);T.needsUpdate=true});
// ---- the big screen, watched from the back row
const flat=o=>{o.castShadow=false;return o};flat(box(14,10,.3,.05,mat('#4a2566',{roughness:.9}),[0,4.8,-5.2],Sc));flat(box(5.7,4.4,.2,.1,mat('#1a0f2b'),[0,3.4,-4.95],Sc));const scr=flat(mesh(new THREE.PlaneGeometry(5.4,4.05),new THREE.MeshBasicMaterial({map:T,toneMapped:false}),[0,3.4,-4.8],Sc));for(const k of[-1,1])for(let i=0;i<4;i++)flat(cyl(.26,.26,9,mat(i%2?'#c2263f':'#e0344e',{roughness:.8}),[k*(3.0+i*.45),4.4,-4.6+(i%2)*.12],Sc));
const seat=(x,z,back)=>{const m=mat('#d8304a',{roughness:.7});const g=new THREE.Group();g.position.set(x,0,z);Sc.add(g);const s=back?-1:1;box(1.12,.5,1.0,.14,m,[0,.27,0],g);box(1.12,1.35,.26,.16,m,[0,.75,-.52*s],g);for(const k of[-1,1])box(.16,.8,.9,.08,mat('#7a1a30',{roughness:.7}),[k*.62,.42,0],g);return g};
for(let i=0;i<3;i++)seat((i-1)*1.3,-.2,true);const backs=['soda','popcorn','candy'].map((n,i)=>S.add(n,{name:'b'+n,at:[(i-1)*1.3,.72,-.15],scale:.98}).turn(0,Math.PI,.01));
// ---- the audience, seen from the screen
flat(box(16,11,.3,.05,mat('#5a2d78',{roughness:.9}),[AX,5,-4.6],Sc));for(let r=1;r<3;r++)for(let i=0;i<5;i++)seat(AX+(i-2)*1.4,-1.0-r*1.1,false).position.y=r*.45;for(let i=0;i<3;i++)seat(AX+(i-1)*1.3,-.25,false);
{const b=flat(box(1.3,.8,.2,.08,mat('#1a0f2b'),[AX,9,-4.4],Sc));const l=flat(sph(.2,new THREE.MeshBasicMaterial({color:'#fff6cf'}),[AX,9,-4.25],Sc));S.each(t=>{l.scale.setScalar(t<3||t>29.5?.4:1+.1*Math.sin(t*31))})}
const sy=.52,so=S.add('soda',{at:[AX-1.3,sy,0],scale:1.05}),po=S.add('popcorn',{at:[AX,sy,0],scale:1.12}),ca=S.add('candy',{at:[AX+1.3,sy,0],scale:1.02});const all=[so,po,ca],SC=[AX,2.4,8];
const glow=new THREE.PointLight('#fff',0,14,1.4);glow.position.set(AX,2.2,4.2);Sc.add(glow);const col=new THREE.Color();S.each(t=>{const L=[[0,'#000000',0],[3,'#fff0cc',16],[4.9,'#ff2a40',22],[6.6,'#ffc070',20],[9.4,'#ff9a70',22],[14.2,'#7fd0ff',22],[18.4,'#e58aff',22],[23.9,'#ff9ec4',20],[29.4,'#ffffff',4]];let k=L[0];for(const q of L)if(t>=q[0])k=q;col.set(k[1]);glow.color.copy(col);glow.intensity=k[2]*(1+.1*Math.sin(t*23))});
all.forEach(a=>a.feel(0,'joy').look(0,'cam').pose(0,'cheer').pose(1.6,'idle').look(2.4,SC));po.squash(.35,.5).squash(.9,.5);S.sfx(.35,'boing',.4).sfx(.9,'boing',.4);
for(const t of[3.0,3.63,4.26])S.sfx(t,'tick',.8);S.sfx(4.9,'bigthud',.9).sfx(5.2,'drum',.4,0,1.2);
// pops: bits of popcorn jump out whenever it is scared
const pops=[];const burst=(t,n)=>{for(let i=0;i<n;i++){const q=sph(.09+.02*(i%3),mat(i%3?'#fff4cf':'#ffe08a',{roughness:.8}),null,Sc);q.u0=t+i*.02;q.i=i;pops.push(q)}S.sfx(t,'pop',.8).sfx(t+.12,'pop',.6).sfx(t+.22,'pop',.5)};S.each(t=>pops.forEach(q=>{const u=t-q.u0;q.visible=u>0&&u<1.3;const a=q.i*2.4;q.position.set(AX+Math.cos(a)*u*1.3,Math.max(.08,sy+1.1+u*(3.2+q.i%3*.6)-5.5*u*u),.2+Math.abs(Math.sin(a))*u*1.2)}));
// 6.6 the hand
S.sfx(7.1,'fall',.4,0,1.2).sfx(8.3,'whoosh',.6).sfx(8.55,'squeak',.5);
// 9.4 audience
so.feel(9.4,'neutral').look(9.4,SC).look(10.2,po);ca.feel(9.4,'neutral').look(9.4,SC).look(10.3,po);po.feel(9.4,'shock').look(9.4,SC).pose(9.6,'tremble').emote(9.6,'!',.8);S.sfx(9.6,'alert',.6);
for(let i=0;i<2;i++)S.sfx(11.33+i*.7,'snap',1).sfx(11.36+i*.7,'thud',.5);
po.pose(12.2,'panic').feel(12.2,'scared').hop(12.25,12.65,null,{h:.35}).hop(12.8,13.2,null,{h:.35}).hop(13.4,13.8,null,{h:.3});burst(12.25,10);burst(12.85,10);burst(13.4,9);so.feel(12.2,'joy').look(12.4,'cam').pose(12.6,'point');ca.feel(12.2,'joy').look(12.4,po);S.sfx(12.7,'meow',0);
// 14.2 soda's scene, 16.9 soda's face
S.sfx(14.3,'whoosh',.7).sfx(14.82,'pop',.7).sfx(15.15,'slurp',.9,0,1.5);so.pose(16.8,'idle').look(16.8,SC).feel(16.8,'shock').emote(16.9,'!',.7).pose(17.1,'tremble').feel(17.6,'asleep').spin(17.75,18.1,.22,'z').pose(17.75,'idle');S.sfx(16.9,'alert',.5).sfx(17.8,'fall',.4,0,.4).sfx(18.1,'thud',.7).sfx(17.2,'fizz',.5);po.look(16.9,so).feel(17.8,'scared').pose(16.8,'scared');ca.look(16.9,so).feel(16.9,'happy');
// 18.4 candy's scene
S.sfx(18.5,'squeak',.5).sfx(19.1,'zip',.9).sfx(19.15,'snap',.6);so.spin(18.6,18.7,-.22,'z').feel(18.7,'scared').pose(18.7,'scared');ca.look(20.4,SC).feel(20.4,'shock').emote(20.4,'!',.7).pose(20.5,'panic').hop(20.6,20.95,null,{h:.3});po.look(20.4,SC).pose(20.4,'panic').feel(20.4,'shock');S.sfx(20.45,'alert',.7);burst(20.7,8);
// 21.3 behind the seats
all.forEach((a,i)=>{const x=AX+(i-1)*1.3;a.look(21.1,null).hop(21.25+i*.06,21.75+i*.06,[x,.22,-.95],{h:1.3}).look(22,'cam').feel(22.0,'scared').pose(21.8,'idle')});S.sfx(22.4,'heart',.6).sfx(23.0,'heart',.6);
po.feel(22.7,'focus').emote(22.7,'!',.5).hop(23.1,23.5,[AX,1.0,-1.35],{h:.6}).look(23.0,'cam').pose(23.2,'point');S.sfx(23.6,'click',1).sfx(23.75,'tada',.35);
S.sfx(25.4,'sparkle',.6);all.forEach((a,i)=>{const x=AX+(i-1)*1.3;a.place(26.8,[x,sy,0]).pose(26.8,'hold').feel(26.8,'love').look(26.8,SC)});S.fx(27.0,'sparkle',[AX,2.0,.4]);so.turn(26.8,.25,.01);ca.turn(26.8,-.25,.01);po.feel(28.0,'joy');
// 29.4 lights up. a real one.
S.sfx(29.4,'click',.8);const hand=new THREE.Group();Sc.add(hand);{const k=mat('#f0b48c',{roughness:.6});const p=sph(.62,k,[0,.62,0],hand);p.scale.set(1,.62,.9);for(let i=0;i<4;i++){const a=(i-1.5)*.34;const f=mesh(new THREE.CapsuleGeometry(.14,.55,8,20),k,[(i-1.5)*.3,.2,.42-.05*Math.abs(i-1.5)],hand);f.rotation.set(.35,0,a*.5)}const th=mesh(new THREE.CapsuleGeometry(.15,.4,8,20),k,[-.68,.35,.1],hand);th.rotation.z=-.7;const w=cyl(.3,.34,.9,k,[0,1.2,-.1],hand);cyl(.5,.42,5,mat('#4a78e0',{roughness:.8}),[0,4.0,-.1],hand)}
const top=sy+1.32;S.each(t=>{hand.visible=t>29.9;const y=kf(t,[[29.9,5.4],[31.6,2.75,'io'],[32.0,2.75],[32.25,top,'io'],[32.5,top+.3,'io'],[32.75,top,'io'],[33.0,top+.3,'io'],[33.25,top,'io'],[34.0,top],[35.2,4.5,'io']]);hand.position.set(AX,y-.02,.1)});
S.sfx(29.95,'drum',.5,0,1.6);all.forEach(a=>a.look(30.4,[AX,4,.4]).feel(30.5,'shock').pose(30.4,'idle').turn(30.3,0));all.forEach(a=>a.pose(31.2,'tremble').feel(31.4,'asleep'));for(const t of[32.25,32.75,33.25])S.sfx(t,'pop',.35).sfx(t,'purr',.2,0,.3);po.pose(32.2,'idle').squash(32.25,.4).squash(32.75,.4).squash(33.25,.4).feel(32.9,'sleepy').feel(33.4,'love').look(33.4,'cam').pose(34.1,'cheer');so.pose(32.4,'idle').feel(32.9,'neutral').look(32.9,po);ca.pose(32.4,'idle').feel(33,'neutral').look(33,po);S.sfx(33.6,'sparkle',.5);
const aud=(t,d=6.6,y=1.35,m=0)=>S.cam(t,'mid',[AX,y,0],m,{d,h:.3}),film3=(t,m=0)=>S.cam(t,'mid',[0,2.45,-1],m,{d:10.2,h:1.0}),po3=(t,x=0,d=4.2)=>S.cam(t,'close',[AX+x,1.25,0],0,{d,h:.3});
aud(0,6.8,1.45);film3(2.75);po3(9.4);film3(11.0);aud(12.15,6.4,1.5);film3(14.2);po3(16.75,-.75,4.8);film3(18.4);po3(20.35,.6,4.8);aud(21.15,6.8,1.5,.2);film3(23.85);aud(26.75,6.2,1.35);aud(29.4,7.4,2.0,.2);
S.cap(.1,2.4,'Movie *night!*',{size:125}).cap(7.2,9.2,'Uh… *hand?*',{size:120}).cap(11.3,12.1,'*CRUNCH*',{size:150}).cap(15.1,16.6,'*SLUUURP*',{size:140}).cap(19.05,20.25,'*RRRIP!*',{size:145}).cap(24.3,26.6,'True *butter* love',{size:108}).cap(9.6,10.9,'“Was that…?”',{size:110}).cap(12.2,14.0,'*WRONG MOVIE!*',{size:118}).cap(17.0,18.2,'Not *Soda* too!',{size:110}).cap(20.4,21.9,'*AAAAH!*',{size:150}).cap(22.4,23.7,'Change the *film!*',{size:105}).cap(26.9,29.0,'Much *better*',{size:125}).cap(30.4,31.9,'…*who’s that?*',{size:115}).cap(33.5,36,'Oh. A *fan.*',{size:130});
S.song('playful',0,2.7).song('sneaky',5,9.3).song('chase',12.2,14.1).song('sneaky',14.3,16.7).song('chase',20.4,22).song('calm',23.9,29.3).song('triumph',33.3,36);
S.play();
