// FORMAT: short
import {story,THREE,mat,mesh,sph,kf,clamp,ease} from '../src/story.js';
import {face} from '../src/common.js';
const S=story({dur:31.5,set:'kitchen',time:'night',captions:[],meta:{title:'Only One Snack Can Open This Jar 🍪🔒 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:2,thumbText:'ONLY *ONE*\ncan open it',description:'Donut tried. Gummy tried. Soda shook it. Then a crumb tripped.\n\nOriginal animation, narration, music and sound.',tags:['snacks','animation','funny','shorts']}});
// the jar: tips toward camera at the reveal so we can see inside
const jar=new THREE.Group(),tip=new THREE.Group();tip.position.set(0,0,.75);jar.position.set(0,0,-.75);tip.add(jar);S.scene.add(tip);
const cyl=(a,b,h,open)=>new THREE.CylinderGeometry(a,b,h,48,1,open);
const cer=mat('#ff8a5c',{roughness:.3});
mesh(cyl(.75,.66,1.5,true),cer,[0,.75,0],jar);
mesh(cyl(.72,.63,1.48,true),mat('#3a1f24',{side:THREE.BackSide,roughness:.9}),[0,.76,0],jar);
mesh(cyl(.66,.66,.06),mat('#6a3a40'),[0,.04,0],jar);
const rim=mesh(new THREE.TorusGeometry(.74,.07,12,48),mat('#fff3df'),[0,1.5,0],jar);rim.rotation.x=Math.PI/2;
const lid=new THREE.Group();lid.position.set(0,1.52,0);jar.add(lid);mesh(cyl(.8,.8,.18),mat('#38456b'),[0,.08,0],lid);sph(.2,mat('#ffcf3f',{metalness:.4}),[0,.3,0],lid);
const txt=(s,w,h,color)=>{const cv=document.createElement('canvas');cv.width=512;cv.height=256;const c=cv.getContext('2d');c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';const L=s.split('\n');c.font=`${s==='COOKIES'?110:200/L.length}px Lilita`;L.forEach((l,i)=>c.fillText(l,256,128+(i-(L.length-1)/2)*200/L.length));const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));return p};
const label=txt('COOKIES',1,.5,'#fff3df');label.position.set(0,1.2,.77);jar.add(label);
const pad=mesh(cyl(.3,.3,.08),mat('#fff'),[0,.58,.71],jar);pad.rotation.x=Math.PI/2;
const lightM=new THREE.MeshBasicMaterial({color:'#8fa0c8',toneMapped:false});const ring=mesh(new THREE.TorusGeometry(.31,.05,10,40),lightM,[0,.58,.76],jar);
const print=new THREE.Group();print.position.set(0,.58,.76);jar.add(print);for(let i=1;i<5;i++){const a=new THREE.Mesh(new THREE.TorusGeometry(i*.052,.011,6,24,4.9),new THREE.MeshBasicMaterial({color:'#8b5a5a'}));a.rotation.z=i*1.3;print.add(a)}
const note=txt('BACK\nAT 9',1,.55,'#fff3df');note.rotation.x=-Math.PI/2;note.position.set(0,.09,0);jar.add(note);
const donut=S.add('donut',{at:[-2.6,0,.7],scale:.95}),gum=S.add('gummy',{at:[2.7,0,.6],scale:.95}),soda=S.add('soda',{at:[3,0,.2],scale:.95}),crumb=S.add('cookie',{at:[-3,0,1],scale:.34,name:'crumb'});
donut.feel(0,'focus');gum.feel(0,'neutral');
donut.walk(.2,2.6,[-1.25,0,.55]).look(2.4,[0,.6,.8]).feel(2.6,'smug').walk(3.2,4,[-.45,0,1.05],{sfx:false}).feel(5,'shock').squash(5,.25).walk(5.6,6.6,[-1.55,0,.3]).feel(6,'sad').look(6.5,null);
S.sfx(4.6,'tick',.6).sfx(5,'wrong',.6).emote?.call;donut.emote(5.1,'✗',1);
gum.walk(6.8,8.2,[.55,0,1.05]).feel(8.2,'focus').hop(8.6,9.1,[.45,0,1.1],{h:.4,sfx:false}).feel(10,'shock').walk(10.8,11.8,[1.45,0,.35]).feel(11,'sad');
S.sfx(8.7,'squeak',.5).sfx(9.4,'squeak',.45).sfx(10,'wrong',.6);gum.emote(10.1,'✗',1);
soda.walk(12,13.2,[1.0,0,.55]).feel(12.5,'angry').pose(13.2,'tremble').feel(14.6,'joy').hop(15.4,16.2,[1.7,0,.4],{h:.9}).feel(15.4,'shock').pose(15.6,'idle').feel(16.4,'sad');
S.sfx(13.3,'drum',.5,0,1.8).sfx(15.3,'fizz',.8,0,1);S.fx(15.35,'splash',[1,1.3,.6]);S.shake(13.3,.04,1.6);
donut.look(12.6,soda);gum.look(12.6,soda);
crumb.walk(16.8,19,[-.9,0,1.5]).feel(17,'happy').hop(19.2,20,[-.05,.45,1.0],{h:.7,sfx:false}).feel(19.2,'shock');
S.sfx(19.2,'whoosh',.5).sfx(20,'pop',.8).sfx(20.6,'ding',.7).sfx(21,'tada',.7);
crumb.look(20.8,'cam').feel(21,'joy').walk(22.2,23.2,[-1.1,0,1.45]).feel(23.2,'happy');
for(const a of[donut,gum,soda]){a.look(20,[0,.6,.8]);a.feel(20.6,'shock')}
donut.look(24.5,[0,.6,.3]).feel(25.6,'shock');gum.look(24.5,[0,.6,.3]).feel(25.8,'sad');soda.look(24.5,[0,.6,.3]).feel(26,'shock');crumb.look(25,[0,.6,.3]).feel(26,'shock');
S.sfx(22.4,'click',.7).sfx(23.4,'whoosh',.6).sfx(24.4,'thud',.8).sfx(25.4,'sadtrombone',.5);
S.sfx(29.6,'click',.8);
S.each(t=>{
 const wob=t>13.3&&t<15.2?Math.sin(t*40)*.09:0;
 const k=ease.io(clamp((t-23.4)/1))-ease.io(clamp((t-28.8)/.7));
 tip.rotation.z=wob;tip.rotation.x=k*1.3;tip.position.y=k*.45;
 const open=ease.back(clamp((t-22.4)/.5))*(1-ease.io(clamp((t-29.4)/.4)));lid.position.set(open*1.5,1.52+Math.sin(open*Math.PI)*.9+open*.0,-open*.5);lid.rotation.z=-open*.7;lid.visible=!(t>23.2&&t<29.2);
 const bad=(t>5&&t<6)||(t>10&&t<11);const good=t>20&&t<29.5;
 lightM.color.set(bad?'#ff3b4e':good?'#46e07a':(t>4.4&&t<5)||(t>9.4&&t<10)?'#ffd23f':'#8fa0c8');
 note.visible=t>22.6&&t<29.4;
});
S.cam(0,'wide',[0,.9,0]).cam(3,'mid',[-.35,.9,.4],.5).cam(6.8,'mid',[.3,.9,.4],.5).cam(12,'mid',[.4,.95,.2],.4).cam(16.8,'mid',[-.5,.6,.8],.5).cam(19,'close',[-.2,.55,1],.4).cam(22,'mid',[0,1,0],.5).cam(23.6,'mid',[0,.8,.5],.5,{h:3.4,d:6.2}).cam(29,'wide',[0,.9,0],.6);
const v={voice:'am_michael',speed:1.1};
S.vo(.15,'Only one snack can open this jar.',v).vo(3,'Donut tried first. Denied.',v).vo(6.9,'So Gummy tried. But gummies have no fingerprints.',v).vo(12.2,'Therefore, Soda shook it. Bad idea.',v).vo(17,'Then a tiny crumb tripped,',v).vo(20.2,'and the lock said yes.',v).vo(23.3,'But the jar was already empty.',v).vo(27,'Which is strange, because',v);
S.cap(0,3,'Only *ONE* snack\ncan open this').cap(3,5,'*Donut* tries…').cap(5,6.8,'*DENIED*',{size:140}).cap(6.9,9.6,'*Gummy* tries…').cap(9.7,12,'No *fingerprints!*').cap(12.2,15.2,'*Soda* shakes it').cap(15.3,16.9,'Bad *idea*').cap(17,20,'A tiny *crumb*\ntrips…').cap(20.2,22.6,'*YES!*',{size:150}).cap(23.3,26.8,'…it’s already\n*EMPTY*').cap(27,29.2,'Which is *strange*,\nbecause…').cap(29.6,31.5,'only *ONE* snack…');
S.song('sneaky',0,20).song('triumph',20.6,23.2).song('spooky',24,31.5);
S.play();
