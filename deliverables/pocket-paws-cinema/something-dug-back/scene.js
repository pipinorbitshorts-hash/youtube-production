import {THREE,setup,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,tex,blink,rng,shake} from './common.js';
import {quad,mole,bone,duck,blob,felt,V,col,mix3} from './animals.js';import {seg,shots,puffs,glow} from './kit.js';import {sky,grassTex,tufts,tree,flower,hills,cloud} from './garden.js';
const K=setup({dur:34.5,env:.42,exposure:.98,captions:[{t0:0,t1:2.5,s:'Max buried\nhis *best bone*'},{t0:3.0,t1:5.9,s:'But somebody\n*lives* down there'},{t0:6.3,t1:8.5,s:'Next day'},{t0:8.8,t1:10.1,s:'*Gone?!*',size:140},{t0:10.7,t1:12.5,s:'Try *over here*'},{t0:12.6,t1:13.4,s:'Nope'},{t0:13.5,t1:16.7,s:'*Dig faster!*',size:120},{t0:17.0,t1:18.2,s:'How?!'},{t0:18.6,t1:20.3,s:'Max. *Behind you.*'},{t0:20.5,t1:21.5,s:'…hi',size:120},{t0:22.1,t1:24.7,s:'Every toy\nhe *ever lost*'},{t0:25.2,t1:27.5,s:'And one\n*best bone*'},{t0:27.9,t1:30.4,s:'Now they have\n*a deal*'},{t0:31.4,t1:34.6,s:'Best trade\n*on the block*'}]});
const{scene,cam,sun}=K;sky(scene,'#66bdf0','#e6f6ff');const sn=sun([-4,7,8],2.2,'#fff0d2',7);scene.add(new THREE.HemisphereLight('#d6ecff','#8a6a48',.75));
// soil cutaway
const st=tex(1024,720,(c,w,h)=>{const L=[['#7a4f30',0],['#8d5d38',.12],['#a06b40',.34],['#8a5836',.56],['#6d452c',.8]];L.forEach(([k,y],i)=>{c.fillStyle=k;c.beginPath();c.moveTo(0,y*h);for(let x=0;x<=w;x+=16)c.lineTo(x,y*h+Math.sin(x*.012+i*2)*14);c.lineTo(w,h);c.lineTo(0,h);c.fill()});const R=rng(3);for(let i=0;i<900;i++){c.globalAlpha=.25;c.fillStyle=R()<.5?'#4b2e1c':'#c99762';c.beginPath();c.arc(R()*w,R()*h,1+R()*3,0,7);c.fill()}c.globalAlpha=1;for(let i=0;i<34;i++){c.fillStyle=['#b9aa98','#9a8c80','#cbbba4'][i%3];c.beginPath();c.ellipse(R()*w,40+R()*(h-40),5+R()*11,4+R()*7,R()*3,0,7);c.fill()}});
st.wrapS=st.wrapT=THREE.ClampToEdgeWrapping;st.repeat.set(.1,1/7);st.offset.set(.5,1);
const rp=(P,r=.16)=>{const s=new THREE.Shape();const n=P.length;P.forEach((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n];const q=(u)=>{const d=Math.hypot(u[0]-p[0],u[1]-p[1]),k=Math.min(r,d/2)/d;return[p[0]+(u[0]-p[0])*k,p[1]+(u[1]-p[1])*k]};const A=q(a),B=q(b);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0],p[1],B[0],B[1])});s.closePath();return s};
const dm=mat('#fff',{map:st,roughness:1});const ex=(P,r)=>{const m=mesh(new THREE.ExtrudeGeometry(rp(P,r),{depth:1.55,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:8}),[dm,mat('#8a5836',{roughness:1})],[0,0,-1.6],scene);return m};
ex([[-5,0],[-1.45,0],[-1.45,-1.55],[-2.1,-1.6],[-2.12,-2.5],[-.32,-2.5],[-.32,-3.0],[-1.7,-3.05],[-1.7,-4.15],[1.7,-4.15],[1.7,-3.05],[.32,-3.0],[.32,-2.5],[2.12,-2.5],[2.1,-1.6],[1.45,-1.55],[1.45,0],[5,0],[5,-7],[-5,-7]]);ex([[-.65,0],[-.65,-1.55],[.65,-1.55],[.65,0]],.14);
const bw=mesh(new THREE.PlaneGeometry(10,7),mat('#5a3a26',{roughness:1}),[0,-3.5,-1.6],scene);
const gm=mat('#fff',{map:grassTex('#7fbe5a','#6bab4a',3),roughness:1}),gs=felt('#79b957',{fz:20});for(const[a,b]of[[-5,-1.45],[-.65,.65],[1.45,5]])box(b-a,.16,1.7,.07,gs,[(a+b)/2,.03,-.8],scene);const gp=mesh(new THREE.PlaneGeometry(40,24),mat('#fff',{map:grassTex(),roughness:1}),[0,.02,-13.6],scene);gp.rotation.x=-Math.PI/2;
tufts(scene,40,[-4,-1.6,-1.4,-.1]);tufts(scene,40,[1.6,4,-1.4,-.1]);tufts(scene,420,[-7,7,-14,-3.2]);
// fence, trees
const fm=mat('#fff6ea',{roughness:.7});for(let i=0;i<17;i++){const x=-6+i*.75;box(.42,1.7,.08,.04,fm,[x,.85,-6.5],scene);const t=mesh(new THREE.ConeGeometry(.3,.3,4),fm,[x,1.83,-6.5],scene);t.rotation.y=Math.PI/4;t.scale.z=.2}for(const y of[.45,1.25])box(13,.14,.06,.02,fm,[0,y,-6.56],scene);
tree(scene,[-3.2,0,-9],1.3,'#66ad52',3);tree(scene,[3.4,0,-9.5],1.5,'#5aa04b',5);hills(scene,-22);const cl=[cloud(scene,[-3,7.2,-19],1.2),cloud(scene,[3.5,8.4,-20],1.4)];for(let i=0;i<9;i++)flower(scene,[-3+i*.75+(i%2)*.2,0,-3-(i%3)*.8],['#ff7fb0','#fff','#ffb03a'][i%3],.9);
// plugs of loose dirt
const plug=x=>{const g=new THREE.Group();g.position.set(x,-1.6,-.8);scene.add(g);const m=felt('#94613b',{fz:16});const b=box(.84,1,1.5,.02,m,[0,.5,0],g);const t=sph(.42,m,[0,1,0],g);return{set(L){const h=L+1.6;g.visible=h>.05;b.scale.y=Math.max(.02,h);b.position.y=h/2;t.position.y=h;t.scale.set(1,.28+.5*Math.max(0,L),1.75)}}};const PA=plug(-1.05),PB=plug(1.05);
const dog=quad({style:'dog',collar:'#e23b4e',leg:.78,base:'#dba765'});scene.add(dog.root);const ml=mole();scene.add(ml.root);const lamp=new THREE.PointLight('#fff0b8',5,3.2,1.6);scene.add(lamp);const den=new THREE.PointLight('#ffb869',5,3.4,1.5);den.position.set(0,-3.25,-.3);scene.add(den);
const lan=cyl(.07,.09,.16,mat('#ffd98a',{emissive:'#ffb347',emissiveIntensity:1.4}),[0,-3.2,-.9],scene);
const bn=bone(scene,'#fff3d8',.85);const bow=new THREE.Group();bn.add(bow);const rm=mat('#ff4f72',{roughness:.4});for(const k of[-1,1]){const q=mesh(new THREE.TorusGeometry(.09,.035,10,24),rm,[k*.1,.11,.08],bow);q.scale.y=.75}sph(.05,rm,[0,.1,.1],bow);cyl(.092,.092,.09,rm,[0,0,0],bow).rotation.z=Math.PI/2;
// toys
const T=[];const ball=(c1,c2,r)=>mesh(new THREE.SphereGeometry(r,40,28),mat('#fff',{roughness:.4,map:tex(256,128,(c,w,h)=>{c.fillStyle=c1;c.fillRect(0,0,w,h);c.fillStyle=c2;c.fillRect(0,h*.4,w,h*.2);for(let i=0;i<4;i++)c.fillRect(i*w/4,0,w/14,h)})}),null,scene);
T.push({o:ball('#ff5050','#fff',.24),h:[-1.25,-3.88],l:[-1.95,.24,-.55]});
const shoe=new THREE.Group();scene.add(shoe);blob([{c:[-.12,.1,0],r:[.17,.17,.12]},{a:[0,.06,0],b:[.22,.03,0],ra:.12,rb:.1},{c:[-.13,.28,0],r:[.1,.12,.07],sub:true,k:.04}],{k:.08,res:.025,m:felt('#3f7dff'),parent:shoe});box(.6,.07,.25,.03,mat('#fff'),[.03,-.06,0],shoe);for(let i=0;i<3;i++)box(.03,.02,.16,.008,mat('#fff'),[.02+i*.06,.17-i*.03,0],shoe).rotation.z=-.4;T.push({o:shoe,h:[-.7,-3.98],l:[1.85,.17,-.5]});
const rd=duck({baby:true,body:'#ffe14d'});scene.add(rd.root);T.push({o:rd.root,h:[1.2,-4.12],l:[-1.75,.08,-2.3],dk:1});
const fr=mesh(new THREE.CylinderGeometry(.32,.36,.07,40),mat('#28c7b7',{roughness:.35}),null,scene);T.push({o:fr,h:[.65,-4.0],l:[1.75,.13,-2.2],fl:1});
const b2=ball('#ffd23f','#4a7dff',.2);T.push({o:b2,h:[.1,-3.92],l:[0,.3,-.4],last:1});
const car=new THREE.Group();scene.add(car);blob([{a:[0,.16,0],b:[0,-.24,0],ra:.095,rb:.025}],{res:.02,m:mat('#ff8a2b',{roughness:.6}),parent:car});for(let i=0;i<5;i++){const l=cap_(car,i)}function cap_(p,i){const l=blob([{a:[0,0,0],b:[0,.24,0],ra:.03,rb:.02}],{res:.02,m:mat('#58b04a'),parent:p,pos:[0,.2,0]});l.rotation.set(Math.cos(i*1.26)*.5,0,Math.sin(i*1.26)*.5);return l}
// dirt clods: digging at A (dog faces left) throws to the right and vice versa
const D=[[6.5,8.6,-1],[10.7,12.4,1],[13.4,14.3,-1],[14.6,15.5,1],[15.8,16.6,-1]];const ev=[];for(const[a,b,k]of D)for(let t=a+.1;t<b;t+=.13)ev.push({t,p:[k*.75,.1,-.6],n:4,v:.35,up:3.0,dx:-k*2.7,g:8,life:.75,floor:.05});for(let t=1.25;t<2.2;t+=.13)ev.push({t,p:[.0,.1,-.6],n:4,v:.3,up:2.2,dx:-1.5,g:8,life:.6});ev.push({t:18.0,p:[1.05,.1,-.6],n:22,v:1.3,up:2.6,g:7,life:.9},{t:29.9,p:[1.05,.1,-.6],n:5,v:.5,up:1.6,g:7,life:.5});const dirt=puffs(scene,ev,'#8f5d38',{r:.075});
const LA=[[0,-1.6],[1.25,-1.6],[2.3,.05],[6.5,.05],[8.6,-1.62],[10.7,-1.62],[12.4,.05],[13.4,.05],[14.3,-1.62],[14.6,-1.62],[15.5,.05],[15.8,.05],[16.6,-1.62]],LB=[[6.5,.02],[8.6,.1],[10.7,.1],[12.4,-1.62],[13.4,-1.62],[14.3,.05],[14.6,.05],[15.5,-1.62],[15.8,-1.62],[16.6,.05],[18.0,.05],[18.02,-1.62]];
const L_=k=>k.map(([t,v])=>[t,v,'lin']);const XB=[[2.9,3.1],[4.0,-.62],[4.5,-.62],[5.8,1.2],[11.3,1.2],[12.1,-1.25],[13.6,-1.25],[14.15,1.2],[14.8,1.2],[15.3,-1.25],[16,-1.25],[16.45,1.05]];
const toyPath=(T0,o,t,e)=>{const u=t-T0;const h=[o.h[0],o.h[1],-.75];if(u<0)return[h,0];const P=[[0,h],[.12,[0,-3.4,-.75]],[.26,[0,-2.1,-.75]],[.42,[1.05,-2.0,-.7]],[.6,[1.05,.2,-.7]]];if(u<.6)return[kf(u,P.map(([a,b])=>[a,b,'lin'])),u];const j=clamp((u-.6)/.62);const l=e||o.l;return[[lerp(1.05,l[0],j),lerp(.2,l[1],j)+Math.sin(j*Math.PI)*1.5,lerp(-.7,l[2],j)],u]};
K.expose(t=>{const day2=t>27.7;PA.set(day2?-1.62:kf(t,L_(LA)));PB.set(day2?-1.62:kf(t,L_(LB)));cl.forEach((c,i)=>c.position.x=(i?3.5:-3)+t*.06+(t>6.1?1.2:0)+(day2?1.5:0));
  // dog
  let d={pos:[.36,0,-.7],yaw:-Math.PI/2+.3,sc:.74,open:blink(t),tw:t*3,tu:.7,look:[0,0],pu:.65};const dig=D.find(q=>t>=q[0]-.05&&t<q[1]);const face=k=>k<0?-Math.PI/2+.3:Math.PI/2-.3;
  const side=kf(t,[[0,-1],[9.95,-1],[10.45,1],[12.9,1],[13.3,-1],[14.3,-1],[14.55,1],[15.5,1],[15.75,-1],[19.5,-1],[20.2,1]]);d.yaw=side*(Math.PI/2-.3)*1+0;if(Math.abs(side)<1)d.yaw=side*(Math.PI/2-.3);d.pos=[-side*.36,0,-.7];
  const dm_=(T,k)=>{const s=T*2*Math.PI*4.2;d.feet={0:[-.15,.02+Math.max(0,Math.sin(s))*.32,.62+Math.cos(s)*.24],1:[.15,.02+Math.max(0,-Math.sin(s))*.32,.62-Math.cos(s)*.24]};d.crouch=.55;d.pitch=.32;d.hp=.42+Math.sin(s*2)*.05;d.head=[0,-.1,.02];d.tw=t*16;d.ear=.4*Math.abs(Math.sin(s));d.by=Math.sin(s)*.02};
  if(dig)dm_(t);
  else if(t<2.6){if(t>1.2)dm_(t);else{d.hp=.5;d.head=[0,-.05,.1];d.mouth=t<.35?.4:0;d.tw=t*12}}
  else if(t<6.1){d.pos=[.36+seg(t,2.6,4,'in')*3.4,0,-.7];d.yaw=lerp(-1.27,1.27,seg(t,2.5,2.9));d.walk=t<4?t*2:null}
  else if(t<6.5){d.hp=.2;d.tw=t*12}
  else if(t<10){d.hp=kf(t,[[8.6,.75],[9.3,.75],[9.6,.1]]);d.crouch=.3;d.head=[0,-.12,.1];d.ear=.5;d.open=1;d.pu=.35;d.hy=t>9.3?.55*seg(t,9.3,9.6):0;d.tw=t;d.tu=.2}
  else if(t<10.7){d.hp=.3;d.ear=.7}
  else if(t<13.4){d.hp=.7*(1-seg(t,12.8,13));d.crouch=.3;d.head=[0,-.12,.1];d.pu=.35;d.tw=t}
  else if(t<17){}
  else if(t<19.5){const s=seg(t,17,17.4);d.sit=s;d.mouth=.7;d.tongue=.9;d.hp=.18+Math.sin(t*14)*.03;d.hy=lerp(0,.55,s);d.open=.75;d.tw=t;d.tu=.2;d.by=Math.sin(t*14)*.012;if(t>19){d.ear=.9;d.open=1;d.mouth=0;d.tongue=0;d.pu=.35}}
  else if(t<21.6){d.sit=1;d.pu=.3;d.open=blink(t,.3);d.ear=.6;d.head=[0,0,-.12*seg(t,20.2,20.4,'out')];d.hr=.18*seg(t,20.8,21.1)}
  else if(t<27.7){d.sit=t<25.3?1:0;d.pu=.8;d.ear=.5;d.tw=t*(t>22.6?17:3);d.tc=.6;const hy=kf(t,[[22,0],[22.6,-.3],[23.2,.3],[23.8,-.4],[24.4,.2],[25,0]]);d.hy=hy;d.hp=kf(t,[[21.6,.3],[22.2,-.2],[24.7,-.2],[25.6,.35]]);d.mouth=.7;d.tongue=.5;if(t>25.5){const b=Math.abs(Math.sin((t-25.5)*7));d.lift=0;d.pos=[-.36,b*.16,-.7]}}
  else{d.yaw=t<30.2?-1.27:lerp(-1.27,1.27,seg(t,30.2,30.7));const s=t<30.2?-1:lerp(-1,1,seg(t,30.2,30.7));d.pos=[-s*.36,0,-.7];d.tw=t*14;d.mouth=t<28.3?.35:.6;d.tongue=t>29?.6:0;d.hp=t<29.4?.45:t<30.2?.2:-.1;d.head=[0,0,.05];if(t>30.7&&t<31.9)d.hp=-.35;if(t>32.0)d.hp=.1;if(t>31.75&&t<32.3)d.pos[1]=Math.sin(clamp((t-31.75)/.45)*Math.PI)*.3;if(t>32.4){d.sit=seg(t,32.4,32.8);d.hy=-.6*d.sit}}
  dog.pose(d);
  // mole
  const FY=-2.27;let mx=kf(t,XB),m={sc:.56,open:blink(t,1.1),dig:t*2.2};let vis=t>2.9;const v=kf(t+.03,XB)-kf(t-.03,XB);m.yaw=Math.abs(v)<.004?.0:v>0?.95:-.95;if(t>3.9&&t<4.5)m.yaw=-.6;m.pos=[mx+(t>4.3&&t<17?(kf(t,XB)>0?.0:0):0),FY+Math.abs(Math.sin(t*13))*.05*(Math.abs(v)>.004?1:0),-.62];m.roll=Math.abs(v)>.004?Math.sin(t*13)*.1:0;m.digA=Math.abs(v)>.004&&t<4?.7:0;m.arm=t>4.4&&t<17?1.1:0;
  if((t>6.5&&t<10.6)||(t>12.3&&t<13.4)){m.look=[0,.9];m.pitch=-.12}if(t>9.4&&t<10.3)m.pos[1]+=Math.abs(Math.sin(t*12))*.06;
  if(t>16.6&&t<21.8){const u=kf(t,[[16.6,FY],[17.2,FY],[17.9,-1.4],[18.0,-1.2],[18.25,.32,'back'],[21.4,.32],[21.75,-1.9,'in']]);m.pos=[1.05,u,-.7];m.yaw=t<17.3?0:t<20.9?lerp(0,-.55,seg(t,18.5,18.8)):-.55;m.arm=0;m.digA=t<18?.8:0;m.wave=t>20.6&&t<21.4?1:0;m.dig=t*2.5;m.look=[t>18.5?-.4:0,.2]}
  else if(t>=21.8&&!day2){const u=(t-21.9)%0.62;m.pos=[.62,FY,-.7];m.yaw=.5;m.arm=.4+.9*Math.max(0,Math.sin(u/.62*6.28));m.roll=Math.sin(t*10)*.06;m.look=[.2,.6]}
  if(day2){m.pos=[t<30.7?-.78+.0:lerp(-.78,.62,seg(t,30.4,30.9)),FY+(t>28.95&&t<30.2?Math.abs(Math.sin(t*9))*.05:0),-.62];m.yaw=t<30.4?-.3:.45;m.look=t<28.9?[-.2,.9]:[0,.2];m.arm=t<29?1.5:t<30.4?1.2:t<31.4?.6+Math.sin(t*12)*.6:0;m.wave=0;if(t>32.6){m.yaw=0;m.pos[0]=.62;m.wave=1;m.dig=t*2.2}}
  ml.root.visible=vis;ml.pose(m);lamp.position.set(m.pos[0]+Math.sin(m.yaw)*.4,m.pos[1]+.55,.05);lamp.intensity=vis?2.8:0;
  // bone
  bow.visible=t>21.5;bn.visible=t<27.7;let bp,br=.1;
  if(t<4.4){const f=seg(t,.38,.95,'in');dog.root.updateMatrixWorld(true);const mo=dog.H.localToWorld(V(0,.0,.68));bp=[lerp(mo.x,-1.05,seg(t,.38,.6)),lerp(mo.y,-2.38,f)+(t>.95&&t<1.25?Math.sin((t-.95)/.3*Math.PI)*.12:0),-.62];br=t<.38?.25:.25+f*3.0;if(t>.95)br=3.25;if(t<.38)bn.rotation.set(0,.3,0);bn.rotation.set(0,.0,br)}
  else if(t<16.6){const k=seg(t,4.4,4.55);bp=[m.pos[0]+.02,lerp(-2.38,m.pos[1]+.12,k),-.18];bn.rotation.set(0,0,.05+Math.sin(t*13)*.05)}
  else if(t<21.6){bp=[1.75,-2.38,-.5];bn.rotation.set(0,0,.1)}
  else{const u=t-24.4;if(u<0){bp=[1.75,-2.38,-.5];bn.rotation.set(0,0,.1)}else{const P=[[0,[1.75,-2.38,-.5]],[.25,[1.05,-2.0,-.6]],[.55,[1.05,.2,-.6]],[.95,[1.0,1.55,-.5],'out'],[1.45,[.98,.32,-.35],'in']];bp=kf(u,P.map(([a,b,e])=>[a,b,e||'lin']));if(u>1.45)bp=[.98,.32+Math.abs(Math.sin((t-25.85)*6))*.1*Math.exp(-(t-25.85)*2),-.35];bn.rotation.set(0,0,u<1.45?u*8.66:.0+12.566)}}
  bn.position.set(...bp);
  // toys fly up
  const TT=[21.95,22.57,23.19,23.81];T.forEach((q,i)=>{const t0=q.last?30.75:TT[i];let[p,u]=toyPath(t0,q,t,q.last?[.52,.98,-.55]:null);const mv=u>0&&u<1.22;let y=p[1];if(u>1.22&&!q.last&&!q.dk)y+=Math.abs(Math.sin((u-1.22)*8))*.18*Math.exp(-(u-1.22)*3.5);if(q.last&&u>1.22){const s=dog.H.localToWorld(V(0,.0,.74));p=[s.x,s.y,s.z];y=s.y}
    if(q.dk)rd.pose({pos:[p[0],y,p[2]],yaw:.3+(mv?u*9:0),sc:.8,sq:u>1.22?.2*Math.exp(-(u-1.22)*5)*Math.cos((u-1.22)*20):0});else{q.o.position.set(p[0],y,p[2]);q.o.rotation.set(q.fl&&mv?.4:0,mv?u*8:.4,mv&&!q.fl?-u*7:0)}});
  // carrot deal
  car.visible=day2&&t<30.6;car.scale.setScalar(1.35);if(day2){dog.root.updateMatrixWorld(true);const mo=dog.H.localToWorld(V(0,-.05,.7));const f=seg(t,28.35,28.95,'in');if(t<28.95){car.position.set(lerp(mo.x,-.95,seg(t,28.35,28.6)),lerp(mo.y,-1.95,f),-.45);car.rotation.set(0,0,1.4+f*5)}else{car.position.set(-.82,-1.93+Math.sin(t*20)*.012,-.2);car.rotation.set(0,0,2.6);car.scale.setScalar(kf(t,[[29.2,1.35],[30.4,.6]]))}}
  dirt(t);
  const W=[.0,.1,12.2],WL=[0,-.62,-.6];const s=t<2.7?[0,2.7,[0,.9,10.4],[-.1,-.35,-.6],[0,.5,11.6],[0,-.62,-.6]]:t<6.1?[2.7,4.6,[0,.5,11.6],[0,-.62,-.6],[.1,-1.1,8.8],[.1,-1.55,-.6]]:t<16.9?[13.4,16.6,W,WL,[0,.1,11.4],WL]:t<18.3?[16.9,18.3,[-.1,.9,7.4],[.1,.55,-.6],[.1,.9,7.2],[.2,.5,-.6]]:t<21.8?[18.3,21.6,[.1,1.0,7.2],[.25,.55,-.6],[.35,.9,6.5],[.35,.6,-.6]]:t<25.3?[21.8,22.2,[0,-.1,12.2],WL,W,WL]:t<27.7?[25.3,27.7,[.2,.9,7.6],[.15,.55,-.6],[.3,.8,7.0],[.2,.55,-.6]]:[27.7,34,[0,.4,12.4],[0,-.6,-.6],[0,.3,11.2],[0,-.55,-.6]];
  shots(cam,t,[[...s,39]]);
});
