// FORMAT: short
import {story,THREE,mat,mesh,sph,clamp} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
import {talk} from './_gs.js';
const S=story({dur:33,set:'plain',look:{color:'#5fbf6a'},meta:{title:'Left Just Turned RIGHT 🚗🔵 #Shorts',channel:'Checkpoint Chaos',handle:'@CheckpointChaos',thumbAt:14.5,thumbText:'*LEFT = RIGHT?*',description:'',tags:[]}});
// the run is simulated: the car drives itself and only the two buttons steer it
const DT=1/120,W=Math.PI/2/1.1,PRESS=[[5.6,'L'],[14.6,'R'],[21.0,'R'],[26.2,'R']],BLUE=10.6,RED=19.0;
const sim=[];let x=0,z=0,h=0,v=2.2,sw=false;for(let i=0;i<=34/DT;i++){const t=i*DT;if(t>=BLUE&&t<BLUE+DT){sw=true;v=2.9}if(t>=RED&&t<RED+DT)v=2.2;const p=PRESS.find(([a])=>t>=a&&t<a+1.1);let d=0;if(p){d=p[1]==='L'?1:-1;if(sw)d=-d}h+=d*W*DT;x-=Math.sin(h)*v*DT;z-=Math.cos(h)*v*DT;sim.push({x,z,h,v})}
const at=t=>sim[clamp(Math.round(t/DT),0,sim.length-1)];
const world=new THREE.Group(),spin=new THREE.Group();spin.add(world);S.scene.add(spin);
const road=mat('#3b3f52',{roughness:.9}),white=mat('#ffffff');
const tile=(t,w,l,m,y,parent=world)=>{const p=at(t),b=box(w,.04,l,.01,m,[p.x,y,p.z],parent);b.rotation.y=p.h;return b};
for(let i=0;i<=33;i+=.12){const y=.02+i*.0003;tile(i,2.3,.5,road,y);const p=at(i);for(const k of[-1,1]){const e=box(.14,.14,.42,.02,Math.round(i/.12)%2?white:mat('#ff4d6d'),[p.x+Math.cos(p.h)*1.2*k,.07,p.z-Math.sin(p.h)*1.2*k],world);e.rotation.y=p.h}}
tile(BLUE,2.3,.55,mat('#1e7bff',{emissive:'#1e7bff',emissiveIntensity:.5}),.06);tile(RED,2.3,.55,mat('#ff2244',{emissive:'#ff2244',emissiveIntensity:.5}),.06);
const flag=(t,text,bg)=>{const p=at(t),g=new THREE.Group();g.position.set(p.x,0,p.z);g.rotation.y=p.h;world.add(g);for(const k of[-1,1])cyl(.07,.07,2,white,[1.45*k,1,0],g);box(3.1,.7,.1,.05,mat(bg),[0,2.2,0],g);label(text,2.9,.55,{color:'#fff',par:g,pos:[0,2.2,.07]})};
flag(BLUE+.05,'BUTTONS SWAP','#1e7bff');flag(RED+.05,'SPEED RESET ONLY','#d6143a');flag(28.6,'LEFT GATE: FINISH','#14121f');
const car=new THREE.Group();S.scene.add(car);box(.9,.34,1.45,.14,mat('#ffcf1f',{roughness:.25,metalness:.3}),[0,.42,0],car);box(.66,.3,.7,.14,mat('#1b2350',{roughness:.1,metalness:.4}),[0,.72,.1],car);for(const a of[-1,1])for(const b of[-1,1]){const q=cyl(.22,.22,.2,mat('#14121f'),[a*.5,.24,b*.48],car);q.rotation.z=Math.PI/2}
S.each(t=>{const p=at(t);world.position.set(-p.x,0,-p.z);spin.rotation.y=-p.h;const pr=PRESS.find(([a])=>t>=a&&t<a+1.1);car.rotation.y=pr?((pr[1]==='L')!==(t>=BLUE))?.22:-.22:0});
S.hud((c,t,text)=>{const pr=PRESS.find(([a])=>t>=a&&t<a+1.1);[['L','\u25C0',310],['R','\u25B6',770]].forEach(([k,s,X])=>{const on=pr&&pr[1]===k;c.save();c.beginPath();c.arc(X,1560,on?150:135,0,7);c.fillStyle=on?'#ffd23f':'rgba(20,18,31,.78)';c.fill();c.lineWidth=12;c.strokeStyle='#fff';c.stroke();c.restore();text(s,X,1565,140,on?'#14121f':'#ffffff');text(k==='L'?'LEFT':'RIGHT',X,1755,58)})});
for(const[a]of PRESS)S.sfx(a,'click',.9).sfx(a+.05,'whoosh',.3);S.sfx(BLUE,'zip',.8).sfx(RED,'ding',.8).sfx(29,'tada',.7);
talk(S,[[.2,'How do you turn left after the blue line?',[[0,3.8,'Turn *LEFT* after\nthe *BLUE* line?']]],
[4.2,'The car drives itself. You get two buttons. Watch this first corner.',[[4.2,8.6,'Two buttons.\nWatch corner *one.*']]],
[9.2,'Left goes left. But that blue checkpoint swaps the buttons.',[[9.2,13.6,'Blue *SWAPS*\nthe buttons']]],
[14.0,'The next bend goes left. So I press right.',[[14,18,'Left bend?\nPress *RIGHT.*']]],
[18.6,'Red stripe. You would expect another swap, but red resets speed only.',[[18.8,23.3,'Red = *speed* only']]],
[24.4,'So I keep pressing right. Straight to the finish.',[[24.4,28.2,'Still *swapped!*']]],
[29.4,'Clean run. So, which button turns left now?',[[29.2,33,'Which button\nturns *LEFT* now?']]]],{voice:'am_michael'});
S.cam(0,'mid',[0,.2,-2.2],0,{d:11,h:7.5});
S.song('chase',0,33);
S.play();
