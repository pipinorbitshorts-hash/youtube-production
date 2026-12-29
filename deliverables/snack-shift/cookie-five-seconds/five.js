import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,face,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda} from './cast.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33,env:.42,exposure:1.02,captions:[
 {t0:0,t1:2.1,s:'Cookie hit\nthe *floor*',size:116},
 {t0:2.4,t1:4.4,s:'*Five seconds.* Go!',size:112,y:240},
 {t0:4.9,t1:6.9,s:'Slow motion *dive*',size:112,y:215},
 {t0:7.4,t1:9.0,s:'*So* close!',size:124,y:215},
 {t0:10.4,t1:12.5,s:'Oh no.\nThe *vacuum*',size:104,y:225},
 {t0:13.0,t1:14.9,s:'*Streeeetch*',size:136,y:210},
 {t0:17.75,t1:20.0,s:'One hundredth\n*to spare!*',size:108},
 {t0:20.6,t1:23.0,s:'Still *good!*',size:128},
 {t0:23.6,t1:25.2,s:'Well… *mostly*',size:112},
 {t0:26.2,t1:28.0,s:'“*Hi.*”',size:150},
 {t0:30.7,t1:33,s:'*Again?!*',size:150}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#33477f');const key=sun([-5,13,10],2.7,'#fff1d8',10);scene.add(new THREE.HemisphereLight('#eef2ff','#a9764d',.8));
const TOP=4;
// floor, cabinets, counter
{const t=tex(512,512,(c,w,h)=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++){c.fillStyle=(x+y)%2?'#f4e6d2':'#e2795f';c.fillRect(x*256,y*256,256,256)}c.strokeStyle='rgba(60,30,30,.18)';c.lineWidth=6;c.strokeRect(0,0,256,256);c.strokeRect(256,256,256,256)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(9,9);const f=mesh(new THREE.PlaneGeometry(32,32),mat('#fff',{map:t,roughness:.35}),[0,0,8],scene);f.rotation.x=-PI/2;f.castShadow=false}
{const m=mat('#3f63b5',{roughness:.45}),m2=mat('#4a72cb',{roughness:.45}),kn=mat('#ffd98a',{metalness:.6,roughness:.3});box(16,3.7,1.4,.05,m,[0,1.95,-.55],scene);box(16,.25,1.1,.02,mat('#24386d'),[0,.12,-.5],scene);for(let i=-3;i<=3;i++){const x=i*2.1+.0;box(1.95,2.35,.12,.06,m2,[x,1.6,.18],scene);box(1.6,1.95,.06,.05,m,[x,1.6,.23],scene);box(1.95,.7,.12,.06,m2,[x,3.25,.18],scene);sph(.09,kn,[x+.72,2.5,.32],scene);cap(.05,.5,kn,[x,3.25,.32],scene).rotation.z=PI/2}
 box(18,.24,3.2,.1,mat('#f6ead8',{roughness:.3}),[0,TOP-.12,-.95],scene);
 const w=tex(512,512,(c,w,h)=>{c.fillStyle='#8ea4dc';c.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=['#3f5596','#475fa5','#394d8a'][(x*3+y*5)%3];c.beginPath();c.roundRect(x*128+5,y*128+5,118,118,12);c.fill()}});w.wrapS=w.wrapT=THREE.RepeatWrapping;w.repeat.set(6,4);const q=mesh(new THREE.PlaneGeometry(36,24),mat('#fff',{map:w,roughness:.35}),[0,12,-2.5],scene);q.castShadow=false}
const PLX=1.35,PLZ=-.15;{cyl(.72,.45,.1,mat('#fff',{roughness:.2}),[PLX,TOP+.06,PLZ],scene);const r=mesh(new THREE.TorusGeometry(.62,.025,8,50),mat('#ff8fb0'),[PLX,TOP+.115,PLZ],scene);r.rotation.x=PI/2}
const D=donut(),G=gummy(),C=cookie(),S=soda();[D,G,C,S].forEach(s=>scene.add(s.g));
const rope=cyl(.045,.045,1,mat('#e8263f',{roughness:.35}),[0,0,0],scene);const setRope=(a,b)=>{const d=b.clone().sub(a);rope.scale.set(1,d.length(),1);rope.position.copy(a).addScaledVector(d,.5);rope.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())};
// vacuum
const vac=new THREE.Group();scene.add(vac);const spin=new THREE.Group();let led;{cyl(.95,.98,.3,mat('#2b2f3f',{roughness:.3}),[0,.24,0],vac);cyl(.88,.93,.06,mat('#4b5169',{roughness:.25,metalness:.3}),[0,.41,0],vac);cyl(.24,.26,.1,mat('#191c28',{roughness:.2}),[0,.47,0],vac);led=mesh(new THREE.TorusGeometry(.3,.03,8,40),new THREE.MeshBasicMaterial({color:'#ff3b4f'}),[0,.45,0],vac);led.rotation.x=PI/2;led.castShadow=false;spin.position.set(.78,.06,.62);vac.add(spin);for(let i=0;i<3;i++){const b=box(.62,.025,.05,.01,mat('#ffd23f'),[0,0,0],spin);b.rotation.y=i*PI*2/3;b.geometry.translate(.31,0,0)}for(const k of[-1,1]){const e=cap(.06,.14,new THREE.MeshBasicMaterial({color:'#ff3b4f'}),[k*.26,.24,.965],vac);e.rotation.z=k*.75;e.castShadow=false}}
// dust bunny lives on Cookie's back
const bun=new THREE.Group();scene.add(bun);const bm=mat('#a9a6b8',{roughness:1});for(let i=0;i<16;i++){const a=i*2.4,y=1-2*(i+.5)/16,r=Math.sqrt(1-y*y);sph(.12+.03*(i%3),bm,[Math.cos(a)*r*.2,y*.17,Math.sin(a)*r*.2],bun)}sph(.24,bm,null,bun);for(const k of[-1,1]){const e=cap(.055,.24,bm,[k*.11,.4,0],bun);e.rotation.z=-k*.2}const bf=face(bun,{y:.05,z:.29,s:.62,gap:.16});
const crumbs=bursts(scene,[{t:1.12,p:[0,.15,1.7],n:34,v:2.3,up:1.8,size:.075,life:.7,g:3},{t:17.6,p:[PLX,TOP+.2,.1],n:24,v:1.8,up:1.4,size:.06,life:.6,g:3},{t:29.55,p:[-1.1,.15,1.8],n:26,v:2.2,up:1.6,size:.07,life:.7,g:3}],'#e2a55a');
const dst=bursts(scene,[{t:1.13,p:[0,.1,1.8],n:18,v:1.5,up:.6,size:.1,life:.7},{t:24.0,p:[PLX,TOP+.6,.2],n:26,v:1.2,up:.9,size:.09,life:.9},...Array.from({length:9},(_,i)=>({t:14.9+i*.12,p:[-.6+i*.1,.1,2.3],n:6,v:1,up:.5,size:.06,life:.4}))],'#cfcbdc');
const conf=bursts(scene,[{t:17.75,p:[-.6,TOP+1.6,.5],n:55,v:2.6,up:2.6,size:.055,life:1.7,g:1},{t:17.76,p:[1.3,TOP+1.7,.5],n:55,v:2.3,up:2.9,size:.055,life:1.7,g:1}],'#ffd23f');
const clock=t=>t>=30.2?5-Math.max(0,t-30.9):kf(t,[[2.4,5],[4.4,4.45,'lin'],[7.4,3.6,'lin'],[9.6,3.0,'lin'],[12,2.0,'lin'],[15,.75,'lin'],[17.55,.01,'lin']]);
window.hud=(c,t)=>{if(t<2.2||(t>20.2&&t<30.2))return;const a=t<3?ease.back(clamp((t-2.2)/.3)):t>30?ease.back(clamp((t-30.2)/.3)):1-clamp((t-19.9)/.3);const v=clock(t),red=v<2||t>30;const won=t>17.6&&t<20.3;c.save();c.translate(540,1730);const p=Math.max(.01,.88*a*(won?1.12+.05*Math.sin(t*20):1+(red?.05*Math.max(0,Math.sin(t*13)):0)));c.scale(p,p);c.fillStyle='rgba(16,16,40,.9)';c.strokeStyle=won?'#6fe08a':red?'#ff4f5f':'#ffd23f';c.lineWidth=13;c.beginPath();c.roundRect(-215,-100,430,200,54);c.fill();c.stroke();c.fillStyle=won?'#6fe08a':red?'#ff6672':'#ffd23f';c.font='150px Lilita';c.textAlign='left';c.textBaseline='middle';c.fillText(v.toFixed(2),-150,8);c.restore()};
window.AUDIO={music:[['chase',122,2.4,4.6,.7],['dreamy',84,4.7,7.3,.7],['chase',128,9.4,12.8,.8],['chase',150,12.9,15.5,.95],['happy',126,17.75,23.2,.95],['sneaky',84,23.6,28.6,.65],['chase',140,30.6,33,.8]],ev:[[.05,'squeak',.6],[.12,'fall',.6],[1.1,'crunch',.9],[1.12,'thud',.9],[1.7,'chirpdown',.4],[2.4,'bellhi',.7],[2.9,'squeak',.4],[4.6,'boing',.6],[4.9,'whooshlong',.7],[6.2,'hum',.4],[7.35,'creak',.6],[7.6,'boing',.9],[8.1,'whoosh',.6],[9.0,'thud',.5],[10.2,'whoosh',.5],[10.5,'hum',.7],[10.8,'poplow',.5],[11.3,'whoosh',.5],[11.7,'hum',.75],[12.9,'hum',.85],[13.0,'creak',.7],[13.7,'creak',.8],[14.4,'creak',.9],[14.2,'hum',1],[15.0,'pop',.8],[15.05,'chirp',.6],[15.4,'whooshlong',.5],[15.75,'boing',1],[15.85,'whooshlong',.8],[17.6,'thud',.8],[17.62,'bell',.8],[17.75,'bells',.9],[18.4,'giggle',.5],[20.7,'chirp',.5],[23.4,'whoosh',.4],[23.7,'creak',.35],[24.0,'dust',.6],[25.0,'pop',.5],[26.2,'chirp',.7],[27.0,'boing',.4],[27.3,'soft',.5],[28.3,'giggle',.4],[28.5,'thud',.4],[28.6,'squeak',.6],[28.75,'fall',.7],[29.55,'crunch',.8],[29.57,'thud',.9],[30.2,'bellhi',.7],[31.4,'squeaklo',.5]]};
const FX=0,FZ=1.75;const place=(s,x,y,z,sc,o,rz=0,ry=0,sy=1)=>{s.g.position.set(x,y,z);s.g.scale.set(sc/Math.sqrt(sy),sc*sy,sc/Math.sqrt(sy));s.g.rotation.set(0,ry,rz);s.f.set(o)};
K.expose(t=>{crumbs(t);dst(t);conf(t);const T1=TOP;
 // clock-driven beats
 const dive=t>=4.6&&t<9.0,chain=t>=9.9&&t<17.6;const up=ease.in(clamp((t-15.7)/.25));const desc=ease.io(clamp((t-10.0)/1.0)),stretch=kf(t,[[12.9,1],[13.6,1.18],[14.0,1.2],[14.95,1.52],[15.6,1.5],[15.75,1.7],[15.95,1]]);
 const cel=t>17.7&&t<23.2;const lookC=x=>[clamp((FX-x)*.6,-.7,.7),-1];
 // Cookie
 let c={x:0,y:T1+.52,z:.45,rz:0,ry:0},co={open:1.2,look:[0,-.6],mw:.8,mh:1.4};
 if(t<1.1){const k=clamp(t/1.1);c.x=0;c.z=lerp(.6,FZ,Math.min(1,k*1.5));c.y=lerp(T1+.45,.52,k*k);c.rz=-k*PI*2}
 else if(t<15.0){const b=t-1.1;c={x:FX,y:.52+Math.max(0,Math.sin(clamp(b/.35)*PI))*.35,z:FZ,rz:Math.sin(b*14)*Math.exp(-b*4)*.4,ry:0};co=t<2.3?{open:b<.9?1.1:.8,look:[Math.sin(t*7)*.5,.2],mw:.9,mh:.5}:t<9.6?{open:1.15,look:[0,1],mw:1,mh:dive&&t>6.5&&t<7.6?1.5:.8}:{open:1.25,look:t>10.6?[-.95,.1]:[0,1],mw:.8,mh:1.4};if(t>11&&t<15){c.rz=Math.sin(t*36)*.03;if(t>13.4){const h=Math.abs(Math.sin((t-13.4)*5.9));c.y+=h*.22;co.look=[Math.sin(t*5)>0?-.9:0,.8]}}if(t>7.2&&t<7.6)c.y+=Math.sin((t-7.2)/.4*PI)*.12}
 const gBot=t=>1.0;
 if(t>=15.0&&t<15.75){const k=ease.out(clamp((t-15)/.35));c={x:FX,y:lerp(.6,1.0,k),z:FZ,rz:Math.sin(t*12)*.12,ry:0};co={open:1.3,look:[t<15.5?-.8:.6,-.9],mw:.9,mh:1.5}}
 if(t>=15.75&&t<17.6){const k=(t-15.75)/1.85;c={x:lerp(FX,PLX,ease.io(k)),y:lerp(1.0,T1+.63,ease.out(clamp(k*1.6)))+Math.sin(k*PI)*2.0,z:lerp(FZ,PLZ+.1,k),rz:-k*PI*4,ry:0};co={open:1.2,look:[0,.5],mw:1.6,mh:1.5}}
 if(t>=17.6){const b=t-17.6;c={x:PLX,y:T1+.63+(cel?Math.abs(Math.sin((t-17.7)*7))*.22:0),z:PLZ+.1,rz:Math.sin(b*16)*Math.exp(-b*4)*.3,ry:0};co=cel?{open:1,look:[-.3,.1],mw:2.4,mh:1.5}:{open:blink(t),look:[-.8,0],mw:1.2,mh:.3};const q=ease.io(clamp((t-23.5)/.6))*(1-ease.io(clamp((t-28.0)/.5)));c.ry=q*PI*.86;if(t>28.6)co={open:1.25,look:[-.9,-.4],mw:.8,mh:1.4};if(t>30.6)co={open:.65,look:[-.7,-.9],mw:1,mh:.2}}
 place(C,c.x,c.y,c.z,1,co,c.rz,c.ry);
 // bunny
 C.g.updateMatrixWorld(true);bun.visible=t>1.15;{const j=t<26.9?0:clamp((t-26.9)/.5);const a=C.g.localToWorld(V(.0,.02,-.26)),b=V(.42,T1+.3,.25);bun.position.lerpVectors(a,b,j);bun.position.y+=Math.sin(j*PI)*.6;const pop=t>25?ease.back(clamp((t-25)/.25)):0;bun.rotation.set(0,j>=1?.1:C.g.rotation.y+PI,(1-j)*C.g.rotation.z+(t>27.4&&t<28.4?Math.sin(t*14)*.1:0));bun.scale.setScalar(lerp(.8,1,pop)*(t<17?.8:1));bf.g.visible=t>25;bf.g.scale.set(.62,.62*Math.max(.02,pop),.62);bf.set({open:blink(t+.6),look:t>28.7?[-.9,-.5]:t>27.4?[.3,.3]:[0,0],mw:t>26.1&&t<27?1.6:1.2,mh:t>26.1&&t<27?1.2:.5})}
 // Gummy
 let g={x:-.05,y:T1+.62,z:.25,rz:0,sy:1},go={open:blink(t+.7),look:lookC(0),mw:.8,mh:1.2};
 if(t<.35)go={open:1,look:[.2,0],mw:1.6,mh:.8};
 if(t>=2.4&&t<4.6){g.y+=Math.abs(Math.sin(t*9))*.08;go={open:1.1,look:[t<3.4?-.8:0,t<3.4?0:-1],mw:1.6,mh:.8};g.x=lerp(-.05,.0,1)}
 if(dive){const k=t<7.35?ease.io(clamp((t-4.6)/2.75)):1-ease.out(clamp((t-7.55)/1.0));const y=lerp(T1+.62,1.93,k)+Math.sin(k*PI)*(t<7.35?.9:.5);g={x:lerp(0,FX,k),y:y-(t>7.35&&t<7.55?.05*Math.sin((t-7.35)*30):0),z:lerp(.25,FZ,Math.min(1,k*2.2)),rz:Math.min(1,k*1.8)*PI*(t<7.35?1:1),sy:t>6.9&&t<7.6?1.08:1};go={open:1.2,look:[0,.9],mw:t<7.2?1.8:1,mh:1.4};if(t>8.55){const q=clamp((t-8.55)/.45);g={x:0,y:T1+.62+Math.sin(q*PI)*.4,z:.25,rz:PI*(1-q),sy:1};go={open:.8,look:[0,-1],mw:1,mh:.3}}}
 if(t>=9&&t<9.9)go={open:1,look:[.6,.2],mw:1.4,mh:.6};
 const SY=lerp(T1+.58,3.02,desc);if(chain){g={x:lerp(0,FX,desc),y:0,z:lerp(.25,FZ-.0,Math.min(1,desc*1.6)),rz:PI*Math.min(1,desc*1.4),sy:stretch};const topY=SY-.62;g.y=lerp(T1+.62,topY-.6*stretch,desc);go={open:t>14?.6:1.15,look:[0,.9],mw:1.2,mh:t>13?1.5:.8};if(t>=15.75){const k=(t-15.75)/1.7,q=clamp(k);const y0=2.45-.6*1.6;g={x:lerp(FX,.1,q),y:lerp(y0,T1+.62,ease.out(clamp(q*1.7)))+Math.sin(q*PI)*1.6,z:lerp(FZ,.2,q),rz:PI+q*PI*3,sy:lerp(1.5,1,clamp(q*5))};go={open:1.2,look:[0,.3],mw:2.2,mh:1.4}}}
 if(t>=17.45){g={x:.05,y:T1+.62+(cel?Math.abs(Math.sin((t-17.7)*7+1))*.25:0),z:.2,rz:0,sy:1};go=cel?{open:1,look:[.2,0],mw:2.4,mh:1.5}:{open:t>25&&t<28?1.15:blink(t+.7),look:t>28.7?[-.8,-.7]:[.9,.1],mw:t>25.2?.8:1.2,mh:t>25.2&&t<27.4||t>28.7?1.2:.4};if(t>23.2){g.x=-.35}}
 place(G,g.x,g.y,g.z,1,go,g.rz,0,g.sy);
 // Soda
 let s={x:.85,y:T1+.58,z:.1,rz:0},so={open:blink(t+1.2),look:lookC(.85),mw:.8,mh:t>1?1.1:.4};if(chain){s={x:lerp(.85,FX,Math.min(1,desc*1.8)),y:SY,z:lerp(.1,FZ-.05,Math.min(1,desc*1.8)),rz:PI*Math.min(1,desc*1.6)};so={open:1.1,look:[0,.9],mw:1,mh:t>13?1.4:.7};if(t>=15.75){const q=clamp((t-15.75)/1.5);s={x:lerp(FX,-.65,q),y:lerp(3.02,T1+.58,ease.out(clamp(q*1.7)))+Math.sin(q*PI)*1.3,z:lerp(FZ,-.2,q),rz:PI-q*PI*3};so={open:1.2,look:[0,.2],mw:2,mh:1.4}}}if(t>=17.25){s={x:t>17.6?-.68:-.65,y:T1+.58+(cel?Math.abs(Math.sin((t-17.7)*7+2))*.25:0),z:-.2,rz:0};so=cel?{open:1,look:[.3,0],mw:2.2,mh:1.4}:{open:t>28.7?1.2:blink(t+1),look:t>28.7?[-.8,-.6]:[.9,.1],mw:.9,mh:t>25.2&&t<27.4||t>28.7?1.2:.35};if(t>23.2)s.x=-.95}
 place(S,s.x,s.y,s.z,1,so,s.rz);
 // Donut
 let d={x:-1.35,y:T1+.58,z:.2,rz:0},dO={open:blink(t+2),look:lookC(-1.35)};if(dive){d.x=lerp(-1.35,-.95,clamp((t-4.4)*3));d.rz=.12*Math.sin(t*20)*(t>7&&t<7.8?1:.2)+.15;dO.look=[.5,-1]}if(chain&&t<16.2){const q=ease.io(clamp((t-9.7)/.4));d={x:lerp(-1.35,-.05,q),y:T1+.58,z:lerp(.2,.35,q),rz:Math.sin(t*(t>13?40:10))*.03};dO={open:t>13?.5:1.1,look:[0,-1]}}if(t>=16.2&&t<17.3){const q=ease.io(clamp((t-16.2)/.8));d.x=lerp(-.05,-1.4,q);d.z=lerp(.35,.2,q);dO.look=[.5,.9]}if(cel){d.y+=Math.abs(Math.sin((t-17.7)*7+3))*.25;dO={open:1,look:[.5,0]}}if(t>=23.2){d.x=-1.55;dO.look=[.9,.1];if(t>27.6&&t<28.5)d.y+=Math.abs(Math.sin((t-27.6)*7))*.25;if(t>=28.5){const k=clamp((t-28.5)/1.05);d.x=lerp(-1.55,-1.1,k);d.z=lerp(.2,1.85,Math.min(1,k*1.6));d.y=k<.2?T1+.58:lerp(T1+.58,.58,((k-.2)/.8)**2);d.rz=-k*PI*2;dO={open:1.25,look:[0,0]};if(k>=1){const b=t-29.55;d.y+=Math.max(0,Math.sin(clamp(b/.35)*PI))*.3;d.rz=Math.sin(b*14)*Math.exp(-b*4)*.4;dO={open:b<.8?1.2:.8,look:[Math.sin(t*3)*.3,b<.8?0:.9]}}}}
 place(D,d.x,d.y,d.z,1,dO,d.rz);
 // rope
 rope.visible=t>3.2&&t<9.2;if(rope.visible){D.g.updateMatrixWorld(true);G.g.updateMatrixWorld(true);setRope(D.g.localToWorld(V(.1,-.2,.25)),G.g.localToWorld(V(0,-.45,0)))}
 // vacuum
 vac.visible=t>10.2&&t<18;{const x=kf(t,[[10.3,-4.4],[12.6,-2.5,'lin'],[14.9,-1.15,'lin'],[15.6,.4,'lin'],[17.4,4.6,'lin']]);vac.position.set(x,Math.sin(t*50)*.006,FZ+.05);vac.rotation.y=.25;spin.rotation.y=-t*14;led.material.color.set(Math.sin(t*12)>0?'#ff3b4f':'#6b1420')}
 const cm=kf(t,[[0,[.1,3.7,8.5]],[.9,[0,1.7,7.0]],[2.1,[0,1.6,6.6]],[2.8,[0,3.3,13]],[4.4,[0,3.3,12.6]],[7.3,[.0,2.2,8.8]],[8.6,[0,3.3,12.4]],[10.2,[0,3.1,12.6]],[12.4,[-.15,2.6,11.6]],[15.0,[0,2.3,11.2]],[15.7,[0,2.3,11.2]],[16.3,[.1,4.4,12.6]],[17.6,[0,5.0,9.6]],[20.4,[0,5.0,9.2]],[23.2,[.3,4.9,8.2]],[24.2,[.75,4.8,6.6]],[26.8,[.75,4.8,6.4]],[28.3,[0,4.9,8.9]],[29.5,[-.2,3.2,12.6]],[33,[-.2,3.2,12.0]]]);
 const lk=kf(t,[[0,[0,3.6,0]],[.9,[0,1.2,1]],[2.1,[0,1.1,1]],[2.8,[0,2.75,0]],[4.4,[0,2.75,0]],[7.3,[0,1.9,1]],[8.6,[0,2.75,0]],[10.2,[0,2.7,0]],[12.4,[-.15,2.5,0]],[15.7,[0,2.35,0]],[16.3,[.1,4.0,0]],[17.6,[0,4.75,0]],[20.4,[0,4.75,0]],[23.2,[.3,4.7,0]],[24.2,[.8,4.65,0]],[26.8,[.75,4.65,0]],[28.3,[0,4.7,0]],[29.5,[-.2,2.75,0]],[33,[-.2,2.75,0]]]);
 const hit=[[1.1,.08],[15.75,.05],[17.6,.05],[29.55,.06]].reduce((a,[q,m])=>a+(t>q&&t<q+.18?m:0),0)+(t>13&&t<15?.012:0);const[sx,sy]=shake(t,hit,50);cam.position.set(cm[0]+sx,cm[1]+sy,cm[2]);cam.lookAt(lk[0]+sx,lk[1]+sy,lk[2])});
