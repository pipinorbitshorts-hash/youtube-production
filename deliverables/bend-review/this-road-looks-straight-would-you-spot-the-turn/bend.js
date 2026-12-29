import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex} from './kit7.js';
import TL from '../tl/bend.json';
const K=scene7(TL,{env:.3,exposure:1.02}),{scene,cam,sun,T,E}=K;
const SKY='#ffc59a';scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3f6fb5');g.addColorStop(.38,'#9db8dd');g.addColorStop(.52,'#ffd3a1');g.addColorStop(1,'#ffb27a');c.fillStyle=g;c.fillRect(0,0,w,h)});
scene.fog=new THREE.Fog('#f3c5a2',60,330);const key=sun([-30,34,-10],2.6,'#ffd9ab',60);key.shadow.camera.far=160;key.shadow.radius=2;scene.add(new THREE.HemisphereLight('#cfe0ff','#6d6a3c',.75));
// road: straight along -z over a crest, then a hard left the driver can't see
const CR=-150,R0=30,Z0=CR-20,ANG=1.75; // crest z, bend radius, bend start
const hy=z=>{const d=CR-z;return z>CR?-.00022*Math.max(0,z-CR-0)**2*(z-CR<60?1:0)-(z-CR>=60?.00022*3600+.0*(z-CR):0):-5.2*ease.io(clamp(d/42))};
const LS=Math.abs(Z0),LA=R0*ANG;
const path=s=>{if(s<LS)return{x:0,z:-s,h:0};if(s<LS+LA){const a=(s-LS)/R0;return{x:-R0*(1-Math.cos(a)),z:Z0-R0*Math.sin(a),h:a}}const a=ANG,d=s-LS-LA;return{x:-R0*(1-Math.cos(a))-Math.sin(a)*d,z:Z0-R0*Math.sin(a)-Math.cos(a)*d,h:a}};
const at=(s,o=0,y=0)=>{const p=path(s);const x=p.x+Math.cos(p.h)*o,z=p.z-Math.sin(p.h)*o;return V(x,hy(z)+y,z)};
function ribbon(o0,o1,y,m,s0=-60,s1=LS+LA+160,step=1.2,dash){const pos=[],idx=[];let n=0;for(let s=s0;s<s1;s+=step){if(dash&&((s%dash)+dash)%dash>dash*.4){n=0;continue}const a=at(s,o0,y),b=at(s,o1,y);const i=pos.length/3;pos.push(a.x,a.y,a.z,b.x,b.y,b.z);if(n++)idx.push(i-2,i-1,i,i-1,i+1,i)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const q=mesh(g,m,null,scene);q.castShadow=false;m.side=THREE.DoubleSide;return q}
{const g=new THREE.PlaneGeometry(420,460,140,230);g.rotateX(-Math.PI/2);g.translate(0,0,-170);const p=g.attributes.position,c=[],Q=rng(5);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const side=Math.max(0,Math.abs(x)-9);let near=0;if(z<CR+20)for(let q=LS-30;q<LS+LA+160;q+=4){const w=path(q);if((w.x-x)**2+(w.z-z)**2<64){near=1;break}}else near=Math.abs(x)<6.5?1:0;p.setY(i,hy(z)-.05-near*.55+(z>CR+12?Math.min(5,side*.05)*(.6+.4*Math.sin(x*.07+z*.03)):0));const v=Q()*.12+.5+.14*Math.sin(x*.11)*Math.sin(z*.09);c.push(.36*v+.18,.42*v+.2,.14*v+.04)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();mesh(g,mat('#fff',{vertexColors:true,roughness:1}),null,scene).castShadow=false}
const sh=mat('#a89a7c',{roughness:1});ribbon(-5.2,-3.6,.035,sh);ribbon(3.6,5.2,.035,sh);ribbon(-3.7,3.7,.05,mat('#4b4d57',{roughness:.85}));const wh=mat('#f4f1e8',{roughness:.7}),ye=mat('#ffc42e',{roughness:.7});ribbon(-3.45,-3.3,.075,wh);ribbon(3.3,3.45,.075,wh);ribbon(-.09,.09,.075,ye,-60,LS+LA+160,.8,9);
// roadside markers: tall posts with a reflective band, on the outside edge
const posts=[];for(let s=-30;s<LS+LA+60;s+=s>LS-26?4.2:12){const p=at(s,5.1);const g=new THREE.Group();g.position.copy(p);scene.add(g);const h=2.9;cyl(.09,.1,h,mat('#ff6a1f',{roughness:.5}),[0,h/2,0],g);for(const y of[h-.25,h-.85]){const b=cyl(.115,.115,.3,mat('#fff',{emissive:'#fff',emissiveIntensity:.35}),[0,y,0],g);b.castShadow=false}posts.push({s,g,top:p.clone().add(V(0,h-.2,0))})}
// power line keeps going straight
const poles=[],wd=mat('#5b4030',{roughness:.9});for(let z=20;z>-330;z-=30){const g=new THREE.Group();g.position.set(-10.5,Math.max(hy(z),-3.4),z);scene.add(g);cyl(.17,.22,11,wd,[0,5.5,0],g);box(3.4,.22,.22,.03,wd,[0,10.2,0],g);poles.push(g.position.clone().add(V(0,10.4,0)))}
for(const o of[-1.5,0,1.5]){const pts=[];for(let i=0;i<poles.length-1;i++)for(let k=0;k<8;k++){const u=k/8;pts.push(poles[i].clone().lerp(poles[i+1],u).add(V(o,-Math.sin(u*Math.PI)*.9,0)))}mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),260,.035,5),new THREE.MeshBasicMaterial({color:'#2b2430'}),null,scene).castShadow=false}
// trees
{const Q=rng(9),L=[];for(let i=0;i<1500&&L.length<430;i++){const far=Q()<.45;const x=(Q()-.5)*(far?200:150),z=far?Z0-46-Q()*110:30-Q()*(LS-20);if(!far&&Math.abs(x)<13)continue;if(far&&Math.abs(x+10.5)<4)continue;if(x<-13&&z<CR&&z>Z0-62)continue;if(!far&&x>-15&&x<0)continue;L.push([x,hy(z)+(z>CR+12?Math.min(5,Math.max(0,Math.abs(x)-9)*.05)*.6:0),z,.75+Q()*.8,Q()])}
 const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.22,.3,2.4,7),wd,L.length),M=new THREE.Matrix4(),q=new THREE.Quaternion();const cs=[0,1,2].map(k=>new THREE.InstancedMesh(new THREE.ConeGeometry(2.4-k*.55,3.4,9),mat('#fff',{roughness:.95,flatShading:true}),L.length));
 L.forEach(([x,y,z,s,h],i)=>{q.setFromEuler(new THREE.Euler(0,h*6,0));tr.setMatrixAt(i,M.compose(V(x,y+1,z),q,V(s,s,s)));cs.forEach((c,k)=>{c.setMatrixAt(i,M.compose(V(x,y+(3.2+k*1.7)*s,z),q,V(s,s,s)));c.setColorAt(i,new THREE.Color().setHSL(.27+h*.09,.42,.2+h*.09+k*.025))})});[tr,...cs].forEach(m=>{m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;scene.add(m)})}
{const s=new THREE.Mesh(new THREE.CircleGeometry(9,40),new THREE.MeshBasicMaterial({color:'#fff1cf',fog:false}));s.position.set(-70,38,-320);scene.add(s)}
// car hood + dash, fixed to camera
const car=new THREE.Group();scene.add(car);{const m=mat('#c22f3a',{roughness:.25,metalness:.3});const g=new THREE.SphereGeometry(1.7,48,24,0,7,0,1.2);const h=mesh(g,m,[0,-2.28,-2.3],car);h.scale.set(1.75,.66,1.3);h.castShadow=false;box(3.6,.3,.7,.12,mat('#17171d',{roughness:.8}),[0,-1.06,-.72],car).castShadow=false}
// drive: metres travelled; frozen 24 m before the crest
const FS=Math.abs(CR)-19,V0=24,S0=FS-V0*(T.fz+.12);
const drive=u=>{const a=.9;// after the freeze: brake over the crest, then hold a slow turn
 const v0=V0,v1=10.5,tb=1.9;if(u<a*0)return 0;if(u<tb)return v0*u-(v0-v1)*u*u/(2*tb);return v0*tb-(v0-v1)*tb/2+v1*(u-tb)};
const RP=T.re+.55,Rv=T.pl-.15;
const sOf=t=>t<T.fz+.12?S0+V0*t:t<T.go?FS:t<T.re?FS+drive(t-T.go):t<RP?lerp(FS+drive(T.re-T.go),FS-30,ease.io((t-T.re)/.55)):t<Rv?lerp(FS-30,FS-2,ease.out((t-RP)/(Rv-RP))):t<T.end+.3?lerp(FS-2,FS+3,seg(t,Rv,T.end+.3)):FS+3+7*(t-T.end-.3)+.6*(t-T.end-.3)**2;
const frozen=t=>(t>=T.fz+.12&&t<T.go)||(t>=Rv&&t<T.end+.3);
music('drive',0,T.fz,.9);music('tense',T.fz+.1,T.go,.9);music('run',T.go,T.re,.8);music('think',RP+.2,TL.dur,.75);
sfx(0,'engine',.5,0,T.fz+.1);sfx(T.fz+.08,'tape',.6);ticks(E.fz+.05,3);sfx(T.go,'engine',.55,0,T.re-T.go);sfx(T.go+.55,'skid',.42,-.1,1.7);sfx(T.go+.05,'whoosh',.5);sfx(T.re,'rewind',.45,0,.55);
sfx(T.pl+.3,'whoosh',.4,-.4);for(let i=0;i<7;i++)sfx(T.mk+.75+i*.13,'pop',.32,-.1,i);sfx(T.mk2+.2,'whoosh',.45,-.3);sfx(T.tr+.2,'bell',.3,0,880);sfx(T.end+.3,'engine',.35,0,TL.dur-T.end-.3);sfx(E.end+.1,'ding',.35);
const ln=(c,p,a,col,w=14)=>{c.save();c.lineCap='round';c.lineJoin='round';for(const[cc,ww]of[['#14121f',w+12],[col,w]]){c.strokeStyle=cc;c.lineWidth=ww;c.beginPath();const n=(p.length-1)*a;for(let i=0;i<=Math.floor(n);i++)i?c.lineTo(...p[i]):c.moveTo(...p[0]);if(n<p.length-1&&n>0){const i=Math.floor(n),f=n-i;c.lineTo(lerp(p[i][0],p[i+1][0],f),lerp(p[i][1],p[i+1][1],f))}c.stroke()}c.restore()};
const arrow=(c,x,y,r,k,col)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);c.fillStyle=col;c.strokeStyle='#14121f';c.lineWidth=14;c.lineJoin='round';c.beginPath();c.moveTo(0,-80);c.lineTo(62,-10);c.lineTo(24,-10);c.lineTo(24,70);c.lineTo(-24,70);c.lineTo(-24,-10);c.lineTo(-62,-10);c.closePath();c.stroke();c.fill();c.restore()};
window.hud=(c,t,text)=>{const P=v=>K.project(v);
 if(frozen(t)||t>=T.re&&t<RP){c.fillStyle='rgba(20,24,60,.13)';c.fillRect(0,0,1080,1920)}
 // dashcam strip
 c.save();c.font='34px Lilita';c.textAlign='left';c.fillStyle='rgba(12,12,20,.6)';c.beginPath();c.roundRect(50,1420,430,66,18);c.fill();c.fillStyle='#fff';const v=frozen(t)?'PAUSED':t<T.fz?'54 MPH':t>=T.go&&t<T.re?Math.round(lerp(54,23,clamp((t-T.go)/1.9)))+' MPH':t>=T.re&&t<Rv?'REPLAY':Math.round(16+2.7*(t-T.end))+' MPH';c.fillText('SIMULATION  ·  '+v,76,1465);c.restore();
 if(t>E.fz-.9&&t<T.go){const k=ease.back(clamp((t-E.fz+.9)/.25)),b=1+.06*Math.sin(t*8);arrow(c,250,700,-Math.PI/2,k*b,'#ffd23f');arrow(c,540,660,0,k*b,'#fff');arrow(c,830,700,Math.PI/2,k*b,'#ffd23f')}
 countdown(c,t,E.fz+.05,3,540,1240,text,105);
 if(t>T.pl&&t<T.mk+.1){const a=ease.io(seg(t,T.pl+.25,T.pl+1.2));const p=poles.filter(q=>q.z<cam.position.z-6).map(P);if(a>0)ln(c,p,a,'#ff5a5a')}
 if(t>T.mk+.6&&t<T.end+.3){const ps=posts.filter(q=>q.s>sOf(t)+9&&q.s<LS+LA*.62);const n=seg(t,T.mk+.7,T.mk+1.7)*ps.length;ps.forEach((q,i)=>{if(i>n)return;const[x,y]=P(q.top),k=ease.back(clamp((n-i)/1.2)),r=Math.max(9,300/cam.position.distanceTo(q.top));c.save();c.strokeStyle='#ffd23f';c.lineWidth=7;c.beginPath();c.arc(x,y,Math.max(0,r*k),0,7);c.stroke();c.restore()});const a=ease.io(seg(t,T.mk2+.1,T.mk2+1));if(a>0)ln(c,ps.map(q=>P(q.top)),a,'#5ff0a0')}
 if(t>=T.go&&t<T.go+1.5)arrow(c,540,760,-Math.PI/2,ease.back(clamp((t-T.go)/.2))*1.5,'#ff5a5a')};
K.expose(t=>{
 const s=sOf(t),p=path(s),q=at(s,1.75,0),slope=(hy(path(s+3).z)-hy(path(s-1).z))/4;const moving=!frozen(t);
 const bump=moving?Math.sin(t*23)*.012+Math.sin(t*9)*.018:0;const br=t>T.go&&t<T.re?Math.sin(clamp((t-T.go)/1.9)*Math.PI)*.035:0;
 cam.position.set(q.x,q.y+1.42+bump,q.z);const look=.35*(path(s+9).h-p.h);
 cam.rotation.set(Math.atan(slope)*.8-.035-br,p.h+look,p.h>0&&s<LS+LA?-.045*clamp((s-LS)/8):0,'YXZ');
 cam.fov=kf(t,[[0,62],[Rv,62],[Rv+.8,40],[T.end,38],[T.end+.8,62]]);if(t>=T.fz&&t<T.go)cam.fov=lerp(62,56,ease.io(seg(t,T.fz,T.fz+.5)));if(t>=T.go&&t<T.go+.3)cam.fov=lerp(56,64,(t-T.go)/.3);
 cam.updateProjectionMatrix();cam.updateMatrixWorld();car.position.copy(cam.position);car.position.y-=bump*.6;car.rotation.copy(cam.rotation);car.visible=cam.fov>50;
 key.position.set(q.x-30,q.y+34,q.z-45);key.target.position.set(q.x,q.y,q.z-32);
});
