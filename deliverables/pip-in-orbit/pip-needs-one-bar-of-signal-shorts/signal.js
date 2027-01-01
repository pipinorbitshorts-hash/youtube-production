// FORMAT: short
import {story,THREE,mat,mesh,sph,clamp,lerp,ease} from '../src/story.js';
import {box,cyl} from '../src/common.js';
import {narrate} from './_narr.js';
const S=story({dur:33,set:'moon',meta:{title:'Pip Needs ONE Bar of Signal 📶🌙 #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:1,thumbText:'NO\n*SIGNAL*',description:'Pip climbed higher and higher for one bar. The problem was much smaller.\n\nOriginal animation, music and sound. Narration is a computer voice.',tags:['pip','space','moon','funny','shorts']}});
const pip=S.add('pip',{at:[-.3,0,.5]});
const phone=new THREE.Group();S.scene.add(phone);box(.34,.58,.07,.04,mat('#252a44'),[0,0,0],phone);box(.28,.46,.02,.01,mat('#7fe3ff',{emissive:'#2a8ab0'}),[0,.01,.04],phone);
const crates=[];for(let i=0;i<4;i++){const g=new THREE.Group();S.scene.add(g);box(1,.6,.9,.07,mat(['#c98a55','#6ab8ff','#ff8a5c','#b98cff'][i]),[0,.3,0],g);crates.push(g)}
const ant=new THREE.Group();S.scene.add(ant);cyl(.04,.04,1.2,mat('#d8deee'),[0,.6,0],ant);sph(.12,mat('#ff5a4a'),[0,1.25,0],ant);
pip.feel(0,'sad').pose(0,'hold').feel(3,'focus').feel(23,'shock').pose(25,'think').feel(27,'smug').pose(28.6,'cheer').feel(28.6,'joy');
pip.hop(6,6.7,[-.3,.6,.5]).hop(9,9.7,[-.3,1.2,.5]).hop(12,12.7,[-.3,1.8,.5]).hop(15,15.7,[-.3,2.4,.5]).feel(18,'joy').fall(23.4,24.2,[-.3,0,.5]);
const drop=[5.4,8.4,11.4,14.4];
drop.forEach((t,i)=>{S.sfx(t+.35,'thud',.6)});S.sfx(1.2,'wrong',.5).sfx(18.2,'rise',.6,0,1.2).sfx(20.2,'ding',.9).sfx(23.4,'fall',.5).sfx(27.4,'click',1).sfx(28.6,'tada',.8);for(let i=0;i<5;i++)S.sfx(28.8+i*.22,'ding',.5);
S.shake(24.2,.12,.4);S.fx(24.2,'dust',[-.3,.1,.5],30);
S.each(t=>{crates.forEach((g,i)=>{const k=clamp((t-drop[i])/.4);const gone=t>=23.4?ease.in(clamp((t-23.4)/.6)):0;g.visible=t>=drop[i];g.position.set(-.3+(i%2?.06:-.06)+gone*(i%2?2:-2)*(i+1)*.5,lerp(i*.6+4,i*.6,k)*(1-gone),.5);g.rotation.z=gone*(i%2?-2:2)});
 ant.visible=t>=17.6&&t<23.4;ant.position.set(.2,2.4,.4);
 const p=pip.posAt(t);phone.position.set(p.x+.55,p.y+.95,p.z+.35);phone.rotation.z=t<23?Math.sin(t*5)*.18:0});
S.hud((c,t,text)=>{const n=t>=28.8?Math.min(5,1+Math.floor((t-28.8)/.22)):(t>=20.2&&t<23.4?1:0);c.save();c.fillStyle='#14121fdd';c.beginPath();c.roundRect(340,1470,400,200,40);c.fill();if(!(t>=25.4&&t<28.6))for(let i=0;i<5;i++){c.fillStyle=i<n?'#46e07a':'#55586e';c.fillRect(385+i*66,1640-(i+1)*28,48,(i+1)*28)}c.restore();
 if(t>=25.4&&t<28.6){text('AIRPLANE MODE',540,1520,50,'#fff',1);c.save();c.fillStyle=t<27.4?'#46e07a':'#55586e';c.beginPath();c.roundRect(450,1565,180,80,40);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(lerp(585,495,ease.io(clamp((t-27.4)/.25))),1605,32,0,7);c.fill();c.restore()}});
narrate(S,[[.1,'Pip needs just one bar of signal.','Pip needs *one bar.*'],[3,'No bars on the ground.','*No bars* on the ground.'],[5.6,'So Pip climbed one box.'],[8.6,'Still nothing. Two boxes.'],[11.5,'Three boxes. Nothing.'],[14.5,'Four boxes, and an antenna.'],[17.9,'Pip reached way up,'],[20.2,'and found a single bar!','and found *one bar!*'],[22.4,'But then the tower fell.'],[25.2,'Wait. Airplane mode was on.','Wait. *Airplane mode* was on.'],[28.6,'Five bars. From the ground.','*Five bars.* From the ground.'],[31.1,'Which is why']]);
S.cam(0,'mid',[0,1,.4]).cam(3,'close',[-.3,1,.5]).cam(5.6,'wide',[0,1.3,0]).cam(8.6,'mid',[0,1.5,.4]).cam(11.5,'wide',[0,1.9,0]).cam(14.5,'mid',[0,2.4,.4],0,{d:8}).cam(17.9,'close',[0,3.1,.5]).cam(20.2,'mid',[0,3,.4]).cam(22.4,'wide',[0,1.8,0]).cam(25.2,'close',[-.3,1,.5]).cam(28.6,'mid',[0,1.1,.4]).cam(31,'wide',[0,1,0]);
S.song('space',0,17.8).song('triumph',20.2,23).song('sneaky',25,33);
S.play();
