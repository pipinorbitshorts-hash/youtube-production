import {THREE,mat,mesh,sph,cap,face} from './common.js';
export function canine({main='#8b93a8',light='#e8ebf2',tip='#5b6278',inner='#e6a0b0'}={}){const g=new THREE.Group(),FB=new THREE.Group();g.add(FB);const fw=mat(main,{roughness:.7}),li=mat(light,{roughness:.7}),fl=mat(tip,{roughness:.7}),fd=mat('#20222e');
 const b=sph(.36,fw,[0,.62,-.12],FB);b.scale.set(.9,.88,1.35);const ch=sph(.26,li,[0,.6,.22],FB);ch.scale.set(.95,1.1,.8);
 const head=new THREE.Group();head.position.set(0,1.05,.36);FB.add(head);const h=sph(.36,fw,null,head);h.scale.set(1.12,.92,.95);const sn=mesh(new THREE.ConeGeometry(.17,.36,24),li,[0,-.1,.42],head);sn.rotation.x=Math.PI/2;sph(.065,fd,[0,-.09,.6],head);const jaw=sph(.1,mat('#7a2c3c'),[0,-.2,.4],head);jaw.scale.set(1,.1,1);
 for(const k of[-1,1]){const e=mesh(new THREE.ConeGeometry(.17,.42,20),fw,[k*.23,.38,-.02],head);e.rotation.z=-k*.22;e.scale.z=.55;const i=mesh(new THREE.ConeGeometry(.1,.28,16),mat(inner),[k*.23,.36,.05],head);i.rotation.z=-k*.22;i.scale.z=.4}
 const F=face(head,{y:.03,z:.3,s:.85,gap:.18,mouth:false});const tail=new THREE.Group();tail.position.set(0,.68,-.52);FB.add(tail);const a=sph(.2,fw,[0,.2,-.2],tail);a.scale.set(.9,1.6,.9);a.rotation.x=-.7;const q=sph(.16,fl,[0,.5,-.42],tail);q.scale.set(.85,1.3,.85);q.rotation.x=-.5;
 const legs=[[-.19,.28],[.19,.28],[-.19,-.42],[.19,-.42]].map(([x,z])=>{const p=new THREE.Group();p.position.set(x,.46,z);FB.add(p);cap(.085,.24,fw,[0,-.2,0],p);sph(.105,fl,[0,-.38,.03],p);return p});
 return{g,FB,head,F,tail,legs,jaw}}
