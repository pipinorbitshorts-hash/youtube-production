import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,makeShip,bursts,bump,ring,seg,smooth,track,FOOT,teal,coral,cream,orange,yellow,grey} from './pipkit.js';
const D=33;
const K=setup({dur:D,env:.38,exposure:1.08,captions:[{t0:0,t1:.75,s:'*CLAIMED!*',size:140},{t0:1.2,t1:3.6,s:"That's *not*\na rock"},{t0:4.4,t1:8,s:'Nobody\n*move*'},{t0:10.6,t1:11.4,s:'*pop*',size:120},{t0:12.4,t1:14.4,s:'*Sorry.*',size:125},{t0:15,t1:18.6,s:'It was a\n*light* sleeper'},{t0:20.4,t1:22.4,s:'*Hi.*',size:130},{t0:25,t1:27.4,s:'It had an *idea*'},{t0:30.4,t1:33,s:'*Fair.*',size:140}]});
const{scene,cam,sun}=K;scene.background=sky('#06222e','#0f5560','#e08a5c',41,380);
sun([-5,7,9],3,'#fff0d6',7);scene.add(new THREE.HemisphereLight('#a8f0ff','#6a3a40',.9));const rim=new THREE.DirectionalLight('#ffb27a',2.2);rim.position.set(6,-1,-6);scene.add(rim);
const R0=2.75,CY=-2.55;const rock=tex(2048,1024,(c,w,h)=>{c.fillStyle='#8d97ab';c.fillRect(0,0,w,h);const R=rng(15);for(let i=0;i<120;i++){const x=R()*w,y=R()*h,r=8+R()*46;c.fillStyle='rgba(60,66,92,.3)';c.beginPath();c.ellipse(x,y,r*1.2,r,0,0,7);c.fill();c.fillStyle='rgba(200,208,226,.28)';c.beginPath();c.ellipse(x+r*.12,y+r*.16,r,r*.8,0,0,7);c.fill()}});
const rm=mat('#fff',{map:rock,roughness:.85}),lidM=mat('#98a2b6',{roughness:.85});const C=new THREE.Group();C.position.set(0,CY,0);scene.add(C);const body=new THREE.Group();C.add(body);sph(R0,rm,[0,0,0],body);{const R=rng(5);for(let i=0;i<26;i++){const a=R()*6.28,b=Math.acos(2*R()-1),d=V(Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a));if(d.z>.62&&Math.abs(d.y)<.75)continue;const m=mesh(new THREE.DodecahedronGeometry(.16+R()*.26,1),lidM,d.clone().multiplyScalar(R0-.02).toArray(),body);m.rotation.set(R()*3,R()*3,0)}}
const wm=mat('#fff',{roughness:.12}),irisM=mat('#ffb21e',{roughness:.2}),bk=mat('#15131f',{roughness:.1}),hl=mat('#fff',{emissive:'#fff'});
const eye=(x,y)=>{const g=new THREE.Group();const d=V(x,y,1).normalize();g.position.copy(d).multiplyScalar(R0-.22);g.quaternion.setFromUnitVectors(V(0,0,1),d);body.add(g);const b=new THREE.Group();g.add(b);sph(.66,wm,[0,0,0],b);const i=sph(.34,irisM,[0,0,.43],b);i.scale.z=.72;const p=sph(.2,bk,[0,0,.62],b);p.scale.z=.4;sph(.07,hl,[.12,.14,.67],b);const lid=mesh(new THREE.SphereGeometry(.71,48,24,0,6.2832,0,1.62),lidM,null,g);lid.material.side=THREE.DoubleSide;const low=mesh(new THREE.SphereGeometry(.7,48,16,0,6.2832,0,.95),lidM,null,g);low.rotation.x=2.35;return{g,b,lid,low,set(o,lx,ly){lid.rotation.x=lerp(1.5,-.35,o);low.rotation.x=lerp(2.1,2.75,o);b.rotation.set(-ly*.5,lx*.6,0)}}};
const eL=eye(-.47,.27),eR=eye(.47,.27);const mouth=new THREE.Group();mouth.position.set(0,-.95,2.56);mouth.rotation.x=.35;body.add(mouth);const mm=sph(.62,mat('#4a1c34'),[0,0,0],mouth);mm.scale.set(1,.5,.2);const teeth=[-1,1].map(k=>box(.2,.24,.1,.04,mat('#fff8e6'),[k*.2,.16,.12],mouth));const tng=sph(.3,mat('#ff7f9d'),[0,-.16,.06],mouth);tng.scale.set(1,.45,.3);
const band=new THREE.Group();body.add(band);{const p=mat('#ffd9b0',{roughness:.7});box(.62,.2,.06,.09,p,[0,0,0],band).rotation.z=.75;box(.62,.2,.07,.09,p,[0,0,0],band).rotation.z=-.75;box(.18,.18,.09,.04,mat('#ffc48c'),[0,0,0],band)}
const mkFlag=(c,draw)=>{const g=new THREE.Group();cyl(.03,.03,1.35,grey,[0,.67,0],g);sph(.06,yellow,[0,1.38,0],g);const t=tex(384,256,draw);const geo=new THREE.PlaneGeometry(.92,.6,14,4);const f=mesh(geo,mat('#fff',{map:t,side:THREE.DoubleSide,roughness:.8}),[.48,1.02,0],g);g.wave=t=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+.46;p.setZ(i,Math.sin(x*6-t*7)*.07*x)}p.needsUpdate=true;geo.computeVertexNormals()};scene.add(g);return g};
const fP=mkFlag('',(c,w,h)=>{c.fillStyle='#ff6b4a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='150px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('PIP',w/2,h/2+6)});
const fC=mkFlag('',(c,w,h)=>{c.fillStyle='#fff6df';c.fillRect(0,0,w,h);c.strokeStyle='#4a5270';c.lineWidth=11;c.lineCap='round';c.beginPath();for(let a=0;a<=6.4;a+=.2)c.lineTo(w/2+Math.cos(a)*(96+Math.sin(a*5)*7),h/2+Math.sin(a)*(98+Math.cos(a*4)*6));c.stroke();c.fillStyle='#ffb21e';for(const x of[-42,38]){c.beginPath();c.arc(w/2+x,h/2-22,25,0,7);c.fill();c.stroke()}c.beginPath();c.moveTo(w/2-44,h/2+40);c.quadraticCurveTo(w/2,h/2+82,w/2+48,h/2+36);c.stroke()});
const ship=makeShip();ship.scale.setScalar(.56);scene.add(ship);
const paw=new THREE.Group();scene.add(paw);sph(.42,lidM,[0,0,0],paw);for(let i=0;i<3;i++)sph(.17,lidM,[-.26+i*.26,.33,.12],paw);const arm=cyl(.27,.45,9,lidM,[0,-4.6,0],paw);
const pip=makePip();scene.add(pip.g);const S=.68;
const fx=bursts(scene,[{t:.12,pos:[.3,.3,1.0],up:.5},{t:10.6,pos:[.3,.3,1.0],s:.6},{t:28.9,pos:[1.45,1.62,.6],s:.9}],{size:.09,speed:2.4,life:.6});
const ZT=.95; // Pip's standing depth on the sphere
const surf=(x,z)=>CY+Math.sqrt(R0*R0-x*x-z*z);
const FX=.3,PX0=-.3;
K.expose(t=>{
 // face starts pointing up at the sky, then rolls toward the camera
 const roll=kf(t,[[0,-.86],[14.9,-.86],[15.3,-.94],[19.4,-.0,'io'],[20,.05],[20.4,0]]);const breathe=1+Math.sin(t*1.5)*.008+ (t<1?ring(t,.12,40,7)*.02:0)+ring(t,10.6,34,6)*.02;body.scale.set(1/Math.sqrt(breathe),breathe,1);
 body.rotation.set(roll,0,Math.sin(t*.8)*.015+(seg(t,15.3,19.4)?Math.sin(t*9)*.03:0));
 const bl=x=>blink(t,x);
 // watched boots: eye follows whichever foot moves
 const bootL=bump(t,4.3,.55)+bump(t,6.4,.4),bootR=bump(t,5.3,.55)+bump(t,6.9,.4);
 const open=t<.95?0:t<20?kf(t,[[.95,0],[1.2,1.05,'out'],[10.5,1.0],[10.62,.1],[10.9,1.1],[12.6,.8],[14.3,.45],[14.9,1.0]]):1.55;
 const lx=t<20?kf(t,[[1.2,0],[1.6,-.95,'out'],[4.2,-.6],[4.4,-1.1,'out'],[5.25,-1.1],[5.4,-.35,'out'],[6.35,-.35],[6.45,-1.1,'out'],[6.85,-1.1],[6.95,-.35,'out'],[8,-.7],[15,-.6],[19.4,-.35]]):kf(t,[[20,-.35],[22.4,-.35],[22.7,-.75,'out'],[23.6,-.75],[23.9,.0,'out'],[24.4,.95,'out'],[25.0,.95],[25.4,.1],[27.8,.1],[28.2,1,'out'],[29.8,1],[30.2,-.35,'out']]);
 const ly=t<20?-.35:kf(t,[[20,.95],[22.4,.95],[24.4,.75],[25.4,.35],[28.2,.75],[33,.8]]);
 const second=t<15.4?0:smooth(t,15.4,15.9);eR.set(open*(t>1.4?bl(.4):1),lx,ly);const idea=seg(t,25.0,27.6)?1.12:1;eL.set((t<20?second*open:open)*bl(.4)*1,lx,ly);eL.lid.rotation.x+=t>20?-.0:0;eR.b.scale.setScalar(idea);eL.b.scale.setScalar(idea);
 const mo=kf(t,[[0,.05],[10.6,.05],[10.7,.8,'out'],[11.2,.15],[15.2,.6],[19.4,.35],[20.2,.35],[20.5,1.0,'back'],[22.6,.5],[25.0,.3],[25.3,1.35,'back'],[28,1.0],[29,1.5,'back'],[33,1.3]]);mm.scale.set(.6+.45*Math.min(mo,1.2),.5*mo,.2);teeth.forEach(m=>{m.visible=mo>.45;m.position.y=.17*mo});tng.visible=mo>.45;tng.position.y=-.17*mo;
 // Pip
 let x=PX0+(-.0),y,z=ZT;const rl=seg(t,15.1,19.7);x=kf(t,[[0,-.32],[8.2,-.32],[8.7,-.3],[15,-.3],[16,-.3],[27.4,-.3],[28.2,-.5],[33,-.5]]);z=kf(t,[[0,ZT],[15.1,ZT],[16.5,.55],[33,.55]]);
 y=surf(x,z)+FOOT*S-.04;y+=.12*(bump(t,1.05,.3))+(t>15.1?.25*bump(t,15.15,.4):0)+(t>28.95?.25*bump(t,28.95,.4):0);
 pip.g.scale.setScalar(S);pip.g.position.set(x,y,z);const tilt=-x/R0*.8;pip.g.rotation.set(0,kf(t,[[0,.55],[1.0,.55],[1.15,.3],[8.4,.3],[8.8,.7],[11.6,.7],[12,.5],[15,.3],[15.3,0],[20,0],[27.6,0],[28.2,.75],[33,.55]]),tilt*.6);
 pip.act(t,[[0,'hold'],[.75,'hips'],[1.15,'recoil'],[2.4,'idle'],[8.3,'hold'],[10.65,'recoil'],[11.4,'hold'],[12.6,'sad'],[14.2,'idle'],[14.95,'recoil'],[15.4,'flail'],[19.8,'idle'],[20.5,'waveR'],[22.6,'idle'],[24.6,'think'],[27.8,'idle'],[28.95,'recoil'],[29.7,'hips'],[30.4,'salute']],
  [[0,'grin'],[1.12,'shock'],[2.4,'down'],[3.6,'right'],[4.2,'squint'],[4.7,'right'],[5.8,'shock'],[8.3,'squint'],[10.6,'scream'],[11.3,'down'],[12.6,'sad'],[14.0,'ok'],[14.95,'shock'],[15.4,'scream'],[19.8,'shock'],[20.6,'happy'],[22.8,'o'],[24.8,'left'],[27.9,'right'],[28.95,'shock'],[29.7,'up'],[30.4,'happy']]);
 if(t<.5){const k=smooth(t,0,.12,'in');pip.aL.rotation.x=pip.aR.rotation.x=lerp(-2.6,-1.1,k)}
 pip.lL.rotation.z-=.55*bootL;pip.lR.rotation.z+=.55*bootR;if(seg(t,20.7,22.6))pip.aR.rotation.z+=Math.sin(t*14)*.35;
 if(rl){pip.walk(t,17,.95);pip.aL.rotation.z=-1.4+Math.sin(t*17)*.4;pip.aR.rotation.z=1.4+Math.sin(t*17)*.4}else pip.core.position.y=0;
 if(seg(t,8.7,10.6)){pip.core.rotation.x=-.12-(t-8.7)*.08;pip.g.position.y+=Math.sin(t*40)*.008}
 pip.g.updateMatrixWorld(true);
 // Pip's flag
 const gy=surf(FX,ZT+.05)-.1;fP.scale.setScalar(.82);if(t<.12){fP.position.set(FX,gy+1.0*(1-t/.12),ZT+.05);fP.rotation.z=.0}else if(t<10.6){const u=smooth(t,8.7,10.6);fP.position.set(FX,gy+u*.22,ZT+.05);fP.rotation.z=ring(t,.12,30,5)*.12+(seg(t,8.7,10.6)?Math.sin(t*32)*.04:0)}else{const k=t-10.6;fP.position.set(FX+k*.0,gy+.22+Math.min(1,k*3)*.35,ZT+.2);if(t<15.1){const h=V(.0,-.5,.5).applyMatrix4(pip.g.matrixWorld);fP.position.lerp(h,smooth(t,10.6,10.9))}fP.rotation.z=-.25}
 if(t>15.1){const h=V(-.82,-.45,-.1).applyMatrix4(pip.g.matrixWorld);fP.position.copy(h);fP.rotation.z=.35+(rl?Math.sin(t*17)*.2:0)}fP.wave(t);
 // bandage stuck where the flag was (moves with the body)
 {const s=ease.back(smooth(t,11.9,12.15,'lin'));band.visible=s>.01;band.scale.setScalar(.85*s+.001);const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.86,0,0)).invert();const d=V(FX,surf(FX,ZT+.05)-CY,ZT+.05).normalize().applyQuaternion(q);band.position.copy(d.clone().multiplyScalar(R0+.03));band.quaternion.setFromUnitVectors(V(0,0,1),d)}
 // ship, paw and the creature's own flag
 ship.position.set(1.62,1.05+Math.sin(t*1.1)*.06-(t>28.9?ring(t,28.9,16,4)*.1:0),-.4);ship.rotation.z=-.1+Math.sin(t*.9)*.03+ring(t,28.9,18,4)*.06;ship.rotation.y=-.3;
 const pu=smooth(t,27.7,28.7,'io'),pd=smooth(t,29.3,30.1);const top=V(1.45,1.05+.56*1.55,.0);paw.visible=t>27.6&&t<30.1;const ph=smooth(t,28.7,28.9,'in');const py=lerp(-3.6,top.y+1.25,pu)-ph*.62-pd*5;paw.position.set(top.x+.55,py,.75);paw.rotation.z=.1;fC.visible=t>27.9;if(t<28.9)fC.position.set(top.x,py-.3,.35);else fC.position.set(1.62+.0,ship.position.y+.56*1.62,-.35).add(V(-.0,0,.05));if(t<28.9)fC.position.x=lerp(top.x,1.62,ph);fC.scale.setScalar(1.05);fC.rotation.z=t>28.9?-.1+ring(t,28.9,22,4)*.2:0;fC.wave(t);if(t>28.9)fC.scale.x=-1.05;
 fx(t);
 const cp=kf(t,[[0,[.3,1.4,8.0]],[.8,[.35,1.5,7.6]],[3,[.4,1.8,6.7]],[8,[.1,1.7,6.5]],[8.6,[.4,1.7,7.0]],[10.5,[.35,1.7,6.6]],[12,[.35,1.7,6.7]],[14.8,[.35,1.7,7.0]],[16.2,[0,.8,12.2]],[20,[0,.4,12]],[24,[0,.4,11.6]],[25.4,[0,.3,11.2]],[27.6,[0,.5,11.7]],[28.6,[.4,1.1,10.4]],[30.2,[.45,1.6,8.4]],[33,[.45,1.65,7.9]]]);
 const cl=kf(t,[[0,[.3,1.3,0]],[3,[.4,1.1,0]],[8,[.4,1.1,0]],[14.8,[.35,1.1,0]],[16.2,[0,-.7,0]],[27.6,[0,-.7,0]],[28.6,[.35,.6,0]],[30.2,[.45,1.55,0]],[33,[.45,1.6,0]]]);
 const s=.1*Math.exp(-Math.max(0,t-.12)*8)*(t>.12?1:0)+(rl?.035:0)+(t>10.6?.07*Math.exp(-(t-10.6)*8):0)+(t>28.9?.08*Math.exp(-(t-28.9)*7):0);const[ax,ay]=shake(t,s,50);cam.position.set(cp[0]+ax,cp[1]+ay,cp[2]);cam.lookAt(cl[0]+ax*.5,cl[1]+ay*.5,cl[2])});
