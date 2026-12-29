import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,rng,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda} from './cast.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.5,env:.42,exposure:1.02,captions:[
 {t0:0,t1:2.4,s:'The box says\n*DO NOT OPEN*',size:108},
 {t0:2.7,t1:4.7,s:'So they *opened it*',size:108},
 {t0:5.6,t1:7.6,s:'A *tiny* kitchen?',size:112},
 {t0:8.0,t1:10.6,s:'With a tiny Gummy\ndoing the *same thing*',size:90},
 {t0:12.0,t1:14.2,s:'Donut dropped\none *sprinkle*',size:104},
 {t0:16.6,t1:18.0,s:'…*oh*',size:130},
 {t0:19.0,t1:21.2,s:'*LOOK UP*',size:150,y:1560},
 {t0:23.6,t1:26.0,s:'Hi, *us!*',size:130,y:1000},
 {t0:26.6,t1:28.2,s:'Close it. *Close it.*',size:104},
 {t0:29.4,t1:33.5,s:'Who *closed* it?',size:116}]});
const {scene,cam,sun}=K;const BG=new THREE.Color('#ffe9c4');scene.background=BG;const key=sun([-4,14,9],2.6,'#fff1d8',10);const hemi=new THREE.HemisphereLight('#fff7ec','#b07a4c',.85);scene.add(hemi);
const card=mat('#d7a467',{roughness:.9}),card2=mat('#c08d52',{roughness:.9});
const tileT=(()=>{const t=tex(512,512,(c,w,h)=>{c.fillStyle='#d9f0e4';c.fillRect(0,0,w,h);const R=rng(5);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=['#4fae8c','#58b996','#46a182'][Math.floor(R()*3)];c.beginPath();c.roundRect(x*128+5,y*128+5,118,118,12);c.fill()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,2);return t})();
const lab=tex(640,360,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle='#e0364a';c.lineWidth=20;c.strokeRect(18,18,w-36,h-36);c.fillStyle='#e0364a';c.textAlign='center';c.textBaseline='middle';c.font='124px Lilita';c.fillText('DO NOT',w/2,120);c.fillText('OPEN',w/2,250)});
const BW=1.5,BH=.95,BD=1.25;
const SPOT={C:[-1.42,-.25,.95,.52,.45],G:[-1.02,1.1,.92,.64,.45],S:[1.38,-.25,.95,.58,-.45],D:[1.06,1.15,.88,.6,-.45]};
function world(full){const g=new THREE.Group();scene.add(g);const o={g,s:{C:cookie(),G:gummy(),S:soda(),D:donut()},fl:[]};Object.values(o.s).forEach(s=>g.add(s.g));
 if(full){const c=box(9.4,.5,8,.08,mat('#f6ead8',{roughness:.35}),[0,-.25,.6],g);c.castShadow=false;const w=mesh(new THREE.PlaneGeometry(9.4,7.4),mat('#fff',{map:tileT,roughness:.35}),[0,3.7,-3.2],g);w.castShadow=false;
  const b=new THREE.Group();g.add(b);o.b=b;box(BW,.06,BD,.01,card2,[0,.03,0],b);for(const k of[-1,1]){box(.06,BH,BD,.01,card,[k*(BW/2-.03),BH/2,0],b);box(BW,BH,.06,.01,card,[0,BH/2,k*(BD/2-.03)],b)}const l=mesh(new THREE.PlaneGeometry(1.0,.56),mat('#fff',{map:lab,roughness:.7}),[0,.46,BD/2+.005],b);
  const flap=(x,z,ry,w,d)=>{const p=new THREE.Group();p.position.set(x,BH+.01,z);p.rotation.y=ry;b.add(p);const q=new THREE.Group();p.add(q);box(w,.035,d,.01,card,[0,0,-d/2],q);o.fl.push(q);return q};flap(0,BD/2,0,BW,BD/2);flap(0,-BD/2,PI,BW,BD/2);flap(BW/2,0,PI/2,BD,BW*.42);flap(-BW/2,0,-PI/2,BD,BW*.42)}
 return o}
const k=.145;const W0=world(1),W1=world(1);W1.g.scale.setScalar(k);W0.b.add(W1.g);W1.g.position.set(0,.1,.02);
// the giants looking in
const W2=world(0);const gf=[];const RIM=7.4;{const rim=(x,z,ry,w,d)=>{const p=new THREE.Group();p.position.set(x,RIM,z);p.rotation.y=ry;scene.add(p);const q=new THREE.Group();p.add(q);box(w,.16,d,.05,card,[0,0,-d/2],q);gf.push(q);const e=box(w,.5,.2,.04,card2,[0,-.2,0],p);return p};rim(0,-3.2,PI,9.6,4.6);rim(-4.7,.5,-PI/2,8,4.4);rim(4.7,.5,PI/2,8,4.4)}
const crumb=(c,s)=>{const m=cap(.018*s,.07*s,mat(c,{roughness:.3}),null,scene);return m};const s0=crumb('#6ad1ff',1),s2=crumb('#6ad1ff',1/k*.95),s1=crumb('#6ad1ff',k);
const thud=bursts(scene,[{t:.18,p:[0,.05,.7],n:30,v:2.2,up:.7,size:.08,life:.7},{t:16.45,p:[.2,.1,2.3],n:50,v:3.0,up:1.1,size:.11,life:.8}],'#fff3dc');const pop=bursts(scene,[{t:3.2,p:[0,1.1,.2],n:34,v:2,up:2.2,size:.05,life:.8,g:1}],'#ffd23f');
window.AUDIO={music:[['sneaky',100,.5,5.0,.7],['dreamy',92,5.2,11.6,.8],['sneaky',84,12.0,15.6,.6],['chase',132,19.0,22.6,.7],['happy',116,23.4,26.1,.8],['sneaky',84,29.4,33.5,.65]],ev:[[.0,'fall',.3],[.18,'thud',1],[.24,'crunch',.3],[1.2,'poplow',.4],[2.6,'creak',.4],[3.0,'squeak',.4],[3.2,'pop',.8],[3.22,'bells',.6],[5.0,'whoosh',.4],[5.7,'chirp',.5],[8.1,'chirp',.4],[8.5,'squeak',.3],[9.0,'squeak',.3],[9.5,'squeak',.3],[10.9,'chirpdown',.35],[12.0,'click',.4],[12.1,'whoosh',.2],[12.75,'bellhi',.5],[13.0,'click',.25],[15.3,'fall',.7],[15.6,'whooshlong',.7],[16.45,'thud',1],[16.47,'thud',.9],[16.5,'crunch',.4],[17.2,'squeaklo',.4],[18.4,'creak',.6],[19.0,'poplow',.9],[19.3,'hum',.6],[20.4,'drum',.6],[21.2,'drum',.6],[23.5,'chirp',.5],[23.9,'squeak',.35],[24.4,'squeaklo',.35],[24.9,'giggle',.4],[26.6,'boing',.4],[27.2,'whoosh',.4],[28.35,'thud',.6],[28.5,'thud',1],[28.55,'soft',.8],[29.4,'poplow',.4],[30.6,'pop',.35],[31.3,'pop',.35],[32.4,'giggle',.35]]};
// one performance, shared by every size of snack
function act(key,t,lvl){const[x0,z0,sc,hh,ry]=SPOT[key];const i='CGSD'.indexOf(key),sd=Math.sign(x0);let x=x0,y=0,z=z0,rz=0,rx=0,o={open:blink(t+i*.7),look:[-sd*.7,-.3],mw:1,mh:.4};
 if(t<2.6){const b=t-.18;y=b>0?Math.max(0,Math.sin(clamp(b/.4)*PI))*.5:0;o={open:t<1.3?1.25:1,look:[-sd*.8,-.3],mw:.8,mh:t<1.3?1.4:.4}}
 else if(t<4.9){const near=1-Math.abs(clamp((t-3.2)/.5));if(t<3.2){rz=sd*.12*Math.sin((t-2.6)/.6*PI);x-=sd*.08}y=t>3.2?Math.max(0,Math.sin(clamp((t-3.2)/.35)*PI))*.35:0;o={open:1.15,look:[-sd*.8,-.2],mw:1.6,mh:1.1}}
 else if(t<12){const kk=ease.io(clamp((t-4.9)/.4));x-=sd*.1*kk;rz=sd*.1*kk;o={open:1.1,look:[-sd*.7,-.9],mw:1,mh:1};if(key==='G'&&t>7.9){rz=Math.sin((t-7.9)*7)*.26;y=Math.abs(Math.sin((t-7.9)*7))*.12;o={open:1,look:[.3,-.6],mw:2,mh:1.2};if(t>10.7){rz=.1;y=0;o={open:1.2,look:[.6,-.9],mw:.7,mh:1}}}}
 else if(t<15.2){x-=sd*.1;rz=sd*.1;o={open:1.1,look:[-sd*.7,-.9],mw:.9,mh:.9};if(key==='D')rz=t<12.4?.3*Math.sin((t-12)/.4*PI)+.05:.05}
 else if(t<18.8){const u=t-16.45;y=u>0?Math.max(0,Math.sin(clamp(u/.45)*PI))*.6:0;o={open:1.25,look:t<16.4?[0,1]:[Math.sign(.2-x0)*.6,-.2],mw:.8,mh:1.4};if(t>17.6)o.look=[0,1]}
 else if(t<23.4)o={open:1.25,look:[0,1],mw:.8,mh:t<21?1.4:.6};
 else if(t<26.4){rz=Math.sin((t-23.4)*6.5+(lvl===2?0:0))*.24;y=Math.abs(Math.sin((t-23.4)*6.5))*.12;o={open:1,look:[0,lvl===2?-.5:.7],mw:2.2,mh:1.3}}
 else{const p=clamp((t-26.6)/.5);x-=sd*.12;o={open:t<28.5?1.1:1.2,look:t<28.5?[-sd*.8,-.8]:t<30.6?[0,.8]:t<31.3?[.8,0]:t<32?[-.8,0]:[0,0],mw:.9,mh:t>29?.9:.5};if(t<28.5)rz=sd*.14*Math.sin(p*PI)}
 return{x,y,z,rz,rx,sc,hh,ry,o}}
const apply=(W,t,lvl)=>{for(const key in W.s){const a=act(key,t,lvl),s=W.s[key];s.g.position.set(a.x,a.y+a.hh*a.sc,a.z);s.g.scale.setScalar(a.sc);s.g.rotation.set(lvl===1?-.6:0,a.ry*(t>17.4&&t<26.5||t>28.5?.25:1),a.rz);s.f.set(a.o)}
 if(W.b){const drop=t<.18?(1-(t/.18)**2)*2.4*(t<.0?0:1):0;W.b.position.y=drop;W.b.scale.set(1+.1*Math.exp(-Math.max(0,t-.18)*9)*(t>.18),1-.14*Math.exp(-Math.max(0,t-.18)*9)*(t>.18),1);if(t>2.6&&t<3.2)W.b.rotation.z=Math.sin(t*40)*.02;else W.b.rotation.z=0;W.fl.forEach((f,i)=>{const op=ease.back(clamp((t-3.2-(i<2?0:.08))/.35)),cl=ease.in(clamp((t-27.2-(i<2?.45:0))/.8));f.rotation.x=(op>0?-2.15*op:0)*(1-cl)*-1*-1;f.position.y=i<2?.036:0})}};
K.expose(t=>{thud(t);pop(t);apply(W0,t,0);apply(W1,t,0);W1.g.visible=t>3.15&&t<28.3;
 // giants
 const G=t>17.9&&t<28.6;W2.g.visible=G&&t>18.45;gf.forEach((f,i)=>{const cl=ease.in(clamp((t-27.2-(i?0:.45))/.95));f.parent.visible=t>17.9;f.rotation.x=lerp(-2.0,0,cl)});
 if(G){const rise=ease.back(clamp((t-18.5)/.7)),GP={C:[-2.75,-4.2],G:[-.35,-5.6],D:[2.3,-5.4],S:[2.95,-4.7]};for(const key in GP){const s=W2.s[key],a=act(key,t,2);const q=5.0*(key==='S'?.8:1);s.g.position.set(GP[key][0],lerp(4,RIM+(key==='G'?3.3:key==='D'?1.9:1.2),rise)+a.y*2.2-(t>27?ease.in(clamp((t-27)/1.0))*0:0),GP[key][1]-5*(1-clamp((t-18.5)/.5)));s.g.scale.setScalar(q);s.g.rotation.set(.5,-Math.sign(GP[key][0])*.25,a.rz*.6);s.f.set({...a.o,look:[-Math.sign(GP[key][0])*.4,-.7]})}}
 // the sprinkle, in every size
 const drop=(m,a,b,t0,d,rot)=>{const q=clamp((t-t0)/d);m.position.set(lerp(a[0],b[0],q),lerp(a[1],b[1],q*q),lerp(a[2],b[2],q));m.rotation.set(rot*(1-q)*5,0,PI/2-.25+(1-q)*6)};s0.visible=t>12.15&&t<28.3;drop(s0,[.85,1.55,.7],[.035,.125,.30],12.15,.6,1);s1.visible=false;s2.visible=t>15.7;drop(s2,[.4,13,2.2],[.24,.13,2.0],15.75,.7,1);
 // lights go out when the lid shuts
 const dk=clamp((t-27.6)/.85);key.intensity=2.6*(1-dk);hemi.intensity=lerp(.85,.05,dk);scene.environmentIntensity=lerp(.42,.03,dk);scene.background=dk<1?BG.clone().lerp(new THREE.Color('#0c0a14'),dk):new THREE.Color('#0c0a14');const gl=t>28.45?.95:0;for(const kk in W0.s){const f=W0.s[kk].f;f.wm.emissive.set('#fff');f.wm.emissiveIntensity=gl}
 const sh=t>15.6&&t<16.45?1-.35*clamp((t-15.6)/.5):1;if(t<17)key.intensity*=sh;
 const c=kf(t,[[0,[0,2.6,8.4]],[2.5,[0,2.5,8.2]],[4.4,[0,2.7,8.4]],[5.6,[0,3.5,1.35]],[7.6,[0,3.0,1.15]],[8.6,[-.09,1.95,.86]],[10.8,[-.09,1.85,.82]],[11.8,[.06,2.9,1.2]],[13.0,[.03,2.15,.92]],[14.4,[.03,2.1,.9]],[15.3,[0,3.2,10.0]],[18.0,[0,3.0,10.4]],[19.0,[0,1.4,9.6]],[21.6,[0,1.4,9.4]],[23.2,[0,3.4,15.5]],[26.4,[0,3.4,15.0]],[27.2,[0,3.0,11]],[28.6,[0,2.6,9.6]],[33.5,[0,2.2,7.6]]]);const l=kf(t,[[0,[0,1.25,0]],[4.4,[0,1.2,0]],[5.6,[0,.3,.08]],[7.6,[0,.25,.06]],[8.6,[-.08,.2,.06]],[10.8,[-.08,.2,.06]],[11.8,[.05,.3,.12]],[13.0,[.02,.2,.12]],[14.4,[.02,.2,.12]],[15.3,[0,1.9,0]],[18.0,[0,2.0,0]],[19.0,[0,7.4,-3]],[21.6,[0,7.6,-3]],[23.2,[0,5.3,0]],[26.4,[0,5.3,0]],[27.2,[0,2.2,0]],[28.6,[0,1.6,0]],[33.5,[0,1.25,0]]]);
 const hit=[[.18,.07],[3.2,.03],[16.45,.12],[28.5,.06]].reduce((s,[q,a])=>s+(t>q&&t<q+.22?a:0),0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
