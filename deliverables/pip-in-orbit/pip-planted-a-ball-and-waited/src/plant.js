import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,FOOT,teal,grey,yellow,APOSE,AFACE,signBoard,moonSet} from './pipkit.js';
import {animal} from './shared/cast.js';
const D=35;
const K=setup({dur:D,env:.35,exposure:1.05,captions:[{t0:0,t1:2.2,s:'Pip planted a *ball*'},{t0:4.8,t1:6.4,s:'Nothing.'},{t0:6.9,t1:8.8,s:'*Singing* didn’t help'},{t0:9.3,t1:11.1,s:'*Nothing.*'},{t0:12.5,t1:14.5,s:'…still a *ball*'},{t0:23.9,t1:26.2,s:'It *GREW!*',size:140},{t0:26.8,t1:28.6,s:'Wait… *footprints?*'},{t0:29.0,t1:30.4,s:'Pip planted a *biscuit*'},{t0:32.3,t1:35,s:'*Gotcha*',size:130}]});
const{scene,cam,sun}=K;scene.background=sky('#070a2a','#1b2360','#5b4aa0',33,420);const key=sun([-4,8,6],2.7,'#fff0d8',7);const hemi=new THREE.HemisphereLight('#c9d8ff','#6a5f98',.8);scene.add(hemi);const rim=new THREE.DirectionalLight('#8fb0ff',1.5);rim.position.set(2,4,-7);scene.add(rim);
const moon=moonSet(scene,{seed:12,earth:[-2.3,8.0,-12],rocks:10});const gy=(x,z)=>Math.sqrt(1600-x*x-z*z)-40;
const MX=.95,MZ=.7;const dirt=mat('#8890b8',{roughness:1});const mound=sph(.46,dirt,[MX,-.06,MZ],scene);const hole=mesh(new THREE.CircleGeometry(.3,40),mat('#3c4168',{roughness:1}),[MX,.03,MZ+.06],scene);hole.rotation.x=-Math.PI/2;hole.castShadow=false;
const pip=makePip();scene.add(pip.g);const ham=animal('hamster',{scale:.72});scene.add(ham.g);
const board=signBoard(['DAY 1','DAY 2','DAY 5','DAY 9','DAY 10'],{w:1.35,h:.75,size:170});board.position.set(1.15,1.62,-1.2);board.rotation.y=-.1;scene.add(board);
const ball=mesh(new THREE.SphereGeometry(.3,48,32),mat('#fff',{map:tex(256,128,(c)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#ff4d5e';c.fillRect(i*32,0,32,128)}}),roughness:.35}),null,scene);
// the star
const shp=new THREE.Shape();for(let i=0;i<=10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.2:.42;shp[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const star=new THREE.Group();scene.add(star);const sg=new THREE.ExtrudeGeometry(shp,{depth:.12,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:5});sg.translate(0,0,-.06);const sm=mat('#ffd23f',{roughness:.35,emissive:'#ffb300',emissiveIntensity:.75});mesh(sg,sm,null,star);const glow=new THREE.PointLight('#ffd76a',0,5,1.6);star.add(glow);
const bis=new THREE.Group();scene.add(bis);const bm=mat('#d99a4e',{roughness:.85});const bd=cyl(.36,.36,.12,bm,null,bis);bd.rotation.x=Math.PI/2;for(let i=0;i<7;i++){const a=i*2.4,r=i?.11+.02*i:0;sph(.045,mat('#5a3420'),[Math.cos(a)*r,Math.sin(a)*r,.065],bis)}
// watering can in Pip's hand
const can=new THREE.Group();scene.add(can);cyl(.2,.23,.36,teal,null,can);const sp=cyl(.04,.06,.42,teal,[.32,.08,0],can);sp.rotation.z=-1.0;cyl(.1,.05,.08,teal,[.52,.2,0],can).rotation.z=-1.0;const h=mesh(new THREE.TorusGeometry(.15,.03,12,30,Math.PI),teal,[-.2,.02,0],can);h.rotation.z=Math.PI/2;
const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),mat('#7fdcff',{roughness:.05}),24);drops.frustumCulled=false;scene.add(drops);
const soil=bursts(scene,[{t:.45,pos:[MX,.3,MZ]},...[11.3,11.55,11.8,12.05].map(t=>({t,pos:[MX,.3,MZ],up:.8})),{t:14.9,pos:[MX,.3,MZ]},{t:19.0,pos:[MX,.3,MZ],s:.7},{t:19.9,pos:[MX,.3,MZ],s:.7},{t:29.3,pos:[MX,.3,MZ]}],{size:.1,speed:1.7,life:.6,grav:-6,color:'#8890b8',basic:false,per:18});
const spark=bursts(scene,[{t:24.1,pos:[MX,1.0,MZ],v:1.2},{t:25.2,pos:[MX,1.0,MZ]}],{size:.07,speed:2.4,life:.8,grav:-1,per:26});
// prints
const PR=[...Array(9)].map((_,i)=>{const x=1.55+i*.2,z=.95+(i%2?.09:-.09);const g=new THREE.Group();g.position.set(x,gy(x,z)+.012,z);scene.add(g);const m=mat('#565d8c',{roughness:1});const a=sph(.075,m,null,g);a.scale.y=.12;for(const k of[-1,0,1]){const b=sph(.026,m,[.095,0,k*.045],g);b.scale.y=.2}g.traverse(o=>o.castShadow=false);return g});
const zt=['z','Z','Z'].map(s=>{const m=mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:tex(128,128,(c)=>{c.font='110px Lilita';c.textAlign='center';c.textBaseline='middle';c.lineWidth=16;c.strokeStyle='#1a1f4c';c.strokeText(s,64,68);c.fillStyle='#fff';c.fillText(s,64,68)}),transparent:true,toneMapped:false,depthWrite:false}),null,scene);m.castShadow=false;return m});
const M=new THREE.Matrix4(),Q=new THREE.Quaternion();const PAT=[.95,1.25,1.55,15.1,15.35,29.6,29.8];
K.expose(t=>{
 const dip=Math.max(...[4.6,6.6,9.0].map(d=>clamp(1-Math.abs(t-d)/.28)));const night=Math.max(dip*1.0,smooth(t,15.9,16.7)*(1-smooth(t,22.7,23.3)),smooth(t,30.3,30.8)*.95);
 key.intensity=lerp(2.7,.35,night);key.color.set('#fff0d8').lerp(new THREE.Color('#9db4ff'),night);hemi.intensity=lerp(.8,.22,night);
 const day=t<4.6?0:t<6.6?1:t<9?2:t<23?3:4;board.show(day);board.scale.setScalar(1+.12*Math.max(0,ring(t,day===1?4.6:day===2?6.6:day===3?9.0:23.0,16,5)));
 // Pip
 const lie=Math.max(smooth(t,15.9,16.4)*(1-smooth(t,23.35,23.7,'back')),smooth(t,30.35,30.75));let x=kf(t,[[0,-.25],[2,-.25],[2.4,-.55],[4.55,-.55],[4.62,-.7],[9,-.7],[9.05,-.35],[11.1,-.35],[11.25,-.1],[12.3,-.1],[12.6,-.7],[14.5,-.7],[14.8,-.2],[15.6,-.3],[16.3,-.12],[23.5,-.12],[24.0,-.65],[28.6,-.65],[29.1,-.2],[30.0,-.25],[30.6,-.12]]);let y=FOOT,ry=kf(t,[[0,.85],[2,.8],[12.2,.9],[12.6,.35],[14.4,.35],[14.7,.9],[15.7,.7],[16.2,0],[23.6,0],[23.9,.8],[24.4,.35],[26.4,.35],[26.7,.95],[28.4,.6],[29,.9],[30.2,.7],[30.6,0]]);
 pip.act(t,[[0,'hold'],[.8,'crouch'],[2.2,'hold'],[4.6,'sit'],[6.6,'cheer'],[9,'sad'],[11.15,'crouch'],[12.45,'hold'],[14.7,'crouch'],[15.8,'idle'],[23.4,'recoil'],[24.1,'cheer'],[26.6,'recoil'],[27.7,'think'],[28.9,'hold'],[29.4,'crouch'],[30.3,'idle']],[[0,'happy'],[2.2,'ok'],[4.6,'o'],[6.6,'grin'],[9,'flat'],[11.15,'squint'],[12.5,'shock'],[13.4,'flat'],[14.7,'sad'],[15.9,'shut'],[23.35,'shock'],[24.1,'happy'],[26.6,'o'],[27.6,'squint'],[28.4,'grin'],[30.4,'shut']]);
 for(const p of PAT){const b=bump(t,p,.24);pip.aL.rotation.x-=b*.9;pip.aR.rotation.x-=b*.9;y-=b*.07}
 if(seg(t,.7,2.1)||seg(t,14.7,15.8)||seg(t,29.35,30.25))y-=.22;
 if(seg(t,4.6,6.6)){y=.72;pip.head.rotation.x=.25+.05*Math.sin(t*3)}
 if(seg(t,6.6,9)){const b=(t-6.6)*Math.PI/.4;y+=Math.abs(Math.sin(b))*.28;pip.core.rotation.z=Math.sin(b)*.18;ry+=Math.sin(b*.5)*.4;pip.expr(.4,1.6,1+.9*Math.sin(b*2))}
 if(seg(t,11.2,12.35)){y-=.25;pip.aL.rotation.x=-1.2+Math.sin(t*26)*.8;pip.aR.rotation.x=-1.2-Math.sin(t*26)*.8}
 if(seg(t,24.1,26.4)){y+=Math.abs(Math.sin((t-24.1)*7.5))*.42}
 y=lerp(y,.60,lie);pip.g.position.set(x,y,lerp(.55,-.1,lie));pip.g.rotation.set(0,ry,lie*1.42);
 if(lie>.6){pip.aL.rotation.set(-1.1,0,.2);pip.aR.rotation.set(-1.2,0,-.3);pip.head.rotation.z=0;pip.body.scale.x=1+.03*Math.sin(t*2.6);if(t>32.1){const o=smooth(t,32.1,32.35);pip.eyes[1].scale.y=1.45*lerp(.08,.95,o);pip.eyes[1].position.x=.19+.05*o;pip.eyes[0].scale.y=.1;pip.mouth.scale.set(lerp(1,2.2,o),.5,.3)}}
 if(seg(t,2.2,4.4))pip.aR.rotation.x=-1.45;
 pip.g.updateMatrixWorld(true);
 const hands=V(0,-.62,.72).applyMatrix4(pip.core.matrixWorld);
 // watering
 can.visible=seg(t,2.25,4.55);if(can.visible){const hp=pip.aR.hand.getWorldPosition(V());can.position.copy(hp).add(V(.12,.12,.1));can.scale.setScalar(Math.min(1,(t-2.25)*8));can.rotation.z=-.65*smooth(t,2.5,2.8)*(1-smooth(t,4.2,4.4));can.position.y-=.12;can.updateMatrixWorld(true)}
 for(let i=0;i<24;i++){const k=((t-2.8)*2+i/24)%1;const on=t>2.8+i*.02&&t<4.2;const p=V(0,-9,0);if(on){const a=V(.55,.2,0).applyMatrix4(can.matrixWorld);p.set(lerp(a.x,MX+((i*7)%5-2)*.07,k),lerp(a.y,.3,k*k),lerp(a.z,MZ,k)+((i*3)%5-2)*.04*k)}const s=on?.035:0;M.compose(p,Q,V(s,s*1.5,s));drops.setMatrixAt(i,M)}drops.instanceMatrix.needsUpdate=true;
 // hamster
 const H=ham.g;let hx=9,hry=-1.4,ph=0,run=0,arms=.6,hy=0,open=1,mw=1;
 if(t>16.8&&t<23){hx=kf(t,[[16.8,3.6],[17.4,2.7],[17.8,2.7],[18.6,1.72],[20.4,1.72],[20.7,1.75],[22.3,3.9]]);run=seg(t,16.8,17.4)||seg(t,17.8,18.6)||t>20.6?1:0;hry=t<20.4?-1.2:lerp(-1.2,1.35,smooth(t,20.4,20.7));if(seg(t,17.4,17.8))hry=-.2;arms=t>18.6&&t<20.3?1.3:t>20.3?1.2:.7;hy=run*Math.abs(Math.sin(t*14))*.07;mw=t>20.2?1.8:1}
 if(t>30.7){hx=kf(t,[[30.7,3.8],[31.35,1.5]]);run=t<31.35?1:0;hry=t<31.35?-1.35:-.75;hy=run*Math.abs(Math.sin(t*16))*.12;arms=1.35;open=t>31.4&&t<32.5?.06:t>32.5?1.25:1;mw=t<32.5?2:.6}
 H.visible=hx<8;H.position.set(hx,gy(hx,.95)+hy,.95);H.rotation.y=hry;const hs=t>31.35?1+.05*Math.sin((t-31.35)*9)*(t<32.5?1:0):1;H.scale.set(1,hs,1);
 ham.pose({...APOSE,pitch:.95,hx:t>32.5?-.35:-.2,fl:arms+run*Math.sin(t*18)*.2,fr:arms-run*Math.sin(t*18)*.2,bl:run*Math.sin(t*18)*.6,br:-run*Math.sin(t*18)*.6,phase:t*6});ham.face({...AFACE,open:open===1?blink(t,.4):open,look:t>32.4?[-.8,.1]:[-.2,-.1],mw,mh:t>32.5?.9:.35});H.updateMatrixWorld(true);
 const paws=V(0,.72,.62).applyMatrix4(H.matrixWorld);const T=V(MX,.02,MZ),top=V(MX,.72,MZ);
 // ball
 {ball.visible=t<.75||(t>12.0&&t<15.05)||(t>18.95&&t<22.6);const p=V();if(t<.75)p.lerpVectors(hands,V(MX,-.25,MZ),smooth(t,.12,.5,'in')).setY(lerp(hands.y,-.3,smooth(t,.12,.5,'in'))+.45*bump(t,.0,.5));else if(t<15.1){p.lerpVectors(V(MX,-.3,MZ),hands,smooth(t,12.05,12.45));p.y+=.7*bump(t,12.05,.4);if(t>14.6){p.lerpVectors(hands,V(MX,-.3,MZ),smooth(t,14.6,14.95,'in'))}}else{p.lerpVectors(V(MX,-.3,MZ),paws,smooth(t,19.0,19.4));p.y+=.35*bump(t,19.0,.4)}ball.position.copy(p);ball.rotation.set(.3,t<1?t*5:.6,.35)}
 // star: hamster plants it, later Pip keeps it at the back
 {star.visible=t>19.4;const a=V(paws.x,paws.y,paws.z),pl=V(MX,.78,MZ);const u=smooth(t,19.5,19.95);const p=V().lerpVectors(a,pl,t<20?u:1);const mv=smooth(t,28.6,29.0);p.lerp(V(1.15,2.45,-1.15),mv);p.y+=.5*bump(t,28.6,.4);star.position.copy(p);star.scale.setScalar(Math.min(1,Math.max(.001,(t-19.4)*8))*(1+.06*Math.sin(t*5))*(1+.5*Math.max(0,ring(t,24.1,12,3))));star.rotation.y=Math.sin(t*1.3)*.4;sm.emissiveIntensity=lerp(.55,1.1,night);glow.intensity=star.visible?lerp(1.5,6,night):0}
 // biscuit
 {bis.visible=t>28.95;const p=V().lerpVectors(hands,V(MX,.52,MZ),smooth(t,29.05,29.35,'in'));if(t>31.4){const s=smooth(t,31.4,31.7);p.lerp(paws.clone().add(V(-.12,-.1,.12)),s)}bis.position.copy(p);bis.rotation.y=lerp(.2,-.4,smooth(t,31.4,31.7));bis.scale.setScalar(Math.min(1,Math.max(.001,(t-28.95)*9)))}
 const dug=smooth(t,12.0,12.3)*(1-smooth(t,14.85,15.1));mound.scale.set(1,lerp(t<.45?.12:.62,.12,dug)-.05*PAT.reduce((s,p)=>s+bump(t,p,.24),0),1);hole.visible=t<.5||dug>.5;
 PR.forEach((g,i)=>{const x=1.55+i*.2;g.visible=t>20.72+(x-1.75)/(3.9-1.75)*1.6&&t>20.7});
 zt.forEach((m,i)=>{const u=((t-16.6)*.42+i/3)%1;m.visible=(t>16.6+i*.5&&t<22.8)||(t>30.8&&t<32.05);const hd=pip.head.getWorldPosition(V());m.position.copy(hd).add(V(.2+Math.sin(u*6+i)*.1,.65+u*1.3,.5));m.scale.setScalar((.5+u*.8)*Math.sin(Math.PI*Math.min(1,u*1.05)));m.quaternion.copy(cam.quaternion)});
 soil(t);spark(t);
 const c=kf(t,[[0,[.35,1.9,6.6]],[2.1,[.35,1.9,6.4]],[2.6,[.2,2.1,7.4]],[11,[.15,2.1,7.2]],[11.6,[.25,1.9,6.6]],[12.5,[0,1.9,6.6]],[14.5,[0,1.8,6.0]],[15,[.3,2.0,7.2]],[16.6,[.42,2.2,9.0]],[22.8,[.45,2.1,8.8]],[23.6,[.2,2.1,7.4]],[26.4,[.15,2.0,7.0]],[26.9,[.62,1.9,7.6]],[28.4,[.62,1.9,7.4]],[29,[.2,2.0,7.0]],[30.8,[.4,2.1,9.0]],[32,[.35,1.9,8.7]],[32.7,[.2,1.8,8.4]],[35,[.12,1.75,8.0]]]);
 const l=kf(t,[[0,[.35,1.5,0]],[2.6,[.15,1.75,0]],[11.6,[.25,1.5,0]],[14.5,[.05,1.55,0]],[16.6,[.42,1.65,0]],[22.8,[.45,1.6,0]],[23.6,[.2,1.75,0]],[26.4,[.15,1.75,0]],[26.9,[.62,1.5,0]],[28.4,[.62,1.5,0]],[29,[.2,1.6,0]],[30.8,[.4,1.6,0]],[32,[.35,1.5,0]],[32.7,[.2,1.5,0]],[35,[.12,1.45,0]]]);
 cam.position.set(...c);cam.lookAt(...l)});
