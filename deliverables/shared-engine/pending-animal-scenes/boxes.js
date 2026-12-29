import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,blink,rng,tex} from './common.js';import {V,blob,felt,quad} from './animals.js';import {seg,shots,puffs,woodTex} from './kit.js';
const K=setup({dur:36,env:.42,exposure:.97,captions:[{t0:0,t1:2.6,s:'If it *fits*, he *sits*'},{t0:5.6,t1:8.0,s:'Still *fits*'},{t0:10.8,t1:13.2,s:'It… *fits*'},{t0:15.3,t1:17.3,s:'No. *No way.*'},{t0:18.0,t1:20.0,s:'He is *trying*'},{t0:21.6,t1:23.8,s:'*WHERE DID HE GO?*'},{t0:28.9,t1:31.0,s:'*HOW?!*',size:104},{t0:33.0,t1:36,s:'It does *not* fit the dog'}]});
const{scene,cam}=K;K.sun([-4,8,6],1.95,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#fff4e6','#b98f78',.8));
const wt=tex(512,512,(c,w)=>{c.fillStyle='#f3cf8e';c.fillRect(0,0,w,w);c.fillStyle='rgba(255,255,255,.28)';for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.beginPath();c.arc(x*128+(y%2?96:32),y*128+64,20,0,7);c.fill()}});wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(9,3);mesh(new THREE.PlaneGeometry(27,9),mat('#fff',{map:wt,roughness:1}),[2.5,4.5,-1.9],scene);
const ft=woodTex(1024,'#c99a72','#b98960');ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(4,2);const fl=mesh(new THREE.PlaneGeometry(27,14),mat('#fff',{map:ft,roughness:.75}),[2.5,0,4],scene);fl.rotation.x=-Math.PI/2;box(27,.3,.08,.02,mat('#fff',{roughness:.6}),[2.5,.15,-1.85],scene);
// a window and a picture so the room is not empty
box(1.7,1.9,.08,.03,mat('#fff',{roughness:.6}),[.9,2.7,-1.87],scene);mesh(new THREE.PlaneGeometry(1.5,1.7),new THREE.MeshBasicMaterial({color:'#bfe6fb'}),[.9,2.7,-1.82],scene);box(.06,1.7,.05,.01,mat('#fff'),[.9,2.7,-1.8],scene);box(1.5,.06,.05,.01,mat('#fff'),[.9,2.7,-1.8],scene);
box(1.1,1.1,.07,.02,mat('#7f5a3c'),[4.4,2.6,-1.87],scene);mesh(new THREE.PlaneGeometry(.94,.94),mat('#8fd0c2'),[4.4,2.6,-1.83],scene);{const m=mat('#ff8a5a');sph(.2,m,[4.4,2.5,-1.82],scene).scale.z=.1;const tr=mesh(new THREE.ConeGeometry(.13,.2,3),m,[4.13,2.5,-1.8],scene);tr.rotation.z=-Math.PI/2;tr.scale.z=.1;sph(.03,mat('#222'),[4.48,2.55,-1.79],scene)}
const cbt=tex(256,256,(c,w)=>{c.fillStyle='#d2a26c';c.fillRect(0,0,w,w);const R=rng(3);for(let i=0;i<500;i++){c.fillStyle=R()<.5?'rgba(120,80,40,.10)':'rgba(255,235,200,.12)';c.fillRect(0,R()*w,w,1)}});const cb=mat('#fff',{map:cbt,roughness:.95}),ci=mat('#b5844f',{roughness:1}),tp=mat('#e9d3a2',{roughness:.5});
function carton(x,w,h,d){const g=new THREE.Group();g.position.set(x,0,0);scene.add(g);const T=.03;box(w,h,T,.008,cb,[0,h/2,d/2],g);box(w,h,T,.008,cb,[0,h/2,-d/2],g);for(const s of[-1,1])box(T,h,d,.008,cb,[s*w/2,h/2,0],g);box(w,.03,d,.005,cb,[0,.0151,0],g);box(w-.07,.01,d-.07,.002,ci,[0,.034,0],g);box(w*.2,.012,d*1.0,.004,tp,[0,-.002,0],g);box(Math.min(.14,w*.2),h*.99,T+.012,.004,tp,[0,h/2,d/2],g);
  const F=[];for(const[ax,s]of[['z',1],['z',-1],['x',1],['x',-1]]){const p=new THREE.Group();p.position.set(ax==='x'?s*w/2:0,h,ax==='z'?s*d/2:0);g.add(p);const L=(ax==='z'?d:w)*.42;const f=box(ax==='z'?w:L,.022,ax==='z'?L:d,.006,cb,[ax==='x'?s*L/2:0,0,ax==='z'?s*L/2:0],p);F.push({p,ax,s})}
  g.lid=k=>F.forEach(({p,ax,s})=>{const a=lerp(-.85,Math.PI-.02*(ax==='z'?1:2),k);const e=k>.98?Math.PI-.02:lerp(-.75,2.9,k);if(ax==='z')p.rotation.x=-s*e*1;else p.rotation.z=s*e});g.lid(0);return g}
const X=[0,2.1,3.85,5.2],B=[carton(X[0],1.5,.62,1.25),carton(X[1],1.02,.6,.98),carton(X[2],.68,.5,.68),carton(X[3],.34,.27,.34)];
const C=quad({style:'cat',base:'#4a4d5e',light:'#ffffff',dark:'#34364a',iris:'#f0b429',nose:'#ff8fa6',collar:'#ff5f6d'}),D=quad({style:'dog',base:'#e3a55e',light:'#fff0d8',dark:'#a9692f',iris:'#5a3a22',patch:1,collar:'#3f9bd6'});scene.add(C.root,D.root);
// fur that spills over the rim of a box that is too small
const F1=felt('#4a4d5e',{fz:34}),bul=new THREE.Group();scene.add(bul);for(let i=0;i<9;i++){const a=i*.698;const s=sph(.17,F1,[Math.cos(a)*.33,0,Math.sin(a)*.33],bul);s.scale.set(1.15,.8,1.15)}
const pf=puffs(scene,[{t:20.9,p:[X[3],.45,.1],n:22,v:1.5,up:.6,g:.4,life:.8},{t:28.2,p:[X[3],.4,.1],n:26,v:2.0,up:1.4,g:1.5,life:.9}],'#fff4dc',{r:.05});
const hop=(p,t,a,b,x0,x1,y0,y1,h=.8)=>{const k=clamp((t-a)/(b-a));p.pos=[lerp(x0,x1,k),lerp(y0,y1,k)+h*4*k*(1-k),0];p.pitch=-.5*Math.cos(k*Math.PI);p.sit=0;p.lie=0;p.yaw=Math.PI/2*Math.sin(k*Math.PI)**.6;p.gallop=0;p.open=1.2};
K.expose(t=>{pf(t);let p={pos:[0,.05,0],yaw:0,sit:1,sc:.8,open:blink(t,.7),look:[0,0],tw:Math.sin(t*2.4)*.35,hp:0};const S=[.05,.05,.12,.0];C.root.visible=true;bul.visible=false;
  const smug=(a,b)=>{if(t>a&&t<b){p.open=.45;p.hp=-.12}};
  if(t<.75)hop(p,t,-.1,.75,-1.9,X[0],0,S[0]);
  else if(t<4.4){p.sq=.18*Math.exp(-(t-.75)*7);smug(1.9,3.4);if(t>3.5){p.look=[.9,.1];p.hy=.55*seg(t,3.5,3.8);p.ear=.5}}
  else if(t<5.2)hop(p,t,4.4,5.2,X[0],X[1],S[0],S[1]);
  else if(t<9.5){p.pos=[X[1],S[1],0];p.sq=.18*Math.exp(-(t-5.2)*7);p.roll=.05*Math.sin(t*9)*(t<6.6?1:0);smug(6.8,8.4);if(t>8.6){p.look=[.9,.1];p.hy=.55*seg(t,8.6,8.9);p.ear=.5}}
  else if(t<10.3)hop(p,t,9.5,10.3,X[1],X[2],S[1],.35);
  else if(t<14.9){const q=seg(t,10.6,12.6,'lin');p.pos=[X[2],lerp(.35,S[2],q),-.16*q];p.roll=.10*Math.sin(t*13)*(t<12.6&&t>10.5?1:0);p.sq=.12*Math.exp(-(t-10.3)*7)+.06*q;p.squint=t>10.7&&t<12.6?.7:0;bul.visible=t>10.6;bul.position.set(X[2],.52+.01*Math.sin(t*6),0);bul.scale.setScalar(lerp(.7,1,q));bul.rotation.y=.1*Math.sin(t*13)*(t<12.6?1:0);smug(12.9,14.0);if(t>14.1){p.look=[.9,-.2];p.hy=.6*seg(t,14.1,14.4);p.ear=.5}}
  else if(t<15.6)hop(p,t,14.9,15.6,X[2],X[3]-.72,S[2],0,.6);
  else if(t<20.9){ // the smallest box
    p.pos=[X[3]-.72,0,-.05];p.yaw=.75;p.hp=.3;p.look=[.1,-.5];if(t>16.5&&t<17.5){p.yaw=.75-.75*seg(t,16.5,16.8);p.hp=0;p.look=[0,0];p.open=.6}
    if(t>17.5){p.yaw=lerp(0,.75,seg(t,17.5,17.8));const k=seg(t,17.9,18.3)*(1-seg(t,19.3,19.6));p.feet={0:[.0+.12*k,lerp(0,.42-.22*Math.abs(Math.sin((t-18.3)*5))*(t>18.3?1:0),k),lerp(.45,.86,k)]};p.squint=k*.5;if(k<.02)p.feet=undefined}
    if(t>19.6){const k=seg(t,19.6,20.0);p.sq=.35*k*(1-seg(t,20.0,20.15));if(t>20.05){const q=seg(t,20.05,20.85,'lin');p.pos=[lerp(X[3]-.72,X[3],q),.95*Math.sin(q*Math.PI*.62),0];p.yaw=.75+q*18;p.sc=.8*lerp(1,.16,seg(q,.35,1));p.sit=1;p.open=0}}}
  else if(t<28.15)C.root.visible=false;
  else{const k=seg(t,28.15,28.7,'lin'),dn=seg(t,28.7,29.1,'lin');p.pos=[X[3]-.02,t<28.7?lerp(.15,1.0,Math.sin(k*1.57)):lerp(1.0,.22,dn*dn),0];p.sc=.8*lerp(.2,1,seg(t,28.15,28.4));p.yaw=0;p.open=1.2;p.mouth=.6*(t<30?1:0);if(t<29)p.feet={0:[-.5,1.0,.2],1:[.5,1.0,.2]};p.sq=t>29.1?.2*Math.exp(-(t-29.1)*6):0;
    bul.visible=t>29.05;bul.position.set(X[3],.33,0);bul.scale.setScalar(.92);if(t>30.4){p.open=.45;p.hp=-.12}
    if(t>31.2){p.pos=[X[3]-1.35,0,-.1];bul.visible=false;p.open=t>33.5?.5:1;p.yaw=.9;p.look=[.4,.1];p.hp=0}}
  // little box: lid shuts, wiggles, bursts
  const b=B[3];b.lid(t>20.9&&t<28.15?seg(t,20.9,21.1):0);b.position.set(X[3],0,0);b.rotation.set(0,0,0);b.visible=true;b.scale.setScalar(1);if(t>20.9&&t<28.15){const w=(t>21.8&&t<22.6)||(t>24.0&&t<24.6)||(t>27.2)?1:0;b.rotation.z=w*.13*Math.sin(t*34);b.position.y=w*.05*Math.abs(Math.sin(t*17))}
  if(t>28.15&&t<31.2)b.scale.y=1+.12*Math.exp(-(t-28.15)*5)*Math.sin((t-28.15)*22);
  // dog
  D.root.visible=t>22.6;{const w=seg(t,22.8,24.4,'lin');let d={pos:[lerp(X[3]+3.2,X[3]+1.02,w),0,.1],yaw:-1.35,sc:.86,walk:t<24.4?t*2:null,sit:seg(t,24.6,25.0),open:blink(t,.3),look:[0,-.3],hp:.35*seg(t,24.4,24.8),tw:Math.sin(t*11)*.5,ear:t>27.1?.6:0};
    if(t>25.2&&t<27.2){d.hp=.5+.06*Math.sin(t*16);d.hy=.1*Math.sin(t*3);d.pos[0]-=.12}
    if(t>27.2&&t<28.15){d.hp=.45;d.hr=.35*seg(t,27.2,27.5)}
    if(t>28.15){const k=seg(t,28.15,28.45);d.hp=-.25;d.pos[0]+=.28*k;d.open=1.3;d.pitch=-.12*k*(1-seg(t,28.6,28.9));d.ear=1;d.mouth=t<30?.5:0;d.look=[.1,.3];if(t<30.6)d.tw=0;if(t>29.6){d.yaw=lerp(-1.35,-.5,seg(t,29.6,30.0));d.look=[0,0];d.hp=0}}
    if(t>31.2){d={pos:[X[3]+.15,0,.05],yaw:-.22,sit:1,sc:.86,hp:.05,open:1.1,look:[.0,.15],tw:Math.sin(t*3)*.3,hr:.14*Math.sin(t*5)*(t<33?1:0)+(t>33.4?.16*seg(t,33.4,33.8):0),hy:.25*Math.sin(t*6)*(t<33?1:0),ear:0};d.open=t>33?blink(t,.2):1.1}
    D.pose(d);if(t>31.2){D.root.updateMatrixWorld(true);const v=D.H.localToWorld(V(0,.1,.62));const q=new THREE.Quaternion();D.H.getWorldQuaternion(q);b.position.copy(v);b.quaternion.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),-Math.PI/2));b.position.add(V(0,0,.24).applyQuaternion(q));b.lid(0)}}
  C.pose(p);
  shots(cam,t,[[0,4.2,[.3,2.0,5.4],[.05,.95,0],[.15,1.8,4.5],[.05,.9,0],42],[4.2,9.3,[1.6,1.9,5.1],[X[1]-.1,.9,0],[X[1]+.1,1.7,4.1],[X[1],.85,0],42],[9.3,14.7,[3.4,1.8,4.8],[X[2]-.1,.9,0],[X[2]+.1,1.6,3.7],[X[2],.85,0],42],[14.7,20.9,[4.9,1.6,4.4],[X[3]-.42,.72,0],[4.95,1.45,3.8],[X[3]-.4,.68,0],42],[20.9,23.0,[5.3,1.0,2.7],[X[3],.38,0],[5.25,.9,2.1],[X[3],.32,0],42],[23.0,28.05,[4.9,1.5,4.8],[X[3]+.42,.72,0],[4.95,1.3,4.1],[X[3]+.42,.68,0],42],[28.05,31.2,[4.8,1.7,5.3],[X[3]+.35,.95,0],[4.85,1.6,4.8],[X[3]+.38,.95,0],42],[31.2,36,[4.5,1.6,5.4],[X[3]-.5,.85,0],[4.6,1.45,4.7],[X[3]-.45,.85,0],42]])});
