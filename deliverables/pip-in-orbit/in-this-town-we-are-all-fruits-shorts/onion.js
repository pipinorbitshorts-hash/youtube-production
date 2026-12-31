import VO from './onion.vo.json';
import {THREE,m,box,cyl,sph,mesh,tex,makeWorld,avatar,ground,skyline,tree,confetti,finish,clamp,lerp,ease,rng} from './lib.js';
const Wd=makeWorld(VO,{gap:.5}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin,PI=Math.PI;
for(const x of[0,60])ground(S,x,0,34,20,x?'#e8a05c':'#5bb852');skyline(S,0,-10);skyline(S,60,-10);for(const x of[-9,9])tree(S,x,-4);
const face=(k)=>tex(256,256,(c)=>{c.fillStyle='#fff';c.strokeStyle='#17131f';c.lineCap='round';c.lineWidth=13;
  c.beginPath();c.ellipse(128,128,118,100,0,0,7);c.fill();c.fillStyle='#17131f';for(const x of[88,168]){c.beginPath();if(k==='happy'||k==='sad'||k==='shock'){c.ellipse(x,104,k==='shock'?20:15,k==='shock'?27:21,0,0,7);c.fill()}else{c.moveTo(x-18,108);c.lineTo(x+18,108);c.stroke()}}
  c.beginPath();if(k==='happy'){c.arc(128,148,40,.2,PI-.2);c.stroke()}else if(k==='sad'){c.arc(128,200,38,PI+.35,2*PI-.35);c.stroke()}else if(k==='shock'){c.ellipse(128,170,20,26,0,0,7);c.fill()}else{c.moveTo(102,168);c.lineTo(154,168);c.stroke()}});
const faces={};for(const k of['happy','sad','shock','flat'])faces[k]=face(k);
// living fruit (and one onion): a shared body with a face, bouncy
function living(build,fy=.88,fz=.86,fs=.85){const g=new THREE.Group();S.add(g);const body=new THREE.Group();g.add(body);build(body);
  const fm=new THREE.MeshBasicMaterial({map:faces.happy,transparent:true,toneMapped:false});const f=mesh(new THREE.PlaneGeometry(fs,fs),fm,[0,fy,fz],body);f.castShadow=f.receiveShadow=false;
  return{g,set(x,y,z,{mood='happy',t=0,hop=0,squash=0,scale=1,ry=0}={}){g.visible=true;const h=hop?Math.abs(s(t*7))*.5:0;g.position.set(x,y+h,z);g.rotation.y=ry;const k=squash?squash:s(t*5)*.04;g.scale.setScalar(scale);body.scale.set(1+k*.5,1-k,1+k*.5);if(fm.map!==faces[mood])fm.map=faces[mood]}}}
const skin=(c,r=.4)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const stem=(g,y,leaf=true)=>{cyl(.07,.09,.35,m('#7a4f2b'),[0,y,0],g);if(leaf){const a=sph(.22,m('#3aa54a'),[.24,y+.08,0],g);a.scale.set(1.3,.4,.8)}};
const ball=(c,sx=1,sy=1,extra)=>living(g=>{const b=sph(.8,skin(c),[0,.82,0],g);b.scale.set(sx,sy,1);extra?.(g)});
const apple=()=>ball('#e2383a',1.05,.98,g=>stem(g,1.7)),orange=()=>ball('#ff9d1e',1,1,g=>stem(g,1.66)),plum=()=>ball('#7a4bd6',.95,1.05,g=>stem(g,1.75));
const berry=()=>ball('#ff3d63',.95,1.02,g=>{for(let k=-2;k<=2;k++){const a=sph(.22,m('#2f9b46'),[k*.2,1.6-Math.abs(k)*.06,.1],g);a.scale.set(.8,.35,1.2)}});
const pear=()=>living(g=>{sph(.78,skin('#b9d437'),[0,.75,0],g);sph(.5,skin('#b9d437'),[0,1.45,0],g);stem(g,2.02)},.85,.82);
const citrus=(c)=>living(g=>{const b=sph(.72,skin(c,.45),[0,.8,0],g);b.scale.set(1.2,1,1);for(const x of[-.88,.88])sph(.17,skin(c,.45),[x,.8,0],g);stem(g,1.55)},.84,.78,.8);
const Le=citrus('#ffe135'),Li=citrus('#6fd13a');
const Oil=living(g=>{const gl=new THREE.MeshStandardMaterial({color:'#e8c21c',roughness:.08,metalness:.15});cyl(.55,.55,1.35,gl,[0,.72,0],g);cyl(.22,.55,.35,gl,[0,1.55,0],g);cyl(.2,.2,.3,gl,[0,1.85,0],g);cyl(.24,.24,.18,m('#2f7d32'),[0,2.08,0],g)},.82,.58,.75);
const On=ball('#d9a15c',1.08,.95,g=>{const tip=mesh(new THREE.ConeGeometry(.3,.6,24),skin('#d9a15c'),[0,1.72,0],g);for(const k of[-1,1]){const a=cyl(.03,.05,.55,m('#7ab648'),[k*.1,2.15,0],g);a.rotation.z=-k*.35}
  const ln=skin('#b9773a');for(const a of[-1.25,-.85,.85,1.25,2.2,-2.2]){const t=mesh(new THREE.TorusGeometry(.8,.02,8,48,Math.PI),ln,[0,.82,0],g);t.rotation.set(0,a+Math.PI/2,Math.PI/2);t.scale.set(.95,1.085,1)}});
const crowd=[apple(),orange(),pear(),berry(),plum(),apple()];
const peels=[...Array(10)].map(()=>{const a=sph(.34,skin('#c8863f'),[0,0,0],S);a.scale.set(1,.12,.8);return a});
const tear=[...Array(16)].map(()=>sph(.09,m('#8fd3ff',{emissive:'#3aa0ff',emissiveIntensity:.5}),[0,0,0],S));
const heartGeo=(()=>{const h=new THREE.Shape();h.moveTo(0,-.5);h.bezierCurveTo(-.9,.1,-.45,.75,0,.3);h.bezierCurveTo(.45,.75,.9,.1,0,-.5);return new THREE.ExtrudeGeometry(h,{depth:.15,bevelEnabled:false})})();
const hearts=[...Array(14)].map(()=>mesh(heartGeo,m('#ff3d7f',{emissive:'#c0145a',emissiveIntensity:.4}),[0,0,0],S));
const table=new THREE.Group();S.add(table);box(6.4,.25,1.8,.06,m('#a8703f'),[0,.62,0],table);for(const x of[-2.9,2.9])box(.3,.62,1.4,.04,m('#8a5a32'),[x,.31,0],table);
const conf=confetti(S);

snd(.25,'boing',.35);snd(T[1]+.3,'snap',.6);snd(T[2]+.3,'pop',.6);snd(T[3]+.5,'snap',.5);snd(T[3]+D[3]*.6,'squeak',.5);for(let k=0;k<3;k++)snd(T[5]+D[5]*(.3+k*.22),'pop',.6);snd(T[6]+.2,'sparkle',.6);snd(T[8]+D[8]*.5,'squeak',.45);snd(T[9]+.3,'ding',.6);snd(T[10]+D[10]*.6,'sparkle',.5);snd(T[11]+.3,'tada',.6);snd(T[12]+.2,'boing',.4);
const meta={speed:1.08,title:'In This Town, We Are All Fruits 🧅 #Shorts',channel:'Pip in Orbit',description:'A town full of fruit, and one little onion who makes everyone cry. An original animated story with a happy ending. Huss, huss, huss!',tags:['inthistown','huss','story','fruit','onion','animation','shorts'],thumbAt:.5,thumbText:'*ONION*\nIN TOWN'};
finish(Wd,VO,meta,[{style:'calm',t0:0,t1:dur,g:.6}],({i,u,lt,t})=>{
  [On,Le,Li,Oil,...crowd].forEach(a=>a.g.visible=false);[...peels,...tear,...hearts].forEach(a=>a.visible=false);table.visible=false;conf.g.visible=false;
  const town=(o={},n=6)=>crowd.slice(0,n).forEach((q,k)=>q.set([-2.3,2.3,-.95,1.05,-3.3,3.4][k],0,[-.6,-.6,-2.6,-2.6,-3.2,-3.2][k],{t:t+k*.4,...o}));
  const friends=(o={},z=.6)=>[[Le,-2.1],[Oil,0],[Li,2.1]].forEach(([q,x],k)=>q.set(x,0,z,{t:t+k*.5,...o}));
  const cry=(pts)=>tear.forEach((d,k)=>{const p=pts[k%pts.length],q=(t*1.5+k*.19)%1,sd=Math.floor(k/pts.length)%2?1:-1;d.visible=true;d.position.set(p[0]+sd*(.28+q*.25),p[1]-q*q*1.1,p[2]+.9)});
  const love=(x,z)=>hearts.forEach((h,k)=>{const q=(t*.55+k*.137)%1;h.visible=true;h.position.set(x+((k*1.7)%5)-2.5,.6+q*3.6,z-.4+(k%3)*.3);h.scale.setScalar(.45*Math.sin(q*PI)+.05);h.rotation.y=s(t*2+k)*.4});
  const peel=(x,z,p)=>peels.forEach((a,k)=>{const an=k/10*6.28,r=.8+p*(1.2+(k%3)*.3);a.visible=p>0;a.position.set(x+Math.cos(an)*r,Math.max(.08,.9+s(an)*.5+p*1.4-p*p*2.6),z+.3+s(an)*.3);a.rotation.set(p*6+k,an,p*4)});
  if(i===0){town({hop:1});look([0,3.8,13-u*2],[0,1.2,0])}
  else if(i===1){table.visible=true;table.position.set(0,0,0);[crowd[0],crowd[1],crowd[3]].forEach((q,k)=>q.set((k-1)*2,.74,0,{t:t+k,scale:.85,mood:'shock'}));look([0,3.6,11-u*2],[0,1.5,0])}
  else if(i===2){town({mood:'flat'});On.set(0,0,1.3,{t,hop:u<.6?1:0,mood:'happy'});look([0,2.6,9.5-u*2],[0,1.3,1])}
  else if(i===3){const p=clamp((u-.3)/.5);On.set(0,0,.8,{t,mood:'shock',squash:s(t*14)*.1});peel(0,.8,p);town({mood:p>.3?'sad':'flat'},4);if(p>.3)cry([[-2.3,.9,-.6],[2.3,.9,-.6],[-.95,.9,-2.6],[1.05,.9,-2.6]]);look([0,3.8,12.5-u],[0,1.3,0])}
  else if(i===4){On.set(0,0,.8,{t,mood:'sad',squash:.14});crowd.slice(0,4).forEach((q,k)=>q.set([-3,3,-4.2,4.2][k]+[-1,1,-1,1][k]*u,0,-2.5,{t:t+k,mood:'flat',ry:(k%2?1:-1)*1.2}));look([0,3,10-u*1.5],[0,1.2,.5])}
  else if(i===5){const on=(k)=>u>.25+k*.22&&u<.47+k*.22;[[Le,-2.1],[Oil,0],[Li,2.1]].forEach(([q,x],k)=>q.set(x,0,.6,{t:t+k*.5,hop:on(k)?1:0,scale:on(k)?1.2:1}));look([0,2.8,11.5-u],[0,1.1,0])}
  else if(i===6){On.set(0,0,1,{t,hop:1,mood:'shock'});town({hop:1});love(0,.5);look([0,3.6,12],[0,1.6,0])}
  else if(i===7){On.set(0,0,1,{t,mood:'sad',squash:.16});look([0,2.4,8-u*2],[0,1.1,1])}
  else if(i===8){On.set(0,0,1,{t,mood:'sad'});peel(0,1,clamp((u-.2)/.6));town({mood:'sad'},4);cry([[-2.3,.9,-.6],[2.3,.9,-.6],[-.95,.9,-2.6],[1.05,.9,-2.6]]);look([0,3.8,12],[0,1.3,0])}
  else if(i===9){On.set(.95,0,.8,{t,mood:u>.5?'happy':'shock',ry:-.35});Le.set(-1.1,0,.8,{t,ry:.35,hop:u<.4?1:0});look([0,2.6,9-u],[0,1.1,.8])}
  else if(i===10){const k=ease.out(clamp(u/.6));On.set(0,0,.9,{t,squash:u>.6?s(t*10)*.14:0});Le.set(lerp(-3.6,-1.3,k),0,1,{t,ry:.5});Li.set(lerp(3.6,1.3,k),0,1,{t:t+.4,ry:-.5});Oil.set(0,0,-.9,{t,scale:1.35,hop:u<.6?1:0});if(u>.6)love(0,1);look([0,3.4,11],[0,1.4,0])}
  else if(i===11){On.set(0,0,1.6,{t,hop:1});town({hop:1});love(0,.4);conf.at(0,0,0,t);look([0,4,13],[0,1.5,0])}
  else{On.set(0,0,2,{t,hop:1,scale:1+s(t*9)*.06});Le.set(-2,0,1.2,{t:t+.2,hop:1});Li.set(2,0,1.2,{t:t+.4,hop:1});Oil.set(2.6,0,-1.2,{t,hop:1});town({hop:1},4);conf.at(0,0,0,t);look([0,3.6,11+u*3],[0,1.4,.5])}
});
