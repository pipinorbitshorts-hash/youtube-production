// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,kf} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
PROPS.balloons=({n=1,colors=['#ff3b5c','#3d9bff','#ffd23f','#3fd07a','#b45cff']}={})=>{const g=new THREE.Group(),B=[];for(let i=0;i<n;i++){const a=i*2.4,r=n>1?.18+.16*Math.sqrt(i):0,x=Math.cos(a)*r,y=1.5+(n>1?(i%4)*.22:0),z=Math.sin(a)*r*.6;const b=new THREE.Group();g.add(b);const s=sph(.3,mat(colors[i%5],{roughness:.2}),[x,y,z],b);s.scale.y=1.2;const len=Math.hypot(x,y-.3,z),q=cyl(.008,.008,len,mat('#e8e8f0'),[x/2,(y-.3)/2,z/2],b);q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(x,y-.3,z).normalize());B.push(b)}return{g,h:2.2,set:k=>B.forEach((b,i)=>b.visible=i>=Math.round(k)),init:0}};
const S=story({dur:31,set:'moon',meta:{title:'Pip Tied ONE Balloon to a Stuck Rocket 🎈🚀 #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:14,thumbText:'*TOO MANY*',description:'',tags:[]}});
const pip=S.add('pip',{at:[-1.0,0,.9],scale:1.05}),rk=S.add('rocket',{at:[.45,-.5,0],scale:.72}),crater=S.add('rock',{at:[1.15,-.15,.35],r:.45,name:'c1'}),c2=S.add('rock',{at:[-.2,-.15,.45],r:.35,name:'c2'});
const one=S.add('balloons',{n:1,name:'one',at:[0,-9,0],hidden:true}),many=S.add('balloons',{n:14,name:'many',at:[0,-9,0],hidden:true});
// rocket height over time
const Y=[[0,-.5],[.5,-.2,'out'],[.9,-.5,'in'],[2.2,-.5],[2.6,-.28,'out'],[3.0,-.5,'in'],[10.8,-.5],[11.2,-.2],[11.6,-.45],[12.2,-.3],[15.6,1.6,'in'],[18,1.9],[19.4,2.0],[20.4,1.75],[21.6,1.35],[22.8,.95],[24,.55],[25.2,.15],[26.4,-.5,'in']];
const ry=t=>kf(t,Y);S.each(t=>{rk.rig.g.position.y=ry(t);rk.rig.g.rotation.z=t<12?.22:t<26.4?Math.sin(t*2.2)*.1:.22});
// hook: pulling with all Pip has
pip.pose(0,'reach').feel(0,'strain').turn(0,1.0,.01).look(0,rk);for(const t of[.1,2.2]){S.sfx(t,'squeak',.6).sfx(t+.8,'thud',.7).shake(t+.8,.06,.25)}
pip.hop(.9,1.4,[-1.5,0,.9],{h:.4}).pose(1.5,'sad').walk(1.7,2.1,[-1.0,0,.9]).pose(2.15,'reach').hop(3.0,3.5,[-1.45,0,.9],{h:.4});
pip.turn(3.6,0,.2).pose(3.6,'think').feel(4.0,'happy').emote(4.0,'!');
// one balloon
one.place(5,[-1.0,.1,.9]).show(5,false);S.sfx(5,'pop',.7);pip.pose(5,'hold').look(5,'cam').feel(5,'smug').walk(6,6.6,[-.55,0,.95]);one.walk(6,6.6,[.45,1.15,0]);pip.feel(7,'focus').look(7,rk);S.sfx(8.2,'wrong',.6);pip.feel(8.2,'sad').look(8.2,'cam');
// many balloons
one.hide(9.6);pip.pose(9.5,'idle').feel(9.6,'angry').walk(9.6,10.2,[-1.4,0,1.0]);many.place(10.4,[.45,1.0,0]).show(10.4,false);S.sfx(10.4,'pop',.8).sfx(10.55,'pop',.8).sfx(10.7,'pop',.8).sfx(10.85,'pop',.8).sfx(11,'rise',.7);
S.each(t=>{if(t>10.4){const g=many.rig.g;g.position.set(.45,ry(t)+1.6,0);g.rotation.z=Math.sin(t*2.2)*.1}});
pip.feel(11,'joy').pose(11,'cheer').look(11,rk);pip.feel(13,'shock').pose(13,'panic').emote(13.1,'!');S.sfx(12.4,'whoosh',.9);
// Pip chases and grabs on
pip.run(14,15,[.0,0,1.0]).pose(15.1,'reach').hop(15.2,15.8,[.35,1.75,.75],{h:1.0});
S.each(t=>{if(t>15.8&&t<26.4){const g=pip.rig.g;g.position.set(.25+Math.sin(t*2.2)*.12,ry(t)+1.35,.85)}});
pip.pose(15.8,'float').feel(15.8,'scared').look(16.5,'cam');pip.feel(19,'focus').emote(19,'!').look(19,[.5,4,0]);
const POPS=[20.3,21.5,22.7,23.9,25.1];S.each(t=>many.rig.set(t<20.3?0:Math.min(14,POPS.filter(p=>t>=p).length*3)));
for(const t of POPS)S.sfx(t,'pop',1).shake(t,.05,.2);
S.sfx(26.4,'bigthud',1).shake(26.4,.14,.4).fx(26.4,'dust',[.4,.1,.8]).fx(26.4,'smoke',[.4,.2,.4]);
many.hide(26.45);pip.place(26.45,[-1.0,0,.9]).pose(26.45,'sad').feel(26.45,'sleepy').look(26.45,'cam').turn(26.45,0,.01);S.sfx(27,'sadtrombone',.6);
pip.feel(28.4,'shock').look(28.4,rk).pose(29,'reach').turn(29,1.0,.2).feel(29,'strain');S.sfx(29.2,'squeak',.6).sfx(30.1,'thud',.6);
S.cam(0,'mid',[0,1.0,0],0,{d:8}).cam(3.6,'close',pip,.3,{d:5}).cam(5,'mid',[-.3,1.1,0],.2,{d:7.2}).cam(9.6,'mid',[-.1,1.5,0],.3,{d:8.6}).cam(12.2,'mid',[0,2.2,0],1.2,{d:10.5}).cam(14,'mid',[0,2.0,0],.4,{d:10}).cam(15.8,'mid',[.3,3.2,0],.6,{d:9}).cam(20.3,'mid',[.3,2.9,0],.3,{d:9}).cam(23,'mid',[.3,2.2,0],1.5,{d:9}).cam(26.4,'mid',[0,1.0,0],.15,{d:8});
S.cap(0,3.4,'The rocket is\n*STUCK.*').cap(3.6,4.9,'Pip has an *idea.*').cap(5.3,8,'*One* balloon.').cap(8.3,9.5,'…nope.',{size:120}).cap(10.4,12.8,'*FOURTEEN* balloons!').cap(13,15.6,'WAIT FOR\n*PIP!*',{size:125}).cap(16,19,'No pilot.\nNo *brakes.*').cap(19.2,22.8,'Pip pops *a few.*').cap(23,26.2,'A few *more...*').cap(26.6,28.3,'*BONK.*',{size:160}).cap(28.6,31,'The rocket is\n*STUCK.*');
S.song('space',0,9.5).song('playful',10.4,13).song('chase',13,20).song('sneaky',20,26.3).song('playful',28,31);
S.play();
