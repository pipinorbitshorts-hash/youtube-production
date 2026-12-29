import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,rng,kf,clamp,lerp,ease,shake,tex,person} from './kit7.js';
import TL from '../tl/shade.json';
const K=scene7(TL,{env:.32,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#0f3f4a');const key=sun([-4,8,9],2.0,'#fff0d8',7);scene.add(new THREE.HemisphereLight('#c8fff4','#1d4a55',.6));
mesh(new THREE.PlaneGeometry(18,18),mat('#177a80',{roughness:.9}),[0,2,-3],scene);const fl=mesh(new THREE.PlaneGeometry(18,14),mat('#0e4a55',{roughness:.6}),[0,-3.2,0],scene);fl.rotation.x=-Math.PI/2;
for(let i=0;i<7;i++){const r=mesh(new THREE.TorusGeometry(1.6+i*.95,.05,8,80),mat('#1f8f92'),[0,1.4,-2.95],scene);r.castShadow=false}
// board
const BZ=-.9;box(4.75,4.15,.25,.18,mat('#ff8a3d',{roughness:.4}),[0,1.2,BZ-.12],scene);box(4.4,3.8,.12,.1,mat('#fff8e6',{roughness:.7}),[0,1.2,BZ+.02],scene);
const Z=BZ+.1;const wall=scene.children.find(o=>o.geometry?.type==='PlaneGeometry').material;
// checkerboard picture: light squares are 200, dark ones 120, and the shadow multiplies by 0.6, so a light square in shadow is exactly 120
const SQ=200,CN=5,cv=document.createElement('canvas');cv.width=cv.height=1000;const cx=cv.getContext('2d'),ct=new THREE.CanvasTexture(cv);ct.colorSpace=THREE.SRGBColorSpace;ct.generateMipmaps=false;ct.minFilter=THREE.LinearFilter;const pic=mesh(new THREE.PlaneGeometry(3.62,3.62),new THREE.MeshBasicMaterial({map:ct,toneMapped:false,fog:false}),[0,1.2,Z],scene);pic.castShadow=pic.receiveShadow=false;
const A0=[1,0],B0=[1,3];// A is a dark square in the light, B is a light square in the shadow
const base=document.createElement('canvas');base.width=base.height=1000;{const c=base.getContext('2d');for(let y=0;y<CN;y++)for(let x=0;x<CN;x++){c.fillStyle=(x+y)%2?'rgb(200,200,200)':'rgb(120,120,120)';c.fillStyle=((x+y)%2)===((A0[0]+A0[1])%2)?'rgb(120,120,120)':'rgb(200,200,200)';c.fillRect(x*SQ,y*SQ,SQ,SQ)}
 if(((B0[0]+B0[1])%2)===((A0[0]+A0[1])%2))throw 'B must be light';
 c.globalCompositeOperation='multiply';c.filter='blur(16px)';c.fillStyle='rgb(153,153,153)';c.beginPath();c.moveTo(1100,330);c.lineTo(700,360);c.lineTo(330,470);c.lineTo(110,540);c.lineTo(110,880);c.lineTo(440,920);c.lineTo(760,760);c.lineTo(1100,700);c.closePath();c.fill();c.filter='none';c.globalCompositeOperation='source-over';
 // the cylinder that throws the shadow
 const g=c.createLinearGradient(760,0,960,0);g.addColorStop(0,'#5fe08a');g.addColorStop(.35,'#2fae5c');g.addColorStop(1,'#13592f');c.fillStyle=g;c.beginPath();c.ellipse(860,640,100,38,0,0,Math.PI);c.lineTo(760,300);c.lineTo(960,300);c.closePath();c.fill();c.fillRect(760,300,200,340);c.fillStyle='#8af0ab';c.beginPath();c.ellipse(860,300,100,38,0,0,7);c.fill()}
const cen=q=>[(q[0]+.5)*SQ,(q[1]+.5)*SQ];
function draw(mask,bar,glow){cx.globalAlpha=1;cx.drawImage(base,0,0);if(glow>0){cx.strokeStyle='#ffd23f';cx.lineWidth=16;cx.globalAlpha=glow;cx.setLineDash([40,22]);cx.beginPath();cx.moveTo(1100,330);cx.lineTo(700,360);cx.lineTo(330,470);cx.lineTo(110,540);cx.lineTo(110,880);cx.lineTo(440,920);cx.lineTo(760,760);cx.lineTo(1100,700);cx.stroke();cx.setLineDash([]);cx.globalAlpha=1}
 if(mask>0){cx.fillStyle='#fff3d6';const h=1000*mask;cx.save();cx.beginPath();cx.rect(0,0,1000,h);for(const q of[A0,B0]){const x=q[0]*SQ+14,y=q[1]*SQ+14,w=SQ-28;cx.moveTo(x,y);cx.lineTo(x,y+w);cx.lineTo(x+w,y+w);cx.lineTo(x+w,y);cx.closePath()}cx.fill();cx.restore()}
 if(bar>0){const a=cen(A0),b=cen(B0);cx.strokeStyle='rgb(120,120,120)';cx.lineWidth=96;cx.lineCap='butt';cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(lerp(a[0],b[0],bar),lerp(a[1],b[1],bar));cx.stroke()}
 cx.fillStyle='#fff';cx.strokeStyle='#14121f';cx.lineWidth=14;cx.lineJoin='round';cx.font='92px Lilita';cx.textAlign='center';cx.textBaseline='middle';[[A0,'A',-62],[B0,'B',62]].forEach(([q,s2,o])=>{const p=cen(q);cx.strokeText(s2,p[0]+(bar>0?o:0),p[1]+6);cx.fillText(s2,p[0]+(bar>0?o:0),p[1]+6)});ct.needsUpdate=true}
const X=person({color:'#ff5a4a',skin:'#c68a5e',hair:'#1d1420',style:3}),B=person({color:'#7a5cff',skin:'#f4c8a4',hair:'#b5482a',style:1});for(const[p,x]of[[X,-1.12],[B,1.12]]){scene.add(p.g);p.g.position.set(x,-3.05,2.0);p.g.scale.setScalar(1.02)}
// Bea's glasses
for(const k of[-1,1]){const r=mesh(new THREE.TorusGeometry(.185,.022,10,32),mat('#22304a'),[k*.2,.07,.6],B.head);r.castShadow=false}cyl(.018,.018,.06,mat('#22304a'),[0,.09,.61],B.head).rotation.z=Math.PI/2;
box(5.2,.95,.8,.12,mat('#ff8a3d',{roughness:.4}),[0,-3.0,2.95],scene);
[['MAX',-1.12,'#ff8f80'],['BEA',1.12,'#c0b0ff']].forEach(([s,x,c])=>{const m=mesh(new THREE.PlaneGeometry(1.3,.48),new THREE.MeshBasicMaterial({transparent:true,map:tex(520,192,(g,w,h)=>{g.fillStyle='#0f2f3a';g.beginPath();g.roundRect(4,4,w-8,h-8,50);g.fill();g.fillStyle=c;g.font='130px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+8)})}),[x,-2.95,3.37],scene);m.castShadow=false});
const m0=T.r+.55,m1=E.w+.1,br=T.s+.55,b1=T.y-.15,en=T.e+.75;
music('think',0,E.q,.9);music('tense',E.q,T.r,.95);music('funk',T.r,T.y,.8);music('calm',T.y,T.e,.85);music('funk',T.e,TL.dur,.85);
sfx(.05,'thud',.55);sfx(T.b+.05,'pop',.35);sfx(T.b+.6,'pop',.35,0,3);ticks(E.q+.15,3);sfx(m0,'whoosh',.55);sfx(m0+.6,'reveal',.5);sfx(m1,'whoosh',.45);sfx(br,'ratchet',.4,0,1.1);sfx(br+1.15,'ding',.5);sfx(b1,'whoosh',.35);sfx(T.y+.6,'pop',.35);sfx(en,'splash',.5,-.2);sfx(en+.35,'droop',.4);
window.hud=(c,t,text)=>{const P=(q)=>K.project(V(-1.81+(q[0]+.5)*.724,1.2+1.81-(q[1]+.5)*.724,Z));
 countdown(c,t,E.q+.15,3,540,285,text,118);const ring=(q,t0,t1)=>{const a=ease.out(clamp((t-t0)/.3));if(t<t0||t>t1)return;const[x,y]=P(q);c.save();c.lineWidth=13;c.strokeStyle='#ffd23f';c.beginPath();c.arc(x,y,112,-1.6,-1.6+6.3*a);c.stroke();c.restore()};ring(A0,T.b+.05,E.b+.2);ring(B0,T.b+.6,E.b+.2);
 const pill=(s,x,y,bg,a)=>{if(a<=0)return;c.save();c.translate(x,y);c.scale(a,a);c.font='58px Lilita';const w=c.measureText(s).width+64;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-54,w+16,108,36);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-46,w,92,30);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 const a=ease.back(clamp((t-T.q)/.25))*(t<T.r?1:1-clamp((t-T.r)/.2));if(t>T.q){pill('MAX: DIFFERENT',275,1650,'#e8483a',a);pill('BEA: SAME',800,1650,'#6d50f0',a)}
 if(t>m0+.6&&t<m1)text('SAME!',690,800,150,'#5ff0a0',ease.back(clamp((t-m0-.6)/.2)))};
const teal=new THREE.Color('#177a80'),grey=new THREE.Color('rgb(120,120,120)');const ro=new THREE.Group();scene.add(ro);cyl(.13,.13,.7,mat('#8a8a8a',{roughness:.9}),[0,.5,0],ro).rotation.z=Math.PI/2;cyl(.035,.035,.9,mat('#e8c46a'),[0,0,.05],ro);
K.expose(t=>{
 draw(t<m0?0:ease.io(seg(t,m0,m0+.55))*(1-ease.io(seg(t,m1,m1+.4))),t<br?0:ease.io(seg(t,br,br+1.1))*(t<b1?1:1-ease.io(seg(t,b1,b1+.4))),t>T.y+.5&&t<T.e?.55+.45*Math.sin(t*6):0);
 const gk=ease.io(seg(t,en,en+.5));wall.color.copy(teal).lerp(grey,gk);
 const xt=talk(t,'a','c','w','e'),bt=talk(t,'b','r','s'),up=[.1,.8],face2=t>T.b+1.2&&t<E.b+.1||t>T.c+.9&&t<E.c+.3||t>T.w-.05&&t<E.w+.1||t>T.e;const shock=t>m0+.5&&t<m1+.2||t>br+.8&&t<T.y;
 X.set({t,talk:xt,look:face2?[.9,.1]:up,mood:shock?2:t<T.r||t<T.y?-1:t>T.e?1:0,open:shock?1.4:1,turn:face2?.5:.15,nod:face2?0:-.12,seed:.6,mh:shock&&xt<.05?1.3:undefined,arms:t<E.a?[2.0,2.0]:t>T.e?[.3,2.5]:t>T.c&&t<E.c?[.3,1.6]:shock?[1.5,1.5]:[.25,.25]});X.b.rotation.x=0;X.g.position.y=-3.05+Math.abs(Math.sin(t*9))*xt*.1;
 ro.visible=t>T.e-.1;ro.position.set(-.35,-1.15+.12*Math.sin(t*9),2.15);ro.rotation.z=-.25;
 B.set({t,talk:bt,look:t>en+.3?[-.2,-.2]:face2?[-.9,.1]:up,mood:t>en+.2?-1:1,open:t>en+.4?.25:t>T.b&&t<E.c?.8:1,turn:face2?-.45:-.15,nod:t>en+.3?.25:face2?0:-.12,seed:1.4,arms:[.25,bt>.05?1.6+.2*Math.sin(t*7):.25]});B.g.position.set(1.12,-3.05,2.0);B.b.rotation.z=0;
 const p2=kf(t,[[0,[0,.4,11.0]],[.6,[0,.3,11.7]],[T.q-.1,[0,.35,11.5]],[T.q+.5,[0,.6,11]],[T.r,[0,.6,10.8]],[m0+.6,[0,.6,10.9]],[T.w,[0,.35,11.4]],[T.s,[0,.6,11]],[T.y,[0,.6,10.7]],[T.z,[0,.6,10.5]],[T.e-.1,[0,.5,10.8]],[T.e+.4,[0,.1,11.6]],[TL.dur,[0,.1,11.8]]]);
 cam.position.set(p2[0],p2[1]+.35,p2[2]);cam.lookAt(p2[0],p2[1]+.25,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
