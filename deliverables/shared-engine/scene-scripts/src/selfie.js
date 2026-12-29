import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,rng,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';import {moon,Y} from './moon.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:34,env:.35,exposure:1.05,captions:[
 {t0:0,t1:1.9,s:'Pip took a *selfie*',size:112},
 {t0:2.0,t1:3.7,s:'Wait. Who is *that?*',size:104},
 {t0:4.5,t1:6.3,s:'Nobody there',size:112},
 {t0:7.5,t1:9.4,s:'It got *closer*',size:120},
 {t0:10.2,t1:11.7,s:'Just a *rock*',size:120},
 {t0:12.7,t1:15.1,s:'*BUNNY EARS?!*',size:128},
 {t0:16.4,t1:17.8,s:'Definitely a rock',size:108},
 {t0:18.4,t1:20.3,s:'So Pip *pretended*',size:108},
 {t0:20.75,t1:22.4,s:'*CAUGHT!*',size:150},
 {t0:22.9,t1:25.2,s:'It just wanted to\nbe in the *photo*',size:104},
 {t0:25.6,t1:27.0,s:'One more, then!',size:112},
 {t0:28.7,t1:31.5,s:'How *many*\nrocks?!',size:120}]});
const {scene,cam,sun,r}=K;scene.background=starSky('#0b1030','#1b2a63','#4a63a8',21);sun([-6,12,9],3,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#b5c8ff','#5b3f86',.9));moon(scene);
const S=.92,H=FOOT*S;const pip=makePip();scene.add(pip.g);
const phone=new THREE.Group();scene.add(phone);{box(.36,.62,.07,.05,mat('#ff6b8a',{roughness:.3}),null,phone);const l=cyl(.06,.06,.03,mat('#151a3a',{roughness:.1}),[-.09,.2,.04],phone);l.rotation.x=PI/2;sph(.03,mat('#fff',{emissive:'#fff'}),[.05,.2,.035],phone)}
// rocks that are not rocks
function rockling(seed,col,rr){const g=new THREE.Group();const R=rng(seed),q=[...Array(6)].map(()=>[R()*2-1,R()*2-1,R()*2-1,R()*6]);const G=new THREE.IcosahedronGeometry(rr,4),p=G.attributes.position;for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i),n=v.clone().normalize();let d=0;q.forEach(a=>d+=Math.sin((n.x*a[0]+n.y*a[1]+n.z*a[2])*4+a[3])*.035);const fc=Math.max(0,n.z-.55)*.35;v.multiplyScalar(1+d-fc*.3);v.y*=.95;p.setXYZ(i,v.x,v.y,v.z)}
 const m=mat(col,{roughness:.95,flatShading:true});G.computeVertexNormals();const b=mesh(G,m,[0,rr*.8,0],g);const f=face(g,{y:rr*1.02,z:rr*.86,s:rr*1.75,gap:.18});const hm=mat('#ff9bb5',{roughness:.6});const ck=[-1,1].map(k=>{const c=sph(rr*.13,hm,[k*rr*.55,rr*.82,rr*.74],g);c.scale.set(1.2,.7,.3);return c});
 const arm=k=>{const a=new THREE.Group();a.position.set(k*rr*.85,rr*.85,rr*.2);g.add(a);cap(rr*.12,rr*.5,m,[0,rr*.38,0],a);sph(rr*.19,m,[0,rr*.78,0],a);for(const j of[-1,1]){const w=cap(rr*.075,rr*.26,m,[j*rr*.1,rr*1.0,0],a);w.rotation.z=-j*.25}return a};const L=arm(-1),RR=arm(1);scene.add(g);
 return{g,b,f,L,R:RR,rr,set(k,{l=.5,r=.5,open=1,look=[0,0],mw=1.6,mh:mh_=1,ck:c=1}={}){f.g.visible=k>.02;f.g.scale.set(rr*1.75,rr*1.75*Math.max(.02,k),rr*1.75);f.set({open,look,mw,mh:mh_});L.visible=RR.visible=k>.05;L.scale.setScalar(Math.max(.01,k));RR.scale.setScalar(Math.max(.01,k));L.rotation.z=l;RR.rotation.z=-r;ck.forEach(x=>x.visible=k>.5&&!!c)}}}
const hero=rockling(4,'#a394d6',.76);
const pals=[[9,'#9686c6',.62,-3.1,-5.6],[12,'#8f80c4',.8,1.75,-5.2],[15,'#a798d8',.5,.9,-3.0],[18,'#9a8bcd',.95,-5.4,-10],[23,'#a091d0',.7,2.9,-8.2],[31,'#9384c6',.45,2.0,-2.2],[37,'#a596d6',.75,2.4,-11]].map(([s,c,rr,x,z])=>{const q=rockling(s,c,rr);q.g.position.set(x,Y(x,z)-.06,z);q.g.rotation.y=-x*.06;q.set(0);q.home=[x,z];return q});
const HP=[[-1.25,-7.6],[-1.3,-3.3],[-1.2,-.45]];const setHero=(i,ry=.12)=>{const[x,z]=HP[i];hero.g.position.set(x,Y(x,z)-.06,z);hero.g.rotation.set(0,ry,0)};
const GP=[[-2.0,-2.3],[1.75,-1.9],[-.35,-2.9],[-1.15,-4.6],[1.0,-4.2],[1.2,-.1],[2.4,-5]];const gather=k=>pals.forEach((q,j)=>{const[x,z]=k?GP[j]:q.home;q.g.position.set(x,Y(x,z)-.06,z)});
const FL=[.45,7.0,12.2,27.2];
// ---- photographs: the same world, a moment before anybody turned round
const pc=new THREE.PerspectiveCamera(45,1080/1920,.1,200);const cache={};
function photo(i){if(cache[i])return cache[i];gather(i===3);pip.g.position.set(.45,Y(.45,0)+H,0);pip.g.rotation.set(0,-.05,i===3?.0:.05);pip.g.scale.setScalar(S);stand(pip,0);pip.aR.rotation.set(-1.45,0,.55);pip.aL.rotation.set(0,0,i===3?-2.3:-2.5);pip.expr(1.05,2.5,1.2,0,0);phone.visible=false;setHero(Math.min(i,2),.15);
 if(i===0)hero.set(1,{l:2.2,r:-2.2,open:1.25,mw:1});if(i===0){hero.L.rotation.z=.5;hero.R.rotation.z=-.5}if(i===1)hero.set(1,{l:.75,r:.45,open:1.15,mw:2.2,mh:1.3});if(i===2){hero.set(1,{l:.7,r:.1,open:1,look:[.9,.4],mw:2.2,mh:1.2});hero.g.position.set(-.75,Y(-.75,-.75)-.06+.5,-.75);hero.R.rotation.z=-.62;hero.R.scale.setScalar(1.6)}if(i===3){hero.set(1,{l:.6,r:.5,open:1,mw:2.6,mh:1.6});hero.g.position.set(-.95,Y(-.95,-.1)-.06,-.1);pals.forEach((q,j)=>{q.set(1,{l:.45+.3*Math.sin(j*3),r:.5+.3*Math.cos(j*2),open:1.05,mw:2,mh:1.1});q.g.position.y+=.0})}
 pc.position.set(-.15,i===3?3.3:1.95,i===3?7.2:6.0);pc.lookAt(i===3?.05:-.15,i===3?1.25:1.65,-1);r.render(scene,pc);const o=document.createElement('canvas');o.width=900;o.height=940;const x=o.getContext('2d');x.drawImage(r.domElement,0,396,1080,1128,0,0,900,940);pals.forEach(q=>q.set(0));gather(i===3);phone.visible=true;return cache[i]=o}
const POL=[[.75,3.75,-.04],[7.25,9.45,.05],[12.5,15.15,-.05],[27.5,31.6,.03]];
window.hud=(c,t)=>{POL.forEach(([a,b,ro],i)=>{if(t<a||t>b+.35)return;const im=photo(i);const k=ease.back(clamp((t-a)/.35)),o=clamp((t-b)/.35);c.save();c.translate(540,1120+(1-Math.min(1,k))*900+o*o*1500);c.rotate(ro+(1-k)*.4+o*.5);const z=1+.03*clamp((t-a)/3);c.scale(z,z);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=50;c.shadowOffsetY=24;c.fillStyle='#fffaf0';c.beginPath();c.roundRect(-455,-500,910,1080,16);c.fill();c.shadowColor='transparent';c.drawImage(im,-415,-460,830,867);const dev=1-clamp((t-a-.1)/.6);c.fillStyle=`rgba(255,250,240,${dev})`;c.fillRect(-415,-460,830,867);
  const ring=(x,y,rx,ry,t0)=>{const q=clamp((t-t0)/.35);if(q<=0)return;c.strokeStyle='#ff3d5a';c.lineWidth=13;c.lineCap='round';c.beginPath();c.ellipse(x,y,rx,ry,-.2,-1.2,-1.2+q*PI*2.12);c.stroke()};
  if(i===0)ring(-128,140,128,118,1.75);c.fillStyle='#4a4468';c.font='58px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(['me :)','me again','me???','us'][i],0,492);c.restore()});
 for(const f of FL)if(t>=f&&t<f+.4){c.fillStyle=`rgba(255,255,255,${(1-(t-f)/.4)**1.4})`;c.fillRect(0,0,1080,1920)}};
const heart=bursts(scene,[{t:24.0,p:[-.6,2.2,.6],n:16,v:1.0,up:1.7,size:.07,life:1.2,g:.2}],'#ff8fb0',{emissive:'#ff5f8a',emissiveIntensity:.4});const dust=bursts(scene,[{t:20.55,p:[.4,.05,.4],n:18,v:1.1,up:.6,size:.08,life:.6},{t:9.75,p:[.4,.05,.3],n:16,v:1.1,up:.6,size:.08,life:.6}],'#e2d8ff');
const snap=FL.flatMap(f=>[[f,'click',1],[f+.03,'whoosh',.35],[f+.35,'pop',.45]]);
window.AUDIO={music:[['happy',112,0,1.6,.65],['sneaky',92,2.0,6.8,.7],['sneaky',98,7.6,11.9,.75],['sneaky',104,12.9,20.3,.8],['dreamy',84,22.8,25.4,.8],['happy',122,25.6,27.1,.9],['happy',128,28.8,34,.85]],ev:[...snap,[1.75,'squeak',.45],[2.0,'poplow',.5],[3.75,'whoosh',.35],[4.0,'foot',.4],[4.2,'foot',.4],[4.5,'chirpdown',.35],[6.35,'foot',.35],[7.6,'chirp',.5],[8.0,'drum',.4],[9.45,'whoosh',.4],[9.75,'boing',.6],[10.2,'chirpdown',.4],[11.6,'foot',.35],[12.75,'bellhi',.7],[13.0,'chirp',.6],[15.15,'whoosh',.35],[15.4,'creak',.35],[16.35,'thud',.35],[16.75,'thud',.35],[17.15,'thud',.35],[18.2,'foot',.35],[18.6,'hum',.45],[19.4,'click',.3],[19.9,'click',.3],[19.7,'creak',.35],[20.4,'whoosh',.7],[20.6,'boing',.9],[21.7,'creak',.3],[22.6,'sad',.5],[24.0,'bells',.7],[24.1,'chirp',.6],[25.5,'boing',.5],[25.9,'giggle',.5],[28.7,'poplow',.6],[29.0,'pop',.5],[29.3,'pop',.5],[29.6,'pop',.5],[29.9,'chirp',.5],[31.6,'whoosh',.4],[32.0,'chirpdown',.4],[33.1,'pop',.35],[33.3,'giggle',.35]]};
K.expose(t=>{heart(t);dust(t);
 let i=t<FL[0]?0:t<FL[1]?0:t<FL[2]?1:2;if(t>=.45&&t<7)i=0;setHero(i);pals.forEach(q=>q.set(0));gather(t>=27.2);
 // hero rock
 let a=0,hs={};if(t>19.0&&t<20.4)a=ease.io(clamp((t-19.2)/.5));if(t>=20.4)a=1;if(t<22.4)hs={l:.7,r:.62,open:t<20.4?1:1.35,look:[.9,.1],mw:t<20.5?2.2:.8,mh:t<20.5?1.2:1.3,ck:1};else if(t<24){const q=ease.io(clamp((t-22.4)/.7));hs={l:lerp(.7,2.7,q),r:lerp(.62,2.7,q),open:.85,look:[.4,-.9*q],mw:1.1,mh:.35}}else hs={l:lerp(2.7,.6,ease.back(clamp((t-24.2)/.4))),r:2.7,open:blink(t),look:t<25.4?[.9,.3]:[0,.1],mw:2.4,mh:1.4};
 if(t>25.4&&t<31.6)hs={l:.6+Math.sin(t*8)*.1,r:.55,open:1,look:[0,0],mw:2.5,mh:1.5};if(t>=31.6)hs={l:.8+Math.sin(t*7)*.15,r:2.7,open:blink(t),look:[.6,.1],mw:2.4,mh:1.3};
 hero.set(a,hs);if(t>16.3&&t<17.5){hero.g.rotation.z=[16.35,16.75,17.15].reduce((s,q)=>s+(t>q?-.05*Math.exp(-(t-q)*12):0),0)}if(t>20.4&&t<22.4)hero.g.position.y+=Math.max(0,Math.sin((t-20.4)/.3*PI)*(t<20.7?.18:0));
 // Pip
 stand(pip,t);let x=.45,z=0,y=0,ry=-.05,e=[blink(t+.4),2.2,.9,0,0],hold=1;
 const turn=(t0,t1,d=.3)=>ease.io(clamp((t-t0)/d))*(1-ease.io(clamp((t-t1)/.35)));
 const k1=turn(3.95,6.2,.45),k2=turn(9.6,11.4,.18);
 if(t<1)e=[1.05,2.5,1.2,0,0];else if(t<3.9)e=[t>2?1.12:1,1.1,t>2?1.2:.4,.6,t>1.7?-.1:0];
 if(k1>0){ry=lerp(-.05,-PI+.35,k1);hold=1-k1;if(t>4.6&&t<6)ry+=Math.sin((t-4.6)*4)*.3}
 if(t>7.4&&t<9.6)e=[1.12,1.2,1.35,.6,0];if(k2>0){ry=lerp(-.05,-PI+.5,k2);y=t<9.8?Math.sin(clamp((t-9.6)/.2)*PI)*.35:0;hold=1-k2;if(t<9.9){pip.aL.rotation.z=-2;pip.aR.rotation.z=2}}
 if(t>12.4&&t<15.2)e=[1.12,1.3,1.35,.5,.6];
 if(t>=15.2&&t<18.1){const k=ease.io(clamp((t-15.2)/.6))*(1-ease.io(clamp((t-17.7)/.4)));ry=lerp(-.05,-1.25,k);x=lerp(.45,.22,k);hold=1-k;e=[.7,1,.3,-.4,0];if(t>16.1&&t<17.6){const p=[16.35,16.75,17.15].reduce((s,q)=>Math.max(s,Math.max(0,1-Math.abs(t-q)/.16)),0);pip.aL.rotation.set(-1.1-.45*p,0,-.1);x-=.12*p}}
 if(t>=18.1&&t<20.4){e=[.9,2,.4,-.9,0];ry=-.05+Math.sin(t*3)*.05}
 if(t>=20.4&&t<25.3){const k=ease.back(clamp((t-20.4)/.2));ry=lerp(-.05,-1.0,k);y=t<20.7?Math.sin(clamp((t-20.4)/.3)*PI)*.35:0;hold=0;const soft=t>22.9;e=soft?[blink(t),t>24?2.4:1,t>24?1.2:.4,-.3,t>24?0:-.2]:[1.12,2.0,1.3,-.4,0];if(!soft)pip.aL.rotation.set(-1.45,0,-.1);if(t>24){pip.aL.rotation.set(0,0,-2.3-Math.sin(t*10)*.2);y=Math.abs(Math.sin((t-24)*7))*.1}}
 if(t>=25.3){const b=ease.io(clamp((t-25.3)/.4));ry=lerp(-1.0,-.05,b);pip.aL.rotation.set(0,0,-2.4);e=[1.03,2.5,1.2,0,0];if(t>27.6&&t<31.6)e=[1.12,1.2,1.3,-.1,.1];if(t>=31.8){const k=ease.io(clamp((t-31.8)/.7));ry=lerp(-.05,.35,k);pip.aL.rotation.set(0,0,-.35);e=[1.12,1.1,.5,k*.9,.1];hold=1-k*.0;pip.head.rotation.y=.35*k}else pip.head.rotation.y=0}else pip.head.rotation.y=0;
 pip.g.scale.setScalar(S);pip.g.position.set(x,Y(x,z)+H+y,z);pip.g.rotation.set(0,ry,0);if(hold>.02)pip.aR.rotation.set(-1.5*hold,0,.35+.1*hold);pip.expr(...e);pip.g.updateMatrixWorld(true);
 const hnd=pip.aR.localToWorld(V(0,-.47,0));phone.visible=true;phone.position.copy(hnd).add(V(0,.2*Math.max(hold,.3),.05));phone.rotation.set(-.1*hold,ry*(1-hold)+.15,0);
 // the other rocks try very hard at the end
 if(t>33.0){const q=ease.back(clamp((t-33.05)/.16));pals[5].set(q,{l:.5,r:.5,open:t>33.45&&t<33.55?.1:1.1,mw:1.8,mh:1});}
 const c=kf(t,[[0,[.0,1.95,6.3]],[1.6,[0,1.95,6.8]],[3.9,[0,2.1,7.4]],[6.6,[0,2.1,7.2]],[9.6,[0,2.1,7.4]],[12,[-.1,2.0,7.0]],[15.2,[-.3,1.95,7.4]],[17.6,[-.35,1.9,7.2]],[20.2,[-.35,1.9,7.3]],[20.6,[-.35,1.85,6.8]],[22.4,[-.35,1.85,6.8]],[25.4,[-.35,1.95,7.3]],[27.2,[-.35,1.95,7.5]],[31.6,[.1,2.9,8.6]],[34,[.1,2.8,8.1]]]);const l=kf(t,[[0,[.05,1.45,0]],[3.9,[-.05,1.5,0]],[12,[-.2,1.5,0]],[15.2,[-.33,1.4,0]],[25.4,[-.33,1.4,0]],[27.2,[-.33,1.45,0]],[31.6,[.1,1.2,0]]]);
 const[sx,sy]=shake(t,t>20.4&&t<20.7?.05:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0],l[1],l[2])});
