import {THREE,m,box,cyl,mesh,sph,avatar,ground,tree,skyline,confetti,poop,clamp,lerp,ease,rng} from './lib.js';
export function cast(S,hero){const me=avatar(S,{style:'bow',pants:'#2d2d3a',...hero});
  const town=['#e2483d','#2f9bff','#7ae582','#ffb703','#ff6fa5','#4ecdc4'].map((shirt,i)=>avatar(S,{shirt,style:['cap','long','flat','spike','long','cap'][i],pants:i%2?'#3d405b':'#264653',skin:['#f2c58f','#c98e62','#8d5a3b','#ffd9b3'][i%4],hair:['#2b1a10','#d9a441','#111118','#a0481f'][i%4]}));
  const mayor=avatar(S,{shirt:'#20242e',pants:'#20242e',style:'tophat',hair:'#c9c9c9'});return{me,town,mayor,all:[me,mayor,...town]}}
export function street(S,x,color){ground(S,x,0,30,18,color);skyline(S,x,-9);for(const k of[-9,9])tree(S,x+k,-3)}
export const spots=[[-2.1,-.3],[0,-1.4],[2.1,-.3],[-1.1,-2.8],[1.2,-2.6],[3,-2]];
export function toilet(S,gold){const g=new THREE.Group();S.add(g);const w=m(gold?'#ffcc22':'#f7f7f2',{roughness:.18,metalness:gold?.6:0});cyl(.55,.38,.8,w,[0,.4,0],g);box(1.1,1.3,.35,.1,w,[0,1.15,-.6],g);return g}
export function candy(S,c){const g=new THREE.Group();S.add(g);sph(.35,m(c,{roughness:.2}),[0,0,0],g);for(const k of[-1,1]){const w=mesh(new THREE.ConeGeometry(.22,.35,12),m('#ffffff'),[k*.45,0,0],g);w.rotation.z=k*Math.PI/2}return g}
export function broccoli(S){const g=new THREE.Group();S.add(g);cyl(.13,.17,.5,m('#9acd5a'),[0,.25,0],g);for(const[x,y,z]of[[0,.72,0],[-.25,.58,0],[.25,.58,0],[0,.58,.22]])sph(.26,m('#2f8f3e'),[x,y,z],g);return g}
