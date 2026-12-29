import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,shake,tex} from './kit7.js';
import TL from '../tl/laser.json';
const K=scene7(TL,{env:.3,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#0d1f3c');const key=sun([-4,9,9],1.7,'#e8f0ff',8);scene.add(new THREE.HemisphereLight('#cfe0ff','#1a2c55',.65));
{const w=mesh(new THREE.PlaneGeometry(16,18),mat('#fff',{roughness:.9,map:tex(1024,1152,(c,W,H)=>{c.fillStyle='#1d3a6e';c.fillRect(0,0,W,H);c.strokeStyle='#2a4d8c';c.lineWidth=3;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,H);c.stroke()}for(let i=0;i<=18;i++){c.beginPath();c.moveTo(0,i*64);c.lineTo(W,i*64);c.stroke()}})}),[0,1,-.6],scene);w.castShadow=false}
box(9,.3,3,.06,mat('#d28b4c',{roughness:.5}),[0,-2.75,.9],scene);
const L=-1.7,WX=-.15,RX=1.15,BY=-1.95,MY=0,TY=2.65,Z=.25;
const frame=mat('#ffb02e',{roughness:.35});
// a mirror or a window in the same frame. s=+1 leans like "/", s=-1 like "\"
const pane=(x,y,s,win)=>{const g=new THREE.Group();g.position.set(x,y,Z);scene.add(g);cyl(.13,.13,.5,mat('#8a96b8',{metalness:.5,roughness:.3}),[0,0,-.4],g).rotation.x=Math.PI/2;const r=new THREE.Group();g.add(r);r.rotation.z=s*Math.PI/4;
 for(const k of[-1,1])box(.12,.16,.62,.04,frame,[k*.55,0,0],r);box(1.1,.07,.1,.03,frame,[0,0,-.27],r);
 if(win){const m=new THREE.MeshPhysicalMaterial({color:'#d8f3ff',transparent:true,opacity:.2,roughness:.05,depthWrite:false});box(1.0,.05,.5,.01,m,null,r).castShadow=false;const cu=mat('#ff5a72',{roughness:.8});for(const k of[-1,1]){const q=box(.3,.17,.12,.04,cu,[k*.34,0,.27],r);q.rotation.y=k*.2}box(1.04,.04,.05,.01,mat('#fff'),[0,.0,.33],r);box(.035,.05,.5,.01,mat('#fff'),[0,0,0],r)}
 else{box(1.0,.09,.56,.02,new THREE.MeshStandardMaterial({color:'#dcebff',metalness:.95,roughness:.12,emissive:'#7fb4ff',emissiveIntensity:.35}),null,r);for(const k of[-.25,.12])box(.06,.1,.565,.01,mat('#ffffff'),[k,0,.003],r)}return{g,r}};
const M1=pane(L,MY,1),W1=pane(WX,MY,-1,1),M2=pane(RX,MY,1),M3=pane(RX,TY,-1),DX=pane(-.75,1.35,1);
// emitter with a big button
{const g=new THREE.Group();g.position.set(L,BY-.35,Z);scene.add(g);box(.95,.62,.8,.1,mat('#5b6cff',{roughness:.4}),null,g);cyl(.17,.22,.3,mat('#d5dcf5',{metalness:.5,roughness:.3}),[0,.44,0],g)}
const btn=cyl(.23,.23,.16,new THREE.MeshStandardMaterial({color:'#ff3b4a',emissive:'#ff2030',emissiveIntensity:.35,roughness:.4}),[L,BY-.35,Z+.44],scene);btn.rotation.x=Math.PI/2;
const gold=mat('#ffc93a',{metalness:.6,roughness:.25});const bell=(x,y,ch)=>{const g=new THREE.Group();g.position.set(x,y,Z);scene.add(g);const p=[[0,.42],[.1,.42],[.2,.34],[.25,.12],[.3,-.1],[.4,-.22],[.42,-.28]].map(q=>new THREE.Vector2(...q));const b=mesh(new THREE.LatheGeometry(p,36),new THREE.MeshStandardMaterial({color:'#ffc93a',metalness:.55,roughness:.28,side:THREE.DoubleSide,emissive:'#ffb000',emissiveIntensity:0}),null,g);sph(.1,gold,[0,-.3,0],g);sph(.07,gold,[0,.46,0],g);return{g,b,ch,x,y}};
const BB=bell(-1.7,TY,'B'),BA=bell(2.2,TY-.02,'A'),BC=bell(WX,-1.75,'C');
// the cat
const CT=new THREE.Group();CT.position.set(1.55,-2.6,.95);scene.add(CT);const cm=mat('#f08a3a',{roughness:.8}),cl=mat('#fff1df',{roughness:.8}),dk=mat('#d96f22',{roughness:.8});{const b=sph(.62,cm,[.1,.42,0],CT);b.scale.set(1.35,.8,.95);const t=mesh(new THREE.TorusGeometry(.5,.11,12,30,2.6),cm,[.35,.16,.45],CT);t.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const s=box(.09,.06,.75,.02,dk,[.15+i*.24,.9-i*.07,0],CT);s.rotation.z=-i*.22}}
const CH=new THREE.Group();CH.position.set(-.62,.55,.3);CT.add(CH);sph(.4,cm,null,CH).scale.set(1.12,.95,.95);for(const k of[-1,1]){const e=mesh(new THREE.ConeGeometry(.15,.27,4),cm,[k*.26,.38,0],CH);e.rotation.z=-k*.25;for(let j=0;j<2;j++){const w=cyl(.009,.009,.34,mat('#fff'),[k*.36,-.1+j*.08,.32],CH);w.rotation.z=Math.PI/2+k*(j?.2:-.05);w.castShadow=false}}const sn=sph(.15,cl,[0,-.1,.32],CH);sn.scale.set(1.25,.8,.7);sph(.045,mat('#e2506a'),[0,-.04,.435],CH);
const eyeW=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.16,.09,.335);CH.add(g);const w=sph(.095,mat('#e8ffd9'),null,g);w.scale.z=.5;const p=sph(.055,mat('#14121f'),[0,0,.045],g);p.scale.set(.6,1.2,.5);return g}),lid=[-1,1].map(k=>{const l=mesh(new THREE.TorusGeometry(.08,.016,8,20,Math.PI),mat('#6b3512'),[k*.16,.1,.37],CH);l.rotation.z=Math.PI;l.castShadow=false;return l});
// beam
const seg3=(col)=>{const a=mesh(new THREE.CylinderGeometry(.045,.045,1,12),new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}),null,scene),b=mesh(new THREE.CylinderGeometry(.12,.12,1,14),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6,toneMapped:false,depthWrite:false}),null,scene);a.castShadow=b.castShadow=false;return{set(p,q){const d=Math.hypot(q[0]-p[0],q[1]-p[1]);for(const m of[a,b]){m.visible=d>.01;m.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,Z);m.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0])-Math.PI/2;m.scale.y=Math.max(d,.01)}},off(){a.visible=b.visible=false}}};
const GS=[...Array(5)].map(()=>seg3('#2dff9a')),RS=[...Array(3)].map(()=>seg3('#ff4a4a'));const tip=sph(.15,new THREE.MeshBasicMaterial({color:'#eafff4',toneMapped:false}),null,scene);tip.castShadow=false;
const PA=[[L,BY+.25],[L,MY],[RX,MY],[RX,TY],[-1.7+.4,TY]],PC=[[WX,MY],[WX,-1.35]];const plen=P=>P.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-P[i][0],q[1]-P[i][1]),0);
const run=(S,P,d)=>{let e=P[0];S.forEach((s,i)=>{if(i>=P.length-1||d<=0){s.off();return}const p=P[i],q=P[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=clamp(d/l);if(d>0){e=[lerp(p[0],q[0],u),lerp(p[1],q[1],u)];s.set(p,e)}else s.off();d-=l});return e};
const l1=MY-BY-.25,l2=RX-L,l3=TY-MY,l4=RX+1.3,LA=l1+l2+l3+l4;const fr=T.r-.12,hit=fr+.55,rs=T.f-.1,g2=T.g+1.95,cs=T.h+.95,tr=T.e+.35;
const dist=t=>{if(t<.75)return l1*ease.io(seg(t,.12,.6));if(t<fr)return 0;if(t<rs)return LA*seg(t,fr,hit);if(t<T.h-.1)return kf(t,[[rs+.05,[0]],[T.f+.35,[l1]],[T.f+.75,[l1]],[T.f+1.25,[l1+WX-L-.1]],[T.f+1.95,[l1+l2]],[T.g+.05,[l1+l2]],[T.g+.6,[l1+l2+l3]],[T.g+.95,[l1+l2+l3]],[g2-.35,[LA]]],x=>x)[0];return 0};
const rings=[hit,g2-.35],swing=(t,t0)=>t<t0?0:Math.sin((t-t0)*22)*.5*Math.exp(-(t-t0)*2);
music('chill',0,E.q,.85);music('tense',E.q,fr,.95);music('win',T.r,rs,.75);music('think',rs,T.e-.1,.85);music('chill',T.e-.1,TL.dur,.85);
sfx(.1,'whoosh',.3,-.3);sfx(T.b+.25,'click',.5,-.4);for(let i=0;i<4;i++)sfx(T.c+.5+i*.18,'pop',.28,(i-1.5)*.2,i);sfx(T.d+1.3,'ding',.25);ticks(E.q+.15,5);sfx(fr-.02,'click',.5,-.4);sfx(fr+.02,'whoosh',.5);sfx(hit,'ding',.7,-.3);sfx(hit+.12,'ding',.45,-.3);sfx(T.f+.35,'pop',.35,-.4);sfx(T.f+1.95,'pop',.35,.3,1);sfx(T.g+.6,'pop',.35,.3,2);sfx(g2-.35,'ding',.6,-.3);sfx(cs+.45,'buzz',.35);sfx(tr,'click',.45,.3);sfx(tr+.1,'whoosh',.3,.3);sfx(E.e+.4,'pop',.35);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,5,540,290,text,112);const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));
 [BA,BB,BC].forEach((b,i)=>{const k=a(.25+i*.12);if(!k)return;const q=K.project(V(b.x,b.y-(b===BC?0:.62),Z+.2));const X=q[0]+(b===BC?92:0),Y=q[1]+(b===BC?0:14),ok=b===BB&&t>hit&&t<T.h-.1,bad=b===BC&&t>cs+.4&&t<T.e-.1;c.save();c.fillStyle='#14121f';c.beginPath();c.arc(X,Y,52*k,0,7);c.fill();c.fillStyle=ok?'#35d07a':bad?'#ff4b4b':'#ffd23f';c.beginPath();c.arc(X,Y,44*k,0,7);c.fill();c.fillStyle=ok||bad?'#fff':'#14121f';c.font='64px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(b.ch,X,Y+4);c.restore()});
 if(t>T.f+1.1&&t<T.g-.05){const q=K.project(V(WX,MY,Z));text('WINDOW',q[0]+10,q[1]-95,66,'#9fe8ff',a(T.f+1.1))}
 if(t>T.a+.9&&t<T.d||t>T.q&&t<fr){const q=K.project(V(1.05,-1.4,1.2));const w=Math.sin(t*2)*8;text('z',q[0],q[1]+w,60,'#bcd0ff');text('Z',q[0]+48,q[1]-46+w,80,'#bcd0ff')}
};
K.expose(t=>{const d=dist(t),on=d>0;const e=run(GS,PA,d);tip.visible=on&&d<LA-.01;tip.position.set(e[0],e[1],Z);tip.scale.setScalar(1+.25*Math.sin(t*60));
 const dc=t>T.h+.1&&t<T.e-.15?ease.io(seg(t,cs-.1,cs+.4))*plen(PC):0;if(t>T.h+.1&&t<T.e-.15){run(GS,[PA[0],PA[1],[WX,MY]],99);run(RS,PC,dc);GS[2].off();GS[3].off()}else RS.forEach(s=>s.off());
 BB.g.rotation.z=rings.reduce((s,r)=>s+(t>r&&t<r+2?swing(t,r):0),0);BB.b.material.emissiveIntensity=rings.some(r=>t>r&&t<r+1.4)?.55:0;BA.g.rotation.z=0;
 btn.position.z=Z+(t<.7||(t>T.b+.2&&t<T.b+.5)||(t>fr-.05&&t<T.e-.15)?.36:.44);
 M3.r.rotation.z=-Math.PI/4+ease.back(seg(t,tr,tr+.45))*Math.PI/2;
 const awake=t>hit+.15&&t<hit+1.5?1:t>g2-.2&&t<g2+.8?.6:t>E.e+.4?1:0;const o=clamp(awake);eyeW.forEach((g,i)=>{const k=i===1&&t>E.e+.3?0:o;g.visible=k>.1;g.scale.y=Math.max(.05,k);lid[i].visible=k<=.1});CH.rotation.set(0,awake?-.25:0,awake?0:.12+Math.sin(t*1.6)*.02);CH.position.y=.55+(awake?.12:Math.sin(t*1.6)*.025);
 const v=kf(t,[[0,[-.55,-.6,8.6]],[.7,[-.5,-.4,9.4]],[1.4,[.15,.7,12.2]],[T.b,[.15,.7,12]],[T.b+.3,[.05,.5,11.4]],[T.c,[.15,.75,11.9]],[T.d+.3,[.15,.75,11.7]],[T.q,[.2,.75,11.6]],[fr-.1,[.2,.75,11.2]],[hit+.2,[.2,.75,11.7]],[T.r+1.2,[.45,.3,10.8]],[rs,[.2,.75,11.6]],[T.h,[.2,.75,11.5]],[T.h+.6,[.2,.6,11.5]],[T.e-.2,[.2,.6,11.4]],[T.e+.4,[.35,.95,11.2]],[TL.dur,[.35,.75,11.5]]]);
 cam.position.set(v[0]+.5,v[1]+.65,v[2]);cam.lookAt(v[0],v[1]+.35,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
