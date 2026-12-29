import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,shake,blink,bursts,starSky} from './common.js';
import {makePip,FOOT,walkPose,stand} from './pipchar.js';import {moon,Y} from './moon.js';import {moonfox} from './moonfox.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:34,env:.35,exposure:1.05,captions:[
 {t0:0,t1:2.4,s:'Pizza to the Moon:\n*30 minutes or free*',size:88},
 {t0:2.8,t1:5.2,s:'And it is *off!*'},
 {t0:5.8,t1:9.0,s:'Pip is\n*definitely* counting'},
 {t0:10.0,t1:12.0,s:'*20 seconds* left',size:108},
 {t0:14.2,t1:15.6,s:'*NOOO*',size:150},
 {t0:16.4,t1:19.2,s:"*Time's up!*\nIt's free!",size:112},
 {t0:20.6,t1:23.2,s:'Where is\nthe *pizza?*'},
 {t0:24.4,t1:27.0,s:'One *pepperoni*',size:112},
 {t0:28.6,t1:34,s:'So Pip ordered\n*for three*',size:108}]});
const {scene,cam,sun,text}=K;scene.background=starSky('#0b1030','#1b2a63','#4a63a8',14);const key=sun([-6,12,9],3,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#b5c8ff','#5b3f86',.9));moon(scene);
const S=.92,H=FOOT*S;const pip=makePip();scene.add(pip.g);const co=makePip({body:'#ffe9c9',accent:'#e8314a',badge:'#ffd23f'});scene.add(co.g);
{const c=new THREE.Group();c.position.set(0,.78,.02);co.head.add(c);const m=mat('#e8314a',{roughness:.6});const d=mesh(new THREE.SphereGeometry(.52,32,16,0,PI*2,0,PI/2),m,[0,-.3,0],c);d.scale.set(1.15,.75,1.1);const b=cyl(.42,.42,.05,m,[0,-.28,.5],c);b.scale.z=.8;sph(.06,mat('#ffd23f'),[0,.1,0],c)}
const fox=moonfox();scene.add(fox.g);
// phone, box, pizza bits
const phone=new THREE.Group();scene.add(phone);box(.34,.6,.06,.04,mat('#20264f',{roughness:.3}),null,phone);box(.28,.5,.02,.01,new THREE.MeshBasicMaterial({map:tex(140,250,(c,w,h)=>{c.fillStyle='#ff6b4a';c.fillRect(0,0,w,h);c.fillStyle='#ffd98a';c.beginPath();c.arc(w/2,95,46,0,7);c.fill();c.fillStyle='#e8314a';for(const[x,y]of[[55,80],[85,78],[70,110]]){c.beginPath();c.arc(x,y,9,0,7);c.fill()}c.fillStyle='#fff';c.fillRect(20,175,100,42)})}),[0,0,.03],phone);
const BX=new THREE.Group();scene.add(BX);const lid=new THREE.Group();{const m=mat('#e9c391',{roughness:.85});box(1.5,.08,1.5,.03,m,[0,.04,0],BX);for(const k of[-1,1]){box(.06,.32,1.5,.02,m,[k*.72,.18,0],BX);box(1.5,.32,.06,.02,m,[0,.18,k*.72],BX)}lid.position.set(0,.35,-.74);BX.add(lid);box(1.52,.06,1.5,.02,m,[0,.03,.74],lid);const lt=mesh(new THREE.PlaneGeometry(1.36,1.36),mat('#fff',{map:tex(512,512,(c,w,h)=>{c.fillStyle='#e9c391';c.fillRect(0,0,w,h);c.strokeStyle='#e8314a';c.lineWidth=18;c.strokeRect(20,20,w-40,h-40);c.fillStyle='#e8314a';c.font='128px Lilita';c.textAlign='center';c.fillText('PIZZA',w/2,210);c.font='58px Lilita';c.fillText('EARTH TO MOON',w/2,300);c.beginPath();c.arc(w/2,390,54,0,7);c.fill()}),roughness:.85}),[0,.063,.74],lid);lt.rotation.x=-PI/2}
const pep=new THREE.Group();scene.add(pep);{const c=cyl(.2,.2,.045,mat('#d6322f',{roughness:.45}),null,pep);c.rotation.x=PI/2;for(const[x,y]of[[-.07,.05],[.08,.02],[0,-.09]]){const s=cyl(.03,.03,.05,mat('#ff7d6a'),[x,y,.001],pep);s.rotation.x=PI/2}}
const sauce=[-1,1].map(k=>{const s=sph(.07,mat('#e23a2a',{roughness:.3}),[k*.2,-.16,.3],fox.head);s.scale.set(1.3,.8,.5);return s});
// rocket
const mkRocket=()=>{const g=new THREE.Group();const b=cap(.55,1.1,mat('#fff4e2',{roughness:.35}),[0,1.5,0],g),r=mat('#e8314a',{roughness:.4});mesh(new THREE.ConeGeometry(.42,.7,32),r,[0,2.75,0],g);for(let i=0;i<3;i++){const a=i*PI*2/3+.5;const f=box(.12,.7,.5,.05,r,[Math.cos(a)*.55,.75,Math.sin(a)*.55],g);f.rotation.y=-a+PI/2}const w=cyl(.24,.24,.1,mat('#7fd3ff',{roughness:.1}),[0,1.85,.52],g);w.rotation.x=PI/2;const f=mesh(new THREE.ConeGeometry(.32,1.1,20),new THREE.MeshBasicMaterial({color:'#ffb52e'}),[0,.15,0],g);f.rotation.x=PI;f.castShadow=false;scene.add(g);g.userData.f=f;return g};const rk=mkRocket();
const EARTH=V(4.4,6.6,-20),LAND=V(2.3,Y(2.3,-11),-11);
const rp=t=>{const k=ease.io(clamp((t-2.7)/7.0));const a=EARTH.clone().add(V(-1.4,1.0,1.2)),b=V(-5,8.2,-17),c=V(-1.5,7.5,-13);if(k<.55){const q=k/.55;return a.lerp(b,q).add(V(0,Math.sin(q*PI*2)*.7,0))}const q=(k-.55)/.45;const m=b.clone().lerp(c.clone().setY(9.4),q),n=c.clone().setY(9.4).lerp(LAND,q);return m.lerp(n,q)};
const trail=bursts(scene,Array.from({length:46},(_,i)=>{const t=2.8+i*.15,p=rp(t);return{t,p:[p.x,p.y,p.z],n:4,v:.25,up:.2,size:.11,life:1.5,g:0}}),'#ffe6bd',{emissive:'#ffb75a',emissiveIntensity:.5});
const TR=14.0,SL=15.45;const run=[[10.6,LAND.x-.6,-10],[14.0,1.55,-1.5]];
const dust=bursts(scene,[{t:9.7,p:[LAND.x,LAND.y,-10.5],n:40,v:2.4,up:1.2,size:.2,life:1.1},...Array.from({length:22},(_,i)=>{const t=10.7+i*.15,k=(t-10.6)/3.4;const x=lerp(run[0][1],run[1][1],k),z=lerp(run[0][2],run[1][2],k);return{t,p:[x,Y(x,z)+.05,z],n:6,v:.7,up:.7,size:.09,life:.6}}),{t:14.5,p:[1.5,Y(1.5,-.3)+.1,-.1],n:40,v:1.7,up:1.4,size:.13,life:.9},{t:15.1,p:[.2,.1,1.5],n:16,v:1,up:.6,size:.08,life:.5}],'#e2d8ff');
const conf=bursts(scene,[{t:16.45,p:[-.9,2.4,.4],n:70,v:3,up:3.4,size:.06,life:1.7,g:1.2}],'#ffd23f',{emissive:'#ffb52e',emissiveIntensity:.5});
const rock=mesh(new THREE.IcosahedronGeometry(.26,1),mat('#9686c6',{roughness:.95,flatShading:true}),[1.5,Y(1.5,-1.25)+.1,-1.25],scene);
const secs=t=>t<.35?1800:t<9.6?lerp(1800,24,ease.io(clamp((t-.35)/9.25))):t<10.2?lerp(24,20,(t-9.6)/.6):t<14?lerp(20,3,(t-10.2)/3.8):t<16.2?lerp(3,0,(t-14)/2.2):0;
window.hud=(c,t)=>{let s=null,al=0;if(t<19.4)s=Math.ceil(secs(t)-1e-6);if(t>28.4){s=Math.ceil(1800-Math.max(0,t-29.2)*13)}if(s===null)return;const p=t<.35?ease.back(clamp(t/.3)):t>28.4&&t<29?ease.back(clamp((t-28.4)/.35)):1;const red=s<=20,done=t>16.2&&t<19.4;c.save();c.translate(540,1480);const pu=done?1+.06*Math.sin(t*22):red?1+.05*Math.max(0,Math.sin(t*2*PI*1.2)):1;c.scale(Math.max(.01,p*pu),Math.max(.01,p*pu));c.fillStyle='rgba(14,18,44,.88)';c.strokeStyle=red?'#ff4f5f':'#ffd23f';c.lineWidth=12;c.beginPath();c.roundRect(-230,-92,460,184,50);c.fill();c.stroke();c.fillStyle=red?'#ff6672':'#ffd23f';c.font='138px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`,0,8);c.restore()};
window.AUDIO={music:[['happy',122,0,2.6,.75],['chase',126,2.8,9.6,.65],['chase',150,10.0,13.9,.9],['happy',128,16.4,19.4,.95],['sneaky',96,20.4,26.8,.75],['happy',120,28.4,34,.95]],ev:[[.05,'click',.8],[.3,'bellhi',.6],[.6,'chirp',.5],[2.7,'whooshlong',.8],[4.2,'whoosh',.3],...Array.from({length:10},(_,i)=>[5.8+i*.38,'click',.35]),[6.0,'foot',.4],[6.6,'foot',.4],[7.2,'foot',.4],[8.7,'whooshlong',.6],[9.7,'thud',1],[10.0,'bell',.5],...Array.from({length:17},(_,i)=>[10.7+i*.2,'foot',.3+.02*i]),[11,'click',.5],[12,'click',.6],[13,'click',.7],[14.0,'squeak',.7],[14.1,'whooshlong',.6],[14.5,'thud',.9],[15.05,'thud',.6],[15.1,'roll',.4],[16.2,'bell',.9],[16.25,'poplow',.6],[16.45,'bells',.8],[16.5,'chirp',.6],[18.2,'sad',.4],[20.0,'creak',.8],[20.4,'poplow',.6],[21.0,'crunch',.5],[21.5,'crunch',.5],[22.0,'crunch',.4],[23.4,'boing',.45],[24.2,'pop',.6],[24.3,'bellhi',.5],[26.0,'chirpdown',.4],[27.6,'whoosh',.4],[28.4,'click',.8],[28.6,'bellhi',.6],[29.6,'giggle',.5],[31.5,'chirp',.4],[32.4,'squeak',.25]]};
K.expose(t=>{trail(t);dust(t);conf(t);const end=t>=27.6;
 // Pip
 stand(pip,t);let px=-.9,pz=0,py=0,ry=.15,e=[blink(t+.6),1.7,.6,0,0];
 if(t<2.5){pip.aR.rotation.set(-1.5,0,.25);e=[1.05,2.1,t<.3?1.2:.9,.5,-.4];py=t<.7?Math.sin(clamp(t/.6)*PI)*.3:0}
 else if(t<5.4){ry=.6;e=[1.12,1.6,1,.6,.8]}
 else if(t<9.4){ry=.1;const f=Math.max(0,Math.sin(t*10));pip.lR.rotation.x=-.35*f;pip.aL.rotation.set(-1.4,0,.5);e=[t%2<1?.75:1,1.1,.3,t%2<1?-.5:.6,t%2<1?-.7:.5]}
 else if(t<14){ry=.85;e=[1.12,1.3,1.0,.9,0];py=Math.abs(Math.sin(t*9))*.05}
 else if(t<16.2){ry=.7;e=[1.12,1.2,1.4,.6,-.5];pip.aL.rotation.set(0,0,-2);pip.aR.rotation.set(0,0,2)}
 else if(t<19.2){py=Math.abs(Math.sin((t-16.2)*6))*.35;pip.aL.rotation.set(0,0,-2.5+Math.sin(t*12)*.25);pip.aR.rotation.set(0,0,2.5-Math.sin(t*12)*.25);e=[1,2.5,1.3,0,0]}
 else if(t<27.6){ry=.55;e=t<20.4?[1,2.2,.8,.5,-.7]:t<23.4?[1.12,1.1,1.3,.5,-.6]:t<24.6?[.6,1.4,.3,.6,-.5]:t<26?[1,1,.6,.6,-.3]:[blink(t),1.2,.4,1,.1];if(t>19.6&&t<20.3)pip.aR.rotation.set(-1.2,0,.3);if(t>24.3){pip.aR.rotation.set(-1.25,0,.2)}}
 else{px=-1.2;pz=.2;ry=.15;e=[blink(t),2.3,1,.35,t>29.8?.8:0];if(t<29.6)pip.aR.rotation.set(-1.5,0,.25);py=0}
 const sit=t>=29.6?ease.io(clamp((t-29.6)/.5)):0;const g=pip.g;g.scale.setScalar(S);if(sit){pip.lL.rotation.x=-1.45*sit;pip.lR.rotation.x=-1.45*sit;py=-.34*sit}g.position.set(px,Y(px,pz)+H+py,pz);g.rotation.set(0,ry,0);pip.expr(...e);g.updateMatrixWorld(true);
 phone.visible=t<2.6||(t>28.1&&t<29.7);phone.position.copy(g.localToWorld(V(.62,.22,.85)));phone.rotation.set(-.25,ry-.35,0);
 // rocket
 rk.visible=t>2.7;const p=rp(t),q=rp(t+.05);const lk=t<9.6;rk.position.copy(p);const far=lerp(.16,1,clamp((t-2.7)/6.6));rk.scale.setScalar(far);if(lk){const d=q.clone().sub(p);if(d.length()>1e-4){const up=t>7.6?1-clamp((t-7.6)/1.2):1;const v=d.normalize().multiplyScalar(up).add(V(0,1-up,0)).normalize();rk.quaternion.setFromUnitVectors(V(0,1,0),v)}}else rk.rotation.set(0,0,.05);rk.userData.f.visible=lk;rk.userData.f.scale.y=1+.3*Math.sin(t*60);
 // courier
 co.g.visible=t>10.2;stand(co,t);{let x,z,yy=0,rx=0,yaw=0,ce=[1.12,1.3,1,0,0];const k=clamp((t-10.6)/3.4);x=lerp(run[0][1],run[1][1],k);z=lerp(run[0][2],run[1][2],k);if(t<TR){const b=walkPose(co,t*17,1.15);yy=b*S;yaw=-.12;co.aL.rotation.set(-1.4,0,.25);co.aR.rotation.set(-1.4,0,-.25);rx=.14}
  else{const u=clamp((t-TR)/.5);x=lerp(1.55,1.4,u);z=lerp(-1.5,.1,u);yy=Math.sin(u*PI)*.55;rx=lerp(.14,PI/2,u);co.aL.rotation.set(-2.9,0,0);co.aR.rotation.set(-2.9,0,0);ce=[1.12,1.4,1.4,0,.3];if(t>17.2){const v=ease.io(clamp((t-17.2)/.6));rx=lerp(PI/2,0,v);co.lL.rotation.x=co.lR.rotation.x=-1.45*v;co.aL.rotation.set(-2.9*(1-v),0,0);co.aR.rotation.set(-2.9*(1-v),0,0);yy=-.34*v;ce=[.55,1.3,.3,-.4,-.8];yaw=-.35*v}}
  if(t>14.5&&t<17.2)yy=-.62;if(t>=14.5&&t<17.2+.6){const v=ease.io(clamp((t-17.2)/.6));yy=lerp(-.62,-.34,v)}
  if(t>=26){ce=[blink(t+1),1.2,.4,-.8,0]}if(end){x=1.25;z=.1;yaw=-.15;ce=[blink(t+1.2),2.1,.8,-.2,t>29.8?.8:0];co.aL.rotation.set(0,0,0);co.aR.rotation.set(0,0,0)}
  co.g.scale.setScalar(S);co.g.position.set(x,Y(x,z)+H+yy,z);co.g.rotation.set(rx,yaw,0);co.expr(...ce);co.g.updateMatrixWorld(true)}
 // box
 BX.visible=t>10.2&&!end;{let P,rz=0,rx=0;const hold=co.g.localToWorld(V(0,-.15,1.15));const sit=V(.42,Y(.42,1.05)+.04,1.05);if(t<TR+.08){P=hold;rz=Math.sin(t*17)*.06}else{const k=clamp((t-TR-.08)/.95);const st=V(1.5,1.35,-.4);P=st.clone().lerp(sit.clone().add(V(.7,0,-.1)),k);P.y+=Math.sin(k*PI)*2.0;rx=k*PI*2;rz=Math.sin(k*PI)*.4;if(t>SL-.4){const s=ease.out(clamp((t-SL+.4)/.8));P=sit.clone().add(V(.7,0,-.1)).lerp(sit,s);rx=0;rz=0}}
  if(t>19.4&&t<20.2)rz=Math.sin(t*45)*.03;BX.position.copy(P);BX.rotation.set(rx,t<TR?0:-.15*clamp((t-15)/1),rz)}
 lid.rotation.x=-2.0*ease.back(clamp((t-20.0)/.4));
 // fox in the box
 const f=fox;f.g.visible=t>19.9;{const up=ease.back(clamp((t-20.05)/.45));const bx=BX.position;let x=bx.x,z=bx.z-.05,y=lerp(-.95,-.22,up),fy=-.2,sc=.95;const chew=t>20.6&&t<23.2;f.head.rotation.set(chew?Math.sin(t*16)*.07:0,t>24&&t<26?-.45:0,chew?Math.sin(t*8)*.08:0);f.tail.rotation.set(0,Math.sin(t*9)*.5,0);f.legs.forEach(l=>l.rotation.x=0);if(end){x=0;z=.75;y=0;fy=.05;sc=1.0;f.head.rotation.set(t>29.8?-.25:0,0,Math.sin(t*2)*.08)}f.g.position.set(x,Y(x,z)+y,z);f.g.scale.setScalar(sc);f.g.rotation.y=fy;f.F.set({open:chew?.5:blink(t+1.3)*1.1,look:end?[0,t>29.8?.8:0]:t>23.4?[-.8,.3]:[0,0]});sauce.forEach((s,i)=>{const c=chew?1+.7*Math.max(0,Math.sin(t*16+i*PI)):1;s.visible=!end;s.scale.set(1.3*c,.8*c,.5*c)});f.g.updateMatrixWorld(true)}
 pep.visible=t>24.1&&t<27.6;{const a=f.head.localToWorld(V(0,-.12,.72)),b=g.localToWorld(V(.62,.3,.85));pep.position.lerpVectors(a,b,ease.io(clamp((t-24.5)/.6)));pep.position.y+=Math.sin(clamp((t-24.5)/.6)*PI)*.3;pep.rotation.set(0,.2,t*1.0);pep.scale.setScalar(ease.back(clamp((t-24.1)/.25))*1.1)}
 const c=kf(t,[[0,[-.5,1.9,5.6]],[2.3,[-.4,2.0,6.6]],[3.3,[.6,2.6,9.4]],[5.4,[.4,2.6,9.4]],[6.2,[-.7,1.9,6.8]],[8.6,[-.7,1.9,6.5]],[9.5,[.6,2.3,9.0]],[13.6,[.5,2.1,8.2]],[15,[.45,2.1,8.6]],[16.3,[0,2.0,8.6]],[19.2,[.1,2.0,8.2]],[20,[.15,2.1,7.7]],[23.6,[.15,2.0,7.3]],[25.5,[.15,2.0,7.7]],[27.5,[.2,2.0,8]],[27.61,[0,1.9,8.0]],[34,[0,1.9,8.8]]]);const l=kf(t,[[0,[-.6,1.5,0]],[2.3,[-.5,1.5,0]],[3.3,[.6,2.9,-3]],[5.4,[.4,2.9,-3]],[6.2,[-.7,1.35,0]],[8.6,[-.7,1.35,0]],[9.5,[.6,1.9,-3]],[13.6,[.45,1.5,-1]],[15,[.4,1.3,0]],[19.2,[.1,1.35,0]],[20,[.15,1.2,0]],[23.6,[.15,1.2,0]],[27.5,[.2,1.2,0]],[27.61,[0,1.4,0]],[34,[0,1.9,0]]]);
 const[sx,sy]=shake(t,(t>9.7&&t<10)||(t>14.5&&t<14.7)?.06:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
