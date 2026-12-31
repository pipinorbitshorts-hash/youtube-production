import VO from './orbit.vo.json';
import {THREE,m,box,cyl,mesh,tex,makeWorld,avatar,poop,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.34}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,c_=Math.cos,PI=Math.PI;
S.background=tex(1024,1024,(c,w,h)=>{c.fillStyle='#0d1036';c.fillRect(0,0,w,h);const R=rng(3);for(let i=0;i<500;i++){c.fillStyle=R()<.15?'#ffd23f':'#cfe0ff';c.beginPath();c.arc(R()*w,R()*h,R()*2.2+.5,0,7);c.fill()}});
box(30,.6,14,.1,m('#7c89b0'),[0,-.3,0],S);for(let i=-7;i<8;i++)box(.08,.05,14,.01,m('#56648f'),[i*2,.02,0],S);
// station town
[[-7,'#e9edfb'],[-3.5,'#19b5a5'],[0,'#e9edfb'],[3.5,'#ef8fb0'],[7,'#f2b441']].forEach(([x,col],i)=>{box(2.8,2.6+(i%2)*1.2,2,.5,m(col),[x,1.3+(i%2)*.6,-5.5],S);for(const k of[-.6,.6])mesh(new THREE.CircleGeometry(.34,24),m('#9fe8ff',{emissive:'#3fb8e8',emissiveIntensity:.6}),[x+k,1.9,-4.48],S)});
const planet=mesh(new THREE.SphereGeometry(5,48,32),m('#3f9bee'),[7,11,-24],S);planet.castShadow=false;
box(.9,1.1,.5,.08,m('#3b3f52'),[-4.6,.55,-.6],S);const sw=box(.16,.7,.16,.05,m('#f0342c'),[-4.6,1.3,-.3],S);
const june=avatar(S,{shirt:'#ffb703',pants:'#2d2d3a',hair:'#3a2618',style:'bow'});
const town=['#e2483d','#2f9bff','#7ae582','#b388ff','#ff6fa5','#4ecdc4'].map((shirt,i)=>avatar(S,{shirt,style:['cap','long','flat','spike','long','cap'][i],pants:i%2?'#3d405b':'#264653',skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i%4],hair:['#2b1a10','#d9a441','#111118','#a0481f'][i%4]}));
const P=[...Array(14)].map((_,i)=>{const R=rng(i+77),p=poop(S,.45+R()*.3,i%2===0);return[p,R()*7-3.5,1.2+R()*5,R()*4-2.6,R()*6]});
const brolly=new THREE.Group();S.add(brolly);cyl(.04,.04,1.3,m('#dddddd'),[0,.65,0],brolly);mesh(new THREE.ConeGeometry(1.1,.5,24),m('#f0342c'),[0,1.45,0],brolly);
const spots=[[-2,.2],[0,-1.4],[2,0],[-1.1,-2.8],[1.2,-2.6],[2.9,-2]];
function float(a,k,t,o={}){const[x,z]=spots[k];a.set(x+s(t*.7+k)*.3,1.1+s(t*1.3+k*2)*.6+(k%3)*.5,z,{pose:'fall',t:t*.25+k,rz:s(t*.8+k)*.6,rx:s(t*.6+k*3)*.25,face:'happy',...o})}
const floaters=(t,dodge=0)=>P.forEach(([p,x,y,z,ph])=>{p.visible=true;p.position.set(x+s(t*.5+ph)*.7+dodge*s(t*3+ph),y+s(t*.9+ph)*.5,z);p.rotation.set(s(t*.7+ph)*.7,t*.8+ph,c_(t*.6+ph)*.7)});
for(const k of[.2,1])snd(k,'boing',.25);snd(T[1]+.4,'fart',.8,.5);snd(T[2]+.3,'whoosh',.4);snd(T[2]+1,'whoosh',.4);snd(T[4]+.3,'boing',.3);
snd(T[5]+D[5]*.6,'thud',.8);snd(T[6]+.9,'click',.9);snd(T[6]+1.1,'fall',.5,.6);snd(T[7]+.1,'bigthud',.8);for(let k=0;k<4;k++){snd(T[7]+D[7]*.55+k*.18,'splash',.5);}snd(T[7]+D[7]*.6,'fart',1,.9);
snd(T[9]+.2,'pop',.7);snd(T[10]+D[10]*.8,'tada',.45);snd(T[11]+D[11]*.55,'click',.9);snd(T[11]+D[11]*.6,'rise',.5,.8);
const meta={speed:1.06,title:'In This Town, Everybody Floats. So Does The Poop 💩 huss huss #Shorts',channel:'Orbit Repair Live',description:'A space town where everything floats, even that. Then the gravity came back on. An original animated blocky story. Would you dodge or practice standing?',tags:['inthistown','huss','space','story','funny','animation','shorts'],thumbAt:1,thumbText:'*UH OH*'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [june,...town].forEach(a=>a.g.visible=false);P.forEach(p=>p[0].visible=false);brolly.visible=false;sw.rotation.z=.6;
  const all=(f)=>town.forEach((a,k)=>float(a,k,t,{face:f||'happy'}));
  const down=(pose,face)=>town.forEach((a,k)=>a.set(spots[k][0],.45,spots[k][1],{rx:-1.35,ry:(k-2.5)*.5,pose,t:t*.3+k,face}));
  const pile=(fall)=>P.forEach(([p,x,y,z],k)=>{p.visible=true;const q=clamp(fall-k*.02);p.position.set(x,lerp(y,0,q*q),z+.4);p.rotation.set(0,k,0)});
  if(i===0){all();floaters(t);look([0,4,15-u*1.5],[0,2.4,0])}
  else if(i===1){floaters(t);P[0][0].position.set(lerp(3,.5,ease.out(u)),2.7,1.6);P[0][0].scale.setScalar(1.1);float(town[0],0,t,{face:'shock'});look([0,3,9.5-u],[-.4,2.6,0])}
  else if(i===2){all('smug');floaters(t,.8);look([-.5+u,3.8,13],[0,2.4,0])}
  else if(i===3){const b=Math.abs(s(t*7))*.06;june.set(0,b,1.2,{pose:'tired',t,face:'grit'});float(town[0],0,t);float(town[2],2,t);floaters(t);look([0,2.8,9.5-u],[0,1.8,0])}
  else if(i===4){june.set(0,.0,1.2,{pose:lt<D[4]*.35?'sad':'tired',t:t*1.4,face:lt<D[4]*.35?'sad':'grit'});town.slice(0,4).forEach((a,k)=>a.set([-2,2,-1.2,1.3][k],2.6+(k>1?1:0)+s(t*2+k)*.2,-.8-(k>1?1:0),{pose:'cheer',t:t+k,face:'smug',rz:(k%2?-.5:.5)}));look([0,3.4,11],[0,2.2,0])}
  else if(i===5){const f=clamp((u-.6)*6);june.set(0,0,1,{ry:.2,rx:f*1.45,pose:f>0?'fall':'tired',t,face:f>0?'shock':'grit'});floaters(t);look([1.5,2.8,10],[0,1.4,.5])}
  else if(i===6){if(lt<1){sw.rotation.z=lt<.9?.6:-.6;all();floaters(t);look([-3.2,3,9.5],[-3,2,0])}else{sw.rotation.z=-.6;const q=clamp((lt-1)/(D[6]-1));town.forEach((a,k)=>a.set(spots[k][0],lerp(1.8+(k%3)*.5,.2,q*q),spots[k][1],{pose:'fall',t,face:'shock',rx:-q}));floaters(t);look([0,4,14],[0,1.8,0])}}
  else if(i===7){sw.rotation.z=-.6;down('fall','shock');pile(u<.45?0:(u-.45)*3.5);const sh=u<.2?s(t*60)*.2*(1-u*5):0;look([sh,5.5,13.5],[0,1.2,-.5])}
  else if(i===8){sw.rotation.z=-.6;down('fall','sad');pile(2);look([-1+u,5,11],[0,.6,-.5])}
  else if(i===9){sw.rotation.z=-.6;down('sad','shock');pile(2);june.set(.3,0,2,{ry:.1,pose:'press',t:0,face:'smug'});brolly.visible=true;brolly.position.set(.95,1.3,2.3);brolly.scale.setScalar(ease.back(clamp(lt/.35))||.01);look([.4,3.6,10-u],[.3,1.8,1])}
  else if(i===10){sw.rotation.z=-.6;pile(2);june.set(-.4,0,2,{ry:.3,pose:'teach',t,face:'happy'});town.forEach((a,k)=>{const up=u>.2+k*.1;a.set(spots[k][0],up?0:.45,spots[k][1],{rx:up?0:-1.35,pose:up?(u>.8?'cheer':'tired'):'fall',t:t+k,face:up?'grit':'sad'})});look([0,4.4,13],[0,1.3,-.5])}
  else{const on=u<.55;sw.rotation.z=on?-.6:.6;if(on){town.forEach((a,k)=>a.set(spots[k][0],0,spots[k][1],{pose:'cheer',t:t+k}));pile(2);june.set(-.4,0,2,{pose:'cheer',t,face:'happy'})}else{all('shock');floaters(t)}look([0,4,15],[0,2,0])}
});
