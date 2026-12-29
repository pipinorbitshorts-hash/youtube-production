// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,ease,lerp,kf} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'plain',exposure:.78,look:{color:'#6fc3f5',floor:'#ffd9a0'},captions:[],meta:{title:'Cookie Is Not Ready for the Milk 🍪🥛 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:15.4,thumbText:'*NOPE.*',description:'',tags:[]}});
const Sc=S.scene,GX=-.55,BY=6.2,BX=.95; // glass centre, board height, where a diver stands
// ---- the pool: a very big glass of milk, a ladder and a ruler for a diving board
const gm=new THREE.MeshStandardMaterial({color:'#e8f7ff',transparent:true,opacity:.26,roughness:.05,side:THREE.DoubleSide,depthWrite:false});const wall=cyl(1.35,1.15,2.9,gm,[GX,1.45,-.4],Sc,true);wall.castShadow=false;wall.renderOrder=3;const rim=mesh(new THREE.TorusGeometry(1.35,.05,12,64),mat('#fff',{roughness:.1}),[GX,2.9,-.4],Sc);rim.rotation.x=Math.PI/2;cyl(1.17,1.17,.1,mat('#e8f7ff',{roughness:.1}),[GX,.05,-.4],Sc);
const milk=new THREE.Group();Sc.add(milk);milk.position.set(GX,.1,-.4);const mk=mat('#ffffff',{roughness:.35,emissive:'#ffffff',emissiveIntensity:.12});const body=cyl(1.29,1.12,2.35,mk,[0,1.175,0],milk);
for(const k of[-1,1])box(.09,BY,.09,.03,mat('#ff6b4a'),[2.15,BY/2,k*.4],Sc);for(let i=0;i<11;i++){const r=cyl(.045,.045,.8,mat('#ff6b4a'),[2.15,.4+i*.56,0],Sc);r.rotation.x=Math.PI/2}
const board=new THREE.Group();board.position.set(2.35,BY-.07,0);Sc.add(board);{const b=box(2.3,.13,.85,.03,mat('#ffcf3f',{roughness:.5}),[-1.1,0,0],board);for(let i=0;i<20;i++)box(.025,.01,i%5?.2:.36,.003,mat('#5a3a10'),[-.15-i*.105,.07,.3-(i%5?0:.07)],board).castShadow=false}
// judges sit somewhere else entirely, so they get their own shots
const JX=16;const J=[S.add('chips',{name:'j1',at:[JX-1.2,.55,-.4],scale:.95}),S.add('popcorn',{name:'j2',at:[JX,.95,-.4]}),S.add('soda',{name:'j3',at:[JX+1.2,.8,-.4]})];const P=J.map((j,i)=>S.add('podium',{name:'p'+i,at:[JX-1.2+i*1.2,0,.35],text:'',color:['#ff6b4a','#3fbf9a','#8a63e8'][i]}));
const score=(t,a)=>{P.forEach((p,i)=>{p.set(t+i*.18,a[i]);S.sfx(t+i*.18,'ding',.3)})};P.forEach(p=>p.set(0,'?'));J.forEach(j=>j.feel(0,'neutral').look(0,'cam'));
const cookie=S.add('cookie',{at:[BX,BY,0],scale:1.05}),donut=S.add('donut',{at:[BX,BY,0]}),candy=S.add('candy',{at:[9,0,0],scale:1.05,hidden:true}),gummy=S.add('gummy',{at:[9,0,0],hidden:true});
// a dive: from the board, up, over and down into the milk
const splash=(t,n=1)=>{S.sfx(t,'splash',.75).sfx(t+.05,'bubble',.35);S.fx(t,'splash',[GX,2.5,-.2],50).fx(t+.03,'splash',[GX,2.75,-.1],n*50)};
const dive=(a,t,spin,ax='z')=>{S.sfx(t,'boing',.6).sfx(t+.45,'fall',.35,0,.7);a.hop(t,t+.5,[.1,BY+1.0,0],{h:.35,sfx:false}).fall(t+.5,t+1.15,[GX,1.7,-.4],{sfx:false}).spin(t+.1,t+1.12,spin,ax).hide(t+1.16);splash(t+1.13)};
S.each(t=>{const D=[1.0,6.1,9.0,27.55];let r=0;for(const a of D){const u=t-a;if(u>-.25&&u<1.6)r+=u<0?.09*Math.sin((u+.25)/.25*1.57):.16*Math.exp(-u*3)*Math.cos(u*24)}if(t>13.4&&t<17.2)r+=Math.sin(t*38)*.012;board.rotation.z=r;const bend=r*-1.35;[cookie,donut,candy,gummy].forEach(a=>{const g=a.rig.g;if(Math.abs(g.position.y-BY)<.02&&g.position.x<2)g.position.y+=bend*.9});
 // the milk: ripples, then all of it leaves at once
 const v=kf(t,[[0,1],[28.7,1],[28.95,.06,'out']]);let w=0;for(const a of[2.13,7.23,10.13]){const u=t-a;if(u>0&&u<2)w+=.05*Math.exp(-u*2.5)*Math.sin(u*18)}body.scale.y=v*(1+w);body.position.y=1.175*v*(1+w)});
// 0 donut
cookie.hide(0);donut.feel(0,'smug').look(0,'cam').pose(.3,'cheer').feel(1.0,'joy');dive(donut,1.0,2);cookie.place(.01,[9,0,0]);
J.forEach((j,i)=>j.feel(3.0,'joy').pose(3.0,'cheer').pose(4.6,'idle').feel(4.6,'neutral'));score(3.1,['10','10','9']);S.sfx(3.0,'tada',.4);
// 5 candy, cannonball
candy.place(5.0,[BX,BY,0]).show(5.0,false).feel(5.0,'joy').pose(5.0,'cheer').look(5.0,'cam');dive(candy,6.1,3,'x');
gummy.place(7.9,[BX,BY,0]).show(7.9,false).feel(7.9,'joy').look(7.9,'cam').pose(7.9,'stretch');S.sfx(9,'boing',.6).sfx(9.4,'fall',.35,0,.7);gummy.hop(9.0,9.5,[.1,BY+1,0],{h:.35,sfx:false}).fall(9.5,10.12,[GX,1.7,-.4],{sfx:false}).spin(9.1,9.6,.25,'z').hide(10.15);splash(10.13);S.sfx(10.12,'snap',.9);
J.forEach(j=>j.feel(10.9,'shock').pose(10.9,'idle').feel(11.7,'sour'));score(11.0,['10','8','OW']);
// 12.4 cookie's turn
cookie.place(12.4,[1.9,BY,0]).show(12.4,false).feel(12.4,'neutral').look(12.4,'cam').walk(12.7,13.5,[BX,BY,0]).look(13.6,[GX,0,0]).feel(13.9,'shock').pose(14.2,'scared').feel(14.6,'scared').look(15.1,'cam').emote(14.0,'!',.7);S.sfx(14.3,'heart',.6).sfx(15.0,'heart',.6).sfx(15.7,'heart',.6).sfx(16.4,'heart',.6);
gummy.spin(16.0,16.1,-.25,'z');const heads=[[donut,-.3],[candy,.33],[gummy,.02]];heads.forEach(([a,x],i)=>{a.place(16.9,[GX+x*1.7,2.0+(i==1?.32:0),-.4+(i==2?-.45:.25)]).show(16.9,false).spin(16.9,16.901,0,'y').feel(16.9,'joy').pose(16.9,'cheer').look(16.9,[BX,BY,0]).turn(16.9,0,.01)});
S.each(t=>{if(t<16.9||t>19.9&&t<24)return;heads.forEach(([a],i)=>{if(t<28.8)a.rig.g.position.y+=Math.sin(t*3+i*2)*.06})});
cookie.pose(19.9,'idle').feel(19.9,'sad').look(19.9,'cam').feel(20.9,'sad').pose(21.3,'shrug').turn(22.2,1.0).pose(22.2,'sad').walk(22.5,23.2,[1.55,BY,0]).look(22.3,[4,BY,0]);S.sfx(20.6,'puff',.3).sfx(22.4,'sadtrombone',.35);
heads.forEach(([a],i)=>a.place(23.6,a._end().toArray()).pose(23.6,'idle').feel(23.6,'sad').look(23.6,'cam').feel(24.6+i*.2,'happy').look(24.8,donut));gummy.emote(24.4,'!',.7);
// 25.4 no jump needed: they hold up a straw slide? no. the board decides.
cookie.place(25.4,[1.5,BY,0]).feel(25.4,'sad').turn(25.4,.9,.01).pose(25.4,'sad').look(25.4,[4,BY-1,0]);S.sfx(26.1,'purr',.0);
const fly=mesh(new THREE.SphereGeometry(.05,12,10),mat('#20202c'),null,Sc);const w1=[-1,1].map(k=>{const q=sph(.06,mat('#fff',{transparent:true,opacity:.7}),[k*.05,.05,0],fly);q.scale.set(1,.35,.6);return q});S.each(t=>{fly.visible=t>25.5&&t<28;const k=ease.io(clamp((t-25.6)/1.1));fly.position.set(lerp(-1.6,1.45,k)+Math.sin(t*9)*.06,lerp(BY+2,BY+1.13,k)+Math.sin(t*13)*.06*(1-k),.35);w1.forEach((q,i)=>q.rotation.z=(i?1:-1)*Math.sin(t*90)*.6)});S.sfx(25.6,'motor',.12,0,1.0);
cookie.feel(26.75,'neutral').look(26.75,[1.5,BY+1.6,1]).feel(27.0,'sour').feel(27.4,'shock').hop(27.45,27.95,[.1,BY+1.2,0],{h:.5,sfx:false}).pose(27.45,'panic').turn(27.5,0).fall(27.95,28.7,[GX,.2,-.4],{sfx:false}).spin(27.5,28.68,2,'z').pose(28.75,'idle').feel(28.8,'asleep');S.sfx(27.42,'puff',.8).sfx(27.45,'boing',.8).sfx(27.95,'fall',.5,0,.75);S.sfx(28.7,'bigthud',1).sfx(28.7,'splash',1).sfx(28.85,'splash',.8).shake(28.7,.2,.8);
for(let i=0;i<4;i++)S.fx(28.7+i*.05,'splash',[GX+(i-1.5)*.5,2.6,-.1],60);
heads.forEach(([a,x],i)=>a.feel(28.0,'shock').look(28.0,[.1,BY,0]).toss(28.72,29.35+i*.08,[[-2.05,0,.7],[1.2,0,.9],[.35,0,1.7]][i],{h:2.2,land:'thud'}).feel(29.6,'neutral').look(29.7,cookie));
const drip=[...Array(60)].map((_,i)=>{const q=sph(.09+.05*(i%3),mk,null,Sc);q.scale.y=.25;q.i=i;return q});S.each(t=>drip.forEach(q=>{q.visible=t>28.95+q.i*.006;const a=q.i*2.4,r=1.5+(q.i%9)*.3;q.position.set(GX+Math.cos(a)*r,.02,Math.sin(a)*r*.7+.2)}));
cookie.feel(29.8,'sleepy').look(29.9,'cam').feel(30.3,'neutral').feel(30.7,'happy').pose(30.8,'cheer');
// 31.3 the judges, soaked
J.forEach((j,i)=>j.feel(31.3,'sour').pose(31.3,'idle').look(31.3,'cam').feel(32.1,'neutral').feel(33.0,'joy').pose(33.0,'cheer'));const wet=[];J.forEach((j,i)=>{for(let k=0;k<7;k++){const q=sph(.13+.05*(k%3),mk,[(k-3)*.14,j.h-.02-.05*Math.abs(k-3)+(i==1?.02:0),.12+.1*(k%2)],Sc);q.position.x+=JX-1.2+i*1.2;q.position.y+=[.55,.95,.8][i];q.position.z-=.4;q.scale.y=.6+.4*(k%2);wet.push(q)}});S.each(t=>wet.forEach(q=>q.visible=t>31));
P.forEach((p,i)=>{p.set(31.0,'?');p.set(32.5+i*.2,'10');S.sfx(32.5+i*.2,'ding',.45)});S.sfx(33.1,'tada',.6).fx(33.1,'confetti',[JX,2.6,.6]);
const wide=(t,d=0)=>S.cam(t,'mid',[.35,4.0,0],d,{d:12.4,h:-.2}),top=(t,d=0,z=6)=>S.cam(t,'mid',[.75,BY+.55,0],d,{d:z,h:.5}),jud=t=>S.cam(t,'mid',[JX,1.25,0],0,{d:9.4,h:.5});
top(0);wide(1.1,.25);jud(2.95);top(5.0);wide(6.1,.25);top(7.9);wide(9.05,.25);jud(10.85);top(12.4);S.cam(14.0,'close',[BX,BY+.5,0],.3,{d:4.4,h:.4});S.cam(16.9,'mid',[GX,2.3,-.2],0,{d:6.4,h:2.2});top(19.85,0,5);S.cam(23.55,'mid',[GX,2.2,-.2],0,{d:6.2,h:1.2});S.cam(25.4,'mid',[.95,BY+.75,0],0,{d:5.2,h:.4});wide(27.6,.2);S.cam(29.4,'mid',[GX,1.3,0],.5,{d:9.6,h:1.1});jud(31.25);
S.cap(.02,1.08,'Milk diving *finals!*',{size:102}).cap(5.05,6.08,'*CANNONBALL!*',{size:118}).cap(10.3,12.2,'Belly *flop.*',{size:125}).cap(12.6,13.9,'Cookie’s turn',{size:115}).cap(14.6,16.7,'…that’s *high.*',{size:118}).cap(17.1,19.6,'“*JUMP! JUMP!*”',{size:112}).cap(20.1,22.2,'*Nope.*',{size:150}).cap(26.9,27.5,'*ah…*',{size:140}).cap(27.55,28.65,'*CHOO!*',{size:130}).cap(29.7,31.2,'Who *drank*\nthe pool?').cap(33.0,35,'*Perfect.*',{size:140});
for(const t of[29.6,30.0,30.35,31.5,31.9])S.sfx(t,'bubble',.45);S.sfx(30.8,'boing',.5).sfx(31.35,'squeak',.5).song('playful',29.8,32.3);
S.song('triumph',0,2.8).song('playful',5,8.9).song('sneaky',12.4,16.8).song('chase',16.9,19.8).song('calm',23.6,26.7).song('triumph',33.1,35);
S.caps.forEach(k=>{if(/CHOO/.test(JSON.stringify(k)))k.y=(k.y||340)+560});S.play();
