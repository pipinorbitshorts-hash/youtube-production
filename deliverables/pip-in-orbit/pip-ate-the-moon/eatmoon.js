import {THREE,setup,mat,mesh,sph,box,cyl,tex,rng,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,stand} from './pipchar.js';import {moonfox} from './moonfox.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const CUT=25.9;
const K=setup({dur:33.6,env:.38,exposure:1.05,captions:[
 {t0:0,t1:2.2,s:'The Moon is\n*cheese*',size:120},
 {t0:2.5,t1:4.1,s:'Just *one* bite',size:116},
 {t0:4.4,t1:6.0,s:'Okay. *Two.*',size:124},
 {t0:12.8,t1:14.6,s:'Is that the *core?*',size:108},
 {t0:15.9,t1:17.5,s:'*Oops*',size:160},
 {t0:18.3,t1:20.4,s:'“Where is\nthe *Moon?*”',size:112},
 {t0:22.2,t1:23.6,s:'*BUUURP*',size:170},
 {t0:24.1,t1:25.8,s:'“You *didn’t.*”',size:120},
 {t0:26.2,t1:28.8,s:'Pip is the Moon\n*now*',size:112},
 {t0:30.5,t1:33.6,s:'“Just *one* bite”',size:112}]});
const {scene,cam,sun}=K;scene.background=starSky('#0a0f2e','#1d2560','#4a3a8c',41);const key=sun([5,9,9],2.9,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#c3ccff','#4b3380',.9));
// ---- the cheese moon
const MC=V(-.62,1.55,0),R0=1.5,CD=V(Math.cos(.5),0,Math.sin(.5));// contact direction towards Pip
const B=[];const add=(t,lat,r)=>B.push({t,lat,r});add(.45,.05,.5);add(3.55,.12,.5);add(5.25,-.05,.52);
{let t=6.3,i=0;const L=[.42,0,-.42];while(t<12.35){add(t,L[i%3],i<13?.52:.56);t+=.245;i++}}
const YAW=t=>kf(t,[[0,0],[2.6,0],[3.3,-.62],[4.4,-.62],[5.0,-1.2],[6.2,-1.65,'io'],[9.4,-1.65-PI*1.75,'lin'],[12.4,-1.65-PI*3.5,'lin'],[13.3,-1.65-PI*3.9,'out'],[33,-1.65-PI*3.9]]);
const Yx=V(0,1,0);B.forEach((b,i)=>{const d=V(CD.x*Math.cos(b.lat),Math.sin(b.lat),CD.z*Math.cos(b.lat)).applyAxisAngle(Yx,-YAW(b.t));b.at=i<16?R0*1.02:1.06;b.c=d.multiplyScalar(b.at)});
const moonG=new THREE.Group();scene.add(moonG);const geo=new THREE.SphereGeometry(1,260,180);const DIR=geo.attributes.position.array.slice(),NV=DIR.length/3;const col=new Float32Array(NV*3);geo.setAttribute('color',new THREE.BufferAttribute(col,3));
const holes=[];{const R=rng(12);for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,a=i*2.39996+R()*.5,q=Math.sqrt(1-y*y);holes.push([Math.cos(a)*q,y,Math.sin(a)*q,.09+R()*.13])}}
const moonM=mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6}),null,moonG);moonM.frustumCulled=false;
const cA=new THREE.Color('#ffc93c'),cH=new THREE.Color('#e09a1c'),cI=new THREE.Color('#ffe98c');let lastN=-1;
function carve(n){if(n===lastN)return;lastN=n;const P=geo.attributes.position.array;for(let i=0;i<NV;i++){const x=DIR[i*3],y=DIR[i*3+1],z=DIR[i*3+2];let r=R0,c=cA;for(const h of holes){const d=Math.acos(clamp(x*h[0]+y*h[1]+z*h[2],-1,1));if(d<h[3]){const k=Math.sqrt(1-(d/h[3])**2);r=R0-h[3]*.62*R0*k;c=cH;break}}
 for(let j=0;j<n;j++){const b=B[j],dc=x*b.c.x+y*b.c.y+z*b.c.z,q=dc*dc-b.c.lengthSq()+b.r*b.r;if(dc>0&&q>0){const s=Math.max(.2,dc-Math.sqrt(q));if(s<r){r=s;c=cI}}}
 P[i*3]=x*r;P[i*3+1]=y*r;P[i*3+2]=z*r;col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.computeVertexNormals()}
const crumb=mesh(new THREE.DodecahedronGeometry(.15,1),mat('#ffd860',{roughness:.6}),null,scene);
// ---- Pip gets rounder
const S=.72;const pip=makePip();scene.add(pip.g);const [body,badge,pack]=[pip.g.children[1],pip.g.children[2],pip.g.children[3]];
const glow=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(512,512,(c)=>{const g=c.createRadialGradient(256,256,60,256,256,256);g.addColorStop(0,'rgba(255,226,130,.6)');g.addColorStop(.45,'rgba(255,214,110,.35)');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(0,0,512,512)})}));scene.add(glow);
const pits=new THREE.Group();body.add(pits);for(const[a,b,r]of[[-.75,.25,.1],[.8,.35,.08],[.62,-.45,.12],[-.5,-.6,.07],[-1.1,-.3,.07],[1.15,-.1,.06]]){const g=new THREE.Group();g.rotation.set(-b,a,0,'YXZ');pits.add(g);mesh(new THREE.TorusGeometry(r,r*.18,10,36),mat('#e8c96a',{roughness:.9}),[0,0,.392],g);mesh(new THREE.CircleGeometry(r*.95,30),mat('#dcb857',{roughness:1}),[0,0,.4],g)}
const bodyM=body.material,moonSuit=mat('#ffe9a3',{roughness:.7,emissive:'#ffcf5a',emissiveIntensity:.35});
function fat(b){const e=b-1;body.scale.set(b,b*1.02,.85+e*.95);body.position.y=-.32-e*.05;pip.head.position.y=.42+e*.3;badge.position.z=.33+e*.375;pack.position.z=-.4-e*.36;pip.aL.position.x=-.36-e*.37;pip.aR.position.x=.36+e*.37;pip.lL.position.y=pip.lR.position.y=-.6-e*.36;pip.lL.position.x=-.18-e*.1;pip.lR.position.x=.18+e*.1}
// ---- the fox, with crackers
const fox=moonfox();scene.add(fox.g);const plate=new THREE.Group();scene.add(plate);cyl(.42,.34,.06,mat('#f4f7ff',{roughness:.25}),null,plate);const crk=mat('#e7b56a',{roughness:.8});const cracker=(x,y,z,ry,par)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);box(.3,.045,.3,.02,crk,null,g);for(const a of[-1,1])for(const b of[-1,1])sph(.014,mat('#a8722c'),[a*.07,.024,b*.07],g);return g};cracker(-.12,.06,.05,.2,plate);cracker(.14,.07,-.02,.7,plate);cracker(0,.12,.04,1.1,plate);
const one=new THREE.Group();scene.add(one);cracker(0,0,0,0,one).rotation.x=PI/2;
// ---- second place: the hill under the new Moon
const hill=new THREE.Group();scene.add(hill);sph(7,mat('#6a5bb0',{roughness:.95}),[0,-7.75,0],hill);{const R=rng(8);for(let i=0;i<16;i++){const x=(R()*2-1)*2.6,z=R()*2.2-.6;if(Math.abs(x)<.7&&z>-.2)continue;const y=-7.75+Math.sqrt(49-x*x-z*z);const q=mesh(new THREE.IcosahedronGeometry(.07+R()*.16,1),mat('#8172c8',{roughness:.95,flatShading:true}),[x,y+.03,z],hill);q.rotation.set(R()*3,R()*3,0)}}
const rope=cyl(.022,.022,5,mat('#ffb35c'),null,scene);
const bp=t=>{const b=B.find(b=>b.t===t);return[MC.x+CD.x*b.at*.92,MC.y+Math.sin(b.lat)*b.at,CD.z*b.at*.92+.15]};
const crumbs=bursts(scene,B.map((b,i)=>({t:b.t,p:bp(b.t),n:i<3?22:11,v:1.7,up:1.1,size:.075,life:.65})).concat([{t:15.3,p:[.5,1.7,.7],n:46,v:2.6,up:1.5,size:.08,life:.8},{t:22.3,p:[.35,2.0,1.0],n:26,v:1.6,up:.9,size:.07,life:1.0,g:.2,dir:[-2.6,-.4,1.2]}]),'#ffdf6b');
const poof=bursts(scene,[{t:CUT,p:[0,1.9,.9],n:44,v:3.2,up:1.6,size:.13,life:.7}],'#fff2c0');
window.hud=(c,t)=>{if(t<6.1||t>17.4)return;const n=B.filter(b=>b.t<=t).length;let last=0;B.forEach(b=>{if(b.t<=t)last=b.t});if(t>=15.3)last=15.3;const v=t>=15.3?1:Math.round(lerp(100,34,(n/B.length)**1.0));const s=1+.16*Math.exp(-(t-last)*9);c.save();c.translate(540,1660);c.scale(s,s);c.fillStyle='rgba(24,18,60,.9)';c.strokeStyle='#ffd23f';c.lineWidth=11;c.beginPath();c.roundRect(-300,-85,600,170,48);c.fill();c.stroke();c.fillStyle='#fff';c.textBaseline='middle';c.font='70px Lilita';c.textAlign='left';c.fillText('MOON',-250,5);c.fillStyle=v<40?'#ff6b6b':'#ffd23f';c.font='100px Lilita';c.textAlign='right';c.fillText(v+'%',255,3);c.restore()};
window.AUDIO={music:[['sneaky',96,0,6.0,.65],['chase',138,6.2,12.4,.9],['sneaky',76,12.8,15.0,.6],['sneaky',80,17.7,21.0,.6],['dreamy',84,26.1,29.6,.7],['sneaky',92,29.8,33.4,.65]],ev:[[.12,'whoosh',.5],[.45,'crunch',1],[.8,'crunch',.35],[1.1,'crunch',.3],[1.4,'crunch',.25],[1.9,'chirp',.4],[3.3,'whoosh',.4],[3.55,'crunch',1],[3.95,'crunch',.3],[4.3,'chirp',.35],[5.0,'whoosh',.4],[5.25,'crunch',1],[5.6,'crunch',.3],...B.slice(3).flatMap((b,i)=>i%4===3?[[b.t,'crunch',.8],[b.t+.05,'squeak',.25]]:[[b.t,'crunch',.8]]),[12.6,'creak',.5],[13.3,'poplow',.5],[14.9,'whooshlong',.7],[15.3,'crunch',1],[15.32,'thud',.8],[15.9,'poplow',.6],[16.6,'chirpdown',.6],[17.75,'whoosh',.6],[17.95,'pop',.7],[18.4,'chirp',.5],[19.0,'chirp',.4],[20.6,'squeaklo',.5],[21.1,'creak',.6],[21.6,'creak',.7],[22.2,'hum',1],[22.22,'drum',1],[22.6,'hum',.8],[23.0,'fall',.4],[24.1,'chirpdown',.5],[25.0,'poplow',.5],[CUT,'pop',.9],[CUT+.02,'bellhi',.6],[26.3,'bells',.7],[27.4,'chirp',.4],[29.4,'whoosh',.4],[29.6,'click',.6],[30.5,'chirp',.5],[31.1,'squeak',.7],[31.15,'boing',.6],[32.2,'squeaklo',.5]]};
K.expose(t=>{crumbs(t);poof(t);const two=t>=CUT;const n=B.filter(b=>b.t<=t).length;carve(n);
 let near=9;B.forEach(b=>{const d=t-b.t;if(d>-.22&&d<.16)near=d});const last=B.reduce((a,b)=>b.t<=t?b.t:a,-9);
 // moon
 const gulp=clamp((t-14.95)/.37);moonG.visible=t<15.32;const sh=t<13?(t-last<.14?.035*Math.sin((t-last)*90):0):0;moonG.position.set(lerp(MC.x+sh,.6,ease.in(gulp)),lerp(MC.y,1.95,ease.in(gulp)),lerp(0,.7,ease.in(gulp)));moonG.rotation.set(0,YAW(t),0);moonG.scale.setScalar(lerp(1,.16,ease.in(gulp)));
 // Pip
 stand(pip,t);const b=two?2.55:kf(t,[[0,1],[.5,1],[.75,1.05],[3.6,1.05],[3.9,1.1],[5.3,1.1],[5.6,1.15],[6.3,1.15],[12.4,1.8,'lin'],[15.3,1.8],[15.6,2.25,'back'],[21,2.25],[22.15,2.5],[22.5,2.2],[33,2.2]]);const wob=1+.05*Math.exp(-Math.max(0,t-15.4)*3)*Math.sin((t-15.4)*22)*(t>15.4?1:0);fat(b*wob);
 const e0=b-1;let x,y,z=.75,ry=-.95,rz=0,ex=[blink(t),1.2,.5,-.4,0],mo=null;pip.head.rotation.set(0,0,0);
 const target=clamp(kf(t,[[0,1.5],[6.2,1.5],[12.4,1.12],[12.9,1.25]]));const Rad=kf(t,[[0,1.5],[9.6,1.5],[10.2,1.25],[12.4,1.2],[15.3,1.2]]);
 x=MC.x+Rad+.62+e0*.2;y=1.45+Math.sin(t*1.7)*.05;
 const reach=[[0,.6],[.45,1],[.7,.3],[2.3,0],[3.2,0],[3.55,1],[3.8,.2],[4.6,0],[5.25,1],[5.5,.3],[6.3,.8],[12.3,.8],[12.7,-.35],[14.8,-.35],[15.1,.1]];const rc=kf(t,reach);x-=rc*.3;
 pip.aL.rotation.set(-1.3,0,-.5);pip.aR.rotation.set(-1.3,0,.3);
 if(!two){
  if(t<12.45){const fast=t>6.1;const nx=B.find(b=>b.t>t-.08);const op=near>-.22&&near<0?ease.io(clamp((near+.22)/.12)):0;if(fast){const lat=nx?nx.lat:0;pip.head.rotation.x=-lat*.55;y+=lat*.3;rz=Math.sin(t*25)*.03;x-=Math.abs(near)<.1?.05:0;ex=[1.1,1,1,-.5,0]}
   else{const chew=t-last;ex=chew<1.6&&chew>.1?[.45,1.5+.4*Math.sin(t*22),.5+.5*Math.abs(Math.sin(t*11)),-.2,.1]:t>1.9&&t<2.7||t>4.0&&t<4.7?[1.1,1.7,.35,.5,.2]:[1.1,1.5,.6,-.7,0];if(t>1.9&&t<2.6||t>3.95&&t<4.6)pip.head.rotation.y=.6*Math.sin(clamp((t-(t<3?1.9:3.95))/.7)*PI)}
   if(op>0)mo=[2.6*op+.6,3.2*op+.4]}
  else if(t<14.9){ex=t<13.2?[1.1,.8,.5,-.8,0]:[blink(t),1.4,.4,-.7,-.2];pip.aL.rotation.set(-.4,0,-.7);pip.head.rotation.set(0,Math.sin((t-13)*2.4)*.2,.12);if(t>14.3)ex=[.7,1.8,.35,-.7,0]}
  else if(t<15.32){mo=[4.2,4.6];ex[0]=.6}
  else if(t<17.75){const q=ease.io(clamp((t-15.4)/.5));x=lerp(x,.55,q);ry=lerp(-.95,-.25,q);y=lerp(y,1.5,q);ex=t<15.8?[.12,2,.5,0,0]:t<16.5?[1.12,.7,.5,-.7,-.5]:[1.12,.7,1.3,Math.sin(t*4)*.6,0];pip.aL.rotation.set(-1.0,0,-.7);pip.aR.rotation.set(-1.0,0,.7)}
  else{x=.55;y=1.5+Math.sin(t*1.7)*.05;ry=-.25;ex=t<20.4?[1.1,.7,.5,-.7,-.2]:t<22.15?[lerp(1.1,.5,clamp((t-20.8)/1.2)),.6,.3,t<21?.8:0,.1]:t<23.4?[.15,1,1,0,0]:[1.1,1.7,.35,t<24.6?.7:-.6,.3];if(t>17.9&&t<18.2)y+=.25*Math.sin((t-17.9)/.3*PI);pip.aL.rotation.set(-.3,0,-1.1);pip.aR.rotation.set(-.3,0,1.1);if(t>18.4&&t<20.4){const s=Math.sin((t-18.4)*3)*.25;pip.aL.rotation.z=-1.6-s;pip.aR.rotation.z=1.6+s;pip.head.rotation.z=.12}if(t>20.9&&t<22.15)x+=Math.sin(t*48)*.02*(t-20.9);if(t>=22.15&&t<23.4){mo=[4.4+Math.sin(t*40)*.5,3.6+Math.sin(t*47)*.5];pip.head.rotation.x=-.2;ry=-.55;x+=Math.sin(t*50)*.02}}
  body.material=bodyM;pits.visible=false}
 else{const q=clamp((t-CUT)/.5);x=0;y=2.2+Math.sin(t*1.5)*.06;z=0;ry=Math.sin(t*1.1)*.12;rz=Math.sin(t*1.3)*.05;body.material=moonSuit;pits.visible=true;ex=t<29.8?[t<26.6?1.1:t>27.6&&t<29.2?.4:blink(t),1.9,.4,0,-.5]:t<31.05?[1.1,1,.4,0,-.9]:[1.12,.8,1.3,0,-1];pip.aL.rotation.set(0,0,-1.25+Math.sin(t*2)*.1);pip.aR.rotation.set(0,0,1.25-Math.sin(t*2)*.1);if(t>31.05){x+=Math.sin(t*44)*.018;y+=.3*ease.back(clamp((t-31.05)/.25));pip.lL.rotation.x=Math.sin(t*20)*.5;pip.lR.rotation.x=-Math.sin(t*20)*.5}else{pip.lL.rotation.x=Math.sin(t*2)*.2;pip.lR.rotation.x=-Math.sin(t*2)*.2}pip.head.rotation.x=t>29.8?.3:.1}
 pip.g.position.set(x,y,z);pip.g.rotation.set(0,ry,rz);const ss=two?.86*lerp(.6,1,ease.back(clamp((t-CUT)/.4))):S;pip.g.scale.setScalar(ss);pip.expr(...ex);if(mo)pip.mouth.scale.set(mo[0],mo[1],.3);pip.mouth.position.y=mo?-.16:-.19;
 glow.visible=two;glow.position.set(x,y-.1,-1.6);glow.scale.setScalar(1+.04*Math.sin(t*2));rope.visible=two;rope.position.set(x,y+2.5+.86*(.85+.42+e0*.3)-.05,0);
 crumb.visible=t>15.32&&t<22.2;crumb.position.set(-.35+Math.sin(t*1.3)*.05,1.75+Math.sin(t*2)*.06,1.0);crumb.rotation.set(t*.8,t*1.1,0);
 // fox
 hill.visible=two;fox.g.visible=t>17.7;plate.visible=t>17.7&&!two;one.visible=t>29.4;
 if(!two){const q=ease.back(clamp((t-17.75)/.45));const bl=t>22.2&&t<23.5?1:0;const fx=-1.0-bl*.18*clamp((t-22.2)/.15),fy=lerp(-3.4,-.42,q)+Math.sin(t*1.9)*.05;fox.g.position.set(fx,fy,.9);fox.g.scale.setScalar(1.05);fox.g.rotation.set(bl*-.18,.55,bl?.12+Math.sin(t*45)*.03:0);fox.head.rotation.set(t<20.4?-.3:-.18,t<20.4?Math.sin((t-18.2)*2.6)*.5:.1,t>24?.18:0);fox.tail.rotation.set(0,Math.sin(t*5)*.35,0);fox.legs.forEach((l,i)=>l.rotation.x=i<2?-1.0:Math.sin(t*3+i)*.2);fox.F.set({open:bl?.1:t<20.4?blink(t,.3)*1.1:t>24?.5:1.25,look:[t<20.4?Math.sin((t-18.2)*2.6)*.8:.6,.5],mw:1,mh:.4});plate.position.set(fx+.5,fy+.62,1.75);plate.rotation.set(.25,0,bl?.2:0)}
 else{const chew=0;const up=t<29.3?1:0;const h=t>27&&t<29?Math.abs(Math.sin((t-27)*PI*1.5))*.12:0;fox.g.position.set(-.25,-.78+h,1.0);fox.g.scale.setScalar(.8);fox.g.rotation.set(0,lerp(2.55,.55,ease.io(clamp((t-29.1)/.4))),0);fox.head.rotation.set(up?-.45:t<30.9?-.05:-.3,t>30.3&&t<31?.2:0,0);fox.tail.rotation.set(0,Math.sin(t*(t>29?11:5))*.5,0);fox.legs.forEach((l,i)=>l.rotation.x=t>29.4&&i===1?-1.35:0);fox.F.set({open:t>30.4?(t<31?.6:1.1):blink(t,.3),look:t<30.4?[.6,-.2]:t<31.6?[0,.95]:[0,.2],mw:1,mh:.4});const u=ease.back(clamp((t-29.4)/.35));one.position.set(.32,lerp(-.7,.06,u),1.55);one.rotation.set(-.15,.2,.12+Math.sin(t*5)*.05);one.scale.setScalar(1.15)}
 const c=t<CUT?kf(t,[[0,[.1,1.9,8.5]],[2.2,[.1,1.85,8.8]],[3.5,[.1,1.8,8.6]],[6,[.1,1.8,9.0]],[12.4,[.1,1.8,9.0]],[13,[.12,1.8,8.8]],[14.8,[.12,1.8,8.4]],[15.3,[.2,1.8,8.0]],[17.4,[.1,1.7,7.0]],[18.2,[-.1,1.5,8.4]],[22.1,[-.1,1.5,7.9]],[22.4,[-.1,1.5,8.6]],[24,[-.2,1.45,8.0]],[26,[-.25,1.4,7.3]]]):kf(t,[[CUT,[0,2.1,9.6]],[29,[0,2.15,9.9]],[30.4,[0,2.1,9.6]],[33.6,[0,2.1,9.2]]]);
 const l=t<CUT?kf(t,[[0,[.1,1.55,0]],[13,[.12,1.55,0]],[15.3,[.2,1.6,0]],[17.4,[.1,1.5,0]],[18.2,[-.15,1.2,0]],[26,[-.25,1.1,0]]]):kf(t,[[CUT,[0,2.2,0]],[33.6,[0,2.2,0]]]);
 const amp=(t-last<.12?(t<6?.05:.022):0)+(t>15.32&&t<15.6?.08:0)+(t>22.18&&t<23.4?.05*(1-clamp((t-22.6)/.8)*.7):0);const[sx,sy]=shake(t,amp,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
