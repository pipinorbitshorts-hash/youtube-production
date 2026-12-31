import VO from './toot.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.34}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;const R=rng(11);
const mat=(map,rep)=>{const t=map;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep);return new THREE.MeshStandardMaterial({map:t,roughness:.85})};
// sky with soft clouds
S.background=tex(1024,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f7fd6');g.addColorStop(.6,'#a9d6f7');g.addColorStop(1,'#e8f4fd');c.fillStyle=g;c.fillRect(0,0,w,h);const r=rng(4);for(let k=0;k<14;k++){const x=r()*w,y=80+r()*380;for(let i=0;i<22;i++){const X=x+r()*220-110,Y=y+r()*44-22,q=c.createRadialGradient(X,Y,0,X,Y,20+r()*42);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(X-70,Y-70,140,140)}}});
const cobble=tex(512,512,(c,w,h)=>{c.fillStyle='#6f6a66';c.fillRect(0,0,w,h);const r=rng(8);for(let y=0;y<12;y++)for(let x=0;x<10;x++){const v=130+r()*60|0;c.fillStyle=`rgb(${v+8},${v+2},${v-8})`;c.beginPath();c.roundRect(x*51.2+(y%2)*25+3+r()*3,y*42.7+3+r()*3,44-r()*6,36-r()*5,12);c.fill()}});
const brick=(col)=>tex(256,256,(c,w,h)=>{c.fillStyle='#d9d2c5';c.fillRect(0,0,w,h);const r=rng(col.length+col.charCodeAt(2));for(let y=0;y<10;y++)for(let x=-1;x<5;x++){c.fillStyle=col;c.fillRect(x*56+(y%2)*28+2,y*25.6+2,52,22);c.fillStyle=`rgba(0,0,0,${r()*.18})`;c.fillRect(x*56+(y%2)*28+2,y*25.6+2,52,22)}});
{const street=mesh(new THREE.PlaneGeometry(44,40),mat(cobble,[7,6]),[0,0,0],S);street.rotation.x=-PI/2;street.receiveShadow=true}
function building(x,z,col,w,h){box(w,h,3,.04,mat(brick(col),[w/2.4,h/2.4]),[x,h/2,z],S);box(w+.3,.35,3.3,.05,m('#e9e2d4'),[x,h+.1,z],S);box(w-.6,.5,2.8,.05,m('#3b3f4a'),[x,h+.5,z],S);
  for(let a=0;a<Math.floor(w/1.4);a++)for(let b=0;b<Math.floor(h/1.8);b++){const X=x-w/2+.8+a*1.4,Y=1.3+b*1.8;box(.8,1,.08,.02,m('#f4f1ea'),[X,Y,z+1.52],S);box(.64,.84,.1,.01,m('#4d6f8f',{roughness:.15,metalness:.3}),[X,Y,z+1.53],S)}}
[['#a5483a',-11,4.6,6],['#d8a62f',-6.4,3.8,8],['#5fb9bd',-1.6,4.8,5],['#a5483a',3.6,4.4,7],['#8a6fae',8.4,4.4,5.5],['#c96f4a',13,4,6.5]].forEach(([c,x,w,h],k)=>building(x,-10-(k%2)*.6,c,w,h));
for(const x of[-6,6]){cyl(.09,.12,4.4,m('#2a2d33'),[x,2.2,-4.5],S);box(.5,.55,.5,.08,m('#ffe9a8',{emissive:'#ffd45a',emissiveIntensity:.5}),[x,4.6,-4.5],S)}
for(const x of[-9,9.5])tree(S,x,-6);
{for(const x of[-5.8,-3.8])box(.14,2.2,.14,.02,m('#6b4226'),[x,1.1,-3],S);box(2.6,.25,1.4,.04,m('#e8b923'),[-4.8,2.3,-3],S);box(2.3,.2,1,.04,m('#8a5a32'),[-4.8,.95,-3],S);for(let i=0;i<5;i++)sph(.18,m(['#e2483d','#ff9d2e','#7ae582'][i%3]),[-5.6+i*.4,1.2,-2.8],S)}
// classroom (x=60), jail (x=120), office (x=180)
const room=(x,floor,wall)=>{box(18,.4,14,.05,m(floor),[x,-.2,0],S);box(18,13,.4,.05,wall,[x,6.5,-4.4],S)};
room(60,'#c99b6a',m('#cfe3c8'));box(7,3,.15,.03,m('#24503a'),[60,4.2,-4.1],S);
{const sg=mesh(new THREE.PlaneGeometry(5.6,2),new THREE.MeshBasicMaterial({map:tex(560,200,(c)=>{c.fillStyle='#fff';c.font='90px Lilita';c.textAlign='center';c.fillText('2 + 2 = 4',280,128)}),transparent:true,toneMapped:false}),[60,4.2,-4],S);sg.castShadow=false}
for(const x of[57.2,62.8])for(const z of[-1.6,1]){box(1.5,.15,1,.03,m('#a8703f'),[x,1,z],S);for(const k of[-.6,.6])box(.12,1,.8,.02,m('#555b66'),[x+k,.5,z],S)}
room(120,'#7d828c',mat(brick('#8b8f96'),[7,5]));box(2.8,.5,1.6,.08,m('#5b6b8c'),[123,.6,-2.6],S);
for(let i=-9;i<=9;i++)cyl(.07,.07,8,m('#2c2f36',{metalness:.7,roughness:.35}),[120+i*.62,4,2.6],S);for(const y of[.15,5.4])box(12,.22,.22,.04,m('#2c2f36'),[120,y,2.6],S);
room(180,'#5a3b2a',m('#6e2f3a'));box(3.6,.3,1.6,.06,m('#4a2c17'),[180,1.45,-.4],S);box(3.2,1.3,1.3,.05,m('#5d3a20'),[180,.65,-.4],S);box(1.6,2.8,.4,.15,m('#8d1f2d'),[180,1.7,-2.2],S);box(2.8,2.4,.12,.03,m('#1d2a52'),[184,4.6,-4.1],S);sph(.34,m('#fff2b0',{emissive:'#ffe27a',emissiveIntensity:.8}),[184.6,5,-4],S);
for(let i=0;i<70;i++){const g=new THREE.Group();S.add(g);const x=180+((i%10)-4.5)*.85+R()*.25,y=2.3+Math.floor(i/10)*.95+R()*.2;g.position.set(x,y,-4);for(let k=0;k<3;k++){const c=mesh(new THREE.ConeGeometry(.34-k*.08,.32,4),m(i%4?'#2f9b46':'#ff6fb5'),[0,k*.2,0],g);c.scale.z=.3}box(.08,.2,.05,.01,m('#6b4226'),[0,-.22,0],g)}
for(const[x,z]of[[177.6,.2],[182.3,-.2],[176.6,-2],[183.4,-2]]){cyl(.3,.3,1.1,m('#5aa9e6'),[x,.55,z],S);cyl(.12,.12,.3,m('#ffffff'),[x,1.25,z],S)}
const stella=avatar(S,{shirt:'#e8508f',pants:'#3a3f66',hair:'#7a3f1d',style:'bow'});
const cop=avatar(S,{shirt:'#2447a8',pants:'#14213d',hair:'#1b130d',style:'cap',skin:'#c98e62',scale:1.2});
const mayor=avatar(S,{shirt:'#3b2f4a',pants:'#22222a',hair:'#d8d4cf',style:'tophat',scale:1.35});
const folk=['#2f9bff','#ffb703','#7ae582','#9b6bdf','#e2483d'].map((shirt,i)=>avatar(S,{shirt,style:['spike','long','cap','flat','bow'][i],skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i%4]}));
const gas=[...Array(34)].map(()=>sph(.4,new THREE.MeshStandardMaterial({color:'#9fd44a',transparent:true,opacity:.62,roughness:.9}),[0,0,0],S));gas.forEach(g=>g.castShadow=false);
const tent=new THREE.Group();S.add(tent);{const c=mesh(new THREE.ConeGeometry(1.9,2.3,4),m('#e8772e'),[0,1.15,0],tent);c.rotation.y=PI/4;box(.8,1.1,.1,.02,m('#2a170c'),[0,.55,1.02],tent).rotation.x=-.5}
const conf=confetti(S);
const fart=(i,f,g=.8)=>snd(T[i]+D[i]*f,'fart',g);
snd(.3,'alert',.5);fart(1,.15,.6);snd(T[2]+D[2]*.6,'pop',.5);snd(T[3]+.3,'squeak',.4);snd(T[4]+.3,'squeak',.45);fart(5,.62,1);snd(T[6]+.2,'alert',.7);snd(T[7]+.1,'snap',.6);snd(T[9]+.3,'boing',.3);snd(T[10]+.2,'sparkle',.5);for(let k=0;k<3;k++)snd(T[11]+.1+k*.25,'pop',.5);snd(T[12]+D[12]*.7,'squeak',.6);fart(13,.1,.9);fart(14,0,1);fart(14,.45,.9);snd(T[15]+.3,'ding',.6);snd(T[16]+.2,'alert',.4);snd(T[17]+.2,'tada',.6);snd(T[18]+D[18]*.5,'boing',.5);fart(19,.55,.7);
const meta={speed:1.08,title:"In This Town, It's Illegal to Toot 💨 #Shorts",channel:'Snack Shift',description:'One toot and you sleep in jail. So Stella went to find out who made that law. An original animated story. Who do you think made it? Huss, huss, huss!',tags:['inthistown','huss','funnystory','animation','shorts'],thumbAt:.5,thumbText:'*NO*\nTOOTING'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.55}],({i,u,lt,t})=>{
  [stella,cop,mayor,...folk].forEach(a=>a.g.visible=false);gas.forEach(g=>g.visible=false);tent.visible=false;conf.g.visible=false;
  const puff=(x,y,z,p,spread=2,n=34)=>gas.slice(0,n).forEach((g,k)=>{if(p<=0)return;const a=k*2.4,r=p*spread*(.3+(k%5)/6);g.visible=true;g.position.set(x+Math.cos(a)*r,y+s(a*1.7)*r*.6+p*.5,z+s(a)*r*.6);g.scale.setScalar(clamp(p*3)*(.6+(k%3)*.3)*Math.max(.05,1-Math.max(0,p-.7)*3))});
  const walkers=(n=5)=>folk.slice(0,n).forEach((f,k)=>{const dir=k%2?-1:1,x=((k*3.7+t*1.1*dir)%14+14)%14-7;f.set(x,0,-2.5-(k%3)*.8,{pose:'walk',t:t+k,ry:dir*PI/2})});
  if(i===0){walkers();stella.set(0,0,2,{pose:'walk',t,face:'shock'});look([0,3.2,11-u*2],[0,1.8,0])}
  else if(i===1){folk[0].set(-.8,0,1,{pose:u<.2?'idle':'sad',t,face:'shock'});puff(-1.3,1,.6,clamp(u*1.3),1.2,14);cop.set(lerp(5,.9,ease.out(clamp((u-.25)/.5))),0,1,{pose:u<.75?'walk':'teach',t,face:'grit',ry:u<.75?-PI/2:0});look([0,3,9.5],[0,1.7,.6])}
  else if(i===2){stella.set(0,0,1.5,{pose:u<.55?'cheer':'sad',t,face:u<.55?'happy':'shock'});for(const k of[0,1,2]){if(u>.45+k*.1){}}walkers(3);look([0,2.6,8.5-u*2],[0,1.7,1.2])}
  else if(i===3){walkers();stella.set(-1+u*2,0,1.2,{pose:'walk',t:t*.45,face:'grit',ry:PI/2*.55});look([u-.5,2.8,8.5],[u-.5,1.6,1])}
  else if(i===4){stella.set(60,0,.4,{pose:'sad',t,face:'grit',rz:s(t*22)*.05});folk[0].set(57.2,0,-2.4,{pose:'think',t});folk[1].set(62.8,0,-2.4,{pose:'idle',t,face:'flat'});look([60,2.9,9-u*2.5],[60,1.8,0])}
  else if(i===5){const p=clamp((u-.62)/.38);stella.set(0,p>0?s(clamp(p*2)*PI)*1.2:0,1,{pose:p>0?'jump':'idle',t,face:p>0?'shock':'grit',rz:p>0?0:s(t*25)*.04});folk.slice(0,4).forEach((f,k)=>f.set([-3,3,-2,2.2][k],0,[0,0,-2,-2][k],{pose:p>0?'fall':'idle',t:t+k,face:p>0?'shock':'happy'}));puff(0,.8,.2,p,3);look([0,3.3,p>0?11.5:8.5-u*2],[0,1.6,.5])}
  else if(i===6){stella.set(-.7,0,1,{pose:'idle',t,face:'shock'});const k=ease.out(clamp(u/.45));cop.set(lerp(6,1.2,k),0,1,{pose:k<1?'walk':'teach',t:t*1.6,face:'grit',ry:k<1?-PI/2:0});folk[2].set(lerp(-7,-2.8,k),0,0,{pose:k<1?'walk':'idle',t,ry:k<1?PI/2:.3,face:'shock'});look([0,3.2,10],[0,1.8,.5])}
  else if(i===7){stella.set(119,0,.4,{pose:u<.45?'sad':'teach',t,face:u<.45?'sad':'flat',ry:u<.45?0:.7});cop.set(122.6,0,4,{pose:'idle',t,ry:-2.4,face:'flat'});look([120,3.2,12-u*2],[120,1.9,0])}
  else if(i===8){stella.set(119.2,0,1,{pose:'idle',t,face:'shock',ry:.8});cop.set(121,0,1,{pose:'think',t,face:'flat',ry:-.7,rz:.12});look([120.1,3,8-u],[120.1,2.2,1])}
  else if(i===9){const x=lerp(175.8,178.4,u);stella.set(x,0,1.6,{pose:'walk',t:t*.6,face:'grit',ry:PI/2*.7});look([178,3.4,11],[178,2,0])}
  else if(i===10){stella.set(178.3,0,1.4,{pose:'idle',t,face:'shock',ry:.4});look([lerp(178,182,u),3.6,10.5],[lerp(178,182,u),3.4,-3])}
  else if(i===11){stella.set(180,0,1.8,{pose:'think',t,face:'shock'});look([180,4,9+u*5],[180,3.6,-3])}
  else if(i===12){stella.set(176.9,0,1.4,{pose:'sad',t,face:'shock',ry:.7});const k=clamp(u/.6);mayor.set(lerp(184.5,180,k),u>.7?-.2:0,-1.4,{pose:u<.6?'walk':'idle',t,ry:u<.6?-PI/2:0,face:'smug'});look([179,3.5,11],[179,2.2,0])}
  else if(i===13||i===14){const sh=s(t*55)*(i===13?.07:.14);mayor.set(180+sh,-.2,-1.4,{t,face:i===13?'grit':'shock',pose:i===14?'cheer':'idle'});stella.set(176.9,0,1.4,{pose:'fall',t,face:'shock',ry:.7});puff(180,1.2,-.6,i===13?u*.35:.35+u*.65,4.2);look([179.5+sh,3.6+sh,12+(i===14?u*2:0)],[179.5,2.4,0])}
  else if(i===15){mayor.set(180,0,.9,{pose:'sad',t,face:'sad'});stella.set(177.8,0,1.2,{pose:'teach',t,face:'flat',ry:.7});look([179.2,3,10-u*2],[179.2,2.2,0])}
  else if(i===16){stella.set(0,0,1.2,{pose:'cheer',t,face:'happy'});folk.forEach((f,k)=>f.set([-3,3,-1.6,1.7,0][k],0,[0,0,-2,-2,-3.4][k],{pose:'idle',t:t+k,face:'shock'}));look([0,3.6,11.5-u*1.5],[0,1.8,0])}
  else if(i===17){stella.set(0,0,1.6,{pose:'dance',t,face:'happy'});folk.forEach((f,k)=>f.set([-3,3,-1.6,1.7,0][k],0,[0,0,-2,-2,-3.4][k],{pose:k%2?'dance':'cheer',t:t+k,face:'happy'}));conf.at(0,0,0,t);look([0,4,12+u*2],[0,1.7,0])}
  else if(i===18){tent.visible=true;tent.position.set(1.4,0,-.5);mayor.set(-1.4,0,.6,{pose:'sad',t,face:'sad'});walkers(3);look([0,3.6,11-u*2],[0,1.6,0])}
  else{const p=clamp((u-.55)/.45);tent.visible=true;tent.position.set(2.2,0,-1);mayor.set(2.2,0,.9,{pose:'idle',t,face:p>0?'smug':'happy'});puff(2.2,.9,.4,p,1.6,16);stella.set(-1,0,1.4,{pose:p>0?'fall':'cheer',t,face:p>0?'shock':'happy'});look([0,3.6,11],[0,1.8,0])}
});
