import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {autoLOD,trimInstances} from './lod.js';
export {THREE,RoundedBoxGeometry};
// window.FMT='long' gives 1920x1080
export const LONG=typeof window!=='undefined'&&window.FMT==='long',W=LONG?1920:1080,H=LONG?1080:1920;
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
export function setup({lod=!window.NOLOD,dur,captions=[],env=.45,shadow=2048,exposure=1}){
  const canvas=document.createElement('canvas');
  const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);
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
  function captionsAt(t){for(const k of captions)if(t>=k.t0&&t<k.t1){const a=clamp((t-k.t0)/.18);text(k.s,W/2,k.y||(LONG?H-135:345),k.size||(LONG?72:98),k.color,lerp(.7,1,t===0?1:ease.back(a)))}}
  function flush(){lod&&trimInstances(scene);r.render(scene,cam);c.drawImage(canvas,0,0)}
  function expose(draw){window.DUR=dur;window.TEXT=text;if(lod)window.LOD=autoLOD(scene,cam,T=>draw(window.warp?window.warp(T):T),dur,H);window.frame=T=>{const t=window.warp?window.warp(T):T;draw(t);if(window.PUNCH){const z=[1,1.16,1.06,1.22][Math.floor(T/2.6)%4]*(1+.03*((T%2.6)/2.6));cam.zoom=z;cam.updateProjectionMatrix()}flush();window.hud&&window.hud(c,t,text);captionsAt(t);return out.toDataURL('image/jpeg',.93)}}
  return{scene,cam,r,sun,text,c,expose}}
