import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,rng,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';import {moon,Y} from './moon.js';import {moonfox} from './moonfox.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.6,env:.35,exposure:1.05,captions:[
 {t0:0,t1:2.3,s:'The Moon has\na *zipper*',size:112},
 {t0:3.1,t1:4.8,s:'Pip had to *know*',size:112},
 {t0:7.6,t1:9.6,s:'Are those… *pajamas?*',size:104},
 {t0:13.9,t1:15.9,s:'“*Excuse* me.”',size:128},
 {t0:16.3,t1:18.2,s:'Sorry! *Sorry!*',size:128},
 {t0:20.0,t1:21.7,s:'*Nobody* saw that',size:112},
 {t0:22.4,t1:23.9,s:'“*I* saw that.”',size:120},
 {t0:25.6,t1:27.8,s:'“You have one *too.*”',size:108},
 {t0:30.8,t1:33.6,s:'“*Excuse* me.”',size:128}]});
const {scene,cam,sun}=K;scene.background=starSky('#0b1030','#1b2a63','#4a63a8',97);sun([-6,14,9],3,'#fff0d8',10);scene.add(new THREE.HemisphereLight('#b5c8ff','#5b3f86',.9));moon(scene);
const HR=2.35,HC=[.95,.75,-1.75];const hill=new THREE.Group();hill.position.set(...HC);scene.add(hill);sph(HR,mat('#b9a9e0',{roughness:.95}),null,hill);{const R=rng(4);for(const[a,b,r]of[[-.75,.45,.32],[.8,.15,.38],[.62,.85,.22],[-.62,.95,.2],[-.95,-.02,.2]]){const g=new THREE.Group();g.rotation.set(-b,a,0,'YXZ');hill.add(g);const c=mesh(new THREE.TorusGeometry(r,r*.17,10,40),mat('#a797d2',{roughness:.95}),[0,0,HR*.995],g);const d=mesh(new THREE.CircleGeometry(r*.96,34),mat('#8c7cc0',{roughness:1}),[0,0,HR+.012],g)}}
const dots=tex(512,512,(c,w,h)=>{c.fillStyle='#ff7fb8';c.fillRect(0,0,w,h);c.fillStyle='#fff2c9';for(let y=0;y<6;y++)for(let x=0;x<6;x++){c.beginPath();c.arc((x+(y%2)*.5+.25)*w/6,(y+.5)*h/6,19,0,7);c.fill()}});dots.wrapS=dots.wrapT=THREE.RepeatWrapping;
// a zipper lying on a ball: opens from the top down to the slider
function zipper(par,R,f0,f1,W,n,sc){const NR=48,NC=12;const g=new THREE.Group();par.add(g);const geo=new THREE.PlaneGeometry(1,1,NC,NR);const lin=mesh(geo,new THREE.MeshStandardMaterial({map:dots,roughness:.8}),null,g);const core=new THREE.PlaneGeometry(1,1,NC,NR),dk=mesh(core,new THREE.MeshBasicMaterial({color:'#140c26'}),null,g);[lin,dk].forEach(m=>{m.castShadow=false;m.frustumCulled=false});
 const metal=mat('#ffd35a',{roughness:.3,metalness:.45});const tm=new THREE.InstancedMesh(new THREE.BoxGeometry(.075*sc,.05*sc,.06*sc),metal,n*2);tm.frustumCulled=false;g.add(tm);
 const seam=[];const sl=new THREE.Group();g.add(sl);box(.2*sc,.26*sc,.1*sc,.03*sc,mat('#ff8a2b',{roughness:.35}),null,sl);const pull=new THREE.Group();pull.position.set(0,-.05*sc,.07*sc);sl.add(pull);box(.1*sc,.34*sc,.04*sc,.02*sc,mat('#ffb35c',{roughness:.35}),[0,-.2*sc,0],pull);
 const eyes=[-1,1].map(k=>{const e=new THREE.Group();g.add(e);const w=sph(.3*sc,mat('#fff',{roughness:.2}),null,e);w.scale.set(1,1.15,.4);const p=sph(.155*sc,mat('#1b1b26',{roughness:.15}),[0,0,.09*sc],e);p.scale.set(1,1.1,.35);const h=sph(.045*sc,new THREE.MeshBasicMaterial({color:'#fff'}),[.05*sc,.07*sc,.145*sc],e);e.p=p;e.h=h;return e});
 const at=(s,x,r)=>{const f=lerp(f0,f1,s),l=x/(R*Math.cos(f));return V(Math.sin(l)*Math.cos(f)*r,Math.sin(f)*r,Math.cos(l)*Math.cos(f)*r)};const wd=(s,p,o)=>p>0&&s<p?W*o*Math.sin(PI*Math.pow(s/p,.85))**.7:0;const M=new THREE.Matrix4(),q=new THREE.Quaternion();
 return{g,sl,at,up(p,o,{eye=0,look=[0,0],bl=1,swing=0}={}){for(const[gm,k,r]of[[geo,1,R*1.004],[core,.72,R*1.008]]){const P=gm.attributes.position,U=gm.attributes.uv;let i=0;for(let a=0;a<=NR;a++){const s=a/NR*Math.max(p,.0001);for(let b=0;b<=NC;b++){const x=(b/NC*2-1)*wd(s,p,o)*k;const v=at(k<1?lerp(p*.5,s,.88):s,x,r);P.setXYZ(i,v.x,v.y,v.z);U.setXY(i,x*1.1/sc,s*(f0-f1)*R*1.1/sc);i++}}P.needsUpdate=U.needsUpdate=true;gm.computeVertexNormals()}
  lin.visible=dk.visible=p>.01&&o>.01;for(let i=0;i<n;i++)for(const k of[0,1]){const s=(i+.5*k)/n,x=(k?1:-1)*(wd(s,p,o)+.022*sc),v=at(s,x,R*1.012);q.setFromUnitVectors(V(0,0,1),v.clone().normalize());M.compose(v,q,V(1,1,1));tm.setMatrixAt(i*2+k,M)}tm.instanceMatrix.needsUpdate=true;
  const v=at(p,0,R*1.02);sl.position.copy(v);sl.quaternion.setFromUnitVectors(V(0,0,1),v.clone().normalize());pull.rotation.set(-.25,0,swing);
  eyes.forEach((e,i)=>{e.visible=eye>.02;const v=at(p*.5,(i?1:-1)*.33*sc,R*1.02);e.position.copy(v);e.quaternion.setFromUnitVectors(V(0,0,1),v.clone().normalize());e.scale.set(1,Math.max(.05,eye*bl),1);e.p.position.set(look[0]*.1*sc,look[1]*.12*sc,.09*sc);e.h.position.set(look[0]*.1*sc+.05*sc,look[1]*.12*sc+.07*sc,.145*sc)})}}}
const Z=zipper(hill,HR,1.12,-.02,.85,30,1);
const S=.8,H=FOOT*S;const pip=makePip();scene.add(pip.g);const fox=moonfox();scene.add(fox.g);
const zb=new THREE.Group();zb.rotation.y=PI;pip.head.add(zb);const Zp=zipper(zb,.625,.95,-.5,.33,15,.42);
const dust=bursts(scene,[{t:18.75,p:[-.35,.08,.9],n:26,v:1.8,up:.6,size:.09,life:.7},{t:11.35,p:[.3,.08,1.0],n:18,v:1.4,up:.5,size:.08,life:.6}],'#e2d8ff');
const spark=bursts(scene,[...Array(7)].map((_,i)=>({t:5.05+i*.15,p:[.95,2.75-i*.12,.4+i*.05],n:7,v:1.1,up:.6,size:.04,life:.4})).concat([...Array(5)].map((_,i)=>({t:10.45+i*.16,p:[.95,1.9-i*.24,.6],n:7,v:1.1,up:.6,size:.04,life:.4}))).concat([...Array(7)].map((_,i)=>({t:17.0+i*.16,p:[.95,.9+i*.3,.6-i*.05],n:7,v:1.1,up:.6,size:.04,life:.4}))),'#ffd23f',{emissive:'#ffb000',emissiveIntensity:.6});
window.AUDIO={music:[['sneaky',92,0,4.9,.65],['dreamy',84,7.0,10.1,.6],['sneaky',72,12.0,13.4,.6],['chase',142,16.2,18.7,.85],['happy',100,19.4,21.9,.55],['sneaky',84,24.2,29.9,.65]],ev:[[.15,'boing',.5],[.42,'bellhi',.6],[.6,'click',.4],[1.3,'bellhi',.3],[2.7,'boing',.6],[3.05,'click',.6],[3.1,'creak',.4],[4.2,'creak',.35],[5.0,'whooshlong',.8],...[...Array(9)].map((_,i)=>[5.02+i*.12,'click',.55]),[6.15,'squeak',.5],[7.4,'poplow',.4],[8.2,'chirp',.4],[10.1,'squeaklo',.4],[10.4,'whooshlong',.8],...[...Array(7)].map((_,i)=>[10.42+i*.12,'click',.55]),[11.3,'thud',.6],[12.7,'drum',.8],[13.2,'poplow',.9],[13.25,'squeak',.5],[14.0,'hum',.6],[14.9,'chirpdown',.4],[16.3,'squeak',.7],[16.7,'boing',.5],[17.0,'whooshlong',.9],...[...Array(10)].map((_,i)=>[17.02+i*.12,'click',.55]),[18.3,'fall',.4],[18.75,'thud',.9],[19.8,'chirp',.35],[20.4,'chirp',.35],[21.0,'chirp',.3],[22.4,'poplow',.7],[22.45,'squeak',.5],[25.0,'click',.4],[25.7,'chirp',.4],[27.0,'squeaklo',.5],[28.9,'whoosh',.5],...[...Array(6)].map((_,i)=>[29.0+i*.1,'click',.6]),[30.2,'drum',.7],[30.6,'poplow',.9],[30.65,'squeak',.4],[31.6,'hum',.5]]};
K.expose(t=>{dust(t);spark(t);
 const p=kf(t,[[0,0],[5.0,0],[6.15,.52,'in'],[10.35,.52],[11.25,1,'in'],[16.95,1],[18.15,0,'io'],[33.6,0]]);const o=kf(t,[[5,0],[6.3,.62],[7.5,.62],[8.2,.75],[10.4,.75],[11.4,1],[16.95,1],[18.1,.3],[18.2,0]]);
 const ey=t>13.15&&t<17.45?ease.back(clamp((t-13.15)/.3))*(1-ease.in(clamp((t-17.2)/.25))):0;Z.up(p,o,{eye:ey,look:[t<16.2?-.75:-.5,t<16.2?-.55:.1],bl:t>14.3?blink(t,.6):1,swing:(t>.42&&t<2.4?Math.sin((t-.42)*13)*.7*Math.exp(-(t-.42)*1.6):0)+(t>18.2&&t<20?Math.sin((t-18.2)*13)*.7*Math.exp(-(t-18.2)*2):0)});
 hill.scale.setScalar(1+(t>13.15&&t<16.9?.012*Math.sin((t-13.1)*3):0));hill.updateMatrixWorld(true);Z.sl.updateMatrixWorld(true);const sw=Z.sl.localToWorld(V(0,-.3,.2));
 stand(pip,t);let px=-.75,pz=.75,py=0,ry=.6,rx=0,rz=0,e=[blink(t),1.4,.5,.5,.4];const arm=(r,l)=>{r&&pip.aR.rotation.set(...r);l&&pip.aL.rotation.set(...l)};pip.head.rotation.set(-.12,0,0);let hang=0;
 const G0=[-.75,0,.75];const hy=Math.max(sw.y-H-.62*S-.12,Y(.5,.9)+.03),sz=y=>HC[2]+Math.sqrt(Math.max(0,HR*HR-.09-(y-HC[1])**2));const hangP=[sw.x-.28,hy,Math.max(sw.z+.28,sz(hy+H)+.5,sz(Math.max(hy+.2,HC[1]))+.32)];
 if(t<.8){const q=clamp((t-.1)/.62);py=4*1.0*q*(1-q);px=-.5;arm([0,0,2.7],null);e=[1.1,1.6,.9,.6,.8]}
 else if(t<2.7){px=lerp(-.5,-.75,clamp((t-.8)/.3));e=[1.1,1.2,.9,.6,.8];arm([-1.2,0,1.6],null)}
 else if(t<3.05){hang=ease.io((t-2.7)/.35);e=[1.1,1.4,1,.4,.9]}
 else if(t<6.35)hang=1;
 else if(t<6.7)hang=1-ease.in((t-6.35)/.35);
 else if(t<10.0){const q=ease.io(clamp((t-6.9)/.6));px=lerp(-.75,-.35,q);pz=lerp(.75,.95,q);ry=.75;e=t<7.6?[1.12,1,1.1,.6,.6]:[blink(t),1.1,.6,.6,.7];pip.head.rotation.set(-.25,Math.sin((t-7.6)*3)*.15,t>7.9?.18:0)}
 else if(t<10.35){hang=ease.io((t-10.0)/.35);e=[1.1,1.4,1,.4,.6]}
 else if(t<11.35)hang=1;
 else if(t<16.3){const q=ease.out(clamp((t-11.35)/.35));px=lerp(hangP[0],-.6,q);pz=1.05;ry=.7;pip.head.rotation.x=-.15;e=t<13.15?[1.1,1,.8,.6,.5]:t<13.6?[1.12,1.8,1.35,.6,.6]:[t>14.6?blink(t):1.12,.8,.5,.6,.6];if(t>13.15&&t<13.55)py=.35*Math.sin((t-13.15)/.4*PI);if(t>13.6){px+=Math.sin(t*40)*.012;arm([0,0,.15],[0,0,-.15])}}
 else if(t<16.95){hang=ease.io(clamp((t-16.55)/.38));px=-.6;pz=1.05;py=t<16.55?Math.abs(Math.sin((t-16.3)*13))*.15:0;arm([0,0,2.3],[0,0,-2.3]);e=[1.12,2.2,1.35,.5,.5]}
 else if(t<18.25){hang=1;e=[1.12,2,1.3,.3,.9]}
 else if(t<18.75){const q=(t-18.25)/.5;px=lerp(.6,-.35,q);pz=lerp(.5,.95,q);py=lerp(2.0,0,q*q);rx=-.7*Math.sin(q*PI);arm([0,0,2.5],[0,0,-2.5]);e=[1.12,2,1.35,0,.6]}
 else if(t<22.4){px=-.35;pz=.95;ry=lerp(.5,-.15,ease.io(clamp((t-19.4)/.4)));e=t<19.2?[.12,1.2,.6,0,0]:[t>20&&t<21.6?.6:blink(t),t>19.8?.55:1.2,t>19.8?.75:.4,Math.sin(t*2.4)*.8,t>19.8?.7:0];pip.head.rotation.set(-.1,t>19.6?Math.sin(t*2.4)*.35:0,0);arm([.35,0,.15],[.35,0,-.15])}
 else if(t<24.6){px=-.35;pz=.95;const q=ease.io(clamp((t-22.5)/.2));ry=lerp(-.15,-.65,q);py=t<22.85?.3*Math.sin((t-22.4)/.45*PI):0;pip.head.rotation.set(0,0,0);e=t<23.4?[1.12,1,1.2,-.6,-.1]:[.8,2,.3,-.6,-.1]}
 else if(t<27.9){px=-.35;pz=.95;const spin=ease.io(clamp((t-26.0)/.5));ry=lerp(-.65,-.65-.0,spin)+(t>26?Math.sin((t-26)*5)*.9*Math.exp(-(t-26)*.4)*1:0);pip.head.rotation.set(0,t>26&&t<27.8?Math.sin((t-26)*5)*.6:0,0);e=[1.1,1,.8,-.3,.1]}
 else{px=-.05;pz=.9;const q=ease.io(clamp((t-27.9)/.5));px=lerp(-.35,.25,q);ry=lerp(-.65,2.65,q);pip.head.rotation.set(0,0,0);e=[1.1,1,.8,0,0]}
 if(t>30.6){px+=Math.sin(t*42)*.012;if(t<31)py=.25*Math.sin((t-30.6)/.4*PI);arm([0,0,.15],[0,0,-.15])}
 let P=[px,Y(px,pz)+H+py,pz];if(hang>0){const a=hangP;const Q=[a[0],a[1]+H,a[2]];if(t>=16.95&&t<18.25)Q[1]-=.0;P=P.map((v,i)=>lerp(v,Q[i],hang));if(t<3.2||t>9.9&&t<10.4||t>16.5&&t<16.95)P[1]+=.5*Math.sin(hang*PI);ry=lerp(ry,.45,hang);arm([0,0,lerp(.4,2.85,hang)],null);const k=t>=3.05&&t<5?Math.sin(t*7)*.12:t<18.3&&t>16.9?Math.sin(t*26)*.08:Math.sin(t*11)*.06;rz=k*hang;pip.lL.rotation.x=Math.sin(t*9)*.5*hang;pip.lR.rotation.x=-Math.sin(t*9)*.5*hang;if(t<16)e=t<5?[1,1.6,.4,.5,.9]:[1.12,2.2,1.3,.3,-.4]}
 pip.g.scale.setScalar(S);pip.g.position.set(...P);pip.g.rotation.set(rx,ry,rz);pip.expr(...e);
 // Pip has a zipper as well
 zb.visible=t>24.4;const zp=ease.in(clamp((t-28.95)/.65));Zp.up(zp,ease.io(clamp((t-29.1)/.6)),{eye:t>30.5?ease.back(clamp((t-30.5)/.25)):0,look:[Math.sin((t-30.5)*1.6)*.6,-.1],bl:t>31.2?blink(t,.2):1,swing:Math.sin(t*4)*.1});
 // fox
 {const f=fox.g;f.visible=t>21.9;const q=ease.back(clamp((t-22.0)/.4)),q2=ease.io(clamp((t-24.2)/.6)),q3=ease.io(clamp((t-28.3)/.45));const s=t>28?1:0;let x=lerp(-3.4,-1.45,q),z=.55;x=lerp(x,-1.25,q2);z=lerp(z,.45,q2);x=lerp(x,-.85,q3);z=lerp(z,.95,q3);if(t>30.6){const b=ease.out(clamp((t-30.65)/.25));x-=.35*b}f.position.set(x,Y(x,z)+(t>30.6&&t<31?.3*Math.sin((t-30.6)/.4*PI):0)+(q3>0&&q3<1?.1*Math.abs(Math.sin(t*14)):0),z);f.scale.setScalar(.95);f.rotation.y=lerp(.65,1.0,q3);fox.legs.forEach((l,i)=>l.rotation.x=q<1||q3>0&&q3<1?Math.sin(t*22+(i%3?PI:0))*.7:0);fox.head.rotation.set(t>28.8&&t<29.6?lerp(-.3,.25,zp):t>24.6&&t<28?-.1+Math.sin(t*3)*.05:0,0,t>24.6&&t<26?.25:0);fox.tail.rotation.set(0,t>30.6?0:Math.sin(t*6)*.45,0);fox.F.set({open:t>30.6?1.35:t>22.4&&t<24?.6:blink(t,.4),look:[.7,t>24.4?.4:.1],mw:1,mh:.4})}
 const c=kf(t,[[0,[.25,2.4,8.6]],[2.4,[.3,2.4,8.2]],[3.4,[.4,2.4,7.6]],[4.9,[.4,2.4,7.2]],[6.2,[.35,2.3,8.2]],[8,[.4,2.3,7.0]],[10,[.4,2.3,7.2]],[11.4,[.3,2.2,8.4]],[13.0,[.4,2.1,7.4]],[13.4,[.4,2.1,7.8]],[15.9,[.45,2.1,6.9]],[16.8,[.3,2.4,8.6]],[18.8,[.1,2.2,8.4]],[20.4,[-.2,2.0,7.6]],[22.4,[-.5,2.0,7.6]],[24.4,[-.6,1.9,6.8]],[27.8,[-.55,1.9,6.6]],[28.8,[-.1,2.0,6.0]],[30.2,[-.05,2.0,5.4]],[33.6,[-.1,2.0,5.0]]]);const l=kf(t,[[0,[.25,1.65,0]],[2.4,[.3,1.65,0]],[3.4,[.4,1.8,0]],[4.9,[.4,1.8,0]],[6.2,[.35,1.6,0]],[8,[.4,1.7,0]],[11.4,[.3,1.5,0]],[13,[.4,1.5,0]],[15.9,[.45,1.5,0]],[16.8,[.3,1.7,0]],[18.8,[.1,1.5,0]],[20.4,[-.25,1.35,0]],[22.4,[-.6,1.3,0]],[27.8,[-.65,1.3,0]],[28.8,[-.15,1.35,0]],[33.6,[-.15,1.45,0]]]);
 const hit=[[13.15,.05],[18.75,.07],[30.55,.04]].reduce((s,[q,a])=>s+(t>q&&t<q+.2?a:0),0)+((t>5&&t<6.15||t>10.35&&t<11.25||t>17&&t<18.15)?.012:0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
