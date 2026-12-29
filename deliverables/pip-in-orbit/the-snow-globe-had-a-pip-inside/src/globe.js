import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,track,FOOT,teal,coral,cream,orange,yellow,grey} from './pipkit.js';
const D=34;
const K=setup({dur:D,env:.45,exposure:1.06,captions:[{t0:0,t1:2.6,s:'Pip *shook* a\nsnow globe'},{t0:2.8,t1:5.2,s:'The *whole room*\nshook too'},{t0:6.6,t1:9.6,s:"There's a tiny Pip\n*inside*"},{t0:10.4,t1:12.2,s:'*Tap tap*',size:130},{t0:12.6,t1:14.6,s:'*TAP TAP*',size:165},{t0:15.6,t1:18.4,s:"So who's *outside?*"},{t0:20.2,t1:22.8,s:'Pip had *one* donut'},{t0:23.2,t1:25.6,s:'…and an *idea*'},{t0:29.6,t1:34,s:'*Infinite* donuts',size:112}]});
const{scene,cam,sun}=K;scene.background=sky('#101a4a','#2f3f96','#8a62c8',51,260);
sun([-4,8,8],2.7,'#fff0d8',8);scene.add(new THREE.HemisphereLight('#cfe0ff','#6a4a70',1));const rim=new THREE.DirectionalLight('#9ab8ff',1.6);rim.position.set(6,3,-6);scene.add(rim);
// One dome room. The same build is used at three sizes: the globe on the table, the room, and the room outside.
const RD=3.5;const wood=mat('#a5623d',{roughness:.6}),rug=mat('#ff8fa8',{roughness:.95}),fl=mat('#7d8fe0',{roughness:.8}),glass=new THREE.MeshPhysicalMaterial({color:'#dff2ff',transparent:true,opacity:.13,roughness:.04,metalness:0,side:THREE.DoubleSide,depthWrite:false});
const donutTex=mat('#ff7fb8',{roughness:.35}),dough=mat('#e3a35c',{roughness:.7});
function donut(){const g=new THREE.Group();mesh(new THREE.TorusGeometry(.5,.26,28,56),dough,[0,0,0],g).rotation.x=Math.PI/2;const i=mesh(new THREE.TorusGeometry(.5,.245,28,56),donutTex,[0,.055,0],g);i.rotation.x=Math.PI/2;const R=rng(9);for(let k=0;k<34;k++){const a=R()*6.28,r=.5+(R()-.5)*.34,s=mesh(new THREE.CapsuleGeometry(.018,.07,4,8),mat(['#fff','#ffe27a','#7fe0ff','#a0ff9a'][k%4]),[Math.cos(a)*r,.055+Math.sqrt(Math.max(0,.245**2-(r-.5)**2)),Math.sin(a)*r],g);s.rotation.set(Math.PI/2,0,R()*6)}return g}
function room(level){const g=new THREE.Group();const lo=level===0;
 cyl(RD+.12,RD+.55,.75,wood,[0,-.4,0],g);cyl(RD+.2,RD+.2,.12,yellow,[0,.0,0],g);cyl(RD-.05,RD-.05,.1,fl,[0,.03,0],g);cyl(1.9,1.9,.04,rug,[0,.09,.3],g);
 const d=mesh(new THREE.SphereGeometry(RD+.1,64,40,0,6.2832,0,Math.PI*.5),glass,[0,.05,0],g);d.scale.y=1.36;d.castShadow=d.receiveShadow=false;
 // table
 cyl(.62,.62,.09,cream,[1.15,.98,.55],g);cyl(.09,.14,.9,grey,[1.15,.5,.55],g);cyl(.36,.42,.08,grey,[1.15,.12,.55],g);
 // shelf and lamp
 box(1.5,.1,.45,.04,wood,[-1.55,1.75,-1.75],g);for(let i=0;i<5;i++)box(.16,.42+.1*(i%3),.3,.03,mat(['#ff6b4a','#19b5a5','#ffd23f','#7aa8ff','#c08bff'][i]),[-2.05+i*.2,2.03+.05*(i%3),-1.75],g);sph(.17,coral,[-1.05,1.97,-1.7],g);cyl(.04,.05,2.3,grey,[2.0,1.2,-1.6],g);const sh=mesh(new THREE.ConeGeometry(.45,.5,40,1,true),mat('#ffe9b0',{emissive:'#ffb84d',emissiveIntensity:.7,side:THREE.DoubleSide}),[2.0,2.45,-1.6],g);
 g.pip=makePip();g.add(g.pip.g);g.donut=donut();g.add(g.donut);
 const NS=lo?60:220;g.snow=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}),NS);g.snow.frustumCulled=false;g.add(g.snow);const R=rng(40);g.fr=[...Array(NS)].map(()=>[R(),R(),R(),R()]);g.NS=NS;return g}
const GS=.115; // each globe is this fraction of the room that holds it
const mid=room(1);scene.add(mid);const tiny=room(0);scene.add(tiny);
// the outer Pip, seen huge through the glass
const big=makePip();scene.add(big.g);const BS=1/GS*.62;const bigDonut=donut();scene.add(bigDonut);const TBL=V(1.15,1.03,.55);
const knuck=new THREE.Group();scene.add(knuck);sph(1.15,orange,[0,0,0],knuck);const armb=cyl(.75,.9,7,mat('#fdfdff',{roughness:.3}),[0,3.9,-.2],knuck);
const crash=bursts(scene,[{t:28.15,pos:[0,.6,.9],v:1.7,s:1.4,up:.4}],{size:.12,speed:3.2,life:.9,color:'#ffe9f3',per:46});const tap=bursts(scene,[{t:12.7,pos:[-.4,4.9,2.6],s:.7},{t:13.2,pos:[-.4,4.9,2.6],s:.7}],{size:.09,speed:2,life:.5});
const PO=[[0,'hold'],[2.6,'recoil'],[4.4,'idle'],[5.4,'think'],[8.6,'recoil'],[9.8,'idle'],[10.3,'point'],[11.3,'hips'],[12.7,'recoil'],[14.6,'idle'],[16.4,'waveL'],[18.3,'recoil'],[19.6,'idle'],[20.0,'hold'],[23.0,'think'],[23.9,'pointUp'],[24.9,'hold'],[27.4,'idle'],[28.15,'recoil'],[29.4,'cheer'],[31.4,'hips'],[32.4,'cheer']];
const EO=[[0,'grin'],[2.5,'shock'],[4.6,'left'],[5.4,'right'],[6.6,'right'],[8.5,'shock'],[10.2,'squint'],[11.3,'right'],[12.7,'scream'],[13.8,'up'],[16.4,'up'],[18.3,'shock'],[20.0,'down'],[21.4,'happy'],[23.0,'squint'],[23.9,'grin'],[25,'right'],[27.0,'up'],[28.15,'scream'],[29.3,'happy'],[31.6,'grin'],[32.4,'happy']];
const RYK=[[0,.25],[2.6,.25],[2.8,0],[5.2,0],[5.5,.8],[9.8,.8],[12.6,.8],[12.8,0,'out'],[14.8,0],[15.4,2.9],[19.4,2.9],[19.8,0],[24.7,0],[25.0,.85],[27.2,.85],[27.4,.1],[34,0]];
const shk=t=>seg(t,.05,2.3)?1:0;
function drive(r,t,lv){const p=r.pip;const x=kf(t,[[0,0],[5.2,0],[5.6,.05],[9.8,.05],[15,-.1],[19.8,-.2],[24.6,-.15],[25,.05],[27.2,.05],[27.5,-1.35,'out'],[34,-1.35]]),z=kf(t,[[0,.75],[5.6,.75],[15.2,.2],[19.6,.75],[34,.75]]);p.g.position.set(x,FOOT+.1,z);p.g.rotation.set(0,kf(t,RYK),0);p.act(t,PO,EO);
 if(shk(t)){const s=Math.sin(t*24)*.22;p.aL.rotation.x=p.aR.rotation.x=-1.35+s;p.core.position.y=Math.abs(s)*.12}else p.core.position.y=0;
 if(seg(t,10.4,11.2))p.aR.rotation.x=-1.3-Math.max(0,Math.sin((t-10.4)*Math.PI*4))*.45;if(seg(t,16.5,18.2))p.aL.rotation.z-=Math.sin(t*12)*.35;
 if(t>29.4&&t<31.4||t>32.4){p.core.position.y=Math.abs(Math.sin(t*8))*.22}
 // room rattles while anyone shakes the globe that contains it
 const j=shk(t)*.075+(t>28.15?.12*Math.exp(-(t-28.15)*5):0)+(seg(t,12.7,13.7)?.045*Math.abs(Math.sin((t-12.7)*Math.PI*2)):0);r.jx=Math.sin(t*47)*j;r.jz=Math.sin(t*39)*j;r.rotation.z=Math.sin(t*24)*j*.5;
 // snow: whirls after the shake, then settles
 const e=t<2.3?1:Math.exp(-(t-2.3)*.28);for(let i=0;i<r.NS;i++){const f=r.fr[i],a=f[0]*6.28+t*(.4+f[3])*(.3+e*2),rr=Math.sqrt(f[1])*(RD-.5),fall=((f[2]*4.2-t*(.35+f[3]*.4)+shk(t)*Math.sin(t*20+i)*.3)%4.2+4.2)%4.2;const h=fall*Math.sqrt(Math.max(0,1-(rr/RD)**2));const fp=V(Math.cos(a)*rr,.15+h,Math.sin(a)*rr);const near=lv?clamp((fp.distanceTo(CAM)-2.6)/1.8):1;M.compose(fp,Q,V(near,near,near).multiplyScalar((.03+f[3]*.035)*(lv?1:1.7)*(t>19?.6:1)));r.snow.setMatrixAt(i,M)}r.snow.instanceMatrix.needsUpdate=true;
 // the donut each Pip owns
 const d=r.donut;d.visible=t>19.95;p.g.updateMatrixWorld(true);const s=.42;if(d.visible){const u=smooth(t,25.2,25.8),drop=smooth(t,26.2,26.75,'in');const inv=r.matrixWorld.clone().invert();const h=V(0,-.5,.72).applyMatrix4(p.g.matrixWorld).applyMatrix4(inv);const over=TBL.clone().add(V(0,(RD*1.36+.8)*GS+.45,0));d.position.copy(h).lerp(over,u);d.position.y-=drop*.5;d.rotation.set(.9*(1-u),t*.6*(1-u),0);const k=ease.back(smooth(t,19.95,20.25,'lin'))*(1-drop*(1-GS*1.0)*.86);d.scale.setScalar(s*k+.001);d.visible=t<26.75}
}
const CAM=V();const M=new THREE.Matrix4(),Q=new THREE.Quaternion();
// donut that arrives from outside
const landed=donut();scene.add(landed);const landedT=donut();scene.add(landedT);
K.expose(t=>{
 const cp=kf(t,[[0,[.15,2.6,8.4]],[2.6,[0,2.9,9.6]],[5,[0,2.9,9.4]],[6.3,[1.05,1.75,3.6]],[9.4,[1.1,1.7,3.2]],[10.2,[.6,2.3,6.4]],[12.1,[.6,2.4,6.6]],[12.6,[0,3.5,11.4],'out'],[14.4,[0,3.5,11.2]],[15.6,[.1,2.7,9.6]],[19.2,[.1,2.7,9.2]],[20.2,[0,2.3,7.0]],[24.6,[0,2.3,6.6]],[25.3,[.6,2.3,6.6]],[26.7,[.7,2.3,6.2]],[27.1,[0,3.4,11.2],'out'],[28.2,[0,3.3,11.0]],[29.4,[0,2.8,9.8]],[34,[.1,2.8,9.2]]]);
 const cl=kf(t,[[0,[.05,2.0,0]],[2.6,[0,2.35,0]],[5,[0,2.35,0]],[6.3,[1.1,1.55,.5]],[9.4,[1.13,1.5,.55]],[10.2,[.55,1.75,0]],[12.1,[.55,1.75,0]],[12.6,[0,3.2,0],'out'],[14.4,[0,3.2,0]],[15.6,[.1,2.6,0]],[19.2,[.1,2.6,0]],[20.2,[-.1,1.85,0]],[24.6,[-.1,1.85,0]],[25.3,[.5,1.8,0]],[26.7,[.6,1.8,0]],[27.1,[0,3.1,0],'out'],[28.2,[0,2.9,0]],[29.4,[0,2.45,0]],[34,[.05,2.45,0]]]);
 CAM.set(...cp);
 mid.position.set(0,0,0);mid.updateMatrixWorld(true);drive(mid,t,1);mid.position.set(mid.jx,0,mid.jz);mid.updateMatrixWorld(true);
 // tiny globe: in hands while shaken, then on the table
 const hands=V(0,-.62,.78).applyMatrix4(mid.pip.g.matrixWorld);const u=smooth(t,2.3,2.75);drive(tiny,t,0);const pos=hands.clone().lerp(TBL.clone().add(V(mid.jx,.095,mid.jz)),u);if(shk(t))pos.y+=Math.sin(t*24)*.13;pos.y+=Math.sin(u*Math.PI)*.35;tiny.position.copy(pos);tiny.rotation.z=shk(t)*Math.sin(t*24+.6)*.25;const gs=GS*1.55;tiny.scale.setScalar(gs);tiny.updateMatrixWorld(true);
 // the outer Pip leans in from behind the glass
 const bo=t>11.8&&t<20.2||t>25.4;big.g.visible=bo;const up=t<21?smooth(t,14.6,15.8)*(1-smooth(t,19.2,20.1)):0;big.g.scale.setScalar(4.6);big.g.position.set(.3,lerp(-7.5,-.9,up),-9.5);big.g.rotation.set(0,0,0);if(t<21){big.act(t,[[0,'idle'],[16.4,'waveR'],[18.3,'recoil']],[[0,'o'],[16.4,'happy'],[18.3,'shock']]);if(seg(t,16.5,18.2))big.aR.rotation.z+=Math.sin(t*12)*.35}else{big.g.position.y=lerp(-7.5,-1.1,smooth(t,29.6,30.6));big.act(t,[[0,'idle'],[30.4,'cheer']],[[0,'happy']]);big.g.position.y+=t>30.6?Math.abs(Math.sin(t*8))*.5:0}big.g.visible=t<21?up>0:t>29.6;
 // giant knuckle on the glass
 knuck.visible=seg(t,12.2,14.4);const kn=t<12.7?smooth(t,12.2,12.68):1-smooth(t,13.7,14.3);const pk=seg(t,12.7,13.7)?Math.abs(Math.sin((t-12.7)*Math.PI*2)):0;knuck.position.set(-.4,lerp(10.5,6.0,kn)+pk*.75,1.6);
 // big donut drops through the top
 const ts=26.95;landed.visible=t>ts;if(landed.visible){const k=clamp((t-ts)/(28.15-ts));const y=lerp(11,.95,k*k)+(t>28.15?Math.abs(ring(t,28.15,11,4.5))*.7:0);const sq=t>28.15?ring(t,28.15,22,5)*.18:0;landed.position.set(.35,y,1.3);landed.rotation.set(.12+(1-k)*.5,t<28.15?t*2:28.15*2,0);landed.scale.set(2.05*(1-sq*.4),2.05*(1+sq),2.05*(1-sq*.4))}
 landedT.visible=t>ts;if(landedT.visible){const p=landed.position.clone().sub(mid.position);landedT.position.copy(p).applyMatrix4(tiny.matrixWorld);landedT.scale.copy(landed.scale).multiplyScalar(gs);landedT.rotation.copy(landed.rotation)}
 bigDonut.visible=false;if(t>28.1&&t<28.5){mid.pip.g.position.y+=.35*bump(t,28.15,.35)}
 crash(t);tap(t);
 const s=(t>28.15?.16*Math.exp(-(t-28.15)*5):0)+(seg(t,12.7,13.7)?.03*pk:0);const[ax,ay]=shake(t,s,50);cam.position.set(cp[0]+ax,cp[1]+ay,cp[2]);cam.lookAt(cl[0]+ax*.5,cl[1]+ay*.5,cl[2])});
