import {THREE,V,G,mat,glow,mesh,sph,box,cyl,cap,tor,tex,rng,clamp,lerp,scene,spr} from './engine.js';
import {tomatoPlant} from './cast.js';
// ---- skies
const stars=(c,w,h,R,n,y1=1)=>{for(let i=0;i<n;i++){const y=R()*h*y1;c.fillStyle=`rgba(255,255,255,${(.3+R()*.7)*(1-.8*y/(h*y1)*(y1<1))})`;c.beginPath();c.ellipse(R()*w,y,(R()**3*2.6+.7)/Math.max(.25,Math.sin(y/h*Math.PI)),R()**3*2.6+.7,0,0,7);c.fill()}};
const lin=(c,w,h,S)=>{const g=c.createLinearGradient(0,0,0,h);S.forEach(([a,b])=>g.addColorStop(a,b));c.fillStyle=g;c.fillRect(0,0,w,h)};
const neb=(c,w,h,R,n)=>{for(let i=0;i<n;i++){const y=h*(.2+R()*.6),r=200+R()*420;const x=R()*w;for(const X of[x,x-w,x+w]){const q=c.createRadialGradient(X,y,0,X,y,r);q.addColorStop(0,['rgba(255,90,170,.14)','rgba(70,150,255,.17)','rgba(90,240,220,.09)'][i%3]);q.addColorStop(1,'transparent');c.fillStyle=q;c.fillRect(0,0,w,h)}}};
const skies={
 space:tex(4096,2048,(c,w,h)=>{const R=rng(4);lin(c,w,h,[[0,'#0b0c2a'],[.5,'#231a55'],[1,'#151238']]);neb(c,w,h,R,16);stars(c,w,h,R,3200)}),
 glow:tex(2048,2048,(c,w,h)=>{const R=rng(5);lin(c,w,h,[[0,'#100f35'],[.3,'#3a2470'],[.43,'#a5428a'],[.495,'#ff8a5a'],[.52,'#ffc27a'],[.6,'#8a5ac8'],[1,'#3a3a9a']]);stars(c,w,h,R,900,.42)}),
 cloud:tex(1024,1024,(c,w,h)=>lin(c,w,h,[[0,'#5d6fd8'],[.45,'#6a5fc4'],[.7,'#3b3a94'],[1,'#15164e']])),
 dawn:tex(2048,2048,(c,w,h)=>{const R=rng(6);lin(c,w,h,[[0,'#14164a'],[.3,'#3f4fb0'],[.42,'#7fb0f0'],[.485,'#ffe2b0'],[.51,'#ffb27a'],[.6,'#c07ad0'],[1,'#5a5ac0']]);stars(c,w,h,R,700,.36)})};
const sky=new THREE.Mesh(new THREE.SphereGeometry(600,48,32),new THREE.MeshBasicMaterial({map:skies.space,side:THREE.BackSide,fog:false,toneMapped:false,depthWrite:false}));sky.renderOrder=-10;scene.add(sky);
export function setSky(n,ry=0,rz=0,at){sky.visible=true;sky.material.map=skies[n];sky.rotation.set(0,ry,rz);sky.position.copy(at)}
// ---- Big Blue
const bbT=tex(2048,1024,(c,w,h)=>{const R=rng(9);const C=['#2456c8','#2f78e0','#4f9cf0','#2a63d2','#7cc0fa','#3a86e8','#1f4cb8','#63b0f5'];c.fillStyle='#2456c8';c.fillRect(0,0,w,h);let y=-20,i=0;while(y<h){const d=22+R()*70;c.fillStyle=C[i++%8];c.beginPath();c.moveTo(0,y);const a=4+R()*9,f=2+Math.floor(R()*4),p=R()*6;for(let x=0;x<=w;x+=16)c.lineTo(x,y+Math.sin(x/w*6.2832*f+p)*a);c.lineTo(w,h);c.lineTo(0,h);c.fill();y+=d}
 for(let j=0;j<46;j++){const x=R()*w,y=h*(.12+R()*.76),r=8+R()*26;c.strokeStyle='rgba(225,242,255,.5)';c.lineWidth=3;for(let k=0;k<3;k++){c.beginPath();c.ellipse(x,y,r*2.4*(1-k*.3),r*(1-k*.3),0,0,7);c.stroke()}}for(let j=0;j<90;j++){c.fillStyle='rgba(235,246,255,.35)';const x=R()*w,y=R()*h;c.beginPath();c.ellipse(x,y,40+R()*120,3+R()*5,0,0,7);c.fill()}});
const bb=mesh(new THREE.SphereGeometry(1,96,64),mat('#fff',{map:bbT,roughness:.85,fog:false}),null,scene);bb.castShadow=bb.receiveShadow=false;
const haloT=tex(512,512,(c,w)=>{const g=c.createRadialGradient(256,256,150,256,256,256);g.addColorStop(0,'rgba(120,200,255,0)');g.addColorStop(.42,'rgba(120,200,255,.0)');g.addColorStop(.46,'rgba(130,205,255,.75)');g.addColorStop(.62,'rgba(90,150,255,.22)');g.addColorStop(1,'rgba(90,150,255,0)');c.fillStyle=g;c.fillRect(0,0,w,w)});
const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,toneMapped:false}));scene.add(halo);
export function planet(p,r,t=0,h=1){bb.visible=true;bb.position.set(...p);bb.scale.setScalar(r);bb.rotation.set(.25,t*.012+1,.12);halo.visible=h>0;halo.position.set(...p);halo.scale.setScalar(r*2.52);halo.material.opacity=h}
// ---- rocks
const rockG=[1,2,3].map(s=>{const g=new THREE.IcosahedronGeometry(1,3),a=g.attributes.position,R=rng(s);const B=[...Array(9)].map(()=>[V(R()-.5,R()-.5,R()-.5).normalize(),.12+R()*.3]);for(let i=0;i<a.count;i++){const v=V(a.getX(i),a.getY(i),a.getZ(i)).normalize();let r=1;for(const[b,q]of B){const d=v.dot(b);if(d>.72)r-=q*(d-.72)*2.2}r+=Math.sin(v.x*5+s)*Math.cos(v.y*4)*.07;a.setXYZ(i,v.x*r,v.y*r*.88,v.z*r)}g.computeVertexNormals();return g});
const rockM=mat('#fff',{roughness:.92});const RC=['#9a86b8','#b59aa8','#7f7aa8','#c4a78f'];const N=170;
const rk=rockG.map((g,j)=>{const m=new THREE.InstancedMesh(g,rockM,N);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;scene.add(m);const R=rng(j+40);for(let i=0;i<N;i++)m.setColorAt(i,new THREE.Color(RC[Math.floor(R()*4)]).multiplyScalar(.75+R()*.4));return m});
let ri=[0,0,0];const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Eu=new THREE.Euler();
export const rockReset=()=>{ri=[0,0,0];rk.forEach(m=>{m.count=0;m.visible=false})};
export function rock(i,p,s,rx=0,ry=0){const j=i%3;if(ri[j]>=N)return;M.compose(p.isVector3?p:V(...p),Q.setFromEuler(Eu.set(rx,ry,rx*.6)),V(s,s,s));rk[j].setMatrixAt(ri[j]++,M);rk[j].count=ri[j];rk[j].visible=true;rk[j].instanceMatrix.needsUpdate=true}
const RR=rng(77),RF=[...Array(420)].map(()=>[RR(),RR(),RR(),RR(),RR()]);
// rocks streaming toward +z past a ship at the origin
export function stream(d,clear=5){for(let i=0;i<230;i++){const f=RF[i];const z=((f[0]*170+d*(.8+.4*f[4]))%170)-140;let a=f[1]*6.283,r=clear+f[2]**1.5*48;rock(i,[Math.cos(a)*r,Math.sin(a)*r*.75,z],.35+f[3]**3*3.4,d*.05+f[4]*6,d*.03+f[1]*6)}}
export const orbPos=(i,t)=>{const f=RF[i],r=11+f[0]*27,w=2.6*Math.pow(r,-1.0),a=f[1]*6.283+t*w*2;return V(Math.cos(a)*r,(f[2]-.5)*3.2,Math.sin(a)*r)};
export function orbit(t){rock(0,[0,0,0],6.5,.3,t*.1);for(let i=1;i<330;i++)rock(i,orbPos(i,t),.3+RF[i][3]**2*1.05,t*.4+i,i)}
// ---- Marigold station (spin axis Y)
export const stn=G(scene);const spin=G(stn);{const cream=mat('#fff1da',{roughness:.4}),or=mat('#ff9a2e'),teal=mat('#19b5a5'),grey=mat('#8b90a8',{metalness:.5,roughness:.35}),lit=glow('#ffe9a8');stn.lit=lit;
 const paint=tex(2048,512,(c,w,h)=>{c.fillStyle='#fff1da';c.fillRect(0,0,w,h);c.fillStyle='#8ed88a';c.fillRect(0,h*.78,w,h*.22);const R=rng(2);for(let i=0;i<8;i++){const x=(i+.5)*w/8,y=h*.42,s=i%2?70:105,C=['#ff9a2e','#ff5d8f','#ffc62e','#5a8cff'][i%4];c.strokeStyle='#3f9d4f';c.lineWidth=16;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+20,h*.7,x,h*.86);c.stroke();c.fillStyle=C;for(let k=0;k<9;k++){const a=k*.698;c.beginPath();c.ellipse(x+Math.cos(a)*s*.62,y+Math.sin(a)*s*.62,s*.42,s*.27,a,0,7);c.fill()}c.fillStyle='#7a4a1e';c.beginPath();c.arc(x,y,s*.36,0,7);c.fill()}});
 const hub=cyl(1.5,1.5,2.2,mat('#fff',{map:paint,roughness:.4}),[0,0,0],spin);cyl(1.62,1.62,.18,or,[0,1.1,0],spin);cyl(1.62,1.3,.4,or,[0,-1.25,0],spin);cyl(.5,.35,.7,grey,[0,-1.7,0],spin);tor(.28,.08,grey,[0,-2.2,0],spin);
 const ring=tor(5,.62,cream,[0,0,0],spin);ring.geometry=new THREE.TorusGeometry(5,.62,20,96);ring.rotation.x=Math.PI/2;for(const y of[-.5,.5]){const b=mesh(new THREE.TorusGeometry(5,.14,10,96),or,[0,y*1.05,0],spin);b.rotation.x=Math.PI/2}
 for(let i=0;i<6;i++){const a=i*1.0472;const s=cyl(.24,.24,3.4,grey,[Math.cos(a)*3.05,0,-Math.sin(a)*3.05],spin);s.rotation.set(0,a,Math.PI/2,'YXZ')}
 for(let i=0;i<24;i++){const a=i*.2618;if(i%8==0)continue;const w=mesh(new THREE.CircleGeometry(.2,20),lit,[Math.cos(a)*5.64,0,-Math.sin(a)*5.64],spin);w.rotation.y=a+Math.PI/2;w.castShadow=false}
 for(let i=0;i<24;i+=8){const a=i*.2618,d=G(spin);d.position.set(Math.cos(a)*5.6,0,-Math.sin(a)*5.6);d.rotation.y=a+Math.PI/2;box(.95,.95,.3,.12,teal,[0,0,0],d);tor(.36,.07,mat('#ff6b4a'),[0,0,.16],d)}
 // greenhouse dome
 const dome=mesh(new THREE.SphereGeometry(1.5,36,18,0,6.2832,0,1.5708),mat('#bfeaff',{transparent:true,opacity:.24,roughness:.08,depthWrite:false}),[0,1.18,0],spin);dome.castShadow=false;for(const a of[0,1.0472,2.0944]){const r=tor(1.5,.04,or,[0,1.18,0],spin,Math.PI);r.rotation.y=a}
 for(let i=0;i<9;i++){const a=i*2.4,r=.3+.09*i;tomatoPlant(spin,[Math.cos(a)*r,1.18,Math.sin(a)*r],.9,3,i+1)}
 cyl(.07,.1,1.5,grey,[0,3.4,0],spin);const tp=tor(.2,.06,mat('#ff6b4a'),[0,4.3,0],spin);const di=mesh(new THREE.SphereGeometry(.34,24,12,0,6.2832,0,1.2),grey,[0,3.2,0],spin);di.rotation.x=.6;di.position.x=.3;
 for(const k of[-1,1]){box(1.7,.06,1.1,.02,mat('#3a5fd0',{metalness:.3,roughness:.25}),[k*7.2,0,0],spin);cyl(.05,.05,1,grey,[k*6,0,0],spin).rotation.z=Math.PI/2}}
export function putStn({p=[0,0,0],r=[0,0,0],sp=0,lit=1,s=1}={}){stn.visible=true;stn.position.set(...p);stn.rotation.set(...r);stn.scale.setScalar(s);spin.rotation.y=sp;stn.lit.color.set('#ffe9a8').multiplyScalar(.12+.88*lit);stn.updateMatrixWorld(true)}
export const mast=()=>V(0,4.35,0).applyMatrix4(stn.matrixWorld),keel=()=>V(0,-2.3,0).applyMatrix4(stn.matrixWorld);
export const onRing=(a,r=5.75,y=0)=>V(Math.cos(a)*r,y,-Math.sin(a)*r).applyMatrix4(spin.matrixWorld);
// ---- clouds
const CN=520,cm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,3),mat('#fff',{roughness:1}),CN);cm.frustumCulled=false;cm.castShadow=cm.receiveShadow=false;scene.add(cm);
{const R=rng(31);for(let i=0;i<CN;i++)cm.setColorAt(i,new THREE.Color().lerpColors(new THREE.Color('#b9c6ff'),new THREE.Color('#ffffff'),R()))}
const CR=rng(8),CF=[...Array(CN)].map(()=>[CR(),CR(),CR(),CR(),CR()]);let cn=0;
export const cloudReset=()=>{cn=0;cm.visible=false;cm.count=0;scene.fog.density=0};
const cl=(p,sx,sy)=>{if(cn>=CN)return;M.compose(p,Q.identity(),V(sx,sy,sx));cm.setMatrixAt(cn++,M);cm.count=cn;cm.visible=true;cm.instanceMatrix.needsUpdate=true};
// a floor of cloud tops at height y; bulge(x,z) lifts it
export function floor(y,t=0,bulge=null,ext=110,cx=0,cz=0){for(let i=0;i<430;i++){const f=CF[i];const a=f[0]*6.283,r=Math.sqrt(f[1])*ext;const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;const s=5+f[2]*7;cl(V(x,y+(f[3]-.5)*4-3+Math.sin(t*.3+f[4]*6)*.4+(bulge?bulge(x,z):0),z),s,s*.55)}}
// puffs drifting upward past the camera (falling)
export function rush(d,n=90,R0=7,ext=34,H=90){for(let i=0;i<n;i++){const f=CF[(i*3)%CN];const y=((f[0]*H+d*(.7+.6*f[2]))%H)-H/2;const a=f[1]*6.283,r=R0+f[3]*ext;const s=2+f[4]*4.5;cl(V(Math.cos(a)*r,y,Math.sin(a)*r),s,s*.6)}}
// speed streaks
export function streaks(d,n=26,col='#ffd9a0',a=.5,R0=4,ext=12,H=40){for(let i=0;i<n;i++){const f=CF[i];const y=((f[0]*H+d*(1+f[2]))%H)-H/2;const an=f[1]*6.283,r=R0+f[3]*ext;for(let j=0;j<4;j++)spr([Math.cos(an)*r,y-j*.35,Math.sin(an)*r],.28-j*.05,col,a*(1-j*.22))}}
// ---- interiors
const holeWall=(w,h,holes,m,z,par,y0=0)=>{const s=new THREE.Shape();s.moveTo(-w/2,y0);s.lineTo(w/2,y0);s.lineTo(w/2,y0+h);s.lineTo(-w/2,y0+h);for(const[x,y,r]of holes){const p=new THREE.Path();p.absarc(x,y,r,0,6.2832,true);s.holes.push(p)}const g=new THREE.ExtrudeGeometry(s,{depth:.25,bevelEnabled:false,curveSegments:48});return mesh(g,m,[0,0,z-.25],par)};
export const cockpit=G(scene);{const g=cockpit,wall=mat('#e6c294',{roughness:.7}),wood=mat('#c98b5e',{roughness:.7}),dk=mat('#5a4a78'),grey=mat('#8b90a8',{metalness:.4}),coral=mat('#ff6b4a'),teal=mat('#19b5a5');
 holeWall(16,6,[[2.2,2.55,.95]],wall,-1.6,g);tor(.98,.12,coral,[2.2,2.55,-1.58],g);box(16,.3,8,.05,mat('#6a5688',{roughness:.8}),[0,-.15,1],g);box(16,.16,.1,.04,teal,[0,1.05,-1.55],g);for(const x of[-5.6,-.55,4.85]){box(.22,6,.18,.06,wood,[x,3,-1.55],g)}
 // counter with toaster
 box(2.1,.95,.9,.08,wood,[-3.9,.47,-1.05],g);box(2.2,.1,1,.04,mat('#fff4e2'),[-3.9,1,-1.05],g);const to=G(g);to.position.set(-4,1.3,-.95);g.toaster=to;box(.85,.5,.45,.14,mat('#ff6b4a',{roughness:.25}),[0,0,0],to);box(.6,.03,.1,.01,mat('#2b2238'),[0,.25,.08],to);box(.6,.03,.1,.01,mat('#2b2238'),[0,.25,-.08],to);cyl(.05,.05,.08,grey,[.46,.05,0],to).rotation.z=1.57;g.toast=[.08,-.08].map(z=>{const q=G(to);q.position.z=z;box(.42,.4,.07,.05,mat('#e0a35c',{roughness:.8}),[0,0,0],q);box(.33,.31,.075,.04,mat('#f6d7a0',{roughness:.9}),[0,0,0],q);return q});
 for(const x of[-3.3,-4.9])cap(.11,.16,mat(x<-4?'#5ad1ff':'#ffd23f'),[x,1.24,-1.1],g);
 // Biscuit's screen
 const sc=G(g);sc.position.set(-1.95,2.75,-1.35);g.screen=sc;box(1.7,1.25,.22,.16,mat('#fff4e2',{roughness:.35}),[0,0,0],sc);box(1.42,.97,.08,.12,mat('#17324a',{roughness:.15}),[0,0,.1],sc);const e=glow('#8dffd9');g.se=[-1,1].map(k=>{const q=cap(.06,.12,e,[k*.27,.1,.15],sc);q.scale.z=.3;q.castShadow=false;return q});g.sm=box(.34,.06,.02,.01,e,[0,-.2,.15],sc);g.sm.castShadow=false;cyl(.05,.05,1.4,grey,[0,1.3,-.05],sc);
 // hook
 cyl(.04,.04,.25,grey,[3.75,2.75,-1.45],g).rotation.x=1.57;box(.75,1.2,.05,.03,mat('#5ad1ff'),[3.75,2.4,-1.57],g);mesh(new THREE.CircleGeometry(.12,5),glow('#ffd23f'),[3.75,3.12,-1.5],g);
 // console
 const co=G(g);co.position.set(0,0,1.15);box(3.6,.72,.8,.16,mat('#fff4e2',{roughness:.35}),[0,.36,0],co);const pn=box(3.3,.1,.7,.05,dk,[0,.76,.02],co);pn.rotation.x=.18;g.bt=[];for(let i=0;i<9;i++){const b=cyl(.07,.07,.07,glow(['#ff5d8f','#ffd23f','#5ad1ff','#7dffb0'][i%4]),[-1.4+i*.17+(i>4?1.3:0),.84,.1+(i%2)*.17-.1],co);g.bt.push(b)}g.big=cyl(.2,.2,.12,mat('#ff3b3b',{emissive:'#ff2020',emissiveIntensity:.4}),[.35,.94,-.08],co);cyl(.26,.3,.16,mat('#ffd23f'),[.35,.84,-.08],co);box(3.6,.1,.06,.03,teal,[0,.55,.41],co);g.co=co;
 g.alarm=glow('#ff4040');sph(.13,g.alarm,[.75,3.65,-1.4],g,20,14)}
export function putCockpit(t,{talk=0,mood='ok',alarm=0,toast=0,hum=0,press=0,screen=true}={}){const g=cockpit;g.visible=true;const b=(t%3.7)<.12?.15:1;const s={ok:1,worry:1.25,flat:.5,happy:.8}[mood];g.se.forEach((e,i)=>{e.scale.set(1,s*b*(1+hum),.3);e.rotation.z=mood=='worry'?(i?-.35:.35):0;e.position.y=.1+(mood=='happy'?.03:0)});g.sm.scale.set(mood=='flat'?.8:1-.25*talk,1+talk*5,1);g.alarm.color.set(alarm&&Math.sin(t*8)>0?'#ff5050':'#5a2030');if(alarm&&Math.sin(t*8)>0)spr([.75,3.65,-1.2],2.6,'#ff4040',.5);g.toast.forEach((q,i)=>{const k=clamp(toast);const u=k>0?Math.max(Math.sin(clamp(k*1.25)*Math.PI)*1.3,0):0;q.position.y=.12+u+(k>=.8?.12:0);q.rotation.z=k>0&&k<.8?(i?-1:1)*k*7.85:0});g.big.position.y=.94-press*.05;g.toaster.scale.y=1+(toast>0&&toast<.2?.15:0)}
export const corridor=G(scene);{const g=corridor,wall=mat('#6f7fa8',{roughness:.7}),w2=mat('#8b9ac4',{roughness:.6}),grey=mat('#59638a',{metalness:.4}),or=mat('#ff9a2e');
 holeWall(22,3.8,[[-4.2,2,.75],[5.2,1.3,1.18]],wall,-1.6,g);box(22,.3,5,.05,mat('#4a5480',{roughness:.8}),[0,-.15,0],g);const ce=box(22,.3,5,.05,mat('#4a5480',{roughness:.8}),[0,3.95,0],g);ce.castShadow=false;tor(.8,.1,or,[-4.2,2,-1.57],g);for(const x of[-9,-6.2,-2.4,1.0+2,7.4,9.5])box(.25,3.8,.24,.06,w2,[x,1.9,-1.55],g);for(const y of[3.3,3.55])cyl(.09,.09,22,y>3.4?or:grey,[0,y,-1.3],g).rotation.z=1.5708;box(22,.35,.08,.03,w2,[0,.18,-1.55],g);
 g.strip=glow('#ff4d4d');for(const x of[-7.6,-1.2,3.6+4.6])box(.9,.1,.06,.03,g.strip,[x,3.05,-1.52],g);
 for(let i=0;i<5;i++)box(.7,.5,.1,.05,i%2?w2:grey,[-8+i*.0+[0,1.0,4.4,6.6,16.2][i],1.1+(i%2)*.7,-1.55],g);
 // leak, door
 g.leakP=V(1.1,1.35,-1.5);const lk=mesh(new THREE.CircleGeometry(.2,7),glow('#05050f'),[1.1,1.35,-1.585],g);for(let i=0;i<6;i++){const a=i*1.05+.3;const q=box(.3,.035,.02,.01,glow('#0b0b1c'),[1.1+Math.cos(a)*.25,1.35+Math.sin(a)*.25,-1.585],g);q.rotation.z=a}
 g.door=G(g);const d=cyl(1.2,1.2,.16,mat('#19b5a5',{roughness:.5}),[5.2,1.3,-1.68],g.door);d.rotation.x=1.5708;for(const a of[0,1.047,2.094]){const b=box(2.2,.1,.05,.02,mat('#0f8d80'),[5.2,1.3,-1.58],g.door);b.rotation.z=a}tor(1.22,.13,or,[5.2,1.3,-1.56],g);const gr=mesh(new THREE.PlaneGeometry(4,4),glow('#fff',{map:tex(512,512,(c,w,h)=>{lin(c,w,h,[[0,'#fff6c0'],[.5,'#c8f59a'],[1,'#58b06a']]);const R=rng(3);for(let i=0;i<60;i++){c.fillStyle=['#3f9d4f','#58b06a','#2f7d45'][i%3];c.beginPath();c.ellipse(R()*w,h*(.55+R()*.5),20+R()*30,8+R()*16,R()*3,0,7);c.fill()}for(let i=0;i<22;i++){c.fillStyle='#ff4a3d';c.beginPath();c.arc(R()*w,h*(.5+R()*.4),9+R()*8,0,7);c.fill()}})}),[5.2,1.3,-2.6],g);
 g.panel=box(.5,.7,.16,.06,mat('#2b3354'),[3.75,1.25,-1.5],g);g.pl=glow('#ff4040');sph(.07,g.pl,[3.75,1.45,-1.38],g,14,10);box(.2,.28,.06,.03,mat('#0c1020'),[3.75,1.15,-1.41],g)}
export function putCorridor(t,{door=0,power=0}={}){corridor.visible=true;corridor.door.position.x=door*2.45;corridor.door.rotation.z=0;corridor.pl.color.set(power?'#5dff9a':'#ff4040');corridor.strip.color.set(power?'#fff1c0':'#ff4d4d').multiplyScalar(power?1:.45+.4*Math.sin(t*3))}
export const green=G(scene);{const g=green;holeWall(20,6.5,[[0,3,2.15]],mat('#cfe8c4',{roughness:.8}),-2.6,g);tor(2.2,.17,mat('#ff9a2e'),[0,3,-2.55],g);box(20,.3,8,.05,mat('#8a6a50',{roughness:.9}),[0,-.15,0],g);for(const x of[-6.8,-3.4,3.4,6.8])box(.2,6.5,.2,.05,mat('#fff1da'),[x,3.2,-2.5],g);
 const wd=mat('#c98b5e',{roughness:.8}),so=mat('#5a3d2c',{roughness:1});let s=1;for(const x of[-5.1,-2.65,2.65,5.1]){box(2.1,.6,.8,.08,wd,[x,.3,-1.9],g);box(1.9,.1,.6,.04,so,[x,.6,-1.9],g);for(let i=0;i<4;i++)tomatoPlant(g,[x-.72+i*.48,.62,-1.9],1.1+.25*((s*7)%3)/2,4,s++)}
 g.lampM=glow('#fff3c0');for(const x of[-4.6,-1.6,1.6,4.6]){cyl(.02,.02,1.2,wd,[x,5.7,-1.2],g);const c=mesh(new THREE.ConeGeometry(.4,.35,28,1,true),mat('#ff9a2e',{side:THREE.DoubleSide}),[x,5.05,-1.2],g);sph(.15,g.lampM,[x,4.92,-1.2],g,16,12).castShadow=false}
 for(let i=0;i<26;i++){const l=sph(.17,mat(i%2?'#4bb56d':'#7ad67f'),[-3.1+(i%13)*.52,5.55+Math.sin(i*1.7)*.22-(i>12?.2:0),-2.3],g,12,8);l.scale.set(1,.5,.6);l.rotation.z=i}}
export const putGreen=()=>{green.visible=true};
export const follow=p=>{sky.position.copy(p)};
