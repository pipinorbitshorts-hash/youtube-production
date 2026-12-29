// Automatic level of detail. Software rendering cost is mostly triangles, so give each round shape
// only the segments its largest on-screen size needs (silhouette error under ~1/3 px).
// Geometry that a scene has edited by hand is detected and left alone.
import * as THREE from 'three';

const P=Math.PI;
const seg=(px,arc,orig,min)=>Math.min(orig,Math.max(min,Math.ceil(4.8*Math.sqrt(Math.max(px,1))*arc/(2*P))));
const ev=n=>n+(n&1);
const make={
 SphereGeometry:(p,px)=>[p.radius,ev(seg(px,p.phiLength,p.widthSegments,10)),ev(seg(px,p.thetaLength,p.heightSegments,6)),p.phiStart,p.phiLength,p.thetaStart,p.thetaLength],
 CylinderGeometry:(p,px,k)=>[p.radiusTop,p.radiusBottom,p.height,seg(k*Math.max(p.radiusTop,p.radiusBottom),p.thetaLength,p.radialSegments,10),p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength],
 ConeGeometry:(p,px,k)=>[p.radius,p.height,seg(k*p.radius,p.thetaLength,p.radialSegments,10),p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength],
 TorusGeometry:(p,px,k)=>[p.radius,p.tube,seg(k*p.tube,2*P,p.radialSegments,6),seg(k*(p.radius+p.tube),p.arc,p.tubularSegments,10),p.arc],
 CapsuleGeometry:(p,px,k)=>[p.radius,p.height,Math.min(p.capSegments,Math.max(3,Math.ceil(seg(k*p.radius,2*P,99,8)/4))),seg(k*p.radius,2*P,p.radialSegments,8),p.heightSegments],
};
const args={SphereGeometry:p=>[p.radius,p.widthSegments,p.heightSegments,p.phiStart,p.phiLength,p.thetaStart,p.thetaLength],CylinderGeometry:p=>[p.radiusTop,p.radiusBottom,p.height,p.radialSegments,p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength],ConeGeometry:p=>[p.radius,p.height,p.radialSegments,p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength],TorusGeometry:p=>[p.radius,p.tube,p.radialSegments,p.tubularSegments,p.arc],CapsuleGeometry:p=>[p.radius,p.height,p.capSegments,p.radialSegments,p.heightSegments]};
const cache=new Map();
const build=(t,a)=>{const k=t+a.join();if(!cache.has(k))cache.set(k,new THREE[t](...a));return cache.get(k)};
const same=(g,h)=>{const a=g.attributes.position?.array,b=h.attributes.position.array;if(!a||a.length!==b.length)return false;for(let i=0;i<a.length;i+=7)if(Math.abs(a[i]-b[i])>1e-6)return false;const u=g.attributes.uv?.array,v=h.attributes.uv.array;if(!u||u.length!==v.length)return false;for(let i=0;i<u.length;i+=5)if(Math.abs(u[i]-v[i])>1e-6)return false;return true};
export function autoLOD(scene,cam,draw,dur,H,samples=48){
 const px=new Map(),c=new THREE.Vector3(),cp=new THREE.Vector3(),m=new THREE.Matrix4();let before=0,after=0;
 for(let s=0;s<=samples;s++){draw(dur*s/samples*.9999);scene.updateMatrixWorld(true);cam.updateMatrixWorld(true);cp.setFromMatrixPosition(cam.matrixWorld);const f=H/2/Math.tan(cam.fov*P/360);
  scene.traverse(o=>{if(!o.isMesh||!args[o.geometry.type])return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const R=g.boundingSphere.radius;let sc=0,near=Infinity;
   const one=M=>{const k=M.getMaxScaleOnAxis();if(k<1e-5)return;c.copy(g.boundingSphere.center).applyMatrix4(M);sc=Math.max(sc,k);near=Math.min(near,Math.max(cam.near*4,c.distanceTo(cp)-R*k))};
   if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);m.premultiply(o.matrixWorld);one(m)}}else one(o.matrixWorld);
   const k=sc?sc*f/near:0;px.set(g,Math.max(px.get(g)||0,k))})}
 const swap=new Map();for(const[g,k]of px){const t=g.type;if(!same(g,build(t,args[t](g.parameters))))continue;const a=make[t](g.parameters,k*g.boundingSphere.radius,k);const h=build(t,a);if(h.attributes.position.count<g.attributes.position.count)swap.set(g,h)}
 scene.traverse(o=>{if(!o.isMesh)return;const n=o.count||1,tri=g=>(g.index?g.index.count:g.attributes.position.count)/3*n;before+=tri(o.geometry);if(swap.has(o.geometry))o.geometry=swap.get(o.geometry);after+=tri(o.geometry)});
 return{before:Math.round(before),after:Math.round(after)}}
// Instanced particles are usually hidden by scaling them to zero. Skip the hidden tail.
export function trimInstances(scene){scene.traverse(o=>{if(!o.isInstancedMesh)return;const a=o.instanceMatrix.array;let n=a.length/16;const cap=o.userData.cap??(o.userData.cap=o.count);n=Math.min(n,cap);while(n>0){const i=(n-1)*16;if(a[i]||a[i+1]||a[i+2]||a[i+5])break;n--}o.count=n})}
