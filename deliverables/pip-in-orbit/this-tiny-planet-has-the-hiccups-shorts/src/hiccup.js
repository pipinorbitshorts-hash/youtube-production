import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,makeShip,bursts,bump,ring,seg,smooth,track,FOOT,teal,coral,orange,yellow} from './pipkit.js';
const D=33;
const H=[[.12,2.0,1.5],[4.6,2.6,1.7],[7.3,3.3,1.9],[13.1,4.3,2.1],[19.3,3.0,1.8]]; // hiccups: time, height, air time
const PH=[27.6,29.0]; // Pip's own hiccups
const K=setup({dur:D,env:.4,exposure:1.08,captions:[
 {t0:0,t1:1.4,s:'*HIC!*',size:190,y:1290},{t0:1.6,t1:4.5,s:'This tiny planet\nhas the *hiccups*'},{t0:4.6,t1:5.6,s:'*HIC!*',size:170,y:1290},{t0:5.8,t1:7.2,s:'They keep\ngetting *bigger*'},{t0:7.3,t1:8.3,s:'*HIC!!*',size:190,y:1290},
 {t0:9.5,t1:13.05,s:'Cure one:\n*hold your breath*'},{t0:13.1,t1:14.4,s:'*HIC!!!*',size:210,y:1290},{t0:15.6,t1:19.2,s:'Cure two:\n*drink some water*'},{t0:19.3,t1:20.3,s:'*HIC!*',size:170,y:1290},
 {t0:21.4,t1:23.6,s:'Cure three…'},{t0:23.7,t1:24.8,s:'*BOO!*',size:220},{t0:25.2,t1:27.4,s:'It *worked*'},{t0:27.6,t1:28.6,s:'*hic*',size:130,y:250},{t0:29,t1:29.8,s:'*hic.*',size:130,y:250},{t0:30.3,t1:33,s:'*Your turn.*',size:120}]});
const{scene,cam,sun}=K;scene.background=sky('#0a1433','#1d3270','#5a3f9c',11);
sun([-5,7,9],3,'#fff3dd',7);scene.add(new THREE.HemisphereLight('#a8d0ff','#4a2a66',1));const rim=new THREE.DirectionalLight('#ff9ad8',1.8);rim.position.set(6,1,-6);scene.add(rim);
const R0=2.05,C=V(0,-1.75,0);
const world=new THREE.Group();world.position.copy(C);scene.add(world);const ball=new THREE.Group();world.add(ball);
const pm=mat('#fff',{roughness:.7,map:tex(2048,1024,(c,w,h)=>{c.fillStyle='#7ed67a';c.fillRect(0,0,w,h);const R=rng(5);for(let i=0;i<60;i++){c.fillStyle=['#5fbb62','#93e38c','#55b3c6'][i%3];c.beginPath();c.ellipse(R()*w,R()*h,40+R()*90,25+R()*50,R()*3,0,7);c.fill()}})});
sph(R0,pm,[0,0,0],ball);
// face
const wm=mat('#fff',{roughness:.2}),bm=mat('#1b1b2e',{roughness:.15}),pink=mat('#ff8fa8',{roughness:.6}),hl=mat('#fff',{emissive:'#fff'});
const eyes=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.62,.38,1.84);g.rotation.y=k*.3;ball.add(g);const w=sph(.4,wm,[0,0,0],g);w.scale.set(1,1.15,.4);const p=sph(.21,bm,[0,0,.13],g);p.scale.set(1,1.1,.35);const h=sph(.06,hl,[.07,.1,.2],g);g.p=p;g.h=h;[w,p,h].forEach(x=>x.castShadow=false);return g});
const cheeks=[-1,1].map(k=>{const m=sph(.3,pink,[k*1.12,-.18,1.62],ball);m.scale.set(1,.7,.35);m.rotation.y=k*.6;m.castShadow=false;return m});
const mouth=sph(.3,mat('#7a1f3d',{roughness:.4}),[0,-.38,1.93],ball);mouth.castShadow=false;const tongue=sph(.18,pink,[0,-.5,2.0],ball);tongue.castShadow=false;
function pface(open,lx,ly,mw,mh,ck=1){eyes.forEach(e=>{e.scale.y=Math.max(.07,open);e.p.position.set(lx*.13,ly*.15,.13);e.h.position.set(lx*.13+.07,ly*.15+.1,.2)});mouth.scale.set(mw,mh,.35);tongue.visible=mh>.7;tongue.scale.set(mw*.8,mh*.5,.3);tongue.position.y=-.38-mh*.13;cheeks.forEach(c=>{c.scale.set(ck,.7*ck,.35+.5*(ck-1))})}
// things that live on the planet
const items=[];function plant(a,b,build){const g=new THREE.Group();build(g);world.add(g);const n=V(Math.sin(a)*Math.cos(b),Math.cos(a)*Math.cos(b),Math.sin(b));items.push({g,n,w:.6+items.length%4*.17,sp:(items.length%2?1:-1)});g.quaternion.setFromUnitVectors(V(0,1,0),n)}
const tree=s=>g=>{cyl(.05*s,.07*s,.3*s,mat('#8a5a3a'),[0,.13*s,0],g);mesh(new THREE.ConeGeometry(.26*s,.55*s,24),mat('#2fa36b'),[0,.5*s,0],g);mesh(new THREE.ConeGeometry(.2*s,.45*s,24),mat('#3dbb7c'),[0,.76*s,0],g)};
const flower=col=>g=>{cyl(.02,.02,.22,mat('#3a9a55'),[0,.11,0],g);for(let i=0;i<5;i++)sph(.065,mat(col),[Math.cos(i*1.257)*.08,.26,Math.sin(i*1.257)*.08],g);sph(.055,yellow,[0,.28,0],g)};
plant(-1.05,-.15,tree(1.1));plant(-1.35,.1,tree(.8));plant(.5,-.45,tree(1));plant(1.45,.1,tree(.75));plant(-.38,-.5,tree(.85));plant(1.2,.35,flower('#ff7ab0'));plant(-.95,.45,flower('#ffd0f0'));plant(-1.7,.3,flower('#fff'));plant(.62,.4,flower('#ff9d5c'));
const ship=makeShip();ship.scale.setScalar(.5);const sg=new THREE.Group();ship.position.y=.66;sg.add(ship);world.add(sg);const sn=V(Math.sin(.95),Math.cos(.95),-.12).normalize();sg.quaternion.setFromUnitVectors(V(0,1,0),sn);items.push({g:sg,n:sn,w:.75,sp:.4});
const pip=makePip();scene.add(pip.g);const PS=.78;
// props
const bucket=new THREE.Group();{const m=mat('#4aa8ff',{metalness:.2});mesh(new THREE.CylinderGeometry(.36,.27,.5,40,1,true),mat('#4aa8ff',{side:THREE.DoubleSide}),[0,0,0],bucket);cyl(.27,.27,.03,m,[0,-.25,0],bucket);const w=cyl(.33,.33,.02,mat('#bff0ff',{roughness:.05}),[0,.16,0],bucket);bucket.w=w;const h=mesh(new THREE.TorusGeometry(.36,.025,10,40,Math.PI),mat('#eee'),[0,.24,0],bucket)}scene.add(bucket);
const NW=160,water=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,10),mat('#8fe3ff',{roughness:.05,transparent:true,opacity:.85}),NW);water.frustumCulled=false;scene.add(water);
function makeMask(){const g=new THREE.Group(),p=mat('#8a3ffc'),w=mat('#fff');const f=sph(.62,p,[0,0,0],g);f.scale.set(1,1.05,.4);for(const k of[-1,1]){const h=mesh(new THREE.ConeGeometry(.15,.5,24),yellow,[k*.42,.68,0],g);h.rotation.z=-k*.4;const e=sph(.17,mat('#ffe94a',{emissive:'#b89000'}),[k*.24,.15,.2],g);e.scale.set(1,.8,.4);sph(.07,bm,[k*.22,.13,.27],g);const br=box(.34,.09,.1,.04,bm,[k*.25,.36,.2],g);br.rotation.z=k*.45}const m=box(.72,.26,.1,.05,bm,[0,-.27,.2],g);for(let i=0;i<5;i++){const c=mesh(new THREE.ConeGeometry(.07,.17,4),w,[-.28+i*.14,-.22,.27],g);c.rotation.x=Math.PI}return g}
const mask=makeMask();scene.add(mask);
const top=V(0,C.y+R0,0);
const dust=bursts(scene,H.map(h=>({t:h[0],pos:[0,top.y,.3],up:.5})).concat(H.map(h=>({t:h[0]+h[2],pos:[0,top.y,.4],s:.7,v:.5}))),{size:.13,speed:2.6,life:.7,grav:-3,color:'#eaffd8',basic:false});
const stars=bursts(scene,[{t:23.7,pos:[0,.2,3.0],v:1.8}],{size:.12,speed:3,life:.8,grav:0});
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),R=rng(3),wr=[...Array(NW)].map(()=>[R()-.5,R()-.5,R()-.5,R()]);
window.EVENTS=null;
K.expose(t=>{
 // planet body: inhale before each hiccup, snap after
 let sq=0;for(const[h,a]of H){sq+=.05*smooth(t,h-.35,h-.03)*(t<h?1:0);if(t>h)sq+=.028*a*Math.sin((t-h)*20+1.2)*Math.exp(-(t-h)*4.5)}
 for(const p of PH)sq+=ring(t,p+.1,20,6)*.02;
 const breath=kf(t,[[9.6,0],[12.6,.2],[13.05,.23],[13.15,0,'lin']]),gulp=t>17.6&&t<19.2?Math.sin((t-17.6)*9)*.02:0;
 const sy=1+sq+breath+gulp,sx=1-sq*.55+breath;ball.scale.set(sx,sy,sx);const topY=C.y+R0*sy;
 world.position.y=C.y+(t>30.2?Math.abs(Math.sin((t-30.2)*9))*.05*(t<31.4?1:0):0);world.rotation.z=Math.sin(t*.8)*.02+ring(t,23.75,34,2.2)*.05;
 pm.emissive.set('#ff2a48');pm.emissiveIntensity=clamp(breath*4.2)*.75;
 // planet expression
 const F={calm:[1,0,.9,.8,.35,1],hic:[1.25,0,.6,.8,1.3,1],shy:[.7,.5,-.3,.6,.25,1.25],puff:[.35,0,.6,.4,.3,1.7],gulp:[.5,0,1,.7,1,1.1],scream:[1.35,0,.3,1.5,1.9,1],relief:[1,0,.8,1.5,.6,1.1],giggle:[.18,0,.6,1.6,.9,1.2],cover:[1,0,.9,.9,.4,1]};
 const f=track(t,[[0,'hic'],[1.3,'shy'],[3,'calm'],[4.6,'hic'],[5.9,'shy'],[7.3,'hic'],[8.7,'shy'],[9.7,'puff'],[13.1,'scream'],[14.6,'shy'],[16.6,'gulp'],[18.7,'calm'],[19.3,'hic'],[20.7,'shy'],[21.5,'calm'],[23.72,'scream'],[25.1,'relief'],[27.6,'calm'],[29.2,'giggle'],[30.3,'scream']],F,.12,'io');const bl=blink(t,.7);pface(f[0]*(f[0]>.5?bl:1),f[1],f[2],f[3],f[4],f[5]);
 // passengers
 let hop=0;for(const[h,a,d]of H)hop+=a*bump(t,h+.03,d);
 items.forEach(it=>{let y=0,r=0;for(const[h,a,d]of H){const b=bump(t,h+.03,d*(.45+.4*it.w));y+=a*it.w*.42*b;r+=b*it.sp*.35}
  const s=1+breath;it.g.position.copy(it.n.clone().multiply(V(sx,sy,sx)).multiplyScalar(R0-.03+y));it.g.quaternion.setFromUnitVectors(V(0,1,0),it.n).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),r))});
 // Pip: on top except for the BOO trip to the front
 const down=smooth(t,21.9,22.7)*(1-smooth(t,25.3,26.1));
 const ang=down*1.0; // around the front of the ball, floating
 let px=0,py=topY+FOOT*PS-.03+hop,pz=.15;
 for(const p of PH)py+=.5*bump(t,p,.5);
 if(down>0){const target=V(-1.05,-2.95,2.9);let a=V(px,py,pz).lerp(target,down);a.x-=Math.sin(down*Math.PI)*1.6;a.z+=Math.sin(down*Math.PI)*1;
  const pu=smooth(t,23.55,23.72,'back');const boo=V(0.0,-3.3,3.0);if(t>23.5&&t<25.3)a.lerp(boo,pu*down);px=a.x;py=a.y;pz=a.z}
 pip.g.position.set(px,py,pz);pip.g.scale.setScalar(PS);
 let ry=0,rx=0,rz=0;for(const[h,a,d]of H){const u=clamp((t-h)/d);if(u>0&&u<1){rx-=ease.io(u)*Math.PI*2*(a>3?1:0);rz+=Math.sin(u*Math.PI)*.25*(a>3?0:1)}}
 if(down>0)ry=down*(t<25.3?Math.PI*.86:Math.PI*.4);
 pip.g.rotation.set(rx,ry,rz);
 pip.act(t,[[0,'flail'],[1.62,'crouch'],[1.95,'hips'],[4.6,'flail'],[6.3,'crouch'],[6.6,'idle'],[7.3,'flail'],[9.2,'crouch'],[9.6,'pointUp'],[11,'hips'],[13.1,'flail'],[15.2,'crouch'],[15.6,'hold'],[19.3,'flail'],[21.1,'crouch'],[21.4,'think'],[22,'idle'],[23.0,'hold'],[23.6,'scare'],[25.2,'idle'],[26.2,'cheer'],[27.4,'idle'],[27.6,'recoil'],[28.2,'sad'],[29,'recoil'],[29.6,'sad'],[30.3,'flail']],
  [[0,'scream'],[1.6,'down'],[4.6,'scream'],[6.3,'down'],[7.3,'scream'],[9.2,'flat'],[9.7,'up'],[11,'down'],[13.1,'scream'],[15.3,'squint'],[15.8,'down'],[19.3,'scream'],[21.2,'flat'],[21.6,'grin'],[26.1,'happy'],[27.6,'shock'],[28.1,'down'],[29,'shock'],[29.5,'down'],[30.3,'scream']]);
 if(hop>.1&&t<21){const w=Math.sin(t*22)*.5;pip.aL.rotation.z-=w*.6;pip.aR.rotation.z+=w*.6;pip.lL.rotation.x+=w;pip.lR.rotation.x-=w}
 if(t>30.3)pip.g.position.y+=Math.max(0,.5*bump(t,30.3,.5));
 pip.g.updateMatrixWorld(true);
 // bucket and water: Pip tips it over the edge into the open mouth
 bucket.visible=t>15.5&&t<19.9;const tip=smooth(t,16.6,17.2)*(1-smooth(t,18.4,18.7));const bp=V(0,-.42,.62).applyMatrix4(pip.g.matrixWorld);
 if(t<19.3){bucket.position.copy(bp).add(V(0,0,tip*.35));bucket.rotation.set(tip*2.0,0,0)}else{const k=t-19.3;bucket.position.set(.4+k*3,topY+1+k*5-k*k*4,.7+k);bucket.rotation.set(k*7,0,k*9)}bucket.scale.setScalar(ease.back(clamp((t-15.5)/.25))||.001);bucket.w.visible=t<17.1;
 for(let i=0;i<NW;i++){const te=17.0+i/NW*1.4,k=t-te,f=wr[i];let s=0,p=V();if(k>0&&k<.62){const u=k/.62;p.set(f[0]*.22,lerp(topY+.55,C.y-.35*sy,u*u*.8+u*.2),1.25+Math.sin(u*2.0)*1.35+f[2]*.12-.35*u);s=(.07+f[3]*.07)*Math.min(1,k*14)}
  M.compose(p,Q,V(s,s*1.5,s));water.setMatrixAt(i,M)}water.instanceMatrix.needsUpdate=true;
 // mask: on Pip for the scare, then on the planet
 mask.visible=(t>22.95&&t<25.4)||t>30.2;
 if(t<26){const a=smooth(t,22.95,23.2,'back');mask.position.copy(V(0,.42,.74).applyMatrix4(pip.g.matrixWorld));mask.quaternion.copy(pip.g.quaternion);mask.scale.setScalar(PS*1.12*(a||.001)*(1-smooth(t,25.2,25.4)||.001))}
 else{const a=smooth(t,30.2,30.45,'back');mask.position.set(0,lerp(-3.6,C.y+.12,a),2.45);mask.rotation.set(0,0,Math.sin(t*20)*.05);mask.scale.setScalar(2.35*(a||.001))}
 dust(t);stars(t);
 const big=kf(t,[[0,10.4],[1.5,10.2],[4.5,9.6],[5,11.4,'out'],[7.2,10.6],[7.8,12.2,'out'],[9.6,9.8],[13,9.9],[13.5,13.6,'out'],[15.5,9.7],[19.2,9.3],[19.8,11.8,'out'],[21.5,9.6],[23.5,8.8],[23.75,9.9,'out'],[25.4,9.6],[27.4,8.8],[30.2,8.9],[30.5,10,'out'],[33,9.6]]);
 const cy=.62+kf(t,[[0,.5],[1.5,-.3],[4.5,-.3],[5.1,.7,'out'],[7.2,-.2],[7.9,1.0,'out'],[9.6,-.3],[13,-.4],[13.7,1.5,'out'],[15.5,-.3],[19.2,-.4],[19.9,.7,'out'],[21.5,-.4],[23.5,-1],[25.4,-.9],[27.4,-.1],[33,-.3]]);
 let sh=0;for(const[h,a]of H)if(t>h)sh+=.035*a*Math.exp(-(t-h)*7);if(t>23.7)sh+=.12*Math.exp(-(t-23.7)*6);if(t>30.3)sh+=.12*Math.exp(-(t-30.3)*6);const[ax,ay]=shake(t,sh,55);
 cam.position.set(ax+Math.sin(t*.3)*.25,cy+.35+ay,big+.7);cam.lookAt(ax*.5,cy+ay*.5,0)});
