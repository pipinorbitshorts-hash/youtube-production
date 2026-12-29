import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex} from './kit7.js';
import TL from '../tl/shadow.json';
const K=scene7(TL,{env:.26,exposure:1.05,shadow:2048}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5b78c4');g.addColorStop(.34,'#f3b08a');g.addColorStop(.5,'#ffd79a');g.addColorStop(1,'#ffc27a');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#ffcf9a',50,260);
// low sun on the right, behind the truck: 12 degrees up, so shadows are about 4.7 times as long as things are tall
const EL=.212,key=sun([1,1,1],9,'#ffbe6e',34);key.shadow.radius=2.5;key.shadow.camera.far=170;key.shadow.bias=-.0006;scene.add(new THREE.HemisphereLight('#b9c6ff','#6d5a3c',.8));
const J=0; // the junction is at z=0, the car drives towards -z
const WX=4.6,GAP=3.5;
{const g=new THREE.PlaneGeometry(400,500,40,50);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=[],R=rng(2);for(let i=0;i<p.count;i++){const v=R()*.1;c.push(.42+v,.5+v,.17+v*.5)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));mesh(g,mat('#fff',{vertexColors:true,roughness:1}),[0,-.06,-60],scene).castShadow=false}
const flat=(w,d,m,x,y,z)=>{const q=mesh(new THREE.PlaneGeometry(w,d),m,[x,y,z],scene);q.rotation.x=-Math.PI/2;q.castShadow=false;return q};
const tar=mat('#5c5d66',{roughness:.95}),dirt=mat('#a98d62',{roughness:1}),wl=mat('#f3efe4',{roughness:.8});flat(9.2,400,dirt,0,-.03,-60);flat(7.4,400,tar,0,0,-60);const gr=mat('#e8c68c',{roughness:1});flat(160,2*GAP-.1,gr,0,.006,J);
for(let z=130;z>-200;z-=6)if(Math.abs(z)>4.5)flat(.14,2.6,wl,0,.012,z);for(const k of[-1,1])for(const[a,b]of[[4,150],[-200,-4]])flat(.12,b-a,wl,k*3.45,.012,(a+b)/2);
// dry stone wall on the right with one gap, low hedge on the left
{const R=rng(9),N=[];const add=(z0,z1)=>{for(let z=z0;z<z1;z+=.62)for(let r=0;r<6;r++)N.push([WX+(R()-.5)*.1,.22+r*.44,z+(r%2)*.31+(R()-.5)*.08,.62+R()*.12,.42+R()*.05,.6+R()*.1,R()])};add(GAP,95);add(-120,-GAP);const m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat('#fff',{roughness:.95}),N.length),M=new THREE.Matrix4(),q=new THREE.Quaternion();N.forEach((n,i)=>{q.setFromEuler(new THREE.Euler((n[6]-.5)*.08,(n[6]-.5)*.16,0));m.setMatrixAt(i,M.compose(V(n[0],n[1],n[2]),q,V(n[5],n[4],n[3])));m.setColorAt(i,new THREE.Color().setHSL(.09,.12+.08*n[6],.42+.16*n[6]))});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m);
 const H=[];for(let z=95;z>-120;z-=1.1)if(Math.abs(z)>GAP+.5)H.push([z,R()]);const h=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.75,1),mat('#5b7d35',{roughness:1,flatShading:true}),H.length);H.forEach(([z,k],i)=>{q.setFromEuler(new THREE.Euler(k*6,k*3,0));h.setMatrixAt(i,M.compose(V(-5.4-k*.3,.45,z),q,V(1,.9+k*.3,1)))});h.castShadow=h.receiveShadow=true;h.frustumCulled=false;scene.add(h);
 const tr=[];for(let i=0;i<120;i++){const s=R()<.5?-1:1,x=s*(16+R()*70),z=70-R()*230;if(x>0&&z>-14&&z<30)continue;tr.push([x,z,1+R()*.9,R()])}const tk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.22,.32,3,7),mat('#5d4330',{roughness:1}),tr.length),lf=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2,1),mat('#fff',{roughness:1,flatShading:true}),tr.length);tr.forEach(([x,z,s,k],i)=>{q.identity();tk.setMatrixAt(i,M.compose(V(x,1.4*s,z),q,V(s,s,s)));q.setFromEuler(new THREE.Euler(k*5,k*9,0));lf.setMatrixAt(i,M.compose(V(x,4*s,z),q,V(s,s*1.15,s)));lf.setColorAt(i,new THREE.Color().setHSL(.2+k*.08,.42,.27+k*.08))});for(const m2 of[tk,lf]){m2.castShadow=false;m2.receiveShadow=false;m2.frustumCulled=false;scene.add(m2)}}
// truck, travelling towards -x
const TR=new THREE.Group();scene.add(TR);{const r=mat('#2f7de0',{roughness:.35}),w=mat('#f7f3ea',{roughness:.5}),d=mat('#1b1b26');box(1.9,2.1,2.3,.18,r,[.95,1.55,0],TR);box(5.4,2.75,2.45,.1,w,[4.8,1.95,0],TR);box(7.3,.3,2.1,.05,d,[3.8,.62,0],TR);box(.05,.8,1.95,.02,mat('#223048',{roughness:.1}),[-.01,1.95,0],TR);box(.9,.75,2.34,.05,mat('#223048',{roughness:.1}),[.75,1.95,0],TR);for(const x of[1,4.6,6.2])for(const k of[-1,1]){const c=cyl(.5,.5,.32,d,[x,.5,k*1.0],TR);c.rotation.x=Math.PI/2;const e=cyl(.22,.22,.34,mat('#c8ccd8'),[x,.5,k*1.0],TR);e.rotation.x=Math.PI/2}for(const k of[-1,1])sph(.17,new THREE.MeshStandardMaterial({color:'#fff6d0',emissive:'#ffe9a0',emissiveIntensity:1.2}),[0,.95,k*.8],TR);
 const s=mesh(new THREE.PlaneGeometry(4.4,1.5),new THREE.MeshStandardMaterial({transparent:true,roughness:.6,map:tex(880,300,(c,W,H)=>{c.fillStyle='#ff6a3d';c.font='200px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('BIG PEAR',W/2,H/2+10)})}),[4.8,2.1,1.24],TR);s.castShadow=false}
{const s=new THREE.Mesh(new THREE.CircleGeometry(7,40),new THREE.MeshBasicMaterial({color:'#fff3cf',fog:false}));s.position.set(120,26,-150);s.lookAt(0,5,60);scene.add(s)}
const car=new THREE.Group();scene.add(car);{const g=new THREE.SphereGeometry(1.7,48,24,0,7,0,1.2),h=mesh(g,mat('#2a9d7c',{roughness:.3,metalness:.3}),[0,-2.28,-2.3],car);h.scale.set(1.75,.66,1.3);h.castShadow=false}
// timeline. tau: seconds since the truck's nose passes the wall line. d: metres from the car to the junction.
const VT=7,rb=T.b-.15,fz=T.fz+.2,r3=T.ez-.15,V1=14;
const tau=t=>t<rb?t*.8+.35:t<fz?t-fz-1.05:t<r3?-1.05:t-r3-2.9-(0);
const dist=t=>t<rb?kf(t,[[0,13],[1.3,7,'out'],[rb,6.9]]):t<fz?21+V1*(fz-t):t<r3?21-seg(t,fz,r3)*.6:(()=>{const u=t-r3;if(u<1.9)return 47.6-V1*u;if(u<4.1){const k=u-1.9;return 21-(V1*k-V1*k*k/4.4)}const e=21-V1*2.2/2;if(u<6)return e;const x=u-6,xm=14/6.4;return x<xm?e-3.2*x*x:e-3.2*xm*xm-14*(x-xm)})();
const frozen=t=>t>=fz&&t<r3;
music('tense',0,rb,.9);music('drive',rb,fz,.85);music('tense',fz+.1,T.sh,.8);music('think',T.sh,r3,.75);music('chill',r3,TL.dur,.85);
sfx(0,'skid',.5,0,1.2);sfx(.1,'truck',.55,.2,2.4);sfx(.25,'horn',.35,.3);sfx(rb-.05,'rewind',.45);sfx(rb+.2,'engine',.4,0,fz-rb-.2);sfx(fz-.05,'tape',.6);ticks(E.fz+.05,3);sfx(T.sh+.3,'reveal',.4);sfx(T.why+.9,'whoosh',.35,.4);sfx(T.why+2.1,'whoosh',.3,-.2);sfx(T.tip+.2,'bell',.25,0,880);sfx(r3,'engine',.35,0,4);sfx(r3+2.2,'pop',.35);sfx(r3+2.6,'truck',.45,.1,2.8);sfx(r3+3.6,'beep',.35,.2);sfx(E.end+.1,'ding',.35);
const SL=1/Math.tan(EL);
window.hud=(c,t,text)=>{const D=v=>K.project(v);if(frozen(t)){c.fillStyle='rgba(20,24,60,.10)';c.fillRect(0,0,1080,1920)}
 c.save();c.font='34px Lilita';c.textAlign='left';c.fillStyle='rgba(12,12,20,.6)';c.beginPath();c.roundRect(50,1420,430,66,18);c.fill();c.fillStyle='#fff';const v=Math.round(Math.max(0,(dist(Math.max(0,t-.03))-dist(t))/.03)*2.237);c.fillText('SIMULATION  ·  '+(frozen(t)?'PAUSED':v+' MPH'),76,1465);c.restore();
 countdown(c,t,E.fz+.05,3,540,1230,text,105);
 const path=(p,col,a=1,close)=>{c.save();c.globalAlpha=a;c.lineJoin=c.lineCap='round';for(const[cc,w]of[['#14121f',15],[col,8]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(close)c.closePath();c.stroke()}c.restore()};
 if(t>T.sh+.25&&t<r3){const nose=WX-VT*-1.05,tip=nose+2.1-3.325*SL,a=ease.back(clamp((t-T.sh-.25)/.25));const p=[[Math.max(tip,-3.6),-1.2],[WX-.3,-1.2],[WX-.3,1.25],[Math.max(tip,-3.6),1.25]].map(([x,z])=>D(V(x,.02,z)));path(p,'#ffd23f',Math.min(1,a),true);if(t<T.why){const m=D(V(1.2,.02,0));text('SHADOW',m[0],m[1]+120,84,'#ffd23f',a)}
  if(t>T.why+.5){const k=ease.io(seg(t,T.why+.6,T.why+2.2)),s=[1010,640],e=D(V(.8,.05,0));path([s,[lerp(s[0],e[0],k),lerp(s[1],e[1],k)]],'#ffb03a',1);text('LOW SUN',880,590,66,'#ffd98a',ease.back(clamp((t-T.why-.5)/.2)))}}
 if(t>r3+2.0&&t<r3+4.2)text('EASE OFF',540,1230,96,'#5ff0a0',ease.back(clamp((t-r3-2)/.2)))};
K.expose(t=>{
 const d=dist(t),z=J+d,u=tau(t);TR.position.set(WX-VT*u,Math.sin(t*19)*.012*(frozen(t)?0:1),0);TR.visible=TR.position.x>-70;
 const v=frozen(t)?0:1,brk=t<1.3?.03*Math.sin(clamp(t/1.2)*Math.PI):0;cam.position.set(1.75,1.65+v*Math.sin(t*21)*.01,z);cam.rotation.set(-.055-brk-(frozen(t)?.035*ease.io(seg(t,T.sh,T.sh+.6)):0),-.045+(frozen(t)?.05*ease.io(seg(t,T.sh,T.sh+.6)):0),0,'YXZ');
 cam.fov=frozen(t)?lerp(60,31,ease.io(seg(t,T.sh,T.sh+.6))):60;cam.updateProjectionMatrix();cam.updateMatrixWorld();car.position.copy(cam.position);car.rotation.copy(cam.rotation);car.visible=cam.fov>54;
 key.target.position.set(0,0,z-22);key.position.set(80*Math.cos(EL),80*Math.sin(EL),z-22-2);
});
