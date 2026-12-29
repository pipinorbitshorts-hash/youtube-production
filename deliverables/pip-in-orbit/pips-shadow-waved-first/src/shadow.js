import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex,blink} from './common.js';
import {V,makePip,bursts,bump,ring,seg,smooth,track,POSES,FOOT,teal,coral,orange,yellow,grey} from './pipkit.js';
const D=34;
const K=setup({dur:D,env:.32,exposure:1.05,captions:[
 {t0:0,t1:2.2,s:"Pip's shadow\n*waved first*"},{t0:3.3,t1:5.6,s:'It moves\n*before* Pip does'},{t0:6.2,t1:9.6,s:'So Pip tried\nto *trick* it'},{t0:10.2,t1:12.5,s:'It was *not*\nplaying'},{t0:12.6,t1:15.4,s:'It was trying to\nsay *something*'},{t0:16.3,t1:18.3,s:'*Bunny?*',size:130},{t0:19.4,t1:22.2,s:'*Behind you.*',size:125},{t0:24.6,t1:25.6,s:'…',size:150},{t0:26.4,t1:28.6,s:'It *was*\na bunny.'},{t0:30.4,t1:34,s:"The bunny's shadow\n*waved first*"}]});
const{scene,cam,sun}=K;scene.background=new THREE.Color('#1a1440');
const key=sun([-1.5,3,12],2.2,'#ffe9c4',9);scene.add(new THREE.HemisphereLight('#c9b8ff','#5a3a70',.8));const rim=new THREE.DirectionalLight('#7fa8ff',1.6);rim.position.set(6,4,-3);scene.add(rim);
// canyon wall and floor
const rock=tex(1024,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3c2f86');g.addColorStop(.6,'#7a5fc4');g.addColorStop(1,'#a07fd6');c.fillStyle=g;c.fillRect(0,0,w,h);const R=rng(8);for(let i=0;i<46;i++){c.fillStyle=R()>.5?'rgba(255,255,255,.055)':'rgba(50,20,110,.06)';c.beginPath();c.ellipse(R()*w,R()*h,50+R()*170,8+R()*20,(R()-.5)*.25,0,7);c.fill()}});
const wall=mesh(new THREE.PlaneGeometry(18,18),mat('#fff',{map:rock,roughness:.95}),[0,5.5,-2],scene);wall.castShadow=false;
const ftex=tex(1024,1024,(c,w,h)=>{c.fillStyle='#a686d2';c.fillRect(0,0,w,h);const R=rng(18);for(let i=0;i<70;i++){const x=R()*w,y=R()*h,r=8+R()*42;c.fillStyle='rgba(90,50,150,.16)';c.beginPath();c.ellipse(x,y,r,r*.8,0,0,7);c.fill();c.fillStyle='rgba(255,240,255,.14)';c.beginPath();c.ellipse(x+3,y+5,r*.8,r*.62,0,0,7);c.fill()}});
const floor=mesh(new THREE.PlaneGeometry(24,24),mat('#fff',{map:ftex,roughness:.95}),[0,0,8],scene);floor.rotation.x=-Math.PI/2;
{const R=rng(4);for(let i=0;i<15;i++){const r=.1+R()*.22,x=(R()<.5?-1:1)*(1.7+R()*2.6);const m=mesh(new THREE.DodecahedronGeometry(r,1),mat('#9a7cc9',{roughness:.9}),[x,r*.5,-1.6+R()*2.4],scene);m.rotation.set(R()*3,R()*3,0)}}
const pip=makePip();scene.add(pip.g);pip.g.scale.setScalar(.95);
// shadow puppets are thin dark layers on the wall
const layer=(z,op=.8)=>{const m=new THREE.MeshBasicMaterial({color:'#2a1656',transparent:false,toneMapped:false});const g=new THREE.Group();g.position.z=z;g.userData.m=m;scene.add(g);return g};
const noSh=g=>g.traverse(o=>{o.castShadow=o.receiveShadow=false});
const sLay=layer(-1.96),sp=makePip({flat:sLay.userData.m});sLay.add(sp.g);sp.g.scale.set(1.35,1.35,.01);{const m=new THREE.MeshBasicMaterial({color:'#d9c4ff',toneMapped:false});sp.eye=[-1,1].map(k=>{const e=sph(.1,m,[k*.19,.05,2.2],sp.head);e.scale.set(1,1.45,.2);return e})}noSh(sLay);
// bunny silhouette made with the shadow's hands
const bLay=layer(-1.955),bm2=sLay.userData.m,bun=new THREE.Group();bLay.add(bun);{const e=(x,y,rx,ry,r=0)=>{const m=sph(1,bm2,[x,y,0],bun);m.scale.set(rx,ry,.01);m.rotation.z=r;return m};e(0,0,.62,.5);bun.e1=new THREE.Group();bun.e2=new THREE.Group();[bun.e1,bun.e2].forEach((g,i)=>{g.position.set(i?.25:-.22,.35,0);bun.add(g);const m=sph(1,bm2,[0,.55,0],g);m.scale.set(.17,.62,.01);g.rotation.z=i?-.25:.12});e(.5,-.12,.3,.22);const ey=mesh(new THREE.CircleGeometry(.08,24),new THREE.MeshBasicMaterial({color:'#c9a6ee',toneMapped:false}),[.2,.1,.02],bun);ey.castShadow=false}noSh(bLay);
// the giant looming shadow
const gLay=layer(-1.91),gm=new THREE.MeshBasicMaterial({color:'#1b0d3f',toneMapped:false});const giant=new THREE.Group();gLay.add(giant);{const e=(x,y,rx,ry,r=0,p=giant)=>{const m=sph(1,gm,[x,y,0],p);m.scale.set(rx,ry,.01);m.rotation.z=r;return m};e(0,1.1,1.9,1.5);e(0,2.7,1.35,1.15);giant.e1=new THREE.Group();giant.e2=new THREE.Group();[giant.e1,giant.e2].forEach((g,i)=>{const k=i?1:-1;g.position.set(k*.7,3.4,0);giant.add(g);e(0,1.05,.42,1.25,0,g)});giant.arm=new THREE.Group();giant.arm.position.set(1.4,1.9,0);giant.add(giant.arm);e(0,.75,.32,.85,0,giant.arm);giant.arm2=new THREE.Group();giant.arm2.position.set(-1.4,1.9,0);giant.add(giant.arm2);e(0,.75,.32,.85,0,giant.arm2);
 for(let i=0;i<9;i++)for(const k of[-1,1]){const f=mesh(new THREE.ConeGeometry(.16,.45,8),gm,[k*(1.75+.1*Math.sin(i)),.25+i*.27,0],giant);f.scale.z=.01;f.rotation.z=-k*1.9}}noSh(gLay);
// the actual bunny: tiny, fluffy, with a lantern behind it
const bunny=new THREE.Group();scene.add(bunny);const fur=mat('#fff3f8',{roughness:.95}),pk=mat('#ffb0cc',{roughness:.8}),bk=mat('#20182e',{roughness:.12});
const bb=new THREE.Group();bunny.add(bb);{const R=rng(2);sph(.3,fur,[0,.28,0],bb);for(let i=0;i<46;i++){const a=R()*6.28,b=Math.acos(2*R()-1);sph(.075,fur,[Math.sin(b)*Math.cos(a)*.27,.28+Math.cos(b)*.27,Math.sin(b)*Math.sin(a)*.25],bb)}}
const bh=new THREE.Group();bh.position.y=.62;bb.add(bh);sph(.27,fur,[0,0,0],bh).scale.set(1.08,1,1);const bears=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.12,.2,0);bh.add(g);const m=sph(.1,fur,[0,.24,0],g);m.scale.set(.8,2.7,.5);const n=sph(.07,pk,[0,.24,.03],g);n.scale.set(.75,2.7,.4);return g});
const beyes=[-1,1].map(k=>{const e=sph(.062,bk,[k*.115,.03,.235],bh);e.scale.set(1,1.2,.6);sph(.02,mat('#fff',{emissive:'#fff'}),[k*.115+.02,.055,.275],bh);return e});sph(.028,pk,[0,-.05,.27],bh);for(const k of[-1,1]){const c=sph(.05,pk,[k*.18,-.06,.2],bh);c.scale.z=.4}
const barms=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.23,.38,.08);bb.add(g);const m=sph(.085,fur,[0,.12,0],g);m.scale.set(1,1.6,1);return g});for(const k of[-1,1])sph(.11,fur,[k*.15,.06,.14],bb).scale.set(1,.7,1.5);sph(.12,fur,[0,.2,-.32],bb);
const lamp=new THREE.Group();scene.add(lamp);cyl(.13,.17,.08,grey,[0,.04,0],lamp);cyl(.11,.11,.22,new THREE.MeshBasicMaterial({color:'#ffe08a',toneMapped:false}),[0,.2,0],lamp).castShadow=false;mesh(new THREE.ConeGeometry(.16,.12,24),coral,[0,.37,0],lamp);const pl=new THREE.PointLight('#ffcf7a',0,6,1.6);pl.position.y=.3;lamp.add(pl);
// bunny's own small shadow for the last beat
const tLay=layer(-1.96),tb=new THREE.Group();tLay.add(tb);{const e=(x,y,rx,ry,p=tb)=>{const m=sph(1,bm2,[x,y,0],p);m.scale.set(rx,ry,.01);return m};e(0,.42,.45,.45);e(0,.95,.42,.38);tb.ears=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.18,1.22,0);tb.add(g);e(0,.36,.12,.4,g);return g});tb.arms=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.38,.6,0);tb.add(g);e(0,.25,.11,.3,g);return g})}noSh(tLay);
// scripts: the shadow leads, Pip follows
const SP=[[0,'waveL'],[2.4,'idle'],[3.2,'cheer'],[4.1,'hips'],[4.9,'idle'],[6.5,'twist'],[7.1,'twist2'],[7.7,'cheer'],[8.3,'crouch'],[9.2,'hips'],[10.1,'recoil'],[10.6,'waveR'],[11.2,'cheer'],[11.8,'waveR'],[12.6,'pointUp'],[13.4,'cheer'],[15.6,'cheer'],[18.2,'sad'],[18.8,'recoil'],[19.3,'crouch']];
const lag=.62;const PP=[[0,'idle'],[1.25,'waveR'],[2.6,'idle'],[3.2+lag,'cheer'],[4.1+lag,'hips'],[4.9+lag,'idle'],[6.1,'think'],[7.0,'twist'],[7.75,'twist2'],[8.4,'cheer'],[8.95,'crouch'],[9.7,'sit'],[10.4,'think'],[12.8,'hips'],[14.2,'think'],[16.2,'pointUp'],[17.6,'cheer'],[18.6,'idle'],[20.3,'recoil'],[21.5,'sad'],[23.7,'crouch'],[24.8,'recoil'],[25.4,'crouch'],[26.6,'idle'],[27.4,'cheer'],[28.6,'idle'],[30.0,'waveR'],[31.4,'hips'],[32.6,'flail']];
const PE=[[0,'ok'],[1.1,'happy'],[2.5,'flat'],[3.4,'shock'],[5.0,'squint'],[6.6,'grin'],[7.8,'grin'],[9.0,'o'],[9.8,'scream'],[10.5,'flat'],[12.8,'squint'],[14.2,'up'],[16.2,'o'],[17.0,'happy'],[18.8,'ok'],[19.6,'right'],[20.3,'shock'],[21.7,'shut'],[23.0,'shock'],[24.7,'down'],[25.4,'o'],[26.8,'happy'],[29.6,'happy'],[31.4,'flat'],[32.5,'scream']];
// Pip turns: face camera (0) or face the wall (PI)
const RY=[[0,0],[2.5,0],[2.9,2.5,'out'],[5.9,2.5],[6.15,.0],[6.6,.0],[6.85,.35],[9.6,.35],[10.0,2.5],[15.8,2.5],[16.1,.55],[18.6,.55],[19.0,2.6],[20.2,2.6],[21.4,2.6],[23.4,.0,'io'],[25,0],[28.8,0],[29.2,.35],[31.4,.35],[31.7,2.6,'out'],[32.5,2.6],[32.8,.1]];
const star=bursts(scene,[{t:9.72,pos:[-.98,.35,.9],v:.7}],{size:.07,speed:2.5,life:.6});
const BX=.55,BZ=2.75;
K.expose(t=>{
 const rev=t>=23.4; // camera now shows the lamp and bunny
 const x=-.98;pip.g.position.set(x,FOOT*.95,.45);
 pip.act(t,PP,PE);pip.g.rotation.set(0,kf(t,RY),0);
 if(t>9.55&&t<10.3){const u=clamp((t-9.55)/.22);pip.g.rotation.z=-.5*u*(1-smooth(t,10,10.3));pip.g.position.y-=.45*u*(1-smooth(t,10,10.3))}
 if(seg(t,20.3,23.4)){pip.g.position.x+=Math.sin(t*46)*.012}
 if(t>32.5)pip.g.position.y+=.5*bump(t,32.5,.45);
 // Pip's shadow
 const vis=t<20.1;sLay.visible=vis;const p=track(t,SP,POSES,.2);
 const wag=seg(t,.1,2.4)?Math.sin(t*13)*.35:seg(t,10.6,12.6)?Math.sin(t*20)*.4:0;p[1]+=wag;p[3]+=wag;p[10]=0;p[8]=0;sp.pose(p);
 if(seg(t,.0,2.4)){}
 sp.g.position.set(kf(t,[[0,1.02],[12.6,1.02],[13.4,1.02],[15.6,1.02],[18.8,1.02],[20.1,3.4,'in']]),FOOT*1.35+(seg(t,10.6,12.5)?Math.abs(Math.sin(t*10))*.18:0),0);
 {const sq=seg(t,18.6,20.1)?1.35:seg(t,5.6,9.4)?.45:1;const lx=seg(t,2.4,9.6)?-.06:seg(t,18.6,20.1)?.07:0;sp.eye.forEach((e,i)=>{e.scale.y=1.45*sq*blink(t,1.4);e.position.x=(i?1:-1)*.19+lx})}
 // Pip mirrors wave with the same rhythm
 if(seg(t,1.3,2.6))pip.aR.rotation.z+=Math.sin(t*13)*.35;
 if(seg(t,30.1,31.4))pip.aR.rotation.z+=Math.sin(t*13)*.35;
 // bunny shape held up by the shadow's hands
 const bs=ease.back(smooth(t,13.5,13.9,'lin'))*(1-smooth(t,18.0,18.3));bLay.visible=bs>.01;bun.scale.setScalar(.78*bs+.001);bun.position.set(1.02+Math.sin(t*2.4)*.07,3.62+Math.abs(Math.sin(t*4.2))*.12,0);bun.e1.rotation.z=.12+Math.sin(t*7)*.16;bun.e2.rotation.z=-.25-Math.sin(t*7+1)*.16;
 // giant shadow
 gLay.visible=t>18.5&&t<30.2;const gs=kf(t,[[18.5,.3],[22.6,1.18,'out'],[24.6,1.2],[29.4,1.2],[30.1,.25,'in']]);giant.scale.set(gs,gs,1);giant.position.set(kf(t,[[18.5,2.9],[21,.7],[34,.55]]),kf(t,[[18.5,-1.3],[22,-.1,'out'],[29.4,-.1],[30.1,-1.4]]),0);
 const gw=Math.sin(t*(t<23.4?2.2:9));giant.e1.rotation.z=.18+gw*.07;giant.e2.rotation.z=-.18+gw*.07;const cl=t<23.4?.75+Math.sin(t*3)*.18:.6;giant.arm.rotation.z=-cl;giant.arm2.rotation.z=cl;if(seg(t,26.6,29.4))giant.arm.rotation.z=-.3+Math.sin(t*13)*.4;
 // the real bunny
 const bo=t>22.8;bunny.visible=bo;lamp.visible=t>18.5;lamp.position.set(BX+.15,0,BZ+1.0);pl.intensity=bo?3:0;
 const bx=kf(t,[[29.3,BX],[30.1,.75]]),bz=kf(t,[[29.3,BZ],[30.1,.5]]);const hopb=t>29.3&&t<30.1?Math.abs(Math.sin((t-29.3)*Math.PI/.4))*.4:seg(t,25.4,25.8)?.18*bump(t,25.4,.4):0;
 bunny.position.set(bx,hopb,bz);bunny.scale.setScalar(kf(t,[[29.3,.72],[30.1,1.15]]));bunny.rotation.y=kf(t,[[22,-.0],[24.7,0],[25.4,0],[28,0],[29.2,-.5],[30.1,-.35],[31.4,-.35],[31.7,-2.4,'out'],[32.5,-2.4],[32.8,-.2]]);
 bears.forEach((e,i)=>{e.rotation.z=(i?-1:1)*(.12+(seg(t,24.6,25.4)?.5:0))+Math.sin(t*6+i)*.06;e.rotation.x=hopb*-1.2});const wv=seg(t,26.6,29.2)||seg(t,30.7,31.5);barms[1].rotation.z=wv?-.55+Math.sin(t*14)*.4:-1.9;barms[0].rotation.z=1.9;beyes.forEach(e=>e.scale.y=1.2*blink(t,1.1));bh.rotation.z=Math.sin(t*1.7)*.07;bh.rotation.x=seg(t,24,29)?-.12:0;
 // last beat: bunny's shadow is out of sync too
 tLay.visible=t>30.05;tb.scale.set(1.6,1.6,1);tb.position.set(1.7,Math.max(0,t>32.4?.4*bump(t,32.4,.45):0),0);const ew=t>30.15&&t<32.4;tb.arms[1].rotation.z=ew?-.75+Math.sin(t*14)*.45:-2.2;tb.arms[0].rotation.z=2.2;tb.ears.forEach((e,i)=>e.rotation.z=(i?-1:1)*.14+Math.sin(t*6)*.05);
 // Pip's shadow comes back beside it, waving as well
 if(false){sp.g.position.set(-.55,FOOT*1.35,0);const q=POSES.cheer.slice();q[1]=-.45;q[3]=2.5+Math.sin(t*14)*.35;sp.pose(q)}
 star(t);
 key.intensity=kf(t,[[18.5,2.2],[21.5,1.0],[24.4,1.0],[25.4,2.0],[34,2.2]]);
 // camera: wall view, push in, then pull back past Pip to find the bunny in the foreground
 const cp=kf(t,[[0,[.0,2.6,10.3]],[2.4,[0,2.6,10.0]],[3.2,[.1,2.7,9.6]],[9.6,[0,2.6,9.3]],[12.8,[.2,2.9,9.6]],[16,[.2,3.0,10]],[18.6,[.2,3,10]],[21.8,[-.3,2.2,8.4]],[23.2,[-.5,1.9,7.2]],[23.4,[-.5,1.9,7.2]],[24.6,[.1,1.9,10.2],'io'],[26.4,[.25,1.5,8.2]],[29.2,[.25,1.6,8.4]],[30.4,[.35,2.3,9.4]],[34,[.35,2.3,9.0]]]);
 const cl2=kf(t,[[0,[.05,2.45,0]],[12.4,[.05,2.45,0]],[13.4,[.15,2.85,0]],[18.6,[.1,2.85,0]],[21.8,[-.2,2.2,0]],[23.4,[-.55,1.75,0]],[24.6,[0,2.0,0]],[26.4,[.1,1.45,0]],[29.2,[.1,1.6,0]],[30.4,[.3,2.15,0]],[34,[.3,2.15,0]]]);
 const s=(t>19.3&&t<23?.018:0)+(t>32.4?.07*Math.exp(-(t-32.4)*5):0)+(t>9.6?.08*Math.exp(-(t-9.6)*8):0);const[ax,ay]=shake(t,s,50);cam.position.set(cp[0]+ax,cp[1]+ay,cp[2]);cam.lookAt(cl2[0]+ax*.5,cl2[1]+ay*.5,cl2[2])});
