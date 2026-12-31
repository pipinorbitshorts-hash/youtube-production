import VO from './short.vo.json';
import {THREE,m,box,makeWorld,ground,skyline,poop,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
import {cast,spots} from './kit.js';
const Wd=makeWorld(VO,{gap:.27}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
// pit between x=-4 and 4; stairs climb behind the right deck
ground(S,-9.5,0,11,9);ground(S,9.5,0,11,9);skyline(S,-6,-13);skyline(S,14,-13);
const pit=box(8.4,.4,9,.05,m('#6b421c',{roughness:.45}),[0,-2.4,0],S);
const floaters=[...Array(12)].map((_,i)=>{const R=rng(i+3);return[poop(S,.7,i%3===0),R()*7-3.5,R()*7-3.5]});
const plank=box(8.6,.25,1,.05,m('#b07a43'),[0,-.12,1.2],S);
const N=24,stairs=[...Array(N)].map((_,i)=>box(1,.3,2,.04,m(i%2?'#d9d3c3':'#bdb6a4'),[6+i*.55,.15+i*.38,-3],S));
box(5,.6,4,.08,m('#3aa54a'),[21,9.2,-3],S);
const{me,town,mayor,all}=cast(S,{shirt:'#ff7b00',hair:'#1b1b26'});const conf=confetti(S),hats=town.map(()=>poop(S,.5,false));
const step=(a,k,t,face='grit')=>{const i=Math.min(N-1,Math.floor(k)),f=k-i;a.set(6+clamp(k,0,N-1)*.55,.3+clamp(k,0,N-1)*.38+Math.abs(s(f*PI))*.25,-3,{ry:PI/2,pose:'walk',t,face})};
snd(T[1]+.4,'bubble',.5);for(let k=0;k<3;k++){snd(T[2]+.4+k*.5,'splash',.6)}snd(T[2]+1.6,'fart',.8,.5);snd(T[5]+.3,'boing',.3);for(let k=0;k<7;k++)snd(T[6]+k*D[6]/7,'step',.7);snd(T[7]+.6,'rise',.6,1.4);snd(T[7]+1,'fart',1,1);snd(T[8]+.3,'splash',.7);snd(T[10]+.3,'tada',.6);snd(T[11]+D[11]*.55,'click',.9);
const meta={speed:1.08,title:'In This Town, Everybody Takes the Shortcut 💩 huss huss #Shorts',channel:'Checkpoint Chaos',description:'The shortcut is quick. The poop pit is quicker. An original animated blocky story. Stairs or shortcut?',tags:['inthistown','huss','obby','story','funny','shorts'],thumbAt:.9,thumbText:'*SHORTCUT*'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);hats.forEach(h=>h.visible=false);conf.g.visible=false;plank.visible=true;
  const flood=(y)=>{pit.position.y=y;floaters.forEach(([p,x,z],k)=>p.position.set(x,y+.15+s(t*3+k)*.08,z))};flood(-2.4);
  // walkers cross the plank and drop off the middle
  const cross=(tt)=>town.forEach((a,k)=>{const q=((tt*.55+k/6)%1);if(q<.55)a.set(-6.5+q*10,0,1.2,{ry:PI/2,pose:'walk',t:t+k,face:'happy'});else{const f=(q-.55)/.45;a.set(-1+f*.8,-f*f*3.2,1.2+f*.8,{ry:.3,pose:'fall',t:t+k,face:'shock',rz:-f})}});
  const stuck=(face='sad')=>town.forEach((a,k)=>{a.set(-9.5+(k%3)*1.5,0,-.5+(k>2?1.6:0),{ry:.5,pose:'sad',t:t+k,face});});
  if(i===0){cross(t+.45);look([-1,5,15-u*2],[-1,0,0])}
  else if(i===1){cross(t);look([1,6,11],[0,-1.4,0])}
  else if(i===2){town.slice(0,4).forEach((a,k)=>{const x=-2.4+k*1.6,y=-2.2+s(t*3+k)*.1;a.set(x,y,2.6,{pose:'idle',t,face:'sad'});hats[k].visible=true;hats[k].position.set(x,y+2.55,2.6)});look([0,3.5,12-u],[0,-.6,0])}
  else if(i===3){const k=u*3;step(me,k,t,'happy');town[0].set(-6,0,1.2,{ry:PI/2,pose:'walk',t,face:'smug'});look([5.5,3.5,9],[6.6,1.6,-3])}
  else if(i===4){step(me,3+u*3,t,'shock');look([13-u*2,8,17],[12,4,-3])}
  else if(i===5){step(me,6+u*3,t,lt<D[5]*.35?'sad':'grit');[0,1,2].forEach(k=>town[k].set(4.8+k*.9,0,-.5+(k%2),{ry:.4,pose:'cheer',t:t+k,face:'smug'}));look([8,4.5,12],[8,2.4,-2])}
  else if(i===6){const k=9+u*9;step(me,k,t);const x=me.g.position.x,y=me.g.position.y;look([x+1,y+2.5,7],[x,y+1,-3])}
  else if(i===7){flood(-2.4+2.3*ease.out(u));plank.visible=u<.4;stuck('shock');look([-3,6,18],[-2,.5,0])}
  else if(i===8){flood(-.1);plank.visible=false;stuck();floaters.slice(0,8).forEach(([p],k)=>p.position.set(-10.5+(k%4)*1.3,0,1.8+(k>3?.9:0)));look([-8+u,4,11],[-8,1,0])}
  else if(i===9){flood(-.1);plank.visible=false;const k=18+u*5.9;step(me,k,t);const x=me.g.position.x,y=me.g.position.y;look([x-2,y+2.5,9],[x,y+1,-3])}
  else if(i===10){flood(-.1);plank.visible=false;me.set(19.4,9.5,-2.5,{ry:-.3,pose:'teach',t,face:'happy'});town.slice(0,4).forEach((a,k)=>{const up=u*5-k;if(up>=1)a.set(20.6+k*.8,9.5,-3.6+(k%2),{pose:'cheer',t:t+k});else a.set(18.6,6.8+clamp(up)*2.7,-1.6,{pose:'fall',t:t+k,face:'grit'})});conf.at(20,9.5,-3,t);look([20,11.5,9],[20.2,10,-3])}
  else{if(u<.55){step(me,4,t,'shock');town.forEach((a,k)=>step(a,((t*5+k*4)%20),t+k,'smug'));look([12,8,18],[12,4,-3])}else{plank.visible=true;cross(t+.45);look([-1,5,15],[-1,0,0])}}
});
