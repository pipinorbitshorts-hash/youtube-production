import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
const V=(...a)=>new THREE.Vector3(...a);
const K=setup({dur:22.8,env:.35,exposure:1.05,captions:[
 {t0:0,t1:1.5,s:'*SNAP!*',size:150},
 {t0:1.5,t1:3.6,s:"Pip's tether\njust *broke*"},
 {t0:3.6,t1:6.2,s:'Swimming in space\ndoes *nothing*'},
 {t0:6.2,t1:8.3,s:'But if you *throw*\nsomething…'},
 {t0:8.3,t1:10.4,s:'…you drift\nthe *other way*'},
 {t0:10.4,t1:12.4,s:'*Way* too slow'},
 {t0:12.4,t1:14,s:'One *soda* left'},
 {t0:14,t1:16.1,s:'*Shake it!*',size:130},
 {t0:16.1,t1:19.4,s:'*HOLD ON, PIP!*',size:112},
 {t0:20,t1:21.5,s:'Made it.'},
 {t0:21.9,t1:25,s:'Pip *kept* the soda.'}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#0a0b24');
const key=sun([-5,6,9],3.2,'#fff3dd',7);scene.add(new THREE.HemisphereLight('#8fb4ff','#3a2a66',.9));
const rim=new THREE.DirectionalLight('#7fa8ff',2);rim.position.set(6,-2,-6);scene.add(rim);
// backdrop
{const bg=tex(1080,1920,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b0c2a');g.addColorStop(.55,'#241a55');g.addColorStop(1,'#3a2a80');c.fillStyle=g;c.fillRect(0,0,w,h);const R=rng(4);for(let i=0;i<7;i++){const x=R()*w,y=R()*h,r=250+R()*350,q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,i%2?'rgba(255,90,170,.13)':'rgba(70,150,255,.16)');q.addColorStop(1,'transparent');c.fillStyle=q;c.fillRect(0,0,w,h)}for(let i=0;i<420;i++){c.fillStyle=`rgba(255,255,255,${.3+R()*.7})`;c.beginPath();c.arc(R()*w,R()*h,R()**3*3.4+.6,0,7);c.fill()}});scene.background=bg}
// planet
const planet=mesh(new THREE.SphereGeometry(9,96,64),mat('#fff',{roughness:.8,map:tex(2048,1024,(c,w,h)=>{c.fillStyle='#2f8fe8';c.fillRect(0,0,w,h);const R=rng(9);for(let i=0;i<34;i++){const x=R()*w,y=h*.12+R()*h*.76;c.fillStyle=['#58c777','#7ad67f','#4bb56d'][i%3];for(let j=0;j<16;j++){c.beginPath();c.ellipse(x+(R()-.5)*170,y+(R()-.5)*90,20+R()*52,14+R()*34,R()*3,0,7);c.fill()}}c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<60;i++){const x=R()*w,y=R()*h;for(let j=0;j<7;j++){c.beginPath();c.ellipse(x+j*20,y+(R()-.5)*14,24,8+R()*8,0,0,7);c.fill()}}})}),[-1.5,-13.6,-6],scene);planet.castShadow=planet.receiveShadow=false;
const halo=mesh(new THREE.SphereGeometry(9.5,64,48),new THREE.MeshBasicMaterial({color:'#6cc4ff',transparent:true,opacity:.16,side:THREE.BackSide}),[-1.5,-13.6,-6],scene);halo.castShadow=false;
// ship
const ship=new THREE.Group();scene.add(ship);const S0=V(1.0,1.25,-1.5);
const cream=mat('#fff4e2',{roughness:.35}),teal=mat('#19b5a5'),coral=mat('#ff6b4a'),grey=mat('#8b90a8',{metalness:.5,roughness:.35});
const hull=sph(1.25,cream,[0,0,0],ship);hull.scale.set(1.15,1,1);
const band=mesh(new THREE.TorusGeometry(1.31,.1,16,80),teal,[0,-.0,0],ship);band.rotation.x=Math.PI/2;band.scale.set(1.08,.97,1);
const nose=mesh(new THREE.ConeGeometry(.5,.7,48),coral,[0,1.28,0],ship);sph(.12,coral,[0,1.68,0],ship);
for(const k of[0,1,2]){const a=k*2.094+.5;const f=box(.16,.8,.75,.07,coral,[Math.sin(a)*1.05,-.95,Math.cos(a)*.95],ship);f.rotation.y=a;f.rotation.x=0}
cyl(.45,.6,.4,grey,[0,-1.2,0],ship);
function port(dir,r,ringMat,inner){const g=new THREE.Group();const d=V(...dir).normalize();g.position.copy(d.clone().multiply(V(1.4,1.22,1.22)));g.quaternion.setFromUnitVectors(V(0,0,1),d);ship.add(g);mesh(new THREE.TorusGeometry(r,.09,16,48),ringMat,[0,0,.05],g);const i=mesh(new THREE.CircleGeometry(r,48),inner,[0,0,.075],g);i.castShadow=false;return g}
const hatchDir=V(-.72,-.32,.75).normalize();
const hatch=port(hatchDir.toArray(),.52,coral,new THREE.MeshBasicMaterial({color:'#ffc46b'}));
const door=mesh(new THREE.CylinderGeometry(.52,.52,.07,48),teal,null,null);door.rotation.x=Math.PI/2;const doorP=new THREE.Group();doorP.position.set(-.55,0,.05);door.position.set(.55,0,0);doorP.add(door);hatch.add(doorP);
const win=port([.42,.22,.88],.46,grey,new THREE.MeshBasicMaterial({color:'#28406e'}));
// Pip
function makePip(){const g=new THREE.Group();const white=mat('#fdfdff',{roughness:.3}),or=mat('#ff8a2b',{roughness:.45});
 const head=new THREE.Group();head.position.y=.42;g.add(head);sph(.62,white,[0,0,0],head);const v=sph(.53,mat('#131a3d',{roughness:.12,metalness:.2}),[0,0,.17],head);v.scale.set(1,.84,.9);
 const vr=mesh(new THREE.TorusGeometry(.505,.05,14,48),or,[0,0,.31],head);vr.scale.y=.85;
 const em=new THREE.MeshBasicMaterial({color:'#aef6ff',toneMapped:false});const eyes=[-1,1].map(k=>{const e=sph(.105,em,[k*.19,.02,.615],head);e.castShadow=false;e.scale.set(1,1.45,.3);e.rotation.y=k*.28;return e});
 const mouth=sph(.06,em,[0,-.19,.6],head);mouth.castShadow=false;
 cyl(.025,.025,.25,or,[0,.7,0],head);sph(.085,or,[0,.85,0],head);for(const k of[-1,1]){const e=cyl(.17,.17,.1,or,[k*.6,0,0],head);e.rotation.z=Math.PI/2}
 const body=sph(.4,white,[0,-.32,0],g);body.scale.set(1,1.05,.85);box(.3,.2,.1,.04,teal,[0,-.28,.33],g);box(.55,.6,.28,.1,or,[0,-.22,-.4],g);
 const limb=(x,y,isLeg)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);cap(.12,.22,white,[0,-.2,0],p);const e=sph(isLeg?.17:.145,or,[0,-.4,isLeg?.05:0],p);if(isLeg)e.scale.set(1,.8,1.3);p.hand=new THREE.Group();p.hand.position.y=-.45;p.add(p.hand);return p};
 return{g,head,eyes,mouth,aL:limb(-.36,-.12),aR:limb(.36,-.12),lL:limb(-.18,-.6,1),lR:limb(.18,-.6,1),expr(o,mw,mh,lx=0,ly=0){eyes.forEach((e,i)=>{e.scale.set(1,1.45*Math.min(o,1.12),.3);e.position.x=(i?1:-1)*.19+lx*.07;e.position.y=.05+ly*.07});mouth.scale.set(mw,Math.min(mh,1.35),.3)}}}
const pip=makePip();scene.add(pip.g);
const pip2=makePip();pip2.g.scale.setScalar(.52);pip2.g.position.set(0,-.2,-.16);win.add(pip2.g); // seen in the window
pip2.g.visible=false;[pip2.aL,pip2.aR,pip2.lL,pip2.lR].forEach(l=>l.visible=false);
// props
const wrench=new THREE.Group();scene.add(wrench);{const m=mat('#c9d2e6',{metalness:.7,roughness:.25});box(.14,.75,.09,.04,m,[0,0,0],wrench);const t=mesh(new THREE.TorusGeometry(.16,.07,12,28,4.4),m,[0,.48,0],wrench);t.rotation.z=2.5;mesh(new THREE.TorusGeometry(.11,.055,12,28),m,[0,-.44,0],wrench)}
const can=new THREE.Group();scene.add(can);{const lab=tex(512,256,(c,w,h)=>{c.fillStyle='#e8304f';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.moveTo(0,170);for(let x=0;x<=w;x+=8)c.lineTo(x,165+Math.sin(x/w*12.56)*22);c.lineTo(w,h);c.lineTo(0,h);c.fill();c.font='88px Lilita';c.textAlign='center';c.fillText('FIZZ',w*.25,115);c.fillText('FIZZ',w*.75,115)});
 cyl(.2,.2,.62,mat('#fff',{map:lab,roughness:.25,metalness:.2}),[0,0,0],can);const s=mat('#dfe5f0',{metalness:.8,roughness:.25});cyl(.16,.2,.06,s,[0,.34,0],can);cyl(.2,.16,.06,s,[0,-.34,0],can)}
// --- motion
const SNAP=.3,THROW=8.3,GO=16.1,IN=19.4,BURST=21.7;
const shipAt=t=>{const a=clamp((t-BURST-.15)/3);const p=S0.clone().add(V(0,Math.sin(t*.9)*.05,0));const k=a*a;p.add(V(.1+Math.sin(a*9)*.9,k*1.2-Math.sin(a*6)*.5,-k*24).multiplyScalar(a>0?1:0));return p};
const shipRot=t=>{const a=Math.max(0,t-BURST-.15);const hit=t>IN?Math.exp(-(t-IN)*4)*Math.sin((t-IN)*22)*.14:0;return[Math.sin(t*.7)*.03+hit*.5,a*a*.25,Math.sin(t*.6)*.04-hit+a*a*1.15]};
const hatchW=t=>S0.clone().add(hatchDir.clone().multiply(V(1.4,1.22,1.22)));
const HW=hatchW(0);const loop=new THREE.CatmullRomCurve3([V(-.4,-1.6,1.4),V(.6,-1.8,1.6),V(1.15,-1.0,1.5),V(.8,.3,1.6),V(-.4,.7,1.5),V(-1.1,-.1,1.3),V(-.9,-1.5,1.2),V(-.6,-.9,1),HW.clone().add(V(-.35,-.25,.7)),HW.clone().add(V(.35,.15,-.5))],false,'centripetal');
const P=t=>{if(t<GO){const b=kf(t,[[0,[-.55,-1.0,.7]],[SNAP,[-.6,-1.15,.8]],[1.3,[-.55,-1.7,2.0],'out'],[3.6,[-.6,-1.6,1.5]],[THROW,[-.55,-1.8,1.4],'lin'],[12.4,[-.4,-1.62,1.4],'lin'],[GO,[-.4,-1.6,1.4]]]);const s=t>SNAP?1:0;return V(b[0],b[1]+Math.sin(t*1.7)*.05*s,b[2])}
 const u=clamp((t-GO)/(IN-GO));return loop.getPointAt(Math.pow(u,1.25))};
const rotP=t=>{if(t<GO)return kf(t,[[0,[0,0,.15]],[SNAP,[0,0,.25]],[1.5,[.2,.3,-6.0],'out'],[3.6,[0,.35,-6.28]],[7.9,[0,.35,-6.28+.1]],[THROW,[0,.5,-6.28-.15]],[10.4,[0,.2,-6.1]],[12.4,[0,0,-6.28]],[GO,[0,0,-6.28]]]);const u=t-GO;return[Math.sin(u*7)*.25,Math.sin(u*5)*.4,-6.28+Math.sin(u*3.2)*.5-ease.io(clamp((u-.7)/1.4))*6.28]};
// tether
const tMat=mat('#ffd23f',{roughness:.5});let tether=[];function setRope(pts,i){if(tether[i]){scene.remove(tether[i]);tether[i].geometry.dispose()}tether[i]=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.045,10),tMat,null,scene)}
// foam
const NF=900,foam=new THREE.InstancedMesh(new THREE.SphereGeometry(1,14,10),mat('#fff6ea',{roughness:.7,emissive:'#5b4a44'}),NF);foam.frustumCulled=false;foam.castShadow=true;scene.add(foam);
const R=rng(21),fr=[...Array(NF)].map(()=>[R()-.5,R()-.5,R()-.5,R()]);const M=new THREE.Matrix4(),Q=new THREE.Quaternion();
const canPos=t=>P(t).add(V(-.1,-.75,.45));
const ptcl=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:'#ffe27a',toneMapped:false}),40);ptcl.frustumCulled=false;scene.add(ptcl);
window.hud=(c,t,text)=>{if(t<1.5||t>19.4)return;const a=clamp((t-1.5)/.3);const v=kf(t,[[1.5,42],[19.4,2,'lin']]);const x=325,y=120;c.save();c.globalAlpha=a;c.fillStyle='rgba(15,14,35,.78)';c.beginPath();c.roundRect(x,y,430,92,46);c.fill();c.fillStyle='#3b3960';c.beginPath();c.roundRect(x+150,y+28,250,36,18);c.fill();const low=v<18;c.fillStyle=low?(Math.sin(t*12)>0?'#ff4d4d':'#ff9a8a'):'#5ff0c0';c.beginPath();c.roundRect(x+150,y+28,Math.max(36,250*v/42),36,18);c.fill();c.fillStyle='#fff';c.font='50px Lilita';c.textBaseline='middle';c.textAlign='left';c.fillText('AIR',x+42,y+48);c.restore()};
K.expose(t=>{
 const sp=shipAt(t);ship.position.copy(sp);ship.rotation.set(...shipRot(t));ship.updateMatrixWorld(true);
 planet.rotation.set(.3,t*.02+1,0);
 const p=P(t);pip.g.position.copy(p);pip.g.rotation.set(...rotP(t));const inside=t>=IN;pip.g.visible=!inside;
 pip.g.scale.setScalar(t>IN-.25?lerp(.62,.4,clamp((t-IN+.25)/.25)):t>IN-1?lerp(.9,.62,(t-IN+1)/.75):.9);
 // limbs
 let aL=[0,0,-.7],aR=[0,0,.7],lL=[0,0,-.15],lR=[0,0,.15];const drift=Math.sin(t*2)*.15;
 if(t<SNAP){aL=[0,0,-2.6];aR=[0,0,2.2]}
 else if(t<3.6){const f=t*13;aL=[0,0,-1.5+Math.sin(f)*.8];aR=[0,0,1.5+Math.cos(f)*.8];lL=[Math.sin(f)*.6,0,-.3];lR=[-Math.sin(f)*.6,0,.3]}
 else if(t<6.2){const f=t*8;aL=[-1.2,0,-1.2+Math.sin(f)*1.1];aR=[-1.2,0,1.2-Math.sin(f)*1.1];lL=[Math.sin(f*1.4)*.7,0,-.1];lR=[-Math.sin(f*1.4)*.7,0,.1]}
 else if(t<10.4){const w=kf(t,[[6.2,.7],[6.8,1.9],[7.8,2.9],[THROW-.1,3.1],[THROW+.12,.6,'in'],[9,.9]]);aL=[-.5,0,-w];aR=[0,0,.8+drift]}
 else if(t<12.4){aL=[0,0,-.5+drift*.5];aR=[0,0,.5-drift*.5]}
 else if(t<GO){const s=t>14?Math.sin((t-14)*30)*.35*clamp((t-14)/.8):0;aL=[-1.1+s,0,.35];aR=[-1.1+s,0,-.35]}
 else{aL=[-.5,0,.45];aR=[-.5,0,-.45];const f=t*18;lL=[.5+Math.sin(f)*.3,0,-.3];lR=[.5-Math.sin(f)*.3,0,.3]}
 pip.aL.rotation.set(...aL);pip.aR.rotation.set(...aR);pip.lL.rotation.set(...lL);pip.lR.rotation.set(...lR);
 // expression
 const b=blink(t);if(t<3.6)pip.expr(1.25,1.3,1.8);else if(t<6.2)pip.expr(.7*b,1.8,.4);else if(t<THROW)pip.expr(b,1,.6,-.8,.2);else if(t<10.4)pip.expr(b,2,.7,.9,.7);else if(t<12.4)pip.expr(.42,1.8,.35,0,-.6);else if(t<14)pip.expr(b*1.1,1.2,1,0,-.9);else if(t<GO)pip.expr(.35,2,.5,0,-.5);else pip.expr(1.35,2,2.3);
 pip.g.updateMatrixWorld(true);
 // tether
 const hp=V(-.52,0,.1).applyMatrix4(hatch.matrixWorld),bp=V(0,-.35,.38).applyMatrix4(pip.g.matrixWorld);
 if(t<SNAP){setRope([hp,hp.clone().lerp(bp,.5).add(V(0,-.03,.05)),bp],0);if(tether[1])tether[1].visible=false}
 else{const k=t-SNAP,w=(a,i)=>V(Math.sin(k*3+i*1.3)*.13*i*a,Math.cos(k*2.4+i)*.1*i*a,0);setRope([0,1,2,3].map(i=>hp.clone().add(V(-.12*i,-.26*i,.1*i)).add(w(1,i))),0);if(t<IN)setRope([0,1,2,3].map(i=>bp.clone().add(V(.05*i,-.2*i,.06*i)).add(w(.9,i))),1);tether[1].visible=t<IN;tether[0].visible=t<BURST}
 // snap sparks
 for(let i=0;i<40;i++){const k=t-SNAP,f=fr[i];const on=k>0&&k<.7;M.compose(V(-.4+f[0]*k*9,.1+f[1]*k*9,.4+f[2]*k*5),Q,V(1,1,1).multiplyScalar(on?.06*(1-k/.7):0));ptcl.setMatrixAt(i,M)}ptcl.instanceMatrix.needsUpdate=true;
 // wrench
 wrench.visible=t>6.6&&t<11;if(t<THROW+.02){pip.aL.hand.getWorldPosition(wrench.position);wrench.rotation.set(0,0,rotP(t)[2]+.8+pip.aL.rotation.z);wrench.scale.setScalar(ease.back(clamp((t-6.6)/.25))||.001)}else{const k=t-THROW;const h=V(-1.1,-1.75,1.6);wrench.position.copy(h).add(V(-k*1.9,-k*.5,k*.8));wrench.rotation.set(0,0,k*13)}
 // can
 can.visible=t>12.6&&t<IN;const sc=ease.back(clamp((t-12.6)/.3))||.001;const bulge=t>14&&t<GO?1+.28*clamp((t-14)/2):1;can.scale.set(sc*bulge,sc,sc*bulge);
 if(can.visible){const o=V(0,-.62,.62);if(t>14&&t<GO){const s=Math.sin((t-14)*30)*.16*clamp((t-14)/.8);o.y+=s}pip.g.localToWorld(o);can.position.copy(o);can.rotation.set(0,t<GO?-.3:0,pip.g.rotation.z+(t>GO?Math.PI:0));can.scale.multiplyScalar(pip.g.scale.x)}
 // foam
 for(let i=0;i<NF;i++){const f=fr[i];let s=0,pos=V();
  if(i<560){const te=GO+(i/560)*(IN-GO-.05),k=t-te;if(k>0&&k<1.5){const a=P(te),d=P(te+.03).sub(P(te-.03<GO?GO:te-.03)).normalize();pos.copy(a).add(V(0,-.55,.4)).addScaledVector(d,-.25-k*1.4).add(V(f[0],f[1],f[2]).multiplyScalar(.15+k*1.3));s=(.07+f[3]*.13)*Math.min(1,k*9)*(1-k/1.5)}}
  else{const te=BURST+((i-560)/340)*3.1,k=t-te;if(k>0&&k<1.3){const m=new THREE.Matrix4().compose(shipAt(te),new THREE.Quaternion().setFromEuler(new THREE.Euler(...shipRot(te))),V(1,1,1));const h=hatchDir.clone().multiply(V(1.4,1.22,1.22)).applyMatrix4(m),d=hatchDir.clone().transformDirection(m);pos.copy(h).addScaledVector(d,k*3.4).add(V(f[0],f[1],f[2]).multiplyScalar(.5+k*1.6));s=(.14+f[3]*.24)*Math.min(1,k*8)*(1-k/1.3)}}
  M.compose(pos,Q,V(s,s,s));foam.setMatrixAt(i,M)}foam.instanceMatrix.needsUpdate=true;
 // door & window
 doorP.rotation.y=kf(t,[[IN+.15,-2.4],[IN+.5,0,'in'],[BURST,0],[BURST+.12,-2.6,'out']]);
 pip2.g.visible=t>IN+.55;const up=ease.back(clamp((t-IN-.55)/.35));pip2.g.position.y=lerp(-1,-.22,up);const q=t<BURST-.35?[blink(t),1.8,.6]:[1.4,1.3,1.9];pip2.expr(q[0],q[1],q[2],t>BURST-.6?-.9:0,0);pip2.g.position.x=t>BURST?Math.sin(t*40)*.02:0;
 // camera
 let sx=0,sy=0;const q1=t>SNAP&&t<SNAP+.4?.08*(1-(t-SNAP)/.4):0,q2=t>GO&&t<IN?.035:0,q3=t>IN&&t<IN+.4?.12*(1-(t-IN)/.4):0,q4=t>BURST&&t<BURST+.8?.06:0;[sx,sy]=shake(t,q1+q2+q3+q4,55);
 const z=kf(t,[[0,8.6],[.35,8.8],[1.6,10.2,'out'],[6.2,10],[8,9.5],[10.4,9.9],[12.4,9.6],[13,8.2],[16,7.4],[16.6,10],[19.4,9.8],[20.2,8],[21.6,7.6],[22.4,10,'out'],[25,10.4]]);
 const l=kf(t,[[0,[.1,.5]],[1.6,[0,0]],[12.4,[0,0]],[13,[-.1,-.75]],[16,[-.15,-.95]],[16.6,[0,0]],[19.4,[0,.1]],[20.2,[.55,1.1]],[21.6,[.6,1.1]],[22.6,[.5,.8],'out']]);
 cam.position.set(l[0]+sx,l[1]+sy,z);cam.lookAt(l[0]+sx*.5,l[1]+sy*.5,0)});

window.warp=T=>kf(T,[[0,0],[3,3,'lin'],[9.6,12,'lin'],[13.9,16.1,'lin'],[22.8,25,'lin']]);
