import {THREE,setup,mat,mesh,sph,box,cyl,face,kf,clamp,lerp,ease,rng,shake,tex,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';
const V=(...a)=>new THREE.Vector3(...a);
const K=setup({dur:32,env:.3,exposure:1.05,captions:[
 {t0:0,t1:1.75,s:"Watch Pip's\n*footprints*"},
 {t0:1.75,t1:2.9,s:'Pip stopped.'},
 {t0:2.9,t1:5.2,s:"His footprints\n*didn't.*",size:112},
 {t0:5.4,t1:8.4,s:'So he *followed*\nthem'},
 {t0:8.7,t1:10.2,s:'They stopped…'},
 {t0:10.2,t1:12.7,s:'…and *turned\naround*'},
 {t0:12.9,t1:15.2,s:'Nobody *there?*'},
 {t0:15.2,t1:16.8,s:'A little\n*moon dust*…'},
 {t0:17.0,t1:18.5,s:'*OH.*',size:170},
 {t0:18.6,t1:21.2,s:"It's wearing his\n*spare boots!*"},
 {t0:22.0,t1:23.3,s:'*ACHOO!*',size:150},
 {t0:23.6,t1:26.6,s:'Pip made\na *friend*'},
 {t0:27.2,t1:29.6,s:'…who brought'},
 {t0:29.6,t1:32,s:'the *whole\nfamily*',size:120}]});
const {scene,cam,sun}=K;scene.background=starSky('#0a0b24','#1d1a50','#46307f',6);
const key=sun([-6,11,7],3.0,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#9db4ff','#5b3f86',.85));
const R0=26,Y=(x,z)=>Math.sqrt(R0*R0-x*x-(z)*(z)*.45)-R0; // gentle dome
{const G=new THREE.PlaneGeometry(70,60,220,190);G.rotateX(-Math.PI/2);const p=G.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);const r2=x*x+z*z*.45;let y=r2<R0*R0?Y(x,z):-R0;const far=Math.max(0,Math.abs(x)-2.6);y+=(Math.sin(x*1.1)*Math.cos(z*.9)*.09+Math.sin(x*.5+2)*Math.sin(z*.37)*.16)*Math.min(1,far/2);p.setY(i,y)}G.computeVertexNormals();const m=mesh(G,mat('#b9a9e0',{roughness:.95}),null,scene);m.castShadow=false;
 const R=rng(15);for(let i=0;i<34;i++){const x=(R()<.5?-1:1)*(3+R()*9),z=-14+R()*26,r=.25+R()*.9;const c=mesh(new THREE.TorusGeometry(r,r*.2,10,36),mat('#a797d2',{roughness:.95}),[x,Y(x,z)+.02,z],scene);c.rotation.x=-Math.PI/2;const d=mesh(new THREE.CircleGeometry(r*.95,30),mat('#8c7cc0',{roughness:1}),[x,Y(x,z)+.05,z],scene);d.rotation.x=-Math.PI/2}
 for(let i=0;i<22;i++){const x=(R()<.5?-1:1)*(2.8+R()*6),z=-10+R()*20,s=.12+R()*.4;const q=mesh(new THREE.IcosahedronGeometry(s,1),mat('#9686c6',{roughness:.95,flatShading:true}),[x,Y(x,z)+s*.4,z],scene);q.rotation.set(R()*3,R()*3,0)}}
{const e=sph(2.1,mat('#3b9be8',{roughness:.7,map:tex(1024,512,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const R=rng(3);for(let i=0;i<20;i++){c.fillStyle='#7fe08a';const x=R()*w,y=h*.15+R()*h*.7;for(let j=0;j<10;j++){c.beginPath();c.ellipse(x+(R()-.5)*90,y+(R()-.5)*60,14+R()*30,10+R()*20,0,0,7);c.fill()}}})}),[4.4,6.6,-20],scene);e.castShadow=false}
const pip=makePip();scene.add(pip.g);const SC=.92;
// the invisible friend
const cr=new THREE.Group();scene.add(cr);const crm=mat('#8fe3ff',{roughness:.75,transparent:true}),bootm=mat('#ff8a2b',{roughness:.45,transparent:true}),bodyG=new THREE.Group();cr.add(bodyG);
const blob=sph(.58,crm,[0,.86,0],bodyG);blob.scale.set(1,.95,.92);for(const k of[-1,1]){const e=sph(.14,crm,[k*.34,1.42,0],bodyG);e.scale.set(.75,1.5,.6);e.rotation.z=-k*.35;sph(.1,crm,[k*.58,.8,.12],bodyG)}
{const R=rng(9);for(let i=0;i<60;i++){const v=V(R()*2-1,R()*2-1,R()*2-1).normalize();if(v.z>.45||v.y<-.25)continue;const t=mesh(new THREE.ConeGeometry(.05,.16,8),crm,[v.x*.58,.86+v.y*.55,v.z*.53],bodyG);t.quaternion.setFromUnitVectors(V(0,1,0),v)}}
const boots=[-1,1].map(k=>{const b=new THREE.Group();b.position.set(k*.2,.16,.04);cr.add(b);const s=sph(.2,bootm,[0,-.02,.05],b);s.scale.set(1,.8,1.35);cyl(.13,.15,.24,bootm,[0,.16,-.03],b);const w=mesh(new THREE.TorusGeometry(.135,.035,10,24),mat('#fff',{transparent:true}),[0,.27,-.03],b);w.rotation.x=Math.PI/2;b.w=w;return b});
const F=face(bodyG,{y:.95,z:.5,s:1.35,gap:.17});const crMats=new Set();cr.traverse(o=>{if(o.isMesh){o.material.transparent=true;crMats.add(o.material)}});
// prints
const prints=[];const pr=(t,x,z,side,dir=0)=>prints.push({t,x:x+Math.cos(dir)*side*.17,z:z-Math.sin(dir)*side*.17*0,dir});
for(let i=0;i<12;i++)pr(-1,0,-9.2+i*.42,i%2?1:-1);
const W0=1.6,Z0=-1.5;for(let i=0;i<7;i++)pr(i*.265-.02,0,-4.15+i*.43,i%2?1:-1);
for(let i=0;i<8;i++)pr(1.95+i*.34,0,-1.05+i*.45,i%2?1:-1);
for(let i=0;i<10;i++)pr(5.4+i*.33,0,2.55+i*.45,i%2?1:-1);
for(let i=0;i<7;i++)pr(10.2+i*.36,.0,6.3-i*.33,i%2?1:-1,Math.PI);
const CZ=4.45; // where the friend stops, in front of Pip
const evA=[];
// walking together toward camera, 23.8-27
const walk2=t=>kf(t,[[23.9,0],[26.9,1,'lin']]);const PZ=3.0,PZ2=6.4;
for(let i=0;i<9;i++)pr(24.05+i*.33,-.62,3.2+i*.4,i%2?1:-1);for(let i=0;i<9;i++)pr(24.2+i*.33,.75,CZ-.9+i*.4,i%2?1:-1);
// family
const FAM=[];{const R=rng(31);for(let k=0;k<13;k++){const a=k/13*Math.PI*2+.24;const r=1.9+(k%2)*.75;const ex=Math.sin(a)*r*.95+.05,ez=PZ2+Math.cos(a)*r*.8;if(ez>PZ2+1.9)continue;const L=2.6+R();const sx=ex+Math.sin(a)*L*1.2,sz=ez+Math.cos(a)*L;const st=27.2+R()*.5;const n=9;for(let i=0;i<n;i++){const q=i/(n-1);const dir=Math.atan2(ex-sx,ez-sz);const px=lerp(sx,ex,q),pz=lerp(sz,ez,q),s=i%2?1:-1;prints.push({t:st+i*.24,x:px+Math.cos(dir)*s*.15,z:pz-Math.sin(dir)*s*.15,dir,q:1})}FAM.push({x:ex,z:ez,t:29.75+k*.09,s:.8+R()*.5})}}
const pm=mat('#6a59a6',{roughness:1});const pi=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.12,.17,6,16),pm,prints.length),pr2=new THREE.InstancedMesh(new THREE.TorusGeometry(.165,.035,8,26),mat('#cbbcf0',{roughness:.95}),prints.length);for(const m of[pi,pr2]){m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;scene.add(m)}
const puff=bursts(scene,prints.filter(p=>p.t>=0).map(p=>({t:p.t,p:[p.x,Y(p.x,p.z)+.04,p.z],n:7,v:.55,up:.5,size:.05,life:.5})),'#e2d8ff');
const THR=16.55;const dust=bursts(scene,[{t:THR,p:[0,1.0,PZ+.55],n:90,v:1.0,up:.9,size:.09,life:.9,g:1.6,dir:[0,.5,1.5]},{t:THR+.22,p:[0,1.0,CZ],n:110,v:1.5,up:1.2,size:.08,life:1.1,g:1.2},{t:22.0,p:[0,.95,CZ],n:200,v:3.4,up:2.0,size:.09,life:1.3,g:1.5}],'#e9e0ff');
const ring=mesh(new THREE.TorusGeometry(.3,.03,10,48),new THREE.MeshBasicMaterial({color:'#bff4ff',transparent:true}),null,scene);ring.castShadow=false;
// family eyes
const fam=FAM.map(f=>{const g=new THREE.Group();scene.add(g);const e=face(g,{y:.95*f.s,z:0,s:1.3*f.s,gap:.17,mouth:false});const c=V(0,3.5,PZ2+8);g.position.set(f.x,Y(f.x,f.z),f.z);g.rotation.y=Math.atan2(c.x-f.x,c.z-f.z);return{...f,g,e}});
const steps=prints.filter(p=>p.t>=0);window.AUDIO={music:[['dreamy',96,0,1.7,.7],['sneaky',100,5.4,8.5,.8,false],['sneaky',92,10.2,12.6,.7,false],['happy',116,18.5,21.4,.7],['happy',120,23.9,27,.85],['happy',132,29.7,32,.9]],ev:[...steps.map(p=>[p.t,'foot',p.q?.13:p.t<1.7?.4:.6,clamp(p.x*.3,-.7,.7)]),[1.75,'pop',.3],[3.0,'chirp',.35],[3.8,'chirpdown',.3],[8.7,'creak',.25],[10.2,'squeaklo',.3],[12.6,'soft',.5],[13.2,'chirp',.3],[14.2,'boing',.6],[14.3,'bellhi',.2],[15.5,'dust',.5],[THR,'whoosh',.8],[THR+.22,'dust',.8],[17,'bells',.6],[18.2,'giggle',.45],[19.0,'pop',.4],[19.2,'squeak',.25],[19.5,'squeak',.25],[21.55,'sneeze',1.0],[22,'whooshlong',.5],[23.4,'giggle',.4],[27.15,'chirp',.35],[28.4,'chirpdown',.3],[28.6,'rise',.35],...fam.map((f,i)=>[f.t,'pop',.32,clamp(f.x*.3,-.8,.8)]),[31,'giggle',.5]]};
K.expose(t=>{
 // Pip
 const pz=t<W0?lerp(-4.35,Z0,t/W0):t<5.7?Z0:t<8.9?kf(t,[[5.7,Z0],[8.9,PZ,'io']]):t<23.9?PZ:lerp(PZ,PZ2,walk2(t));const px=kf(t,[[23.4,0],[24.2,-.62]]);
 let bob=0;const g=pip.g;g.scale.setScalar(SC);g.rotation.set(0,0,0);
 if(t<W0)bob=walkPose(pip,t/.265+.4);else if(t>5.7&&t<8.9)bob=walkPose(pip,(t-5.7)/.33,.6);else if(t>23.9&&t<26.9)bob=walkPose(pip,(t-24.05)/.33);else stand(pip,t);
 let lean=0,yaw=0;let ex=[blink(t+.6),1.8,.45,0,0];
 if(t>W0&&t<2.0)lean=-.1*Math.sin((t-W0)/.4*Math.PI);
 if(t>1.7&&t<2.6)ex=[1,1,.5,0,0];if(t>2.6&&t<3.6)ex=[1.1,.9,.9,0,-1];if(t>3.6&&t<5.7)ex=[1.12,1,1.3,0,-.5];
 if(t>2.7&&t<3.5){pip.head.rotation.x=.35;pip.lR.rotation.x=-.5*Math.sin((t-2.7)/.8*Math.PI)}else pip.head.rotation.x=t>3.6&&t<16?.14:0;
 if(t>5.7&&t<8.9){ex=[.75,1.2,.4,0,-.6];lean=.12;pip.aL.rotation.set(-.9,0,-.2);pip.aR.rotation.set(-.9,0,.2)}
 if(t>8.9&&t<10.2)ex=[1,1,.4,0,-.3];
 if(t>10.2&&t<12.9){ex=[1.12,1.2,1.3,0,-.8];lean=-.16*clamp((t-10.4)/1.5);pip.aL.rotation.set(-1.2,0,.35);pip.aR.rotation.set(-1.2,0,-.35);g.position.x=0}
 const trem=t>11&&t<13?Math.sin(t*60)*.012:0;
 if(t>12.9&&t<15.2){ex=[blink(t+1),1,.5,0,0];const a=kf(t,[[13.2,0],[13.8,-1.45],[14.15,-1.5],[14.22,-1.62],[14.6,-.9],[15.1,0]]);pip.aR.rotation.set(a,0,-.1);if(t>14.2)ex=[1.12,1.1,1.3,0,.1]}
 if(t>15.2&&t<17){const b=kf(t,[[15.2,0],[15.7,1],[16.2,1],[16.45,-.3],[THR,.4,'in'],[17,0]]);lean=b*.5;g.position.y=0;pip.aL.rotation.set(kf(t,[[15.2,0],[15.7,-1.1],[16.4,-2.7],[THR,-1.2,'in'],[17,-.2]]),0,.1);pip.aR.rotation.set(pip.aL.rotation.x,0,-.1);ex=[.7,1.5,.4,0,-.7]}
 if(t>17&&t<18.6)ex=[1.12,1.3,1.35,0,-.1];if(t>18.6&&t<21.4){ex=t<20?[1.1,1.2,1,0,-.9]:[blink(t),2.2,.6,0,-.3];if(t>18.8&&t<20)pip.head.rotation.x=.25}
 if(t>21.4&&t<22.6){lean=-.2;ex=[.12,1.4,1];pip.aL.rotation.set(-2.2,0,.45);pip.aR.rotation.set(-2.2,0,-.45)}
 if(t>22.6&&t<27)ex=[blink(t),2.3,.8,t>24?.8:0,0];
 if(t>27){const s=t<28.2?-1:t<29?1:0;yaw=s*.5;ex=[1.12,1.1,t<29.6?.8:1.35,s,0];if(t>30.4){ex=[blink(t),2.4,1,0,.1];pip.aL.rotation.set(0,0,-2.3+Math.sin(t*11)*.3);pip.aR.rotation.set(0,0,2.3-Math.sin(t*11)*.3)}}
 g.position.set(px+trem,Y(px,pz)+FOOT*SC+bob,pz);g.rotation.x=lean;g.rotation.y=yaw;pip.expr(...ex);
 // prints
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();prints.forEach((p,i)=>{const s=t>=p.t?ease.back(clamp((t-p.t)/.1+.01)):0;E.set(Math.PI/2,0,-p.dir,'YXZ');Q.setFromEuler(new THREE.Euler(-Math.PI/2,0,p.dir));const y=Y(p.x,p.z);M.compose(V(p.x,y+.012,p.z),Q,V(s,s*1.0,s*.12));pi.setMatrixAt(i,M);M.compose(V(p.x,y+.012,p.z),Q,V(s*.98,s*1.45,s*.6));pr2.setMatrixAt(i,M)});pi.instanceMatrix.needsUpdate=pr2.instanceMatrix.needsUpdate=true;
 puff(t);dust(t);
 // friend
 const vis=clamp((t-THR-.25)/.18)*(1-clamp((t-22.0)/.2));cr.visible=vis>.01;crMats.forEach(m=>m.opacity=vis);const cz=CZ;cr.position.set(0,Y(0,cz),cz);
 cr.rotation.y=kf(t,[[17.4,Math.PI],[18.1,.35],[21,.35],[21.5,0]]);const inh=t>21.4?clamp((t-21.4)/.55):0;const pp=t>17&&t<17.6?Math.sin((t-17)*20)*.12*(1-(t-17)/.6):0;bodyG.scale.set(1+inh*.18+pp,1+inh*.2-pp,1+inh*.18);const hop=t>18.9&&t<20.8?Math.abs(Math.sin((t-18.9)*6.5)):0;cr.position.y+=hop*.16;boots.forEach((b,i)=>{b.rotation.x=hop*(i?-.3:.3)});
 F.set({open:t>21.4?.15:t<17.6?1.3:blink(t+.7)*1.1,look:[t<19?.3:-.2,.4],mw:t>21.4?1.5:2,mh:t>21.4?1.6:.55});
 {const k=t-14.2;ring.visible=k>0&&k<.6;ring.position.set(.3,1.0,PZ+.95);ring.scale.setScalar(.4+k*3);ring.material.opacity=1-k/.6}
 fam.forEach((f,i)=>{const k=clamp((t-f.t)/.2);f.g.visible=k>0;f.g.scale.setScalar(ease.back(k)||.01);f.e.set({open:((t+i*.37)%1.7)<.1?.1:1.1,look:[clamp((-.62-f.x)*.3,-1,1)*.6,.1]});f.g.position.y=Y(f.x,f.z)+Math.abs(Math.sin((t-f.t)*5))*.07});
 // camera: in front of Pip, looking back at him
 const c=kf(t,[[0,[.9,2.7,3.6]],[1.7,[.5,2.6,4.9]],[2.7,[.3,3.1,5.8]],[5.2,[.25,3.9,7.4]],[8.6,[.3,4.6,12.0]],[10.2,[.4,4.6,12.4]],[12.6,[1.6,3.0,11.0]],[14.2,[2.4,2.3,9.6]],[16.4,[2.6,2.5,9.8]],[17.0,[2.4,2.1,9.3],'out'],[18.3,[1.9,1.9,8.9]],[19.2,[1.9,1.2,7.9]],[20.4,[1.9,1.2,7.8]],[21.4,[1.7,2.0,9.2]],[23.4,[1.2,2.4,10.2]],[26.9,[.3,3.4,13.2]],[27.6,[.2,4.6,14]],[29.4,[.1,7.2,15]],[31,[.0,5.6,14.4]],[32,[0,5.3,14.0]]]);
 const l=kf(t,[[0,[0,1.4,-3.3]],[1.7,[0,1.15,-1.3]],[5.2,[0,.9,.5]],[8.6,[0,1.0,4.0]],[10.2,[0,1.0,4.6]],[12.6,[0,1.2,3.8]],[16.4,[0,1.2,3.7]],[18.3,[0,1.2,3.9]],[19.2,[.05,.72,4.2]],[20.4,[.05,.72,4.2]],[21.4,[0,1.2,3.8]],[23.4,[0,1.2,3.8]],[26.9,[0,1.1,6.4]],[29.4,[0,.9,6.4]],[32,[-.1,1.1,6.4]]]);
 const[sx,sy]=shake(t,t>22&&t<22.4?.08:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0],l[1],l[2]);
 key.position.set(-6,11,l[2]+7);key.target.position.set(0,0,l[2]);
});
