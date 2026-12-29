import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,FOOT,teal,grey,cream,yellow,moonSet} from './pipkit.js';
const D=34;
// photos: [taken at, shown until, camera roll]
const PH=[[.75,3.1,.03],[6.2,8.2,-.035],[11.7,13.6,.03],[15.35,17.7,-.16],[24.9,40,0]];
const K=setup({dur:D,env:.36,exposure:1.05,captions:[{t0:0,t1:.72,s:'Say *cheese!*',size:120},{t0:1.1,t1:3.0,s:'Wait. Who’s *that?*'},{t0:5.0,t1:6.1,s:'3… 2… *1…*',size:120},{t0:6.5,t1:8.1,s:'It got *closer*'},{t0:10.4,t1:11.6,s:'3… 2… *1…*',size:120},{t0:12.0,t1:13.5,s:'*Bunny ears?!*'},{t0:15.6,t1:17.6,s:'Best one *so far*'},{t0:19.0,t1:21.4,s:'It just wanted\nto be *in one*'},{t0:23.4,t1:24.8,s:'3… 2… *1…*',size:120},{t0:25.4,t1:27.8,s:'*Perfect.*',size:120},{t0:30.4,t1:34,s:'Wait. Who’s *that?*'}]});
const{scene,cam,sun}=K;scene.background=sky('#0d2b45','#1f7a83','#ffd08a',61,260);sun([-4,8,7],2.7,'#fff1d6',8);scene.add(new THREE.HemisphereLight('#e6fbff','#a5653f',.85));const rim=new THREE.DirectionalLight('#ffd08a',1.6);rim.position.set(3,4,-7);scene.add(rim);
moonSet(scene,{seed:44,ground:'#f3a76f',dark:'#c96f4a',rocks:9,earth:null});const gy=(x,z)=>Math.sqrt(1600-x*x-z*z)-40;
const hm=mat('#d9804f',{roughness:.95});const hill=mesh(new THREE.SphereGeometry(2.6,48,32),hm,[1.5,-1.5,-6.2],scene);const hill2=mesh(new THREE.SphereGeometry(4.2,48,32),hm,[-2.7,-2.6,-10.5],scene);const rock=mesh(new THREE.DodecahedronGeometry(.95,2),mat('#b9623f',{roughness:.95}),[1.42,.35,-2.35],scene);rock.scale.set(1.05,1,.8);
// two little desert plants (one of them turns out to be a hat)
const plant=()=>{const g=new THREE.Group();scene.add(g);const m=mat('#3fae74',{roughness:.6});for(let i=0;i<9;i++){const a=i*2.4,l=mesh(new THREE.ConeGeometry(.1,.62,10),m,[Math.cos(a)*.13,.26,Math.sin(a)*.13],g);l.rotation.set(Math.sin(a)*.55,0,-Math.cos(a)*.55)}return g};const pl1=plant();pl1.position.set(-1.55,gy(-1.55,-1.6),-1.6);pl1.scale.setScalar(1.15);const hat=plant();
const pip=makePip();scene.add(pip.g);
function monster(col,col2){const g=new THREE.Group(),f=mat(col,{roughness:.95}),f2=mat(col2,{roughness:.95});const b=sph(1,f,[0,1.3,0],g);b.scale.set(1.02,1.3,.85);const be=sph(.72,f2,[0,1.02,.36],g);be.scale.set(1,1.05,.7);const R=rng(6);const tg=new THREE.ConeGeometry(.11,.34,8);for(let i=0;i<130;i++){const u=R()*2-1,a=R()*6.283,s=Math.sqrt(1-u*u);const n=V(s*Math.cos(a),u,s*Math.sin(a));if(n.z>.25&&n.y<.75)continue;const c=mesh(tg,f,[n.x*1.0,1.3+n.y*1.27,n.z*.83],g);c.quaternion.setFromUnitVectors(V(0,1,0),V(n.x,n.y*.5-.75,n.z).normalize());c.castShadow=false}
 for(const s of[-1,1]){const h=mesh(new THREE.ConeGeometry(.15,.5,20),cream,[s*.5,2.55,.05],g);h.rotation.z=-s*.35;const ft=sph(.3,f2,[s*.42,.14,.25],g);ft.scale.set(1,.55,1.35);sph(.17,mat('#ff9ab8'),[s*.62,1.5,.66],g).scale.z=.35}
 const E=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.32,1.86,.7);g.add(e);const w=sph(.26,new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}),null,e);w.scale.z=.55;w.castShadow=false;const p=new THREE.Group();e.add(p);const q=sph(.14,new THREE.MeshBasicMaterial({color:'#1a1030'}),[0,0,.09],p);q.scale.z=.5;sph(.045,new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}),[.05,.05,.17],p);return{e,p}});
 const m=new THREE.Group();m.position.set(0,1.42,.83);g.add(m);const mo=sph(.24,mat('#57163a'),null,m);mo.scale.z=.3;const tt=[-1,1].map(s=>box(.09,.12,.05,.02,cream,[s*.09,.12,.06],m));
 const A=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.92,1.62,.1);g.add(p);cap(.19,.75,f,[0,-.5,0],p);sph(.24,f2,[0,-1.02,0],p);const fg=new THREE.Group();fg.position.y=-1.1;p.add(fg);for(const k of[-1,1]){const c=cap(.065,.3,f2,[k*.1,-.2,0],fg);c.rotation.z=k*.22}return{p,fg}});
 return{g,E,m,A,face:(o,lx,ly,mw,mh)=>{E.forEach(({e,p})=>{e.scale.y=Math.max(.06,o);p.position.set(lx*.09,ly*.09,0)});m.scale.set(mw,Math.max(.08,mh),1);tt.forEach(x=>x.visible=mh>.35)}}}
const mon=monster('#8a5cf0','#c3a4ff');scene.add(mon.g);const big=monster('#ff7d5c','#ffc0a0');scene.add(big.g);
// polaroid border and flash, fixed to the camera
scene.add(cam);const fr=new THREE.Group();fr.position.z=-1;cam.add(fr);const pm=new THREE.MeshBasicMaterial({color:'#fbf8f1',toneMapped:false,depthTest:false,transparent:true});const hw=.233,hh=.4142;const pb=(w,h,x,y)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),pm);o.position.set(x,y,0);o.renderOrder=50;fr.add(o)};pb(.026,.84,-hw+.006,0);pb(.026,.84,hw-.006,0);pb(.48,.03,0,hh-.008);pb(.48,.11,0,-hh+.05);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(.6,1),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,depthTest:false,toneMapped:false}));fl.position.z=-.9;fl.renderOrder=60;cam.add(fl);
const conf=bursts(scene,[{t:24.55,pos:[1.0,3.1,-.4],v:1.2}],{size:.09,speed:2.4,life:1.1,grav:-2,color:'#ffe27a',per:26});
const puff=bursts(scene,[{t:14.55,pos:[-.3,.15,.4]},{t:9.9,pos:[1.0,.1,-1.2],s:.7}],{size:.12,speed:1.8,life:.6,grav:-.8,color:'#ffd0a8',basic:false,per:16});
K.expose(T=>{
 const ph=PH.find(p=>T>=p[0]&&T<p[1]);const t=ph?ph[0]:T,live=!ph;fr.visible=!live;const ft=PH.reduce((s,p)=>s+(T>=p[0]?Math.exp(-(T-p[0])*6.5):0),0);fl.visible=ft>.01;fl.material.opacity=Math.min(1,ft);
 // Pip
 let x=kf(t,[[0,-.35],[14.3,-.35],[14.75,-.75],[17.7,-.75],[18.2,-.6],[22.2,-.6],[23.0,-.72],[34,-.72]]),z=.7,y=FOOT,ry=kf(t,[[0,.05],[3.1,.05],[3.35,.2],[3.6,2.7],[4.6,3.5],[4.9,3.5],[5.2,.0],[8.2,0],[8.45,.2],[8.75,2.4],[9.7,3.3],[10.1,3.3],[10.4,0],[13.6,0],[13.9,.3],[14.25,1.45],[14.55,1.3],[15.35,.75],[17.7,.55],[18.4,.3],[20.4,.3],[21.0,1.25],[22.4,1.1],[23.0,.15],[34,.15]]);
 pip.act(t,[[0,'waveR'],[3.1,'recoil'],[4.9,'think'],[5.2,'hips'],[5.9,'cheer'],[8.2,'recoil'],[9.0,'think'],[10.4,'hips'],[11.4,'waveR'],[13.6,'crouch'],[14.45,'scare'],[17.7,'hold'],[20.6,'point'],[21.4,'waveR'],[22.6,'hips'],[24.4,'waveL']],[[0,'happy'],[3.1,'shock'],[3.7,'squint'],[4.9,'flat'],[5.3,'ok'],[5.9,'happy'],[8.2,'shock'],[8.9,'squint'],[10.3,'flat'],[10.8,'ok'],[11.4,'grin'],[13.6,'squint'],[14.4,'scream'],[17.7,'down'],[19.0,'sad'],[20.5,'ok'],[21.4,'happy'],[23.3,'grin'],[24.4,'happy']]);
 if(live)y+=.45*bump(t,14.45,.35)+(seg(t,21.4,22.4)?Math.abs(Math.sin(t*8))*.16:0);pip.g.position.set(x,y,z);pip.g.rotation.set(0,ry,0);
 // the photobomber: hill, rock, right behind, and finally in the picture
 const M=mon.g;M.visible=true;let mx=1.35,mz=-6.9,my=-.35,mr=-.25,ms=1,o=1,lx=-.3,ly=0,mw=1,mh=.35,aL=[0,-.25],aR=[0,.25],fing=0,sq=0;hat.visible=false;
 if(t<3.1){my=-.62}
 else if(seg(t,3.1,6.15)){M.visible=t>5.6||t<3.2;my=lerp(-3,-.3,0)}
 if(seg(t,5.55,8.2)){mx=1.28;mz=-3.3;my=gy(1.28,-3.3)+lerp(-2.6,.0,smooth(t,5.7,6.1,'back'));mr=-.25;aL=[-.3,-2.55];fing=1;mw=1.5;mh=.6;ly=-.1;M.visible=true}
 if(seg(t,8.2,11.05)){mx=1.05;mz=-1.5;my=gy(1.05,-1.5);mr=-.3;hat.visible=true;aL=[0,-1.3];aR=[0,1.3];lx=t<10.3?(seg(t,8.9,10.1)?0:-1):-.5;ly=seg(t,8.9,10.1)?1:-.2;mw=.45;mh=.12;if(seg(t,8.9,10.1))o=1.1;sq=t>10.35&&t<11.05?.03*Math.sin(t*30):0}
 if(seg(t,11.05,14.4)){const u=smooth(t,11.05,11.5);mx=lerp(1.05,.45,u);mz=lerp(-1.5,-.45,u);my=gy(mx,mz)+Math.abs(Math.sin(u*9))*.12;mr=lerp(-.3,-.1,u);aL=[-.35,-2.5-.0];aR=[0,.5];fing=1;mw=1.7;mh=.9;lx=-.5;ly=-.5;if(t>13.7){mw=.6;mh=.2;aL=[0,-.4];fing=0}}
 if(seg(t,14.4,17.7)){const u=smooth(t,14.45,14.9,'out');mx=lerp(.45,.85,u);mz=lerp(-.45,-.35,u);my=gy(mx,mz)+.6*bump(t,14.47,.4);mr=-.65;aL=[0,-2.6];aR=[0,2.6];o=1.25;mw=1.8;mh=2.1;lx=-.9;ly=-.5;if(live&&t<15.35)mx+=Math.sin(t*50)*.02}
 if(seg(t,17.7,21.7)){const w=smooth(t,18.3,20.6,'lin');mx=lerp(.85,1.5,w);mz=lerp(-.35,-2.0,w);mr=kf(t,[[17.7,-.4],[18.3,-.3],[18.9,.9],[20.6,1.6],[21.1,1.6],[21.45,-.45]]);my=gy(mx,mz)+Math.abs(Math.sin(w*12))*.06;o=lerp(1,.55,smooth(t,17.8,18.3));if(t>21.3)o=1.15;ly=t>21.3?0:-1;lx=0;mw=t>21.4?1.2:.7;mh=t>21.4?.6:.13;aL=[0,-.08];aR=[0,.08];sq=t<21.2?-.05:0}
 if(t>=21.7){const u=smooth(t,21.7,22.7);mx=lerp(1.5,.62,u);mz=lerp(-2.0,.15,u);mr=lerp(-.45,-.12,u);my=gy(mx,mz)+Math.abs(Math.sin(u*11))*.16*(u<1?1:0);aL=[-.25,lerp(-.3,-1.15,smooth(t,23.0,23.5))];aR=[-.3,lerp(.4,2.5,smooth(t,24.2,24.5))];fing=t>24;mw=lerp(1.2,1.8,smooth(t,24,24.4));mh=1;lx=-.1;ly=-.1;o=t>24.4?.75:1}
 M.position.set(mx,my,mz);M.rotation.set(0,mr,0);const br=live?Math.sin(t*3)*.012:0;M.scale.set(ms*(1-sq-br),ms*(1+sq+br),ms*(1-sq));mon.A[0].p.rotation.set(aL[0],0,aL[1]);mon.A[1].p.rotation.set(aR[0],0,aR[1]);mon.A.forEach(a=>a.fg.visible=!!fing);const bl=live&&(t*.6)%1.9<.07?.1:1;mon.face(o*bl,lx,ly,mw,mh);
 if(hat.visible){hat.position.set(mx,my+2.52,mz+.1);hat.scale.setScalar(1.25)}
 // someone even bigger, behind the far hill, only in the last photo
 big.g.visible=T>=24.9;big.g.position.set(-2.75,.95,-13.6);big.g.scale.setScalar(1.35);big.g.rotation.y=.12;big.face((T>31.6&&T<31.74)||(T>32&&T<32.14)?.08:1,.3,-.2,1,.3);
 conf(t);puff(t);
 const base=[.12,2.0,8.0],lk=[.12,1.75,0];let c=base.slice(),l=lk.slice();if(live){c[0]+=Math.sin(T*.7)*.03}if(seg(T,17.7,24.9)){c=kf(T,[[17.7,[.15,1.9,7.6]],[20.6,[.3,1.9,7.9]],[22.8,[.1,2.0,8.2]],[24.9,[.05,2.0,8.0]]]);l=[c[0],1.72,0]}
 let zf=45,roll=ph?ph[2]:0;if(T>=24.9){const u=smooth(T,28.0,30.6);c=[.05,2.0,8.0];l=[lerp(.05,-.98,u),lerp(1.72,2.5,u),0];zf=lerp(45,13.5,u)}
 cam.fov=zf;cam.updateProjectionMatrix();const zk=Math.tan(zf*Math.PI/360)/Math.tan(Math.PI/8);fr.scale.setScalar(zk);fl.scale.setScalar(Math.max(1,zk));
 const s=(live&&T>14.45?.1*Math.exp(-(T-14.45)*5):0);const[ax,ay]=shake(T,s,50);cam.position.set(c[0]+ax,c[1]+ay,c[2]);cam.lookAt(l[0]+ax*.5,l[1]+ay*.5,l[2]);cam.rotateZ(roll)});
