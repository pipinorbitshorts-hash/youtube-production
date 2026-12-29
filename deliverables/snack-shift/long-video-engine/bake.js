import {THREE,mat,mesh,sph,box,cyl,cap,rng,tex} from './common.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as S from './snackbodies.js';
const PX=160,PH=9*Math.PI/180,cs=Math.cos(PH),sn=Math.sin(PH);
const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setClearColor(0,0);
r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;
const pm=new THREE.PMREMGenerator(r);const envT=pm.fromScene(new RoomEnvironment(),.04).texture;
// region in image px (x right, y down) -> dataURL
function shot(scene,X,Y,W,H,k){r.setSize(Math.round(W*k),Math.round(H*k),false);
 const c=new THREE.OrthographicCamera(-W/2/PX,W/2/PX,H/2/PX,-H/2/PX,.1,200);
 const cx=(X+W/2)/PX,v=-(Y+H/2)/PX;const d=60;
 c.position.set(cx,v*cs+d*sn,-v*sn+d*cs);c.rotation.set(-PH,0,0);c.updateMatrixWorld();r.render(scene,c);return r.domElement.toDataURL('image/png')}
const V=(...a)=>new THREE.Vector3(...a);
function sun(sc,pos,tgt,int,col,size=12,map=4096){const l=new THREE.DirectionalLight(col,int);l.position.set(...pos);l.target.position.set(...tgt);l.castShadow=true;l.shadow.mapSize.set(map,map);const s=l.shadow.camera;s.left=s.bottom=-size;s.right=s.top=size;s.near=.1;s.far=90;l.shadow.bias=-.0006;l.shadow.normalBias=.04;l.shadow.radius=6;sc.add(l,l.target);return l}
const G=()=>new THREE.Group();
const T=(w,h,f,o={})=>mat('#fff',{map:tex(w,h,f),...o});
const txt=(c,t,x,y,s,f,al='center')=>{c.fillStyle=f;c.font=s+'px Lilita';c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y)};
// ---------- characters
function butter(){const g=G();box(1.35,.78,.7,.07,mat('#ffe27a',{roughness:.35}),[0,.02,0],g);box(1.4,.42,.75,.05,mat('#5fb4ff',{roughness:.25,metalness:.25}),[0,-.2,0],g);
 for(let i=0;i<9;i++){const a=box(.17,.09,.77,.02,mat('#8fcbff',{roughness:.25,metalness:.25}),[-.62+i*.155,.02+(i%2)*.035,0],g)}S.plate('BUTTER','#fff',.8,.24,[0,-.22,.385],g);return{g,f:{y:.2,z:.36,s:.95,gap:.2},hh:.41}}
function pickle(){const g=G();const R=rng(3);
 for(let i=0;i<7;i++){const a=i/7*6.28;const p=cap(.13,.62,mat(i%2?'#6f9a2e':'#5c8a2a',{roughness:.4}),[Math.cos(a)*.29,-.18+R()*.16,Math.sin(a)*.25],g);p.rotation.z=(R()-.5)*.3;p.rotation.x=(R()-.5)*.2}
 cyl(.47,.47,1.2,mat('#a4c95a',{roughness:.3}),[0,-.13,-.16],g).scale.set(.98,1,.55);
 const gl=cyl(.525,.525,1.34,mat('#eaffd8',{transparent:true,opacity:.22,roughness:.02,metalness:.1}),[0,-.1,0],g);gl.castShadow=false;
 cyl(.44,.5,.1,mat('#d8f0c0',{transparent:true,opacity:.6}),[0,.6,0],g);cyl(.5,.5,.2,mat('#e8a92e',{metalness:.55,roughness:.3}),[0,.7,0],g);
 box(.86,.36,.1,.03,mat('#fff3d6'),[0,-.5,.47],g);S.plate('DILL','#3f6b1c',.6,.28,[0,-.5,.53],g);return{g,f:{y:.12,z:.5,s:1.05,gap:.18,stache:1},hh:.78}}
function icepop(){const g=G();const m=[mat('#ff4f6d',{roughness:.12}),mat('#ffffff',{roughness:.15}),mat('#3f8bff',{roughness:.12})];
 const sh=new THREE.Shape();sh.moveTo(-.4,-.6);sh.lineTo(-.4,.35);sh.absarc(0,.35,.4,Math.PI,0,true);sh.lineTo(.4,-.6);
 const geo=new THREE.ExtrudeGeometry(sh,{depth:.26,bevelEnabled:true,bevelSize:.05,bevelThickness:.07,bevelSegments:6,curveSegments:40});geo.translate(0,0,-.13);
 geo.computeBoundingBox();const col=[],p=geo.attributes.position;const C=[new THREE.Color('#ff3d60'),new THREE.Color('#fff6f8'),new THREE.Color('#2f7dff')];for(let i=0;i<p.count;i++){const y=p.getY(i);const c=C[0];col.push(1,1,1)}
 mesh(geo,new THREE.MeshStandardMaterial({roughness:.14,map:(()=>{const t=tex(8,512,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);[[0,'#ff3d60'],[.36,'#ff4b6c'],[.42,'#fff2f5'],[.62,'#fff2f5'],[.68,'#3a86ff'],[1,'#2f74f0']].forEach(a=>gr.addColorStop(...a));c.fillStyle=gr;c.fillRect(0,0,w,h)});t.repeat.set(1,1/1.45);t.offset.set(0,.65/1.45);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t})()}),null,g);
 for(const x of[-.17,.17]){const q=cap(.05,.62,mat('#ffffff',{transparent:true,opacity:.18,roughness:.1}),[x,-.05,.2],g);q.castShadow=false}
 box(.17,.42,.09,.04,mat('#e9c48d',{roughness:.7}),[0,-.8,0],g);return{g,f:{y:.3,z:.2,s:1.0,gap:.17},hh:1.0}}
function egg(){const g=G();const e=sph(.34,mat('#fff1de',{roughness:.5}),[0,0,0],g);const p=e.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);const k=y>0?1.32:1.02;const n=y>0?1-.18*(y/.34):1;p.setXYZ(i,p.getX(i)*n,y*k,p.getZ(i)*n)}e.geometry.computeVertexNormals();return{g,f:{y:.08,z:.31,s:.72,gap:.17},hh:.34}}
function pizza(){const g=G();const tri=(w,h,d)=>{const s=new THREE.Shape();s.moveTo(-w/2,h/2);s.quadraticCurveTo(0,h/2+.14,w/2,h/2);s.lineTo(.05,-h/2);s.quadraticCurveTo(0,-h/2-.05,-.05,-h/2);s.closePath();const x=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4});x.translate(0,0,-d/2);return x};
 mesh(tri(1.12,1.25,.1),mat('#e0a052',{roughness:.7}),null,g);mesh(tri(1.0,1.14,.06),mat('#ffcf4d',{roughness:.3}),[0,-.02,.07],g);
 const c=cap(.13,1.0,mat('#d08c40',{roughness:.7}),[0,.68,.02],g);c.rotation.z=Math.PI/2;
 [[-.3,.42],[.33,.36],[.0,-.22]].forEach(([x,y])=>{const p=cyl(.12,.12,.05,mat('#d8402f',{roughness:.35}),[x,y,.14],g);p.rotation.x=Math.PI/2});
 [[-.12,.5,.6],[.2,-.02,-.5]].forEach(([x,y,a])=>{const l=sph(.09,mat('#3f9b3a',{roughness:.5}),[x,y,.14],g);l.scale.set(1.3,.6,.25);l.rotation.z=a});
 for(const[x,y,l]of[[-.22,-.1,.16],[.13,-.4,.18]])cap(.045,l,mat('#ffd75e',{roughness:.25}),[x,y,.1],g);return{g,f:{y:.18,z:.16,s:1.0,gap:.16},hh:.665}}
function vac(){const g=G();cyl(1.35,1.4,.5,mat('#e9edf5',{roughness:.25}),[0,.02,0],g);cyl(1.41,1.41,.16,mat('#2b3350',{roughness:.4}),[0,-.1,0],g);cyl(1.2,1.33,.1,mat('#cfd6e6',{roughness:.2}),[0,.3,0],g);cyl(.42,.42,.16,mat('#39425f',{roughness:.3}),[0,.4,0],g);
 box(1.0,.22,.2,.08,mat('#10152a',{roughness:.1}),[0,.12,1.33],g);for(const k of[-1,1])for(let i=0;i<5;i++){const b=cap(.02,.36,mat('#ffb02e'),[k*(1.15+i*.06),-.32,.9],g);b.rotation.z=k*(.5+i*.2)}for(const k of[-1,1])cyl(.17,.17,.16,mat('#222a40'),[k*.7,-.25,1.0],g).rotation.x=Math.PI/2;return{g,f:{y:.13,z:1.4,s:.7,gap:.2},hh:.42}}
function toast(){const g=G();box(.95,1.0,.24,.1,mat('#b87333',{roughness:.8}),null,g);box(.8,.85,.26,.09,mat('#f0c27c',{roughness:.9}),null,g);return{g,f:{y:.1,z:.15,s:1.0,gap:.17},hh:.5}}
function nova(){const g=G();box(3.3,2.05,1.3,.22,mat('#f4f7ff',{roughness:.22}),[0,0,0],g);box(2.95,1.6,.06,.12,mat('#0b1026',{roughness:.12}),[0,.06,.64],g);box(.5,.05,.04,.02,mat('#7ab8ff',{roughness:.3}),[0,-.9,.66],g);box(.5,.1,.5,.04,mat('#39425f'),[-1.1,-1.05,0],g);box(.5,.1,.5,.04,mat('#39425f'),[1.1,-1.05,0],g);return{g,hh:1.1,f:{y:.08,z:.7,s:1.5,gap:.2}}}
const CH={toast:toast,chips:S.bag,donut:S.donut,candy:S.candy,gummy:S.gummy,cookie:S.cookie,pop:S.soda,corn:S.popcorn,choco:S.choc,juice:S.juice,pat:butter,dill:pickle,icy:icepop,egg:egg,marge:pizza,dusty:vac,nova:nova};
function litScene(o){const s=new THREE.Scene();s.environment=envT;s.environmentIntensity=.3;s.add(new THREE.HemisphereLight('#dfe8ff','#7a5a9a',.62));const l=sun(s,[-4,8,11],[0,0,0],1.75,'#fff4e0',4,2048);const rim=new THREE.DirectionalLight('#8fb8ff',1.6);rim.position.set(5,4,-6);s.add(rim);s.add(o);return s}
window.chars=()=>Object.keys(CH);
window.char=(n,yaw)=>{const c=CH[n]();c.g.rotation.y=yaw*Math.PI/180;const s=litScene(c.g);const R=n=='dusty'?500:n=='nova'?640:330;return{img:shot(s,-R/2,-R/2,R,R,n=='dusty'?1.5:2),f:c.f,hh:c.hh,R}};
// ---------- props
const wood=(a,b,w=512,h=512,n=60)=>(c,W,H)=>{c.fillStyle=a;c.fillRect(0,0,W,H);const R=rng(9);for(let i=0;i<n;i++){c.strokeStyle=b;c.globalAlpha=.1+R()*.25;c.lineWidth=1+R()*4;const y=R()*H;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(W*.3,y+R()*20-10,W*.6,y+R()*20-10,W,y);c.stroke()}c.globalAlpha=1};
function cakeP(k){const g=G();const R=1.62,H=1.35,br=k==2?1.0:.74;const pink=mat('#ff9cc4',{roughness:.45}),white=mat('#fff6ee',{roughness:.5});
 const C=T(1024,256,(c,w,h)=>{c.fillStyle='#ffe3a0';c.fillRect(0,0,w,h);c.fillStyle='#fff6ee';c.fillRect(0,h*.28,w,h*.1);c.fillStyle='#ff6f91';c.fillRect(0,h*.6,w,h*.1);const r=rng(4);c.fillStyle='#e8bf70';for(let i=0;i<260;i++){c.globalAlpha=.5;c.beginPath();c.arc(r()*w,r()*h,1+r()*4,0,7);c.fill()}c.globalAlpha=1},{roughness:.95,side:THREE.DoubleSide});
 const sh=new THREE.Shape();const bz=R*.98;
 if(!k){sh.absarc(0,0,R,0,Math.PI*2)}else{const N=160,P=[];for(let i=0;i<=N;i++){const a=i/N*Math.PI*2-Math.PI/2;let x=Math.cos(a)*R,y=Math.sin(a)*R;const dx=x,dy=y+bz;const q=Math.hypot(dx,dy);const sc=br*(1+.06*Math.cos(Math.atan2(dx,dy)*9));if(q<sc)continue;P.push([x,y])}
  P.sort((a,b)=>{const f=p=>{let t=Math.atan2(p[1],p[0])+Math.PI/2;return t<0?t+Math.PI*2:t};return f(a)-f(b)});const a0=P[P.length-1],a1=P[0];P.forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));
  const ang=p=>Math.atan2(p[0],p[1]+bz);const t0=ang(a0),t1=ang(a1);for(let i=1;i<60;i++){const t=t0+(t1-t0)*i/60,rr=br*(1+.06*Math.cos(t*9));sh.lineTo(Math.sin(t)*rr,-bz+Math.cos(t)*rr)}sh.closePath();
  const v=[],uv=[],ix=[];for(let i=0;i<=60;i++){const t=t0+(t1-t0)*i/60,rr=br*(1+.06*Math.cos(t*9))-.075;for(const y of[0.03,H-.06]){v.push(Math.sin(t)*rr,y,bz-Math.cos(t)*rr);uv.push(i/60*1.4,y/H)}if(i<60){const q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}}const w=new THREE.BufferGeometry();w.setAttribute('position',new THREE.Float32BufferAttribute(v,3));w.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));w.setIndex(ix);w.computeVertexNormals();mesh(w,C,null,g)}
 const e=mesh(new THREE.ExtrudeGeometry(sh,{depth:H,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:5,curveSegments:80}),pink,null,g);e.rotation.x=-Math.PI/2;
 const cut=(a,m=.12)=>k&&Math.hypot(Math.sin(a)*R,Math.cos(a)*R-bz)<br+m;
 for(let i=0;i<30;i++){const a=i/30*6.283;if(cut(a))continue;const s=sph(.17,white,[Math.sin(a)*(R-.12),H+.1,Math.cos(a)*(R-.12)],g);s.scale.y=.8;const d=sph(.15,white,[Math.sin(a)*(R+.03),.05,Math.cos(a)*(R+.03)],g);d.scale.y=.8}
 const SC=['#ffd23f','#4aa8ff','#5fd07a','#b06cff','#ff4b6c'];const r=rng(8);for(let i=0;i<90;i++){const a=r()*6.283;if(cut(a,.1))continue;const s=cap(.022,.08,mat(SC[i%5]),[Math.sin(a)*(R+.055),.3+r()*.85,Math.cos(a)*(R+.055)],g);s.rotation.set(r()*3,0,r()*3)}
 [[-1.05,.1],[-.35,-.45],[.35,-.45],[1.05,.1]].forEach(([x,z],i)=>{cyl(.06,.06,.55,mat(SC[i],{roughness:.4}),[x,H+.36,z],g);cap(.01,.07,mat('#2a1a1a'),[x,H+.67,z],g)});
 cyl(2.0,1.7,.1,mat('#f4f6fb',{roughness:.15}),[0,-.06,0],g);cyl(.5,.8,.3,mat('#f4f6fb',{roughness:.15}),[0,-.25,0],g);return[g,4.6,4.4]}
const PR={
 spoon(){const g=G();const m=mat('#c98d52',{roughness:.6});cap(.085,3.3,m,[.5,0,0],g).rotation.z=Math.PI/2;const b=sph(.42,m,[-1.55,0,0],g);b.scale.set(1.15,.3,.8);return[g,5.4,1.2]},
 foot(){const g=G();cyl(.2,.26,.22,mat('#2d3448',{roughness:.5}),[0,-.08,0],g);cyl(.09,.09,.3,mat('#c9d0de',{metalness:.7,roughness:.3}),[0,.14,0],g);for(let i=0;i<4;i++)cyl(.105,.105,.02,mat('#9aa3b8',{metalness:.7,roughness:.3}),[0,.06+i*.07,0],g);return[g,.8,.8]},
 tray(){const g=G();const m=mat('#aeb8cc',{metalness:.75,roughness:.28});box(2.6,.07,1.5,.03,m,null,g);for(const k of[-1,1]){box(.08,.2,1.5,.03,m,[k*1.3,.07,0],g);box(2.6,.2,.08,.03,m,[0,.07,k*.75],g)}return[g,3.2,1.2]},
 lettuce(){const g=G();const m=mat('#7ccf4a',{roughness:.5,side:THREE.DoubleSide});const q=new THREE.PlaneGeometry(1.7,2.1,40,40),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);const e=Math.max(Math.abs(x)/.85,Math.abs(y)/1.05);const rr=Math.hypot(x/.85,y/1.05);const k=rr>1?1/rr:1;p.setXYZ(i,x*k*(1+.05*Math.sin(y*22)),y*k*(1+.04*Math.sin(x*25)),.12*Math.sin(x*9+y*5)*e+.1*Math.sin(y*13)*e)}q.computeVertexNormals();mesh(q,m,null,g);cap(.05,1.5,mat('#d9f5b0'),[0,-.1,.06],g);for(const k of[-1,1])for(let i=0;i<3;i++){const v=cap(.022,.45,mat('#c4ec94'),[k*.24,-.35+i*.42,.07],g);v.rotation.z=-k*.8}return[g,2.4,2.6]},
 napkin(){const g=G();const q=new THREE.PlaneGeometry(2.2,1.1,40,10),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/1.1;p.setY(i,p.getY(i)*(.8+.2*Math.cos(x*9))+.5*(1-x*x));p.setZ(i,.1*Math.cos(x*16))}q.computeVertexNormals();mesh(q,mat('#fff',{side:THREE.DoubleSide,roughness:.9,map:tex(256,128,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff7a7a';for(let i=0;i<16;i++)c.fillRect(i*16,h-22,8,10)})}),null,g);return[g,2.8,2]},
 cereal(){const g=G();const f=T(400,600,(c,w,h)=>{c.fillStyle='#ff8a1f';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.beginPath();c.arc(w/2,h*.62,150,0,7);c.fill();txt(c,'LOOPY',w/2,95,110,'#fff');txt(c,'O\u2019s',w/2,195,100,'#fff');c.lineWidth=20;['#e8344e','#2378ff','#4fbf4a','#b04dff','#fff'].forEach((k,i)=>{c.strokeStyle=k;c.beginPath();c.arc(w/2+Math.cos(i*1.26)*78,h*.62+Math.sin(i*1.26)*78,30,0,7);c.stroke()});c.strokeStyle='#e8344e';c.beginPath();c.arc(w/2,h*.62,30,0,7);c.stroke()});const m=mat('#e06e0a');const b=mesh(new THREE.BoxGeometry(1.7,2.6,.6),[m,m,mat('#c95f05'),m,f,m],null,g);return[g,2.6,3.6]},
 pizzabox(){const g=G();const m=mat('#c99a63',{roughness:.8});box(2.9,.36,2.6,.03,m,[0,.18,0],g);box(2.7,.02,2.4,.01,mat('#8a6238'),[0,.37,0],g);const lid=box(2.9,2.3,.06,.02,mat('#d3a56e',{roughness:.8}),[0,1.45,-1.45],g);lid.rotation.x=-.2;const p=S.plate('PIZZA','#c8372c',1.7,.6,[0,1.6,-1.36],g);p.rotation.x=-.2;return[g,3.6,5.6]},
 trash(){const g=G();cyl(.78,.66,2.5,mat('#8a94aa',{metalness:.6,roughness:.35}),[0,1.25,0],g);const d=sph(.79,mat('#6d7790',{metalness:.6,roughness:.3}),[0,2.5,0],g);d.scale.y=.42;cyl(.8,.8,.1,mat('#4a536b'),[0,2.5,0],g);box(.5,.08,.4,.03,mat('#4a536b'),[0,.08,.8],g);return[g,2.4,6.4]},
 carton(){const g=G();const m=mat('#a7a3a8',{roughness:.95});box(2.7,.36,.8,.1,m,[0,0,0],g);for(let i=0;i<5;i++)cyl(.26,.2,.2,m,[-1.04+i*.52,.2,.2],g);return[g,3.2,1.2]},
 toast(){const g=G();box(.9,.95,.2,.09,mat('#d99a4e',{roughness:.8}),null,g);box(.76,.8,.22,.08,mat('#f3c987',{roughness:.9}),null,g);return[g,1.4,1.4]},
 sponge(){const g=G();box(1.2,.32,.7,.07,mat('#ffd94a',{roughness:.95}),[0,.06,0],g);box(1.2,.14,.7,.04,mat('#3fae5a',{roughness:1}),[0,-.16,0],g);return[g,1.6,1]},
 leg(){const g=G();const m=T(200,800,(c,w,h)=>{c.fillStyle='#8f7fe0';c.fillRect(0,0,w,h);c.fillStyle='#b7abf5';for(let x=0;x<w;x+=50)c.fillRect(x,0,16,h);},{roughness:.9});cyl(1.0,.85,9.2,m,[0,5.2,0],g);cyl(.45,.42,.6,mat('#e8b08c'),[0,.6,0],g);const s=sph(1,mat('#ff8fb0',{roughness:1}),[-.55,.35,0],g);s.scale.set(1.45,.55,.75);const q=sph(.4,mat('#fff',{roughness:1}),[-1.5,.75,.1],g);return[g,5,19.8]},
 arm(){const g=G();cyl(.62,.75,10.2,T(200,800,(c,w,h)=>{c.fillStyle='#8f7fe0';c.fillRect(0,0,w,h);c.fillStyle='#b7abf5';for(let x=0;x<w;x+=50)c.fillRect(x,0,16,h)},{roughness:.9}),[6.1,0,0],g).rotation.z=Math.PI/2;const sk=mat('#e8b08c',{roughness:.6});const p=sph(.62,sk,[.55,0,0],g);p.scale.set(1.2,.95,.7);for(let i=0;i<4;i++){const f=cap(.17,.8,sk,[-.45,.42-i*.29,.15],g);f.rotation.z=Math.PI/2+.05*i}const th=cap(.18,.6,sk,[.2,.62,.35],g);th.rotation.z=.9;return[g,23,3]},
 phone(){const g=G();box(2.5,1.25,.14,.12,mat('#1c2030',{roughness:.25}),null,g);box(2.34,1.1,.02,.01,new THREE.MeshBasicMaterial({color:'#05070d'}),[0,0,.075],g);box(.1,.5,.05,.02,mat('#39425f'),[1.27,0,0],g);return[g,2.9,1.5]},
 phoneback(){const g=G(),d=G();g.add(d);box(2.5,1.25,.16,.12,mat('#ff6f61',{roughness:.3}),null,d);box(.62,.62,.08,.1,mat('#1c2030',{roughness:.2}),[-.85,.25,.1],d);for(const[x,y]of[[-.98,.38],[-.72,.38],[-.98,.12]]){cyl(.1,.1,.06,mat('#05070d',{roughness:.05}),[x,y,.15],d).rotation.x=Math.PI/2}cyl(.04,.04,.06,new THREE.MeshBasicMaterial({color:'#fff6c8'}),[-.72,.12,.15],d).rotation.x=Math.PI/2;d.rotation.y=.95;return[g,2.4,1.7]},
 lamp(){const g=G();const m=mat('#ffcf3f',{roughness:.3});cyl(.62,.7,.16,m,[0,.08,0],g);const a=cap(.06,2.2,mat('#39425f'),[.35,1.25,0],g);a.rotation.z=-.3;const b=cap(.06,1.7,mat('#39425f'),[0,2.85,0],g);b.rotation.z=.75;const h=G();h.position.set(-.75,3.35,0);h.rotation.z=-.75;g.add(h);cyl(.2,.72,.8,m,[0,0,0],h);sph(.3,new THREE.MeshBasicMaterial({color:'#fffbe0'}),[0,-.38,0],h);return[g,4,8.2]},
 dryer(){const g=G();const m=mat('#ff5f9e',{roughness:.25});const c=cyl(.42,.5,1.5,m,[-.2,.5,0],g);c.rotation.z=Math.PI/2;sph(.5,m,[.55,.5,0],g);const n=cyl(.44,.34,.3,mat('#2b3350'),[-1.05,.5,0],g);n.rotation.z=Math.PI/2;box(.36,1.3,.36,.12,m,[.5,-.35,0],g).rotation.z=.15;box(.12,.4,.1,.03,mat('#fff'),[.36,-.2,.2],g);return[g,3.2,2.4]},
 dune(){const g=G();const m=mat('#fff4e2',{roughness:1});const s=sph(1,m,[0,0,0],g);s.scale.set(2.2,.62,.8);const q=sph(1,m,[1.1,0,.2],g);q.scale.set(1.3,.4,.7);const r=sph(1,m,[-1.3,0,.1],g);r.scale.set(1.2,.34,.7);return[g,5.6,1.5]},
 sugar(){const g=G();box(1.5,2.0,.9,.12,T(300,400,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff8fb8';c.fillRect(0,130,w,130);txt(c,'SUGAR',w/2,196,84,'#fff')},{roughness:.8}),null,g);return[g,2.2,2.6]},
 desert(){const g=G();mesh(new THREE.PlaneGeometry(6.6,3.3),new THREE.MeshStandardMaterial({roughness:1,map:tex(1320,660,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);[[0,'#3b2a6b'],[.35,'#d8567a'],[.62,'#ff9d5c'],[.8,'#ffd98a']].forEach(a=>q.addColorStop(...a));c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#fff3c4';c.beginPath();c.arc(860,400,95,0,7);c.fill();c.fillStyle='#b5506a';c.beginPath();c.moveTo(0,h);c.lineTo(0,430);c.lineTo(120,430);c.lineTo(150,360);c.lineTo(300,360);c.lineTo(340,440);c.lineTo(560,470);c.lineTo(620,400);c.lineTo(720,400);c.lineTo(760,480);c.lineTo(w,500);c.lineTo(w,h);c.fill();c.fillStyle='#e8a25e';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=10)c.lineTo(x,540-26*Math.sin(x*.008)-10*Math.sin(x*.03));c.lineTo(w,h);c.fill();c.fillStyle='#3f7a4a';for(const[x,y,s]of[[210,560,1],[1130,570,1.2]]){c.fillRect(x-14*s,y-130*s,28*s,130*s);c.fillRect(x-58*s,y-90*s,50*s,20*s);c.fillRect(x-58*s,y-120*s,20*s,40*s);c.fillRect(x+10*s,y-70*s,50*s,20*s);c.fillRect(x+40*s,y-104*s,20*s,40*s)}})}),null,g);for(const x of[-3.1,3.1])box(.35,.35,.1,.03,mat('#ffe27a',{transparent:true,opacity:.85}),[x,1.55,.06],g);return[g,7,3.6]},
 town(){const g=G();const m=(x,w,h,c,t)=>{box(w,h,.08,.02,mat(c,{roughness:.9}),[x,h/2,0],g);box(w*.3,h*.4,.09,.01,mat('#5a3b24'),[x,h*.2,.01],g);S.plate(t,'#fff6dc',w*.85,.3,[x,h*.78,.06],g)};m(-1.1,1.0,1.5,'#c98d52','BANK');m(0,1.1,1.9,'#a5653a','SNACKS');m(1.15,1.05,1.4,'#d9a066','HOTEL');return[g,3.8,4.2]},
 rules(){const g=G();box(.9,.9,.03,.01,T(200,200,(c,w,h)=>{c.fillStyle='#bfe8ff';c.fillRect(0,0,w,h);txt(c,'RULES',w/2,42,44,'#444');c.fillStyle='#777';for(let i=0;i<4;i++)c.fillRect(24,80+i*28,150-i%2*30,8)},{roughness:.9}),null,g);return[g,1.3,1.3]},
 note(){const g=G();box(.9,.9,.03,.01,T(200,200,(c,w,h)=>{c.fillStyle='#fff27a';c.fillRect(0,0,w,h);txt(c,'SCRIPT',w/2,42,44,'#444');c.fillStyle='#777';for(let i=0;i<4;i++)c.fillRect(24,80+i*28,150-i%2*30,8)},{roughness:.9}),null,g);return[g,1.3,1.3]},
 hatw(){const g=G();const m=mat('#fff3da',{roughness:.8});const b=cyl(.62,.62,.06,m,null,g);b.scale.z=.7;const c=cyl(.27,.36,.4,m,[0,.2,0],g);cyl(.365,.375,.09,mat('#c98d52'),[0,.07,0],g);return[g,1.5,1]},
 hatb(){const g=G();const m=mat('#2a2433',{roughness:.7});const b=cyl(.62,.62,.06,m,null,g);b.scale.z=.7;cyl(.27,.36,.4,m,[0,.2,0],g);cyl(.365,.375,.09,mat('#e8344e'),[0,.07,0],g);return[g,1.5,1]},
 plug(){const g=G();box(.6,.3,.22,.08,mat('#f4f6fb',{roughness:.3}),[0,0,0],g);box(.22,.14,.08,.02,mat('#c9d0de',{metalness:.7}),[-.38,0,0],g);return[g,1.3,.6]},
 cake(){return cakeP(0)}, cakebite(){return cakeP(1)}, cakebig(){return cakeP(2)},
 plate(){const g=G();cyl(1.0,.6,.1,mat('#f4f6fb',{roughness:.15}),[0,0,0],g);return[g,2.4,.6]},
 fork(){const g=G();const m=mat('#c9d0de',{metalness:.8,roughness:.2});cap(.05,1.7,m,[.7,0,0],g).rotation.z=Math.PI/2;box(.35,.3,.05,.02,m,[-.4,0,0],g);for(let i=0;i<4;i++)cap(.025,.4,m,[-.75,-.12+i*.08,0],g).rotation.z=Math.PI/2;return[g,2.8,.7]},
 magnifier(){const g=G();mesh(new THREE.TorusGeometry(.38,.06,16,48),mat('#ffb02e',{metalness:.5,roughness:.3}),[0,.25,0],g);const l=cyl(.37,.37,.02,new THREE.MeshStandardMaterial({color:'#cfeaff',transparent:true,opacity:.35,roughness:.05}),[0,.25,0],g);l.rotation.x=Math.PI/2;cap(.07,.5,mat('#7a4a2a'),[0,-.45,0],g);return[g,1.2,1.7]},
 dhat(){const g=G();const m=mat('#7a5a3a',{roughness:.9});const b=cyl(.5,.54,.05,m,null,g);b.scale.z=.7;const c=sph(.34,m,[0,.08,0],g);c.scale.set(1,.9,.8);cyl(.345,.35,.08,mat('#3a2a1c'),[0,.06,0],g);return[g,1.3,.9]},
 phat(){const g=G();mesh(new THREE.ConeGeometry(.26,.6,40),T(256,128,(c,w,h)=>{c.fillStyle='#ff5d8f';c.fillRect(0,0,w,h);c.fillStyle='#ffe26a';for(let i=0;i<8;i++)for(let j=0;j<4;j++){c.beginPath();c.arc(i*32+(j%2)*16,j*34+14,8,0,7);c.fill()}},{roughness:.7}),[0,.2,0],g);sph(.08,mat('#fff',{roughness:1}),[0,.52,0],g);return[g,.8,1.3]},
 balloon(){const g=G();const s=sph(.55,mat('#ff4b6c',{roughness:.12}),[0,.6,0],g);s.scale.y=1.18;mesh(new THREE.ConeGeometry(.08,.1,12),mat('#ff4b6c'),[0,-.08,0],g);cap(.012,1.5,mat('#ffffff'),[0,-.9,0],g);return[g,1.4,3.6]},
 balloonb(){const g=G();const s=sph(.55,mat('#4aa8ff',{roughness:.12}),[0,.6,0],g);s.scale.y=1.18;mesh(new THREE.ConeGeometry(.08,.1,12),mat('#4aa8ff'),[0,-.08,0],g);cap(.012,1.5,mat('#ffffff'),[0,-.9,0],g);return[g,1.4,3.6]},
 banner(){const g=G();const C=['#ff5d8f','#ffd23f','#4aa8ff','#5fd07a','#b06cff'];const W='HAPPY BIRTHDAY';for(let i=0;i<14;i++){const u=i/13*2-1,x=u*4.6,y=.55*u*u;const s=new THREE.Shape();s.moveTo(-.32,.32);s.lineTo(.32,.32);s.lineTo(.32,-.25);s.lineTo(0,-.45);s.lineTo(-.32,-.25);s.closePath();if(W[i]==' ')continue;const m=mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),mat(C[i%5],{roughness:.8}),[x,y,0],g);m.rotation.z=u*.22;const p=S.plate(W[i],'#ffffff',.5,.5,[x,y,.05],g);p.rotation.z=u*.22}return[g,10.4,2]},
 foam(){const g=G();const m=mat('#ffffff',{roughness:.35});const r=rng(3);for(let i=0;i<9;i++)sph(.16+r()*.12,m,[(r()-.5)*.5,(r()-.5)*.35,(r()-.5)*.3],g);return[g,1.3,1]},
 crumbs(){const g=G();const r=rng(6);for(let i=0;i<7;i++){const c=box(.05+r()*.07,.05+r()*.05,.07,.015,mat(i%3?'#ffd98a':'#ff9cc4',{roughness:.95}),[(r()-.5)*.55,-.03+r()*.03,(r()-.5)*.2],g);c.rotation.set(r(),r()*3,r())}return[g,.9,.4]},
 jar(){const g=G();const gl=new THREE.MeshStandardMaterial({color:'#bfe6ff',transparent:true,opacity:.28,roughness:.05,side:THREE.DoubleSide});const pts=[[.0,0],[.95,0],[1.12,.15],[1.15,1.5],[1.0,1.85],[.8,1.95],[.8,2.1]].map(p=>new THREE.Vector2(...p));mesh(new THREE.LatheGeometry(pts,60),gl,[0,-1.05,0],g);cyl(1.0,1.0,.08,mat('#a8d4ee',{roughness:.2}),[0,-1.02,0],g);const p=S.plate('COOKIES','#8a4b22',1.5,.42,[0,-.55,1.17],g);box(1.6,.5,.03,.05,mat('#fff3da',{roughness:.7}),[0,-.55,1.14],g);return[g,2.8,2.5]},
 goldcup(){const g=G();const m=mat('#ffc933',{roughness:.22,metalness:.55});cyl(.42,.2,.5,m,[0,.75,0],g);cyl(.46,.46,.07,m,[0,1.0,0],g);cyl(.09,.13,.3,m,[0,.36,0],g);cyl(.2,.36,.2,m,[0,.12,0],g);sph(.12,mat('#fff3c0',{roughness:.3}),[0,.36,0],g);for(const s of[-1,1]){for(let i=0;i<7;i++){const a=i/6*Math.PI-Math.PI/2;sph(.055,m,[s*(.4+.2*Math.cos(a)),.76+.17*Math.sin(a),0],g)}}return[g,1.5,2.4]},
 bigbox(){const g=G();const m=mat('#c99b66',{roughness:.9});box(3.9,2.3,1.7,.04,m,[0,1.15,0],g);box(2.9,1.35,.02,.02,T(580,270,(c,w,h)=>{c.fillStyle='#c99b66';c.fillRect(0,0,w,h);txt(c,'NEW!',w/2,70,92,'#e8504a');txt(c,'SMART MICROWAVE',w/2,160,62,'#5a3b1f');txt(c,'THIS WAY UP',w/2,228,38,'#5a3b1f')},{roughness:.9}),[0,1.15,.87],g);for(const s of[-1,1]){const f=box(1.9,.05,1.0,.02,m,[s*2.6,2.55,.2],g);f.rotation.z=s*.45}return[g,7.2,6.4]},
 jarlid(){const g=G();const m=mat('#e8504a',{roughness:.3});cyl(.95,1.0,.2,m,[0,0,0],g);const d=sph(.92,m,[0,.08,0],g);d.scale.y=.28;sph(.18,mat('#ffd23f',{roughness:.3}),[0,.42,0],g);return[g,2.4,1.1]},
 specs(){const g=G();const m=mat('#6a4a9c',{roughness:.3,metalness:.3});for(const k of[-1,1])mesh(new THREE.TorusGeometry(.2,.025,14,40),m,[k*.235,0,0],g);cap(.022,.08,m,[0,.03,0],g).rotation.z=Math.PI/2;return[g,1.1,.6]},
 shawl(){const g=G();const m=mat('#c86aa8',{roughness:1});const t=mesh(new THREE.TorusGeometry(.46,.1,14,50,Math.PI*1.05),m,[0,.1,0],g);t.rotation.z=Math.PI*.975+0;for(let i=0;i<9;i++)sph(.05,mat('#ffd6ec',{roughness:1}),[Math.cos(Math.PI+i/8*Math.PI)*.55,.1+Math.sin(Math.PI+i/8*Math.PI)*.55,.05],g);return[g,1.5,1.4]},
 rope(){const g=G();const m=mat('#f0d9a8',{roughness:.9});cap(.028,5.6,m,null,g);return[g,.4,6]},
 matchbox(){const g=G();box(1.5,.35,.9,.03,mat('#4aa8ff',{roughness:.8}),null,g);box(1.52,.22,.8,.02,mat('#fff3da',{roughness:.8}),[0,.02,0],g);return[g,2,.8]},
 bowl(){const g=G();const pts=[];for(let i=0;i<=12;i++){const a=i/12*1.35;pts.push(new THREE.Vector2(.25+Math.sin(a)*1.0,1-Math.cos(a)*1.0))}mesh(new THREE.LatheGeometry(pts,50),mat('#5fb4ff',{roughness:.2,side:THREE.DoubleSide}),[0,-.45,0],g);const R=rng(5);for(let i=0;i<60;i++){const a=R()*6.28,r=Math.sqrt(R())*.95;sph(.13+R()*.06,mat(i%3?'#fff4cf':'#ffe08a',{roughness:.8}),[Math.cos(a)*r,.42+(1-r)*.35+R()*.1,Math.sin(a)*r],g)}return[g,3,2.2]},
 olive(){const g=G();const t=mesh(new THREE.TorusGeometry(.13,.08,14,30),mat('#3a2f4a',{roughness:.25}),null,g);return[g,.7,.7]},
 bin(){const g=G();box(1.0,.46,.7,.08,mat('#7cc7ff',{transparent:true,opacity:.5,roughness:.05}),null,g);box(1.04,.1,.74,.04,mat('#2b3350'),[0,.24,0],g);return[g,1.4,.9]},
};
window.props=()=>Object.keys(PR);window.prop=n=>{const[g,w,h]=PR[n]();return{img:shot(litScene(g),-w*80,-h*80,w*160,h*160,n=='foot'?3:2),w:w*160,h:h*160}};
// ---------- kitchen
function kitchen(sc,day){
 const wall=T(1024,1024,(c,w,h)=>{c.fillStyle='#7d9bb8';c.fillRect(0,0,w,h);c.fillStyle='#8aa8c4';for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.save();c.translate(x*128+64*(y%2),y*128);c.beginPath();c.arc(32,40,7,0,7);c.fill();c.restore()}});wall.map.wrapS=wall.map.wrapT=THREE.RepeatWrapping;wall.map.repeat.set(9,4);
 // wall with window hole: x 19.2..23.6 , y 8.2..12.6
 const W=(x0,x1,y0,y1,m)=>mesh(new THREE.PlaneGeometry(x1-x0,y1-y0),m||wall,[(x0+x1)/2,(y0+y1)/2,-3],sc);
 {const s=new THREE.Shape();s.moveTo(-8,-1);s.lineTo(38,-1);s.lineTo(38,20);s.lineTo(-8,20);s.closePath();const h=new THREE.Path();h.moveTo(18.6,8.3);h.lineTo(23.6,8.3);h.lineTo(23.6,13.2);h.lineTo(18.6,13.2);h.closePath();s.holes.push(h);const ge=new THREE.ShapeGeometry(s);const uv=ge.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/46,uv.getY(i)/21);mesh(ge,wall,[0,0,-3],sc)}
 // sky
 const sky=mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({map:tex(1024,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);(day?[[0,'#7ec4ff'],[.6,'#ffd9a0'],[1,'#ffb469']]:[[0,'#101c4a'],[.6,'#27408a'],[1,'#4a62ad']]).forEach(a=>g.addColorStop(...a));c.fillStyle=g;c.fillRect(0,0,w,h);const R=rng(4);if(!day){c.fillStyle='#fff';for(let i=0;i<120;i++){c.globalAlpha=.3+R()*.7;c.beginPath();c.arc(R()*w,R()*h,1+R()*2.4,0,7);c.fill()}c.globalAlpha=.25;c.beginPath();c.arc(620,420,105,0,7);c.fill();c.globalAlpha=1;c.fillStyle='#fff6d0';c.beginPath();c.arc(620,420,72,0,7);c.fill();c.fillStyle='#e9dcae';[[600,400,14],[645,440,18],[630,392,9]].forEach(a=>{c.beginPath();c.arc(a[0],a[1],a[2],0,7);c.fill()})}else{c.fillStyle='#fff3c0';c.beginPath();c.arc(560,640,85,0,7);c.fill()}c.fillStyle=day?'#6f9a6a':'#121b3a';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=8)c.lineTo(x,h*.78-40*Math.sin(x*.012)-18*Math.sin(x*.05));c.lineTo(w,h);c.fill()})}),[21.1,10.6,-6],sc);sky.castShadow=false;
 const fr=mat('#f4efe4',{roughness:.6});[[21.1,8.2,5.4,.3],[21.1,13.3,5.4,.3]].forEach(a=>box(a[2],a[3],.5,.05,fr,[a[0],a[1],-2.95],sc));[[18.5],[21.1],[23.7]].forEach(a=>box(.22,5.2,.4,.04,fr,[a[0],10.75,-3],sc));box(5.2,.14,.3,.03,fr,[21.1,10.8,-3],sc);
 for(const k of[-1,1]){const cu=mesh(new THREE.PlaneGeometry(1.7,5.9,40,2),mat('#e8705a',{side:THREE.DoubleSide,roughness:.9}),[21.1+k*2.6,10.7,-2.6],sc);const p=cu.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.13*Math.sin(p.getX(i)*17));cu.geometry.computeVertexNormals()}
 // baseboard, floor
 box(46,.7,.15,.03,mat('#f0ece2'),[15,.35,-2.9],sc);
 const fl=T(1024,1024,(c,w,h)=>{const n=8,s=w/n;for(let y=0;y<n;y++)for(let x=0;x<n;x++){c.fillStyle=(x+y)%2?'#e7dcc8':'#b9705a';c.fillRect(x*s,y*s,s,s);c.strokeStyle='#7b5a4c';c.lineWidth=4;c.strokeRect(x*s,y*s,s,s)}},{roughness:.35});fl.map.wrapS=fl.map.wrapT=THREE.RepeatWrapping;fl.map.repeat.set(4,2);const f=mesh(new THREE.PlaneGeometry(56,28),fl,[15,0,6],sc);f.rotation.x=-Math.PI/2;
 // lower cabinets x 10.95..28.1
 const cab=mat('#2f6f7e',{roughness:.45}),cab2=mat('#3b8090',{roughness:.45}),brass=mat('#e0b04a',{metalness:.7,roughness:.3});
 box(17.2,5.3,3.6,.04,cab,[19.55,3.15,-1.2],sc);box(17.2,.6,3.0,.02,mat('#1d2836'),[19.55,.3,-1.3],sc);
 const door=(x,w,dr)=>{if(dr){box(w-.15,1.1,.14,.06,cab2,[x,5.1,.63],sc);cap(.06,.7,brass,[x,5.1,.82],sc).rotation.z=Math.PI/2;box(w-.15,3.4,.14,.06,cab2,[x,2.6,.63],sc);box(w-.75,2.8,.06,.03,cab,[x,2.6,.72],sc);cap(.06,.6,brass,[x+w*.32,3.6,.84],sc)}};
 [12.1,14.4,16.7].forEach(x=>door(x,2.25,1));door(20.5,3.4,1);door(26.8,2.3,1);
 // dishwasher 23.6
 box(2.9,5.1,.2,.06,mat('#c3cbd8',{metalness:.5,roughness:.35}),[23.75,3.2,.62],sc);box(2.7,.7,.1,.04,mat('#262f45'),[23.75,5.3,.72],sc);cap(.08,2,mat('#8d97aa',{metalness:.7,roughness:.3}),[23.75,4.6,.85],sc).rotation.z=Math.PI/2;for(let i=0;i<4;i++)mesh(new THREE.CircleGeometry(.07,16),new THREE.MeshBasicMaterial({color:i?'#4a5878':'#6cffb0'}),[23.0+i*.35,5.3,.79],sc);
 // counter top with sink gap 19.6..22.2
 const ct=T(1024,256,wood('#c08a56','#6d431f',0,0,70),{roughness:.4});box(8.75,.4,4.2,.08,ct,[15.2,6.0,-.95],sc);box(6.2,.4,4.2,.08,ct,[25.3,6.0,-.95],sc);box(2.7,.4,1.0,.05,ct,[20.9,6.0,-2.55],sc);
 // sink: open basin seen from the front
 const st=mat('#aab4c6',{metalness:.55,roughness:.3});box(2.75,1.6,.1,.03,st,[20.9,5.4,-2.0],sc);box(2.75,.1,2.6,.03,st,[20.9,4.62,-.7],sc);box(2.8,.12,.3,.04,st,[20.9,6.14,1.0],sc);
 {const p=new THREE.CatmullRomCurve3([V(20.9,6.1,-2.4),V(20.9,8.1,-2.4),V(20.9,8.6,-1.9),V(20.9,8.4,-1.3),V(20.9,7.9,-1.2)]);mesh(new THREE.TubeGeometry(p,60,.11,16),mat('#d5dcea',{metalness:.85,roughness:.18}),null,sc)}
 // backsplash
 const bs=T(1024,256,(c,w,h)=>{c.fillStyle='#cfd9e2';c.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=-1;x<17;x++){c.fillStyle=['#eef3f6','#e4ecf1','#f3f6f7'][(x*7+y*3+21)%3];c.fillRect(x*64+(y%2)*32+3,y*64+3,58,58)}},{roughness:.25});bs.map.wrapS=THREE.RepeatWrapping;bs.map.repeat.set(3,1);mesh(new THREE.PlaneGeometry(17.2,2),bs,[19.55,7.2,-2.96],sc);
 // upper cabinets
 const up=(x,w)=>{box(w,4.2,1.7,.05,cab,[x,13.1,-2.1],sc);for(const k of[-1,1]){box(w/2-.12,4.0,.12,.05,cab2,[x+k*w/4,13.1,-1.22],sc);box(w/2-.6,3.4,.06,.03,cab,[x+k*w/4,13.1,-1.14],sc);cap(.05,.5,brass,[x+k*.22,11.8,-1.05],sc)}};up(13.3,4.6);up(26.3,4.2);
 // shelf w/ mugs under left cupboard
 box(4.4,.12,1.2,.03,ct,[13.3,9.6,-2.4],sc);['#ff7a59','#ffd23f','#5fb4ff','#f3eee2'].forEach((c,i)=>{cyl(.28,.25,.6,mat(c,{roughness:.3}),[11.8+i*1.0,9.96,-2.3],sc);const h=mesh(new THREE.TorusGeometry(.17,.05,10,24),mat(c),[12.14+i*1.0,9.96,-2.3],sc)});
 // toaster 14.0
 box(1.9,1.35,1.2,.25,mat('#e8574a',{roughness:.2,metalness:.2}),[14.2,6.95,-1.3],sc);box(1.4,.05,.25,.02,mat('#20222e'),[14.2,7.63,-1.3],sc);box(.12,.35,.2,.04,mat('#20222e'),[15.2,7.15,-1.2],sc);
 // microwave 16.9
 box(3.1,1.95,1.7,.1,mat('#dfe3ea',{roughness:.3}),[17.1,7.2,-1.7],sc);box(2.15,1.55,.1,.05,mat('#0d1222',{roughness:.12}),[16.75,7.2,-.84],sc);box(.7,.4,.06,.02,mat('#0a1a14'),[18.25,7.75,-.83],sc);for(let i=0;i<9;i++)box(.16,.13,.05,.02,mat('#a9b1c2'),[18.03+(i%3)*.22,7.3-Math.floor(i/3)*.22,-.83],sc);cap(.05,1.1,mat('#9aa3b5',{metalness:.6}),[17.75,7.2,-.75],sc);
 // dish rack 23.6
 for(let i=0;i<7;i++){const p=cyl(.62,.62,.06,mat(i%2?'#f6f8fb':'#9fd0ff',{roughness:.2}),[22.9+i*.24,6.95,-1.6],sc);p.rotation.z=Math.PI/2;p.rotation.y=.35}box(2.2,.08,1.4,.03,mat('#39425f'),[23.6,6.3,-1.6],sc);for(const k of[-1,1])box(.06,.6,1.4,.02,mat('#39425f'),[23.6+k*1.1,6.6,-1.6],sc);
 // crock 26.9 with utensils (wooden spoon separate)
 cyl(.55,.45,1.2,mat('#f0e6d2',{roughness:.35}),[27,6.8,-1.3],sc);cyl(.56,.56,.14,mat('#3b6ea8'),[27,7.1,-1.3],sc);[[-.3,'#30384f'],[.05,'#d0d6e2'],[.32,'#e8574a']].forEach(([d,c],i)=>{const u=cap(.05,1.5,mat(c,{roughness:.4}),[27+d*1.3,8.0,-1.3],sc);u.rotation.z=-d*.5;const h=sph(.24,mat(c,{roughness:.4}),[27+d*1.75,9.0,-1.3],sc);h.scale.set(1,1.3,.3)});
 // plant
 cyl(.42,.32,.7,mat('#d9774a'),[25.3,6.55,-2.0],sc);{const R=rng(8);for(let i=0;i<16;i++){const l=sph(.22,mat(i%2?'#4fae5c':'#3a9150',{roughness:.6}),[25.3+(R()-.5)*1.1,7.2+R()*.9,-2+(R()-.5)*.6],sc);l.scale.set(1,1.5,.4);l.rotation.z=(R()-.5)*2}}
 // paper towel left end
 cyl(.4,.4,1.35,mat('#fafafa',{roughness:.95}),[15.65,6.9,-2.2],sc);
 // broom + picture left of the fridge
 cap(.07,8,mat('#c98d52'),[-1.3,5,-2.6],sc).rotation.z=.05;box(1.3,1.1,.4,.1,mat('#e3b04a',{roughness:.9}),[-1.5,.9,-2.5],sc);
 box(2.6,2.0,.1,.04,mat('#f0e6d2'),[8.4,9.2,-2.9],sc);mesh(new THREE.PlaneGeometry(2.3,1.7),T(460,340,(c,w,h)=>{c.fillStyle='#ffe9b8';c.fillRect(0,0,w,h);txt(c,'HOME',w/2,95,100,'#e8574a');txt(c,'SWEET',w/2,180,80,'#2f6f7e');txt(c,'KITCHEN',w/2,258,82,'#e8574a')}),[8.4,9.2,-2.83],sc);
 // towel hanging on the counter's left end
 {const q=mesh(new THREE.PlaneGeometry(1.0,4.6,20,30),T(200,900,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#e8705a';for(let y=0;y<h;y+=90)c.fillRect(0,y,w,34)},{side:THREE.DoubleSide,roughness:.95}),[11.5,3.9,1.28],sc);const p=q.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.07*Math.sin(p.getX(i)*13+p.getY(i)*.6));q.geometry.computeVertexNormals()}
 // vacuum dock 27
 box(1.6,.9,.5,.1,mat('#39425f'),[27,.45,.95],sc);mesh(new THREE.CircleGeometry(.07,16),new THREE.MeshBasicMaterial({color:'#6cffb0'}),[27,.7,1.22],sc);
}
function lights(sc,day){sc.environment=envT;if(day){sc.environmentIntensity=.42;sc.add(new THREE.HemisphereLight('#fff1da','#a0785a',1.3));sun(sc,[2,22,26],[16,4,0],2.0,'#ffe2b0',26)}else{sc.environmentIntensity=.16;sc.add(new THREE.HemisphereLight('#8fa8ff','#3a2f5c',1.05));sun(sc,[4,24,24],[16,4,0],1.05,'#a9bcff',26);
  const p=(x,y,z,i,c,d=9)=>{const l=new THREE.PointLight(c,i,d,1.6);l.position.set(x,y,z);sc.add(l)};p(13.3,9.2,-.2,16,'#ffc878');p(17.4,9.4,-.2,9,'#ffc878');p(26.3,10.6,-.2,16,'#ffc878');p(21,9,1,10,'#9fc0ff');p(27,1.4,3,2,'#6cffb0',5);p(5,14.5,1.5,14,'#ffc890',9)}}
const cache={};
window.bg=(day,X,Y,W,H,k)=>{if(!cache[day]){const s=new THREE.Scene();s.background=new THREE.Color(day?'#e8c9a0':'#0e1430');kitchen(s,day);lights(s,day);
  const f=box(6.2,11.8,4.6,.3,mat('#7fc6b5'),[3.12,6.5,-.3],s);cache[day]=s;f.visible=true;const m=f.material;m.colorWrite=false;m.depthWrite=false}return shot(cache[day],X,Y,W,H,k)};
// ---------- fridge, side cutaway. origin = same world
function fridge(cut){const g=G();const mint=mat('#7fc6b5',{roughness:.3}),inn=mat('#eef6ff',{roughness:.35}),W=6.25,H=12.0,y0=.55;
 if(!cut){box(W,H,4.6,.35,mint,[W/2,y0+H/2,-.3],g);box(W-.9,.1,.1,.03,mat('#a5ddcf'),[W/2,y0+H-1.1,2.0],g);[['#ff7a59',1.6,9.2],['#ffd23f',2.4,8.6],['#5fb4ff',1.9,7.9]].forEach(([c,x,y])=>cyl(.17,.17,.08,mat(c),[x,y,2.05],g).rotation.x=Math.PI/2);const n=mesh(new THREE.PlaneGeometry(1.5,1.7),T(300,340,(c,w,h)=>{c.fillStyle='#fff8d8';c.fillRect(0,0,w,h);txt(c,'BUY',w/2,60,64,'#444');txt(c,'milk',w/2,140,54,'#666');txt(c,'butter',w/2,205,54,'#666');txt(c,'pickles?',w/2,270,54,'#666')}),[3.7,8.3,2.03],g);n.rotation.z=-.05}
 else{box(W,H,.3,.2,mint,[W/2,y0+H/2,-2.45],g);box(.42,H,4.4,.15,mint,[.21,y0+H/2,-.3],g);box(W,.42,4.4,.15,mint,[W/2,y0+H-.21,-.3],g);box(W,.45,4.4,.15,mint,[W/2,y0+.22,-.3],g);
  box(W-.4,H-.8,.1,.02,inn,[W/2+.2,y0+H/2,-2.25],g);box(.1,H-.8,4.0,.02,inn,[.47,y0+H/2,-.3],g);
  const gls=mat('#bfe4ff',{transparent:true,opacity:.75,roughness:.08});const sh=y=>{box(W-.75,.12,3.9,.03,gls,[W/2+.1,y-.06,-.3],g);box(W-.75,.18,.1,.03,mat('#ffffff',{roughness:.3}),[W/2+.1,y-.08,1.68],g)};[3.1,5.9,8.9].forEach(sh);
  // vent at the back of the middle shelf
  box(.14,1.7,2.0,.04,mat('#cfe0f0'),[.58,7.4,-.5],g);for(let i=0;i<6;i++)box(.1,.1,1.7,.02,mat('#5a7aa0'),[.68,6.75+i*.26,-.5],g);
  // drawers
  box(W-1.0,1.7,.1,.05,mat('#cfeaff',{transparent:true,opacity:.7,roughness:.1}),[W/2+.1,1.95,1.2],g);['#ff7a3c','#e8344e','#7ccf4a','#ff7a3c','#7ccf4a','#e8344e'].forEach((c,i)=>sph(.45,mat(c,{roughness:.4}),[1.1+i*.85,1.55,.3],g));
  // props on shelves behind
  box(.95,2.1,.95,.05,T(200,440,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#4a90e8';c.fillRect(0,h*.55,w,h*.45);txt(c,'MILK',w/2,h*.35,86,'#2f6fd0')}),[1.35,4.15,-1.4],g);cyl(.42,.42,1.4,mat('#ff9a2e',{roughness:.2}),[2.6,3.8,-1.5],g);cyl(.45,.45,.9,mat('#e8344e',{roughness:.2}),[3.7,3.55,-1.5],g);cyl(.47,.47,.18,mat('#fff'),[3.7,4.05,-1.5],g);
  box(1.6,.7,1.2,.15,mat('#8fd0ff',{transparent:true,opacity:.8}),[4.9,9.3,-1.2],g);box(1.5,.9,1.2,.1,mat('#ffc24a'),[1.5,9.4,-1.2],g);cyl(.4,.4,1.5,mat('#b33a5a',{roughness:.15}),[3.1,9.7,-1.4],g);
  const l=box(1.2,.16,.6,.05,new THREE.MeshBasicMaterial({color:'#fffbe8'}),[3.3,12.0,-.3],g)}
 cyl(.2,.26,.5,mat('#2d3448'),[.6,.28,1.4],g);cyl(.09,.09,.3,mat('#c9d0de',{metalness:.7}),[5.6,.42,1.4],g);return g}
window.fridge=(cut,k)=>{const s=litScene(fridge(cut));if(cut){const p=new THREE.PointLight('#f2f8ff',20,14,1.3);p.position.set(3.3,11,1);s.add(p)}return shot(s,-40,-2080,1120,2160,k)};
window.door=(a,k)=>{const g=G(),d=G();g.add(d);const H=12,D=4.6;const mint=mat('#7fc6b5',{roughness:.3}),inn=mat('#eef6ff',{roughness:.35});
 // closed: slab in the x=6.25..6.75 plane, spanning z. hinge at z=-2.6
 box(.5,H,D,.2,mint,[.27,H/2,D/2],d);box(.12,H-1,D-.7,.05,inn,[-.02,H/2,D/2],d);[2.2,5.2,8.2].forEach((y,i)=>{box(.7,.12,D-.9,.03,inn,[-.35,y,D/2],d);box(.08,.6,D-.9,.03,mat('#bfe4ff',{transparent:true,opacity:.7}),[-.68,y+.3,D/2],d);const R=rng(i+2);for(let j=0;j<4;j++)cyl(.24,.24,1.1+R()*.7,mat(['#e8344e','#ffcf3f','#4fae5c','#ff8a1f','#b04dff'][(j+i*2)%5],{roughness:.25}),[-.34,y+.75,.95+j*.9],d)});
 cap(.09,1.7,mat('#e0b04a',{metalness:.7,roughness:.3}),[.75,H*.56,D-.6],d);
 d.rotation.y=a*Math.PI/180;g.position.set(6.25,.55,-2.6);return shot(litScene(g),840,-2080,1000,2240,k)};
