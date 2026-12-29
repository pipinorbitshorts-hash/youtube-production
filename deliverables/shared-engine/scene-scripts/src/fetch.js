import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,face,rng,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';import {moon,Y} from './moon.js';import {moonfox} from './moonfox.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.5,env:.35,exposure:1.05,captions:[
 {t0:0,t1:1.8,s:'*Fetch!*',size:150},
 {t0:3.5,t1:5.6,s:'That is *not* the stick',size:104},
 {t0:6.4,t1:7.6,s:'*Again!*',size:130},
 {t0:9.4,t1:11.6,s:'That is a *planet*',size:112},
 {t0:15.0,t1:16.8,s:'*HOT! HOT! HOT!*',size:120},
 {t0:17.0,t1:18.7,s:'Put it *back!*',size:120},
 {t0:20.4,t1:22.3,s:'This. *The stick.*',size:112},
 {t0:22.5,t1:23.5,s:'“*Ohhh.*”',size:130},
 {t0:25.4,t1:26.8,s:'…where is *Earth?*',size:112},
 {t0:28.4,t1:30.2,s:'“*Stick.*”',size:130},
 {t0:31.2,t1:33.5,s:'*Good* fox?',size:124}]});
const {scene,cam,sun}=K;const sky0=starSky('#0b1030','#1b2a63','#4a63a8',61),sky1=starSky('#5a1a1e','#a8401f','#f59a3a',61);scene.background=sky0;const key=sun([-6,14,9],3,'#fff0d8',10);const hem=new THREE.HemisphereLight('#b5c8ff','#5b3f86',.9);scene.add(hem);moon(scene);const earth0=scene.children.find(c=>Math.abs(c.position.z+20)<.01);const E0=earth0.scale.x;
const S=.8,H=FOOT*S;const pip=makePip();scene.add(pip.g);const fox=moonfox();scene.add(fox.g);
const wood=mat('#b9763a',{roughness:.8});const stick=new THREE.Group();scene.add(stick);cap(.055,.6,wood,null,stick);{const b=cap(.035,.16,wood,[.09,.12,0],stick);b.rotation.z=-.8;sph(.06,mat('#7ad46a'),[.17,.2,0],stick).scale.set(1.3,.7,.5)}
// what comes back
const sat=new THREE.Group();scene.add(sat);{const gold=mat('#ffc23d',{roughness:.3,metalness:.4});box(.55,.6,.5,.06,gold,null,sat);const pt=tex(256,128,(c,w,h)=>{c.fillStyle='#2b5bd7';c.fillRect(0,0,w,h);c.strokeStyle='#a9c8ff';c.lineWidth=5;for(let i=0;i<=6;i++){c.beginPath();c.moveTo(i*w/6,0);c.lineTo(i*w/6,h);c.stroke()}for(let i=0;i<=3;i++){c.beginPath();c.moveTo(0,i*h/3);c.lineTo(w,i*h/3);c.stroke()}});for(const k of[-1,1]){cyl(.03,.03,.2,mat('#ccd'),[k*.36,0,0],sat).rotation.z=PI/2;box(.75,.42,.05,.02,mat('#fff',{map:pt,roughness:.3}),[k*.82,0,0],sat)}const d=mesh(new THREE.SphereGeometry(.26,40,20,0,PI*2,0,PI*.42),mat('#fff',{side:2,roughness:.3}),[0,.36,0],sat);d.rotation.x=PI;d.position.y=.62;cyl(.02,.02,.3,mat('#ccd'),[0,.45,0],sat)}
const satLamp=sph(.05,new THREE.MeshBasicMaterial({color:'#ff4050'}),[.2,.15,.27],sat);
const pla=new THREE.Group();scene.add(pla);sph(.78,mat('#fff',{roughness:.5,map:tex(512,256,(c,w,h)=>{['#ffb26b','#ff8f6b','#ffd08a','#f77f7f','#ffc27a','#ff9a6b','#ffdca0'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(0,i*h/7,w,h/7+1)})})}),null,pla);const ring=mesh(new THREE.RingGeometry(.98,1.4,80),mat('#d9b8ff',{side:2,roughness:.6}),null,pla);ring.rotation.x=PI/2+.42;const pf=face(pla,{y:.12,z:.72,s:1.35});
const su=new THREE.Group();scene.add(su);{const m=new THREE.MeshBasicMaterial({color:'#ffc62b',toneMapped:false});const b=sph(1.15,m,null,su);b.castShadow=false}const rays=new THREE.Group();su.add(rays);for(let i=0;i<14;i++){const r=mesh(new THREE.ConeGeometry(.2,.5,4),new THREE.MeshBasicMaterial({color:'#ff9a1f',toneMapped:false}),null,rays);r.castShadow=false;const a=i/14*PI*2;r.position.set(Math.cos(a)*1.42,Math.sin(a)*1.42,-.1);r.rotation.z=a-PI/2}const suf=face(su,{y:.15,z:1.06,s:1.9});const glow=new THREE.PointLight('#ff9a3a',0,14,1.2);su.add(glow);glow.position.z=1.6;
const ea=earth0.clone();scene.add(ea);const ef=new THREE.Group();ea.position.set(0,0,0);ea.scale.setScalar(1);ea.updateMatrixWorld(true);const er=new THREE.Box3().setFromObject(ea).getSize(V()).y/2;const ER=.95;
const TH=[.35,6.9,12.4,23.9],BK=[2.9,8.7,14.6,27.2],HOLD=[[ -9,.35],[5.9,6.9],[11.8,12.4],[19.9,23.9]];
const dust=bursts(scene,[...TH.map(t=>({t:t+.55,p:[1.0,.08,.5],n:20,v:1.6,up:.5,size:.09,life:.6})),...BK.map((t,i)=>({t:t+.45,p:[.95,.1,.7],n:i>1?34:22,v:2,up:.6,size:.1,life:.7})),{t:5.8,p:[2.2,.1,.3],n:14,v:1.5,up:.4,size:.08,life:.5}],'#e2d8ff');
const stars=bursts(scene,[{t:30.7,p:[-1.0,2.1,.7],n:16,v:1.4,up:1,size:.05,life:.7}],'#ffd23f',{emissive:'#ffb000',emissiveIntensity:.6});
const sweat=bursts(scene,[0,1,2,3,4,5,6,7].map(i=>({t:15.2+i*.42,p:[-1.0,1.75,.8],n:7,v:1.0,up:1.2,size:.045,life:.6})),'#8be4ff',{roughness:.1});
window.AUDIO={music:[['happy',124,.4,2.8,.8],['sneaky',92,3.4,6.0,.6],['happy',124,6.9,8.6,.7],['sneaky',92,9.3,11.8,.6],['chase',138,14.7,19.2,.8],['sneaky',84,20.2,23.6,.6],['dreamy',80,25.4,27.0,.6],['sneaky',88,28.2,30.5,.6],['happy',116,31.1,33.5,.8]],ev:[[.02,'chirp',.5],...TH.flatMap(t=>[[t,'whoosh',.7],[t+.12,'squeak',.35],[t+.45,'boing',.5],[t+.6,'whooshlong',.35]]),...BK.map((t,i)=>[t,'whoosh',.6]),[3.35,'thud',.8],[3.6,'click',.4],[4.4,'chirpdown',.4],[5.7,'whoosh',.5],[5.9,'poplow',.5],[9.15,'thud',.9],[9.6,'squeaklo',.5],[10.5,'chirpdown',.4],[11.6,'whoosh',.5],[11.8,'poplow',.5],[14.2,'hum',.8],[15.05,'thud',1],[15.1,'squeak',.6],[16.0,'squeak',.5],[17.0,'chirp',.6],[18.6,'whooshlong',.6],[19.9,'poplow',.5],[20.5,'click',.5],[21.2,'click',.5],[22.5,'chirp',.5],[24.95,'poplow',.9],[25.0,'fall',.35],[25.7,'chirpdown',.5],[27.65,'thud',1],[28.5,'chirp',.4],[29.6,'fall',.5],[30.7,'thud',.7],[30.72,'squeak',.6],[31.3,'giggle',.4]]};
const BX=.95,BZ=.75;
K.expose(t=>{dust(t);stars(t);sweat(t);
 // Earth is taken from the sky
 earth0.visible=t<25.0;earth0.scale.setScalar(E0*(t>24.75?1+.25*Math.sin(clamp((t-24.75)/.25)*PI)-clamp((t-24.9)/.1)*.6:1));
 const hot=ease.io(clamp((t-14.2)/.7))*(1-ease.io(clamp((t-18.7)/.7)));scene.background=hot>.5?sky1:sky0;key.color.set('#fff0d8').lerp(new THREE.Color('#ff9a4a'),hot*.8);hem.color.set('#b5c8ff').lerp(new THREE.Color('#ffb070'),hot);glow.intensity=hot*22;
 // fox: dash away, come back pushing something
 let fx=BX+.1,fz=.55,fy=0,fr=-.7,run=0,leg=null;for(let i=0;i<4;i++){const a=TH[i]+.4,b=BK[i];if(t>=a&&t<b){fx=lerp(BX+.1,8,ease.in(clamp((t-a)/.75)));fr=1.3;run=1}else if(t>=b&&t<b+.5){fx=lerp(8,[1.55,1.55,1.75,1.7][i],ease.out((t-b)/.5));fr=-1.2;run=1;leg=i}else if(t>=b+.5&&t<(i<3?[5.6,11.4,18.6][i]:99)){fx=[1.55,1.55,1.75,1.7][i];fr=-.75;leg=i}}
 // take the thing away again
 [[5.6,1.55],[11.4,1.55]].forEach(([a,x0])=>{if(t>=a&&t<a+.45){const q=(t-a)/.45;fx=lerp(x0,BX+.1,ease.io(q));fr=lerp(-.75,-.7,q);fy=.25*Math.sin(q*PI)}});if(t>=18.6&&t<20.2){const q=clamp((t-18.6)/.6),q2=clamp((t-19.4)/.6);fx=t<19.4?lerp(1.75,8,ease.in(q)):lerp(8,BX+.1,ease.out(q2));fr=t<19.4?1.3:-1.3;run=1}
 fz=t>27.2?.35:.45;if(run)fy=Math.abs(Math.sin(t*16))*.14;
 if(t>27.75){const q=ease.io(clamp((t-27.75)/.55));fx=lerp(1.7,.5,q);fy=lerp(0,ER*2-.02,q)+4*.45*q*(1-q);fr=-.6;fz=lerp(.35,.7,q)}
 fox.g.position.set(fx,Y(fx,fz)+fy,fz);fox.g.rotation.y=fr;fox.g.scale.setScalar(.92);fox.legs.forEach((l,i)=>l.rotation.x=run?Math.sin(t*24+(i%3?PI:0))*.9:0);fox.tail.rotation.set(0,Math.sin(t*(run?16:11))*.6,0);const wait=t>5.9&&t<6.9||t>11.8&&t<12.4||t<.35||t>22.3&&t<23.9;fox.head.rotation.set(wait?-.2:leg!==null?-.12:0,leg!==null&&!run?-.15:0,t>20.4&&t<22.4?.3*Math.sin(clamp((t-20.4)/.4)*PI/2):t>22.5&&t<23.5?0:Math.sin(t*2)*.05);if(t>22.5&&t<23.5)fox.head.rotation.x=Math.sin((t-22.5)*12)*.2;fox.F.set({open:blink(t,.7)*(t>22.5&&t<23.5?1.2:1.05),look:[-.7,wait?.5:.2],mw:1.6,mh:.6});
 // the gifts
 const place=(g,i,x,y,z,on,off,big=1)=>{const vis=t>=BK[i]&&t<off+.4;g.visible=vis;if(!vis)return;const q=clamp((t-BK[i])/.5),o=clamp((t-off)/.35);const u=t-BK[i]-.48,sq=u>0?Math.exp(-u*7)*Math.cos(u*19)*.12:0;g.position.set(lerp(7,x,ease.out(q))+ease.in(o)*7,Y(x,z)+y+Math.abs(Math.sin(q*PI*2))*.35*(1-q),z);g.scale.set(big*(1+sq),big*(1-sq),big*(1+sq));return q};
 place(sat,0,.55,.42,.9,0,5.35);sat.rotation.set(.15,-.25,t<3.4?(3.4-t)*3:.12);satLamp.visible=Math.sin(t*9)>0;
 place(pla,1,.55,.86,.85,0,11.15,1);pla.rotation.set(.1,-.3,t<9.2?(9.2-t)*4:.1+Math.sin(t*2.4)*.05);pf.set({open:t>9.2?blink(t,.2)*1.1:.2,look:[-.6,.1],mw:.9,mh:t<10.4?1.3:.4});
 place(su,2,.55,1.3,.2,0,18.55,1);su.rotation.set(0,-.2,t<15.1?(15.1-t)*3:Math.sin(t*3)*.05);rays.rotation.z=t*.7;suf.set({open:t>15.1?blink(t,.3):.3,look:[-.6,-.1],mw:2.2,mh:.7});
 place(ea,3,.5,ER+.02,.75,0,99,ER/er);ea.rotation.set(.1,-.5+(t<27.7?(27.7-t)*4:0),.1);
 // Pip
 stand(pip,t);let px=-.95,pz=.55,py=0,ry=.45,rx=0,rz=0,e=[blink(t),1.4,.5,.4,.1];let held=false;let thrown=null;
 for(let i=0;i<4;i++){const a=TH[i];if(t>=HOLD[i][0]&&t<a)held=true;const w=a-t;if(w<.35&&w>0){const k=1-w/.35;pip.aR.rotation.set(lerp(-1.2,1.1,k),0,.9);rz=-.0;rx=-.12*k;held=true;if(i===0)e=[1.1,2,1.1,.6,.3]}if(t>=a&&t<a+.35){const k=(t-a)/.35;pip.aR.rotation.set(lerp(-2.6,-.9,k),0,.5);rx=.16*(1-k);e=[1.1,2.2,1.2,.7,.4]}if(t>=a&&t<a+1.3)thrown=[i,t-a]}
 const pose=(r,l)=>{pip.aR.rotation.set(...r);pip.aL.rotation.set(...l)};
 if(held&&TH.every(a=>!(a-t<.35&&a-t>0)))pose([-1.4,0,.15],[0,0,-.35]);
 if(t>1.0&&t<2.9)e=[blink(t),1.8,.6,.7,.2];
 else if(t>=2.9&&t<5.6){e=t<4.4?[1.12,1,1.2,.6,-.2]:[.5,1.2,.25,.5,0];if(t>4.4)pip.head.rotation.y=Math.sin((t-4.4)*9)*.3*(t<5.3?1:0);else pip.head.rotation.y=0}
 else if(t>=5.6&&t<6.55)e=[1,1.8,.7,.6,.2];
 else if(t>=7.6&&t<11.4){pip.head.rotation.y=0;e=t<8.7?[blink(t),1.8,.6,.7,.2]:t<10.4?[1.12,.9,1.35,.6,.1]:[.55,1.3,.3,.6,.2];if(t>9.1&&t<9.5)py=.3*Math.sin((t-9.1)/.4*PI);if(t>10.4)pose([0,0,1.2],[0,0,-1.2])}
 else if(t>=11.4&&t<12.05)e=[.8,1,.3,.6,.2];
 else if(t>=13&&t<14.3)e=[blink(t),1.4,.4,.8,.2];
 else if(t>=14.3&&t<18.8){px=-1.0;e=[1.12,2.2,1.35,.5,.2];if(t<17){py=Math.abs(Math.sin((t-14.6)*11))*.28;pose([0,0,2.5+Math.sin(t*22)*.4],[0,0,-2.5-Math.sin(t*22+1)*.4]);rz=Math.sin((t-14.6)*11)*.1}else{pose([-1.5,0,1.3+Math.sin(t*16)*.35],[0,0,-.6]);e=[.8,1.9,1.2,.6,.2]}}
 else if(t>=18.8&&t<19.9)e=[.4,1.3,.3,0,-.4];
 else if(t>=20.2&&t<22.4){const p=Math.abs(Math.sin((t-20.4)*4.2));pose([-1.9,0,.1+.1*p],[-1.5,0,.7]);e=[1,1.2,.4+.5*p,.6,.1]}
 else if(t>=22.4&&t<23.55)e=[.9,1.6,.4,.6,.1];
 else if(t>=24.4&&t<27.2){const q=ease.io(clamp((t-25.2)/.3));e=[1.12,1,t>25.2?1.3:.4,t<25.3?.7:Math.sin((t-25.3)*5)*.8,t>25.2?1:.3];pip.head.rotation.set(-.3*q,0,0);ry=lerp(.45,.1,q)}
 else if(t>=27.2){pip.head.rotation.set(0,0,0);e=t<29.2?[1.12,.8,1.3,.6,.1]:t<30.7?[1,1,.4,.6,0]:t<31.3?[.12,1.2,.8,0,0]:[blink(t),1.3,.3,.5,0];const u=t-30.7;if(u>0){py=-.0;rz=.12*Math.exp(-u*4)*Math.sin(u*20)}if(t>31.9)pose([-1.2+Math.sin(t*5)*.0,0,1.1+Math.sin(t*7)*.15],[0,0,-.35])}
 pip.g.scale.setScalar(S);pip.g.position.set(px,Y(px,pz)+H+py,pz);pip.g.rotation.set(rx,ry,rz);pip.expr(...e);pip.g.updateMatrixWorld(true);
 // the stick
 if(thrown&&t<28){const u=thrown[1];const q=u/1.3;stick.visible=true;stick.position.set(lerp(-.7,8,q),1.9+3.0*q*(1.25-q)*1.6,lerp(.8,.2,q));stick.rotation.set(0,0,-u*15)}else if(held){stick.visible=true;stick.position.copy(pip.aR.localToWorld(V(0,-.5,.12)));stick.rotation.set(0,0,t>20.2&&t<22.4?Math.sin((t-20.4)*8)*.2:-.35)}else if(t>29.6){stick.visible=true;const u=t-29.6;if(u<1.1){stick.position.set(-.95+.02,2.35+7*(1-(u/1.1)**2),.6);stick.rotation.set(0,0,u*12)}else{const v=u-1.1,q=clamp(v/.55);stick.position.set(lerp(-.93,-.35,q),lerp(2.35,.1,q)+4*.5*q*(1-q),lerp(.6,1.45,q));stick.rotation.set(0,.3,lerp(1.0,PI/2+PI*2,q))}}else stick.visible=false;
 const c=kf(t,[[0,[-.1,2.0,7.4]],[2.6,[.1,2.0,8.4]],[3.6,[.25,2.0,8.8]],[5.6,[0,2.0,7.8]],[7.4,[.1,2.1,8.6]],[9.4,[.25,2.2,9.4]],[11.6,[.2,2.1,8.8]],[14,[0,2.2,9.2]],[15.2,[.2,2.4,10.6]],[18.4,[.2,2.4,10.4]],[20.2,[0,2.0,8.2]],[23.4,[0,1.9,7.4]],[24.6,[.2,2.5,9.8]],[26.8,[.2,2.5,9.8]],[28.2,[.0,2.4,10.2]],[33.5,[.0,2.3,9.7]]]);const l=kf(t,[[0,[-.1,1.35,0]],[5.6,[.2,1.35,0]],[9.4,[.25,1.45,0]],[14,[.15,1.5,0]],[15.2,[.2,1.7,0]],[18.4,[.2,1.7,0]],[20.2,[0,1.35,0]],[23.4,[0,1.3,0]],[24.6,[.2,2.1,0]],[26.8,[.2,2.1,0]],[28.2,[.0,1.9,0]],[33.5,[.0,1.85,0]]]);
 const hit=[[3.35,.05],[9.15,.07],[15.05,.12],[27.65,.12]].reduce((s,[q,a])=>s+(t>q&&t<q+.2?a:0),0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
