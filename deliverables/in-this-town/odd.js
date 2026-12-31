import VO from './odd.vo.json';
import {THREE,m,box,makeWorld,avatar,ground,house,tree,skyline,confetti,poop,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.22}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
// zones: 0 main street, 60 party, -60 practice street at night
skyline(S,0,-9);skyline(S,60,-9);skyline(S,-60,-9);ground(S,0,0,40,18);ground(S,60,0,30,18,'#4b3f72');ground(S,-60,0,30,18,'#3f6b52');
for(const x of[-9,9,52,68,-68,-52])tree(S,x,-3);
const nora=avatar(S,{shirt:'#9b5de5',pants:'#2d2d3a',hair:'#1b1b26',style:'bow'});
const town=['#e2483d','#2f9bff','#7ae582','#ffb703','#ff6fa5','#4ecdc4'].map((shirt,i)=>avatar(S,{shirt,style:['cap','long','flat','spike','long','cap'][i],pants:i%2?'#3d405b':'#264653',skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i%4],hair:['#2b1a10','#d9a441','#111118','#a0481f'][i%4]}));
const mayor=avatar(S,{shirt:'#20242e',pants:'#20242e',style:'tophat',hair:'#c9c9c9'});
const splats=[...Array(9)].map((_,i)=>{const p=poop(S,.55,i%2===0);p.position.set(-6+i*1.5,0,(i%3-1)*1.2);return p});
const giant=new THREE.Group();S.add(giant);const gp=poop(giant,3.2);gp.position.y=-1.7;
const hats=town.map(()=>poop(S,.5,false)),mhat=poop(S,1.1,true),conf=confetti(S);
const lanes=[[-1.9,.2],[0,-1.2],[1.9,-.2],[-1,-2.6],[1.1,-2.4],[2.9,-1.8]];
// facing +x but moving -x
function back(a,k,t,face='happy'){const[x0,z]=lanes[k];const x=((x0-t*1.3+40)%8)-4;a.set(x,0,z,{ry:.75,pose:'walk',t:t+k*.4,face})}
snd(T[1]+.6,'thud',.5);snd(T[2]+.05,'splash',.8);snd(T[2]+.1,'fart',.8,.5);snd(T[2]+.9,'splash',.5);snd(T[2]+1.3,'fart',.5,.3);
snd(T[4]+.4,'boing',.3);snd(T[6]+.4,'roll',.8,D[6]);snd(T[6]+.8,'bigthud',.7);snd(T[7]+.2,'alert',.6);snd(T[8]+.2,'alert',.5);snd(T[9]+D[9]*.6,'pop',.6);
snd(T[10]+.3,'whoosh',.6,.8);snd(T[10]+D[10]*.75,'splash',.9);snd(T[10]+D[10]*.77,'fart',1,.9);snd(dur-1.4,'boing',.4);
const meta={speed:1.06,title:'In This Town, Everybody Walks Backwards 💩 huss huss #Shorts',channel:'Odd Scene Studio',description:'Everybody walks backwards, so nobody sees the poop. Except Nora. An original animated blocky story. Could you walk backwards all day?',tags:['inthistown','huss','story','funny','animation','shorts'],thumbAt:.6,thumbText:'*SPLAT*'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [nora,mayor,...town].forEach(a=>a.g.visible=false);splats.forEach(p=>p.visible=false);giant.visible=false;hats.forEach(h=>h.visible=false);mhat.visible=false;conf.g.visible=false;
  const roll=(x)=>{giant.visible=true;giant.position.set(x,1.7+Math.abs(s(t*7))*.35,-.6);giant.rotation.z=s(t*7)*.14};
  const crowd=(face,pose='idle',ry=.9)=>town.forEach((a,k)=>a.set(lanes[k][0]-1.2,0,lanes[k][1],{ry,pose,t:t+k*.3,face}));
  if(i===0){town.forEach((a,k)=>back(a,k,t));splats.slice(2,6).forEach(p=>p.visible=true);look([u,4.6,15-u],[0,1,-.5])}
  else if(i===1){town.forEach((a,k)=>{if(k!==2)back(a,k,t)});const q=clamp(lt/.6);town[2].set(1.9-q*1.3,0,.6,{ry:.75,pose:q<1?'walk':'fall',t,face:q<1?'happy':'shock',rz:q>=1?.35:0});splats[4].visible=true;splats[4].position.set(.2,0,.6);look([.5,3,9.5],[.5,1.4,0])}
  else if(i===2){[0,1,2].forEach(k=>{const x=(k-1)*1.8,down=clamp((lt-k*.35)*4);town[k].set(x,0,.2,{ry:.4,rx:-down*.25,pose:down<1?'fall':'sad',t,face:down<.5?'shock':'sad'});hats[k].visible=down>=1;hats[k].position.set(x,2.55,.1);splats[k].visible=true;splats[k].position.set(x+.5,0,1.1)});look([0,3,10.5-u],[0,1.5,0])}
  else if(i===3){const x=lerp(-2.6,.3,u);nora.set(x,0,1,{ry:.7,pose:'walk',t,face:'happy'});[0,2,4].forEach((k,n)=>back(town[k],k,t));splats.slice(1,4).forEach(p=>p.visible=true);look([x*.5,2.9,9],[x*.7,1.5,.5])}
  else if(i===4){nora.set(0,0,1,{pose:lt<D[4]*.45?'sad':'walk',t:t*1.5,face:lt<D[4]*.45?'sad':'grit'});town.slice(0,4).forEach((a,k)=>a.set([-2.4,2.4,-1.5,1.5][k],0,[-.3,-.3,-1.8,-1.8][k],{ry:k%2?-.5:.5,pose:lt<D[4]*.5?'cheer':'idle',t:t+k,face:'smug'}));look([0,3,11-u*1.5],[0,1.6,0])}
  else if(i===5){if(u<.55){const x=-60+s(t*1.2)*1.6;nora.set(x,0,.5,{ry:Math.cos(t*1.2)>0?1.1:-1.1,pose:'walk',t:t*1.4,face:'grit'});look([-60,3,10],[-60,1.5,0])}else{town.forEach((a,k)=>a.set(60+(k-2.5)*1.4,0,-.8+(k%2)*1.3,{pose:k%3?'dance':'cheer',t:t+k*.37}));conf.at(60,0,0,t);look([60,4,13],[60,1.8,0])}}
  else if(i===6){town.forEach((a,k)=>back(a,k,t*.6));roll(9-u*4);look([2.5,4.5,16],[2.5,1.8,-.5])}
  else if(i===7){crowd('happy','walk',-1.2);roll(4.4-u*1.4);const sh=s(t*55)*.06;look([1.2+sh,4,15],[1.2,1.7,-.5])}
  else if(i===8){roll(3.4-u*.6);nora.set(-.6,0,1.4,{ry:u<.4?1.2:-.2,pose:u<.4?'idle':'teach',t,face:u<.4?'shock':'grit'});town.slice(0,3).forEach((a,k)=>a.set(-2.6+k*.3,0,-.8-k,{ry:-1.2,t,face:'flat'}));look([.2,3,10.5],[.3,1.7,0])}
  else if(i===9){roll(3.6-u*.4);nora.set(-2.2,0,1.2,{ry:.7,pose:'teach',t,face:'grit'});town.slice(0,4).forEach((a,k)=>{const turned=u>.35+k*.1;a.set(-.6+k*1.1,0,-.2-(k%2),{ry:turned?PI*.5:-1.2,pose:turned?'walk':'idle',t:t+k,face:turned?'shock':'flat'})});look([0,3.6,12],[0,1.5,0])}
  else if(i===10){const x=lerp(7,.2,ease.in(clamp(lt/(D[10]*.75))));town.forEach((a,k)=>a.set(-4.2+(k%3)*.9,0,1.4-k*.6,{ry:.8,pose:lt>D[10]*.75?'cheer':'walk',t:t+k,face:'happy'}));nora.set(-2,0,2.2,{ry:.5,pose:'cheer',t});if(lt<D[10]*.75){roll(x);mayor.set(.2,0,-.6,{ry:-1.2,face:'smug',t})}else{mhat.visible=true;mhat.position.set(.2,0,-.6);mhat.scale.setScalar(2.2*ease.back(clamp((lt-D[10]*.75)/.25)));mayor.set(.2,2,-.6,{pose:'sad',face:'sad',t})}look([-.6,4.2,14],[-.6,1.7,-.3])}
  else{town.slice(0,4).forEach((a,k)=>a.set(((k*2.2-t*-1.4)%9)-4.5,0,-1.4+(k%2)*.9,{ry:PI/2,pose:'walk',t:t+k,face:'happy'}));const x=lerp(-2.5,2,u);nora.set(x,0,1.3,{ry:0,pose:'walk',t,face:'smug'});look([0,3.6,12],[0,1.4,0])}
});
