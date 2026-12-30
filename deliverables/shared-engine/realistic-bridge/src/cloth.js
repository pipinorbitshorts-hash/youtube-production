import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,rng,shake,bursts} from './common.js';import {kitchen,wood} from './set.js';import {makeHand} from './hand.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;const Y=15.0,S0=18.6,S1=26.4;
const K=setup({dur:33.6,env:.42,exposure:1,captions:[
 {t0:0,t1:2.6,s:'Pull the cloth,\n*keep* the dishes?',size:104},
 {t0:2.9,t1:4.9,s:'First, nice and *slow*',size:92},
 {t0:7.5,t1:9.4,s:'They *came along*\nfor the ride',size:104},
 {t0:9.8,t1:11.1,s:'Now *fast*',size:140},
 {t0:11.3,t1:14.9,s:'*Stay* or *smash?*',size:116},
 {t0:15.9,t1:17.9,s:'They *barely moved!*',size:100},
 {t0:18.5,t1:21.1,s:'The cloth *drags* them\nwith friction',size:92},
 {t0:21.4,t1:23.7,s:'But only for about\na *tenth* of a second',size:88},
 {t0:24.0,t1:26.5,s:'*Too short* to\nget them going',size:104},
 {t0:27.3,t1:29.6,s:'Practice with\n*plastic* cups',size:112},
 {t0:31.6,t1:33.6,s:'*Trust me.*',size:140}]});
const {scene,cam,sun,text}=K;const kt=kitchen(scene,{tileA:['#c4694f','#cf7760','#b95f47'],grout:'#f3e2d4',counter:'#c9a078',zWall:-5});kt.counter.position.y=-4.2;scene.background=new THREE.Color('#c25b8a');sun([-4,10,8],2.8,'#fff3df',7);scene.add(new THREE.HemisphereLight('#fff','#b08a90',.9));
// table
const ZF=1.35,ZB=-1.55;{const wm=mat('#fff',{map:wood(),roughness:.5,name:'table'});box(4.6,.2,ZF-ZB+.06,.04,wm,[0,-.13,(ZF+ZB)/2-.03],scene);for(const x of[-1.95,1.95])for(const z of[ZB+.25,ZF-.3])cyl(.13,.1,3.6,mat('#a9683a',{name:'leg',roughness:.6}),[x,-2.0,z],scene)}
// the cloth: a strip that runs over the table and round the front edge, slid along by D
const CW=3.0,HANG=1.05,TOPL=2.62,RC=.1;const NU=150,NV=24;const geo=new THREE.PlaneGeometry(1,1,NV,NU);const ct=tex(512,512,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='rgba(38,120,220,.55)';for(let i=0;i<8;i+=2){c.fillRect(i*64,0,64,h);c.fillRect(0,i*64,w,64)}});ct.wrapS=ct.wrapT=THREE.RepeatWrapping;const cl=mesh(geo,new THREE.MeshStandardMaterial({name:'gingham',map:ct,roughness:.9,side:THREE.DoubleSide}),null,scene);cl.frustumCulled=false;const LEN=TOPL+HANG;
// point at path distance s from the table's front edge (negative = on the table); a = angle the free end leaves at, 0 straight out, PI/2 straight down
function path(s,a){if(s<0)return[.012,ZF+s];const arc=RC*a;if(s<arc){const q=s/RC;return[.012-RC*(1-Math.cos(q)),ZF+RC*Math.sin(q)]}const r=s-arc;return[.012-RC*(1-Math.cos(a))-Math.sin(a)*r,ZF+RC*Math.sin(a)+Math.cos(a)*r]}
function setCloth(D,a,t,wav){const p=geo.attributes.position,u=geo.attributes.uv;let i=0;for(let j=0;j<=NU;j++){const m=j/NU*LEN,s=m-TOPL+D;const[y,z]=path(s,a);for(let k=0;k<=NV;k++,i++){const x=(k/NV-.5)*CW;const h=s>.05?Math.sin(x*5.2+1)*.05*clamp((s-.05)*1.5)*(a/(PI/2)):0;const w=s<0?wav*Math.abs(Math.sin(m*9+x*2.2+t*20))*.05:0;p.setXYZ(i,x*(1-.12*clamp(s)*(1-a/(PI/2))),y+w+(s>0&&a<1?Math.sin(m*6-t*24)*.03*wav:0),z+h);u.setXY(i,x/1.6,m/1.6)}}p.needsUpdate=true;geo.computeVertexNormals();return path(HANG+D,a)}
// dishes
const D_=[];const dish=(g,x,z,o={})=>{scene.add(g);D_.push({g,x,z,h:o.h||.5,c:o.c||'#fff',w:o.w||1})};const chin=mat('#fbfdff',{name:'china',roughness:.2}),lathe=(pts,m,par,y=0)=>{const q=mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),64),m,[0,y,0],par);m.side=2;return q};
{const g=new THREE.Group();lathe([[0,.02],[.4,.02],[.5,.05],[.78,.13],[.8,.15],[.77,.15],[.5,.075],[0,.06]],chin,g);const r=mesh(new THREE.TorusGeometry(.66,.018,8,64),mat('#ff5d73'),[0,.115,0],g);r.rotation.x=PI/2;lathe([[0,.1],[.22,.1],[.42,.26],[.5,.45],[.47,.45],[.38,.27],[.2,.14],[0,.14]],mat('#ffd23f',{name:'bowl',roughness:.25}),g);for(const[x,z,c]of[[-.14,.08,'#ff4d4d'],[.16,.05,'#ff9d2e'],[0,-.14,'#7ed957']])sph(.19,mat(c,{name:'fruit'+c,roughness:.25}),[x,.42,z],g);dish(g,-.1,-.15,{h:.5,c:'#fff'})}
{const g=new THREE.Group();const gm=new THREE.MeshStandardMaterial({name:'glass',color:'#e9fbff',transparent:true,opacity:.3,roughness:.05,depthWrite:false,side:2});const wr=y=>lerp(.21,.27,y/.8),o=[[0,.012],[.2,.012],[.21,.03]],n=[];for(let k=1;k<=10;k++)o.push([wr(.8*k/10),.8*k/10]);o.push([.262,.812],[.25,.8]);for(let k=10;k>=1;k--)n.push([wr(.07+.73*k/10)-.02,.07+.73*k/10]);const a=lathe(o.concat(n,[[.17,.06],[0,.06]]),gm,g);a.renderOrder=5;a.castShadow=false;const q=lathe([[0,.063],[.185,.075],[wr(.58)-.021,.58],[0,.58]],mat('#ff9d1f',{name:'oj',transparent:true,opacity:.92,roughness:.15}),g);q.castShadow=false;dish(g,.95,.45,{h:.4,c:'#ffb84d'})}
{const g=new THREE.Group();lathe([[0,.02],[.2,.02],[.27,.12],[.3,.42],[.275,.42],[.24,.14],[0,.07]],mat('#5cc9b5',{name:'mug',roughness:.25}),g);const h=mesh(new THREE.TorusGeometry(.13,.035,10,28),mat('#5cc9b5',{name:'mug',roughness:.25}),[-.34,.24,0],g);cyl(.262,.262,.02,mat('#5b341c',{name:'coffee',roughness:.2}),[0,.35,0],g);dish(g,-.95,.6,{h:.25,c:'#5cc9b5'})}
{const g=new THREE.Group();lathe([[0,.02],[.18,.02],[.25,.2],[.12,.5],[.15,.62],[.13,.62],[.1,.5],[0,.1]],mat('#8f6fe0',{name:'vase',roughness:.2}),g);const st=cap(.018,.5,mat('#4caf50'),[.0,.82,0],g);for(let i=0;i<7;i++){const a=i*PI*2/7;const p=sph(.09,mat('#fff',{name:'petal',roughness:.6}),[Math.cos(a)*.13,1.12+Math.sin(a)*.13,.02],g);p.scale.z=.4}sph(.08,mat('#ffd23f'),[0,1.12,.05],g);dish(g,.75,-.75,{h:.5,c:'#8f6fe0'})}
const hand=makeHand('#3aa0ff');scene.add(hand.g);hand.g.rotation.order='YXZ';
const FALL=i=>D_[i];const SL=t=>kf(t,[[3.3,0],[4.0,.12],[7.4,2.75,'lin']]);const tAt=d=>4.0+(d-.12)/(2.75-.12)*3.4;D_.forEach(d=>{d.tf=tAt(ZF-d.z+.02)});
const floor=-3.7,TF=Math.sqrt(-floor/4.9*1.0);const smash=(t,x,z,c)=>({t,p:[x,-2.35,z],n:26,v:2.2,up:2.6,size:.09,life:.8,g:4,c});
const evs=D_.map(d=>smash(d.tf+.72,d.x,ZF+.8,d.c)).concat([smash(31.5,.95,ZF+.7,'#ffb84d')]);const bs=[...new Set(evs.map(e=>e.c))].map(c=>bursts(scene,evs.filter(e=>e.c===c),c,{cast:true}));
// friction arrows
const arr=D_.slice(0,3).map(()=>{const g=new THREE.Group();scene.add(g);const m=new THREE.MeshBasicMaterial({color:'#ffd23f',depthTest:false,transparent:true});m.side=2;const s=new THREE.Shape();[[-.07,0],[-.07,-.3],[-.19,-.3],[0,-.56],[.19,-.3],[.07,-.3],[.07,0]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const a=mesh(new THREE.ShapeGeometry(s),m,null,g);a.rotation.x=-PI/2;a.renderOrder=20;a.castShadow=false;return g});
window.hud=(c,t)=>{c.save();c.globalAlpha=.8;c.font='34px Lilita';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='rgba(40,10,30,.75)';c.strokeText('animated model',540,1690);c.fillStyle='#fff';c.fillText('animated model',540,1690);c.restore();
 if(t>11.95&&t<14.95){const n=3-Math.floor(t-11.95),k=(t-11.95)%1;text(String(n),540,560,lerp(230,180,Math.min(1,k*4)),'#ffd23f',Math.min(1,.7+k*3))}
 if(t>18.2&&t<26.9){const v=.1*clamp((t-S0)/(S1-S0));c.save();c.translate(540,1540);c.fillStyle='rgba(60,16,44,.92)';c.strokeStyle='#ffd23f';c.lineWidth=10;c.beginPath();c.roundRect(-330,-75,660,150,44);c.fill();c.stroke();c.textBaseline='middle';c.fillStyle='#fff';c.font='54px Lilita';c.textAlign='left';c.fillText('SLOW MOTION',-292,4);c.fillStyle='#ffd23f';c.font='76px Lilita';c.textAlign='right';c.fillText(v.toFixed(2)+' s',296,4);c.restore()}};
window.AUDIO={vo:[[.15,'c1'],[2.95,'c2'],[7.55,'c3'],[9.85,'c4'],[11.05,'c5'],[16.0,'c6'],[18.55,'c7'],[21.45,'c8'],[24.05,'c9'],[27.4,'c10']],music:[['sneaky',104,0,7.2,.55],['sneaky',120,9.8,14.9,.6],['happy',126,15.6,18.0,.7],['dreamy',88,18.2,26.6,.55,false],['happy',112,27.0,30.6,.5]],ev:[[.3,'whoosh',.4],[.42,'bellhi',.5],[.5,'click',.5],[.62,'click',.4],[3.3,'creak',.35],[4.6,'creak',.3],...D_.flatMap(d=>[[d.tf,'chirpdown',.35],[d.tf+.72,'crunch',1],[d.tf+.73,'bell',.7],[d.tf+.8,'bellhi',.5]]),[7.5,'sad',.4],[9.6,'whoosh',.5],[11.95,'click',.8],[12.95,'click',.8],[13.95,'click',.8],[14.95,'bell',.5],[Y,'whooshlong',1],[Y+.02,'snap',.9],[Y+.15,'click',.7],[Y+.25,'bellhi',.4],[Y+.4,'click',.4],[16.0,'bells',.8],[18.2,'whoosh',.4],[18.7,'whooshlong',.4],[21.4,'pop',.35],[24.0,'pop',.35],[26.4,'snap',.6],[29.9,'click',.5],[30.0,'thud',.5],[30.2,'creak',.4],[30.8,'fall',.4],[31.5,'crunch',1],[31.52,'bell',.7],[31.6,'bellhi',.5],[32.1,'poplow',.5]]};
K.expose(t=>{bs.forEach(b=>b(t));
 const slow=t<9.6,rep=t>=18.2&&t<26.9,late=t>=26.9;let D=0,a=PI/2,wav=0,gone=false,hz,grip=1;
 const tug=t<2.6?.13*Math.exp(-Math.max(0,t-.15)*2.2)*Math.abs(Math.sin((t-.15)*12))*(t>.15?1:0):0;
 if(slow){D=t<3?tug:SL(t);a=lerp(PI/2,.25,ease.io(clamp((t-2.7)/.6)));gone=t>7.6&&false}
 else if(t<18.2){const u=clamp((t-Y)/.15);D=u*u*(TOPL+1.2)+Math.max(0,t-Y-.15)*14;a=lerp(PI/2,.12,ease.io(clamp((t-10.6)/.5)));wav=t>Y?1:0;gone=t>Y+.6}
 else if(rep){const u=clamp((t-S0)/(S1-S0));D=Math.pow(u,1.7)*(TOPL+.35);a=.12;wav=.45*clamp(u*4);if(t>S1)D+=(t-S1)*7;gone=t>S1+.45}
 else gone=true;
 cl.visible=!gone;const e=setCloth(D,a,rep?t*.12:t,wav);
 // hand holds the free end
 {const g=hand.g;g.visible=!(t>Y+.7&&t<18.2)&&!(late&&(t<29.3||t>30.9))&&!(t>8.6&&t<10.0);let x=0,y=e[0]+.02,z=e[1]-.12;g.rotation.set(.0,-PI/2+(t<14.9?.75:.35),0);hand.open(0);if(late){const q=ease.io(clamp((t-29.3)/.6)),w=ease.io(clamp((t-30.1)/.7));x=lerp(3.0,1.0,q)+w*2.4;y=lerp(1.6,.62,q)+w*1.2;z=.95+w*.6;g.rotation.set(0,-.55,0);x+=.12;hand.open(1)}else if(t<.35){z+=.0}else if(t>=8&&t<=8.6){y-=(t-8)*3;z+=(t-8)*4}else if(t>=10&&t<10.6){const q=1-ease.out((t-10)/.6);y-=q*1.5;z+=q*3}g.position.set(x,y,z)}
 // dishes
 D_.forEach((d,i)=>{let x=d.x,y=.02,z=d.z,rx=0,rz=0;const j=(q,A)=>t>q?A*Math.exp(-(t-q)*5)*Math.sin((t-q)*34+i):0;
  if(slow){const dd=t<3?tug*.6:D;z+=dd;rx=t<3?j(.35,.06):.012*Math.sin(t*17+i*2);if(t>d.tf){const u=t-d.tf;const v=.77;z=ZF+.02+v*u*1.15;y=.02-6.2*u*u;rx=Math.min(u*3.4,2.6);d.g.visible=u<.72}else d.g.visible=true}
  else{d.g.visible=true;const mv=.17;if(t<18.2){const u=ease.out(clamp((t-Y)/.32));z+=mv*u;rx=j(Y+.04,-.09);rz=j(Y+.08,.05);y-=.012*clamp((t-Y)/.15)}else if(rep){const u=clamp((t-S0)/(S1-S0));z+=mv*.55*u*u;rx=-.035*Math.sin(u*PI)*(1+.3*i);y-=.012*(t>S1?1:0)}else{z+=mv;y-=.012;if(i===1){ // the nudge that ruins it
    const q=clamp((t-30.0)/.55);z+=ease.out(q)*.62;const tip=t-30.62;if(tip>0){const u=Math.max(0,t-31.0);rx=Math.min(2.8,.5*(tip/.38)**2+u*4);z+=.25*clamp(tip/.38)+u*.9;y-=5.5*u*u+.03*clamp(tip/.38);d.g.visible=u<.62}else rx=j(30.0,.1)}}}
  d.g.position.set(x,y,z);d.g.rotation.set(rx,0,rz)});
 arr.forEach((g,i)=>{const d=D_[i];const s=ease.back(clamp((t-18.9-i*.15)/.3))*(1-clamp((t-23.8)/.3));g.visible=rep&&s>.01;g.position.set(d.x+(i===0?0:0),.03,d.z+(i===0?.82:.32)+.05*Math.sin(t*6));g.scale.setScalar(Math.max(.01,s))});
 const c=kf(t,[[0,[-1.0,2.9,6.6]],[2.6,[-1.5,2.8,7.4]],[4.0,[-2.4,2.6,8.8]],[7.4,[-2.6,2.3,9.4]],[9.59,[-2.2,2.3,9.0]],[9.6,[-.9,2.6,7.4]],[14.9,[-.4,2.4,6.6]],[15.0,[-.4,2.4,6.6]],[15.4,[-.2,2.5,7.6]],[17.9,[.8,2.4,6.4]],[18.19,[.8,2.4,6.4]],[18.2,[2.9,2.0,6.4]],[26.9,[2.2,2.0,6.0]],[26.91,[.3,2.6,7.2]],[29.5,[.5,2.6,7.4]],[31.4,[.8,2.4,7.8]],[33.6,[.6,2.3,7.2]]]);const l=kf(t,[[0,[0,.35,0]],[2.6,[0,.1,0]],[4.0,[0,-.6,.3]],[7.4,[0,-.8,.4]],[9.59,[0,-.7,.3]],[9.6,[0,.2,0]],[17.9,[0,.25,0]],[18.2,[.05,.2,.2]],[26.9,[.05,.2,.2]],[26.91,[0,.2,0]],[29.5,[.1,.2,0]],[31.4,[.15,-.2,0]],[33.6,[.1,.1,0]]]);
 const hit=D_.reduce((s,d)=>s+(t>d.tf+.72&&t<d.tf+.88?.03:0),0)+(t>Y&&t<Y+.25?.06:0)+(t>31.5&&t<31.7?.05:0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
