import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,blink,bursts} from './common.js';
import {cookie,donut,gummy,soda,popcorn} from './cast.js';import {kitchen,wood} from './set.js';
const V=(...a)=>new THREE.Vector3(...a);
const K=setup({dur:31.5,env:.45,exposure:1.05,captions:[
 {t0:0,t1:2.1,s:'Cookies roll\n*down* ramps'},
 {t0:2.3,t1:4.6,s:'This one\nrolls *UP*',size:112},
 {t0:4.8,t1:7.0,s:'Down again…'},
 {t0:7.2,t1:9.6,s:'…and back *UP*'},
 {t0:9.8,t1:12.0,s:'Is it *haunted?*'},
 {t0:12.6,t1:15.0,s:'Nope.\n*Night shift.*',size:112},
 {t0:15.2,t1:18.0,s:'Saving Cookie\nfrom the *milk*'},
 {t0:18.3,t1:20.6,s:'Popcorn wants\nto *help*'},
 {t0:21.0,t1:23.4,s:'*TOO MUCH\nHELP!*',size:124},
 {t0:24.6,t1:26.4,s:'Uh oh…'},
 {t0:26.6,t1:28.7,s:'Cookie *loves* it'},
 {t0:28.8,t1:31.5,s:'*Pool party!*',size:128}]});
const {scene,cam,sun}=K;const set=kitchen(scene);scene.background=new THREE.Color('#3f5fa8');
const key=sun([-5,11,9],2.9,'#fff0d6',9);scene.add(new THREE.HemisphereLight('#e6ecff','#a9764d',.85));
const PY=1.25,HL=3.35,TH=.16;const w=mat('#fff',{map:wood(),roughness:.5});
const plank=new THREE.Group();plank.position.set(0,PY,0);scene.add(plank);box(HL*2,TH,1.5,.06,w,[0,0,0],plank);box(.1,.1,1.5,.03,mat('#ff6b5a'),[HL-.1,.1,0],plank);
const piv=cyl(.58,.58,1.7,mat('#ff6b5a',{roughness:.3}),[0,.58,0],scene);piv.rotation.x=Math.PI/2;for(const k of[-1,1]){const r=mesh(new THREE.TorusGeometry(.56,.05,10,40),mat('#dfe5f0',{metalness:.8,roughness:.25}),[0,.58,k*.85],scene)}
// milk
const GX=4.35,GR=.92,GH=2.1;const glassM=mat('#dff3ff',{transparent:true,opacity:.28,roughness:.05,depthWrite:false});const gl=cyl(GR,GR*.88,GH,glassM,[GX,GH/2,0],scene,true);gl.castShadow=false;gl.renderOrder=3;const rim=mesh(new THREE.TorusGeometry(GR,.045,10,48),mat('#fff',{roughness:.1}),[GX,GH,0],scene);rim.rotation.x=Math.PI/2;const MH=1.55;const milk=cyl(GR-.05,GR*.86,MH,mat('#fffdf6',{roughness:.35}),[GX,MH/2+.03,0],scene);
// tower on the left for popcorn
const TW=-4.15;[['#7b3ff2',.7],['#ffb81c',.7],['#19b5a5',.75],['#ff7fb8',.65]].reduce((y,[c,h],i)=>{const b=box(1.5-.08*i,h,1.3,.07,mat(c,{roughness:.4}),[TW+(i%2?.06:-.05),y+h/2,0],scene);b.rotation.y=(i%2?.12:-.1);return y+h},0);const TY=2.8;
const C=cookie(),D=donut(),G=gummy(),S=soda(),P=popcorn();[C,D,G,S,P].forEach(s=>scene.add(s.g));
const stache=new THREE.Group();C.g.add(stache);{const m=mat('#fffdf6',{roughness:.4});for(const k of[-1,1]){const c=cap(.045,.12,m,[k*.08,-.035,.17],stache);c.rotation.z=Math.PI/2+k*.35}}
const BAM=20.95,SPL=24.0;
// tilt: + = right end down
const A=.33;const tilt=t=>{const a=kf(t,[[0,A],[2.0,A],[2.5,-A*.8],[4.6,-A*.8],[5.1,A],[7.0,A],[7.5,-A*.8],[9.8,-A*.8],[10.3,-A*.8],[12.6,-A*.8],[13.1,A],[14.9,A],[15.4,-A*.8],[17.6,-A*.8],[18.0,A],[BAM,A],[BAM+.09,-.37,'in'],[31.5,-.37]]);const k=t-BAM-.09;return a+(k>0?Math.exp(-k*4)*Math.sin(k*20)*.06:0)};
const cs=t=>kf(t,[[0,.45],[2.25,2.65,'in'],[2.55,2.72,'out'],[4.5,.35,'io'],[4.9,.3],[7.15,2.7,'in'],[7.5,2.75,'out'],[9.6,.35,'io'],[12.9,.35],[15.0,2.7,'in'],[15.35,2.75,'out'],[17.4,.45],[17.9,.4],[20.0,2.55,'io'],[BAM,2.6]]);
const ls=t=>{const a=tilt(t);return kf(a,[[-.3,0],[.33,1,'lin']])}; // helpers near the middle when right side is down
const onPlank=(s,h,t)=>{const a=-tilt(t);return V(Math.cos(a)*s-Math.sin(a)*h,PY+Math.sin(a)*s+Math.cos(a)*h,0)};
const milkS=bursts(scene,[{t:SPL,p:[GX,MH+.1,0],n:110,v:1.5,up:5.2,size:.13,life:1.3,g:4.5},{t:29.15,p:[GX,MH+.1,0],n:60,v:1.4,up:4,size:.11,life:1.1,g:4.5},{t:29.65,p:[GX,MH+.1,0],n:60,v:1.4,up:4,size:.11,life:1.1,g:4.5},{t:30.15,p:[GX,MH+.1,0],n:60,v:1.5,up:4.4,size:.12,life:1.1,g:4.5}],'#fffdf6',{cast:true});
const crumbs=bursts(scene,[{t:BAM+.02,p:[-2.6,1.2,.3],n:26,v:2,up:3.2,size:.07,life:.8,g:4}],'#fff1b8');
window.AUDIO={music:[['happy',112,0,2.1,.8],['sneaky',104,2.5,12,.85],['happy',120,12.7,18,.85],['sneaky',116,18.2,20.8,.8],['happy',138,26.6,31.5,1]],ev:[[.1,'roll',.6],[1.1,'roll',.6],[2.15,'squeak',.35],[2.4,'creak',.5],[2.6,'rise',.3],[4.7,'creak',.4],[5.2,'roll',.6],[6.2,'roll',.6],[7.1,'squeak',.35],[7.35,'creak',.5],[7.6,'rise',.3],[9.9,'chirpdown',.4],[10.6,'chirpdown',.35],[12.2,'whooshlong',.6],[12.7,'bells',.5],[13.0,'creak',.4],[13.3,'roll',.5],[15.2,'creak',.5],[15.4,'thud',.5],[16.2,'giggle',.3],[17.8,'creak',.4],[18.3,'pop',.5],[19.2,'chirp',.4],[20.2,'drum',.5],[20.55,'whoosh',.7],[BAM,'thud',1.0],[BAM+.05,'boing',.8],[21.3,'whooshlong',.7],[22.6,'fall',.55],[SPL,'splat',1.0],[SPL+.05,'dust',.7],[24.9,'sad',.4],[26.4,'pop',.6],[26.7,'bells',.6],[27.6,'giggle',.45],[28.75,'whoosh',.5],[29.15,'splat',.8],[29.25,'whoosh',.5],[29.65,'splat',.8],[29.75,'whoosh',.5],[30.15,'splat',.9],[30.8,'giggle',.5]]};
window.warp=T=>T<21.2?T:kf(T,[[21.2,21.2],[22.6,22.2,'lin'],[24.0,24.0,'lin'],[31.5,31.5,'lin']]);
const dive=(t,t0,from,to)=>{const k=clamp((t-t0)/.45);return V(lerp(from.x,to.x,k),lerp(from.y,to.y,k)+Math.sin(k*Math.PI)*2.6,lerp(from.z,to.z,k))};
K.expose(t=>{const a=tilt(t);plank.rotation.z=-a;
 // cookie
 const s=cs(t),r=.52;let p=onPlank(s,TH/2+r,t),rot=-(s-.45)/r,ex={open:blink(t+.5)*1.1,look:[.6,0],mw:1.6,mh:.45};
 if(t>1.7&&t<2.4||t>6.5&&t<7.4||t>14.3&&t<15.3)ex={open:1.35,look:[.9,-.2],mw:1.2,mh:1.6};
 if(t>2.4&&t<4.7||t>7.4&&t<9.6)ex={open:1.25,look:[-.8,.3],mw:1,mh:.9};if(t>9.6&&t<12.4){rot=-(s-.15)/r+Math.sin((t-9.6)*3)*.12;ex={open:blink(t),look:[Math.sin(t*3.5),.3],mw:.9,mh:.5}}
 if(t>18&&t<BAM)ex={open:1.1,look:[-1,.6],mw:1,mh:.7};
 if(t>=BAM+.04){const k=clamp((t-BAM-.04)/(SPL-BAM-.04));const p0=onPlank(2.6,TH/2+r,BAM+.09);p=V(lerp(2.6,GX,k),lerp(p0.y,MH+.1,k)+Math.sin(k*Math.PI)*0+4*k*(1-k)*5.0,lerp(0,0,k));rot=-(2.6-.15)/r-k*11.5;ex={open:1.4,look:[0,0],mw:1.3,mh:1.9}}
 if(t>=SPL){const u=kf(t,[[SPL,-.2],[SPL+.3,-1.2,'out'],[26.3,-1.1],[26.65,.32,'back'],[31.5,.3]]);p=V(GX,MH+u+Math.sin(t*3)*.04,0);rot=Math.sin(t*2)*.08;ex=t<26.6?{open:.1}:t<27.4?{open:1.3,look:[0,0],mw:1,mh:.5}:{open:.22,look:[0,0],mw:2.3,mh:.9}}
 stache.visible=t>26;C.g.visible=!(t>SPL+.25&&t<26.3);C.g.position.copy(p);C.g.rotation.z=rot;C.f.set(ex);
 // helpers
 const L=ls(t),work=t>12.4&&t<18;const run=Math.abs(Math.sin(t*13))*.09*(Math.abs(tilt(t+.05)-tilt(t-.05))>.004?1:.0);
 const hs=[[D,-2.65,-.95],[G,-1.75,-.35]];hs.forEach(([o,e,m],i)=>{o.g.visible=t>12.1;const q=onPlank(lerp(e,m,L),TH/2+o.hh+run,t);o.g.position.copy(q);o.g.rotation.z=-a*.6+Math.sin(t*13+i)*.06*(run?1:0);const sc=t>15.3&&t<17?1+Math.sin(t*9)*.04:1;o.g.scale.set(1/sc,sc,1/sc);o.f.set({open:t>18.6&&t<BAM?1.3:blink(t+i)*1.1,look:t>18.4&&t<BAM?[-.8,1]:t>21&&t<24.2?[.8,1]:[1,.1],mw:t>18.6&&t<26.8?1:1.7,mh:t>20&&t<26.8?1.5:.5})});
 S.g.position.set(-2.1,.58,1.75);S.g.rotation.y=.5;S.f.set({open:blink(t+2),look:[.9,t>21&&t<24?1:.2],mw:t>26.6?2:1,mh:t>21&&t<26.6?1.5:.5});
 if(t>BAM+.1){const k=t-BAM-.1;const j=Math.exp(-k*3)*Math.abs(Math.sin(k*9))*.9;D.g.position.y+=j;G.g.position.y+=j*.8;D.g.position.x-=0}
 // popcorn
 const cr=t>20&&t<20.4?clamp((t-20)/.35):0;let pp=V(TW,TY+P.hh,0);const hop=t>18.3&&t<20?Math.abs(Math.sin((t-18.3)*7.4))*.22:0;pp.y+=hop;P.g.scale.set(1+cr*.15,1-cr*.22,1+cr*.12);pp.y-=cr*.12;const jk=(t-20.4)/(BAM-20.4);if(jk>0){const land=onPlank(-3.0,TH/2+P.hh,Math.max(t,BAM));const k=clamp(jk);pp=V(lerp(TW,-3.0,k),lerp(TY+P.hh,land.y,k*k)+Math.sin(k*Math.PI)*1.3,0);P.g.scale.set(1,1,1);if(t>BAM){const q=Math.exp(-(t-BAM)*7);P.g.scale.set(1+.25*q,1-.3*q,1+.25*q);pp=onPlank(-3.0,TH/2+P.hh,t)}}
 P.g.position.copy(pp);P.g.rotation.z=t>BAM?-a*1:0;P.f.set({open:t<18.2?blink(t+1):t<24.2?1.3:t<26.6?1:blink(t)*1.1,look:t>21?[.9,t<24?1:.2]:[.8,-.7],mw:t<20.9&&t>18.2?2.2:1.2,mh:t>21&&t<26.6?1.5:.7});
 // pool party
 [[D,28.7,V(GX-.5,MH+.62,.25)],[G,29.2,V(GX+.52,MH+.6,.2)],[P,29.7,V(GX-.05,MH+1.28,-.25)]].forEach(([o,t0,to],i)=>{if(t>t0){const from=o.g.position.clone();o.g.position.copy(dive(t,t0,from,to));o.g.rotation.z=t<t0+.45?-(t-t0)*13.96:Math.sin(t*3+i)*.1;o.g.scale.set(.86,.86,.86);if(t>t0+.45)o.g.position.y+=Math.sin(t*3+i)*.05;o.f.set({open:t<t0+.45?1.3:.3,look:[0,0],mw:2.2,mh:1})}});
 milkS(t);crumbs(t);const wob=t>SPL&&t<SPL+.6?Math.sin((t-SPL)*30)*.05*(1-(t-SPL)/.6):0;gl.rotation.z=milk.rotation.z=wob;
 let am=0;if(t>BAM&&t<BAM+.35)am=.13*(1-(t-BAM)/.35);if(t>SPL&&t<SPL+.3)am=.08;const[sx,sy]=shake(t,am,55);
 // [x,y,z]: tight on the right half, then pull back
 const c=kf(t,[[0,[1.5,2.0,8.6]],[2.6,[1.7,2.0,8.6]],[4.4,[1.3,2.1,8.6]],[7.1,[1.7,2.0,8.7]],[9.4,[1.15,2.2,8.0]],[12.0,[1.15,2.3,7.6]],[12.9,[.75,1.2,17.4]],[17.8,[.75,1.2,16.8]],[18.6,[-2.6,2.5,11.4]],[20.2,[-2.7,2.5,11]],[20.8,[-.8,1.9,15.5]],[21.4,[.8,2.9,17.6]],[22.6,[2.2,4.0,16]],[24.0,[3.5,2.1,11.5]],[26.2,[4.1,1.55,8.2]],[28.4,[4.2,1.6,7.4]],[29.2,[3.6,2.1,10.4]],[31.5,[4.1,1.9,8.8]]]);
 cam.position.set(c[0]+sx,c[1]+1.0+sy,c[2]);cam.lookAt(c[0]+sx,c[1]+.15+sy,0);key.position.set(c[0]-5,11,9);key.target.position.set(c[0],0,0);
});
