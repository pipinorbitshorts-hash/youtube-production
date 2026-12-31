import VO from './energy.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,ground,skyline,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.65}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
ground(S,0,0,34,20,'#5bb852');skyline(S,0,-10);for(const x of[-9,9])tree(S,x,-4);
// underground (x=60)
['#8a5a32','#6e4526','#55331c','#7a4d2a','#46291a','#5f3a20'].forEach((c,k)=>box(26,4,1,.1,m(c),[60,14-k*4,-3],S));
const R=rng(9);for(let i=0;i<60;i++)sph(.15+R()*.3,m(i%5?'#9b9590':'#e8d9b0'),[60+R()*14-7,R()*24-8,-2.5],S);
// childhood room (x=120)
box(16,.4,10,.05,m('#c99b6a'),[120,-.2,0],S);box(16,11,.4,.05,m('#a9d4f5'),[120,5.5,-4],S);box(3,3,.1,.05,m('#ffffff'),[123,4.6,-3.75],S);box(2.6,2.6,.1,.05,m('#2b3a67'),[123,4.6,-3.68],S);sph(.4,m('#ffe58a',{emissive:'#ffd23f',emissiveIntensity:.6}),[123.6,5.1,-3.6],S);
box(3,.7,4,.15,m('#e76f51'),[116.6,.5,-1.6],S);box(2.6,.35,1,.15,m('#ffffff'),[116.6,1,-3],S);box(3.1,1.8,.3,.1,m('#7a4f2b'),[116.6,.9,-3.7],S);
for(const[x,y,z,c]of[[123.4,.35,-.6,'#e2483d'],[124.1,.35,.1,'#5bb852'],[123.7,1.05,-.3,'#ffd23f'],[117.6,.35,2,'#9b6bdf']])box(.7,.7,.7,.08,m(c),[x,y,z],S);
{const b=m('#b47b45');sph(.55,b,[122.2,.6,-2.2],S);sph(.42,b,[122.2,1.35,-2.2],S);for(const k of[-.3,.3])sph(.17,b,[122.2+k,1.72,-2.2],S);for(const k of[-.15,.15])sph(.06,m('#17131f'),[122.2+k,1.42,-1.8],S)}
sph(.6,m('#ff6fb5'),[121,.6,1.6],S);
const hero=avatar(S,{shirt:'#2f9bff',hair:'#5a3416',style:'spike'});
const dad=avatar(S,{shirt:'#2e7d5b',pants:'#4a4038',hair:'#2b1c12',style:'flat',scale:1.35});
const friends=['#ff6fb5','#ffb703','#9b6bdf','#e2483d'].map((shirt,i)=>avatar(S,{shirt,style:['long','cap','bow','flat'][i],skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i]}));
const plane=(w,h,cw,ch,draw)=>{const p=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex(cw,ch,draw),transparent:true,toneMapped:false}),[0,0,0],S);p.castShadow=p.receiveShadow=false;return p};
const battery=(pct,col)=>plane(2.6,1.2,520,240,(c)=>{c.fillStyle='#17131f';c.fillRect(10,30,460,180);c.fillRect(470,85,40,70);c.fillStyle='#fff';c.fillRect(28,48,424,144);c.fillStyle=col;c.fillRect(38,58,404*pct/100,124);c.fillStyle='#17131f';c.font='96px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(pct+'%',240,124)});
const bats={100:battery(100,'#5ee36a'),60:battery(60,'#ffd23f'),10:battery(10,'#ff5a4d'),1:battery(1,'#ff5a4d')};
const bubble=(text)=>plane(4.4,1.8,880,360,(c)=>{c.fillStyle='#fff';c.strokeStyle='#17131f';c.lineWidth=14;c.beginPath();c.roundRect(20,20,840,250,60);c.fill();c.stroke();c.beginPath();c.moveTo(380,268);c.lineTo(430,345);c.lineTo(500,268);c.fill();c.stroke();c.fillStyle='#c62f24';c.font='110px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(text,440,145)});
const grounded=bubble('GROUNDED!'),ungrounded=bubble('UNGROUNDED!'),oh=bubble('UH OH...');
const cake=new THREE.Group();S.add(cake);box(2,.7,1.4,.12,m('#ff9ec4'),[0,.95,0],cake);box(2.05,.18,1.45,.08,m('#ffffff'),[0,1.34,0],cake);box(2.4,.15,1.7,.05,m('#a8703f'),[0,.52,0],cake);box(.3,.5,.3,.03,m('#8a5a32'),[0,.22,0],cake);
for(let i=0;i<17;i++){const x=(i%6-2.5)*.3,z=(Math.floor(i/6)-1)*.36;cyl(.035,.035,.3,m(['#5aa9e6','#ffd23f','#7ae582'][i%3]),[x,1.58,z],cake);sph(.05,m('#ffb000',{emissive:'#ff8800',emissiveIntensity:1}),[x,1.79,z],cake)}
const puffs=[...Array(16)].map((_,i)=>sph(.3,m(i%2?'#ffd23f':'#ff8a1e',{emissive:'#ff7a00',emissiveIntensity:.5}),[0,0,0],S));
const clouds=[...Array(9)].map((_,i)=>{const g=new THREE.Group();S.add(g);for(const[x,r]of[[-.8,.6],[0,.9],[.85,.55]])sph(r,m('#ffffff'),[x,0,0],g);g.position.set((i*5.3)%13-6.5,9+i*2.6,-4-(i%3));return g});
const hole=mesh(new THREE.CircleGeometry(1,32),new THREE.MeshBasicMaterial({color:'#2a170c'}),[0,.12,1],S);hole.rotation.x=-PI/2;
const conf=confetti(S);
snd(.3,'tada',.5);snd(T[1]+.4,'sparkle',.6);snd(T[3]+D[3]*.4,'boing',.6);snd(T[4]+.5,'alert',.6);snd(T[5]+.2,'snap',.6);snd(T[6]+D[6]*.3,'pop',.7);snd(T[8]+.4,'ding',.6);snd(T[9]+D[9]*.3,'sparkle',.6);snd(T[10]+.3,'alert',.45);snd(T[11]+D[11]*.4,'squeak',.5);snd(T[12]+.2,'boing',.5);
const meta={speed:1.08,title:'In This Town, You Get 100% Energy ⚡ #Shorts',channel:'Pip in Orbit',description:'On your 17th birthday you get 100% energy. Just do not use it all up, or you are grounded! An original animated story. Huss, huss, huss!',tags:['inthistown','huss','story','energy','animation','shorts'],thumbAt:.5,thumbText:'*100%*\nENERGY'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i:n,u,lt,t})=>{
  const i=[0,1,'w',2,3,4,5,'t',6,7,8,9,10][n];
  [hero,dad,...friends].forEach(a=>a.g.visible=false);[...Object.values(bats),grounded,ungrounded,oh,cake,hole,...puffs,conf.g].forEach(a=>a.visible=false);clouds.forEach(c=>c.visible=false);
  const show=(o,x,y,z,k=1)=>{o.visible=true;o.position.set(x,y,z);o.scale.setScalar(k)};
  const jet=(x,y,z)=>puffs.forEach((p,k)=>{const q=(t*2.2+k/16)%1;show(p,x+s(k*7+t*9)*.25*q,y-q*3,z,1-q*.85)});
  const fly=(y,x=0)=>{hero.set(x,y,1,{pose:'cheer',t,face:'happy',rz:s(t*4)*.12});jet(x,y,1)};
  const sky=()=>clouds.forEach(c=>c.visible=true);
  const pals=()=>friends.forEach((f,k)=>f.set([-2.6,2.6,-1.4,1.5][k],0,[-.4,-.4,-2.4,-2.4][k],{pose:'cheer',t:t+k*.4}));
  if(i===0){show(cake,0,0,1.4);hero.set(0,0,0,{pose:'cheer',t,face:'happy'});pals();look([0,3.6,12-u*2.5],[0,1.5,0])}
  else if(i===1){hero.set(0,0,1,{pose:u<.4?'idle':'dance',t,face:u<.4?'shock':'happy'});show(bats[u<.2?10:u<.4?60:100],0,4.1+s(t*6)*.08,1,u>.4?1.25:1);pals();look([0,3.2,11-u*1.5],[0,2.3,.5])}
  else if(i==='w'){hero.set(0,0,1,{pose:u<.6?'think':'jump',t,face:'happy'});show(bats[100],0,4.1,1,1.2);pals();look([0,2.6,10-u*2.5],[0,2.2,.8])}
  else if(i==='t'){hero.set(121,0,-.4,{pose:u<.5?'idle':'cheer',t,face:u<.5?'shock':'happy',ry:u<.5?.9:0});look([121.4,2.6,8.5-u*1.5],[121.5,1.5,-.6])}
  else if(i===2){sky();const y=Math.pow(clamp((u-.15)/.85),1.6)*20;fly(y);show(bats[u<.6?100:60],0,y+3.6,1,.8);look([0,3+y*.9,12],[0,1.8+y,0])}
  else if(i===3){const k=clamp((u-.5)/.5);dad.set(-1.6,0,1,{pose:'teach',t,face:'grit'});show(grounded,.3,5.3,1.5,u<.35?0.001:Math.min(1,(u-.35)*7));hero.set(1.9,lerp(7.6,6.4,k),0,{pose:'fall',t,face:'shock'});show(bats[10],1.9,lerp(10.8,9.6,k),0,.7);look([0,4.5,18],[0,4.4,0])}
  else if(i===4){const y=lerp(13,-3,u);hero.set(60,y,.5,{pose:'fall',t,face:'shock',rz:t*3});look([60,y+2.5,13],[60,y+.6,0])}
  else if(i===5){const k=ease.out(clamp((u-.25)/.35));show(hole,120,.06,1,1.1);hero.set(120,lerp(-4,0,k)+s(clamp((u-.25)/.5)*PI)*1.6,1,{pose:u<.7?'jump':'sad',t,face:u<.7?'shock':'flat'});look([120,3.8,12-u*1.5],[120,1.8,0])}
  else if(i===6){hero.set(118.8,0,1,{pose:u<.55?'sad':'cheer',t,face:u<.55?'sad':'happy'});dad.set(121.6,0,0,{pose:'teach',t,face:'happy',ry:-.35});if(u>.3)show(ungrounded,120.3,5,1,Math.min(1,(u-.3)*6));look([120,3.8,13],[120,2.4,0])}
  else if(i===7){const k=clamp((u-.55)/.45);const y=k*k*7;hero.set(120,y,1,{pose:'cheer',t,face:'happy'});if(k>0)jet(120,y,1);show(bats[u<.2?10:u<.4?60:100],120,y+4,1,u>.4?1.2:1);look([120,3.6,12],[120,2.4+y*.5,0])}
  else if(i===8){sky();const y=9+s(t*3)*.4-u*3;fly(y);show(bats[u<.5?10:1],0,y+3.5,1,.9+Math.abs(s(t*8))*.2);look([0,y+1.5,12],[0,y+1.6,0])}
  else if(i===9){const k=ease.in(clamp(u/.35));hero.set(.8,lerp(7,0,k),1,{pose:u<.35?'fall':'sad',t,face:u<.35?'shock':'sad'});dad.set(-1.7,0,.4,{pose:'teach',t,face:'grit',ry:.3});if(u>.4){show(grounded,-.3,5.2,1,Math.min(1,(u-.4)*7))}else show(oh,1,9,0,.8);look([0,3.8,14],[0,2.5,0])}
  else{sky();const y=2+u*6;fly(y);conf.at(0,y-3,0,t);pals();look([0,4,13],[0,1.5+y*.8,0])}
});
