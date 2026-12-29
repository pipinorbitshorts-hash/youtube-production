import {THREE,setup,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex} from './common.js';
import {V,sky,makePip,bursts,bump,ring,seg,smooth,FOOT,teal,grey,cream,yellow,coral,APOSE,AFACE} from './pipkit.js';
import {animal} from './shared/cast.js';
const D=35;
const K=setup({dur:D,env:.4,exposure:1.05,captions:[{t0:0,t1:1.2,s:'*Lunch* time'},{t0:2.3,t1:4.0,s:'Up is *down* now'},{t0:6.1,t1:7.6,s:'Now down is *left*'},{t0:9.0,t1:10.1,s:'*Right?*'},{t0:11.6,t1:13.2,s:'Pick *one!*'},{t0:14.4,t1:16.1,s:'Something is *running*'},{t0:17.2,t1:19.0,s:'The *gravity hamster*'},{t0:22.5,t1:24.8,s:'No hamster, *no gravity*'},{t0:28.0,t1:29.8,s:'*Everybody* gets lunch'},{t0:33.4,t1:35,s:'Every. *Time.*'}]});
const{scene,cam,sun}=K;scene.background=sky('#0b0c2a','#241a55','#3a2a80');sun([-3.5,7,8],2.0,'#fff1dc',7);scene.add(new THREE.HemisphereLight('#dff4ff','#8a6fa8',1.15));
const W=2.15,H=5.2,ZB=-1.9;
// room: four coloured surfaces so each "down" reads at a glance
const st=(a,b,n)=>tex(512,512,(c)=>{c.fillStyle=a;c.fillRect(0,0,512,512);c.fillStyle=b;for(let i=0;i<n;i+=2)c.fillRect(i*512/n,0,512/n,512)});
{const dz=3.3,cz=ZB+dz/2;const fl=box(W*2+.4,.2,dz,.02,mat('#fff',{map:st('#e9a35c','#dc9650',8),roughness:.7}),[0,-.1,cz],scene);const ce=box(W*2+.4,.2,dz,.02,mat('#5cc7c0',{roughness:.8}),[0,H+.1,cz],scene);const lw=box(.2,H+.4,dz,.02,mat('#ff8fa0',{roughness:.8}),[-W-.1,H/2,cz],scene);const rw=box(.2,H+.4,dz,.02,mat('#8f8cf0',{roughness:.8}),[W+.1,H/2,cz],scene);const bw=box(W*2,H,.1,.01,mat('#fff',{map:st('#fbeccb','#f6e2b6',14),roughness:.9}),[0,H/2,ZB-.05],scene);for(const m of[ce,lw,rw])m.castShadow=false}
const win=(x,y)=>{const g=new THREE.Group();g.position.set(x,y,ZB+.03);scene.add(g);mesh(new THREE.TorusGeometry(.42,.08,14,44),grey,null,g);const d=mesh(new THREE.CircleGeometry(.42,40),new THREE.MeshBasicMaterial({color:'#1b1f5e',toneMapped:false}),[0,0,.0],g);for(const[a,b,s]of[[.1,.15,.03],[-.2,-.05,.02],[.18,-.18,.022],[-.08,.22,.018]])mesh(new THREE.CircleGeometry(s,10),new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}),[a,b,.01],g)};win(-1.35,4.1);win(1.35,4.1);
// the gravity machine
const mc=new THREE.Group();scene.add(mc);const WX=.1,WY=2.85,WR=.82;mc.position.set(WX,WY,ZB+.05);mesh(new THREE.CircleGeometry(WR+.1,60),mat('#4b3b86',{roughness:.8}),[0,0,.0],mc);mesh(new THREE.TorusGeometry(WR+.12,.1,16,70),teal,[0,0,.12],mc);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;sph(.045,yellow,[Math.cos(a)*(WR+.12),Math.sin(a)*(WR+.12),.24],mc)}
const hatch=[-1,1].map(s=>{const g=new THREE.CircleGeometry(WR+.04,50,s<0?Math.PI/2:-Math.PI/2,Math.PI);const m=mesh(g,mat('#e6e9f5',{roughness:.5,side:THREE.DoubleSide}),[0,0,.62],mc);m.s=s;return m});const arrow=new THREE.Group();mc.add(arrow);arrow.position.z=.64;{box(.16,.62,.05,.02,coral,[0,.12,0],arrow);const h=mesh(new THREE.ConeGeometry(.27,.4,3),coral,[0,-.36,0],arrow);h.rotation.set(Math.PI,0,0);h.scale.z=.12}
const rim=cyl(WR+.04,WR+.04,.62,mat('#d4d9ec',{side:THREE.DoubleSide}),[0,0,.31],mc);rim.rotation.x=Math.PI/2;rim.geometry=new THREE.CylinderGeometry(WR+.05,WR+.05,.62,60,1,true);
const wh=new THREE.Group();mc.add(wh);wh.position.z=.3;for(const z of[-.2,.24])mesh(new THREE.TorusGeometry(WR-.08,.028,10,60),coral,[0,0,z],wh);for(let i=0;i<18;i++){const a=i*Math.PI/9;const r=cyl(.02,.02,.44,cream,[Math.cos(a)*(WR-.08),Math.sin(a)*(WR-.08),.02],wh);r.rotation.x=Math.PI/2}
const ham=animal('hamster',{scale:.52});scene.add(ham.g);
const pip=makePip();scene.add(pip.g);const PS=.74;
// loose things: [group, half height, lane on floor/ceiling x, lane on walls y, depth]
const P=[];const add=(g,hh,x,y,z,o={})=>{const h=new THREE.Group();scene.add(h);h.add(g);g.position.y=-hh;P.push({h,hh,x,y,z,...o});return h};
const tb=new THREE.Group();cyl(.62,.62,.08,mat('#fff7ea'),[0,.8,0],tb);cyl(.06,.06,.8,coral,[0,.4,0],tb);cyl(.34,.38,.07,coral,[0,.04,0],tb);add(tb,.42,1.25,.95,-.35);
const ch=new THREE.Group();box(1,.35,.85,.12,mat('#36b3a8'),[0,.32,0],ch);box(1,.8,.26,.12,mat('#36b3a8'),[0,.7,-.35],ch);for(const s of[-1,1])box(.22,.35,.85,.1,mat('#2a968c'),[s*.48,.58,0],ch);add(ch,.55,-1.5,4.45,-1.2);
const pl=new THREE.Group();cyl(.24,.18,.34,coral,[0,.17,0],pl);for(let i=0;i<7;i++){const l=cap(.07,.4,mat('#3cb868'),[Math.sin(i*.9)*.16,.6,Math.cos(i*.9)*.12],pl);l.rotation.set(Math.cos(i*.9)*.4,0,-Math.sin(i*.9)*.5)}add(pl,.45,.3,3.65,-1.25);
const ball=new THREE.Group();sph(.27,mat('#fff',{map:tex(256,128,(c)=>{['#ff5d73','#fff','#ffc93c','#fff','#4f86ff','#fff'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(i*43,0,43,128)})})}),[0,.27,0],ball);add(ball,.27,-.6,3.2,-.9,{roll:1});
const bk=[['#8d6bff',-.15],['#ffb02e',.05],['#4f86ff',.2]].map(([c,r],i)=>{const b=new THREE.Group();box(.5,.12,.36,.02,mat(c),[0,.06,0],b);box(.46,.08,.34,.01,cream,[.03,.06,.01],b);add(b,.06,1.75-.1*i,3.0+.5*i,-1.3+.12*i,{tw:r});return b});
const mk=()=>{const g=new THREE.Group();const br=mat('#e9b66e',{roughness:.7});const a=cyl(.27,.27,.09,br,[0,.045,0],g);cyl(.29,.29,.035,mat('#6ccf5a'),[0,.105,0],g);cyl(.27,.27,.04,mat('#ff6a5a'),[0,.14,0],g);cyl(.285,.285,.03,mat('#ffd34d'),[0,.175,0],g);const t=sph(.28,br,[0,.19,0],g);t.scale.y=.55;return g};
const sw=mk();const swH=add(sw,.18,.3,2.0,.25,{sand:1});const crumb=mk();scene.add(crumb);crumb.scale.setScalar(.42);
// gravity timeline: D floor, U ceiling, L left wall, R right wall, N none
const G=[[-9,'D'],[1.25,'U'],[5.1,'L'],[8.2,'R'],[10.4,'D'],[11.25,'U'],[12.0,'R'],[12.75,'D'],[19.3,'U'],[20.2,'D'],[22.0,'N'],[26.3,'D'],[32.4,'U']];
const AN={D:0,U:Math.PI,L:-Math.PI/2,R:Math.PI/2};
const rest=(s,hh,x,y)=>s==='D'?[x,hh]:s==='U'?[x,H-hh]:s==='L'?[-W+hh,y]:[W-hh,y];
const angTo=(a,b)=>{let d=AN[b]-AN[a];while(d>Math.PI+.01)d-=2*Math.PI;while(d<-Math.PI+.01&&d<-Math.PI)d+=2*Math.PI;return d};
const FALL={DU:.62,UD:.62,UL:.6,LR:.5,RD:.6,UR:.6,ND:.5,DN:0};
function place(t,hh,x,y,k,early=0){let i=0;while(i<G.length-1&&t>=G[i+1][0]+k*.035)i++;const T=G[i][0]+k*.035,s=G[i][1],p=i?G[i-1][1]:s;
 let ang=0;for(let j=1;j<i;j++)if(G[j][1]!=='N'&&G[j-1][1]!=='N')ang+=angTo(G[j-1][1],G[j][1]);
 const nf=(tt)=>{const u=smooth(tt,G[10][0],G[10][0]+2.4,'out');return[x*(1-.35*u)+.22*Math.sin(tt*.9+k*1.7)*u,lerp(hh,1.0+((k*1.37)%3.1),u)+.12*Math.sin(tt*1.2+k)*u]};
 if(s==='N')return{p:nf(t),a:ang+angTo('D','D')+ (t-T)*(k%2?.55:-.45)*1,air:1,hit:0};
 if(i===0)return{p:rest(s,hh,x,y),a:0,air:0,hit:0};
 const fr=p==='N'?nf(T):rest(p,hh,x,y),to=rest(s,hh,x,y),dur=FALL[p+s]||.55,u=clamp((t-T)/dur);const e=u*u;const base=ang;let a;if(p==='N'){const w=(T-G[10][0])*(k%2?.55:-.45);a=base+lerp(w,0,ease.io?ease.io(u):u)}else a=base+angTo(p,s)*(u*u*(3-2*u));
 const q=t-T-dur;const bo=q>0&&q<.28?4*(q/.28)*(1-q/.28)*.16:0;const n=s==='D'?[0,1]:s==='U'?[0,-1]:s==='L'?[1,0]:[-1,0];
 return{p:[lerp(fr[0],to[0],e)+n[0]*bo,lerp(fr[1],to[1],e)+n[1]*bo],a,air:u<1?1:0,hit:q}}
const pops=bursts(scene,G.slice(1).filter(g=>g[1]!=='N').map(([t,s])=>({t:t+.6,pos:[...rest(s,.1,-.7,2.3),.6],up:s==='D'?.6:0,s:1})),{size:.07,speed:2.2,life:.45,grav:0,color:'#ffffff',per:12});
const lines=[...Array(14)].map((_,i)=>{const m=box(.035,1,.02,.01,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,toneMapped:false}),null,scene);m.castShadow=false;return m});const R=rng(3),lr=lines.map(()=>[R(),R(),R()]);
K.expose(t=>{
 P.forEach((o,k)=>{const q=place(t,o.hh,o.x,o.y,k+1);o.h.position.set(q.p[0],q.p[1],o.z);o.h.rotation.z=q.a+(o.roll?t*.0+(q.p[0])*2.2:0);o.h.rotation.y=o.tw||0;o.h.visible=true});
 // sandwich: on Pip's hand at the start and at the end
 const op=smooth(t,14.9,15.6);hatch.forEach(h=>{h.position.x=h.s*op*(WR+.02);h.scale.x=Math.max(.001,1-op);h.visible=op<.98});arrow.visible=op<.02;
 let i=0;while(i<G.length-1&&t>=G[i+1][0]-.35)i++;let aa=0;for(let j=1;j<=i;j++)if(G[j][1]!=='N'&&G[j-1][1]!=='N')aa+=angTo(G[j-1][1],G[j][1])*ease.back(clamp((t-G[j][0]+.35)/.3));arrow.rotation.z=aa+.03*Math.sin(t*30);
 // Pip
 const pq=place(t,FOOT*PS,-.75,2.35,0);let x=pq.p[0],y=pq.p[1],z=.55,r=pq.a,ry=.3;
 pip.act(t,[[0,'hold'],[1.3,'flail'],[2.1,'recoil'],[2.9,'hips'],[4.0,'hold'],[5.15,'flail'],[6.0,'recoil'],[7.0,'hips'],[8.25,'flail'],[9.0,'think'],[10.45,'flail'],[11.05,'recoil'],[11.3,'flail'],[13.5,'recoil'],[14.3,'think'],[15.2,'recoil'],[16.6,'hold'],[17.6,'point'],[19.35,'flail'],[20.9,'cheer'],[21.6,'hold'],[22.1,'flail'],[23.0,'hold'],[25.4,'cheer'],[26.0,'point'],[26.35,'flail'],[27.0,'recoil'],[27.6,'hold'],[31.2,'hold'],[32.45,'recoil'],[33.3,'hips']],[[0,'happy'],[1.25,'scream'],[2.0,'shock'],[2.9,'ok'],[4.0,'grin'],[5.1,'scream'],[6.0,'shock'],[7.0,'flat'],[8.2,'scream'],[9.0,'flat'],[10.4,'scream'],[13.4,'squint'],[14.2,'right'],[15.2,'shock'],[17.0,'o'],[18.0,'flat'],[19.3,'scream'],[20.8,'squint'],[21.7,'grin'],[22.1,'shock'],[23.1,'flat'],[25.2,'right'],[26.3,'scream'],[27.0,'shut'],[27.6,'ok'],[28.4,'happy'],[31.0,'shut'],[31.6,'happy'],[32.4,'shock'],[33.0,'flat']]);
 if(t>1.25&&pq.air&&t<22){const s=Math.sin(t*22)*.5;pip.aL.rotation.z+=s;pip.aR.rotation.z+=s}
 // ceiling stroll toward the sandwich that landed there
 if(seg(t,3.2,5.1)){}
 if(seg(t,14.2,19.3)){const u=smooth(t,14.4,15.0);ry=lerp(.3,1.0,u);z=lerp(.55,.75,u);x=lerp(-.75,-.95,u)}
 const T0=20.95;if(t>=T0&&t<27.3){const u=smooth(t,T0,21.5);ry=lerp(.3,.9,u);x+=.0}
 if(seg(t,21.0,21.6))y+=.55*bump(t,21.0,.6);
 const seated=t>=27.6;if(seated){const u=smooth(t,27.6,27.9);ry=.35}
 // Pip stays strapped to the floor in the last gag for a beat, then goes too
 if(t>32.4){const u=clamp((t-33.0)/.6),e=u*u;y=lerp(FOOT*PS,H-FOOT*PS,e);r=Math.PI*(u*u*(3-2*u));x=-.75;if(t<33)y=FOOT*PS}
 pip.g.position.set(x,y,z);pip.g.rotation.set(0,0,r);pip.core.rotation.y=0;pip.g.rotateY(ry);pip.g.scale.setScalar(PS);
 if(seg(t,30.0,32.2)){const mun=.5+.5*Math.sin(t*16);pip.head.position.y=.42+.02*mun}
 pip.g.updateMatrixWorld(true);const hR=pip.aR.hand.getWorldPosition(V()),hL=pip.aL.hand.getWorldPosition(V()),hm=hR.clone().add(hL).multiplyScalar(.5);
 const front=V(Math.sin(ry)*.26,.05,Math.cos(ry)*.26);const near=V(hm.x,hm.y,hm.z).add(front);
 if(t<1.25){swH.position.copy(near).add(V(0,.0,0));swH.rotation.set(0,0,0)}else if(t<1.9){const u=(t-1.25)/.6;const q=place(t,.18,.3,2.0,7);swH.position.lerpVectors(near,V(q.p[0],q.p[1],.25),clamp(u*1.4))}
 if(t>=26.95&&t<32.4){const u=smooth(t,27.7,28.1);swH.position.lerp(near,u);swH.rotation.set(0,0,0)}
 if(t>=32.4){const u=clamp((t-32.4)/.55);swH.position.lerpVectors(near.clone().setY(1.3),V(.3,H-.18,.5),u*u);swH.position.x=lerp(-.55,.3,u*u);swH.rotation.set(0,0,Math.PI*u)}
 sw.scale.setScalar(t>29.9&&t<35?1-.0:1);
 // hamster
 const inW=t<21.35||t>=25.95;const run=(t<20.95&&!seg(t,17.0,19.0))||t>31.9;const sp=t<16.9?14:t<19?0:t<21?22:t>31.9?20:0;let ang;if(t<17)ang=t*7;else if(t<19)ang=119;else if(t<20.95)ang=119-(t-19)*11;else if(t<31.9)ang=119-21.45;else ang=97.55+(t-31.9)*9;wh.rotation.z=-ang;
 const face=t<17?1:t<19?0:t<20.95?-1:t<31.9?0:1;const A={...APOSE},F={...AFACE};const wp=V(WX,WY-WR+.1,ZB+.38);let hp=wp.clone(),hry=face*Math.PI/2,hrz=0;
 if(run){const f=Math.sin(t*sp*1.6);A.fl=f*.9;A.br=f*.9;A.fr=-f*.9;A.bl=-f*.9;A.y=.05*Math.abs(Math.sin(t*sp*1.6));F.open=1.1}else{A.hx=-.1;F.look=[t<19?-.6:0,.2]}
 if(seg(t,17.0,17.4))A.y=.2*bump(t,17.0,.35);if(seg(t,17.6,18.9)){A.hz=.12*Math.sin(t*4);F.mh=.8}
 const hold=near.clone().add(V(.02,-.22,.08));if(t>=21.0&&t<21.45){hp.lerpVectors(wp,hold,smooth(t,21.0,21.45));hp.y+=.4*bump(t,21,.45);hry=0}
 else if(t>=21.45&&t<25.3){hp.copy(hold);hry=.25;A.crouch=.4;F.open=t>22&&t<23?1.2:.9;A.wag=1}
 else if(t>=25.3&&t<25.95){hp.lerpVectors(hold,wp,smooth(t,25.3,25.95));hry=0;hrz=(t-25.3)/.65*Math.PI*2}
 if(seg(t,25.95,31.9)){A.crouch=.35;hry=-.35;if(t>28.3){A.hx=.18+.1*Math.sin(t*17);F.open=.35;F.mh=.7+.5*Math.sin(t*17)}}
 ham.g.position.copy(hp);ham.g.rotation.set(0,hry,hrz);ham.pose(A);ham.face(F);
 // hamster's share of lunch
 crumb.visible=seg(t,27.95,31.9);if(crumb.visible){const u=smooth(t,27.95,28.35);const e=wp.clone().add(V(-.12,.12,.36));crumb.position.lerpVectors(near,e,u);crumb.position.y+=.5*bump(t,27.95,.4);crumb.scale.setScalar(.42*(1-.95*smooth(t,28.6,31.8)))}
 pops(t);
 // speed lines while falling
 let gi=0;while(gi<G.length-1&&t>=G[gi+1][0])gi++;const gs=G[gi],du=t-gs[0];const on=gi>0&&gs[1]!=='N'&&du<.55;lines.forEach((m,j)=>{m.visible=on;if(on){const[a,b,c]=lr[j];const s=gs[1];const dir=s==='D'?-1:s==='U'?1:s==='L'?-1:1;const off=((b+du*2.2)%1);if(s==='D'||s==='U'){m.position.set((a*2-1)*W*.95,dir>0?off*H:H-off*H,.9-c*1.5);m.rotation.z=0}else{m.position.set(dir>0?-W+off*2*W:W-off*2*W,a*H,.9-c*1.5);m.rotation.z=Math.PI/2}m.scale.y=.5+c*.6}});
 let k=0;for(const[T,s]of G.slice(1))if(s!=='N'&&t>T+.55)k+=.11*Math.exp(-(t-T-.55)*8);const[ax,ay]=shake(t,Math.min(.14,k),48);
 const c=kf(t,[[0,[-.3,1.7,6.6]],[.9,[-.2,1.9,7.2]],[1.5,[0,2.6,10.6]],[13.2,[0,2.6,10.6]],[14.6,[-.1,2.5,9.6]],[16.4,[.0,2.6,8.2]],[17.3,[.05,2.8,5.6]],[18.8,[.05,2.8,5.4]],[19.5,[0,2.6,10.6]],[21,[0,2.4,9.8]],[22.4,[0,2.6,10.4]],[25.2,[0,2.6,9.8]],[26.4,[0,2.6,10.4]],[28,[-.1,2.0,8.2]],[31.8,[-.15,2.0,7.6]],[32.6,[0,2.6,10.6]],[35,[0,2.65,10.4]]]);
 const l=kf(t,[[0,[-.45,1.3,0]],[.9,[-.35,1.45,0]],[1.5,[0,2.75,0]],[13.2,[0,2.75,0]],[14.6,[-.15,2.35,0]],[16.4,[-.1,2.5,-.5]],[17.3,[.05,2.95,-1.5]],[18.8,[.05,2.95,-1.5]],[19.5,[0,2.75,0]],[21,[-.1,2.5,0]],[22.4,[0,2.7,0]],[25.2,[0,2.6,0]],[26.4,[0,2.7,0]],[28,[-.2,2.0,0]],[31.8,[-.25,2.0,0]],[32.6,[0,2.75,0]],[35,[0,2.75,0]]]);
 cam.position.set(c[0]+ax,c[1]+ay,c[2]);cam.lookAt(l[0]+ax*.5,l[1]+ay*.5,l[2])});
