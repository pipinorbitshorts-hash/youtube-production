// FORMAT: short
import {story,PROPS,THREE,mat,mesh} from '../src/story.js';
import {box,label} from './_snackprops.js';
PROPS.magnet=({s=1}={})=>{const g=new THREE.Group(),in_=new THREE.Group();g.add(in_);in_.scale.setScalar(s);const red=mat('#ff3b4e',{roughness:.3}),sil=mat('#d9deea',{metalness:.8,roughness:.25});const arc=mesh(new THREE.TorusGeometry(.42,.16,24,48,Math.PI),red,[0,.62,0],in_);for(const k of[-1,1]){box(.32,.3,.32,.04,red,[k*.42,.48,0],in_);box(.32,.22,.32,.04,sil,[k*.42,.22,0],in_)}return{g,h:1.2*s}};
const S=story({dur:31,set:'moon',meta:{title:'Pip Used a BIGGER Magnet 🧲 Bad Idea #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:9,thumbText:'*TOO BIG*',description:'',tags:[]}});
const pip=S.add('pip',{at:[-.5,0,.4],scale:1.15}),star=S.add('star',{at:[.5,1.1,.4],r:.32});
const small=S.add('magnet',{at:[0,-5,0],s:.6,hidden:true,name:'small'}),big=S.add('magnet',{at:[0,-5,0],s:1.7,hidden:true,name:'big'});
const rocket=S.add('rocket',{at:[5,0,-1.5],scale:.7}),sign=S.add('sign',{at:[-5,0,-.5],text:'MOON\nPARKING',w:1.5}),helm=S.add('lamp',{at:[-4,0,1],scale:.9}),r1=S.add('rock',{at:[4,0,.8],r:.35,name:'r1'}),r2=S.add('rock',{at:[-4,0,-1],r:.7,name:'r2'});
// problem in the first frame
pip.feel(0,'shock').look(0,star).pose(0,'reach').hop(.1,.7,[-.2,0,.4],{h:.9});star.toss(.15,2.6,[1.25,2.35,.2],{h:.3,spin:2});S.sfx(.1,'whoosh',.6).sfx(.75,'thud',.5);pip.emote(.8,'!').feel(.9,'sad').pose(1.6,'idle').pose(2.2,'think').feel(2.6,'happy').emote(2.6,'!');
// small magnet
small.place(3.4,[.05,.9,.55]).show(3.4,false);small.heldBy(pip,3.4,7.4,{off:[0,-.35,0]});pip.pose(3.5,'hold').look(3.5,star).feel(3.5,'focus');S.sfx(3.4,'pop',.6).sfx(4.2,'sparkle',.3);
star.toss(4.4,6.2,[1.1,2.5,.2],{h:.15,spin:0});pip.feel(5.4,'angry').emote(5.5,'...').look(5.8,'cam');S.sfx(5.5,'wrong',.5);
// bigger magnet
small.hide(7.4);big.place(7.5,[-.1,3.4,.4]).show(7.6,false).toss(7.65,8.3,[.15,0,.55],{h:0,land:'bigthud'});pip.pose(7.5,'idle').place(7.6,[-1.0,0,.4]).look(7.6,big).feel(7.8,'shock').feel(8.6,'smug').look(8.8,'cam').pose(8.8,'cheer');S.shake(8.3,.1,.35);
pip.pose(10,'reach').feel(10,'focus').look(10,star);S.sfx(10.2,'rise',.7,0,1.6).shake(11.2,.04,1.2);
// everything comes
pip.look(12,rocket).feel(12,'shock').emote(12.1,'!').pose(12.4,'panic');
helm.toss(11.8,12.9,[.3,.9,.6],{h:.4,spin:2,land:'thud'});sign.toss(12.4,13.7,[-.15,.6,.1],{h:.8,spin:1,land:'thud'});r1.toss(13,14.2,[.65,.3,.8],{h:1.2,spin:2,land:'thud'});r2.toss(13.5,14.8,[-.45,.2,.9],{h:1.4,spin:1,land:'bigthud'});rocket.toss(14.4,16.4,[.3,.4,-.5],{h:1.6,spin:1,land:'bigthud'});
for(const t of[12.9,13.7,14.2,14.8,16.4])S.shake(t,.08,.3).fx(t,'dust',[.1,.2,.8]);
pip.run(13.4,14.6,[-1.3,0,.9]).turn(14.8,.4).look(14.8,[.3,.6,.4]).run(15.2,15.9,[-1.0,0,1.0]).feel(15.2,'scared');
pip.run(17,17.8,[-.1,0,1.4]).pose(18,'scared');S.sfx(17,'alert',.6);
// buried
r2.toss(17.9,18.55,[-.1,0,1.85],{h:1.2,land:'bigthud'});r1.toss(17.8,18.45,[.55,0,1.75],{h:1.4,land:'thud'});helm.toss(17.7,18.4,[-.75,0,1.65],{h:1.5,land:'thud'});sign.toss(17.9,18.5,[.1,-.5,1.35],{h:1.2,land:'thud'});pip.hide(18.55);S.sfx(18.6,'bigthud',.8).shake(18.6,.12,.45).fx(18.6,'dust',[0,.3,1.3]).fx(18.6,'smoke',[0,.5,1]);big.place(18.6,[-.05,.25,1.35]);
pip.place(20.6,[-.1,0,1.75]).show(20.6,false).hop(20.65,21.2,[-.1,1.0,1.95],{h:.6}).pose(21.2,'sad').feel(20.6,'sleepy').look(20.6,'cam');S.sfx(20.6,'squeak',.5).fx(20.6,'dust',[-.1,.6,1.9]);
// the star was never metal
star.toss(21.6,23.6,[.45,2.05,1.9],{h:.2,spin:1});S.sfx(22,'sparkle',.6);pip.look(22,star).feel(22.4,'shock').emote(22.5,'!').feel(23.8,'love').pose(23.8,'reach');
pip.hop(25.2,25.8,[-.1,1.0,1.95],{h:.55}).pose(25.8,'cheer').feel(25.8,'joy').look(25.8,'cam');star.toss(24.8,25.7,[.55,1.5,2.05],{h:.5,spin:1});S.sfx(25.8,'tada',.7);
star.toss(28.2,30.9,[1.25,2.5,.2],{h:.3,spin:2});pip.feel(28.5,'shock').pose(28.6,'reach').look(28.5,star);S.sfx(28.2,'whoosh',.6);
S.cam(0,'mid',[0,1.25,0],0,{d:7.6}).cam(2.0,'close',pip,.3,{d:5}).cam(3.4,'mid',[.2,1.35,0],.2,{d:7.6}).cam(7.5,'mid',[0,1.4,0],0,{d:8.6}).cam(8.8,'mid',[-.3,1.0,.3],.3,{d:6.6}).cam(10,'mid',[.1,1.2,0],.3,{d:7.8}).cam(11.8,'mid',[0,1.2,0],.3,{d:10}).cam(15,'mid',[-.2,1.1,0],.4,{d:8.4}).cam(17,'mid',[0,1.2,0],.3,{d:9}).cam(20.5,'mid',[0,1.2,1.8],0,{d:6.4}).cam(22,'mid',[.1,1.6,1.8],.6,{d:6.8}).cam(25.2,'mid',[.1,1.5,1.9],.3,{d:6}).cam(28.2,'mid',[.3,1.35,.5],.5,{d:8.2});
S.cap(0,2.0,'*NO NO NO*\nPip\'s star!').cap(2.1,3.3,'Pip has an *idea.*').cap(3.6,5.3,'A *magnet!*').cap(5.5,7.3,'…too *small.*',{size:120}).cap(7.7,9.8,'*MUCH* better.',{size:125}).cap(10.1,11.7,'*Full power*').cap(12,14.3,'That is *not*\nthe star.').cap(14.5,16.8,'Also *not*\nthe star!').cap(17,18.5,'*TURN IT OFF*',{size:120}).cap(19,20.5,'…',{size:150}).cap(21.7,24.2,'Stars are *not metal.*').cap(25.6,27.9,'*GOT IT!*',{size:160}).cap(28.4,31,'*NO NO NO*');
S.song('space',0,3.2).song('playful',3.3,10).song('chase',11.8,18.6).song('calm',20.5,25.6).song('triumph',25.8,28).song('chase',28.2,31);
S.play();
