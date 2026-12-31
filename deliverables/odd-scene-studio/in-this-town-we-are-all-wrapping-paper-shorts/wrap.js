import VO from './wrap.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,ground,skyline,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.4}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
// zones: 0 town, 60 birthday, -60 christmas
for(const x of[0,60,-60]){ground(S,x,0,30,18,x===60?'#c98ad6':x===-60?'#eef6ff':'#5bb852');skyline(S,x,-9)}
for(const x of[-9,9])tree(S,x,-3);
const pattern=(bg,fg,kind)=>tex(512,512,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.strokeStyle=fg;for(let y=0;y<6;y++)for(let x=0;x<8;x++){const X=x*64+(y%2)*32+20,Y=y*88+40;if(kind==='dot'){c.beginPath();c.arc(X,Y,17,0,7);c.fill()}else if(kind==='star'){c.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?9:22;c.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}c.fill()}else{c.lineWidth=16;c.beginPath();c.moveTo(X-30,Y+30);c.lineTo(X+30,Y-30);c.stroke()}}});
const face=(k)=>tex(256,256,(c)=>{c.fillStyle='#fff';c.strokeStyle='#17131f';c.lineCap='round';c.lineWidth=13;
  c.beginPath();c.ellipse(128,128,118,100,0,0,7);c.fill();c.fillStyle='#17131f';for(const x of[88,168]){c.beginPath();if(k==='happy'||k==='sad'||k==='shock'){c.ellipse(x,104,k==='shock'?20:15,k==='shock'?27:21,0,0,7);c.fill()}else{c.moveTo(x-18,108);c.lineTo(x+18,108);c.stroke()}}
  c.beginPath();if(k==='happy'){c.arc(128,148,40,.2,PI-.2);c.stroke()}else if(k==='sad'){c.arc(128,200,38,PI+.35,2*PI-.35);c.stroke()}else if(k==='shock'){c.ellipse(128,170,20,26,0,0,7);c.fill()}else{c.moveTo(102,168);c.lineTo(154,168);c.stroke()}});
const faces={};for(const k of['happy','sad','shock','flat'])faces[k]=face(k);
// a living roll of wrapping paper; full 1 = new roll, 0 = bare cardboard tube
function roll(bg,fg,kind){const g=new THREE.Group();S.add(g);const paper=mat2(pattern(bg,fg,kind)),card=m('#b98a55');
  const legs=[-.25,.25].map(x=>box(.22,.55,.24,.05,m('#2d2d3a'),[x,.28,0],g));
  const core=cyl(.3,.3,2.1,card,[0,1.55,0],g),wrap=cyl(.66,.66,1.9,paper,[0,1.55,0],g),lip=cyl(.2,.2,.06,m('#5a3f22'),[0,2.62,0],g);
  const scrap=box(.62,.6,.06,.02,paper,[0,1.5,.3],g);
  const arms=[-1,1].map(k=>{const p=new THREE.Group();g.add(p);box(.18,.7,.2,.05,m('#2d2d3a'),[0,-.35,0],p);p.userData.k=k;return p});
  const fm=new THREE.MeshBasicMaterial({map:faces.happy,transparent:true,toneMapped:false});const f=mesh(new THREE.PlaneGeometry(.8,.8),fm,[0,1.75,.7],g);f.castShadow=f.receiveShadow=false;
  // worn bristles, only for the "new self"
  const tuft=new THREE.Group();g.add(tuft);const R=rng(17);for(let i=0;i<90;i++){const a=R()*6.28,r=Math.sqrt(R())*.55,len=.45+R()*.55,b=cyl(.015,.04,len,m(['#4a3b36','#c9808f','#8d6a5c','#e0b0b8'][i%4]),[Math.cos(a)*r,2.6+len/2,Math.sin(a)*r],tuft);b.rotation.set(Math.sin(a)*r*1.3+(R()-.5)*.5,0,-Math.cos(a)*r*1.3+(R()-.5)*.5)}
  return{g,paperMat:paper,set(x,y,z,{full=1,mood='happy',t=0,walk=0,cheer=0,worn=0,ry=0,rz=0}={}){g.visible=true;g.position.set(x,y+(walk?Math.abs(s(t*9))*.1:cheer?Math.abs(s(t*8))*.3:s(t*3)*.02),z);g.rotation.set(0,ry,rz);
    const r=.34+.66*full;wrap.visible=full>.04;wrap.scale.set(r,1,r);lip.position.y=full>.04?2.52:2.62;scrap.visible=full<=.04;const front=full>.04?.66*r+.04:.36;f.position.z=front;scrap.position.z=.31;f.scale.setScalar(.6+.4*full);
    if(fm.map!==faces[mood])fm.map=faces[mood];legs.forEach((l,i)=>l.rotation.x=walk?s(t*9+i*PI)*.7:0);
    arms.forEach(p=>{const k=p.userData.k,w=(full>.04?.66*r:.3)+.1;p.position.set(k*w,1.55,0);p.rotation.set(walk?s(t*9+k)*.5:0,0,cheer?k*(2.5+s(t*15)*.2):k*.2)});
    tuft.visible=!!worn;tuft.scale.setScalar(worn||1)}}}
function mat2(map){return new THREE.MeshStandardMaterial({map,roughness:.35})}
const me=roll('#2f7de0','#ffffff','star'),friend=roll('#ff4f9a','#ffe14d','dot'),worn=roll('#a5798a','#6e5560','dot');
const others=[roll('#2ecc71','#ffffff','line'),roll('#ff7b00','#fff2c0','dot'),roll('#9b5de5','#ffe14d','star'),roll('#e2483d','#ffffff','line')];
const big=avatar(S,{shirt:'#ffb703',pants:'#264653',hair:'#3a2618',style:'long',scale:2.1}),big2=avatar(S,{shirt:'#2f9bff',pants:'#3d405b',hair:'#2b1a10',style:'cap',scale:2.1});
function present(c,rib,size){const g=new THREE.Group();S.add(g);box(1,1,1,.06,m(c),[0,.5,0],g);box(1.03,1.03,.18,.02,m(rib),[0,.5,0],g);box(.18,1.03,1.03,.02,m(rib),[0,.5,0],g);for(const k of[-.18,.18])box(.32,.18,.14,.05,m(rib),[k,1.08,0],g).rotation.z=k*2;g.scale.setScalar(size);return g}
const gifts=[['#2f7de0','#ffd23f',1.2],['#ff4f9a','#ffffff',.9],['#2ecc71','#e2483d',1],['#9b5de5','#ffd23f',.7],['#e2483d','#ffffff',1.1]].map(a=>present(...a));
const tiny=[['#ff4f9a','#fff'],['#ff4f9a','#ffd23f'],['#ff4f9a','#2f7de0']].map(a=>present(a[0],a[1],.4));
const cake=new THREE.Group();S.add(cake);cyl(.9,.9,.6,m('#ffd9e6'),[0,.3,0],cake);cyl(.6,.6,.5,m('#fff6fa'),[0,.85,0],cake);for(const x of[-.3,0,.3]){cyl(.05,.05,.35,m('#3ec1d3'),[x,1.25,0],cake);sph(.08,m('#ffb000',{emissive:'#ff8c00',emissiveIntensity:1}),[x,1.5,0],cake)}
const xmas=new THREE.Group();S.add(xmas);[[1.5,1.6,1.3],[1.15,1.4,2.3],[.8,1.2,3.2]].forEach(([r,h,y])=>mesh(new THREE.ConeGeometry(r,h,20),m('#1f8a4c'),[0,y,0],xmas));box(.4,.8,.4,.05,m('#7a4f2b'),[0,.4,0],xmas);sph(.22,m('#ffd23f',{emissive:'#ffb000',emissiveIntensity:1}),[0,4,0],xmas);
const bin=new THREE.Group();S.add(bin);mesh(new THREE.CylinderGeometry(1,.82,1.7,32,1,true),m('#7c8794',{side:THREE.DoubleSide,roughness:.35}),[0,.85,0],bin);mesh(new THREE.TorusGeometry(1,.08,12,40),m('#59636f'),[0,1.7,0],bin).rotation.x=PI/2;
const conf=confetti(S);
snd(.3,'pop',.6);snd(T[1]+.5,'snap',.6);snd(T[2]+.2,'sparkle',.5);snd(T[2]+D[2]*.55,'sparkle',.5);snd(T[3]+.3,'alert',.5);snd(T[4]+.3,'bigthud',.6);snd(T[4]+1,'bigthud',.5);
for(let k=0;k<3;k++)snd(T[5]+D[5]*(.45+k*.17),'snap',.6);snd(T[6]+D[6]*.55,'fall',.5,.6);snd(T[6]+D[6]*.8,'thud',.8);snd(T[7]+D[7]*.55,'sparkle',.6);snd(T[8]+.3,'pop',.5);snd(T[10]+D[10]*.5,'ding',.6);snd(T[11]+D[11]*.45,'tada',.55);
const meta={speed:1.08,title:'In This Town, We Are All Wrapping Paper 🎁 #Shorts',channel:'Odd Scene Studio',description:'A town of wrapping paper, one big catch, and a friend who comes back different. An original animated blocky story. What should the leftover pieces wrap?',tags:['inthistown','story','wrappingpaper','friendship','animation','shorts'],thumbAt:.5,thumbText:'*WRAPPING*\nPAPER'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [me,friend,worn,...others].forEach(a=>a.g.visible=false);big.g.visible=big2.g.visible=false;[...gifts,...tiny,cake,xmas,bin].forEach(o=>o.visible=false);conf.g.visible=false;
  const put=(o,x,y,z)=>{o.visible=true;o.position.set(x,y,z)};
  const town=(mood='happy',walk=1)=>{others.forEach((r,k)=>r.set([-2.2,2.2,-.9,1.1][k],0,[-1.2,-1.2,-3,-3][k],{t:t+k,walk,mood,ry:walk?s(t+k)*.4:0}))};
  if(i===0){town();me.set(-.8,0,.8,{t,cheer:1});friend.set(.9,0,.8,{t:t+.4,cheer:1});look([0,3.6,13-u*2],[0,1.7,0])}
  else if(i===1){town();gifts.slice(0,3).forEach((g,k)=>put(g,-2+k*2,0,.9));me.set(lerp(-3,-1,u),0,2,{t,walk:1});look([u-.5,4,12],[0,1.3,0])}
  else if(i===2){if(u<.5){put(cake,60,0,0);put(gifts[1],58.2,0,.8);put(gifts[3],61.8,0,.8);me.set(58.6,0,-1,{t,cheer:1});friend.set(61.4,0,-1,{t,cheer:1});conf.at(60,0,0,t);look([60,3.6,11-u*2],[60,1.3,0])}else{put(xmas,-60,0,-1);put(gifts[0],-61.6,0,.8);put(gifts[4],-58.4,0,.8);put(gifts[2],-60,0,1.2);me.set(-62,0,-.5,{t,cheer:1});friend.set(-58,0,-.5,{t,cheer:1});look([-60,3.8,13-u*2],[-60,1.8,0])}}
  else if(i===3){me.set(-.85,0,1,{t,mood:'shock'});friend.set(.85,0,1,{t,mood:'shock'});const q=ease.io(u);big.set(0,0,lerp(-9,-4,q),{pose:'walk',t:t*.6,face:'smug'});look([0,2.6,10-u],[0,2.8,-1])}
  else if(i===4){big.set(-1.8,0,-2.6,{ry:.35,pose:'press',t,face:'happy'});big2.set(2,0,-3,{ry:-.35,pose:'walk',t:t*.7,face:'happy'});others.slice(0,2).forEach((r,k)=>r.set(k?1.6:-1.5,k?lerp(0,2.2,ease.io(u)):0,.2,{t:t+k,full:1-u*.4,mood:'shock'}));me.set(-.9,0,1.8,{t,mood:'shock'});friend.set(.9,0,1.8,{t,mood:'shock'});look([0,3.4,13.5],[0,2.6,0])}
  else if(i===5){const q=clamp((u-.05)/.9),full=1-ease.io(q)*.93;friend.set(0,0,0,{t,full:Math.max(.07,full),mood:q<.35?'flat':'sad'});big.set(-2.6,0,-2.4,{ry:.5,pose:'press',t,face:'happy'});gifts[1].scale.setScalar(.9);put(gifts[1],2,0,.3);tiny.forEach((g,k)=>{if(u>.45+k*.17)put(g,-1.6+k*.55,0,1.8-k*.1)});look([.2,3.2,10.5-u*1.2],[0,1.7,0])}
  else if(i===6){put(bin,.9,0,0);const q=clamp((u-.3)/.5);if(q<1)friend.set(lerp(-1.4,.9,q),s(q*PI)*2.6+q*.2,0,{t,full:0,mood:'sad',walk:u<.3?1:0,rz:-q*2.2});else friend.set(.9,.25,0,{t:0,full:0,mood:'flat',rz:.3});me.set(-1.9,0,1.2,{t,mood:'sad',full:.8});look([0,3.6,10.5],[0,1.6,0])}
  else if(i===7){put(bin,1.8,0,-1);me.set(-1.4,0,.8,{t,full:.8,mood:u<.55?'sad':'happy'});if(u>.55){const k=ease.back(clamp((u-.55)/.2))||.01;worn.set(.6,0,.8,{t,worn:1,mood:'flat'});worn.g.scale.setScalar(k);conf.at(.6,0,0,t)}else friend.set(1.8,.3+s(t*30)*.04,-1,{t:0,full:0,mood:'flat'});look([0,3.6,11],[0,1.8,0])}
  else if(i===8){me.set(-1.1,0,.8,{t,full:.8,mood:'shock',ry:.35});worn.set(1,0,.8,{t,worn:1,mood:'flat',ry:-.2});look([0,2.8,9.5-u],[0,1.9,.8])}
  else if(i===9){worn.set(0,0,.8,{t,worn:1+s(t*4)*.04,mood:'flat',ry:s(t*1.6)*.7});look([0,3.2,9-u*1.5],[0,2.2,.8])}
  else if(i===10){put(bin,1.2,0,-.6);me.set(lerp(-2.6,-.9,clamp(u*1.6)),0,.9,{t,full:.8,mood:u<.5?'sad':'shock',walk:u<.62?1:0,ry:u<.62?.8:.3});const up=ease.out(clamp((u-.35)/.3));if(u>.35)friend.set(1.2,lerp(.2,1.2,up),-.6,{t,full:0,mood:'happy'});look([0,3.6,11-u],[0,1.8,0])}
  else{const q=ease.io(clamp((u-.2)/.35));town('happy',0);me.set(-.9,0,.9,{t,full:.8,cheer:u>.4?1:0});friend.set(.9,0,.9,{t:t+.3,full:q,cheer:u>.55?1:0});if(u>.45)conf.at(0,0,0,t);look([0,3.6,11+u*1.5],[0,1.8,0])}
});
