import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,tex,blink,rng} from './common.js';
import {quad,blob,felt,V} from './animals.js';import {seg,shots,puffs,glow,woodTex} from './kit.js';
const K=setup({dur:33.5,env:.3,exposure:1,captions:[{t0:0,t1:2.6,s:'One *sunbeam*.\nTwo cats.'},{t0:2.7,t1:4.4,s:'*9:00 a.m.*'},{t0:5.0,t1:7.2,s:'Excuse me'},{t0:7.4,t1:9.8,s:'No. Excuse *me*'},{t0:10.0,t1:12.0,s:'*Noon*'},{t0:12.4,t1:17.8,s:'Totally *asleep*'},{t0:18.0,t1:20.4,s:'*4:00 p.m.*'},{t0:21.2,t1:24.6,s:'We do what\nwe *must*'},{t0:25.4,t1:27.8,s:'…oh'},{t0:28.2,t1:30.2,s:'*Click*',size:130},{t0:30.9,t1:33.6,s:'Room for\n*everyone*'}]});
const{scene,cam}=K;scene.background=new THREE.Color('#2b3350');const hemi=new THREE.HemisphereLight('#aebfe8','#5c4a48',1.0);scene.add(hemi);const fill=new THREE.DirectionalLight('#c3d2ff',.55);fill.position.set(3,6,8);scene.add(fill);
const wt=woodTex(1024,'#a8714a','#94603c');wt.repeat.set(3,3);const fl=mesh(new THREE.PlaneGeometry(20,20),mat('#fff',{map:wt,roughness:.55}),null,scene);fl.rotation.x=-Math.PI/2;
const WZ=-2.6;mesh(new THREE.PlaneGeometry(20,12),mat('#7fa08f',{roughness:.95}),[0,6,WZ],scene);box(20,.45,.12,.03,mat('#ece4d6'),[0,.22,WZ+.06],scene);
// framed paw picture, shelf with plant
const fr=mesh(new THREE.PlaneGeometry(1,1.25),mat('#fff',{map:tex(256,320,(c,w,h)=>{c.fillStyle='#f6ead2';c.fillRect(0,0,w,h);c.fillStyle='#d9734e';c.beginPath();c.ellipse(128,195,48,40,0,0,7);c.fill();for(const[x,y]of[[70,140],[105,105],[151,105],[186,140]]){c.beginPath();c.ellipse(x,y,17,23,0,0,7);c.fill()}})}),[1.75,3.9,WZ+.06],scene);box(1.14,1.39,.06,.03,mat('#6b4630'),[1.75,3.9,WZ+.02],scene);
// dog corner: bed and lamp
const BX=-1.35,BZ=-1.35;const bt=mesh(new THREE.TorusGeometry(.82,.2,18,48),felt('#c65b52',{fz:22}),[BX,.2,BZ],scene);bt.rotation.x=Math.PI/2;cyl(.8,.8,.16,felt('#f0dcc0',{fz:22}),[BX,.1,BZ],scene);
const LX=-2.0;cyl(.26,.3,.07,mat('#3a3140'),[LX,.03,-2.2],scene);cyl(.03,.03,2.5,mat('#3a3140'),[LX,1.25,-2.2],scene);const shM=mat('#e9cfa0',{emissive:'#ffb050',emissiveIntensity:0,side:THREE.DoubleSide});const sh=cyl(.28,.5,.6,shM,[LX,2.65,-2.2],scene,true);sh.castShadow=false;const lampL=new THREE.PointLight('#ffb765',0,7.5,1.3);lampL.position.set(LX+.35,2.3,-1.5);lampL.castShadow=true;lampL.shadow.mapSize.set(1024,1024);lampL.shadow.radius=6;lampL.shadow.bias=-.002;lampL.shadow.normalBias=.04;scene.add(lampL);
const sw=cyl(.09,.1,.06,mat('#ff5a5a',{roughness:.3}),[-.62,.04,-.42],scene);
// ottoman and cushion
const ot=new THREE.Group();ot.position.set(.75,0,-1.7);scene.add(ot);cyl(.62,.62,.5,felt('#5d78c9',{fz:20}),[0,.38,0],ot);for(let i=0;i<3;i++)cyl(.05,.04,.16,mat('#4a3226'),[Math.cos(i*2.1)*.42,.07,Math.sin(i*2.1)*.42],ot);const cus=[0,1].map(i=>{const c=blob([{c:[0,0,0],r:[.6,.17,.55]}],{res:.05,m:felt(['#ffd05a','#ff8f7a'][i],{fz:20}),parent:scene});return c});
// sunlight: projected window
const cv=document.createElement('canvas');cv.width=cv.height=512;const cc=cv.getContext('2d');const ct=new THREE.CanvasTexture(cv);ct.colorSpace=THREE.SRGBColorSpace;const sun=new THREE.SpotLight('#ffd489',26,0,.3,0,0);sun.position.set(-2.4,8.2,8.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.near=2;sun.shadow.camera.far=22;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;sun.map=ct;scene.add(sun,sun.target);
const drawBeam=(w,h,a)=>{cc.filter='none';cc.fillStyle='#000';cc.fillRect(0,0,512,512);if(a<=0)return;cc.filter='blur(4px)';cc.fillStyle=`rgba(255,255,255,${a})`;const W_=w*512,H_=h*512;cc.fillRect(256-W_/2,256-H_/2,W_,H_);cc.fillStyle='#000';if(w>.22)cc.fillRect(256-7,0,14,512);cc.fillRect(0,256-7,512,14);ct.needsUpdate=true};
const dustM=new THREE.MeshBasicMaterial({color:'#ffe2a8',transparent:true,opacity:.75});const R=rng(3);const dust=[...Array(40)].map(()=>{const m=mesh(new THREE.SphereGeometry(.012,6,5),dustM,null,scene);m.castShadow=false;m.o=[R(),R(),R(),R()];return m});
const A=quad({base:'#f0913a'}),G=quad({base:'#939cab',dark:'#646c7c',light:'#f4f5f8',iris:'#ffbe2e'}),D=quad({style:'dog',collar:'#3f8dff',base:'#dba765'});for(const r of[A,G,D])scene.add(r.root);const SC=.74;
const pf=puffs(scene,[{t:.42,p:[-.35,.05,.6],n:12,v:1.1,up:1.0,g:3,floor:.03},{t:4.95,p:[.95,.05,.5],n:8,v:.9,up:.9,g:3,floor:.03}],'#e9ddd0',{r:.05});
K.expose(t=>{
  // beam centre on the floor, then up the wall
  const bx=kf(t,[[0,-.35],[2.6,-.35],[9.8,.62],[10,.35],[17.9,.45],[18,.7],[25,.8]]),wall=t>=18;const by=wall?kf(t,[[18,1.5],[20.6,1.9],[20.7,2.35],[24.6,2.95],[25.2,3.05]]):0,bz=wall?-1.7:t<10?.45:.35;sun.target.position.set(bx,by,bz);const a=t<25?1:1-seg(t,25,25.7);const W0=t<10?.42:t<18?kf(t,[[10,.3],[17,.17]]):.34;drawBeam(W0,t<18?.36:.26,a);sun.intensity=26*a;
  dust.forEach(m=>{const o=m.o;m.visible=a>.3;m.position.set(bx+(o[0]-.5)*1.4+Math.sin(t*.4+o[3]*9)*.12,by+((o[1]+t*.02)%1)*2.4-(wall?1:0),bz+(o[2]-.5)*1.2+.3)});
  const on=t>28.35;const li=on?1+.0*Math.sin(t*40):0;lampL.intensity=26*li;shM.emissiveIntensity=1.3*li;hemi.intensity=lerp(1.0,.55,seg(t,25,26))+.1*li;fill.intensity=lerp(.55,.25,seg(t,25,26));
  const land=(T)=>.18*Math.exp(-(t-T)*7)*Math.cos((t-T)*24);
  let g={sc:SC,tw:t*1.6,tu:.15,open:blink(t)},o={sc:SC,tw:t*1.6+2,tu:.15,open:blink(t,1.3)},d={sc:.8,pos:[BX+.05,.14,BZ-.05],yaw:.75,lie:1,open:0.02,head:[0,-.16+Math.sin(t*1.5)*.012,.06],hp:.12,hr:.08,tw:0,tu:.05,ear:.1,by:Math.sin(t*1.5)*.012};
  if(t<10){// morning shuffle
    const f=t<.42?(1-ease.in(t/.42))*1.15:0;const L1=seg(t,.9,1.4);
    // orange: middle, later scoots right with bumps
    const oX=kf(t,[[0,.05],[6.6,.05],[6.95,.3],[7.6,.3],[7.95,.52],[8.8,.52],[9.1,.72]]);const hop=(a)=>t>a&&t<a+.35?Math.sin((t-a)/.35*Math.PI)*.1:0;
    Object.assign(o,{pos:[oX,f+hop(6.6)+hop(7.6)+hop(8.75),.45],yaw:-.12,lie:L1,open:t<1?1:.55+.0*t,look:[0,0],sq:t>.42&&t<1.2?land(.42):0,tw:t*2});
    const w1=seg(t,3.3,4.6,'lin'),gX=kf(t,[[0,-.72],[3.3,-.72],[4.6,1.05],[6.85,1.05],[7.1,1.2],[7.9,1.2],[8.15,1.32],[9.05,1.32],[9.3,1.42]]);const wk=w1>0&&w1<1;
    Object.assign(g,{pos:[gX,f*1.05+(t>6.85&&t<7.1||t>7.9&&t<8.15||t>9.05&&t<9.3?.05:0),wk?.45-Math.sin(w1*Math.PI)*1.0:.45],yaw:wk?Math.PI/2+(w1-.5)*-1.3*1:t>=4.6?lerp(.9,-.15,seg(t,4.6,4.95)):.12,walk:wk?t*2.2:null,lie:t<3.0?L1:t<3.3?1-seg(t,3,3.3):t>4.95?seg(t,4.95,5.3):0,open:t<1?1:.55,sq:t>.42&&t<1.2?land(.42):t>5.3?land(5.3)*.6:0});
    if(t>5.0&&t<7.3){o.look=[.0,0];o.open=t>6.2?1:.55;o.hy=0}if(t>2.6&&t<3.3){g.hp=.25;g.look=[0,-.8];g.open=1}
    if(t>6.9){g.open=1;g.look=[-.8,0];g.tilt=.25;g.squint=.3}if(t>7.3){o.look=[0,.3]}
  }else if(t<18){// stack
    const br=Math.sin(t*2.1)*.012;const pk=(a,b)=>t>a&&t<b;Object.assign(o,{pos:[.4,0,.35],yaw:.45,lie:1,by:br,open:pk(12.9,14.0)||pk(15.9,16.7)?.7:.03,look:[-.2,.9],sq:.06,head:[0,-.13,.05],hp:.05});
    Object.assign(g,{pos:[.4,.44+br,.27],yaw:.62,lie:1,open:pk(14.2,15.4)||pk(16.3,17.2)?.7:.03,look:[.2,-.9],head:[0,-.1,.03],hp:.1,feet:{0:[-.2,-.12,.66],1:[.2,-.12,.66],2:[-.42,-.18,-.2],3:[.42,-.18,-.2]}});
  }else if(t<28.2||t<28.2){// climbing the light
    const s2=t>=20.7;const bh=s2?1.02:.66;const lookEach=seg(t,26.1,26.5);const up=1-lookEach;const wob=s2?Math.sin(t*3.1)*.035:Math.sin(t*2)*.012;
    Object.assign(o,{pos:[.8,bh,-1.62],yaw:-.12,sit:s2?0:1,open:t<25.3?.04:1,hp:lerp(s2?-.42:-.55,-.65,lookEach),hr:lookEach*.12,look:[0,lookEach*.9],roll:wob,tu:.5});if(s2&&t<25.5)o.feet={};
    const gy=s2?bh+.72:bh+.0;Object.assign(g,s2?{pos:[.8+wob*1.6,bh+.76,-1.66],yaw:.2,sit:.0,open:t<25.3?.04:1,hp:lerp(-.62,.75,lookEach),look:[0,-lookEach*.8],roll:-wob*1.5,tu:.9,by:Math.max(0,Math.sin(t*1.4))*.03}:{pos:[-.28,0,-1.35],yaw:.3,sit:1,open:.04,hp:-.6,head:[0,.04,0]});
  }
  cus.forEach((c,i)=>{c.visible=t>=20.7&&t<28.2;c.position.set(.77+(i?.04:0),.75+i*.23,-1.68);c.rotation.y=i*.6});ot.visible=t>=18&&t<30.5;
  if(t>=27.4){const p=seg(t,27.5,28.2);d.open=t<30.4?1:.03;d.head=[0,-.05*(1-p)-.05,.05];d.hp=lerp(.1,.2,p);d.hr=0;d.look=t<28.7?[.2,-.5]:[.4,.2];if(t<30.4){const pr=seg(t,28.05,28.32);d.feet={1:[.35,lerp(.22,-.08,pr),lerp(.8,1.0,p)]};d.mouth=t>28.8?.5:0;d.tw=t*(t>28.6?14:2);d.tu=.4;d.hy=t>28.7?.25*seg(t,28.7,29):0}}
  if(t>=28.2&&t<30.4){Object.assign(o,{pos:[.68,0,-1.2],yaw:-1.1,sit:1,open:1,look:[0,.2],pu:.8,hr:t>29.2?.15*seg(t,29.2,29.5):0});Object.assign(g,{pos:[1.0,0,-.05],yaw:-1.35,sit:1,open:1,look:[0,.2],pu:.8,hr:t>29.4?-.15*seg(t,29.4,29.7):0})}
  if(t>=30.4){const br=Math.sin(t*1.7)*.014;Object.assign(d,{pos:[BX+.1,.14,BZ],yaw:.45,by:br,hr:.05,hy:0,feet:undefined,mouth:0,tw:t*3,tu:.1,head:[0,-.14,.05],hp:.1});delete d.feet;Object.assign(o,{pos:[BX+.95,.05,BZ+.55],yaw:-.55,lie:1,open:.03,hp:.08,hr:-.12,head:[0,-.12,.04],by:br});Object.assign(g,{pos:[BX+.05,.72+br*1.5,BZ-.12],yaw:.75,lie:1,open:.03,hp:.12,head:[0,-.12,.04],feet:{0:[-.2,-.15,.62],1:[.2,-.15,.62],2:[-.42,-.2,-.2],3:[.42,-.2,-.2]}})}
  A.pose(o);G.pose(g);D.pose(d);sw.scale.y=t>28.28&&t<28.6?.4:1;pf(t);
  shots(cam,t,t<10?[[0,1.6,[.1,1.6,6.6],[.05,.75,.2],[.1,1.8,7.6],[.1,.85,0],40],[1.6,10,[.1,1.8,7.6],[.1,.85,0],[.45,1.8,7.6],[.45,.85,0],40]]:t<18?[[10,18,[.5,1.25,6.0],[.35,.8,.2],[.5,1.2,4.7],[.4,.85,.2],40]]:t<20.7?[[18,20.7,[.5,1.9,6.6],[.35,1.35,-1.7],[.5,1.9,6.2],[.35,1.4,-1.7],40]]:t<28.2?[[20.7,25,[.7,2.0,6.2],[.75,1.85,-1.7],[.7,2.1,5.6],[.78,2.05,-1.7],40]]:t<30.4?[[28.2,30.4,[.3,1.6,6.6],[-.45,.95,-1],[.2,1.6,6.2],[-.45,.95,-1],40]]:[[30.4,33.5,[-.6,1.7,4.4],[-.95,1.0,-1.2],[-.7,1.5,3.6],[-1.0,.95,-1.2],40]])});
