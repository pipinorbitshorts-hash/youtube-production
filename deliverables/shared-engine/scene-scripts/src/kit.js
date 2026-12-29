import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,face,rng,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';import {moon,Y} from './moon.js';import {moonfox} from './moonfox.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.8,env:.35,exposure:1.05,captions:[
 {t0:0,t1:2.2,s:'Pip bought a *planet*',size:108},
 {t0:2.6,t1:4.8,s:'Some *assembly*\nrequired',size:108},
 {t0:7.6,t1:9.0,s:'*Bowls.*',size:130},
 {t0:10.4,t1:11.9,s:'*Hat.*',size:140},
 {t0:15.9,t1:18.0,s:'*Perfect!*',size:140},
 {t0:18.8,t1:20.9,s:'…one piece *left over*',size:104},
 {t0:21.4,t1:22.9,s:'Probably *fine*',size:120},
 {t0:24.2,t1:25.9,s:'*Pssssss*',size:140},
 {t0:29.4,t1:31.2,s:'It says… *plug*',size:116},
 {t0:31.6,t1:33.8,s:'*Oh.*',size:170}]});
const {scene,cam,sun}=K;scene.background=starSky('#0d1433','#23306b','#5a5fb0',83);sun([-6,14,9],3,'#fff0d8',10);scene.add(new THREE.HemisphereLight('#b5c8ff','#5b3f86',.9));moon(scene);
const S=.8,H=FOOT*S;const pip=makePip();scene.add(pip.g);const fox=moonfox();scene.add(fox.g);
// the kit box
const card=mat('#d7a467',{roughness:.9}),card2=mat('#b98549',{roughness:.9});const bx=new THREE.Group();scene.add(bx);const BW=1.9,BH=.8,BD=1.2;box(BW,.06,BD,.01,card2,[0,.03,0],bx);for(const k of[-1,1]){box(.06,BH,BD,.01,card,[k*(BW/2-.03),BH/2,0],bx);box(BW,BH,.06,.01,card,[0,BH/2,k*(BD/2-.03)],bx)}
const lab=mesh(new THREE.PlaneGeometry(1.5,.62),mat('#fff',{roughness:.7,map:tex(750,310,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#2f6fe0';c.beginPath();c.arc(150,155,95,0,7);c.fill();c.fillStyle='#57d28a';for(const[x,y,r]of[[120,125,40],[185,175,45],[130,205,25]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.strokeStyle='#ffb52e';c.lineWidth=16;c.beginPath();c.ellipse(150,155,135,34,-.3,0,7);c.stroke();c.fillStyle='#20264f';c.font='100px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('PLANET',500,115);c.font='66px Lilita';c.fillStyle='#ef4056';c.fillText('KIT  1 pc.*',500,220)})}),[0,.42,BD/2+.006],bx);
const flaps=[0,PI].map(r=>{const p=new THREE.Group();p.position.set(0,BH,Math.cos(r)*BD/2);p.rotation.y=r;bx.add(p);const q=new THREE.Group();p.add(q);box(BW,.04,BD/2,.01,card,[0,0,-BD/4],q);return q});
// planet parts
const R0=1.05;const sea=mat('#2f86ee',{roughness:.35,side:2}),land=mat('#57d28a',{roughness:.6}),ringM=mat('#ffbf4a',{roughness:.4,side:2});
const top=new THREE.Group(),bot=new THREE.Group(),ring=new THREE.Group();
const half=(g,s)=>{const m=mesh(new THREE.SphereGeometry(R0,64,32,0,PI*2,0,PI/2),sea,null,g);if(s<0)m.rotation.x=PI;const c=mesh(new THREE.CircleGeometry(R0*.985,64),mat('#7fd0ff',{roughness:.5,side:2}),[0,0,0],g);c.rotation.x=PI/2;const e=mesh(new THREE.TorusGeometry(R0*.99,.03,10,70),mat('#1f66c4'),null,g);e.rotation.x=PI/2};half(top,1);half(bot,-1);{const m=mesh(new THREE.TorusGeometry(1.52,.13,14,90),ringM,null,ring);m.rotation.x=PI/2;m.scale.z=.35}
const pf=face(top,{y:.36,z:.93,s:1.5});
const patch=(d,s)=>{const g=new THREE.Group();const n=V(...d).normalize();const m=sph(s,land,null,g);m.scale.set(1.2,.95,.22);const m2=sph(s*.6,land,[s*.8,s*.35,-.02],g);m2.scale.z=.25;return{g,n}};
const lands=[patch([-.75,-.25,.75],.34),patch([.7,-.35,.7],.38),patch([-.1,-.75,.7],.26),patch([.85,.6,.45],.26),patch([-.75,.75,.35],.26)];
const plug=new THREE.Group();scene.add(plug);cyl(.17,.12,.26,mat('#ef4056',{roughness:.35}),null,plug);cyl(.22,.22,.07,mat('#ff7a88',{roughness:.35}),[0,.15,0],plug);{const r=mesh(new THREE.TorusGeometry(.09,.025,10,24),mat('#ffd23f'),[0,.25,0],plug)}
const tag=new THREE.Group();plug.add(tag);tag.position.set(.12,.12,.12);const tg=mesh(new THREE.PlaneGeometry(.62,.32),mat('#fff',{side:2,roughness:.7,map:tex(310,160,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle='#ef4056';c.lineWidth=12;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#20264f';c.font='96px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('PLUG',w/2,h/2+5)})}),[.36,-.1,0],tag);tg.rotation.z=-.15;
const pl=new THREE.Group();scene.add(pl);[top,bot,ring,...lands.map(l=>l.g)].forEach(g=>pl.add(g));
const BXP=[.0,.55],PC=[.62,1.35,.1];
const LANDT=[13.5,13.85,14.2,14.55,14.9];
const thud=bursts(scene,[{t:.3,p:[0,.08,1.0],n:34,v:2.3,up:.7,size:.1,life:.7},{t:6.3,p:[.62,.1,.5],n:16,v:1.4,up:.4,size:.08,life:.5},{t:22.6,p:[-2.0,.1,.9],n:8,v:.8,up:.4,size:.06,life:.5},{t:28.7,p:[1.2,.1,.8],n:12,v:1.0,up:.4,size:.06,life:.5}],'#e2d8ff');
const conf=bursts(scene,[{t:3.3,p:[0,1.1,.5],n:36,v:2.0,up:2.0,size:.05,life:.8,g:1},{t:15.9,p:[.6,2.6,.5],n:50,v:2.4,up:1.6,size:.06,life:1.2,g:.8}],'#ffd23f',{emissive:'#ffb000',emissiveIntensity:.5});
// where the planet goes once the air gets out
const fly=t=>{const u=t-25.8;const q=clamp(u/2.7);const a=u*5.2;return[.62+Math.sin(a)*1.25*Math.min(1,u*2)*(1-q*.2),1.6+2.3*Math.sin(q*PI*.93)+Math.sin(a*1.7)*.55*(1-q),.1+Math.cos(a*.8)*.6*(1-q)]};
const gas=bursts(scene,[...Array(8)].map((_,i)=>({t:24.1+i*.21,p:[1.62,1.35,.3],n:7,v:1.2,up:.3,size:.08,life:.55})).concat([...Array(22)].map((_,i)=>{const t=25.85+i*.12;return{t,p:fly(t),n:7,v:.8,up:.2,size:.09,life:.6}})),'#dff3ff');
window.AUDIO={music:[['happy',118,.5,4.9,.75],['chase',116,5.6,10.2,.65],['chase',132,12.4,15.6,.75],['happy',124,15.9,18.3,.9],['sneaky',84,18.8,23.0,.65],['chase',146,25.8,28.4,.9],['sneaky',80,29.2,33.6,.6]],ev:[[0,'fall',.4],[.3,'thud',1],[.6,'squeak',.4],[1.3,'chirp',.5],[2.6,'creak',.4],[3.3,'pop',.9],[3.35,'bells',.5],...[3.5,3.7,3.9,4.1].map(t=>[t,'whoosh',.35]),[6.3,'thud',.7],[7.3,'boing',.6],[7.6,'chirpdown',.4],[9.2,'whoosh',.5],[10.3,'poplow',.6],[10.5,'squeaklo',.4],[12.1,'whoosh',.5],[12.7,'thud',.7],...LANDT.map((t,i)=>[t,'pop',.7]),[15.4,'whoosh',.6],[15.75,'click',.8],[15.9,'bells',.9],[16.2,'chirp',.5],[17.0,'giggle',.35],[18.8,'poplow',.5],[19.6,'squeaklo',.4],[21.4,'chirpdown',.3],[22.0,'whoosh',.5],[22.6,'click',.4],[22.8,'click',.3],[24.0,'poplow',.4],[24.05,'whooshlong',.6],[24.9,'whooshlong',.7],[24.4,'squeaklo',.5],[25.8,'whooshlong',1],[25.85,'squeak',.7],[26.4,'whoosh',.7],[26.9,'squeak',.5],[27.2,'whoosh',.7],[27.8,'squeaklo',.5],[28.7,'poplow',.8],[28.75,'soft',.6],[29.6,'click',.4],[31.6,'chirpdown',.5],[32.5,'poplow',.5]]};
const out=(g,t,a,b,p1,o={})=>{};
K.expose(t=>{thud(t);conf(t);gas(t);
 // box falls in, opens, then slides out of the way
 const dq=clamp(t/.3),u=t-.3,sq=u>0?Math.exp(-u*8)*Math.cos(u*22)*.13:0;const away=ease.io(clamp((t-4.6)/.6));bx.position.set(lerp(0,-1.55,away),Y(0,.4)+lerp(3.2,0,dq*dq)+(t>4.6&&t<5.2?.12*Math.abs(Math.sin((t-4.6)*16)):0),lerp(.45,-1.35,away));bx.rotation.y=lerp(0,.35,away);bx.scale.set(1+sq,1-sq,1+sq);const op=ease.back(clamp((t-3.25)/.35));flaps.forEach(f=>f.rotation.x=2.1*op);if(t>2.6&&t<3.25)bx.rotation.z=Math.sin(t*45)*.025;else bx.rotation.z=0;
 // parts: burst out, hover to the ground, then each is fitted
 pl.visible=t>3.25;const G=Y(PC[0],PC[2]);let P=[...PC],ps=1,prz=0,pry=0,flat=1;
 const arc=(a,b,q,h)=>[0,1,2].map(i=>lerp(a[i],b[i],q)+(i===1?4*h*q*(1-q):0));const e1=clamp((t-3.3)/.8);
 const loc=(g,p,r=[0,0,0],s=1)=>{g.position.set(p[0]-PC[0],p[1]-PC[1],p[2]-PC[2]);g.rotation.set(...r);g.scale.setScalar(s)};
 const src=[0,.6,.45];const C=PC;
 // bottom half: lies on the ground, then stands as the base
 {const g0=[1.35,R0*.62,-.3];let p=arc(src,g0,e1,1.6),r=[0,0,-.5*e1];if(t>5.9){const q=ease.io(clamp((t-5.9)/.4));p=arc(g0,C,q,.3);r=[0,0,-.5*(1-q)]}loc(bot,p,r,lerp(.2,1,e1))}
 // top half: rests, becomes a mushroom cap, then a hat, then fits
 {const g0=[-.95,.05,-1.0];let p=arc(src,g0,e1,2.0),r=[0,0,0];const mush=[C[0],C[1]+.0,C[2]];
  if(t>6.9){const q=ease.io(clamp((t-6.9)/.45));p=arc(g0,[C[0],C[1]+.42,C[2]],q,1.0);r=[0,0,PI*q+(q>=1?.06*Math.sin(t*5):0)]}
  if(t>9.0){const q=ease.io(clamp((t-9.0)/.5));p=arc([C[0],C[1]+.42,C[2]],[-1.0,1.52,.55],q,.9);r=[-.05,0,PI*(1-q)-.1*q+(t>10.6&&t<11.9?.06*Math.sin(t*8):0)]}
  if(t>11.9){const q=ease.io(clamp((t-11.9)/.7));p=arc([-1.0,1.52,.55],C,q,1.0);r=[0,0,Math.sin(q*PI)*-.5]}
  const hs=t>9.0&&t<12.6?lerp(1,.68,ease.io(clamp((t-9)/.5))*(1-ease.io(clamp((t-12.0)/.5)))):1;loc(top,p,r,lerp(.2,1,e1)*hs)}
 // ring waits on the ground, then drops over the planet
 {const g0=[.2,.12,1.55];let p=arc(src,g0,clamp((t-3.5)/.8),1.8),r=[0,0,0],s=.72;if(t>15.1){const q=clamp((t-15.1)/.65);p=arc(g0,C,ease.io(q),2.3);r=[.32*q,0,-.16*q];s=lerp(.72,1,q)}loc(ring,p,r,lerp(.2,1,clamp((t-3.5)/.8))*s)}
 lands.forEach((l,i)=>{const g0=[-1.25+i*.62,.06,1.15+(i%2)*.3],a=LANDT[i];const n=l.n;const end=[C[0]+n.x*R0*.97,C[1]+n.y*R0*.97,C[2]+n.z*R0*.97];const q0=clamp((t-3.6-i*.1)/.8);let p=arc(src,g0,q0,1.5+i*.15);l.g.scale.setScalar(lerp(.2,1,q0));if(t<a-.3){p[1]+=0;l.g.position.set(p[0]-C[0],p[1]-C[1],p[2]-C[2]);l.g.rotation.set(-PI/2,0,i)}else{const q=clamp((t-a+.3)/.3);p=arc(g0,end,q,.9);l.g.position.set(p[0]-C[0],p[1]-C[1],p[2]-C[2]);const v=V(0,0,1).applyAxisAngle(V(1,0,0),-PI/2*(1-q)).lerp(n,q).normalize();l.g.quaternion.setFromUnitVectors(V(0,0,1),v);const w=t-a;l.g.scale.setScalar(w>0?1+.25*Math.exp(-w*9)*Math.cos(w*25):1)}});
 // alive
 const al=t>15.85;pf.g.visible=al;pf.set(t<18.4?{open:blink(t,.3)*1.1,look:[Math.sin(t*2)*.4,0],mw:2.2,mh:t<17?1.1:.5}:t<24?{open:blink(t,.3),look:[-.7,0],mw:1.4,mh:.4}:t<25.8?{open:1.25,look:[Math.sin(t*20)*.3,-.2],mw:.8,mh:1.3}:t<28.6?{open:1.35,look:[Math.sin(t*14),.3],mw:1.6,mh:1.5}:{open:.3,look:[-.4,-.4],mw:1.6,mh:.2});
 P=[...PC];P[1]=C[1]+(al&&t<18?Math.abs(Math.sin((t-15.9)*5.5))*.22*(1-clamp((t-17.2)/.8)):0);
 if(t>24&&t<25.8){const q=(t-24)/1.8;P[0]+=Math.sin(t*55)*.03*(1+q);ps=1-.12*q;prz=Math.sin(t*31)*.03*(1+q)}
 if(t>=25.8&&t<28.5){P=fly(t);const q=(t-25.8)/2.7;ps=lerp(.88,.2,q);prz=(t-25.8)*8.5;pry=Math.sin(t*9)*.6}
 const FX=1.25,FZ=.75;if(t>=28.5){const q=clamp((t-28.5)/.22),a=fly(28.499);P=[lerp(a[0],FX-.24,q),lerp(a[1],Y(FX,FZ)+1.42,q),lerp(a[2],FZ+.35,q)];ps=lerp(.2,.24,q);prz=lerp(2.7*8.5,Math.round(2.7*8.5/(2*PI))*2*PI+.15,q);flat=lerp(1,.32,q)*(1+.12*Math.exp(-(t-28.7)*5)*Math.sin((t-28.7)*25)*(q>=1?1:0))}
 pl.position.set(...P);pl.rotation.set(0,pry,prz);pl.scale.set(ps,ps*flat,ps);
 // Pip
 stand(pip,t);let px=-1.1,pz=.55,py=0,ry=.45,rx=0,rz=0,e=[blink(t),1.4,.5,.4,.1];const arm=(r,l)=>{r&&pip.aR.rotation.set(...r);l&&pip.aL.rotation.set(...l)};pip.head.rotation.set(0,0,0);
 if(t<4.5){px=-1.3;pz=-.15;ry=.55;const h=t-.3;py=h>0&&h<.45?.35*Math.sin(h/.45*PI):0;e=t<2.4?[1.1,2.2,1.2,.6,-.2]:t<3.3?[blink(t),1.5,.4,.6,-.4]:[1.12,2,1.3,.6,.2];if(t>.9&&t<2.2){py=Math.abs(Math.sin((t-.9)*7))*.2;arm([0,0,2.5],[0,0,-2.5])}if(t>3.3)arm([0,0,1.8],[0,0,-1.8])}
 else if(t<5.9){const q=ease.io(clamp((t-4.5)/.6));px=lerp(-1.3,-1.0,q);pz=lerp(-.15,.55,q);e=[1,1.2,.35,.4,-.5];if(t>5.0)pip.head.rotation.y=Math.sin((t-5)*8)*.35}
 else if(t<9.0){const w=t<7.4?Math.abs(Math.sin((t-5.9)*7)):0;arm([-1.5-.4*w,0,.5],[-1.3-.4*w,0,.1]);e=t<7.5?[.85,1,.3,.6,.2]:[blink(t),1.2,.3,.6,.5];if(t>7.5){arm([-.3,0,.3],[0,0,-1.9]);pip.head.rotation.z=.22}}
 else if(t<11.9){ry=lerp(.45,.05,ease.io(clamp((t-9.3)/.3)));e=t<9.6?[1,1,.5,.4,.8]:t<10.9?[blink(t),1.8,.4,0,0]:[.5,1.2,.25,0,0];arm(t>9.6&&t<10.9?[0,0,2.0]:null,t>9.6&&t<10.9?[0,0,-2.0]:null)}
 else if(t<15.8){const w=Math.abs(Math.sin(t*10));arm([-1.5-.5*w,0,.5],[-1.5-.5*(1-w),0,.1]);e=[.9,1.6,.6,.6,.2];py=w*.06}
 else if(t<18.4){py=Math.abs(Math.sin((t-15.9)*7))*.3*(1-clamp((t-17.4)/.6));arm([0,0,2.5],[0,0,-2.5]);ry=.25;e=[1.1,2.5,1.3,.3,.2]}
 else if(t<21.4){ry=.3;arm([-1.55,0,-.05],null);e=t<20?[1.1,1,1.0,.4,-.5]:[blink(t),1,.3,t<20.7?.7:-.3,-.1];pip.head.rotation.x=.1}
 else if(t<23.2){const q=clamp((t-21.8)/.35);arm([lerp(-1.55,-2.9,q),0,.1],t<22.8?[0,0,-1.1]:null);e=[blink(t),1.8,.3,t<22.3?.2:.6,.2]}
 else if(t<25.8){e=t<24?[blink(t),1.9,.4,.6,.3]:[1.12,.9,1.2,.7,.3];pip.head.rotation.y=t>24?.2:0}
 else if(t<28.7){const f=fly(t);const d=clamp((f[0]+1.1)/1.6,-1,1);pip.head.rotation.set(-.3,d*.6,0);ry=.2;e=[1.12,2,1.35,d,.8];arm([0,0,2.3+Math.sin(t*20)*.3],[0,0,-2.3-Math.sin(t*20)*.3])}
 else{const pick=t>30.0;ry=lerp(.5,.15,ease.io(clamp((t-29.4)/.4)));e=t<29.5?[1.1,1,1.1,.8,.2]:t<31.6?[1,1,.4,.3,-.4]:t<32.4?[1.12,.9,1.2,.2,-.3]:[.45,1.5,.25,-.2,0];arm([-1.55,0,-.05],null);if(t<29.4)arm([0,0,.35],null)}
 pip.g.scale.setScalar(S);pip.g.position.set(px,Y(px,pz)+H+py,pz);pip.g.rotation.set(rx,ry,rz);pip.expr(...e);pip.g.updateMatrixWorld(true);
 // the piece nobody used
 plug.visible=t>18.6;tag.visible=t>29.2;const hand=pip.aR.localToWorld(V(0,-.52,.12));plug.scale.setScalar(t>29?1.25:1);if(t<22.0){const q=ease.back(clamp((t-18.6)/.3));plug.position.copy(hand).add(V(0,.16*q,.05));plug.rotation.set(.2,t*1.2,.15);plug.scale.setScalar(Math.max(.01,q)*1.15)}else if(t<29.2){const q=clamp((t-22.0)/.6);const g=[-2.0,Y(-2.0,.9)+.14,.9];plug.position.set(lerp(hand.x,g[0],q),lerp(1.9,g[1],q)+4*.7*q*(1-q),lerp(.6,g[2],q));plug.rotation.set(0,0,q*8.0)}else{const q=ease.back(clamp((t-29.2)/.35));plug.position.copy(hand).add(V(0,.16,.05));plug.rotation.set(.1,-.15,0);plug.scale.setScalar(1.3*Math.max(.01,q))}
 // Moon Fox walks in and becomes the landing pad
 {const f=fox.g,on=t>25.2;f.visible=on;const q=ease.out(clamp((t-25.2)/.9));const x=lerp(3.8,FX,q);f.position.set(x,Y(x,FZ)+(q<1?Math.abs(Math.sin(t*15))*.1:0)-(t>28.7?.12*Math.exp(-(t-28.7)*6):0),FZ);f.scale.setScalar(.95);f.rotation.y=-.45;fox.legs.forEach((l,i)=>l.rotation.x=q<1?Math.sin(t*22+(i%3?PI:0))*.8:0);const d=t<28.6&&t>25.8?fly(t):[0,1,0];fox.head.rotation.set(t>25.8&&t<28.6?-.3:0,0,0);fox.tail.rotation.set(0,Math.sin(t*(t>28.7?2:7))*.4,0);fox.F.set({open:t<28.6?1.2:t<29.2?.12:blink(t,.8)*.75,look:t<28.6?[clamp(d[0]-FX,-1,1),.8]:[-.6,t<31.6?.8:0],mw:1,mh:.4})}
 const c=kf(t,[[0,[-.1,2.2,8.6]],[2.4,[-.1,2.1,8.0]],[4.2,[0,2.3,9.4]],[6,[0,2.2,9.4]],[8.8,[0,2.3,9.4]],[10.4,[-.3,2.3,8.6]],[12.2,[0,2.4,9.6]],[15.0,[0,2.3,9.2]],[16.2,[0,2.3,9.8]],[18.6,[-.2,2.1,8.6]],[20.4,[-.4,1.9,7.4]],[22,[-.2,2.1,9.2]],[24,[0,2.2,9.4]],[25.6,[0,2.3,9.8]],[26.4,[0,2.9,11.8]],[28.4,[0,2.6,11.0]],[29.4,[.05,2.1,9.4]],[31.2,[.0,2.0,8.8]],[33.8,[.05,2.0,9.0]]]);const l=kf(t,[[0,[-.1,1.3,0]],[4.2,[0,1.45,0]],[8.8,[.05,1.5,0]],[10.4,[-.4,1.6,0]],[12.2,[0,1.6,0]],[16.2,[0,1.6,0]],[18.6,[-.3,1.35,0]],[20.4,[-.55,1.3,0]],[22,[-.3,1.4,0]],[24,[0,1.45,0]],[25.6,[0,1.6,0]],[26.4,[0,2.4,0]],[28.4,[0,1.9,0]],[29.4,[.05,1.35,0]],[31.2,[0,1.35,0]],[33.8,[.05,1.35,0]]]);
 const hit=[[.3,.1],[6.3,.04],[12.6,.04],[25.8,.05]].reduce((s,[q,a])=>s+(t>q&&t<q+.2?a:0),0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
