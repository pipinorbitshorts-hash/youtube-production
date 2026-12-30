// FORMAT: short
import {story,PROPS,THREE,mat,mesh,sph,clamp,lerp,ease,kf,W} from '../src/story.js';
import {box,cyl,label} from './_snackprops.js';
const S=story({dur:35,set:'kitchen',time:'day',look:{props:false},meta:{title:'STRONG or WEAK? Noodle Bridge Test 🍝 #Shorts',channel:'Snack Shift',handle:'@SnackShiftShorts',thumbAt:9.9,thumbText:'*STRONG?*',description:'',tags:[]}});
const Sc=S.scene,Y=2.05,X=1.4;
for(const k of[-1,1]){box(1.5,Y-.02,1.3,.06,mat(k<0?'#ff7a59':'#3f9dff',{roughness:.6}),[k*2.1,Y/2,0],Sc);label(k<0?'PASTA':'SAUCE',1.0,.4,{color:'#fff',par:Sc,pos:[k*1.95,1.1,.66]})}
const cush=sph(1,mat('#fff',{roughness:.95}),[0,.12,0],Sc);cush.scale.set(1.3,.2,.75);
// the bridge is a chain of short pieces that follows one sag curve
const SEG=26,dry=mat('#f2c14e',{roughness:.5}),wet=mat('#ffe08a',{roughness:.12});
const sagAt=(t,x)=>{const s=sag(t);return Y-s*(1-Math.pow(Math.abs(x)/X,2))};
const Fj=[];// landings on the wet noodle: [time, depth]
const sag=t=>{if(t<4.6)return kf(t,[[.3,0],[1.5,.22],[1.6,.3]]);if(t<14)return kf(t,[[5.8,0],[6.3,.05],[7.2,.05],[7.5,.11],[8.5,.11],[8.8,.18],[11.2,.18],[11.5,.36]]);
 let s=.22+(Fj.deep?Fj.deep(t):0)+(Fj.deep2?Fj.deep2(t):0);for(const[a,d]of Fj){const u=t-a;if(u<0||u>2.2)continue;s+=u<.42?d*Math.sin(u/.42*Math.PI):Math.sin((u-.42)*16)*-d*.28*Math.exp(-(u-.42)*4)}return s};
const strands=(n,m,r,a,b,brk)=>{const g=new THREE.Group();Sc.add(g);const P=[];for(let j=0;j<n;j++)for(let i=0;i<SEG;i++){const q=mesh(new THREE.CapsuleGeometry(r,X*2.12/SEG,4,10),m,null,g);P.push([q,i,n>1?((j%5)-2)*r*1.9:0,n>1?-Math.floor(j/5)*r*1.8:0])}
 S.each(t=>{g.visible=t>=a&&t<b;if(!g.visible)return;const drop=Math.max(0,1-clamp((t-a)/.35))**2*2.6*(a>0?1:0);for(const[q,i,z,dy]of P){const x=((i+.5)/SEG*2-1)*X*1.06,h=.02;let y=sagAt(t,clamp(x,-X,X))-r+dy+drop,y2=sagAt(t,clamp(x+h,-X,X))-r+dy+drop,ro=Math.PI/2+Math.atan2(y2-y,h),px=x;if(t>brk){const u=clamp((t-brk)/.5),an=ease.in(u)*1.35,k=Math.sign(x),d=X*1.06-Math.abs(x);px=k*(X*1.06-Math.cos(an)*d);y=Y-r+dy-Math.sin(an)*d;ro=Math.PI/2+k*an}q.position.set(px,y,z);q.rotation.z=ro}});return g};
strands(1,dry,.045,0,4.4,1.6);strands(15,dry,.045,4.6,13.9,11.55);strands(1,wet,.12,14.4,99,999);
const on=[];// standing on the bridge
const F=S.add('fry',{at:[-1.9,Y,.05],scale:1.05}),G=S.add('gummy',{at:[-4,Y,.05],scale:.95}),K=S.add('cookie',{at:[-4,Y,.05],scale:.95}),C=S.add('candy',{at:[4,Y,.05]}),L=S.add('lemon',{at:[0,9,.05],hidden:true,scale:1.1});
S.each(t=>{for(const[A,a,b]of on)if(t>=a&&t<b){const p=A.rig.g.position;if(Math.abs(p.x)<X)p.y+=sagAt(t,p.x)-Y}});
// 1: one dry noodle
F.feel(0,'focus').look(0,[0,2,0]).walk(.1,1.35,[-.35,Y,.05]).feel(1.3,'happy').look(1.35,'cam');on.push([F,0,1.62]);S.sfx(.9,'squeak',.4).sfx(1.3,'squeak',.4).sfx(1.6,'snap',1);F.fall(1.62,2.1,[-.2,.22,.05],{land:'puff'}).feel(1.6,'shock').pose(1.6,'panic').pose(2.3,'sit').feel(2.4,'strain').look(2.6,'cam');
// 2: fifteen of them
S.sfx(4.6,'whoosh',.4).sfx(4.95,'thud',.6);F.hop(3.7,4.4,[-1.85,Y,.05],{h:1.2}).pose(3.7,'idle').feel(4.5,'neutral');
F.walk(5.5,6.3,[.8,Y,.05]);G.walk(5.9,7.2,[0,Y,.05]).feel(5.9,'happy');K.walk(7.3,8.5,[-.85,Y,.05]).feel(7.3,'happy');on.push([F,5.4,11.56],[G,5.9,11.56],[K,7.3,11.56]);for(const t of[6.3,7.2,8.5])S.sfx(t,'squeak',.45);
F.feel(6.4,'happy').look(6.6,G);for(const A of[F,G,K])A.feel(9.1,'joy').pose(9.1,'cheer').look(9.1,'cam');S.sfx(9.1,'tada',.6);
C.walk(10.0,10.9,[1.75,Y,.05]).feel(10,'happy').hop(10.9,11.3,[1.22,Y,.05],{h:.4});on.push([C,11.25,11.56]);for(const A of[F,G,K])A.pose(10.3,'idle').look(10.3,C).feel(10.9,'scared');S.sfx(11.3,'tick',.7).sfx(11.55,'snap',1).sfx(11.58,'snap',.8).shake(11.55,.08,.35);
[[F,.55,11.6],[G,0,11.63],[K,-.6,11.66],[C,.95,11.7]].forEach(([A,x,t],i)=>{A.pose(11.55,'panic').feel(11.55,'shock').fall(t,t+.5,[x,.22,.05+i*.12],{land:i?'thud':'puff'}).pose(t+.8,'sit').feel(t+.8,'strain').look(t+1,'cam')});S.fx(12.15,'dust',[0,.4,.5]);
// 3: a cooked one
S.sfx(14.4,'whoosh',.4).sfx(14.75,'slurp',.8);[F,G,K,C].forEach(A=>A.pose(13.9,'idle'));F.hop(13.7,14.3,[-1.85,Y,.05],{h:1.2}).feel(14.6,'shock').look(14.6,[0,2,0]).feel(15.4,'neutral');
G.hop(13.8,14.4,[1.8,Y,-.25],{h:1.2}).look(14.7,[0,2,0]).feel(15.6,'joy').pose(15.7,'point');K.hop(13.9,14.5,[1.95,Y,.4],{h:1.2,sfx:false});K.look(14.7,[0,2,0]).feel(15.6,'joy');C.walk(13.9,14.9,[-.5,0,1.5]).hide(14.95);S.sfx(15.7,'raspberry',.5);
F.look(16.3,'cam').feel(16.6,'scared').walk(16.9,18.0,[-1.3,Y,.05]);
// bounce helper: down with the noodle, then up
const bounce=(A,t,x0,x1,d,h,T)=>{Fj.push([t,d]);on.push([A,t,t+.42]);A.slide(t,t+.41,[x1,Y,.05],{e:'lin'});A.hop(t+.42,t+.42+T,[x1,Y,.05],{h,sfx:false});S.sfx(t,'squeak',.35).sfx(t+.42,'boing',.7)};
Fj.push([18.0,.5]);F.walk(18.05,18.9,[0,Y,.05]).feel(18.4,'scared');on.push([F,18.0,20.4]);
const deep=t=>kf(t,[[18.1,0],[19.0,.8],[20.0,1.5],[20.25,1.45],[20.42,-.25,'in'],[20.8,0]]);S.sfx(18.9,'fall',.5).sfx(19.3,'squeak',.5).sfx(19.9,'squeak',.6).sfx(20.3,'boing',1).sfx(20.35,'whoosh',.8);
Fj.length=0;Fj.deep=deep;
F.feel(19.2,'strain').feel(20.3,'shock').pose(20.4,'panic').hop(20.42,22.3,[0,Y,.05],{h:4.6,sfx:false});G.look(18,F).feel(19,'smug').pose(18,'idle').feel(20.5,'shock').look(20.5,[0,5,0]);K.look(18,F).feel(19,'smug').feel(20.5,'shock').look(20.5,[0,5,0]);S.sfx(21.6,'fall',.4);
F.feel(21.5,'joy').pose(21.5,'cheer');bounce(F,22.3,0,0,.8,2.0,1.1);
// everybody
G.pose(23.2,'idle').hop(23.3,23.85,[.75,Y,.05],{h:.9}).feel(23.2,'joy');K.hop(23.6,24.2,[-.75,Y,.05],{h:1.3}).feel(23.4,'joy');
[[F,0,23.82,.34],[G,.75,23.86,0],[K,-.75,24.21,.18]].forEach(([A,x,t0])=>{A.pose(t0,'cheer');let t=t0,i=0;while(t<28.0){const T=.9+.16*((i+Math.round(x*2+2))%3);bounce(A,t,x,x,.5,1.1+T*.55,T);t+=.42+T+.005;i++}A.end=t});
C.place(25,[-1.85,Y,.1]).show(25.05).feel(25,'joy').pose(25,'dance');
// Lemon wants a turn
L.place(28.9,[0,8.5,.05]).show(29.0,false).feel(29,'joy').pose(29,'cheer').fall(29.2,29.85,[0,Y,.05],{sfx:false});S.sfx(29.0,'fall',.7).sfx(29.85,'thud',.7).sfx(30.3,'squeak',.7).sfx(30.75,'boing',1).sfx(30.78,'whoosh',1).shake(30.75,.1,.4);
const deep2=t=>kf(t,[[29.85,0],[30.35,1.62,'out'],[30.6,1.62],[30.76,-.35,'in'],[30.95,.3],[31.1,-.15],[31.3,.1],[31.5,0]]);Fj.deep2=deep2;on.push([L,29.85,30.76]);L.feel(30.3,'strain').feel(30.76,'joy').slide(30.77,31.4,[0,12,.05],{e:'lin'}).hide(31.4);
[F,G,K].forEach((A,i)=>{const e=A.end;if(e<30.76){on.push([A,e,30.76]);A.pose(e,'idle').feel(29.2,'shock').look(29.0,L)}A.slide(Math.max(e,30.77),31.35+i*.05,[[0,.9,-.9][i]*1.8,11,.05],{e:'lin'}).hide(31.45)});
C.pose(29,'idle').look(29,L).look(31,[0,9,0]).feel(31,'shock').look(32.4,'cam').feel(32.4,'neutral');for(let i=0;i<4;i++)S.sfx(31.3+i*.18,'ding',.3);
const m=(t,d,x,y,e=0)=>S.cam(t,'mid',[x,y,0],e,{d,h:.9});m(0,10.8,0,2.1);m(9,9.8,0,2.1,.5);m(11.4,10.6,0,1.95,.3);m(14.3,11,0,2.2);m(20.2,12,0,2.7,.35);m(28.8,12,0,2.7);m(31.8,9.4,-.5,2.1,.8);
S.cap(.05,1.55,'*1 noodle.* Strong or weak?',{size:86}).cap(1.75,3.4,'*WEAK!*',{size:170}).cap(4.7,6.4,'*15 noodles.* Strong or weak?',{size:80}).cap(9.1,10.2,'*STRONG!*',{size:160}).cap(11.6,13.4,'...*weak*',{size:150}).cap(14.6,16.3,'*COOKED* noodle??',{size:112}).cap(18.2,20.0,'Oh this is *so weak*',{size:108}).cap(20.45,22.2,'*WAIT WHAT*',{size:150}).cap(23.4,25.6,'*STRONG!!*',{size:165}).cap(26.2,28.4,'*VERY* strong!',{size:140}).cap(28.9,30.2,'*Lemon, NO*',{size:145}).cap(32.0,35,'...*too* strong',{size:140});S.caps.forEach(k=>k.y=290);
S.song('playful',0,1.5).song('playful',4.7,10.8).song('sneaky',14.6,20.0).song('triumph',22.3,28.8);
S.play();
