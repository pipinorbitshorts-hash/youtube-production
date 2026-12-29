import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,shake} from './common.js';
import {gummy,arms,brows,bread,kitchen,windowBox,steel,V,bl,seg,hop,wob} from './cast.js';
const D=30.9,CY=235;
const K=setup({dur:D,env:.38,exposure:.92,captions:[
 {t0:0,t1:1.9,s:'*ROUND 1*',size:140,y:200},{t0:2.1,t1:3.75,s:'Toaster *1*\nGummy *0*',y:CY},
 {t0:4.0,t1:5.6,s:'*ROUND 2*',size:140,y:CY},{t0:8.0,t1:9.3,s:'Toaster *2*\nGummy *0*',y:CY},
 {t0:9.5,t1:11.3,s:'*ROUND 3*',size:140,y:CY},{t0:14.5,t1:15.9,s:'Toaster *3*\nGummy… *0*',y:CY},
 {t0:16.1,t1:18.2,s:'*FINAL ROUND*',size:128,y:CY},{t0:23.3,t1:25.0,s:'Gummy is\n*done.*',y:CY},
 {t0:27.75,t1:29.6,s:'Breakfast is\n*served!*',size:112,y:CY},{t0:29.85,t1:30.45,s:'…uh-oh.',size:120,y:CY}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#2b2350');
const key=sun([-5,11,12],2.5,'#fff0d8',8),hemi=new THREE.HemisphereLight('#e8efff','#b98a6a',.9);scene.add(hemi);
const kit=kitchen(scene);const win=windowBox(kit,[1.75,5.1,-2.9],2.7,2.9);
const CEIL=7.75;box(26,.6,16,.05,mat('#ffe9c9',{roughness:.8,emissive:'#ffdcae',emissiveIntensity:.28}),[0,CEIL+.3,1],kit);
// cupboard, upper left, with a handle to grab
const cup=new THREE.Group();cup.position.set(-2.75,6.1,-2.0);scene.add(cup);box(2.7,3.0,1.8,.08,mat('#ee8b3a',{roughness:.45}),[0,0,0],cup);const door=new THREE.Group();door.position.set(-1.25,0,.95);cup.add(door);box(2.5,2.8,.16,.08,mat('#ffa94f',{roughness:.4}),[1.25,0,0],door);box(1.9,2.2,.1,.08,mat('#f39438',{roughness:.4}),[1.25,0,.08],door);const hd=cap(.075,.6,steel,[2.1,-.85,.3],door);hd.rotation.z=Math.PI/2;for(const k of[-1,1]){const p=cyl(.05,.05,.25,steel,[2.1+k*.28,-.85,.2],door);p.rotation.x=Math.PI/2}
const HAND=V(-1.9,5.22,-.62);
// toaster
const TZ=-.7,TO=new THREE.Group();TO.position.set(0,0,TZ);scene.add(TO);
const tm=mat('#ff5a4d',{roughness:.22,metalness:.1});box(3.1,1.95,1.5,.34,tm,[0,1.15,0],TO);box(3.16,.2,1.56,.09,steel,[0,.24,0],TO);for(const x of[-1,1])cyl(.14,.17,.16,mat('#2a2140'),[x*1.15,.08,.4],TO);
box(2.75,.08,.95,.04,steel,[0,2.11,0],TO);for(const x of[-.7,.7])box(1.25,.06,.42,.02,mat('#241a2e',{roughness:.9}),[x,2.14,0],TO);
const glowM=new THREE.MeshBasicMaterial({color:'#ff7a2a',transparent:true,opacity:0});for(const x of[-.7,.7]){const m=mesh(new THREE.PlaneGeometry(1.15,.3),glowM,[x,2.18,0],TO);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false}
const tf=face(TO,{y:1.35,z:.74,s:1.75,gap:.24}),tb=brows(tf,{gap:.24,y:.24,s:1.5});
box(.1,1.3,.16,.04,mat('#241a2e'),[1.55,1.2,.35],TO);const lev=new THREE.Group();TO.add(lev);box(.5,.2,.42,.08,mat('#ffd23f',{roughness:.3}),[1.82,0,.38],lev);
const LX=1.85,LZ=TZ+.38,LU=1.72,LD=.72;
const br=[-1,1].map(k=>{const b=bread();b.scale.setScalar(.98);scene.add(b);return b});
// napkin: folded triangle that opens to a square
const NP=[-2.25,0,2.35],nm=mat('#7cc6ff',{roughness:.9,side:THREE.DoubleSide}),nm2=mat('#cfeaff',{roughness:.9,side:THREE.DoubleSide});
const tri=(s)=>{const h=new THREE.Shape();h.moveTo(-.95,0);h.lineTo(.95,0);h.lineTo(0,s*.95);h.closePath();const G=new THREE.ExtrudeGeometry(h,{depth:.03,bevelEnabled:false});G.rotateX(-Math.PI/2);return G};
const nap=new THREE.Group();nap.position.set(...NP);nap.rotation.y=.3;scene.add(nap);mesh(tri(1),nm,[0,.012,0],nap);const flap=new THREE.Group();flap.position.y=.05;nap.add(flap);mesh(tri(-1),nm,[0,-.03,0],flap);mesh(tri(-1).scale(.7,1,.7),nm2,[0,-.026,.12],flap);
// plate
const pl=new THREE.Group();scene.add(pl);const pm=mat('#fff',{roughness:.18});cyl(.98,.6,.14,pm,[0,.08,0],pl);{const r=mesh(new THREE.TorusGeometry(.95,.05,14,64),pm,[0,.16,0],pl);r.rotation.x=Math.PI/2;const q=mesh(new THREE.TorusGeometry(.72,.022,10,64),mat('#ff7f6e'),[0,.15,0],pl);q.rotation.x=Math.PI/2}for(let i=0;i<8;i++){const a=i*Math.PI/4;const d=sph(.05,mat('#ffd23f'),[Math.cos(a)*.84,.155,Math.sin(a)*.84],pl);d.scale.y=.4}
// butter dish
const BD=[2.6,0,3.0];const dish=new THREE.Group();dish.position.set(...BD);scene.add(dish);box(1.35,.1,.9,.05,mat('#eaf6ff',{roughness:.15}),[0,.08,0],dish);box(.75,.42,.5,.05,mat('#ffe27a',{roughness:.35}),[.12,.34,0],dish);
const pat=box(.36,.13,.36,.045,mat('#ffe05c',{roughness:.3}),null,scene);const PTOP=[.0,2.24,TZ+.2];
// gummy
const G=gummy();scene.add(G.g);const gm=G.g.children[0].material;G.g.children.filter(o=>o.isMesh&&Math.abs(Math.abs(o.position.x)-.33)<.001).forEach(o=>o.visible=false);
const A=arms(G.g,null,{sh:[.29,-.03,.08],r:.085,hr:.135,m:gm});const gb=brows(G.f,{y:.2});
const st=new THREE.Group();G.g.add(st);for(let i=0;i<4;i++){const s=mesh(new THREE.TorusGeometry(.325,.018,8,30,1.7),mat('#7a4a1c',{roughness:.7}),[0,.3,0],st);s.rotation.set(Math.PI/2,0,Math.PI/2-.85);s.position.y=.12+i*.115;const rr=Math.sqrt(Math.max(.01,1-((s.position.y-.3)/.34)**2));s.scale.set(rr,rr,1)}
// sparkles over the breakfast
const spk=[...Array(9).keys()].map(i=>{const s=mesh(new THREE.OctahedronGeometry(.09),new THREE.MeshBasicMaterial({color:i%2?'#fff':'#ffe66b'}),null,scene);s.castShadow=s.receiveShadow=false;return s});
const FL=.86,S0=1.34;
const arc=(k,a,b,h)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)+4*h*k*(1-k),lerp(a[2],b[2],k)];
const P0=[0,2.55,TZ],PC=[1.95,CEIL-.35,-.3],PR=[2.35,FL,1.5],PL=[2.62,FL,LZ+.15],PN=[-2.2,FL-.2,2.5],LENS=[.15,5.2,12.4],PF=[1.95,FL,1.5],PH=[-1.85,3.9,.1],PPL=[-2.6,.75,.2],PE=[2.2,.54,1.25],PB=[2.0,FL,.95];
const LIFT=(t)=>kf(t,[[0,LD],[.2,LD],[.26,LU,'out'],[4.75,LU],[5.0,1.4],[5.2,1.45],[5.45,1.1],[5.6,1.14],[5.95,LD],[7.1,LD],[7.15,LU],[12.12,LU],[12.2,LD],[13.0,LD],[13.05,LU],[18.95,LU],[19.8,1.05],[20.35,.98],[20.42,LU],[29.55,LU],[29.63,LD],[30.42,LD],[30.46,LU]]);
function plateAt(t){const k=ease.out(seg(t,21.65,22.65));return{p:[lerp(-2.6,-.05,k),0,lerp(.2,1.85,k)],r:k*9}}
function pose(t){ // position, rotation, squash, hands, face
 let p,r=[0,0,0],s=[1,1,1],h=[[-.42,-.12,.22],[.42,-.12,.22]],f={open:bl(t,1),look:[0,0],mw:1,mh:.4},b=[0,0];const up=[[-.5,.55,.1],[.5,.55,.1]];
 const sq=k=>[1+k*.5,1-k,1+k*.5];
 if(t<.2){p=[P0[0],P0[1]-.18*seg(t,0,.2),P0[2]];s=sq(.22*seg(t,0,.2));f={open:1.5,look:[0,-.6],mw:1.2,mh:1.4};h=up}
 else if(t<.52){const k=seg(t,.2,.52);p=[lerp(P0[0],PC[0],k),lerp(P0[1],PC[1],k),lerp(P0[2],PC[2],k)];s=[.78,1.45,.78];h=[[-.4,-.6,.1],[.4,-.6,.1]];f={open:1.6,look:[0,1],mw:1.3,mh:2}}
 else if(t<1.65){const q=wob(t,.52,34,5);const st=seg(t,1.2,1.65);p=[PC[0],PC[1]+.02-st*.5+q*.03,PC[2]];s=[lerp(1.5,.8,st)+q*.12,lerp(.5,1.5,st*st)-q*.1,lerp(1.4,.85,st)];h=[[-.62,.42,.25],[.62,.42,.25]];f={open:st>0?1.5:1.0,look:[0,st>0?-1:0],mw:1.6,mh:st>0?1.5:.3}}
 else if(t<2.0){const k=seg(t,1.65,2.0);p=[lerp(PC[0],PR[0],k),lerp(PC[1]-.5,PR[1],k*k),lerp(PC[2],PR[2],k)];s=[.85,1.3,.85];h=up;f={open:1.6,look:[0,-1],mw:1.2,mh:2}}
 else if(t<3.4){const q=wob(t,2.0,20,4.2);p=[PR[0],PR[1]-.5*Math.abs(q)*.6,PR[2]];s=sq(q*.5);const a=seg(t,2.6,2.9);r=[0,-.75*a,0];f={open:lerp(1,.7,a)*bl(t,1),look:[-.8*a,.3*a],mw:lerp(1.6,1.1,a),mh:.3};b=[-.5*a,-.04*a];h=a>.5?[[-.4,-.02,.32],[.4,-.02,.32]]:h}
 else if(t<4.1){const k=seg(t,3.4,4.05);p=arc(k,PR,PL,0);p[1]+=hop(k,2)*.55;s=sq(-.12*hop(k,2));r=[0,-.7,0];f={open:.75,look:[-.6,.4],mw:1.1,mh:.3};b=[-.5,-.04]}
 else if(t<7.1){const y=LIFT(t);const gr=seg(t,4.3,4.6),pr=seg(t,6.05,6.35);p=[PL[0],PL[1]-.18*seg(t,4.75,5.95)*(1-pr),PL[2]];const tr=t>4.75&&t<5.95?Math.sin(t*60)*.018:0;p[0]+=tr;s=sq(.16*(LU-y)*(1-pr));r=[0,lerp(-.7,-.1,pr),0];
   f={open:lerp(.55,1.05,pr)*(pr?bl(t,1):1),look:[lerp(-.6,0,pr),0],mw:lerp(1.7,2,pr),mh:lerp(.35,.6,pr)};b=[lerp(-.55,.15,pr),lerp(-.05,.05,pr)];h='lever';if(t>6.75){f={open:1.45,look:[-1,.2],mw:.9,mh:.6};b=[.3,.07];p[0]+=Math.sin(t*70)*.03*seg(t,6.75,7.1)}}
 else if(t<7.85){const k=seg(t,7.1,7.85);p=arc(k,PL,PN,4.0);r=[0,0,k*Math.PI*4];s=[.9,1.2,.9];h=up;f={open:1.6,look:[-.5,-.3],mw:1.3,mh:2}}
 else if(t<9.4){const q=wob(t,7.85,20,4);const u=seg(t,8.75,9.05);p=[PN[0]+.25*ease.out(seg(t,7.85,8.3)),PN[1]-.1+u*.3+hop(u)*.35,PN[2]+.1];r=[0,0,lerp(1.35,0,ease.io(u))+q*.2];s=sq(q*.3);f=u<1?{open:.45,look:[.4*Math.cos(t*9),.4*Math.sin(t*9)],mw:1.4,mh:.25}:{open:.65,look:[.8,.3],mw:1.2,mh:.3};b=u<1?[.2,0]:[-.55,-.04]}
 else if(t<11.2){const k=seg(t,9.4,11.0);p=[lerp(PN[0]+.25,PF[0]+.35,k),FL+hop(k,4)*.6,lerp(PN[2]+.1,2.6,Math.sin(k*Math.PI)*.9+.0)+(-1.0)*seg(t,10.4,11.0)];s=sq(-.12*hop(k,4)+(k>=1?.05:0));r=[0,k<1?.6:-.5,0];f={open:.65,look:[k<1?.7:-.7,.4],mw:1.2,mh:.3};b=[-.6,-.05];h=[[-.42,.05,.3*Math.sin(t*14)],[.42,.05,-.3*Math.sin(t*14)]]}
 else if(t<11.5){const k=seg(t,11.2,11.45);p=[PF[0]+.35,FL-.22*k,1.6];s=sq(.32*k);r=[0,-.5,0];f={open:.6,look:[-.4,1],mw:1.3,mh:.25};b=[-.6,-.05];h=[[-.5,-.4,-.1],[.5,-.4,-.1]]}
 else if(t<12.2){const k=seg(t,11.5,12.2);const e=k<.6?ease.out(k/.6):1;const y=k<.72?lerp(FL,4.6,ease.out(k/.72)):lerp(4.6,LD+.85,((k-.72)/.28)**1.6);p=[lerp(PF[0]+.35,LX+.12,e),y,lerp(1.6,LZ+.1,e)];r=[0,0,-Math.PI*2*ease.io(clamp(k/.8))];s=k>.72?[.85,1.25,.85]:[1,1.05,1];h=up;f={open:1,look:[0,-1],mw:1.6,mh:1.1};b=[-.5,0]}
 else if(t<13.0){const q=wob(t,12.2,24,6);p=[LX+.12,LIFT(t)+.72-.1*q,LZ+.1];s=sq(.1+q*.3);const w=seg(t,12.6,12.75);f={open:lerp(1,1.4,w),look:[0,lerp(0,-1,w)],mw:lerp(2,.8,w),mh:lerp(.6,.5,w)};b=[lerp(.1,.35,w),.06*w];if(t>12.75)p[0]+=Math.sin(t*75)*.03}
 else if(t<13.45){const k=seg(t,13.0,13.45);p=arc(k,[LX+.12,1.5,LZ+.1],[BD[0]-.2,.85,BD[2]],3.2);r=[k*4,0,-k*3];s=[.9,1.2,.9];h=up;f={open:1.6,mw:1.3,mh:2,look:[0,-.5]}}
 else if(t<13.8){const k=seg(t,13.45,13.8);p=[lerp(BD[0]-.2,LENS[0],k),lerp(.85,LENS[1],Math.sin(k*Math.PI/2)),lerp(BD[2],LENS[2],k)];r=[4+(Math.PI*2-4)*k,0,-3+3*k];s=[1,1.1,1];h=up;f={open:1.6,mw:1.3,mh:2,look:[0,0]}}
 else if(t<15.7){const q=wob(t,13.8,30,7);const k=seg(t,14.35,15.65);p=[LENS[0]+Math.sin(t*3)*.03,LENS[1]-k*k*4.6,LENS[2]];s=[1.32+q*.15-.1*k,1.05-q*.1+.25*k,.35];r=[0,0,.1+k*.35];h=[[-.58,.38,.35],[.58,.3,.35]];f={open:[1.15,.9][+(t>14.4)],look:[-.9*Math.cos(t*2),.4],mw:2.2,mh:.55};b=[.2,.05]}
 else if(t<17.0){const k=seg(t,15.7,16.55);const a=[-1.2,FL,4.0],c=[-1.75,FL,1.4];p=k<1?[lerp(a[0],c[0],k),FL+hop(k,2)*.7-(1-k)*.6,lerp(a[2],c[2],k)]:c;s=sq(-.1*hop(k,2));f={open:.6,look:[-.1,1],mw:1.3,mh:.3};b=[-.65,-.05];if(t>16.55){const q=seg(t,16.55,16.75),u=seg(t,16.75,17.0);s=u?[.85,1.3,.85]:sq(.3*q);p=[lerp(c[0],PH[0],u),lerp(FL-.2*q,PH[1],ease.out(u)),lerp(c[2],PH[2],u)];h=u?[[-.2,1,0],[.2,1,0]]:h}}
 else if(t<20.42){const w=wob(t,17.0,9,2.2);const k=ease.io(seg(t,17.7,18.75));const LL=LIFT(t);const target=[LX-.62,LL+.35,LZ+.55];p=[lerp(PH[0]+w*.5,target[0],k),lerp(PH[1],target[1],k)-.9*Math.sin(k*Math.PI)*.2,lerp(PH[2],target[2],k)+.9*Math.sin(k*Math.PI)];const tr=t>18.95?Math.sin(t*65)*.02*(1+seg(t,18.95,20.4)*1.5):0;p[0]+=tr;r=[0,0,w*.4*(1-k)+.5*k];s=[lerp(1,.86,k),lerp(1.1,1.28,k),.9];h='sling';f={open:lerp(.9,.5,k),look:[.8*k,-.4],mw:1.6,mh:k>.9?.4:.3};b=[-.6,-.05];if(t>20.15){f={open:1.5,look:[1,-.2],mw:1,mh:.8};b=[.35,.07]}}
 else if(t<20.62){const k=seg(t,20.42,20.62);p=[lerp(LX-.62,-2.55,k),lerp(1.4,5.9,k),lerp(LZ+.55,-.5,k)];s=[1.3,.85,.9];r=[0,0,.9];h='sling1';f={open:1.6,look:[-1,1],mw:1.3,mh:2}}
 else if(t<21.35){const q=wob(t,20.62,30,6),k=seg(t,21.0,21.35);p=[-2.55,5.9-.5*k*k,-.62];s=[1.35+q*.15,1.2-q*.1,.35+.4*k];r=[0,0,.25*(1-k)];h=[[-.6,.4,.3],[.6,.35,.3]];f={open:.5,look:[0,-.4],mw:1.8,mh:.3};b=[.25,0]}
 else if(t<21.65){const k=seg(t,21.35,21.65);p=[-2.6,lerp(5.4,1.0,k*k),lerp(-.5,.2,k)];s=[.88,1.25,.88];h=up;f={open:1.6,look:[0,-1],mw:1.2,mh:2}}
 else if(t<22.55){const q=plateAt(t);p=[q.p[0],1.0-.12*wob(t,21.65,24,5),q.p[2]];r=[0,q.r*1.0,0];s=sq(.18+.2*wob(t,21.65,24,5));h=[[-.62,.1,.1],[.62,.1,.1]];f={open:1.4,look:[0,0],mw:1.4,mh:1.6}}
 else if(t<22.78){const k=seg(t,22.55,22.78);p=[lerp(-.1,1.15,k),lerp(.85,1.35,k),lerp(1.8,.42,k)];r=[0,9+(Math.PI*3-9)*k,-.4*k];s=[1,1.05,1];h=up;f={open:1.6,mw:1.3,mh:2}}
 else if(t<23.25){const q=wob(t,22.78,30,8),k=seg(t,22.95,23.25);p=[lerp(1.15,PE[0],k),lerp(1.35,PE[1],k*k),lerp(.42,PE[2],k)];r=[0,Math.PI*(1-k),-.4+(Math.PI/2+.4)*k];s=k?[1,1,1]:[1.25+q*.1,1.15,.5];h=up;f={open:.5,mw:1.5,mh:.25}}
 else if(t<28.15){p=[...PE];r=[0,-.15,Math.PI/2];const br_=Math.sin(t*3)*.03;s=[1-br_,1+br_,1];const w=seg(t,26.1,26.2);f=w?{open:1.4,look:[1,-.4],mw:1.2,mh:1.3}:{open:t<24.9?.28:.5,look:t<24.9?[0,0]:[.5,.5],mw:1.3,mh:.2};b=[w?.3:.2,w?.06:-.03];h=[[-.3,-.35,.25],[.4,.25,.3]];if(t>27.6)f={open:1.25,look:[.6,.6],mw:2,mh:.7};
   const u=kf(t,[[24.9,0],[25.45,1],[25.55,.8],[25.62,1.06],[25.9,0]]);h[1]=[lerp(.4,.62,u),lerp(.25,1.02,u),lerp(.3,-.6,u)]}
 else{const k=seg(t,28.15,28.6);p=[lerp(PE[0],PB[0],k),lerp(PE[1],FL,k)+hop(k)*.9,lerp(PE[2],PB[2],k)];r=[0,-.15*(1-k),Math.PI/2*(1-ease.io(k))+0];f={open:bl(t,2)*1.05,look:[0,0],mw:2.2,mh:.8};b=[.1,.06];h=k<1?up:[[-.6,.35,.15],[.6,.35,.15]];const bw=kf(t,[[29.05,0],[29.5,1],[29.62,1.06],[29.8,.75]]);r[0]=bw*.62;p[2]+=bw*.12;p[1]-=bw*.06;if(bw>0){h=[[lerp(-.6,-.1,bw),lerp(.35,-.15,bw),lerp(.15,.42,bw)],[.6,.2,-.15]];f.open=lerp(1,.25,clamp(bw*1.2))}
   if(t>29.65){f={open:1.45,look:[clamp((t-29.95)*6),-.2],mw:.8,mh:.35};b=[.35,.07];r[0]=lerp(.62,.1,seg(t,29.8,30.0));h=[[-.42,-.1,.25],[.42,-.1,.25]]}
   if(t>30.44){const k=seg(t,30.44,30.72);p=[lerp(PB[0],1.4,k),lerp(FL,CEIL+.2,k),PB[2]];r=[0,0,0];s=[.78,1.45,.78];h=[[-.4,-.6,.1],[.4,-.6,.1]];f={open:1.6,look:[0,1],mw:1.3,mh:2}}}
 return{p,r,s,h,f,b}}
const inv=new THREE.Matrix4();
K.expose(t=>{
 const dawn=ease.io(seg(t,25.9,27.6));win.set(dawn);key.intensity=lerp(1.75,2.5,dawn);key.color.set('#e6e4ff').lerp(new THREE.Color('#ffe6bb'),dawn);hemi.intensity=lerp(.5,.75,dawn);
 const q=pose(t);G.g.position.set(...q.p);G.g.rotation.set(...q.r);G.g.scale.set(...q.s.map(x=>x*S0));G.g.updateMatrixWorld(true);
 let h=q.h;if(typeof h=='string'){inv.copy(G.g.matrixWorld).invert();const L=(x,y,z)=>V(x,y,z).applyMatrix4(inv);const y=LIFT(t);
  if(h=='lever'){const k=seg(t,4.3,4.6),m=[L(LX+.05,y+.16,LZ+.2),L(LX+.25,y+.16,LZ+.2)];h=[V(-.42,-.12,.22).lerp(m[0],k),V(.42,-.12,.22).lerp(m[1],k)]}
  else if(h=='sling'){const k=ease.io(seg(t,18.35,18.85));h=[L(HAND.x-.15,HAND.y,HAND.z+.05),L(HAND.x+.2,HAND.y,HAND.z+.05).lerp(L(LX,y+.16,LZ+.15),k)]}
  else h=[L(HAND.x,HAND.y,HAND.z+.05),V(.7,.3,.1)]}
 A.pose(h[0],h[1]);G.f.set(q.f);gb(q.b[0],q.b[1]);st.visible=t>22.78;
 // lever, toaster body and face
 const y=LIFT(t);lev.position.y=y;glowM.opacity=y<.8?.5+.12*Math.sin(t*20):0;
 let jolt=0,ang=0;for(const a of[.2,7.1,13.0,26.1,30.44])jolt+=wob(t,a,34,9);for(const a of[22.78,25.62])ang+=wob(t,a,36,8);const shiver=(t>6.7&&t<7.1)||(t>12.7&&t<13)||(t>25.75&&t<26.1)||(t>30.0&&t<30.44)?Math.sin(t*85)*.02:0;
 TO.scale.set(1-jolt*.05,1+jolt*.1,1);TO.position.x=shiver;TO.rotation.z=ang*(t>25?.012:.04)+shiver*.4;
 let F={open:.62*bl(t,3),look:[.7,.1],mw:1.7,mh:.3},B=[-.25,-.05];const gx=q.p[0],look=[clamp((gx)/2.4,-1,1),clamp((q.p[1]-1.4)/2.5,-1,1)];F.look=look;
 for(const[a,b]of[[.2,2.0],[7.1,8.6],[13.0,14.4],[20.42,21.9]])if(t>a&&t<b){F={open:.95,look,mw:2.6,mh:1.0};B=[-.35,.0]}
 if(t>4.7&&t<6.0){F={open:1.0,look:[1,0],mw:.9,mh:.35};B=[.2,.02]}if(t>18.8&&t<20.42){F={open:1.25,look:[1,.1],mw:1,mh:.7};B=[.3,.05]}
 if(t>22.78&&t<23.3){F={open:.15,look:[0,0],mw:1.4,mh:.25};B=[-.4,-.08]}if(t>25.62&&t<26.1){F={open:1.45,look:[t>25.85?0:1,0],mw:.7,mh:.6};B=[.35,.08]}
 if(t>26.1&&t<29.6){F={open:1.35*bl(t,1),look:[0,t<27.1?1:-.9],mw:t<27.2?1.2:2.2,mh:t<27.2?1.7:.7};B=[.25,.06]}if(t>29.63){F={open:t<30?1.2:.6,look:[1,-.1],mw:2.2,mh:.45};B=t<30?[.1,.03]:[-.4,-.05]}
 tf.set(F);tb(...B);
 // bread, stuck in the slots until the ding
 br.forEach((b,i)=>{const x=i?.7:-.7;const nudge=.06*Math.max(0,wob(t,.2,30,9)+wob(t,7.1,30,9)+wob(t,13.0,30,9));const t0=26.1,t1=27.05+i*.16;
  if(t<t0){b.position.set(x+shiver,1.98+nudge,TZ);b.rotation.set(0,0,0)}else{const k=seg(t,t0,t1);const e=i?[.22,.42,1.72]:[-.24,.27,1.95];const p=arc(k,[x,1.98,TZ],e,5.0);b.position.set(...p);const j=wob(t,t1,26,8);b.rotation.set(lerp(0,-Math.PI*2-1.33,k)+0,0,(i?-.28:.2)*k);b.position.y+=Math.abs(j)*.1}});
 // napkin
 {const k=kf(t,[[7.85,0],[8.15,1.08,'out'],[8.35,1]]);flap.rotation.x=lerp(Math.PI-.03,0,k);const w=wob(t,7.85,18,4);nap.rotation.y=.3+.5*ease.out(seg(t,7.85,8.4))+w*.04}
 {const q=plateAt(t);pl.position.set(...q.p);pl.rotation.y=q.r;const w=wob(t,21.65,26,5);pl.rotation.z=w*.08;const d=wob(t,27.05,26,7)+wob(t,27.21,26,7);pl.position.y=Math.abs(d)*.04}
 dish.rotation.z=wob(t,13.45,22,5)*.18;
 // butter pat: dish, then the toaster top, then the toast
 {let p,r=[0,0,0];const a=[BD[0]-.48,.2,BD[2]];if(t<13.45)p=a;else if(t<14.25){const k=seg(t,13.45,14.25);p=arc(k,a,PTOP,2.6);r=[k*7,0,k*9*0]}else if(t<26.1){p=[PTOP[0]+shiver,PTOP[1]+.12*Math.abs(wob(t,14.25,20,6)),PTOP[2]]}else{const k=seg(t,26.1,27.6);p=arc(k,PTOP,[.12,.68,1.83],5.4);r=[k*Math.PI*4+.24*k,k*.5,0];const m=seg(t,27.7,29.5);pat.scale.set(1+m*.25,1-m*.4,1+m*.25);if(k>=1)p[1]+=Math.abs(wob(t,27.6,22,7))*.12-m*.03}if(t<26.1)pat.scale.set(1,1,1);pat.position.set(...p);pat.rotation.set(...r)}
 spk.forEach((s,i)=>{const k=seg(t,27.62+i*.03,28.5+i*.03);s.visible=k>0&&k<1;const a=i/9*6.28;s.position.set(Math.cos(a)*(.5+k*1.2),.7+Math.sin(a)*.3+k*1.4,1.9+Math.sin(a)*.5);s.scale.setScalar(Math.sin(k*Math.PI)*1.4);s.rotation.y=t*6});
 door.rotation.y=-.12*Math.abs(wob(t,20.62,16,4));cup.rotation.z=wob(t,20.62,28,7)*.02;
 // camera: fixed on the counter, with one push in for the breakfast
 let am=0;for(const[a,v]of[[.52,.14],[2.0,.06],[7.85,.09],[13.45,.05],[13.8,.12],[20.62,.12],[21.65,.07],[22.78,.08],[26.1,.05]])if(t>a&&t<a+.35)am=Math.max(am,v*(1-(t-a)/.35));const[sx,sy]=shake(t,am,58);
 const c=kf(t,[[0,[0,5.0,16.5,3.1]],[22.9,[0,5.0,16.5,3.1]],[24.4,[.45,4.0,13.6,2.6]],[26.05,[.45,4.0,13.4,2.6]],[26.45,[0,5.0,16.4,3.1],'out'],[27.1,[0,5.2,16.2,3.0]],[28.2,[.45,5.7,10.8,1.35]],[29.5,[.5,5.5,10.6,1.45]],[30.3,[.4,5.0,12.4,2.2]],[30.9,[0,5.0,16.5,3.1]]]);
 cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(c[0]+sx,c[3]+sy,0);
});
