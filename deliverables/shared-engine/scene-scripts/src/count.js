import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';import {moon,Y} from './moon.js';import {moonfox} from './moonfox.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.4,env:.35,exposure:1.05,captions:[
 {t0:0,t1:2.1,s:'Pip is *going home*',size:108},
 {t0:3.4,t1:5.6,s:'…still *one*',size:120},
 {t0:6.1,t1:7.9,s:'*Half?!*',size:130},
 {t0:10.6,t1:12.6,s:'Who *built* this?',size:112},
 {t0:14.3,t1:15.3,s:'*Wrong way!*',size:120},
 {t0:15.6,t1:17.0,s:'*Lunch?!*',size:130},
 {t0:18.2,t1:20.0,s:'Fine. Pip will *wait*',size:104},
 {t0:21.5,t1:23.4,s:'*WAIT!*',size:170},
 {t0:24.2,t1:26.2,s:'It left *without Pip*',size:104},
 {t0:29.0,t1:31.0,s:'“Nice *trip.*”',size:124},
 {t0:31.4,t1:33.4,s:'*Not again!*',size:130}]});
const {scene,cam,sun}=K;scene.background=starSky('#101036','#2a2168','#6a4f9c',57);sun([-6,14,9],3,'#fff0d8',10);scene.add(new THREE.HemisphereLight('#c5c8ff','#5b3f86',.9));moon(scene);
const S=.8,H=FOOT*S;const pip=makePip();scene.add(pip.g);const fox=moonfox();scene.add(fox.g);
// rocket
const RX=1.55,RZ=-.9;const rk=new THREE.Group();scene.add(rk);const red=mat('#ef4056',{roughness:.35}),wh=mat('#fbf7ff',{roughness:.3}),or=mat('#ffb23e',{roughness:.4});
mesh(new THREE.LatheGeometry([[.42,.45],[.66,.75],[.82,1.4],[.84,2.1],[.72,2.8],[.5,3.3]].map(p=>new THREE.Vector2(...p)),60),mat('#fbf7ff',{roughness:.3,side:2}),null,rk);mesh(new THREE.LatheGeometry([[.505,3.28],[.36,3.6],[.17,3.9],[.001,4.08]].map(p=>new THREE.Vector2(...p)),60),red,null,rk);sph(.09,or,[0,4.12,0],rk);cyl(.36,.5,.32,mat('#5b6080',{roughness:.4,metalness:.4}),[0,.36,0],rk);
for(let i=0;i<4;i++){const p=new THREE.Group();p.rotation.y=PI/4+i*PI/2;rk.add(p);const f=box(.62,1.1,.13,.06,red,[.92,.72,0],p);f.rotation.z=.32}
const band=mesh(new THREE.TorusGeometry(.8,.06,12,60),or,[0,1.25,0],rk);band.rotation.x=PI/2;
const WY=2.12;const win=mesh(new THREE.CircleGeometry(.47,48),mat('#141a3e',{roughness:.2}),[0,WY,.855],rk);mesh(new THREE.TorusGeometry(.49,.075,14,48),or,[0,WY,.84],rk);
const flame=new THREE.Group();rk.add(flame);const f1=mesh(new THREE.ConeGeometry(.38,1.7,32),new THREE.MeshBasicMaterial({color:'#ff9a2e',toneMapped:false}),[0,-.6,0],flame),f2=mesh(new THREE.ConeGeometry(.2,1.0,32),new THREE.MeshBasicMaterial({color:'#fff3a8',toneMapped:false}),[0,-.25,.12],flame);for(const f of[f1,f2]){f.rotation.x=PI;f.castShadow=false}
// the countdown sign
const SX=-1.2,SZ=-.35;const sg=new THREE.Group();scene.add(sg);sg.position.set(SX,Y(SX,SZ),SZ);cyl(.09,.11,1.6,mat('#7a7fa8',{roughness:.4,metalness:.3}),[0,.7,0],sg);const bd=new THREE.Group();bd.position.y=2.2;sg.add(bd);box(1.75,1.75,.28,.14,or,null,bd);box(1.5,1.5,.1,.06,mat('#1a1d3f',{roughness:.4}),[0,0,.12],bd);
const T=(s,c='#ffe14d')=>tex(400,400,(x,w,h)=>{x.fillStyle='#1a1d3f';x.fillRect(0,0,w,h);x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';if(s==='half'||s==='q'){x.font='190px Lilita';x.fillText('1',105,115);x.fillText(s==='q'?'4':'2',295,295);x.strokeStyle=c;x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(110,330);x.lineTo(290,75);x.stroke()}else{x.font=(s.length>1?118:350)+'px Lilita';x.fillText(s,w/2,h/2+(s.length>1?4:14))}});
const maps={};const pl=mesh(new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshBasicMaterial({toneMapped:false}),[0,0,.176],bd);pl.castShadow=pl.receiveShadow=false;
const SEQ=[[-1,'3'],[1.0,'2'],[2.1,'1'],[6.0,'half'],[7.0,'q'],[8.0,'1','#ff6b7a'],[13.0,'2'],[14.2,'7'],[15.4,'LUNCH','#8dffab'],[17.2,'1','#ff6b7a'],[20.2,'0','#8dffab'],[31.2,'3'],[32.4,'2']];SEQ.forEach(q=>q[3]=T(q[1],q[2]));
const LA=21.4,BK=26.4,TD=28.5;
const smoke=bursts(scene,[...[0,.12,.25,.4,.55,.75].map(d=>({t:LA+d,p:[RX,Y(RX,RZ)+.15,RZ+.2],n:36,v:3.0,up:.6,size:.2,life:1.3})),...[-.35,-.15,.05].map(d=>({t:TD+d,p:[RX,Y(RX,RZ)+.12,RZ+.2],n:30,v:2.6,up:.5,size:.15,life:1.0})),{t:10.15,p:[.55,.05,.4],n:16,v:1.2,up:.5,size:.08,life:.6},{t:17.75,p:[.05,.05,.35],n:16,v:1.2,up:.5,size:.08,life:.6}],'#efe6ff');
const hits=bursts(scene,[13.0,14.2,15.4,17.2].map((t,i)=>({t,p:[-.45,1.75+(i===3?.3:0),.2],n:14,v:1.4,up:.9,size:.045,life:.5})),'#ffd23f',{emissive:'#ffb000',emissiveIntensity:.6});
window.AUDIO={music:[['chase',112,0,3.2,.7],['sneaky',84,3.3,10.4,.65],['sneaky',100,10.5,17.1,.7],['dreamy',84,18.0,20.1,.6],['chase',138,21.4,23.6,.8],['dreamy',76,24.0,26.3,.7],['happy',116,29.0,31.1,.75],['chase',138,31.2,33.4,.8]],ev:[[.03,'bellhi',.7],[1.0,'bellhi',.7],[2.1,'bellhi',.8],[2.2,'drum',.6],[3.2,'squeaklo',.4],[4.4,'click',.35],[5.2,'click',.35],[6.0,'bell',.6],[6.1,'chirpdown',.4],[7.0,'bell',.5],[8.0,'poplow',.6],[8.1,'chirpdown',.4],[9.2,'boing',.6],[10.15,'thud',.6],[10.7,'click',.2],[11.1,'click',.2],[11.5,'click',.2],[13.0,'click',.8],[13.02,'bellhi',.5],[13.4,'chirp',.4],[14.2,'click',.8],[14.22,'bellhi',.5],[14.5,'squeaklo',.5],[15.4,'click',.8],[15.42,'bells',.5],[16.6,'boing',.6],[17.2,'thud',.9],[17.25,'squeak',.5],[17.75,'thud',.5],[18.3,'chirpdown',.4],[20.2,'bells',.8],[20.5,'chirp',.6],[20.95,'poplow',.6],[LA-.3,'hum',.7],[LA,'whooshlong',1],[LA+.05,'fall',.5],[LA+.1,'thud',.9],[LA+.4,'whooshlong',.8],[21.7,'squeak',.5],[22.8,'boing',.5],[23.5,'thud',.5],[24.3,'chirpdown',.4],[BK,'whooshlong',.8],[27.4,'chirp',.5],[TD-.4,'whooshlong',.7],[TD,'thud',1],[29.1,'chirp',.5],[31.2,'bellhi',.8],[31.35,'squeak',.6],[32.4,'bellhi',.8],[32.5,'boing',.5]]};
const solo=(g,h,on)=>{let n=h;while(n!==g){for(const c of n.parent.children)c.visible=on?c===n:true;n=n.parent}};
const headAt=(g,h,p)=>{g.position.set(0,0,0);g.updateMatrixWorld(true);const q=h.getWorldPosition(V());g.position.set(p[0]-q.x,p[1]-q.y,p[2]-q.z)};
K.expose(t=>{smoke(t);hits(t);
 // sign
 let i=0;while(i<SEQ.length-1&&t>=SEQ[i+1][0])i++;pl.material.map=SEQ[i][3];pl.material.needsUpdate=true;const u=t-SEQ[i][0];const pop=i?Math.exp(-u*9):0;bd.scale.set(1+.14*pop,1-.10*pop*Math.cos(u*22),1);const hitT=[13.0,14.2,15.4,17.2].reduce((s,q,k)=>t>q?s+Math.exp(-(t-q)*4)*Math.sin((t-q)*26)*(k===3?.2:.1):s,0);bd.rotation.z=hitT+(t>18.4&&t<LA?.07*ease.io(clamp((t-18.4)/.4)):0);
 // rocket
 const gy=Y(RX,RZ);let x=RX,y=gy,z=RZ,rz=0,fire=0;const idle=t<9?1:0;
 if(t<LA){const a=t<2.1?.012:t<3.1?.045*(3.1-t):0;x+=Math.sin(t*61)*a;fire=t>1.0&&t<3.1?.35*(1-clamp((t-2.4)/.7)):0;if(t>20.9){x+=Math.sin(t*67)*.025;fire=.3}}
 else if(t<BK){const v=t-LA;y=gy+1.0*v+3.3*v*v;x+=Math.sin(t*50)*.02;fire=1}
 else if(t<TD){const k=clamp((t-BK)/(TD-BK));if(k<.5){const q=k/.5;x=lerp(-7,6,q);y=6.2+Math.sin(q*PI)*.8;z=-6;rz=-PI/2+.0;fire=1}else{const q=(k-.5)/.5;y=gy+7.5*(1-q)**2;fire=1-q*.5}}
 else{const v=t-TD;y=gy;fire=v<.12?.4:0;if(t>31.2){x+=Math.sin(t*61)*.012;fire=t>32.4?.3:0}}
 rk.position.set(x,y,z);rk.rotation.z=rz;const sq=t>TD?Math.exp(-(t-TD)*7)*Math.cos((t-TD)*20)*.09:0;rk.scale.set(1+sq,1-sq,1+sq);flame.visible=fire>.03;flame.scale.set(.7+.5*fire,fire*(1+.15*Math.sin(t*70)),.7+.5*fire);flame.position.y=.22;rk.visible=t<LA+2.2||t>=BK;
 const W=V(0,WY,.86);rk.updateMatrixWorld(true);rk.localToWorld(W);
 // fox: borrows the window
 const fw=t>20.9;fox.g.visible=fw&&rk.visible;solo(fox.g,fox.head,true);fox.g.scale.setScalar(.62);fox.g.rotation.set(0,-.1,rz);fox.head.rotation.set(0,0,Math.sin(t*6)*.1);const fk=ease.back(clamp((t-20.9)/.3));headAt(fox.g,fox.head,[W.x,W.y-.08-(1-fk)*.12,W.z+lerp(-.35,.02,fk)]);fox.F.set({open:blink(t+1),look:t<LA+1?[-.6,-.3]:t>TD?[-.7,-.4]:[0,0],mw:1.7,mh:t>20.9&&t<24?1.0:t>29&&t<31?.4+.7*Math.abs(Math.sin(t*11)):.5});
 // Pip
 const inR=t<9.2;solo(pip.g,pip.head,inR);stand(pip,t);pip.head.rotation.set(0,0,0);let e=[blink(t),1.4,.5,0,0];
 if(inR){pip.g.scale.setScalar(.62);pip.g.rotation.set(0,0,0);pip.head.rotation.y=t<3?-.25:-.45;const jit=t>1&&t<3.1?Math.sin(t*61)*.02:0;headAt(pip.g,pip.head,[W.x+jit,W.y,W.z+.0]);e=t<2.1?[1.1,1.9,.9,-.4,.2]:t<3.4?[1.12,2.4,1.3,-.2,0]:t<6?[t<4.6?1:.55,1,.3,-1,.2]:t<8?[1.12,.9,1.2,-1,.2]:[.45,1.3,.25,-1,.2]}
 else{pip.g.scale.setScalar(S);let px=.02,pz=.4,py=0,ry=-.75,rzp=0,rx=0;
  if(t<10.15){const q=clamp((t-9.2)/.95);px=lerp(W.x,.62,q);pz=lerp(W.z,.45,q);py=lerp(WY-.6,0,q)+2.0*q*(1-q);ry=-.4;rx=-q*2*PI*0;pip.aL.rotation.set(0,0,-2.4);pip.aR.rotation.set(0,0,2.4);e=[1.12,1.2,1,-.4,-.4];const sc=lerp(.62,S,q);pip.g.scale.setScalar(sc)}
  else if(t<11.6){const q=clamp((t-10.3)/1.2);px=lerp(.62,.02,q);py=walkPose(pip,q*4,q>0&&q<1?1:0);ry=-1.0;e=[.7,1,.3,-.4,.3]}
  else if(t<16.3){const pk=[13.0,14.2,15.4].reduce((s,q)=>Math.max(s,t<q?clamp((t-q+.22)/.22):1-clamp((t-q)/.3)),0);pip.aL.rotation.set(-1.0*pk,0,lerp(-.4,-2.2,pk));px-=.12*pk;e=t<13?[.75,1,.3,-.7,.8]:t<14.2?[1.12,1,1.1,-.7,.8]:t<15.4?[1.12,1.6,1.3,-.5,.8]:[1.12,1.8,1.3,-.4,.8];pip.head.rotation.x=-.12}
  else if(t<17.75){const q=clamp((t-16.6)/1.15);py=t<16.6?0:3.6*q*(1-q);px=.02+(t<16.6?.12*Math.sin((t-16.3)/.3*PI/2):.12-.3*Math.sin(q*PI));ry=-1.1;if(q>0){pip.lL.rotation.set(-1.7*Math.sin(q*PI),0,0);pip.aL.rotation.z=-1.6;pip.aR.rotation.z=1.6;rx=-.3*Math.sin(q*PI)}e=[.7,2,.9,-.4,.3]}
  else if(t<20.4){const q=ease.io(clamp((t-18.0)/.5));px=lerp(.02,-.48,q);pz=lerp(.4,.12,q);ry=lerp(-.8,.25,q);rzp=.24*q;pip.aL.rotation.set(0,0,lerp(-.35,-1.9,q));e=t<18?[.8,1.3,.3,0,-.4]:[.45,1.3,.25,0,-.6]}
  else if(t<21.5){const q=clamp((t-20.4)/.3);px=-.25;pz=.3;ry=t<20.95?-.5:.75;py=t<21?Math.abs(Math.sin((t-20.4)*6))*.22:0;e=t<20.95?[1.1,2.3,1.3,-.6,.8]:[1.12,.8,1.3,.6,.4];if(t<20.95){pip.aL.rotation.z=-2.5;pip.aR.rotation.z=2.5}}
  else if(t<23.6){const q=clamp((t-21.5)/1.1);px=lerp(-.25,.85,q);pz=.3;ry=1.0;if(t<22.7)py=walkPose(pip,q*6,1);else{const k=clamp((t-22.75)/.75);py=3.0*k*(1-k);pip.aL.rotation.z=-2.8;pip.aR.rotation.z=2.8}pip.aL.rotation.z=-2.6;pip.aR.rotation.z=2.6;pip.head.rotation.x=-.35;e=[1.12,2.2,1.35,.2,1]}
  else if(t<BK){px=.85;pz=.3;ry=lerp(1.0,.1,ease.io(clamp((t-24)/.4)));e=[t<25.2?1:.6,1,.35,0,t<24.6?.8:-.4];pip.head.rotation.x=t<24.6?-.3:.12}
  else if(t<TD+.05){const q=ease.io(clamp((t-27.5)/.5));px=lerp(.85,.0,q);pz=lerp(.3,.45,q);ry=lerp(-.3,.7,q);e=[1.12,1.2,1.2,0,1];pip.head.rotation.x=-.35}
  else if(t<31.25){px=0;pz=.45;ry=.75;const h=t-TD;py=h<.45?Math.max(0,Math.sin(h/.45*PI))*.35:0;e=t<30?[1.12,1,1.2,.5,.5]:[.45,1.3,.25,.5,.5]}
  else{const q=clamp((t-31.45)/1.3);px=lerp(0,.95,q);pz=.45;ry=t<31.45?-.5:1.0;if(t>31.45){py=walkPose(pip,q*7,1);pip.aL.rotation.z=-2.6;pip.aR.rotation.z=2.6;if(q>=1)py=Math.abs(Math.sin((t-32.75)*8))*.35}pip.head.rotation.x=t<31.45?0:-.25;e=[1.12,2.2,1.35,t<31.45?-.5:.4,.6]}
  pip.g.position.set(px,Y(px,pz)+pip.g.scale.x*FOOT+py,pz);pip.g.rotation.set(rx,ry,rzp)}
 pip.expr(...e);
 const c=kf(t,[[0,[.3,2.3,9.7]],[2.1,[.3,2.3,9.5]],[3.4,[.3,2.3,8.9]],[5.8,[.3,2.3,8.7]],[6.0,[.3,2.4,9.2]],[9,[.25,2.4,9.4]],[10.6,[.1,2.3,9.6]],[12.6,[-.3,2.2,7.6]],[17.6,[-.3,2.2,7.8]],[20.2,[-.2,2.2,8.0]],[21.2,[.3,2.4,10.4]],[22.4,[.35,2.8,11.6]],[24.2,[.6,2.2,8.6]],[26.2,[.5,2.2,8.6]],[27.0,[.3,2.8,11.4]],[29.2,[.3,2.4,10.0]],[33.4,[.3,2.4,9.8]]]);const l=kf(t,[[0,[.25,2.0,0]],[2.1,[.25,2.0,0]],[3.4,[.25,2.0,0]],[5.8,[.25,2.0,0]],[6.0,[.25,2.0,0]],[9,[.2,2.0,0]],[10.6,[.1,1.9,0]],[12.6,[-.45,1.75,0]],[17.6,[-.45,1.75,0]],[20.2,[-.35,1.7,0]],[21.2,[.25,2.1,0]],[22.4,[.3,2.9,0]],[24.2,[.6,1.7,0]],[26.2,[.5,1.7,0]],[27.0,[.3,2.8,0]],[29.2,[.25,2.0,0]],[33.4,[.25,2.0,0]]]);
 const sh=(t>LA&&t<LA+1.2?.07*(1-(t-LA)/1.2):0)+(t>TD&&t<TD+.25?.09:0)+(t>17.2&&t<17.35?.05:0);const[sx,sy]=shake(t,sh,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
