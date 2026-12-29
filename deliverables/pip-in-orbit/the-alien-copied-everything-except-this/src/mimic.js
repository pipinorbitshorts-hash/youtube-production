import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,makeShip,bursts,bump,ring,seg,smooth,track,POSES,EX,FOOT,teal,coral,orange,yellow,grey} from './pipkit.js';
const D=35;
const K=setup({dur:D,env:.42,exposure:1.05,captions:[{t0:0,t1:2.2,s:'It *copies.*',size:135},{t0:2.8,t1:5.6,s:'*Everything* Pip does'},{t0:6.0,t1:8.6,s:'So Pip got *weird*'},{t0:12.0,t1:13.8,s:'It copied\n*that* too'},{t0:15.2,t1:17.8,s:'Even the *snack*'},{t0:18.6,t1:20.8,s:'(It tastes\nlike *nothing*)'},{t0:22.2,t1:25.2,s:"Pip did something\nit *couldn't* copy"},{t0:26.4,t1:28.4,s:'*Oh!*',size:150},{t0:31.4,t1:35,s:'That one\n*wasn’t* copied'}]});
const{scene,cam,sun}=K;scene.background=sky('#2a1450','#c2497f','#ffb37a',61,150);
sun([-5,7,8],2.8,'#ffe6c8',8);scene.add(new THREE.HemisphereLight('#ffd6f0','#7a3a60',.95));const rim=new THREE.DirectionalLight('#ffae6a',2.4);rim.position.set(3,3,-8);scene.add(rim);
// dunes
const gt=tex(1024,1024,(c,w,h)=>{c.fillStyle='#e58aa0';c.fillRect(0,0,w,h);const R=rng(3);c.lineCap='round';for(let i=0;i<60;i++){c.strokeStyle=i%2?'rgba(255,220,200,.22)':'rgba(140,40,90,.14)';c.lineWidth=5+R()*8;const y=R()*h;c.beginPath();for(let x=0;x<=w;x+=30)c.lineTo(x,y+Math.sin(x*.012+i)*14);c.stroke()}});gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(2,2);
const g0=mesh(new THREE.PlaneGeometry(40,24),mat('#fff',{map:gt,roughness:.95}),[0,0,2],scene);g0.rotation.x=-Math.PI/2;
[[-5,-9,5,'#d06a92'],[4.5,-10,6,'#b9558a'],[0,-13,8,'#9c4483']].forEach(([x,z,r,c])=>{const m=mesh(new THREE.SphereGeometry(r,48,32),mat(c,{roughness:1}),[x,-r*.62,z],scene);m.scale.set(1.5,.95,1);m.castShadow=false});
const moon=mesh(new THREE.SphereGeometry(1.7,48,32),mat('#ffe9c9',{roughness:.9,emissive:'#ff9f6a',emissiveIntensity:.35}),[4.1,8.9,-14],scene);moon.castShadow=false;
{const R=rng(14);for(let i=0;i<9;i++){const x=(i%2?1:-1)*(2.1+R()*2.4),z=-3.4+R()*2.6,h=.5+R()*.9,m=mat(['#7fe0c0','#ffd06a','#a78bff'][i%3],{roughness:.4});const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);cap(.13,h,m,[0,h/2,0],g);cap(.09,h*.35,m,[.22,h*.55,0],g);cap(.09,h*.3,m,[-.22,h*.75,0],g);sph(.07,mat('#fff2b0',{emissive:'#ffd06a',emissiveIntensity:.8}),[0,h+.18,0],g)}}
const ship=makeShip();ship.scale.setScalar(.62);ship.position.set(-2.6,.95,-3.6);ship.rotation.set(0,.5,-.06);scene.add(ship);
const pip=makePip();scene.add(pip.g);
// the copycat: same body in one soft mint material
const mint=new THREE.MeshPhysicalMaterial({color:'#7df0c4',roughness:.16,clearcoat:.8,clearcoatRoughness:.15});
const rb=tex(64,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);['#ff5f9e','#ff9a4a','#ffe05a','#6ff09a','#5ac8ff','#b07bff'].forEach((q,i)=>g.addColorStop(i/5,q));c.fillStyle=g;c.fillRect(0,0,w,h)});
const cp=makePip({flat:mint});scene.add(cp.g);const vis=mat('#0f3b3f',{roughness:.15}),em=new THREE.MeshBasicMaterial({color:'#eafff6',toneMapped:false});cp.eyes.forEach(e=>{e.visible=true;e.material=em});cp.mouth.visible=true;cp.mouth.material=em;cp.head.children[1].material=vis;
// colour rises through it from the feet
const uni={h:{value:-9},tm:{value:0}};mint.onBeforeCompile=s=>{s.uniforms.uH=uni.h;s.uniforms.uT=uni.tm;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float uH;uniform float uT;vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}').replace('#include <color_fragment>','#include <color_fragment>\nfloat q=smoothstep(uH+.12,uH-.12,vW.y+sin(vW.x*7.+uT*5.)*.05);vec3 r=mix(vec3(1.),hue(fract(vW.y*.34+vW.x*.1-uT*.12)),.72);diffuseColor.rgb=mix(diffuseColor.rgb,r*r,q);')};
// melting blob used when it pops up at the start
const blob=mesh(new THREE.SphereGeometry(.8,64,48),mint,[0,0,0],scene);
function cookie(m1,m2){const g=new THREE.Group();const h=k=>{const q=new THREE.Group();g.add(q);const c=mesh(new THREE.CylinderGeometry(.3,.3,.1,40,1,false,k?Math.PI:0,Math.PI),m1,null,q);c.rotation.x=Math.PI/2;const e=box(.09,.58,.1,.02,m1,[k?-.03:.03,0,0],q);for(let i=0;i<4;i++){const a=(k?Math.PI:0)-1.1+i*.72;sph(.045,m2,[Math.cos(a)*.17*(1+(i%2)*.25),Math.sin(a)*.18,.05],q)}return q};g.a=h(0);g.b=h(1);scene.add(g);return g}
const ck=cookie(mat('#dd9c55',{roughness:.8}),mat('#55301f')),mk=cookie(mint,vis);
// glowing fruit
const fr=new THREE.Group();scene.add(fr);const fm=mat('#ff5aa8',{roughness:.25,emissive:'#ff2f8a',emissiveIntensity:.75});const fh=[0,1].map(k=>{const q=new THREE.Group();fr.add(q);const s=mesh(new THREE.SphereGeometry(.3,40,28,k?Math.PI/2:-Math.PI/2,Math.PI),fm,null,q);const c=mesh(new THREE.CircleGeometry(.3,32),mat('#fff0b8',{emissive:'#ffd06a',emissiveIntensity:.8,side:THREE.DoubleSide}),null,q);c.rotation.y=Math.PI/2;return q});const leaf=sph(.11,mat('#4fd08a'),[0,.33,0],fr);leaf.scale.set(1.6,.5,.7);const fl=new THREE.PointLight('#ff7ab8',0,5,1.5);fr.add(fl);
const fx=bursts(scene,[{t:.08,pos:[.95,1,.6],s:1.1,v:1.1},{t:21.55,pos:[-.95,1.0,1.3],s:.6,v:.6},{t:26.3,pos:[.95,1.6,.6],v:1.3,s:1.2},{t:30.75,pos:[.55,1.2,1.3],s:.8}],{size:.09,speed:2.4,life:.7,color:'#fff2b0'});
const dirt=bursts(scene,[28.5,28.8,29.1,29.4].map(t=>({t,pos:[1.35,.1,1.0],up:.9,v:.8})),{size:.1,speed:2,life:.55,grav:-7,color:'#f2a0ae',basic:false});
// Pip leads; the copy repeats it with a delay that keeps shrinking
const A=[[0,'recoil'],[1.4,'idle'],[2.6,'waveR'],[3.5,'idle'],[3.9,'cheer'],[4.7,'hips'],[5.5,'idle'],[6.1,'twist'],[6.6,'twist2'],[7.1,'twist'],[7.6,'cheer'],[8.6,'idle'],[9.0,'cheer'],[10.4,'hips'],[11.0,'recoil'],[11.6,'sit'],[13.6,'sad'],[14.4,'sit'],[15.0,'hold']],E=[[0,'shock'],[1.4,'squint'],[2.6,'grin'],[3.9,'happy'],[4.7,'squint'],[6.1,'grin'],[7.6,'happy'],[10.4,'grin'],[11.0,'scream'],[11.7,'shut'],[13.2,'flat'],[14.6,'down'],[15.2,'happy']];
const PA=A.concat([[17.0,'hold'],[21.3,'hold'],[22.4,'point'],[26.3,'recoil'],[27.4,'idle'],[31.0,'idle'],[31.6,'hold'],[33.4,'cheer']]),PEx=E.concat([[17.2,'ok'],[18.2,'right'],[19.4,'down'],[20.6,'sad'],[21.3,'squint'],[21.7,'right'],[23.6,'happy'],[26.35,'shock'],[27.2,'happy'],[28.4,'o'],[30.0,'right'],[31.0,'shock'],[32.0,'happy']]);
const CA=A.concat([[18.0,'hold'],[19.6,'sit'],[22.6,'recoil'],[23.4,'think'],[24.2,'hold'],[26.4,'cheer'],[27.8,'idle'],[28.35,'crouch'],[29.7,'hold'],[31.0,'point'],[33.4,'cheer']]),CE=E.concat([[17.6,'ok'],[18.3,'flat'],[19.4,'sad'],[21.7,'left'],[22.5,'shock'],[23.4,'flat'],[24.3,'down'],[25.4,'shut'],[26.35,'scream'],[27.2,'happy'],[28.35,'down'],[29.7,'happy'],[31.0,'left'],[32.0,'happy']]);
const lagAt=t=>t<13?kf(t,[[0,.75],[4,.6],[8,.32],[11,.12],[13,.1]]):t<17.2?.35:0;
const PX=-.98,CX=.98;
function tricks(p,t,side){ // acrobatics shared by both, driven by the same clock
 let y=FOOT,rx=0,rz=0,ry=0;const sit=smooth(t,11.55,11.75)*(1-smooth(t,33.1,33.4));y-=.52*sit;
 y+=.5*(bump(t,3.9,.4)+bump(t,4.3,.4));if(seg(t,7.7,8.5)){ry=smooth(t,7.7,8.5)*Math.PI*2*side*-1;y+=.55*bump(t,7.7,.8)}
 if(seg(t,9.0,10.3)){const u=smooth(t,9.0,9.8);rz=-u*Math.PI*2;y+=.35*Math.sin(u*Math.PI)}
 if(seg(t,11.0,11.75)){rx=-.5*Math.sin(clamp((t-11)/.75)*Math.PI);y+=.15*bump(t,11,.4)}
 if(seg(t,6.1,7.6))y+=Math.abs(Math.sin((t-6.1)*Math.PI/.5))*.14;
 p.g.position.y=y;p.g.rotation.set(rx,ry,rz);if(seg(t,2.6,3.5))p.aR.rotation.z+=Math.sin(t*15)*.35;if(seg(t,33.4,35)){p.g.position.y=FOOT+Math.abs(Math.sin(t*8))*.25}return sit}
const sitLegs=(p,k)=>{for(const l of[p.lL,p.lR]){l.rotation.x=lerp(l.rotation.x,-1.5,k);l.rotation.z=lerp(l.rotation.z,l===p.lL?-.2:.2,k)}};
K.expose(t=>{
 uni.tm.value=t;uni.h.value=t<26.3?-9:lerp(-.2,3.4,smooth(t,26.3,27.4));
 pip.act(t,PA,PEx);sitLegs(pip,tricks(pip,t,1));pip.g.position.x=PX;pip.g.position.z=.6;pip.g.rotation.y+=kf(t,[[0,.95],[1.2,.95],[2.4,.35],[5.6,.35],[6.0,.1],[11,.1],[12.4,.25],[17.6,.25],[18.0,.7],[19.4,.4],[21.7,.4],[22.2,.85],[27.6,.75],[33,.75],[33.4,.2]]);
 const ct=t-lagAt(t);cp.act(t<17.2?ct:t,t<17.2?A:CA,t<17.2?E:CE);sitLegs(cp,tricks(cp,ct,-1));cp.g.position.x=CX;cp.g.position.z=.6;
 cp.g.rotation.y+=kf(t,[[0,-.35],[2.4,-.35],[5.6,-.3],[6.0,-.1],[11,-.1],[12.4,-.25],[17.6,-.25],[21.7,-.35],[22.2,-.85],[24.4,-.6],[26,-.35],[28.2,-.3],[28.4,.45],[29.6,.45],[29.9,-.75],[33,-.75],[33.4,-.2]]);
 // it wobbles like jelly, and rises from a blob at the start
 const w=ring(t,.1,20,2.2)*.18+Math.sin(t*5)*.012+ring(t,8.9,20,4)*.1+ring(t,11.9,20,4)*.12;const rise=smooth(t,.02,.3,'back');cp.g.scale.set(1-w*.5,(1+w)*Math.max(.05,rise),1-w*.5);cp.g.position.y*=Math.max(.05,rise);
 blob.visible=t<.28;blob.position.set(CX,.3+t*1.5,.6);blob.scale.set(1.1-t*2.4,.45+t*2,1.0-t*2.2);
 if(seg(t,28.4,29.7)){cp.aL.rotation.x=-1.4+Math.sin(t*22)*.6;cp.aR.rotation.x=-1.4-Math.sin(t*22)*.6;cp.core.rotation.x=.5}
 // chewing
 const chew=(p,a,b)=>{if(seg(t,a,b)){p.mouth.scale.y=.3+Math.abs(Math.sin(t*13))*.7;p.head.position.y+=Math.abs(Math.sin(t*13))*.02}};chew(cp,18.1,19.3);chew(cp,25.4,26.3);chew(pip,32.3,33.3);chew(cp,32.3,33.3);chew(pip,25.4,26.3);
 pip.g.updateMatrixWorld(true);cp.g.updateMatrixWorld(true);const hy=lerp(-.5,-.22,smooth(t,11.6,12)*(1-smooth(t,33.1,33.4)));const hP=V(0,hy,.8).applyMatrix4(pip.g.matrixWorld),hC=V(0,hy,.8).applyMatrix4(cp.g.matrixWorld),mP=V(0,.24,.78).applyMatrix4(pip.g.matrixWorld),mC=V(0,.24,.78).applyMatrix4(cp.g.matrixWorld);
 // Pip's cookie: whole, then snapped, then half is offered
 const cs=ease.back(smooth(t,15.0,15.3,'lin'));ck.visible=t>15&&t<26.2;const sp=smooth(t,21.5,21.65,'out');ck.position.set(0,0,0);ck.scale.setScalar(1.15*cs+.001);ck.position.copy(hP);ck.a.position.set(.12*sp,0,0);ck.b.position.set(-.12*sp,0,0);
 if(t>22.3){const give=smooth(t,22.3,23.0),take=smooth(t,24.2,24.7),eat=smooth(t,25.1,25.4);const mid=V(lerp(hP.x,.12,1),1.12,1.35);const a=hP.clone().lerp(mid,give).lerp(hC,take).lerp(mC,eat);ck.a.position.copy(a.sub(ck.position)).divideScalar(1.15);const b=hP.clone().lerp(mP,eat);ck.b.position.copy(b.sub(ck.position)).divideScalar(1.15);const z=1-smooth(t,25.4,26.2);ck.a.scale.setScalar(Math.max(.001,z));ck.b.scale.setScalar(Math.max(.001,z))}
 // its imitation cookie, made of itself
 const ms=ease.back(smooth(t,16.2,16.6,'lin'))*(1-smooth(t,18.5,19.3));mk.visible=ms>.01;mk.scale.setScalar(1.15*ms+.001);mk.position.copy(hC).lerp(mC,smooth(t,17.8,18.1));
 // the fruit it digs up and splits
 const fv=t>29.5;fr.visible=fv&&t<33.35;const spl=smooth(t,30.7,30.85,'out'),off=smooth(t,31.0,31.6),et=smooth(t,32.0,32.3),gone=1-smooth(t,32.3,33.3);const base=V(1.35,-.2,1.0).lerp(hC,smooth(t,29.5,30.0));base.y+=.5*bump(t,29.5,.5);fr.position.copy(base);const fs=1.05*(t<30?ease.back(smooth(t,29.5,29.8,'lin')):1);fr.scale.setScalar(fs+.001);
 fh[1].position.set(.1*spl,0,0);fh[0].position.set(-.1*spl,0,0);if(t>31){const a=hC.clone().lerp(hP,off).lerp(mP,et);fh[0].position.copy(a.sub(fr.position)).divideScalar(fs);const b=hC.clone().lerp(mC,et);fh[1].position.copy(b.sub(fr.position)).divideScalar(fs)}fh.forEach(f=>f.scale.setScalar(Math.max(.001,gone)));fh[0].rotation.y=-1.0*spl;fh[1].rotation.y=1.0*spl;leaf.visible=t<30.75;fl.intensity=fv?5*gone:0;
 fx(t);dirt(t);
 const c=kf(t,[[0,[.35,1.9,6.6]],[1.6,[.1,2.2,8.8],'out'],[5.8,[0,2.2,8.4]],[8.8,[0,2.3,8.9]],[11.4,[0,2.1,8.6]],[13,[0,1.9,8.0]],[17.4,[.05,1.9,7.7]],[18.2,[.75,1.75,5.7]],[20.4,[.75,1.75,5.5]],[21.2,[0,1.9,7.8]],[23.2,[0,1.9,7.5]],[25.2,[.2,1.9,7.4]],[26.3,[.3,1.9,7.3]],[27.2,[.2,2.1,8.0],'out'],[30,[.05,1.9,7.9]],[33,[0,1.9,7.6]],[35,[0,2.2,8.4]]]);
 const l=kf(t,[[0,[.3,1.75,0]],[1.6,[.05,2.0,0]],[8.8,[0,2.1,0]],[11.4,[0,1.9,0]],[13,[0,1.6,0]],[17.4,[.1,1.6,0]],[18.2,[.7,1.5,0]],[20.4,[.7,1.5,0]],[21.2,[0,1.65,0]],[23.2,[0,1.65,0]],[25.2,[.15,1.65,0]],[26.3,[.2,1.7,0]],[27.2,[.1,1.9,0],'out'],[30,[.05,1.7,0]],[33,[0,1.6,0]],[35,[0,2.0,0]]]);
 const s=.07*Math.exp(-t*5)+(t>11.7?.07*Math.exp(-(t-11.7)*7):0)+(t>26.3?.05*Math.exp(-(t-26.3)*4):0);const[ax,ay]=shake(t,s,50);cam.position.set(c[0]+ax,c[1]+ay,c[2]);cam.lookAt(l[0]+ax*.5,l[1]+ay*.5,l[2])});
