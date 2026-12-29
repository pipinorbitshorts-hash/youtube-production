import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,stand} from './pipchar.js';import {moon,Y} from './moon.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:34,env:.35,exposure:1.05,captions:[
 {t0:0,t1:2.3,s:"What ate\nPip's *flag?*",size:112},
 {t0:2.7,t1:5.0,s:'A baby\n*black hole*',size:112},
 {t0:5.6,t1:7.9,s:'Good *boy!*',size:128},
 {t0:8.4,t1:9.6,s:'*Fetch!*',size:140},
 {t0:10.2,t1:11.9,s:'Now bring it… *oh*',size:104},
 {t0:12.6,t1:16.9,s:'It is *still hungry*',size:112},
 {t0:17.8,t1:19.8,s:'Not the *EARTH!*',size:120},
 {t0:20.2,t1:22.2,s:'*Drop it.*',size:140},
 {t0:23.3,t1:25.3,s:'*BUUURP*',size:175},
 {t0:26.4,t1:28.8,s:'*Good* boy',size:128}]});
const {scene,cam,sun,text}=K;scene.background=starSky('#0b1030','#1b2a63','#4a63a8',27);sun([-6,12,9],3,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#b5c8ff','#5b3f86',.9));moon(scene);
const earth=scene.children.find(o=>o.isMesh&&o.position.z===-20);const E0=earth.position.clone();
const S=.9,H=FOOT*S,PX=-.75,PZ=.1;const pip=makePip();scene.add(pip.g);
// the pet
const pet=new THREE.Group();scene.add(pet);const core=mesh(new THREE.SphereGeometry(1,48,36),new THREE.MeshBasicMaterial({color:'#06030f'}),null,pet);const rim=mesh(new THREE.SphereGeometry(1.07,48,36),new THREE.MeshBasicMaterial({color:'#8d4bff',side:THREE.BackSide}),null,pet);rim.castShadow=false;
const disk=new THREE.Group();pet.add(disk);[['#ff9a3c',1.42,.1],['#ffd76a',1.62,.06],['#ff5fae',1.8,.045]].forEach(([c,r,w])=>{const m=mesh(new THREE.TorusGeometry(r,w,10,80),new THREE.MeshBasicMaterial({color:c}),null,disk);m.rotation.x=PI/2;m.scale.z=.5;m.castShadow=false});for(let i=0;i<14;i++){const a=i*2.4;const m=sph(.05+.02*(i%3),new THREE.MeshBasicMaterial({color:i%2?'#fff0b0':'#ffb0e0'}),[Math.cos(a)*(1.35+.045*(i%11)),0,Math.sin(a)*(1.35+.045*(i%11))],disk);m.castShadow=false}
const pf=face(pet,{y:.16,z:.86,s:2.3,gap:.17,dark:'#1b1030'});pf.wm.emissive.set('#fff');pf.wm.emissiveIntensity=.7;const mouth=mesh(new THREE.SphereGeometry(.2,24,16),new THREE.MeshBasicMaterial({color:'#ff6fae'}),[0,-.36,.9],pet);mouth.castShadow=false;
// everything it eats
const it={};const reg=(n,h,p,ry,b)=>{const o=new THREE.Group(),g=new THREE.Group();b(g);g.position.y=-h/2;o.add(g);scene.add(o);it[n]={o,h,home:V(p[0],Y(p[0],p[1])+h/2,p[1]),ry}};
reg('flag',1.9,[.75,-.2],0,g=>{cyl(.035,.035,1.9,mat('#e6ebf5',{metalness:.6,roughness:.3}),[0,.95,0],g);const f=box(.85,.52,.04,.02,mat('#ff8a2b',{roughness:.6}),[.44,1.6,0],g);const s=sph(.13,mat('#fff'),[.44,1.6,.02],g);s.scale.z=.3});
reg('ball',.46,[-.2,.6],0,g=>{sph(.23,mat('#ff4f7a',{roughness:.35}),[0,.23,0],g);const r=mesh(new THREE.TorusGeometry(.232,.03,10,40),mat('#fff'),[0,.23,0],g);r.rotation.x=.6});
reg('rock',.8,[1.75,-1.2],0,g=>{mesh(new THREE.IcosahedronGeometry(.48,1),mat('#9686c6',{roughness:.95,flatShading:true}),[0,.38,0],g)});
reg('chair',1.7,[-1.95,-1.9],.5,g=>{const m=mat('#ff8a4c',{roughness:.5});box(.95,.13,.9,.05,m,[0,.73,0],g);for(const x of[-.38,.38])for(const z of[-.35,.35])cyl(.055,.05,.7,m,[x,.35,z],g);for(const x of[-.38,0,.38])box(.12,.95,.09,.03,m,[x,1.2,-.42],g);box(.95,.2,.1,.05,m,[0,1.62,-.42],g)});
reg('barrel',1,[1.35,-3.0],0,g=>{cyl(.45,.45,.98,mat('#38b6c9',{roughness:.35}),[0,.5,0],g);for(const y of[.14,.5,.86]){const r=mesh(new THREE.TorusGeometry(.455,.04,10,44),mat('#1f7f94',{roughness:.4}),[0,y,0],g);r.rotation.x=PI/2}});
reg('dish',1.8,[-2.5,-4.6],.4,g=>{const w=mat('#eef2fa',{roughness:.3});cyl(.09,.3,1.1,w,[0,.55,0],g);const d=mesh(new THREE.SphereGeometry(.85,40,20,0,PI*2,0,PI*.36),mat('#eef2fa',{roughness:.3,side:THREE.DoubleSide}),[0,.75,-.15],g);d.rotation.x=PI+.9;d.position.set(0,1.75,.45);sph(.09,mat('#e8314a'),[0,1.45,.75],g)});
reg('rocket',3,[.7,-6.2],0,g=>{cap(.55,1.1,mat('#fff4e2',{roughness:.35}),[0,1.4,0],g);const r=mat('#e8314a',{roughness:.4});mesh(new THREE.ConeGeometry(.42,.7,32),r,[0,2.65,0],g);for(let i=0;i<3;i++){const a=i*PI*2/3+.5;const f=box(.12,.7,.5,.05,r,[Math.cos(a)*.55,.65,Math.sin(a)*.55],g);f.rotation.y=-a+PI/2}const w=cyl(.24,.24,.1,mat('#7fd3ff',{roughness:.1}),[0,1.75,.52],g);w.rotation.x=PI/2});
// things nobody remembers it eating
const extra={};const rx=(n,h,b)=>{reg(n,h,[0,0],0,b);extra[n]=1};rx('duck',.7,g=>{const y=mat('#ffd21f',{roughness:.22});sph(.3,y,[0,.27,0],g).scale.set(1.15,.8,.95);sph(.2,y,[.16,.58,.03],g);sph(.08,mat('#ff7a1f'),[.32,.55,.08],g).scale.set(1.3,.5,1)});rx('sock',.8,g=>{const m=mat('#ff6b8a',{roughness:.9});cap(.15,.35,m,[0,.5,0],g);const f=cap(.15,.25,m,[.14,.18,0],g);f.rotation.z=PI/2-.2;cyl(.165,.165,.12,mat('#fff',{roughness:.9}),[0,.78,0],g)});rx('cone',.8,g=>{mesh(new THREE.ConeGeometry(.28,.75,24),mat('#ff7a2b',{roughness:.5}),[0,.42,0],g);box(.65,.07,.65,.02,mat('#ff7a2b'),[0,.04,0],g);cyl(.13,.17,.14,mat('#fff'),[0,.45,0],g)});
const EAT={flag:.12,ball:9.35,rock:12.5,chair:13.4,barrel:14.3,dish:15.2,rocket:16.0};const DUR={flag:.75,ball:.3,rock:.5,chair:.6,barrel:.6,dish:.75,rocket:1.0};
const OUT={flag:[25.3,.95,-.75],rock:[23.35,2.05,-1.0],chair:[23.55,-2.1,-1.2],barrel:[23.75,1.75,-2.9],dish:[24.0,-2.5,-4.2],rocket:[24.35,.9,-6.2],ball:[24.75,1.45,.75],duck:[23.65,-1.6,.75],sock:[24.15,2.2,-.2],cone:[24.55,-.3,-2.2]};
const R=t=>{let r=.36;for(const n in EAT){const e=EAT[n]+DUR[n];r+=({flag:0,ball:.03,rock:.1,chair:.12,barrel:.13,dish:.15,rocket:.2}[n])*ease.back(clamp((t-e+.05)/.25))}if(t>23.2)r=lerp(r,.36,ease.io(clamp((t-23.3)/2.0)));if(t>22.2&&t<23.3)r*=1+.05*Math.sin(t*45)*clamp((t-22.2));return r};
const PP=t=>{const p=kf(t,[[0,[1.05,0,-1.0]],[2.4,[1.05,0,-1.0]],[4.2,[.75,0,.0]],[5.4,[.42,0,.25]],[8.7,[.45,0,.2]],[9.4,[1.45,0,-.9]],[9.7,[1.45,0,-.9]],[10.5,[.6,0,.1]],[12.2,[.85,0,-.2]],[25.3,[.85,0,-.2]],[26.6,[.42,0,.25]],[34,[.42,0,.25]]]);const r=R(t),gr=Math.max(0,r-.4);p[0]+=gr*.55;p[2]-=gr*1.3;const hop=t>2.6&&t<4.2?Math.abs(Math.sin((t-2.6)*6))*.25:t>26&&t<29?Math.abs(Math.sin(t*8))*.12:0;return V(p[0],Y(p[0],p[2])+r*1.15+.12+.06*Math.sin(t*2.4)+hop,p[2])};
const tr=bursts(scene,Object.entries(OUT).flatMap(([n,[t,x,z]])=>[{t:t+.95,p:[x,Y(x,z)+.1,z+.2],n:16,v:1.4,up:.7,size:.08,life:.6}]).concat([{t:7.35,p:[.0,.9,.5],n:12,v:1,up:.8,size:.05,life:.4}]),'#e2d8ff');const spit=bursts(scene,Array.from({length:12},(_,i)=>({t:23.3+i*.13+.003*i*i,p:[.85+.05*Math.sin(i*5),1.35+.05*Math.cos(i*7),.6],n:10,v:3.4,up:2.4,size:.07,life:.8,g:.8})),'#ffb0e0',{emissive:'#ff5fae',emissiveIntensity:.5});
const love=bursts(scene,[{t:27.2,p:[.2,1.7,.5],n:14,v:.9,up:1.6,size:.07,life:1.2,g:.2}],'#ff8fb0',{emissive:'#ff5f8a',emissiveIntensity:.4});
const F0=29.4,G0=31.3,G1=32.5;
window.hud=(c,t)=>{if(t<F0||t>G1+.05)return;const a=ease.back(clamp((t-F0)/.2)),k=clamp((t-G0)/(G1-G0));const p=PP(t).project(cam);const px=(p.x+1)/2*1080,py=(1-p.y)/2*1920;const words=[['Do *not* feed',0],['the *pet*',1]];words.forEach(([w,i])=>{const q=ease.in(clamp((k*1.35-i*.0-(1-i)*.3)/1.0));const x=lerp(540,px,q)+Math.sin(q*PI)*(i?160:-160),y=lerp(345+(i-.5)*125,py,q);c.save();text(w,x,y,116,'#fff',Math.max(.01,a*(1-q*.97)),q*(i?5:-5));c.restore()})};
window.AUDIO={music:[['sneaky',100,.9,5.0,.7],['happy',112,5.3,8.2,.8],['happy',126,8.3,9.6,.8],['chase',128,12.4,17.3,.8],['sneaky',84,20.2,22.2,.6],['happy',114,26.4,31.2,.85]],ev:[[.1,'whooshlong',.7],[.85,'pop',.7],[1.2,'squeaklo',.4],[2.7,'chirp',.5],[3.0,'boing',.35],[3.5,'boing',.35],[4.0,'boing',.35],[5.0,'chirp',.5],[5.7,'soft',.4],[6.1,'soft',.4],[6.5,'soft',.4],[6.75,'whoosh',.45],[6.8,'squeak',.5],[7.35,'pop',.9],[8.35,'whoosh',.6],[8.8,'whoosh',.4],[9.6,'pop',.8],[10.4,'chirp',.5],[11.0,'chirpdown',.45],[12.5,'whoosh',.6],[12.98,'pop',.7],[13.4,'whoosh',.6],[13.98,'pop',.8],[14.3,'whoosh',.6],[14.88,'poplow',.8],[15.2,'whooshlong',.6],[15.93,'poplow',.9],[16.0,'whooshlong',.7],[17.0,'thud',.9],[17.3,'hum',.6],[17.6,'rise',.5],[18.2,'squeak',.6],[18.6,'rise',.4],[20.2,'thud',.7],[20.25,'snap',.5],[21.0,'squeaklo',.5],[21.6,'sad',.5],[22.2,'roll',.6],[22.5,'hum',.7],[23.3,'zap',.3],[23.3,'fall',.8],[23.32,'splat',.9],[23.4,'thud',1],...Object.values(OUT).flatMap(([a])=>[[a,'poplow',.45],[a+.95,'thud',.55]]),[25.2,'boing',.4],[26.3,'snap',.4],[26.5,'chirp',.5],[27.2,'bells',.6],[28,'giggle',.5],[G0,'whooshlong',.7],[G0+.6,'whooshlong',.5],[32.3,'pop',.7],[32.5,'pop',.6],[33.0,'giggle',.4],[33.4,'chirp',.4]]};
K.expose(t=>{tr(t);spit(t);love(t);const pp=PP(t),r=R(t);
 // pet pose
 pet.position.copy(pp);pet.scale.setScalar(r);const lookP=(t>1.0&&t<9)||(t>10.2&&t<12.2)||(t>19.8&&t<23)||(t>25.6&&t<31);const ry=t>17.1&&t<19.8?.55:t>8.8&&t<9.6?.9:lookP?-.35:(t>12.4&&t<17?-.1:0);pet.rotation.set(0,ry,Math.sin(t*3)*.06);disk.rotation.set(.32+Math.sin(t*(t>26||t<9?9:3))*.12,t*2.2,0);const wag=(t>4.8&&t<8.5)||(t>10.2&&t<11.3)||t>26.2;if(wag)pet.rotation.z=Math.sin(t*16)*.13;
 let eat=0;for(const n in EAT){const e=EAT[n]+DUR[n];eat=Math.max(eat,clamp((t-EAT[n]+.15)/.2)*(1-clamp((t-e)/.12)))}const burp=t>23.25&&t<25.1;if(t>17.6&&t<20.0)eat=.75;if(t>G0&&t<G1)eat=Math.max(eat,.8);mouth.scale.set(1+eat*1.3+(burp?1.9+.25*Math.sin(t*50):0),(wag?.8:.42)+eat*2.0+(burp?2.0+.3*Math.sin(t*43):0),.5);if(t>20.3&&t<22.2)mouth.scale.set(.6,.25,.5);
 pf.set({open:burp?.25:eat>.3?1.2:t>20.3&&t<22.2?.75:t>22.2&&t<23.2?1.3:blink(t),look:t>17&&t<19.8?[.6,.9]:t>20.2&&t<22.2?[-.6,-.8]:lookP?[-.6,.5]:t>31?[0,1]:[-.2,.1]});
 // items
 for(const n in it){const q=it[n];let vis=!extra[n],p=q.home.clone(),s=V(1,1,1),rz=0,rot=q.ry;if(n==='ball'){vis=t>8.0;if(t<8.45){pip.g.updateMatrixWorld(true);p=V(PX+.55,1.7,.55)}else{const k=clamp((t-8.45)/.95);p=V(PX+.55,1.7,.55).lerp(V(1.5,1.1,-.9),k);p.y+=Math.sin(k*PI)*1.6;rz=-t*9}}
  const e=EAT[n];if(e!==undefined&&t>e){const k=clamp((t-e)/DUR[n]);const src=n==='ball'?p.clone():q.home;const kk=ease.in(k);p=src.clone().lerp(pp.clone().add(V(0,-.1*r,r*.8)),kk);p.y+=Math.sin(k*PI)*(n==='rocket'?1.4:.7);const sz=1-kk*.95;s.set(sz*(1-.4*Math.sin(k*PI)),sz*(1+.9*Math.sin(k*PI)),sz);rz+=kk*(n==='flag'?-2.5:4);if(k>=1)vis=false}else if(e!==undefined&&t>e-.5&&n!=='ball'&&n!=='flag'){p.x+=Math.sin(t*60)*.025;rz=Math.sin(t*50)*.03}
  const o=OUT[n];if(o&&t>o[0]){vis=true;const k=clamp((t-o[0])/.95);const land=V(o[1],Y(o[1],o[2])+q.h/2-(n==='rocket'?.0:0),o[2]);p=pp.clone().add(V(0,0,r*.8)).lerp(land,k);p.y+=Math.sin(k*PI)*(n==='rocket'?3.2:2.0);s.setScalar(lerp(.1,1,ease.out(clamp(k*1.6))));rz=(1-k)*9*(o[1]>0?-1:1);rot=q.ry;if(n==='sock'&&k>=1){rz=1.3;p.y-=.22}if(n==='chair'&&k>=1)rz=0;if(k>=1){const b=t-o[0]-.95;s.y*=1-Math.exp(-b*12)*.25*Math.cos(b*20)}}
  q.o.visible=vis;q.o.position.copy(p);q.o.scale.copy(s);q.o.rotation.set(0,rot,rz)}
 // Earth gets pulled
 {const k=t<17.6?0:t<20.2?ease.io(clamp((t-17.6)/2.2))*.52+Math.sin(t*40)*.004:.52*(1-ease.back(clamp((t-23.3)/.8)));const tgt=pp.clone();earth.position.lerpVectors(E0,V(1.3,4.1,-7),k);earth.scale.set(1-k*.25,1+k*.55,1-k*.2);earth.rotation.z=k*.6}
 // Pip
 stand(pip,t);let x=PX,y=0,ry2=.55,e=[blink(t+.5),1.2,.5,.6,-.2],hx=0,rx=0;
 if(t<2.5)e=t<.9?[1.12,1.2,1.35,.6,.4]:[1.12,.9,1.0,.8,-.2];if(t<.9){pip.aR.rotation.set(-1.4,0,.3);pip.aL.rotation.set(0,0,-1.6)}
 else if(t<5.2)e=[t<3.4?1.12:1,t<4?.9:1.8,t<4?.8:.6,.7,-.3];
 else if(t<8){ry2=1.0;const a=t<6.75?Math.sin(t*13)*.18:0;pip.aL.rotation.set(-1.15+a,0,.35);e=[blink(t),2.3,.9,.6,-.4];if(t>6.75&&t<7.35){x+=.1;pip.aL.rotation.set(-1.45,0,.4);rx=.12+Math.sin(t*50)*.03;e=[1.12,1.4,1.3,.6,-.5]}else if(t>=7.35){const u=clamp((t-7.35)/.3);x-=Math.sin(u*PI)*.25;e=[1.1,1.2,.5,.4,-.8]}}
 else if(t<8.6){ry2=.7;const u=clamp((t-8.3)/.22);pip.aR.rotation.set(lerp(-2.9,-.9,u),0,.2);e=[1,2.4,1.2,.6,.4]}
 else if(t<12.2){e=t<10.6?[1,2.2,1,.8,.2]:[t<11.2?blink(t):.75,1.1,.35,.6,-.3];if(t>9.9&&t<11)pip.aL.rotation.set(-1.2,0,.2)}
 else if(t<17.3){const a=[...Object.values(EAT)].filter(q=>q<t).length;ry2=.45;e=[1.12,1.1,1.35,(a%2?.9:-.9),.1];y=Math.max(0,Math.sin((t-12.4)*7))*.08;pip.aL.rotation.set(0,0,-1.9+Math.sin(t*14)*.3);pip.aR.rotation.set(0,0,1.9-Math.sin(t*14)*.3)}
 else if(t<20){ry2=.7;e=[1.12,1.8,1.35,.5,t<18.6?1:0];pip.aL.rotation.set(0,0,-2.7+Math.sin(t*18)*.25);pip.aR.rotation.set(0,0,2.7+Math.sin(t*18+1)*.25);y=Math.abs(Math.sin(t*10))*.12}
 else if(t<22.4){ry2=.95;e=[.55,1.3,.3,.6,-.1];pip.aR.rotation.set(-1.7+Math.sin(t*9)*(t<21.4?.22:0),0,-.1);pip.aL.rotation.set(0,0,-.9)}
 else if(t<25.6){ry2=.6;e=[1.12,1.2,1.35,.5,.6];rx=-.2;pip.aL.rotation.set(-1.0,0,-1.9);pip.aR.rotation.set(-1.0,0,1.9);x-=.12}
 else if(t<29.2){ry2=1.0;pip.aL.rotation.set(-1.15+Math.sin(t*13)*.18,0,.35);e=[blink(t),2.4,1.1,.6,-.4]}
 else{ry2=t<G0?.25:.75;e=t<G0?[blink(t),2.2,.9,0,0]:t<33?[1.12,1.2,1.3,.4,.9]:[.8,1.2,.35,.6,-.3]}
 pip.g.scale.setScalar(S);pip.g.position.set(x,Y(x,PZ)+H+y,PZ);pip.g.rotation.set(rx,ry2,0);pip.expr(...e);
 const c=kf(t,[[0,[.15,1.9,6.6]],[2.4,[.1,1.9,6.6]],[4.4,[-.1,1.8,6.2]],[8.0,[-.1,1.8,6.0]],[8.8,[.1,2.0,7.4]],[12.0,[0,2.0,7.0]],[13,[0,2.3,8.6]],[16.4,[0,2.5,9.4]],[17.6,[0,2.5,9.6]],[19.8,[.3,2.6,10]],[20.6,[.4,2.4,9.2]],[22.6,[.4,2.4,8.9]],[23.4,[0,2.5,9.6]],[25.6,[0,2.5,9.6]],[27,[.05,1.9,7.2]],[31,[.05,1.9,7.2]],[34,[.0,1.9,6.6]]]);const l=kf(t,[[0,[.15,1.45,0]],[2.4,[.1,1.4,0]],[4.4,[-.1,1.3,0]],[8,[-.1,1.3,0]],[12,[0,1.4,0]],[13,[0,1.7,0]],[17.6,[0,2.0,0]],[19.8,[.3,2.0,0]],[20.6,[.4,1.7,0]],[22.6,[.4,1.7,0]],[23.4,[0,2.0,0]],[25.6,[0,2.0,0]],[27,[.05,1.45,0]],[34,[0,1.45,0]]]);
 const[sx,sy]=shake(t,burp?.05:t>17.6&&t<20?.018:t>22.2&&t<23.3?.02:0,45);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2]);cam.updateMatrixWorld(true)});
