import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,tex,kf,clamp,lerp,ease,rng,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';import {canine} from './canine.js';
const V=(...a)=>new THREE.Vector3(...a);const PI=Math.PI;
const K=setup({dur:36.5,env:.42,exposure:1.05,captions:[
 {t0:0,t1:2.3,s:'Half the Moon is\n*wet paint*',size:104},
 {t0:2.6,t1:5.0,s:'The painter\nfell *asleep*'},
 {t0:5.2,t1:7.3,s:'Pip can *help!*',size:112},
 {t0:7.6,t1:10.4,s:'Just the *other* half'},
 {t0:14.2,t1:16.4,s:'*FULL MOON!*',size:136},
 {t0:16.9,t1:18.9,s:'Wrong *night.*',size:120},
 {t0:19.2,t1:21.0,s:'*AWOO?*',size:150},
 {t0:21.2,t1:23.9,s:'The tide\ncame *early*'},
 {t0:24.3,t1:27.4,s:'It was supposed\nto be *HALF*'},
 {t0:27.8,t1:30.6,s:'*UNDO! UNDO!*',size:130},
 {t0:31.6,t1:34.0,s:'Nobody will\n*ever* know'},
 {t0:34.3,t1:36.5,s:'…almost *nobody*'}]});
const {scene,cam,sun}=K;scene.background=starSky('#0a0d2b','#27205f','#4b4a9a',11);
const key=sun([-4,9,11],2.7,'#fff3dc',7);scene.add(new THREE.HemisphereLight('#c9d4ff','#5a4a8f',.95));
const A=new THREE.Group(),B=new THREE.Group();scene.add(A,B);
// moon with a flat front map so a half reads as a clean half
const R=2.7,C=V(0,-R,0);const cv=document.createElement('canvas');cv.width=cv.height=1024;const cx=cv.getContext('2d');const mt=new THREE.CanvasTexture(cv);mt.colorSpace=THREE.SRGBColorSpace;mt.anisotropy=8;
const mg=new THREE.SphereGeometry(R,96,72);{const p=mg.attributes.position,u=mg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/R*.498,.5+p.getY(i)/R*.498)}
const moonM=new THREE.MeshStandardMaterial({map:mt,emissiveMap:mt,emissive:'#fff',emissiveIntensity:.1,roughness:.75});const moon=mesh(mg,moonM,C.toArray(),A);
const cr=(()=>{const r=rng(31);return[...Array(26)].map(()=>{const a=r()*6.28,d=Math.sqrt(r())*470;return[512+Math.cos(a)*d,512+Math.sin(a)*d,18+r()*56]})})();
function base(fill,dark,lite){cx.fillStyle=fill;cx.fillRect(0,0,1024,1024);for(const[x,y,r]of cr){cx.fillStyle=lite;cx.beginPath();cx.arc(x+r*.08,y+r*.1,r*1.12,0,7);cx.fill();cx.fillStyle=dark;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}}
// painted sector: local angles a0..a1 (radians, counter clockwise); print = boot print
function drawMoon(a0,a1,print){base('#6d7089','#565a74','#7f839c');cx.save();cx.beginPath();cx.moveTo(512,512);const n=60;for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);cx.lineTo(512+Math.cos(a)*760,512-Math.sin(a)*760)}
 // brushy ends
 for(const[e,s]of[[a1,1]])for(let r=760;r>0;r-=38){const w=(r/38%2<1?.0:.055)*Math.min(1,300/r+.3)*s;cx.lineTo(512+Math.cos(e+w)*r,512-Math.sin(e+w)*r)}
 cx.closePath();cx.clip();base('#fffbe9','#efe6c4','#ffffff');cx.restore();
 if(print){cx.save();cx.translate(512-250,512-150);cx.rotate(-.35);cx.fillStyle='#fffbe9';cx.beginPath();cx.ellipse(0,-32,34,48,0,0,7);cx.fill();cx.beginPath();cx.ellipse(0,48,26,27,0,0,7);cx.fill();cx.restore()}mt.needsUpdate=true}
const glow=new THREE.Mesh(new THREE.PlaneGeometry(13,13),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(512,512,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,w*.19,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,246,200,.95)');g.addColorStop(.35,'rgba(255,236,170,.35)');g.addColorStop(1,'rgba(255,236,170,0)');c.fillStyle=g;c.fillRect(0,0,w,h)})}));glow.position.set(0,-R,-2.9);A.add(glow);
const at=(o,phi,h)=>{o.position.set(C.x+Math.cos(phi)*(R+h),C.y+Math.sin(phi)*(R+h),o.userData.z||0);o.rotation.z=phi-PI/2};
// Pip and roller
const pip=makePip();A.add(pip.g);const S=.66;
const roller=new THREE.Group();A.add(roller);{const m=mat('#fffbe9',{roughness:.5});const r=cyl(.17,.17,.62,m,[0,.17,0],roller);r.rotation.x=PI/2;for(const k of[-1,1]){const e=cyl(.1,.1,.03,mat('#ff8a2b'),[0,.17,k*.33],roller);e.rotation.x=PI/2}cap(.03,1.0,mat('#c9d2e6',{metalness:.6,roughness:.3}),[-.3,.62,0],roller).rotation.z=.6;cap(.055,.3,mat('#ff8a2b'),[-.62,1.09,0],roller).rotation.z=.6}
// painter
const P=new THREE.Group();A.add(P);P.userData.z=.0;const pb=new THREE.Group();P.add(pb);const skin=mat('#f2b48c',{roughness:.6}),blue=mat('#3f7be0',{roughness:.7});
{const b=sph(.42,blue,[0,.48,0],pb);b.scale.set(1,1.05,.9);box(.34,.3,.06,.03,mat('#2f62bd'),[0,.55,.36],pb)}
const ph=new THREE.Group();ph.position.set(0,1.08,.02);pb.add(ph);sph(.36,skin,null,ph);sph(.1,mat('#ef8f74'),[0,-.05,.36],ph);for(const k of[-1,1]){const m=sph(.14,mat('#fff',{roughness:.9}),[k*.12,-.15,.32],ph);m.scale.set(1.25,.6,.6);m.rotation.z=-k*.25;sph(.09,skin,[k*.35,0,0],ph)}
const pcap=new THREE.Group();pcap.position.set(0,.2,0);ph.add(pcap);{const m=mat('#e8506a',{roughness:.8});const r=mesh(new THREE.TorusGeometry(.31,.075,12,36),mat('#fff',{roughness:.95}),[0,.03,0],pcap);r.rotation.x=PI/2;const c=mesh(new THREE.ConeGeometry(.31,.62,28),m,[.06,.33,0],pcap);c.rotation.z=-.22;sph(.1,mat('#fff',{roughness:.95}),[.14,.66,0],pcap)}
const PF=face(ph,{y:.07,z:.29,s:.78,gap:.15,mouth:false});const pal=[-1,1].map(k=>{const a=new THREE.Group();a.position.set(k*.38,.72,.05);pb.add(a);cap(.09,.28,blue,[0,-.2,0],a);sph(.11,skin,[0,-.42,0],a);return a});const pleg=[-1,1].map(k=>{const a=new THREE.Group();a.position.set(k*.18,.16,.1);pb.add(a);cap(.1,.2,blue,[0,0,.2],a).rotation.x=PI/2;sph(.13,mat('#6b4632'),[0,.03,.42],a);return a});
// bucket + ladder
const bk=new THREE.Group();A.add(bk);{const m=mat('#aab7cf',{metalness:.6,roughness:.35});cyl(.28,.22,.42,m,[0,.21,0],bk);cyl(.25,.25,.03,mat('#fffbe9'),[0,.42,0],bk);const d=sph(.07,mat('#fffbe9'),[.2,.36,.17],bk);d.scale.y=2}
const zz=[0,1,2].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false,map:tex(128,128,(c)=>{c.font='100px Lilita';c.textAlign='center';c.fillStyle='#fff';c.fillText('z',64,96)})}));A.add(s);return s});
// calendar
const calT=(top,big)=>tex(700,860,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.fillStyle='#e8506a';c.fillRect(0,0,w,190);c.fillStyle='#fff';c.font='120px Lilita';c.textAlign='center';c.fillText(top,w/2,138);c.fillStyle='#20264f';c.beginPath();c.arc(w/2,430,170,0,7);c.fill();c.fillStyle='#ffe58a';c.beginPath();c.arc(w/2,430,170,-PI/2,PI/2);c.fill();c.fillStyle='#20264f';c.font='150px Lilita';c.fillText(big,w/2,780)});
const cal=new THREE.Group();A.add(cal);{mesh(new THREE.PlaneGeometry(1.75,2.15),new THREE.MeshStandardMaterial({map:calT('TODAY','HALF'),roughness:.8,side:THREE.DoubleSide}),[0,-1.07,0],cal);const r=cyl(.07,.07,2.0,mat('#a86b3c'),[0,0,0],cal);r.rotation.z=PI/2}
// Earth shot
{const sand=mesh(new THREE.SphereGeometry(16,64,40),mat('#3c5b46',{roughness:.95}),[-3,-16.1,-1],B);for(let i=0;i<9;i++){const x=-3.2+i*.5-(i%2)*.4,z=-3.4-(i%3)*.8;const tr=new THREE.Group();tr.position.set(x-1.2,-.35,z);B.add(tr);for(let j=0;j<3;j++)mesh(new THREE.ConeGeometry(.55-.13*j,.95,9),mat('#23413f',{roughness:.9}),[0,.6+j*.5,0],tr)}}
const wolf=canine();B.add(wolf.g);wolf.g.position.set(-.55,-.22,-.1);wolf.g.scale.setScalar(1.15);
const page=mesh(new THREE.PlaneGeometry(.62,.76),new THREE.MeshStandardMaterial({map:calT('TODAY','HALF'),roughness:.8,side:THREE.DoubleSide}),[-1.08,.3,1.25],B);page.rotation.set(-.12,.25,.08);cap(.03,.7,mat('#7b5233'),[-1.08,-.05,1.2],B);
const bigMoon=mesh(new THREE.SphereGeometry(1.55,48,32),new THREE.MeshBasicMaterial({color:'#fff6d0'}),[1.2,4.1,-9],B);const bg=glow.clone();bg.material=glow.material.clone();bg.material.opacity=1;bg.visible=true;bg.position.set(1.2,4.1,-10.8);bg.scale.setScalar(.72);B.add(bg);
const seaM=new THREE.MeshStandardMaterial({color:'#2f7fd6',roughness:.18,metalness:.1,transparent:true,opacity:.92});const sea=mesh(new THREE.BoxGeometry(30,6,18,90,1,50),seaM,[4,-4,-2],B);const sp0=sea.geometry.attributes.position.array.slice();
const fis=new THREE.Group();B.add(fis);{const wd=mat('#ff8a2b');box(.8,.08,.7,.03,wd,[0,.3,0],fis);const bkk=box(.8,.8,.08,.03,wd,[0,.7,-.36],fis);bkk.rotation.x=-.2;for(const x of[-.34,.34])for(const z of[-.28,.28])cyl(.035,.035,.34,mat('#8a5a35'),[x,.13,z],fis);const b=sph(.32,mat('#f4d04a'),[0,.64,0],fis);b.scale.y=1.1;sph(.26,skin,[0,1.13,.02],fis);cyl(.4,.42,.04,mat('#e9d9a6'),[0,1.28,0],fis);cyl(.2,.24,.2,mat('#e9d9a6'),[0,1.38,0],fis);cap(.02,1.9,mat('#8a5a35'),[.75,1.2,.35],fis).rotation.z=-.95}
const fF=face(fis,{y:1.13,z:.24,s:.62,gap:.11,mouth:true});
// timeline of moon spin (theta = how far the moon has turned clockwise) and painted edge
const TH=t=>kf(t,[[0,0],[7.6,0],[8.4,.35],[13.6,PI*2-.02,'io'],[14,PI*2],[27.8,PI*2],[28.2,PI*2-.2],[31,0,'io'],[36.5,0]]);
const drops=[];for(let u=8;u<13.8;u+=.12)drops.push({t:u,p:[.95,.1,.2],n:7,v:1.0,up:1.6,size:.06,life:.6,g:2.4});drops.push({t:.32,p:[.1,.05,.2],n:40,v:1.6,up:2.2,size:.09,life:.8,g:2.5});for(let u=28;u<31;u+=.1)drops.push({t:u,p:[-.8,.1,.2],n:8,v:1.3,up:1.6,size:.08,life:.6,g:1.5});
const dr=bursts(A,drops,'#fffbe9');const spk=bursts(A,[{t:14.1,p:[0,.8,.4],n:60,v:3.6,up:3,size:.07,life:1.2,g:.6}],'#ffe27a',{emissive:'#ffc93c',emissiveIntensity:1});const spl=bursts(B,[{t:21.6,p:[1.0,-.3,1.3],n:40,v:2,up:2.6,size:.09,life:.9,g:2.5}],'#cfeaff');
window.AUDIO={music:[['happy',118,0,7.4,.8],['chase',132,7.6,13.9,.85],['dreamy',96,14.1,16.6,.8],['sneaky',100,16.8,23.9,.75],['sneaky',84,24.2,27.4,.7,false],['chase',150,27.8,31.1,.9],['happy',118,31.6,36.5,.8]],ev:[[.05,'whoosh',.4],[.3,'splat',.9],[1.3,'chirpdown',.35],[2.6,'snap',.2],[3.0,'hum',.4],[4.2,'hum',.4],[5.2,'chirp',.6],[5.9,'pop',.5],[6.5,'splat',.4],...Array.from({length:22},(_,i)=>[8+i*.26,'foot',.35]),[8,'whooshlong',.4],[9.4,'splat',.35],[10.6,'squeak',.4],[11.6,'hum',.35],[12.2,'splat',.35],[13.4,'rise',.5],[14.1,'bells',.9],[14.15,'whoosh',.4],[16.7,'whoosh',.4],[17.2,'poplow',.5],[18.2,'chirpdown',.4],[19.2,'sad',.35],[21.1,'whooshlong',.7],[21.6,'splat',.8],[22.6,'squeaklo',.4],[24.1,'whoosh',.4],[24.6,'pop',.6],[25.1,'roll',.4],[25.5,'thud',.6],[26.6,'poplow',.4],[27.6,'squeak',.5],...Array.from({length:16},(_,i)=>[28+i*.18,'squeak',.22+.1*(i%2)]),[28,'whooshlong',.7],[31.05,'boing',.5],[31.3,'bellhi',.5],[32.4,'chirp',.4],[34.3,'bellhi',.5],[34.9,'poplow',.4],[35.5,'giggle',.5]]};
K.expose(t=>{const onA=t<16.8||t>=24;A.visible=onA;B.visible=!onA;
 dr(t);spk(t);spl(t);
 if(onA){const th=TH(t);// painted from -90deg to 90deg at rest; top local angle = 90deg + th
  let a1=PI/2;if(t<27.8)a1=PI/2+Math.min(th,PI);else a1=PI/2+Math.min(th*.5,PI);drawMoon(-PI/2,a1,t>30.4);moon.rotation.z=-th;
  moonM.emissiveIntensity=.1+.16*clamp((th-2)/3)*(t<27.8?1:clamp((31-t)/3));glow.material.opacity=t<27.8?clamp((th-1)/5):clamp((30.6-t)/2.6);glow.visible=glow.material.opacity>.01;
  // Pip
  const g=pip.g;g.scale.setScalar(S);let h=0,ry=0,rx=0,ex=[blink(t),1.6,.5,0,0],phi=PI/2+.0;stand(pip,t);const run=t>7.6&&t<13.9,un=t>27.9&&t<31;
  if(t<.32){h=2.2*(1-(t/.32)**2)*.24;pip.aL.rotation.set(0,0,-2);pip.aR.rotation.set(0,0,2);ex=[1.12,1.6,1.1,0,-1]}else if(t<2.4){ex=[1.12,1.2,1.2,0,-1];if(t>.9)pip.lR.rotation.x=-.5-.2*Math.sin(t*9);ry=.25}
  else if(t<5.1){ry=.75;ex=[blink(t+.4),1.2,.6,.8,0]}else if(t<7.6){ex=[1.05,2.3,1,0,0];pip.aR.rotation.set(-.9,0,.4);h=Math.abs(Math.sin((t-5.1)*7))*.14*(t<6.2?1:0);if(t>6.2)ry=-.6}
  else if(run){h=walkPose(pip,t*12.2,1.1)*S;ry=PI/2*.72;pip.aR.rotation.set(-1.3,0,0);pip.aL.rotation.set(-1.2,0,0);rx=.12;ex=[1,2.2,1,.3,0]}
  else if(t<16.8){pip.aL.rotation.set(0,0,-2.4+Math.sin(t*10)*.2);pip.aR.rotation.set(0,0,2.4-Math.sin(t*10)*.2);h=Math.abs(Math.sin((t-13.9)*5.5))*.3;ex=[1,2.5,1.2,0,0]}
  else if(t<27.9){ry=.55;ex=t<25.4?[blink(t),2.2,.8,.7,0]:[1.12,1.2,1.35,t<26.6?.8:0,0];if(t>26.6){ry=0;pip.aL.rotation.set(-.3,0,-2.6);pip.aR.rotation.set(-.3,0,2.6)}}
  else if(un){h=walkPose(pip,t*19,1.2)*S;ry=-PI/2*.72;pip.aR.rotation.set(-1.4+Math.sin(t*40)*.4,0,0);pip.aL.rotation.set(-1.4-Math.sin(t*40)*.4,0,0);ex=[1.12,1.5,1.3,0,-.4]}
  else{ry=t<34?.3:-.35;ex=t<34?[blink(t),2.2,.7,.4,0]:[1.05,1.0,1.1,-.6,-1];if(t>35.3)ex=[1,1.8,.6,.8,0];if(t<33){pip.aL.rotation.set(0,0,-.9);pip.aR.rotation.set(0,0,.9)}}
  at(g,phi,h+FOOT*S);g.position.z=0;g.rotation.set(rx,ry,0);pip.expr(...ex);
  roller.visible=t>5.9&&t<14.1;if(t<7.6){roller.position.set(-.85,.02-.0,.35);roller.rotation.z=0;roller.scale.setScalar(clamp((t-5.9)*5))}else{const p=.25;roller.position.set(C.x+Math.cos(PI/2-p)*R,C.y+Math.sin(PI/2-p)*R,.25);roller.rotation.z=-p+Math.sin(t*12)*.05}
  // painter: rides round with the moon
  const px=PI/2-.62-th;at(P,px,-.05);P.position.z=.15;const br=Math.sin(t*2.2);const awake=t>24.2;P.scale.setScalar(.95);if(!awake){pb.scale.y=1+.04*br;ph.rotation.set(.25+.05*br,0,-.28);PF.set({open:.04,look:[0,0]});pal[0].rotation.set(-.4,0,-.1);pal[1].rotation.set(-.4,0,.1)}else{pb.scale.y=1;const j=clamp((t-24.2)*4);const mad=t<31;ph.rotation.set(0,t<31.2?-.5:-.45,mad&&t>26?Math.sin(t*14)*.05:0);PF.set({open:t<26?1.15:mad?.6:blink(t),look:[-.5,t>34?-.7:0]});pal[0].rotation.set(0,0,t<27.6?-2.3*j:-.5);pal[1].rotation.set(0,0,t<27.6?2.3*j:.5)}
  zz.forEach((s,i)=>{const k=(t*.55+i/3)%1;s.visible=!awake;const pr=1.75+k*.85,sd=.35+k*.35;const c0=Math.cos(px),s0=Math.sin(px);s.position.set(C.x+c0*(R+pr)+s0*sd,C.y+s0*(R+pr)-c0*sd,.6);s.scale.setScalar(.22+.24*k);s.material.opacity=Math.sin(k*PI)});
  at(bk,PI/2-.98-th,-.05);bk.position.z=.35;if(bk.position.y<-20)bk.visible=false;
  cal.visible=t>24.5&&t<27.7;const ck=ease.back(clamp((t-24.5)*3))*(1-clamp((t-27.4)*4));cal.position.set(.98,1.72,.9);cal.scale.set(Math.max(.01,.58*ck),Math.max(.01,.58*ck*(.05+.95*ease.out(clamp((t-25)*2.6)))),1);cal.rotation.z=Math.sin(t*3)*.03;
  const c=kf(t,[[0,[0,1.2,5.6]],[1.2,[0,1.0,6.2]],[2.6,[.75,.9,7.4]],[5,[.6,.6,8.8]],[7.6,[0,.2,11.6]],[8.4,[0,-1,13.8]],[13.8,[0,-1,13.8]],[16.8,[0,-.8,13.4]],[24,[.95,.9,8.8]],[27.4,[.95,.9,8.5]],[28,[0,-1,13.8]],[31.4,[0,-1,13.8]],[33.8,[0,-.9,13]],[34.7,[.05,-.2,11.2]],[36.5,[.05,-.2,10.9]]]);const l=kf(t,[[0,[0,1.0,0]],[1.2,[0,.75,0]],[2.6,[.75,.65,0]],[5,[.55,.35,0]],[7.6,[0,-.3,0]],[8.4,[0,-1.25,0]],[16.8,[0,-1.1,0]],[24,[.95,.75,0]],[27.4,[.95,.75,0]],[28,[0,-1.25,0]],[33.8,[0,-1.1,0]],[34.7,[.1,-.5,0]],[36.5,[.1,-.5,0]]]);
  const[sx,sy]=shake(t,un?.04:t<.55&&t>.3?.06:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,0);
 }else{const u=t-16.8;const how=t>19.1&&t<21.1;const w=wolf;w.g.rotation.y=how?1.0:t<18?.75:.35;w.head.rotation.set(how?-.95*ease.io(clamp((t-19.1)*4))*(1-clamp((t-20.8)*4)):t<17.4?-.1:-.35+.1*Math.sin(t*2),0,t>18&&t<19.1?.35:0);w.F.set({open:how?.1:t>21.2?1.15:1.05,look:t<18?[.6,.7]:t<19.1?[-.9,-.2]:[.7,-.2]});w.jaw.scale.y=how?1.3:.1;w.jaw.position.y=how?-.24:-.17;w.tail.rotation.y=Math.sin(t*4)*.2;w.legs.forEach(l=>l.rotation.x=0);w.FB.rotation.x=how?-.12:0;
  const rise=kf(t,[[16.8,0],[21.0,0],[22.3,.72,'io'],[24,.8]]);const sy0=-.72+rise;const p=sea.geometry.attributes.position;for(let i=0;i<p.count;i++){if(sp0[i*3+1]>0)p.array[i*3+1]=sp0[i*3+1]+.06*Math.sin(sp0[i*3]*2.2+t*2.4)+.05*Math.sin(sp0[i*3+2]*2.7-t*2)}p.needsUpdate=true;sea.geometry.computeVertexNormals();sea.position.y=sy0-3;const fl=clamp(rise*3);fis.scale.setScalar(.9);fis.position.set(1.02,Math.max(-.5,sy0+.02+.07*Math.sin(t*2.6)*fl),.7);fis.rotation.set(0,-.25,Math.sin(t*2.1)*.11*fl);fF.set({open:t>21.2?1.2:blink(t),look:t>21.2?[-.2,-.8]:[.3,0],mw:t>21.2?.8:1,mh:t>21.2?1.1:.25});
  const c=kf(t,[[16.8,[-.1,1.3,7.6]],[21,[-.15,1.2,6.9]],[22,[.2,1.5,7.6]],[24,[.2,1.6,7.4]]]);cam.position.set(...c);cam.lookAt(c[0],1.25,0)}
});
