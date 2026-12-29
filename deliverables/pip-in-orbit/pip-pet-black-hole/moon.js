import {THREE,mat,mesh,sph,box,cyl,rng,tex} from './common.js';
const R0=26;export const Y=(x,z)=>Math.sqrt(R0*R0-x*x-z*z*.45)-R0;
export function moon(scene){
{const G=new THREE.PlaneGeometry(70,60,220,190);G.rotateX(-Math.PI/2);const p=G.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);const r2=x*x+z*z*.45;let y=r2<R0*R0?Y(x,z):-R0;const far=Math.max(0,Math.abs(x)-2.6);y+=(Math.sin(x*1.1)*Math.cos(z*.9)*.09+Math.sin(x*.5+2)*Math.sin(z*.37)*.16)*Math.min(1,far/2);p.setY(i,y)}G.computeVertexNormals();const m=mesh(G,mat('#b9a9e0',{roughness:.95}),null,scene);m.castShadow=false;
 const R=rng(15);for(let i=0;i<34;i++){const x=(R()<.5?-1:1)*(3+R()*9),z=-14+R()*26,r=.25+R()*.9;const c=mesh(new THREE.TorusGeometry(r,r*.2,10,36),mat('#a797d2',{roughness:.95}),[x,Y(x,z)+.02,z],scene);c.rotation.x=-Math.PI/2;const d=mesh(new THREE.CircleGeometry(r*.95,30),mat('#8c7cc0',{roughness:1}),[x,Y(x,z)+.05,z],scene);d.rotation.x=-Math.PI/2}
 for(let i=0;i<22;i++){const x=(R()<.5?-1:1)*(2.8+R()*6),z=-10+R()*20,s=.12+R()*.4;const q=mesh(new THREE.IcosahedronGeometry(s,1),mat('#9686c6',{roughness:.95,flatShading:true}),[x,Y(x,z)+s*.4,z],scene);q.rotation.set(R()*3,R()*3,0)}}
{const e=sph(2.1,mat('#3b9be8',{roughness:.7,map:tex(1024,512,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const R=rng(3);for(let i=0;i<20;i++){c.fillStyle='#7fe08a';const x=R()*w,y=h*.15+R()*h*.7;for(let j=0;j<10;j++){c.beginPath();c.ellipse(x+(R()-.5)*90,y+(R()-.5)*60,14+R()*30,10+R()*20,0,0,7);c.fill()}}})}),[4.4,6.6,-20],scene);e.castShadow=false}
}
