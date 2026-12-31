import VO from './gift.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,ground,skyline,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.32}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
for(const x of[0,60,-60]){ground(S,x,0,30,18,x===-60?'#eef6ff':x===60?'#8b93a3':'#5bb852');skyline(S,x,-9)}
for(const x of[-9,9])tree(S,x,-3);
const face=(k)=>tex(256,256,(c)=>{c.fillStyle='#fff';c.strokeStyle='#17131f';c.lineCap='round';c.lineWidth=13;
  c.beginPath();c.ellipse(128,128,118,100,0,0,7);c.fill();c.fillStyle='#17131f';for(const x of[88,168]){c.beginPath();if(k==='happy'||k==='sad'||k==='shock'){c.ellipse(x,104,k==='shock'?20:15,k==='shock'?27:21,0,0,7);c.fill()}else{c.moveTo(x-18,108);c.lineTo(x+18,108);c.stroke()}}
  c.beginPath();if(k==='happy'){c.arc(128,148,40,.2,PI-.2);c.stroke()}else if(k==='sad'){c.arc(128,200,38,PI+.35,2*PI-.35);c.stroke()}else if(k==='shock'){c.ellipse(128,170,20,26,0,0,7);c.fill()}else{c.moveTo(102,168);c.lineTo(154,168);c.stroke()}});
const faces={};for(const k of['happy','sad','shock','flat'])faces[k]=face(k);
// a living present: box, ribbon, bow, lid and legs
function gift(c,rib){const g=new THREE.Group();S.add(g);const bm=m(c),rm=m(rib);
  const legs=[-.25,.25].map(x=>box(.22,.5,.24,.05,m('#2d2d3a'),[x,.25,0],g));
  box(1.2,1.15,1.2,.08,bm,[0,1.05,0],g);box(.22,1.17,1.23,.02,rm,[-.38,1.05,0],g);
  const lid=new THREE.Group();g.add(lid);box(1.34,.28,1.34,.06,bm,[0,0,0],lid);box(.24,.3,1.36,.02,rm,[-.38,0,0],lid);for(const k of[-.2,.2])box(.36,.22,.16,.06,rm,[k,.22,0],lid).rotation.z=k*2;box(.14,.16,.18,.04,rm,[0,.2,0],lid);
  const arms=[-1,1].map(k=>{const p=new THREE.Group();g.add(p);box(.17,.62,.19,.05,m('#2d2d3a'),[0,-.31,0],p);p.position.set(k*.7,1.25,0);p.userData.k=k;return p});
  const fm=new THREE.MeshBasicMaterial({map:faces.happy,transparent:true,toneMapped:false});const f=mesh(new THREE.PlaneGeometry(.85,.85),fm,[.1,1.05,.63],g);f.castShadow=f.receiveShadow=false;
  return{g,set(x,y,z,{mood='happy',t=0,walk=0,cheer=0,open=0,ry=0,rz=0,scale=1}={}){g.visible=true;g.scale.setScalar(scale);g.position.set(x,y+(walk?Math.abs(s(t*9))*.12:cheer?Math.abs(s(t*8))*.3:s(t*3)*.02),z);g.rotation.set(0,ry,rz);
    if(fm.map!==faces[mood])fm.map=faces[mood];legs.forEach((l,i)=>l.rotation.x=walk?s(t*9+i*PI)*.7:0);arms.forEach(p=>{const k=p.userData.k;p.rotation.set(walk?s(t*9+k)*.5:0,0,cheer?k*(2.5+s(t*15)*.2):k*.25)});
    lid.position.set(-open*.45,1.74+open*.55,0);lid.rotation.z=open*.6}}}
function brush(){const g=new THREE.Group();S.add(g);const legs=[-.2,.2].map(x=>box(.18,.5,.2,.05,m('#2d2d3a'),[x,.25,0],g));cyl(.3,.22,1.5,m('#2b2330',{roughness:.2}),[0,1.2,0],g);cyl(.36,.32,.45,m('#d9b26a',{metalness:.5,roughness:.3}),[0,2.15,0],g);
  const R=rng(5);for(let i=0;i<110;i++){const a=R()*6.28,r=Math.sqrt(R())*.3,len=.55+R()*.45,b=cyl(.012,.035,len,m(['#4a3b36','#c9808f','#8d6a5c','#e0b0b8'][i%4]),[Math.cos(a)*r*1.3,2.35+len/2,Math.sin(a)*r*1.3],g);b.rotation.set(Math.sin(a)*r*1.6+(R()-.5)*.4,0,-Math.cos(a)*r*1.6+(R()-.5)*.4)}
  const fm=new THREE.MeshBasicMaterial({map:faces.happy,transparent:true,toneMapped:false});const f=mesh(new THREE.PlaneGeometry(.62,.62),fm,[0,1.35,.34],g);f.castShadow=f.receiveShadow=false;
  return{g,set(x,y,z,{mood='happy',t=0,walk=0,ry=0}={}){g.visible=true;g.position.set(x,y+Math.abs(s(t*(walk?9:4)))*(walk?.12:.08),z);g.rotation.set(0,ry,s(t*3)*.06);if(fm.map!==faces[mood])fm.map=faces[mood];legs.forEach((l,i)=>l.rotation.x=walk?s(t*9+i*PI)*.7:0)}}}
const me=gift('#2f7de0','#ffd23f'),friend=gift('#ff4f9a','#ffffff'),nb=brush();
const others=[['#2ecc71','#e2483d'],['#ff7b00','#fff2c0'],['#9b5de5','#ffe14d'],['#e2483d','#ffffff'],['#00b4d8','#ffd23f'],['#ffd23f','#e2483d']].map(a=>gift(...a));
const santa=avatar(S,{shirt:'#d62828',pants:'#d62828',hair:'#f4f4f4',style:'bald',scale:1.35});
const headOf=(a)=>a.g.children[0].children[0].children.find(c=>c.isGroup&&c.position.y>.9&&c.position.x===0);
{const h=headOf(santa);box(.66,.34,.2,.09,m('#f7f7f7'),[0,.08,.34],h);box(.8,.16,.76,.06,m('#f7f7f7'),[0,.7,0],h);mesh(new THREE.ConeGeometry(.36,.62,16),m('#d62828'),[0,1.06,0],h);sph(.11,m('#f7f7f7'),[0,1.4,0],h)}
const elves=[0,1].map(i=>{const e=avatar(S,{shirt:'#1f9d55',pants:'#1f9d55',style:'bald',scale:.7});const h=headOf(e);mesh(new THREE.ConeGeometry(.42,.7,16),m(i?'#d62828':'#1f9d55'),[0,1.02,0],h);sph(.09,m('#ffd23f'),[0,1.4,0],h);return e});
const xmas=new THREE.Group();S.add(xmas);[[1.5,1.6,1.3],[1.15,1.4,2.3],[.8,1.2,3.2]].forEach(([r,h,y])=>mesh(new THREE.ConeGeometry(r,h,20),m('#1f8a4c'),[0,y,0],xmas));box(.4,.8,.4,.05,m('#7a4f2b'),[0,.4,0],xmas);sph(.22,m('#ffd23f',{emissive:'#ffb000',emissiveIntensity:1}),[0,4,0],xmas);
const bin=new THREE.Group();S.add(bin);mesh(new THREE.CylinderGeometry(1,.82,1.7,32,1,true),m('#7c8794',{side:THREE.DoubleSide,roughness:.35}),[0,.85,0],bin);mesh(new THREE.TorusGeometry(1,.08,12,40),m('#59636f'),[0,1.7,0],bin).rotation.x=PI/2;
const bins=[bin,bin.clone(),bin.clone()];S.add(bins[1],bins[2]);
const globe=new THREE.Group();S.add(globe);sph(1.5,m('#2f8fe8'),[0,0,0],globe);const R=rng(9);for(let i=0;i<14;i++){const a=R()*6.28,b=(R()-.5)*2.4;sph(.42,m('#3cb65a'),[Math.cos(a)*Math.cos(b)*1.2,Math.sin(b)*1.2,Math.sin(a)*Math.cos(b)*1.2],globe)}
const conf=confetti(S);
snd(.3,'pop',.6);snd(T[1]+.4,'sparkle',.5);snd(T[2]+.5,'sparkle',.5);snd(T[2]+D[2]*.6,'pop',.5);snd(T[3]+.3,'alert',.5);snd(T[4]+D[4]*.3,'snap',.7);snd(T[4]+D[4]*.7,'whoosh',.5,.5);snd(T[4]+D[4]*.85,'thud',.7);
snd(T[7]+.4,'boing',.3);snd(T[10]+D[10]*.55,'tada',.5);for(let k=0;k<3;k++)snd(T[11]+.2+k*.6,'pop',.6);snd(T[12]+D[12]*.55,'tada',.6);
const meta={speed:1.08,title:'In This Town, We Are Presents 🎁 #Shorts',channel:'Worth a Watch',description:'A town of presents, one catch, and a friend found in the trash. An original animated blocky story. What was the best present you ever opened?',tags:['inthistown','story','presents','friendship','animation','shorts'],thumbAt:.5,thumbText:'*WE ARE*\nPRESENTS'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [me,friend,nb,...others].forEach(a=>a.g.visible=false);[santa,...elves].forEach(a=>a.g.visible=false);xmas.visible=false;bins.forEach(b=>b.visible=false);globe.visible=false;conf.g.visible=false;
  const put=(o,x,y,z)=>{o.visible=true;o.position.set(x,y,z)};
  const town=(o={})=>others.forEach((g,k)=>g.set([-2.3,2.3,-.8,1.1,-3,3.2][k],0,[-1.1,-1.1,-3,-3,-3.4,-3.2][k],{t:t+k*.4,...o}));
  if(i===0){town({cheer:1});me.set(-.8,0,.8,{t,cheer:1});friend.set(.9,0,.8,{t:t+.4,cheer:1});look([0,3.6,13-u*2],[0,1.4,0])}
  else if(i===1){town({walk:1});me.set(lerp(-2.4,-.8,u),0,1.4,{t,walk:1});friend.set(lerp(.2,1.2,u),0,1.4,{t:t+.3,walk:1});look([u-.5,3.6,11],[0,1.2,0])}
  else if(i===2){put(xmas,-60,0,-1.6);santa.set(-62,0,-.2,{ry:.45,pose:u<.5?'press':'teach',t,face:'happy'});elves.forEach((e,k)=>e.set(-58.4+k*.1-k*.9,0,.2+k*.9,{ry:-.5,pose:'press',t:t+k*.3,face:'happy'}));const q=ease.io(clamp((u-.45)/.4));me.set(lerp(-61,-60.6,q),0,lerp(1.8,.8,q),{t,walk:q>0&&q<1});if(u>.6)friend.set(-59,0,.8,{t});look([-60,4,14-u*2],[-60,1.8,0])}
  else if(i===3){me.set(-.85,0,1,{t,mood:'shock'});friend.set(.85,0,1,{t,mood:'shock'});look([0,2.4,9-u*1.5],[0,1.2,.5])}
  else if(i===4){put(bins[0],2,0,-.4);const open=ease.back(clamp((u-.25)/.15))*(u>.25?1:0),q=clamp((u-.65)/.25);if(q<=0)friend.set(-.6,0,.8,{t,open,mood:u>.25?'shock':'happy'});else friend.set(lerp(-.6,2,q),s(q*PI)*2.4+q*.3,lerp(.8,-.4,q),{t,open:1,mood:'sad',rz:-q*2,scale:lerp(1,.75,q)});big(0);look([.6,3.4,11],[.5,1.5,0])}
  else if(i===5){put(bins[0],1.6,0,-.4);friend.set(1.6,.45,-.4,{t:0,open:.6,mood:'sad',scale:.75,rz:.25});me.set(-1.2,0,.8,{t,mood:'shock',ry:.35});look([0,3.4,10.5-u],[0,1.5,0])}
  else if(i===6){me.set(0,0,1,{t:t*.5,mood:'sad'});look([0,2.4,8-u*1.6],[0,1.2,.8])}
  else if(i===7){me.set(-1,0,.8,{t,mood:u<.55?'happy':'flat',ry:.3});nb.set(lerp(3.4,1.1,clamp(u/.5)),0,.8,{t,walk:u<.5,ry:-.3});look([0,3.4,11],[0,1.6,0])}
  else if(i===8){if(u<.5){nb.set(0,0,1,{t,ry:s(t*2)*.5});look([0,2.8,9-u*2],[0,1.9,.8])}else{me.set(-1,0,.8,{t:t*.4,mood:'flat',ry:-.7});nb.set(1,0,.8,{t,ry:-.4});look([0,3,10],[0,1.5,.5])}}
  else if(i===9){town({walk:0,mood:'flat'});me.set(0,0,1.2,{t,mood:'sad',cheer:0});look([0,3,10-u*2],[0,1.2,.8])}
  else if(i===10){put(bins[0],61.3,0,0);const up=ease.out(clamp((u-.45)/.25));me.set(lerp(57.2,59.2,clamp(u*2.2)),0,.8,{t,walk:u<.45,mood:u<.55?'sad':'happy',cheer:u>.7,ry:.3});if(u>.45)friend.set(61.3,lerp(.4,1.35,up),0,{t,open:.3,mood:'happy',scale:.85});if(u>.65)conf.at(61,0,0,t);look([60.2,3.8,11.5-u],[60.2,1.6,0])}
  else if(i===11){[[-2,-1],[0,-1.6],[2,-1]].forEach(([x,z],k)=>{put(bins[k],60+x,0,z);const up=ease.back(clamp((lt-.2-k*.6)/.35));if(lt>.2+k*.6)others[k].set(60+x,.5+up*.85,z,{t:t+k,cheer:1,scale:.75})});me.set(59.2,0,1.6,{t,cheer:1});friend.set(60.9,0,1.6,{t:t+.3,cheer:1});look([60,4.6,13],[60,1.6,-.4])}
  else{if(u<.45){town({walk:1});me.set(-.9,0,.9,{t,walk:1});friend.set(.9,0,.9,{t:t+.3,walk:1});look([0,4.5,14+u*3],[0,1.4,0])}else{put(globe,0,4.6,-1);globe.rotation.y=t*.8;town({cheer:1});me.set(-.9,0,.9,{t,cheer:1});friend.set(.9,0,.9,{t:t+.3,cheer:1});conf.at(0,0,0,t);look([0,4.2,16],[0,2.5,0])}}
  function big(){}
});
