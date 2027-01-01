// FORMAT: short
import {story,THREE,mat,mesh,sph,clamp,lerp,ease,rng} from '../src/story.js';
import {box,cyl} from '../src/common.js';
import {narrate} from './_narr.js';
const S=story({dur:34,set:'moon',look:{planet:false,floor:'#ffffff'},meta:{title:'Pip Did the Same Jump on 4 Worlds 🚀🪐 #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:24,thumbText:'SAME *JUMP*\n4 WORLDS',description:'One jump, four gravities. The last one is a problem.\n\nHeights follow surface gravity compared with Earth: Jupiter about 2.5 times, the Moon about one sixth, Pluto about one sixteenth. Jupiter has no solid ground, so that one is pretend.\n\nOriginal animation, music and sound. Narration is a computer voice.',tags:['pip','space','gravity','animation','shorts']}});
// four worlds share one stage: only the sky, ground and rocks change
const floor=S.scene.children.find(o=>o.geometry?.type==='PlaneGeometry');const rocks=S.scene.children.filter(o=>o.isMesh&&o!==floor);
const sky=(a,b)=>{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const c=cv.getContext('2d'),g=c.createLinearGradient(0,0,0,960);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,540,960);if(a<'#3'){const R=rng(2);c.fillStyle='#fff';for(let i=0;i<220;i++)c.fillRect(R()*540,R()*700,2,2)}const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t};
const W={earth:[sky('#4aa8f0','#d8f3ff'),'#63c25a',1,.35,'EARTH'],jup:[sky('#7a4a33','#f0c28a'),'#c98a55',2.5,.14,'JUPITER'],moon:[sky('#090a24','#33267a'),'#b9b7d6',.165,2.1,'MOON'],pluto:[sky('#05060f','#2a3550'),'#d9cbb8',.063,11,'PLUTO']};
const order=[[0,'earth'],[6.4,'jup'],[12.4,'moon'],[20,'pluto'],[31.6,'earth']];const at=t=>order.filter(o=>t>=o[0]).at(-1)[1];
const marks=new THREE.Group();S.scene.add(marks);for(let i=1;i<=8;i++){box(.5,.05,.05,.02,mat('#ffd23f'),[1.55,i*.35,-.2],marks)}cyl(.03,.03,2.9,mat('#ffffff'),[1.8,1.45,-.2],marks);
const pip=S.add('pip',{at:[-.2,0,.4]});pip.feel(0,'joy').look(0,'cam').feel(7.6,'shock').feel(9,'sad').feel(13.4,'joy').feel(21.4,'smug').feel(23.5,'shock').pose(23,'fly').pose(29.4,'idle').feel(30,'happy');
// jumps: start, airtime, height
const J=[[1.6,.7,.4],[4,.7,.4],[8,.45,.14],[10.4,.45,.14],[14,2.4,2.1],[17,2.4,2.1],[22.4,7.2,11]];
for(const[t,d,h]of J){S.sfx(t,h>1?'whoosh':'boing',.6);S.sfx(t+d,'thud',h<.2?1:.6);pip.hop(t,t+d,[-.2,0,.4],{h,sfx:false});if(d>.4)pip.squash(t+d,h<.2?.45:.2)}
S.shake(8.45,.08,.3);S.shake(29.6,.1,.4);S.fx(8.45,'dust',[-.2,.1,.4],24);S.fx(29.6,'dust',[-.2,.1,.4],40);
S.each(t=>{const w=W[at(t)];S.scene.background=w[0];floor.material.color?.set(w[1]);rocks.forEach(r=>r.visible=at(t)==='moon'||at(t)==='pluto');marks.visible=at(t)!=='pluto'});
S.hud((c,t,text)=>{const w=W[at(t)];text(w[4],540,640,130,'#ffd23f',ease.back(clamp((t-order.filter(o=>t>=o[0]).at(-1)[0])/.25)))});
narrate(S,[[.1,'Four worlds, but the same jump.','Four worlds. *Same jump.*'],[2.7,'On Earth, it is just a small jump.'],[6.5,'But Jupiter pulls much harder,'],[9.6,'so Pip barely leaves the floor.'],[12.5,'The Moon pulls six times weaker than Earth.','Moon: *six times* weaker'],[16.2,'And up goes Pip, very high.'],[20.1,'Last one. Tiny Pluto.','Last one. *Pluto.*'],[22.5,'Same jump, and away goes Pip!'],[25.4,'Still going. Still going.'],[28,'Pip finally lands,','Pip finally *lands,*'],[31.2,'and then tries']]);
S.cam(0,'wide',[0,1.3,0]).cam(2.7,'mid',[0,1,.3]).cam(4,'wide',[0,1.3,0]).cam(6.4,'mid',[0,1,.3]).cam(8.2,'close',[-.2,.6,.4]).cam(9.6,'wide',[0,1.3,0]).cam(12.4,'mid',[0,1,.3]).cam(14,'wide',[0,1.9,0],0,{d:11}).cam(16.2,'close',pip).cam(17.6,'wide',[0,1.9,0],0,{d:11}).cam(20,'close',[-.2,.9,.4]).cam(22.4,'wide',[0,1.5,0]).cam(23.4,'close',pip).cam(25.4,'wide',pip,0,{d:12}).cam(28,'wide',[0,1.6,0],0,{d:11}).cam(29.6,'close',[-.2,.9,.4]).cam(31.6,'wide',[0,1.3,0]);
S.song('playful',0,12.4).song('space',12.5,34);
S.play();
