// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:33.5,set:'plain',exposure:.7,look:{color:'#8fd6ee',floor:'#a9dff0'},captions:[],meta:{title:"The Door Won't Open for Candy 🍬🚪 #Shorts",channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:2.9,thumbText:'*WHY?!*',description:'',tags:[]}});
// ---- the building: a wall at z=-1 with a sliding glass door and, lower down, a much smaller one
const Z=-1,DX=-.45,DW=1.7,DH=2.45,TX=1.55,TW=1.25,TH=.98,g=new THREE.Group();S.scene.add(g);
const wall=mat('#ff8a5c',{roughness:.85}),trim=mat('#fff',{roughness:.4}),glassM=()=>new THREE.MeshStandardMaterial({color:'#d6f6ff',transparent:true,opacity:.3,roughness:.05,depthWrite:false});
const wb=(x0,x1,y0,y1)=>box(x1-x0,y1-y0,.3,.01,wall,[(x0+x1)/2,(y0+y1)/2,Z],g);
wb(-7,DX-DW/2,0,6.4);wb(DX-DW/2,DX+DW/2,DH,6.4);wb(DX+DW/2,TX-TW/2,0,6.4);wb(TX-TW/2,TX+TW/2,TH,6.4);wb(TX+TW/2,7,0,6.4);
box(DW+.3,.14,.42,.04,trim,[DX,DH+.05,Z],g);for(const k of[-1,1])box(.13,DH,.42,.04,trim,[DX+k*(DW/2+.05),DH/2,Z],g);
box(TW+.2,.09,.4,.03,trim,[TX,TH+.03,Z],g);for(const k of[-1,1])box(.08,TH,.4,.03,trim,[TX+k*(TW/2+.03),TH/2,Z],g);
const sg=box(3.0,.8,.16,.08,mat('#5b2fc9',{roughness:.4}),[DX,3.55,Z+.22],g);label('PARTY!',2.7,.68,{color:'#ffe14d',par:g,pos:[DX,3.55,Z+.32]});
const eye=box(.62,.3,.24,.1,mat('#2a2f4a',{roughness:.3}),[DX,DH+.36,Z+.24],g);const led=new THREE.MeshBasicMaterial({color:'#ff3b4e',toneMapped:false});const lens=sph(.1,led,[DX,DH+.36,Z+.36],g);lens.castShadow=false;
box(.26,.13,.12,.04,mat('#2a2f4a'),[TX,TH+.2,Z+.2],g);const led2=new THREE.MeshBasicMaterial({color:'#ff3b4e',toneMapped:false});const l2=sph(.04,led2,[TX,TH+.2,Z+.27],g);l2.castShadow=false;label('SMALL SNACKS',.8,.14,{color:'#fff',par:g,pos:[TX,TH+.4,Z+.16]});
// inside
box(14,7,.2,.05,mat('#7a3fd0',{roughness:.9}),[0,3.4,-5.2],g);const ball=sph(.32,mat('#eef3ff',{metalness:.9,roughness:.15}),[DX,2.15,-3.7],g);cyl(.01,.01,3,trim,[DX,3.8,-3.7],g);
const bal=[['#ffd23f',-1.15,.0],['#4fdc8a',-.95,.9],['#ff5a8a',.25,.3],['#5fc3ff',.05,1.1]].map(([c,x,h])=>{const b=sph(.24,mat(c,{roughness:.25}),[x,1.1+h,-4.2],g);b.scale.y=1.15;cyl(.008,.008,1.1+h,trim,[x,(1.1+h)/2-.1,-4.2],g);return b});
for(let i=0;i<9;i++){const q=mesh(new THREE.ConeGeometry(.13,.26,3),mat(['#ffd23f','#ff5a8a','#5fc3ff'][i%3]),[DX-1.1+i*.28,2.35-.1*Math.sin(i/8*3.14),-4.8],g);q.rotation.x=Math.PI}
const gl=[-1,1].map(k=>{const q=new THREE.Group();g.add(q);const p=box(DW/2,DH,.05,.01,glassM(),[0,DH/2,0],q);p.castShadow=false;box(.05,DH,.07,.01,trim,[-k*(DW/4-.03),DH/2,0],q);const s=mesh(new THREE.PlaneGeometry(.1,1.5),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.35,depthWrite:false}),[k*.05,1.4,.04],q);s.rotation.z=-.35;s.castShadow=false;q.k=k;return q});
const tg=new THREE.Group();g.add(tg);{const p=box(TW,TH,.05,.01,glassM(),[0,TH/2,0],tg);p.castShadow=false;box(TW,.05,.07,.01,trim,[0,TH-.03,0],tg)}
// [time, open 0..1]
const OP=[[0,1],[1.3,0],[4.15,1],[5.6,0],[13.6,1],[14.75,0],[18.3,1],[20.2,0],[24.5,1],[26.05,0]],TO=[[30.3,1]];const val=(L,t,d)=>{let v=0;for(const[a,b]of L){const k=Math.min(1,Math.max(0,(t-a)/d));if(t>=a)v=v+(b-v)*(k*k*(3-2*k))}return v};
S.each(t=>{const o=val(OP,t,.3);gl.forEach(q=>q.position.set(DX+q.k*(DW/4+o*DW*.47),0,Z-.02-o*.02));tg.position.set(TX,-val(TO,t,.35)*TH*1.05,Z);
 const blink=(a,b)=>t>=a&&t<b;led.color.set(o>.3||blink(24.2,24.6)?'#3dff8a':'#ff3b4e');lens.scale.setScalar(1+(blink(7.9,8.3)||blink(11.9,12.3)?.6*Math.abs(Math.sin(t*16)):0));led2.color.set(t>30.25?'#3dff8a':'#ff3b4e');ball.rotation.y=t;bal.forEach((b,i)=>b.position.x+=0)});
for(const[t,v]of OP)if(t>0)S.sfx(t,v?'whoosh':'zip',.4);for(const[t,v]of OP)if(v&&t>0)S.sfx(t-.05,'ding',.35);
// ---- cast
const candy=S.add('candy',{at:[1.2,0,1.5],scale:1.35}),donut=S.add('donut',{at:[DX,0,-.6]}),chips=S.add('chips',{at:[-3.8,0,.9]}),fry=S.add('fry',{at:[3.9,0,1.2],scale:1.1});
const IN=(x=DX,z=-2.7)=>[x,0,z];
// 0-3.4
donut.walk(0,1.15,IN(-.1,-2.9)).feel(0,'happy');candy.feel(0,'joy').look(0,donut).run(.15,1.45,[DX,0,-.45]).feel(1.45,'asleep').squash(1.45,.5).slide(1.5,1.9,[DX,0,.15],{e:'out'}).feel(1.9,'shock').turn(2.0,.35).look(2.0,'cam').pose(2.1,'shrug');S.sfx(1.45,'bigthud',.8).shake(1.45,.09,.3).fx(1.47,'stars',[DX,.7,-.5]);
donut.look(1.6,candy).turn(1.6,0);
// 3.6 chips
chips.walk(3.4,4.5,[DX-.15,0,-.2]).feel(3.4,'happy').walk(4.5,5.4,IN(-1.0,-2.8)).turn(5.6,.2).look(5.7,candy);candy.pose(3.2,'idle').slide(3.5,3.9,[.75,0,.5]).look(3.5,chips).feel(3.6,'neutral').feel(5.5,'happy');
candy.walk(5.7,6.2,[DX,0,.1]).turn(6.2,2.75).look(6.2,[DX,3,Z]).pose(6.35,'wave').hop(7.0,7.35,null,{h:.7}).hop(7.4,7.75,null,{h:.9});S.sfx(8.0,'wrong',.5);candy.pose(7.8,'idle').turn(8.3,.4).look(8.3,'cam').feel(8.3,'sad');
// 9 dancing
candy.feel(9.1,'focus').turn(9.0,0).pose(9.15,'dance').feel(9.3,'joy').spin(10.4,11.1,2).pose(11.5,'cheer').look(11.4,null);S.sfx(11.95,'wrong',.5);candy.pose(12.1,'idle').feel(12.1,'angry').look(12.1,[DX,3,Z]);S.fx(11.5,'sparkle',[DX,1,.2]);
// 12.6 sneaking in behind Fry
fry.walk(12.5,13.6,[DX+.1,0,-.35]).feel(12.5,'happy').walk(13.6,14.6,IN(.05,-2.8)).turn(14.8,0).look(14.9,candy);candy.slide(12.5,12.9,[1.35,0,.85]).look(12.6,fry).feel(12.7,'smug').pose(13.0,'sneak').walk(13.05,14.75,[DX+.05,0,-.5]).squash(14.8,.5).feel(14.8,'asleep').slide(14.85,15.2,[DX,0,.1],{e:'out'}).pose(14.8,'idle').feel(15.2,'sad');S.sfx(14.8,'bigthud',.8).shake(14.8,.08,.3).fx(14.82,'stars',[DX,.7,-.5]);
// 16 gives up, next to the little door
candy.walk(15.9,16.6,[.75,0,.35]).pose(16.6,'sad').feel(16.6,'sad').look(16.7,[.9,0,1.4]);S.sfx(17.0,'puff',.3);
donut.look(16,candy).feel(16.6,'sad');chips.feel(16.6,'sad');fry.feel(16.6,'sad');
chips.walk(18.4,19.5,[-1.35,0,.3]).turn(19.6,.6).look(19.6,candy);donut.walk(18.7,19.8,[-.3,0,.1]).turn(19.8,.7).look(19.8,candy);fry.walk(18.9,20.0,[-.75,0,-.35]).turn(20,.7).look(20,candy);
candy.look(18.6,donut).feel(19.3,'neutral').pose(19.4,'idle');chips.emote(20.2,'!').feel(20.2,'joy');
// 21 the tower
chips.place(21.0,[DX,0,.25]).turn(21,0,.01).feel(21,'focus').look(21,null);donut.place(21.0,[DX,1.42,.25]).turn(21,0,.01).look(21,null).feel(21,'focus');fry.place(21.0,[-1.55,0,.6]).turn(21,.5,.01).look(21,candy).pose(21,'point').feel(21,'joy');
candy.place(21.0,[.9,0,.8]).turn(21,null,.01).look(21,[DX,3,0]).feel(21,'happy').hop(21.35,21.8,[.2,.9,.55],{h:.9}).hop(21.8,22.25,[DX,2.52,.25],{h:.6}).turn(22.4,Math.PI-.35).look(22.6,null).feel(22.3,'scared');
S.each(t=>{if(t<21||t>25.1)return;const w=Math.sin((t-22)*5)*.05*Math.min(1,Math.max(0,(t-22)*2))*(t<24.2?1:.3);donut.rig.g.position.x+=w;if(t>22.25&&t<24.95)candy.rig.g.position.x+=w*2.2;chips.rig.g.rotation.z+=w*.4});
candy.pose(22.8,'wave').look(23.2,null).feel(23.4,'focus');S.sfx(23.0,'drum',.4,0,1.1);S.sfx(24.35,'tada',.7);
candy.pose(24.4,'cheer').feel(24.4,'joy').turn(24.5,Math.PI).hop(24.95,25.75,[DX,0,-2.35],{h:.15}).pose(25.8,'cheer').turn(25.8,0);chips.feel(24.5,'joy');donut.feel(24.5,'joy').hop(25.6,26.0,[1.2,0,.5],{h:.3}).walk(28.6,29.4,[-.1,0,.45]).look(26.2,candy).turn(26.2,2.6);chips.turn(26.3,2.8).look(26.3,candy).slide(26.0,26.4,[-2.05,0,.3]);fry.pose(24.5,'cheer').pose(26.3,'idle').walk(26.1,26.7,[-1.85,0,-.35]).turn(26.3,2.6).look(26.3,candy);
S.fx(25.8,'confetti',[DX,1.8,-2.6]);
// 27.3 alone
candy.pose(27.1,'idle').feel(27.2,'neutral').look(27.2,[-3,.5,-2.5]).look(27.8,[3,.5,-2.5]).look(28.3,'cam').feel(28.3,'sad').walk(28.9,30.0,[TX,0,-2.2],{stay:0}).pose(29.4,'sad');S.sfx(28.3,'wrong',.25);
// 30.3 the small door
[chips,donut,fry].forEach((a,i)=>a.turn(28.6+i*.1,1.2-.2*i));S.sfx(30.25,'ding',.7).sfx(30.3,'whoosh',.4);candy.pose(30.4,'idle').feel(30.45,'shock').emote(30.5,'?').walk(30.95,31.6,[TX,0,-.25]).look(31.5,[TX,1.6,0]).look(32.1,'cam').feel(32.2,'smug').feel(31.6,'neutral');
[chips,donut,fry].forEach(a=>a.feel(30.5,'shock').look(30.4,[TX,.4,Z]));chips.look(32.3,'cam').turn(32.3,.3);donut.look(32.4,'cam').turn(32.4,.3);
S.cam(0,'mid',[DX+.3,1.45,-.5],0,{d:7.6,h:1.2}).cam(1.8,'close',[DX,.75,0],.3,{d:4.6}).cam(3.35,'mid',[-.15,1.5,-.5],.35,{d:8.6,h:1.2}).cam(7.85,'close',[DX,2.65,Z],0,{d:3.6,h:.2}).cam(8.35,'close',[DX,.6,.1],0,{d:4.6}).cam(9.0,'mid',[DX+.1,1.4,0],.3,{d:8,h:1.2}).cam(11.85,'close',[DX,2.65,Z],0,{d:3.6,h:.2}).cam(12.4,'mid',[.1,1.4,-.3],0,{d:8.4,h:1.2}).cam(15.4,'mid',[0,1.1,-.3],.4,{d:7}).cam(16.7,'close',[.95,.65,0],.4,{d:4.8}).cam(18.2,'mid',[-.15,1.35,-.3],.4,{d:8.2,h:1.2}).cam(21.0,'mid',[-.3,1.75,0],0,{d:8.4,h:.8}).cam(23.1,'close',[DX,2.75,0],.3,{d:4.6,h:.6}).cam(24.15,'mid',[-.35,1.65,-.4],0,{d:8.2,h:.8}).cam(27.0,'close',[DX,.95,-1.5],.5,{d:5.6,h:.6}).cam(28.7,'mid',[.25,1.15,-.6],.5,{d:7.4,h:.9}).cam(31.1,'mid',[.85,1.05,-.6],.6,{d:6.8,h:.9});
S.cap(.05,1.4,'It opens for *Donut*').cap(1.9,3.3,'Not for *Candy.*',{size:112}).cap(3.8,5.5,'It opens for *Chips*').cap(6.3,7.8,'*HELLO?!*',{size:140}).cap(9.2,11.6,'Maybe it likes\n*dancing?*').cap(12.8,14.6,'*Sneaky…*',{size:130}).cap(16.6,18.1,'Fine.\n*Have fun.*').cap(20.2,20.95,'*IDEA!*',{size:140}).cap(22.4,24.1,'Can you see me\n*NOW?*',{size:112}).cap(25.8,27.0,'*I’M IN!*',{size:140}).cap(27.6,29.0,'…*alone.*',{size:120}).cap(31.3,33.5,'Candy had its\n*own door*',{size:108});
S.caps.forEach(k=>k.y=k.s.includes('\n')?235:215);
S.song('playful',0,1.4).song('playful',3.3,11.8).song('sneaky',12.4,14.7).song('sad',15.4,18.2).song('playful',18.4,22.9).song('triumph',24.35,27.1).song('playful',30.9,33.5);
S.play();
