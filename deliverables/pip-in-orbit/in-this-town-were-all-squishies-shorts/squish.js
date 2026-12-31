import VO from './squish.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,ground,skyline,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.3}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
for(const x of[0,60])ground(S,x,0,34,20,x?'#e8a05c':'#5bb852');skyline(S,0,-10);skyline(S,60,-10);for(const x of[-9,9])tree(S,x,-4);
const face=(k)=>tex(256,256,(c)=>{c.fillStyle='#fff';c.strokeStyle='#17131f';c.lineCap='round';c.lineWidth=13;
  c.beginPath();c.ellipse(128,128,118,100,0,0,7);c.fill();c.fillStyle='#17131f';for(const x of[88,168]){c.beginPath();if(k==='happy'||k==='sad'||k==='shock'){c.ellipse(x,104,k==='shock'?20:15,k==='shock'?27:21,0,0,7);c.fill()}else{c.moveTo(x-18,108);c.lineTo(x+18,108);c.stroke()}}
  c.beginPath();if(k==='happy'){c.arc(128,148,40,.2,PI-.2);c.stroke()}else if(k==='sad'){c.arc(128,200,38,PI+.35,2*PI-.35);c.stroke()}else if(k==='shock'){c.ellipse(128,170,20,26,0,0,7);c.fill()}else{c.moveTo(102,168);c.lineTo(154,168);c.stroke()}});
const faces={};for(const k of['happy','sad','shock','flat'])faces[k]=face(k);
// a living squishy: crunchy (bumpy), soft (smooth) or see-through
function squishy(kind,color){const g=new THREE.Group();S.add(g);const body=new THREE.Group();g.add(body);
  const mt=kind==='clear'?new THREE.MeshStandardMaterial({color,transparent:true,opacity:.45,roughness:.05}):new THREE.MeshStandardMaterial({color,roughness:kind==='soft'?.25:.55});
  const b=sph(.8,mt,[0,.82,0],body);b.scale.set(1.08,.95,1);
  if(kind==='crunchy'){const R=rng(3);for(let i=0;i<70;i++){const a=R()*6.28,e=R()*2.4-1,r=Math.sqrt(Math.max(0,1-e*e));if(Math.sin(a)*r>.55&&Math.abs(e)<.6)continue;sph(.13,mt,[Math.cos(a)*r*.84,.82+e*.74,Math.sin(a)*r*.78],body)}}
  const fm=new THREE.MeshBasicMaterial({map:faces.happy,transparent:true,toneMapped:false});const f=mesh(new THREE.PlaneGeometry(.85,.85),fm,[0,.88,.86],body);f.castShadow=f.receiveShadow=false;
  return{g,set(x,y,z,{mood='happy',t=0,hop=0,squash=0,scale=1,ry=0}={}){g.visible=true;const h=hop?Math.abs(s(t*7))*.5:0;g.position.set(x,y+h,z);g.rotation.y=ry;const k=squash?squash:s(t*5)*.04;g.scale.setScalar(scale);body.scale.set(1+k*.5,1-k,1+k*.5);if(fm.map!==faces[mood])fm.map=faces[mood]}}}
const C=squishy('crunchy','#ff9d2e'),So=squishy('soft','#ff6fb5'),Cl=squishy('clear','#4fd8ff');
const crowd=[['soft','#7ae582'],['crunchy','#b07bff'],['soft','#ffd23f'],['clear','#ff5a5a'],['crunchy','#4ecdc4'],['soft','#5aa9e6']].map(a=>squishy(...a));
const me=avatar(S,{shirt:'#2f9bff',hair:'#5a3416',style:'spike'});
const hums=['#ff6fb5','#7ae582','#ff9d2e','#4fd8ff','#b07bff'].map((shirt,i)=>avatar(S,{shirt,style:['long','cap','spike','flat','bow'][i],skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i%4]}));
const big=avatar(S,{shirt:'#ffb703',pants:'#264653',style:'long',scale:2.2});
const clock=mesh(new THREE.PlaneGeometry(2.4,2.4),new THREE.MeshBasicMaterial({map:tex(256,256,(c)=>{c.fillStyle='#fff';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#17131f';c.lineWidth=10;c.stroke();c.fillStyle='#17131f';c.font='38px Lilita';c.textAlign='center';c.textBaseline='middle';for(let i=1;i<=12;i++){const a=i*PI/6;c.fillText(i,128+s(a)*96,128-Math.cos(a)*96)}c.lineCap='round';c.lineWidth=14;c.beginPath();c.moveTo(128,128);c.lineTo(128+s(5*PI/6)*55,128-Math.cos(5*PI/6)*55);c.stroke();c.lineWidth=9;c.beginPath();c.moveTo(128,128);c.lineTo(128,45);c.stroke()}),transparent:true,toneMapped:false}),[60,5.2,-3],S);
const finishLine=new THREE.Group();S.add(finishLine);for(const x of[-3,3])box(.2,4,.2,.04,m('#eeeeee'),[x,2,0],finishLine);box(6.2,.6,.15,.03,m('#e2483d'),[0,4,0],finishLine);
const trophy=new THREE.Group();S.add(trophy);const gold=m('#ffcc22',{metalness:.7,roughness:.25});cyl(.28,.36,.2,gold,[0,.1,0],trophy);cyl(.07,.07,.35,gold,[0,.37,0],trophy);cyl(.42,.18,.55,gold,[0,.82,0],trophy);
const conf=confetti(S);
const tear=[...Array(12)].map(()=>sph(.08,m('#8fd3ff',{emissive:'#3aa0ff',emissiveIntensity:.5}),[0,0,0],S));
snd(.25,'boing',.35);snd(T[1]+.4,'squeak',.5);for(let k=0;k<3;k++)snd(T[2]+D[2]*(.3+k*.22),'pop',.6);snd(T[3]+.3,'ding',.6);snd(T[3]+D[3]*.7,'snap',.7);snd(T[3]+D[3]*.8,'snap',.5);
snd(T[5]+.4,'pop',.4);snd(T[7]+.3,'alert',.5);snd(T[8]+D[8]*.6,'sparkle',.6);snd(T[9]+.5,'squeak',.5);snd(T[10]+D[10]*.75,'tada',.55);for(let k=0;k<5;k++)snd(T[11]+.2+k*.22,'pop',.5);snd(T[12]+D[12]*.4,'tada',.6);
const meta={speed:1.08,title:'In This Town, We Are All Squishies 🫧 #Shorts',channel:'Kitchen Physics',description:'Crunchy, soft or see-through? And one normal human in a town of squishies. An original animated blocky story. Which squishy would you pick?',tags:['inthistown','story','squishy','animation','shorts'],thumbAt:.5,thumbText:'*SQUISHY*\nTOWN'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [C,So,Cl,...crowd].forEach(a=>a.g.visible=false);[me,big,...hums].forEach(a=>a.g.visible=false);clock.visible=false;finishLine.visible=false;trophy.visible=false;conf.g.visible=false;tear.forEach(x=>x.visible=false);
  const town=(o={},n=6)=>crowd.slice(0,n).forEach((q,k)=>q.set([-2.2,2.2,-.9,1.1,-3.2,3.3][k],0,[-1,-1,-2.8,-2.8,-3.4,-3.4][k],{t:t+k*.4,...o}));
  const three=(o=[{},{},{}])=>{[C,So,Cl].forEach((q,k)=>q.set((k-1)*1.85,0,.6,{t:t+k*.5,...o[k]}))};
  const putT=(x,y,z,k=1)=>{trophy.visible=true;trophy.position.set(x,y,z);trophy.scale.setScalar(k)};
  if(i===0){town({hop:1});three([{hop:1},{hop:1},{hop:1}]);look([0,3.8,13-u*2],[0,1.2,0])}
  else if(i===1){town();big.set(0,0,-4,{pose:'press',t,face:'happy'});three([{},{squash:Math.abs(s(t*7))*.5,mood:'shock'},{}]);look([0,3.4,12.5],[0,1.9,0])}
  else if(i===2){const on=(k)=>u>.25+k*.22&&u<.47+k*.22;three([0,1,2].map(k=>({hop:on(k)?1:0,scale:on(k)?1.18:1})));look([0,2.8,11.5-u],[0,1,0])}
  else if(i===3){clock.visible=true;const grab=u>.65;C.set(60,grab?ease.out(clamp((u-.65)/.3))*1.6:0,.8,{t,squash:grab?s(t*20)*.3:0,mood:grab?'shock':'happy'});So.set(57.9,0,.4,{t,mood:'flat'});Cl.set(62.1,0,.4,{t,mood:'flat'});[hums[0],hums[1]].forEach((h,k)=>h.set(k?61.8:58.2,0,-1.8,{pose:'press',t:t+k,face:'happy'}));look([60,3.4,13],[60,2.4,0])}
  else if(i===4){town({mood:'flat'});me.set(0,0,1,{pose:'idle',t,face:'flat'});look([0,2.6,9-u*2.5],[0,1.6,.8])}
  else if(i===5){me.set(0,0,1,{pose:lt<D[5]*.5?'press':'sad',t,face:'sad'});C.set(-1.9,0,.6,{t,squash:Math.abs(s(t*6))*.45});So.set(1.9,0,.6,{t,squash:Math.abs(s(t*6+1))*.45});look([0,3,10.5-u],[0,1.3,.5])}
  else if(i===6){me.set(0,0,.8,{pose:'sad',t,face:'sad'});three([{},{},{}]);C.set(-2,0,.9,{t,ry:.6,mood:'flat',hop:1});So.set(2,0,.9,{t:t+.3,ry:-.6,mood:'happy',hop:1});Cl.set(.2,0,-2,{t});look([0,3,11],[0,1.4,0])}
  else if(i===7){finishLine.visible=true;finishLine.position.set(0,0,-2);town({hop:0,mood:'shock'},4);me.set(0,0,1.4,{pose:'idle',t,face:'shock'});look([0,4,13-u*1.5],[0,2,0])}
  else if(i===8){putT(0,1.2+s(t*3)*.1,1,1.8);trophy.rotation.y=t;town({mood:'shock'},4);look([0,3,10-u*1.5],[0,1.9,.5])}
  else if(i===9){three([{mood:'sad',squash:.25},{mood:'sad',squash:.3},{mood:'sad',squash:.22}]);tear.forEach((d,k)=>{d.visible=true;const q=(t*1.4+k*.23)%1;d.position.set((Math.floor(k/4)-1)*1.85+(k%2?.28:-.28),.9-q*.8,1.6+(k%4<2?0:.05))});look([0,2.8,11-u],[0,.8,0])}
  else if(i===10){finishLine.visible=true;finishLine.position.set(60,0,0);const x=lerp(-3.5,.6,clamp(u/.75));me.set(60+x,0,.6,{ry:u<.75?PI/2:0,pose:u<.75?'walk':'cheer',t:t*1.6,face:'happy'});if(u>.75){conf.at(60,0,0,t);putT(61.6,0,.8,1.3)}crowd.slice(0,3).forEach((q,k)=>q.set(57.4+k*2.6,0,-2,{t:t+k,hop:1}));look([60,3.8,12],[60,1.8,0])}
  else if(i===11){[0,1,2,3,4].forEach(k=>{const x=(k-2)*1.35,z=k%2?-1:.2;if(lt<.2+k*.22)crowd[k].set(x,0,z,{t:t+k,hop:1});else hums[k].set(x,0,z,{pose:'cheer',t:t+k,face:'happy'})});me.set(0,0,1.8,{pose:'wave',t,face:'happy'});look([0,4,13],[0,1.5,0])}
  else{hums.forEach((h,k)=>h.set((k-2)*1.35,0,k%2?-1:.2,{pose:k%2?'dance':'cheer',t:t+k,face:'happy'}));me.set(0,0,1.8,{pose:'cheer',t,face:'happy'});putT(1.5,0,2,1);conf.at(0,0,0,t);look([0,4,13+u*2],[0,1.6,0])}
});
