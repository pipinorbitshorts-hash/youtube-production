// Felt-style animals: seamless bodies meshed from smooth-blended shapes, two-bone legs, real rotating eyes and lids.
import {THREE,mat,mesh,sph,box,cyl,cap,clamp,lerp,ease,rng,tex} from './common.js';
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const U={t:{value:0},caust:{value:0}};
const NOISE=`float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}\n`;
// every standard material gets optional felt fuzz (defines.FUZZ) and optional water caustics (U.caust)
THREE.MeshStandardMaterial.prototype.onBeforeCompile=function(s){
  s.uniforms.uT=U.t;s.uniforms.uC=U.caust;
  s.vertexShader='varying vec3 vObj;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvObj=position;');
  s.fragmentShader='varying vec3 vObj;uniform float uT,uC;\n'+NOISE+s.fragmentShader
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  #ifdef FUZZ
  {vec3 q=vObj*FUZZ;float a=vn(q),b=vn(q+vec3(.35,0,0)),c=vn(q+vec3(0,.35,0)),d=vn(q+vec3(0,0,.35));vec3 g=vec3(b-a,c-a,d-a);normal=normalize(normal-mat3(viewMatrix)*g*.6);diffuseColor.rgb*=.86+.28*a;}
  #endif`)
  .replace('#include <opaque_fragment>',`
  #ifdef FUZZ
  {float rim=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*rim*.55;}
  #endif
  if(uC>0.){vec3 wp=transpose(mat3(viewMatrix))*(-vViewPosition-viewMatrix[3].xyz);vec3 wn=transpose(mat3(viewMatrix))*normalize(vNormal);
   vec2 p=wp.xz*1.15+wp.y*.35;float c=0.;for(int i=0;i<2;i++){float fi=float(i);vec2 q=p*(1.+fi*.6)+vec2(uT*.35,-uT*.27)*(1.-2.*fi);q+=.55*vec2(sin(q.y*1.7+uT*.9),cos(q.x*1.5-uT*.8));c+=pow(1.-abs(sin(q.x*1.3)*.5+sin(q.y*1.5+q.x*.6)*.5),7.);}
   outgoingLight+=diffuseColor.rgb*vec3(.75,1.,.95)*c*uC*clamp(wn.y*.8+.25,0.,1.);}
  #include <opaque_fragment>`)};
export const felt=(color='#fff',o={})=>{const m=mat(color,{roughness:.95,...o});m.defines={...m.defines,FUZZ:(o.fz||46).toFixed(1)};delete m.fz;return m};
const col=c=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]};
const mix3=(a,b,k)=>[0,1,2].map(i=>lerp(a[i],b[i],clamp(k)));
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
// ---- smooth-union SDF -> mesh (surface nets)
function field(P,k0){const S=P.map(q=>{const o={...q,k:q.k??k0};if(q.rot){o.q=new THREE.Quaternion().setFromEuler(new THREE.Euler(...q.rot)).invert()}return o});const v=V();
  return(x,y,z)=>{let d=1e3;for(const q of S){let e;if(q.a){const bx=q.b[0]-q.a[0],by=q.b[1]-q.a[1],bz=q.b[2]-q.a[2],px=x-q.a[0],py=y-q.a[1],pz=z-q.a[2];const h=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));e=Math.hypot(px-bx*h,py-by*h,pz-bz*h)-lerp(q.ra,q.rb??q.ra,h)}
    else{v.set(x-q.c[0],y-q.c[1],z-q.c[2]);if(q.q)v.applyQuaternion(q.q);const r=q.r;const a=Math.hypot(v.x/r[0],v.y/r[1],v.z/r[2]),b=Math.hypot(v.x/r[0]**2,v.y/r[1]**2,v.z/r[2]**2);e=b<1e-6?-Math.min(...r):a*(a-1)/b}
    const k=q.k;if(q.sub){const h=clamp(.5-.5*(d+e)/k);d=lerp(d,-e,h)+k*h*(1-h)}else{const h=clamp(.5+.5*(d-e)/k);d=lerp(d,e,1-h===1?0:h)-k*h*(1-h);}}return d}}
export function blob(P,{res=.035,k=.12,color,m,parent,pos}={}){
  const f=field(P,k);let lo=[9,9,9],hi=[-9,-9,-9];for(const q of P){if(q.sub)continue;const pts=q.a?[[q.a,q.ra],[q.b,q.rb??q.ra]].map(([p,r])=>[p,[r,r,r]]):[[q.c,q.rot?Array(3).fill(Math.max(...q.r)):q.r]];for(const[p,r]of pts)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]-r[i]-.08);hi[i]=Math.max(hi[i],p[i]+r[i]+.08)}}
  const n=lo.map((l,i)=>Math.ceil((hi[i]-l)/res)+1),[nx,ny,nz]=n,I=(i,j,l)=>i+nx*(j+ny*l);const F=new Float32Array(nx*ny*nz);for(let l=0;l<nz;l++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[I(i,j,l)]=f(lo[0]+i*res,lo[1]+j*res,lo[2]+l*res);
  const id=new Int32Array(F.length).fill(-1),pos_=[],nor=[],cl=[],idx=[];const E=[];for(let a=0;a<8;a++)for(let b=0;b<3;b++)if(!(a>>b&1))E.push([a,a|1<<b]);
  const cc=color||(()=>[1,1,1]);
  for(let l=0;l<nz-1;l++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=[];let s=0;for(let a=0;a<8;a++){v[a]=F[I(i+(a&1),j+(a>>1&1),l+(a>>2))];if(v[a]<0)s++}if(!s||s===8)continue;let x=0,y=0,z=0,c=0;for(const[a,b]of E)if(v[a]<0!==v[b]<0){const h=v[a]/(v[a]-v[b]);x+=lerp(a&1,b&1,h);y+=lerp(a>>1&1,b>>1&1,h);z+=lerp(a>>2,b>>2,h);c++}
    let p=[lo[0]+(i+x/c)*res,lo[1]+(j+y/c)*res,lo[2]+(l+z/c)*res],g;for(let it=0;it<2;it++){const e=.004,d=f(...p);g=[f(p[0]+e,p[1],p[2])-f(p[0]-e,p[1],p[2]),f(p[0],p[1]+e,p[2])-f(p[0],p[1]-e,p[2]),f(p[0],p[1],p[2]+e)-f(p[0],p[1],p[2]-e)];const L=Math.hypot(...g)||1;g=g.map(q=>q/L);if(it===0)p=p.map((q,w)=>q-g[w]*clamp(d,-res,res))}
    id[I(i,j,l)]=pos_.length/3;pos_.push(...p);nor.push(...g);cl.push(...cc(p,g))}
  const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?idx.push(a,b,c,a,c,d):idx.push(a,c,b,a,d,c)};
  for(let l=1;l<nz-1;l++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=F[I(i,j,l)]<0;
    if(s!==F[I(i+1,j,l)]<0)quad(id[I(i,j-1,l-1)],id[I(i,j,l-1)],id[I(i,j,l)],id[I(i,j-1,l)],s);
    if(s!==F[I(i,j+1,l)]<0)quad(id[I(i-1,j,l-1)],id[I(i-1,j,l)],id[I(i,j,l)],id[I(i,j,l-1)],s);
    if(s!==F[I(i,j,l+1)]<0)quad(id[I(i-1,j-1,l)],id[I(i,j-1,l)],id[I(i,j,l)],id[I(i-1,j,l)],s)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos_,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));G.setIndex(idx);
  {const d=(m||felt());m=d.clone();m.defines={...d.defines}}m.onBeforeCompile=THREE.MeshStandardMaterial.prototype.onBeforeCompile;m.vertexColors=true;return mesh(G,m,pos,parent)}
// ---- tube rebuilt each frame from points (tails, tentacles, weeds, currents)
export function dynTube(n,rad,m,parent,R=12){const G=new THREE.BufferGeometry(),p=new Float32Array((n+1)*(R+1)*3),q=new Float32Array(p.length),uv=new Float32Array((n+1)*(R+1)*2),ix=[];for(let i=0;i<=n;i++)for(let j=0;j<=R;j++){uv.set([i/n,j/R],(i*(R+1)+j)*2);if(i<n&&j<R){const a=i*(R+1)+j,b=a+R+1;ix.push(a,a+1,b,b,a+1,b+1)}}G.setAttribute('position',new THREE.BufferAttribute(p,3));G.setAttribute('normal',new THREE.BufferAttribute(q,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.setIndex(ix);const M=mesh(G,m,null,parent);M.frustumCulled=false;
  const T=V(),N=V(1,0,0),B=V(),d=V();M.path=(fn,k=1)=>{const P=[];for(let i=0;i<=n;i++)P.push(fn(i/n));N.set(.9,.1,.42);for(let i=0;i<=n;i++){T.copy(P[Math.min(n,i+1)]).sub(P[Math.max(0,i-1)]).normalize();N.addScaledVector(T,-N.dot(T)).normalize();B.crossVectors(T,N);const r=rad(i/n)*k;for(let j=0;j<=R;j++){const a=j/R*6.28318;d.copy(N).multiplyScalar(Math.cos(a)).addScaledVector(B,Math.sin(a));const o=(i*(R+1)+j)*3;p[o]=P[i].x+d.x*r;p[o+1]=P[i].y+d.y*r;p[o+2]=P[i].z+d.z*r;q[o]=d.x;q[o+1]=d.y;q[o+2]=d.z}}G.attributes.position.needsUpdate=G.attributes.normal.needsUpdate=true;return P};return M}
// ---- eyes
const eyeTex={};function eyeMap(iris,pu){const k=iris+pu;return eyeTex[k]??=tex(1024,512,(c,w,h)=>{c.fillStyle='#fffdf8';c.fillRect(0,0,w,h);const x=w*.25,y=h*.5,r=w/6.283*.86;const g=c.createRadialGradient(x,y+r*.35,r*.1,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.18,iris);g.addColorStop(.8,iris);g.addColorStop(1,'#1a1420');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#0d0a12';c.beginPath();c.arc(x,y,r*pu,0,7);c.fill()})}
export function eye(par,p,r,iris,lidM,side=1){const g=new THREE.Group();g.position.set(...p);par.add(g);const b=sph(r,mat('#fff',{roughness:.12,map:eyeMap(iris,.6)}),null,g);b.castShadow=false;const h=sph(r*.2,new THREE.MeshBasicMaterial({color:'#fff'}),[r*.3,r*.38,r*.86],g),h2=sph(r*.1,new THREE.MeshBasicMaterial({color:'#fff'}),[-r*.3,-r*.3,r*.9],g);h.castShadow=h2.castShadow=false;
  const L=new THREE.Group();g.add(L);const l=mesh(new THREE.SphereGeometry(r*1.09,32,14,0,6.2832,0,1.5708),lidM,null,L);l.castShadow=false;l.material=lidM.clone();l.material.defines={...lidM.defines};l.material.side=THREE.DoubleSide;l.material.onBeforeCompile=THREE.MeshStandardMaterial.prototype.onBeforeCompile;
  const L2=new THREE.Group();g.add(L2);const l2=mesh(l.geometry,l.material,null,L2);l2.castShadow=false;l2.rotation.x=Math.PI;
  return{g,set({open=1,look=[0,0],pu=.6,tilt=0,squint=0}){b.rotation.set(-look[1]*.5,look[0]*.55,0);b.material.map=eyeMap(iris,Math.round(clamp(pu,.2,.9)*10)/10);l.rotation.x=lerp(.75,-1.25,open);L.rotation.z=tilt*side;L2.rotation.x=lerp(1.25,.0,Math.max(squint,open<.15?.62:0));L2.visible=squint>.02||open<.15;h.visible=h2.visible=open>.35}}}
// ---- four-legged rig. style: 'cat' | 'dog'
export function quad(o={}){
  const cat=o.style!=='dog';const S={base:cat?'#f0913a':'#d9a566',light:'#fff3e2',dark:cat?'#b95a1c':'#8a5a34',iris:cat?'#7fd34e':'#8a5a2c',stripes:cat,headS:1.12,leg:.68,fat:1,...o};
  const B=col(S.base),W=col(S.light),D=col(S.dark);const root=new THREE.Group();const bodyG=new THREE.Group();root.add(bodyG);const F=felt();const w=S.fat;
  const legM=felt(S.base),BY=S.leg+.06;
  blob([{c:[0,.03,.36],r:[.33*w,.36,.4]},{c:[0,-.0,-.05],r:[.33*w,.335,.5]},{c:[0,.0,-.46],r:[.35*w,.37,.4]},{a:[0,.12,.45],b:[0,.34,.6],ra:.25,rb:.2}],{k:.16,res:.04,m:F,parent:bodyG,color:p=>{let c=B;if(S.stripes){const s=Math.sin(p[2]*15+Math.sin(p[0]*7)*.8);c=mix3(c,D,ss(.45,.75,s)*ss(-.08,.12,p[1]))}if(S.spots)for(const[x,y,z,r]of[[.3,.12,.28,.2],[-.32,.15,.05,.24],[.3,.05,-.42,.23],[-.25,.3,-.55,.17],[0,.36,-.15,.19],[-.3,-.05,.5,.13]])c=mix3(c,D,ss(r+.02,r-.02,Math.hypot(p[0]-x,p[1]-y,(p[2]-z)*.85)+.02*Math.sin(p[1]*30+p[2]*24)));if(S.patch)c=mix3(c,D,ss(.02,.06,.33-Math.hypot(p[0]*.7-.1,p[1]-.25,p[2]+.2)));return mix3(c,W,ss(-.08,-.24,p[1]-ss(.35,.75,p[2])*.42))}});
  const headP=V(0,.36,.62);const H=new THREE.Group();root.add(H);const hs=S.headS;H.scale.setScalar(hs);
  const mz=cat?{c:[0,.1,.36],r:[.17,.115,.14]}:{a:[0,.1,.3],b:[0,.08,.52],ra:.19,rb:.15};
  blob([{c:[0,.22,.08],r:[.37,.33,.33]},{c:[-.17,.1,.14],r:[.22,.19,.22]},{c:[.17,.1,.14],r:[.22,.19,.22]},{...mz,k:.09}],{k:.12,res:.03,m:F,parent:H,color:p=>{let c=B;if(S.stripes){const s=Math.sin(p[0]*34+1.57);c=mix3(c,D,ss(.3,.7,s)*ss(.34,.42,p[1])*ss(.3,.2,Math.abs(p[0])))}if(S.patch)c=mix3(c,D,ss(.02,.06,.24-Math.hypot(p[0]-.18,p[1]-.27,p[2]-.3)));const m=Math.hypot(p[0]*.85,(p[1]-.05)*1.25,(p[2]-.45)*.75);c=mix3(c,W,ss(.27,.2,m));if(!cat&&S.blaze!==0)c=mix3(c,W,ss(.06,.035,Math.abs(p[0]))*ss(.05,.2,p[2]));return c}});
  const noseM=mat(cat?'#e8718a':'#241c22',{roughness:.25});const nose=sph(cat?.042:.075,noseM,cat?[0,.165,.5]:[0,.17,.655],H);nose.scale.set(1.25,.85,.8);nose.visible=S.nose!==0;
  const lm=mat('#5b2b2b',{roughness:.6}),mzf=cat?.485:.66;const mo=sph(.07,mat('#7a1f33',{roughness:.5}),[0,.02,mzf-.035],H);const ton=sph(.05,mat('#ff8fa3',{roughness:.5}),[0,-.01,mzf-.01],H);
  for(const k of[-1,1]){const pts=[];for(let i=0;i<=10;i++){const a=Math.PI*(1+i/10);pts.push(V(k*.045+Math.cos(a)*.045,.088+Math.sin(a)*.035,mzf+.012-Math.abs(k*.045+Math.cos(a)*.045)*.35))}const m=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,.0095,6),lm,null,H);m.castShadow=false}
  if(cat)for(const k of[-1,1])for(let i=0;i<3;i++){const c=cyl(.0022,.005,.4,mat('#fff'),[k*.33,.1+(i-1)*.035,.4],H);c.rotation.z=k*(1.45+(i-1)*-.16);c.rotation.y=k*.3;c.castShadow=false}
  const eyes=[-1,1].map(k=>eye(H,[k*(cat?.165:.155),cat?.265:.28,cat?.315:.33],cat?.108:.092,S.iris,felt(S.patch&&k>0?S.dark:S.base),k));
  const ears=[-1,1].map(k=>{const E=new THREE.Group();H.add(E);if(cat){E.position.set(k*.215,.43,.05);blob([{a:[0,-.05,0],b:[k*.05,.2,0],ra:.14,rb:.025},{c:[0,.06,.13],r:[.085,.16,.07],sub:true,k:.03}],{k:.04,res:.02,m:F,parent:E,color:p=>mix3(B,[.95,.5,.5],ss(.0,.04,p[2])*ss(.1,.06,Math.abs(p[0]-k*.02)))})}else if(S.ears==='side'){E.position.set(k*.27,.36,-.02);blob([{a:[0,0,0],b:[k*.3,-.06,.04],ra:.075,rb:.04},{c:[k*.16,-.03,.1],r:[.14,.05,.05],sub:true,k:.03}],{k:.05,res:.022,m:felt(),parent:E,color:p=>mix3(col(S.earC||S.base),[.95,.62,.6],ss(.02,.05,p[2]))})}else{E.position.set(k*.27,.42,.03);blob([{a:[0,0,0],b:[k*.07,-.3,.03],ra:.075,rb:.13},{c:[k*.03,-.15,.02],r:[.07,.2,.13]}],{k:.08,res:.025,m:felt(),parent:E,color:()=>D})}return E});
  if(S.collar){const c=mesh(new THREE.TorusGeometry(.235,.035,12,40),mat(S.collar,{roughness:.4}),[0,.27,.565],bodyG);c.rotation.x=Math.PI/2+.55;const t=cyl(.06,.06,.02,mat('#ffd23f',{metalness:.6,roughness:.25}),[0,.12,.8],bodyG);t.rotation.x=Math.PI/2-.3}
  const l1=S.leg*.5,l2=S.leg*.5;const legs=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([sx,sz])=>{const u=blob([{a:[0,0,0],b:[0,-l1,0],ra:sz>0?.12:.16,rb:.092}],{res:.035,m:legM,parent:root}),l=blob([{a:[0,0,0],b:[0,-l2+.06,0],ra:.092,rb:.075}],{res:.03,m:legM,parent:root}),f=blob([{c:[0,.06,.04],r:[.11,.075,.14]}],{res:.03,m:felt(S.light),parent:root});return{u,l,f,sx,sz,hip:V(sx*.19*w,-.06,sz>0?.38:-.44)}});
  const tail=dynTube(20,cat?u=>.072*(1-.25*u)*Math.sqrt(Math.max(.02,1-u**8)):u=>lerp(.09,.035,u)*Math.sqrt(Math.max(.02,1-u**8)),legM,root,12);
  const q=new THREE.Quaternion(),dn=V(0,-1,0),a=V(),b=V(),c=V();
  const rig={root,H,B:bodyG,S,pose(p={}){const{pos=[0,0,0],yaw=0,walk=null,stride=.42,gallop=0,crouch=0,sit=0,pitch=0,roll=0,by=0,bz=0,hy=0,hp=0,hr=0,open=1,look=[0,0],pu=.6,tilt=0,squint=0,mouth=0,tongue=0,tw=0,tu=.6,tc=0,ear=0,feet={},lie=0,sc=1,sq=0,head=[0,0,0],lift=0}=p;
    p={...p};root.position.set(...pos);root.rotation.set(0,yaw,0);root.scale.set(sc*(1+sq*.5),sc*(1-sq),sc*(1+sq*.5));
    const ph=(walk??0)*Math.PI*2;const wb=walk===null?0:Math.abs(Math.sin(ph*(gallop?.5:1)))*.05*(1+gallop);const pi=pitch-sit*.72+(gallop&&walk!==null?Math.sin(ph)*.13:0);
    bodyG.position.set(0,lerp(BY-crouch*.3-sit*.2,.35,lie)+wb+by,bz-sit*.05);bodyG.rotation.set(pi,0,roll+(walk!==null&&!gallop?Math.sin(ph)*.03:0));bodyG.updateMatrix();
    H.position.copy(headP).applyMatrix4(bodyG.matrix);H.position.x+=head[0];H.position.y+=head[1]-crouch*.05;H.position.z+=head[2];H.rotation.set(hp,hy,hr,'YXZ');
    legs.forEach((L,i)=>{a.copy(L.hip).applyMatrix4(bodyG.matrix);let fx=L.sx*.19*w,fy=0,fz=L.sz>0?.4:-.46;if(L.sz<0&&sit){fz=lerp(fz,-.12,sit);fx*=1+.45*sit}if(L.sz>0&&sit)fz=lerp(fz,.3,sit);
      if(walk!==null){const o=gallop?(L.sz>0?0:.5)+(L.sx>0?.06:0):(L.sx*L.sz>0?0:.5);const w_=((walk+o)%1+1)%1;if(w_<.5){fz+=stride*(.5-w_*2)}else{const x=(w_-.5)*2;fz+=stride*(-.5+ease.io(x));fy+=Math.sin(x*Math.PI)*.17*(1+gallop*.4)}}
      const ov=feet[i]||(lie?(L.sz>0?[L.sx*.17*w,0,.74,lie]:[L.sx*.3*w,0,-.12,lie]):null);let paw=0;if(ov){const k=ov[3]??1;fx=lerp(fx,ov[0],k);fy=lerp(fy,ov[1],k);fz=lerp(fz,ov[2],k);paw=ov[4]||0}fy+=lift;
      b.set(fx,fy+.07,fz);c.copy(b).sub(a);let d=c.length();const mx=(l1+l2)*.995;if(d>mx){c.multiplyScalar(mx/d);b.copy(a).add(c);d=mx}const x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));c.normalize();
      const bd=L.sz>0?-1:1;const n=V(0,-c.z,c.y).multiplyScalar(-bd);n.z=Math.abs(n.z)*bd;if(n.lengthSq()<1e-5)n.set(0,0,bd);n.normalize();const kn=V().copy(a).addScaledVector(c,x).addScaledVector(n,h);
      L.u.position.copy(a);L.u.quaternion.setFromUnitVectors(dn,V().copy(kn).sub(a).normalize());L.l.position.copy(kn);L.l.quaternion.setFromUnitVectors(dn,V().copy(b).sub(kn).normalize());L.f.position.set(b.x,b.y-.07,b.z);L.f.rotation.set(paw,0,0)});
    const base=V(0,.12,-.78).applyMatrix4(bodyG.matrix);tail.path(u=>{const an=lerp(cat?-.15:.5,tu*2.2,u);const len=cat?1.0:.62;const s=u*len;const sw=Math.sin(tw+u*1.6)*(.05+u*.28)*(cat?1:1.1)*(1+tc);return V(base.x+sw,Math.max(.08,base.y+Math.sin(an*Math.min(1,u*1.6))*s*(.55+.45*u)+(sit&&cat?-u*.25*sit:0)),base.z-Math.cos(an*u)*s*.8)});
    eyes.forEach(e=>e.set({open,look,pu,tilt,squint}));mo.scale.set(1.1,Math.max(.02,mouth*1.15),.5);mo.position.y=.05-mouth*.045;ton.visible=mouth>.2||tongue>0;ton.scale.set(.9,.35+tongue*1.3,.7);ton.position.y=.02-mouth*.07-tongue*.06;mo.visible=mouth>.03;
    ears.forEach((E,i)=>{const k=i?1:-1;if(cat)E.rotation.set(-ear*.3,0,-k*(.12+Math.max(0,-ear)*.9));else E.rotation.set(0,0,k*(.12+ear*.55))})}};rig.pose();return rig}
export const kitten=(o={})=>quad({headS:1.5,leg:.5,fat:.95,...o});
// ---- ducks (feet at y=0, facing +z). baby: yellow puffball
export function duck({baby=false,body=baby?'#ffd84a':'#fbf7ee',tint='#e9dcc4'}={}){const root=new THREE.Group(),b=new THREE.Group(),H=new THREE.Group();root.add(b);b.add(H);const F=felt('#fff',{fz:baby?60:40}),B=col(body),T=col(tint),O=mat('#ff8f1f',{roughness:.45});let eyes,wings;const s=baby?.42:1;
  if(baby){blob([{c:[0,0,0],r:[.42,.38,.46]},{a:[0,.05,-.35],b:[0,.22,-.52],ra:.14,rb:.05}],{k:.12,res:.035,m:F,parent:b,color:()=>B});H.position.set(0,.36,.22);blob([{c:[0,.18,0],r:[.36,.34,.34]},{a:[0,.48,-.02],b:[.03,.6,-.08],ra:.03,rb:.015,k:.05}],{k:.06,res:.03,m:F,parent:H,color:()=>B})}
  else{blob([{c:[0,0,-.05],r:[.5,.44,.72]},{c:[0,.05,.35],r:[.4,.42,.38]},{a:[0,.1,-.6],b:[0,.36,-.98],ra:.22,rb:.05},{a:[0,.2,.45],b:[0,.78,.52],ra:.24,rb:.17}],{k:.2,res:.045,m:F,parent:b,color:p=>mix3(B,T,ss(-.5,-.8,p[2]))});H.position.set(0,.86,.52);blob([{c:[0,.14,.03],r:[.27,.26,.3]},{a:[0,-.12,0],b:[0,.05,0],ra:.17,rb:.18}],{k:.08,res:.03,m:F,parent:H,color:()=>B})}
  const z=baby?.31:.29,y=baby?.14:.1;const bu=blob([{c:[0,0,.1],r:[baby?.12:.13,.045,baby?.13:.2]},{c:[0,.03,0],r:[.1,.07,.1]}],{k:.04,res:.018,m:O,parent:H,pos:[0,y,z]}),bl=blob([{c:[0,0,.08],r:[.095,.03,baby?.1:.16]}],{res:.018,m:mat('#f07a10'),parent:H,pos:[0,y-.03,z]});
  eyes=[-1,1].map(k=>{const e=eye(H,baby?[k*.165,.25,.245]:[k*.15,.21,.2],baby?.075:.068,'#3a2618',felt(body),k);e.g.rotation.y=k*.35;return e});
  wings=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*(baby?.38:.44),.1,baby?.05:.15);b.add(g);blob([{c:[0,-.1,baby?-.08:-.32],r:[.07,baby?.17:.27,baby?.22:.5]}],{res:.035,m:F,parent:g,color:p=>mix3(B,T,baby?0:ss(-.3,-.75,p[2]))});return g});
  const legH=baby?.2:.34,feet=[-1,1].map(k=>{const g=new THREE.Group();root.add(g);cyl(.035,.035,legH+.1,O,[0,(legH+.1)/2,0],g);blob([{c:[0,.03,.09],r:[.12,.03,.16]},{a:[0,.03,-.02],b:[0,.03,-.09],ra:.03,rb:.02}],{res:.02,k:.03,m:O,parent:g});g.k=k;return g});
  const by=legH+(baby?.34:.4);
  return{root,H,pose({pos=[0,0,0],yaw=0,walk=null,hy=0,hp=0,hr=0,open=1,look=[0,0],tilt=0,quack=0,flap=0,wing=[0,0],swim=0,sq=0,sc=1,pu=.7,up=0}={}){root.position.set(...pos);root.rotation.set(0,yaw,0);root.scale.set(s*sc*(1+sq*.5),s*sc*(1-sq),s*sc*(1+sq*.5));const p=(walk??0)*6.2832,w=walk===null?0:1;b.position.set(0,by-swim*(legH+.18)+w*Math.abs(Math.cos(p))*.05,0);b.rotation.set(-up*.3,w*Math.sin(p)*.07,w*Math.sin(p)*.11);H.rotation.set(hp+up*.3,hy,hr-w*Math.sin(p)*.08,'YXZ');
    feet.forEach(g=>{const f=((walk??0)+(g.k>0?0:.5))%1;const st=f<.5;g.visible=!swim;g.position.set(g.k*(baby?.17:.2),w?(st?0:Math.sin((f-.5)*6.2832)*.14):0,(baby?0:.1)+(w?(st?.18-f*.72:-.18+(f-.5)*.72):0))});
    bu.rotation.x=-quack*.3;bl.rotation.x=quack*.45;wings.forEach((g,i)=>{const k=i?1:-1;g.rotation.set(0,0,k*(Math.abs(Math.sin(flap*6.2832))*1.4+wing[i]))});eyes.forEach(e=>e.set({open,look,tilt,pu}))}}}
// ---- mole with a miner's helmet (origin at waist)
export function mole(){const root=new THREE.Group(),F=felt('#fff',{fz:55}),B=col('#5b4a63'),P='#ff9db0',L=col('#8a7590');const b=new THREE.Group();root.add(b);
  blob([{c:[0,.1,0],r:[.42,.5,.38]},{c:[0,.55,.06],r:[.34,.32,.32]},{a:[0,.52,.25],b:[0,.5,.46],ra:.17,rb:.1}],{k:.14,res:.035,m:F,parent:b,color:p=>mix3(B,L,ss(.12,.3,p[2])*ss(.4,.2,p[1]))});
  const n=sph(.085,mat('#ff7d9c',{roughness:.3}),[0,.53,.56],b);const eyes=[-1,1].map(k=>eye(b,[k*.15,.655,.315],.08,'#2a1c28',felt('#5b4a63'),k));
  const he=mesh(new THREE.SphereGeometry(.36,32,16,0,6.3,0,1.6),mat('#ffc928',{roughness:.3}),[0,.76,-.03],b);he.scale.y=.8;he.rotation.x=-.18;const br=cyl(.42,.42,.04,mat('#ffc928',{roughness:.3}),[0,.765,-.02],b);br.rotation.x=-.18;const lampM=new THREE.MeshBasicMaterial({color:'#fffbe0'});const la=cyl(.09,.09,.08,lampM,[0,.95,.24],b);la.rotation.x=1.2;
  const te=box(.09,.07,.02,.01,mat('#fff'),[0,.4,.48],b);
  const arms=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.34,.22,.12);b.add(g);blob([{a:[0,0,0],b:[k*.12,-.08,.2],ra:.12,rb:.1}],{res:.03,m:F,parent:g,color:()=>B});blob([{c:[k*.14,-.08,.3],r:[.15,.12,.09]},...[-1,0,1].map(i=>({a:[k*.14+i*.08,-.08,.34],b:[k*.14+i*.1,-.02,.46],ra:.045,rb:.02}))],{k:.03,res:.02,m:felt(P),parent:g});return g});
  return{root,b,pose({pos=[0,0,0],yaw=0,pitch=0,roll=0,dig=0,digA=0,open=1,look=[0,0],sc=1,wave=0,tilt=0,arm=0}={}){root.position.set(...pos);root.rotation.set(pitch,yaw,roll,'YXZ');root.scale.setScalar(sc);arms.forEach((g,i)=>{const k=i?1:-1;g.rotation.set(-arm+Math.sin(dig*6.28+(i?3.14:0))*.8*digA-(i?wave*1.9:0),0,i?wave*(.5+.35*Math.sin(dig*6.28)):0)});eyes.forEach(e=>e.set({open,look,pu:.8,tilt}));n.scale.setScalar(1+.06*Math.sin(dig*12))}}}
// ---- goldfish (faces +x)
export function goldfish(){const root=new THREE.Group(),m=mat('#fff',{roughness:.35});const O=col('#ff7a1a'),Y=col('#ffd25a');blob([{c:[0,0,0],r:[.42,.33,.25]},{c:[.2,-.02,0],r:[.24,.26,.23]},{a:[-.3,0,0],b:[-.5,0,0],ra:.13,rb:.06}],{k:.12,res:.03,m,parent:root,color:p=>mix3(O,Y,ss(-.05,-.25,p[1]))});
  const fm=mat('#ffa03a',{roughness:.4,side:THREE.DoubleSide,transparent:true,opacity:.92});const fin=(pts,par)=>{const s=new THREE.Shape();s.moveTo(...pts[0]);for(let i=1;i<pts.length;i+=2)s.quadraticCurveTo(...pts[i],...pts[i+1]);return mesh(new THREE.ExtrudeGeometry(s,{depth:.025,bevelSize:.01,bevelThickness:.01,bevelSegments:2}),fm,[0,0,-.012],par)};
  const T=new THREE.Group();T.position.x=-.5;root.add(T);fin([[.05,0],[-.2,.5],[-.6,.42],[-.35,.1],[-.38,0],[-.35,-.1],[-.6,-.42],[-.2,-.5],[.05,0]],T);const D=new THREE.Group();D.position.set(0,.26,0);root.add(D);fin([[.2,0],[.1,.35],[-.25,.3],[-.2,.1],[-.25,0],[0,-.05],[.2,0]],D);
  const P=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(.12,-.1,k*.22);root.add(g);fin([[0,.05],[-.2,.12],[-.34,-.05],[-.2,-.18],[0,-.07],[.03,0],[0,.05]],g);return g});
  const eyes=[-1,1].map(k=>{const e=eye(root,[.3,.1,k*.17],.085,'#2a1c28',mat('#ff7a1a',{roughness:.35}),k);e.g.rotation.y=k>0?.75:Math.PI-.75;return e});const mo=mesh(new THREE.TorusGeometry(.045,.02,10,20),mat('#ff9a6a'),[.45,-.05,0],root);mo.rotation.y=Math.PI/2;
  return{root,P,pose({pos=[0,0,0],yaw=0,roll=0,pitch=0,t=0,open=1,look=[0,0],sc=1,wave=0,tilt=0,sp=1}={}){root.position.set(...pos);root.rotation.set(roll,yaw,pitch,'YXZ');root.scale.setScalar(sc);T.rotation.y=Math.sin(t*7*sp)*.5;P.forEach((g,i)=>{g.rotation.set(0,(i?-1:1)*(.5+.3*Math.sin(t*5)),i&&wave?-wave*2:0)});mo.scale.setScalar(.8+.3*Math.abs(Math.sin(t*3)));eyes.forEach(e=>e.set({open,look,pu:.7,tilt}))}}}
// ---- props
export function bone(parent,color='#fff6e0',s=1){const g=new THREE.Group();blob([{a:[-.3,0,0],b:[.3,0,0],ra:.075,rb:.075},...[-1,1].flatMap(k=>[-1,1].map(j=>({c:[k*.36,j*.085,0],r:[.11,.11,.1]})))],{k:.05,res:.025,m:mat('#fff',{roughness:.5}),color:()=>col(color),parent:g});g.scale.setScalar(s);parent&&parent.add(g);return g}
export{col,mix3};
// ---- parrot: feet at y=0, facing +z. fat widens the belly
export function parrot({body='#35b85a',chest='#ffd84d',cheek='#ff6b5a',tip='#2f7de0'}={}){const root=new THREE.Group(),b=new THREE.Group(),bs=new THREE.Group(),H=new THREE.Group();scene_(root,b);b.add(bs,H);function scene_(r,q){r.add(q)}const F=felt('#fff',{fz:52}),B=col(body),C=col(chest),K=col(cheek),T=col(tip);
  blob([{c:[0,.36,0],r:[.25,.33,.25]},{c:[0,.5,.02],r:[.21,.24,.21]},{a:[0,.28,-.15],b:[0,.0,-.42],ra:.13,rb:.07}],{k:.1,res:.03,m:F,parent:bs,color:p=>mix3(mix3(B,C,ss(.1,.2,p[2])*ss(.7,.55,p[1])),T,ss(-.25,-.36,p[2]))});
  H.position.set(0,.68,.03);blob([{c:[0,.1,0],r:[.235,.225,.235]},{a:[0,.28,-.02],b:[0,.42,-.12],ra:.05,rb:.02},{a:[.05,.27,-.03],b:[.09,.38,-.13],ra:.04,rb:.018},{a:[-.05,.27,-.03],b:[-.09,.38,-.13],ra:.04,rb:.018}],{k:.05,res:.024,m:F,parent:H,color:p=>{const c=mix3(B,C,ss(.3,.36,p[1]));return mix3(c,K,ss(.1,.075,Math.hypot(Math.abs(p[0])-.17,p[1]-.0,(p[2]-.13)*.8)))}});
  const O=mat('#3d3a44',{roughness:.3});const bu=blob([{a:[0,.05,.0],b:[0,.0,.13],ra:.085,rb:.055},{a:[0,.0,.13],b:[0,-.09,.13],ra:.05,rb:.014}],{k:.03,res:.016,m:O,parent:H,pos:[0,.08,.19]}),bl=blob([{a:[0,0,0],b:[0,-.01,.07],ra:.05,rb:.03}],{res:.016,m:mat('#2b2831'),parent:H,pos:[0,.02,.2]});
  const eyes=[-1,1].map(k=>{const e=eye(H,[k*.13,.16,.155],.07,'#3a2618',felt(body),k);e.g.rotation.y=k*.42;return e});
  const wings=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.2,.55,0);b.add(g);blob([{c:[k*.02,-.17,-.05],r:[.05,.24,.15]},{a:[k*.02,-.25,-.1],b:[k*.02,-.42,-.18],ra:.07,rb:.03}],{k:.06,res:.025,m:F,parent:g,color:p=>mix3(mix3(B,[.02,.25,.1],.25),T,ss(-.22,-.36,p[1]))});return g});
  const feet=[-1,1].map(k=>{const g=new THREE.Group();g.position.set(k*.1,0,.03);root.add(g);cyl(.022,.022,.12,O,[0,.07,0],g);blob([-1,0,1].map(i=>({a:[0,.02,0],b:[i*.05,.018,.09],ra:.022,rb:.016})),{res:.012,k:.015,m:O,parent:g});return g});
  return{root,H,pose({pos=[0,0,0],yaw=0,sc=1,fat=1,hy=0,hp=0,hr=0,open=1,look=[0,0],tilt=0,beak=0,flap=null,pitch=0,roll=0,puff=0,hop=0,pu=.7,sq=0}={}){root.position.set(pos[0],pos[1]+hop,pos[2]);root.rotation.set(0,yaw,0);root.scale.set(sc*(1+sq*.5),sc*(1-sq),sc*(1+sq*.5));b.position.y=.06;b.rotation.set(pitch,0,roll);const f=fat*(1+puff*.12);bs.scale.set(f,1+puff*.04,f);H.rotation.set(hp-pitch*.7,hy,hr,'YXZ');bu.rotation.x=-beak*.4;bl.rotation.x=beak*.75;
    wings.forEach((g,i)=>{const k=i?1:-1;g.position.x=k*(.2+(f-1)*.2);g.rotation.z=flap===null?k*(.08+(f-1)*.35):k*(1.35+Math.sin(flap*6.2832)*.95);g.rotation.x=flap===null?0:.2});feet.forEach(g=>g.rotation.x=flap===null?0:.7);eyes.forEach(e=>e.set({open,look,tilt,pu}))}}}
