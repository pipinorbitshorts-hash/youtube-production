import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,face,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda} from './cast.js';import {kitchen} from './set.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33,env:.42,exposure:1.02,captions:[
 {t0:0,t1:2.5,s:'Nobody wants\n*this note*',size:108},
 {t0:2.8,t1:4.3,s:'Not it!',size:120},{t0:4.4,t1:5.6,s:'*Not it!*',size:135},{t0:5.7,t1:7.0,s:'Not it!',size:145},{t0:7.1,t1:9.4,s:'*NOT IT!*',size:165},
 {t0:10.5,t1:13.4,s:'Soda has\n*no idea*',size:116},
 {t0:14.4,t1:15.6,s:'*Oh no*',size:140},
 {t0:16.3,t1:19.9,s:'Nobody *move*',size:120},
 {t0:20.7,t1:22.6,s:'Sorry, *Duck*',size:124},
 {t0:23.3,t1:24.6,s:'The next morning',size:104},
 {t0:24.9,t1:26.3,s:'*SQUEAK*',size:170},
 {t0:27.2,t1:29.3,s:'Safe *forever!*',size:120},
 {t0:30.4,t1:33,s:'Not *forever*',size:128}]});
const {scene,cam,sun}=K;const KS=kitchen(scene,{tileA:['#2f8f8a','#38a09a','#277f7b'],grout:'#bfe6df',counter:'#f0dcc0'});scene.background=new THREE.Color('#2f8f8a');
const key=sun([-4,12,9],2.7,'#fff1d8',9);const hemi=new THREE.HemisphereLight('#eefaff','#a9764d',.85);scene.add(hemi);
const D=donut(),G=gummy(),C=cookie(),S=soda();
// rubber duck: calm at all times
const duck=(()=>{const g=new THREE.Group(),y=mat('#ffd21f',{roughness:.22});const b=sph(.62,y,[0,-.12,0],g);b.scale.set(1.1,.78,.95);const tl=mesh(new THREE.ConeGeometry(.2,.45,20),y,[-.62,.18,0],g);tl.rotation.z=.8;const h=sph(.4,y,[.28,.55,.12],g);for(const k of[-1,1]){const w=sph(.3,mat('#ffc20a',{roughness:.25}),[-.05,-.05,k*.5],g);w.scale.set(1.2,.75,.35)}const bk=sph(.17,mat('#ff7a1f',{roughness:.3}),[.42,.46,.5],g);bk.scale.set(1.15,.45,1);const f=face(g,{y:.64,z:.44,s:.85,mouth:false});f.g.position.x=.3;f.g.rotation.y=.12;
 const bite=[];const bm=mat('#b98a10',{roughness:.9});for(let i=0;i<4;i++){const q=sph(.115,bm,[-.42+i*.12,.32-Math.abs(i-1.5)*.035,.36],g);q.scale.z=.55;bite.push(q)}return{g,f,hh:.6,bite}})();
const all={C,D,S,G,K:duck};Object.values(all).forEach(s=>scene.add(s.g));
const CAN=1.5,P={C:[-1.3,1.0,.95],D:[-.5,1.6,.88],S:[.33,1.1,.9],G:[1.12,1.6,.92],K:[.95,-.45,1.0]};{const m=mat('#f7efe0',{roughness:.35});cyl(.72,.72,CAN-.14,m,[.95,(CAN-.14)/2,-.45],scene);cyl(.76,.76,.16,mat('#e8506a',{roughness:.35}),[.95,CAN-.08,-.45],scene);const w=cyl(.73,.73,.42,mat('#fff',{map:tex(1024,128,(c,w,h)=>{c.fillStyle='#e8506a';c.fillRect(0,0,w,h);c.fillStyle='#fff6e0';c.font='92px Lilita';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<4;i++)c.fillText('TEA',(i+.0)*w/4,h/2+4);c.fillText('TEA',w,h/2+4)})}),[.95,.72,-.45],scene);w.rotation.y=0}//;
// sticky note
const mkNote=(col,lines)=>{const g=new THREE.Group();const G=new THREE.PlaneGeometry(.74,.74,10,10),p=G.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setZ(i,.07*((.37-y)/.74)**2)}G.computeVertexNormals();const t=tex(400,400,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.07)';c.fillRect(0,0,w,52);c.fillStyle='#2b2440';c.textAlign='center';c.textBaseline='middle';lines.forEach(([s,z,y])=>{c.font=z+'px Lilita';c.fillText(s,w/2,y)})});const m=mat('#fff',{map:t,roughness:.8,side:THREE.DoubleSide});const q=mesh(G,m,null,g);scene.add(g);return g};
const N=mkNote('#ffe65c',[['EAT ME',104,150],['FIRST',118,275]]),N2=mkNote('#8fe3ff',[['DO NOT',98,150],['EAT',128,275]]),N3=mkNote('#ff9ec4',[['EAT ME',100,150],['SECOND',98,275]]);
// passes: who holds the note from when
const PS=[[.12,'C'],[2.7,'D'],[4.3,'S'],[5.6,'G'],[6.7,'C'],[7.25,'S'],[7.75,'D'],[8.2,'G'],[8.6,'C'],[8.95,'D'],[9.3,'G'],[9.65,'D']];const FD=.26;
const ORD=['C','D','S','G'];
const spot=(k,sc=1)=>{const s=all[k];s.g.updateMatrixWorld(true);const z={C:.17,D:.32,S:.42,G:.44,K:.0}[k],y={C:-.22,D:-.3,S:-.12,G:-.25}[k];return s.g.localToWorld(V(0,y,z))};
const puff=bursts(scene,[...PS.map(([t,k])=>({t:t+(t<1?.1:FD),p:[P[k][0],.8,P[k][1]+.6],n:10,v:1.1,up:.8,size:.05,life:.4})),{t:20.25,p:[.95,CAN+.6,.3],n:16,v:1.2,up:.8,size:.055,life:.5},{t:27.0,p:[.95,CAN+.6,.3],n:16,v:1.2,up:.8,size:.055,life:.5},{t:29.75,p:[-1.3,.8,1.6],n:18,v:1.4,up:1,size:.06,life:.5}],'#fff6d0');
const conf=bursts(scene,[{t:27.25,p:[-.2,2.3,1],n:60,v:2.6,up:2.6,size:.055,life:1.6,g:1}],'#ffd23f');
const curtain=t=>t>22.75&&t<23.45?Math.sin((t-22.75)/.7*PI):0;
window.hud=(c,t)=>{const a=Math.min(1,curtain(t)*1.6);if(a>0){c.fillStyle=`rgba(18,14,40,${a})`;c.fillRect(0,0,1080,1920)}};
window.AUDIO={music:[['sneaky',104,.4,4.2,.7],['chase',124,4.3,7.1,.75],['chase',150,7.1,9.7,.9],['sneaky',88,10.3,13.9,.8],['happy',84,20.8,22.6,.5],['dreamy',92,23.3,24.7,.7],['happy',128,27.2,29.5,.95],['sneaky',92,30.6,33,.7]],ev:[[.0,'whoosh',.5],[.2,'splat',.7],[.35,'squeak',.5],...PS.slice(1).flatMap(([t],i)=>[[t,'whoosh',.45],[t+FD,'snap',.6],[t+FD+.05,'squeak',.25+.02*i]]),[10.4,'giggle',.35],[11.2,'chirp',.4],[12.2,'chirp',.4],[13.0,'poplow',.3],[13.95,'creak',.4],[14.4,'squeak',.6],[14.7,'whooshlong',.7],[15.2,'whooshlong',.6],[15.6,'pop',.6],[16.3,'hum',.4],...[16.4,17.1,17.8,18.5,19.2].map(q=>[q,'whoosh',.22]),...[16.9,17.6,18.3,19.0].map(q=>[q,'foot',.45]),[20.25,'snap',.7],[20.8,'poplow',.4],[21.6,'squeaklo',.5],[22.8,'whooshlong',.3],[23.5,'chirp',.4],[23.9,'chirp',.35],[24.9,'squeak',1],[25.0,'squeaklo',.9],[25.5,'squeak',.6],[26.35,'thud',.6],[26.75,'whoosh',.4],[27.0,'snap',.7],[27.25,'bells',.8],[27.6,'giggle',.5],[29.5,'whoosh',.6],[29.75,'splat',.8],[30.0,'chirpdown',.5],[30.4,'sad',.5],[31.9,'squeaklo',.4]]};
const fl=t=>{const u=clamp((t-15.3)/4.95);return V(lerp(.4,.95,ease.io(u))+Math.sin(u*PI*5)*1.2*(1-u*.8),lerp(4.4,2.15,u**1.05)+.12*Math.cos(u*PI*10),lerp(1.2,.3,u))};
K.expose(t=>{puff(t);conf(t);const day=t>23.1;key.color.set(day?'#ffe0a0':'#fff1d8');key.intensity=day?3.5:2.5;hemi.intensity=day?1:.75;KS.win.visible=!day||true;
 let hold=null,since=0,next=null;for(let i=0;i<PS.length;i++)if(t>=PS[i][0]+(i?FD:.1)){hold=PS[i][1];since=PS[i][0]+(i?FD:.1);next=PS[i+1]}
 const np=t>15.3&&t<20.25?fl(t):null;const st={};
 for(const k of ORD){const[x0,z0,sc]=P[k];const s=all[k];let x=x0,y=0,z=z0,ry=0,rz=0,o={open:blink(t+x0*2),look:[0,.0],mw:1,mh:.35};
  if(k==='C'){z+=.85*Math.max(1-ease.io(clamp((t-2.2)/.5)),ease.io(clamp((t-28.6)/.8)));x-=.0}
  if(t<9.95){const i=PS.findIndex((q,j)=>j>0&&t>=q[0]-.12&&t<q[0]+FD);const hx=hold?P[hold][0]:0;
   if(hold===k&&t<9.6){const e=t-since;o={open:1.25,look:[0,-.9],mw:.8,mh:1.4};y=Math.max(0,Math.sin(clamp(e/.28)*PI))*.35;rz=Math.sin(t*34)*.05;if(t>1.2&&t<2.5&&k==='C')o={open:e<1.6?1.25:.9,look:[e<1.8?0:.9,e<1.8?-.8:0],mw:e<1.8?.8:1.8,mh:e<1.8?1.4:.4}}
   else{o.look=[clamp((hx-x0)*.8,-1,1),-.1];if(t>2.6){o.mw=1.4;o.mh=.5}if(t>7){y=Math.abs(Math.sin(t*9+x0*2))*.1;o.open=1.1}}
   if(i>0&&PS[i-1][1]===k){const q=clamp((t-PS[i][0]+.12)/.36);const dir=Math.sign(P[PS[i][1]][0]-x0);x+=Math.sin(q*PI)*.32*dir;rz=-Math.sin(q*PI)*.35*dir}}
  else if(t<14.0){if(k==='S'){o={open:blink(t+.5),look:[Math.sin(t*1.5)*.6,.1],mw:1.9,mh:.9};rz=Math.sin(t*4)*.07;const q=ease.io(clamp((t-10.0)/.5))*1;z+=q*.95;ry=q*PI*.86+(q>.9?Math.sin(t*2)*.15:0)}else{const away=(Math.floor(t*1.1+(x0>0?.5:0))%2)===0;o={open:1,look:away?[Math.sign(x0-.4)*.9,.8]:[clamp((.42-x0),-1,1)*.9,0],mw:.55,mh:.9}}}
  else if(t<15.3){if(k==='S'){const q=clamp((t-14.35)/.95);ry=PI+ease.in(q)*PI*5;z+=.95*(1-clamp((t-14.9)/.4));y=Math.sin(q*PI)*.25;o={open:1.3,look:[0,0],mw:.8,mh:1.5}}else{o={open:1.25,look:[clamp((.42-x0)*2,-1,1),.1],mw:.8,mh:1.4};if(t>14.6)x+=Math.sign(x0-.42)*.12}}
  else if(np){const u=clamp((t-15.3)/4.95);const near=np.x-x0;const push=-Math.sign(near||1)*Math.max(0,.75-Math.abs(near))*.5*Math.min(1,u*2);x+=push;rz=push*.4;y=Math.abs(push)>.12?Math.abs(Math.sin(t*14))*.07:0;o={open:1.25,look:[clamp(near,-1,1),clamp((np.y-1)*.6,-.3,1)],mw:.7,mh:1.1}}
  else if(t<23.1){o={open:t<21?1.2:blink(t+x0),look:[clamp(.95-x0,-.8,.8),.9],mw:t<21.2?.8:2,mh:t<21.2?1.2:1};if(k==='G'&&t>21.4&&t<22.2)rz=-.15}
  else if(t<27.1){o={open:t<24.8?.75:1.25,look:t<24.8?[.7,0]:[.9,.6],mw:t<24.8?1:.8,mh:t<24.8?.3:1.5};if(t>24.9&&t<26.3){rz=Math.sin(t*40)*.03;y=t<25.1?Math.sin((t-24.9)/.2*PI)*.2:0}}
  else if(t<29.75){y=Math.abs(Math.sin(t*8+x0))*.28;o={open:1,look:[0,0],mw:2.4,mh:1.6}}
  else{if(k==='C'){const e=t-29.75;y=Math.max(0,Math.sin(clamp(e/.28)*PI))*.35;o={open:e<1.7?1.3:blink(t),look:[0,e<1.7?-.9:0],mw:e<1.7?.8:1.3,mh:e<1.7?1.5:.25};rz=e<1.7?Math.sin(t*34)*.04:0}else{o={open:1.15,look:[-.95,0],mw:t>31.2?.6:.8,mh:t>31.2?.5:1.3};if(t>30.6)x+=ease.io(clamp((t-30.7)/1.2))*(k==='D'?.32:.2)}}
  s.g.position.set(x,y+s.hh*sc,z);s.g.scale.setScalar(sc);s.g.rotation.set(0,ry,rz);s.f.set(o)}
 // duck
 {const[x,z,sc]=P.K;const gone=t>23.1&&t<26.1;duck.g.visible=!gone;let X=x,y=CAN,rz=0;if(t>=26.1){const q=clamp((t-26.1)/.28);y=CAN+(1-q)*2.6;const e=t-26.38;if(e>0)rz=Math.exp(-e*5)*Math.sin(e*22)*.2}const Z=z;const near=t>21.5&&t<21.75;duck.g.scale.set(sc*(near?1.08:1),sc*(near?.88:1),sc);duck.g.position.set(X,y+duck.hh*sc*(near?.9:1),Z);duck.g.rotation.set(0,-.35,rz);duck.f.set({open:t>28&&t<28.12||t>31.7?.55:1,look:t>31.7?[-.9,0]:[0,0]});duck.bite.forEach(b=>b.visible=t>=26.1)}
 // notes
 const stick=(n,k)=>{n.position.copy(spot(k));n.rotation.set(0,all[k].g.rotation.y,all[k].g.rotation.z+({C:.06,D:-.07,S:.05,G:-.05}[k]||0));n.scale.setScalar(1)};
 N.visible=t<23.1;const back=t>=9.95&&t<15.3;
 if(t<.22){const q=clamp(t/.22);stick(N,'C');N.position.x+=(1-q)*.5;N.position.y+=(1-q)*1.1;N.position.z+=(1-q)*1.2;N.scale.setScalar(1+(1-q)*.6)}
 else if(back){const s=S.g;if(t>14.75){const u=clamp((t-14.75)/.55);s.updateMatrixWorld(true);N.position.lerpVectors(V(.42,.8,1.4),fl(15.3),u);N.position.y+=Math.sin(u*PI)*.8;N.rotation.set(t*9,t*7,0)}else{s.updateMatrixWorld(true);const b=s.localToWorld(V(0,-.05,-.43));if(t<10.2){const f0=spot('D');N.position.lerpVectors(f0,b,ease.io(clamp((t-9.95)/.25)));N.position.y+=Math.sin(clamp((t-9.95)/.25)*PI)*.9}else N.position.copy(b);N.rotation.set(0,s.rotation.y+PI,-s.rotation.z)}}
 else if(np){N.position.copy(np);const u=(t-15.3)/4.95;const v=Math.cos(u*PI*5);N.rotation.set(-.9+.2*Math.sin(t*3),0,-v*.55*(1-u*.6));N.scale.setScalar(1.05)}
 else if(t>=20.25){duck.g.updateMatrixWorld(true);N.position.copy(duck.g.localToWorld(V(.02,-.1,.66)));N.rotation.set(0,-.35,.06)}
 else{stick(N,hold);const nx=next;if(nx&&t>=nx[0]&&t<nx[0]+FD){const q=(t-nx[0])/FD;const a=spot(hold),b=spot(nx[1]);N.position.lerpVectors(a,b,q);N.position.y+=Math.sin(q*PI)*.75;N.position.z+=Math.sin(q*PI)*.5;N.rotation.z+=Math.sin(q*PI)*.6}}
 N2.visible=t>26.72;if(N2.visible){const q=clamp((t-26.72)/.28);duck.g.updateMatrixWorld(true);N2.position.copy(duck.g.localToWorld(V(.02,-.12,.68)));N2.position.y+=(1-q)*2;N2.position.z+=(1-q)*1.5;N2.rotation.set(0,-.35,-.05);N2.scale.setScalar(1+(1-q)*.5)}
 N3.visible=t>29.45;if(N3.visible){const q=clamp((t-29.45)/.3);stick(N3,'C');N3.position.y+=(1-q)*2;N3.position.z+=(1-q)*1.5;N3.scale.setScalar(1+(1-q)*.5)}
 const c=kf(t,[[0,[-1.1,1.6,5.0]],[1.9,[-1.0,1.6,5.4]],[2.9,[-.1,2.1,9.6]],[7,[-.1,2.1,9.4]],[9.9,[-.05,2.1,9.2]],[10.8,[.25,1.7,7.6]],[14.2,[.25,1.7,7.3]],[15.3,[-.05,2.8,9.9]],[19.6,[-.05,2.7,9.8]],[20.8,[.4,2.3,8.2]],[22.7,[.45,2.2,7.6]],[23.1,[.45,2.2,7.6]],[23.101,[-.05,2.3,9.8]],[26.0,[-.05,2.3,9.7]],[26.6,[.25,2.3,8.6]],[29.4,[0,2.2,9.4]],[30.1,[-.8,1.6,6.2]],[31,[-.75,1.6,6.1]],[33,[-.05,2.1,9.6]]]);
 const l=kf(t,[[0,[-1.35,.95,1]],[1.9,[-1.2,.95,1]],[2.9,[-.05,1.5,0]],[9.9,[-.05,1.5,0]],[10.8,[.3,1.42,1]],[14.2,[.3,1.42,1]],[15.3,[-.05,2.0,0]],[19.6,[-.05,1.9,0]],[20.8,[.45,1.6,0]],[22.7,[.5,1.6,0]],[23.1,[.5,1.6,0]],[23.101,[-.05,1.6,0]],[26.0,[-.05,1.6,0]],[26.6,[.3,1.6,0]],[29.4,[0,1.5,0]],[30.1,[-.95,.95,1]],[31,[-.9,.95,1]],[33,[-.05,1.4,0]]]);
 const[sx,sy]=shake(t,(t>.18&&t<.36)||(t>24.9&&t<25.15)||(t>29.75&&t<29.95)?.05:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
