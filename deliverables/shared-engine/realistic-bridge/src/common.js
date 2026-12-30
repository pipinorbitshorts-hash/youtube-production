import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export {THREE,RoundedBoxGeometry};
export const W=1080,H=1920;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,k)=>a+(b-a)*k;
export const ease={lin:x=>x,io:x=>x*x*(3-2*x),out:x=>1-(1-x)**3,in:x=>x**3,back:x=>1+2.7*(x-1)**3+1.7*(x-1)**2,bounce:x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375}};
// keyframes: [time,value(number|array),ease]
export function kf(t,k){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const[a,va]=k[i-1],[b,vb,e='io']=k[i];const x=ease[e]((t-a)/(b-a));return Array.isArray(va)?va.map((v,j)=>lerp(v,vb[j],x)):lerp(va,vb,x)}return k[k.length-1][1]}
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const mat=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.45,metalness:0,...o});
export function mesh(g,m,p,parent){const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;if(p)x.position.set(...p);if(parent)parent.add(x);return x}
export const sph=(r,m,p,par)=>mesh(new THREE.SphereGeometry(r,72,52),m,p,par);
export const box=(w,h,d,r,m,p,par)=>mesh(new RoundedBoxGeometry(w,h,d,4,r),m,p,par);
export const cyl=(a,b,h,m,p,par,o=false)=>mesh(new THREE.CylinderGeometry(a,b,h,48,1,o),m,p,par);
export const cap=(r,l,m,p,par)=>mesh(new THREE.CapsuleGeometry(r,l,8,20),m,p,par);
export function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function shake(t,amp,f=31){return[Math.sin(t*f)*amp,Math.sin(t*f*1.37+1)*amp]}
export function face(par,{s=1,z=0,y=0,gap=.17,dark='#1b1b26',mouth=true}={}){ // simple cartoon face facing +z
  const g=new THREE.Group();g.position.set(0,y,z);g.scale.setScalar(s);par.add(g);
  const wm=mat('#fff',{roughness:.2}),bm=mat(dark,{roughness:.15});
  const eyes=[-1,1].map(k=>{const e=new THREE.Group();e.position.set(k*gap,0,0);g.add(e);const w=sph(.13,wm,[0,0,0],e);w.scale.set(1,1.15,.45);const p=sph(.072,bm,[0,0,.045],e);p.scale.set(1,1.1,.45);const h=sph(.022,mat('#fff',{emissive:'#fff'}),[.025,.035,.078],e);e.pupil=p;e.hi=h;w.castShadow=p.castShadow=h.castShadow=false;return e});
  let m;if(mouth){m=sph(.05,bm,[0,-.2,.03],g);m.castShadow=false}
  return{g,wm,set({open=1,look=[0,0],mw=1,mh=.35}={}){eyes.forEach(e=>{e.scale.y=Math.max(.08,open);e.pupil.position.set(look[0]*.05,look[1]*.05,.045);e.hi.position.set(look[0]*.05+.025,look[1]*.05+.035,.078)});if(m)m.scale.set(mw,mh,.4)}}}
export const blink=(t,o=0)=>{const x=(t+o)%2.9;return x<.12?.1:1};
export function setup({dur,captions=[],env=.45,shadow=2048,exposure=1}){
  const canvas=document.createElement('canvas');
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(W,H,false);
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=exposure;
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,W/H,.1,200);
  const pm=new THREE.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=env;
  const out=document.createElement('canvas');out.width=W;out.height=H;document.body.append(out);const c=out.getContext('2d');
  const sun=(pos,int,color='#fff',size=8)=>{const l=new THREE.DirectionalLight(color,int);l.position.set(...pos);l.castShadow=true;l.shadow.mapSize.set(shadow,shadow);const s=l.shadow.camera;s.left=s.bottom=-size;s.right=s.top=size;s.near=.1;s.far=60;l.shadow.bias=-.0004;l.shadow.normalBias=.03;l.shadow.radius=5;scene.add(l,l.target);return l};
  function text(str,x,y,size,color='#fff',scale=1,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(scale,scale);c.font=`${size}px Lilita`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
    const lines=str.split('\n');lines.forEach((ln,i)=>{const yy=(i-(lines.length-1)/2)*size*1.08;
      const parts=ln.split('*');const wid=parts.map(p=>c.measureText(p).width);let xx=-wid.reduce((a,b)=>a+b,0)/2;c.textAlign='left';
      c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=18;c.shadowOffsetY=8;c.strokeStyle='#14121f';c.lineWidth=size*.22;let q=xx;parts.forEach((p,j)=>{c.strokeText(p,q,yy);q+=wid[j]});
      c.shadowColor='transparent';q=xx;parts.forEach((p,j)=>{c.fillStyle=j%2?'#ffd23f':color;c.fillText(p,q,yy);q+=wid[j]})});c.restore()}
  function captionsAt(t){for(const k of captions)if(t>=k.t0&&t<k.t1){const a=clamp((t-k.t0)/.18);text(k.s,W/2,k.y||345,k.size||98,k.color,lerp(.7,1,t===0?1:ease.back(a)))}}
  function flush(){r.render(scene,cam);c.drawImage(canvas,0,0)}
  function expose(draw){window.DUR=dur;window.frame=T=>{const t=window.warp?window.warp(T):T;draw(t);flush();window.hud&&window.hud(c,t,text);captionsAt(t);return out.toDataURL('image/jpeg',.93)};window.CTX={THREE,scene,cam,r};window.pose=T=>{const t=window.warp?window.warp(T):T;draw(t);scene.updateMatrixWorld(true);cam.updateMatrixWorld(true);return t};
  // captions, HUD and see-through marks only, on a transparent canvas (used by the Cycles bridge)
  window.overlay=T=>{const t=window.pose(T);const hid=[];let any=false;scene.traverse(o=>{if(o.isMesh&&o.visible){if(o.material.depthTest===false){let p=o,v=true;while(p){if(!p.visible)v=false;p=p.parent}if(v)any=true}else{hid.push(o);o.visible=false}}});c.clearRect(0,0,W,H);if(any){const bg=scene.background;scene.background=null;r.setClearAlpha(0);const sh=r.shadowMap.enabled;r.shadowMap.enabled=false;const tm=r.toneMapping;r.toneMapping=THREE.NoToneMapping;r.render(scene,cam);c.drawImage(canvas,0,0);r.toneMapping=tm;r.shadowMap.enabled=sh;scene.background=bg}hid.forEach(o=>o.visible=true);window.hud&&window.hud(c,t,text);captionsAt(t);return out.toDataURL('image/png')}}
  return{scene,cam,r,sun,text,c,expose}}

// deterministic particle bursts: evs [{t,p:[x,y,z],n,v,up,size,life,g,floor}]
export function bursts(scene,evs,color='#fff',opt={}){const N=evs.reduce((a,e)=>a+(e.n||12),0);const m=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),mat(color,{roughness:.9,...opt}),N);m.frustumCulled=false;m.castShadow=!!opt.cast;scene.add(m);const R=rng(77),f=[...Array(N)].map(()=>[R()*2-1,R(),R()*2-1,R()]);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3();
 return t=>{let i=0;for(const e of evs){const L=e.life||.7,k=t-e.t;for(let j=0;j<(e.n||12);j++,i++){const r=f[i];let s=0;if(k>0&&k<L){const v=e.v||1,q=1-Math.exp(-3*k);P.set(e.p[0]+(r[0]*v+(e.dir?e.dir[0]:0))*q/3*2,e.p[1]+(r[1]*(e.up??v*.7)+(e.dir?e.dir[1]:0))*k-(e.g??1)*k*k,e.p[2]+(r[2]*v+(e.dir?e.dir[2]:0))*q/3*2);if(e.floor!==undefined)P.y=Math.max(P.y,e.floor);s=(e.size||.08)*(.5+r[3])*Math.min(1,k*14)*(1-(k/L)**2)}M.compose(P,Q,S.setScalar(s));m.setMatrixAt(i,M)}}m.instanceMatrix.needsUpdate=true}}
export function starSky(top='#0b0c2a',mid='#241a55',bot='#3a2a80',seed=4){return tex(1080,1920,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(.55,mid);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,w,h);const R=rng(seed);for(let i=0;i<7;i++){const x=R()*w,y=R()*h,r=250+R()*350,q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,i%2?'rgba(255,90,170,.13)':'rgba(70,150,255,.16)');q.addColorStop(1,'transparent');c.fillStyle=q;c.fillRect(0,0,w,h)}for(let i=0;i<420;i++){c.fillStyle=`rgba(255,255,255,${.3+R()*.7})`;c.beginPath();c.arc(R()*w,R()*h,R()**3*3.4+.6,0,7);c.fill()}})}
