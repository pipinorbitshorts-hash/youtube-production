import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,cap,kf,clamp,lerp,ease,rng,shake,tex} from './kit7.js';
import TL from '../tl/reef.json';
const K=scene7(TL,{env:.25,exposure:1.05}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#0d5f86');scene.fog=new THREE.Fog('#1177a0',11,26);
const key=sun([-3,10,8],2.5,'#e8fbff',7);scene.add(new THREE.HemisphereLight('#7fdcff','#2c5a4a',1.0));
// smooth 3D noise
const Pm=(()=>{const R=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return[...a,...a]})();
const hsh=(x,y,z)=>Pm[(Pm[(Pm[x&255]+y)&255]+z)&255]/255;
const ns=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=ease.io,u=f(x-X),v=f(y-Y),w=f(z-Z);let r=0;for(let i=0;i<8;i++){const a=i&1,b=i>>1&1,c=i>>2&1;r+=hsh(X+a,Y+b,Z+c)*(a?u:1-u)*(b?v:1-v)*(c?w:1-w)}return r};
const fbm=(x,y,z)=>ns(x,y,z)*.55+ns(x*2.1,y*2.1,z*2.1)*.28+ns(x*4.3,y*4.3,z*4.3)*.17;
// reef pattern, shared by the rock and by the fish: that is the camouflage
const C=['#7a3f4e','#b5604f','#d98f63','#8f5a7d','#e9c08c'].map(x=>new THREE.Color(x)),tmp=new THREE.Color();
const paint=(x,y,z)=>{const a=fbm(x*1.5+9,y*1.5,z*1.5),b=ns(x*4.2,y*4.2+30,z*4.2),c=ns(x*5.5+y*2+50,y*5.5-x*2,z*5.5);tmp.copy(C[0]).lerp(C[1],clamp((a-.34)*4)).lerp(C[3],clamp((b-.6)*5)*.85).lerp(C[2],clamp((a-.55)*6)*.8);tmp.lerp(C[4],.7*ease.io(clamp((c-.6)*6)));tmp.lerp(C[0],.55*ease.io(clamp((.32-c)*6)));return tmp};
const wz=(x,y)=>(fbm(x*.55+3,y*.55,2)-.5)*3.4+(fbm(x*1.7,y*1.7,8)-.5)*.9+(ns(x*6,y*6,4)-.5)*.13+Math.max(0,-y-2.4)*.35;
function colored(g,fn){const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const k=fn(p.getX(i),p.getY(i),p.getZ(i));c.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g}
{const g=new THREE.PlaneGeometry(11,13,330,390),p=g.attributes.position;g.translate(0,.4,0);for(let i=0;i<p.count;i++)p.setZ(i,wz(p.getX(i),p.getY(i)));colored(g,paint);g.computeVertexNormals();mesh(g,mat('#fff',{vertexColors:true,roughness:.85}),null,scene)}
// sand floor
const sy=(x,z)=>-2.8+(ns(x*.8,z*.8,1)-.5)*.35+Math.sin(z*7+x*1.2+Math.sin(x*2)*.8)*.022-.09*(z-1);
const SC=[new THREE.Color('#d9bd8a'),new THREE.Color('#b8945f'),new THREE.Color('#f0dcb0')];const sand=(x,z)=>{const c=ns(x*11,z*11,5);tmp.copy(SC[0]).lerp(SC[1],clamp((ns(x*2,z*2,9)-.45)*2)*.6);tmp.lerp(SC[2],.7*clamp((c-.6)*6));tmp.lerp(SC[1],.6*clamp((.34-c)*6));return tmp};
{const g=new THREE.PlaneGeometry(12,8,300,200);g.rotateX(-Math.PI/2);g.translate(0,0,3);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,sy(p.getX(i),p.getZ(i)));colored(g,(x,y,z)=>sand(x,z));g.computeVertexNormals();mesh(g,mat('#fff',{vertexColors:true,roughness:.95}),null,scene)}
// corals
const Q=rng(21),sway=[];const surf=(x,y)=>V(x,y,wz(x,y));
const FX=.95,FY=.35; // the hidden fish sits here
const clear=(x,y,r=1.35)=>Math.hypot((x-FX)/1.25,y-FY)>r;
function branch(par,m,len,r,d){const c=cap(r,len,m,[0,len/2,0],par);if(!d){sph(r*1.25,m,[0,len,0],par);return}const n=2+Math.floor(Q()*2);for(let i=0;i<n;i++){const g=new THREE.Group();g.position.y=len*.92;g.rotation.set((Q()-.5)*1.1,0,(i-(n-1)/2)*.75+(Q()-.5)*.3);par.add(g);branch(g,m,len*.74,r*.8,d-1)}}
[[-2.3,2.0,'#ff7fae',.42],[2.35,2.7,'#ffd04d',.36],[-2.35,-1.0,'#ff9f4a',.5],[2.5,-1.9,'#c98bff',.5],[-.9,-2.3,'#ff6f7f',.4],[-.6,3.0,'#7fe0c0',.34]].forEach(([x,y,c,l])=>{const g=new THREE.Group();g.position.copy(surf(x,y));g.position.z+=.05;g.rotation.x=.55;scene.add(g);const m=mat(c,{roughness:.6});for(let i=0;i<4;i++){const h=new THREE.Group();h.rotation.set((Q()-.5)*.8,Q()*6,(i-1.5)*.38);g.add(h);branch(h,m,l,.075,2)}sway.push([g,Q()*6,.012])});
[[-1.6,.7,.62,'#8fbf5a'],[1.9,-1.0,.6,'#4fb6a5'],[-2.6,3.3,.6,'#d9a441'],[1.1,2.3,.42,'#e07aa8'],[-.3,-1.35,.36,'#d2c25a']].forEach(([x,y,r,c],k)=>{const g=new THREE.SphereGeometry(r,150,100),p=g.attributes.position,a=new THREE.Color(c),b=a.clone().multiplyScalar(.45);const f=(x,y,z)=>Math.sin((fbm(x*2.2+k*7,y*2.2,z*2.2))*46);const cs=[];for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i),s=f(v.x,v.y,v.z);v.multiplyScalar(1+.035*s);p.setXYZ(i,v.x,v.y,v.z);const q=b.clone().lerp(a,clamp(s*.8+.6));cs.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));g.computeVertexNormals();mesh(g,mat('#fff',{vertexColors:true,roughness:.75}),surf(x,y).toArray(),scene)});
for(let i=0;i<9;i++){const x=(Q()-.5)*5.6,y=-3+Q()*6.3;if(!clear(x,y,1.5))continue;const g=new THREE.Group();g.position.copy(surf(x,y));g.rotation.x=.9;scene.add(g);const m=mat(['#a78bff','#ffb35c','#6fd6c9'][i%3],{roughness:.7}),n=3+Math.floor(Q()*3);for(let k=0;k<n;k++){const h=.25+Q()*.4,a=k*2.4,q=.15*Math.sqrt(k);cyl(.1,.075,h,m,[Math.cos(a)*q,h/2,Math.sin(a)*q],g);const t=mesh(new THREE.TorusGeometry(.09,.028,10,24),m,[Math.cos(a)*q,h,Math.sin(a)*q],g);t.rotation.x=Math.PI/2;cyl(.075,.075,.02,mat('#2b1b33'),[Math.cos(a)*q,h,Math.sin(a)*q],g)}}
// anemones
const ten=[];[[-1.0,-.35,'#9be36a'],[2.5,.9,'#ff9bd0'],[-2.7,.45,'#8fd0ff']].forEach(([x,y,c])=>{const g=new THREE.Group();g.position.copy(surf(x,y));g.rotation.x=.9;scene.add(g);const m=mat(c,{roughness:.5});for(let i=0;i<30;i++){const a=i*2.4,r=.055*Math.sqrt(i),h=new THREE.Group();h.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.add(h);cap(.032,.34,m,[0,.18,0],h);sph(.045,mat('#fff2fb'),[0,.37,0],h);ten.push([h,a,r])}});
// kelp ribbons in front edges
const kelp=[];[[-3.0,-3,1.6],[-2.6,-3,2.1],[3.0,-3.1,1.9]].forEach(([x,y,z],k)=>{for(let j=0;j<3;j++){const L=[];let par=new THREE.Group();par.position.set(x+j*.16-.1,y,z);scene.add(par);const m=mat(['#4f9d45','#6bb04a','#3f8a50'][j],{roughness:.6,side:THREE.DoubleSide});for(let i=0;i<9+j*2;i++){const g=new THREE.Group();g.position.y=i?.33:0;par.add(g);const q=sph(.11,m,[0,.17,0],g);q.scale.set(1.1-.06*i,1.9,.18);L.push(g);par=g}kelp.push([L,k*2+j])}});
// --- the hidden fish: lumpy body wearing the rock pattern sampled where it rests
const fish=new THREE.Group();scene.add(fish);const base=V(FX,FY,wz(FX,FY)+.18);
{const g=new THREE.SphereGeometry(1,150,110),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const tp=x>0?1-.62*x**1.7:1-.1*x*x;y*=.56*tp;z*=.42*tp;x*=.98;const n=(fbm(x*3+5,y*3,z*3)-.5)*.16+(ns(x*9,y*9,z*9)-.5)*.06;const l=Math.hypot(x,y,z)||1;p.setXYZ(i,x+x/l*n,y+y/l*n,z+z/l*n)}colored(g,(x,y,z)=>paint(x+FX,y+FY,z+base.z));g.computeVertexNormals();mesh(g,mat('#fff',{vertexColors:true,roughness:.85}),null,fish)}
function fin(pts,seed){const s=new THREE.Shape();s.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)s.lineTo(...pts[i]);const g=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:8});return g}
const finG=(pts,pos,par)=>{const h=new THREE.Group();h.position.set(...pos);par.add(h);let g=fin(pts);g=colored(g,(x,y,z)=>paint(x+pos[0]+FX,y+pos[1]+FY,base.z).multiplyScalar(.62));mesh(g,mat('#fff',{vertexColors:true,roughness:.85,side:THREE.DoubleSide}),null,h);return h};
const tail=finG([[0,-.13],[.32,-.42],[.55,-.36],[.48,-.1],[.58,.1],[.5,.38],[.3,.42],[0,.13]],[.86,0,0],fish);
const dors=finG([[-.55,0],[-.5,.22],[-.36,.16],[-.27,.33],[-.12,.23],[0,.36],[.12,.22],[.27,.28],[.42,.1],[.55,0]],[-.05,.42,0],fish);
const pec=finG([[0,.08],[.22,.2],[.42,.1],[.46,-.1],[.34,-.26],[.12,-.24],[0,-.08]],[-.22,-.2,.36],fish);
const eye=new THREE.Group();eye.position.set(-.6,.16,.31);fish.add(eye);{const ring=sph(.13,mat('#c98256',{roughness:.6}),null,eye);ring.scale.z=.6;const e=sph(.095,mat('#f2c14a',{roughness:.12}),[0,0,.05],eye);e.scale.z=.6;const p=sph(.055,mat('#0c0c12',{roughness:.05}),[0,0,.105],eye);p.scale.set(.7,1.2,.4);sph(.017,mat('#fff',{emissive:'#fff',emissiveIntensity:.8}),[.025,.035,.13],eye);eye.p=p}
const lid=sph(.137,mat('#a85d50',{roughness:.8}),null,eye);
{const m=mesh(new THREE.TorusGeometry(.2,.022,8,30,1.7),mat('#4a2430'),[-.86,-.06,.14],fish);m.rotation.set(0,-.7,3.75)}
fish.scale.setScalar(.9);
// --- second fish: a flatfish under the sand
const flat=new THREE.Group();scene.add(flat);const FP=[-.75,2.1];
{const g=new THREE.SphereGeometry(1,110,60),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),r=1+.045*Math.sin(a*22);p.setXYZ(i,x*.78*r,y*.09,z*.52*r)}colored(g,(x,y,z)=>sand(x+FP[0],z+FP[1]));g.computeVertexNormals();mesh(g,mat('#fff',{vertexColors:true,roughness:.9}),null,flat);
 const s=new THREE.Shape();s.moveTo(0,-.1);s.lineTo(.34,-.27);s.lineTo(.42,0);s.lineTo(.34,.27);s.lineTo(0,.1);const f=new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false});f.rotateX(Math.PI/2);f.translate(.7,0,0);colored(f,(x,y,z)=>sand(x+FP[0],z+FP[1]));mesh(f,mat('#fff',{vertexColors:true,roughness:.9}),null,flat);
 for(const k of[-1,1]){const h=sph(.085,mat('#c9a56c',{roughness:.8}),[-.48,.08,k*.12],flat);const e=sph(.05,mat('#0d0d14',{roughness:.05}),[-.49,.14,k*.12+.02],flat);sph(.014,mat('#fff',{emissive:'#fff'}),[-.47,.185,k*.12+.04],flat)}}
const puffs=[...Array(26)].map(()=>{const m=sph(.12,new THREE.MeshStandardMaterial({color:'#dcc394',transparent:true,opacity:0,roughness:1}),null,scene);m.castShadow=false;return{m,a:Q()*6.28,r:.3+Q()*.9,u:.3+Q()*.6}});
// school of small background fish + bubbles + light shafts
const school=[...Array(9)].map((_,i)=>{const g=new THREE.Group();scene.add(g);const m=mat('#ffe14d',{roughness:.3});const b=sph(.13,m,null,g);b.scale.set(1.35,.8,.4);const t=mesh(new THREE.ConeGeometry(.1,.17,4),m,[.21,0,0],g);t.rotation.z=Math.PI/2;t.scale.z=.3;sph(.022,mat('#111'),[-.1,.03,.05],g);return{g,o:[i*.42+Q()*.3,(Q()-.5)*.9,Q()*.6],q:Q()*6}});
const bub=[...Array(24)].map(()=>{const m=sph(.03+Q()*.04,new THREE.MeshStandardMaterial({color:'#dff8ff',transparent:true,opacity:.45,roughness:.05}),null,scene);m.castShadow=false;return{m,x:(Q()-.5)*6,z:1+Q()*2.5,p:Q()*9,v:.7+Q()*.6}});
const shafts=[...Array(5)].map((_,i)=>{const m=mesh(new THREE.PlaneGeometry(.9,14),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.07,map:tex(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#000');g.addColorStop(.5,'#bff');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,w,h);const v=c.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'#000');c.fillStyle=v;c.fillRect(0,0,w,h)})}),[-2.6+i*1.3,1,2.6],scene);m.castShadow=m.receiveShadow=false;m.rotation.z=.25;return m});
const swim=T.din+0; // first fish darts at the end of the reveal
const lift=T.two+1.55+.45;
music('calm',0,E.cd,.8);music('tense',E.cd+.05,E.cd+4.6,.55);music('calm',E.cd+4.6,T.there,.8);music('chill',T.there,TL.dur,.8);sfx(0,'bubbles',.3,0,TL.dur-.2);ticks(E.cd+.05,5);sfx(E.hint-.3,'pop',.3);sfx(E.hint+.5,'pop',.3);sfx(T.there,'reveal',.45);sfx(T.eye-.2,'whoosh',.4,.2);sfx(T.din+1.7,'splash',.45,-.2);sfx(T.two-.1,'hush',.3,0,1);sfx(T.sand-.15,'splash',.6);sfx(T.sand+.1,'reveal',.4);sfx(T.sand+1.9,'whoosh',.5,.4);sfx(E.end+.1,'ding',.3);
const OUT=[];{const f=(x,y)=>OUT.push([x,y]);[[-1.03,-.02],[-.93,.22],[-.72,.42],[-.58,.68],[-.3,.78],[0,.82],[.3,.74],[.55,.45],[.88,.2],[1.18,.45],[1.42,.44],[1.4,.1],[1.45,-.12],[1.42,-.4],[1.15,-.45],[.88,-.2],[.55,-.42],[.1,-.6],[-.4,-.6],[-.8,-.42],[-1.0,-.2]].forEach(p=>f(...p))}
const curve=(c,p,a,col)=>{const n=p.length*8;c.save();c.lineCap=c.lineJoin='round';for(const[cc,w]of[['#14121f',26],[col,14]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();for(let k=0;k<=n*a;k++){const i=Math.floor(k/8),u=k/8-i,g=j=>p[(i+j+p.length)%p.length],q=[0,1].map(d=>{const[A,B,C2,D]=[g(-1)[d],g(0)[d],g(1)[d],g(2)[d]];return .5*(2*B+(C2-A)*u+(2*A-5*B+4*C2-D)*u*u+(3*B-A-3*C2+D)*u*u*u)});k?c.lineTo(...q):c.moveTo(...q)}c.stroke()}c.restore()};
window.hud=(c,t,text)=>{const D=v=>K.project(v);
 const cd=E.cd+.05;countdown(c,t,cd,5,540,1500,text,105);
 if(t>T.there&&t<T.din+1.6){fish.updateMatrixWorld();const p=OUT.map(([x,y])=>D(V(x*1.04,y*1.04,.1).applyMatrix4(fish.matrixWorld)));curve(c,p,ease.io(seg(t,T.there,T.there+.8)),'#ffd23f')}
 if(t>T.sand+.35&&t<T.sand+1.8){flat.updateMatrixWorld();const p=[...Array(18)].map((_,i)=>{const a=i/18*6.283;return D(V(Math.cos(a)*1.0+.12,0,Math.sin(a)*.64).applyMatrix4(flat.matrixWorld))});curve(c,p,ease.io(seg(t,T.sand+.35,T.sand+.9)),'#5ff0a0')}};
K.expose(t=>{
 ten.forEach(([h,a,r])=>{h.rotation.set(Math.sin(t*1.6+a)*.22+Math.sin(a)*r*1.6,0,Math.cos(t*1.3+a)*.22-Math.cos(a)*r*1.6)});sway.forEach(([g,p,a])=>{g.rotation.z=Math.sin(t*1.1+p)*a});kelp.forEach(([L,p])=>L.forEach((g,i)=>{g.rotation.z=Math.sin(t*1.2+p-i*.45)*.09;g.rotation.x=.02}));
 school.forEach(s=>{const u=((t*.75+s.o[0]+5)%13)-6.5;s.g.position.set(-u*1.0,3.1+s.o[1]*.6+Math.sin(t*2+s.q)*.08,3+s.o[2]);s.g.rotation.y=Math.sin(t*14+s.q)*.18});
 bub.forEach(b=>{b.m.position.set(b.x+Math.sin(t*2+b.p)*.08,((t*b.v+b.p)%9)-4.2,b.z)});shafts.forEach((s,i)=>{s.material.opacity=.05+.035*Math.sin(t*.7+i*1.7)});key.intensity=2.4+.18*Math.sin(t*2.1)+.12*Math.sin(t*3.7);
 // hidden fish: breathing, a blink for the hint, then it leaves
 const go=t-(T.din+1.75);const br=Math.sin(t*1.8)*.006;fish.scale.set(.9,.9*(1+br),.9);
 const lk=t>E.hint-.5&&t<T.there?Math.sin((t-E.hint+.5)*4)*.5:t>T.eye?.4*Math.sin(t*1.5):0;eye.p.position.x=lk*.05;const b1=[E.hint-.3,E.hint+.5,T.eye+.8].some(x=>t>x&&t<x+.16);lid.scale.setScalar(b1?.94:.8);lid.position.z=b1?0:-.02;lid.scale.z*=.75;
 if(go<0)fish.position.copy(base).add(V(0,0,.0));else{const k=go;fish.position.copy(base).add(V(-.4*k-5.2*k*k,.5*k+.6*k*k,1.6*Math.min(k,.8)))}
 fish.rotation.set(0,go>0?Math.sin(go*22)*.16:0,go>0?-.12*Math.min(1,go*3):0);tail.rotation.y=go>0?Math.sin(go*30)*.7:0;pec.rotation.y=-.35+(go>0?Math.sin(go*26)*.5:Math.sin(t*1.8)*.03);fish.visible=go<2;
 // flatfish: buried so only the eyes show, then it lifts and swims off
 const L=t-(T.sand-.1),h=ease.out(clamp(L/.6));const gx=L>1.95?(L-1.95):0;const Y=sy(...FP);
 flat.position.set(FP[0]+gx*.5+gx*gx*2.6-0,Y-.155+(L>0?h*.75:0)+gx*.55,FP[1]);flat.rotation.set(L>0?.42*h:.04,gx>0?Math.PI*ease.io(clamp(gx/.35)):0,(L>0?Math.sin(L*9)*.07*h:0)+(L>-1.2&&L<0?Math.sin(t*40)*.012:0));flat.visible=gx<2.2;
 puffs.forEach(p=>{const u=L/1.6;const on=u>0&&u<1;p.m.visible=on;if(on){p.m.position.set(FP[0]+Math.cos(p.a)*p.r*(.5+u*1.1),Y+.05+p.u*Math.sin(u*2.4)*.7,FP[1]+Math.sin(p.a)*p.r*.6*(.6+u));p.m.scale.setScalar(.6+u*2.2);p.m.material.opacity=.55*(1-u)}});
 const p=kf(t,[[0,[0,-.35,11.9]],[E.cd+5.05,[0,-.35,11.6]],[T.there,[.05,0,11.3]],[T.there+.7,[.75,.15,8.2]],[T.eye-.2,[.8,.2,7.8]],[T.eye+.5,[.42,.35,5.6]],[T.din,[.42,.35,5.4]],[T.din+.6,[.4,.2,8.6]],[T.din+1.9,[.3,.2,8.8]],[T.two+.3,[0,-.35,11.7]],[T.sand-.3,[0,-.35,11.5]],[T.sand+.3,[-.3,-1.75,9.2]],[T.sand+1.8,[-.1,-1.7,9.2]],[T.end+.4,[0,-.35,11.9]],[TL.dur,[0,-.35,11.6]]]);
 cam.position.set(p[0],p[1]+.55,p[2]);cam.lookAt(p[0],p[1],0);cam.fov=40;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
