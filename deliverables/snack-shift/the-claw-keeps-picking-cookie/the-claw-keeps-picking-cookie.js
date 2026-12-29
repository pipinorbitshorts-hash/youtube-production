// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:36,set:'plain',exposure:.8,look:{color:'#5a3fc0',floor:'#ffb8d2'},captions:[],meta:{title:'The Claw Keeps Picking Cookie 🍪🕹️ #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:4.6,thumbText:'*NOT AGAIN*',description:'',tags:[]}});
const Sc=S.scene;
// ---- inside of the machine: back wall with stars, side posts, light bulbs, and the way out on the left
{const w=box(9,9,.2,.05,mat('#7a4fe0',{roughness:.8}),[0,4.5,-2.6],Sc);const st=mat('#ffe14d',{emissive:'#ffb000',emissiveIntensity:.35});for(let i=0;i<22;i++){const x=((i*.618)%1-.5)*8,y=.8+((i*.377)%1)*7,s=new THREE.Shape(),r=.1+(i%3)*.05;for(let j=0;j<10;j++){const a=j*Math.PI/5+.3,q=j%2?r*.45:r;s[j?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}const m=mesh(new THREE.ShapeGeometry(s),st,[x,y,-2.47],Sc);m.castShadow=false}
 const red=mat('#ff3d6e',{roughness:.35});for(const k of[-1,1])box(.5,9,.6,.12,red,[k*2.75,4.5,.4],Sc).castShadow=false;box(6,.75,.6,.12,red,[0,6.55,.4],Sc).castShadow=false;for(let i=0;i<9;i++){const b=sph(.1,new THREE.MeshBasicMaterial({color:'#fff3b0',toneMapped:false}),[-2.2+i*.55,6.55,.75],Sc);b.castShadow=false;b.i=i;S.each(t=>b.scale.setScalar(.75+.4*(Math.floor(t*4+b.i)%2)))}
 box(5.4,.14,.16,.04,mat('#d5dae4',{metalness:.7,roughness:.3}),[0,6.05,-.3],Sc)}
PROPS.exit=()=>{const g=new THREE.Group();box(1.15,.5,1.1,.08,mat('#3fd0c0',{roughness:.35}),[0,.25,0],g);const h=box(.9,.02,.85,.01,new THREE.MeshBasicMaterial({color:'#1a1040'}),[0,.505,0],g);h.castShadow=false;label('EXIT',.9,.34,{color:'#fff',par:g,pos:[0,.25,.56]});return{g,h:.5}};
const exit=S.add('exit',{at:[-1.75,0,.1]});
// ---- the claw: position (x, y of the palm), grip 0 open .. 1 closed, and a mood shown by how it tilts
const claw=new THREE.Group();Sc.add(claw);const steel=mat('#dfe5ee',{metalness:.75,roughness:.22});const cable=cyl(.035,.035,1,mat('#3a3560'),null,Sc);const trolley=box(.7,.3,.5,.06,mat('#ffcf3f',{roughness:.35}),[0,6.05,-.3],Sc);
cyl(.3,.38,.34,mat('#ffcf3f',{roughness:.3}),[0,.17,0],claw);sph(.2,steel,[0,.4,0],claw);const fingers=[-1,1,0].map((k,i)=>{const f=new THREE.Group();f.position.set(k*.26,.05,i==2?-.26:0);claw.add(f);const inn=new THREE.Group();f.add(inn);const a=box(.13,.62,.13,.05,steel,[0,-.28,0],inn);const e=new THREE.Group();e.position.set(0,-.56,0);inn.add(e);box(.12,.5,.12,.05,steel,[0,-.2,0],e);sph(.09,mat('#ff3d6e'),[0,-.45,0],e);f.k=k;f.i=i;f.inn=inn;f.e=e;return f});
const Z=.25;
// [t, x, y, grip]
const C=[[0,1.2,4.6,0],[.9,0,4.4,0],[2.0,0,1.95,0],[2.35,0,1.95,1],[3.6,0,3.7,1],[4.4,.1,3.7,1],[4.55,.1,3.75,0],[5.6,.1,4.6,0],
 [6.3,-.2,4.6,0],[7.0,-.2,2.6,0],[7.6,-.2,2.55,0],[8.3,1.2,2.9,0],[8.9,1.25,1.95,0],[9.2,1.25,1.95,1],[10.3,.6,3.6,1],[10.9,.6,3.6,1],[11.05,.6,3.6,0],[12.0,.6,4.7,0],
 [13.0,.45,3.2,0],[13.3,.45,2.75,.6],[13.5,.45,3.0,.6],[13.7,.45,2.75,.6],[13.9,.45,3.0,.6],[14.8,.45,3.5,0],[15.6,.45,1.95,0],[15.95,.45,1.95,1],[17.0,.1,2.75,1],[21.3,.1,2.75,1],[22.0,.1,1.95,1],[22.3,.1,1.95,0],[22.8,.75,2.5,0],[23.6,.75,1.8,.55],[24.6,.75,1.8,.55],[25.2,.4,2.6,.2],[25.6,-.1,2.8,.2],[26.0,.4,2.6,.2],[26.4,-.1,2.8,.2],[26.8,.4,2.6,.2],[27.2,.2,2.8,.2],
 [27.6,.2,3.4,0],[30.4,.2,3.1,.15],[31.4,.2,2.7,.4],[33.2,.2,2.6,.4],[33.8,.45,1.75,.55],[36,.45,1.75,.55]];
const at=t=>{const v=kf(t,C.map(([a,...r])=>[a,r]));return v};
const HOLD=[[2.3,4.45],[9.15,10.95],[15.9,22.15]];
const cookie=S.add('cookie',{at:[0,0,Z],scale:1.15}),gummy=S.add('gummy',{at:[-.85,0,-.3],scale:1.05}),donut=S.add('donut',{at:[1.0,0,-.3],scale:1.05}),candy=S.add('candy',{at:[.5,0,1.1],scale:1.05});
S.each(t=>{const[x,y,g]=at(t),v=(at(t+.05)[0]-at(t-.05)[0])*10;const sad=ease.io(clamp((t-28.3)/.8))*(1-ease.io(clamp((t-31.2)/.5)));const nod=t>23.6&&t<24.6?Math.sin((t-23.6)*19)*.09:t>34&&t<35.6?Math.sin((t-34)*13)*.08:0;
 claw.position.set(x,y+nod-sad*.35,Z);claw.rotation.set(sad*.5,0,-v*.09+(t>17.2&&t<21.3?Math.sin(t*2.2)*.04:0)+(t>19.5&&t<21?Math.sin(t*9)*.07:0));trolley.position.x=x;const top=5.95,len=Math.max(.1,top-(claw.position.y+.45));cable.scale.y=len;cable.position.set(x,claw.position.y+.45+len/2,Z);
 fingers.forEach(f=>{const o=lerp(.75,.32,g),d=lerp(-.5,-.75,g);if(f.i<2){f.inn.rotation.z=f.k*o;f.e.rotation.z=f.k*d}else{f.inn.rotation.x=o;f.e.rotation.x=d}});
 for(const[a,b]of HOLD)if(t>=a&&t<b){cookie.rig.g.position.set(claw.position.x,claw.position.y-1.42,Z);cookie.rig.g.rotation.z=claw.rotation.z*1.3}});
for(const[a,b]of[[0,.9],[1.0,2],[2.5,3.6],[4.6,5.6],[6.3,7],[7.7,8.9],[9.3,10.3],[11.1,12],[14,15.6],[16,17],[21.4,22]])S.sfx(a,'motor',.3,0,b-a);for(const t of[2.3,9.15,15.9])S.sfx(t,'click',.8);
// 0-5.8 first try
[gummy,donut,candy].forEach((a,i)=>a.feel(0,'joy').pose(0,'cheer').look(0,[0,4,.3]));cookie.feel(0,'asleep').pose(0,'sleep');cookie.pose(2.35,'idle').feel(2.6,'sleepy').feel(3.0,'shock').pose(3.0,'panic').look(3.6,'cam');
gummy.feel(2.6,'shock').pose(2.6,'idle');donut.feel(2.6,'shock').pose(2.6,'idle');candy.feel(2.6,'shock').pose(2.6,'idle').look(2.6,cookie);gummy.look(2.6,cookie);donut.look(2.6,cookie);
cookie.place(4.42,[.1,2.3,Z]).fall(4.45,4.95,[0,0,Z],{land:'bigthud'}).pose(4.95,'idle').feel(5.1,'angry').look(5.2,[0,4,.3]);S.shake(4.95,.08,.35);
// 6-12 second try: hide behind Donut
[gummy,candy].forEach(a=>a.feel(6,'joy').pose(6,'cheer').look(6,[0,4,.3]));gummy.slide(6.0,6.3,[-.65,0,.35]);candy.slide(6,6.3,[.1,0,1.15]);donut.slide(5.9,6.3,[1.15,0,.5]).feel(6.2,'smug').look(6.2,'cam');cookie.run(5.7,6.2,[1.25,0,-.55]).pose(6.3,'sneak').feel(6.3,'scared');
gummy.hop(6.6,7.0,null,{h:.35,sfx:false}).hop(7.1,7.5,null,{h:.35,sfx:false}).feel(8.0,'sad').pose(8.0,'idle').look(8,[1.2,2,0]);candy.feel(8.1,'sad').pose(8.1,'idle').look(8.1,[1.2,2,0]);donut.look(8.0,[1.2,3,0]).feel(8.4,'shock').slide(8.6,8.9,[1.9,0,.75]);cookie.slide(8.75,9.1,[1.25,0,Z],{e:'out'}).pose(9.15,'panic').feel(8.7,'shock').look(8.7,[1.25,3,.3]);cookie.feel(9.8,'angry').pose(10.1,'shrug').look(10.0,'cam');
cookie.place(10.92,[.6,2.18,Z]).fall(10.95,11.4,[.55,0,Z],{land:'bigthud'}).pose(11.4,'idle').feel(11.5,'angry');S.shake(11.4,.08,.35);
// 12.2 third try: under everybody
cookie.look(11.8,null).feel(12.3,'focus').place(12.35,[.45,0,-.15]);gummy.hop(12.0,12.4,[-.25,0,.2],{h:.4}).look(12,null).feel(12.2,'focus');donut.hop(12.05,12.5,[.45,0,.42],{h:.6}).look(12.1,null).feel(12.2,'focus');candy.hop(12.1,12.55,[1.15,0,.35],{h:.5}).feel(12.2,'focus').look(12.1,null);
S.sfx(13.3,'thud',.5).sfx(13.7,'thud',.5);[gummy,donut,candy].forEach((a,i)=>a.look(13.4,[.45,3,.3]).feel(13.6,'shock').slide(14.2,14.8+i*.05,[[-1.05,0,.3],[-.55,0,1.05],[1.55,0,.6]][i],{sfx:'squeak'}));cookie.feel(14.4,'sad').look(14.5,'cam').slide(15.3,15.6,[.45,0,Z]).feel(16.1,'angry').pose(16.1,'idle');
// 17 what do you want
[gummy,donut,candy].forEach(a=>a.look(16.2,cookie).feel(17,'neutral'));cookie.look(17.2,[.1,4.0,.6]).pose(17.4,'shrug').feel(17.4,'angry').feel(19.6,'neutral').pose(19.4,'idle').look(20.4,'cam').feel(20.5,'shock');S.sfx(20.2,'sparkle',.35);
const heart=(t0,t1,x,y,s)=>S.hud((c,t)=>{if(t<t0||t>t1)return;const k=ease.back(clamp((t-t0)/.2))*(t>t1-.15?clamp((t1-t)/.15):1)*s;c.save();c.translate(x,y-(t-t0)*22);c.scale(k,k);c.beginPath();c.moveTo(0,34);c.bezierCurveTo(-62,-8,-34,-54,0,-22);c.bezierCurveTo(34,-54,62,-8,0,34);c.fillStyle='#ff4d7a';c.strokeStyle='#14121f';c.lineWidth=12;c.lineJoin='round';c.stroke();c.fill();c.restore()});
heart(20.2,21.6,760,560,1.9);S.sfx(20.3,'heart',.5);
// 22 a friend
cookie.place(22.16,[.1,.5,Z]).fall(22.18,22.35,[.1,0,Z],{sfx:false}).slide(22.5,22.9,[.72,0,Z]).feel(22.6,'happy').look(22.8,[.75,2.5,.4]).feel(23.7,'love').look(24.5,'cam');S.sfx(23.6,'pop',.3).sfx(23.95,'pop',.3).sfx(24.25,'pop',.3);[gummy,donut,candy].forEach(a=>a.feel(23.7,'love'));
heart(23.8,25.1,860,700,1.3);
[cookie,gummy,donut,candy].forEach((a,i)=>a.pose(25.0,'dance').feel(25.0,'joy').look(25.0,'cam'));S.sfx(25.0,'tada',.4);
// 27.4 closing time: everyone leaves
[candy,gummy,donut].forEach((a,i)=>{const t=27.4+i*.28;a.pose(27.35,'idle').look(27.4,exit).hop(t,t+.5,[-1.0+.1*i,0,.3],{h:.4}).hop(t+.5,t+.95,[-1.75,.35,.1],{h:.9}).hide(t+.96);S.sfx(t+.96,'pop',.5)});cookie.pose(27.4,'idle').look(27.5,[.2,3,.3]).feel(27.6,'happy').pose(27.8,'wave').pose(28.4,'idle').walk(28.4,28.95,[-.9,0,.3]).look(28.4,null).hop(29.0,29.45,[-1.75,.35,.1],{h:.9}).hide(29.46);S.sfx(29.46,'pop',.5).sfx(30.0,'wrong',.15);
// 31.2 back again, with a blanket
const bl=new THREE.Group();Sc.add(bl);{const p=box(1.5,.12,1.2,.06,mat('#4fb6ff',{roughness:.95}),[0,.06,0],bl);for(let i=0;i<5;i++)box(.1,.125,1.21,.03,mat('#fff',{roughness:.95}),[-.6+i*.3,.062,0],bl);const q=box(.8,.24,.45,.11,mat('#fff',{roughness:.95}),[-.25,.2,-.35],bl)}
S.each(t=>{bl.visible=t>32.45;bl.position.set(.45,0,.3);bl.scale.setScalar(ease.back(clamp((t-32.45)/.25))||.001)});
cookie.place(31.2,[-1.75,.35,.1]).show(31.3,false).feel(31.3,'happy').look(31.3,[.2,3,.3]).hop(31.5,32.0,[-.7,0,.4],{h:.8}).walk(32.0,32.5,[.45,0,.35]).pose(33.0,'sit').feel(33.0,'love').feel(34.1,'sleepy').pose(34.6,'sleep').feel(34.7,'asleep');S.sfx(32.45,'puff',.4).sfx(34.0,'heart',.4);heart(33.9,35.4,820,760,1.5);
S.cam(0,'mid',[0,2.35,0],0,{d:9.6,h:.3}).cam(3.0,'mid',[0,2.6,0],.4,{d:7.4,h:.3}).cam(4.5,'mid',[0,1.5,0],.2,{d:8,h:.6}).cam(5.9,'mid',[.1,2.2,0],.3,{d:9.4,h:.4}).cam(9.4,'mid',[.6,2.4,0],.4,{d:7.4,h:.3}).cam(10.95,'mid',[.3,1.5,0],.2,{d:8,h:.6}).cam(12.2,'mid',[.1,2.0,0],.3,{d:9,h:.4}).cam(16.6,'close',[.1,2.15,.2],.4,{d:5.6,h:.3}).cam(21.6,'mid',[.2,1.6,0],.5,{d:8,h:.5}).cam(24.9,'mid',[0,1.75,0],.3,{d:8.8,h:.5}).cam(27.3,'mid',[-.2,1.85,0],.3,{d:9.4,h:.5}).cam(33.0,'mid',[.35,1.35,.2],.6,{d:6.6,h:.5});
S.cap(.3,2.0,'Everyone wants *out*',{size:104}).cap(3.1,4.4,'Not *Cookie!*',{size:120}).cap(6.2,7.8,'Try 2: *hide*',{size:120}).cap(9.5,11.0,'Cookie. *Again.*',{size:112}).cap(12.6,14.1,'Try 3: *pile up*',{size:112}).cap(17.4,19.4,'“WHAT do\nyou *WANT?!*”',{size:112}).cap(22.4,24.6,'It just wanted\na *friend*').cap(28.6,30.8,'Closing time…',{size:112}).cap(32.8,36,'Cookie came *back*',{size:108});
S.song('playful',0,2.2).song('playful',5.9,9.0).song('sneaky',12.2,15.8).song('calm',19.6,24.9).song('triumph',25,27.4).song('sad',28.4,31.2).song('calm',31.4,36);
S.play();
