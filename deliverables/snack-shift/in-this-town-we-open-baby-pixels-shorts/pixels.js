import VO from './pixels.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,ground,skyline,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.67}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
ground(S,0,0,34,20,'#5bb852');skyline(S,0,-10);for(const x of[-9,9])tree(S,x,-4);
// inside the giant bin (x=60)
box(18,.4,12,.05,m('#3f6b4a'),[60,-.2,0],S);box(18,12,.4,.05,m('#4f8a5e'),[60,6,-4],S);for(let k=-4;k<=4;k++)box(.35,12,.2,.05,m('#3f6b4a'),[60+k*2,6,-3.75],S);
const R=rng(5);const C=['#e2483d','#ffd23f','#5aa9e6','#9b6bdf','#ff6fb5','#ff9d2e'];
for(let i=0;i<26;i++){const x=60+R()*12-6,z=-R()*2.8-.6,k=.35+R()*.4,c=m(C[i%6]);if(i%2)box(k,k,k,.06,c,[x,k/2,z],S).rotation.y=R()*3;else sph(k*.6,c,[x,k*.6,z],S)}
{const b=m('#b47b45');const g=new THREE.Group();S.add(g);g.position.set(62.8,0,.2);sph(.55,b,[0,.6,0],g);sph(.42,b,[0,1.35,0],g);for(const k of[-.3,.3])sph(.17,b,[k,1.72,0],g);for(const k of[-.15,.15])sph(.06,m('#17131f'),[k,1.42,.4],g)}
// a pixel baby built from little cubes
function pixel(){const g=new THREE.Group();S.add(g);const q=.17;const rows=['.XXXXX.','XXXXXXX','XKXXXKX','XPXXXPX','XXXOXXX','.XXXXX.','..BBB..','.BBBBB.','.XB.BX.'];
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='.')return;box(q,q,q*(ch==='B'?2.4:3),.02,m({X:'#ffd9b3',K:'#17131f',P:'#ff8fab',O:'#3ec1d3',B:'#8ecbff'}[ch]),[(i-3)*q,(8-j)*q+q/2,(ch==='K'||ch==='P'||ch==='O')?.04:0],g)}));
  box(q,q*2,q,.02,m('#7a4a1e'),[0,9.6*q,.1],g);return{g,set(x,y,z,{t=0,scale=1,ry=0,rz=0,hop=0}={}){g.visible=true;g.position.set(x,y+(hop?Math.abs(s(t*7))*.35:0),z);g.scale.setScalar(scale);g.rotation.set(0,ry+s(t*3)*.15,rz)}}}
const P=pixel();const others=[pixel(),pixel(),pixel(),pixel()];
function giftbox(c){const g=new THREE.Group();S.add(g);box(1.3,1,1.3,.08,m(c),[0,.5,0],g);box(.25,1.04,1.33,.03,m('#ffffff'),[0,.5,0],g);const lid=new THREE.Group();lid.position.set(0,1.05,-.68);g.add(lid);box(1.42,.25,1.42,.06,m(c),[0,.08,.68],lid);box(.27,.28,1.44,.03,m('#ffffff'),[0,.08,.68],lid);
  return{g,set(x,y,z,open=0,shake=0){g.visible=true;g.position.set(x,y,z);g.rotation.z=shake;lid.rotation.x=-open*2.1}}}
const boxes=['#ff6fb5','#5aa9e6','#ffd23f','#9b6bdf','#7ae582'].map(giftbox);
const bin=new THREE.Group();S.add(bin);{const c=m('#3f8f55');box(2.6,2.6,2,.12,c,[0,1.3,0],bin);box(2.8,.3,2.2,.08,m('#2f6b40'),[0,2.7,0],bin);const sg=mesh(new THREE.PlaneGeometry(1.8,.8),new THREE.MeshBasicMaterial({map:tex(512,224,(c2)=>{c2.fillStyle='#fff';c2.fillRect(0,0,512,224);c2.fillStyle='#17131f';c2.font='150px Lilita';c2.textAlign='center';c2.textBaseline='middle';c2.fillText('BIN',256,118)}),toneMapped:false}),[0,1.4,1.02],bin)}
const kid=avatar(S,{shirt:'#2f9bff',hair:'#5a3416',style:'spike'});
const pj=avatar(S,{shirt:'#b79cff',pants:'#b79cff',hair:'#5a3416',style:'spike'});
const cap=new THREE.Group();S.add(cap);{const c=mesh(new THREE.ConeGeometry(.45,1,24),m('#ff6fb5'),[0,.4,0],cap);sph(.16,m('#ffffff'),[0,.95,0],cap)}
const stripes=new THREE.Group();S.add(stripes);for(const y of[1.05,1.35,1.65])box(.99,.1,.54,.02,m('#fff4a8'),[0,y,0],stripes);
const mum=avatar(S,{shirt:'#e2483d',hair:'#3a2618',style:'long',scale:1.3}),dad=avatar(S,{shirt:'#2e7d5b',pants:'#4a4038',hair:'#2b1c12',style:'flat',scale:1.35});
const friends=['#ff6fb5','#ffb703','#9b6bdf','#e2483d'].map((shirt,i)=>avatar(S,{shirt,style:['long','cap','bow','flat'][i],skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i]}));
const conf=confetti(S);
snd(.3,'ding',.5);snd(T[1]+D[1]*.5,'pop',.7);snd(T[2]+.3,'sparkle',.6);snd(T[3]+D[3]*.6,'squeak',.5);snd(T[4]+D[4]*.3,'boing',.6);snd(T[5]+.1,'alert',.5);snd(T[6]+D[6]*.6,'snap',.6);snd(T[7]+.3,'pop',.5);snd(T[8]+D[8]*.55,'snap',.6);snd(T[9]+.1,'boing',.6);snd(T[10]+.3,'squeak',.5);snd(T[11]+.3,'sparkle',.5);snd(T[12]+.2,'tada',.6);
const meta={speed:1.08,title:'In This Town, We Open Baby Pixels 📦 #Shorts',channel:'Snack Shift',description:'Open the box, meet your tiny pixel baby, and whatever you do, do not throw it away! An original animated story. Huss, huss, huss!',tags:['inthistown','huss','story','pixel','animation','shorts'],thumbAt:.5,thumbText:'*BABY*\nPIXELS'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [kid,pj,mum,dad,...friends].forEach(a=>a.g.visible=false);[P,...others,...boxes].forEach(a=>a.g.visible=false);bin.visible=false;cap.visible=false;stripes.visible=false;conf.g.visible=false;
  const pals=(o={})=>friends.forEach((f,k)=>f.set([-2.7,2.7,-1.4,1.5][k],0,[-.6,-.6,-2.4,-2.4][k],{pose:'cheer',t:t+k*.4,...o}));
  const showBin=(x,y,z)=>{bin.visible=true;bin.position.set(x,y,z)};
  const pajamas=(x,z,o)=>{pj.set(x,0,z,o);cap.visible=true;cap.position.set(x,2.55,z);stripes.visible=true;stripes.position.set(x,0,z)};
  if(i===0){[-2.4,-1.2,0,1.2,2.4].forEach((x,k)=>boxes[k].set(x,0,k%2?-.6:.8,0,s(t*11+k*2)*.08));pals();look([0,4,12.5-u*2],[0,1.1,0])}
  else if(i===1){const o=ease.out(clamp((u-.45)/.2));boxes[0].set(0,0,.5,o,u<.45?s(t*25)*.09:0);if(o>0)P.set(0,.3+o*1.3,.5,{t,scale:.5+o*.5});look([0,3.2,9.5-u*2],[0,1.5,.5])}
  else if(i===2){kid.set(-.9,0,.5,{pose:'cheer',t,face:'happy',ry:.3});P.set(.8,.6,1,{t,hop:1});look([0,2.6,8-u],[0,1.5,.6])}
  else if(i===3){showBin(1.8,0,-.3);const k=clamp((u-.3)/.55);kid.set(-1.6,0,1,{pose:'press',t,face:k>0?'shock':'happy'});P.set(lerp(-.8,1.8,k),1.3+s(k*PI)*2.6+k*1.4,lerp(1,-.3,k),{t,rz:k*8,scale:.8});look([0,3.6,11.5],[0,2,0])}
  else if(i===4){showBin(1.8,0,-.3);const k=clamp((u-.2)/.65);kid.set(lerp(-1.6,1.8,k),s(k*PI)*3+k*2.5,lerp(1,-.3,k),{pose:'fall',t,face:'shock',rz:-k*6});look([0,3.8,12],[0,2.4,0])}
  else if(i===5){showBin(0,0,0);kid.set(0,1.5,0,{pose:'idle',t,face:'shock'});look([0,4,8.5-u*3],[0,3.3,0])}
  else if(i===6){const y=lerp(9,0,ease.in(clamp(u/.6)));kid.set(59.4,y,1,{pose:y>0?'fall':'sad',t,face:y>0?'shock':'flat'});if(u>.3)P.set(61,lerp(7,0,ease.in(clamp((u-.3)/.5))),1,{t});look([60,3.8,12],[60,2.2,0])}
  else if(i===7){kid.set(59.2,0,1,{pose:'think',t,face:'flat'});P.set(61,0,1.2,{t,hop:1});look([60+s(u*3)*2.5,3.6,11-u],[60,1.3,0])}
  else if(i===8||i===9){const k=i===8?ease.in(clamp((u-.4)/.4)):1;const b=i===9?Math.abs(s(clamp(u*1.5)*PI*2))*(1-u)*.9:0;
    mum.set(-1.6,b+k*-.55,0,{pose:k>0?'fall':'idle',t:k<1?t:0,face:k>0?'shock':'happy',rx:-k*.5,ry:.25});dad.set(1.6,b+k*-.55,0,{pose:k>0?'fall':'idle',t:k<1?t:.1,face:k>0?'shock':'happy',rx:-k*.5,ry:-.25});look([0,3.6,11.5-(i===9?u*1.5:0)],[0,1.8,0])}
  else if(i===10){pajamas(0,1,{pose:u<.5?'idle':'sad',t,face:u<.5?'shock':'flat'});pals({pose:'idle',face:'shock'});look([0,3,10.5-u*2.5],[0,1.7,.6])}
  else if(i===11){pajamas(-.8,.8,{pose:'press',t:t*.4,face:'happy',ry:.4});P.set(.65,.7,1.3,{t,hop:u>.5?1:0});mum.set(-3,0,-.8,{pose:'cheer',t,face:'happy'});dad.set(3,0,-.8,{pose:'cheer',t:t+.3,face:'happy'});look([0,3,10-u],[0,1.6,.5])}
  else{pajamas(0,1.4,{pose:'cheer',t,face:'happy'});others.forEach((q,k)=>q.set([-2.3,2.3,-1.3,1.3][k],0,[1.2,1.2,2.6,2.6][k],{t:t+k*.3,hop:1,scale:.7}));pals();conf.at(0,0,0,t);look([0,4,12+u*3],[0,1.4,.5])}
});
