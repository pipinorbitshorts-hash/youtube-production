// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:35,set:'plain',exposure:1.0,env:.12,look:{color:'#0b0d24',floor:'#3a3d63',light:'night'},meta:{title:'Red + Green Light Is Not Brown 🔴🟢 #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:19.6,thumbText:'*ALL 3 = ?*',description:'',tags:[]}});
const Sc=S.scene;S.lights.key.intensity=.0;S.lights.key.castShadow=false;S.lights.rim.intensity=.5;
// a white wall, so the lamps show their true colors
box(9,9.4,.3,.05,new THREE.MeshLambertMaterial({color:'#ffffff'}),[0,4.4,-3],Sc);const near=new THREE.PointLight('#fff4e6',0,3.1,.6);Sc.add(near);
const P=S.add('pip',{at:[0,0,.0]});
// three stage lamps on the floor, aimed at the wall. Light adds up for real: the renderer does the mixing.
const COL=['#ff0000','#00ff00','#0000ff'],SKIN=['#ff4a4a','#3fe06a','#4a7bff'],LX=[-1.02,0,1.02],LZ=2.2;
const lamps=COL.map((c,i)=>{const g=new THREE.Group();g.position.set(LX[i],.2,LZ);g.scale.setScalar(.72);Sc.add(g);const h=new THREE.Group();g.add(h);const b=cyl(.3,.24,.5,mat(SKIN[i],{roughness:.4}),[0,0,0],h);b.rotation.x=Math.PI/2;b.castShadow=false;const lens=mesh(new THREE.CircleGeometry(.24,40),new THREE.MeshBasicMaterial({color:SKIN[i]}),[0,0,-.27],h);lens.rotation.y=Math.PI;lens.castShadow=false;const bulb=mesh(new THREE.TorusGeometry(.3,.045,12,40),new THREE.MeshBasicMaterial({color:SKIN[i]}),[0,0,.24],h);bulb.castShadow=false;const st=cyl(.05,.2,.4,mat('#8a90b5'),[0,-.24,0],g);st.castShadow=false;
 const l=new THREE.SpotLight(c,0,0,.2,.12,0);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.camera.near=.6;l.shadow.camera.far=30;Sc.add(l,l.target);return{h,l,lens,bulb,b}});
// where each spot points [x,y], how wide, how bright
const HOME=[[-1.25,5.1],[1.25,5.1],[0,3.2]];
const aim=[
 [[0,[-1.25,4.2]],[3.4,[-1.25,4.2]],[4.0,[-.5,4.2]],[7.0,[-.5,4.2]],[7.4,[-1.25,4.2]],[9.6,[-1.25,4.2]],[10.2,[-.5,4.2]],[17.2,[-.5,4.2]],[17.21,[-1.3,4.95]],[18.6,[-1.3,4.95]],[19.2,[-.45,4.4]],[21.8,[-.45,4.4]],[22.6,[0,2.6]]],
 [[0,[1.25,4.2]],[3.4,[1.25,4.2]],[4.0,[.5,4.2]],[12.6,[.5,4.2]],[12.61,[-1.25,4.2]],[14.6,[-1.25,4.2]],[15.2,[-.5,4.2]],[17.2,[-.5,4.2]],[17.21,[1.3,4.95]],[18.6,[1.3,4.95]],[19.2,[.45,4.4]],[21.8,[.45,4.4]],[22.6,[0,2.6]]],
 [[0,[1.25,4.2]],[9.6,[1.25,4.2]],[10.2,[.5,4.2]],[12.6,[.5,4.2]],[12.61,[1.25,4.2]],[14.6,[1.25,4.2]],[15.2,[.5,4.2]],[17.2,[.5,4.2]],[17.21,[0,2.95]],[18.6,[0,2.95]],[19.2,[0,3.6]],[21.8,[0,3.6]],[22.6,[0,2.6]]]];
const on=[ // [on,off] windows
 [[.0,7.0],[7.5,12.4],[17.4,32.0]],[[.7,7.0],[13.0,17.0],[17.7,32.0]],[[8.1,12.4],[13.5,17.0],[18.0,32.0]]];
S.each(t=>{lamps.forEach((L,i)=>{const w=on[i].find(q=>t>=q[0]&&t<q[1]);let k=w?clamp((t-w[0])/.07):0;if(w&&t-w[0]<.35&&t-w[0]>.12&&t-w[0]<.18)k*=.4;const p=kf(t,aim[i]);L.l.position.set(LX[i],.55,LZ);L.l.target.position.set(p[0],p[1],-2.85);L.l.target.updateMatrixWorld();L.l.angle=kf(t,[[0,.2],[17.2,.2],[17.21,.205],[21.8,.205],[22.6,.62]]);L.l.intensity=2.7*k;L.l.shadow.intensity=clamp((t-21.8)/.6);L.l.updateMatrixWorld();L.h.lookAt(LX[i]*2-p[0],.2*2-p[1],LZ*2+2.85);
 const m=new THREE.Color(SKIN[i]).multiplyScalar(.18+k*.95);L.lens.material.color.copy(m);L.bulb.material.color.copy(m)});
 const dk=t>32;Sc.environmentIntensity=dk?.012:.03;S.lights.hemi.intensity=dk?.03:.12;S.lights.rim.intensity=dk?.03:.35;const q=P.rig.g.position;near.position.set(q.x-.7,2.0,q.z+1.9);near.intensity=dk?0:11});
const click=(...a)=>a.forEach(t=>S.sfx(t,'click',.7).sfx(t+.02,'thud',.25));click(.7,7.5,8.1,13.0,13.5,17.4,17.7,18.0);
// 1: red and green
P.feel(0,'happy').look(0,[-1.25,4.6,-2.8]).turn(0,0).pose(.6,'point').look(.8,[1.25,4.6,-2.8]).pose(1.8,'think').look(1.9,'cam').feel(1.9,'neutral').look(3.3,[0,4.6,-2.8]).feel(3.3,'focus').pose(3.3,'idle');
S.sfx(3.4,'rise',.4,0,.6).sfx(4.0,'tada',.6).fx(4.0,'sparkle',[0,4.6,-2]);P.feel(4.05,'shock').pose(4.1,'panic').look(4.9,'cam').pose(5.4,'cheer').feel(5.4,'joy');
// 2: red and blue
P.pose(7.0,'idle').feel(7.0,'happy').look(7.4,[-1.25,4.6,-2.8]).look(8.1,[1.25,4.6,-2.8]).pose(8.6,'think').look(8.6,'cam').feel(8.6,'smug').pose(9.5,'idle').look(9.6,[0,4.6,-2.8]);
S.sfx(9.6,'rise',.4,0,.6).sfx(10.2,'ding',.7).fx(10.2,'sparkle',[0,4.6,-2]);P.feel(10.25,'joy').pose(10.3,'dance').look(10.9,'cam');
// 3: green and blue
P.pose(12.5,'idle').feel(12.5,'happy').look(13.0,[-1.25,4.6,-2.8]).look(13.5,[1.25,4.6,-2.8]).pose(14.0,'shrug').look(14.0,'cam').pose(14.6,'idle').look(14.6,[0,4.6,-2.8]);S.sfx(14.6,'rise',.4,0,.6).sfx(15.2,'ding',.7).fx(15.2,'sparkle',[0,4.6,-2]);P.feel(15.25,'love').pose(15.3,'cheer');
// 4: all three
P.pose(16.9,'idle').feel(17.2,'scared').look(17.3,[0,4.6,-2.8]).pose(17.9,'scared');S.sfx(18.1,'drum',.5).sfx(18.4,'rise',.6,0,.8).sfx(19.2,'tada',.9).shake(19.2,.07,.35).fx(19.2,'stars',[0,4.6,-2]);P.feel(19.2,'shock').pose(19.3,'idle').look(20.2,'cam').feel(20.4,'joy').pose(20.4,'cheer');
// 5: lamps open wide, Pip has three shadows and each is missing a different color
S.sfx(21.9,'whoosh',.5);P.pose(21.8,'idle').feel(22.4,'neutral').look(22.7,[-1.2,2,-2.8]).look(23.3,[1.2,2,-2.8]).feel(23.0,'shock').emote(23.0,'?').feel(24.1,'joy').pose(24.1,'wave').pose(25.6,'dance').look(25.6,'cam');for(let i=0;i<6;i++)S.sfx(25.7+i*.35,i%2?'pop':'boing',.22);
// 6: too close to the lamps
P.pose(28.0,'idle').feel(28,'happy').walk(28.2,29.5,[0,0,.95]).feel(29.6,'neutral').look(29.7,[0,5,-2.8]).feel(30.0,'shock').emote(30.05,'!');P.turn(29.6,Math.PI*.8,.35).turn(30.3,0,.25).look(30.4,'cam').feel(30.5,'scared').pose(30.5,'panic').hop(31.3,31.95,[.8,0,1.2],{h:.5,sfx:false}).pose(32,'idle');
S.sfx(30.0,'bigthud',.6).sfx(31.3,'boing',.4).sfx(31.95,'click',1).sfx(31.97,'thud',.7).sfx(32.0,'fall',.5);P.feel(32.0,'shock').look(32.1,[-3,1.2,4]).look(32.9,[3,1.2,4]).look(33.6,'cam').feel(33.6,'neutral');
const m=(t,d,x,y,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.5});m(0,8.6,0,2.75);m(16.9,8.9,0,2.85,.5);m(22.0,8.8,0,2.6,.6);m(32.0,8.8,0,2.6);m(32.7,5.4,.6,1.5,1.6);
S.cap(.05,1.85,'*Red* + *Green* light',{size:112}).cap(1.95,3.4,'*Brown,* right?',{size:125}).cap(4.05,5.6,'*YELLOW?!*',{size:160}).cap(5.75,7.0,'Light *isn’t* paint',{size:112}).cap(7.6,9.5,'*Red* + *Blue* = ?',{size:115}).cap(10.25,12.2,'*PINK!*',{size:165}).cap(13.1,14.5,'*Green* + *Blue* = ?',{size:108}).cap(15.25,16.9,'*SKY BLUE!*',{size:140}).cap(17.2,19.1,'Now *all three...*',{size:120}).cap(19.25,21.5,'*WHITE!*',{size:170}).cap(22.9,24.9,'Wait. Who are *they?*',{size:102}).cap(25.1,27.8,'*3 lamps, 3 shadows*',{size:105}).cap(29.95,31.3,'*TOO BIG!*',{size:150}).cap(33.0,35,'...who has the *plug?*',{size:105});S.caps.forEach(k=>k.y=290);
S.song('playful',0,3.3).song('playful',5.4,17).song('triumph',19.3,21.8).song('playful',24.1,28.1).song('sneaky',28.2,29.9);
S.play();
