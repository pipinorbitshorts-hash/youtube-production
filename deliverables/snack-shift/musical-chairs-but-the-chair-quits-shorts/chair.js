// FORMAT: short
import {story,THREE,mat,mesh,sph,clamp,lerp,ease} from '../src/story.js';
import {box,cyl} from '../src/common.js';
import {narrate} from './_narr.js';
const S=story({dur:33,set:'kitchen',time:'day',meta:{title:'Musical Chairs, but the Chair Quits 🪑🎵 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:1,thumbText:'ONE *CHAIR*\nTHREE SNACKS',description:'Three snacks, one chair, and the chair has had enough.\n\nOriginal animation, music and sound. Narration is a computer voice.',tags:['snacks','musicalchairs','animation','funny','shorts']}});
const chair=new THREE.Group();S.scene.add(chair);const wood=mat('#d5502f',{roughness:.45});
box(1,.18,.9,.05,wood,[0,.62,0],chair);box(1,1.05,.15,.05,wood,[0,1.22,-.4],chair);const legs=[];for(const x of[-.38,.38])for(const z of[-.32,.32]){const l=new THREE.Group();l.position.set(x,.56,z);chair.add(l);box(.14,.56,.14,.03,wood,[0,-.28,0],l);legs.push(l)}
const eyes=new THREE.Group();eyes.position.set(0,1.38,-.31);chair.add(eyes);for(const x of[-.2,.2]){sph(.14,mat('#ffffff'),[x,0,0],eyes);sph(.07,mat('#17131f'),[x,0,.11],eyes)}
const A=S.add('cookie',{at:[-1.7,0,.4],scale:.75}),B=S.add('donut',{at:[1.7,0,.4],scale:.75}),C=S.add('lemon',{at:[0,0,1.5],scale:.75});
const P=[[-1.7,0,.4],[0,0,-1.2],[1.7,0,.4],[0,0,1.6]];const who=[[A,0],[B,2],[C,3]];
for(const[a,i]of who){a.feel(0,'happy');let k=i;for(let t=2.4;t<9.5;t+=1.25){k=(k+1)%4;a.walk(t,t+1.2,P[k],{sfx:false});S.sfx(t+.6,'step',.2)}a.feel(10.2,'shock')}
A.run(11,12,[-.7,0,.8]).feel(12.2,'shock').run(14.5,15.6,[1.3,0,.6]).run(17.4,18.4,[-1.2,0,.6]).feel(18.6,'sad').walk(20.5,22,[-1.5,0,.8]).feel(20.5,'focus').feel(25,'shock').pose(25,'panic');
B.run(11,12,[.7,0,.8]).feel(12.2,'shock').run(14.5,15.6,[-.2,0,.6]).run(17.4,18.4,[1.4,0,.6]).feel(18.6,'sad').walk(20.5,22,[1.5,0,.8]).feel(22,'smug').feel(25,'shock');
C.walk(11,12.4,[0,0,1.4]).feel(12.5,'sad').walk(21,22.8,[0,0,.8]).hop(23,23.8,[0,.72,.05],{h:.7}).feel(23.8,'smug').pose(23.8,'sit').feel(25.7,'shock').pose(25.7,'panic').slide(25.7,26.3,[0,0,.35]).scale(26.55,.62,.2).feel(28,'smug');
S.each(t=>{let x=0,z=0,ry=0,y=0,walk=0;
 if(t>=11.6&&t<14.5){x=ease.io(clamp((t-11.6)/1))*2.2;walk=t<12.6}else if(t>=14.5&&t<17){x=2.2-ease.io(clamp((t-14.8)/1.2))*4.2;walk=t>14.8&&t<16}else if(t>=17&&t<20){x=-2+ease.io(clamp((t-17.6)/1.4))*2;z=-ease.io(clamp((t-17.6)/1.4))*.4;walk=t>17.6&&t<19}else if(t>=20&&t<25.6){z=-.4+ease.io(clamp((t-20)/1))*.4}
 else if(t>=25.6){const k=clamp((t-25.6)/1.1);y=Math.sin(k*Math.PI)*1.9;z=lerp(0,.35,k);ry=k*Math.PI*2}
 chair.position.set(x,y+(walk?Math.abs(Math.sin(t*14))*.12:0),z);chair.rotation.y=ry;legs.forEach((l,i)=>l.rotation.x=walk?Math.sin(t*14+(i%3?0:Math.PI))*.7:0);eyes.visible=t>10.6;eyes.scale.y=t>28.5&&t<31?.15:1;
 if(t>=31.5)eyes.visible=false});
S.sfx(10,'click',1).sfx(11.6,'squeak',.8).sfx(14.8,'squeak',.8).sfx(17.6,'squeak',.7).sfx(25.6,'boing',.9).sfx(26.7,'bigthud',1).sfx(28.5,'puff',.6).sfx(31.5,'pop',.6);S.shake(26.7,.14,.5);S.fx(26.7,'dust',[0,.2,.5],30);
narrate(S,[[.1,'Three snacks. One chair.','Three snacks. *One chair.*'],[2.6,'The music starts, and round they go.'],[5.8,'Faster. Faster. Faster!'],[8.4,'Nobody blink, because'],[10.1,'the music stops!','the music *stops!*'],[11.7,'But the chair walks away.','But the chair *walks away.*'],[14.7,'So they chase it left,'],[17.4,'and they chase it right.'],[20.2,'Therefore, the chair sat down.','The chair *sits down.*'],[23,'Lemon took a seat. Victory!','Lemon wins?'],[25.8,'Then the chair sat on Lemon.','Then the chair sat *on Lemon.*'],[29,'New rule: next round,','*New rule:* next round,']]);
S.cam(0,'wide',[0,.8,0]).cam(2.6,'top',[0,0,0]).cam(5.8,'mid',[0,.9,0]).cam(8.4,'wide',[0,.8,0]).cam(10.1,'close',[0,1.2,0]).cam(11.7,'wide',[.8,.8,0]).cam(14.7,'wide',[0,.8,0]).cam(17.4,'mid',[0,.9,0]).cam(20.2,'close',[0,1.1,0]).cam(23,'mid',[0,.9,.5]).cam(25.8,'wide',[0,1.3,.4]).cam(27.2,'close',[0,.8,.5]).cam(29,'mid',[0,.9,.2]).cam(31.4,'wide',[0,.8,0]);
S.song('playful',0,10).song('chase',11.7,20).song('sneaky',20.2,33);
S.play();
