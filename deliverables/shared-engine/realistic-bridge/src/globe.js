import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,rng,shake} from './common.js';import {makeHand} from './hand.js';
const PI=Math.PI,V=(...a)=>new THREE.Vector3(...a),DUR=30;
const RW=7,S=.97/RW,GY=1.35,GND=-1.6,DY=1.55;           // dome radius of a world, scale of the world inside, globe centre, ground, dome centre
const CV=V(0,GY-DY*S,0),FIX=CV.clone().multiplyScalar(1/(1-S)); // inner world origin, fixed point of the endless zoom
const TAPS=[.6,3.35,10.7,16.2];
const K=setup({dur:DUR,env:.25,exposure:1,captions:[
 {t0:0,t1:2.3,s:"Don't *tap* the\nsnow globe",size:112},
 {t0:2.6,t1:5.0,s:'Something\n*taps back*',size:120},
 {t0:5.6,t1:8.0,s:"Wait. What's\n*in* there?",size:112},
 {t0:9.0,t1:12.3,s:"It's *this* forest",size:112},
 {t0:13.6,t1:15.7,s:"So what's\ntapping *us?*",size:116},
 {t0:19.2,t1:21.0,s:"And don't *shake it*",size:104},
 {t0:23.2,t1:25.4,s:'*Too late*',size:130}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#1a2747');sun([-5,9,4],1.6,'#bcd0ff',9);scene.add(new THREE.HemisphereLight('#8fa9e8','#dfe6f5',.9));
// shared geometry
const M={snow:mat('#eef3fb',{name:'snow',roughness:.9}),bark:mat('#5a4030',{name:'bark',roughness:.95}),rings:mat('#b98c5c',{name:'rings',roughness:.8,map:tex(512,512,(c,w,h)=>{c.fillStyle='#c39a68';c.fillRect(0,0,w,h);const R=rng(6);for(let i=1;i<26;i++){c.strokeStyle=`rgba(105,65,30,${.25+R()*.4})`;c.lineWidth=2+R()*5;c.beginPath();for(let k=0;k<=60;k++){const a=k/60*PI*2,r=i*10*(1+.03*Math.sin(a*3+i*.3)+.02*Math.sin(a*7));k?c.lineTo(256+Math.cos(a)*r,256+Math.sin(a)*r):c.moveTo(256+r,256)}c.stroke()}for(let i=0;i<5;i++){const a=R()*7;c.strokeStyle='rgba(70,40,20,.6)';c.lineWidth=3;c.beginPath();c.moveTo(256+Math.cos(a)*30,256+Math.sin(a)*30);c.lineTo(256+Math.cos(a)*250,256+Math.sin(a)*250);c.stroke()}})}),
 needle:mat('#1f4a35',{name:'needle',roughness:.8,side:2}),glass:new THREE.MeshStandardMaterial({name:'dome',color:'#cfe4ff',transparent:true,opacity:.14,roughness:.03,depthWrite:false}),base:mat('#4a2416',{name:'base',roughness:.35}),brass:mat('#c9973f',{name:'brass',metalness:.8,roughness:.3}),black:mat('#23262b',{name:'iron',roughness:.5}),flame:new THREE.MeshBasicMaterial({name:'flame',color:'#ffb347'}),flake:mat('#ffffff',{name:'flake',roughness:.8})};
// a fir built from drooping needle sprays, with snow lying on them
function fir(seed){const R=rng(seed),P=[],SN=[];const tri=(A,a,b,c)=>A.push(...a,...b,...c);const H=3.6;for(let l=0;l<15;l++){const f=l/15,y=.55+f*(H-.6),rad=(1-f)**.85*1.25+.06,n=Math.round(13-6*f);for(let k=0;k<n;k++){const a=(k+R()*.6)/n*PI*2+l*.7,L=rad*(.82+R()*.3),dr=.34*L+.04;const dx=Math.cos(a),dz=Math.sin(a);for(let q=0;q<9;q++){const u=.12+q/9*.88,x=dx*L*u,z=dz*L*u,yy=y-dr*u*u+.03;const w=(.19*(1-u*.6))*(rad+.25);for(const sd of[-1,1]){const nx=-dz*sd,nz=dx*sd;const tip=[x+nx*w+dx*w*.7,yy-.05-R()*.05,z+nz*w+dz*w*.7];tri(P,[x-dx*.035,yy,z-dz*.035],[x+dx*.04,yy,z+dz*.04],tip);tri(P,[x,yy+.02,z],[x+dx*.05,yy-.02,z+dz*.05],[tip[0]+.02,tip[1]-.06,tip[2]+.03]);if(R()>.42)tri(SN,[x-dx*.05,yy+.03,z-dz*.05],[x+dx*.06,yy+.03,z+dz*.06],[x+nx*w*.75+dx*w*.5,yy+.0,z+nz*w*.75+dz*w*.5])}}}}
 const g=A=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(A,3));q.computeVertexNormals();return q};return[g(P),g(SN)]}
const FIRS=[fir(3),fir(11)],TR=new THREE.CylinderGeometry(.05,.11,3.3,10);
const R0=rng(21),SPOTS=[];for(let i=0;i<17;i++){const a=-PI*.5+(i-8)/8*PI*.86+(R0()-.5)*.12,r=3.5+(i%3)*.95+R0()*.35;SPOTS.push([Math.cos(a)*r,Math.sin(a)*r,.8+R0()*.45,R0()*6,i%2])}
const gGeo=new THREE.CircleGeometry(1,96);const groundGeo=(()=>{const g=new THREE.PolarGridHelper?new THREE.RingGeometry(.001,6.2,96,40):gGeo;g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);p.setY(i,(.16*Math.sin(x*1.1+1)*Math.cos(z*.9)+.05*Math.sin(x*3+z*2.3))*clamp(r-1.1)*clamp((6.2-r)*2))}g.computeVertexNormals();return g})();
const domeG=new THREE.SphereGeometry(1,96,64),flakeG=new THREE.SphereGeometry(1,8,6);
const NF=170,RF=rng(5),FL=[...Array(NF)].map(()=>[RF()*2-1,RF(),RF()*2-1,RF(),RF()]);
const lathe=(pts,m,par)=>mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),72),m,null,par);
function world(lv){const g=new THREE.Group();mesh(groundGeo,M.snow,[0,GND,0],g);
 for(const[x,z,s,r,k]of SPOTS){const q=new THREE.Group();q.position.set(x,GND,z);q.scale.setScalar(s);q.rotation.y=r;g.add(q);mesh(FIRS[k][0],M.needle,null,q);mesh(FIRS[k][1],M.snow,null,q);mesh(TR,M.bark,[0,1.6,0],q)}
 cyl(1.55,1.75,1.6,M.bark,[0,GND/2-.02,0],g);cyl(1.46,1.5,.04,M.rings,[0,-.02,0],g);
 // lantern
 const L=new THREE.Group();L.position.set(1.0,0,-.62);L.scale.setScalar(.82);g.add(L);cyl(.24,.27,.09,M.black,[0,.045,0],L);cyl(.05,.26,.2,M.black,[0,.93,0],L);cyl(.27,.27,.04,M.black,[0,.82,0],L);for(let i=0;i<4;i++)cyl(.014,.014,.75,M.black,[Math.cos(i*PI/2+.4)*.23,.45,Math.sin(i*PI/2+.4)*.23],L);const fl=sph(.075,M.flame,[0,.36,0],L);fl.scale.set(.8,1.7,.8);cyl(.07,.07,.2,M.snow,[0,.17,0],L);const ring=mesh(new THREE.TorusGeometry(.1,.014,8,30),M.black,[0,1.1,0],L);
 // the globe: base, collar, glass and the next world
 const G=new THREE.Group();g.add(G);lathe([[0,0],[.86,0],[.9,.04],[.86,.12],[.74,.2],[.7,.36],[.76,.44],[.74,.5],[0,.5]],M.base,G);lathe([[.7,.44],[.8,.46],[.93,.6],[.965,.7],[.965,.86],[.945,.9],[.9,.905],[.88,.86],[.7,.5]],M.brass,G);
 const gl=mesh(domeG,M.glass,[0,GY,0],G);gl.castShadow=false;gl.renderOrder=5+lv*-1;
 const sn=new THREE.InstancedMesh(flakeG,M.flake,NF);sn.frustumCulled=false;g.add(sn);
 const h=makeHand();g.add(h.g);const W={g,G,h,sn,fl};if(lv<2){const c=world(lv+1);c.g.position.copy(CV);c.g.scale.setScalar(S);G.add(c.g);W.child=c}return W}
const W0=world(0);scene.add(W0.g);const up=new THREE.Group();scene.add(up);up.scale.setScalar(1/S);up.position.copy(CV).multiplyScalar(-1/S);const hU=makeHand();up.add(hU.g);
{const q=mesh(domeG,M.glass,[0,GY,0],up);q.castShadow=false}const rip=[0,1].map(()=>{const q=mesh(new THREE.TorusGeometry(1,.02,8,80),new THREE.MeshBasicMaterial({name:'ripple',color:'#dff0ff',transparent:true}),null,scene);q.rotation.x=PI/2;return q});const all=[];for(let w=W0;w;w=w.child)all.push(w);
const mm=new THREE.Matrix4(),qq=new THREE.Quaternion(),pp=V(),ss=V();
function snow(sn,t){const sw=kf(t,[[0,0],[20.6,0],[21.6,1],[23.5,.8],[29.4,0]]);const T0=t;for(let i=0;i<NF;i++){const f=FL[i];const fall=((f[1]+T0*(3+Math.floor(f[3]*3))/DUR*.99999)%1);let x=f[0]*5.6,z=f[2]*5.6,y=lerp(8,GND,fall);const a=sw*(1.6*Math.sin(t*2.1+f[4]*9)),ca=Math.cos(a),sa=Math.sin(a);[x,z]=[x*ca-z*sa,x*sa+z*ca];y+=sw*1.6*Math.sin(t*3.1+f[3]*12);x+=.18*Math.sin(t*2*PI/DUR*6+f[4]*9);const d=Math.hypot(x,y-DY,z);if(d>6.6){const k=6.6/d;x*=k;z*=k;y=DY+(y-DY)*k}y=Math.max(y,GND+.05);mm.compose(pp.set(x,y,z),qq,ss.setScalar((.022+.026*f[3])*(1+.35*sw)));sn.setMatrixAt(i,mm)}sn.instanceMatrix.needsUpdate=true}
const TOP=GY+1.0;
function hand(h,t){let vis=false,p=[.02,TOP,.12],op=0,ry=-.45;for(const T of TAPS){const u=t-T;if(u>-1.0&&u<1.1){vis=true;const a=u<0?ease.io(clamp((u+1.0)/.72)):1-ease.io(clamp((u-.2)/.85));const k=u<-.28?.34:u<0?.34*(1-ease.in((u+.28)/.28)):.3*ease.out(clamp(u/.25));p=[.02+(1-a)*3.0,TOP+.02+k+(1-a)*2.6,.12]}}
 if(T0ok(t)){} if(t>18.9&&t<23.2){vis=true;const a=ease.io(clamp((t-18.9)/1.1))*(1-ease.io(clamp((t-22.2)/.9)));p=[.12+(1-a)*3+sh(t),TOP-.03+(1-a)*2.6,.2];op=.55*(1-clamp((t-19.8)/.2))+.18}
 h.g.visible=vis;h.g.position.set(...p);h.g.rotation.set(0,ry,0);h.open(op)}
const T0ok=t=>false;const sh=t=>t>20.5&&t<22.2?.3*Math.sin((t-20.5)*PI*2*2.35)*Math.sin((t-20.5)/1.7*PI)**.5:0;
window.AUDIO={vo:[[.05,'g1'],[2.65,'g2'],[5.65,'g3'],[9.1,'g4'],[13.7,'g5'],[19.25,'g6'],[23.3,'g7']],music:[['dreamy',84,0,29.9,.42,false]],ev:[...TAPS.flatMap(T=>[[T,'bellhi',.9],[T+.02,'click',.8],[T+.22,'thud',1],[T+.24,'poplow',.9],[T+.42,'roll',.45]]),[5.4,'whooshlong',.3],[12.9,'whooshlong',.35],[16.2,'thud',1],[18.6,'whoosh',.35],[20.5,'whoosh',.7],[20.75,'whoosh',.7],[20.95,'whoosh',.7],[21.2,'whoosh',.7],[21.4,'whoosh',.7],[21.65,'whoosh',.6],[20.6,'roll',.8],[21.4,'roll',.8],[23.3,'sad',.35],[25.6,'whooshlong',.6],[26.8,'rise',.4],[28.4,'bells',.4]]};
const P0=V(.5,2.75,5.7),L0=V(0,1.25,0);
K.expose(t=>{for(const w of all){hand(w.h,t);snow(w.sn,t);w.G.position.x=sh(t);w.G.rotation.z=-sh(t)*.35;w.fl.scale.set(.8,1.7+.15*Math.sin(t*2*PI*2),.8)}hand(hU,t);rip.forEach((q,i)=>{const u=t-16.2-i*.16;q.visible=u>0&&u<.9;const rr=.2+u*2.6;q.scale.set(rr,rr,1);q.position.set(.1,DY+Math.sqrt(Math.max(.1,RW*RW-rr*rr))-.12,.8);q.material.opacity=1-clamp(u/.9)});
 let c=P0.clone(),l=L0.clone();
 const mv=(a,b,u)=>a.clone().lerp(V(...b),ease.io(clamp(u)));
 if(t<12.9){const u=(t-5.2)/1.9;c=mv(P0,[.22,2.0,2.75],u);l=mv(L0,[0,1.32,0],u)}
 else if(t<18.6){const u=(t-12.9)/1.6;c=mv(V(.22,2.0,2.75),[.2,.9,5.0],u);l=mv(V(0,1.32,0),[1.0,7.6,-.4],u)}
 else if(t<25.6){const u=(t-18.6)/1.1;c=mv(V(.2,.9,5.0),P0.toArray(),u);l=mv(V(1.0,7.6,-.4),L0.toArray(),u)}
 else{const u=ease.io(clamp((t-25.6)/(DUR-1/24-25.6)));const k=S**u;c.sub(FIX).multiplyScalar(k).add(FIX);l.sub(FIX).multiplyScalar(k).add(FIX);
  window.ZOOM=k}
 if(t<25.6)window.ZOOM=1;
 let sx=0,sy=0;for(const T of TAPS){const u=t-T-.2;if(u>0&&u<.6){const a=.075*(1-u/.6)**2;sx+=a*Math.sin(u*60);sy+=a*Math.sin(u*73+1)}}if(t>20.5&&t<22.4){const a=.12*Math.sin(clamp((t-20.5)/1.9)*PI);sx+=a*Math.sin(t*15);sy+=a*.6*Math.sin(t*19)}
 cam.near=.002;cam.updateProjectionMatrix();cam.position.set(c.x+sx,c.y+sy,c.z);cam.lookAt(l.x+sx*.5,l.y+sy*.5,l.z)});
