import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda} from './cast.js';import {kitchen} from './set.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:32.5,env:.45,exposure:1.03,captions:[
 {t0:0,t1:2.4,s:'Toast lands\n*butter side down*',size:98},
 {t0:2.7,t1:4.5,s:'*Every*',size:140},{t0:4.75,t1:5.85,s:'*Single*',size:140},{t0:5.85,t1:7.7,s:'*Time*',size:140},
 {t0:8.0,t1:9.9,s:'So Donut had\nan *idea*'},
 {t0:10.2,t1:12.6,s:'Butter on\n*BOTH* sides',size:112},
 {t0:13.0,t1:14.5,s:'Now what?',size:112},
 {t0:16.1,t1:18.4,s:"It can't *decide*",size:112},
 {t0:19.2,t1:21.8,s:'Free *ride!*',size:128},
 {t0:23.6,t1:26.4,s:'Uh… is it\ngoing *up?*'},
 {t0:28.0,t1:32.5,s:'Night shift is\n*out of office*',size:104}]});
const {scene,cam,sun}=K;const KS=kitchen(scene,{tileA:['#6a57b8','#7663c6','#5d4ba8'],grout:'#cfc6f0',counter:'#f4ead8'});scene.background=new THREE.Color('#6a57b8');
const key=sun([-4,12,9],2.9,'#fff1d8',9);scene.add(new THREE.HemisphereLight('#f3ecff','#a9764d',.88));
// book stack
const SX=-1.55;const SH=[['#e8506a',.55],['#2f9f8f',.5],['#f0a52b',.55],['#4a6be0',.5]].reduce((y,[c,h],i)=>{box(1.75-.05*i,h,1.7,.05,mat(c,{roughness:.55}),[SX+(i%2?.05:-.04),y+h/2,-.2],scene);box(1.55,h*.68,1.66,.03,mat('#fff6e0'),[SX+.08,y+h/2,-.16],scene);return y+h},0);
// toast
const TW=1.75,TT=.26;const T=new THREE.Group();scene.add(T);const TI=new THREE.Group();T.add(TI);{const cr=mat('#a8642c',{roughness:.8}),br=mat('#f0c47e',{roughness:.9});const s=new THREE.Shape();const w=TW/2;s.moveTo(-w*.86,-w);s.lineTo(w*.86,-w);s.quadraticCurveTo(w*.98,-w,w*.96,-w*.8);s.lineTo(w*.92,w*.2);s.bezierCurveTo(w*1.25,w*.45,w*1.02,w,w*.55,w);s.lineTo(-w*.55,w);s.bezierCurveTo(-w*1.02,w,-w*1.25,w*.45,-w*.92,w*.2);s.lineTo(-w*.96,-w*.8);s.quadraticCurveTo(-w*.98,-w,-w*.86,-w);const g=new THREE.ExtrudeGeometry(s,{depth:TT-.08,bevelEnabled:true,bevelSize:.05,bevelThickness:.04,bevelSegments:4,curveSegments:20});g.translate(0,0,-(TT-.08)/2);const m=mesh(g,cr,null,TI);m.rotation.x=-PI/2;const s2=mesh(new THREE.ExtrudeGeometry(s,{depth:TT+.02,bevelEnabled:false,curveSegments:20}),br,[0,-(TT+.02)/2,0],TI);s2.scale.set(.87,.87,1);s2.rotation.x=-PI/2}
const bm=mat('#ffd93b',{roughness:.22});const butter=k=>{const g=new THREE.Group();const s=new THREE.Shape();for(let i=0;i<=40;i++){const a=i/40*PI*2,r=.6+.05*Math.sin(a*3+1)+.04*Math.sin(a*5);const x=Math.cos(a)*r*1.05,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y)}const e=mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4}),bm,[0,TT/2-.01,0],g);e.rotation.x=-PI/2;const p=box(.42,.13,.42,.04,mat('#ffe978',{roughness:.2}),[.05,TT/2+.11,.02],g);p.rotation.y=.5;if(k<0)g.rotation.x=PI;TI.add(g);return g};const B1=butter(1),B2=butter(-1);
// smears left on the counter
const smears=[[.55,.1],[.75,.25],[.4,0],[.7,-.05],[.55,.2]].map(([x,z],i)=>{const m=mesh(new THREE.CircleGeometry(.62-.04*(i%3),30),bm,[x,.008+i*.003,z],scene);m.rotation.set(-PI/2,0,i);m.castShadow=false;return m});
const knife=new THREE.Group();scene.add(knife);{const b=box(.2,.03,1.25,.012,mat('#dbe2ee',{metalness:.85,roughness:.18}),[0,0,.35],knife);cap(.085,.6,mat('#ff6b5a',{roughness:.4}),[0,0,-.62],knife).rotation.x=PI/2;const s=box(.22,.07,.75,.03,bm,[0,-.035,.5],knife)}
const D=donut(),G=gummy(),C=cookie(),S=soda();const all=[D,G,C,S];all.forEach(s=>scene.add(s.g));
const hop=(t,P)=>{if(t<=P[0][0])return V(...P[0].slice(1,4));for(let i=1;i<P.length;i++)if(t<P[i][0]){const a=P[i-1],b=P[i],k=(t-a[0])/(b[0]-a[0]);return V(lerp(a[1],b[1],k),lerp(a[2],b[2],k)+4*(b[4]||0)*k*(1-k),lerp(a[3],b[3],k))}return V(...P[P.length-1].slice(1,4))};
const LX=.6,TOP=SH+TT/2+.01,STOP=.8;
const FALL=[[.15,.8],[3.0,.75],[4.85,.5],[5.95,.5],[6.95,.5]];const BIG=[14.7,.55];
const crumbs=bursts(scene,FALL.map(([a,d])=>({t:a+d,p:[LX,.12,.6],n:22,v:1.8,up:1.6,size:.06,life:.6,g:3})),'#e2a55a');const splat=bursts(scene,[...FALL.map(([a,d])=>({t:a+d,p:[LX,.1,.6],n:14,v:1.5,up:.9,size:.075,life:.5,g:3})),{t:10.4,p:[.2,1.5,.9],n:10,v:.8,up:.8,size:.06,life:.5,g:3}],'#ffd93b');
const wind=bursts(scene,Array.from({length:18},(_,i)=>({t:22.8+i*.2,p:[0,.1,.3],n:10,v:3.4,up:.5,size:.07,life:.6,g:.4})),'#fff6e6');
const spinA=t=>{const u=Math.max(0,t-18.2);return u<4.4?1.3*u*u*.5+.6*u:1.3*4.4*4.4*.5+.6*4.4+(1.3*4.4+.6)*(u-4.4)};
const rise=t=>kf(t,[[22.6,0],[24.2,.7],[26.9,9.5,'in']]);
window.AUDIO={music:[['happy',122,0,2.6,.7],['sneaky',116,2.7,7.6,.7],['sneaky',98,8.0,12.8,.75],['happy',128,19.0,23.4,.9],['chase',140,23.5,27,.7],['dreamy',88,27.2,32.5,.8]],ev:[...FALL.flatMap(([a,d],i)=>[[a,'whoosh',.4],[a+d,'splat',.9],[a+d,'thud',.6],[a+d+.12,'poplow',.35]]),[2.5,'whoosh',.3],[4.45,'whoosh',.3],[5.6,'whoosh',.3],[6.65,'whoosh',.3],[1.6,'sad',.3],[8.1,'bellhi',.6],[8.3,'chirp',.5],[9.6,'whoosh',.35],[10.4,'splat',.45],[10.9,'squeak',.35],[11.3,'squeak',.35],[11.9,'bells',.6],[12.7,'whoosh',.3],[13.1,'drum',.35],[13.4,'drum',.35],[13.7,'drum',.4],[14.0,'drum',.4],[14.3,'drum',.45],[14.7,'whooshlong',.6],[15.25,'boing',.9],[15.5,'hum',.7],[16.5,'hum',.6],[17.5,'hum',.5],[16.2,'chirpdown',.4],[18.9,'boing',.5],[19.3,'giggle',.5],[19.9,'boing',.5],[20.6,'boing',.5],[21.3,'boing',.5],[21.9,'giggle',.5],[22.6,'rise',.6],[23.2,'whooshlong',.5],[24.0,'whooshlong',.6],[24.9,'whooshlong',.7],[25.8,'rise',.5],[27.0,'whoosh',.4],[28.6,'bellhi',.3],[30.0,'giggle',.35],[31.2,'bellhi',.3]]};
K.expose(t=>{crumbs(t);splat(t);wind(t);const out=t>=27;KS.win.children[KS.win.children.length-1].visible=!out;
 // toast
 let p=V(SX+.1,TOP,-.1),rz=0,ry=0,rx=0,landed=0;B2.visible=t>10.4;const lb=ease.back(clamp((t-10.4)/.35));if(B2.visible)B2.scale.set(Math.max(.01,lb),1,Math.max(.01,lb));
 for(let i=0;i<FALL.length;i++){const[a,d]=FALL[i];smears[i].visible=t>a+d+.3;if(t>=a){const k=clamp((t-a)/d);const nx=i<4?FALL[i+1][0]:8.2;const back=clamp((t-(nx-.42))/.3);if(t<nx){p.set(lerp(SX+.1,LX,Math.min(1,k*1.05)),lerp(TOP,TT/2+.1,k*k)+Math.sin(Math.min(1,k*2)*PI)*.35,lerp(-.1,.35,k));rz=-k*PI*(i<2?3:1);if(back>0){const q=ease.io(back);if(i<4){p.lerp(V(SX+.1,TOP,-.1),q);p.y+=Math.sin(q*PI)*.8;rz=-PI*(1-q)}}if(k>=1&&t-a-d<.3)landed=Math.exp(-(t-a-d)*14)}}}
 if(t>=7.78&&t<12.9){const q=ease.io(clamp((t-7.8)/.5)),q2=ease.io(clamp((t-12.5)/.4));p=V(LX,TT/2+.1,.35).lerp(V(.35,TW/2+.03,.1),q);rz=-PI*(1-q);rx=PI/2*q;ry=q*PI+ease.io(clamp((t-11.45)/.7))*PI*2;if(t>12.45){p.lerp(V(SX+.1,TOP,-.1),q2);p.y+=Math.sin(q2*PI)*.8;rx*=1-q2;ry=q2<1?PI*3*(1-q2):0}}
 else if(t>=12.9&&t<BIG[0]){rz=Math.sin(t*30)*.012*clamp(t-13)}
 else if(t>=BIG[0]){const k=clamp((t-BIG[0])/BIG[1]);const u=t-BIG[0]-BIG[1];p.set(lerp(SX+.1,.35,Math.min(1,k*1.05)),lerp(TOP,STOP,k*k)+Math.sin(Math.min(1,k*2)*PI)*.3,lerp(-.1,.3,k));rz=-k*PI*2;if(u>0){p.y=STOP+Math.exp(-u*3)*Math.cos(u*13)*-.3+Math.sin(t*3)*.05+rise(t);const am=kf(t,[[15.25,2.6],[17.3,2.4],[18.4,0]]);rz=Math.sin(u*(9+u*2.0))*am+Math.sin(t*2)*.05;ry=t>18.2?-spinA(t):0;p.x=lerp(.35,0,ease.io(clamp((t-17.6)/1)))}}
 T.position.copy(p);T.rotation.set(rx,ry,rz,'YXZ');T.scale.set(1+landed*.12,1,1+landed*.12);TI.scale.y=1-landed*.35;T.visible=!out||true;
 // knife with Donut
 knife.visible=t>9.3&&t<12.6;{const s=clamp((t-10.2)/1.1);const a=ease.io(clamp((t-9.4)/.6)),e=ease.io(clamp((t-11.6)/.5));knife.position.set(lerp(3.5,.35,a)+Math.sin(s*PI*4)*.4*(s<1?1:0)+e*3.2,1.0+Math.cos(s*PI*3)*.28,.34);knife.rotation.set(-PI/2+.0,0,1.1);knife.rotation.set(0,PI/2,PI/2)}
 // riders
 const seat=(a)=>{const v=V(Math.cos(a)*.56,TT/2+.07,Math.sin(a)*.56).applyEuler(T.rotation).add(T.position);return v};
 const ground={D:[[0,1.75,.62,1.15],[7.9,1.75,.62,1.15],[8.15,1.75,.62,1.15,.45],[9.2,1.75,.62,1.15],[9.6,1.8,.62,.95,.3],[12.6,1.8,.62,.95],[13,1.75,.62,1.1,.2]],C:[[0,-1.6,SH+.5,-.05]],G:[[0,-1.5,.62,1.45]],S:[[0,-.62,.55,1.55]]};
 const tq=t<14.7?[-1,1.3]:[0,.2];const up=clamp((t-15.2)*5);
 const def=(s,key,sc,hh,J,ang,look,m)=>{let q,ra=0,rZ=0,o={open:blink(t+ang),look,mw:1,mh:.35,...m};if(t<J){q=hop(t,ground[key]);if(key==='C'){q=V(SX-.42,SH+hh*sc,-.1);if(t>12.9)q.x=SX-.35;for(const[a]of[...FALL,BIG]){const k=(t-a+.12)/.3;if(k>0&&k<1)q.x+=Math.sin(k*PI)*.38,rZ=-Math.sin(k*PI)*.3}}}
  else{const k=clamp((t-J)/.42);const from=key==='C'?V(SX-.35,SH+hh*sc,-.1):hop(J,ground[key]);const st=seat(ang+PI/4);st.y+=hh*sc*.62;q=from.lerp(st,k);q.y+=Math.sin(k*PI)*1.1;if(k>=1){sc*=.72;ra=-ry*0;o.open=t>23.6?1.2:1;o.mw=t>23.6?.9:1.8;o.mh=t>23.6?1.3:1.3;o.look=t>23.6?[0,-.9]:[.3,.1]}else sc*=lerp(1,.72,k)}
  s.g.position.copy(q);s.g.scale.setScalar(sc);const hopn=FALL.some(([a,d])=>t>a+d&&t<a+d+.22);if(hopn&&t<J){s.g.position.y+=.07}s.g.rotation.set(0,key==='D'&&t<14?-.35:0,rZ+(t>=J+.42?Math.sin(t*6+ang)*.08:0));s.f.set(o)};
 const sad=t>1&&t<2.6?.7:1,shock=t>15.2&&t<18.6;
 const ty=clamp((p.y-1)*.7,-1,1);
 def(D,'D',1.0,.6,20.7,PI,shock?[-.7,.1]:t>7.9&&t<9.4?[0,.6]:[-.8,ty],{open:shock?1.25:t>7.9&&t<9.4?1.15:blink(t+2)*sad});
 def(C,'C',.95,.52,20.0,PI/2,shock?[.6,-.6]:[.9,-.3],{open:shock?1.25:blink(t),mw:shock?.8:1.2,mh:shock?1.2:.5});
 def(G,'G',.95,.64,18.95,0,shock?[.6,.2]:[.6,ty],{open:shock?1.25:blink(t+1)*sad,mw:shock?.7:1,mh:shock?1.2:.4});
 def(S,'S',.9,.58,21.35,PI*1.5,shock?[0,.3]:[0,ty],{open:shock?1.25:blink(t+.5)*sad,mw:shock?.7:1,mh:shock?1.2:.4});
 if(t>=27){const k=(t-27.2)/5.3;const s=.36;const x=lerp(-2.1,2.1,k),y=8.75+Math.sin(k*PI)*.75+Math.sin(t*3)*.05,z=-5.68;const c0=T.position.clone();T.position.set(x,y,z);T.scale.setScalar(s);all.forEach(a=>{const d=a.g.position.clone().sub(c0).multiplyScalar(s);a.g.position.copy(T.position).add(d);a.g.scale.multiplyScalar(s)})}
 const c=t<27?kf(t,[[0,[-.05,2.6,10.4]],[2.4,[-.05,2.6,10.6]],[7.7,[-.05,2.7,10.7]],[8.6,[.65,1.9,8.2]],[12.5,[.65,1.8,7.8]],[13.3,[-.1,2.7,10.7]],[15.2,[0,2.4,10.4]],[16.6,[.1,2.0,9.2]],[18.6,[0,2.1,9.4]],[19.4,[-.1,2.5,10.2]],[23.5,[0,2.4,9.4]],[25,[0,2.6,9.6]],[26.9,[0,3.6,10]]]):kf(t,[[27,[0,8.4,3.2]],[32.5,[0,8.8,1.9]]]);
 const l=t<27?kf(t,[[0,[-.05,1.75,0]],[7.7,[-.05,1.75,0]],[8.6,[.65,1.25,0]],[12.5,[.65,1.25,0]],[13.3,[-.1,1.8,0]],[15.2,[0,1.6,0]],[16.6,[.1,1.35,0]],[18.6,[.1,1.35,0]],[19.4,[0,1.6,0]],[23.5,[0,1.7,0]],[25,[0,2.3,0]],[26.9,[0,5.5,0]]]):[0,9.4,-6];
 const[sx,sy]=shake(t,landed*.05+(t>23.5&&t<27?.02:0),50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
