import {THREE,setup,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda,plate} from './cast.js';import {kitchen} from './set.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:34,env:.45,exposure:1.03,captions:[
 {t0:0,t1:3.3,s:'Is the fridge light\n*always* on?',size:100},
 {t0:3.6,t1:5.5,s:'Gummy will *check*',size:112},
 {t0:6.5,t1:8.3,s:'It goes *off*',size:124},
 {t0:9.0,t1:11.0,s:'Um… *hello?*',size:124},
 {t0:11.35,t1:14.4,s:'*FRIDGE PARTY!*',size:124},
 {t0:17.0,t1:18.7,s:'So? Is it *on?*',size:116},
 {t0:19.1,t1:21.0,s:'“Nope. *Boring.*”',size:116},
 {t0:23.9,t1:26.0,s:'Boring, *huh?*',size:120},
 {t0:30.8,t1:34,s:"Light's off.\nParty's *on.*",size:120}]});
const {scene,cam,sun}=K;const KS=kitchen(scene,{tileA:['#4b3f8f','#564a9e','#423782'],grout:'#8377c4',counter:'#c9a58a'});KS.win.visible=false;scene.background=new THREE.Color('#000');
const key=sun([-4,11,10],2.8,'#fff1d8',9);const hemi=new THREE.HemisphereLight('#fff1f4','#b9785a',.85);scene.add(hemi);
// fridge
const FW=3.3,FH=4.7,FD=2.1;const F=new THREE.Group();scene.add(F);const mint=mat('#58c9bb',{roughness:.28}),inn=mat('#f4f9ff',{roughness:.5}),chrome=mat('#dfe6f0',{metalness:.8,roughness:.2});
box(.2,FH,FD,.08,mint,[-FW/2,FH/2+.15,0],F);box(.2,FH,FD,.08,mint,[FW/2,FH/2+.15,0],F);box(FW+.2,.2,FD,.08,mint,[0,FH+.15,0],F);box(FW+.2,.25,FD,.08,mint,[0,.25,0],F);
box(.05,FH-.2,FD-.12,.01,inn,[-FW/2+.12,FH/2+.15,0],F);box(.05,FH-.2,FD-.12,.01,inn,[FW/2-.12,FH/2+.15,0],F);box(FW-.2,.05,FD-.12,.01,inn,[0,FH+.03,0],F);const back=box(FW,FH,.12,.02,inn,[0,FH/2+.15,-FD/2+.08],F);
for(const x of[-1.2,1.2])cyl(.1,.08,.16,chrome,[x,.08,.6],F);
const S1=1.25,S2=2.95;const glass=mat('#bfe6f5',{transparent:true,opacity:.75,roughness:.1});for(const y of[S1,S2]){box(FW-.25,.07,FD-.3,.02,glass,[0,y-.035,0],F);box(FW-.25,.1,.06,.02,chrome,[0,y-.035,FD/2-.16],F)}
for(const x of[-.76,.76]){box(1.42,.7,.1,.05,mat('#a9e3dc',{roughness:.2}),[x,.77,FD/2-.22],F);box(.5,.08,.08,.03,chrome,[x,.95,FD/2-.14],F)}
const bulb=mesh(new THREE.SphereGeometry(.16,20,16),mat('#fff',{emissive:'#fff6d8',emissiveIntensity:1}),[0,FH-.03,.1],F);const lamp=new THREE.PointLight('#fff4d8',14,9,1.6);lamp.position.set(0,FH-.35,.7);F.add(lamp);
const door=new THREE.Group();door.position.set(-FW/2-.1,0,FD/2+.02);F.add(door);const DW=FW+.2;box(DW,FH+.05,.28,.13,mint,[DW/2,FH/2+.17,.14],door);box(DW-.3,FH-.35,.08,.03,inn,[DW/2,FH/2+.17,-.03],door);cap(.07,1.1,chrome,[DW-.3,2.6,.42],door);for(const y of[2.05,3.15])box(.1,.1,.2,.03,chrome,[DW-.3,y,.34],door);plate('BRRR','#eafffb',1.0,.3,[DW/2,4.25,.29],door);
{const m=mat('#ffd23f',{roughness:.4});const st=sph(.13,m,[.8,3.3,.29],door);st.scale.z=.35;const h=sph(.12,mat('#ff6b8a'),[1.35,3.0,.29],door);h.scale.z=.35}
const leakM=new THREE.MeshBasicMaterial({color:'#f0f'});const leak=box(DW+.12,FH+.17,.1,.05,leakM,[0,FH/2+.17,FD/2+.0],F);leak.castShadow=false;
// party lights
const pl=['#ff2f8f','#27d3ff','#ffd21f'].map(c=>{const l=new THREE.PointLight(c,0,7,1.3);F.add(l);return l});const glow=new THREE.PointLight('#f0f',0,9,1.4);glow.position.set(0,.35,4.2);scene.add(glow);
const ball=mesh(new THREE.IcosahedronGeometry(.24,2),mat('#e8eef8',{metalness:.9,roughness:.15,flatShading:true}),[0,FH-.42,-.55],F);const str=cyl(.012,.012,.35,chrome,[0,FH-.15,-.55],F);
const dots=[];for(let i=0;i<26;i++){const m=new THREE.MeshBasicMaterial({color:['#ff5fae','#6be4ff','#ffe25a','#8dff9a'][i%4],transparent:true,opacity:.75});const d=mesh(new THREE.CircleGeometry(.09+.03*(i%3),16),m,[0,0,-FD/2+.15],F);d.castShadow=d.receiveShadow=false;dots.push(d)}
// leftovers
const mk=(b,hh)=>{const g=new THREE.Group();const f=b(g);return{g,f,hh}};
const egg=mk(g=>{const e=sph(.45,mat('#fff3dd',{roughness:.45}),null,g);e.scale.y=1.25;return face(g,{y:.08,z:.4,s:.95})},.56);
const milk=mk(g=>{box(.8,.95,.7,.04,mat('#fff',{roughness:.4}),[0,-.2,0],g);box(.82,.22,.72,.04,mat('#4a8cff',{roughness:.4}),[0,-.5,0],g);const r=mesh(new THREE.CylinderGeometry(.03,.56,.38,4),mat('#4a8cff',{roughness:.4}),[0,.45,0],g);r.rotation.y=PI/4;r.scale.z=.9;box(.72,.18,.06,.02,mat('#fff'),[0,.61,0],g);plate('MILK','#fff',.55,.17,[0,-.5,.37],g);return face(g,{y:.0,z:.35,s:.95})},.68);
const cheese=mk(g=>{const s=new THREE.Shape();s.moveTo(-.55,-.4);s.lineTo(.55,-.4);s.lineTo(.55,.42);s.lineTo(-.55,-.02);s.closePath();const h=[[.3,-.25,.08],[-.38,-.25,.07],[.42,.2,.06]];h.forEach(([x,y,r])=>{const p=new THREE.Path();p.absarc(x,y,r,0,7);s.holes.push(p)});const e=new THREE.ExtrudeGeometry(s,{depth:.5,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3,curveSegments:18});mesh(e,mat('#ffc62e',{roughness:.4}),[0,0,-.25],g);return face(g,{y:-.05,z:.31,s:.85})},.44);
const broc=mk(g=>{cyl(.2,.26,.6,mat('#b6dd7a',{roughness:.6}),[0,-.3,0],g);const m=mat('#3f9d4b',{roughness:.9});for(let i=0;i<14;i++){const a=i*2.4,r=.09*Math.sqrt(i)*1.1;sph(.2,m,[Math.cos(a)*r,.2+.2*(1-r*1.6),Math.sin(a)*r],g)}const f=face(g,{y:.14,z:.56,s:.85});return f},.6);
const jar=mk(g=>{cyl(.42,.42,.95,mat('#a8d96a',{transparent:true,opacity:.55,roughness:.05}),[0,-.08,0],g);for(let i=0;i<4;i++){const p=cap(.11,.45,mat('#5c9a34',{roughness:.5}),[Math.cos(i*1.6+.8)*.2,-.12,Math.sin(i*1.6+.8)*.2-.05],g);p.rotation.z=.12*(i%2?1:-1)}cyl(.44,.44,.16,mat('#e8413c',{roughness:.35}),[0,.47,0],g);return face(g,{y:.08,z:.4,s:.95})},.56);
const hat=c=>{const g=new THREE.Group();mesh(new THREE.ConeGeometry(.17,.42,24),mat(c,{roughness:.4}),[0,.2,0],g);sph(.055,mat('#fff'),[0,.43,0],g);scene.add(g);return g};const hG=hat('#ff4f9a'),hC=hat('#35c8ff'),hK=hat('#ffd23f');
const D=donut(),G=gummy(),C=cookie(),S=soda();const left=[egg,milk,cheese,broc,jar],all=[D,G,C,S,...left];all.forEach(s=>scene.add(s.g));
const LP=[[egg,-1.02,S1,.86],[milk,1.0,S1,.86],[cheese,-1.0,S2,.86],[broc,0,S2,.86],[jar,1.0,S2,.86]];
const wake=[8.2,8.75,9.4,9.9,10.3];
const doorA=t=>{const o=-1.95;return kf(t,[[0,-.35],[.45,o],[.8,o],[1.1,0],[1.35,0],[1.7,o],[2.0,o],[2.3,0],[2.6,0],[2.95,o],[4.85,o],[5.35,0,'in'],[16.75,0],[17.05,o,'out'],[20.7,o],[21.05,0,'in'],[26.2,0],[26.45,o,'out'],[29.9,o],[30.35,0,'in']])};
const inside=t=>(t>=5.6&&t<16.5)||(t>=21.3&&t<23.5);
const party=t=>(t>=11.2&&t<16.5)||(t>=21.3&&t<23.5);const muffled=t=>(t>=23.5&&t<26.2)||t>=30.55;
const conf=bursts(scene,[{t:11.25,p:[-.9,2.9,.4],n:50,v:2.2,up:2,size:.05,life:1.8,g:.8},{t:11.3,p:[.9,2.9,.4],n:50,v:2.2,up:2,size:.05,life:1.8,g:.8}],'#fff',{});const poof=bursts(scene,[{t:28.2,p:[1.2,1.7,2.4],n:18,v:1,up:1,size:.06,life:.7}],'#ffd23f');
const BT=.46;// 130 bpm
window.AUDIO={music:[['sneaky',104,0,5.4,.7],['sneaky',76,8.2,11.0,.7],['chase',130,11.2,16.5,1.05],['chase',130,21.3,23.5,1.05],['chase',130,23.5,26.2,.28],['dreamy',88,28.0,29.9,.6],['chase',130,30.55,34,.4]],ev:[[.1,'creak',.45],[1.1,'thud',.6],[1.4,'creak',.35],[2.3,'thud',.6],[2.65,'creak',.35],[3.7,'chirp',.5],[4.0,'boing',.6],[4.6,'pop',.4],[5.35,'thud',.9],[6.05,'click',1],[7.0,'squeak',.25],[8.2,'pop',.45],[8.75,'pop',.45],[9.4,'pop',.45],[9.9,'pop',.45],[10.3,'pop',.45],[10.75,'click',.6],[11.2,'bells',.8],[11.25,'whoosh',.5],[12.6,'giggle',.5],[14.5,'giggle',.4],[16.75,'creak',.6],[17.05,'click',.4],[18.1,'squeaklo',.35],[19.0,'poplow',.4],[19.2,'chirpdown',.45],[21.05,'thud',.8],[22,'giggle',.5],...Array.from({length:6},(_,i)=>[23.6+i*BT,'soft',.6]),[26.2,'creak',.7],[26.45,'whoosh',.4],[27.6,'squeak',.35],[28.2,'bellhi',.7],[28.25,'pop',.5],[28.75,'boing',.5],[29.05,'boing',.5],[29.35,'boing',.5],[29.5,'giggle',.5],[30.35,'thud',.9],...Array.from({length:7},(_,i)=>[30.65+i*BT,'soft',.6]),[33.3,'giggle',.3]]};
K.expose(t=>{conf(t);poof(t);const IN=inside(t),P=party(t),M=muffled(t),da=doorA(t);const dark=IN&&t>6.05&&t<11.2;
 door.rotation.y=da;door.visible=!IN;KS.wall.visible=KS.counter.visible=!IN;leak.visible=M;const beat=Math.abs(Math.sin(t*PI/BT));
 const lit=!M&&!P&&!dark;scene.environmentIntensity=dark?.018:P?.07:M?.25:.4;key.intensity=dark?0:P?.1:IN?.9:M?1.0:2.3;hemi.intensity=dark?.03:P?.12:IN?.45:M?.4:.7;lamp.intensity=lit&&(IN||da<-.05)?3.2:0;bulb.material.emissiveIntensity=lit?1.4:0;
 pl.forEach((l,i)=>{l.intensity=P?4.6:0;const a=t*2.6+i*2.1;l.position.set(Math.cos(a)*1.25,2.6+Math.sin(a*1.3)*1.4,1.0)});ball.visible=str.visible=P;ball.rotation.y=t*2;
 dots.forEach((d,i)=>{d.visible=P;const a=i*2.4+t*.9;const x=((i*.77+t*.55)%3)-1.5;d.position.x=x;d.position.y=.9+((i*1.37)%3.7)+Math.sin(a)*.12});
 const hue=new THREE.Color().setHSL((t*.9)%1,1,.6);leakM.color.copy(hue);glow.color.copy(hue);glow.intensity=M?9*(.4+beat*.6):0;
 F.scale.set(1,1,1);if(M){F.scale.y=1+beat*.025;F.rotation.z=Math.sin(t*PI/BT)*.018}else F.rotation.z=0;
 const eyeE=dark?.95:0;all.forEach(a=>{a.f.wm.emissive.set('#fff');a.f.wm.emissiveIntensity=eyeE});
 const dance=(i,y)=>P?Math.abs(Math.sin((t+i*.0)*PI/BT))*.2:0;
 const frozen=(t>=16.5&&t<21.3)||(t>=26.2&&t<30.4);
 LP.forEach(([c,x,y,sc],i)=>{let yy=y+c.hh*sc,rz=0,o={open:blink(t+i),look:[0,0],mw:1.8,mh:1.1};if(dark){const k=ease.back(clamp((t-wake[i])/.18));o.open=t<wake[i]?0:Math.max(.02,k)*(blink(t+i*.6));c.f.g.visible=t>wake[i];o.look=[x>0?-.8:x<0?.8:0,y>2?-.7:0]}else c.f.g.visible=true;
  if(P){yy+=dance(i);rz=Math.sin(t*PI/BT+i*1.3)*.2;o.open=1}else if(frozen){rz=[.16,-.14,.0,.15,-.12][i];o={open:t<17.6||t>26.3&&t<27.6?1.2:1,look:t<18.8?[0,0]:[0,-.5],mw:1.1,mh:.18}}else if(t<6.06){o={open:.08,look:[0,0],mw:.7,mh:.15}}
  c.g.position.set(x,yy,.15);c.g.rotation.set(0,x*-.12,rz);c.g.scale.setScalar(sc);c.f.set(o)});
 const place=(s,x,y,z,sc,o,ry=0,rz=0)=>{s.g.position.set(x,y+s.hh*sc,z);s.g.scale.setScalar(sc);s.g.rotation.set(0,ry,rz);s.f.set(o)};
 const arc=(t0,d,a,b,h)=>{const k=clamp((t-t0)/d);const p=V(...a).lerp(V(...b),k);p.y+=Math.sin(k*PI)*h;return p};
 // Gummy
 {let p=V(.05,0,2.35),o={open:blink(t+.7),look:[-.1,.5],mw:1,mh:.4},rz=0,sc=1.0;if(t>=3.6)o={open:1.05,look:[0,0],mw:2,mh:1};if(t>=4.0){p=arc(4.0,.6,[.05,0,2.35],[0,S1,.35],1.0);sc=lerp(1,.95,clamp((t-4)/.6))}
  if(t>5.6)p.set(0,S1,.35);if(dark){o={open:t<8.2?blink(t+.4):1.25,look:t<8.2?[Math.sin(t*2.5)*.8,.1]:[t<8.75?-.9:t<9.4?.9:t<9.9?-.7:t<10.3?0:.7,t<9.4?0:.9],mw:1,mh:.4}}
  if(P){if(t>12.4){p.y+=Math.abs(Math.sin(t*PI/BT))*.3;rz=Math.sin(t*PI/BT)*.28;o={open:1,look:[0,0],mw:2.6,mh:1.8}}else o={open:1.25,look:[Math.sin(t*5)*.6,.3],mw:1,mh:1.6}}
  if(frozen){o={open:t<18.9?1.2:blink(t),look:t<18.9?[0,0]:[t<20.2?.7:-.7,.1],mw:t>19&&t<20.4?1+.8*Math.abs(Math.sin(t*14)):1.2,mh:t>19&&t<20.4?.9:.25};if(t>26){o={open:t<27.4?1.2:1,look:t<27.4?[0,0]:[.6,-.3],mw:t<27.6?1:2.3,mh:t<27.6?.2:1.4}}}
  place(G,p.x,p.y,p.z,sc,o,0,rz)}
 // outside crew
 const out=!IN;[C,D,S].forEach(s=>s.g.visible=out);
 {const pull=Math.max(0,1-Math.abs(da+.9)/.9);let p=V(1.35,0,2.6),o={open:blink(t),look:t>2.9&&t<5.6?[-.6,.7]:[-.6,.6],mw:1.1,mh:.5},rz=0;if(t<3.2)rz=-pull*.12;if(t>16.5&&t<21){o={open:1.1,look:[-.6,.8],mw:t<18.6?1+.6*Math.abs(Math.sin(t*13)):1,mh:t<18.6?.9:.3};if(t>19.3)o.open=.6}if(M&&t<26)o={open:t>24.9?.55:1.1,look:[-.8,.6],mw:1,mh:.2};if(t>26.2&&t<28.75)o={open:t<28.2?1.2:1,look:[-.6,.8],mw:t>28.2?2.4:1,mh:t>28.2?1.5:1};if(t>=28.75){p=arc(28.75,.5,[1.35,0,2.6],[.62,S1,.75],1.2);o={open:1,look:[0,0],mw:2.4,mh:1.5}}place(C,p.x,p.y,p.z,t>=28.75?lerp(1.05,.8,clamp((t-28.75)/.5)):1.05,o,-.35,rz);
  // hats
  const on=(h,s,y,sc)=>{s.g.updateMatrixWorld(true);h.position.copy(s.g.localToWorld(V(.12,y,0)));h.rotation.set(0,0,s.g.rotation.z-.15);h.scale.setScalar(sc)};
  hG.visible=(t>12.4&&t<16.5)||t>=16.5;on(hG,G,.6,.9);hK.visible=(P&&t>11.3)||t>=16.5;on(hK,cheese,.2,.85);if(t>17.9&&t<21.2){const k=clamp((t-18.0)/1.0);const b=hK.position.clone();hK.position.set(b.x+k*.45,b.y-k*k*(S2-S1)*1.12+.0,b.z+k*.55);hK.rotation.z=-k*PI*.55;if(k>=1)hK.position.y=S1+.14}
  hC.visible=t>28.05;if(t>28.05){const k=clamp((t-28.05)/.3);on(hC,C,.5,1);const e=hC.position.clone();hC.position.lerpVectors(V(.1,2.3,.7),e,k);hC.position.y+=Math.sin(k*PI)*.5}}
 {let p=V(-1.42,0,2.7),o={open:blink(t+1),look:[.6,.6]},rz=0;if(t>=29.05){p=arc(29.05,.5,[-1.42,0,2.7],[-.55,S1,.8],1.2)}if(M&&t<26||t>16.5&&t<21)o={open:t>24.9&&t<26?.6:1.1,look:[.6,.7]};place(D,p.x,p.y,p.z,t>=29.05?lerp(.95,.75,clamp((t-29.05)/.5)):.95,o,.35,rz)}
 {let p=V(-.55,0,3.15),o={open:blink(t+2),look:[.2,.8],mw:1,mh:.35};if(t>=29.35)p=arc(29.35,.5,[-.55,0,3.15],[.05,S1,.95],1.3);if(t>26.2)o={open:1.1,look:[.1,.9],mw:t>28.2?2:1,mh:1.2};place(S,p.x,p.y,p.z,t>=29.35?lerp(.88,.7,clamp((t-29.35)/.5)):.88,o,.1)}
 if(t>30.4){[C,D,S,G,...left].forEach(s=>s.g.visible=false);[hG,hC,hK].forEach(h=>h.visible=false)}else{G.g.visible=true;left.forEach(s=>s.g.visible=true)}
 if(M||(!IN&&da>-.02)){if(t>5.3){G.g.visible=false;hG.visible=hK.visible=false}left.forEach(s=>s.g.visible=false)}
 let c,l;if(IN){c=t<16.5?kf(t,[[5.6,[0,2.2,4.6]],[8,[0,2.0,4.1]],[10.4,[0,2.9,6.5]],[11.2,[0,2.9,6.6]],[16.5,[0,2.85,6.3]]]):kf(t,[[21.3,[0,2.9,6.6]],[23.5,[0,2.85,6.3]]]);l=t<16.5?kf(t,[[5.6,[0,2.2,0]],[8,[0,2.0,0]],[10.4,[0,2.85,0]],[16.5,[0,2.85,0]]]):[0,2.85,0]}else{c=kf(t,[[0,[.0,3,12.2]],[3.4,[0,3,12.0]],[4.9,[0,2.8,11.2]],[5.6,[0,2.8,11]],[16.5,[0,2.9,11.6]],[18.8,[0,2.8,11.1]],[21.2,[0,2.8,11]],[23.5,[0,2.9,11.8]],[26.2,[0,2.9,11.7]],[27,[0,2.8,11.4]],[30.3,[0,2.8,11.4]],[34,[0,2.9,12]]]);l=[0,kf(t,[[0,2.85],[34,2.85]]),0]}
 const hit=[[5.35,.05],[21.05,.04],[30.35,.05]].reduce((s,[q,a])=>s+(t>q&&t<q+.2?a:0),0)+(P?beat*.015:0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
