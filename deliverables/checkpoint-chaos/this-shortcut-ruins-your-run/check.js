import {THREE,V,scene7,sfx,music,seg,mat,mesh,sph,box,cyl,face,kf,clamp,lerp,ease,rng,shake,tex,confetti,blink} from './kit7.js';
import TL from '../tl/check.json';
const K=scene7(TL,{env:.35,exposure:1.0}),{scene,cam,sun,T,E}=K;
scene.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5b3fd6');g.addColorStop(.55,'#3f8bea');g.addColorStop(1,'#9be8ff');c.fillStyle=g;c.fillRect(0,0,w,h)});scene.fog=new THREE.Fog('#5aa4f0',22,55);
const key=sun([-6,14,6],2.3,'#fff4dc',11);scene.add(new THREE.HemisphereLight('#dcecff','#5a55b0',.65));
const stud=(col)=>{const m=tex(256,256,(c,w,h)=>{const k=new THREE.Color(col);c.fillStyle='#'+k.getHexString();c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);c.fillStyle='rgba(0,0,0,.09)';for(let i=0;i<4;i++)c.fillRect(i*64+((i%2)*0),i%2?0:128,64,128)});return mat('#fff',{map:m,roughness:.55})};
const plat=(x,y,z,w,d,col,h=.6)=>box(w,h,d,.08,stud(col),[x,y-h/2,z],scene);
// course
const S=[0,0,0],C=[-1.0,1,-14],D=[1.25,1,-14],Ex=[.1,1,-18.2],F=[.1,1.2,-22.6];
const N=[S,[-2.7,.1,-2.2],[-.6,.25,-3.8],[-3.1,.4,-5.4],[-.8,.55,-7.0],[-3.1,.7,-8.7],[-.9,.85,-10.5],[-2.9,.95,-12.1],C];
const Q2=[S,[2.0,.35,-4.4],[2.5,.7,-9.0],D];
plat(...S,3.2,2.6,'#ffffff');N.slice(1,-1).forEach((p,i)=>plat(...p,1.35,1.2,['#ff6a5a','#ffb02e','#ffe14d','#5fdc7a','#45c4ff','#a57bff','#ff7fc4'][i]));Q2.slice(1,-1).forEach(p=>plat(...p,1.3,1.3,'#ff9d1c'));
plat(...C,2.0,2.2,'#dfe6f5');plat(...D,2.3,2.2,'#dfe6f5');{const c=cyl(2.0,2.0,.6,stud('#8f7bff'),[Ex[0],Ex[1]-.3,Ex[2]],scene)}plat(...F,3.4,2.6,'#ffd23f');
const padM=new THREE.MeshStandardMaterial({color:'#ff4d5e',emissive:'#ff2038',emissiveIntensity:.5,roughness:.4});const pad=box(1.3,.12,1.3,.04,padM,[C[0],1.05,C[2]],scene);const beam=mesh(new THREE.CylinderGeometry(.62,.62,3.4,32,1,true),new THREE.MeshBasicMaterial({color:'#5ff0a0',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}),[C[0],2.7,C[2]],scene);beam.castShadow=false;
const flagG=new THREE.Group();flagG.position.set(C[0]-.85,1,C[2]-.7);scene.add(flagG);cyl(.04,.04,1.9,mat('#fff'),[0,.95,0],flagG);const fm=mat('#ff4d5e',{side:THREE.DoubleSide});const flag=mesh(new THREE.PlaneGeometry(.75,.45,10,1),fm,[.4,1.6,0],flagG);
const label=(s,w,p,col='#14121f',bg='#fff')=>{const m=mesh(new THREE.PlaneGeometry(w,w*.28),new THREE.MeshBasicMaterial({transparent:true,map:tex(800,224,(c,W,H)=>{c.fillStyle=bg;c.beginPath();c.roundRect(6,6,W-12,H-12,70);c.fill();c.fillStyle=col;c.font='140px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(s,W/2,H/2+8)})}),p,scene);m.castShadow=false;return m};
label('START',1.7,[0,-.28,1.33]);const fl=label('FINISH',2.0,[F[0],3.5,F[2]-.8],'#14121f','#ffd23f');for(const k of[-1,1])cyl(.06,.06,2.6,mat('#fff'),[F[0]+k*1.25,2.4,F[2]-.85],scene);
const sp=new THREE.Group();sp.position.set(Ex[0],Ex[1]+.38,Ex[2]);scene.add(sp);cyl(.28,.34,.9,mat('#2c2a55'),[0,-.05,0],sp);const bar=box(4.5,.34,.34,.1,mat('#ff3d4f',{roughness:.35}),[0,.05,0],sp);for(let i=-3;i<=3;i++)if(i)box(.22,.36,.36,.08,mat('#fff'),[i*.62,.05,0],sp);
const tro=new THREE.Group();tro.position.set(F[0]+1.05,F[1],F[2]-.3);scene.add(tro);{const m=mat('#ffc928',{metalness:.7,roughness:.22,side:THREE.DoubleSide});mesh(new THREE.SphereGeometry(.36,32,24,0,7,1.45,1.7),m,[0,.82,0],tro);cyl(.06,.1,.3,m,[0,.35,0],tro);cyl(.28,.32,.18,mat('#5a3517'),[0,.12,0],tro)}
{const R=rng(5);for(let i=0;i<16;i++){const g=new THREE.Group();g.position.set((R()<.5?-1:1)*(5.5+R()*9),-3+R()*8,4-R()*42);scene.add(g);const m=mat('#ffffff',{roughness:1});for(let k=0;k<4;k++){const b=box(1.4+R(),.8+R()*.5,1.1,.25,m,[(k-1.5)*.9,R()*.4,R()*.4],g);b.castShadow=false}}
 for(let i=0;i<12;i++)box(1+R()*1.6,1+R()*3,1+R()*1.6,.1,stud(['#6b57e0','#4a90f0','#ff8fc0'][i%3]),[(R()<.5?-1:1)*(6+R()*7),-5-R()*4,-R()*34],scene)}
// the runner: a blocky original character
const A=new THREE.Group();scene.add(A);const body=new THREE.Group();A.add(body);const tm=mat('#19c6a8',{roughness:.5}),pm=mat('#2d3268',{roughness:.6}),hm=mat('#ffd7a8',{roughness:.5});
box(.62,.62,.36,.08,tm,[0,.88,0],body);const hd=new THREE.Group();hd.position.set(0,1.5,0);body.add(hd);box(.56,.54,.52,.13,hm,null,hd);box(.6,.2,.56,.08,mat('#ff5f3d'),[0,.24,0],hd);box(.1,.28,.62,.04,mat('#ffd23f'),[0,.38,-.02],hd);const fc=face(hd,{z:.27,y:.0,s:.75,gap:.17});
const lim=(x,y,w,h,m)=>{const g=new THREE.Group();g.position.set(x,y,0);body.add(g);box(w,h,w,.06,m,[0,-h/2+.05,0],g);return g};const la=lim(-.42,1.12,.2,.6,hm),ra=lim(.42,1.12,.2,.6,hm),ll=lim(-.17,.58,.25,.6,pm),rl=lim(.17,.58,.25,.6,pm);
const conf=confetti(scene);
const ringM=new THREE.MeshBasicMaterial({color:'#5ff0a0',transparent:true,depthWrite:false});const ring=mesh(new THREE.TorusGeometry(.7,.06,10,40),ringM,null,scene);ring.rotation.x=Math.PI/2;ring.castShadow=false;
// one constant running speed for every route, so the timer is honest
const len=P=>{let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]);return s};
const r1=T.n+.3,VEL=len(N)/(T.cp-r1);
const tN=len(N)/VEL,tQ=len(Q2)/VEL;console.log('normal',tN.toFixed(2),'shortcut',tQ.toFixed(2),'saved',(tN-tQ).toFixed(2));window.TIMES=[tN,tQ];
const legs=P=>{let s=0;return P.slice(1).map((b,i)=>{const a=P[i],d=Math.hypot(b[0]-a[0],b[2]-a[2]);const o={a,b,s0:s/VEL,s1:(s+d)/VEL,d};s+=d;return o})};
const go=(P,u)=>{const L=legs(P);if(u<=0)return{p:V(...P[0]),dir:Math.atan2(L[0].b[0]-L[0].a[0],L[0].b[2]-L[0].a[2]),run:0,air:0};const l=L.find(x=>u<x.s1);if(!l){const e=L[L.length-1];return{p:V(...e.b),dir:Math.atan2(e.b[0]-e.a[0],e.b[2]-e.a[2]),run:0,air:0,end:1}}const k=(u-l.s0)/(l.s1-l.s0),j=clamp((k-.16)/.68),h=l.flat?0:Math.min(1.5,.35+l.d*.24);const flat=Math.abs(l.a[2]-l.b[2])<.01;return{p:V(lerp(l.a[0],l.b[0],k),lerp(l.a[1],l.b[1],ease.io(j))+(flat?0:h*4*j*(1-j)),lerp(l.a[2],l.b[2],k)),dir:Math.atan2(l.b[0]-l.a[0],l.b[2]-l.a[2]),run:1,air:flat?0:(j>0&&j<1?1:0)}};
const c1=T.cp,g1=T.sp-.35,h1=g1+4.3/VEL+.12,b1=T.rs+.15;
const r2=T.sc+.45,d2=r2+tQ,g2=T.sp2-.1,h2=g2+4.3/VEL+.12,b2=T.rs2+.1;
const r3=T.fix+.35,d3=r3+tQ,q3=[D,[C[0],1,C[2]]],c3=d3+.05+2.25/VEL,g3=c3+.22,e3=g3+4.3/VEL,j3=e3+.22,f3=j3+.62;
const EE=[C,[Ex[0],1,Ex[2]+1.0]],ED=[D,[Ex[0],1,Ex[2]+1.0]],EF=[[Ex[0],1,Ex[2]+1.0],[Ex[0]+1.0,1,Ex[2]-.1],[Ex[0]+.5,1,Ex[2]-1.3],[F[0],F[1],F[2]+.55]];
const f3t=f3+len(EF)/VEL;
const fling=(t,h)=>{const u=t-h;return{p:V(Ex[0]+3.9*u,1+4.6*u-7.5*u*u,Ex[2]+1+1.5*u),dir:Math.PI,run:0,air:1,hit:u}};
const pose=t=>{if(t<T.n-.15)return go([...Q2,...[]],t+.62);
 if(t<T.sc+.05){if(t<g1)return go(N,t-r1);if(t<h1)return go(EE,t-g1);if(t<b1)return fling(t,h1);return{p:V(...C),dir:Math.PI,run:0,air:0,re:t-b1,face:1}}
 if(t<T.fix+.02){if(t<g2)return go(Q2,t-r2);if(t<h2)return go(ED,t-g2);if(t<b2)return fling(t,h2);return{p:V(...S),dir:0,run:0,air:0,re:t-b2,sad:1}}
 if(t<d3+.05)return go(Q2,t-r3);if(t<g3)return go(q3,t-d3-.05);if(t<f3){const o=go(EE,t-g3);if(t>j3){const u=(t-j3)/.62;o.p.y+=1.35*4*u*(1-u);o.air=1;o.dir=Math.PI}return o}
 const o=go(EF,t-f3);if(t>f3t){o.win=t-f3t;o.dir=0}return o};
const saved=t=>t<T.n?0:t<T.sc+.05?(t>=c1?1:0):t<T.fix+.02?0:(t>=c3?1:0);
music('run',0,T.rs,.85);music('think',T.rs,T.sc,.7);music('run',T.sc,T.rs2,.85);music('think',T.rs2,T.fix,.7);music('run',T.fix,f3t,.9);music('win',f3t,TL.dur,1);
const hops=(P,t0,a=0)=>legs(P).forEach((l,i)=>{const x=t0+l.s0+.16*(l.s1-l.s0),y=t0+l.s0+.84*(l.s1-l.s0);if(x>=a)sfx(x,'jump',.2);if(y>=a)sfx(y,'step',.35)});
hops(Q2,-.62,0);hops(N,r1);sfx(c1,'coin',.55);sfx(c1+.05,'reveal',.35);hops(EE,g1);sfx(h1,'bonk',.8);sfx(h1+.15,'fall',.4);sfx(b1,'respawn',.55);hops(Q2,r2);sfx(d2+.15,'buzz',.3);hops(ED,g2);sfx(h2,'bonk',.8);sfx(h2+.15,'fall',.4);sfx(b2,'respawn',.5);sfx(b2+.5,'droop',.45);hops(Q2,r3);sfx(c3,'coin',.6);sfx(c3+.05,'reveal',.35);hops(EE,g3);sfx(j3,'jump',.35);sfx(j3+.25,'whoosh',.5);hops(EF,f3);sfx(f3t,'reveal',.6);sfx(f3t+.1,'crowd',.45);
window.hud=(c,t,text)=>{
 const pill=(s,x,y,bg,fg,a=1,z=52)=>{c.save();c.translate(x,y);c.scale(a,a);c.font=z+'px Lilita';const w=c.measureText(s).width+70;c.fillStyle='#14121f';c.beginPath();c.roundRect(-w/2-8,-52,w+16,104,36);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-44,w,88,30);c.fill();c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()};
 const show=(t>=r1&&t<T.sc||t>=T.sc+.05)&&t<f3t+.1;if(show){const[t0,ce,nm]=t<T.sc+.05?[r1,c1,'NORMAL']:t<T.fix+.02?[r2,d2,'SHORTCUT']:[r3,c3,'SHORTCUT + PAD'];const v=clamp(t-t0,0,ce-t0);pill(nm+'  '+v.toFixed(1)+'s',540,560,t>=ce?'#ffd23f':'#fff','#14121f');
  const s=saved(t),pu=s?ease.back(clamp((t-(t<T.sc?c1:c3))/.25)):1;pill(s?'CHECKPOINT SAVED':'CHECKPOINT NOT SAVED',540,1390,s?'#5ff0a0':'#ff6b5a','#14121f',.6+.4*pu,46)}
 if(t>h1&&t<h1+.5||t>h2&&t<h2+.5)text('BONK!',540,800,170,'#ff5a5a',ease.back(clamp((t-(t<T.sc?h1:h2))/.15)));
 if(t>d2+.15&&t<T.sp2-.1)text('MISSED IT',540,1230,96,'#ff6b5a',ease.back(clamp((t-d2-.15)/.2)))};
const DUMMY=V();
K.expose(t=>{
 const o=pose(t),q=o.p;A.position.copy(q);const fz=o.dir;A.rotation.set(0,o.re!==undefined?0:fz,0);body.rotation.set(0,0,0);body.position.set(0,0,0);body.scale.setScalar(1);
 const ph=t*15,sw=o.run&&!o.air?Math.sin(ph)*.95:0;ll.rotation.x=o.air?-.7:sw;rl.rotation.x=o.air?.6:-sw;la.rotation.set(o.air?-2.5:-sw,0,o.air?-.35:-.06);ra.rotation.set(o.air?-2.5:sw,0,o.air?.35:.06);
 let mh=.4,mw=1,op=1;
 if(o.hit!==undefined){body.position.y=.8;body.rotation.set(o.hit*8,0,o.hit*6);mh=2.4;op=1.35;la.rotation.set(-2.5,0,-.8);ra.rotation.set(-2.5,0,.8)}
 if(o.re!==undefined){const k=ease.back(clamp(o.re/.3));body.scale.setScalar(Math.max(.01,k));if(o.sad){hd.rotation.x=.35;mh=.3;op=.7;la.rotation.x=ra.rotation.x=.15}else{la.rotation.set(-2.6,0,-.3);mh=1.2;mw=1.5}}if(!o.sad)hd.rotation.x=0;
 if(o.win!==undefined){const h=Math.abs(Math.sin(t*8));body.position.y=h*.35;la.rotation.set(-2.7,0,-.4);ra.rotation.set(-2.7,0,.4);mh=1.6;mw=1.7}
 fc.set({open:op*blink(t,.4),look:[0,o.sad?-.6:.1],mw,mh});
 const st=o.re!==undefined&&o.re<.7;ring.visible=st;if(st){ring.position.set(q.x,q.y+.1+o.re*2,q.z);ring.scale.setScalar(1+o.re*.5);ringM.opacity=1-o.re/.7;ringM.color.set(o.sad?'#ff6b5a':'#5ff0a0')}
 const s=saved(t);padM.color.set(s?'#35e58a':'#ff4d5e');padM.emissive.set(s?'#12c566':'#ff2038');fm.color.set(s?'#35e58a':'#ff4d5e');beam.material.opacity=s?.28+.08*Math.sin(t*6):0;{const p=flag.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*7-t*8)*.07);p.needsUpdate=true}
 // the bar sweeps past the runner's spot (front of the disc) exactly at the hit, or under the jump
 const W=3.3,ref=t<T.sc+.05?h1:t<T.fix+.02?h2:j3+.31;sp.rotation.y=Math.PI/2+W*(t-ref);
 tro.rotation.y=t*1.8;conf(t-f3t,[F[0],1.6,F[2]+1]);
 // camera: behind and above, easing between the moments
 const foc=t=>{const w=pose(t);if(w.hit!==undefined)return V(Ex[0]+Math.min(w.hit,1)*.9,1,Ex[2]+1);return w.p};
 let a=V();const n=9;for(let i=0;i<n;i++){let tt=t-i*.045;for(const cut of[T.n-.15,b1,T.sc+.05,b2,T.fix+.02])if(t>=cut&&tt<cut)tt=cut;a.add(foc(Math.max(0,tt)))}a.multiplyScalar(1/n);a.y=lerp(a.y,clamp(-a.z/14),.6);
 const rs=o.re!==undefined,win=o.win!==undefined;const zo=rs?ease.io(clamp(o.re/.8)):win?ease.io(clamp(o.win/.7)):0;const intro=t<T.n-.15?1:0;
 let[cx,cy,cz]=[a.x*.45+(intro?1.6:.0),a.y+4.9-(intro?1.5:0)-zo*1.6,a.z+7.6-(intro?1.4:0)-zo*1.6];const[sx,sy]=(t>h1&&t<h1+.35)||(t>h2&&t<h2+.35)?shake(t,.09,60):[0,0];
 if(rs&&!o.sad){cz=a.z-6;cy=a.y+3.2;cx=a.x*.3;cam.position.set(lerp(a.x*.45,cx,0)+sx,a.y+3.9,a.z+6.4)}else cam.position.set(cx+sx,cy+sy,cz);
 cam.lookAt(a.x*.62+sx,a.y+(zo?.55:.35),a.z-(zo?lerp(3.0,.8,zo):3.0));cam.fov=52;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 key.position.set(a.x-6,a.y+14,a.z+5);key.target.position.set(a.x,a.y,a.z-3);
});
