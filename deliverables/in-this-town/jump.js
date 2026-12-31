import VO from './jump.vo.json';
import {THREE,m,box,cyl,makeWorld,avatar,ground,house,tree,skyline,confetti,poop,finish,tag,mesh,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO),{K,S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
// zones: -60 practice yard, 0 the bridge over lava, 60 town square, 120 party
skyline(S,-60,-10);skyline(S,0,-14);skyline(S,60,-9);skyline(S,120,-9);
ground(S,-60,0,30,18,'#6fae52');ground(S,60,0,30,18);ground(S,120,0,30,18,'#4b3f72');
box(40,.5,22,.05,m('#6b421c',{roughness:.45}),[0,-3.4,0],S);
ground(S,-9.5,0,11,8);ground(S,9,0,8,8);
const planks=[...Array(7)].map((_,i)=>box(1.2,.3,2.4,.05,m(i%2?'#b07a43':'#9a6535'),[0,0,0],S));
const lever=box(.18,1.2,.18,.05,m('#f0342c'),[0,0,0],S);box(.7,.35,.7,.05,m('#3b3f52'),[7.4,.17,-1],S);
for(const x of[-68,-52,52,68,113,127])tree(S,x,-3);
const post=box(.3,4,.3,.05,m('#eeeeee'),[-58,2,-1.6],S);for(let i=1;i<8;i++)box(.6,.08,.34,.02,m('#e2483d'),[-58,i*.5,-1.6],S);
const rain=[...Array(150)].map((_,i)=>{const R=rng(i+9),p=box(.03,.5,.03,.01,m('#bfe0ff'),[0,0,0],S);p.castShadow=false;return[p,R()*14-7,R()*10,R()*8-4]});
const pim=avatar(S,{shirt:'#31b86b',pants:'#2d2d3a',hair:'#c2541b',style:'bow',scale:.95});
const town=['#e2483d','#2f9bff','#b388ff','#ffb703','#ff6fa5','#4ecdc4','#f4f1de'].map((shirt,i)=>avatar(S,{shirt,style:['cap','long','flat','spike','long','cap','flat'][i],pants:i%2?'#3d405b':'#264653',skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i%4],hair:['#2b1a10','#d9a441','#111118','#a0481f'][i%4]}));
const floaters=[...Array(14)].map((_,i)=>{const R=rng(i+31),p=poop(S,.7,i%3===0);p.position.set(R()*16-8,-3.25,R()*12-8);return p});
const pile=poop(S,1),step=poop(S,.8),extra=poop(S,.9),toilets=[0,1,2,3].map(()=>{const g=new THREE.Group();S.add(g);const w=m('#f7f7f2',{roughness:.15});cyl(.55,.38,.8,w,[0,.4,0],g);box(1.1,1.3,.35,.1,w,[0,1.15,-.6],g);return g});
const conf=confetti(S),lights=[...Array(5)].map((_,i)=>{const c=['#ff4d6d','#ffd23f','#3ec1d3','#7ae582','#b388ff'][i];return mesh(new THREE.SphereGeometry(.28,16,12),m(c,{emissive:c,emissiveIntensity:.9}),[0,0,0],S)});
const all=[pim,...town];const nums=new Map();
// a jump every p seconds, height h
const hop=(t,p,h)=>{const u=((t%p)+p)%p/p;return u<.7?{y:4*h*(u/.7)*(1-u/.7),air:true}:{y:0,air:false}};
function jumper(a,x,z,n,t,p=.7,o={}){const j=hop(t,p,n>=40?n/32:.18+n/40);a.set(x,j.y,z,{pose:j.air?'jump':'idle',t,face:o.face||(j.air?'happy':'flat'),ry:o.ry||0});nums.set(a,n)}
snd(.1,'boing',.6);snd(.55,'boing',.35);
for(let j=0;j<3;j++)snd(T[1]+j*.6,'boing',.3);snd(T[2]+.2,'wrong',.4);
for(const i of[3,4,5])for(let k=0;k*.55<D[i]-.2;k++)snd(T[i]+k*.55,i===3&&k*.55<D[3]*.4?'pop':'boing',.33);
for(let k=0;k<5;k++)snd(T[4]+k*D[4]/5+.1,'ding',.3);
for(let k=0;k<4;k++)snd(T[7]+.3+k*D[7]/4,'wrong',.22);
snd(T[8]+.6,'snap',.9);snd(T[8]+.9,'bigthud',.8);snd(T[8]+1.3,'splash',.6);snd(T[9]+.1,'alert',.5);
snd(T[11]+.05,'rise',.6,1.1);snd(T[11]+1.25,'thud',.8);snd(T[11]+D[11]*.72,'click',.9);snd(T[11]+D[11]*.8,'roll',.4,.8);snd(T[12]+1.3,'tada',.6);
for(let k=0;k<4;k++)snd(T[13]+.4+k*.55,'boing',.35);
snd(T[2]+D[2]*.7,'fart',.8,.5);snd(T[3]+D[3]*.6,'fart',.4,.25);snd(T[6]+D[6]*.55,'fart',.7,.6);snd(T[9]+D[9]*.7,'fart',1,.9);snd(T[13]+D[13]*.8,'fart',.6,.4);
const meta={title:'In This Town, You Jump Over Poop 💩 huss huss #Shorts',channel:'Checkpoint Chaos',description:'Everybody is born with fifty. Grace got three. Huss huss huss. An original animated blocky story. What number would you have?',tags:['inthistown','huss','story','obby','gaming','animation','shorts'],thumbAt:.3,thumbText:'*JUMP: 3*'};
const music=[{style:'calm',t0:0,t1:dur,g:.6}];
finish(Wd,VO,meta,music,({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);nums.clear();conf.g.visible=false;lights.forEach(d=>d.visible=false);rain.forEach(r=>r[0].visible=false);post.visible=true;
  const bridge=(fallT,rise)=>{planks.forEach((p,k)=>{let y=-.15,rz=0;if(fallT>=0){const q=Math.max(0,fallT-k*.07);y-=6*q*q;rz=q*(k%2?2:-2)}if(rise>=0){const q=ease.out(clamp(rise*1.6-k*.09));y=lerp(-4,-.15,q);rz=0}p.position.set(-3.4+k*1.27,y,0);p.rotation.z=rz});const on=rise>0?.9:-.5;lever.position.set(7.4-s(on)*.5,.75,-1);lever.rotation.z=on};
  bridge(-1,-1);
  const crowd=(cx,n,p=.8)=>{[[-2.1,-.9],[-.9,-1.9],[1,-1.8],[2.2,-.8]].forEach(([x,z],k)=>jumper(town[k],cx+x,z,n,t+k*.19,p))};
  const party=(cx,mode)=>{town.forEach((a,k)=>a.set(cx+(k-3)*1.35,0,-.8+(k%2)*1.3,{pose:k%3?'dance':'cheer',t:t+k*.37}));conf.at(cx,0,0,t);lights.forEach((d,k)=>{d.visible=true;d.position.set(cx+s(t*1.4+k*1.3)*4,4.6+s(t*2+k)*.4,-1)})};
  const yard=(n,p,h,face)=>{const j=hop(t,p,h);pim.set(-60,j.y,.8,{pose:j.air?'jump':'tired',t,face:face||'grit'});nums.set(pim,n)};
  if(i===0){crowd(60,50,.85);jumper(pim,60,1.4,3,t,.5,{face:'sad'});look([60,3.4,13-u*1.5],[60,2.3,0])}
  else if(i===1){crowd(60,50,.75);jumper(town[4],60,.2,50,t,.75);look([60+u*.8,3,11.5],[60+u*.3,2.4,0])}
  else if(i===2){jumper(pim,60,1.6,3,t,.55,{face:'sad'});town[0].set(58.4,0,-.4,{ry:.5,face:'smug',t});town[1].set(61.6,0,-.4,{ry:-.5,face:'smug',t});nums.set(town[0],50);nums.set(town[1],50);look([60,2.6,9.5-u*1.5],[60,2,1])}
  else if(i===3){if(u<.42){party(120);look([120,4.2,13],[120,1.8,0])}else{yard(3+Math.floor((u-.42)*4),.55,.5);look([-60,2.8,9.5],[-59.6,2.1,0])}}
  else if(i===4){const rn=lt>D[4]*.45;const n=rn?Math.round(8+clamp((u-.45)/.55)*9):Math.round(5+u*7);yard(n,.55,.25+n/22);if(rn)rain.forEach(([p,x,y,z])=>{p.visible=true;p.position.set(-60+x,((y-t*11)%10+10)%10,z)});look([-61+u,2.8,10.5],[-59.6,2.3,0])}
  else if(i===5){const n=Math.round(17+clamp(u*2)*5+clamp(u-.5)*22);yard(n,.6,.3+n/24);[0,1,2].forEach(k=>{town[k].set(-63.2+k*.1-(k%2),0,-1.2+k*.5,{ry:.8,pose:k===1?'press':'cheer',t:t+k,face:'smug'});nums.set(town[k],50)});look([-60.5,3.2,11.5],[-60.6,2.4,0])}
  else if(i===6){party(60);town.forEach(a=>nums.set(a,50));look([60,4.5,14-u],[60,2,0])}
  else if(i===7){const n=u<.45?50:u<.65?40:u<.82?20:6;[0,1,2,3].forEach(k=>{town[k].set(57.3+k*1.8,0,-.3-(k%2)*.8,{pose:n<30?'sad':'idle',t:t+k,face:n<30?'shock':'flat'});nums.set(town[k],n)});look([60,3.2,12.5-u*2],[60,2.4,0])}
  else if(i===8||i===9){const f=i===8?lt-.6:9;bridge(f<0?-1:f,-1);const sh=i===8&&f>0?Math.max(0,.25-f*.2):0;town.forEach((a,k)=>{a.set(-9.6+(k%4)*1.35,0,-1.2+(k%2)*1.6,{ry:PI/2*.55,pose:i===9&&k%2?'fall':'idle',t:t+k,face:i===8&&f<0?'happy':'shock'});nums.set(a,6)});post.visible=true;
    if(i===8)look([-1+s(t*60)*sh,5+s(t*47)*sh,17],[-1,0,0]);else look([-3.5,3.8,12.5-u],[-7,1.8,0])}
  else if(i===10){bridge(9,-1);const n=99;pim.set(-4.6,0,.6,{ry:u<.5?PI/2:.25,pose:'idle',t,face:u<.5?'flat':'smug'});nums.set(pim,n);[0,1,2].forEach(k=>{town[k].set(-7.2-k*1.1,0,-1.2+k*.5,{ry:.9,face:'shock',t});nums.set(town[k],6)});look([-3.6,2.8,9.5-u*1.5],[-4.8,2.1,0])}
  else if(i===11){const q=clamp(lt/1.25),pull=D[11]*.72;bridge(9,lt>pull?(lt-pull)/(D[11]-pull):-1);if(q<1)pim.set(lerp(-4.6,6.2,q),4*4.2*q*(1-q),.4,{ry:PI/2,pose:'jump',t,face:'grit'});else pim.set(6.6,0,-.2,{ry:PI*.35,pose:lt>pull?'press':'idle',t,face:'happy'});if(q<1)nums.set(pim,99);town.slice(0,4).forEach((a,k)=>{a.set(-5.2-k*1.1,0,-1.4+(k%2),{ry:PI/2,face:'shock',t});nums.set(a,6)});const x=pim.g.position.x;look([x*.7,4+pim.g.position.y*.4,14],[x*.85,1.2+pim.g.position.y*.6,0])}
  else if(i===12){if(u<.5){bridge(9,2);town.forEach((a,k)=>{const x=-1.5+u*14-k*1.1;a.set(x,0,(k%2)*.8-.4,{ry:PI/2,pose:'walk',t:t+k*.3})});pim.set(7.6,0,.8,{ry:-.6,pose:'wave',t,face:'happy'});look([2,5,15],[1.5,.5,0])}else{party(120);nums.set(pim,99);pim.set(120,0,2.2,{pose:'idle',t,face:'flat'});look([120,3.8,12.5],[120,1.9,0])}}
  else if(i===13){const n=99+Math.floor(u*4);yard(n,.55,1.9);conf.g.visible=false;look([-60,3.4,11],[-59.8,2.9,0])}
  else{crowd(60,50,.85);jumper(pim,60,1.4,u<.5?103:3,t,.5,{face:u<.5?'smug':'sad'});look([60,3.4,13],[60,2.3,0])}
  pile.visible=step.visible=extra.visible=false;toilets.forEach(q=>q.visible=false);
  if(i===2){step.visible=true;step.position.set(60,0,2.1);step.scale.setScalar(.7)}
  if((i===3&&u>=.42)||i===4||i===5||i===13){pile.visible=true;pile.position.set(-60,0,.9);pile.scale.setScalar(i===3?.6:i===4?.8:i===5?1.2:1.5)}
  if(i===6){conf.g.visible=false;lights.forEach(d=>d.visible=false);town.forEach(a=>a.g.visible=false);nums.clear();[[-1.9,.6],[0,-.4],[1.9,.6]].forEach(([x,z],k)=>{const q=toilets[k];q.visible=true;q.position.set(60+x,0,z);town[k].set(60+x,.15,z+.1,{pose:'idle',t:t+k,face:k%2?'smug':'happy'});nums.set(town[k],50)});look([60,4.2,12.5-u],[60,1.6,0])}
  if(i===9&&u>.6){extra.visible=true;extra.position.set(-5.6,0,.9);extra.scale.setScalar(.9*ease.back(clamp((u-.6)/.15)))}
},(c,t,text)=>{for(const[a,n]of nums)tag(K,c,text,a,String(n),n>=99?'#ffd23f':n<10?'#ff6b5e':'#ffffff',a===pim?104:74)});
