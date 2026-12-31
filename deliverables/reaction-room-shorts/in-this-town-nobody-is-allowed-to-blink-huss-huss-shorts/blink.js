import VO from './blink.vo.json';
import {THREE,m,box,cyl,sph,makeWorld,poop,finish,house,clamp,lerp,ease} from './lib.js';
import {cast,street,spots} from './kit.js';
const Wd=makeWorld(VO,{gap:.45}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin;
street(S,0);
const{me,town,mayor,all}=cast(S,{shirt:'#ff6fa5',hair:'#2b1a10'});
const p=poop(S,.6);
const home=new THREE.Group();S.add(home);const inner=new THREE.Group();inner.position.y=-1.8;home.add(inner);house(inner,0,0,'#9b6bdf','#3d405b',3);
snd(.3,'pop',.6);snd(T[1]+D[1]*.6,'whoosh',.6);snd(T[4]+.2,'tada',.4);snd(T[6]+.3,'whoosh',.7,.8);snd(T[7],'boing',.4);snd(T[8],'alert',.5);snd(T[9]+.05,'bigthud',.8);snd(T[9]+.5,'whoosh',.6);snd(T[10]+D[10]*.7,'purr',.4,1.2);snd(T[11]+.3,'pop',.5);
const meta={speed:0.98,title:"In This Town, Nobody Is Allowed to Blink 👀 huss huss #Shorts",channel:'Reaction Room Shorts',description:"If you blink, your house flips upside down. Then came the parade. An original animated blocky story. Could you make it without blinking?",tags:['inthistown','huss','story','funny','dontblink','shorts'],thumbAt:.6,thumbText:'*DO NOT*\nBLINK'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);p.visible=home.visible=false;
  const crowd=(face='shock',pose='idle')=>town.forEach((a,k)=>a.set(spots[k][0],0,spots[k][1],{pose,t:t+k*.4,face}));
  const flip=(x,z,q)=>{home.visible=true;home.position.set(x,1.8+s(q*Math.PI)*2.2,z);home.rotation.z=q*Math.PI};
  if(i===0){crowd();look([0,3,13-u*3],[0,1.7,0])}
  else if(i===1){crowd();flip(0,1,ease.io(clamp((u-.35)*1.8)));look([0,3.5,13],[0,2.4,0])}
  else if(i===2){town.forEach((a,k)=>a.set(spots[k][0]+s(t*1.5+k)*.6,0,spots[k][1],{pose:'walk',t:t+k,face:'shock'}));look([u*2-1,3,11],[u-.5,1.6,0])}
  else if(i===3){me.set(0,0,1,{pose:'tired',t,face:'grit'});look([0,2.4,7.5-u*2],[0,1.8,1])}
  else if(i===4){crowd('happy','cheer');mayor.set(0,0,2-1+u,{pose:'walk',t,face:'flat'});look([0,4,14],[0,2,0])}
  else if(i===5){me.set(-1.1,0,1.2,{ry:.7,pose:'idle',t,face:'shock'});mayor.set(1.1,0,1.2,{ry:-.5,pose:'idle',t,face:'flat'});look([0,2.6,9],[0,1.6,1])}
  else if(i===6){mayor.set(.6,0,1,{pose:'idle',t,face:'shock'});p.visible=true;p.position.set(lerp(-4,.2,ease.in(u)),1.6+s(u*3.14)*1.2,1.8);p.rotation.z=-u*9;look([0,2.5,8],[0,1.9,1])}
  else if(i===7){mayor.set(.6,0,1,{pose:'idle',t,face:'grit'});p.visible=true;p.position.set(.6,1.9,1.9);look([.6+s(t*30)*.06,2.4,5.5],[.6,2,1])}
  else if(i===8){mayor.set(0,0,1,{pose:'idle',t,face:'grit'});look([0,2.6,4.5-u*.5],[0,2.3,1])}
  else if(i===9){flip(1,0,ease.io(clamp(u*1.6)));mayor.set(-1.8,0,2,{pose:'idle',t,face:'shock'});look([0,3.5,13],[0,2.4,0])}
  else if(i===10){town.forEach((a,k)=>a.set(spots[k][0],.4,spots[k][1],{pose:'fall',t:t*.15+k,face:'flat',rz:1.45}));me.set(0,.4,1.6,{pose:'fall',t:t*.15,face:'flat',rz:-1.45});look([0,6,11-u],[0,.6,0])}
  else{mayor.set(0,0,1.5,{pose:'teach',t,face:u>.5?'shock':'flat'});crowd('shock');look([0,2.8,10-u*2],[0,1.8,.5])}
});
