import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,track,FOOT,teal,coral,cream,orange,yellow,grey} from './pipkit.js';
const D=32;
// leaks: time it opens, time it is plugged, position on the wall, what plugs it
const L=[[.12,2.2,-1.25,3.0,'aL'],[3.0,4.1,1.25,3.1,'aR'],[5.0,6.2,-1.35,.95,'lL'],[7.0,8.2,1.4,1.05,'lR'],[9.0,10.3,.05,4.35,'head'],[11.2,12.6,.0,1.85,'back']];
const CL=26.0;
const K=setup({dur:D,env:.42,exposure:1.05,captions:[{t0:0,t1:2.1,s:'*One* leak.',size:125},{t0:3.0,t1:4.6,s:'*Two* leaks.',size:125},{t0:5.0,t1:6.6,s:'*Three.*',size:135},{t0:7.0,t1:8.6,s:'*Four!*',size:145},{t0:9.0,t1:10.7,s:'*Five!!*',size:155},{t0:11.2,t1:13.0,s:'*SIX!!!*',size:175},{t0:13.8,t1:16.4,y:1690,s:'Pip did it.'},{t0:16.7,t1:19,y:1690,s:"Pip also *can't move*"},{t0:20.4,t1:22.8,y:1760,s:"What's *that* switch?"},{t0:29.2,t1:32,s:'It was in *flute mode*'}]});
const{scene,cam,sun}=K;scene.background=new THREE.Color('#1b2350');
sun([-4,8,9],2.7,'#fff0d8',8);scene.add(new THREE.HemisphereLight('#d8f4ff','#5a4a80',.95));
// curved cabin wall with panels
const WZ=-.55;const wt=tex(1024,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f8f9a');g.addColorStop(1,'#56c0b4');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(10,50,70,.35)';c.lineWidth=7;for(let i=1;i<4;i++){c.beginPath();c.moveTo(0,i*256);c.lineTo(w,i*256);c.stroke()}for(let r=0;r<4;r++)for(let i=0;i<4;i++){const x=i*256+(r%2)*128;c.beginPath();c.moveTo(x,r*256);c.lineTo(x,r*256+256);c.stroke();c.fillStyle='rgba(255,255,255,.28)';for(const[a,b]of[[22,22],[234,22],[22,234],[234,234]]){c.beginPath();c.arc((x+a)%w,r*256+b,8,0,7);c.fill()}}});
const wall=mesh(new THREE.PlaneGeometry(9,9),mat('#fff',{map:wt,roughness:.7}),[0,3.6,WZ],scene);wall.castShadow=false;box(9,.2,5,.05,mat('#39457f',{roughness:.8}),[0,-.1,1.6],scene);box(9,.22,.12,.05,cream,[0,.12,WZ+.08],scene);
const p1=cyl(.1,.1,9,coral,[0,6.35,WZ+.15],scene);p1.rotation.z=Math.PI/2;const p2=cyl(.07,.07,9,yellow,[0,6.65,WZ+.15],scene);p2.rotation.z=Math.PI/2;
const holes=L.map(l=>{const g=new THREE.Group();g.position.set(l[2],l[3],WZ+.02);scene.add(g);mesh(new THREE.TorusGeometry(.17,.045,12,36),grey,[0,0,0],g);mesh(new THREE.CircleGeometry(.17,32),new THREE.MeshBasicMaterial({color:'#070b22'}),[0,0,.005],g).castShadow=false;return g});
// air rushing to each open hole
const NA=300,air=new THREE.InstancedMesh(new THREE.CapsuleGeometry(1,5,4,8),new THREE.MeshBasicMaterial({color:'#e8fbff',transparent:true,opacity:.75,toneMapped:false}),NA);air.frustumCulled=false;scene.add(air);const R=rng(8),ar=[...Array(NA)].map(()=>[R()*6.28,R(),R(),R()]);
// loose stuff: a snack that gets sucked onto the first hole, papers
const ck=new THREE.Group();scene.add(ck);cyl(.2,.2,.07,mat('#d99a55',{roughness:.8}),[0,0,0],ck).rotation.x=Math.PI/2;for(let i=0;i<6;i++)sph(.034,mat('#5a3423'),[Math.cos(i*2.4)*.11,Math.sin(i*2.4)*.11,.035],ck);
const bits=[0,1,2,3,4].map(i=>mesh(new THREE.PlaneGeometry(.3,.38),mat(['#fff','#ffe9a8','#ffd0dc','#d2f0ff','#fff'][i],{side:THREE.DoubleSide}),null,scene));
// switch panel in the foreground
const sw=new THREE.Group();sw.position.set(1.18,1.62,1.75);sw.rotation.y=-.18;scene.add(sw);box(1.15,1.5,.16,.1,cream,[0,0,0],sw);cyl(.07,.09,2.2,grey,[0,-1.6,-.05],sw);
const icon=(on)=>tex(256,256,(c)=>{c.fillStyle=on?'#ffe3dc':'#dff7ea';c.beginPath();c.roundRect(4,4,248,248,40);c.fill();c.strokeStyle=on?'#ff5a3d':'#1fae74';c.lineWidth=10;c.beginPath();c.roundRect(8,8,240,240,38);c.stroke();for(let y=0;y<2;y++)for(let x=0;x<3;x++){c.beginPath();c.arc(60+x*68,92+y*72,22,0,7);if(on){c.fillStyle='#1b2350';c.fill()}else{c.fillStyle='#1fae74';c.fill();c.strokeStyle='#0d6b45';c.lineWidth=6;c.stroke()}}});
mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map:icon(true),transparent:true,toneMapped:false}),[-.3,.42,.09],sw);mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map:icon(false),transparent:true,toneMapped:false}),[.3,.42,.09],sw);
box(.62,.26,.08,.1,mat('#2b3364'),[0,-.12,.08],sw);const lev=new THREE.Group();lev.position.set(0,-.12,.1);sw.add(lev);cyl(.04,.04,.34,grey,[0,.17,0],lev);sph(.1,coral,[0,.37,0],lev);lev.rotation.x=.9;
const sign=new THREE.Group();sign.position.set(0,-.36,.12);sw.add(sign);mesh(new THREE.PlaneGeometry(.95,.3),new THREE.MeshBasicMaterial({map:tex(512,160,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(0,0,w,h,34);c.fill();c.fillStyle='#23233a';c.font='76px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('FLUTE MODE',w/2,h/2+4)}),transparent:true,side:THREE.DoubleSide,toneMapped:false}),[0,-.15,0],sign);
const pip=makePip();scene.add(pip.g);
const pops=bursts(scene,L.map(l=>({t:l[0],pos:[l[2],l[3],WZ+.1],v:.8})).concat([{t:CL,pos:[.95,1.8,1.95],s:.9}]),{size:.08,speed:2.4,life:.5});const puff=bursts(scene,[{t:25.75,pos:[.45,2.1,1.0],s:1.1,v:.3}],{size:.07,speed:1.6,life:.5,grav:0,color:'#fff'});
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=V(0,1,0);
const tw=V(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion();
function reach(l,target,k){if(k<=0)return;l.parent.updateWorldMatrix(true,false);const loc=l.parent.worldToLocal(tw.copy(target)).sub(l.position);const len=loc.length();q1.setFromUnitVectors(V(0,-1,0),loc.normalize());l.quaternion.slerp(q1,k);l.scale.y=lerp(l.scale.y,Math.max(.6,len/.43),k)}
K.expose(t=>{
 const closed=t>=CL;const stuck=t>=12.6&&!closed;
 // Pip runs to each leak, then ends pinned across the wall
 const x=kf(t,[[0,.55],[.5,.55],[2.1,-.45,'out'],[3.0,-.45],[4.0,.0],[26.3,0],[26.9,-.62],[34,-.62]]);let y=kf(t,[[0,FOOT],[4.1,FOOT],[4.9,FOOT],[6.2,FOOT+.45],[7.1,FOOT+.45],[8.2,FOOT+.95],[9.2,FOOT+.95],[10.3,FOOT+1.25],[12.3,FOOT+1.25],[34,FOOT+1.25]]);const z=kf(t,[[0,.75],[2.1,.35],[4.1,.3],[10.3,.25],[11.6,.4],[12.6,.02,'back']]);
 const fall=closed?clamp((t-CL-.35)/.55):0;if(closed)y=lerp(FOOT+1.25,FOOT-.5,ease.bounce(fall))+(t>29.6?.5*smooth(t,29.6,29.9):0);
 pip.g.position.set(x+(seg(t,3,13)?Math.sin(t*37)*.008:0),y,closed?lerp(.02,.5,fall):z);pip.g.rotation.set(0,kf(t,[[0,-.5],[.4,-.9],[2.2,-.35],[3.0,.0],[3.4,.5],[4.2,.1],[34,0]]),0);
 pip.lL.scale.y=pip.lR.scale.y=1;pip.act(t,[[0,'hold'],[.15,'recoil'],[.9,'idle'],[2.0,'point'],[3.05,'recoil'],[13,'idle'],[26.1,'flail'],[26.95,'sit'],[29.6,'think'],[30.6,'hold']],
  [[0,'happy'],[.15,'shock'],[1.0,'left'],[2.2,'happy'],[3.05,'shock'],[3.5,'right'],[4.2,'grin'],[5.05,'shock'],[5.5,'down'],[6.3,'squint'],[7.05,'shock'],[7.5,'down'],[8.3,'squint'],[9.05,'scream'],[9.6,'up'],[10.4,'shut'],[11.2,'scream'],[11.8,'shock'],[12.7,'squint'],[13.8,'happy'],[16.7,'left'],[17.5,'right'],[18.2,'flat'],[19.6,'right'],[21.0,'o'],[23.0,'squint'],[25.1,'o'],[25.7,'shut'],[26.05,'shock'],[27.0,'flat'],[28.0,'right'],[29.6,'right'],[30.6,'happy']],{breathe:stuck?.3:1});
 if(seg(t,1.1,2.1)){pip.walk(t,16,.8)}else pip.core.position.y=0;
 pip.head.rotation.z=stuck?Math.sin(t*1.7)*.05:0;pip.head.scale.setScalar(1);
 if(seg(t,24.6,25.7))pip.head.scale.setScalar(1+.14*smooth(t,24.6,25.6));if(stuck&&t>19.6)pip.head.rotation.y=lerp(0,.5,smooth(t,19.6,20.2));if(seg(t,25.7,26))pip.head.position.z=.12;else pip.head.position.z=0;
 pip.g.updateMatrixWorld(true);
 const rel=closed?1-smooth(t,CL+.25,CL+.45):1;const wob=(i)=>stuck?Math.sin(t*(23+i*3))*.012:0;
 [pip.aL,pip.aR,pip.lL,pip.lR].forEach((l,i)=>{const h=L[i],k=smooth(t,h[1]-.28,h[1],'back')*rel;reach(l,V(h[2]+wob(i),h[3]+wob(i+2),WZ+.06),k)});
 // a free arm strains for the switch near the end: it cannot reach, so Pip tries a boot, then breath
 if(seg(t,21.4,24.4)){const s=Math.sin((t-21.4)*Math.PI/1.5);pip.lR.rotation.z+=0}
 // antenna plugs hole five; stretch it upward
 const hk=smooth(t,10.0,10.3,'back')*rel;pip.head.children.forEach((c,i)=>{});ant(hk);
 // air streaks
 for(let i=0;i<NA;i++){const h=L[i%6],f=ar[i],on=t>h[0]&&t<h[1];let s=0;const p=V();if(on){const u=(f[1]+t*(1.3+f[2]*.9))%1,r=(1-u)**1.4*(1.2+f[3]*1.3),a=f[0]+u*1.5;p.set(h[2]+Math.cos(a)*r,h[3]+Math.sin(a)*r*.9,WZ+.1+(1-u)*(.5+f[2]*2.0));const d=V(h[2],h[3],WZ).sub(p).normalize();Q.setFromUnitVectors(Y,d);s=.027*Math.sin(u*Math.PI)}M.compose(p,Q,V(s,s*1.3,s));air.setMatrixAt(i,M)}air.instanceMatrix.needsUpdate=true;
 holes.forEach((g,i)=>{const o=smooth(t,L[i][0],L[i][0]+.12,'back')*(closed?1-smooth(t,CL,CL+.15):1);g.scale.setScalar(o+.001);g.visible=o>.01});
 // snack is pulled out of Pip's hand
 {const u=smooth(t,.15,.55,'in');ck.position.set(lerp(.05,L[0][2],u),lerp(1.05,L[0][3],u),lerp(1.35,WZ+.12,u));ck.rotation.z=u*7;if(t>2.0){const k=t-2.0;ck.position.set(L[0][2]-k*.25,Math.max(.12,L[0][3]+k*1.0-k*k*5),WZ+.35+Math.min(k,.8)*.9);ck.rotation.x=Math.min(k*4,1.5)}if(t>30.3){const h=V(0,-.52,.72).applyMatrix4(pip.g.matrixWorld);ck.position.copy(h);ck.rotation.set(0,0,0);ck.scale.setScalar(ease.back(smooth(t,30.3,30.55,'lin'))+.001)}else ck.scale.setScalar(1.15)}
 bits.forEach((b,i)=>{const h=L[(i+1)%6];const a=t*2.2+i*1.3;const busy=smooth(t,3,5)*(1-smooth(t,12.6,13.4));b.position.set(Math.cos(a)*(1.5+i*.15)*busy+(1-busy)*(-1.9+i*.9),lerp(.04+i*.004,2.6+Math.sin(a*1.4)*1.5,busy),lerp(1.9+(i%3)*.3,1.0+Math.sin(a)*.5,busy));b.rotation.set(lerp(-Math.PI/2,a*1.3,busy),a*busy,i)});
 // the switch
 sw.scale.setScalar(.84);const vs=smooth(t,18.6,19.6);sw.position.set(lerp(3.6,.92,vs),1.62,kf(t,[[26.3,1.75],[27.8,.55]]));lev.rotation.set(0,0,t<CL?.75:lerp(.75,-.75,smooth(t,CL,CL+.12,'back')));const sg=smooth(t,27.6,28.1);sign.rotation.x=lerp(-2.9,0,sg)+(t>27.9?ring(t,27.9,14,3)*.35:0);sign.visible=t>27.6;sw.position.y=1.62;
 pops(t);puff(t);
 const cp=kf(t,[[0,[0,2.9,8.6]],[2.2,[-.2,2.9,8.2]],[3.2,[0,2.9,8.6]],[13,[0,2.9,8.7]],[14.2,[0,3.0,6.9]],[16.4,[0,3.0,6.7]],[17,[0,2.9,8.2]],[18.6,[0,2.9,8.2]],[19.8,[.55,2.5,6.1]],[23,[.62,2.45,5.7]],[25.6,[.62,2.45,5.4]],[26.2,[.3,2.6,7.6],'out'],[27.5,[.2,2.2,7.2]],[28.4,[.15,1.9,7.1]],[32,[.15,1.9,6.9]]]);
 const cl=kf(t,[[0,[0,2.55,0]],[2.2,[-.2,2.5,0]],[3.2,[0,2.55,0]],[13,[0,2.65,0]],[14.2,[0,2.75,0]],[16.4,[0,2.75,0]],[17,[0,2.6,0]],[18.6,[0,2.6,0]],[19.8,[.55,2.35,0]],[25.6,[.6,2.3,0]],[26.2,[.2,2.2,0],'out'],[27.5,[.15,1.8,0]],[28.4,[.15,1.7,0]],[32,[.15,1.7,0]]]);
 let s=0;for(const l of L)if(t>l[0])s+=.09*Math.exp(-(t-l[0])*8);if(t>3&&t<12.6)s+=.012;if(t>26.9)s+=.09*Math.exp(-(t-26.9)*7);const[ax,ay]=shake(t,s,50);cam.position.set(cp[0]+ax,cp[1]+ay,cp[2]);cam.lookAt(cl[0]+ax*.5,cl[1]+ay*.5,cl[2])});
// antenna parts: the thin rod and ball on top of the helmet
function ant(k){const rod=pip.head.children.find(c=>c.geometry.type==='CylinderGeometry'&&c.geometry.parameters.radiusTop===.025),ball=pip.head.children.find(c=>c.geometry.type==='SphereGeometry'&&Math.abs(c.geometry.parameters.radius-.085)<1e-6);if(k<=.001){rod.scale.y=1;rod.position.set(0,.7,0);rod.rotation.set(0,0,0);ball.position.set(0,.85,0);ball.scale.setScalar(1);return}pip.head.updateWorldMatrix(true,false);const tg=pip.head.worldToLocal(V(L[4][2],L[4][3],WZ+.08));const p=V(0,.85,0).lerp(tg,k),b=V(0,.58,0),d=p.clone().sub(b);rod.position.copy(b).addScaledVector(d,.5);rod.scale.y=d.length()/.25;rod.quaternion.setFromUnitVectors(Y,d.normalize());ball.position.copy(p);ball.scale.setScalar(1+k*1.1)}
