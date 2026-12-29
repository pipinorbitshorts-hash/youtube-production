import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,rng,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,stand} from './pipchar.js';import {moon,Y} from './moon.js';
const V=(...a)=>new THREE.Vector3(...a);
const K=setup({dur:33.5,env:.35,exposure:1.05,captions:[
 {t0:0,t1:2.4,s:"There goes\nPip's *helmet!*",size:108},
 {t0:3.0,t1:4.9,s:'Moon Fox:\n*"On it!"*'},
 {t0:7.7,t1:10.0,s:"That's a *bucket*"},
 {t0:12.5,t1:15.3,s:"That's a *fish*"},
 {t0:18.0,t1:20.6,s:"Whose is *THAT?*",size:112},
 {t0:21.6,t1:23.6,s:'*uh oh.*',size:130},
 {t0:24.0,t1:26.4,s:"HE has\n*Pip's helmet!*"},
 {t0:26.8,t1:29.0,s:'*SWAP!*',size:160},
 {t0:29.6,t1:33.5,s:'*Good* fox.',size:120}]});
const {scene,cam,sun}=K;scene.background=starSky('#0b1030','#1b2a63','#4a63a8',8);
const key=sun([-6,12,9],3,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#b5c8ff','#5b3f86',.9));moon(scene);
const glassM=()=>new THREE.MeshStandardMaterial({color:'#bfe9ff',transparent:true,opacity:.24,roughness:.04,metalness:.1,depthWrite:false});
function bubble(){const g=new THREE.Group();const s=sph(1,glassM(),[0,0,0],g);s.castShadow=false;s.renderOrder=4;const r=mesh(new THREE.TorusGeometry(.62,.085,14,56),mat('#ff8a2b',{roughness:.35}),[0,-.78,0],g);r.rotation.x=Math.PI/2;const h=mesh(new THREE.TorusGeometry(.8,.035,8,30,.9),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.75}),[0,0,.55],g);h.rotation.set(-.3,-.45,1.9);h.castShadow=false;scene.add(g);return g}
const pip=makePip();scene.add(pip.g);const SC=.92,PY=Y(0,0)+FOOT*SC;const BR=.93,HEAD=V(0,PY+.5*SC,0);
const small=bubble(),big=bubble();
// giant
const gi=makePip({body:'#ffd9e6',accent:'#8a5cff',badge:'#ffd23f'});scene.add(gi.g);const GS=5;gi.g.scale.setScalar(GS);
// bucket
const bucket=new THREE.Group();scene.add(bucket);{const m=mat('#9fb0c8',{metalness:.7,roughness:.3,side:THREE.DoubleSide});cyl(.62,.76,1.0,m,[0,0,0],bucket,true);cyl(.62,.62,.04,m,[0,.5,0],bucket);for(const y of[-.46,.42]){const r=mesh(new THREE.TorusGeometry(y<0?.76:.63,.04,10,48),m,[0,y,0],bucket);r.rotation.x=Math.PI/2}const h=mesh(new THREE.TorusGeometry(.76,.03,8,40,Math.PI),mat('#ff6b5a'),[0,-.42,0],bucket);h.rotation.set(-1.1,0,Math.PI)}
// fish bowl
const bowl=new THREE.Group();scene.add(bowl);{const s=sph(.95,glassM(),null,bowl);s.castShadow=false;s.renderOrder=5;const w=mesh(new THREE.SphereGeometry(.92,48,30,0,Math.PI*2,Math.PI*.36,Math.PI*.64),new THREE.MeshStandardMaterial({color:'#3fb4ff',transparent:true,opacity:.42,roughness:.1,depthWrite:false}),null,bowl);w.castShadow=false;w.renderOrder=3;const r=mesh(new THREE.TorusGeometry(.93*Math.sin(Math.PI*.36),.02,8,48),mat('#dff5ff'),[0,.92*Math.cos(Math.PI*.36),0],bowl);r.rotation.x=Math.PI/2}
const fish=new THREE.Group();scene.add(fish);{const o=mat('#ff7a1f',{roughness:.35});const b=sph(.2,o,null,fish);b.scale.set(1.25,.9,.6);const tl=mesh(new THREE.ConeGeometry(.16,.24,16),o,[-.32,0,0],fish);tl.rotation.z=-Math.PI/2;tl.scale.z=.35;const fn=mesh(new THREE.ConeGeometry(.09,.16,12),o,[0,.2,0],fish);fn.scale.z=.4;for(const z of[-1,1]){const e=sph(.07,mat('#fff'),[.12,.05,z*.1],fish);sph(.037,mat('#15151f'),[.14,.05,z*.155],fish)}}
// fox
const fox=new THREE.Group();scene.add(fox);const fw=mat('#e9e4ff',{roughness:.6}),fl=mat('#8f7be0',{roughness:.6}),fd=mat('#3a2f63');const FB=new THREE.Group();fox.add(FB);
{const b=sph(.36,fw,[0,.62,-.12],FB);b.scale.set(.9,.88,1.35);const ch=sph(.26,mat('#fff',{roughness:.7}),[0,.6,.22],FB);ch.scale.set(.95,1.1,.8)}
const fh=new THREE.Group();fh.position.set(0,1.05,.36);FB.add(fh);{const h=sph(.36,fw,null,fh);h.scale.set(1.12,.92,.95);const sn=mesh(new THREE.ConeGeometry(.17,.36,24),mat('#fff',{roughness:.6}),[0,-.1,.42],fh);sn.rotation.x=Math.PI/2;sph(.06,fd,[0,-.09,.6],fh);for(const k of[-1,1]){const e=mesh(new THREE.ConeGeometry(.17,.5,20),fw,[k*.23,.42,-.02],fh);e.rotation.z=-k*.22;e.scale.z=.55;const i=mesh(new THREE.ConeGeometry(.1,.34,16),mat('#ff9ecb'),[k*.23,.4,.05],fh);i.rotation.z=-k*.22;i.scale.z=.4;const t=mesh(new THREE.ConeGeometry(.075,.18,16),fl,[k*.268,.6,-.02],fh);t.rotation.z=-k*.22;t.scale.z=.6}
 const m=mesh(new THREE.TorusGeometry(.1,.035,10,24,4.6),mat('#ffd23f',{emissive:'#a87400',emissiveIntensity:.6}),[0,.17,.325],fh);m.scale.setScalar(.62);m.rotation.z=.9}
const FF=face(fh,{y:.03,z:.3,s:.85,gap:.18,mouth:false});
const tail=new THREE.Group();tail.position.set(0,.68,-.52);FB.add(tail);{const a=sph(.24,fw,[0,.2,-.2],tail);a.scale.set(.9,1.5,.9);a.rotation.x=-.7;const b=sph(.2,fl,[0,.52,-.42],tail);b.scale.set(.85,1.3,.85);b.rotation.x=-.5}
const FL=[[-.19,.28],[.19,.28],[-.19,-.42],[.19,-.42]].map(([x,z])=>{const p=new THREE.Group();p.position.set(x,.46,z);FB.add(p);cap(.085,.24,fw,[0,-.2,0],p);sph(.105,fl,[0,-.38,.03],p);return p});
// fox path: [t, x, z]
const FP=[[0,[-4.6,-2.4]],[2.5,[-4.6,-2.4]],[3.05,[-1.35,.9]],[4.75,[-1.35,.9]],[5.75,[3.0,-13]],[6.5,[3.0,-13]],[7.45,[1.2,-.45]],[10.1,[1.2,-.45]],[10.95,[3.2,-13]],[11.5,[3.2,-13]],[12.3,[1.2,-.45]],[15.2,[1.2,-.45]],[15.4,[1.2,-.45]],[16.3,[1.2,-15]],[17.4,[1.0,-15.8]],[20.4,[1.7,-4.9]],[21.0,[1.7,-4.9]],[21.7,[-1.45,.55]],[33.5,[-1.45,.55]]];
const foxAt=t=>kf(t,FP);
const HOPS=[[0,.0,0,1.4],[.62,.9,-2.2,1.3],[1.2,1.9,-5.2,1.1],[1.75,2.7,-9,.9],[2.3,3.4,-14,.5]];
const dustEv=[];for(const[a,b]of[[2.55,3],[4.8,5.7],[6.6,7.4],[10.2,10.9],[11.55,12.2],[15.45,16.2],[21.05,21.65]])for(let u=a;u<b;u+=.09){const p=foxAt(u);dustEv.push({t:u,p:[p[0],Y(p[0],p[1])+.05,p[1]],n:6,v:.6,up:.8,size:.09,life:.55})}
HOPS.slice(1,4).forEach(h=>dustEv.push({t:h[0],p:[h[1],Y(h[1],h[2])+.05,h[2]],n:12,v:1,up:.9,size:.08,life:.6}));for(let i=0;i<14;i++)dustEv.push({t:21.2+i*.16,p:[(i%5-2)*2.2,-2.0,-13+((i*7)%3)],n:12,v:3,up:3,size:.28,life:1,g:2});
const dust=bursts(scene,dustEv,'#e2d8ff');
const sparkle=bursts(scene,[{t:28.55,p:[0,HEAD.y,0],n:40,v:2.4,up:2,size:.06,life:.9,g:.6}],'#fff3a0',{emissive:'#ffd23f',emissiveIntensity:1});
const GB=V(0,.5*GS,0);const giantY=t=>kf(t,[[21.2,-12],[23.6,1.3,'out'],[33.5,1.3]]);const GZ=-20;
window.AUDIO={music:[['chase',138,0,2.4,.6],['happy',122,3,5.8,.8],['sneaky',108,8,10,.75,false],['happy',126,10.1,12,.7],['sneaky',100,12.8,15.2,.75,false],['sneaky',92,17.6,20.6,.8],['chase',120,21.6,23.6,.6],['happy',126,26.8,33.5,.95]],ev:[[0,'pop',.7],[.02,'boing',.6],[.62,'bellhi',.35],[.62,'soft',.4],[1.2,'bellhi',.25],[1.75,'bellhi',.16],[1.0,'chirpdown',.4],[2.6,'whoosh',.5],[3.05,'chirp',.5],[3.4,'giggle',.35],[4.75,'whoosh',.7],...[0,1,2,3,4,5].map(i=>[4.8+i*.13,'foot',.35-.04*i]),[6.0,'crunch',.35],[6.25,'thud',.3],[6.6,'whoosh',.4],...[0,1,2,3,4].map(i=>[6.8+i*.13,'foot',.15+.05*i]),[7.55,'whoosh',.4],[7.75,'thud',.9],[7.76,'bell',.4],[9.0,'poplow',.4],[9.75,'pop',.6],[10.1,'whoosh',.6],[11.1,'splat',.3],[11.6,'whoosh',.4],[12.45,'splat',.6],[12.5,'pop',.5],[13.4,'chirp',.3],[14.2,'poplow',.35],[14.5,'poplow',.35],[15.0,'pop',.5],[15.3,'whoosh',.6],[17.2,'roll',.8],[18.0,'roll',.8],[18.6,'creak',.5],[19.1,'roll',.8],[19.8,'creak',.4],[20.4,'thud',.8],[21.2,'thud',1],[21.7,'thud',1],[22.2,'thud',1],[21.1,'rise',.5],[22.8,'whooshlong',.7],[23.6,'thud',.9],[24.1,'bells',.5],[25.6,'chirp',.4],[26.8,'whooshlong',.7],[27.2,'rise',.35],[28.5,'click',.9],[28.55,'bells',.8],[28.3,'thud',.7],[29.7,'giggle',.5],[31.0,'chirp',.4],[31.6,'bellhi',.3]]};
K.expose(t=>{
 // Pip
 const g=pip.g;g.scale.setScalar(SC);stand(pip,t);let ex=[blink(t+.6),1.6,.5,0,0],y=0,lean=0,yaw=0;
 if(t<.6){y=Math.sin(clamp(t/.6)*Math.PI)*.55;pip.aL.rotation.z=-2.3;pip.aR.rotation.z=2.3;ex=[1.12,1.3,1.35,0,1]}
 else if(t<2.6){pip.aL.rotation.set(0,0,-2.4);pip.aR.rotation.set(0,0,2.4);yaw=.55;ex=[1.12,1.2,1.35,.8,.2]}
 else if(t<4.8){yaw=-.4;ex=[blink(t),1.7,.6,-.7,-.3]}else if(t<7.4){yaw=.4;ex=[blink(t),1.2,.4,.8,.1]}
 else if(t<10.1){ex=[1,1,.5,0,0];if(t>8.6)lean=Math.sin((t-8.6)*7)*.05;if(t>9.7)ex=[.55,1.5,.3,.7,0]}
 else if(t<12.4){yaw=.3;ex=[blink(t),1.1,.4,.7,.1]}
 else if(t<15.1){ex=[1,.9,.5,Math.sin((t-12.4)*2.2),.1]}
 else if(t<17.5){yaw=.2;ex=[.6,1.6,.3,.6,0]}
 else if(t<21){yaw=.25;ex=[1.12,1.2,t<19?.8:1.3,.5,.5];if(t<20.4)y=Math.abs(Math.sin(t*9))*.03}
 else if(t<26.7){ex=[1.12,1.1,1.35,0,1];pip.aL.rotation.set(-1.1,0,.3);pip.aR.rotation.set(-1.1,0,-.3);if(t<23.6)y=Math.abs(Math.sin(t*12))*.06;yaw=t>21.4?0:.2}
 else{ex=t<28.5?[1.12,1.3,1.2,0,1]:[blink(t),2.4,1.1,t>30?-.5:0,0];if(t>28.6&&t<30.4){pip.aL.rotation.set(0,0,-2.4+Math.sin(t*12)*.3);pip.aR.rotation.set(0,0,2.4-Math.sin(t*12)*.3);y=Math.abs(Math.sin((t-28.6)*6))*.16}if(t>30.6)pip.aL.rotation.set(-.4,0,-1.25+Math.sin(t*9)*.12)}
 g.position.set(0,PY+y,0);g.rotation.set(lean,yaw,0);pip.expr(...ex);const head=V(0,PY+y+.5*SC,0);
 // small bubble
 small.visible=true;let sp=head.clone(),ss=BR,sr=0;if(t<2.35){let i=0;while(i<3&&t>=HOPS[i+1][0])i++;const a=HOPS[i],b=HOPS[i+1],k=(t-a[0])/(b[0]-a[0]);const y0=i==0?HEAD.y:Y(a[1],a[2])+BR*.95,y1=Y(b[1],b[2])+BR*.95;sp=V(lerp(a[1],b[1],k),lerp(y0,y1,k)+4*k*(1-k)*a[3],lerp(a[2],b[2],k));sr=-t*5}else if(t<21.2)small.visible=false;
 // giant
 gi.g.visible=t>21;const gy=giantY(t);const wob=t<23.6?Math.sin(t*20)*.05:0;gi.g.position.set(wob,gy+Math.sin(t*1.2)*.12,GZ);stand(gi,t);gi.expr(t<24?1:blink(t+.3),t>26.7?2.4:t>24?1.1:1.6,t>26.7?1.1:.4,0,-.9);gi.head.rotation.x=.12;if(t>29.6){gi.aR.rotation.set(0,0,2.5+Math.sin(t*5)*.25)}gi.g.updateMatrixWorld(true);
 const tipW=gi.head.localToWorld(V(0,1.02,0));const ghead=V(gi.g.position.x,gi.g.position.y+.5*GS,GZ);
 if(t>=21.2){const k=ease.io(clamp((t-26.8)/1.7));const end=head;sp=V(lerp(tipW.x,end.x,k)+Math.sin(k*Math.PI)*-2.6,lerp(tipW.y,end.y,k)+Math.sin(k*Math.PI)*1.2,lerp(tipW.z,end.z,k));ss=lerp(BR*1.35,BR,k);sr=k<1?k*6.283:0}
 small.position.copy(sp);small.scale.setScalar(ss);small.rotation.z=sr;
 // big helmet
 big.visible=t>17.2;const BS=BR/SC*GS;let bz=kf(t,[[17.2,-17],[20.4,-9.4],[26.8,-9.4]]);const by=Y(1.0,bz)*1.0+BS*.8;let bp=V(-.2,by+Math.abs(Math.sin(t*8))*(t<20.4?.12:0),bz-1.6),bw=t<20.4?Math.sin(t*8)*.05:0;if(t>26.8){const k=ease.io(clamp((t-26.8)/1.5));bp=V(lerp(bp.x,ghead.x,k)+Math.sin(k*Math.PI)*3.6,lerp(bp.y,ghead.y,k)+Math.sin(k*Math.PI)*4,lerp(bp.z,ghead.z,k))}big.position.copy(bp);big.scale.setScalar(BS);big.rotation.z=bw;
 // fox
 const[fx,fz]=foxAt(t),[nx,nz]=foxAt(t+.05);const sp2=Math.hypot(nx-fx,nz-fz)/.05;const run=clamp(sp2/4),ph=t*(run>.4?21:9);const pushing=t>17.3&&t<20.4;fox.position.set(fx,Y(fx,fz)+(run>.1?Math.abs(Math.sin(ph))*.16*run:0),fz);
 let fy=run>.05?Math.atan2(nx-fx,nz-fz):Math.atan2(0-fx,2.8-fz)*.55;if(pushing)fy=0;if(t>=21.7)fy=t<26.7?Math.PI*.86:.35;if(t>3.05&&t<4.7)fy=.75;fox.rotation.y=fy;fox.scale.setScalar(1.12);
 FL.forEach((l,i)=>{l.rotation.x=run>.05?Math.sin(ph+(i<2?0:Math.PI)+(i%2)*.5)*1.0*Math.max(run,.5):0});FB.rotation.x=run>.1?-Math.sin(ph)*.1*run:0;tail.rotation.set(0,Math.sin(t*(run>.1?4:13))*.55,0);fh.rotation.set(t>26.7?-.12:0,0,t>8&&t<9.6||t>13&&t<14.8?.28:0);if(t>3.3&&t<4.6){FL[1].rotation.x=-2.3}
 FF.set({open:t>29.6?.25+.9*(Math.sin(t*1.5)>.2?1:0):blink(t+1.3)*1.1,look:[t>8&&t<15?-.6:0,t>21.7&&t<26.6?1:.2]});fox.updateMatrixWorld(true);
 const mouth=fh.localToWorld(V(0,.55,.45)),fhead=fh.localToWorld(V(0,.42,0));
 // bucket: carried, on Pip, then on the fox
 bucket.visible=t>6.4&&(t<10.7||t>12.9);bucket.rotation.set(0,0,0);bucket.scale.setScalar(1);
 if(t<7.45){bucket.position.copy(mouth).add(V(0,.2,0));bucket.rotation.x=.3}else if(t<9.75){const k=clamp((t-7.45)/.3);bucket.position.lerpVectors(mouth.clone().add(V(0,.2,0)),head.clone().add(V(0,.28,0)),k);bucket.position.y+=Math.sin(k*Math.PI)*.7;bucket.rotation.z=(1-k)*-.6+(t>7.75?Math.exp(-(t-7.75)*4)*Math.sin((t-7.75)*24)*.16:0);bucket.rotation.y=g.rotation.y}
 else if(t<12){const k=clamp((t-9.75)/.35);const d=V(-1.3,Y(-1.3,-1.3)+.5,-1.3);bucket.position.lerpVectors(head.clone().add(V(0,.28,0)),d,k);bucket.position.y+=Math.sin(k*Math.PI)*.9;bucket.rotation.z=k*Math.PI}
 if(t>9.75&&t<21.7){bucket.visible=true;if(t>=10.1){bucket.position.set(-1.3,Y(-1.3,-1.3)+.5,-1.3);bucket.rotation.z=Math.PI}}
 if(t>=21.7){bucket.visible=true;const s=.62;bucket.scale.setScalar(s);bucket.position.copy(fhead).add(V(0,.24,0));bucket.rotation.set(.0,fy,.16)}
 // fish bowl
 bowl.visible=fish.visible=t>11.4;bowl.scale.setScalar(1);let bo;if(t<12.3)bo=mouth.clone().add(V(0,.5,0));else if(t<15.0){const k=clamp((t-12.3)/.3);bo=mouth.clone().add(V(0,.5,0)).lerp(head,k);bo.y+=Math.sin(k*Math.PI)*.6}else{const d=V(1.45,Y(1.45,-.3)+.62,-.3);const k=clamp((t-15.0)/.35);bo=head.clone().lerp(d,k);bo.y+=Math.sin(k*Math.PI)*.8;bowl.scale.setScalar(lerp(1,.68,k))}
 bowl.position.copy(bo);const fa=t<15.35&&t>12.6?kf(t,[[12.6,0],[13.6,1.25],[14.5,1.35],[15,2.2]]):t*1.1;const fr=t<15.35&&t>12.6?.76:.36;fish.position.copy(bo).add(V(Math.sin(fa)*fr*(t>12.6&&t<15?1:1),-.05+Math.sin(t*3)*.05+(t>31?Math.max(0,Math.sin((t-31)*3.1))*1.1:0),Math.cos(fa)*fr));fish.rotation.y=fa+(t>13.6&&t<14.5?Math.PI:0);
 if(t>12.6&&t<15){const q=kf(t,[[12.6,-.62],[13.5,.0],[14.4,.0],[14.9,.55]]);fish.position.set(bo.x+q,bo.y+.02+Math.sin(t*3)*.04,bo.z+.72);fish.rotation.y=0;fish.position.y-=.18}
 dust(t);sparkle(t);
 let am=0;if(t>21.2&&t<23.8)am=.07;if(t>7.75&&t<7.95)am=.04;if(t>20.35&&t<20.6)am=.08;const[sx,sy]=shake(t,am,50);
 const c=kf(t,[[0,[.0,1.9,6.6]],[.7,[.3,2.2,7.8]],[2.4,[.5,2.3,8.4]],[3.2,[-.5,1.9,7.8]],[4.7,[-.5,1.9,7.4]],[5.8,[.4,2.2,8.2]],[7.4,[.4,2.1,8]],[8.3,[.25,1.9,6.9]],[9.9,[.25,1.9,6.7]],[11,[.4,2.2,8.2]],[12.3,[.35,2.0,7.6]],[13.3,[.2,1.85,6.7]],[14.8,[.2,1.85,6.5]],[15.6,[.4,2.2,8.2]],[17.2,[.3,2.4,9]],[20.4,[.1,2.6,10.4]],[21.2,[0,2.4,10.4]],[23.6,[0,1.9,11.6]],[24.2,[0,2.6,8.5]],[26.4,[0,2.8,6.5]],[27.2,[0,2.1,12]],[28.8,[0,2.1,11.6]],[30.4,[-.1,1.9,10.2]],[33.5,[-.1,1.9,9.8]]]);
 const l=kf(t,[[0,[0,1.5,0]],[2.4,[.5,1.2,-1.5]],[3.2,[-.5,1.1,0]],[4.7,[-.5,1.1,0]],[5.8,[.4,1.2,-.5]],[8.3,[.2,1.35,0]],[9.9,[.2,1.35,0]],[11,[.4,1.2,-.5]],[13.3,[.2,1.4,0]],[14.8,[.2,1.4,0]],[15.6,[.3,1.2,-.5]],[17.2,[.2,1.4,-2]],[20.4,[0,1.7,-3]],[21.2,[0,1.7,-3]],[23.6,[0,2.1,-6]],[24.2,[0,6.9,-20]],[26.4,[0,7.0,-20]],[27.2,[0,2.0,-6]],[30.4,[0,1.7,-2]],[33.5,[0,1.7,-2]]]);
 cam.fov=t>23.8&&t<27.2?kf(t,[[23.8,45],[24.3,28],[26.6,26],[27.1,45]]):45;cam.updateProjectionMatrix();
 cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2]);
});
