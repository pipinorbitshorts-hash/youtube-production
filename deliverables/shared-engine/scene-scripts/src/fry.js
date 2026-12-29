import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,rng,shake,blink,bursts,tex} from './common.js';
import {kitchen} from './set.js';
const V=(...a)=>new THREE.Vector3(...a);
const K=setup({dur:31.6,env:.45,exposure:1.05,captions:[
 {t0:0,t1:1.9,s:'The last fry\n*won\'t fit*',size:112},
 {t0:2.2,t1:4.6,s:'Squeeze *in*…'},
 {t0:4.6,t1:6.6,s:'…one pops *out*'},
 {t0:7.0,t1:9.0,s:'Try *harder*…'},
 {t0:9.0,t1:11.0,s:'*THREE* pop out'},
 {t0:11.4,t1:14.0,s:'Okay.\n*Running start.*'},
 {t0:14.35,t1:16.6,s:'*BONK*',size:170},
 {t0:17.0,t1:19.4,s:'Wait… *something*\nis in there'},
 {t0:19.6,t1:21.6,s:'A sleeping\n*NUGGET?!*',size:118},
 {t0:22.4,t1:24.2,s:'Out you go'},
 {t0:24.9,t1:27.2,s:'*Perfect fit*',size:125},
 {t0:28.0,t1:31.6,s:'Now the *nugget*\nwon\'t fit'}]});
const {scene,cam,sun}=K;kitchen(scene,{tileA:['#2f8f83','#36a093','#298074'],grout:'#cdeee6',counter:'#f6e7d2'});scene.background=new THREE.Color('#2f8f83');
const key=sun([-5,11,9],3,'#fff0d6',8);scene.add(new THREE.HemisphereLight('#eafff8','#b57a4a',.85));
// fry
const fm=mat('#ffb30f',{roughness:.45}),tip=mat('#e79a22',{roughness:.6});
function fry(h=1.9){const g=new THREE.Group(),b=new THREE.Group();g.add(b);box(.3,h,.3,.06,fm,[0,h/2,0],b);box(.29,.1,.29,.04,tip,[0,h-.03,0],b);const f=face(b,{y:h-.42,z:.15,s:.72,gap:.115});const arms=[-1,1].map(k=>{const p=new THREE.Group();p.position.set(k*.15,h-.95,.02);b.add(p);cap(.035,.26,tip,[0,-.17,0],p);return p});const legs=[-1,1].map(k=>{const p=new THREE.Group();p.position.set(k*.08,.02,0);g.add(p);cap(.04,.16,tip,[0,-.13,0],p);sph(.06,tip,[0,-.25,.03],p);return p});scene.add(g);return{g,b,f,arms,legs,h}}
// carton: trapezoid with a scooped front
const BX=.55,BW0=.86,BW1=1.22,BH=1.75,BD=.95;const red=mat('#e8303f',{roughness:.35,side:THREE.DoubleSide}),red2=mat('#c9202f',{roughness:.4,side:THREE.DoubleSide});const carton=new THREE.Group();carton.position.set(BX,0,0);scene.add(carton);
const panel=(top,scoop)=>{const s=new THREE.Shape();s.moveTo(-BW0,0);s.lineTo(BW0,0);s.lineTo(BW1,top);if(scoop)s.quadraticCurveTo(0,top-1.0,-BW1,top);else s.quadraticCurveTo(0,top+.75,-BW1,top);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:30})};
mesh(panel(BH+.45,true),red,[0,0,BD/2],carton);mesh(panel(BH+.55,false),red2,[0,0,-BD/2-.05],carton);
for(const k of[-1,1]){const s=mesh(new THREE.PlaneGeometry(BD,Math.hypot(BH+.45,BW1-BW0)),red2,[k*(BW0+BW1)/2,(BH+.45)/2,0],carton);s.rotation.set(0,Math.PI/2,0);s.rotation.order='ZYX';s.rotation.z=-k*Math.atan2(BW1-BW0,BH+.45)}
{const lab=mesh(new THREE.PlaneGeometry(1.1,.5),mat('#fff',{transparent:true,map:tex(512,232,(c,w,h)=>{c.fillStyle='#ffd23f';c.font='190px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('FRIES',w/2,h/2+8)})}),[0,.66,BD/2+.09],carton);lab.castShadow=false}
// slots inside the box
const R=rng(12);const slots=[];for(let r=0;r<2;r++)for(let i=0;i<5;i++)slots.push({x:-.74+i*.37+(r?.0:.12)*(r?1:1),z:r?.2:-.16,y:(r?.42:.72)+R()*.2,rot:-(-.74+i*.37)*.22});
const crew=slots.map((s,i)=>({...fry(1.85),s,i}));
const last=fry(1.9);const cap2=new THREE.Group();last.b.add(cap2); // the last fry gets a tiny headband so it is easy to follow
mesh(new THREE.TorusGeometry(.2,.045,8,24),mat('#3d7bff'),[0,1.76,0],cap2).rotation.x=Math.PI/2;
// nugget
const nug=new THREE.Group();scene.add(nug);{const G=new THREE.SphereGeometry(.62,64,48),p=G.attributes.position;for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i);const d=1+.05*Math.sin(v.x*9+1)*Math.sin(v.y*8)+.035*Math.sin(v.z*17+v.x*13)+.02*Math.sin(v.y*31+v.x*23);v.multiplyScalar(d);p.setXYZ(i,v.x*1.12,v.y*.82,v.z*.75)}G.computeVertexNormals();mesh(G,mat('#d98a2e',{roughness:.75}),null,nug)}const NF=face(nug,{y:.08,z:.43,s:1.15,gap:.17});
const zz=(window.hud=(c,t,text)=>{if(t>19.3&&t<21.4){const q=nug.position.clone().add(V(.55,.4,.3)).project(cam);const x=(q.x+1)*540,y=(1-q.y)*960;for(let i=0;i<3;i++){const k=((t*.8+i/3)%1);c.globalAlpha=Math.sin(k*Math.PI);text('Z',x+30+k*90+i*8,y-k*170,50+k*40,'#cfe6ff')}c.globalAlpha=1}});
const LX=-1.75,G0=.3; // resting place of the last fry; legs lift it by .3
const arc=(k,a,b,h)=>V(lerp(a.x,b.x,k),lerp(a.y,b.y,k)+4*k*(1-k)*h,lerp(a.z,b.z,k));
const TOP=V(BX-.2,1.6,.1);
// events: which crew members pop out and when they come back
const out1={i:4,t:4.6,to:V(1.95,0,.95),back:6.2},outs=[out1,{i:5,t:8.95,to:V(-1.25,0,1.4),back:10.4},{i:3,t:9.05,to:V(2.05,0,.7),back:10.55},{i:9,t:9.15,to:V(1.5,0,1.7),back:10.7}];
const salt=bursts(scene,[{t:4.6,p:[1.3,2.4,.2],n:14,v:1.4,up:2.6,size:.045,life:.8,g:4},{t:9.0,p:[.6,2.5,.2],n:34,v:2,up:3.4,size:.045,life:1,g:4},{t:14.3,p:[-.35,1.3,.4],n:40,v:2.2,up:3,size:.05,life:.9,g:4},{t:22.5,p:[.6,2.4,.3],n:30,v:1.8,up:3,size:.045,life:.9,g:4},{t:24.8,p:[.5,2.5,.3],n:24,v:1.6,up:2.4,size:.05,life:.8,g:4},{t:29.2,p:[.5,2.6,.3],n:16,v:1.6,up:2,size:.045,life:.8,g:4}],'#fff');
window.AUDIO={music:[['happy',118,1.9,6.8,.75],['happy',124,7,11,.8],['sneaky',112,11.4,13.4,.8],['sneaky',96,17,19.4,.7],['dreamy',84,19.5,21.6,.6,false],['happy',132,24.9,31.6,.95]],ev:[[.05,'chirp',.4],[.35,'whoosh',.5],[.75,'boing',.8],[1.25,'soft',.5],[2.3,'chirp',.35],[2.6,'whoosh',.4],[3.1,'squeak',.4],[3.5,'squeak',.4],[3.9,'squeak',.45],[4.55,'poplow',.8],[4.6,'fall',.3],[5.15,'soft',.5],[5.5,'sad',.4],[6.2,'whoosh',.35],[6.65,'pop',.5],[7.4,'whoosh',.5],[7.9,'squeak',.5],[8.25,'squeak',.5],[8.6,'squeak',.55],[8.95,'poplow',.8],[9.05,'poplow',.8],[9.15,'pop',.8],[9.5,'soft',.5],[9.62,'soft',.5],[9.74,'soft',.5],[10.4,'whoosh',.3],[10.9,'pop',.5],[11.05,'pop',.5],[11.2,'pop',.5],[11.7,'foot',.4],[12.0,'foot',.4],[12.3,'foot',.4],[12.7,'drum',.5],[13.4,'whoosh',.6],...[0,1,2,3,4,5,6].map(i=>[13.45+i*.12,'foot',.6]),[14.3,'thud',1],[14.32,'squeak',.4],[15.3,'soft',.6],[16.0,'chirpdown',.4],[17.0,'roll',.5],[17.7,'creak',.4],[18.4,'squeaklo',.4],[19.45,'pop',.6],[19.6,'bells',.4],[20.3,'hum',.4],[21.8,'drum',.5],[22.45,'poplow',.9],[22.5,'whoosh',.6],[23.15,'thud',.7],[23.6,'chirpdown',.4],[24.15,'whoosh',.5],[24.75,'click',.9],[24.8,'bells',.8],[25.8,'giggle',.5],[27.9,'chirp',.4],[28.5,'whoosh',.4],[29.2,'boing',.8],[29.8,'thud',.6],[30.5,'sad',.4]]};
K.expose(t=>{
 let sq=0,tip2=0; // carton wobble
 for(const[a,d,m]of[[.72,.4,.07],[3.0,1.6,.03],[7.8,1.2,.045],[14.3,.7,.16],[17,2.2,.03],[21.7,.8,.05],[24.75,.35,.05],[29.15,.35,.05]]){const k=t-a;if(k>0&&k<d)tip2+=Math.sin(k*(a==17?22:34))*m*(1-k/d)}
 carton.rotation.z=tip2;const cs=1+(t>3&&t<4.6?Math.sin(t*20)*.012+.02:0)+(t>7.8&&t<8.95?.045*Math.min(1,(t-7.8)*2):0);carton.scale.set(cs,1/cs,cs);
 const nugIn=t<22.4;const inside=clamp((t-24.6)/.2);
 crew.forEach((c,i)=>{const s=c.s;let y=s.y;let x=BX+s.x,z=s.z,rot=s.rot+tip2,sx=1;let ex={open:blink(t,0)&&blink(t+i*.41),look:[clamp((LX-x)*.3,-1,1)*(t<24.6?1:.0),.1],mw:1.2,mh:.5};
  const wig=t>17&&t<19.4?Math.sin(t*24+i)*.05*(i%2?1:-1):0;y+=wig;if(t>19.4&&t<22.4)y+=.34*ease.back(clamp((t-19.4)/.25))*(s.z>0?.0:1);
  if(t>22.7)y-=.04*clamp((t-22.7)/.3);
  if(t>2.9&&t<4.6||t>7.7&&t<9){ex={open:.3,look:[0,0],mw:1.8,mh:.5};x+=Math.sin(t*28+i)*.02}
  if(t>14.3&&t<15.6){y+=Math.abs(Math.sin((t-14.3)*5+i*.5))*.4*Math.max(0,1-(t-14.3)/1.2);ex.open=1.35;ex.mh=1.5}
  if(t>17&&t<19.4)ex={open:1.2,look:[0,-1],mw:1,mh:.8};if(t>19.5&&t<22)ex={open:1.3,look:[clamp((.4-s.x)*1.2,-1,1),-.9],mw:1,mh:1.5};if(t>25)ex={open:.25,look:[0,0],mw:2.2,mh:.9};if(t>27.8)ex={open:blink(t+i*.3),look:[clamp((nug.position.x-x)*.5,-1,1),-.3],mw:1.2,mh:.6};
  c.g.position.set(x,y,z);c.g.rotation.set(0,0,rot);c.arms.forEach((a,k)=>a.rotation.z=(k?1:-1)*.2);c.legs.forEach(l=>l.visible=false);
  const o=outs.find(o=>o.i===i&&t>o.t&&t<o.back+.5);if(o){c.legs.forEach(l=>l.visible=true);const from=V(x,y,z),to=o.to.clone().add(V(0,G0,0));if(t<o.t+.55){const k=(t-o.t)/.55;c.g.position.copy(arc(k,from,to,2.0));c.g.rotation.z=(1-k)*0-Math.sign(o.to.x)*k*6.283;ex={open:1.4,look:[0,0],mw:1.2,mh:1.8}}else if(t<o.back){c.g.position.copy(to);ex={open:.8,look:[-Math.sign(o.to.x),.3],mw:1.4,mh:.3};c.arms.forEach((a,k)=>a.rotation.z=(k?1:-1)*1.1)}else{const k=(t-o.back)/.5;c.g.position.copy(arc(k,to,from,2.2));c.g.rotation.z=Math.sign(o.to.x)*k*6.283+rot*k}}
  c.f.set(ex)});
 // the last fry
 let p=V(LX,G0,.7),rot=0,sc=[1,1],ex={open:blink(t+.4)*1.05,look:[.9,.2],mw:1.2,mh:.5},arm=[.3,-.3],run=0;const rest=V(LX,G0,.7);
 const seq=(a,b,from,to,h,spin=0)=>{const k=clamp((t-a)/(b-a));p=arc(k,from,to,h);rot=spin*k};
 if(t<1.25){if(t<.3)sc=[1+.1*t/.3,1-.16*t/.3];else if(t<.75){seq(.3,.75,rest,V(BX-.25,2.3,.2),1.0);ex={open:1.2,look:[.8,-.5],mw:1.5,mh:1.2}}else{seq(.75,1.25,V(BX-.25,2.3,.2),rest,1.2,6.283);ex={open:1.4,look:[0,0],mw:1.2,mh:1.8}}}
 else if(t<2.55){ex={open:.75,look:[.9,.4],mw:1.5,mh:.25}}
 else if(t<3.0)seq(2.55,3.0,rest,V(BX-.2,2.15,.05),1.0);
 else if(t<6.2){const k=kf(t,[[3,0],[3.3,.25],[3.5,.2],[3.8,.55],[4,.5],[4.55,1,'in']]);p=V(BX-.2+Math.sin(t*26)*.03*(t<4.6?1:0),lerp(2.15,.95,k),.05);ex=t<4.6?{open:.2,look:[0,0],mw:2,mh:.6}:t<5.5?{open:1.1,look:[0,0],mw:2.2,mh:.9}:{open:.9,look:[1,-.2],mw:1.3,mh:.3}}
 else if(t<6.75)seq(6.2,6.75,V(BX-.2,.95,.05),rest,2.2,6.283);
 else if(t<7.3)ex={open:.5,look:[1,.2],mw:1.6,mh:.25};
 else if(t<7.75)seq(7.3,7.75,rest,V(BX-.2,2.4,.05),1.4);
 else if(t<10.75){const k=kf(t,[[7.75,0],[8.1,.4],[8.2,.35],[8.5,.7],[8.6,.65],[8.95,1,'in']]);p=V(BX-.2+Math.sin(t*30)*.04*(t<9?1:0),lerp(2.2,.95,k),.05);ex=t<9?{open:.15,look:[0,0],mw:2.2,mh:.7}:{open:1.3,look:[Math.sin(t*7),-.2],mw:1.1,mh:1.0}}
 else if(t<11.3)seq(10.75,11.3,V(BX-.2,.95,.05),rest,2.4,6.283);
 else if(t<13.4){const k=clamp((t-11.6)/.9);p=V(lerp(LX,-2.95,k),G0,.7);run=t<12.5?1:0;ex={open:.6,look:[1,.1],mw:1.6,mh:.25};if(t>12.6){sc=[1+.05*Math.sin(t*30),1-.05];rot=.16*clamp((t-12.7)/.5)}}
 else if(t<14.3){const k=ease.in(clamp((t-13.4)/.9));p=V(lerp(-2.95,-.62,k),G0,.7*(1-k)+.45*k);rot=-.35;run=2;ex={open:.6,look:[1,0],mw:2,mh:1.2}}
 else if(t<16.9){const k=t-14.3;if(k<.12){p=V(-.6,G0,.45);sc=[.72,1.02];rot=-.1}else{const q=clamp((k-.12)/.8);p=V(lerp(-.6,LX,ease.out(q)),G0+Math.sin(q*Math.PI)*.35-.0,.7);rot=kf(k,[[.12,0],[.9,1.5,'in'],[1.7,1.5],[2.2,0,'back']]);if(rot>.8)p.y=Math.max(p.y-.12*0,G0-.1)}ex=k<1.7?{open:Math.sin(t*16)>0?1.2:.7,look:[Math.sin(t*12),Math.cos(t*12)],mw:1.1,mh:1.2}:{open:1,look:[.9,0],mw:1,mh:.4}}
 else if(t<24.1){ex={open:1.15,look:[1,.1],mw:1,mh:t>19.5&&t<22?1.5:.7};if(t>17&&t<19.4)rot=-.12;if(t>19.5&&t<19.9)p.y+=Math.sin((t-19.5)/.4*Math.PI)*.35;if(t>22.4)ex.look=[-.3,-.3]}
 else if(t<24.75){seq(24.1,24.75,rest,V(BX+.03,.62,.2),2.9);ex={open:1.2,look:[.3,-.6],mw:2,mh:1.4}}
 else{const k=t-24.75;p=V(BX+.03,.62+Math.exp(-k*6)*Math.sin(k*22)*.16,.24);ex=k<2.8?{open:.22,look:[0,0],mw:2.4,mh:1.2}:{open:blink(t),look:[-.8,-.4],mw:1.4,mh:.5}}
 last.g.position.copy(p);last.g.rotation.set(0,0,rot);last.g.scale.set(sc[0],sc[1],sc[0]);last.f.set(ex);const hid=t>3.1&&t<6.2||t>7.9&&t<10.75||t>24.7;last.legs.forEach((l,k)=>{l.visible=!hid;l.rotation.x=run?Math.sin(t*(run>1?34:18)+k*Math.PI)*.9:0;l.rotation.z=run?Math.sin(t*(run>1?34:18)+k*Math.PI)*.8:0});last.arms.forEach((a,k)=>{a.rotation.z=(k?1:-1)*(t<14.3&&t>13.4?1.9:t>24.1&&t<24.75?2.6:.25+Math.sin(t*3+k)*.08)});
 // nugget
 let n=V(BX+.1,-5,0),nr=0,nex={open:.08,look:[0,0],mw:1.2,mh:.5},ns=1;
 if(t>19.35&&t<22.4){const k=ease.back(clamp((t-19.35)/.35));n=V(BX,lerp(1.3,2.72,k)+Math.sin(t*2.4)*.03,.28);ns=1+Math.sin(t*2.4)*.03;nex.mh=.8+Math.sin(t*2.4)*.5;if(t>21.7){n.x+=Math.sin(t*50)*.03;nex={open:1.1,look:[0,0],mw:1,mh:.6}}}
 const nrest=V(-1.85,.5,1.25);
 if(t>=22.4){const k=clamp((t-22.4)/.7);n=arc(k,V(BX,2.7,.28),nrest,1.7);nr=(1-k)*0+k*6.283;nex={open:1.3,look:[0,0],mw:1.2,mh:1.7};if(k>=1){nr=0;const q=Math.exp(-(t-23.1)*7);ns=1-.2*q;nex={open:blink(t+1),look:[.9,.4],mw:1.1,mh:.35}}}
 if(t>28.2){if(t<28.6){ns=1-.18*Math.sin((t-28.2)/.4*Math.PI)}else if(t<29.2){n=arc((t-28.6)/.6,nrest,V(BX-.1,3.05,.3),1.4);nr=-(t-28.6)*2;nex={open:1.2,look:[.6,-.5],mw:1.6,mh:1.4}}else if(t<29.8){const k=(t-29.2)/.6;n=arc(k,V(BX-.1,3.05,.3),nrest,1.2);nr=k*6.283-1.2*(1-k);nex={open:1.4,look:[0,0],mw:1.2,mh:1.8}}else{nr=0;nex={open:.8,look:[.95,.4],mw:1.5,mh:.25}}}
 nug.position.copy(n);nug.rotation.z=nr;nug.scale.set(1/Math.sqrt(ns),ns,1);NF.set(nex);
 salt(t);let am=0;if(t>14.3&&t<14.7)am=.14*(1-(t-14.3)/.4);if(t>17&&t<19.3)am=.02;if(t>22.4&&t<22.6)am=.06;const[sx,sy]=shake(t,am,55);
 const c=kf(t,[[0,[-.35,1.75,9.6]],[2.4,[-.2,1.85,9.8]],[4.4,[.3,2.0,8.8]],[5.2,[.3,1.7,10.4]],[7.2,[0,1.9,10]],[8.8,[.3,2.1,8.6]],[9.4,[.3,1.8,11]],[11.4,[-.5,1.7,10.6]],[13.2,[-1.1,1.6,10.8]],[14.3,[-.4,1.7,9.8]],[15.2,[-.75,1.6,10.6]],[16.6,[-.6,1.6,10.2]],[18.6,[.35,2.0,8.4]],[19.3,[.4,2.2,7.8]],[21.5,[.4,2.3,7.4]],[22.6,[-.2,2.0,10]],[24.1,[-.45,1.8,10]],[25,[.35,1.9,8.6]],[27,[.45,1.9,8.0]],[28.2,[-.4,1.9,10]],[31.6,[-.35,1.75,9.7]]]);
 cam.position.set(c[0]+sx,c[1]+1.1+sy,c[2]);cam.lookAt(c[0]+sx,c[1]+sy,0);
});
