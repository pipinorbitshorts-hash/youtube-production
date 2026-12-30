import {THREE,mat,mesh,sph,box,cyl,rng,tex} from './common.js';
export function kitchen(scene,{tileA=['#3f5fa8','#4a6cb8','#38569b'],grout='#c6d2ea',counter='#f3e4cf',zWall=-6}={}){
 const t=tex(512,512,(c,w,h)=>{c.fillStyle=grout;c.fillRect(0,0,w,h);const R=rng(5);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=tileA[Math.floor(R()*3)];c.beginPath();c.roundRect(x*128+5,y*128+5,118,118,12);c.fill()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(8,4);
 const w=mesh(new THREE.PlaneGeometry(56,28),mat('#fff',{map:t,roughness:.3,name:'tiles'}),[0,12,zWall],scene);w.castShadow=false;
 const c=box(60,1,24,.1,mat(counter,{roughness:.35,name:'counter'}),[0,-.5,4],scene);c.castShadow=false;
 // night window
 const g=new THREE.Group();g.position.set(0,9.2,zWall+.05);scene.add(g);const fr=mat('#fff4e2');const sky=mesh(new THREE.PlaneGeometry(5,4),new THREE.MeshBasicMaterial({map:tex(512,410,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#141a4a');q.addColorStop(1,'#4b3f94');c.fillStyle=q;c.fillRect(0,0,w,h);const R=rng(2);c.fillStyle='#fff';for(let i=0;i<50;i++){c.globalAlpha=.3+R()*.7;c.beginPath();c.arc(R()*w,R()*h,1+R()*2,0,7);c.fill()}c.globalAlpha=1;c.fillStyle='#fff3c4';c.beginPath();c.arc(370,120,48,0,7);c.fill()})}),null,g);sky.castShadow=false;
 for(const k of[-1,1]){box(.22,4.4,.3,.05,fr,[k*2.55,0,.1],g);box(5.3,.22,.3,.05,fr,[0,k*2.1,.1],g)}box(.12,4,.2,.04,fr,[0,0,.08],g);
 return{wall:w,counter:c,win:g}}
export const wood=()=>tex(1024,256,(c,w,h)=>{c.fillStyle='#d9985a';c.fillRect(0,0,w,h);const R=rng(3);for(let i=0;i<60;i++){c.strokeStyle=`rgba(${R()>.5?'120,65,25':'255,205,140'},${.08+R()*.14})`;c.lineWidth=1+R()*4;const y=R()*h;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(w*.3,y+R()*20-10,w*.7,y+R()*20-10,w,y);c.stroke()}});
