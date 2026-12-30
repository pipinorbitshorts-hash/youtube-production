import {THREE,V,real,wood,rough,steel,gloss,marbleMat,sph,box,cyl,cap,mesh,sfx,music,seg,countdown,ticks,kf,clamp,lerp,ease,rng} from './real.js';
import HD from '../assets/pm/hdri/workshop.exr.js';import TL from '../tl/race5.json';import S from '../sim/race.json';
const K=real(TL,{hdri:HD,env:.85,sky:2.0,size:7.5,N:9,scale:.75,shadow:1024,key:{pos:[-6,12,4],color:'#ffe2bd',int:3.4,rad:1.8},exposure:1.0}),{scene,cam,T,E}=K;
const birch=K.dim(wood({a:[226,190,140],b:[186,140,92],seed:4,rough:.5,bump:.35}),.32),wal=K.dim(wood({a:[112,66,38],b:[58,32,18],seed:8,rough:.38,bump:.4}),.6),brass=steel('#e3b25a',.2),st=steel('#d5dbe4',.16);
const {W,L,FIN,MR,F}=S;
const uvbox=(w,h,d,m,p,par,s=5)=>{const g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,n=g.attributes.normal,q=g.attributes.position,off=p[0]*.37+p[2]*.21;for(let i=0;i<q.count;i++){const a=[q.getX(i),q.getY(i),q.getZ(i)],along=w>d?a[0]:a[2],ac=Math.abs(n.getY(i))>.5?(w>d?a[2]:a[0]):a[1];u.setXY(i,along/s/1.6+off,ac/s+off*.7)}return mesh(g,m,p,par)};
for(let i=0;i<8;i++)uvbox(W*2+.5,.3,5.98,birch,[0,-.15,-3+i*6+3],scene,6.5);
S.walls.forEach(([x,z,hx,hz,ry],i)=>{const g=new THREE.Group();g.position.set(x,.3,z);g.rotation.y=ry;scene.add(g);if(i<2)uvbox(hx*2,.72,hz*2,wal,[0,0,0],g);else{uvbox(hx*2,.6,hz*2,wal,[0,0,0],g);for(const s of[-1,1])cyl(.045,.045,.02,brass,hx>hz?[s*(hx-.2),.31,0]:[0,.31,s*(hz-.2)],g)}});
S.pegs.forEach(([x,z,r])=>{cyl(r,r,.62,brass,[x,.31,z],scene);cyl(r*.78,r,.05,brass,[x,.64,z],scene)});
const SPN=S.SP.map(([x,z])=>{const g=new THREE.Group();g.position.set(x,.32,z);scene.add(g);for(const a of[0,Math.PI/2]){const b=box(2.5,.5,.14,.05,K.dim(gloss('#c9202c',.3),.8),null,g);b.rotation.y=a}cyl(.17,.17,.62,st,[0,.02,0],g);return g});
// finish line and start gate
{const c=document.createElement('canvas');c.width=832;c.height=96;const x=c.getContext('2d');for(let i=0;i<26;i++)for(let j=0;j<3;j++){x.fillStyle=(i+j)%2?'#141414':'#f4f1ea';x.fillRect(i*32,j*32,32,32)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=mesh(new THREE.PlaneGeometry(W*2,.6),K.dim(new THREE.MeshStandardMaterial({map:t,roughness:.45}),.4),[0,.004,FIN+.3],scene);m.rotation.x=-Math.PI/2}
for(const s of[-1,1])cyl(.09,.09,2.3,st,[s*(W+.12),1.1,FIN],scene);const beam=cyl(.07,.07,W*2+.24,st,[0,2.2,FIN],scene);beam.rotation.z=Math.PI/2;
const gate=box(W*2,.2,.1,.03,K.dim(gloss('#c9202c',.35),.8),[0,.16,.4],scene);
const NM=['RED','BLUE','GREEN','GOLD','PURPLE'],HX=['#ff3b3b','#3f8cff','#35c95f','#ffc527','#b05cff'];
const M=[['#b30d1c','#ff4a38'],['#0a35b0','#37a8ff'],['#0b6d35','#5fdc55'],['#e09a00','#ffe35c'],['#5b1aa6','#d06bff']].map(([a,b],i)=>sph(MR,marbleMat(a,b,'#fff',i*7+3),null,scene));
// clock: gate opens, freeze at the line, slow finish, look back, reset
const go=T.b+.2,FR=10.335,fz=go+FR,sl=T.r-.15,lb=T.s-.05,rs=T.e-.15;
const simT=t=>t<go?0:t<fz?t-go:t<sl?FR:t<lb?FR+Math.min(.178,(t-sl)*.13):t<rs?7.6+Math.min(1.35,(t-lb)*.62):0;
const at=(s,i)=>{const f=clamp(s*60,0,F.length-1.001),a=Math.floor(f),k=f-a,p=F[a][i],q=F[a+1][i];return[p,q,k]};
const qa=new THREE.Quaternion(),qb=new THREE.Quaternion();const place=s=>M.forEach((m,i)=>{const[p,q,k]=at(s,i);m.position.set(lerp(p[0],q[0],k),Math.max(MR,lerp(p[1],q[1],k)),lerp(p[2],q[2],k));m.quaternion.copy(qa.set(p[3],p[4],p[5],p[6])).slerp(qb.set(q[3],q[4],q[5],q[6]),k)});
// camera track: smoothed front of the pack
const TR=[];{const raw=[];for(let f=0;f<F.length;f++){const z=F[f].map(p=>p[2]).sort((a,b)=>b-a);raw.push(Math.min(FIN+.5,z[0]*.5+z[1]*.3+z[2]*.2))}for(let f=0;f<raw.length;f++){let s=0,w=0;for(let k=-26;k<=26;k++){const j=clamp(f+k,0,raw.length-1),g=Math.exp(-k*k/260);s+=raw[j]*g;w+=g}TR.push(s/w)}}
const trk=s=>{const f=clamp(s*60,0,TR.length-1.001),a=Math.floor(f);return lerp(TR[a],TR[a+1],f-a)};
music('tense',0,go,.8);music('run',go,fz,1);music('tense',fz,sl,1);music('win',sl,T.s,.8);music('funk',T.s,TL.dur,.85);
sfx(.1,'whoosh',.3);ticks(T.b-1.5,1);sfx(T.b-.5,'tick',.4);sfx(go,'clunk',.6);{const hits=[];for(let f=2;f<F.length-1&&f<FR*60;f++)for(let i=0;i<5;i++){const v=(a,b)=>[(F[b][i][0]-F[a][i][0])*60,(F[b][i][2]-F[a][i][2])*60],p=v(f-1,f),q=v(f,f+1),d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d>2.2)hits.push([f/60,d,F[f][i][0]])}let last=-1;hits.forEach(([h,d,x])=>{if(h-last>.07){sfx(go+h,'click',clamp(d/14,.12,.5),x/4);last=h}})}
sfx(fz,'tape',.6);ticks(E.q+.12,3);sfx(sl+1.0,'reveal',.6);sfx(sl+1.05,'crowd',.45);sfx(lb,'rewind',.5);sfx(lb+.9,'pop',.4);sfx(rs,'whoosh',.4);
window.hud=(c,t,text)=>{const a=t0=>t<t0?0:ease.back(clamp((t-t0)/.2)),s=simT(t);
 const chip=(x,y,r,i,n)=>{c.fillStyle='#0d0c14';c.beginPath();c.arc(x,y,r+7,0,7);c.fill();c.fillStyle=HX[i];c.beginPath();c.arc(x,y,r,0,7);c.fill();if(n){c.fillStyle='#fff';c.font=`${r*1.25}px Lilita`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=8;c.strokeStyle='#0d0c14';c.strokeText(n,x,y+3);c.fillText(n,x,y+3)}};
 if(t>go+.6&&t<fz){const o=[0,1,2,3,4].sort((p,q)=>at(s,q)[0][2]-at(s,p)[0][2]);c.fillStyle='rgba(13,12,20,.62)';c.beginPath();c.roundRect(210,1660,660,128,64);c.fill();o.forEach((i,k)=>chip(290+k*125,1724,k?36:46,i,k+1))}
 if(t<go-.1||t>rs+.15)M.forEach((m,i)=>{const[X,Y]=K.project(m.position.clone().add(V(0,0,1.0)));text(NM[i],clamp(X,75,1000),Y+20,50,HX[i],t<.1||t>rs?1:a(.1+i*.06))});
 countdown(c,t,E.q+.12,3,540,345,text,125);
 if(t>=fz&&t<lb){const p=K.project(V(-W,.02,FIN)),q=K.project(V(W,.02,FIN));c.save();c.strokeStyle='rgba(255,60,60,.95)';c.lineWidth=7;c.shadowColor='#ff2020';c.shadowBlur=24;c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke();c.restore();if(t<sl){text('RED?',330,1560,120,HX[0],a(fz+.5));text('PURPLE?',745,1560,120,HX[4],a(fz+.8))}}
 if(t>sl+1.0&&t<lb)text('RED WINS',540,1560,170,HX[0],a(sl+1.0));
 if(t>lb+.8&&t<rs){const[X,Y]=K.project(M[0].position);c.save();for(const[cc,w]of[['#0d0c14',20],['#ffd23f',11]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.arc(X,Y,92*a(lb+.8),0,7);c.stroke()}c.restore();text('3RD',X>540?X-190:X+190,Y,110,'#ffd23f',a(lb+.85))}};
K.aperture=.09;const f=new THREE.Vector3();
K.expose(t=>{const s=simT(t);place(s);SPN.forEach(g=>g.rotation.y=-s*2.2);const op=ease.out(seg(t,go-.05,go+.12))*(t>rs?0:1);gate.position.y=.16-op*.32;gate.visible=op<.98;
 const z=trk(s),race=[0,11.6,z+7.6,0,.1,z-.9,36],start=[0,8.6,9.9,0,.2,1.0,35],photo=[3.1,3.1,FIN+4.6,-1.25,.25,FIN-.75,30],back=[0,11.2,trk(s)+4.6,0,.1,trk(s)-2.6,36];
 const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));let v;if(t<go)v=mix(start,mix(start,race,.12),seg(t,0,go));else if(t<fz)v=mix(mix(start,race,.12),race,ease.io(seg(t,go,go+1.1)));else if(t<lb)v=mix(photo,[2.2,2.7,FIN+3.6,-1.45,.25,FIN-.35,30],ease.io(seg(t,sl-.4,sl+1.2)));else if(t<rs)v=back;else v=mix(mix(start,race,.2),start,ease.out(seg(t,rs,TL.dur)));
 cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);cam.fov=v[6];K.focus=f.set(v[3],v[4],v[5]);K.target.set(0,0,v[5]);
});
