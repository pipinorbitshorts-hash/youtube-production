import VO from './faces.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,ground,skyline,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.3}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
// 0 the town, 60 inside the shop
ground(S,0,0,30,18);ground(S,60,0,30,18,'#c9a26b');skyline(S,0,-9);for(const x of[-9,9])tree(S,x,-3);
box(20,9,.4,.05,m('#8c6bb8'),[60,4.5,-4],S);for(const y of[1.6,3.4])box(9,.2,1,.03,m('#7a4f2b'),[60,y,-3.3],S);
const sign=mesh(new THREE.PlaneGeometry(4.4,1.1),new THREE.MeshBasicMaterial({map:tex(512,128,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#1b1b26';c.font='92px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('THE SHOP',w/2,h/2+4)}),toneMapped:false}),[60,5.4,-3.7],S);
// things on the shelves: faces, shoes, shirts
const faceTex=tex(256,256,(c)=>{c.fillStyle='#f2c58f';c.fillRect(0,0,256,256);c.fillStyle=c.strokeStyle='#17131f';for(const x of[82,174]){c.beginPath();c.ellipse(x,104,17,24,0,0,7);c.fill()}c.lineWidth=14;c.lineCap='round';c.beginPath();c.arc(128,150,48,.2,PI-.2);c.stroke()});
for(let k=0;k<5;k++){const x=57+k*1.5;box(.7,.7,.3,.12,m('#f2c58f'),[x,4,-3.2],S);mesh(new THREE.PlaneGeometry(.62,.62),new THREE.MeshBasicMaterial({map:faceTex,toneMapped:false}),[x,4,-3.04],S);
  for(const d of[-.22,.22])box(.34,.24,.6,.08,m(['#e2483d','#2f9bff','#7ae582','#ffb703','#ff6fa5'][k]),[x+d,1.85,-3.1],S)}
// a "nobody": only a soft glow and a shadow
const glowTex=(col)=>tex(128,128,(c)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#ffffff');g.addColorStop(.25,col);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
function wisp(col){const g=new THREE.Group();S.add(g);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(col),transparent:true,depthWrite:false,toneMapped:false}));sp.scale.setScalar(2);g.add(sp);
  const sh=mesh(new THREE.CircleGeometry(.45,24),new THREE.MeshBasicMaterial({color:'#1d3b22',transparent:true,opacity:.28}),[0,.11,0],g);sh.rotation.x=-PI/2;sh.castShadow=sh.receiveShadow=false;
  return{g,set(x,z,t,k=1){g.visible=true;g.position.set(x,0,z);sp.position.y=1.5+s(t*3+x)*.18;sp.scale.setScalar(2*k*(1+s(t*6+z)*.06));sh.scale.setScalar(k)}}}
const cols=['#3aa0ff','#ff5aa8','#ffd23f','#52d66a','#b07bff','#ff8a3d'];
const me=wisp(cols[0]),sis=wisp(cols[1]),others=cols.slice(2).map(wisp);
const meA=avatar(S,{shirt:'#2f9bff',style:'spike',hair:'#5a3416'}),sisA=avatar(S,{shirt:'#ff6fa5',style:'bow',hair:'#2b1a10'});
const townA=['#ffd23f','#52d66a','#b07bff','#ff8a3d'].map((shirt,i)=>avatar(S,{shirt,style:['cap','long','flat','spike'][i],skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i]}));
const gertie=avatar(S,{shirt:'#6d4c9f',pants:'#3b3350',hair:'#c9c9d2',style:'long',scale:1.45});
const conf=confetti(S);const spot=[[-2,-1.2],[2,-1.2],[-.9,-3],[1.1,-3]];
snd(.3,'sparkle',.4);snd(T[1]+.4,'pop',.4);snd(T[1]+1.2,'pop',.4);snd(T[3]+D[3]*.55,'bigthud',.6);snd(T[5]+.5,'ding',.6);snd(T[6]+.3,'sparkle',.5);
snd(T[7]+D[7]*.55,'sparkle',.6);snd(T[7]+D[7]*.55+1,'pop',.6);snd(T[8]+D[8]*.4,'sparkle',.5);snd(T[10]+D[10]*.35,'tada',.6);snd(T[12]+D[12]*.4,'tada',.6);
const meta={speed:1.08,title:'In This Town, We Have No Faces 👀 #Shorts',channel:'Bend Review',description:'A town of glowing nobodies, a shop, and one very grumpy lady. An original animated blocky story. What would you get back first?',tags:['inthistown','story','animation','shorts'],thumbAt:.5,thumbText:'*NO*\nFACES?'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [me,sis,...others].forEach(a=>a.g.visible=false);[meA,sisA,gertie,...townA].forEach(a=>a.g.visible=false);conf.g.visible=false;
  const crowd=()=>others.forEach((w,k)=>w.set(spot[k][0]+s(t+k)*.25,spot[k][1],t+k));
  const pair=()=>{me.set(-.8,.8,t);sis.set(.8,.8,t+1)};
  if(i===0){crowd();pair();look([0,3.6,12-u*2],[0,1.4,0])}
  else if(i===1){crowd();pair();look([u*1.6-.8,3,9.5],[0,1.4,0])}
  else if(i===2){pair();look([0,2.6,9-u*1.5],[0,1.3,.5])}
  else if(i===3){pair();const q=ease.io(clamp(u/.7));gertie.set(0,0,lerp(-8,-2,q),{pose:q<1?'walk':'idle',t:t*.7,face:'flat'});look([0,3,11],[0,2.2,-1])}
  else if(i===4){me.set(-1.5,.6,t,.85);gertie.set(.8,0,-.6,{ry:-.4,pose:'idle',t,face:'grit'});look([0,3,10-u],[0,2,0])}
  else if(i===5){gertie.set(lerp(56.5,60,u),0,0,{ry:u<.85?PI/2:0,pose:u<.85?'walk':'idle',t,face:'flat'});look([60,3.8,14],[60,3,-1])}
  else if(i===6){gertie.set(62.2,0,-1,{ry:-.3,pose:'teach',t,face:'smug'});me.set(58.6,.6,t,.8);sis.set(59.8,1.2,t,.8);look([59.5+u,3.4,11.5-u],[59.8,2.6,-2])}
  else if(i===7){gertie.set(1.7,0,-1.4,{ry:-.35,pose:'point',t,face:'flat'});const on=u>.55&&lt<D[7]*.55+1;if(on){meA.set(-.6,0,.8,{pose:'cheer',t,face:'joy'==='joy'?'happy':'happy'})}else me.set(-.6,.8,t);look([0,3,10],[0,1.6,0])}
  else if(i===8){const on=u>.4&&u<.8;if(on)sisA.set(.7,0,.8,{pose:'cheer',t,face:'happy'});else sis.set(.7,.8,t);me.set(-1.3,.8,t);gertie.set(2,0,-2,{ry:-.4,pose:'idle',t,face:'flat'});look([0,3,10.5],[0,1.6,0])}
  else if(i===9){me.set(0,.8,t,1+u*.3);sis.set(-1.7,.3,t,.8);gertie.set(2,0,-2,{ry:-.4,pose:'idle',t,face:'flat'});look([0,2.8,10-u*2.5],[0,1.5,.6])}
  else if(i===10){if(u<.3)me.set(0,.8,t,1.3);else{meA.set(0,0,.8,{pose:'cheer',t,face:'happy'});conf.at(0,0,0,t)}sis.set(-1.8,.3,t,.8);look([0,3.2,9.5],[0,1.6,.6])}
  else if(i===11){meA.set(-1.2,0,.8,{pose:'dance',t,face:'happy'});sis.set(.6,.8,t);gertie.set(2,0,-1.6,{ry:-.4,pose:'wave',t,face:u>.55?'happy':'flat'});look([0,3.4,12-u],[0,1.9,0])}
  else{const on=u>.4;if(on){meA.set(-.9,0,.9,{pose:'cheer',t,face:'happy'});sisA.set(.9,0,.9,{pose:'cheer',t:t+.3,face:'happy'});townA.forEach((a,k)=>a.set(spot[k][0],0,spot[k][1],{pose:'cheer',t:t+k,face:'happy'}));gertie.set(0,0,-4.4,{pose:'wave',t,face:'happy'});conf.at(0,0,0,t)}else{meA.set(-.9,0,.9,{pose:'idle',t,face:'happy'});sis.set(.9,.9,t);crowd()}look([0,4,13+u*2],[0,1.8,0])}
});
