// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,kf,W} from '../src/story.js';
const S=story({dur:35,set:'moon',meta:{title:'Pip Traded ONE Rock All the Way Up to a Rocket 🪨🚀 #Shorts',channel:'Pip in Orbit',handle:'@pipinorbiit',thumbAt:16.6,thumbText:'*1 ROCK?!*',description:'',tags:[]}});
const HAND=[-.8,.2,.78],TX=.95,TZ=.35;
const P=S.add('pip',{at:[-1.0,0,0],face:.25});
const rock=S.add('rock',{at:HAND,r:.34,color:'#a89a8c'}),yarn=S.add('yarn',{at:[9,0,0],r:.33}),lamp=S.add('lamp',{at:[9,0,0],scale:.8}),helm=S.add('helmet',{at:[9,0,0]}),star=S.add('star',{at:[9,0,0],r:.42}),rk=S.add('rocket',{at:[6,0,-.4]});
rk.scale(0,.95,.01);lamp.scale(0,.7,.01);
P.pose(0,'hold').feel(0,'happy').look(0,rock);
// one trade: someone walks in carrying `get`, takes `give`, walks off with it
const trade=(who,o,t,give,get,mood='joy')=>{const T=S.add(who,{at:[4.2,0,TZ],face:-.75,...o});const top=[TX,T.h,TZ];
 T.feel(0,'happy').run(t,t+.75,[TX,0,TZ]).look(t+.75,give).emote(t+.95,'!',.5).feel(t+.95,'love');get.heldBy(T,t-.1,t+1.45,{hand:'head'});
 give.hop(t+1.45,t+1.95,top,{h:.9,sfx:false});get.place(t+1.44,top).hop(t+1.45,t+1.95,HAND,{h:1.5,sfx:false});give.heldBy(T,t+1.95,t+4,{hand:'head'});S.sfx(t+1.45,'whoosh',.5).sfx(t+1.95,'ding',.6).sfx(t+1.97,'pop',.4);
 T.feel(t+1.95,'joy').run(t+2.1,t+2.8,[4.4,0,TZ+.2]).hide(t+2.85);give.hide(t+2.85);P.look(t,T).feel(t+1.95,mood).look(t+2.0,get);return T};
trade('moonfox',{},.15,rock,yarn);trade('bunny',{},3.15,yarn,lamp);trade('raccoon',{},6.15,lamp,helm);trade('bear',{scale:1.05},9.15,helm,star);
// the big one: a penguin pushes in a rocket
const N=S.add('penguin',{at:[6.4,0,.3],face:-.7});N.feel(0,'happy').walk(12.3,14.3,[1.75,0,.55]).look(14.3,star);rk.slide(12.3,14.3,[.75,0,-.55]);S.sfx(12.3,'roll',.5,0,2);P.look(12.3,rk).feel(13.0,'shock');N.emote(14.5,'!',.5).feel(14.5,'love');
star.hop(14.8,15.3,[1.75,1.9,.55],{h:.9,sfx:false}).heldBy(N,15.3,19,{hand:'head'});S.sfx(14.8,'whoosh',.5).sfx(15.3,'tada',.9).fx(15.3,'confetti',[.3,3,.3]);N.feel(15.3,'joy').walk(16.4,17.8,[4.4,0,.8]).hide(17.9);star.hide(17.9);
P.pose(15.3,'cheer').feel(15.3,'joy').look(16.2,'cam').pose(17.4,'dance').look(17.4,rk);
// it will not stay down
const lift=t=>kf(t,[[18.6,0],[20.3,1.35,'in'],[20.9,.95],[21.5,0,'in'],[22.3,0],[24.4,2.0,'in'],[27.6,2.25],[28.3,.5,'io'],[29.3,.5],[31.0,9,'in']]);
S.each(t=>{const y=lift(t),g=rk.rig.g;g.position.y+=y;if(y>.02)g.rotation.z=Math.sin(t*2.3)*.07});
S.sfx(18.7,'rise',.45,0,1.5);P.pose(18.9,'idle').feel(19.1,'neutral').look(19,rk).feel(19.5,'shock').hop(20.3,20.9,[-.35,1.1,.2],{h:.5}).pose(20.3,'reach').fall(20.95,21.5,[-.35,0,.2]);S.sfx(21.5,'bigthud',.5);P.feel(21.5,'strain').pose(21.55,'push').feel(22.3,'smug').pose(22.3,'idle').look(22.4,'cam');
S.sfx(22.5,'rise',.5,0,1.8);P.feel(23.2,'neutral').look(23.3,rk).feel(23.8,'sad').pose(24.0,'think').walk(24.2,25.0,[-1.0,0,0]);
// back comes the rock
const F=S.actors.find(a=>a.name==='moonfox');F.place(24.9,[4.2,0,TZ]).show(25.0,false).run(25.1,25.9,[TX,0,TZ]).feel(25.0,'happy').look(26.0,rk).feel(26.4,'love');rock.show(25.0,false).heldBy(F,24.95,28.3,{hand:'head'});
P.pose(25.6,'idle').look(25.8,rock).feel(26.1,'shock').emote(26.1,'!',.7).look(27.0,'cam').feel(27.0,'neutral').pose(27.3,'point').look(27.4,rock);
rock.place(28.29,[TX,1.7,TZ]).hop(28.3,28.8,HAND,{h:.8,sfx:false});S.sfx(28.3,'whoosh',.5).sfx(28.8,'ding',.7);P.pose(28.3,'hold').feel(28.8,'joy').look(28.9,rock);
F.hop(28.75,29.3,[.75,2.55,.1],{h:.9,sfx:false}).feel(28.8,'joy').slide(29.35,31.0,[.75,11.0,.1],{e:'in'});S.sfx(28.75,'boing',.4).sfx(29.3,'engine',.7,0,1.7).sfx(29.35,'rise',.5,0,1.4).fx(29.4,'smoke',[.75,.3,-.4]).shake(29.4,.05,1.0);
P.look(29.5,[1,5,0]).look(31.2,rock).feel(31.2,'love').look(32.6,'cam').feel(32.6,'joy');rock.squash(32.6,.15);S.sfx(32.6,'sparkle',.5);
const m=(t,d,x,y,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.7});m(0,8.4,0,1.45);m(12.3,9.6,.1,1.95,.8);m(22.4,9.8,0,2.2,.6);m(29.3,10.2,0,2.6,.7);m(31.3,6.0,-.8,1.2,.8);
S.cap(.05,1.7,'Pip has *one rock*',{size:115}).cap(2.05,3.4,'*Trade 1:* yarn',{size:120}).cap(5.05,6.4,'*Trade 2:* a lamp',{size:118}).cap(8.05,9.4,'*Trade 3:* a helmet',{size:110}).cap(11.05,12.4,'*Trade 4:* A STAR',{size:115}).cap(13.0,14.7,'No way...',{size:135}).cap(15.3,17.6,'*A ROCKET!!*',{size:155}).cap(19.3,20.9,'Hey. *Stay.*',{size:135}).cap(23.0,25.4,'It needs something *heavy*',{size:88}).cap(26.2,28.2,'...how much for the *rock?*',{size:88}).cap(28.8,30.6,'*DEAL!*',{size:170}).cap(31.4,35,'Pip has *one rock*',{size:115});S.caps.forEach(k=>k.y=290);
S.song('playful',0,12.2).song('sneaky',12.4,14.7).song('triumph',15.3,18.4).song('sneaky',23.2,28.0).song('playful',31.2,35);
S.play();
