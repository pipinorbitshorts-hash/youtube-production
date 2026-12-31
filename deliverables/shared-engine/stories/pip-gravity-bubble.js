// FORMAT: short
import {story,THREE,mat,mesh,sph,kf,clamp,lerp,ease,rng} from '../src/story.js';
const S=story({dur:32,set:'ship',captions:[],meta:{title:'Do NOT Pop the Gravity Bubble 🫧 #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:3.6,thumbText:'Do *NOT*\npop it',description:'One rule. Pip lasted four seconds.\n\nOriginal animation, narration, music and sound.',tags:['pip','space','animation','shorts']}});
const G=()=>new THREE.Group(),add=(o,p)=>{S.scene.add(o);if(p)o.position.set(...p);return o};
const box=(w,h,d,m,p,par)=>mesh(new THREE.BoxGeometry(w,h,d),m,p,par);
const cyl=(a,b,h,m,p,par)=>mesh(new THREE.CylinderGeometry(a,b,h,32),m,p,par);
// pedestal + bubble + warning sign
const ped=add(G(),[.55,0,.2]);cyl(.28,.4,.8,mat('#38456f'),[0,.4,0],ped);cyl(.42,.42,.1,mat('#19b5a5'),[0,.84,0],ped);
const bub=add(G(),[.55,1.4,.2]);const bm=mesh(new THREE.SphereGeometry(.5,48,32),new THREE.MeshStandardMaterial({color:'#8fe8ff',transparent:true,opacity:.55,roughness:.1,emissive:'#2a9ac9',emissiveIntensity:.5}),[0,0,0],bub);bm.castShadow=false;
const shine=mesh(new THREE.SphereGeometry(.09,16,12),new THREE.MeshBasicMaterial({color:'#fff'}),[-.2,.22,.42],bub);shine.castShadow=false;
const cv=document.createElement('canvas');cv.width=512;cv.height=256;{const c=cv.getContext('2d');c.fillStyle='#ffd23f';c.fillRect(0,0,512,256);c.fillStyle='#1b1b26';c.textAlign='center';c.textBaseline='middle';c.font='100px Lilita';c.fillText('DO NOT',256,80);c.fillText('POP',256,185)}
const st=new THREE.CanvasTexture(cv);st.colorSpace=THREE.SRGBColorSpace;const sign=add(mesh(new THREE.PlaneGeometry(.66,.33),new THREE.MeshBasicMaterial({map:st})),[.55,.5,.62]);
// floating things: bed, helper robot, biscuits, socks
const bed=add(G(),[-1.6,0,-1.4]);box(1.7,.35,1,mat('#8a5a3a'),[0,.25,0],bed);box(1.6,.22,.92,mat('#f4f1ff'),[0,.52,0],bed);box(1.05,.24,.94,mat('#4aa3ff'),[.27,.56,0],bed);box(.4,.2,.6,mat('#fff'),[-.55,.68,0],bed);box(.14,.9,1,mat('#8a5a3a'),[-.9,.45,0],bed);
const bot=add(G(),[1.7,0,-.6]);cyl(.34,.38,.5,mat('#c9d2e6',{metalness:.5}),[0,.3,0],bot);sph(.26,mat('#e8edfa'),[0,.72,0],bot);const be=[-.1,.1].map(x=>mesh(new THREE.SphereGeometry(.055,12,10),new THREE.MeshBasicMaterial({color:'#ff9a3d'}),[x,.75,.24],bot));cyl(.015,.015,.22,mat('#444'),[0,1.05,0],bot);sph(.06,mat('#ff5a4a'),[0,1.18,0],bot);
const R=rng(5),bis=[[-.9,.18,.9],[1.1,.18,.9],[-1.9,.18,.4],[1.9,.18,.3]].map((p,i)=>{const g=add(G(),p);const c=cyl(.2,.2,.09,mat('#d99a55',{roughness:.8}),[0,0,0],g);c.rotation.x=Math.PI/2;for(let j=0;j<6;j++){const a=j*2.4;sph(.035,mat('#4a2a1a'),[Math.cos(a)*.1,Math.sin(a)*.1,.06],g)}return g});
const sock=(col)=>{const g=G(),m=mat(col,{roughness:.9});const a=mesh(new THREE.CapsuleGeometry(.09,.24,6,12),m,[0,.08,0],g),b=mesh(new THREE.CapsuleGeometry(.09,.12,6,12),m,[.09,-.12,0],g);b.rotation.z=Math.PI/2;mesh(new THREE.TorusGeometry(.09,.03,8,16),mat('#fff'),[0,.25,0],g).rotation.x=Math.PI/2;return g};
const cols=['#ff5a5f','#ffd23f','#5ec6b4','#b98cff','#6ab8ff','#ff9ecb'];
const socks=cols.map((c,i)=>add(sock(c),[-2+i*.8,.12,.95+(i%2)*.15]));
// the sock net: grid of socks tied together
const net=add(G(),[0,-9,0]);const NW=1.9,NH=1.7;for(let i=0;i<=5;i++){const b=box(.07,NH,.07,mat(cols[i%6]),[-NW/2+i*NW/5,0,0],net)}for(let j=0;j<=4;j++){box(NW,.07,.07,mat(cols[(j+2)%6]),[0,-NH/2+j*NH/4,0],net)}
for(let i=0;i<6;i++){const k=sock(cols[i]);k.position.set(-NW/2+i*NW/5,NH/2+.2,0);net.add(k)}
// second bubble, for the loop
const bub2=add(bub.clone(),[.95,-9,.2]);
const pip=S.add('pip',{at:[-.95,0,.4]});
pip.feel(0,'focus').look(0,[.55,1.4,.2]).walk(.6,3,[-.2,0,.5]).feel(3,'smug').look(3,'cam').look(4.2,[.55,1.4,.2]).pose(4.6,'reach').feel(5.3,'shock');
pip.pose(6,'float').look(6,'cam').feel(6.5,'scared').hop(6,8.6,[-.9,1.2,.4],{h:.5,sfx:false}).slide(8.7,13,[.3,1.6,.2]).slide(13.2,14.8,[-.8,0,.9]).pose(14.8,'idle').feel(14.8,'focus').look(14.8,[0,1.8,0]);
pip.pose(17,'think').feel(17.6,'smug').pose(19,'hold').look(19,[-.8,.5,1]).pose(20.6,'push').walk(20.8,23.4,[-.85,0,.9]).feel(21,'joy').pose(23.6,'cheer').look(23.6,'cam');
pip.pose(27,'idle').feel(27.2,'shock').look(27,[.55,1.4,.2]).walk(28,29,[-.6,0,.6]).feel(29,'scared').pose(29.2,'reach');
S.sfx(5.2,'squeak',.5).sfx(5.9,'pop',1).sfx(6.1,'rise',.5,0,1).sfx(6.8,'boing',.4).sfx(8,'bubble',.6).sfx(10,'whoosh',.4).sfx(14.6,'thud',.5).sfx(19.2,'zip',.6).sfx(20.6,'whoosh',.6).sfx(22,'whoosh',.6).sfx(23.4,'tada',.8).sfx(27.1,'pop',.9).sfx(27.2,'alert',.6);
S.fx(5.9,'sparkle',[.55,1.4,.2],60);S.fx(5.95,'bubbles',[.55,1.2,.2],40);S.shake(5.9,.1,.4);
S.each(t=>{
 bub.visible=t<5.9;bub.scale.setScalar(1+Math.sin(t*3)*.03+(t>5.2&&t<5.9?Math.sin(t*40)*.08:0));
 const up=ease.io(clamp((t-5.9)/2)),fall=0;
 const catchK=ease.io(clamp((t-20.8)/2.6)); // net sweeps left to right and gathers them
 const nx=lerp(-3.6,.6,catchK);
 const things=[[bed,[-1.6,0,-1.4],1.9,.12],[bot,[1.7,0,-.6],1.7,.35],[bis[0],[-.9,.18,.9],2.3,.8],[bis[1],[1.1,.18,.9],1.5,.9],[bis[2],[-1.9,.18,.4],2.9,.7],[bis[3],[1.9,.18,.3],2.5,1]];
 things.forEach(([g,p,h,spin],i)=>{const x=p[0]+Math.sin(t*.8+i)*.25*up,y=p[1]+h*up+Math.sin(t*1.5+i*2)*.12*up;
  const c=ease.io(clamp((nx-(x-1.2))/1.2))*(t>20.8?1:0);const gx=i===0?.5:.6+((i%3)-1)*.55,gy=i===0?2.3:.9+(i%2)*.55;
  g.position.set(lerp(x,gx,c),lerp(y,gy,c),lerp(p[2],i===0?-1.2:-.45,c));g.rotation.z=Math.sin(t*spin+i)*spin*up*(1-c*.8)});
 socks.forEach((s,i)=>{const p=[-2+i*.8,.12,.95+(i%2)*.15];const tie=ease.io(clamp((t-18.4-i*.1)/1.1));const x=p[0]+Math.sin(t+i)*.2*up,y=p[1]+(1+(i%3)*.5)*up+Math.sin(t*2+i)*.1*up;s.position.set(lerp(x,-.8,tie),lerp(y,1,tie),p[2]);s.rotation.z=(Math.sin(t*1.3+i)*1.2*up)*(1-tie);s.visible=t<20.4});
 net.visible=t>=20.4&&t<31.5;net.position.set(t<20.4?-9:nx,1.45,-.15);net.rotation.z=lerp(-.25,.05,catchK);
 bub2.visible=t>27;bub2.position.set(.95,t>27?1.4:-9,1.3);bub2.scale.setScalar(ease.back(clamp((t-27)/.4)))
});
S.cam(0,'wide',[0,1.2,0]).cam(3,'mid',[.1,1,.3],.5).cam(6,'wide',[0,1.8,0],.4,{d:10.5}).cam(14.8,'mid',[-.4,1,.5],.6).cam(18.2,'wide',[0,1.4,.3],.5).cam(23.6,'mid',[.2,1.2,.6],.5,{d:8}).cam(27,'mid',[.2,1,.8],.4);
const v={voice:'am_michael',speed:1.1};
S.vo(.15,'Do not pop the gravity bubble.',v).vo(3,'Pip read the sign. Carefully.',v).vo(6.1,'Then Pip popped it.',v).vo(8.8,'So the bed, the robot and the snacks all floated away.',v).vo(14.8,'Pip had no net. But Pip had socks.',v).vo(19,'Therefore, sock net.',v).vo(23.7,'Everything caught. Perfect.',v).vo(27.2,'But then, a new bubble. Rule one:',v);
S.cap(0,3,'Do *NOT* pop\nthe gravity bubble').cap(3,6,'Pip reads it.\n*Carefully.*').cap(6.1,8.6,'*POP.*',{size:160}).cap(8.8,13.8,'Bed, robot, snacks:\nall *floating*').cap(14.8,18.8,'No net…\nbut *SOCKS*').cap(19,22,'*SOCK NET*',{size:140}).cap(23.7,26.8,'All *caught!*').cap(27.2,30.4,'A *NEW* bubble…\nrule one:').cap(30.5,32,'*DO NOT…*',{size:130});
S.song('space',0,5.9).song('chase',6.2,14.6).song('playful',14.8,23.3).song('triumph',23.5,27).song('sneaky',27.4,32);
S.play();
