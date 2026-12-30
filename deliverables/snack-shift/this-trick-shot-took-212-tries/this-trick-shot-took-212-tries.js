// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'kitchen',time:'day',look:{props:false},meta:{title:'This Trick Shot Took 212 Tries 🎯 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:28.75,thumbText:'*TRY 212*',description:'',tags:[]}});
const Sc=S.scene;
PROPS.pea=()=>{const g=new THREE.Group();sph(.17,mat('#6fd63c',{roughness:.3}),[0,.17,0],g);sph(.04,mat('#4aa526'),[0,.335,.02],g);return{g,h:.34,r:.17}};
PROPS.mug=()=>{const g=new THREE.Group(),m=mat('#ff5a6e',{roughness:.25,side:THREE.DoubleSide});cyl(.42,.36,.74,m,[0,.37,0],g,true);cyl(.36,.36,.05,m,[0,.03,0],g);const r=mesh(new THREE.TorusGeometry(.42,.035,12,48),mat('#fff'),[0,.74,0],g);r.rotation.x=Math.PI/2;const h=mesh(new THREE.TorusGeometry(.2,.055,12,32),m,[.5,.38,0],g);return{g,h:.78}};
PROPS.crate=({c='#c98f55',t=''}={})=>{const g=new THREE.Group();box(1.15,.86,.95,.05,mat(c,{roughness:.85}),[0,.43,0],g);if(t)label(t,.95,.42,{color:'#fff',par:g,pos:[0,.45,.485]});return{g,h:.86}};
PROPS.pan=()=>{const g=new THREE.Group(),m=mat('#3b4157',{metalness:.35,roughness:.35});const d=cyl(.62,.56,.12,m,[0,0,0],g);d.rotation.x=Math.PI/2;const i=cyl(.5,.5,.02,mat('#59617d',{metalness:.3,roughness:.3}),[0,0,.07],g);i.rotation.x=Math.PI/2;cyl(.06,.07,.8,m,[0,.95,0],g);return{g,h:1}};
const F=S.add('fry',{at:[-1.55,0,.2],scale:1.15}),G=S.add('gummy',{at:[-.45,0,-.75]}),M=S.add('mug',{at:[1.4,0,0]}),P=S.add('pea',{at:[-1.2,1.2,.3]}),L=S.add('lemon',{at:[-5,0,.75]});
const pan=S.add('pan',{at:[1.75,3.55,-1.15]}),pan2=S.add('pan',{at:[-1.75,3.75,-1.15]});
const cr=[0,1,2].map(i=>S.add('crate',{at:[1.4,i*.86+.0,-.05],hidden:true,c:['#e0a05a','#c98f55','#d9975f'][i],t:['EVEN','TRY','DON’T'][i]}));
// path helper: each leg is [t0,t1,to,height,landing sound]
const fly=(...legs)=>legs.forEach(([a,b,to,h=0,snd,v=.5])=>{P.hop(a,b,to,{h,sfx:false,spin:1.5});if(snd)S.sfx(b,snd,v)});
const HAND=[-1.2,1.15,.35],IN=[1.4,.1,0],reset=t=>P.place(t,HAND);
// 1: starts mid throw
F.feel(0,'focus').pose(0,'reach').look(0,M);G.feel(0,'happy').look(0,P);S.sfx(.05,'whoosh',.5);
fly([.15,.95,IN,1.35,'ding',.8]);S.sfx(1.0,'pop',.5);F.feel(1.05,'joy').pose(1.05,'cheer').look(1.1,'cam');G.feel(1.05,'joy').pose(1.05,'cheer');S.fx(1.0,'sparkle',[1.4,1,0]);
// 2: facing away, off the pan
F.pose(2.4,'idle').turn(2.4,Math.PI,.25).feel(2.5,'smug');G.pose(2.4,'point').feel(2.5,'happy').look(2.4,F);reset(2.45);
S.sfx(3.45,'whoosh',.5);F.pose(3.35,'cheer');fly([3.45,4.05,[1.7,3.4,-1.0],.5,'ding',.9],[4.05,4.65,IN,.25,'pop',.8]);S.shake(4.05,.04,.2);S.sfx(4.7,'ding',.7).fx(4.7,'sparkle',[1.4,1,0]);
F.turn(4.8,0,.2).feel(4.8,'joy').look(4.9,'cam');G.feel(4.75,'joy').pose(4.8,'cheer');G.look(3.5,P);
// 3: off two pans and Gummy's head
F.pose(6,'idle').feel(6,'focus').look(6,P);G.pose(5.9,'idle').feel(6,'happy').look(6,F);reset(6.0);
F.pose(6.8,'reach');S.sfx(6.9,'whoosh',.5);fly([6.9,7.4,[-1.7,3.6,-1.0],.2,'ding',.8],[7.4,8.0,[1.7,3.4,-1.0],.3,'ding',.9],[8.0,8.55,[-.45,1.3,-.75],.2,'boing',.8],[8.55,9.25,IN,1.2,'pop',.8]);
G.look(7,P).squash(8.55,.4).feel(8.55,'strain').feel(9.3,'joy').pose(9.35,'cheer');S.sfx(9.3,'tada',.7).fx(9.3,'confetti',[1.4,1.4,.2]);F.look(7,P).feel(9.3,'joy').pose(9.35,'dance');
// 4: the big one
F.pose(10.9,'idle').look(10.9,cr[1]).feel(11.2,'shock');G.pose(10.9,'idle').look(10.9,cr[1]).feel(11,'smug');
M.slide(10.95,11.5,[1.4,2.6,-.05],{e:'out'});cr.forEach((c,i)=>{c.show(11.0+i*.16);S.sfx(11.05+i*.16,'thud',.4)});P.hide(10.8);P.show(12.25,false);reset(12.2);
F.feel(12.3,'focus').look(12.3,M);
const miss=(t,first,rest)=>{F.pose(t-.12,'reach');S.sfx(t,'whoosh',.45);fly([t,...first],...rest);F.pose(t+.75,'idle')};
S.sfx(13.0,'whoosh',.5);F.pose(12.9,'reach');fly([13.0,13.7,[.8,2.2,.1],.8,'thud',.5],[13.7,14.2,[.2,0,.9],.2,'pop',.4]);F.pose(14.1,'shrug').feel(14,'neutral');G.pose(14,'idle').look(13,P).feel(13.9,'happy');
// montage of misses, sped up
const MISS=[[14.8,2,[1.95,3.2,.35],.5],[15.75,17,[-.45,1.0,-.35],.35],[16.7,58,[1.1,3.4,.6],.5],[17.65,109,[.75,2.9,-.1],.6],[18.6,176,[1.4,3.35,.05],.6]];
MISS.forEach(([t,n,to,h],i)=>{reset(t-.1);F.pose(t-.09,'idle').pose(t+.0,'reach');S.sfx(t+.05,'whoosh',.4);fly([t+.06,t+.42,to,h,i===1?'boing':'click',.6],[t+.42,t+.8,[[2.6,0,1],[.4,0,.6],[.3,0,1.2],[-.2,0,.8],[2.4,0,.7]][i],.3,'pop',.35]);F.feel(t+.45,i<2?'strain':i<4?'sad':'angry')});
G.feel(15.75,'neutral').feel(16.18,'shock').squash(16.17,.4).feel(17,'sad').feel(18.6,'sleepy');
// try 211: rim, round the rim, and out
reset(19.7);F.feel(19.7,'focus').pose(19.7,'idle').pose(20.25,'reach').look(19.7,M);S.sfx(20.35,'whoosh',.5);fly([20.35,21.05,[1.82,3.3,-.05],.7,'ding',.6]);
P.slide(21.05,22.45,[1.84,3.3,-.05],{e:'lin'});G.look(20.4,M).feel(21,'shock');F.feel(21.0,'shock');for(let i=0;i<7;i++)S.sfx(21.1+i*.19,'tick',.35);
S.each(t=>{if(t>21.05&&t<22.45){const a=(t-21.05)/1.4*Math.PI*4,p=P.rig.g.position;p.x=1.4+Math.cos(a)*.42;p.z=-.05+Math.sin(a)*.42}});
fly([22.45,23.05,[.55,0,.75],.25,'thud',.4]);P.roll(23.05,23.9,[-.1,0,.75],{e:'out'});F.feel(22.6,'sad').pose(22.6,'idle');G.feel(22.6,'sad').pose(22.7,'sad');S.sfx(22.6,'sadtrombone',.5);
F.pose(23.6,'sad').turn(23.7,-1.9,.4).walk(24.0,25.4,[-2.35,0,-.5]);G.turn(23.8,-1.9,.4).walk(24.2,25.6,[-1.45,0,-1.1]);
// 212: Lemon is not even looking
L.feel(24,'happy').walk(24.4,26.5,[-.42,0,.75],{e:'lin'}).look(24.5,[4,3,4]);S.sfx(26.5,'squeak',.5);
L.pose(26.45,'reach').feel(27.0,'neutral');S.sfx(26.5,'boing',.8);
fly([26.5,27.0,[1.7,3.4,-1.0],.6,'ding',.9],[27.0,27.5,[-1.7,3.6,-1.0],.4,'ding',.9],[27.5,28.35,[1.4,2.72,-.05],1.1,'pop',.9]);
F.turn(26.9,0,.25).look(27.0,P).feel(27,'shock');G.turn(26.9,0,.25).pose(26.9,'idle').look(27,P).feel(27,'shock');S.sfx(28.4,'tada',.9).fx(28.4,'confetti',[1.4,3.7,.1]).shake(28.35,.07,.3);
F.pose(28.5,'panic').look(28.9,L);G.pose(28.5,'panic').look(28.9,L);L.pose(27.2,'idle').look(28.6,'cam').feel(28.7,'neutral').pose(29.2,'shrug');
// nobody filmed it
F.pose(30.0,'idle').feel(30.0,'joy').look(30.0,G).pose(30.1,'point');G.pose(30.0,'idle').feel(30.0,'joy').look(30.0,F).feel(31.2,'neutral').look(31.3,'cam').feel(31.9,'scared');F.feel(32.1,'shock').pose(32.1,'idle');L.pose(30.6,'idle').walk(30.9,33.0,[3.4,0,1.0]).look(31,[5,1,2]);S.sfx(31.9,'wrong',.6);
F.feel(33.2,'strain').look(33.2,'cam');G.feel(33.2,'sad').pose(33.2,'sad');S.sfx(33.3,'sadtrombone',.45);
const m=(t,d,x,y,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.5});m(0,9.6,0,2.05);m(10.9,10.2,0,2.25,.5);m(20.95,5.6,1.2,3.1);m(22.5,9.6,0,2.05);m(26.55,10.4,0,2.3);m(29.95,6.2,-1.2,1.35);
S.cap(.05,1.9,'Trick shot *#1*',{size:125}).cap(2.45,4.7,'*#2* No looking',{size:120}).cap(6.0,8.4,'*#3* Off *Gummy*',{size:115}).cap(9.35,10.7,'Too *easy*',{size:130}).cap(11.3,12.8,'The *impossible* one',{size:100}).cap(20.95,22.4,'*Please...*',{size:140}).cap(22.65,24.2,'We *quit*',{size:140}).cap(28.5,29.9,'*LEMON?!*',{size:160}).cap(30.05,31.7,'You *filmed* that, right?',{size:92}).cap(31.95,33.2,'...*Gummy?*',{size:135}).cap(33.3,35,'Okay. *Try 213*',{size:120});S.caps.forEach(k=>k.y=290);
const TR=[[12.85,1],...MISS.map(q=>[q[0]-.1,q[1]]),[19.65,211],[26.5,212]];
S.hud((c,t,text)=>{let n=0,a=0;for(const[q,v]of TR)if(t>=q){n=v;a=q}if(!n||t<12.85||t>28.45||(t>20.9&&t<26.5))return;const u=clamp((t-a)/.15);text('TRY '+n,W/2,290,n>1&&n<211||n===212?150:140,'#ffd23f',.8+.2*u)});
S.song('playful',0,10.7).song('chase',13,20.6).song('sad',22.7,24.3).song('sneaky',24.4,26.4).song('triumph',28.4,30.9);
S.play();
