import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,track,POSES,EX,FOOT,teal,coral,cream,orange,yellow,grey,APOSE,AFACE,signBoard} from './pipkit.js';
import {animal} from './shared/cast.js';
const D=33,BL=22.6;
const K=setup({dur:D,env:.38,exposure:1.05,captions:[{t0:0,t1:2.5,s:'Nobody *blinks.*',size:120},{t0:3.0,t1:5.4,s:'*One minute*'},{t0:8.3,t1:10.6,s:'The judge got *bored*'},{t0:11.2,t1:14.4,s:'…and *unfair*'},{t0:16.0,t1:18.4,s:'*One hour*'},{t0:22.6,t1:23.5,s:'*blink*',size:140},{t0:24.8,t1:27.0,s:'The fox *wins!*'},{t0:28.0,t1:33,s:'…wait.',size:125}]});
const{scene,cam,sun}=K;scene.background=new THREE.Color('#1a1f4c');const key=sun([-3,8,8],2.5,'#fff0d8',7);const hemi=new THREE.HemisphereLight('#c9d8ff','#5a3f78',.85);scene.add(hemi);const rim=new THREE.DirectionalLight('#ff8fd0',1.6);rim.position.set(0,4,-7);scene.add(rim);
// ship lounge with a ring of seats and a big window
const wt=tex(1024,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2c2f78');g.addColorStop(1,'#6a55b8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<12;i+=2)c.fillRect(i*86,0,86,h)});
mesh(new THREE.PlaneGeometry(14,12),mat('#fff',{map:wt,roughness:.85}),[0,5,-3],scene).castShadow=false;const win=mesh(new THREE.CircleGeometry(1.75,64),new THREE.MeshBasicMaterial({map:sky('#060a26','#22206a','#8a4fb0',71,300)}),[0,4.35,-2.95],scene);win.castShadow=false;mesh(new THREE.TorusGeometry(1.8,.16,20,80),cream,[0,4.35,-2.9],scene);const fl=mesh(new THREE.PlaneGeometry(16,12),mat('#514a9c',{roughness:.7}),[0,0,1.5],scene);fl.rotation.x=-Math.PI/2;const rug=cyl(2.25,2.25,.04,mat('#ff8a6b',{roughness:.95}),[0,.02,.3],scene);cyl(1.9,1.9,.05,mat('#ffd9a0',{roughness:.95}),[0,.025,.3],scene);
for(const k of[-1,1]){const p=cyl(.05,.05,2.6,grey,[k*2.35,1.3,-2.2],scene);const b=sph(.24,new THREE.MeshBasicMaterial({color:'#ffe3a0',toneMapped:false}),[k*2.35,2.7,-2.2],scene);b.castShadow=false}
// judge's table
cyl(.62,.62,.1,cream,[0,1.0,-1.15],scene);cyl(.1,.2,.95,grey,[0,.5,-1.15],scene);
const pip=makePip();scene.add(pip.g);const eyeM=pip.eyes[0].material;
const fox=animal('moonfox',{scale:1.32});scene.add(fox.g);const ham=animal('hamster',{scale:.78});scene.add(ham.g);
const sign=signBoard(['1 MINUTE','1 HOUR','WINNER!','ASLEEP\nSINCE 0:04'],{w:1.35,h:.8,size:150,post:false});scene.add(sign);cyl(.03,.03,.9,mat('#a5623d'),[0,-.75,-.02],sign);
const ball=mesh(new THREE.SphereGeometry(.2,40,28),mat('#fff',{map:tex(256,128,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#ff4d5e';c.fillRect(i*32,0,32,h)}}),roughness:.4}),null,scene);
const NS=16,sw=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,10),mat('#8fe3ff',{roughness:.05}),NS);sw.frustumCulled=false;scene.add(sw);
const bub=mesh(new THREE.SphereGeometry(1,32,24),new THREE.MeshPhysicalMaterial({color:'#bfe8ff',transparent:true,opacity:.5,roughness:.05}),null,scene);bub.castShadow=false;
const conf=bursts(scene,[{t:25.0,pos:[1.0,2.4,.4],v:1.5,up:.4},{t:23.35,pos:[-1.9,.2,.5],s:.8}],{size:.09,speed:2.6,life:1.0,grav:-3,per:40});
const zt=['z','Z','Z'].map(s=>{const m=mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:tex(128,128,(c)=>{c.font='110px Lilita';c.textAlign='center';c.textBaseline='middle';c.lineWidth=16;c.strokeStyle='#1a1f4c';c.strokeText(s,64,68);c.fillStyle='#fff';c.fillText(s,64,68)}),transparent:true,toneMapped:false,depthWrite:false}),null,scene);m.castShadow=false;return m});
const HIT=[11.7,12.6,13.5];const M=new THREE.Matrix4(),Q=new THREE.Quaternion();
K.expose(t=>{
 const night=smooth(t,15.4,16.0)*(1-smooth(t,23.6,24.0));key.intensity=lerp(2.5,1.25,night);hemi.intensity=lerp(.85,.55,night);
 // Pip
 const fall=smooth(t,22.95,23.4,'in'),up=smooth(t,27.6,28.1);const strain=clamp(kf(t,[[3,0],[8,.35],[15,.55],[21,1],[22.6,1.15],[22.7,0]]));let x=-1.02,y=FOOT+.04,rz=0;const tr=Math.sin(t*41)*.012*strain;rz=seg(t,16,22.95)?Math.sin((t-16)*1.7)*.12:0;for(const h of HIT){rz-=ring(t,h,18,5)*.1;y-=.09*bump(t,h,.16)}
 pip.g.position.set(x+tr-.3*fall*(1-up),lerp(y,.55,fall*(1-up)),.55);pip.g.rotation.set(0,kf(t,[[0,1.02],[27.6,1.02],[28.1,.75]]),0);pip.g.rotation.order='YXZ';pip.g.rotation.x=-1.45*fall*(1-up)+rz*.0;pip.g.rotation.z=rz;
 pip.act(t,[[0,'crouch'],[2.6,'hips'],[8.4,'idle'],[11.6,'hips'],[16,'sad'],[19,'crouch'],[22.7,'recoil'],[23.4,'cheer'],[24.4,'sad'],[27.6,'recoil'],[29.4,'think'],[31.4,'recoil']],[[0,'squint'],[22.7,'shock'],[23.4,'shut'],[24.6,'flat'],[27.6,'left'],[28.2,'right'],[29.4,'flat'],[31.2,'scream']]);
 pip.lL.rotation.x*=.3;pip.lR.rotation.x*=.3;
 if(t<BL){const o=kf(t,[[0,.8],[3,.95],[8,1.05],[16,1.12],[21.5,1.15],[22.2,.75],[BL-.02,.35]]);pip.expr(o*(1+Math.sin(t*37)*.05*strain),lerp(1.3,2.2,strain),.25+.2*Math.abs(Math.sin(t*19))*strain,0,0)}else if(t<BL+.16)pip.expr(.06,1,.3);
 if(seg(t,23.45,24.4)){pip.aL.rotation.x=Math.sin(t*22)*.5;pip.aR.rotation.x=-Math.sin(t*22)*.5}
 eyeM.color.set('#aef6ff').lerp(new THREE.Color('#ff9db0'),t<BL?strain*.75:0);
 pip.g.updateMatrixWorld(true);
 // the fox never moves a muscle; its breathing slows at four seconds
 const br=Math.sin(t*(t<4?4:1.5))*.012*(t<4?1:2.2);const paw=smooth(t,24.6,25.0,'back')*(1-smooth(t,27.35,27.6,'in'));fox.g.position.set(1.12,0,.45);fox.g.rotation.y=-1.02;const slump=smooth(t,27.5,27.9);
 fox.pose({...APOSE,y:br,pitch:.32,hx:-.28+slump*.22,hy:.0,tailUp:lerp(.8,.1,smooth(t,3.9,4.6)),wag:t<4?.6:.12,phase:t*(t<4?6:1.4),fr:paw*1.9,ear:slump*.6+ (t>4?.18:0)});fox.face({...AFACE,open:1.12,look:[0,0],mw:.7,mh:t>27.9?.35+.3*Math.sin(t*2.6):.2});
 fox.g.updateMatrixWorld(true);const nose=fox.mouth.getWorldPosition(V()).add(V(-.05,.12,.18));const snore=t>16.2&&t<22?.05+.045*Math.sin(t*2.6):t>27.9?.17+.15*Math.sin(t*2.6):0;bub.visible=snore>.02;bub.scale.setScalar(Math.max(.001,snore));bub.position.copy(nose).add(V(-snore*.6,0,snore*.8));
 zt.forEach((m,i)=>{const u=((t-28.1)*.42+i/3)%1;m.visible=t>28.1+i*.5;m.position.copy(nose).add(V(.85+u*.35+Math.sin(u*6+i)*.1,.75+u*1.5,.3));m.scale.setScalar((.5+u*.8)*Math.sin(Math.PI*Math.min(1,u*1.05)));m.quaternion.copy(cam.quaternion)});
 // the hamster judge
 const dance=seg(t,8.3,11.0),sleep=smooth(t,15.8,16.2)*(1-smooth(t,23.3,23.6));let hx=0,hz=-1.15,hy=1.05;const near=smooth(t,24.0,24.5)*(1-smooth(t,27.3,27.8));hx=lerp(0,-.05,near);hz=lerp(-1.15,1.0,near);hy=lerp(1.05,0,near)+Math.sin(near*Math.PI)*.8;const hs=t<24?1:lerp(1,1.35,near);ham.g.scale.setScalar(hs);
 ham.g.position.set(hx,hy,hz);ham.g.rotation.y=dance?Math.sin((t-8.3)*4)*1.4:0;const b=(t-8.3)*Math.PI/.3;
 ham.pose({...APOSE,y:dance?Math.abs(Math.sin(b))*.22:0,pitch:sleep?0:.95,hx:sleep?.35:-.25,hz:dance?Math.sin(b)*.3:0,roll:dance?Math.sin(b)*.25:0,crouch:sleep*.75,fl:dance?1.4+Math.sin(b):.9,fr:dance?1.4-Math.sin(b):t>11.2&&t<14.2?1.2+Math.sin(t*7):near>.5?2.0:.9,phase:t*5});ham.face({...AFACE,open:sleep>.5?.06:t<8.3&&t>6.2?.45:1*blink(t,.5),look:t>11.2&&t<14.2?[-.7,.2]:[0,0],mw:dance?1.8:1.1,mh:dance?.9:near>.5?1.0:.3});
 // signs: minute, hour, winner, truth
 const vis=[[2.7,8.2,0],[15.6,18.6,1],[24.7,27.2,2],[27.9,40,3]].find(v=>t>=v[0]&&t<v[1]);sign.visible=!!vis;if(vis){sign.show(vis[2]);const s=ease.back(smooth(t,vis[0],vis[0]+.25,'lin'));sign.scale.setScalar(s*(vis[2]===3?1.25:1)+.001);sign.position.set(vis[2]===2?.15:vis[2]===3?-.5:0,vis[2]===3?2.75:2.75,vis[2]===2?-.6:-.85);sign.rotation.z=Math.sin(t*3)*.03+(vis[2]===1?.09:0)}
 // ball off the helmet, three times
 {ball.visible=seg(t,11.0,14.6);const head=V(pip.g.position.x+.0,2.38,.55),h0=V(.0,2.3,-.9);const P=[[11.1,h0],[HIT[0],head],[12.15,h0],[HIT[1],head],[13.05,h0],[HIT[2],head],[14.6,V(-3.2,1.2,1.6)]];let i=0;while(i<P.length-2&&t>=P[i+1][0])i++;const u=clamp((t-P[i][0])/(P[i+1][0]-P[i][0]));ball.position.copy(P[i][1]).lerp(P[i+1][1],u);ball.position.y+=.55*4*u*(1-u);ball.rotation.set(t*8,t*3,0)}
 // sweat
 for(let i=0;i<NS;i++){const T0=16.2+i*.4,k=t-T0;let s=0;const p=V();if(k>0&&k<1.1&&t<22.9){const a=(i*2.4)%1.6-.8;p.set(a*.62,.95-k*.55-(k>.6?(k-.6)**2*4:0),.5*Math.cos(a)+.12).applyMatrix4(pip.g.matrixWorld);s=.05*Math.min(1,k*6)}M.compose(p,Q,V(s,s*1.4,s));sw.setMatrixAt(i,M)}sw.instanceMatrix.needsUpdate=true;conf(t);
 const c=kf(t,[[0,[.05,2.0,6.4]],[2.3,[.05,2.0,6.0]],[2.9,[0,2.6,8.2]],[8,[0,2.5,7.9]],[8.6,[0,2.5,7.4]],[11,[0,2.5,7.4]],[11.4,[-.1,2.5,7.8]],[15,[0,2.5,8]],[17,[0,2.3,7.9]],[19,[-.55,1.9,4.9]],[22.4,[-.6,1.85,4.3]],[22.9,[-.45,2.1,8.4],'out'],[24.4,[-.4,2.4,9.6]],[27.2,[-.3,2.4,9.4]],[28.2,[.05,2.4,8.9]],[33,[.05,2.4,8.3]]]);
 const l=kf(t,[[0,[.05,1.75,.3]],[2.3,[.05,1.75,.3]],[2.9,[0,2.05,0]],[17,[0,1.95,0]],[19,[-.6,1.6,.4]],[22.4,[-.7,1.6,.4]],[22.9,[-.45,1.6,0],'out'],[24.4,[-.4,1.95,0]],[27.2,[-.3,2.0,0]],[28.2,[.05,2.1,0]],[33,[.05,2.1,0]]]);
 const s=(t>23.35?.1*Math.exp(-(t-23.35)*7):0);const[ax,ay]=shake(t,s,50);cam.position.set(c[0]+ax,c[1]+ay,c[2]);cam.lookAt(l[0]+ax*.5,l[1]+ay*.5,l[2])});
