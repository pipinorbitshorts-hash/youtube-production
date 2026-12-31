import VO from './skip.vo.json';
import {THREE,m,box,cyl,makeWorld,avatar,ground,house,tree,skyline,pedestalButton,confetti,poop,finish,tag,mesh,tex,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
// zone A x=0: the obby over lava. zone B x=60: town square. zone C x=120: party
const lava=box(34,.5,22,.05,m('#6b421c',{roughness:.45}),[0,-2.6,0],S);
const bubbles=[...Array(26)].map((_,i)=>{const R=rng(i+5);return[poop(S,.7,i%3===0),R()*24-12,R()*14-9,R()*6]});
// obby: start deck, floating blocks, goal deck
ground(S,-8.5,0,5,6);ground(S,8.5,0,5,6);
const blocks=[[-4.4,0,0],[-1.5,.35,0],[1.5,.7,0],[4.4,.35,0]];const BC=['#3ec1d3','#ffd23f','#b388ff','#7ae582'];
blocks.forEach(([x,y],i)=>{box(1.5,.5,1.9,.08,m(BC[i]),[x,y-.25,0],S)});
box(.2,3,.2,.05,m('#eeeeee'),[10,1.5,-1],S);box(1.5,.9,.08,.02,m('#2ecc71'),[9.2,2.6,-1],S);
skyline(S,0,-13);skyline(S,60,-9);skyline(S,120,-9);
ground(S,60,0,30,18);ground(S,120,0,30,18,'#4b3f72');
for(const x of[52,68,113,127])tree(S,x,-3);
const btn=pedestalButton(S,-8,0,1.2),btnM=pedestalButton(S,60,0,1.5);
const milo=avatar(S,{shirt:'#2f9bff',pants:'#2d2d3a',hair:'#5a3416',style:'bow'});
const look_=[['#e2483d','cap'],['#7ae582','long'],['#b388ff','flat'],['#ffb703','spike'],['#ff6fa5','long'],['#4ecdc4','cap'],['#f4f1de','flat']];
const town=look_.map(([shirt,style],i)=>avatar(S,{shirt,style,pants:i%2?'#3d405b':'#264653',skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i%4],hair:['#2b1a10','#d9a441','#111118','#a0481f'][i%4]}));
const mayor=avatar(S,{shirt:'#20242e',pants:'#20242e',style:'tophat',hair:'#c9c9c9'}),rich=avatar(S,{shirt:'#ffcc00',pants:'#ffffff',style:'cap',hair:'#111118'});
const hat=poop(S,.55,false),little=poop(S,.6),big=poop(S,1.5),conf=confetti(S),disco=[...Array(5)].map((_,i)=>mesh(new THREE.SphereGeometry(.28,16,12),m(['#ff4d6d','#ffd23f','#3ec1d3','#7ae582','#b388ff'][i],{emissive:['#ff4d6d','#ffd23f','#3ec1d3','#7ae582','#b388ff'][i],emissiveIntensity:.9}),[0,0,0],S));
const crack=box(.12,.3,.6,.02,m('#111111'),[60,1.1,1.7],S);
const all=[milo,mayor,rich,...town];
const path=[[-6.8,0],...blocks.map(b=>[b[0],b[1]]),[7,0]];
// hop along the path; k goes 0..n hops
function run(a,k,t,z=0,face='grit'){const n=path.length-1,i=Math.min(n-1,Math.floor(k)),u=clamp(k-i),[x0,y0]=path[i],[x1,y1]=path[i+1];a.set(lerp(x0,x1,u),lerp(y0,y1,u)+4*1.3*u*(1-u),z,{ry:PI/2,pose:u>.02&&u<.98?'jump':'idle',t,face})}
function fall(a,fromHop,u,t){const[x0,y0]=path[fromHop];a.set(x0+1.35*Math.min(1,u*1.6),y0+2.4*u-7*u*u,0,{ry:PI/2*.4,pose:'fall',t,face:'shock',rz:-u*.8})}
function lavaAt(y){lava.position.y=y;for(const[b,x,z,p]of bubbles){b.position.set(x,y+.2,z);b.scale.setScalar(.45+.3*Math.abs(s(window.__shot.t*3+p)))}}
// sounds
snd(.15,'click',.8);snd(.3,'sparkle',.5);snd(.55,'fall',.5,.8);snd(1.35,'splash',.6);
snd(T[1]+.2,'click',.8);snd(T[1]+.4,'sparkle',.45);snd(T[1]+1,'sparkle',.4);
snd(T[2]+.3,'wrong',.45);
for(const k of[.25,.85])snd(T[3]+k*D[3]*.6,'boing',.45);snd(T[3]+D[3]*.62,'fall',.45,.7);snd(T[3]+D[3]*.95,'splash',.5);
for(let j=0;j<3;j++){snd(T[4]+D[4]*.45+j*.75,'boing',.3);snd(T[4]+D[4]*.45+.45+j*.75,'splash',.35)}
for(let j=0;j<8;j++){snd(T[5]+j*D[5]/8,'splash',.3);snd(T[5]+j*D[5]/8+.05,'tick',.6)}
for(let j=0;j<5;j++)snd(T[6]+.25+j*.34,'boing',.4);snd(T[6]+2.0,'tada',.55);
for(let j=0;j<6;j++)snd(T[7]+j*D[7]/6,'boing',.35);
snd(T[8]+.5,'bigthud',.8);snd(T[8]+.55,'snap',.8);snd(T[8]+2.2,'rise',.5,1.2);snd(T[8]+2.3,'alert',.6);
snd(T[9]+.7,'click',.8);snd(T[9]+1.1,'wrong',.5);snd(T[10]+.6,'click',.8);snd(T[10]+.95,'click',.8);snd(T[10]+1.4,'wrong',.5);
snd(T[12]+.1,'ding',.6);for(let j=0;j<5;j++)snd(T[13]+.15+j*.3,'boing',.35);snd(T[13]+D[13]-.6,'tada',.5);
snd(T[14]+1.2,'pop',.6);snd(dur-.45,'click',.8);
snd(1.4,'fart',.7,.5);snd(T[3]+D[3]*.95,'fart',.7,.6);snd(T[5]+D[5]*.6,'fart',.5,.35);snd(T[6]+D[6]*.4,'fart',.5,.3);snd(T[9]+D[9]*.75,'fart',.9,.45);snd(T[10]+D[10]*.75,'fart',1,1.1);
const meta={title:'In This Town, Nobody Jumps the Poop River 💩 huss huss #Shorts',channel:'Checkpoint Chaos',description:'In this town everybody buys the skip button. Stella had zero coins. An original animated blocky story. Huss huss huss. Poop river included. Would you skip or learn the jump?',tags:['inthistown','huss','story','obby','gaming','animation','shorts'],thumbAt:1.1,thumbText:'*NOBODY*\nPLAYS'};
const music=[{style:'calm',t0:0,t1:dur,g:.6}];
finish(Wd,VO,meta,music,({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);conf.g.visible=false;disco.forEach(d=>d.visible=false);crack.visible=false;btn.press(0);btnM.press(0);lavaAt(-2.6);hat.visible=little.visible=big.visible=false;
  const party=(from=0)=>{town.forEach((a,k)=>a.set(120+(k-3)*1.7,0,-.8+(k%2)*1.3,{ry:s(k)*.3,pose:k%3?'dance':'cheer',t:t+k*.37,face:'happy'}));conf.at(120,0,0,t);disco.forEach((d,k)=>{d.visible=true;d.position.set(120+s(t*1.4+k*1.3)*4,4.6+s(t*2+k)*.4,-1)})};
  if(i===0){ // everyone skips across; one kid falls
    town.forEach((a,k)=>{const q=(t-(k*.27-.35))/1.05;if(q>0&&q<1)a.set(-6+q*12,1.9+(k%3)*.75+s(q*PI)*.8,-1.2-(k%2)*.6,{ry:.35,pose:'cheer',t:t+k,face:'smug',rz:-.25})});
    if(t<.45)run(milo,1+t*1.3,t);else fall(milo,1,clamp((t-.45)/1.1),t);
    look([-1.6,4.4,13.6-u*1.4],[-1.6,1,0],46)}
  else if(i===1){const k=Math.floor(lt/.42);town.slice(0,5).forEach((a,n)=>{if(n>k)a.set(-9.6-(n-k-1)*.5,0,-.6-(n-k-1)*.8,{ry:.6,pose:'idle',t:t+n});else if(n===k)a.set(-8,0,.25,{ry:0,pose:'press',t,face:'smug'});else if(lt-n*.42<.9)a.set(8-n*.3,0,1-n*.5,{pose:'cheer',t,face:'smug'})});btn.press(Math.abs(s(lt*15)));look([-7.2,3.4,9.6],[-8,1.6,1])}
  else if(i===2){milo.set(-8,0,2.4,{ry:.12,pose:'sad',t,face:'sad'});look([-8+.2,2.6,8.2-u*1.6],[-8,1.75,2])}
  else if(i===3){const c=.62;if(u<c){run(milo,u/c*1.9,t)}else fall(milo,2,(u-c)/(1-c),t);const x=milo.g.position.x;look([x*.7-1,3.8,11.5],[x*.8,1.2,0])}
  else if(i===4){if(u>=.45){const j=(lt%.75)/.75;if(j<.55)run(milo,j/.55*1,t);else fall(milo,1,(j-.55)/.45*.8,t);look([-5,3.6,10],[-4.6,.6,0])}else{party();look([120,4.2,13.5],[120,1.8,0])}}
  else if(i===5){const j=(lt%(D[5]/8))/(D[5]/8);if(j<.4)run(milo,1+j*2,t);else fall(milo,1,(j-.4)*1.1,t);look([-3,3.2+u,9.5+u*3],[-3,.4,0])}
  else if(i===6){const k=clamp(lt/2.0)*5;if(lt<2.0)run(milo,k,t,0,'grit');else milo.set(7,0,0,{ry:0,pose:'cheer',t,face:'happy'});if(lt>2){conf.at(7,0,0,t)}const x=milo.g.position.x;look([x*.85,4.2,12.5-u*2],[x*.92,2,0])}
  else if(i===7){const k=(lt*4.2)%5;run(milo,k,t,0,'happy');const x=milo.g.position.x;look([x+5,3.8,10.5],[x,1.9,0])}
  else if(i===8){const broke=lt>.55;if(!broke){btnM.press(1);rich.set(60,0,.45,{ry:0,pose:'press',t,face:'smug'});look([60,3,9.5],[60,1.4,1])}else if(lt<2.1){crack.visible=true;const sh=Math.max(0,1-(lt-.55)*1.6)*.25;rich.set(58.4,0,1.2,{ry:.3,face:'shock'});mayor.set(61.8,0,1.6,{ry:-.3,face:'shock'});look([60+s(t*60)*sh,3.2+s(t*47)*sh,8.5],[60,1.5,1])}
    else{const r=clamp((lt-2.1)/(D[8]-2));lavaAt(-2.6+2.1*ease.out(r));town.forEach((a,k)=>a.set(-10.3+(k%4)*1.05,0,-1.5+(k%3)*1.4,{ry:PI/2*.7,pose:'fall',t:t+k*.4,face:'shock'}));look([-4,5.5,16-r],[-3,.2,0])}}
  else if(i===9){lavaAt(-.55);const hit=lt>.7;mayor.set(60,0,.45,{ry:0,pose:'press',t,face:hit?'shock':'flat'});crack.visible=true;btnM.press(hit&&lt<1?1:0);town.slice(0,4).forEach((a,k)=>a.set(57+k*2,0,-1.7,{face:'shock',t:t+k}));look([62.4,3.2,9-u*.7],[60,1.4,.8])}
  else if(i===10){rich.set(60,0,.45,{ry:0,pose:'press',t:t*2,face:lt>1.3?'sad':'grit'});crack.visible=true;btnM.press((lt>.55&&lt<.75)||(lt>.9&&lt<1.1)?1:0);town.slice(0,4).forEach((a,k)=>a.set(57+k*2,0,-1.7,{face:'shock',t:t+k}));look([57.4,3,8.6-u*.6],[60,1.4,.8])}
  else if(i===11){lavaAt(-.55+u*.2);town.forEach((a,k)=>a.set(-10.3+(k%4)*1.05,0,-1.5+(k%3)*1.4,{ry:.3,pose:'sad',t,face:'sad'}));mayor.set(-7,0,2,{pose:'sad',face:'sad',t});look([-8.6,4,10.5-u],[-8.6,1,0])}
  else if(i===12){lavaAt(-.45);town.slice(0,6).forEach((a,k)=>{const x=-10.4+(k%3)*1.0,z=-2+(k%2)*.9;a.set(x,0,z,{ry:.9,pose:'idle',t:t+k,face:'shock'})});milo.set(-6.8,0,.6,{ry:.25,face:'smug',t});look([-5.6,2.4,6.4-u*.8],[-6.8,1.9,.6])}
  else if(i===13){lavaAt(-.45);if(u<.45){run(milo,u/.45*5,t,0,'happy');town.forEach((a,k)=>a.set(-10.3+(k%4)*1.05,0,-1.5+(k%3)*1.4,{ry:PI/2,pose:'cheer',t:t+k*.4}));const x=milo.g.position.x;look([x*.5,4.4,13],[x*.7,.8,0])}
    else{const v=(u-.45)/.55;milo.set(6.5,0,1.7,{ry:-.45,pose:'teach',t,face:'happy'});town.forEach((a,k)=>{const q=v*7+1.6-k*.8;if(q<0)run(a,0,t,0,'flat');else if(q<5)run(a,q,t,0,'grit');else a.set(6.6+(k%4)*1.1,0,-1.8+(k%3)*1.1,{pose:'cheer',t:t+k,face:'happy'})});look([11.5-v,6.5,13],[3.6-v*1.4,.6,0])}}
  else{const v=lt;rich.set(58.6,0,2,{ry:.5,pose:v>1.2?'press':'idle',t,face:'smug'});if(v>1.2){btnM.press(Math.abs(s(v*12)))}town.slice(0,5).forEach((a,k)=>a.set(61.6+k*1.1,0,1-k*.7,{ry:-.6,pose:v>1.6?'cheer':'idle',t:t+k,face:'happy'}));look([60,3.4,10.5-u*2],[60,1.3,1.4])}
  const onHead=()=>{if(milo.g.visible){hat.visible=true;hat.position.set(milo.g.position.x,milo.g.position.y+2.62,milo.g.position.z)}};
  if(i===2||i===12||(i===13&&u>.45))onHead();
  if(i===9&&u>.65){little.visible=true;little.position.set(61.3,0,.9);little.scale.setScalar(.6*ease.back(clamp((u-.65)/.15)))}
  if(i===10&&u>.65){big.visible=true;big.position.set(61.7,0,.9);big.scale.setScalar(1.5*ease.back(clamp((u-.65)/.15)))}
});
