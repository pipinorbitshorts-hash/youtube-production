import VO from './candy.vo.json';
import {THREE,m,box,makeWorld,poop,confetti,finish,clamp,lerp,ease} from './lib.js';
import {cast,street,spots,toilet,candy,broccoli} from './kit.js';
const Wd=makeWorld(VO,{gap:.4}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
street(S,0);street(S,60,'#4b3f72');
const{me,town,mayor,all}=cast(S,{shirt:'#2ecc71',hair:'#3a2618'});
const C=[...Array(16)].map((_,i)=>candy(S,['#ff4d6d','#ffd23f','#3ec1d3','#b388ff'][i%4])),loos=[0,1,2,3,4].map(()=>toilet(S)),gold=toilet(S,true),broc=broccoli(S),poops=[...Array(6)].map((_,i)=>poop(S,.7,i%2===0)),conf=confetti(S);
const flag=box(6,.5,.15,.03,m('#111111'),[0,4.6,-1],S),posts=[-3,3].map(x=>box(.2,4.6,.2,.04,m('#eeeeee'),[x,2.3,-1],S));
snd(T[1]+.3,'fart',.9,.7);snd(T[2]+.1,'fart',.6,.25);snd(T[2]+.55,'fart',.6,.25);snd(T[2]+1,'fart',.8,.4);snd(T[4]+.3,'boing',.3);snd(T[6]+.4,'alert',.6);snd(T[7]+D[7]*.3,'fart',1,1);snd(T[7]+D[7]*.55,'whoosh',.6,.7);snd(T[8]+.4,'fart',.5,.3);snd(T[9]+.3,'boing',.3);snd(T[10]+.3,'tada',.6);snd(T[11]+D[11]*.6,'pop',.7);
const meta={speed:1.08,title:'In This Town, Everybody Only Eats Candy 💩 huss huss #Shorts',channel:'Snack Shift',description:'A candy town with very busy toilets, and one kid who eats broccoli. An original animated blocky story. Candy or broccoli?',tags:['inthistown','huss','story','funny','snacks','shorts'],thumbAt:.5,thumbText:'*CANDY*\nONLY'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);[...C,...loos,gold,broc,...poops,flag,...posts].forEach(o=>o.visible=false);conf.g.visible=false;
  const rain=()=>C.forEach((c,k)=>{c.visible=true;c.position.set((k*1.7%8)-4,((9-t*3-k*.9)%8+8)%8,-1+(k%4)*.6);c.rotation.z=t*2+k});
  const holding=(a,o)=>{o.visible=true;o.position.set(a.g.position.x+.75,1.5,a.g.position.z+.45)};
  const crowd=(pose,face)=>town.forEach((a,k)=>a.set(spots[k][0],0,spots[k][1],{pose,t:t+k*.4,face}));
  if(i===0){crowd('cheer','joy');rain();look([0,4,14-u*2],[0,1.9,0])}
  else if(i===1){crowd('tired','shock');rain();look([u-.5,3.2,11],[0,1.5,0])}
  else if(i===2){[0,1,2].forEach(k=>{loos[k].visible=true;loos[k].position.set((k-1)*1.9,0,0);town[k].set((k-1)*1.9,.15,.1,{pose:'idle',t,face:lt>k*.45?'grit':'shock'})});look([0,3.4,10.5-u],[0,1.5,0])}
  else if(i===3){me.set(0,0,1,{pose:u<.5?'idle':'cheer',t,face:'happy'});holding(me,broc);look([0,2.8,9-u*1.5],[0,1.7,.5])}
  else if(i===4){me.set(0,0,1.4,{pose:lt<D[4]*.4?'sad':'walk',t:t*1.5,face:lt<D[4]*.4?'sad':'grit'});town.slice(0,4).forEach((a,k)=>a.set([-2.3,2.3,-1.4,1.4][k],0,[-.4,-.4,-2,-2][k],{ry:k%2?-.5:.5,pose:'cheer',t:t+k,face:'smug'}));holding(me,broc);look([0,3,11],[0,1.6,0])}
  else if(i===5){if(u<.5){me.set(s(t*1.4)*2,0,.6,{ry:Math.cos(t*1.4)>0?PI/2:-PI/2,pose:'walk',t:t*1.6,face:'grit'});look([0,3,10.5],[0,1.5,0])}else{town.forEach((a,k)=>a.set(60+(k-2.5)*1.4,0,-.8+(k%2)*1.3,{pose:k%3?'dance':'cheer',t:t+k*.37}));conf.at(60,0,0,t);look([60,4,13],[60,1.8,0])}}
  else if(i===6){flag.visible=true;posts.forEach(p=>p.visible=true);town.slice(0,4).forEach((a,k)=>a.set(-2.2+k*1.1,0,0,{pose:'idle',t:t+k,face:'grit'}));me.set(2.3,0,.6,{pose:'idle',t,face:'smug'});look([0,3.6,13-u*2],[0,2,0])}
  else if(i===7){flag.visible=true;posts.forEach(p=>p.visible=true);const q=clamp((lt-D[7]*.45)*1.6);[0,1,2,3].forEach(k=>{town[k].set(-2.2+k*1.1-q*(5+k),0,0,{ry:q>0?-PI/2:0,pose:q>0?'walk':lt>D[7]*.3?'tired':'idle',t:t*1.8+k,face:lt>D[7]*.3?'shock':'grit'})});me.set(2.3,0,.6,{pose:'idle',t,face:'smug'});look([0,3.6,12],[0,1.8,0])}
  else if(i===8){loos[0].visible=true;loos[0].position.set(3,0,0);town.forEach((a,k)=>a.set(1.6-k*1.15,0,.3-k*.35,{ry:PI/2,pose:'tired',t:t+k,face:k%2?'shock':'sad'}));look([3-u*4,3.6,11],[1-u*2.5,1.4,0])}
  else if(i===9){const x=lerp(-4,2.5,u);me.set(x,0,.8,{ry:PI/2*.7,pose:'walk',t:t*1.7,face:'grit'});flag.visible=true;posts.forEach(p=>p.visible=true);look([x*.5,3.2,11],[x*.6,1.7,0])}
  else if(i===10){gold.visible=true;gold.position.set(1.2,0,0);me.set(-.8,0,.6,{pose:'cheer',t,face:'joy'});conf.at(0,0,0,t);look([.2,3,9.5-u],[.2,1.7,0])}
  else{if(u<.55){town.forEach((a,k)=>{a.set(spots[k][0],0,spots[k][1],{pose:'cheer',t:t+k});const b=broccoli_[k];b.visible=true;b.position.set(spots[k][0]+.7,1.4,spots[k][1]+.45)});look([0,4,13],[0,1.6,0])}else{broccoli_.forEach(b=>b.visible=false);crowd('cheer','joy');rain();look([0,4,14],[0,1.9,0])}}
  if(!(i===11&&u<.55))broccoli_.forEach(b=>b.visible=false);
});
var broccoli_=[0,1,2,3,4,5].map(()=>broccoli(S));
