import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,rng,shake,bursts} from './common.js';import {kitchen} from './set.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.5,env:.38,exposure:.98,captions:[
 {t0:0,t1:2.3,s:"This glass can't hold\n*one more drop*",size:92},
 {t0:2.6,t1:5.0,s:'And all that ice\nis about to *melt*',size:92},
 {t0:5.3,t1:7.2,s:'Does the *napkin*\nget wet?'},
 {t0:7.4,t1:11.4,s:'*Spills* or *stays?*',size:112},
 {t0:15.2,t1:16.9,s:'All *melted*'},
 {t0:17.2,t1:19.8,s:'Napkin?\n*Still dry.*',size:116},
 {t0:20.2,t1:23.4,s:'Ice pushes aside\n*its own weight*\nin water'},
 {t0:23.8,t1:27.8,s:'Melted, it fills\n*that same space*'},
 {t0:28.5,t1:30.2,s:'So *nothing* spills'},
 {t0:31.4,t1:33.5,s:'*Almost* nothing',size:112}]});
const {scene,cam,sun,text}=K;kitchen(scene,{tileA:['#2b3a86','#334599','#243275'],grout:'#7f8fd0',counter:'#e9c79a'});scene.background=new THREE.Color('#2b3a86');
const key=sun([-4,10,8],2.8,'#fff3df',7);scene.add(new THREE.HemisphereLight('#fff','#b98f68',.85));
// napkin
const napT=tex(1024,1024,(c,w,h)=>{c.fillStyle='#e23a4e';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=14;c.strokeRect(50,50,w-100,h-100);c.lineWidth=5;c.strokeRect(84,84,w-168,h-168);c.globalAlpha=.09;for(let i=0;i<w;i+=10){c.fillStyle=i%20?'#fff':'#000';c.fillRect(i,0,4,h);c.fillRect(0,i,w,4)}});
const nap=box(4.0,.05,4.0,.02,mat('#fff',{map:napT,roughness:.95}),[0,.025,0],scene);nap.rotation.y=.14;
const wet=mesh(new THREE.CircleGeometry(1,40),new THREE.MeshStandardMaterial({color:'#8d1426',roughness:.6,transparent:true,opacity:.85}),[1.42,.056,.55],scene);wet.rotation.x=-PI/2;wet.castShadow=false;
// glass and water
const GR=1.2,GH=2.9,B=.07;const gm=new THREE.MeshStandardMaterial({color:'#e9fbff',transparent:true,opacity:.1,roughness:.04,metalness:.1,depthWrite:false,side:THREE.DoubleSide});
const gl=cyl(GR,GR*.9,GH,gm,[0,B+GH/2,0],scene,true);gl.castShadow=false;gl.renderOrder=6;const foot=cyl(GR*.9,GR*.92,.16,mat('#d8f3fb',{transparent:true,opacity:.6,roughness:.05}),[0,B+.08,0],scene);foot.renderOrder=1;
const rim=mesh(new THREE.TorusGeometry(GR,.04,12,72),mat('#f4feff',{roughness:.05}),[0,B+GH,0],scene);rim.rotation.x=PI/2;
const WY=B+GH+.015;const wm=new THREE.MeshStandardMaterial({color:'#1a9bff',emissive:'#0b5fc0',emissiveIntensity:.35,transparent:true,opacity:.5,roughness:.06,depthWrite:false});const wat=mesh(new THREE.CylinderGeometry(GR-.045,GR*.9-.05,GH-.18,64,1,true),wm,[0,B+.16+(GH-.18)/2,0],scene);wat.castShadow=false;wat.renderOrder=4;
const surf=mesh(new THREE.CircleGeometry(GR-.02,72,0,PI*2),new THREE.MeshStandardMaterial({color:'#4fc0ff',emissive:'#1470c8',emissiveIntensity:.3,transparent:true,opacity:.7,roughness:.03,metalness:.1,depthWrite:false}),[0,WY,0],scene);surf.rotation.x=-PI/2;surf.castShadow=false;surf.renderOrder=5;
const ring=[0,1,2].map(()=>{const r=mesh(new THREE.TorusGeometry(1,.012,6,60),new THREE.MeshBasicMaterial({color:'#fff',transparent:true}),[0,WY+.01,0],scene);r.rotation.x=PI/2;r.castShadow=false;return r});
// ice: 8.4% of the volume is above the waterline, like real ice. block 1.25 x 1.40 x 1.25, peak on a 1.0 base, 0.6 high
const iceM=new THREE.MeshStandardMaterial({color:'#f4fbff',transparent:true,opacity:.96,roughness:.12,flatShading:true,emissive:'#6fb8e6',emissiveIntensity:.12});
const ice=new THREE.Group();scene.add(ice);const body=box(1.25,1.4,1.25,.09,iceM,[0,-.7,0],ice);body.renderOrder=2;const pk=mesh(new THREE.ConeGeometry(1.0/Math.SQRT2,.6,4),iceM,[0,.29,0],ice);pk.rotation.y=PI/4;pk.renderOrder=7;{const r=rng(12);for(let i=0;i<10;i++){const b=sph(.03+r()*.035,new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.6}),[(r()-.5)*.9,-.2-r()*1.0,.64],ice);b.castShadow=false;b.renderOrder=3}}
// outline of the pushed-aside water, and the meltwater block that matches it
const out=new THREE.Group();scene.add(out);{const m=new THREE.MeshBasicMaterial({color:'#ffd23f',depthTest:false,transparent:true});const X=.64,Y0=0,Y1=-1.4;const seg=(a,b)=>{const A=V(...a),BB=V(...b),d=BB.clone().sub(A),n=Math.max(2,Math.round(d.length()/.16));for(let i=0;i<n;i++){const q=cap(.02,d.length()/n*.42,m,A.clone().add(d.clone().multiplyScalar((i+.5)/n)).toArray(),out);q.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());q.castShadow=false;q.renderOrder=9}};
 for(const z of[-X,X]){seg([-X,Y0,z],[X,Y0,z]);seg([-X,Y1,z],[X,Y1,z]);for(const x of[-X,X])seg([x,Y0,z],[x,Y1,z])}for(const x of[-X,X])for(const y of[Y0,Y1])seg([x,y,-X],[x,y,X])}
const mw=box(1.25,1.4,1.25,.05,new THREE.MeshStandardMaterial({color:'#0b6fe8',transparent:true,opacity:.95,roughness:.1,emissive:'#0a4c9c',emissiveIntensity:.35}),[0,0,0],scene);mw.renderOrder=3;mw.castShadow=false;
// drops, coin, hand
const dm=mat('#5cc4ff',{roughness:.05,transparent:true,opacity:.9});const drop=sph(.075,dm,null,scene),drop2=sph(.08,dm,null,scene);drop2.renderOrder=8;
const coin=new THREE.Group();scene.add(coin);{cyl(.42,.42,.08,mat('#ffc83a',{metalness:.75,roughness:.25}),null,coin);const r=mesh(new THREE.TorusGeometry(.38,.03,10,40),mat('#ffdf7a',{metalness:.7,roughness:.25}),[0,.04,0],coin);r.rotation.x=PI/2}
const hand=new THREE.Group();scene.add(hand);{const s=mat('#c98a5e',{roughness:.6});const p=sph(.42,s,[.75,.55,0],hand);p.scale.set(1.1,.75,.8);for(let i=0;i<3;i++){const f=cap(.105,.55,s,[.22,.3,-.2+i*.2],hand);f.rotation.z=-.85}const th=cap(.11,.4,s,[.35,.18,.32],hand);th.rotation.z=-1;const a=cap(.27,1.5,s,[1.7,.95,0],hand);a.rotation.z=-1.15;const sl=cyl(.42,.4,2.2,mat('#ff8a3d',{roughness:.8}),[3.1,1.6,0],hand);sl.rotation.z=-1.15}
const spl=bursts(scene,[{t:.4,p:[0.75,WY,.5],n:14,v:.7,up:1.3,size:.035,life:.5,g:2.4},{t:31.35,p:[1.42,.08,.55],n:16,v:.8,up:1,size:.04,life:.5,g:2.4}],'#bfeaff');
const MELT=t=>kf(t,[[11.6,1],[16.3,.03,'lin'],[16.6,0]]);
window.hud=(c,t)=>{c.save();c.globalAlpha=.8;c.font='34px Lilita';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='rgba(10,30,30,.75)';c.strokeText('animated model',540,1560);c.fillStyle='#fff';c.fillText('animated model',540,1560);c.restore();
 if(t>8.4&&t<11.4){const n=3-Math.floor(t-8.4),k=(t-8.4)%1;text(String(n),540,1330,lerp(250,200,Math.min(1,k*4)),'#ffd23f',Math.min(1,.7+k*3))}
 if(t>11.6&&t<17){const a=Math.min(1,(t-11.6)*4,(17-t)*4),x=880,y=640;c.save();c.globalAlpha=a;c.fillStyle='#fff';c.strokeStyle='#143f3b';c.lineWidth=14;c.beginPath();c.arc(x,y,105,0,7);c.fill();c.stroke();c.lineWidth=6;for(let i=0;i<12;i++){const q=i*PI/6;c.beginPath();c.moveTo(x+Math.sin(q)*82,y-Math.cos(q)*82);c.lineTo(x+Math.sin(q)*92,y-Math.cos(q)*92);c.stroke()}const H=Math.min(t,16.4)-11.6;c.lineCap='round';c.lineWidth=14;let q=H*PI*2*.62;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(q)*70,y-Math.cos(q)*70);c.stroke();c.strokeStyle='#e23a4e';q=q/12;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(q)*46,y-Math.cos(q)*46);c.stroke();c.restore()}};
window.AUDIO={vo:[[.15,'i1'],[2.6,'i2'],[5.4,'i3'],[7.45,'i4'],[17.3,'i5'],[20.3,'i6'],[23.8,'i7'],[28.6,'i8'],[31.75,'i9']],music:[['sneaky',104,0,7.2,.55],['sneaky',120,7.4,11.4,.6],['happy',126,11.6,17,.7],['dreamy',92,17.2,28.4,.55,false],['happy',118,28.5,30.4,.55],['happy',126,31.7,33.5,.7]],ev:[[.38,'poplow',.9],[.42,'bellhi',.35],[2.6,'whoosh',.25],[8.4,'click',.8],[9.4,'click',.8],[10.4,'click',.8],[11.4,'bell',.6],[11.6,'whooshlong',.5],...Array.from({length:19},(_,i)=>[11.7+i*.25,'click',.16]),[12.8,'crunch',.25],[14.3,'crunch',.2],[16.5,'pop',.6],[17.1,'whoosh',.4],[18.6,'bellhi',.45],[20.0,'whooshlong',.45],[21.6,'whoosh',.35],[23.0,'pop',.4],[24.2,'dust',.5],[26.1,'whoosh',.4],[26.75,'bells',.7],[28.4,'whoosh',.3],[29.9,'thud',.8],[29.92,'click',.7],[30.5,'poplow',.6],[31.35,'pop',.7],[31.4,'chirpdown',.4]]};
K.expose(t=>{spl(t);const cut=t>=20&&t<28.4;const after=t>=28.4;const tr=(t>29.9&&t<30.8)?Math.exp(-(t-29.9)*4):0;
 // first drop
 const k=clamp(t/.38);drop.visible=t<.38;drop.position.set(.75,lerp(WY+1.1,WY,k*k),.5);
 ring.forEach((r,i)=>{let a=t-.4-i*.14,cx=.75,cz=.5;if(after){a=t-29.92-i*.12;cx=.4;cz=.1}const q=clamp(a/1.0);r.visible=a>0&&a<1;r.position.x=cx*(1-q);r.position.z=cz*(1-q);r.scale.setScalar(.06+q*(GR-.12));r.material.opacity=.85*(1-q)});
 surf.position.y=WY+(t<1.5?Math.sin(t*26)*.008*Math.exp(-t*2.5):0)+tr*Math.sin(t*50)*.012;
 // ice
 ice.visible=t<16.6||cut;let s=MELT(t),x=0,y=WY,rot=t*.12,tilt=Math.sin(t*1.7)*.025;if(cut){s=1;rot=.35*0;tilt=0;const up=ease.io(clamp((t-21.4)/1.2));const m=clamp((t-24.0)/1.9);y=WY+up*1.75;s=1-ease.io(m);ice.visible=s>.02}else if(t>11.6&&t<16.7){tilt=Math.sin(t*3.2)*.06+clamp((t-14.2)/1.6)*1.1;rot=t*.12+(t-11.6)*.35}
 ice.position.set(x,y+(t<11?Math.sin(t*2.1)*.012:0),0);ice.scale.setScalar(Math.max(.001,s));ice.rotation.set(tilt*.5,rot,tilt);iceM.opacity=.96;
 // cutaway
 out.visible=cut&&t>20.4;out.position.set(0,WY-.0,0);const pl=1+Math.max(0,Math.sin((t-26.7)*9))*(t>26.7&&t<27.8?.02:0);out.scale.setScalar(pl);
 mw.visible=cut&&t>24.0;{const m=ease.io(clamp((t-24.0)/1.9)),dn=ease.io(clamp((t-26.1)/.65));mw.scale.set(1,Math.max(.01,m),1);mw.position.set(0,lerp(WY+1.75-1.4+.7*m,WY-1.4+.7*m,dn),0)}
 // coin + hand
 const set=29.9;coin.visible=t>28.8;const cd=t<set?lerp(1.9,.09,ease.in(clamp((t-28.8)/(set-28.8)))):.09;coin.position.set(1.45,cd,1.45);hand.visible=t>28.8&&t<31.2;const hb=t<set?0:ease.io(clamp((t-set-.15)/.7))*3.2;hand.position.set(1.5+hb*.8,cd+.02+hb*.5,1.45);
 // the one drop
 const d=t-30.45;drop2.visible=d>0&&t<31.35;{const q=clamp(d/.9);const a=.37;const fall=q<.28?0:((q-.28)/.72)**2;const rr=lerp(GR+.03,GR*.9+.1,fall)+(q<.28?.05*q/.28:.05);drop2.position.set(Math.cos(a)*rr*1.0,lerp(WY-.02,.1,fall),Math.sin(a)*rr);drop2.scale.set(1,1.25,1);drop2.position.x=lerp(drop2.position.x,1.42,fall*.9);drop2.position.z=lerp(drop2.position.z,.55,fall*.9)}
 wet.visible=t>31.35;wet.scale.setScalar(Math.max(.01,.27*ease.out(clamp((t-31.35)/.9))));
 // camera
 let c,l,f=42;if(t<2.5){c=kf(t,[[0,[1.1,4.7,5.0]],[2.5,[.7,4.7,5.6]]]);l=[.15,2.85,0]}else if(t<5.2){const a=lerp(-.7,.75,ease.io((t-2.5)/2.7));c=[Math.sin(a)*5.4,4.2,Math.cos(a)*5.4];l=[0,2.95,0]}else if(t<17){const a=kf(t,[[5.2,.75],[6.4,.12],[17,-.12]]);const r=kf(t,[[5.2,5.4],[6.4,9.2],[17,8.8]]);c=[Math.sin(a)*r,lerp(4.2,3.9,clamp((t-5.2)/1.2)),Math.cos(a)*r];l=[0,lerp(2.95,2.0,clamp((t-5.2)/1.2)),0]}else if(t<20){c=kf(t,[[17,[2.2,2.0,6.0]],[20,[.6,1.8,5.6]]]);l=[0,.75,0]}else if(t<28.4){c=kf(t,[[20,[1.5,4.3,8.8]],[21.4,[1.7,4.6,9.6]],[26,[1.7,4.6,9.6]],[27,[1.3,4.0,8.6]],[28.4,[1.2,4.0,8.4]]]);l=[0,kf(t,[[20,2.4],[21.4,3.55],[26,3.55],[27,2.6]]),0]}else{c=kf(t,[[28.4,[.9,3.8,9.6]],[30.2,[1.1,3.7,9.3]],[31.4,[1.6,2.7,7.0]],[33.5,[1.6,2.6,6.6]]]);l=kf(t,[[28.4,[.35,2.0,0]],[30.2,[.4,2.0,0]],[31.4,[.75,1.35,0]],[33.5,[.8,1.3,0]]])}
 const[sx,sy]=shake(t,t>29.9&&t<30.15?.035:0,50);cam.fov=f;cam.updateProjectionMatrix();cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(...l)});
