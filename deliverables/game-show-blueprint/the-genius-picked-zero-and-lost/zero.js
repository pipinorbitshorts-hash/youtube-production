import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,shake,tex,person,confetti} from './kit7.js';
import TL from '../tl/zero.json';
const K=scene7(TL,{env:.34,exposure:1.0}),{scene,cam,sun,T,E,talk}=K;
scene.background=new THREE.Color('#1b1440');const key=sun([-4,9,10],2.0,'#fff0d8',9);scene.add(new THREE.HemisphereLight('#dcd2ff','#2c2360',.65));
mesh(new THREE.PlaneGeometry(26,24),mat('#33287a',{roughness:.9}),[0,3,-3.4],scene);const fl=mesh(new THREE.PlaneGeometry(26,16),mat('#241b5c',{roughness:.45}),[0,-3.25,1],scene);fl.rotation.x=-Math.PI/2;
for(let i=0;i<9;i++){const a=(i-4)*.34,b=box(.16,9,.05,.02,mat(i%2?'#4a3aa8':'#ff5f8f'),[Math.sin(a)*6.2,3+Math.cos(a)*1.0,-3.3],scene);b.rotation.z=-a;b.castShadow=false}
// a ruler from 0 to 100 stands behind the players: height on it is the number
const Y0=-.35,YU=.043,yv=n=>Y0+n*YU;// 0..100 -> units
box(5.35,4.75,.12,.1,mat('#fff6e2',{roughness:.7}),[0,1.8,-1.55],scene);
const grid=mesh(new THREE.PlaneGeometry(5.2,4.6),new THREE.MeshBasicMaterial({toneMapped:false,map:tex(1040,920,(c,w,h)=>{c.fillStyle='#fff3da';c.fillRect(0,0,w,h);for(let n=0;n<=100;n+=10){const y=(1.8+2.3-yv(n))/4.6*h;c.fillStyle=n%50?'#e3d2b0':'#b79d72';c.fillRect(78,y-2,w-90,n%50?4:7);c.fillStyle='#6b5530';c.font=(n%50?30:44)+'px Lilita';c.textAlign='right';c.textBaseline='middle';if(n%20===0||n===50)c.fillText(n,66,y+2)}})}),[0,1.8,-1.485],scene);grid.castShadow=false;
const N=[50,45,33,22,0],C=['#ff7a59','#4aa8ff','#ffc233','#46c98a','#8a6bff'],X=i=>-1.88+i*.98;
const P=[['#f2bd97','#3a2418',2],['#8a5a3c','#191319',0],['#d99a72','#7a4a24',3],['#f4c8a4','#b5482a',1],['#f0c39c','#d9dbe2',0]].map(([skin,hair,style],i)=>{const p=person({color:C[i],skin,hair,style});scene.add(p.g);p.g.position.set(X(i)+.1,-3.25,.3);p.g.scale.setScalar(.7);if(i===4){const g=mat('#20242e',{roughness:.3});for(const s of[-1,1]){const r=mesh(new THREE.TorusGeometry(.17,.03,10,30),g,[s*.21,.05,.56],p.head);r.castShadow=false}box(.1,.03,.03,.01,g,[0,.06,.6],p.head)}return p});
const face2=(n,col)=>tex(256,256,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='150px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(n,w/2,h/2+10)});
// each pick is a coloured block that slides up its own column to its number
const tok=N.map((n,i)=>{const g=new THREE.Group();scene.add(g);box(.72,.5,.3,.09,mat(C[i],{roughness:.4}),null,g);const m=mesh(new THREE.PlaneGeometry(.62,.44),new THREE.MeshBasicMaterial({toneMapped:false,transparent:true,map:tex(310,220,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fff';c.strokeStyle='#14121f';c.lineWidth=22;c.lineJoin='round';c.font='190px Lilita';c.textAlign='center';c.textBaseline='middle';c.strokeText(n,w/2,h/2+12);c.fillText(n,w/2,h/2+12)})}),[0,0,.16],g);m.castShadow=false;const st=box(.16,1,.06,.02,mat(C[i]),null,scene);return{g,st}});
const bar=(col)=>{const b=mesh(new THREE.BoxGeometry(4.75,.06,.06),new THREE.MeshBasicMaterial({color:col,toneMapped:false}),[.17,0,-1.4],scene);b.castShadow=false;return b};const av=bar('#ff3f5f'),tg=bar('#12b765');
const conf=confetti(scene);const re=E.a+.2,ap=[T.d+.05,T.d+.55,T.d+1.12,T.d+1.68,T.z+.15],rs=T.e-.1;
music('win',0,re,.75);music('funk',re,T.d,.85);music('run',T.d,T.q,.85);music('tense',T.q,T.r,.95);music('think',T.r,T.w,.85);music('win',T.w,T.p,.85);music('funk',T.p,TL.dur,.85);
sfx(.1,'crowd',.35);sfx(1.35,'droop',.4);sfx(re,'whoosh',.35);ap.forEach((x,i)=>sfx(x,'coin',.45,(i-2)*.2));ticks(E.q+.15,3);sfx(T.r+.1,'whoosh',.4);sfx(T.r+.7,'ding',.4);sfx(T.r+2.0,'reveal',.45);sfx(T.w,'crowd',.45);sfx(T.w+.05,'ding',.5);sfx(T.x+.3,'pop',.3);sfx(T.e+1.0,'boing',.4);sfx(E.e+.15,'crowd',.3);
window.hud=(c,t,text)=>{countdown(c,t,E.q+.15,3,540,300,text,118);const at=(x,y,z=-1)=>K.project(V(x,y,z)),a=t0=>t<t0?0:ease.back(clamp((t-t0)/.22));
 if(t>T.c+.7&&t<T.d-.1)text('AVERAGE × 2/3',540,1770,96,'#5ff0a0',a(T.c+.7));
 if(t>T.r+.7&&t<T.m){const q=at(1.7,yv(30));text('AVERAGE 30',760,q[1]-46,62,'#ff5a72',a(T.r+.7))}
 if(t>T.r+2.05&&t<T.m){const q=at(-1,yv(20));text('TARGET 20',300,q[1]+48,66,'#17a45f',a(T.r+2.05))}
 if(t>T.w+.05&&t<T.p){text('OFF BY 2',540,1770,110,'#5ff0a0',a(T.w+.05))}
 if(t>T.p&&t<T.m){text('ZED: OFF BY 20',540,1770,96,'#ff7a8a',a(T.p+.2))}
 if(t>T.m+1.1&&t<rs)text('22 WAS ENOUGH',540,1770,92,'#ffd23f',a(T.m+1.1))};
K.expose(t=>{const hook=t<re,end=t>rs;
 N.forEach((n,i)=>{const{g,st}=tok[i];let k=hook?1:t<ap[i]?0:ease.back(clamp((t-ap[i])/.4));let v=n*k;if(end)k=i===4&&t>T.e+.95?ease.back(clamp((t-T.e-.95)/.3)):0,v=n*k;g.visible=k>0;st.visible=k>0&&n>0;const y=yv(v);const w=i===3&&t>T.w&&t<T.p;g.position.set(X(i)+.1,y,-1.2+(w?.3:0));g.scale.setScalar((n===0?Math.max(.01,k):1)*(w?1.25+.08*Math.sin(t*10):1));st.scale.y=Math.max(.01,y-Y0);st.position.set(X(i)+.1,(y+Y0)/2,-1.35)});
 const ak=ease.io(seg(t,T.r+.1,T.r+.7)),tk=ease.io(seg(t,T.r+1.45,T.r+2.05));av.visible=!hook&&ak>0&&t<T.m;av.position.y=yv(lerp(100,30,ak));tg.visible=(tk>0&&t<T.m);tg.position.y=yv(lerp(30,20,tk));
 P.forEach((p,i)=>{const z=i===4,win=i===3&&t>T.w&&t<T.p,tk=z?talk(t,'z','p','e'):0,jump=!hook&&Math.abs(t-ap[i]-.15)<.25;
  let o={t,seed:.4+i,talk:tk,look:[Math.sin(t*.8+i*2)*.4,.15],mood:1,arms:[.25,.25],turn:0};
  if(hook)o={...o,look:z?(t<1.35?[0,.1]:[-.7,.3]):[clamp((3-i)*.5,-.8,.8),.2],mood:z?(t<1.35?1:2):i===3?1:0,arms:z&&t<1.35?[1.3,1.3]:i===3&&t>1.2?[2.5,2.5]:[.25,.25],mh:z&&t>1.35?.9:undefined};
  if(t>T.d-.1&&t<T.q)o={...o,arms:jump?[2.4,.3]:[.25,.25],look:[0,.7]};if(z&&t>T.z-.1&&t<T.q)o={...o,look:[0,.05],mood:-1,arms:[.9,.9]};
  if(t>T.r&&t<T.w)o={...o,look:[0,.8]};if(win)o={...o,arms:[2.5,2.5],mood:1,open:1.2,mh:1.2};if(z&&t>T.w&&t<T.p)o={...o,look:[-.8,.4],mood:2,open:1.35,mh:.8};
  if(z&&t>T.p&&t<T.x)o={...o,look:[-.3,.1],mood:-1,arms:[1.4,1.4]};if(!z&&t>T.p&&t<T.m)o={...o,look:[.8,.05],mood:0};if(z&&t>T.x&&t<rs)o={...o,look:[Math.sin(t*2)*.6,-.1],mood:2};
  if(end)o={...o,look:z?[0,.1]:[.8,.1],mood:z?-1:2,open:z?1:1.25,arms:z?[.4,t>T.e+.9?2.4:.4]:[.25,.25],nod:!z&&t>E.e+.1?.3:0};
  p.set(o);p.g.position.y=-3.25+(win?Math.abs(Math.sin(t*8))*.22:0)});
 conf(hook?t-.05:t>T.w&&t<T.p+1?t-T.w:-1,[X(3),-.6,1]);
 const v=kf(t,[[0,[.95,-1.0,8.2]],[1.2,[.95,-1.0,8.0]],[1.5,[1.35,-1.2,6.8]],[re-.05,[1.35,-1.2,6.6]],[re+.4,[0,-.15,13.2]],[T.d,[0,-.1,12.6]],[T.z-.05,[0,-.1,12.3]],[T.z+.3,[1.3,-.9,8.6]],[T.q-.1,[1.3,-.9,8.4]],[T.q+.35,[0,-.1,12.8]],[T.r,[0,-.1,12.5]],[T.r+2.2,[0,-.15,11.9]],[T.w+.3,[.35,-.4,10.8]],[T.p,[.4,-.4,10.6]],[T.p+.3,[1.1,-1.0,8.6]],[T.m-.1,[1.1,-1.0,8.4]],[T.m+.4,[0,-.15,12.4]],[rs,[0,-.15,12.1]],[rs+.35,[1.2,-1.0,8.6]],[TL.dur,[1.2,-1.0,8.2]]]);
 cam.position.set(v[0],v[1]+.35,v[2]);cam.lookAt(v[0],v[1]+.45,0);cam.fov=43;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
