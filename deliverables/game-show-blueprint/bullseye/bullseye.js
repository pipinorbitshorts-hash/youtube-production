// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,kf} from '../src/story.js';
import {box,label} from './_snackprops.js';
import {talk} from './_gs.js';
const CY=2.3;
PROPS.board=()=>{const g=new THREE.Group();const R=[[1.75,'#2fb673'],[1.28,'#ffd23f'],[1.0,'#3d8bff'],[.52,'#ff4d6d']];R.forEach(([r,c],i)=>{const d=mesh(new THREE.CylinderGeometry(r,r,.12,72),mat(c,{roughness:.55}),[0,CY,i*.03],g);d.rotation.x=Math.PI/2});
for(const[txt,x,y,s]of[['10',0,0,.62],['6',0,.75,.4],['4',0,-1.14,.3],['3',-1.5,0,.46],['3',1.5,0,.46],['3',0,1.52,.44]])label(txt,s*1.3,s,{color:'#14121f',par:g,pos:[x,CY+y,.19]});return{g,h:4}};
const S=story({dur:33,set:'plain',look:{color:'#2b2f6b'},meta:{title:'Land Exactly 7 With Two Throws 🎯 #Shorts',channel:'Game Show Blueprint',handle:'@GameShowBlueprint',thumbAt:17,thumbText:'*EXACTLY 7?*',description:'',tags:[]}});
S.add('board',{at:[0,0,0]});
const ball=(c,n)=>S.add('ball',{name:n,r:.19,color:c,stripe:'#fff',at:[0,-6,3],hidden:true});
const r1=ball('#e0103a','r1'),r2=ball('#e0103a','r2'),b1=ball('#1463ff','b1'),b2=ball('#1463ff','b2'),d=ball('#e0103a','d');
const thr=(b,t,to,from=[0,.2,3.4])=>{b.show(t,false).place(t,from).toss(t+.02,t+.75,to,{h:1.4,spin:2,land:'pop'});S.sfx(t,'whoosh',.5)};
// hook: a red ball hits the middle at once
thr(d,0,[.12,CY-.02,.3],[.9,1.2,3]);d.hide(4.9);
thr(r1,10.2,[-.5,CY+.55,.3]);
thr(r2,15.6,[1.45,CY-.25,.3]);S.sfx(16.4,'sadtrombone',.3);r1.hide(19.8);r2.hide(19.8);
thr(b1,20.6,[-1.42,CY-.35,.3]);
thr(b2,25.4,[.3,CY-1.16,.22]);S.sfx(26.2,'tada',.7).fx(26.2,'confetti',[0,3.2,.8]);b1.hide(29.9);b2.hide(29.9);
let tot='';S.hud((c,t,text)=>{const s=t<10.95?'':t<16.35?'RED: 6':t<19.8?'RED: 6 + 3 = 9':t<21.35?'':t<26.15?'BLUE: 3':t<29.9?'BLUE: 3 + 4 = 7':'';if(s)text(s,540,1600,96,t<19.8?'#ff8095':'#8fc0ff')});
talk(S,[[.2,'Can you land exactly seven with two throws?',[[0,3.6,'Exactly *SEVEN.*\nTwo throws.']]],
[5,'You have to use both. The middle scores ten. The outer rings score three, four, and six.',[[5,9.9,'Middle = *10*\nRings = *3, 4, 6*']]],
[10.6,'Red hits six. Sounds great. But what is the smallest score left?',[[11,14.9,'Red hits *6.*\nGreat...?']]],
[15.8,'Three. So even the smallest hit takes red to nine.',[[16,19.7,'Smallest is *3.*\nRed *busts.*']]],
[20.4,'Blue starts with three. Now look at that narrow four ring.',[[20.5,24.9,'Blue starts with *3.*']]],
[25.6,'Three plus four. Exactly seven. Blue wins by missing the middle.',[[26.3,29.8,'*7!* Win by\nmissing the middle']]],
[30.3,'Reset the board. Your shot.',[[30.2,33,'*Your shot.*']]]]);
S.cam(0,'mid',[0,2.1,0],0,{d:10,h:.3}).cam(2,'mid',[0,2.3,0],1.5,{d:8.4,h:.1}).cam(5,'mid',[0,2.2,0],.3,{d:9.6,h:.2}).cam(10.2,'mid',[0,2.1,.5],.2,{d:10.4,h:.5}).cam(12,'mid',[-.2,2.5,0],.6,{d:8}).cam(15.6,'mid',[0,2.1,.5],.2,{d:10.4,h:.5}).cam(17.5,'mid',[.3,2.2,0],.6,{d:8}).cam(20.5,'mid',[0,2.1,.5],.2,{d:10.4,h:.5}).cam(23,'mid',[0,1.7,0],.6,{d:7.4}).cam(25.4,'mid',[0,2.1,.5],.2,{d:10.4,h:.5}).cam(27,'mid',[0,1.9,0],.6,{d:8.2}).cam(29.9,'mid',[0,2.2,0],.4,{d:9.6});
S.song('show',0,33);
S.play();
