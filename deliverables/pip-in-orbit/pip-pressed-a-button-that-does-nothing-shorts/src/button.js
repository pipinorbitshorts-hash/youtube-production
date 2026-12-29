import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex,blink,face} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,track,FOOT,teal,coral,cream,orange,yellow,grey} from './pipkit.js';
const D=34;
// every press of the button; the town outside switches on each one
const P=[.12,3.6,5.6];for(let t=8.6;t<12.3;t+=.21)P.push(+t.toFixed(3));const T0=12.6;for(let t=T0;t<21.0;t+=.42)P.push(+t.toFixed(3));const NP=P.length,LAST=30.0;
const count=t=>P.filter(x=>x<=t).length+(t>=LAST?1:0);const since=t=>{let s=9;for(const x of P)if(x<=t)s=t-x;return s};const lit=t=>P.filter(x=>x>=T0&&x<=t).length%2===0;
const K=setup({dur:D,env:.4,exposure:1.05,captions:[
 {t0:.4,t1:3.0,y:385,s:'This button does\n*nothing*'},{t0:3.6,t1:5.4,s:'Still *nothing*'},{t0:5.6,t1:8,s:'*Nothing* at all'},{t0:8.8,t1:12.3,y:385,s:'Great *drum*,\nthough'},{t0:12.7,t1:15.4,y:385,s:'Meanwhile,\n*outside*'},{t0:22.3,t1:24,s:'Pip finally looked'},{t0:25.0,t1:28.2,s:'*Oh.*',size:150},{t0:28.6,t1:29.9,s:'*Hands off.*'},{t0:30.1,t1:31.3,s:'*Click.*',size:140},{t0:31.7,t1:34,s:'The *other* button'}]});
const{scene,cam,sun}=K;const skyT=sky('#070a20','#141a48','#2b2a6a',31);scene.background=skyT;
const key=sun([-4,8,9],2.6,'#fff0d8',8);const hemi=new THREE.HemisphereLight('#bcd0ff','#4a3060',1);scene.add(hemi);
// ---- cockpit
const A=new THREE.Group();scene.add(A);const wallM=mat('#5d6fb5',{roughness:.7}),panel=mat('#7486cc',{roughness:.6});
const WY=3.35,WR=1.45;{const sh=new THREE.Shape();sh.moveTo(-6,-1);sh.lineTo(6,-1);sh.lineTo(6,9);sh.lineTo(-6,9);const h=new THREE.Path();h.absarc(0,WY,WR,0,Math.PI*2);sh.holes.push(h);const w=mesh(new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:false,curveSegments:64}),wallM,[0,0,-2.2],A);mesh(new THREE.TorusGeometry(WR+.04,.14,20,80),cream,[0,WY,-1.95],A);for(let i=0;i<10;i++)sph(.055,grey,[Math.cos(i*.628)*(WR+.05),WY+Math.sin(i*.628)*(WR+.05),-1.8],A)
 for(const x of[-2.35,2.35]){box(.8,1.5,.14,.12,panel,[x,4.6,-1.95],A);for(let i=0;i<6;i++)sph(.09,mat(['#ffd23f','#5ff0c0','#ff6b4a'][i%3]),[x-.2+(i%2)*.4,5.05-Math.floor(i/2)*.42,-1.85],A).scale.z=.5}
 const f=box(12,.2,7,.05,mat('#3b437c',{roughness:.8}),[0,-.1,.8],A);const pipe=cyl(.1,.1,12,coral,[0,5.75,-1.85],A);pipe.rotation.z=Math.PI/2;const pipe2=cyl(.07,.07,12,teal,[0,6.05,-1.85],A);pipe2.rotation.z=Math.PI/2}
// blind
const blind=new THREE.Group();blind.position.set(0,WY+WR,-1.98);A.add(blind);const bl=mesh(new THREE.CircleGeometry(WR,64),mat('#ffcf8a',{map:tex(512,512,(c,w,h)=>{c.fillStyle='#ffb35c';c.fillRect(0,0,w,h);c.fillStyle='#ffcb85';for(let i=0;i<8;i+=2)c.fillRect(0,i*64,w,64);c.fillStyle='#ff6b4a';for(let i=0;i<5;i++)for(let j=0;j<5;j++){c.beginPath();c.arc(55+i*100+(j%2)*50,50+j*104,13,0,7);c.fill()}}),side:THREE.DoubleSide}),[0,-WR,0],blind);const cord=new THREE.Group();A.add(cord);cyl(.015,.015,1,cream,[0,-.5,0],cord);sph(.08,coral,[0,-1.02,0],cord);cord.position.set(.0,WY-.75,-1.85);
// view through the window: dark world whose lights spell a message
const msg=tex(1024,1024,(c,w,h)=>{const g=c.createRadialGradient(420,380,60,512,512,512);g.addColorStop(0,'#33407e');g.addColorStop(1,'#10143a');c.fillStyle=g;c.beginPath();c.arc(512,512,505,0,7);c.fill();const o=document.createElement('canvas');o.width=128;o.height=128;const q=o.getContext('2d');q.fillStyle='#fff';q.font='27px Lilita';q.textAlign='center';q.fillText('PLEASE',64,60);q.fillText('STOP',64,90);const d=q.getImageData(0,0,128,128).data;const R=rng(3);for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2)if(d[(y*128+x)*4+3]>120){c.fillStyle=['#ffe27a','#fff3c0','#ffc34d'][Math.floor(R()*3)];c.shadowColor='#ffb52e';c.shadowBlur=10;c.beginPath();c.arc(x*8+4,y*8+4,6.6,0,7);c.fill()}});
const world=mesh(new THREE.CircleGeometry(1.75,64),new THREE.MeshBasicMaterial({map:msg,transparent:true,toneMapped:false}),[0,WY,-3.2],A);world.castShadow=false;
const disco=new THREE.InstancedMesh(new THREE.CircleGeometry(1,14),new THREE.MeshBasicMaterial({toneMapped:false}),90);A.add(disco);const R=rng(12),dr=[...Array(90)].map((_,i)=>{const a=R()*6.28,r=Math.sqrt(R())*1.6;disco.setColorAt(i,new THREE.Color(['#ff5db1','#5ff0ff','#ffe27a','#8dff7a','#c08bff'][i%5]));return[Math.cos(a)*r,Math.sin(a)*r,R()]});
// console and the button
const con=new THREE.Group();con.position.set(0,-.12,1.85);A.add(con);box(2.9,1.05,1.0,.18,cream,[0,.52,0],con);box(3.0,.12,1.08,.05,teal,[0,.98,0],con);for(const k of[-1,1]){for(let i=0;i<3;i++){const b=sph(.09,mat(['#ffd23f','#5ff0c0','#ff8fb0'][i]),[k*(.75+i*.24),.62,.5],con);b.scale.z=.4}}
const base=cyl(.52,.6,.16,mat('#ffd23f'),[0,1.1,0],con);const btn=new THREE.Group();btn.position.set(0,1.18,0);con.add(btn);const rm=mat('#ff2f45',{roughness:.2});cyl(.4,.42,.26,rm,[0,.1,0],btn);const dome=sph(.4,rm,[0,.22,0],btn);dome.scale.y=.38;
const b2=new THREE.Group();b2.position.set(1.72,1.15,-1.95);A.add(b2);{const q=cyl(.3,.3,.1,yellow,[0,0,0],b2);q.rotation.x=Math.PI/2;const z=cyl(.2,.2,.16,mat('#27d07c',{roughness:.2}),[0,0,.12],b2);z.rotation.x=Math.PI/2;b2.z=z}
box(2.3,.62,1.5,.1,mat('#ff9f5c'),[0,.31,.3],A);const pip=makePip();A.add(pip.g);
const poof=bursts(A,[{t:.12,pos:[0,1.4,2.0],s:.8,v:.8},{t:LAST,pos:[1.72,1.2,-1.6],s:.8,v:.8}],{size:.09,speed:2.4,life:.5,grav:-2});
// ---- the town
const B=new THREE.Group();scene.add(B);const GR=13,gc=V(0,-GR,0);const ground=mesh(new THREE.SphereGeometry(GR,96,64),mat('#3f8f7a',{roughness:.95}),gc.toArray(),B);ground.castShadow=false;
const winM=new THREE.MeshBasicMaterial({color:'#ffd766',toneMapped:false}),bulbM=new THREE.MeshBasicMaterial({color:'#fff0b0',toneMapped:false});
const place=(a,z,g)=>{const n=V(Math.sin(a),Math.cos(a),0);g.position.copy(gc).addScaledVector(n,Math.sqrt(GR*GR-z*z));g.position.z=z;g.rotation.z=-a;B.add(g);return g};
const house=(c1,c2,s)=>{const g=new THREE.Group();box(1.0,1.15,.9,.08,mat(c1),[0,.55,0],g);const r=mesh(new THREE.ConeGeometry(.88,.75,4),mat(c2),[0,1.48,0],g);r.rotation.y=Math.PI/4;for(const x of[-.24,.24])box(.26,.32,.04,.04,winM,[x,.75,.45],g).castShadow=false;box(.28,.45,.05,.05,mat('#6a4030'),[0,.23,.45],g);g.scale.setScalar(s);return g};
[['#ff9d8a','#7a3fc0',-.40],['#8ad0ff','#d0446a',-.27],['#ffd98a','#2f8f8a',-.145],['#c7a2ff','#e0703a',.03],['#9af0c0','#5a4fd0',.15],['#ff9fcb','#2f7fd0',.27],['#ffe49a','#a0407a',.40]].forEach(([a,b,x],i)=>place(x,-2.4-(i%2)*.9,house(a,b,1.15+.25*(i%3))));
const lamps=[];const lampPost=(a,z)=>{const g=new THREE.Group();cyl(.05,.07,2.0,grey,[0,1,0],g);sph(.17,bulbM,[0,2.08,0],g).castShadow=false;cyl(.13,.2,.1,coral,[0,2.24,0],g);const l=new THREE.PointLight('#ffcf7a',0,6,1.5);l.position.y=2.0;l.position.z=.3;g.add(l);lamps.push(l);place(a,z,g);return g};lampPost(-.21,-.2);const L2=lampPost(.065,.1);lampPost(.27,-.2);
function alien(col,s=1){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const m=mat(col,{roughness:.5});cap(.33,.35,m,[0,.55,0],b);for(const k of[-1,1]){const a=cyl(.02,.02,.25,m,[k*.13,1.12,0],b);a.rotation.z=-k*.3;sph(.06,m,[k*.17,1.25,0],b);sph(.11,m,[k*.15,.08,.05],g)}const f=face(b,{s:.95,y:.72,z:.3,gap:.13});const arm=k=>{const p=new THREE.Group();p.position.set(k*.31,.55,.02);b.add(p);cap(.065,.2,m,[0,-.15,0],p);return p};const o={g,b,f,l:arm(-1),r:arm(1)};g.scale.setScalar(s);return o}
// family with soup
const fam=new THREE.Group();place(-.285,.5,fam);cyl(.62,.55,.08,mat('#c98f55'),[0,.62,.25],fam);cyl(.07,.1,.6,mat('#a06f40'),[0,.3,.25],fam);const f1=alien('#ff8a5c',.95),f2=alien('#5cc8ff',.72);f1.g.position.set(-.78,0,.05);f2.g.position.set(.76,0,.05);f1.g.rotation.y=.55;f2.g.rotation.y=-.55;fam.add(f1.g,f2.g);for(const x of[-.27,.27]){const b=mesh(new THREE.SphereGeometry(.17,24,16,0,7,1.57,1.57),mat('#fff',{side:THREE.DoubleSide}),[x,.83,.3],fam);cyl(.155,.155,.02,mat('#ff7a3c'),[x,.8,.3],fam)}
const splat=[f1,f2].map(o=>{const m=sph(.2,mat('#ff7a3c',{roughness:.3}),[0,.98,.2],o.b);m.scale.set(1.2,.6,.8);m.visible=false;return m});
// walker, dancer, neighbours
const wk=alien('#b78bff',1),dn=alien('#ffd23f',1),n1=alien('#ff8fc0',.8),n2=alien('#7be08a',.85);[wk,dn,n1,n2].forEach(o=>B.add(o.g));const put=(o,a,z)=>{const n=V(Math.sin(a),Math.cos(a),0);o.g.position.copy(gc).addScaledVector(n,Math.sqrt(GR*GR-z*z));o.g.position.z=z;o.g.rotation.z=-a};
const nodes=bursts(B,[{t:16.62,pos:[.8,1.15,.5]}],{size:.08,speed:2.2,life:.7,grav:-1});
window.hud=(c,t,text)=>{const n=count(t),s=since(t),k=1+.35*Math.max(0,1-(t>=LAST?t-LAST:s)/.18);if(t>31.3)return;c.save();c.translate(540,135);c.scale(k,k);c.fillStyle='rgba(15,14,35,.85)';c.beginPath();c.roundRect(-85,-62,170,124,62);c.fill();c.strokeStyle='#ff4d5e';c.lineWidth=9;c.stroke();c.fillStyle='#fff';c.font='88px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(n,0,5);c.restore()};
const M=new THREE.Matrix4(),Q=new THREE.Quaternion();
K.expose(t=>{
 const out=seg(t,12.5,21.6);A.visible=!out;B.visible=out;const s=since(t);poof(t);nodes(t);
 if(!out){
  scene.background=skyT;key.intensity=t>31.3?2.0:2.6;hemi.intensity=1;hemi.color.set(t>30.4?['#ff9ad8','#9af0ff','#ffe9a0','#b8a0ff'][Math.floor((t-30.4)/.48)%4]:'#bcd0ff');
  const press=t<12.5?Math.max(0,1-s/.16):0;btn.position.y=1.18-.13*press;btn.scale.set(1+.06*press,1,1+.06*press);b2.z.position.z=.12-.08*clamp(1-Math.abs(t-LAST-.1)/.25);
  // Pip
  const pz=kf(t,[[0,.86],[21.8,.86],[22.3,.1],[27.6,.0],[28.3,.45],[28.8,.3],[29.95,-1.05],[34,-.75]]),px=kf(t,[[0,0],[21.8,0],[22.3,-.2],[27.6,-.2],[28.3,-.1],[28.8,0],[29.95,1.6],[30.6,1.6],[31.3,.45]]);
  pip.g.position.set(px,FOOT+.62*kf(t,[[0,1],[28.9,1],[29.2,0,'in']]),pz);pip.g.rotation.set(0,kf(t,[[0,0],[21.7,0],[22.2,2.75],[27.4,2.75],[27.7,0,'back'],[34,0]]),0);
  pip.act(t,[[0,'hold'],[.6,'hips'],[1.8,'think'],[3.3,'cheer'],[3.55,'hold',.08],[4.2,'hips'],[5.2,'cheer'],[5.55,'hold',.08],[6.3,'think'],[7.6,'hips'],[8.4,'hold'],[12.4,'hold'],[21.6,'idle'],[22.4,'pointUp'],[23.0,'idle'],[24.6,'recoil'],[25.6,'sad'],[27.6,'recoil'],[28.5,'cheer'],[30.05,'recoil'],[31.4,'idle']],
   [[0,'grin'],[.5,'flat'],[1.8,'left'],[2.5,'right'],[3.4,'grin'],[4.0,'flat'],[5.3,'squint'],[6.0,'flat'],[6.6,'down'],[7.6,'squint'],[8.5,'grin'],[10.4,'happy'],[21.6,'ok'],[24.4,'shock'],[27.6,'scream'],[28.4,'sad'],[29.0,'shock'],[30.05,'scream'],[31.5,'left'],[32.4,'happy']],{d:.16});
  if(t<.4||seg(t,3.55,4)||seg(t,5.55,6)){pip.aR.rotation.x=-1.35+(1-press)*-.5;pip.core.rotation.x=.12*press}
  if(seg(t,8.4,12.5)){const n=count(t)%2;pip.aL.rotation.x=-1.25-(n?.0:.75*(1-press*.4));pip.aR.rotation.x=-1.25-(n?.75*(1-press*.4):0);pip.head.rotation.z=Math.sin((t-8.6)/.21*Math.PI/2)*.16;pip.core.position.y=Math.abs(Math.sin((t-8.6)/.21*Math.PI/2))*.07;pip.core.rotation.z=Math.sin((t-8.6)/.21*Math.PI/4)*.09}else pip.core.position.y=0;
  if(t>32){const b=(t-32)*Math.PI/.48;pip.core.position.y=Math.abs(Math.sin(b))*.16;pip.core.rotation.z=Math.sin(b)*.16;pip.aL.rotation.set(0,0,-1.5-Math.sin(b)*.6);pip.aR.rotation.set(0,0,1.5-Math.sin(b)*.6);pip.head.rotation.z=-Math.sin(b)*.15}
  const up=smooth(t,22.9,23.5,'back');blind.scale.y=Math.max(.03,1-up);cord.position.y=WY-.75+(t>22.5?-.12*bump(t,22.6,.35):0)+up*.0;cord.visible=t<23;blind.visible=up<.95;
  const party=t>=LAST+.35;world.material.color.setScalar(party?.12:1);disco.visible=party;if(party)for(let i=0;i<90;i++){const d=dr[i],q=.05+.06*Math.max(0,Math.sin(t*6.5+d[2]*20));M.compose(V(d[0],WY+d[1],-3.15),Q,V(q,q,q));disco.setMatrixAt(i,M)}disco.instanceMatrix.needsUpdate=true;world.position.y=WY+(party?Math.abs(Math.sin((t-LAST)*Math.PI/.48))*.12:0);
  const cp=kf(t,[[0,[0,3.0,7.6]],[.6,[0,3.1,8.3],'out'],[3.5,[0,3.1,8.0]],[8.4,[0,3.1,7.8]],[12.5,[0,2.95,6.9]],[12.6,[0,3.1,8.6]],[21.7,[0,3.1,8.6]],[23.4,[0,3.2,7.9]],[24.4,[0,3.3,6.4]],[27.3,[0,3.3,6.2]],[27.8,[0,3.0,8.2]],[34,[.15,3.0,7.7]]]);const cy=kf(t,[[0,2.35],[.6,2.6],[12.5,2.5],[21.7,2.7],[23.4,2.9],[24.4,3.0],[27.3,3.0],[27.8,2.6],[34,2.6]]);
  const[ax,ay]=shake(t,.05*press*(t<8?1.4:.4)+(t>LAST?.08*Math.exp(-(t-LAST)*7):0),55);cam.position.set(cp[0]+ax,cp[1]+ay,cp[2]);cam.lookAt(ax*.5+cp[0],cy+ay*.5,0);
 }else{
  scene.background=skyT;const on=lit(t);const k=clamp(s/.05);winM.color.set(on?'#ffd766':'#2a2f5a');bulbM.color.set(on?'#fff0b0':'#565a78');lamps.forEach(l=>l.intensity=on?9:0);key.intensity=on?1.35:.75;hemi.intensity=on?.75:.5;hemi.color.set('#bcd0ff');
  const beat=(t-T0)/.42*Math.PI;
  // soup: each time the lights go, a spoonful misses
  const jolt=.08*Math.max(0,1-s/.15);[f1,f2].forEach((o,i)=>{o.b.position.y=jolt;o.b.rotation.x=on?.18*Math.abs(Math.sin(t*4+i)):-.05;o.l.rotation.x=-1.3;o.r.rotation.x=-1.5+Math.sin(t*7+i)*.35;o.f.set({open:on?.6*blink(t,i):1.3,look:[i?-.6:.6,on?-.8:.5],mw:on?1:1.2,mh:on?.4:1.3});splat[i].visible=t>(i?14.3:13.45)});
  // walker meets the lamp post in the dark
  const wa=t<16.6?lerp(-.03,.043,smooth(t,14.4,16.6,'lin')):lerp(.043,.03,smooth(t,16.6,16.85,'out'));put(wk,wa,.12);wk.g.rotation.y=.95;const walk=t<16.6?Math.sin(t*12)*.5:0;wk.l.rotation.x=walk;wk.r.rotation.x=-walk;wk.b.position.y=Math.abs(walk)*.12;wk.b.rotation.z=0;wk.b.rotation.x=t>16.6?-.35*Math.exp(-(t-16.6)*1.2)+.0:.08;wk.f.set(t>16.6?{open:.3,look:[0,.6],mw:1.6,mh:.3}:{open:on?1:1.35,look:[0,0],mw:1,mh:on?.35:.9});L2.rotation.x=0;L2.children[0]&&(L2.rotation.z=-.065+(t>16.6?ring(t,16.6,30,3)*.09:0));
  // dancer loves it
  put(dn,.185,.55);dn.g.rotation.y=Math.sin(beat*.5)*.5;dn.b.position.y=Math.abs(Math.sin(beat))*.24;dn.b.rotation.z=Math.sin(beat)*.24;dn.l.rotation.z=-1.7-Math.sin(beat)*.9;dn.r.rotation.z=1.7-Math.sin(beat)*.9;dn.f.set({open:.35,mw:2.1,mh:1});
  put(n1,.125,-.15);put(n2,.262,.25);[n1,n2].forEach((o,i)=>{const look=t>19.6;o.g.rotation.y=(i?-.4:.4);o.b.rotation.x=look?-.2:0;o.b.position.y=0;o.l.rotation.z=look?-2.4+Math.sin(t*12)*.3:-.3;o.r.rotation.z=look?2.4-Math.sin(t*12)*.3:.3;o.f.set({open:look?1.3:.45,look:look?[0,1]:[i?-.8:.8,0],mw:look?1.6:1.2,mh:look?1.6:.25})});
  const cp=kf(t,[[12.5,[0,3.4,11]],[13.0,[-1.5,2.6,8.6],'out'],[13.3,[-3.55,1.5,6.6]],[14.7,[-3.55,1.5,6.3]],[15.1,[.35,1.9,6.1]],[17.3,[.45,1.9,5.8]],[17.7,[2.45,1.6,5.9]],[19.3,[2.45,1.7,5.8]],[19.9,[2.4,2.2,7.2]],[21.6,[2.3,2.5,7.8]]]);
  const cl=kf(t,[[12.5,[0,2.0,0]],[13.0,[-1.6,1.6,0]],[13.3,[-3.6,.95,.4]],[14.7,[-3.6,.95,.4]],[15.1,[.35,1.35,0]],[17.3,[.45,1.35,0]],[17.7,[2.45,1.1,0]],[19.3,[2.45,1.15,0]],[19.9,[2.4,1.7,0]],[21.6,[2.3,2.0,0]]]);
  const[ax,ay]=shake(t,t>16.6?.09*Math.exp(-(t-16.6)*7):0,55);cam.position.set(cp[0]+ax,cp[1]+ay,cp[2]);cam.lookAt(cl[0]+ax*.5,cl[1]+ay*.5,cl[2]);
 }});
