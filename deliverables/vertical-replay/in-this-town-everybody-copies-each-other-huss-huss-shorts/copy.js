import VO from './copy.vo.json';
import {THREE,m,box,cyl,makeWorld,ground,skyline,poop,finish,clamp,lerp,ease,rng} from './lib.js';
import {cast,street,spots} from './kit.js';
const Wd=makeWorld(VO,{gap:.22}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
street(S,0);
// river scene at x=60
ground(S,57,0,10,10);box(16,.4,12,.05,m('#6b421c',{roughness:.45}),[70,-1.2,0],S);skyline(S,60,-11);
const floaters=[...Array(10)].map((_,i)=>{const R=rng(i+8),p=poop(S,.7,i%3===0);p.position.set(63+R()*7,-1,R()*8-4);return p});
const pole=cyl(.16,.16,4,m('#e2483d'),[58.4,2,0],S);
const{me,town,mayor,all}=cast(S,{shirt:'#d62ad0',hair:'#d9a441'});
const poops=[...Array(6)].map((_,i)=>poop(S,.6,i%2===0));
snd(T[1]+.5,'puff',.9);snd(T[1]+1.4,'puff',.9);snd(T[2]+D[2]*.5,'splash',.8);for(let k=0;k<5;k++)snd(T[3]+.15+k*.16,'splash',.45);snd(T[3]+.9,'fart',.8,.5);snd(T[5]+.3,'boing',.3);snd(T[6]+.3,'fall',.6,.8);snd(T[7]+.2,'alert',.6);snd(T[8]+D[8]*.7,'thud',.9);snd(T[9]+D[9]*.8,'tada',.5);snd(T[11]+D[11]*.4,'squeak',.6);
const meta={speed:1.08,title:'In This Town, Everybody Copies Each Other 💩 huss huss #Shorts',channel:'Vertical Replay',description:'One kid steps in poop and so does the whole town. Except Zoe. An original animated blocky story. Watch it again and spot who copies late.',tags:['inthistown','huss','story','funny','replay','shorts'],thumbAt:.5,thumbText:'*COPY*\nME'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);poops.forEach(p=>p.visible=false);
  const row=(n,fn)=>town.slice(0,n).forEach((a,k)=>{const[x,z]=spots[k];fn(a,k,x,z)});
  if(i===0){row(6,(a,k,x,z)=>a.set(x,0,z,{pose:['cheer','dance','teach'][Math.floor(t/1)%3],t,face:'happy'}));look([0,4,14-u*2],[0,1.6,0])}
  else if(i===1){row(6,(a,k,x,z)=>{const hit=(lt>.5&&lt<.9)||(lt>1.4&&lt<1.8);a.set(x,0,z,{pose:'idle',t,face:hit?'grit':'flat',rx:hit?.35:0})});look([0,3.4,12],[0,1.5,0])}
  else if(i===2){const q=clamp(u/.5);town[0].set(lerp(-2.6,0,q),0,.8,{ry:.7,pose:q<1?'walk':'sad',t,face:q<1?'happy':'shock'});poops[0].visible=true;poops[0].position.set(.25,0,1.3);look([0,3,9],[0,1.4,.6])}
  else if(i===3){row(6,(a,k,x,z)=>{const q=clamp(lt*2.4-k*.28);a.set(x,0,z-.8+q*.8,{pose:q<1?'walk':'sad',t:t+k,face:q<1?'happy':'sad'});poops[k].visible=true;poops[k].position.set(x+.2,0,z+.55)});look([0,4.5,13],[0,1,-.3])}
  else if(i===4){me.set(0,0,1.4,{pose:u<.5?'idle':'cheer',t,face:'smug'});row(6,(a,k,x,z)=>a.set(x,0,z-.6,{pose:u<.5?'cheer':'idle',t:t+k,face:'flat'}));look([0,3,10.5-u*1.5],[0,1.8,0])}
  else if(i===5){const flip=Math.floor(lt/.7)%2===0;me.set(0,0,1.4,{pose:flip?'cheer':'tired',t:t*1.3,face:'grit'});row(4,(a,k,x,z)=>a.set([-2.3,2.3,-1.3,1.3][k],0,[-.4,-.4,-2,-2][k],{pose:flip?'sad':'cheer',t:t+k,face:flip?'flat':'happy'}));look([0,3,11],[0,1.7,0])}
  else if(i===6){const q=ease.io(u);mayor.set(lerp(59,63,q),0,0,{ry:PI/2,pose:'fall',t,face:'shock',rz:.3});look([61,3.5,13],[61,1.2,0])}
  else if(i===7){mayor.set(63-u*.2,-u*.4,0,{ry:PI/2,pose:'fall',t,face:'shock',rz:.5});row(5,(a,k)=>a.set(56+u*4-k*1.1,0,(k%2)*1.4-.7,{ry:PI/2,pose:'fall',t:t+k,face:'shock',rz:.25}));look([59.5,4.5,15],[59.5,.8,0])}
  else if(i===8){const q=clamp(u/.65);me.set(lerp(60.5,58.9,q),0,.6,{ry:-PI/2*.5,pose:q<1?'walk':'press',t:t*1.5,face:'smug'});row(4,(a,k)=>a.set(61+k*.5,0,-1.6-k*.5,{ry:PI/2,pose:'fall',t:t+k,face:'shock',rz:.25}));look([59,3.4,10.5],[59.4,1.5,0])}
  else if(i===9){me.set(58.9,0,.5,{ry:-.3,pose:'press',t,face:'grit'});row(5,(a,k)=>{const q=clamp(u*3-k*.3);a.set(lerp(61.5-k*.4,57.4-k*.9,q),0,-.3-(k%2)*.9,{ry:-PI/2*.6,pose:q<1?'walk':'press',t:t+k,face:q<1?'shock':'happy'})});mayor.set(61,0,1.4,{pose:'cheer',t,face:'happy'});look([59,4.5,14],[58.8,1.2,0])}
  else if(i===10){const p=['teach','cheer','dance'][Math.floor(t/.6)%3];me.set(0,0,1.4,{pose:p,t,face:'happy'});row(6,(a,k,x,z)=>a.set(x,0,z-.6,{pose:p,t,face:'happy'}));look([0,3.6,12],[0,1.7,0])}
  else{const pick=u>.35;me.set(0,0,1.4,{pose:pick?'think':'idle',t,face:pick?'smug':'happy'});row(6,(a,k,x,z)=>a.set(x,0,z-.6,{pose:u>.45?'think':'idle',t,face:u>.45?'smug':'happy'}));look([0,3.6,12-u],[0,1.7,0])}
});
