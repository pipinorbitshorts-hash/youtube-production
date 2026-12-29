// FORMAT: short
import {story,CAST,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease} from '../src/story.js';
import {box,cyl} from './_snackprops.js';
const S=story({dur:35.5,set:'kitchen',time:'night',exposure:1.0,captions:[],look:{props:false},meta:{title:'Something Huge Is in the Kitchen 👹 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:7.6,thumbText:'*TWO HEADS?!*',description:'',tags:[]}});
PROPS.fork=()=>{const g=new THREE.Group(),m=mat('#dfe5ee',{metalness:.8,roughness:.25});box(.09,.75,.05,.02,m,[0,0,0],g);box(.36,.1,.05,.02,m,[0,.4,0],g);for(let i=0;i<4;i++)box(.05,.34,.05,.02,m,[-.155+i*.103,.6,0],g);return{g,h:.24}};
PROPS.wallswitch=()=>{const g=new THREE.Group();box(.75,.16,.75,.06,mat('#fff',{roughness:.4}),[0,.08,0],g);const b=box(.42,.2,.42,.05,mat('#ffd23f',{roughness:.3,emissive:'#ffb000',emissiveIntensity:.6}),[0,.22,0],g);return{g,h:.35,init:0,set:k=>b.position.y=.22-.1*k}};
PROPS.torch=()=>{const g=new THREE.Group(),b=new THREE.Group();b.position.y=.32;b.rotation.x=-1.35;g.add(b);cyl(.2,.2,.9,mat('#e8344e',{roughness:.3}),[0,-.2,0],b);cyl(.36,.22,.35,mat('#2c3048'),[0,.4,0],b);const l=cyl(.31,.31,.03,new THREE.MeshBasicMaterial({color:'#fff4c4',toneMapped:false}),[0,.58,0],b);l.castShadow=false;return{g,h:.7}};
const chips=S.add('chips',{at:[-.75,0,.2]}),corn=S.add('popcorn',{at:[.6,0,.25],scale:1.05}),gum=S.add('gummy',{at:[.35,0,-.6],hidden:true,scale:1.1}),candy=S.add('candy',{at:[.35,1.35,-.6],hidden:true}),cat=S.add('cat',{at:[1.5,7,-.2],scale:1.75,hidden:true}),sw=S.add('button',{at:[1.35,0,.75]});
const f1=S.add('fork',{hidden:true}),f2=S.add('fork',{name:'fork2',hidden:true}),torch=S.add('torch',{at:[.3,0,2.1],hidden:true,});
// ---- the shadow: a flattened black copy of the snacks, on the wall
const SM=new THREE.MeshBasicMaterial({color:'#1b2658',fog:false}),SH=new THREE.Group();S.scene.add(SH);
const shade=(rig)=>{rig.g.traverse(o=>{if(o.isMesh){o.material=SM;o.castShadow=o.receiveShadow=false}});SH.add(rig.g);if(rig.s?.f)rig.s.f.g.visible=false;return rig};
const sg=shade(CAST.gummy({})),sc=shade(CAST.candy({})),sh=shade(CAST.chips({})),sp=shade(CAST.popcorn({})),fk=[0,1].map(()=>shade(PROPS.fork()));
const eyes=[-1,1].map(k=>{const e=sph(.14,new THREE.MeshBasicMaterial({color:'#fff7c9',toneMapped:false}),[k*.17,0,0],SH);e.castShadow=false;return e});
const P0={aLx:0,aLz:.2,aRx:0,aRz:.2,bx:0,bz:0,y:0,crouch:0,go:0,phase:0};const v3=new THREE.Vector3();
const LON=[[15.42,1],[27.3,0],[30.7,1]];const lit=t=>{let v=0;for(const[a,b]of LON)if(t>=a)v=b;return v};
const seg=(t,a,b)=>ease.io(clamp((t-a)/(b-a)));
S.each(t=>{const L=lit(t),flick=t>15.42&&t<15.7?(Math.sin(t*90)>0?1:.4):1,k=L*flick;
 S.lights.key.intensity=lerp(1.0,2.2,k);S.lights.key.color.set(k>.3?'#fff0d8':'#a9bcff');S.lights.hemi.intensity=lerp(.55,1.15,k);S.lights.hemi.color.set(k>.3?'#fff':'#5a6cc0');S.scene.environmentIntensity=lerp(.25,.42,k);
 // three shows: Gummy's workout, everyone together, and the one nobody can explain
 const A=t<15.42,B=t>=27.3&&t<30.7,C=t>=30.7;SH.visible=A||B||C;if(!SH.visible)return;
 let rise=1,x=0,s=3.0,pg={...P0},head=0;
 if(A){rise=seg(t,.0,1.3);x=.05+.25*Math.sin(t*.9);const w=Math.sin(t*3.1);const st=seg(t,3.2,4.0);pg.aLz=lerp(.3,2.0+w*.55,st);pg.aRz=lerp(.3,2.0-w*.55,st);pg.bz=w*.1*st;head=seg(t,6.0,6.6);s=3.0+.45*seg(t,8.6,11)}
 if(B){rise=seg(t,27.45,28.0);s=2.55;const w=Math.sin(t*9);pg.aLz=2.2+w*.4;pg.aRz=2.2-w*.4;head=1}
 if(C){s=3.0;rise=1;head=0;const h=seg(t,33.5,33.8);pg.aRz=lerp(.3,2.4+Math.sin(t*12)*.4,h);x=1.0}
 SH.position.set(x,(rise-1)*4.4+(B?.0:0),-3.62);SH.scale.set(s,s,.012);
 sg.pose(pg);sg.g.position.set(0,B?.95:0,0);sg.g.updateMatrixWorld(true);
 sc.g.visible=head>.01;sc.pose({...P0,aLz:1.6,aRz:1.6,bz:Math.sin(t*4)*.18});sc.g.position.set(Math.sin(t*2.3)*.06,(B?.95:0)+.75+.36*head,0);sc.g.scale.setScalar(.95);
 sh.g.visible=sp.g.visible=B;const w2=Math.sin(t*8);sh.pose({...P0,aLz:2.2+w2*.3,aRz:.3,bz:.12});sh.g.position.set(-.5,0,0);sp.pose({...P0,aLz:.3,aRz:2.2-w2*.3,bz:-.12});sp.g.position.set(.5,0,0);
 [sg.aL,sg.aR].forEach((a,i)=>{const f=fk[i];f.g.visible=(A&&t>3.2)||B;a.hand.getWorldPosition(v3);SH.worldToLocal(v3);f.g.position.copy(v3);f.g.position.y+=.28;f.g.scale.setScalar(1.15);f.g.rotation.z=(i?-1:1)*(.12-.18*Math.sin(t*3.1+i))});
 eyes.forEach((e,i)=>{const o=C?seg(t,32.9,33.05)*((t%1.7)<.1?.1:1):B?1:0;e.visible=o>.01;e.scale.set(B?1.15:.75,(B?1.3:.8)*o,1);e.position.set((i?1:-1)*(B?.2:.15),(B?.95:0)+.97,3)})});
// 0-3
[chips,corn].forEach((a,i)=>{const k=i?-1:1;a.turn(0,k*1.0,.01).look(0,[.1,3.2,-3]).feel(0,'shock');a.turn(1.5,k*.25).look(1.5,'cam').feel(1.5,'scared').pose(1.5,'scared')});
S.sfx(.05,'rise',.6,0,1.3).sfx(.1,'engine',.35,0,1.6);chips.slide(1.5,1.9,[-.42,0,.25]);corn.slide(1.5,1.9,[.38,0,.3]);S.sfx(1.9,'thud',.4);
// 3-10
S.sfx(3.2,'zip',.5).sfx(3.3,'laser',.2);[chips,corn].forEach((a,i)=>{const k=i?-1:1;a.turn(3.2,k*1.0).look(3.2,[.1,3.2,-3]).feel(3.2,'shock').turn(5.2,k*.2).look(5.2,'cam').feel(5.2,'scared').turn(6.0,k*1.0).look(6.0,[.1,3.8,-3]).feel(6.1,'shock').pose(6.1,'idle')});S.sfx(6.05,'bigthud',.8).sfx(6.1,'alert',.4).shake(6.05,.08,.5);
corn.hop(6.9,7.25,[.55,0,.4],{h:.6});const bits=[...Array(7)].map((_,i)=>{const b=sph(.1,mat('#fff4cf',{roughness:.8}),null,S.scene);b.v=[(i-3)*.55,3+((i*7)%5)*.45,.5+(i%3)*.4];return b});S.each(t=>{const u=t-6.95;bits.forEach(b=>{b.visible=u>0&&t<15.4;let y=1.2+b.v[1]*u-5*u*u,k=u;const te=(b.v[1]+Math.sqrt(b.v[1]**2+20*1.1))/10;if(u>te){y=.1;k=te}b.position.set(.55+b.v[0]*k,Math.max(.1,y),.4+b.v[2]*k)})});S.sfx(6.95,'pop',.6).sfx(7.05,'pop',.5).sfx(7.18,'pop',.5);
[chips,corn].forEach(a=>a.pose(7.6,'tremble').feel(7.6,'scared'));chips.turn(8.2,.2).look(8.2,corn);corn.turn(8.4,-.2).look(8.4,chips);
// 9.6 you go
corn.pose(9.6,'point').feel(9.6,'focus').look(10.4,'cam');chips.pose(9.5,'idle').feel(9.8,'shock').look(9.9,'cam');
chips.walk(10.9,11.5,[-.1,0,.95]).walk(11.9,12.5,[.35,0,1.0]).walk(12.9,13.5,[.75,0,1.0]).feel(10.9,'scared').look(10.9,sw).look(11.6,[.1,3.4,-3]).look(12.0,sw);corn.pose(10.8,'push').slide(10.6,10.9,[-.7,0,.5]).feel(12.7,'scared').pose(12.6,'scared').look(12.6,chips);
S.sfx(11.6,'heart',.6).sfx(12.6,'heart',.65).sfx(13.6,'heart',.7).sfx(14.1,'heart',.75).sfx(14.55,'drum',.4,0,.75);chips.turn(13.6,.5).feel(14.1,'asleep').pose(14.1,'tremble').pose(15.0,'idle').hop(15.05,15.42,[1.3,.18,.75],{h:.75});sw.set(15.42,1);S.sfx(15.42,'click',.9).sfx(15.45,'ding',.4);
// 15.5 lights on
gum.show(15.42,false);candy.show(15.42,false);f1.show(15.42,false).heldBy(gum,15.42,99,{hand:'L',off:[-.02,.4,0]});f2.show(15.42,false).heldBy(gum,15.42,99,{off:[.02,.4,0]});torch.show(15.42,false);
gum.pose(15.42,'cheer').feel(15.42,'joy').look(15.42,'cam').pose(17.4,'wave').look(17.4,chips).pose(19.4,'cheer').feel(19.4,'happy');candy.feel(15.42,'joy').pose(15.42,'dance');
chips.place(15.6,[-1.25,0,.7]).turn(15.6,.7,.01).look(15.6,gum).feel(15.6,'shock').pose(15.6,'idle');corn.place(15.6,[-1.3,0,-.75]).turn(15.6,.8,.01).look(15.6,gum).feel(15.6,'shock').pose(15.6,'idle');sw.hide(15.6);
chips.feel(17.9,'neutral').look(17.9,'cam').feel(18.6,'sleepy').pose(18.5,'shrug').turn(18.2,.2);corn.feel(18.2,'happy').turn(18.2,.3).pose(18.6,'sit');S.sfx(18.5,'puff',.5);
// 21 a real monster
gum.feel(20.9,'shock').look(20.9,[1.2,3.5,-.3]);candy.feel(20.9,'shock').look(20.9,[1.2,3.5,-.3]);
gum.slide(21.0,21.35,[-.3,0,-.7]);candy.slide(21.0,21.35,[-.3,1.35,-.7]);torch.place(21.0,[-2.4,0,2.2]);
cat.show(20.95,false).fall(20.95,21.4,[1.5,0,-.25]).feel(21,'focus').turn(21,-.6,.01).pose(21.45,'idle').look(21.8,gum).pose(22.3,'sniff').sfx;S.sfx(21.4,'bigthud',1).shake(21.4,.16,.5).sfx(22.5,'purr',.35,0,1.2).sfx(24.1,'meow',.55);
[chips,corn,gum,candy].forEach(a=>a.pose(21.5,'tremble').feel(21.5,'scared').look(21.6,cat));cat.pose(23.7,'pounce').feel(23.7,'smug').look(23.7,chips);
// 24.9 idea
chips.pose(24.9,'idle').turn(24.9,.1).look(25.0,[-2,.4,2.2]).look(25.8,gum).look(26.4,'cam').feel(25.3,'neutral').feel(26.3,'smug').emote(26.3,'!',.7);S.sfx(27.28,'click',.9);
// 27.3 the monster: snacks hide, cat faces the wall
[chips,corn,gum,candy].forEach(a=>a.hide(27.3));f1.hide(27.3);f2.hide(27.3);torch.hide(27.3);
cat.place(27.3,[.55,0,.35]).pose(27.3,'idle').feel(27.3,'neutral').turn(27.3,2.4,.01).look(27.3,[0,3.8,-3.6]).turn(28.35,.2).look(28.4,'cam').feel(28.3,'shock').pose(28.4,'scared').run(29.2,30.0,[-5.5,0,1.2]);S.sfx(27.5,'engine',.7,0,1.8).sfx(27.45,'rise',.5,0,.6).sfx(28.0,'bigthud',.9).shake(28.0,.12,1.0).sfx(29.0,'meow',.8).fx(29.25,'dust',[.5,.1,.5]).sfx(29.3,'whoosh',.5);
// 30.7 victory, and one shadow too many
const team=[[chips,-1.35,.3],[corn,-.45,.55],[gum,.4,.3],[candy,1.1,.65]];S.sfx(30.7,'click',.8);cat.hide(30.7);
team.forEach(([a,x,z],i)=>{a.show(30.7,false).place(30.7,[x,0,z]).turn(30.7,0,.01).look(30.7,'cam').feel(30.7,'joy').pose(30.7,'cheer').hop(30.8+i*.07,31.25+i*.07,null,{h:.4,sfx:false}).pose(32.3,'idle').feel(32.3,'happy');a.look(34.0+i*.08,[1,2.4,-3.6]).turn(34.0+i*.08,x<.8?1.0:-.9).feel(34.0,'shock')});
S.fx(30.85,'confetti',[0,2.0,.4]).sfx(33.0,'ding',.25).sfx(33.6,'squeak',.3);
S.cam(0,'wide',[0,2.5,-.4],0,{d:9.4,h:-.5}).cam(1.5,'mid',[0,1.05,0],.35,{d:5.4,h:.6}).cam(3.15,'wide',[0,2.5,-.4],.35,{d:9.4,h:-.5}).cam(5.2,'mid',[0,.95,.2],.25,{d:5.2,h:.6}).cam(5.95,'wide',[0,2.7,-.4],.2,{d:9.8,h:-.6}).cam(8.1,'mid',[0,.95,.2],.35,{d:5.4,h:.6}).cam(10.8,'mid',[.25,1.1,.4],.4,{d:6.4,h:.8}).cam(13.6,'close',[.95,.75,.9],.4,{d:4.2,h:.7}).cam(15.6,'mid',[-.15,1.35,-.2],0,{d:7.4,h:.9}).cam(20.85,'mid',[.05,1.4,-.2],.25,{d:8,h:.9}).cam(24.9,'close',[-1.1,.85,.7],.3,{d:4.4,h:.6}).cam(27.3,'wide',[0,2.75,-.4],0,{d:10,h:-.6}).cam(30.7,'mid',[0,1.5,0],0,{d:8.2,h:.4}).cam(32.7,'mid',[.35,2.0,-1],.6,{d:8.2,h:.2});
S.cap(.15,1.5,'*Something’s*\nin the kitchen').cap(3.3,5.1,'It has *CLAWS*',{size:115}).cap(6.2,8.0,'*TWO HEADS?!*',{size:125}).cap(9.6,10.7,'“*You* go.”',{size:125}).cap(12.2,14.0,'Hit the *light…*',{size:110}).cap(16.0,18.0,'Gummy was\n*working out*').cap(21.7,23.6,'*THAT’S* a real\nmonster').cap(25.2,27.1,'Chips has\nan *idea*').cap(28.1,29.6,'*RAAAWR!*',{size:150}).cap(30.9,32.5,'*Victory!*',{size:130}).cap(33.3,35.5,'Wait. Who’s\n*THAT?*',{size:115});
S.caps.forEach(k=>{if(k.t0<8.1||(k.t0>28&&k.t0<29))k.y=k.s.includes('\n')?235:205});
S.song('spooky',0,10.6).song('sneaky',10.7,14.5).song('playful',15.8,20.8).song('spooky',21.5,27.2).song('triumph',30.8,32.7).song('spooky',33.0,35.5);
S.play();
