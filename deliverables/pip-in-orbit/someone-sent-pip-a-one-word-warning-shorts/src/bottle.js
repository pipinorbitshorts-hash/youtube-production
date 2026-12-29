import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,track,FOOT,teal,coral,cream,orange,yellow,grey} from './pipkit.js';
const D=33;
const note=(txt,s=150)=>tex(512,384,(c,w,h)=>{c.fillStyle='#fff3cf';c.fillRect(0,0,w,h);c.strokeStyle='#e6cf98';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#2b2f6b';c.textAlign='center';c.textBaseline='middle';if(txt){c.font=`${s}px Lilita`;c.save();c.translate(w/2,h/2);c.rotate(-.05);c.fillText(txt,0,0);c.restore()}else{c.lineWidth=6;c.strokeStyle='#2b2f6b';for(let i=0;i<9;i++){c.beginPath();const y=46+i*36;for(let x=40;x<w-40-(i==8?200:0);x+=6)c.lineTo(x,y+Math.sin(x*.21+i)*7*Math.sin(x*.043+i*2));c.stroke()}}});
const K=setup({dur:D,env:.4,exposure:1.06,captions:[
 {t0:0,t1:1.3,s:'*BONK!*',size:165},{t0:1.4,t1:3.6,s:'A note from\n*nobody*'},{t0:3.7,t1:6.2,s:"That's *Pip's*\nhandwriting"},{t0:8.0,t1:9.6,s:'*Oh.*',size:150},{t0:10,t1:13,s:'So somebody has\nto *send* it'},{t0:13.4,t1:16,s:'Pip had *a lot*\nto say'},{t0:16.2,t1:18.6,s:"It didn't *fit*"},{t0:19,t1:21.6,s:'The portal is\n*closing!*'},{t0:21.8,t1:23.6,s:'*One word*, then'},{t0:26.6,t1:29.4,s:'*Delivered.*',size:120},{t0:30.3,t1:32.4,s:'…to *who*?'}]});
const{scene,cam,sun}=K;scene.background=sky('#0a0c2c','#2a1a5c','#472a86',21);
const key=sun([-5,7,9],3,'#fff3dd',7);scene.add(new THREE.HemisphereLight('#8fb4ff','#3a2a66',.95));const glow=new THREE.PointLight('#a05cff',30,14,1.6);glow.position.set(2,3.2,-2);scene.add(glow);
// whirlpool: spiral arms on a tilted disc
const WP=V(1.55,3.75,-5);const swirl=tex(1024,1024,(c,w,h)=>{c.translate(w/2,h/2);const g=c.createRadialGradient(0,0,20,0,0,500);g.addColorStop(0,'#fff');g.addColorStop(.13,'#ffd6ff');g.addColorStop(.4,'#b05cff');g.addColorStop(.75,'rgba(70,90,255,.55)');g.addColorStop(1,'rgba(40,40,160,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,505,0,7);c.fill();c.lineCap='round';for(let a=0;a<7;a++)for(let i=0;i<90;i++){const u=i/90,r=45+u*430,q=a*.898+u*4.6;c.strokeStyle=['rgba(255,255,255,','rgba(120,240,255,','rgba(255,150,230,'][a%3]+(.55*(1-u))+')';c.lineWidth=26*(1-u*.7);c.beginPath();c.arc(0,0,r,q,q+.09);c.stroke()}});
const wp=mesh(new THREE.CircleGeometry(2.1,64),new THREE.MeshBasicMaterial({map:swirl,transparent:true,toneMapped:false,depthWrite:false}),WP.toArray(),scene);wp.castShadow=wp.receiveShadow=false;const wpT=new THREE.Group();
// porch and ship wall
const porch=new THREE.Group();scene.add(porch);box(5.6,.3,3.6,.12,cream,[-.6,-.15,-.2],porch);box(5.7,.12,3.7,.05,teal,[-.6,-.33,-.2],porch);
const wall=box(1.5,6.4,3.4,.3,cream,[-3.05,3.0,-.4],porch);box(1.56,.16,3.46,.07,teal,[-3.05,1.2,-.4],porch);
{const g=new THREE.Group();g.position.set(-2.27,1.35,.2);g.rotation.y=Math.PI/2;porch.add(g);const d=box(1.15,2.1,.1,.3,teal,[0,0,0],g);mesh(new THREE.TorusGeometry(.26,.06,12,40),grey,[0,.4,.07],g);mesh(new THREE.CircleGeometry(.26,32),new THREE.MeshBasicMaterial({color:'#ffd98a'}),[0,.4,.075],g)}
for(const x of[-1.4,-.2,1.0,2.05]){cyl(.045,.045,.75,grey,[x,.37,-1.75],porch)}const rail=cyl(.055,.055,3.9,coral,[.25,.78,-1.75],porch);rail.rotation.z=Math.PI/2;
const mail=new THREE.Group();mail.position.set(1.75,0,-.9);porch.add(mail);cyl(.05,.05,.9,grey,[0,.45,0],mail);box(.5,.4,.62,.14,coral,[0,1.02,0],mail);const flag=box(.05,.3,.08,.02,yellow,[.29,1.2,.1],mail);
// roof antenna that gets clipped
const ant=new THREE.Group();ant.position.set(-2.55,5.0,1.2);
const dish=new THREE.Group();scene.add(dish);cyl(.05,.05,1.0,grey,[0,.5,0],dish);const dd=mesh(new THREE.SphereGeometry(.42,32,16,0,6.3,0,1.2),mat('#ff6b4a',{side:THREE.DoubleSide}),[0,1.2,0],dish);dd.rotation.x=Math.PI-.8;sph(.1,yellow,[0,1.25,.2],dish);
// clock
const clock=new THREE.Group();clock.position.set(-2.1,3.35,.95);clock.rotation.y=.55;scene.add(clock);{const c=cyl(.52,.52,.12,mat('#fff'),[0,0,0],clock);c.rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(.52,.07,12,48),coral,[0,0,.05],clock);for(let i=0;i<12;i++){const b=box(.035,i%3?.07:.12,.02,.008,mat('#23233a'),[Math.sin(i*.5236)*.4,Math.cos(i*.5236)*.4,.08],clock);b.rotation.z=-i*.5236}}
const hand=(l,w,c)=>{const g=new THREE.Group();g.position.z=.11;clock.add(g);box(w,l,.03,.01,c,[0,l/2-.03,0],g);return g};const h1=hand(.27,.05,mat('#23233a')),h2=hand(.38,.035,coral);
const pip=makePip();scene.add(pip.g);
// bottle
function makeBottle(){const g=new THREE.Group(),gl=mat('#7fe6c8',{transparent:true,opacity:.42,roughness:.05,metalness:.1});const b=cyl(.17,.17,.42,gl,[0,0,0],g);mesh(new THREE.SphereGeometry(.17,32,16,0,7,0,1.57),gl,[0,.21,0],g);cyl(.06,.075,.2,gl,[0,.42,0],g);const c=cyl(.065,.055,.12,mat('#c98f55'),[0,.55,0],g);const p=cyl(.07,.07,.36,mat('#fff3cf'),[0,.02,0],g);p.rotation.z=.12;g.cork=c;g.paper=p;return g}
const bot=makeBottle();scene.add(bot);
const pg=new THREE.PlaneGeometry(1,.75);const paper=(m)=>{const p=mesh(pg,mat('#fff',{map:m,roughness:.9,side:THREE.DoubleSide,emissive:'#3a3322'}),null,scene);return p};
const duck=paper(note('DUCK')),letter=paper(note('')),blank=paper(note('…'));const crum=[0,1,2,3,4].map(i=>{const m=mesh(new THREE.IcosahedronGeometry(.13,1),mat('#fff3cf',{roughness:.9,flatShading:true}),null,scene);return m});
const pen=new THREE.Group();scene.add(pen);cyl(.03,.03,.34,coral,[0,0,0],pen);const pt=mesh(new THREE.ConeGeometry(.03,.09,16),mat('#23233a'),[0,-.21,0],pen);pt.rotation.x=Math.PI;
// meteor
const met=new THREE.Group();scene.add(met);mesh(new THREE.DodecahedronGeometry(.42,1),mat('#7a5560',{roughness:.9,flatShading:true}),[0,0,0],met);const NF=90,fl=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({toneMapped:false}),NF);fl.frustumCulled=false;scene.add(fl);const R=rng(6),fr=[...Array(NF)].map((_,i)=>{fl.setColorAt(i,new THREE.Color(['#ffe27a','#ff9a3d','#ff5a3d'][i%3]));return[R()-.5,R()-.5,R()-.5,R()]});
const stars=bursts(scene,[{t:.1,pos:[-.45,2.35,.8]},{t:32.85,pos:[1.55,4.6,-4.3],s:.8,v:.6}],{size:.1,speed:2.6,life:.7,grav:-2});const sparks=bursts(scene,[{t:7.2,pos:[-1.6,5.0,.9],v:1.6}],{size:.1,speed:3,life:.8});
// far-side mini porch seen through the whirlpool
const far=new THREE.Group();far.position.copy(WP).add(V(0,-1.0,.25));far.scale.setScalar(.36);scene.add(far);box(3,.25,1.5,.1,cream,[0,-.13,0],far);box(3.1,.1,1.6,.04,teal,[0,-.28,0],far);const pip2=makePip();far.add(pip2.g);pip2.g.position.set(0,FOOT,0);const fbot=makeBottle();scene.add(fbot);
const M=new THREE.Matrix4(),Q=new THREE.Quaternion();
const PX=-.45,HB=.1,MET=7.0,THROW=25.4;
const HEAD=V(PX,2.35,.75);
K.expose(t=>{
 wp.rotation.z=-t*.9;const pulse=1+Math.sin(t*2.1)*.03+(t<.6?.15*(1-t/.6):0)+(t>26.2?.18*Math.exp(-(t-26.2)*4):0);const ps=kf(t,[[15.5,1],[19,.72],[25.4,.42,'lin'],[26.1,.42],[26.6,.6,'back'],[29.4,.6],[30.6,1.2]]);wp.scale.setScalar(pulse*ps);glow.intensity=26+Math.sin(t*3)*6;
 // clock: runs out at the throw
 h2.rotation.z=-(t*.35+smooth(t,10,24)*18)-0;h1.rotation.z=-(1.2+t*.03+smooth(t,10,24)*1.5);if(t>19&&t<25.4){clock.scale.setScalar(1+.12*Math.abs(Math.sin((t-19)*Math.PI)));clock.rotation.z=Math.sin(t*30)*.03}else{clock.scale.setScalar(1);clock.rotation.z=0}clock.visible=false;
 // dish
 if(t<7.15){dish.position.set(-1.62,0,0);dish.position.set(-2.45,6.1,.2);dish.position.set(-1.75,4.55,.4)}dish.visible=true;
 {const k=t-7.18;dish.position.set(-1.95,2.9+0,-1.4);if(k>0){dish.position.x+=-k*1.0;dish.position.y+=k*3.2-k*k*1.2;dish.rotation.set(k*5,0,k*8);dish.visible=k<2.4}else dish.rotation.set(0,0,Math.sin(t*2)*.03)}
 // Pip staging
 const ry=kf(t,[[0,.15],[7.4,.1],[7.7,2.3,'out'],[8.0,2.3],[8.3,0,'out'],[10,.35],[19.0,.2],[19.2,1.9,'out'],[20.6,1.9],[20.9,.1,'out'],[23.8,.1],[24.4,2.35],[26.8,2.35],[27.4,.25],[29.6,.25],[30.0,2.5],[32,2.5]]);
 const sitk=smooth(t,10.3,10.6)*(1-smooth(t,23.3,23.6));const duckK=smooth(t,6.55,6.85)*(1-smooth(t,7.35,7.6));
 pip.g.position.set(PX,FOOT-.5*sitk-.32*duckK,.35);pip.g.rotation.set(0,ry,0);
 pip.act(t,[[0,'recoil'],[.8,'idle'],[1.4,'hold'],[6.3,'idle'],[6.55,'crouch'],[7.4,'recoil'],[8.05,'idle'],[8.4,'hold'],[10.3,'sit'],[11.6,'sit'],[23.4,'hold'],[24.3,'crouch'],[25.0,'scare'],[25.35,'point',.1],[26.8,'hips'],[28.2,'cheer'],[29.4,'idle'],[30.2,'think'],[32.3,'recoil']],
  [[0,'shut'],[.35,'scream'],[.9,'flat'],[1.4,'down'],[2.6,'o'],[3.7,'squint'],[4.6,'left'],[5.4,'ok'],[6.4,'down'],[7.35,'shock'],[8.4,'shock'],[9.4,'o'],[10.4,'up'],[11.6,'happy'],[13.6,'grin'],[16.2,'flat'],[17.2,'squint'],[19.1,'scream'],[20.2,'shock'],[21.8,'down'],[23.4,'happy'],[24.4,'grin'],[27,'grin'],[28.2,'happy'],[30.2,'flat'],[31,'o'],[32.3,'shock']]);
 if(t<.35)pip.core.rotation.x=-.32*ease.out(clamp(t/.12));
 const wr=seg(t,11.6,16)||seg(t,21.7,23.2);if(wr){pip.aR.rotation.set(-1.15+Math.sin(t*26)*.12,0,-.35+Math.sin(t*(t>21?31:15))*.22);pip.aL.rotation.set(-1.2,0,.25);pip.head.rotation.x=.3;pip.head.rotation.z=Math.sin(t*7)*.05}
 const st=seg(t,17,18.8);if(st){pip.aR.rotation.x=-1.2+Math.abs(Math.sin(t*13))*.25;pip.head.rotation.x=.25}
 if(t>25.0&&t<25.35)pip.aR.rotation.set(-2.9,0,.5);
 pip.g.updateMatrixWorld(true);const front=(y=-.42,z=.72,x=0)=>V(x,y,z).applyMatrix4(pip.g.matrixWorld);
 // bottle path
 bot.visible=true;bot.paper.visible=true;let bp,br=[0,0,0],bs=1.15;
 if(t<HB){const u=clamp((t+.35)/(HB+.35));bp=WP.clone().lerp(HEAD,u);bs=lerp(.3,1.15,u);br=[0,0,t*20]}
 else if(t<1.15){const u=(t-HB)/1.05;bp=HEAD.clone().add(V(u*1.15,1.15*4*u*(1-u)*.7-u*2.2,.25*u));br=[0,0,-u*8.2]}
 else{bp=V(.7,.17,1.0);br=[0,.3,-1.65]}
 if(t>1.4){bot.paper.visible=t>17.9&&false||t>23.3}
 if(t>6.8&&t<8.3){}
 if(t>10.8&&t<23.3){bp=V(.62,.5*1.15-.2,1.1);br=[0,0,0];bot.cork.visible=false}else bot.cork.visible=true;
 if(st){bp.x+=Math.sin(t*26)*.012}
 if(t>=23.3&&t<25.3){const u=smooth(t,23.3,23.6);bp=V(.62,.4,1.1).lerp(front(-.35,.72,.12),u);br=[0,0,-.2]}
 if(t>25.0&&t<THROW){const a=pip.aR.hand.getWorldPosition(new THREE.Vector3());bp=a;br=[.5,0,0]}
 if(t>=THROW){const u=clamp((t-THROW)/.95);const a=V(.25,2.3,.2);bp=a.lerp(WP,ease.out(u)*.999).add(V(0,Math.sin(u*Math.PI)*1.1,0));bs=lerp(1.15,.12,u);br=[u*9,0,u*14];bot.visible=u<1}
 bot.position.copy(bp);bot.rotation.set(...br);bot.scale.setScalar(bs);
 // papers
 duck.visible=seg(t,1.35,6.5)||seg(t,8.4,10.4);if(duck.visible){const u=t<7?ease.back(smooth(t,1.35,1.7,'lin')):ease.back(smooth(t,8.4,8.7,'lin'));const big=t<7?1.45:1.3;duck.position.copy(front(-.75,1.05,.0));duck.position.y=Math.max(duck.position.y,.75);duck.scale.setScalar(big*u+.001);duck.rotation.set(-.15,ry*.6+Math.sin(t*2)*.03,Math.sin(t*3)*.03)}
 const lv=seg(t,11.4,17.0);letter.visible=lv;if(lv){const g1=kf(t,[[11.4,.6],[13.4,.75],[16,1.12]]);letter.position.copy(front(-.62,1.0,0));letter.position.y=.6;letter.rotation.set(-1.0,ry*.5,0);letter.scale.set(g1*.95,g1*1.25,1)}
 blank.visible=seg(t,21.7,23.2);if(blank.visible){blank.position.copy(front(-.55,.95,0));blank.position.y=.5;blank.rotation.set(-.75,.1,0);blank.scale.setScalar(.85);if(t>22.7){blank.material.map=duck.material.map}else blank.material.map=letter.material.map}
 pen.visible=wr;if(wr){pip.aR.hand.getWorldPosition(pen.position);pen.position.add(V(.0,-.05,.18));pen.rotation.set(.5,0,.5)}
 // letter stuffed into the neck, then failed drafts
 crum.forEach((m,i)=>{const te=[17.0,18.5,19.4,20.2,20.9][i],k=t-te;m.visible=k>0&&t<33;const big=i===0?1.7:1.1;if(i===0&&t<18.45){m.position.set(.62,1.02+Math.abs(Math.sin(t*13))*.1,1.1);m.scale.set(big*.8,big,big*.8);m.visible=t>17}else{const k2=i===0?t-18.45:k;const u=clamp(k2/.6);const ex=[1.25,1.55,.95,-1.35,1.5][i],ez=[1.2,.7,1.55,1.35,1.4][i];m.position.set(lerp(.4,ex,u),.13+Math.sin(u*Math.PI)*.9,lerp(1,ez,u));m.scale.setScalar(big);m.rotation.set(u*6,i,u*5);if(k2<0)m.visible=false}});
 // meteor streak, right where the head was
 met.visible=seg(t,6.5,8.0);const mu=(t-MET)/.42,mp=V(PX,2.1,.6).add(V(-3.6,1.55,-3.6).multiplyScalar(mu*1.0));met.position.copy(mp);met.rotation.set(t*9,t*7,0);const dir=V(-3.6,1.55,-3.6).normalize();for(let i=0;i<NF;i++){const f=fr[i],u=(f[3]+t*3)%1,s=met.visible?.36*(1-u)*(.5+f[3]*.6):0;M.compose(mp.clone().addScaledVector(dir,-.2-u*2.6).add(V(f[0],f[1],f[2]).multiplyScalar(.5)),Q,V(s,s,s));fl.setMatrixAt(i,M)}fl.instanceMatrix.needsUpdate=true;
 stars(t);sparks(t);flag.rotation.x=t>26.4?-1.5*0:-1.5;flag.position.y=t>26.4?1.25:1.12;
 // the other side
 far.visible=t>29.2;const fs=ease.back(smooth(t,29.4,30.2,'lin'));far.scale.setScalar(.8*fs+.001);pip2.act(t,[[0,'idle'],[31.2,'pointUp'],[32.86,'recoil',.08]],[[0,'ok'],[31.2,'up'],[32.86,'scream']]);pip2.g.rotation.y=kf(t,[[30.4,2.6],[31.2,.0]]);
 fbot.visible=t>32.2;{const u=clamp((t-32.2)/.65);const tg=far.position.clone().add(V(.0,1.95,.1));fbot.position.set(3.4,6.6,-3.5).lerp(tg,u);fbot.scale.setScalar(.85);fbot.rotation.z=t*20;if(t>32.85){const k=t-32.85;fbot.position.copy(tg).add(V(k*2,k*2.2,0))}}
 // camera
 const cp=kf(t,[[0,[.15,2.9,9.2]],[1.4,[.05,2.8,9.0]],[2.4,[-.2,2.2,6.7]],[6.2,[-.2,2.2,6.5]],[6.6,[-.1,2.8,8.8]],[8.0,[-.1,2.7,8.6]],[8.8,[-.2,2.1,6.4]],[10,[-.2,2.1,6.4]],[11.2,[.0,2.3,7.2]],[16.4,[.1,2.2,6.7]],[18.8,[.1,2.2,6.6]],[19.3,[.2,2.9,8.8]],[21.4,[.2,2.8,8.6]],[22,[0,2.2,6.6]],[23.6,[.0,2.4,7.4]],[25.2,[.1,2.9,9.4]],[29.2,[.1,2.9,9.2]],[30.6,[1.1,3.7,4.2]],[32.5,[1.3,3.8,3.2]],[33,[1.3,3.8,3.1]]]);
 const cl=kf(t,[[0,[.0,2.5,0]],[1.4,[0,2.4,0]],[2.4,[-.35,1.75,0]],[6.2,[-.35,1.75,0]],[6.6,[-.1,2.4,0]],[8.0,[-.1,2.4,0]],[8.8,[-.35,1.75,0]],[10,[-.35,1.75,0]],[11.2,[-.1,1.6,0]],[16.4,[.0,1.45,0]],[18.8,[.0,1.45,0]],[19.3,[.15,2.5,0]],[21.4,[.15,2.4,0]],[22,[-.1,1.5,0]],[23.6,[-.1,1.8,0]],[25.2,[.1,2.6,0]],[29.2,[.1,2.6,0]],[30.6,[1.5,3.7,-5]],[33,[1.55,3.72,-5]]]);
 const s=.12*Math.exp(-Math.max(0,t-HB)*7)*(t>=HB?1:0)+(t>6.9?.16*Math.exp(-(t-6.95)*4)*(t>6.95?1:0):0)+(t>32.85?.03:0);const[ax,ay]=shake(t,s,55);cam.position.set(cp[0]+ax,cp[1]+ay,cp[2]);cam.lookAt(cl[0]+ax*.5,cl[1]+ay*.5,cl[2])});
