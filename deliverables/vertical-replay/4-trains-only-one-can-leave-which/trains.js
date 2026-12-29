import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex,person} from './kit7.js';
import TL from '../tl/trains.json';
const K=scene7(TL,{env:.3,exposure:1.05,cap:{c:{t1:TL.L.c.t1+.08}}}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#141d38');const key=sun([-4,9,10],1.7,'#ffe9cf',8);scene.add(new THREE.HemisphereLight('#9fb8ff','#2a2440',.65));
const Y=[1.55,-.05,-1.65,-3.25],C=['#ff5b52','#ffb52e','#4aa3ff','#a77bff'],NM='ABCD';
const wall=tex(1024,512,(c,w,h)=>{c.fillStyle='#33426f';c.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=-1;x<16;x++){c.fillStyle=(x*7+y*3)%5?'#3b4c80':'#42558e';c.beginPath();c.roundRect((x+(y%2)/2)*64+2,y*64+2,60,60,5);c.fill()}});
const gl=(c,i=1)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,roughness:.4});
const L=Y.map((y,i)=>{const g=new THREE.Group();g.position.y=y;scene.add(g);box(7.4,.16,2.6,.04,mat('#7d86a6',{roughness:.35}),[0,-.08,0],g);box(7.4,.1,.08,.02,mat('#ffd23f'),[0,-.03,1.29],g);const w=mesh(new THREE.PlaneGeometry(7.4,1.46),mat('#fff',{map:wall,roughness:.8}),[0,.73,-1.28],g);
 for(const z of[-.62,-.18])box(7.4,.05,.05,.01,mat('#c9d0de',{metalness:.7,roughness:.3}),[0,.03,z],g);
 // train
 const t=new THREE.Group();t.position.set(0,0,-.4);g.add(t);const m=mat(C[i],{roughness:.3});box(3.7,.92,.78,.16,m,[-.95,.62,0],t);box(3.72,.13,.8,.05,mat('#f6f1e4'),[-.95,.36,0],t);for(const x of[-2.3,-1.75,-.2,.3])cyl(.13,.13,.1,mat('#1b1b26'),[x,.14,.36],t).rotation.x=Math.PI/2;
 const win=gl('#ffe9a8',.35);for(const x of[-2.45,-1.95])box(.38,.34,.02,.01,win,[x,.77,.39],t);box(.62,.4,.02,.01,win,[.42,.78,.39],t);
 const lt=mesh(new THREE.PlaneGeometry(.44,.44),new THREE.MeshBasicMaterial({transparent:true,map:tex(128,128,(c,w,h)=>{c.fillStyle='#fffaf0';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.fillStyle='#14121f';c.font='98px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(NM[i],64,70)})}),[-.22,.78,.4],t);lt.castShadow=false;
 // doors
 const open=i===0;box(.78,.74,.02,.01,mat(open?'#0d0f1c':'#f6f1e4'),[-1.1,.56,.39],t);for(const k of[-1,1]){const p=box(.38,.74,.04,.02,mat('#f6f1e4',{roughness:.35}),[-1.1+k*(open?.56:.195),.56,.415],t);box(.2,.3,.01,.005,mat('#5f7fb0',{roughness:.2}),[-1.1+k*(open?.56:.195),.7,.437],t)}
 // driver in the cab window
 if(i!==2){const h=sph(.13,mat(['#f0b088','#9c6644','','#e7b38c'][i]),[.45,.74,.4],t);h.scale.z=.5;const cp=sph(.135,mat('#22305e'),[.45,.81,.4],t);cp.scale.set(1,.55,.55);box(.14,.03,.05,.01,mat('#22305e'),[.56,.79,.45],t);for(const k of[-1,1])sph(.018,mat('#111'),[.49+k*.04,.745,.47],t)}
 box(.12,.12,.06,.03,gl('#fff6d0',1.2),[.88,.42,.2],t);
 // signal: D is turned away from us
 const s=new THREE.Group();s.position.set(2.45,0,.55);g.add(s);cyl(.035,.045,.85,mat('#aab2c8',{metalness:.5}),[0,.42,0],s);box(.34,.58,.18,.06,mat('#15182b'),[0,1.0,0],s);const gr=i!==1,face=i===3?-1:1;const lamp=(yy,c,on)=>{const q=sph(.095,on?new THREE.MeshBasicMaterial({color:c,toneMapped:false}):mat('#3a3f58'),[0,yy,face*.085],s);q.scale.z=.45;return q};lamp(1.13,'#ff3b3b',!gr);lamp(.87,'#2dff8a',gr);
 if(i===3){for(const k of[-1,1])box(.05,.4,.02,.01,mat('#2c3150'),[k*.08,1.0,.1],s);}else{const p=new THREE.PointLight(gr?'#2dff8a':'#ff3b3b',.8,1.6,1.5);p.position.set(0,1,.4);s.add(p)}
 return{g,t,s}});
// D's lamp lights the wet floor and tiles behind its signal
const wet=new THREE.Group();wet.position.set(2.42,Y[3]+.012,-.35);scene.add(wet);const gm=(s,o)=>new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,depthWrite:false,opacity:o,map:tex(256,256,(c,w,h)=>{const g=c.createRadialGradient(128,128,8,128,128,126);g.addColorStop(0,'rgba(90,255,165,1)');g.addColorStop(.35,'rgba(45,255,138,.75)');g.addColorStop(1,'rgba(45,255,138,0)');c.fillStyle=g;c.fillRect(0,0,w,h)})});
const pud=mesh(new THREE.CircleGeometry(.62,48),mat('#1d2950',{roughness:.08,metalness:.3}),[0,0,.15],wet);pud.rotation.x=-Math.PI/2;pud.scale.set(1.1,1,1);const glow=mesh(new THREE.PlaneGeometry(1.35,1.15),gm(0,.95),[0,.006,.12],wet);glow.rotation.x=-Math.PI/2;const gw=mesh(new THREE.PlaneGeometry(.9,.8),gm(0,.3),[0,.6,-.9],wet);[pud,glow,gw].forEach(x=>x.castShadow=false);
const rip=[...Array(3)].map(()=>{const r=mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:'#bfffdc',transparent:true,depthWrite:false}),[0,.012,.15],wet);r.rotation.x=-Math.PI/2;r.castShadow=false;return r});
// C's driver, off buying coffee
const cart=new THREE.Group();cart.position.set(1.72,Y[2],.35);scene.add(cart);box(.62,.46,.4,.05,mat('#c9743a'),[.1,.27,0],cart);box(.76,.06,.5,.02,mat('#fff3da'),[.1,.52,0],cart);cyl(.02,.02,.6,mat('#fff'),[.38,.8,0],cart);const um=mesh(new THREE.ConeGeometry(.48,.2,8),mat('#ff6b5a',{flatShading:true}),[.1,1.14,0],cart);cyl(.02,.02,.62,mat('#fff'),[-.18,.8,0],cart);cyl(.06,.05,.12,mat('#fff'),[.12,.61,.1],cart);
const sign=mesh(new THREE.PlaneGeometry(.54,.18),new THREE.MeshBasicMaterial({map:tex(300,100,(c,w,h)=>{c.fillStyle='#14121f';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='66px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('COFFEE',w/2,h/2+4)})}),[.1,.28,.21],cart);sign.castShadow=false;
const dr=person({color:'#22305e',skin:'#c98a62',hair:'#22305e',style:3,pants:'#22305e'});dr.g.scale.setScalar(.36);scene.add(dr.g);
// rain on the open edge
const R=rng(4),rain=[...Array(70)].map(()=>{const m=mesh(new THREE.BoxGeometry(.012,.28,.012),new THREE.MeshBasicMaterial({color:'#bcd4ff',transparent:true,opacity:.35}),null,scene);m.castShadow=false;return{m,x:(R()-.5)*7,z:1.8+R()*1.5,p:R()*9}});
const go=T.d+.15;
music('think',0,E.c,.75);music('tense',E.c+.1,T.d,.85);music('win',T.d,T.ra-.1,.85);music('chill',T.ra,TL.dur,.75);
sfx(0,'hush',.25,0,TL.dur-.3);sfx(.05,'horn',.4);[0,1,2].forEach(i=>sfx(T.b+[.75,1.75,2.7][i],'pop',.45,0,i*2));ticks(E.c+.1,5);sfx(go,'horn',.45,.2);sfx(go+.2,'train',.6,0,2.0);sfx(T.ra+1.7,'buzz',.4,-.3);sfx(T.rb+.9,'buzz',.4,.3);sfx(T.rc+1.6,'buzz',.4,.3);sfx(T.rd+.2,'whoosh',.35);sfx(T.re+.7,'reveal',.5);sfx(T.end+.9,'step',.3);
const icon=(c,x,y,k,i)=>{if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#14121f';c.beginPath();c.roundRect(-78,-78,156,156,38);c.fill();c.strokeStyle='#fff';c.lineWidth=7;c.stroke();if(i===0){c.fillStyle='#2dff8a';c.beginPath();c.arc(0,0,38,0,7);c.fill()}if(i===1){c.fillStyle='#f6f1e4';c.fillRect(-42,-50,40,100);c.fillRect(2,-50,40,100);c.fillStyle='#5f7fb0';c.fillRect(-34,-38,24,40);c.fillRect(10,-38,24,40)}if(i===2){c.fillStyle='#f0b088';c.beginPath();c.arc(0,10,34,0,7);c.fill();c.fillStyle='#4aa3ff';c.beginPath();c.arc(0,2,38,Math.PI,0);c.fill();c.fillRect(-8,-2,58,11);c.fillStyle='#111';c.beginPath();c.arc(6,18,5,0,7);c.arc(22,18,5,0,7);c.fill()}c.restore()};
window.hud=(c,t,text)=>{const D=v=>K.project(v);
 if(t>T.b&&t<T.d)[0,1,2].forEach(i=>icon(c,360+i*180,150,ease.back(clamp((t-T.b-[.75,1.75,2.7][i])/.2))*.88,i));
 countdown(c,t,E.c+.1,5,540,350,text,95);
 const ring=(p,rx,ry,t0,t1,col)=>{if(t<t0||t>t1)return;const[x,y]=D(p),[x2]=D(p.clone().add(V(rx,0,0))),[,y2]=D(p.clone().add(V(0,ry,0)));const k=ease.back(clamp((t-t0)/.2));for(const[cc,w]of[['#14121f',24],[col,13]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.ellipse(x,y,Math.max(0,(x2-x)*k),Math.max(0,Math.abs(y2-y)*k),0,0,7);c.stroke()}};
 ring(V(-1.1,Y[0]+.56,0),.75,.62,T.ra+1.6,T.rb,'#ff5a5a');ring(V(2.45,Y[1]+1.0,.55),.42,.5,T.rb+.8,T.rc,'#ff5a5a');ring(V(.42,Y[2]+.78,0),.55,.42,T.rc+.8,T.rd,'#ff5a5a');ring(V(1.55,Y[2]+.6,.35),.8,.75,T.rc+1.6,T.rd,'#ff5a5a');ring(V(2.45,Y[3]+1.0,.55),.42,.5,T.rd+.5,T.re+.5,'#ffd23f');ring(V(2.42,Y[3],-.23),.72,.42,T.re+.7,TL.dur,'#5ff0a0')};
K.expose(t=>{
 const u=Math.max(0,t-go);const out=t>=T.ra-.05;const x=out?0:.35*u*u*2.6+(u>0?.1*u:0);L[3].t.position.x=x;L[3].t.position.y=u>0&&!out?Math.abs(Math.sin(t*24))*.015:0;L.forEach((l,i)=>{if(i<3)l.t.position.y=Math.sin(t*20+i)*.004});
 const wk=seg(t,T.end-.1,TL.dur);dr.g.position.set(lerp(1.28,.95,wk),Y[2]+Math.abs(Math.sin(t*10))*.04*(wk>0?1:0),.62);dr.g.rotation.y=wk>0?-1.1:1.1;dr.set({t,seed:.9,look:[.4,-.1],arms:[.3,.4],fwd:[wk>0?1.4:0,1.2+Math.sin(t*2)*.1],mood:wk>0?2:1,open:wk>0?1.3:1});
 rip.forEach((r,i)=>{const k=(t*.8+i/3)%1;r.scale.setScalar(.05+.4*k);r.material.opacity=.7*(1-k)});glow.material.opacity=.9+.08*Math.sin(t*3);
 rain.forEach(d=>{d.m.position.set(d.x,5.5-((t*11+d.p)%11),d.z)});
 const Z=(i,x,z)=>[x,Y[i]+.75,z];
 const p=kf(t,[[0,[0,-.3,15.2]],[T.c,[0,-.3,14.9]],[T.d,[0,-.3,14.6]],[T.d+.3,[.4,-1.4,12]],[T.ra-.3,[.5,-1.4,11.8]],[T.ra+.3,Z(0,-.4,8.2)],[T.rb-.1,Z(0,-.5,7.8)],[T.rb+.35,Z(1,1.1,8.2)],[T.rc-.1,Z(1,1.3,7.6)],[T.rc+.4,Z(2,1.0,8.0)],[T.rd-.1,Z(2,1.05,7.7)],[T.rd+.35,Z(3,1.6,7.2)],[T.re,Z(3,1.7,6.8)],[T.re+.6,Z(3,1.9,5.8)],[T.end,Z(3,1.9,5.6)],[T.end+.6,[0,-.3,15]],[TL.dur,[0,-.3,14.7]]]);
 cam.position.set(p[0]*.85,p[1]+p[2]*.27,p[2]);cam.lookAt(p[0],p[1]+.25,0);cam.fov=40;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
