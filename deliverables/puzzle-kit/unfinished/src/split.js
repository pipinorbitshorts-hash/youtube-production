import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,rng,kf,clamp,lerp,ease,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/split.json';
const K=scene7(TL,{env:.3,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#0b2536');const key=sun([-3,9,10],1.9,'#fff0dc',9);scene.add(new THREE.HemisphereLight('#d8f0ff','#1c3a50',.6));
mesh(new THREE.PlaneGeometry(26,24),mat('#14506a',{roughness:.9}),[0,3,-3.4],scene);const fl=mesh(new THREE.CylinderGeometry(5.6,5.8,.4,60),mat('#1b6f86',{roughness:.3}),[0,-3.6,-.2],scene);const ring=mesh(new THREE.TorusGeometry(5.6,.07,10,80),new THREE.MeshBasicMaterial({color:'#ffd23f',toneMapped:false}),[0,-3.38,-.2],scene);ring.rotation.x=Math.PI/2;
for(let i=0;i<9;i++){const b=box(.16,16,.1,.03,new THREE.MeshBasicMaterial({color:i%2?'#1e7f98':'#2aa3b8',toneMapped:false}),[(i-4)*1.15,3,-3.3],scene);b.castShadow=false}
// each player: desk, person, screen that hides the choice
const face=(s,bg)=>tex(512,300,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font=(s.length>2?150:230)+'px Lilita';c.textAlign='center';c.textBaseline='middle';c.lineWidth=22;c.lineJoin='round';c.strokeStyle='rgba(0,0,0,.35)';c.strokeText(s,w/2,h/2+10);c.fillText(s,w/2,h/2+10)});
const TX={q:face('?','#33507a'),split:face('SPLIT','#16a65f'),steal:face('STEAL','#e2374d')};
const pl=(x,o,dc)=>{const p=person(o);scene.add(p.g);p.g.position.set(x,-2.75,-.2);p.g.scale.setScalar(.92);box(1.9,1.35,.9,.12,mat(dc,{roughness:.4}),[x,-2.75,1.0],scene);box(2.05,.14,1.05,.05,mat('#ffd23f',{metalness:.4,roughness:.3}),[x,-2.02,1.0],scene);const bt=[['#16c46f',-.38],['#ff3b52',.38]].map(([c,d])=>{cyl(.24,.27,.1,mat('#20283a'),[x+d,-1.92,1.12],scene);return cyl(.19,.19,.12,mat(c,{emissive:c,emissiveIntensity:.35}),[x+d,-1.84,1.12],scene)});
 const S=new THREE.Group();S.position.set(x,1.3,-1.4);scene.add(S);box(2.2,1.36,.2,.08,mat('#10182a',{roughness:.4}),null,S);const m=new THREE.MeshBasicMaterial({map:TX.q,toneMapped:false});const q=mesh(new THREE.PlaneGeometry(2.02,1.18),m,[0,0,.11],S);q.castShadow=false;return{p,bt,S,m,x}};
const M=pl(-1.32,{color:'#ffd23f',skin:'#a9714c',hair:'#191319',style:1},'#d9465a'),L=pl(1.32,{color:'#7ad0ff',skin:'#f0c39c',hair:'#8a4b22',style:2},'#3b6fe0');
// the money
const CASE=new THREE.Group();scene.add(CASE);{const g=mat('#3fae6a',{roughness:.7}),b=mat('#f4f0dc');for(let i=0;i<10;i++){const r=new THREE.Group();r.position.set((i%2-.5)*.62,.09+Math.floor(i/2)*.17,0);r.rotation.y=(i*37%7-3)*.02;CASE.add(r);box(.56,.15,.9,.02,g,null,r);box(.57,.155,.2,.01,b,null,r)}}
const lt=T.s+.75,mt=T.t+.02,faint=T.e+.75,conf=confetti(scene);
music('tense',0,T.b,.85);music('funk',T.b,T.m,.85);music('think',T.m,E.q,.85);music('tense',E.q,T.r,.95);music('think',T.r,T.s,.85);music('tense',T.s,mt,.9);music('win',mt,T.w,.8);music('chill',T.w,TL.dur,.85);
sfx(.1,'reveal',.35);sfx(T.a+1.0,'buzz',.3,-.3);sfx(T.b,'whoosh',.35);sfx(T.b+.3,'coin',.5);sfx(T.c+.2,'ding',.35);sfx(T.c+1.55,'buzz',.35);sfx(T.d+.6,'droop',.4);sfx(T.m+.6,'buzz',.3,-.3);sfx(T.m+1.5,'coin',.35,.2);ticks(E.q+.15,3);sfx(T.r+.9,'droop',.35);sfx(T.r+2.0,'ding',.35);sfx(lt-.12,'click',.5,.3);sfx(lt,'ding',.55,.3);sfx(T.s+1.1,'whoosh',.25,-.3);sfx(mt,'reveal',.55,-.3);sfx(mt+.05,'ding',.55,-.3);sfx(mt+.2,'crowd',.45);sfx(T.w+.3,'pop',.3);sfx(faint,'fall',.35,.3);sfx(faint+.35,'thud',.5,.3);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,290,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));
 const pill=(s,X,Y,bg,k,z=60)=>{if(k<=0)return;c.save();c.translate(X,Y);c.scale(k,k);c.font=z+'px Lilita';const w=c.measureText(s).width+56;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-54,w+16,108,36);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-46,w,92,30);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 const G='#16a65f',R='#e2374d',row=(y,A,B,x,z,k,k2=k)=>{pill(A,150,y,A==='SPLIT'?G:R,k,50);pill(B,390,y,B==='SPLIT'?G:R,k,50);if(k>0)text('=',545,y,70,'#fff',k);if(k2>0){text(x,680,y,70,x==='$0'?'#ff9aa6':'#ffd23f',k2);text(z,915,y,70,z==='$0'?'#ff9aa6':'#ffd23f',k2)}};
 if(t>T.c&&t<T.m-.1){text('MIA',150,1455,56,'#fff',a(T.c));text('LEO',390,1455,56,'#fff',a(T.c));text('MIA',680,1455,56,'#fff',a(T.c));text('LEO',915,1455,56,'#fff',a(T.c));row(1550,'SPLIT','SPLIT','$500','$500',a(T.c+.2));row(1672,'STEAL','SPLIT','$1000','$0',a(T.c+1.55));row(1794,'STEAL','STEAL','$0','$0',a(T.d+.4))}
 if(t>T.q+.15&&t<T.r-.05){pill('SPLIT',310,1690,G,a(T.q+.3),92);pill('STEAL',770,1690,R,a(T.q+.65),92)}
 if(t>T.r&&t<T.s-.1){text('SHE STEALS',540,1455,64,'#fff',a(T.r));row(1580,'STEAL','STEAL','$0','$0',a(T.r+.5));row(1720,'STEAL','SPLIT','$500*','$500*',a(T.r+1.9));text('* IF SHE SHARES',540,1835,48,'#fff',a(T.r+2.1))}
 if(t>mt+.3&&t<T.w)text('$500 EACH',540,1660,140,'#ffd23f',a(mt+.3))};
K.expose(t=>{const hot=t<T.b?1:0;L.m.map=t>lt?TX.split:TX.q;M.m.map=t>mt?TX.split:(t<T.b&&t>T.a+.9||t>T.m+.55&&t<T.q)?TX.steal:TX.q;
 for(const[s,t0]of[[M.S,mt],[L.S,lt]]){const u=t-t0;s.scale.setScalar(u>0&&u<.35?1+.18*Math.sin(u/.35*Math.PI):1);s.rotation.x=.06}
 CASE.position.set(0,-3.36+(t<T.b+.3&&t>T.b-.1?(1-ease.out(seg(t,T.b,T.b+.3)))*4:0),1.5);CASE.visible=t>T.b;CASE.rotation.y=.35+t*.25;
 const mtalk=talk(t,'a','m'),ltalk=talk(t,'e'),glee=t>mt&&t<T.w;
 M.p.set({t,seed:.5,talk:mtalk,look:t<T.b?[0,.05]:t>T.m-.1&&t<T.q?[.9,0]:t>mt-.5&&t<T.e?[.7,.1]:[.2,.1],mood:t<T.b||t>T.m&&t<T.r?1:1,open:t<T.b?.75:1,arms:t<T.b?[.3,.3]:t>T.m+1.4&&t<T.q?[.3,1.9]:glee?[2.5,2.5]:[.4,.4],turn:t<T.b?0:t>T.m-.1&&t<T.q||t>mt?.45:.1,mw:t<T.b?1.5:1.1,mh:glee?1.1:undefined});
 const sink=ease.io(seg(t,faint,faint+.4));L.p.g.position.y=-2.75-sink*1.5;
 L.p.set({t,seed:1.6,talk:ltalk,look:t<T.b?[-.9,0]:t>T.q&&t<T.r?[Math.sin(t*4)*.8,-.4]:t>T.m&&t<T.q?[-.9,0]:t>T.s&&t<lt+.3?[0,-.6]:t>lt&&t<T.w?[-.8,.7]:t>T.e?[0,.1]:[-.4,.1],mood:t>T.m&&t<mt+.2||t>T.e?2:1,open:t>mt&&t<mt+1.4?1.45:t>T.e+.7?.6:t>T.q&&t<T.r?1.2:1,arms:t>lt-.35&&t<lt+.15?[1.0,.4]:glee?[2.6,2.6]:t>T.e?[2.3,2.3]:t>T.q&&t<T.r?[.4,2.4]:[.4,.4],turn:t>T.m&&t<T.q?-.4:0,mh:glee?1.6:undefined,nod:t>T.e?.1:0});
 M.bt[1].position.y=-1.84-(t>T.a+.9&&t<T.a+1.2?.05:0);L.bt[0].position.y=-1.84-(t>lt-.14&&t<lt+.1?.06:0);
 conf(t>mt+.1&&t<T.e?t-mt-.1:-1,[0,.6,.5]);
 const v=kf(t,[[0,[-1.2,-.1,8.2]],[T.b-.05,[-1.2,-.05,7.7]],[T.b+.4,[0,-.5,12.8]],[T.c-.1,[0,-.5,12.5]],[T.c+.4,[0,-1.5,13.9]],[T.m-.2,[0,-1.5,13.7]],[T.m+.2,[-1.0,-.5,9.3]],[T.q-.1,[-.9,-.5,9.0]],[T.q+.35,[.85,-.7,9.3]],[T.r-.1,[.85,-.7,8.8]],[T.r+.35,[0,-1.5,13.7]],[T.s-.1,[0,-1.5,13.5]],[T.s+.35,[.8,-.3,10]],[lt+.7,[.8,-.3,9.7]],[mt-.1,[-.8,-.3,9.7]],[mt+.5,[0,-.6,12]],[T.w,[0,-.6,11.7]],[T.e-.1,[0,-.5,11.3]],[T.e+.35,[.9,-.2,9]],[TL.dur,[.9,-.2,8.6]]]);
 cam.position.set(v[0]*1.0,v[1]+.7,v[2]);cam.lookAt(v[0],v[1]+.55,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
