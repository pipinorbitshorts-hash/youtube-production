import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,rng,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda} from './cast.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:34.8,env:.42,exposure:1.0,captions:[
 {t0:0,t1:2.2,s:'The magnets *moved*',size:108},
 {t0:3.2,t1:5.0,s:'Gummy wrote *back*',size:112},
 {t0:6.9,t1:8.6,s:'*Rude!*',size:140,y:215},
 {t0:15.6,t1:17.2,s:'…*nothing* there',size:112,y:1610},
 {t0:19.0,t1:20.6,s:'*Very* funny',size:120,y:1120},
 {t0:27.2,t1:28.6,s:'Oh. *Hi,* Fridge',size:116,y:1190},
 {t0:31.2,t1:32.4,s:'*RUN!*',size:150,y:1350}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#243056');const key=sun([-4,12,10],2.6,'#fff1d8',9);const hemi=new THREE.HemisphereLight('#f3f6ff','#6a7ab0',.8);scene.add(hemi);
// fridge door fills the view, with a shelf-like counter in front
const fr=mat('#8fd6cf',{roughness:.32});const door=box(6.2,9.6,.6,.35,fr,[0,4.2,-1.3],scene);box(6.2,.08,.1,.02,mat('#5fa9a3'),[0,7.6,-.98],scene);const hd=box(.28,2.6,.3,.12,mat('#eef4f6',{roughness:.2,metalness:.4}),[2.35,5.3,-.72],scene);
const ct=box(12,1,6,.1,mat('#f3dcc0',{roughness:.4}),[0,-.5,1.6],scene);ct.castShadow=false;
// lids and eyes of the fridge itself
const eyes=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.85,6.35,-.98);scene.add(g);const w=sph(.62,mat('#fff',{roughness:.2}),null,g);w.scale.set(1,1.1,.28);const p=sph(.32,mat('#1b1b26',{roughness:.15}),[0,0,.13],g);p.scale.set(1,1.1,.25);const h=sph(.09,new THREE.MeshBasicMaterial({color:'#fff'}),[.1,.13,.22],g);g.p=p;g.h=h;return g});
const mouth=new THREE.Group();scene.add(mouth);mouth.position.set(0,2.3,-.985);const mo=sph(1,mat('#5a1430',{roughness:.6}),null,mouth);mo.scale.set(1.75,1,.06);const teeth=[];for(let i=0;i<7;i++){const x=-1.2+i*.4;const T=mesh(new THREE.ConeGeometry(.17,.42,4),mat('#fff',{roughness:.3}),[x,Math.sqrt(1-(x/1.75)**2)*.94-.16,.09],mouth);T.rotation.x=PI;teeth.push(T)}const tg=sph(.6,mat('#ff6f91',{roughness:.4}),[0,-.62,.05],mouth);tg.scale.set(1.3,.5,.12);
// the magnets: one tile per letter, flying from word to word
const COL=['#ff4d5e','#ffb52e','#34c26b','#2f8bff','#b04dff','#ff5fb0'];
const LT={};const lt=(ch,c)=>LT[ch+c]||(LT[ch+c]=tex(220,240,(x,w,h)=>{x.clearRect(0,0,w,h);x.font='200px Lilita';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=30;x.strokeText(ch,w/2,h/2+8);x.fillStyle=c;x.fillText(ch,w/2,h/2+8)}));
const MSG=[[-9,['HELLO']],[3.6,['HI']],[5.9,['GO','AWAY']],[9.4,['WHY?']],[11.6,['LOOK','BEHIND','YOU']],[17.4,['MADE','YOU','LOOK']],[21.2,['WHO','ARE YOU']],[23.8,['THE','FRIDGE']],[28.8,['AND I AM','HUNGRY']],[32.9,['JUST','KIDDING']]];
const who=[];
const lay=L=>{const r=[];const W=.62,H=.86;L.forEach((s,j)=>{const wd=c=>c===' '?.5:c==='I'?.7:1,n=[...s].reduce((a,c)=>a+wd(c),0),sc=Math.min(1,4.1/(n*W));let u=0;[...s].forEach(ch=>{const i=u+wd(ch)/2;u+=wd(ch);if(ch===' ')return;r.push({ch,x:(i-n/2)*W*sc,y:4.15+((L.length-1)/2-j)*H,s:sc})})});return r};
const LAY=MSG.map(m=>lay(m[1]));const NT=Math.max(...LAY.map(l=>l.length));const R=rng(8);
const tiles=[...Array(NT)].map((_,i)=>{const m=mesh(new THREE.PlaneGeometry(.66,.72),new THREE.MeshBasicMaterial({transparent:true,alphaTest:.4,toneMapped:false}),null,scene);m.receiveShadow=false;return{m,c:COL[i%6],r:(R()-.5)*.3,px:(R()-.5)*5,py:1.7+R()*1.0}});
const spot=(k,i)=>{const l=LAY[k];return i<l.length?{x:l[i].x,y:l[i].y,s:l[i].s,ch:l[i].ch,on:1}:{x:tiles[i].px,y:8.6,s:.8,ch:null,on:0}};
const G=gummy(),C=cookie(),S=soda(),D=donut();const cast=[[C,-1.42,.84,.25],[G,-.5,.88,.95],[D,.55,.88,.9],[S,1.46,.88,.25]];cast.forEach(c=>scene.add(c[0].g));
const pop=bursts(scene,[{t:3.6,p:[0,4.1,-.6],n:18,v:1.5,up:.9,size:.05,life:.6},{t:9.4,p:[0,4.1,-.6],n:18,v:1.5,up:.9,size:.05,life:.6},{t:21.2,p:[0,4.1,-.6],n:18,v:1.5,up:.9,size:.05,life:.6}],'#ffd23f');
const run=bursts(scene,[0,1,2,3].map(i=>({t:31.25+i*.08,p:[-1.5+i,.08,.9],n:18,v:1.7,up:.5,size:.09,life:.7})),'#fff3e2');
window.AUDIO={music:[['sneaky',92,0,5.6,.6],['happy',112,6.6,9.2,.6],['sneaky',84,11.8,15.4,.75],['happy',120,17.5,20.9,.75],['sneaky',84,21.2,25.6,.7],['chase',142,29.8,32.4,.9],['happy',112,32.9,34.8,.7]],ev:[[.0,'whoosh',.4],[.15,'click',.6],[.3,'click',.6],[.45,'click',.6],[.6,'click',.6],[.75,'click',.6],[1.2,'squeak',.4],...MSG.slice(1).flatMap(([t],k)=>[[t-.45,'whoosh',.4],...LAY[k+1].map((_,i)=>[t+i*.05,'click',.5])]),[3.7,'chirp',.5],[6.9,'squeaklo',.6],[7.4,'squeaklo',.4],[9.5,'chirpdown',.4],[12.8,'squeak',.5],[13.3,'drum',.6],[13.9,'drum',.7],[14.4,'whoosh',.4],[15.7,'chirpdown',.4],[17.9,'bells',.5],[18.2,'giggle',.5],[19.2,'squeaklo',.5],[21.3,'chirp',.5],[24.6,'drum',.8],[25.4,'creak',.8],[25.9,'poplow',.9],[26.0,'hum',.7],[26.4,'squeak',.6],[27.3,'chirp',.4],[29.9,'creak',.8],[30.3,'hum',.8],[30.5,'thud',.7],[31.2,'squeak',.8],[31.25,'whoosh',.9],[31.5,'whooshlong',.7],[31.7,'squeak',.5],[32.45,'poplow',.6],[33.6,'giggle',.5],[34.1,'bells',.4]]};
K.expose(t=>{pop(t);run(t);
 let k=0;while(k<MSG.length-1&&t>=MSG[k+1][0]-.45)k++;
 tiles.forEach((T,i)=>{const b=spot(k,i),a=k?spot(k-1,i):b;const q=k?clamp((t-(MSG[k][0]-.45)-i*.02)/.5):t<.8?clamp((t-i*.13)/.28):1;const e=ease.io(q);const ch=(q>.5||!a.ch?b.ch:a.ch)||a.ch||b.ch;T.m.visible=!!(b.on||a.on&&q<1);if(!T.m.visible||!ch)return void(T.m.visible=false);T.m.material.map=lt(ch,T.c);T.m.material.needsUpdate=true;let x0=a.x,y0=a.y;if(!k){x0=b.x+T.r*5;y0=b.y+(i%2?-1.1:.8)}
  const lift=Math.sin(q*PI)*.5;T.m.position.set(lerp(x0,b.x,e)+Math.sin(q*PI)*T.r*2,lerp(y0,b.y,e)+Math.sin(q*PI)*T.r*2,-.93+i*.004+lift);const sh=(k===2||k===8)&&q>=1?Math.sin(t*30+i)*.03:0;T.m.rotation.set(0,0,T.r*.6+Math.sin(q*PI)*(i%2?3:-3)*.6+sh);T.m.scale.setScalar(lerp(a.s,b.s,e)*(1+.35*Math.sin(q*PI)))});
 // the fridge wakes up
 const wk=ease.back(clamp((t-25.5)/.5));eyes.forEach((g,i)=>{g.visible=t>25.45;const bl=t>26.5?blink(t,.5):1;const op=Math.max(.04,wk*bl);g.scale.set(Math.max(.1,wk),op,1);const lx=t<27?0:t<28.6?Math.sin((t-27)*3)*.12:t>31.4&&t<32.6?.16*Math.sin((t-31.4)*4):0,ly=t<32.6?-.22:0;g.p.position.set(lx,ly,.13);g.h.position.set(lx+.1,ly+.13,.22)});
 const mk=ease.back(clamp((t-30.1)/.45))*(1-ease.io(clamp((t-32.4)/.3)));mouth.visible=t>30.1&&t<32.7;mouth.scale.set(Math.max(.05,mk),Math.max(.02,mk*(.85+.12*Math.sin(t*9))),1);tg.position.x=Math.sin(t*5)*.25;
 const dim=ease.io(clamp((t-12)/.8))*(1-ease.io(clamp((t-17)/.4)))*.55+ease.io(clamp((t-24.4)/.8))*.35*(1-ease.io(clamp((t-32.4)/.4)));key.intensity=2.6*(1-dim);hemi.intensity=.8*(1-dim*.8);door.position.x=t>30.1&&t<30.5?Math.sin(t*60)*.03:0;
 // the snacks
 cast.forEach(([s,x0,sc,z0],i)=>{const sd=Math.sign(x0);let x=x0,y=0,z=z0,ry=0,rz=0,o={open:blink(t+i*.73),look:[-sd*.3,.95],mw:1,mh:.5};const back=clamp((t-13.0)/.3);let face=1;
  // face the fridge = turned three quarters so the eyes still show
  const turn=sd*-1*.0;const away=t<12.9||t>17.2;const A=PI*.80*(i<2?1:-1);ry=away?A:0;
  if(t<.95)y=0;if(t<2.2&&t>.8){y=Math.max(0,Math.sin(clamp((t-.8-i*.05)/.4)*PI))*.35}
  if(t>2.2&&t<11.4||t>17.2&&t<25.4||t>26&&t<31.2){const w=t%99;const hop=0;}
  const turnAt=(a,b)=>ease.io(clamp((t-a)/.25))*(1-ease.io(clamp((t-b)/.25)));
  // reactions to camera
  let c=Math.max(turnAt(1.0,2.4),turnAt(6.6,8.6),turnAt(18.8,20.7),turnAt(26.1,27.0));if(t>12.75&&t<17.45)c=Math.max(c,ease.io(clamp((t-12.75-i*.05)/.25))*(1-ease.io(clamp((t-17.1)/.3))));ry=lerp(A,sd*-.12,c);
  if(i===1&&(t>2.8&&t<4.0||t>8.7&&t<9.8)||i===2&&t>20.6&&t<21.7){const a=i===2?20.6:t<5?2.8:8.7;y=Math.abs(Math.sin((t-a)*PI/.4))*.75}
  if(t>1&&t<2.4)o={open:1.25,look:[0,.2],mw:.8,mh:1.3};
  if(t>6.6&&t<8.6){o={open:.55,look:[0,0],mw:1.3,mh:.25};rz=Math.sin((t-6.6)*9+i)*.07}
  if(t>12.75&&t<17.2){o=t<15.4?{open:1.3,look:[Math.sin((t-13)*3.2)*.9,.1],mw:.7,mh:1.2}:{open:blink(t+i*.5),look:[t<16.4?(i%2?1:-1)*.8:0,0],mw:1.4,mh:.35};x+=t<15.4?Math.sin(t*37+i)*.018:0;x=lerp(x,x*.86,clamp((t-13)/.4)*(1-clamp((t-16.8)/.3)))}
  if(t>18.8&&t<20.7)o={open:.4,look:[0,0],mw:1.6,mh:.25};
  if(t>26&&t<27.0){o={open:1.35,look:[0,.6],mw:.8,mh:1.4};y=Math.max(0,Math.sin(clamp((t-26.1)/.4)*PI))*.5}
  if(t>27.2&&t<28.6){y=Math.abs(Math.sin((t-27.2)*7+i))*.12}
  if(t>30.6){const q=clamp((t-31.2-i*.05)/.9);ry=lerp(A,0,ease.io(clamp((t-30.75)/.25)));o={open:1.35,look:[0,.1],mw:1.1,mh:1.5};if(t<31.2)x+=Math.sin(t*50+i)*.03;else{z=lerp(z0,8.6,ease.in(q));x=x0*(1+q*.9);y=Math.abs(Math.sin(t*17+i))*.3;rz=Math.sin(t*17+i)*.16}if(q>=1)z=30}
  s.g.position.set(x,y+s.hh*sc,z);s.g.scale.setScalar(sc);s.g.rotation.set(0,ry,rz);s.f.set(o)});
 const c=kf(t,[[0,[0,3.0,9.4]],[2.4,[0,3.0,9.0]],[5,[0,3.1,9.2]],[6.4,[0,3.1,8.8]],[8.6,[0,2.9,8.6]],[11.4,[0,3.2,9.2]],[12.8,[0,3.0,8.8]],[13.6,[0,2.5,8.4]],[16.8,[0,2.4,8.0]],[17.8,[0,3.2,9.4]],[23.6,[0,3.2,9.2]],[25.2,[0,3.3,9.2]],[26.0,[0,3.9,11.0]],[30,[0,3.9,10.8]],[31.2,[0,3.7,11.2]],[32.6,[0,3.8,10.6]],[34.8,[0,4.4,8.8]]]);const l=kf(t,[[0,[0,2.7,0]],[6.4,[0,2.7,0]],[11.4,[0,2.7,0]],[12.8,[0,2.6,0]],[13.6,[0,1.75,0]],[16.8,[0,1.6,0]],[17.8,[0,2.7,0]],[25.2,[0,2.8,0]],[26,[0,3.5,0]],[31.2,[0,3.5,0]],[32.6,[0,3.6,0]],[34.8,[0,4.6,0]]]);
 const hit=(t>25.5&&t<25.75?.05:0)+(t>30.1&&t<30.6?.06:0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
