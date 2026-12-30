// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,tex} from './_snackprops.js';
const S=story({dur:34,set:'living',time:'day',look:{rug:'#5ec6b4',sofa:'#f0a03c',wall:'#cfe8ff'},meta:{title:'Something Is Moving UNDER The Rug 😳🐱',channel:'Pocket Paws Cinema',handle:'@PocketPawsCinema',thumbAt:.5,thumbText:'*WHAT IS IT?*',description:'',tags:[]}});
const Sc=S.scene;for(const o of[...Sc.children])if(o.geometry?.parameters?.radiusTop>2)Sc.remove(o);
// a rug that bends over whatever is underneath
const RW=4.7,RD=4.2,RZ=-.1,rt=tex(1024,1024,(c,w,h)=>{const C=['#d9455f','#ffd98a','#d9455f','#2f9c95','#ffd98a','#2f9c95','#d9455f'];c.fillStyle='#b8324b';c.fillRect(0,0,w,h);c.fillStyle='#fff0cf';c.fillRect(34,34,w-68,h-68);const n=C.length,b=(w-110)/n;C.forEach((q,i)=>{c.fillStyle=q;c.fillRect(55+i*b,55,b-10,h-110)});c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=9;for(let y=130;y<h-90;y+=120){c.beginPath();for(let i=0;i<=28;i++)c.lineTo(55+i*(w-110)/28,y+(i%2?26:-26));c.stroke()}});
const G=new THREE.PlaneGeometry(RW,RD,110,96);G.rotateX(-Math.PI/2);const P0=G.attributes.position,rug=mesh(G,mat('#fff',{map:rt,roughness:1,side:THREE.DoubleSide}),[0,.03,RZ],Sc);rug.frustumCulled=false;
// lumps: position over time, size over time
const L=[];const lump=(X,Z,H,r)=>L.push({X,Z,H,r});
const at=(k,t)=>kf(t,k),OUT=26.1;
// A: the main lump
const AX=[[0,1.25],[1.3,.1,'io'],[1.75,.1],[2.15,-1.35,'out'],[3.0,-1.35],[3.7,-.2,'io'],[4.0,-.2],[4.35,1.3,'out'],[5.3,1.3],[6.0,.5,'io'],[6.9,.5],[8.0,-1.2,'io'],[9.2,1.2,'io'],[10.0,.1,'io'],[11.4,0],[12.2,-1.2,'io'],[13.0,.5,'io'],[13.5,.05,'io'],[14.0,-1.2,'out'],[15.4,-1.35,'io'],[19.6,-1.35],[20.2,1.2,'io'],[20.8,-1.2,'io'],[21.4,1.0,'io'],[22.4,.1,'io'],[29.2,.1]];
const AZ=[[0,.7],[1.3,.8,'io'],[2.15,.3,'out'],[3.7,.9,'io'],[4.35,.2,'out'],[6.0,.8,'io'],[8.0,.3,'io'],[9.2,.7,'io'],[10,.6,'io'],[11.4,.6],[12.2,1.1,'io'],[13.0,.0,'io'],[13.5,.6,'io'],[14,.9,'out'],[15.4,.6,'io'],[19.6,.6],[20.2,1.1,'io'],[20.8,-.2,'io'],[21.4,.9,'io'],[22.4,.3,'io']];
lump(t=>at(AX,t),t=>at(AZ,t),t=>t<11.35?.5:.42,t=>t<11.35?.5:.42);
// B splits off, C and D arrive
lump(t=>kf(t,[[11.35,0],[11.8,.9,'out'],[12.6,1.2,'io'],[13.4,.3,'io'],[14,1.2,'out'],[15.4,-.45,'io'],[19.6,-.45],[20.4,-1.0,'io'],[21.1,1.2,'io'],[21.6,-.8,'io'],[22.4,-.25,'io']]),t=>kf(t,[[11.35,.6],[12.6,-.1,'io'],[13.4,.7,'io'],[14,.2,'out'],[15.4,.6,'io'],[19.6,.6],[20.4,.0,'io'],[21.1,1.1,'io'],[22.4,.1,'io']]),t=>t>11.35?.42:0,()=>.42);
lump(t=>kf(t,[[14.6,2.1],[15.4,.45,'io'],[19.6,.45],[20.2,-.2,'io'],[20.9,.6,'io'],[21.6,-1.2,'io'],[22.4,.35,'io']]),t=>kf(t,[[14.6,.6],[19.6,.6],[20.2,-.4,'io'],[20.9,1.1,'io'],[21.6,.3,'io'],[22.4,-.05,'io']]),t=>.4*clamp((t-14.5)/.25),()=>.4);
lump(t=>kf(t,[[14.8,2.1],[15.5,1.3,'io'],[19.6,1.3],[20.3,.5,'io'],[21,-.6,'io'],[21.7,1.1,'io'],[22.4,.1,'io']]),t=>kf(t,[[14.8,.6],[19.6,.6],[20.3,1.2,'io'],[21,.7,'io'],[21.7,-.2,'io'],[22.4,.5,'io']]),t=>.27*clamp((t-14.8)/.25),()=>.32);
// the cat goes under
lump(t=>kf(t,[[18.4,2.0],[19.5,1.9,'io'],[20.4,-.4,'io'],[21.0,.4,'io'],[21.6,-.5,'io'],[22.4,.0,'io']]),t=>kf(t,[[18.4,.9],[19.5,.8],[20.4,.7,'io'],[21,-.3,'io'],[21.6,.8,'io'],[22.4,.1,'io']]),t=>.98*clamp((t-18.7)/.5),()=>.78);
const lam=(l,t)=>{const u=t<OUT?t:0;return[l.X(u),l.Z(u),t<OUT?l.H(t):0,l.r(u)]};
const LL=[[1.25,.7,.5,.5],[.35,-.5,.98,.8],[-.75,.3,.42,.42],[-1.45,-.35,.4,.4],[1.35,-.6,.27,.32],[-.6,-1.1,1.1,.85]];
S.each(t=>{const A=[];if(t<OUT)for(const l of L){const q=lam(l,t);if(q[2]>.01)A.push(q)}
 const back=t>=29.6;if(back)LL.forEach((q,i)=>{const u=t-29.6;A.push([q[0]+Math.sin(u*2.4+i*1.7)*(i?.18:.0)-(i?0:clamp(u/2.6)*1.0),q[1]+Math.cos(u*2+i)*.1*(i?1:0),q[2]*ease.out(clamp(u/.35)),q[3]])});
 const fly=t>=OUT&&!back?ease.in(clamp((t-OUT)/.55)):0;rug.position.set(-7*fly,.03+Math.sin(fly*3.1)*.9,RZ);rug.visible=fly<1;
 for(let i=0;i<P0.count;i++){const x=P0.getX(i),z=P0.getZ(i)+RZ;let y=0;for(const q of A){const d=((x-q[0])**2+(z-q[1])**2)/(q[3]*q[3]);if(d<6){const v=q[2]*1.12*Math.exp(-d*d*.42);y=Math.max(y,v)}}if(fly)y+=Math.sin(x*2.4+t*20)*.22*Math.min(1,fly*6);P0.setY(i,y)}P0.needsUpdate=true;G.computeVertexNormals()});
const lh=(t)=>lam(L[0],t);
const C=S.add('cat',{at:[-.9,0,.9],scale:.85,coat:'#7d8fc4',belly:'#f4f6ff',stripes:'#4f5f96'}),D=S.add('dog',{at:[3.6,0,.8],scale:.88}),P=S.add('penguin',{at:[-4,0,.9],scale:.9});
const tr=(i)=>({posAt:t=>{const q=lam(L[i],t);return new THREE.Vector3(q[0],q[2]*.5,q[1])},h:.5});const TA=tr(0),TB=tr(1);
const steps=(a,b)=>{for(let t=a;t<b;t+=.16)S.sfx(t,'step2',.16)};steps(0,1.3);steps(3,3.7);steps(5.4,6);steps(6.9,10);steps(11.6,13.4);steps(14.6,15.4);steps(19.7,22.3);
C.feel(0,'focus').look(0,TA).pose(0,'pounce').hop(1.45,1.9,[.1,.05,.8],{h:.8}).feel(1.95,'shock').look(2.1,TA).turn(2.0,-.6,.15).pose(2.5,'pounce').feel(2.6,'focus').hop(3.75,4.15,[-.25,.05,.9],{h:.8}).feel(4.2,'shock').turn(4.1,.6,.15).look(4.2,TA).pose(4.6,'idle').feel(4.8,'neutral').look(4.8,'cam');S.sfx(2.0,'whoosh',.4).sfx(4.2,'whoosh',.4);
// sits on it, and it drives away with him
C.look(5.4,TA).turn(5.4,0,.2).hop(6.1,6.6,[.5,.55,.8],{h:.6}).pose(6.6,'sit').feel(6.6,'smug').look(6.65,'cam').feel(7.0,'shock').feel(8.2,'joy').pose(8.2,'cheer').pose(9.9,'sit').feel(10.1,'neutral');
S.each(t=>{if(t>6.6&&t<10.35){const q=lam(L[0],t),g=C.rig.g;g.position.x=q[0];g.position.z=q[1]-.02;g.position.y+=-.02+Math.abs(Math.sin(t*14))*.04*(t>6.9&&t<10);g.rotation.z=(lam(L[0],t+.06)[0]-q[0])*-1.6}});
S.sfx(6.9,'engine',.35,0,3).sfx(8.3,'meow',.6);
C.place(10.34,[.1,.5,.6]).hop(10.4,10.85,[-1.2,0,.9],{h:.5}).look(10.9,TA).turn(10.9,.5,.2).feel(10.9,'neutral').pose(10.9,'idle');
D.feel(10,'happy').run(10.1,10.9,[1.2,0,1.0]).look(10.9,TA).pose(10.95,'sniff').turn(10.95,-.6,.15).feel(11.4,'shock');S.sfx(11.35,'pop',1);C.feel(11.4,'shock').emote(11.45,'!',.6);D.emote(11.5,'!',.6);
C.pose(12,'pounce').feel(12,'focus').run(12.3,12.9,[-1.1,0,.2],{sfx:false}).run(12.9,13.55,[-.35,0,.6],{sfx:false});D.pose(12,'pounce').run(12.3,12.9,[1.3,0,.1],{sfx:false}).run(12.9,13.55,[.4,0,.65],{sfx:false});S.sfx(13.55,'bigthud',1).shake(13.55,.12,.35).fx(13.55,'stars',[0,1.2,.7]);
C.feel(13.6,'strain').pose(13.6,'sit').hop(13.62,14.0,[-.95,0,1.25],{h:.35,sfx:false}).turn(14.0,.2,.1).feel(14.6,'neutral');D.feel(13.6,'strain').pose(13.6,'sit').hop(13.62,14.0,[1.05,0,1.25],{h:.35,sfx:false}).turn(14.0,-.2,.1).feel(14.6,'neutral');
C.look(15.0,[0,.2,.4]).feel(15.4,'shock');D.look(15.0,[0,.2,.4]).feel(15.4,'shock');for(let i=0;i<4;i++)S.sfx(15.5+i*.16,'pop',.4);
// cat has a plan: go under
C.look(16.9,'cam').feel(16.9,'smug').turn(17.3,null,.1).pose(17.3,'idle').walk(17.4,18.4,[2.35,0,1.3]).pose(18.4,'dig').hide(18.95);S.sfx(18.5,'whoosh',.4).sfx(18.9,'pop',.5);D.look(17.5,C).turn(17.5,.4,.2).feel(17.6,'neutral').walk(17.5,18.2,[-1.1,0,1.75]).look(19,[1.8,.5,.8]).feel(19.0,'shock');
D.look(19.8,[0,.4,.4]).pose(20,'idle').feel(20.4,'scared');S.sfx(19.7,'squeak',.5).sfx(20.6,'meow',.5).sfx(21.4,'squeak',.5);
S.sfx(22.6,'drum',.6).sfx(23.2,'drum',.65).sfx(23.8,'drum',.7);D.look(22.6,'cam').feel(22.6,'neutral').look(23.6,[0,.7,.2]).pose(24.4,'sniff').walk(24.5,25.2,[-1.42,0,1.45]).turn(25.2,.2,.1).pose(25.3,'tremble').feel(25.3,'strain');S.sfx(25.3,'rise',.5,0,.8).sfx(26.1,'whoosh',.9);
// the family
C.place(25.9,[0,0,.05]).show(26.2,false).pose(26,'sit').feel(26,'joy').look(26,'cam').turn(26,0,.01);const HS=[['h0',-1.0,.75,.62],['h1',1.0,.7,.62],['h2',.5,1.15,.42],['h3',-.42,1.2,.36]].map(([n,x,z,s],i)=>{const h=S.add('hamster',{at:[x,0,z],scale:s,hidden:true,name:n});h.show(26.2,false).feel(26,'shock').look(26,'cam').feel(26.9,'joy').pose(26.9+i*.1,'dance').hide(29.6);return h});
D.pose(26.2,'idle').feel(26.3,'shock').look(26.3,[0,.5,.6]).turn(26.3,.5,.2).feel(27.2,'joy').pose(27.4,'dance');S.sfx(26.5,'squeak',.6).sfx(26.9,'tada',.7).sfx(27.6,'bark',.4);C.pose(27.3,'dance').hide(29.6);D.hide(29.6);
// next hunter
P.place(29.6,[-1.1,0,1.55]).feel(29.6,'neutral').look(29.6,[.8,.3,.7]).turn(29.6,.5,.01).feel(30.4,'shock').emote(30.5,'!',.7).look(31.6,'cam').feel(31.7,'neutral').look(32.4,[.2,.3,.7]).feel(32.5,'focus').pose(32.5,'lean');S.sfx(29.7,'whoosh',.4);steps(30,34);
const m=(t,d,x,y,e=0,h=2.6)=>S.cam(t,'mid',[x,y,0],e,{d,h});m(0,7.4,0,1.1);m(6.0,7.0,0,1.2,.5);m(10.2,7.6,0,1.15,.4);m(16.8,7.6,.25,1.15,.5);m(19.3,7.6,0,1.1,.5);m(22.4,6.8,0,1.05,.6);m(25.2,7.4,-.1,1.15,.5);m(29.6,7.4,0,1.1);
S.cap(0,2.0,'What is *under the rug?*',{size:92}).cap(2.1,3.6,'Missed.',{size:140}).cap(4.3,5.6,'Missed *again*',{size:125}).cap(6.65,8.0,'*Got y...* oh.',{size:125}).cap(8.2,10.0,'Best *rug ever*',{size:125}).cap(11.5,13.3,'There are *TWO?!*',{size:112}).cap(13.6,14.8,'*BONK*',{size:180}).cap(15.4,16.8,'*FOUR?!*',{size:170}).cap(17.0,18.8,'Fine. *I’m going in.*',{size:108}).cap(19.8,22.2,'*BAD IDEA*',{size:155}).cap(22.6,24.4,'...cat?',{size:150}).cap(24.6,26.0,'Pull it *off!*',{size:135}).cap(26.5,29.4,'They have *a clubhouse*',{size:92}).cap(29.8,34,'What is *under the rug?*',{size:92});S.caps.forEach(k=>k.y=290);
S.song('sneaky',0,4.3).song('playful',6.9,10.2).song('chase',12,13.5).song('sneaky',15.5,18.8).song('chase',19.7,22.3).song('playful',26.6,29.5).song('sneaky',29.8,34);
S.play();
