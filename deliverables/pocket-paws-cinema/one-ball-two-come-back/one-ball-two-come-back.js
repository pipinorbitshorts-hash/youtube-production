// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,rng,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:34,set:'park',time:'day',look:{seed:31},meta:{title:'He Threw ONE Ball. The Dog Brought Back 100 🎾🐶',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:15.6,thumbText:'*I THREW ONE*',description:'',tags:[]}});
const Sc=S.scene,X=9;
const pr={top:'#ff6a3d',pants:'#2e4a7a',style:'cap',hair:'#3a241a'};
const H=S.add('person',{at:[-1.15,0,.1],face:.75,...pr}),H2=S.add('person',{at:[-20,0,0],name:'copy',...pr}),D=S.add('dog',{at:[.35,0,.5],scale:.85}),C=S.add('cat',{at:[X+1.25,.62,-.55],scale:.85,face:-.45,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'});
const bo={r:.2,color:'#c8f03c'};const A=S.add('ball',{at:[-1,0,0],...bo,name:'A'});
// throw: arm goes back, then forward, and the ball leaves the picture
const thr=(P,b,t,x1=6)=>{P.pose(t-.5,'wave').pose(t-.02,'reach').pose(t+.55,'idle').look(t,[5,1,0]);b.hop(t,t+.75,[x1,0,-.3],{h:1.3,sfx:false});S.sfx(t,'whoosh',.6)};
A.heldBy(H,0,.6,{off:[0,.02,.1]});A.place(.02,[-.5,1.5,.3]);thr(H,A,.6);
H.feel(0,'happy').look(0,D);D.feel(0,'joy').look(0,A).pose(0,'pounce').run(.72,1.6,[4.6,0,.3]).feel(1.7,'happy');S.sfx(.8,'bark',.6);
// piles: every ball rolls in from the right and stops where it belongs
const all=[];const bm=mat('#fff',{roughness:.6});{const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d');g.fillStyle='#c8f03c';g.fillRect(0,0,128,64);g.strokeStyle='#fff';g.lineWidth=5;for(const o of[0,64]){g.beginPath();g.arc(o+32,32,20,0,7);g.stroke()}bm.map=new THREE.CanvasTexture(c);bm.map.colorSpace=THREE.SRGBColorSpace}
const pour=(n,t0,spread,pos,out)=>{for(let i=0;i<n;i++)all.push({a:t0+spread*i/n,p:pos(i),out,i:all.length})};
const R=rng(17);
pour(2,3.1,.45,i=>[[.25,.2,.95],[.75,.2,.8]][i],4.7);
pour(4,7.5,.7,i=>[[-.15,.2,.95],[.35,.2,1.05],[.8,.2,.85],[1.2,.2,1.0]][i],9.3);
pour(16,11.4,1.0,i=>{const r=i<9?0:1;return r?[-.05+(i-9)*.2,.5,.75+(i%2)*.12]:[-.35+(i%9)*.21,.2,.75+(i%3)*.26]},1e9);
// the flood: a heap round him, up to his neck
const N=150;pour(N,14.6,1.5,i=>{const lay=Math.floor(i/38),k=i%38,a=k*2.39996,r=Math.sqrt((k+.5)/38)*(1.75-lay*.22);return[-.55+Math.cos(a)*r*1.05,.2+lay*.31,.35+Math.sin(a)*r*.62+(lay?0:.15)]},1e9);
const im=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,20,14),bm,all.length);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;Sc.add(im);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),one=new THREE.Vector3(1,1,1),zero=new THREE.Vector3(1e-4,1e-4,1e-4);
S.each(t=>{all.forEach(b=>{const u=(t-b.a)/.9;if(u<=0||t>b.out||(t>17.6)){M.compose(new THREE.Vector3(0,-9,0),Q,zero);im.setMatrixAt(b.i,M);return}const k=ease.out(clamp(u)),x=lerp(5,b.p[0],k),bn=Math.abs(Math.cos(clamp(u)*7.8))*(1-clamp(u))*1.3;Q.setFromEuler(E.set(b.i,0,(x-5)*-3));M.compose(new THREE.Vector3(x,b.p[1]+bn,b.p[2]),Q,one);im.setMatrixAt(b.i,M)});im.instanceMatrix.needsUpdate=true});
// throw 1 -> 2
D.run(2.6,3.5,[.75,0,.0]).pose(3.6,'sit').feel(3.5,'joy').look(3.7,H);for(const t of[3.9,4.3])S.sfx(t,'pop',.45);H.look(3.0,[.4,0,1]).feel(3.9,'shock').emote(3.9,'?',.8);
// 1 -> 4
A.place(4.8,[-.5,1.5,.3]);A.heldBy(H,4.8,5.3,{off:[0,.02,.1]});H.feel(4.8,'neutral');thr(H,A,5.3);D.pose(4.8,'pounce').run(5.45,6.3,[4.6,0,.3]);S.sfx(5.5,'bark',.6);
D.run(7.0,7.9,[.9,0,-.15]).pose(8.0,'dance').feel(8,'joy').look(8,H);for(let i=0;i<4;i++)S.sfx(8.2+i*.18,'pop',.45);H.look(7.6,[.4,0,1]).feel(8.2,'shock').emote(8.3,'?!',.9);
// 1 -> 16
A.place(9.35,[-.5,1.5,.3]);A.heldBy(H,9.35,9.8,{off:[0,.02,.1]});H.feel(9.3,'strain');thr(H,A,9.8);D.pose(9.3,'pounce').run(9.9,10.6,[4.6,0,.3]);S.sfx(9.9,'bark',.6);
D.run(11.1,11.9,[1.15,0,-.35]).pose(12,'cheer').feel(12,'joy').look(12,H);for(let i=0;i<14;i++)S.sfx(12+i*.08,'pop',.3);H.look(11.6,[.3,0,1]).feel(12.1,'shock').pose(12.3,'think').feel(12.9,'neutral').look(13.0,'cam').pose(13.7,'idle');
// the flood
S.sfx(13.9,'rise',.6,0,.9).shake(13.9,.05,2.4);D.look(14.0,[4,1,0]);H.look(14.0,[4,1,0]).feel(14.1,'scared').pose(14.6,'panic').feel(15.9,'neutral').pose(16.0,'idle').look(16.2,'cam');for(let i=0;i<24;i++)S.sfx(14.9+i*.065,i%3?'pop':'thud',.3);
D.hop(14.7,15.5,[.95,1.05,-.1],{h:1.2}).pose(15.6,'dance').look(16.0,'cam');S.sfx(16.3,'bark',.6);
// behind the hedge
const wm=mat('#e9edf5',{roughness:.35}),dk=mat('#3b4566',{roughness:.5});box(1.9,1.15,1.15,.08,wm,[X,.58,0],Sc);box(1.95,.12,1.2,.04,dk,[X,1.18,0],Sc);const glass=box(1.35,.03,.85,.01,new THREE.MeshBasicMaterial({color:'#bff7ea',toneMapped:false}),[X-.1,1.25,0],Sc);box(.75,.06,.8,.03,dk,[X-1.25,.62,0],Sc).rotation.z=.18;box(.1,.4,.82,.02,new THREE.MeshBasicMaterial({color:'#171c30'}),[X-.93,.78,0],Sc);
label('COPY',1.1,.42,{color:'#ff5a4a',par:Sc,pos:[X-.1,.62,.6]});const btn=cyl(.13,.13,.1,mat('#35d06a',{emissive:'#35d06a',emissiveIntensity:.4}),[X+.78,1.28,.3],Sc);box(1.0,.62,.9,.05,mat('#cf9a62',{roughness:.9}),[X+1.4,.31,-.55],Sc);
for(let i=0;i<7;i++){const s=sph(.85,mat(i%2?'#4fae58':'#5dbb5c',{roughness:.9}),[X-3.4+i*1.15,.55,-2.4],Sc);s.scale.y=1.15}
const lid=new THREE.Group();lid.position.set(X-.1,1.24,-.5);Sc.add(lid);box(1.45,.07,.95,.03,wm,[0,0,.47],lid);lid.rotation.x=-1.75;
const bar=box(.1,.06,.95,.01,new THREE.MeshBasicMaterial({color:'#7dffcf',toneMapped:false}),[X,1.29,0],Sc);
const scan=(t,d)=>{S.sfx(t-.06,'click',.8).sfx(t,'laser',.35).sfx(t+.05,'engine',.4,0,d);return[t,t+d]};const SCN=[scan(20.4,.8),scan(27.0,.9)];
S.each(t=>{const q=SCN.find(([a,b])=>t>=a&&t<b);bar.visible=!!q;if(q)bar.position.x=X-.1+Math.sin((t-q[0])/(q[1]-q[0])*Math.PI*3)*.6;btn.position.y=1.28-(SCN.some(([a])=>Math.abs(t-a)<.12)?.06:0)});
A.place(17.7,[X-5,.2,.5]);D.place(17.7,[X-4.6,0,.9]).pose(17.7,'idle').feel(17.7,'happy').run(17.75,19.0,[X-1.55,0,1.0]).look(19.0,[X,1.3,0]);A.heldBy(D,17.75,19.25,{hand:'mouth',off:[0,.05,.1]});A.place(19.26,[X-1.0,.95,1.0]).hop(19.3,19.75,[X-.1,1.27,.05],{h:.5,sfx:false});S.sfx(19.75,'click',.4);
C.feel(17,'smug').pose(17,'sit').look(18.6,D).look(19.8,[X,1.3,0]).pose(20.2,'tap').pose(20.7,'sit').look(21.2,'cam').feel(21.3,'smug');
const outs=[];for(let i=0;i<9;i++){const a=21.0+i*.16,b=S.add('ball',{at:[X-1.0,.7,0],...bo,hidden:true,name:'o'+i});b.show(a,false).hop(a,a+.55,[X-1.45-(i%3)*.33,0,.15+Math.floor(i/3)*.42],{h:.45,sfx:false});S.sfx(a,'pop',.4)}
D.hop(20.9,21.4,[X-.15,0,1.45],{h:.4,sfx:false}).turn(21.5,-.3).feel(21.2,'joy').pose(21.6,'dance');
// the owner finds out
H.place(22.5,[X-5,0,-.2]).pose(22.5,'idle').feel(22.5,'neutral').walk(22.7,24.0,[X-1.75,0,-.35]).look(23.6,[X,1.2,0]).feel(24.0,'shock').emote(24.05,'!?',.9).pose(24.1,'think');C.look(23.9,H).feel(24,'neutral');D.pose(23.8,'sit').look(23.9,H).feel(24.0,'neutral').look(24.8,[X,1.4,0]).look(25.3,H).feel(25.4,'smug').look(25.7,'cam');S.sfx(24.8,'tick',.5).sfx(25.3,'tick',.5).sfx(25.7,'ding',.7);
D.hop(25.95,26.25,[X-1.0,0,.55],{h:.3,sfx:false}).pose(26.2,'pounce');H.pose(26.2,'panic').hop(26.25,26.8,[X-.1,1.27,.05],{h:.9,sfx:false}).pose(26.85,'idle').feel(26.3,'scared').look(26.9,'cam').turn(26.8,0,.1);S.sfx(26.25,'boing',.7).sfx(26.8,'thud',.6);C.look(26.8,H).pose(26.8,'tap').feel(26.9,'smug').pose(27.3,'sit');
H2.place(27.9,[X-1.15,.1,.35]).feel(27.9,'scared').hop(27.95,28.4,[X-1.6,0,.95],{h:.5,sfx:false}).look(28.5,H).turn(28.4,.3,.1);H2.scale(0,.001,.01).scale(27.95,1,.35);S.sfx(27.95,'pop',1).sfx(28.4,'tada',.7);H.look(28.3,H2).feel(28.4,'shock');H2.feel(28.6,'shock').emote(28.7,'!',.7);H.emote(28.7,'!',.7);D.hop(27.6,27.9,[X+.35,0,1.35],{h:.3,sfx:false}).pose(28.4,'dance').feel(28.4,'love').look(28.5,'cam');
// back in the park with two throwers
const A2=S.add('ball',{at:[-1,0,0],...bo,name:'A2',hidden:true});A2.show(29.9,false);
A.hide(26.3).show(29.9,false);
H.place(29.9,[-1.15,0,.1]).turn(29.9,null,.01).pose(29.9,'idle').feel(29.9,'neutral').look(29.9,'cam');H2.place(29.9,[-.35,0,-.75]).turn(29.9,.75,.01).pose(29.9,'idle').feel(29.9,'neutral').look(29.9,'cam');D.place(29.9,[.55,0,.6]).pose(29.9,'pounce').feel(29.9,'joy').look(29.9,H).turn(29.9,0,.01);
A.place(29.9,[-.5,1.5,.3]);A.heldBy(H,29.9,31.4,{off:[0,.02,.1]});A2.place(29.9,[0,1.5,-.6]);A2.heldBy(H2,29.9,31.6,{off:[0,.02,.1]});thr(H,A,31.4);thr(H2,A2,31.6);D.look(31.4,A).look(31.9,A2).pose(31.5,'dance').turn(31.4,null,.01).run(32.1,32.9,[4.6,0,.3]);S.sfx(31.6,'bark',.7).sfx(32.1,'bark',.6);H.look(33.0,H2);H2.look(33.0,H).feel(33,'shock');H.feel(33.0,'sad');S.sfx(33.1,'rise',.5,0,.8).shake(33.2,.05,.8);
const m=(t,d,x,y,e=0,h=1.7)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,7.6,-.1,1.25);m(13.7,8.4,-.1,1.3,.4);m(16.1,6.6,-.35,1.45,.6);m(17.7,8.0,X-2.6,1.3);m(18.0,8.4,X-.1,1.4,1.2);m(20.0,7.4,X-.15,1.35,.4);m(22.6,8.2,X-.35,1.45,.5);m(25.9,8.4,X-.25,1.8,.4);m(29.9,7.8,-.1,1.3);
S.cap(0,2.4,'He threw *ONE* ball',{size:120}).cap(3.9,5.1,'*Two* came back',{size:130}).cap(5.6,7.3,'Threw *one* again...',{size:112}).cap(8.2,9.6,'*FOUR?*',{size:170}).cap(10.0,11.4,'Okay. *One* more.',{size:120}).cap(12.1,13.6,'*SIXTEEN?!*',{size:150}).cap(14.0,15.4,'What’s that *noise?*',{size:112}).cap(16.0,17.6,'I threw *ONE*',{size:135}).cap(17.9,19.8,'Where do they *come from?*',{size:82}).cap(20.9,22.8,'The cat has *a COPIER*',{size:100}).cap(24.0,25.2,'Oh, *that’s* how',{size:125}).cap(25.3,26.6,'Dog has *an idea*',{size:118}).cap(28.3,29.8,'*TWO throwers!*',{size:128}).cap(30.0,31.3,'Best. *Day.* Ever.',{size:125}).cap(31.6,34,'He threw *ONE* ball',{size:120});S.caps.forEach(k=>k.y=290);
S.song('playful',0,2.9).song('playful',4.8,7.4).song('playful',9.4,11.5).song('sneaky',17.8,20.2).song('playful',21,23.9).song('sneaky',24.6,26.1).song('triumph',28.4,34);
S.play();
