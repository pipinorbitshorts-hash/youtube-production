import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,rng,shake,bursts,starSky} from './common.js';import {kitchen} from './set.js';import {moon,Y} from './moon.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:35,env:.45,exposure:1.0,captions:[
 {t0:0,t1:2.9,s:'Same paper.\n*Not even close.*',size:104},
 {t0:3.2,t1:5.6,s:'Nothing added…'},
 {t0:5.7,t1:7.9,s:'…only the *shape*\nchanged'},
 {t0:8.8,t1:11.9,s:'Now take the\n*air away*'},
 {t0:12.3,t1:16.2,s:'Which one\nlands *first?*',size:108},
 {t0:17.6,t1:19.4,s:"*It's a tie!*",size:136},
 {t0:19.7,t1:22.7,s:'Again, *slowly*'},
 {t0:23.2,t1:25.7,s:'*Gravity* was never\nthe difference',size:90},
 {t0:26.0,t1:28.5,s:'The *air* was',size:116},
 {t0:28.8,t1:32.4,s:'Apollo 15:\n*hammer vs. feather*',size:88},
 {t0:32.9,t1:35,s:'*Also a tie*',size:132}]});
const {scene,cam,sun,text,r}=K;const A=new THREE.Group(),M=new THREE.Group();scene.add(A,M);kitchen(A,{tileA:['#c8553d','#d2644a','#b94a34'],grout:'#f0c9b8',counter:'#f1e6d2'});
const bgA=new THREE.Color('#c8553d'),bgM=starSky('#05060f','#0b1024','#1a2140',6);
const key=sun([-4,12,9],2.9,'#fff3df',9);scene.add(new THREE.HemisphereLight('#fff4ea','#a9764d',.85));
// paper: one sheet that can morph into a crumpled ball
const NX=26,NY=32,W=1.3,H=1.68;const pt=tex(512,660,(c,w,h)=>{c.fillStyle='#fffef6';c.fillRect(0,0,w,h);c.strokeStyle='#cfe1f3';c.lineWidth=4;for(let y=70;y<h;y+=42){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.strokeStyle='#ff7d8f';c.beginPath();c.moveTo(74,0);c.lineTo(74,h);c.stroke()});
function sheet(seed){const g=new THREE.PlaneGeometry(W,H,NX,NY);const m=mesh(g,new THREE.MeshStandardMaterial({map:pt,side:THREE.DoubleSide,roughness:.9,flatShading:true}),null,A);const p=g.attributes.position,n=p.count,F=new Float32Array(n*3),Q=new Float32Array(n*3);const R=rng(seed),wv=[...Array(9)].map(()=>[R()*7-3.5,R()*7-3.5,R()*7-3.5,R()*6]);
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),u=x/W+.5,v=y/H+.5;F.set([x,.0,-y],i*3);const th=u*PI*2*1.02,ph=(v*.96+.02)*PI;let d=V(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th));let q=0;for(const w of wv)q+=Math.abs(Math.sin(d.x*w[0]*1.6+d.y*w[1]*1.6+d.z*w[2]*1.6+w[3]));const rr=.46*(.42+.105*q);Q.set([d.x*rr,d.y*rr,d.z*rr],i*3)}
 return{m,set(k,curl=0){for(let i=0;i<n;i++){const fx=F[i*3],fz=F[i*3+2];const kk=clamp(k*1.6-.6*(Math.abs(fx)/W+Math.abs(fz)/H<.55?1:0));const e=kk*kk*(3-2*kk);const wr=Math.sin(k*PI)*.1*Math.sin(fx*19+fz*13);p.setXYZ(i,lerp(fx,Q[i*3],e),lerp(curl*(fx*fx*.5-.08)+wr,Q[i*3+1],e),lerp(fz,Q[i*3+2],e))}p.needsUpdate=true;g.computeVertexNormals()}}}
const S1=sheet(3),S2=sheet(8);
// vacuum tube
const T=new THREE.Group();A.add(T);const TR=1.85,TH=5.3;{const gm=new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.13,roughness:.04,metalness:.1,depthWrite:false,side:THREE.DoubleSide});const g=cyl(TR,TR,TH,gm,[0,TH/2+.1,0],T,true);g.castShadow=false;g.renderOrder=5;const st=mat('#c9d1de',{metalness:.75,roughness:.28}),rb=mat('#2b3040',{roughness:.7});cyl(TR+.13,TR+.13,.22,st,[0,TH+.16,0],T);const o=mesh(new THREE.TorusGeometry(TR,.07,12,64),rb,[0,.09,0],T);o.rotation.x=PI/2;const o2=mesh(new THREE.TorusGeometry(TR,.07,12,64),rb,[0,TH+.02,0],T);o2.rotation.x=PI/2;for(const x of[-.85,.85]){cyl(.05,.05,.4,st,[x,TH-.1,0],T);box(.36,.1,.22,.03,mat('#ff8a2b'),[x,TH-.32,0],T)}for(const k of[-1,1]){const h=new THREE.Mesh(new THREE.PlaneGeometry(.09,TH*.85),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.32,depthWrite:false}));h.position.set(k*TR*.72,TH/2+.2,TR*.7);T.add(h);h.renderOrder=6}}
const base=cyl(2.25,2.35,.12,mat('#2c3a63',{metalness:.3,roughness:.45}),[0,.06,0],A);
// air motes
const NA=130,am=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:'#e8f7ff',transparent:true,opacity:.75}),NA);am.frustumCulled=false;A.add(am);const ar=(()=>{const R=rng(9);return[...Array(NA)].map(()=>{const a=R()*6.28,d=Math.sqrt(R())*1.6;return[Math.cos(a)*d,.3+R()*4.7,Math.sin(a)*d,R(),R()*6]})})();const m4=new THREE.Matrix4(),q0=new THREE.Quaternion();
// arrows of air pushing up
const arrow=()=>{const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:'#5fd0ff',transparent:true,depthTest:false});const a=cyl(.055,.055,.42,m,[0,-.2,0],g),b=mesh(new THREE.ConeGeometry(.14,.24,16),m,[0,.12,0],g);a.castShadow=b.castShadow=false;a.renderOrder=b.renderOrder=8;g.userData.m=m;A.add(g);return g};const ars=[...Array(7)].map(arrow);
const line=box(3.9,.035,.035,.01,new THREE.MeshBasicMaterial({color:'#ffd23f',depthTest:false,transparent:true}),[0,0,1.9],A);line.renderOrder=9;line.castShadow=false;
// moon scene
moon(M);const astro=new THREE.Group();M.add(astro);{const w=mat('#f2f3f7',{roughness:.6}),g=mat('#c4c9d6',{roughness:.6});sph(.5,w,[0,2.25,0],astro);const vz=sph(.42,mat('#e2a93a',{metalness:.85,roughness:.15}),[0,2.24,.16],astro);vz.scale.set(1,.82,.9);const b=box(1.0,1.05,.7,.2,w,[0,1.35,0],astro);box(.8,1.05,.4,.1,g,[0,1.45,-.48],astro);box(.44,.28,.1,.04,g,[0,1.45,.38],astro);for(let i=0;i<3;i++)sph(.035,mat(['#ff5a5a','#ffd23f','#5fd0ff'][i]),[-.12+i*.12,1.45,.44],astro);for(const k of[-1,1]){cap(.2,.45,w,[k*.25,.55,0],astro);box(.36,.22,.55,.08,g,[k*.25,.11,.07],astro);const a=cap(.16,.62,w,[k*.78,1.62,.2],astro);a.rotation.z=k*1.15;sph(.19,g,[k*1.2,1.78,.3],astro)}astro.position.set(0,Y(0,-1),-1)}
const ham=new THREE.Group();M.add(ham);{const h=cap(.05,.75,mat('#c79a63'),[0,-.1,0],ham);box(.5,.2,.2,.04,mat('#aeb6c6',{metalness:.8,roughness:.3}),[0,.36,0],ham)}
const fea=new THREE.Group();M.add(fea);{const s=new THREE.Shape();s.moveTo(0,-.45);s.quadraticCurveTo(.26,-.1,.16,.3);s.quadraticCurveTo(.08,.5,0,.55);s.quadraticCurveTo(-.2,.2,-.17,-.05);s.quadraticCurveTo(-.14,-.3,0,-.45);const f=mesh(new THREE.ShapeGeometry(s,20),mat('#fff',{side:THREE.DoubleSide,roughness:.9}),null,fea);cap(.014,1.05,mat('#d8c7a4'),[0,-.05,.01],fea);for(let i=0;i<6;i++){const l=box(.2,.008,.004,.001,mat('#b9c2d4'),[.06,-.2+i*.11,.008],fea);l.rotation.z=.7}}
const mdust=bursts(M,[{t:32.55,p:[-1.35,Y(-1.35,.4)+.05,.4],n:26,v:.9,up:.9,size:.06,life:1.1,g:.35},{t:32.55,p:[1.35,Y(1.35,.4)+.05,.4],n:12,v:.5,up:.5,size:.045,life:1.0,g:.35}],'#cfc3ee');
const TOPY=4.55,BY=.52,FY=.16;
window.hud=(c,t)=>{c.save();c.globalAlpha=.8;c.font='34px Lilita';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='rgba(30,12,10,.75)';c.strokeText('animated model',540,1600);c.fillStyle='#fff';c.fillText('animated model',540,1600);c.restore();
 if(t>9.6&&t<19.4){const k=air(t),a=Math.min(1,(t-9.6)*4);c.save();c.globalAlpha=a;c.fillStyle='rgba(20,16,30,.8)';c.beginPath();c.roundRect(260,1420,560,90,45);c.fill();c.fillStyle='#5fd0ff';c.beginPath();c.roundRect(276,1436,Math.max(58,528*k),58,29);if(k>.01)c.fill();c.fillStyle='#fff';c.font='46px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(k>.01?`AIR ${Math.round(k*100)}%`:'NO AIR',540,1467);c.restore()}
 if(t>13.7&&t<16.7){const n=3-Math.floor(t-13.7),k=(t-13.7)%1;text(String(n),540,1010,lerp(270,210,Math.min(1,k*4)),'#ffd23f',Math.min(1,.7+k*3))}};
const air=t=>kf(t,[[10.0,1],[12.4,0]]);
window.AUDIO={vo:[[.15,'p1'],[3.4,'p2'],[9.0,'p3'],[12.4,'p4'],[18.05,'p5'],[23.3,'p6'],[28.7,'p7'],[33.1,'p8']],music:[['happy',122,0,2.9,.55],['sneaky',108,3.2,12.2,.55],['sneaky',124,12.3,16.7,.6],['happy',126,18,22.8,.6],['dreamy',92,23,28.4,.55,false],['dreamy',84,28.6,32.4,.6,false],['happy',126,32.7,35,.7]],ev:[[.05,'whoosh',.3],[.98,'thud',.8],[2.9,'whooshlong',.6],[5.0,'crunch',.8],[5.45,'crunch',.7],[5.9,'crunch',.6],[6.5,'pop',.5],[8.3,'whooshlong',.4],[9.2,'thud',.8],[10.0,'fizz',.5],[10.6,'fizz',.45],[11.2,'fizz',.35],[11.8,'fizz',.22],[12.4,'poplow',.6],[13.7,'click',.8],[14.7,'click',.8],[15.7,'click',.8],[16.75,'snap',.8],[17.62,'thud',.9],[17.62,'click',.6],[17.7,'bells',.8],[19.5,'whoosh',.4],[22.45,'thud',.8],[23.0,'whoosh',.35],[25.9,'pop',.6],[27.3,'thud',.7],[28.55,'whoosh',.4],[31.2,'poplow',.5],[32.55,'soft',.8],[32.7,'bells',.7]]};
const G=2*(TOPY-BY)/(.85*.85);
K.expose(t=>{const mo=t>=28.6;A.visible=!mo;M.visible=mo;scene.background=mo?bgM:bgA;mdust(t);
 const f=t=>{ // [flat y, ball y] and sheet states
  if(t<2.95){const d=Math.max(0,t-.12);return{b:Math.max(BY,TOPY-.5*G*d*d),y:Math.max(FY,TOPY-.25-d*.82),fl:1,p:d,c2:1}}
  if(t<3.4){const k=(t-2.95)/.45;return{b:lerp(BY,3.2,k),y:lerp(2.0,3.2,k),fl:1-k,p:2.83*(1-k),c2:1-k}}
  if(t<8.4)return{b:3.2+Math.sin(t*2)*.05,y:3.2+Math.sin(t*2+.6)*.05,fl:0,p:0,c2:kf(t,[[4.9,0],[6.5,1,'io']])};
  if(t<16.75){const k=ease.io(clamp((t-8.4)/.7));return{b:lerp(3.2,TOPY-.05,k),y:lerp(3.2,TOPY+.1,k),fl:0,p:0,c2:1}}
  const drop=(d,g,b0=TOPY-.05,y0=TOPY+.1)=>({b:Math.max(BY,b0-.5*g*d*d),y:Math.max(FY,y0-(b0-BY<.5*g*d*d?9:.5*g*d*d*(y0-FY)/(b0-BY))),fl:0,p:0,c2:1});
  if(t<19.5)return drop(t-16.75,2*(TOPY-.05-BY)/(.87*.87));
  if(t<23)return drop(Math.max(0,t-19.9),2*(TOPY-.05-BY)/(2.55*2.55));
  if(t<25.9){const d=t-23;return{b:3.0+Math.sin(t*2)*.03,y:3.0,fl:.35,p:d+1,c2:1,ar:1}}
  return drop(Math.max(0,t-26.3),2*(3.0-BY)/1.0,3.0,3.0)};
 const s=f(t);const sw=Math.sin(s.p*4.1)*s.fl;S1.set(0,s.fl*.55);S1.m.position.set(-.88+sw*.38,s.y,Math.cos(s.p*2.3)*.12*s.fl);S1.m.rotation.set(.32*(s.y<.2?0:1),0,Math.cos(s.p*4.1)*.42*s.fl*(s.y<.2?0:1));if(t<2.95&&s.y<.2)S1.m.rotation.set(0,.2,0);
 S2.set(s.c2,0);S2.m.position.set(.88,s.b,0);S2.m.rotation.set(s.c2<.5?.32:.3+(t>5&&t<6.6?Math.sin(t*30)*.1:0),s.c2*.6+(t<.98?t*3:t>3.4&&t<8.4&&s.c2>.9?(t-6.5)*.5:0),0);
 // tube arrives over the papers
 T.visible=t>8.3;T.position.y=t<9.2?lerp(7,0,ease.in(clamp((t-8.4)/.8))):0;const inT=t>8.3;
 // motes
 const ak=t<8.4?0:t<9.2?0:t<16?clamp((t-9.2)*3)*air(t):t>=23&&t<25.9?1:0;let n=0;for(let i=0;i<NA;i++){const a=ar[i];let sc=i/NA<ak?.028+.02*a[3]:0;const up=t>=10&&t<12.5?(1-air(t))*1.5*a[3]:0;const y=t>23?.3+((a[1]+t*.9)%4.7):a[1]+Math.sin(t*1.3+a[4])*.12+up;m4.compose(V(a[0]+Math.sin(t+a[4])*.1,Math.min(5.1,y),a[2]),q0,V(sc,sc,sc));am.setMatrixAt(i,m4)}am.instanceMatrix.needsUpdate=true;
 ars.forEach((g,i)=>{g.visible=t>23.2&&t<26.1;const k=clamp((t-23.2)*3)*(1-clamp((t-25.7)*4));const fl=i<5;const x=fl?-1.4+i*.26:.72+(i-5)*.32;g.position.set(x,(fl?2.45:2.2)+.12*Math.sin(t*6+i*(fl?0:.3)),.9);g.scale.setScalar((fl?1.15:.7)*Math.max(.01,k));g.userData.m.opacity=.95});
 line.visible=t>19.9&&t<22.9;line.position.y=s.b-.0;
 // moon
 if(mo){const d=Math.max(0,t-31.2),T0=1.35,k=Math.min(1,(d/T0)**2);const y0=Y(0,0)+1.62;const gy=Y(-1.35,.4);ham.position.set(-1.22-.12*k,lerp(y0,gy+.12,k),lerp(-.55,.4,k));fea.position.set(1.22+.12*k,lerp(y0,gy+.07,k),lerp(-.55,.4,k));ham.rotation.set(k>=1?-1.35:0,0,.0+(k>=1?.5:0));fea.rotation.set(k>=1?-1.4:0,0,k>=1?-.4:0)}
 let c,l;if(t<2.95){c=[0,3.6,11.2];l=[0,3.15,0]}else if(t<8.4){c=kf(t,[[2.95,[0,3.6,11.2]],[4.4,[0,4.0,8.2]],[7.6,[.15,3.9,7.8]],[8.4,[0,3.7,11.4]]]);l=kf(t,[[2.95,[0,3.15,0]],[4.4,[0,3.3,0]],[7.6,[0,3.3,0]],[8.4,[0,3.3,0]]])}else if(t<23){c=kf(t,[[8.4,[0,3.7,11.4]],[12.5,[0,3.7,12]],[16.7,[0,3.5,11]],[17.6,[0,3.2,11]],[19.4,[0,2.9,10.4]],[19.5,[0,3.6,11.2]],[23,[0,3.4,11]]]);l=[0,3.3,0]}else if(t<28.6){c=kf(t,[[23,[0,3.6,11.6]],[25.9,[0,3.6,11.2]],[28.6,[0,3.3,11.6]]]);l=[0,kf(t,[[23,3.2],[26,3.2],[27.3,2.8]]),0]}else{c=kf(t,[[28.6,[.4,2.0,8.4]],[32.4,[0,1.9,8.6]],[35,[0,1.9,8.3]]]);l=[0,1.55,0]}
 const[sx,sy]=shake(t,(t>.98&&t<1.15)||(t>17.62&&t<17.8)?.03:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(...l)});
