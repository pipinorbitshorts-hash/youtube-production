import {THREE,V,scene7,sfx,music,seg,mat,mesh,sph,box,cyl,cap,face,kf,clamp,lerp,ease,shake,tex,person,blink} from './kit7.js';
import TL from '../tl/cat.json';
const K=scene7(TL,{env:.33,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#f2c9a0');const key=sun([-4,9,9],2.1,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#fff1dc','#a0705a',.6));
const HX=20; // the sofa corner lives at x = 20
for(const x of[0,HX]){mesh(new THREE.PlaneGeometry(16,16),mat('#6fb7a8',{roughness:.95}),[x,2,-3],scene);const f=mesh(new THREE.PlaneGeometry(16,12),mat('#c98a56',{roughness:.7}),[x,-3.3,1],scene);f.rotation.x=-Math.PI/2;box(16,.35,.12,.03,mat('#fff6e8'),[x,-3.1,-2.92],scene);for(let i=-7;i<=7;i++)if(i%2)box(.45,14,.02,.01,mat('#64ab9c',{roughness:.95}),[x+i*.55,3,-2.98],scene).castShadow=false}
function beast({c='#ff9d3c',belly='#ffe3bd',kind='cat',s=1}){const g=new THREE.Group(),m=mat(c,{roughness:.6}),l=mat(belly,{roughness:.7}),d=mat('#3a2418',{roughness:.7});const ms=[m,l,d];g.userData.ms=ms;const long=kind==='pony';
 const by=long?.95:.5;const b=sph(.42,m,[0,by,-.15],g);b.scale.set(1,long?.85:1.1,long?1.45:1.1);if(!long)sph(.3,l,[0,by-.04,.08],g).scale.set(.95,1.15,.9);
 if(long)for(const x of[-.22,.22])for(const z of[-.55,.25]){cap(.085,.55,m,[x,.38,z],g);cyl(.1,.11,.14,d,[x,.07,z],g)}else for(const x of[-.17,.17]){cap(.09,.28,m,[x,.24,.24],g);sph(.12,l,[x,.1,.32],g).scale.y=.7}
 const h=new THREE.Group();h.position.set(0,long?1.75:1.2,long?.42:.12);g.add(h);
 if(long){const n=cap(.2,.6,m,[0,1.35,.25],g);n.rotation.x=.45;sph(.33,m,null,h);const z=sph(.24,l,[0,-.14,.26],h);z.scale.set(1,.8,1.1);for(const k of[-1,1])mesh(new THREE.ConeGeometry(.1,.26,12),m,[k*.17,.34,-.02],h);for(let i=0;i<7;i++)sph(.13,d,[0,.36-i*.17,-.12-i*.075],h);const q=cap(.09,.5,d,[0,.95,-.85],g);q.rotation.x=-.4}
 else{const hd=sph(.4,m,null,h);hd.scale.set(1.08,.95,.95);const z=sph(.17,l,[0,-.12,.3],h);z.scale.set(1.35,.8,.8);sph(.05,d,[0,-.04,.44],h);
  if(kind==='cat')for(const k of[-1,1]){const e=mesh(new THREE.ConeGeometry(.15,.3,4),m,[k*.24,.38,0],h);e.rotation.z=-k*.25}
  if(kind==='dog')for(const k of[-1,1]){const e=cap(.11,.26,d,[k*.42,.02,0],h);e.rotation.z=k*.2}
  if(kind==='lion'){for(let r=0;r<2;r++)for(let i=0;i<14;i++){const a=i/14*Math.PI*2+r*.2;sph(.2,mat('#a8501c',{roughness:.8}),[Math.cos(a)*(.44+r*.12),Math.sin(a)*(.42+r*.12),-.12-r*.12],h)}for(const k of[-1,1])sph(.11,m,[k*.3,.38,.06],h);h.children.slice(4).forEach(q=>ms.push(q.material))}
  const tail=cap(.06,.55,m,[.38,.45,-.42],g);tail.rotation.z=-.7;if(kind==='lion')sph(.13,d,[.6,.68,-.42],g);g.userData.tail=tail}
 const f=face(h,{z:long?.27:.34,y:long?.1:.1,s:.78,gap:.16});g.scale.setScalar(s);
 return{g,h,ms,set(t,sd=0,o={}){f.set({open:blink(t,sd)*(o.open||1),look:o.look||[Math.sin(t+sd)*.5,0],mw:o.mw||.9,mh:o.mh??(long?.02:.25)});h.rotation.set(o.nod||0,o.turn||0,Math.sin(t*2+sd)*.05);if(g.userData.tail)g.userData.tail.rotation.z=-.7+Math.sin(t*3+sd)*.25}}}
// sofa set
{const m=mat('#e8564f',{roughness:.75});box(3.6,.7,1.3,.2,m,[HX,-2.65,-1.6],scene);box(3.7,1.5,.5,.22,m,[HX,-1.85,-2.2],scene);for(const k of[-1,1])box(.5,1.15,1.35,.2,m,[HX+k*1.85,-2.45,-1.6],scene);for(const k of[-1,1])box(1.6,.28,1.15,.12,mat('#f26a60',{roughness:.75}),[HX+k*.82,-2.22,-1.5],scene);
 const fr=box(1.7,1.3,.08,.04,mat('#8b5a30'),[HX,.75,-2.9],scene);const pic=mesh(new THREE.PlaneGeometry(1.5,1.1),mat('#fff',{map:tex(300,220,(c,w,h)=>{c.fillStyle='#ffe08a';c.fillRect(0,0,w,h);c.fillStyle='#6fc06a';c.beginPath();c.arc(90,250,130,0,7);c.arc(230,260,120,0,7);c.fill();c.fillStyle='#ff7a4d';c.beginPath();c.arc(220,60,30,0,7);c.fill()})}),[HX,.75,-2.85],scene);pic.castShadow=false}
const dad=person({color:'#4a78d8',skin:'#e9b58d',hair:'#5a3a22',style:0}),nia=person({color:'#ffc233',skin:'#d99a72',hair:'#4a2a18',style:1}),man=person({color:'#8a5a34',skin:'#b87850',hair:'#2f6b3a',style:3});
const mu=cap(.055,.22,mat('#5a3a22'),[0,-.1,.55],dad.head);mu.rotation.z=Math.PI/2;for(const p of[dad,nia,man])scene.add(p.g);
const lion=beast({c:'#f0b040',belly:'#ffe2a8',kind:'lion',s:.62}),cat0=beast({s:.5}),cat1=beast({c:'#8d93a8',belly:'#eef0f8',s:.5}),cat1b=beast({s:.5}),dog=beast({c:'#c98a4a',belly:'#fff0d6',kind:'dog',s:.52}),pony=beast({c:'#a8683a',belly:'#f0d0a8',kind:'pony',s:.42});
for(const b of[lion,cat0,cat1,cat1b,dog,pony])scene.add(b.g);
// permit and trailer
const permit=new THREE.Group();scene.add(permit);const pmat=mat('#fff',{map:tex(300,380,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.fillStyle='#22304a';c.font='62px Lilita';c.textAlign='center';c.fillText('PERMIT',w/2,80);c.fillStyle='#b8c0d0';for(let i=0;i<4;i++)c.fillRect(40,120+i*36,220,14);c.strokeStyle='#e0403c';c.lineWidth=12;c.beginPath();c.arc(210,300,46,0,7);c.stroke()})});box(.62,.8,.04,.02,pmat,[0,.45,0],permit);permit.userData.ms=[pmat];
const trailer=new THREE.Group();scene.add(trailer);{const a=mat('#e84d5b',{roughness:.4}),b=mat('#fff'),d=mat('#22242e');box(.78,.5,.45,.08,a,[0,.42,0],trailer);box(.8,.1,.47,.03,b,[0,.42,0],trailer);for(const k of[-.2,.2]){const w=cyl(.12,.12,.5,d,[k,.12,0],trailer);w.rotation.x=Math.PI/2}trailer.userData.ms=[a,b,d]}
// the staircase: one landing and six steps down
const N=7,SX=i=>-2.1+i*.7,SY=i=>1.25-i*.5,names=['ONE CAT','2 CATS','DOG','PONY','PERMIT','TRAILER','LION'],cols=['#5fdc7a','#a4dc4a','#ffd23f','#ffb02e','#ff8a3d','#ff6a4a','#e83f4f'],PC=[100,80,64,51,41,33,26];
const lab=(s,bg)=>tex(330,190,(c,w,h)=>{c.fillStyle='#22242e';c.textAlign='center';c.textBaseline='middle';c.font=(s.length>5?74:96)+'px Lilita';c.fillText(s,w/2,h/2+6)});
const steps=names.map((n,i)=>{const g=new THREE.Group();g.position.set(SX(i),SY(i),0);scene.add(g);const m=mat(cols[i],{roughness:.5});box(.68,.44,1.1,.06,m,[0,-.22,0],g);const A=lab(n),B=lab(PC[i]+'%');const pm=new THREE.MeshBasicMaterial({map:A,transparent:true});const p=mesh(new THREE.PlaneGeometry(.64,.37),pm,[0,-.22,.56],g);p.castShadow=false;return{g,m,pm,A,B}});
const props=[[cat0.g],[cat1.g,cat1b.g],[dog.g],[pony.g],[permit],[trailer],[lion.g]];
const re=E.a+.3,fz=T.f-.1,st=[1,2,3,4].map(i=>T['s'+i]+.05).concat([T.s5+.12,T.s5+.95]); // Dad lands on step 1..6
const pc=i=>T.g+1.35+(i-1)*.52,back=T.i-.35,home=E.j+.35;
const inSofa=t=>t<re||t>=home;
music('win',0,re,.6);music('chill',re,T.s1,.8);music('run',T.s1,fz,.85);music('think',fz,T.i,.75);music('calm',T.i,home,.8);music('funk',home,TL.dur,.8);
sfx(.05,'thud',.4);sfx(re-.05,'rewind',.45);st.forEach((x,i)=>{sfx(x-.28,'jump',.3,(i-2.5)*.15);sfx(x,'step',.5,(i-2.5)*.15);sfx(x+.08,'pop',.4,(i-2.5)*.15,i)});sfx(st[5]+.15,'thud',.6,.4);sfx(fz,'tape',.55);for(let i=1;i<7;i++)sfx(pc(i),'droop',.22,(i-3)*.15);sfx(pc(6)+.1,'reveal',.35);sfx(back,'whoosh',.4);sfx(back+.4,'step',.4);sfx(home,'whoosh',.35);sfx(T.k-.85,'bell',.45,.3,988);sfx(T.k-.55,'bell',.45,.3,784);sfx(T.k-.2,'step',.4,.4);sfx(E.k+.3,'droop',.4);
window.hud=(c,t,text)=>{if(t>fz&&t<T.g)text('SLIPPERY SLOPE',540,1590,104,'#ff5a4a',ease.back(clamp((t-fz-.25)/.25)));
 if(t>pc(1)-.1&&t<back){let k=0;for(let i=1;i<7;i++)if(t>=pc(i))k=i;const u=k?clamp((t-pc(k))/.2):1;text(PC[k]+'%',760,1590,170,k===6?'#ff5a4a':'#ffd23f',lerp(1.3,1,ease.out(u)))}};
const fade=(ms,o)=>ms.forEach(m=>{if(!m.transparent){m.transparent=true;m.needsUpdate=true}m.opacity=o});const F=[1,.75,.6,.46,.35,.26,.18];
K.expose(t=>{
 const S=inSofa(t),late=t>=home;key.position.set((S?HX:0)-4,9,9);key.target.position.set(S?HX:0,-.5,0);
 const vis=i=>i===0?ease.back(seg(t,re+.3,re+.6)):ease.back(seg(t,st[i-1]+.02,st[i-1]+.28));
 steps.forEach((s,i)=>{const u=i?ease.back(seg(t,T.b+.3+i*.08,T.b+.6+i*.08)):ease.back(seg(t,re,re+.3));const gone=i&&t>back?ease.in(seg(t,back+(6-i)*.05,back+.3+(6-i)*.05)):0;s.g.visible=!S&&u>.01&&gone<1;s.g.position.y=SY(i)-gone*6;s.g.scale.setScalar(Math.max(.01,u));const p=i&&t>=pc(i);const mp=p?s.B:s.A;if(s.pm.map!==mp){s.pm.map=mp;s.pm.needsUpdate=true}const o=p?lerp(1,F[i],seg(t,pc(i),pc(i)+.3)):1;fade([s.m],o);
  props[i].forEach((g,j)=>{const v=vis(i)*(gone?1:1);g.visible=!S&&v>.01&&gone<1;if(S)return;const k=[.42,.36,.42,.38,.8,.82,.46][i];g.scale.setScalar(Math.max(.01,v)*k);g.position.set(SX(i)+(i===1?(j?.17:-.17):0),SY(i)-gone*6,(i===6?.1:-.1)+(i===1&&j?.12:0));g.rotation.set(0,i===3?-.75:0,0);fade(g.userData.ms,o)})});
 [cat0,cat1,cat1b,dog,pony].forEach((b,i)=>b.set(t,i*1.3,{turn:0}));lion.set(t,.4,{mh:1.0+.8*Math.max(0,Math.sin(t*2.2)),mw:1.3});
 if(t<re){lion.g.visible=true;fade(lion.ms,1);lion.g.scale.setScalar(1.15);lion.g.position.set(HX,-2.05,-1.35);lion.g.rotation.y=0}
 if(late){cat0.g.visible=true;fade(cat0.ms,1);cat0.g.scale.setScalar(.8);cat0.g.position.set(HX,-2.05,-1.35);const pk=ease.out(seg(t,T.k-.6,T.k-.05));pony.g.visible=pk>0;fade(pony.ms,1);pony.g.scale.setScalar(.95);pony.g.position.set(HX+lerp(5,1.35,pk),-3.3+Math.abs(Math.sin(pk*12))*.1,-.1);pony.g.rotation.y=-.55;if(t>T.k-.4)cat0.set(t,.2,{look:[1,-.1],turn:.5,open:1.25})}
 const dt=talk(t,'a','s1','s2','s3','s4','s5','j'),nt=talk(t,'b','i'),mt=talk(t,'k');
 // people
 if(S){dad.g.position.set(HX-1.35,-3.3,1.0);dad.g.scale.setScalar(.92);nia.g.position.set(HX+(late?-.1:1.35),-3.3,late?1.35:1.0);nia.g.scale.setScalar(late?.72:.8)}
 else{let k=0;for(let i=0;i<6;i++)if(t>=st[i]-.3)k=i+1;let x=SX(0),y=SY(0),hop=0;if(k){const u=clamp((t-st[k-1]+.3)/.3);x=lerp(SX(k-1),SX(k),u);y=lerp(SY(k-1),SY(k),u);hop=4*.35*u*(1-u)}if(t>back){const u=ease.io(seg(t,back,back+.45));x=lerp(SX(6),SX(0),u);y=lerp(SY(6),SY(0),u);hop=4*1.2*u*(1-u)}
  dad.g.position.set(x+.05,y+hop,.42);dad.g.scale.setScalar(.36);nia.g.position.set(-1.45,-3.35,1.3);nia.g.scale.setScalar(.88);nia.g.visible=true}
 man.g.visible=late&&t>T.k-.6;man.g.position.set(HX+lerp(6,2.1,ease.out(seg(t,T.k-.6,T.k-.05))),-3.3,-.9);man.g.scale.setScalar(.95);
 const fr=t>fz&&t<T.i;
 dad.set({t:fr?fz:t,talk:dt,seed:.4,look:S?(late&&t>T.k-.5?[.9,.1]:[.2,0]):[t>T.i?-.3:.2,-.35],mood:late&&t>T.k-.3?2:t<re?-1:t>T.i?1:-1,open:late&&t>T.k-.3?1.3:1,turn:S?(late&&t>T.k-.5?.6:.25):0,arms:t<re?[.3,1.5+.15*Math.sin(t*6)]:!S&&t<fz?[1.2+.6*Math.sin(t*9),1.2+.6*Math.cos(t*9)]:late&&t>T.k-.3?[1.5,1.5]:[.3,.3],nod:t>T.j&&t<E.j?.1*Math.sin(t*9):0});
 nia.set({t,talk:nt,seed:1.2,look:S?(t<re?[-.6,.2]:t>T.k-.5?[.9,.2]:[-.2,.1]):t>T.g&&t<T.i?[.7,.5]:[.55,.85],mood:late?1:t<re?-1:t>T.i||t<T.s1?1:0,turn:S?(t<re?-.35:t>T.k-.5?.5:-.2):.35,nod:S?0:-.14,arms:t>T.b&&t<E.b||t>T.i&&t<E.i?[.3,2.3]:late&&t>T.k?[2.5,2.5]:[.25,.25],mw:late?1.5:1.1,mh:late&&t>T.k?1.4:undefined});
 if(late&&t<T.k-.4)cat0.set(t,.2,{look:[-.2,.1]});
 man.set({t,talk:mt,seed:.9,look:[-.7,.1],mood:1,turn:-.5,arms:[.9,.3]});
 const p=S?(late?kf(t,[[home,[HX,-1.35,8.6]],[T.k-.7,[HX,-1.35,8.2]],[T.k-.1,[HX+.25,-1.1,9.6]],[TL.dur,[HX+.25,-1.1,9.3]]]):kf(t,[[0,[HX,-1.0,8.6]],[re,[HX,-1.1,9.4]]])):kf(t,[[re,[-.7,0,10.4]],[T.s1-.3,[-.6,0,10.6]],[T.s1+.4,[0,-.35,12.4]],[fz-.1,[0,-.35,12.2]],[fz+.2,[0,-.35,12.6]],[T.i-.3,[0,-.35,12.3]],[T.i+.2,[-.75,.0,10.6]],[home,[-.75,.0,10.3]]]);
 const[sx,sy]=t>st[5]&&t<st[5]+.35?shake(t,.09,60):[0,0];cam.position.set(p[0]+sx,p[1]+1.0+sy,p[2]);cam.lookAt(p[0],p[1]+.25,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
