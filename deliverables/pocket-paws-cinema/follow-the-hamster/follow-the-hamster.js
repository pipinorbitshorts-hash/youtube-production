// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'living',time:'day',look:{rug:'#ff8f6b',sofa:'#4aa3b8',wall:'#ffd1dc'},meta:{title:'Follow The HAMSTER 🐹 (Round 3 Is Impossible)',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:.6,thumbText:'*WHICH CUP?*',description:'',tags:[]}});
const Sc=S.scene,TY=.85,SL=[-1.12,0,1.12],ZC=.45;
box(3.75,.16,1.75,.06,mat('#b8703a',{roughness:.6}),[0,TY-.08,ZC-.1],Sc);box(3.5,TY-.16,1.5,.04,mat('#7b4fd6',{roughness:.8}),[0,(TY-.16)/2,ZC-.12],Sc);
box(4.4,.95,1.1,.1,mat('#e6b35a',{roughness:.8}),[0,.47,-1.15],Sc);
const num=(n,x)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.font='112px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,68);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const p=mesh(new THREE.PlaneGeometry(.52,.52),new THREE.MeshBasicMaterial({map:tx,transparent:true}),[x,.36,ZC+.66],Sc);p.castShadow=false};[1,2,3].forEach((n,i)=>num(String(n),SL[i]));
const cupM=mat('#ff4d5e',{roughness:.3,side:THREE.DoubleSide}),wh=mat('#fff',{roughness:.4,side:THREE.DoubleSide});
const cups=[0,1,2].map(()=>{const g=new THREE.Group();Sc.add(g);mesh(new THREE.CylinderGeometry(.36,.48,1.02,48,1,true),cupM,[0,.51,0],g);cyl(.36,.36,.05,cupM,[0,1.0,0],g);mesh(new THREE.CylinderGeometry(.437,.46,.17,48,1,true),wh,[0,.3,0],g).scale.set(1.012,1,1.012);const r=mesh(new THREE.TorusGeometry(.48,.035,12,48),wh,[0,.035,0],g);r.rotation.x=Math.PI/2;return g});
// swaps: [start, end, slot a, slot b]
const sw=[];const run=(t,d,L)=>L.forEach(([a,b],i)=>sw.push([t+i*d,t+(i+1)*d,a,b]));
run(2.3,.78,[[1,0],[1,2],[0,2]]);
run(9.9,.42,[[2,1],[0,1],[1,2],[0,2],[0,1],[1,2],[0,2],[0,1]]);
run(18.7,.25,[[0,1],[1,2],[0,2],[1,2],[0,1],[0,2],[1,2],[0,1],[0,2],[1,2],[0,1],[1,2],[0,2],[0,1],[1,2],[0,1]]);
const where=(t)=>{const s=[0,1,2];/* s[cup]=slot */const p=[0,1,2].map(i=>[SL[i],ZC]);for(const[a,b,x,y]of sw){if(t<a)break;const i=s.indexOf(x),j=s.indexOf(y);if(t<b){const u=ease.io((t-a)/(b-a)),f=Math.sin(u*Math.PI)*.62;for(let k=0;k<3;k++)p[k]=[SL[s[k]],ZC];p[i]=[lerp(SL[x],SL[y],u),ZC+f*.75];p[j]=[lerp(SL[y],SL[x],u),ZC-f];return p}s[i]=y;s[j]=x}for(let k=0;k<3;k++)p[k]=[SL[s[k]],ZC];p.s=s;return p};
const HC=1,sl=t=>where(t).s[HC];const a1=sl(7),a2=sl(14),a3=sl(23.5);window.ANS=[a1+1,a2+1,a3+1];
const cupAt=(t,slot)=>where(t).s.indexOf(slot);const wr=a2===0?2:0;
// lifts: [up, down, cup]
const LF=[[-1,1.25,HC],[7.4,9.3,HC],[15.1,18.1,cupAt(14,wr)],[16.2,18.1,HC],[24.9,27.95,cupAt(23.5,0)],[25.7,27.95,cupAt(23.5,1)],[26.6,27.95,cupAt(23.5,2)],[31.2,99,cupAt(23.5,1)]];
S.each(t=>{const p=where(t);cups.forEach((g,i)=>{let k=0;for(const[a,b,c]of LF)if(c===i&&t>=a&&t<b+.35)k=Math.max(k,ease.out(clamp((t-a)/.3))*(1-ease.in(clamp((t-b)/.35))));g.position.set(p[i][0],TY+k*1.02,p[i][1]-k*.35);g.rotation.set(-k*.55,0,0)})});
for(const[a,b,c]of LF){if(a>0)S.sfx(a,'pop',.5);if(b<32)S.sfx(b+.33,'click',.6)}sw.forEach(([a,b],i)=>S.sfx(a,'whoosh',i>10?.25:.35,0));
const C=S.add('cat',{at:[-.85,.95,-1.0],scale:.86,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),D=S.add('dog',{at:[.9,.95,-1.0],scale:.82}),H=S.add('hamster',{at:[SL[1],TY,ZC],scale:.5});
// hamster rides with his cup until he quietly leaves
const LV=20.75;
S.each(t=>{const g=H.rig.g;if(t<LV){const p=where(t)[HC];g.position.x=p[0];g.position.z=p[1];const open=t<1.54||(t>7.45&&t<9.59)||(t>16.25&&t<18.39);g.visible=open}});
H.feel(0,'joy').look(0,'cam').pose(0,'wave').pose(1.05,'idle').pose(7.5,'cheer').feel(7.5,'joy').pose(9.0,'idle').pose(16.3,'dance').feel(16.3,'smug').pose(17.9,'idle');
const gone=where(LV)[HC];H.place(LV,[gone[0],TY,ZC]).hop(LV+.05,LV+.5,[gone[0]*.5+.25,TY,ZC+.72],{h:.3,sfx:false}).feel(LV,'smug').run(LV+.5,LV+1.2,[1.72,TY,ZC+.72],{sfx:false}).hop(LV+1.2,LV+1.65,[2.7,0,1.1],{h:.4,sfx:false});
C.feel(0,'smug').look(0,H).pose(0,'sit').look(1.6,[0,1.2,.5]).feel(2.2,'focus').pose(2.3,'tap').pose(4.7,'sit').feel(4.8,'smug').look(4.8,'cam').look(7.4,[1,1,.5]).feel(7.6,'neutral').look(8.6,D).feel(9.5,'focus').look(9.8,[0,1,.5]).pose(9.9,'tap').pose(13.3,'sit').look(13.4,D).feel(13.4,'smug').feel(15.2,'joy').look(15.2,D).feel(18.3,'focus').look(18.4,[0,1,.5]).pose(18.7,'tap').pose(22.7,'sit').feel(22.8,'smug').look(22.8,'cam').look(24.9,[-1,1,.5]).look(25.7,[0,1,.5]).feel(25.8,'neutral').look(26.6,[1,1,.5]).feel(26.8,'shock').emote(26.9,'?!').pose(27.0,'idle');
D.feel(0,'happy').look(0,H).pose(0,'sit').look(1.6,[0,1.2,.5]).feel(2.3,'focus').feel(5.0,'happy').look(5,'cam').emote(6.5,String(a1+1),.9).look(7.4,[1,1,.5]).feel(7.6,'joy').pose(7.7,'dance').pose(9.4,'sit').feel(9.7,'focus').look(9.8,[0,1,.5]).feel(13.3,'strain').look(13.3,'cam').emote(14.4,String(wr+1)+'?',.8).look(15.1,[SL[wr],1,.5]).feel(15.3,'shock').look(16.2,[SL[a2],1,.5]).feel(16.6,'sad').feel(18.4,'focus').look(18.4,[0,1,.5]).feel(20.2,'shock').feel(22.7,'strain').look(22.8,'cam').emote(23.9,'?',.8).look(24.9,[-1,1,.5]).look(25.7,[0,1,.5]).look(26.6,[1,1,.5]).feel(26.8,'shock').pose(27,'idle');
S.sfx(7.6,'tada',.8).sfx(7.8,'bark',.5).sfx(15.3,'wrong',.6).sfx(16.4,'squeak',.6).sfx(16.5,'ding',.6).sfx(25.1,'wrong',.35).sfx(25.9,'wrong',.4).sfx(26.8,'wrong',.6);
for(const t0 of[5.3,13.5,22.9])for(let i=0;i<4;i++)S.sfx(t0+i*.45,'tick',.45);
// he has been watching from up here
H.place(23.5,[-.85,.95+1.27,-1.0]);S.each(t=>{if(t>23&&t<28.2)H.rig.g.visible=false});H.feel(28,'happy').pose(28.0,'wave').look(28,'cam').turn(28,0,.01);S.sfx(28.2,'pop',.9).sfx(28.3,'squeak',.7);
C.feel(28.6,'neutral').look(28.7,'cam').feel(29.6,'sad');D.look(28.5,[-.85,2.6,-1]).feel(28.6,'joy').emote(28.6,'!').pose(29,'dance').pose(31.4,'sit').look(31.6,H);S.sfx(28.9,'bark',.6);
H.pose(31.3,'idle').hop(31.5,32.2,[0,TY,ZC],{h:.45}).pose(32.3,'wave').feel(32.3,'joy').look(32.3,'cam');C.look(31.6,H).feel(32.4,'smug').pose(31.6,'sit');
const m=(t,d,x,y,e=0,h=2.3)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,7.4,0,1.35);m(5.0,8.0,0,1.45,.5);m(7.4,7.3,.1,1.4,.3);m(9.6,8.0,0,1.4,.4);m(16.2,7.4,0,1.4,.4);m(18.4,8.0,0,1.4,.4);m(24.7,7.4,0,1.4,.5);m(27.6,6.4,-.35,1.9,.6);m(31.3,7.4,0,1.35,.7);
S.cap(0,2.1,'Follow *the hamster*',{size:112}).cap(5.0,7.35,'*1, 2* or *3?*',{size:160}).cap(7.6,9.3,'*'+(a1+1)+'!* Too easy',{size:135}).cap(9.8,12.9,'*FASTER...*',{size:140}).cap(13.35,15.0,'*1, 2* or *3?*',{size:160}).cap(16.4,18.2,'It was *'+(a2+1)+'!*',{size:145}).cap(18.6,22.6,'*MAXIMUM SPEED*',{size:118}).cap(22.8,24.8,'*1, 2* or *3?*',{size:160}).cap(26.8,28.1,'*WHAT?!*',{size:190}).cap(28.4,29.7,'He *walked out*',{size:125}).cap(29.8,31.9,'Watch again. *You’ll see it.*',{size:86}).cap(32.2,34,'Follow *the hamster*',{size:112});S.caps.forEach(k=>k.y=290);
S.song('sneaky',0,5.0).song('playful',7.6,9.4).song('chase',9.9,13.2).song('chase',18.6,22.7).song('playful',28.4,34);
S.play();
