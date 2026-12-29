import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,tex,blink,shake} from './common.js';
import {quad,goldfish,blob,felt,V,col} from './animals.js';import {seg,shots,glow,puffs,stars,woodTex} from './kit.js';
const K=setup({dur:34,env:.32,exposure:1.0,captions:[
{t0:0,t1:2.2,s:'Every night,\nthe *red dot* comes back',size:88},
{t0:2.4,t1:3.6,s:'Tonight she has\n*a plan*'},{t0:4.05,t1:4.95,s:'*GOT IT!*',size:140},{t0:4.95,t1:6.2,s:'…nope'},
{t0:6.3,t1:7.6,s:'Lap *one*'},{t0:7.6,t1:8.9,s:'Lap *two*'},{t0:8.9,t1:10.8,s:'Okay. *Break.*'},
{t0:10.9,t1:12.5,s:'New plan:\n*walls*'},{t0:12.7,t1:14.9,s:'Bad plan'},
{t0:15.1,t1:16.8,s:'Where did it *go?*'},{t0:16.9,t1:19.2,s:'Do *not* tell her'},
{t0:19.4,t1:21.6,s:'Wait. Dots come\nfrom *somewhere*'},{t0:21.7,t1:24.2,s:'Follow\nthe *beam*…'},
{t0:24.8,t1:27.0,s:'*GERALD?!*',size:140},{t0:27.4,t1:30.2,s:'Act *natural*'},{t0:31.0,t1:34.1,s:'See you\n*tomorrow night*'}]});
const{scene,cam,sun}=K;scene.background=new THREE.Color('#1b1a33');
sun([-4,7,7],1.7,'#ffdcb0',7);scene.add(new THREE.HemisphereLight('#8fa2ff','#5a3a30',.75));const lamp=new THREE.PointLight('#ffb765',14,9,1.6);lamp.position.set(-2.6,3.1,-1.7);scene.add(lamp);
// room
const wt=woodTex();wt.repeat.set(3,3);const fl=mesh(new THREE.PlaneGeometry(20,20),mat('#fff',{map:wt,roughness:.5}),null,scene);fl.rotation.x=-Math.PI/2;
const wall=mesh(new THREE.PlaneGeometry(20,12),mat('#fff',{roughness:.95,map:tex(1024,614,(c,w,h)=>{c.fillStyle='#4f6d8f';c.fillRect(0,0,w,h);c.fillStyle='#587799';for(let i=0;i<w;i+=64)c.fillRect(i,0,32,h)})}),[0,6,-3],scene);box(20,.5,.12,.03,mat('#e9e2d6'),[0,.25,-2.94],scene);
const rug=cyl(2.1,2.1,.04,mat('#fff',{roughness:1,map:null}),[0,.02,.3],scene);rug.material=[mat('#c9566b'),mat('#fff',{roughness:1,map:tex(512,512,(c,w)=>{for(let i=8;i>0;i--){c.fillStyle=i%2?'#d9657a':'#f3dfc8';c.beginPath();c.arc(w/2,w/2,w/2*i/8,0,7);c.fill()}})}),mat('#c9566b')];
// window with moon
const win=new THREE.Group();win.position.set(-.3,4.9,-2.93);scene.add(win);const gl=mesh(new THREE.PlaneGeometry(1.9,2.2),new THREE.MeshBasicMaterial({map:tex(256,300,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#16204d');g.addColorStop(1,'#3d4f97');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<30;i++)c.fillRect(i*97%w,i*61%h,2,2);c.fillStyle='#fff4c9';c.beginPath();c.arc(170,90,34,0,7);c.fill();c.fillStyle='#1c2860';c.beginPath();c.arc(156,82,30,0,7);c.fill()})}),[0,0,.02],win);gl.castShadow=false;const wm=mat('#f3ece0');for(const x of[-1,0,1])box(.12,2.4,.14,.03,wm,[x*.98,0,.05],win);for(const y of[-1.15,0,1.15])box(2.1,.12,.14,.03,wm,[0,y,.05],win);
// floor lamp
cyl(.35,.4,.08,mat('#3a3140'),[-2.6,.04,-2],scene);cyl(.035,.035,3,mat('#3a3140'),[-2.6,1.5,-2],scene);const sh=cyl(.35,.6,.75,mat('#ffd9a0',{emissive:'#ffb050',emissiveIntensity:.9,side:THREE.DoubleSide}),[-2.6,3.2,-2],scene,true);sh.castShadow=false;
// sideboard
const SB=[2.9,1.7,-2.0];const sb=mat('#8a5236',{roughness:.45});box(4.2,1.35,1.4,.06,sb,[3.6,.95,-2.1],scene);box(4.3,.1,1.5,.04,mat('#a4633f',{roughness:.35}),[3.6,1.66,-2.1],scene);for(const x of[1.7,5.4])for(const z of[-1.6,-2.6])cyl(.07,.05,.3,sb,[x,.15,z],scene);for(let i=0;i<2;i++){box(1.8,1.1,.05,.04,mat('#9a5d3d'),[2.6+i*2,.95,-1.39],scene);sph(.05,mat('#e8c26a',{metalness:.7}),[3.35+i*.5,.95,-1.33],scene)}
// plant for depth
const pot=cyl(.3,.22,.5,mat('#e2744f'),[4.9,1.95,-2.2],scene);for(let i=0;i<9;i++){const a=i*2.4;const l=blob([{a:[0,0,0],b:[0,.9,0],ra:.03,rb:.02},{c:[0,.7,0],r:[.12,.32,.03]}],{res:.04,m:mat('#4d9a58',{roughness:.6}),parent:scene,pos:[4.9,2.15,-2.2]});l.rotation.set(Math.cos(a)*.6,a,Math.sin(a)*.6)}
// bowl
const BP=[2.7,2.42,-1.9];const bw=new THREE.Group();bw.position.set(...BP);scene.add(bw);const g1=mesh(new THREE.SphereGeometry(.76,48,32,0,6.3,.55,2.6),new THREE.MeshPhysicalMaterial({color:'#dff4ff',transparent:true,opacity:.16,roughness:.03,side:THREE.DoubleSide,depthWrite:false}),null,bw);g1.castShadow=false;const rim=mesh(new THREE.TorusGeometry(.4,.03,12,48),mat('#e4f6ff',{transparent:true,opacity:.7,roughness:.05}),[0,.645,0],bw);rim.rotation.x=Math.PI/2;const wa=mesh(new THREE.SphereGeometry(.73,48,32,0,6.3,.95,2.2),new THREE.MeshBasicMaterial({color:'#4db8ff',transparent:true,opacity:.2,depthWrite:false}),null,bw);wa.castShadow=false;const surf=cyl(.59,.59,.01,new THREE.MeshBasicMaterial({color:'#bfe9ff',transparent:true,opacity:.35,depthWrite:false}),[0,.425,0],bw);surf.castShadow=false;
const sd=mesh(new THREE.SphereGeometry(.71,32,16,0,6.3,2.25,.9),mat('#f1d49a'),null,bw);cyl(.5,.5,.02,mat('#f1d49a'),[0,-.45,0],bw);
const cas=box(.2,.25,.2,.03,mat('#b98ad9'),[-.32,-.34,-.2],bw);box(.1,.2,.1,.02,mat('#a274c6'),[-.32,-.15,-.2],bw);
const fish=goldfish();bw.add(fish.root);const ptr=new THREE.Group();bw.add(ptr);const pb=cyl(.032,.032,.3,mat('#3b3f4a',{metalness:.6,roughness:.3}),null,ptr);pb.rotation.z=Math.PI/2;const pt=cyl(.034,.034,.05,mat('#ff3344',{emissive:'#ff1122',emissiveIntensity:.8}),[.16,0,0],ptr);pt.rotation.z=Math.PI/2;
const bub=[...Array(7)].map(()=>{const b=sph(.03,mat('#e8fbff',{transparent:true,opacity:.7,roughness:.05}),null,bw);b.castShadow=false;return b});
const cat=quad({collar:'#4a7dff'});scene.add(cat.root);const st=stars(scene);
const dot=new THREE.Group();scene.add(dot);const dd=mesh(new THREE.CircleGeometry(.075,24),new THREE.MeshBasicMaterial({color:'#ff2a38'}),null,dot);dd.castShadow=false;const dg=glow('#ff2030',.75,dot);const dl=new THREE.PointLight('#ff2030',2.2,2.4,1.5);scene.add(dl);
const beam=mesh(new THREE.CylinderGeometry(.01,.01,1,8),new THREE.MeshBasicMaterial({color:'#ff3040',transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}),null,scene);beam.castShadow=false;
const dust=puffs(scene,[{t:3.98,p:[.3,.1,1.2],n:12,floor:.04},{t:14.0,p:[-.55,.1,-1.4],n:14,floor:.04},{t:11.55,p:[-.55,.1,-1.0],n:8,floor:.04}],'#e9ddd0',{r:.07});
const circ=(t)=>{const a=-(t-6.2)*4.4;return a};
K.expose(t=>{
  let c={pos:[0,0,.2],tw:t*2.2,open:blink(t,.4),ear:0},d=[0,0,0],n=[0,0,1],on=1,S;
  st.visible=false;
  const nose=(o=[0,0,0])=>{cat.root.updateMatrixWorld(true);return cat.H.localToWorld(V(0+o[0],.2+o[1],.58+o[2])).toArray()};
  if(t<2.2){const k=seg(t,.95,1.55,'in');c={...c,sit:1,open:1,pu:.8,look:[0,lerp(-.75,-.9,k)],hp:lerp(-.02,.5,k),ear:.3,hr:Math.sin(t*3)*.03};cat.pose(c);const a=nose();const e=[.25,.05,1.75];d=a.map((v,i)=>lerp(v,e[i],k));n=k>.6?[0,1,0]:[0,0,1];
    S=[0,2.2,[.12,1.5,3.1],[0,1.32,.3],[.1,1.45,3.3],[0,1.2,.3],38]}
  else if(t<6.2){const w=clamp((t-2.4)/.3)*(t<3.5?1:0);const j=seg(t,3.55,4.0,'lin'),land=t>4;const A=[-.5,-1.75],B=[.12,.35],yaw=.3;const px=lerp(A[0],B[0],j),pz=lerp(A[1],B[1],j);const tx=.4,tz=1.24;
    const x=kf(t,[[2.2,1.6],[2.7,tx,'out'],[5.3,tx],[6.2,2.2,'in']]),z=kf(t,[[2.2,2.0],[2.7,tz,'out'],[5.3,tz],[6.2,1.7,'in']]);
    c={...c,pos:[px,j>0&&j<1?Math.sin(j*Math.PI)*.85:0,pz],yaw,crouch:t<3.55?w:land?.75*(1-seg(t,5.2,5.8)):0,hp:t<3.55?.12:.4,pu:t<4.6?.9:.5,ear:t<3.6?-.3:.2,roll:t<3.5?Math.sin(t*26)*.08*w:0,tw:t*(t<3.5?9:3),pitch:j>0&&j<1?lerp(-.45,.5,j):0,open:1,look:[.1,-.5]};
    if(j>0&&j<1)c.feet={0:[-.18,.35,.85],1:[.18,.35,.85],2:[-.2,.25,-.75],3:[.2,.25,-.75]};if(land)c.feet={0:[-.14,0,.88],1:[.14,.0,.88]};if(t>4.95&&t<6.2){c.hp=.3;c.squint=.35;c.open=.8}
    cat.pose(c);d=[x,.045,z];n=[0,1,0];if(t>4&&t<4.6){on=0}else if(t>=4.6&&t<5.3){d=[tx+.02,.215,tz+.06]}
    S=[2.2,6.2,[1.1,1.25,6.6],[0,.85,0],[.8,1.2,5.6],[.1,.8,.4],40]}
  else if(t<10.9){const run=t<8.9;const T=Math.min(t,8.9);const a=circ(T);const r=1.2;const ca=a+.95;const px=Math.cos(ca)*r,pz=Math.sin(ca)*r*.85+.2;const slow=seg(t,8.9,9.4);
    c={...c,pos:[px,0,pz],yaw:Math.atan2(Math.sin(ca)*1,-Math.cos(ca)*.85)+0,walk:run?t*2.6:null,gallop:1,stride:.62,pu:.85,open:1,ear:-.6,hp:.25,hy:run?-.25:0,roll:run?.1:0};
    if(!run){const w=t-8.9;const y0=Math.atan2(Math.sin(c.yaw),Math.cos(c.yaw));c.yaw=lerp(y0,0,slow);c.sit=slow;c.hr=Math.sin(w*5)*.22;c.hy=Math.sin(w*2.5)*.3;c.look=[Math.sin(w*9),Math.cos(w*9)*.7];c.open=.62;c.pu=.35;c.tilt=.15;c.mouth=.35}
    cat.pose(c);d=[Math.cos(a)*r,.05,Math.sin(a)*r*.85+.2];n=[0,1,0];if(!run){d=[lerp(d[0],-1.9,seg(t,9.2,10.5)),.05,lerp(d[2],1.0,seg(t,9.2,10.5))]}
    if(!run){st.visible=true;const h=cat.H.localToWorld(V(0,.72,.05));st.position.copy(h);st.spin(t,.5)}
    S=t<9.1?[6.2,9.1,[0,5.2,9.2],[0,.55,.1],[0,4.8,8.8],[0,.6,.1],38]:[9.1,10.9,[0,2.2,6.6],[px*.8,.95,pz],[0,2.0,5.6],[px*.9,1.05,pz],38]}
  else if(t<15){const j=seg(t,11.55,12.0,'out'),sl=seg(t,12.5,13.95,'in');const y=lerp(0,1.35,j)*(1-sl);const up=t>11.55&&t<13.95;d=[-.55+Math.sin(t*3)*.12,kf(t,[[10.9,.6],[11.5,2.5,'out'],[12.2,3.02],[13.5,3.05],[15,3.0]]),-2.97];n=[0,0,1];
    c={...c,pos:[-.55,up?y+.35*Math.min(1,(1-sl)*4)*j:0,lerp(-1.0,-1.85,j)-(t>13.95?0:0)],yaw:Math.PI,pitch:up?-1.25*j*(1-seg(t,13.7,13.95)):0,crouch:t<11.55?seg(t,11,11.4):0,hp:up?-1.1:-.6,pu:.85,open:1,tw:t*4,ear:sl>0?-.8:.2};
    if(up){const q=t*30;c.feet={0:[-.32,1.25+(sl>0?Math.sin(q)*.05:0),.72,1,-1.3],1:[.32,1.25+(sl>0?Math.cos(q)*.05:0),.72,1,-1.3],2:[-.3,-.1,.25,1,-1],3:[.3,-.1,.25,1,-1]}}
    if(t>13.95){c.pos=[-.55,0,-1.5];c.sit=1;c.sq=.16*Math.exp(-(t-13.95)*5)*Math.cos((t-13.95)*22);c.hp=lerp(-.7,.1,seg(t,14.3,14.7));c.yaw=lerp(Math.PI,Math.PI-1.9,seg(t,14.3,14.9))}
    cat.pose(c);S=[10.9,15,[1.2,2.3,5.4],[-.45,2.05,-2],[.9,2.1,4.8],[-.45,1.95,-2],42]}
  else if(t<19.4){const f=t>16.6;c={...c,sit:1,hy:kf(t,[[15,0],[15.4,-.75],[16,-.75],[16.5,.75],[17.2,.75],[17.7,0]]),look:[kf(t,[[15,0],[15.3,-.8],[16,-.8],[16.4,.8],[17.2,.8],[17.6,0]]),0],pu:.7,ear:.2,open:blink(t,.2),hr:t>17.7?kf(t,[[17.7,0],[18.1,.22,'back'],[19.4,.22]]):0};cat.pose(c);on=f?1:0;const q=cat.H.localToWorld(V(.02,.43,.42));d=q.toArray();n=[0,.3,1];S=[15,19.4,[0,1.55,4.1],[0,1.25,.2],[0,1.55,3.2],[0,1.35,.2],38]}
  else if(t<24.4){const k=seg(t,19.6,20.2);const lk=seg(t,20.7,21.3,'back');c={...c,sit:1,hy:lerp(0,1.15,lk),hp:lerp(.45,-.35,lk),look:[lk*.5,lerp(-.7,.5,lk)],pu:lerp(.6,.35,lk),open:lerp(1,.8,lk),squint:lk*.4,ear:.3,tw:t*2};cat.pose(c);d=[-.35,.05,1.5];n=[0,1,0];
    S=t<21.9?[19.4,21.9,[-.3,1.6,5.2],[.1,1.0,.4],[-.1,1.6,4.9],[.3,1.1,.2],40]:[21.9,24.4,[-.1,1.6,4.9],[.3,1.1,.2],[2.2,2.6,1.3],[2.75,2.4,-1.9],40]}
  else{const on2=t<27.3||t>30.7;on=on2?1:0;const inn=seg(t,27.1,27.6,'back');const up=t>27;c={...c,pos:up?[lerp(4.9,4.25,inn),1.71,-1.75]:[0,0,.2],yaw:up?-1.15:0,sit:1,pu:t>30.7?.85:.3,open:t>30.7?1:.72,squint:t>30.7?0:.35,tilt:t>30.7?0:.18,look:t>30.7?[-.1,-.8]:[-.15,-.1],hy:-.1,hp:.02,ear:t>30.7?.3:-.5,tw:t*3};cat.pose(c);
    d=t<27.3?[-.35,.05,1.5]:nose([0,0,.02]);n=[-.8,0,.6];
    S=t<27?[24.4,27,[2.5,2.62,.75],[2.72,2.42,-1.9],[2.6,2.55,.35],[2.72,2.44,-1.9],38]:[27,34,[3.5,2.9,5.0],[3.5,2.62,-1.9],[3.5,2.8,4.4],[3.5,2.6,-1.9],40]}
  // gerald
  const act=t>27.4&&t<30.5;const gy=t<27?(-.15-.25*Math.sin(t*.8)):act?lerp(-.35,-1.9,seg(t,27.5,27.9)):-.25;const back=t>30.5?1:0;const fp=[act?Math.sin(t*2)*.06:-.02,-.02+Math.sin(t*2.2)*.03,.05];fish.pose({pos:fp,yaw:t<27?-.75:act?lerp(-.35,-1.45,seg(t,27.5,27.9)):-.45,t,sc:.62,wave:0,look:act?[Math.sin(t*4)*.7,.8]:t>24.4&&t<27?[0,0]:[.4,.1],open:act?1:t>30.6?.6:blink(t,1.1)>.5?.75:.1,tilt:0,pitch:0,sp:act?1.8:1});
  const pp=act?[-.25,-.36,-.28]:[.26,-.17,.27];ptr.position.set(...pp);const tip=V(...BP).add(V(...pp));
  dot.visible=!!on;dl.intensity=on?2.2:0;const D=V(...d);dot.position.copy(D).addScaledVector(V(...n),.012);dd.lookAt(D.clone().addScaledVector(V(...n),1).add(V(0,n[1]>.9?.0:0,.0001)));dg.scale.setScalar(.6+.08*Math.sin(t*40));dl.position.copy(D).addScaledVector(V(...n),.3);
  ptr.lookAt(D);ptr.rotateY(-Math.PI/2);const bo=(t>21?seg(t,20.7,21.6):0)*on;beam.visible=bo>.01;if(beam.visible){const s=tip.clone().add(D.clone().sub(tip).normalize().multiplyScalar(.18));beam.position.copy(s).lerp(D,.5);beam.scale.set(1,s.distanceTo(D),1);beam.quaternion.setFromUnitVectors(V(0,1,0),D.clone().sub(s).normalize());beam.material.opacity=.42*bo}
  bub.forEach((b,i)=>{const u=((t*.6+i*.29)%1);b.visible=act;b.position.set(.15+Math.sin(i*9+t*3)*.06,lerp(0,.42,u),.12);b.scale.setScalar(.4+u*.8)});
  dust(t);shots(cam,t,[S]);if(t>13.95&&t<14.3){const s=shake(t,.04*(14.3-t)/.35);cam.position.y+=s[1]}
});
