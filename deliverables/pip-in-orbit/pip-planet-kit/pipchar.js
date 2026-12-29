import {THREE,mat,mesh,sph,box,cyl,cap} from './common.js';
export const FOOT=1.13; // origin height above the ground when Pip stands (scale 1)
export function makePip(C={}){const teal=mat(C.badge||'#19b5a5');const g=new THREE.Group();const white=mat(C.body||'#fdfdff',{roughness:.3}),or=mat(C.accent||'#ff8a2b',{roughness:.45});
 const head=new THREE.Group();head.position.y=.42;g.add(head);sph(.62,white,[0,0,0],head);const v=sph(.53,mat('#131a3d',{roughness:.12,metalness:.2}),[0,0,.17],head);v.scale.set(1,.84,.9);
 const vr=mesh(new THREE.TorusGeometry(.505,.05,14,48),or,[0,0,.31],head);vr.scale.y=.85;
 const em=new THREE.MeshBasicMaterial({color:'#aef6ff',toneMapped:false});const eyes=[-1,1].map(k=>{const e=sph(.105,em,[k*.19,.02,.615],head);e.castShadow=false;e.scale.set(1,1.45,.3);e.rotation.y=k*.28;return e});
 const mouth=sph(.06,em,[0,-.19,.6],head);mouth.castShadow=false;
 cyl(.025,.025,.25,or,[0,.7,0],head);sph(.085,or,[0,.85,0],head);for(const k of[-1,1]){const e=cyl(.17,.17,.1,or,[k*.6,0,0],head);e.rotation.z=Math.PI/2}
 const body=sph(.4,white,[0,-.32,0],g);body.scale.set(1,1.05,.85);box(.3,.2,.1,.04,teal,[0,-.28,.33],g);box(.55,.6,.28,.1,or,[0,-.22,-.4],g);
 const limb=(x,y,isLeg)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);cap(.12,.22,white,[0,-.2,0],p);const e=sph(isLeg?.17:.145,or,[0,-.4,isLeg?.05:0],p);if(isLeg)e.scale.set(1,.8,1.3);p.hand=new THREE.Group();p.hand.position.y=-.45;p.add(p.hand);return p};
 return{g,head,eyes,mouth,aL:limb(-.36,-.12),aR:limb(.36,-.12),lL:limb(-.18,-.6,1),lR:limb(.18,-.6,1),expr(o,mw,mh,lx=0,ly=0){eyes.forEach((e,i)=>{e.scale.set(1,1.45*Math.min(o,1.12),.3);e.position.x=(i?1:-1)*.19+lx*.07;e.position.y=.05+ly*.07});mouth.scale.set(mw,Math.min(mh,1.35),.3)}}}

// pose helpers: walk phase in steps, k = strength
export function walkPose(p,ph,k=1){const a=Math.sin(ph*Math.PI);p.lL.rotation.set(-a*.75*k,0,-.06);p.lR.rotation.set(a*.75*k,0,.06);p.aL.rotation.set(a*.7*k,0,-.35);p.aR.rotation.set(-a*.7*k,0,.35);return Math.abs(Math.cos(ph*Math.PI))*.09*k}
export function stand(p,t){p.lL.rotation.set(0,0,-.06);p.lR.rotation.set(0,0,.06);p.aL.rotation.set(0,0,-.35+Math.sin(t*2)*.04);p.aR.rotation.set(0,0,.35-Math.sin(t*2)*.04)}
