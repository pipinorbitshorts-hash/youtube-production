// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W,H as HH} from '../src/story.js';
import {box,cyl,tex} from './_snackprops.js';
const S=story({dur:35,set:'living',time:'day',look:{rug:'#5ec6b4',sofa:'#e8586b',wall:'#bfe3ff'},meta:{title:'The Cat Changed ONE Thing 👀🐱 Can You Spot It?',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:.6,thumbText:'*WHAT CHANGED?*',description:'',tags:[]}});
const Sc=S.scene;
// the sofa changes colour the whole time, too slowly to notice
const sofaM=new Set(),want=new THREE.Color('#e8586b');Sc.traverse(m=>{const c=m.material?.color;if(c&&Math.abs(c.r-want.r)+Math.abs(c.g-want.g)+Math.abs(c.b-want.b)<.004)sofaM.add(m.material)});if(!sofaM.size)throw Error('sofa not found');
const c0=new THREE.Color('#e8586b'),c1=new THREE.Color('#5a62e0'),cc=new THREE.Color();const em=[...sofaM].map(m=>m.emissive&&m.emissive.getHex()?m.emissive.r/c0.r:0);
S.each(t=>{cc.copy(c0).lerp(c1,ease.io(clamp((t-1)/27)));[...sofaM].forEach((m,i)=>{m.color.copy(cc);if(em[i])m.emissive.copy(cc).multiplyScalar(em[i])})});
// picture: dog, later cat
const pic=k=>tex(256,256,(c,w,h)=>{c.fillStyle=k?'#ffd97a':'#b8f0c8';c.fillRect(0,0,w,h);const f=k?'#7d8fc4':'#d99a5c',d=k?'#5b6da6':'#9c6232';c.fillStyle=f;if(k){for(const s of[-1,1]){c.beginPath();c.moveTo(128+s*72,110);c.lineTo(128+s*70,34);c.lineTo(128+s*16,78);c.fill()}}c.beginPath();c.ellipse(128,145,78,70,0,0,7);c.fill();if(!k){c.fillStyle=d;for(const s of[-1,1]){c.beginPath();c.ellipse(128+s*78,140,22,52,s*-.2,0,7);c.fill()}}c.fillStyle='#fff';c.beginPath();c.ellipse(128,172,36,27,0,0,7);c.fill();c.fillStyle='#1b1b26';for(const s of[-1,1]){c.beginPath();c.ellipse(128+s*32,128,10,14,0,0,7);c.fill()}c.fillStyle=k?'#ff8fa8':'#1b1b26';c.beginPath();c.ellipse(128,160,12,8,0,0,7);c.fill()});
box(1.5,1.5,.12,.04,mat('#b8703a',{roughness:.6}),[-1.75,3.15,-4.4],Sc);const pA=mesh(new THREE.PlaneGeometry(1.24,1.24),new THREE.MeshLambertMaterial({map:pic(0),emissive:'#ffffff',emissiveIntensity:.18}),[-1.75,3.15,-4.32],Sc),pB=mesh(new THREE.PlaneGeometry(1.24,1.24),new THREE.MeshLambertMaterial({map:pic(1),emissive:'#ffffff',emissiveIntensity:.18}),[-1.75,3.15,-4.32],Sc);
// clock, plant, books, bowl: they never change
const ck=cyl(.6,.6,.1,mat('#fff',{roughness:.5}),[1.85,3.2,-4.38],Sc);ck.rotation.x=Math.PI/2;const rim=mesh(new THREE.TorusGeometry(.6,.07,12,48),mat('#ff9f43'),[1.85,3.2,-4.33],Sc);for(const[a,l]of[[.0,.42],[2.1,.3]]){const h=box(.05,l,.03,.01,mat('#2b2f48'),[1.85+Math.sin(a)*l/2,3.2+Math.cos(a)*l/2,-4.3],Sc);h.rotation.z=-a}
cyl(.34,.26,.5,mat('#ff9f43',{roughness:.6}),[-1.75,.25,-1.6],Sc);for(let i=0;i<7;i++){const a=i*.9,l=sph(.26,mat(i%2?'#4fb85a':'#6fce62',{roughness:.8}),[-1.75+Math.cos(a)*.24,.95+(i%3)*.22,-1.6+Math.sin(a)*.24],Sc);l.scale.set(.5,1.6,.35);l.rotation.z=-Math.cos(a)*.6}
['#ff6b8a','#ffd23f','#5b8def'].forEach((c,i)=>box(.85-.08*i,.16,.55,.03,mat(c,{roughness:.7}),[.65,.09+i*.165,-.95],Sc).rotation.y=.2-i*.18);
// lamp. Later it is somebody else
const LX=1.5,LZ=-1.35,pole=mat('#7d8fc4',{roughness:.6});const lampG=new THREE.Group();lampG.position.set(LX,0,LZ);Sc.add(lampG);cyl(.36,.42,.1,pole,[0,.05,0],lampG);cyl(.09,.13,1.0,pole,[0,.55,0],lampG);
const shade=new THREE.Group();Sc.add(shade);const sm=mat('#ffe08a',{emissive:'#ffc860',emissiveIntensity:.45,side:THREE.DoubleSide});mesh(new THREE.CylinderGeometry(.42,.72,.92,48,1,true),sm,[0,0,0],shade);
const Ba=S.add('ball',{at:[1.0,0,1.0],r:.33,color:'#ff4d5e'}),Bb=S.add('ball',{at:[1.0,0,1.0],r:.33,color:'#2f9dff',hidden:true,name:'ball2'});
const D=S.add('dog',{at:[-.15,0,.55],scale:.95}),C=S.add('cat',{at:[-1.2,0,.95],scale:.85,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96',face:.25});
// the curtain
const cur=new THREE.Group();Sc.add(cur);const CW=4.6;const cg=new THREE.PlaneGeometry(CW,9,90,1),pp=cg.attributes.position;for(let i=0;i<pp.count;i++)pp.setZ(i,Math.sin(pp.getX(i)*9)*.07);cg.computeVertexNormals();mesh(cg,mat('#7b3ff2',{roughness:.8,side:THREE.DoubleSide}),[0,4.4,0],cur);
const np=mesh(new THREE.PlaneGeometry(2.3,.8),mat('#fff',{transparent:true,map:tex(1024,356,(c,w,h)=>{c.fillStyle='#ffe07a';c.font='190px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('NO PEEKING',w/2,h/2)})}),[0,1.45,.12],cur);np.castShadow=false;
const CL=[[3.3,5.0],[10.7,12.4],[18.8,20.5]];// start closing, start opening
S.each(t=>{let x=-9;for(const[a,b]of CL){if(t>=a-.05&&t<b+.7)x=t<b?lerp(-4.7,0,ease.io(clamp((t-a)/.65))):lerp(0,4.9,ease.io(clamp((t-b)/.65)))}cur.visible=x>-8;cur.position.set(x,0,2.15)});
for(const[a,b]of CL){S.sfx(a,'whoosh',.6).sfx(b,'whoosh',.6);for(let i=0;i<5;i++)S.sfx(a+.75+i*.17,['pop','click','squeak','thud','click'][i],.4)}
const swap=(t,A,B)=>{A.hide(t);B.show(t,false)};swap(4.4,Ba,Bb);
S.each(t=>{pA.visible=t<11.8;pB.visible=!pA.visible;const cat=t>19.8;lampG.visible=!cat;const up=t>25.6?ease.back(clamp((t-25.6)/.35)):0,hic=t>25.0&&t<25.5?Math.abs(Math.sin((t-25)*12.6))*.13:0;shade.position.set(LX,(cat?1.42:1.42)+up*.62+hic,LZ+(cat?.12:0));shade.rotation.z=up*.22});
// the cat: watches, pulls the curtain, comes back
const pull=(a,b,back)=>{C.pose(a-.45,'idle').turn(a-.45,null,.05).run(a-.42,a-.02,[-3.1,0,2.0],{sfx:false}).place(a-.01,[-2.35,0,2.55]).run(a,a+.62,[2.9,0,2.55],{sfx:false});if(back)C.place(b-.2,[-1.2,0,.95]).pose(b-.2,'sit').turn(b-.2,.25,.01).feel(b-.2,'smug').look(b,'cam')};
C.feel(0,'smug').pose(0,'sit').look(0,'cam');pull(3.3,5.0,1);C.look(8.9,Bb);pull(10.7,12.4,1);C.look(17,[-1.75,3.1,-4.3]);pull(18.8,20.5,0);
C.place(20.0,[LX,0,LZ]).pose(20.0,'sit').turn(20.0,-.15,.01).feel(20,'neutral').look(20,'cam').feel(25.6,'smug');S.sfx(25.05,'squeak',.5).sfx(25.65,'pop',.8).sfx(25.8,'meow',.7);
D.feel(0,'happy').pose(0,'sit').look(0,'cam').look(1.2,Ba).look(1.9,[-1.75,3.1,-3]).look(2.6,'cam').feel(3.3,'neutral');
D.look(5.4,'cam').feel(5.4,'focus').look(6.2,[-1.75,2.6,-1]).look(7.0,[1.7,2.8,-1]).look(7.8,'cam').feel(7.8,'strain').look(9.0,Bb).feel(9.05,'joy').pose(9.1,'dance').pose(10.5,'sit').look(10.5,'cam').feel(10.6,'neutral');
D.look(12.9,'cam').feel(12.9,'focus').look(13.7,Bb).look(14.5,[.65,.3,0]).look(15.3,[1.8,2.8,-1]).look(16.1,'cam').feel(16.1,'strain').turn(16.95,-.5,.25).look(17.0,[-1.75,3.1,-1]).feel(17.05,'shock').emote(17.1,'!',.7).turn(18.5,0,.2).look(18.5,'cam').feel(18.5,'neutral');
D.look(21,'cam').feel(21,'focus').look(21.8,[-1.75,3,-1]).look(22.6,Bb).look(23.4,'cam').feel(23.4,'strain').look(25.05,[LX,1.4,LZ+1.5]).turn(25.05,.45,.2).feel(25.7,'shock').emote(25.75,'!',.7).feel(26.6,'joy').turn(28.0,0,.2).look(28.0,'cam').feel(28.0,'neutral').look(30.0,[0,1.4,-3]).turn(29.9,Math.PI*.8,.35).feel(30,'shock').turn(32.3,0,.35).look(32.3,'cam').pose(32.4,'idle');C.look(28,'cam').look(30.1,[0,1,-3.3]).feel(30.2,'shock').look(32.4,'cam').feel(32.4,'smug');
S.sfx(9.0,'ding',.8).sfx(9.1,'bark',.5).sfx(17.0,'ding',.8).sfx(26.0,'tada',.7).sfx(28.0,'alert',.5).sfx(30.0,'drum',.7).sfx(30.4,'rise',.5,0,.7).sfx(32.3,'sparkle',.5);
for(const[a,n]of[[5.9,3],[13.1,4],[21.2,4]])for(let i=0;i<n;i++)S.sfx(a+i*.95,'tick',.5);
// rings and a countdown bar
const v=new THREE.Vector3();const ring=(c,t,a,b,p,r)=>{if(t<a||t>b)return;const k=ease.out(clamp((t-a)/.35));v.set(...p).project(S.K.cam);const x=(v.x+1)*W/2,y=(1-v.y)*HH/2;c.save();c.lineCap='round';for(const[w,s]of[[30,'#17123a'],[17,'#ffd23f']]){c.lineWidth=w;c.strokeStyle=s;c.beginPath();c.ellipse(x,y,r[0],r[1],0,-1.6,-1.6+k*6.283);c.stroke()}c.restore()};
S.hud((c,t)=>{ring(c,t,9.0,10.6,[1.0,.33,1.0],[125,125]);ring(c,t,17.0,18.6,[-1.75,3.15,-4.3],[150,150]);ring(c,t,25.7,27.9,[LX,1.0,LZ],[165,255]);for(const[a,b]of[[5.8,8.9],[13.0,16.9],[21.0,24.9]])if(t>a&&t<b){const k=1-(t-a)/(b-a);c.save();c.fillStyle='#17123a';c.beginPath();c.roundRect(240,430,600,44,22);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.roundRect(248,438,Math.max(28,584*k),28,14);c.fill();c.restore()}});
const m=(t,d,x,y,e=0,h=1.7)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,8.2,0,1.5);m(25.5,7.0,.45,1.4,.4);m(27.9,8.2,0,1.5,.5);
S.cap(0,3.1,'Remember *this room*',{size:112}).cap(5.6,8.95,'What did *the cat change?*',{size:84}).cap(9.05,10.6,'*The ball!*',{size:145}).cap(12.9,16.95,'*Harder.* What changed?',{size:96}).cap(17.05,18.6,'*The picture!*',{size:130}).cap(20.95,24.95,'*Expert.* What changed?',{size:96}).cap(25.8,27.7,'*That’s not a lamp*',{size:112}).cap(28.0,29.8,'You missed *one more*',{size:104}).cap(30.0,32.2,'What color *was the sofa?*',{size:84}).cap(32.4,35,'Go back and *look*',{size:120});S.caps.forEach(k=>k.y=290);
S.song('playful',0,3.2).song('sneaky',5.6,8.9).song('sneaky',12.9,16.9).song('sneaky',20.9,24.9).song('playful',26,29.8).song('spooky',30.2,35);
S.play();
