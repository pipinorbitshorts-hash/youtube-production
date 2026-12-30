// FORMAT: short
import {story,THREE,mat,mesh,sph,kf} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
import {talk} from './_gs.js';
const S=story({dur:33,set:'plain',look:{color:'#7c6fd6'},meta:{title:'Did You Hear It Land Too Early? 🍬 #Shorts',channel:'Reaction Room Shorts',handle:'@ReactionRoomShorts',thumbAt:2.6,thumbText:'*CLINK?!*',description:'',tags:[]}});
const P=S.scene,G=()=>new THREE.Group(),skin=mat('#e8b08a',{roughness:.6}),steel=mat('#dfe4ee',{metalness:.85,roughness:.2});
box(9,.3,5,.08,mat('#a5683a',{roughness:.6}),[0,-.15,0],P);
const bowl=G();P.add(bowl);const bm=mat('#5ec6d8',{roughness:.2,side:THREE.DoubleSide});mesh(new THREE.LatheGeometry([[.02,.05],[.55,.08],[.95,.45],[1.1,.95],[1.18,.97],[1.02,.4],[.6,.0],[.02,0]].map(([x,y])=>new THREE.Vector2(x,y)),64),bm,[0,0,0],bowl);
const limb=(a,b,r,m,par)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),q=mesh(new THREE.CapsuleGeometry(r,d.length(),8,20),m,null,par);q.position.copy(A).add(B).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return q};
// the hand holding the candy, coming from the right
const hand=G();P.add(hand);limb([.55,.25,0],[2.8,1.0,0],.3,mat('#38456b'),hand);sph(.34,skin,[.55,.22,0],hand);limb([.5,.3,.12],[.1,.22,.05],.11,skin,hand);limb([.5,.05,.12],[.1,-.12,.05],.11,skin,hand);for(let i=0;i<3;i++)limb([.62,.38-i*.04,-.1-i*.16],[.28,.45,-.12-i*.18],.1,skin,hand);
const candy=sph(.19,mat('#ff1f3d',{roughness:.15}),[0,.05,.05],hand);
// the other hand, with a spoon, hidden behind the bowl until the reveal
const spoon=G();P.add(spoon);limb([-1.2,.2,0],[-2.6,.5,0],.26,mat('#38456b'),spoon);sph(.28,skin,[-1.2,.2,0],spoon);limb([-1.15,.25,.05],[-.05,0,0],.06,steel,spoon);const bl=sph(.18,steel,[0,0,0],spoon);bl.scale.set(1.3,.5,1);
const TAP=[2.6,8.4,29.6],REVEAL=19.8;
S.each(t=>{hand.position.set(0,2.0+Math.sin(t*1.7)*.02,0);
 const rv=t>=REVEAL&&t<28.2;let tap=0;for(const a of TAP)if(t>a-.35&&t<a+.3)tap=Math.max(0,1-Math.abs(t-a)/.3);if(rv)tap=Math.max(tap,Math.max(0,Math.sin((t-REVEAL)*5)));
 spoon.visible=rv;spoon.position.set(rv?-.95:-.6,.45+tap*.12,rv?.75:-1.35);spoon.rotation.y=rv?0:.2;bowl.rotation.z=0;
 let s=0;for(const a of[...TAP,21.6,22.9])if(t>a&&t<a+.35)s=Math.sin((t-a)*60)*(1-(t-a)/.35)*.02;bowl.position.x=s});
for(const a of[...TAP,21.6,22.9])S.sfx(a,'ding',1);
S.hud((c,t,text)=>{text('3D ANIMATION',540,1800,34,'#ffffff');for(const a of[...TAP])if(t>a&&t<a+.7)text('*CLINK!*',300,900,100,'#fff',1,-.15);if(t>14&&t<18.6)text('OVERHEAD REPLAY',540,1500,62)});
talk(S,[[.2,'Did you hear a landing before anything fell?',[[0,2.5,'Hear it *land?*'],[2.6,4,'Already?!']]],
[4.4,'Watch the red candy. When the bowl rings, where are my fingers?',[[4.4,9,'Watch the\n*red candy.*']]],
[9.6,'Still closed. So it never dropped.',[[9.6,13.6,'Fingers:\n*still closed.*']]],
[14.2,'Here is the overhead replay. The bowl is empty. So something else made that sound.',[[14.2,19.4,'The bowl is *empty.*']]],
[20.0,'Pull back. There is a spoon at the rim. My other hand tapped it.',[[20,25,'A *spoon!*']]],
[25.4,'The candy never left my fingers. Close your eyes and listen again.',[[25.4,29.3,'Now *close your eyes.*'],[29.7,33,'Hear it *land?*']]]]);
S.cam(0,'mid',[.15,1.25,0],0,{d:7.4,h:1.3}).cam(4.4,'mid',[.1,1.9,0],.5,{d:4.8,h:.6}).cam(9.6,'mid',[.15,1.9,0],.3,{d:4.2,h:.4}).cam(14.1,'mid',[0,.4,0],0,{d:2.6,h:7}).cam(19.8,'mid',[-.2,1.1,0],.9,{d:9,h:2.6}).cam(25.4,'mid',[.15,1.5,0],.6,{d:6,h:1}).cam(28.4,'mid',[.15,1.25,0],.4,{d:7.4,h:1.3});
S.song('sneaky',3,29);
S.play();
