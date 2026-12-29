import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex} from './kit7.js';
import TL from '../tl/parked.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3f8fe0');g.addColorStop(.5,'#cfeaff');g.addColorStop(1,'#eef6ff');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#d9ecfa',45,170);
const key=sun([-14,22,10],2.3,'#fff3df',26);scene.add(new THREE.HemisphereLight('#e4f1ff','#6d6a66',.7));
const flat=(w,d,m,x,y,z)=>{const q=mesh(new THREE.PlaneGeometry(w,d),m,[x,y,z],scene);q.rotation.x=-Math.PI/2;q.castShadow=false;return q};
flat(300,400,mat('#8fae7c',{roughness:1}),0,-.06,-80);flat(13,400,mat('#565862',{roughness:.95}),-1.6,0,-80);const wl=mat('#f4f0e6',{roughness:.8});for(let z=80;z>-200;z-=6)flat(.14,2.8,mat('#ffc42e',{roughness:.8}),-3.4,.012,z);for(let k=-6;k<8;k++)flat(2.0,.1,wl,3.75,.012,24.5-k*7);flat(.1,400,wl,2.7,.012,-80);
for(const s of[-1,1]){const x=s>0?6.9:-10.1;box(4,.22,400,.04,mat('#c9c4ba',{roughness:.95}),[x,.05,-80],scene)}
// houses along both sides
{const R=rng(12),cols=['#e8825a','#f0c069','#7fb8a8','#d9738a','#8fa6d8','#e9d9b8'];const win=mat('#2d4a66',{roughness:.2}),fr=mat('#fff8ec');for(const s of[-1,1]){let z=36;for(let i=0;i<22;i++){const w=6+R()*3,h=6.5+R()*4.5,x=s>0?12.2:-15.4,cx=x;const b=box(6.4,h,w-.15,.08,mat(cols[Math.floor(R()*6)],{roughness:.9}),[cx,h/2,z-w/2],scene);b.castShadow=false;const fx=cx-s*3.23;for(let fl=0;fl<Math.floor(h/2.7);fl++)for(let k=0;k<2;k++){const zz=z-w*(.28+.44*k),yy=1.7+fl*2.6;if(fl===0&&k===0){box(.12,2.1,1.1,.03,mat('#5a3a2a'),[fx,1.15,zz],scene).castShadow=false;continue}box(.1,1.4,1.15,.03,fr,[fx,yy,zz],scene).castShadow=false;box(.14,1.16,.92,.02,win,[fx,yy,zz],scene).castShadow=false}z-=w}
 for(let i=0;i<9;i++){const z=22-i*13,x=8.0;const tk=cyl(.13,.17,2.4,mat('#6d4a34'),[x,1.3,z],scene);tk.castShadow=false;for(let q=0;q<3;q++){const c=mesh(new THREE.IcosahedronGeometry(1.05,1),mat('#6fa04c',{flatShading:true,roughness:1}),[x+(R()-.5)*.7,3.0+R()*.8,z+(R()-.5)*.8],scene);c.castShadow=false}}}}
const glassM=new THREE.MeshPhysicalMaterial({color:'#bfe0f2',transparent:true,opacity:.24,roughness:.05,depthWrite:false});const blk=mat('#1b1c24',{roughness:.7}),rim=mat('#c9ced8',{metalness:.5,roughness:.3});
function car(col,o={}){const g=new THREE.Group();scene.add(g);const m=mat(col,{roughness:.3,metalness:.15});box(1.82,.62,4.3,.22,m,[0,.68,0],g);box(1.74,.16,4.1,.05,blk,[0,.36,0],g);
 // glass house: pillars, roof, clear glass, seats
 for(const x of[-.72,.72])for(const[z,r]of[[-1.02,-.5],[.05,0],[1.2,.35]]){const p=box(.08,.66,.1,.02,m,[x*.97,1.26,z],g);p.rotation.x=r}box(1.5,.08,1.75,.04,m,[0,1.56,.12],g);const gl=box(1.46,.56,2.1,.1,glassM,[0,1.24,.1],g);gl.castShadow=false;for(const x of[-.38,.38]){box(.46,.62,.14,.06,blk,[x,1.12,.35],g);box(.26,.18,.1,.04,blk,[x,1.5,.36],g)}
 const wh=(x,z)=>{const p=new THREE.Group();p.position.set(x,.35,z);g.add(p);const w=cyl(.35,.35,.24,blk,null,p);w.rotation.z=Math.PI/2;const r=cyl(.2,.2,.26,rim,null,p);r.rotation.z=Math.PI/2;for(let i=0;i<5;i++){const b=box(.02,.3,.05,.01,blk,[x>0?.135:-.135,0,0],p);b.rotation.x=i/5*Math.PI}return p};const fl=wh(-.86,-1.35),frw=wh(.86,-1.35);wh(-.86,1.35);wh(.86,1.35);
 const red=new THREE.MeshStandardMaterial({color:'#c81e2c',emissive:'#ff2030',emissiveIntensity:.25}),amb=new THREE.MeshStandardMaterial({color:'#d98a1a',emissive:'#ffa210',emissiveIntensity:0});for(const x of[-.7,.7]){box(.3,.18,.08,.03,red,[x,.82,2.14],g);box(.14,.18,.09,.03,amb,[x*.68,.82,2.14],g)}const side=box(.06,.12,.2,.02,amb,[-.92,.8,-1.75],g);box(.52,.16,.05,.02,mat('#fff'),[0,.62,2.16],g);
 const mir=k=>{const p=new THREE.Group();p.position.set(k*.92,1.03,-.75);g.add(p);const b=box(.3,.2,.12,.05,m,[k*.16,0,0],p);return p};const ml=mir(-1);mir(1);if(o.fold){ml.rotation.y=-1.35}
 if(o.driver){const sk=mat('#d99a72',{roughness:.6});const h=sph(.21,sk,[-.78,1.33,-.02],g);sph(.222,mat('#3a2418'),[-.765,1.375,.035],g);const bd=cyl(.18,.24,.5,mat('#ffcf3a'),[-.56,1.02,.05],g);bd.rotation.z=.55;const arm=new THREE.Group();arm.position.set(-.72,1.12,-.1);g.add(arm);const a=cyl(.065,.065,.62,mat('#ffcf3a'),[-.0,.3,0],arm);const hnd=sph(.12,sk,[0,.68,0],arm);for(let i=-1;i<2;i++)cyl(.03,.03,.16,sk,[i*.06,.8,0],arm);arm.visible=false;g.userData.arm=arm}
 return{g,fl,frw,amb,red}}
const PX=3.75,CZ=k=>-(k-1)*7;const C1=car('#4fa3e0',{fold:1}),C2=car('#f2f0ea'),C3=car('#e8463c',{driver:1}),C4=new THREE.Group();scene.add(C4);[C1,C2].forEach((c,i)=>c.g.position.set(PX,0,CZ(i+1)));
// car four: hidden under a cloth cover
{const m=mat('#9aa3b5',{roughness:.95,side:THREE.DoubleSide});const g=new THREE.BoxGeometry(1.98,1.5,4.5,14,12,30),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+.75,z=p.getZ(i);const zf=Math.abs(z)/2.25,top=y>1.0?1-.62*ease.io(clamp((zf-.42)/.35)):1;if(y>.85)y=.85+(y-.85)*top;x*=1-.13*clamp((y-.8)/.7);const w=.03*Math.sin(z*7+x*3)*clamp(1.2-y);p.setXYZ(i,x+Math.sign(x)*w,y+.05,z+.02*Math.sin(x*9))}g.computeVertexNormals();mesh(g,m,null,C4);for(const z of[-1.35,1.35])for(const x of[-.8,.8]){const w=cyl(.33,.33,.24,blk,[x,.33,z],C4);w.rotation.z=Math.PI/2}C4.position.set(PX,0,CZ(4))}
// the driver's bonnet
const hood=new THREE.Group();scene.add(hood);{const g=new THREE.SphereGeometry(1.7,48,24,0,7,0,1.2),h=mesh(g,mat('#f0b429',{roughness:.3,metalness:.2}),[0,-2.42,-2.3],hood);h.scale.set(1.75,.66,1.3);h.castShadow=false}
// timeline
const rw=T.b-.2,fz=T.q-.1,ez=T.ez-.1,CX=-1.15,FZ=17,Vs=5;
const pull=ez+1.45; // in the replay car three starts to leave here
const out=u=>{if(u<=0)return{s:0,k:0,v:0};const s=u<2.6?.9*u*u:.9*2.6*2.6+4.68*(u-2.6);return{s,k:ease.io(clamp((s-.2)/7.5)),v:Math.min(1.8*u,4.68)}};
const c3at=t=>t<rw?out(t+1.35):t>ez?out(t-pull):out(0);
const camZ=t=>{if(t<rw){const u=t;return u<.35?-2.2-8*u:u<1.55?-5-(8*(u-.35)-8/2.4*(u-.35)**2):-9.8}if(t<fz)return FZ+Vs*(fz-t);if(t<ez)return FZ;const u=t-ez;if(u<1.0)return FZ-10*u;if(u<3.0){const x=u-1;return FZ-10-(10*x-1.55*x*x)}return FZ-10-13.8-3.8*(u-3)};
const spd=t=>Math.max(0,(camZ(Math.max(0,t-.03))-camZ(t))/.03);const frozen=t=>t>=fz&&t<ez;
music('tense',0,rw,.9);music('drive',rw,fz,.8);music('tense',fz,T.r,.95);music('think',T.r,ez,.8);music('chill',ez,TL.dur,.9);
sfx(0,'skid',.55,0,1.3);sfx(.1,'beep',.4,.2);sfx(rw-.05,'rewind',.45);sfx(rw+.3,'engine',.4,0,fz-rw-.3);sfx(fz,'tape',.6);for(let i=0;i<4;i++)sfx(fz+.25+i*.1,'pop',.35,.2,i);ticks(E.q+.15,3);sfx(T.r,'reveal',.6);for(let i=0;i<4;i++)sfx(T.n+.3+i*.6,'click',.3,.1);sfx(T.w-.1,'whoosh',.4);sfx(ez,'engine',.4,0,TL.dur-ez);sfx(ez+1.1,'pop',.35);sfx(T.h+.1,'squeak',.25);sfx(E.end+.15,'ding',.35);
window.hud=(c,t,text)=>{if(frozen(t)){c.fillStyle='rgba(20,24,60,.10)';c.fillRect(0,0,1080,1920)}
 c.save();c.font='34px Lilita';c.textAlign='left';c.fillStyle='rgba(12,12,20,.6)';c.beginPath();c.roundRect(50,1420,(t>rw&&t<fz)?500:430,66,18);c.fill();c.fillStyle='#fff';c.fillText('SIMULATION  ·  '+(frozen(t)?'PAUSED':t>rw&&t<fz?'HALF SPEED':Math.round(spd(t)*2.237)+' MPH'),76,1465);c.restore();
 countdown(c,t,E.q+.15,3,540,1230,text,110);
 const P=v=>K.project(v);if(t>fz+.2&&t<T.n)for(let k=1;k<5;k++){const q=P(V(PX-.35,1.95,CZ(k)+(k===4?0:.4))),a=ease.back(clamp((t-fz-.15-k*.1)/.2)),hi=t>T.r&&k===3;if(a<=0)continue;if(t>T.r&&!hi)continue;if(k===4){q[0]-=62;q[1]-=58}const r=(hi?70:52)*a;c.save();c.fillStyle='#14121f';c.beginPath();c.arc(q[0],q[1]-60,r+8,0,7);c.fill();c.fillStyle=hi?'#ff4f5e':'#ffd23f';c.beginPath();c.arc(q[0],q[1]-60,r,0,7);c.fill();c.fillStyle=hi?'#fff':'#14121f';c.font=(hi?96:72)+'px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(k,q[0],q[1]-56);c.restore()}
 const ring=(v,rx,ry,col,t0,s,dy)=>{const a=ease.out(clamp((t-t0)/.35));if(t<t0)return;const[x,y]=P(v);c.save();c.lineCap='round';for(const[cc,w]of[['#14121f',24],[col,13]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,-1.6,-1.6+6.3*a);c.stroke()}c.restore();if(s)text(s,x,y+dy,72,col,a)};
 if(t>T.n&&t<T.w-.15)ring(V(PX,1.25,CZ(2)+.2),215,150,'#ff6a5a',T.n+1.2,'EMPTY',-205);
 if(t>T.w&&t<ez){ring(V(PX-.9,.36,CZ(3)-1.35),130,120,'#ffd23f',T.w+.45,'WHEELS',190);ring(V(PX-.76,1.34,CZ(3)),120,120,'#5ff0a0',T.w+1.55,'DRIVER',-170)}
 if(t>ez+1.0&&t<ez+2.9)text('EASE OFF',540,1230,96,'#5ff0a0',ease.back(clamp((t-ez-1)/.2)))};
K.expose(t=>{
 const o=c3at(t),x=lerp(PX,CX+.15,o.k),dk=(c3at(t+.02).k-o.k)/.02*(CX+.15-PX),yaw=o.v>.05?Math.atan2(-dk,Math.max(o.v,.6)):0;C3.g.position.set(x,0,CZ(3)-o.s);C3.g.rotation.y=clamp(yaw,-.5,.6);const st=o.v<.05?.62:lerp(.62,-.1,clamp(o.s/6));C3.fl.rotation.y=C3.frw.rotation.y=st;C3.red.emissiveIntensity=.25;
 const bl=Math.floor((frozen(t)?(t-fz):t)/.32)%2===0;C2.amb.emissiveIntensity=bl?2.4:0;C3.amb.emissiveIntensity=0;
 const arm=C3.g.userData.arm;arm.visible=t>T.h-.35;arm.rotation.z=.95+Math.sin(t*11)*.35;
 const z=camZ(t),mv=!frozen(t)&&spd(t)>.3,b=mv?Math.sin(t*21)*.01:0,br=t<rw?.035*Math.sin(clamp(t/1.6)*Math.PI):0;
 // view: straight ahead while driving, turned to the parked row while paused
 const look=kf(t,[[0,[-.05,-.05,58]],[rw,[-.08,-.05,56]],[rw+.01,[-.1,-.04,54]],[fz,[-.2,-.045,44]],[fz+.5,[-.215,-.05,29]],[T.n-.1,[-.215,-.05,28]],[T.n+.45,[-.2,-.05,13]],[T.w-.15,[-.2,-.05,12.5]],[T.w+.4,[-.152,-.046,10.5]],[ez-.1,[-.152,-.046,10]],[ez+.15,[-.12,-.045,50]],[T.h-.5,[-.03,-.045,50]],[T.h+.1,[-.01,-.045,34]],[TL.dur,[0,-.045,36]]]);
 cam.position.set(CX,1.95+b,z);cam.rotation.set(look[1]-br,look[0],0,'YXZ');cam.fov=look[2];cam.updateProjectionMatrix();cam.updateMatrixWorld();hood.position.copy(cam.position);hood.rotation.copy(cam.rotation);hood.visible=cam.fov>45;
 key.position.set(-14,22,z-6);key.target.position.set(0,0,z-16);
});
