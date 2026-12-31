import VO from './laugh.vo.json';
import {THREE,m,box,cyl,sph,makeWorld,poop,finish,clamp,lerp,ease} from './lib.js';
import {cast,street,spots} from './kit.js';
const Wd=makeWorld(VO,{gap:.4}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
street(S,0);
const{me,town,mayor,all}=cast(S,{shirt:'#00b4d8',hair:'#a0481f'});
const bigp=poop(S,1.6),cushion=cyl(.8,.8,.25,m('#ff4fa0'),[0,0,0],S),chair=box(1.3,.9,1.2,.1,m('#7a4f2b'),[1.5,.45,0],S);
const ropes=[0,1,2,3,4,5].map(()=>cyl(.035,.035,1,m('#f4e3b0'),[0,0,0],S));
snd(.3,'pop',.6);snd(T[1]+.6,'rise',.5,1.2);snd(T[4]+.3,'boing',.25);snd(T[5]+D[5]*.6,'squeak',.6);snd(T[6]+D[6]*.8,'click',.7);snd(T[7]+.02,'fart',1,D[7]);snd(T[8]+.2,'rise',.6,1.5);snd(T[8]+.3,'pop',.6);snd(T[10]+D[10]*.8,'thud',.8);snd(T[11]+D[11]*.75,'fart',1,.8);
const meta={speed:1.08,title:'In This Town, Nobody Is Allowed to Laugh 💩 huss huss #Shorts',channel:'Reaction Room Shorts',description:'If you laugh, you float away. Then the mayor sat down. An original animated blocky story. Did you keep a straight face?',tags:['inthistown','huss','story','funny','trynottolaugh','shorts'],thumbAt:.5,thumbText:'*DO NOT*\nLAUGH'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);bigp.visible=cushion.visible=chair.visible=false;ropes.forEach(r=>r.visible=false);
  const crowd=(face='flat',pose='idle',y=0)=>town.forEach((a,k)=>a.set(spots[k][0],y?y+s(t*2+k)*.3+(k%3)*.3:0,spots[k][1],{pose:y?'fall':pose,t:t*(y?.3:1)+k*.4,face:y?'joy':face,rz:y?s(t+k)*.35:0}));
  const seat=(sit)=>{chair.visible=cushion.visible=true;cushion.position.set(1.5,1,.1);cushion.scale.y=sit>=1?.35:1;mayor.set(1.5,lerp(1.6,.5,sit),.1,{pose:'idle',t,face:sit>=1?'shock':'flat'})};
  if(i===0){crowd('flat');const q=clamp((t-.3)*.8);town[1].set(0,q*3.5,-.4,{pose:'fall',t,face:'joy',rz:q*.5});look([0,4,14],[0,2+q*.8,0])}
  else if(i===1){crowd('shock');const q=ease.in(u);town[2].set(.3,1+q*5,.8,{pose:'fall',t,face:'joy',rz:s(t*3)*.4});look([0,3.5,12],[0,2.5+q*2.5,0])}
  else if(i===2){crowd('flat');look([u*1.4-.7,2.8,9],[u*.8-.4,1.7,0])}
  else if(i===3){me.set(0,0,1,{pose:'idle',t:0,face:'flat'});look([0,2.6,8-u*2.4],[0,1.9,.8])}
  else if(i===4){me.set(-.9,0,1.2,{ry:.55,pose:lt<D[4]*.6?'idle':'tired',t,face:lt<D[4]*.6?'flat':'grit'});bigp.visible=true;bigp.position.set(1.1,0,1.1);bigp.rotation.y=s(t*4)*.2;look([0,2.8,9.5-u],[0,1.4,1])}
  else if(i===5){me.set(0,0,1.4,{pose:'idle',t:0,face:'flat'});const up=clamp((u-.55)*3);town.slice(0,4).forEach((a,k)=>a.set([-2.3,2.3,-1.3,1.3][k],up*(.8+k*.15),[-.3,-.3,-1.9,-1.9][k],{pose:up>0?'fall':'cheer',t:t+k,face:'joy'}));look([0,3,11],[0,1.9,0])}
  else if(i===6){seat(clamp((u-.55)*2.6));town.slice(0,3).forEach((a,k)=>a.set(-2.4+k*.9,0,-.8+k*.2,{ry:.7,pose:'idle',t,face:'flat'}));look([.6,3,10-u],[.4,1.6,0])}
  else if(i===7){seat(1);look([1.5+s(t*55)*.08,2.4,6],[1.5,1.6,0])}
  else if(i===8){crowd('joy','cheer',.3+ease.in(u)*4.5);seat(1);mayor.set(1.5,.5+ease.in(clamp(u*1.2))*4,.1,{pose:'fall',t,face:'joy'});look([0,3.5,14],[0,2.5+u*2,0])}
  else if(i===9){me.set(0,0,1.2,{pose:'idle',t:0,face:'flat'});crowd('joy','cheer',5.5);look([0,2.2-u*.3,9-u*2],[0,2.5,.4])}
  else if(i===10){me.set(0,0,1.8,{pose:'press',t:t*1.4,face:'grit'});const down=clamp((u-.15)/.7);town.forEach((a,k)=>{const x=spots[k][0],z=spots[k][1],y=lerp(5+(k%3)*.4,0,ease.io(clamp(down*1.5-k*.09)));a.set(x,y,z,{pose:y>.1?'fall':'idle',t:t*.3+k,face:y>.1?'joy':'flat'});const r=ropes[k];r.visible=y>.1;const from=[0,1.6,1.8],to=[x,y+.9,z],dv=new THREE.Vector3(to[0]-from[0],to[1]-from[1],to[2]-from[2]);r.position.set((from[0]+to[0])/2,(from[1]+to[1])/2,(from[2]+to[2])/2);r.scale.y=dv.length();r.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dv.normalize())});look([0,4.5,15],[0,2.4,0])}
  else{seat(clamp((u-.45)*2.4));me.set(-1,0,1.4,{pose:'idle',t:0,face:u>.7?'shock':'flat'});town.slice(0,4).forEach((a,k)=>a.set([-2.6,-1.8,3,.2][k],0,[-.4,-2,-.8,-2.2][k],{pose:'idle',t:t+k,face:'flat'}));look([.2,3.6,12],[.2,1.7,0])}
});
