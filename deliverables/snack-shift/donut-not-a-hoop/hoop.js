import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,face,rng,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda} from './cast.js';import {kitchen} from './set.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.6,env:.42,exposure:1.0,captions:[
 {t0:0,t1:2.2,s:'Nothing but *donut*',size:112},
 {t0:4.9,t1:6.6,s:'From *way* back!',size:112},
 {t0:9.0,t1:11.2,s:'Donut is *not*\na hoop',size:112},
 {t0:12.9,t1:14.2,s:'*Missed!*',size:130},
 {t0:15.0,t1:16.6,s:'…it *still counts*',size:112},
 {t0:17.0,t1:18.4,s:'Try it *now*',size:120},
 {t0:19.0,t1:20.6,s:'*Three points*',size:120},
 {t0:21.4,t1:23.4,s:'Uh… *bigger ball*',size:112},
 {t0:26.0,t1:28.4,s:"Donut is *filled* now!",size:108},
 {t0:29.6,t1:31.6,s:'“Hi! What did I *miss?*”',size:100}]});
const {scene,cam,sun}=K;scene.background=new THREE.Color('#5b3f9a');sun([-4,13,8],2.7,'#fff1d8',9);scene.add(new THREE.HemisphereLight('#fff3ec','#8a6ab0',.8));kitchen(scene,{tileA:['#8a63cf','#9670da','#7f58c4'],grout:'#e4d8fa',counter:'#f7ead6',zWall:-4});
const mug=new THREE.Group();scene.add(mug);const mm=mat('#ffb52e',{roughness:.3,side:2});mesh(new THREE.LatheGeometry([[.01,.02],[.6,.02],[.72,.14],[.78,1.55],[.74,1.6],[.69,1.55],[.64,.2],[.01,.16]].map(p=>new THREE.Vector2(...p)),60),mm,null,mug);const hd=mesh(new THREE.TorusGeometry(.38,.1,16,40,PI*1.1),mm,[.76,.85,0],mug);hd.rotation.z=-PI*.55;
const G=gummy(),C=cookie(),S=soda(),D=donut();[G,C,S,D].forEach(s=>scene.add(s.g));
const B=(()=>{const g=new THREE.Group();scene.add(g);const b=mesh(new THREE.TorusGeometry(.36,.23,28,64),mat('#c98242',{roughness:.45}),null,g);const R=rng(9);for(let i=0;i<60;i++){const a=R()*6.28,q=(R()-.5)*1.8,rr=.36+Math.sin(q)*.225;if(Math.abs(a-1.57)<.7)continue;const s=sph(.022,mat('#fff1cf'),[Math.cos(a)*rr,Math.sin(a)*rr,Math.cos(q)*.225],g);s.scale.set(1,1.6,.5);s.rotation.z=R()*3}return{g,f:face(g,{y:.37,z:.2,s:.9,mouth:false})}})();
const DS=1.7,HOLE=[0,2.08,.05];
const SG=[-1.42,.95,.85],SC=[1.38,.95,.88];
const hand=s=>s==='G'?[-1.1,1.35,1.1]:[1.05,1.3,1.1];
// a ball is a list of [time, position, arc height of the hop that ends here]
const balls=[];const ball=(c,r,w,o={})=>{const m=sph(r,mat(c,{roughness:.15}),null,scene);balls.push({m,w,...o})};
const swish=(c,s,t0,t1,h=1.5,from)=>ball(c,.19,[[t0-.35,from||hand(s)],[t0,from||hand(s)],[t1-.1,[0,2.75,.12],h],[t1+.08,[0,1.95,.05],0],[t1+.3,[0,.5,0],0]]);
swish('#ff4d5e','G',-.6,.42,1.6);swish('#4aa8ff','C',2.7,3.5);swish('#5fd36a','G',5.0,6.3,2.6,[-1.1,1.35,3.4]);swish('#ff9d2e','C',7.0,7.7,1.1);swish('#ff5fb0','G',7.5,8.2,1.1);swish('#ffe04a','C',8.0,8.7,1.1);
ball('#ff4d5e',.19,[[11.7,hand('G')],[12.1,hand('G')],[13.0,[0,1.7,0],1.5],[13.15,[0,.6,0],0],[14.35,[0,.6,0],0],[14.42,[0,1.7,.1],0],[15.0,[0,1.0,1.9],1.2],[15.2,[0,.75,2.7],0],[15.45,[.1,.19,3.4],0],[15.8,[.3,.19,4.1],.3],[16.6,[.9,.19,5.8],0]]);
ball('#4aa8ff',.23,[[17.2,hand('C')],[17.7,hand('C')],[18.7,[0,.62,1.9],2.4],[20.7,[0,.62,1.9],0],[21.05,[-1.6,.23,3.0],.9],[21.7,[-3.6,.23,3.6],0]]);
const JB=tex(512,256,(c,w,h)=>{const q=['#ff4d5e','#ffd84a','#4fd08a','#4aa8ff','#ff5fb0','#ffffff'];q.forEach((a,i)=>{c.fillStyle=a;c.fillRect(0,i*h/6,w,h/6+1)})});
const BIG=.42;const jb=mesh(new THREE.SphereGeometry(BIG,60,44),mat('#fff',{map:JB,roughness:.12}),null,scene);
const fin=['#5fd36a','#ff9d2e','#ff5fb0'].map((c,i)=>{const m=sph(.17,mat(c,{roughness:.15}),null,scene);return m});
const SC0=[[-9,0],[.42,2],[3.5,4],[6.3,7],[7.7,9],[8.2,11],[8.7,13],[15.0,15],[18.7,18],[33.1,20]];
window.hud=(c,t)=>{let i=0;while(i<SC0.length-1&&t>=SC0[i+1][0])i++;const u=t-SC0[i][0],s=1+(i?.16*Math.exp(-u*7):0);c.save();c.translate(540,1665);c.scale(s,s);c.fillStyle='rgba(28,18,52,.92)';c.strokeStyle=u<.7&&i?'#ffe14d':'#c9a8ff';c.lineWidth=10;c.beginPath();c.roundRect(-400,-90,800,180,44);c.fill();c.stroke();c.font='62px Lilita';c.textBaseline='middle';c.fillStyle='#fff';c.textAlign='left';c.fillText('SNACKS',-350,4);c.fillText('DONUT',75,4);c.fillStyle='#ffe14d';c.font='92px Lilita';c.textAlign='center';c.fillText(SC0[i][1],-55,2);c.fillText('0',325,2);c.restore()};
const conf=bursts(scene,[...SC0.slice(1,9).map(([t],i)=>({t,p:i<6?[0,2.3,.4]:i===6?[0,1.1,2.1]:[0,.9,1.9],n:16,v:1.6,up:1.3,size:.045,life:.6})),{t:26.0,p:[-.1,2.4,1.6],n:50,v:2.4,up:2,size:.06,life:1.2,g:1.2}],'#ffd23f');
const puff=bursts(scene,[{t:12.95,p:[0,.05,1.95],n:16,v:1.5,up:.4,size:.07,life:.5},{t:24.2,p:[0,.05,1.5],n:34,v:2.6,up:.7,size:.09,life:.7},{t:29.4,p:[1.0,.05,2.2],n:14,v:1.3,up:.4,size:.07,life:.5}],'#fff6e6');
window.AUDIO={music:[['happy',124,0,8.8,.8],['sneaky',92,9.0,12.0,.65],['happy',124,12.1,14.2,.6],['sneaky',100,15.0,20.8,.65],['chase',132,21.3,24.1,.75],['happy',116,26.0,29.0,.85],['sneaky',100,29.4,31.8,.6],['chase',140,31.9,33.6,.8]],ev:[[.0,'whoosh',.4],[.42,'pop',.8],[.45,'bells',.6],[.7,'click',.5],[.85,'click',.3],[1.0,'squeaklo',.35],[2.7,'whoosh',.5],[3.5,'pop',.8],[3.52,'bellhi',.6],[3.8,'click',.5],[5.0,'whooshlong',.5],[6.3,'pop',.9],[6.32,'bells',.6],[6.6,'click',.5],...[7.0,7.5,8.0].map(t=>[t,'whoosh',.45]),...[7.7,8.2,8.7].flatMap(t=>[[t,'pop',.8],[t+.02,'bellhi',.55],[t+.28,'click',.4]]),[9.0,'chirpdown',.6],[9.5,'squeaklo',.6],[10.1,'squeaklo',.5],[10.7,'squeaklo',.5],[12.1,'whoosh',.5],[12.4,'boing',.6],[12.95,'thud',.6],[13.15,'click',.6],[13.3,'giggle',.35],[13.45,'click',.5],[13.7,'click',.5],[13.95,'click',.5],[14.35,'poplow',.8],[15.0,'pop',.9],[15.02,'bellhi',.6],[15.45,'click',.4],[15.8,'click',.3],[16.7,'thud',.5],[17.7,'whooshlong',.5],[18.7,'pop',.9],[18.72,'bells',.6],[19.3,'squeaklo',.4],[20.7,'boing',.6],[21.4,'hum',.4],[22.0,'drum',.5],[22.6,'drum',.6],[23.2,'drum',.7],[23.5,'fall',.6],[24.2,'thud',1],[24.22,'squeak',.7],[25.0,'chirpdown',.35],[26.0,'bells',.9],[26.1,'chirp',.5],[27.0,'giggle',.4],[28.9,'boing',.5],[29.4,'thud',.5],[29.7,'chirp',.5],[30.6,'chirp',.35],[31.8,'drum',.6],[32.2,'drum',.6],[32.6,'whoosh',.6],[33.1,'pop',.9],[33.12,'bellhi',.6]]};
const at=(b,t)=>{const w=b.w;for(let i=1;i<w.length;i++)if(t<w[i][0]){const q=clamp((t-w[i-1][0])/(w[i][0]-w[i-1][0]));const a=w[i-1][1],e=w[i][1],h=w[i][2]||0;return[0,1,2].map(k=>lerp(a[k],e[k],q)+(k===1?4*h*q*(1-q):0))}return null};
const jump=(t,a,d,h)=>{const q=clamp((t-a)/d);return 4*h*q*(1-q)};
const thG=[-.6,5.0,7.5,12.1],thC=[2.7,7.0,8.0,17.7];
K.expose(t=>{conf(t);puff(t);
 for(const b of balls){const p=t>=b.w[0][0]?at(b,t):null;b.m.visible=!!p;if(p){b.m.position.set(...p);if(t<b.w[1][0]){const s=clamp((t-b.w[0][0])/.12);b.m.scale.setScalar(s||.01)}else b.m.scale.setScalar(1)}}
 // mug rattles when a ball lands in it
 const rt=[.72,3.8,6.6,8.0,8.5,9.0,13.15,13.45,13.7,13.95].reduce((s,q)=>t>q?s+Math.exp(-(t-q)*9)*Math.sin((t-q)*45):s,0);mug.position.set(0,0,0);mug.rotation.z=rt*.035;
 // Donut
 let p,rx=-1.05,ry=0,rz=0,sq=0,o;const recoil=[.42,3.5,6.3,7.7,8.2,8.7].reduce((s,q)=>t>q?s+Math.exp(-(t-q)*8)*Math.cos((t-q)*20):s,0);
 if(t<12.4){p=[HOLE[0],HOLE[1]-.05*recoil,HOLE[2]];rx=-1.05+.07*recoil;o=t<.42?{open:.12}:t<2.6?{open:1.2,look:[Math.sin(t*5)*.8,-.2]}:t<8.95?{open:1.2-.2*Math.abs(recoil),look:[t<3.5?.8:t<6.3?-.8:Math.sin(t*9)*.9,.2]}:{open:.55,look:[0,0]};if(t>9){const k=ease.io(clamp((t-9)/.35));rx=lerp(rx,-.55,k);rz=Math.sin((t-9)*10.5)*.13*(t<11.2?1:0);p[1]+=.22*k}}
 else if(t<16.7){const q=ease.io(clamp((t-12.4)/.55));p=[0,lerp(2.3,DS*.58,q)+jump(t,12.4,.55,1.0),lerp(.05,1.9,q)];rx=lerp(-.55,0,q);const w=t>15.0?Math.exp(-(t-15)*6)*Math.cos((t-15)*22):0;p[2]+=.12*w;o=t<14.35?{open:t>12.95&&t<13.9?.7:1,look:[0,t>13.2?.2:.6]}:t<15?{open:1.2,look:[0,.9]}:{open:t<15.9?1.25:.5,look:[0,-.7]};if(t>13&&t<14.2)rz=Math.sin((t-13)*9)*.1}
 else if(t<20.7){const q=ease.io(clamp((t-16.7)/.35));p=[0,lerp(DS*.58,DS*.24,q),1.9];rx=lerp(0,-PI/2+.28,q);p[1]+=.12*q;const w=t>18.7?Math.exp(-(t-18.7)*8)*Math.cos((t-18.7)*22):0;p[1]-=.04*w;o=t<18.7?{open:.7,look:[0,.5]}:{open:t<19.3?1.25:.45,look:[0,-.8]};rz=t>19.3&&t<20.6?Math.sin(t*3)*.05:0}
 else{const q=ease.io(clamp((t-20.7)/.45));p=[0,lerp(DS*.24+.12,DS*.58,q)+jump(t,20.7,.45,.7),1.9];rx=lerp(-PI/2+.28,0,q);const hit=t>24.2;if(hit){const u=t-24.2;p[2]=1.9-.5*ease.out(clamp(u/.3));rx=-.35*Math.exp(-u*4)*Math.cos(u*13)}
  const L=ease.io(clamp((t-28.4)/.5));p[0]=lerp(0,-.55,L);o=t<21.5?{open:.6,look:[0,0]}:t<23.4?{open:1.2,look:[-.2,.3]}:t<24.2?{open:1.3,look:[0,.9]}:t<25.6?{open:1.3,look:[0,-1]}:t<28.6?{open:blink(t,.4),look:[0,.1]}:{open:1,look:[1,0]};
  if(t>26&&t<28.4){p[1]+=Math.abs(Math.sin((t-26)*5.2))*.32;rz=Math.sin((t-26)*5.2)*.2;ry=Math.sin((t-26)*2.6)*.35}if(t>28.6)ry=.3}
 D.g.position.set(...p);D.g.rotation.set(rx,ry,rz);D.g.scale.setScalar(DS);D.f.set(o);
 // jawbreaker
 jb.visible=t>21.35;if(t<23.4){const k=ease.back(clamp((t-21.35)/.35));jb.position.set(lerp(-3.2,-.05,ease.out(clamp((t-21.35)/.6))),2.5+.05*Math.sin(t*20),.75);jb.rotation.set(0,0,-t*2)}else if(t<24.2){const q=(t-23.4)/.8;jb.position.set(lerp(-.05,0,q),lerp(2.5,DS*.58,q)+4*1.0*q*(1-q),lerp(.75,2.0,q)+4*1.1*q*(1-q));jb.rotation.set(q*9,0,.4)}else{D.g.updateMatrixWorld(true);jb.position.copy(D.g.localToWorld(V(0,0,.1)));jb.rotation.set(rx+.3,ry,rz+.4)}
 // the shooters
 const thr=(L)=>L.reduce((s,q)=>Math.max(s,t<q?clamp((t-q+.3)/.3):1-clamp((t-q)/.25)),0);
 const joy=q=>t>q&&t<q+1.3?Math.abs(Math.sin((t-q)*8))*.3*(1-(t-q)/1.3):0;
 const act=(s,base,L,side,sc)=>{const k=thr(L);let x=base[0],y=0,z=base[2],r=side*.25*k,ry=-side*-.45;const j=joy(.5)+joy(3.6)+joy(6.4)+joy(8.8)+joy(15.1)+joy(18.9);y+=j;let e={open:blink(t,side),look:[-side*.8,.5],mw:1.6,mh:j>0?1.3:.5};ry=-side*.45;if(s===G&&t>4.0&&t<6.9){const q=ease.io(clamp((t-4.0)/.6))*(1-ease.io(clamp((t-6.4)/.5)));z+=2.3*q;y+=Math.abs(Math.sin(clamp((t-4)/.6)*PI*2))*.15}
  if(t>9&&t<11.5)e={open:1.2,look:[-side*.8,.6],mw:.6,mh:.7};if(t>12.9&&t<14.3)e={open:1,look:[-side*.8,0],mw:1,mh:.3};if(t>21.3&&t<23.9){x=lerp(x,side*.6,ease.io(clamp((t-21.3)/.4))*(1-clamp((t-23.5)/.3)));z=lerp(z,.6,clamp((t-21.3)/.4)*(1-clamp((t-23.5)/.3)));y=lerp(0,1.35,ease.io(clamp((t-21.4)/.4))*(1-ease.in(clamp((t-23.5)/.35))));e={open:1.1,look:[-side*.5,.9],mw:1.4,mh:.8};r=Math.sin(t*22)*.04}
  if(t>24.2&&t<25.9)e={open:1.3,look:[-side*.8,0],mw:.9,mh:1.4};if(t>26&&t<28.4){y=Math.abs(Math.sin((t-26)*5.2+side))*.25;e.mh=1.2}if(t>28.9)e={open:1.1,look:[s===C?.1:.9,-.1],mw:1,mh:.4};if(t>31.5){e={open:.7,look:[s===C?-.2:.9,-.1],mw:2.2,mh:.5};ry=s===G?.6:0}
  if(s===G&&t>28.4){const q=ease.io(clamp((t-28.4)/.6));x=lerp(x,.12,q);z=lerp(z,.25,q);y=lerp(0,1.58,q)+1.6*q*(1-q);e.look=[.7,-.6]}
  s.g.position.set(x,y+s.hh*sc,z);s.g.scale.setScalar(sc);s.g.rotation.set(0,ry,r);s.f.set(e)};
 act(G,SG,thG,-1,.95);act(C,SC,thC,1,1.0);S.g.visible=false;
 // Bagel
 const bi=clamp((t-28.9)/.5);B.g.visible=t>28.85;B.g.scale.setScalar(1.35);const bw=t>29.5&&t<31.3?Math.sin((t-29.5)*7)*.12:0;B.g.position.set(lerp(3.6,.95,bi),1.35*.59+jump(t,28.9,.5,.8)+(t>33.1?.1*Math.sin((t-33.1)*30)*Math.exp(-(t-33.1)*6):0),2.45);B.g.rotation.set(0,-.25,bw);B.f.set({open:t<31.6?blink(t,.9):1.3,look:t<31.6?[-.4,.1]:[Math.sin(t*9)*.9,.2]});
 fin.forEach((m,i)=>{const T0=32.5+i*.22;const h=[[-.35,2.75,.7],[.6,2.85,.7],[1.6,2.2,1.2]][i],k=ease.back(clamp((t-31.7-i*.12)/.25));m.visible=t>31.7+i*.12;m.scale.setScalar(Math.max(.01,k));const q=clamp((t-T0)/.6),q2=clamp((t-T0-.6)/.3);const X=B.g.position;m.position.set(lerp(h[0],X.x,q),lerp(h[1],X.y,q)+4*.7*q*(1-q)+(t<T0?.05*Math.sin(t*12+i):0)-q2*.3,lerp(h[2],X.z+.3,q)+4*.5*q*(1-q)-q2*1.1)});
 const c=kf(t,[[0,[0,3.9,8.8]],[2.4,[0,3.8,8.9]],[4.6,[0,4.0,10.2]],[6.8,[0,4.0,9.6]],[9.2,[0,3.6,7.6]],[11.6,[0,3.5,7.9]],[12.9,[0,3.0,9.6]],[15.8,[0,2.9,9.2]],[17,[0,3.6,8.8]],[20.4,[0,3.6,8.4]],[21.6,[0,3.0,10.0]],[23.4,[0,3.0,10.0]],[24.3,[0,2.3,8.4]],[25.8,[0,2.2,7.8]],[28.4,[0,2.3,8.4]],[29.4,[.15,2.6,10.4]],[33.6,[.15,2.5,10.0]]]);const l=kf(t,[[0,[0,1.75,0]],[2.4,[0,1.75,0]],[4.6,[0,1.8,0]],[6.8,[0,1.8,0]],[9.2,[0,1.9,0]],[11.6,[0,1.8,0]],[12.9,[0,1.5,0]],[15.8,[0,1.3,0]],[17,[0,1.1,0]],[20.4,[0,1.0,0]],[21.6,[0,1.6,0]],[23.4,[0,1.6,0]],[24.3,[0,1.2,0]],[29.4,[.12,1.45,0]],[33.6,[.12,1.45,0]]]);
 const hit=[[24.2,.1],[12.95,.03],[8.95,.03]].reduce((s,[q,a])=>s+(t>q&&t<q+.2?a:0),0);const[sx,sy]=shake(t,hit,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
