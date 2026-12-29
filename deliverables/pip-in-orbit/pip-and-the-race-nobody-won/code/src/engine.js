import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export {THREE};
export const W=1920,H=1080;
export const V=(...a)=>new THREE.Vector3(...a);
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,k)=>a+(b-a)*k;
export const io=x=>{x=clamp(x);return x*x*(3-2*x)},out3=x=>1-(1-clamp(x))**3,in2=x=>clamp(x)**2,back=x=>{x=clamp(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
const E={lin:x=>x,io,out:out3,in:in2,back};
export function kf(t,k){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const[a,va]=k[i-1],[b,vb,e='io']=k[i];const x=E[e]((t-a)/(b-a));return Array.isArray(va)?va.map((v,j)=>lerp(v,vb[j],x)):lerp(va,vb,x)}return k[k.length-1][1]}
export const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const mat=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.45,metalness:0,...o});
export const glow=(color,o={})=>new THREE.MeshBasicMaterial({color,toneMapped:false,...o});
export function mesh(g,m,p,parent){const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;if(p)x.position.set(...p);if(parent)parent.add(x);return x}
export const sph=(r,m,p,par,a=40,b=28)=>mesh(new THREE.SphereGeometry(r,a,b),m,p,par);
export const box=(w,h,d,r,m,p,par)=>mesh(new RoundedBoxGeometry(w,h,d,3,r),m,p,par);
export const cyl=(a,b,h,m,p,par,o=false)=>mesh(new THREE.CylinderGeometry(a,b,h,36,1,o),m,p,par);
export const cap=(r,l,m,p,par)=>mesh(new THREE.CapsuleGeometry(r,l,6,16),m,p,par);
export const tor=(r,q,m,p,par,arc=6.2832)=>mesh(new THREE.TorusGeometry(r,q,12,56,arc),m,p,par);
export function tex(w,h,fn,data=false){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(!data)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
export const G=(par)=>{const g=new THREE.Group();par&&par.add(g);return g};
// renderer
export const canvas=document.createElement('canvas');
export const R=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
export const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,W/H,.1,1200);
{const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.35}
scene.fog=new THREE.FogExp2('#7a5fc0',0);
export const key=new THREE.DirectionalLight('#fff3dd',3.2);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.0005;key.shadow.normalBias=.03;key.shadow.radius=4;scene.add(key,key.target);
export const hemi=new THREE.HemisphereLight('#8fb4ff','#3a2a66',.9);scene.add(hemi);
export const rim=new THREE.DirectionalLight('#7fa8ff',2);scene.add(rim,rim.target);
export const pl=new THREE.PointLight('#ffd890',0,30,1.6);scene.add(pl);
export function light({pos=[-5,6,9],at=[0,0,0],size=8,i=3.2,c='#fff3dd',h=.9,hs='#8fb4ff',hg='#3a2a66',ri=2,rc='#7fa8ff',env=.35}={}){
  key.position.set(at[0]+pos[0]*2,at[1]+pos[1]*2,at[2]+pos[2]*2);key.target.position.set(...at);key.intensity=i;key.color.set(c);const s=key.shadow.camera;if(s.right!==size){s.left=s.bottom=-size;s.right=s.top=size;s.near=.1;s.far=size*6+40;s.updateProjectionMatrix()}
  hemi.intensity=h;hemi.color.set(hs);hemi.groundColor.set(hg);rim.position.set(at[0]+6,at[1]-2,at[2]-6);rim.target.position.set(...at);rim.intensity=ri;rim.color.set(rc);scene.environmentIntensity=env}
export function look(p,l,fov=35,roll=0){cam.position.set(...p);cam.fov=fov;cam.up.set(0,1,0);cam.lookAt(...l);cam.rotateZ(roll);cam.updateProjectionMatrix();cam.updateMatrixWorld(true)}
export const proj=v=>{const p=v.clone().project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H,p.z]};
// soft sprite pool, reset every frame
const dot=tex(128,128,(c,w)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,w)});
const pool=[];let pn=0;
export function spr(p,s,color='#fff',a=1,add=true){let q=pool[pn];if(!q){q=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,transparent:true,depthWrite:false,fog:false}));scene.add(q);pool.push(q)}pn++;const b=add?THREE.AdditiveBlending:THREE.NormalBlending;if(q.material.blending!==b){q.material.blending=b;q.material.needsUpdate=true}q.visible=a>.003;q.material.color.set(color);q.material.opacity=a;q.material.toneMapped=false;q.position.set(...(p.isVector3?p.toArray():p));q.scale.set(s,s,1)}
export const sprReset=()=>{for(let i=0;i<pool.length;i++)pool[i].visible=false;pn=0};
// puff pool (smoke, foam, sparks) as lit balls
const NP=500,puffM=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,9),mat('#fff',{roughness:.8}),NP);puffM.frustumCulled=false;puffM.castShadow=false;scene.add(puffM);let un=0;const M4=new THREE.Matrix4(),Q0=new THREE.Quaternion(),C0=new THREE.Color();for(let i=0;i<NP;i++)puffM.setColorAt(i,C0);
export function puff(p,s,color='#fff6ea'){if(un>=NP||s<=0)return;M4.compose(p.isVector3?p:V(...p),Q0,V(s,s,s));puffM.setMatrixAt(un,M4);puffM.setColorAt(un,C0.set(color));un++}
export const puffReset=()=>{un=0},puffEnd=()=>{puffM.count=un;puffM.visible=un>0;puffM.instanceMatrix.needsUpdate=true;puffM.instanceColor.needsUpdate=true};
// 2D
export const outc=document.createElement('canvas');outc.width=W;outc.height=H;export const c=outc.getContext('2d');
export function text(str,x,y,size,{color='#fff',scale=1,align='center',a=1,rot=0,stroke='#14121f',sw=.2,hi='#ffd23f'}={}){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(rot);c.scale(scale,scale);c.font=`${size}px Lilita`;c.textBaseline='middle';c.lineJoin='round';
  str.split('\n').forEach((ln,i,L)=>{const yy=(i-(L.length-1)/2)*size*1.12,ps=ln.split('*'),w=ps.map(p=>c.measureText(p).width),tw=w.reduce((a,b)=>a+b,0);const x0=align=='center'?-tw/2:0;c.textAlign='left';
  let q=x0;c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=size*.18;c.shadowOffsetY=size*.06;c.strokeStyle=stroke;c.lineWidth=size*sw;ps.forEach((p,j)=>{c.strokeText(p,q,yy);q+=w[j]});c.shadowColor='transparent';q=x0;ps.forEach((p,j)=>{c.fillStyle=j%2?hi:color;c.fillText(p,q,yy);q+=w[j]})});c.restore()}
