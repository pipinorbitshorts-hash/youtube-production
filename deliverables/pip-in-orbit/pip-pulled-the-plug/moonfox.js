import {THREE,mat,mesh,sph,cap,face} from './common.js';
export function moonfox(){const fox=new THREE.Group();const fw=mat('#e9e4ff',{roughness:.6}),fl=mat('#8f7be0',{roughness:.6}),fd=mat('#3a2f63');const FB=new THREE.Group();fox.add(FB);
{const b=sph(.36,fw,[0,.62,-.12],FB);b.scale.set(.9,.88,1.35);const ch=sph(.26,mat('#fff',{roughness:.7}),[0,.6,.22],FB);ch.scale.set(.95,1.1,.8)}
const fh=new THREE.Group();fh.position.set(0,1.05,.36);FB.add(fh);{const h=sph(.36,fw,null,fh);h.scale.set(1.12,.92,.95);const sn=mesh(new THREE.ConeGeometry(.17,.36,24),mat('#fff',{roughness:.6}),[0,-.1,.42],fh);sn.rotation.x=Math.PI/2;sph(.06,fd,[0,-.09,.6],fh);for(const k of[-1,1]){const e=mesh(new THREE.ConeGeometry(.17,.5,20),fw,[k*.23,.42,-.02],fh);e.rotation.z=-k*.22;e.scale.z=.55;const i=mesh(new THREE.ConeGeometry(.1,.34,16),mat('#ff9ecb'),[k*.23,.4,.05],fh);i.rotation.z=-k*.22;i.scale.z=.4;const t=mesh(new THREE.ConeGeometry(.075,.18,16),fl,[k*.268,.6,-.02],fh);t.rotation.z=-k*.22;t.scale.z=.6}
 const m=mesh(new THREE.TorusGeometry(.1,.035,10,24,4.6),mat('#ffd23f',{emissive:'#a87400',emissiveIntensity:.6}),[0,.17,.325],fh);m.scale.setScalar(.62);m.rotation.z=.9}
const FF=face(fh,{y:.03,z:.3,s:.85,gap:.18,mouth:false});
const tail=new THREE.Group();tail.position.set(0,.68,-.52);FB.add(tail);{const a=sph(.24,fw,[0,.2,-.2],tail);a.scale.set(.9,1.5,.9);a.rotation.x=-.7;const b=sph(.2,fl,[0,.52,-.42],tail);b.scale.set(.85,1.3,.85);b.rotation.x=-.5}
const FL=[[-.19,.28],[.19,.28],[-.19,-.42],[.19,-.42]].map(([x,z])=>{const p=new THREE.Group();p.position.set(x,.46,z);FB.add(p);cap(.085,.24,fw,[0,-.2,0],p);sph(.105,fl,[0,-.38,.03],p);return p});

return{g:fox,FB,head:fh,F:FF,tail,legs:FL}}
