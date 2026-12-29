import {V,W,H,c,canvas,outc,R,scene,cam,clamp,lerp,io,out3,in2,back,kf,mix,rng,light,look,proj,spr,sprReset,puff,puffReset,puffEnd,text,pl} from './engine.js';
import {pip,put,ship,putShip,handPos,sock,lamp as hl,rope,ropeReset} from './cast.js';
import {racer,hideRacers,loose,D,X} from './racers.js';
import * as S from './places.js';
import TL from '../timeline.json';
const I={};TL.items.forEach(i=>I[i.id]=i);const at=(id,o=0)=>{if(!I[id])throw Error('no '+id);return I[id].t0+o};
const PI=Math.PI,sin=Math.sin,cos=Math.cos;let T=0,cur=0;
const talk=sp=>{for(let i=cur;i>=0&&i>cur-2;i--){const x=TL.items[i];if(x.sp===sp&&T>=x.t0&&T<x.t1)return x.env[Math.floor((T-x.t0)*TL.fps)]||0}return 0};
const capT=(id,i)=>I[id].caps[i][0]-at(id);
const shots=[];const sh=(id,fn,o=0)=>shots.push({t:at(id,o),fn,id});
const m3=(k,a,b)=>mix(a,b,io(k));let post={};
const quake=a=>{cam.position.x+=sin(T*61)*a;cam.position.y+=sin(T*53+1)*a;cam.updateMatrixWorld(true)};
// ---------- looks
const LK={start:{pos:[-5,7,8],i:2.7,c:'#ffefcf',h:.9,hs:'#cfe4ff',hg:'#a07a8a',ri:1.4,rc:'#ffc0a0',env:.36},bubble:{pos:[-5,6,8],i:2.4,c:'#fff0f4',h:1,hs:'#a8f4ff',hg:'#c07ad0',ri:2.2,rc:'#8affea',env:.38},rust:{pos:[6,6,8],i:2.7,c:'#ffd9ae',h:.8,hs:'#ffc09a',hg:'#6a3560',ri:1.8,rc:'#ff8a6a',env:.32},mirror:{pos:[-5,6,8],i:2.4,c:'#f4ecff',h:.95,hs:'#cbbcff',hg:'#6a5ab0',ri:2.2,rc:'#9fd0ff',env:.38},dark:{pos:[-4,6,8],i:1.25,c:'#d8cfe4',h:.35,hs:'#8a86b0',hg:'#2a2438',ri:1.2,rc:'#7f86b8',env:.16},night:{pos:[-6,6,9],i:2.3,c:'#eee8ff',h:.85,hs:'#9fb4ff',hg:'#4a4080',ri:2.2,rc:'#7f9cff',env:.34},garden:{pos:[-6,9,8],i:2.0,c:'#fff0cf',h:.62,hs:'#d6efff',hg:'#8fbf80',ri:.8,rc:'#fff0c0',env:.24}};
function view(n,C,{size=7,at:A,ry=.4,L={}}={}){look(C[0],C[1],C[2]||36,C[3]||0);light({...LK[n],at:A||C[1],size,...L});S.setSky(n,ry+T*.002)}
const VO={dash:'D',teapot:'G',prof:'P'};
const Q=(k,o={})=>racer(k,T,{talk:VO[k]?talk(VO[k]):0,...(k=='twins'?{talks:[talk('M'),talk('O')]}:{}),...o});
// Biscuit with Pip riding on top (or looking out of the window)
function bis(p,r=[0,0,0],o={}){const{s=1,f=[.5,.5],top=1,pp={},bob=.1,...x}=o;const q=[p[0],p[1]+sin(T*1.3)*bob,p[2]];putShip(T,{p:q,r,s,f,heads:top?[]:['pip'],talk:talk('B'),...x});if(top){const a=V(0,2.88,0).applyMatrix4(ship.matrixWorld);put(pip,T,{p:[a.x,a.y,a.z],s:.95*s,...pp,r:[r[0]+(pp.r?pp.r[0]:0),r[1]*.5+(pp.r?pp.r[1]:0),r[2]+(pp.r?pp.r[2]:0)]})}}
const streak=(n=22,v=26,col='#fff',y=7,z=-6)=>{for(let i=0;i<n;i++){const f=(T*v*(.6+(i%5)*.14)+i*7.7)%60;spr([30-f,((i*7)%15)/15*2*y-y,z-(i%4)*3],.16+.1*(i%3),col,.55)}};
const FLY=[0,.2,-.42];const fly=(n,C,o={})=>{view(n,C,o);streak(20,o.v||22,n=='dark'?'#8a8098':'#fff')};
// ---------- the start line
const LX=i=>-15+i*6,LN=['dash','twins','teapot','prof','box'];const LR=-.5;
const POSE={dash:{r:[0,LR,0],face:1.0},twins:{r:[0,-.1,0],split:.25},teapot:{r:[0,-.25,0]},prof:{r:[0,-.35,0]},box:{r:[0,-.12,0]}};
function lineup(o={},b={}){LN.forEach((k,i)=>{if(o[k]===null)return;Q(k,{p:[LX(i),-.75,(i%2)*.9],f:.12,...POSE[k],...(o[k]||{})})});if(b)bis([LX(5),-.75,.6],[0,-.15,0],{f:[.12,.12],...b})}
const ST=(C,o={})=>{view('start',C,{size:13,...o});S.putStart(T,{hour:o.hour||12.15,cheer:o.cheer??.25})};
const whistle=(o={})=>loose('whistle',T,{p:[-19.2,.2,2.0],s:.95,r:[0,.5,0],talk:talk('W'),mood:'happy',...o});
// ================= COLD OPEN
const DR=(C,o={},d={})=>{view('night',C,{size:14,at:[0,0,2],...o});S.putDoor(T,d)};
sh('c1',(s,d,k)=>DR([m3(k,[10,-3,34],[5,-2,30]),[0,0,0],40]));
sh('c2',(s,d,k)=>DR([m3(k,[4.6,-6,19],[2.4,-6.9,14]),[0,-7.2,4],38]));
sh('c3',(s,d,k)=>DR([m3(k,[-9,1,27],[-6,2,24]),[0,.6,0],40]));
sh('c4',s=>{DR([[7,-3.6,20],[.6,-5,1],38]);const x=lerp(9,1.2,out3(s/1.2));loose('dash',T,{p:[0,-7.35,3.0],r:[0,s<2.7?2.85:.5,0],s:.98,walk:0,arm:s<2.4&&s>.7?'hold':'idle',mood:s<2.7?'focus':'flat',sq:s>.7&&s<2.2?Math.abs(sin(s*11))*.05:0});if(s>.7&&s<2.2)post.knock=s-.7});
sh('c5',(s,d,k)=>{DR([m3(k,[0,-1,27],[0,0,31]),[0,-.6,0],42]);Q('dash',{p:[-7,-4.4,9],r:[0,-.5,0],s:.7,face:.7,mood:'flat',f:.2});if(s>capT('c5',1))Q('prof',{p:[7,-4.4,9],r:[0,.3,0],s:.8,mood:'worry',f:.2})});
sh('c6',(s,d,k)=>{view('night',[m3(k,[-3,1.4,11.5],[-1.6,1.6,9.6]),[.2,1,0],36],{size:5});bis([0,-.4,0],[0,.15,-.1],{pp:{mood:s>capT('c6',1)?'joy':'ok',arm:s>capT('c6',1)?'up':'idle',look:[0,.1]}});streak(12,8)});
sh('title',(s,d,k)=>{view('night',[m3(k,[2,.6,23],[0,.6,21.6]),[0,.8,0],42],{size:15,at:[0,-3,0]});streak(26,34);const O=[['dash',9.6,-3.6,2.0],['twins',3.9,-5.4,1.6],['teapot',-1.0,-4.4,1.0],['prof',-5.8,-5.4,.6],['box',-13.4,-5.2,0]];O.forEach(([n,x,y,v],i)=>Q(n,{p:[x+(s-2.5)*v*.35,y+sin(T*2+i)*.25,0],r:[0,-.2,.05],s:.85,f:1,mood:n=='dash'?'happy':'focus',face:.7}));bis([-9.9+s*.1,-4.9,0],FLY,{s:.85,f:[1,1],pp:{arm:'up',mood:'joy'}});post.title=s});
// chapter cards
const cb={k1:()=>{ST([[0,4,34],[0,2.4,0],42],{size:24,cheer:.6});lineup()},k2:()=>{view('bubble',[[0,0,24],[0,0,0],42]);S.field(T);bis([-3,-2.4,2],FLY,{f:[.9,.9]})},k3:()=>{view('rust',[[14,-2,62],[0,3,0],42],{size:32});S.place(S.mount,[0,-2,-6]);S.putBell(T,[0,15.6,-6],1.9)},k4:()=>{mirrors([[0,1,26],[0,.4,0],42]);bis([-4,-1.4,4],FLY,{f:[.8,.8]})},k5:()=>{view('dark',[[0,1,24],[0,0,0],42]);S.dust(T);bis([0,-1,0],[0,.1,-.15],{pp:{mood:'worry'}})},k6:()=>DR([[0,-2,34],[0,0,0],42]),k7:()=>YD([[0,5,17],[0,2.2,0],42])};
for(const q in cb)sh(q,(s,d)=>{cb[q](s);post.card=[+q[1],I[q].title,s,d]});
// ================= 1 START
sh('s1',(s,d,k)=>{fly('start',[m3(k,[-3.4,1.4,11],[-2.2,1.6,9.6]),[.2,1,0],36],{size:5,v:10});bis([0,-.4,0],[0,.2,-.18],{f:[.7,.7],pp:{mood:'happy',arm:'press',look:[.4,.2]}});for(let i=0;i<3;i++);});
sh('s2',s=>{ST([[lerp(8,17,clamp(s/3)),3,20],[lerp(6,14,clamp(s/3)),.4,0],40]);lineup({},null);const k=clamp(s/3);bis([lerp(30,15,out3(k)),lerp(5,-.75,out3(k)),.6],[0,-.15,.3*(1-k)],{f:[1-.8*k,1-.8*k],pp:{mood:s>3.2?'awe':'ok',look:[-.6,.1]}})});
sh('s3',(s,d,k)=>{ST([m3(k,[13,2.8,14],[11.5,2.6,15]),[12,.9,0],38]);lineup({},{pp:{mood:'worry',look:[-.7,.2],head:[0,-.2,0]}})});
sh('s4',(s,d,k)=>{ST([m3(k,[-15.5,3.2,9.5],[-16,2.8,8.2]),[-18.4,1.1,1.5],38],{at:[-18,0,2],size:7,cheer:.5});lineup();whistle({arm:s>1.4?'out':'press',mood:'joy'});});
sh('s5',s=>{ST([[14.4,1.9,9.6],[14.9,1.2,.6],36]);lineup({},{pp:{mood:s<1.3?'awe':'worry',arm:s>1.3?'press':'idle',look:[s<1.3?0:.2,.1],head:[0,0,s>1.3?.15:0]}});if(s>.5)post.badge=[LX(5),-.3,2,s-.5]});
sh('s6',(s,d,k)=>{ST([m3(k,[-6,6,36],[4,5,32]),[0,2.6,0],42],{size:24,cheer:.7});lineup();whistle({arm:'up'})});
sh('s7',(s,d,k)=>{ST([m3(k,[-14.5,2.4,8],[-15,2.4,7]),[-18.6,1.2,2],36],{at:[-18,0,2],size:7});whistle({arm:'idle',arm2:'press',ak:.5+.5*sin(T*2.4)});lineup({twins:null,teapot:null,prof:null,box:null},null);const q=s-capT('s7',1);if(q>0)post.plan=[Math.min(3,1+Math.floor(q/.55)),s>capT('s7',3)]});
sh('s8',(s,d,k)=>{ST([m3(k,[-16.2,1.9,7],[-17,1.7,5.6]),[-19,1.1,2],34],{at:[-18,0,2],size:7});whistle({arm:s>capT('s8',1)?'salute':'idle',mood:'focus'});if(s>capT('s8',1)+.3)post.big=['WON BY *SIX*',s-capT('s8',1)-.3]});
sh('s9',(s,d,k)=>{ST([m3(k,[13,3.4,12],[14.6,4.6,7]),[15.4,4.6,-3.4],36],{hour:12.12});lineup({prof:{look:[1,.9]},box:{eye:[1,.9]}},{pp:{look:[.2,1],r:[0,PI*.9,0]}})});
sh('s10',(s,d,k)=>{ST([m3(k,[-17.6,1.8,9.8],[-13.2,1.5,8.2]),[-14.8,-.1,0],38],{at:[-15,0,0],size:7});lineup({dash:{arm:s>4?'out':'hipR',mood:'happy',head:[0,0,.08*sin(T*2)],look:[0,.1]}},null);if(s>1.8)post.tag=['CAPTAIN DASH','in the Silver Needle',s-1.8]});
sh('s11',s=>{ST([[lerp(-20,-10,s/3.3),.6,7.4],[lerp(-18,-12.6,s/3.3),-.4,0],32],{at:[-15,0,0],size:7});lineup({dash:{arm:'up',mood:'joy'}},null);const f=(s*.8)%1;for(let i=0;i<4;i++)spr([-17.6+i*1.8,-.1+sin(i*5)*.3,1.5],.9*Math.max(0,sin(s*3.4-i*1.1)),'#fff',.9)});
const da=(o,C)=>{ST(C||[[-13.6,1.5,6.2],[-14.7,.5,0],34],{at:[-15,0,0],size:6});lineup({dash:o},null)};
sh('s12',(s,d,k)=>da({arm:'hipR',mood:'happy',head:[-.12,0,0]}));
sh('s13',s=>{ST([[15.8,1.8,8.6],[14.9,1.0,.6],35]);lineup({},{pp:{mood:'ok',look:[-.6,.1],head:[0,-.3,.1]}})});
sh('s14',s=>da({arm:'idle',mood:s>1.2?'flat':'worry',look:[s>1.2?.7:0,s>1.2?-.3:0]},[[-13.9,1.4,5.2],[-14.7,.6,0],33]));
const tw=(C,o={})=>{ST(C,{at:[-9,0,0],size:6});lineup({twins:o},null)};
sh('s15',(s,d,k)=>{tw([m3(k,[-9,1.8,10.4],[-9,1.3,8]),[-9,.1,.9],38],{looks:[[-.5,0],[.5,0]],mood:'happy'});if(s>2.6)post.tag=['BIM AND BOM','one ship, two wheels',s-2.6]});
const LRs=(id,m)=>sh(id,()=>{tw([[-9+(m?-.9:.9),1.4,5.6],[-9+(m?-.45:.45),.35,.9],35],{r:[0,-.1,m?.09:-.09],split:-.7,mood:'focus',looks:[[.6,0],[-.6,0]]});post.lr=m?'L':'R'});LRs('s16',1);LRs('s17',0);LRs('s18',1);LRs('s19',0);
const gr=(C,o={},b=0)=>{ST(C,{at:[-3,0,0],size:6});lineup({teapot:{mood:'happy',look:[0,-.4],...o}},null);const P=[[-2.75,.55,.9],[-2.2,-.2,1.5],[-1.4,-1.4,1.8],[-.6,-2.45,2.2]];for(let i=0;i<16;i++)P.push([lerp(-.4,3.2,(i%8<4?i%4:3-i%4)/3)-.8+(i/8|0)*.25,-2.5+Math.floor(i/4)*.13,2.0+Math.floor(i/4)*.35]);rope(P,.13,150,S.scarfM)};
sh('s20',(s,d,k)=>{gr([m3(k,[-1.6,2.4,10.5],[-1.6,1.6,8]),[-2.4,-.1,0],38]);if(s>1)post.tag=['GRANNY THIMBLE','in a teapot',s-1]});
sh('s21',()=>gr([[-2.2,1.9,5.6],[-3,.8,0],34],{look:[.1,.1]}));
const pf=(C,o={})=>{ST(C,{at:[3,0,.9],size:6});lineup({prof:{mood:'focus',arm:'idle',arm2:'press',ak:.5+.5*sin(T*2),...o}},null)};
sh('s22',(s,d,k)=>{pf([m3(k,[4.4,1.8,9.8],[4,1.4,7.8]),[3.1,-.1,.9],38]);if(s>.4)post.tag=['PROFESSOR ODDS','knows every number',s-.4]});
sh('s23',()=>pf([[4.3,1.7,6],[3.1,.4,.9],35],{look:[.6,0],ak:1}));
sh('s24',()=>{ST([[14.2,1.8,8],[14.9,1.2,.6],34]);lineup({},{pp:{mood:s2(1.2)?'happy':'ok',arm:s2(1.2)?'up':'idle',wave:0}})});const s2=q=>T-shots.find(x=>x.id=='s24').t>q;
sh('s25',()=>pf([[3.9,1.6,5.2],[3.1,.6,.9],33],{mood:'flat',ak:0}));
const bx=(C,o={})=>{ST(C,{at:[9,0,0],size:6});lineup({prof:null,box:o},null)};
sh('s26',(s,d,k)=>bx([m3(k,[9,1.8,9],[9,1,7.4]),[9,-.6,0],36],{eyes:0}));
sh('s27',s=>bx([[9,.2,5.4],[9,-.6,0],34],{eyes:clamp((s-.8)*4)*(s>3.0?clamp(1-(s-3)*8):1),eye:[s>1.8?(s>2.5?.9:-.9):0,0],r:[0,-.12,0],p:[9,-.75-(s>3&&s<3.3?.1:0),0]}));
sh('s28',(s,d,k)=>{ST([m3(k,[12,2.2,11],[12,2,10]),[12.2,.4,0],36]);lineup({box:{eyes:s>2?0:1,eye:[1,.3]}},{pp:{r:[0,-.6,0],look:[-.5,-.3],mood:'ok',wave:1,arm2:'up',ak:.9}})});
sh('s29',(s,d,k)=>{ST([m3(k,[-15.6,2,9],[-16,2.2,8]),[-18.6,1.4,2],37],{at:[-18,0,2],size:7,cheer:.8});whistle({arm:'idle',arm2:'up',ak:clamp((s-1.6)*3),mood:'focus'});const h=handPos(D.whistle,'aR',[0,-.05,0]);S.putFlag(T,h,[0,.2,.1])});
sh('s30',s=>{const n=Math.min(5,Math.floor(s/.49));const id=n<5?LN[n]:0;const x=LX(n);ST([[x+.6,1.5,6],[x,.3,0],32],{at:[x,0,0],size:5});if(id)lineup({...Object.fromEntries(LN.filter(q=>q!=id).map(q=>[q,null])),[id]:{mood:'focus',f:.5}},null);else lineup(Object.fromEntries(LN.map(q=>[q,null])),{pp:{mood:'awe'}})});
sh('s31',s=>{ST([[-16.4,2.4,8.4],[-18.4,1.6,2],37],{at:[-18,0,2],size:7,cheer:1});const a=s>.15?clamp((s-.15)*7):0;whistle({arm:'up',arm2:'out',ak:a,mood:'joy'});S.putFlag(T,handPos(D.whistle,'aR',[0,-.05,0]),[0,.2,-1.7*a])});
sh('s32',s=>{const sp={dash:3.2,twins:1.7,teapot:1.1,prof:1.35,box:0};ST([[lerp(6,12,io((s-2.5)/3)),lerp(4,2.4,io((s-2.5)/3)),lerp(34,13,io((s-2.5)/3))],[lerp(0,12.4,io((s-2.5)/3)),1,0],42],{size:24,cheer:1});const o={};LN.forEach((n,i)=>{const u=Math.max(0,s-.2-i*.12),q=u*u*sp[n]*3;const a=POSE[n].r[1]-.35;o[n]={p:[LX(i)+cos(a)*q,-.75+q*.06,(i%2)*.9-sin(a)*q],f:n=='box'?.12:1,mood:'focus',r:[0,n=='twins'?-.1+q*.12:a,sin(u*9)*.03]}});lineup(o,{f:[.15,.15],pp:{mood:s<3?'joy':'worry',arm:s<3?'up':'idle',look:[.3,.1]}});for(let i=0;i<30;i++){const q=s-i*.05;if(q>0&&q<2.6)puff([LX(i%5)-1.6+sin(i*7)*q,-2.2+q*.4,1+cos(i*3)*q],.55*clamp(1.6-q*.7),'#fff1dd')}});
sh('s33',(s,d,k)=>{ST([m3(k,[17,1.4,11],[17.6,1.4,10]),[15.6,.9,.6],37]);lineup({dash:null,twins:null,teapot:null,prof:null},{pp:{mood:'flat',look:[.2,0]}});});
const slow=(x,o={})=>{lineup({dash:null,twins:null,teapot:null,prof:null},null);bis([LX(5)+x,-.75+x*.12,.6+x*.3],[0,-.1,-.12],{f:[.35,.35],...o})};
sh('s34',(s,d,k)=>{ST([m3(k,[15.4,2.2,8],[15.6,2.2,6.8]),[15.2,1.1,.6],36]);slow(s*.12,{pp:{mood:'focus',look:[0,-.9],arm:'press',head:[.2,0,0]}})});
sh('s35',s=>{ST([[16.4,1.8,9.6],[15.8,1,.6],37],{cheer:s>.5&&s<1.6?0:1.2});const h=s>.5&&s<1.6;slow(.6+(h?0:s*.1),{f:h?[1.2,1.2]:[.35,.35],pp:{mood:h?'scared':s>2.4?'flat':'awe',arm:h?'face':'idle',tremble:h?.05:0}});if(h){quake(.07);post.honk=[LX(5)+.6,-.4,2,s-.5]}if(s>1.8)for(let i=0;i<3;i++)post.haha=s-1.8});
sh('s36',(s,d,k)=>{ST([m3(k,[17.6,1.6,8.6],[18.4,1.8,9.4]),[16.8,.9,.8],36],{cheer:.9});slow(1.4+s*.4,{f:[.6,.6],pp:{mood:'flat'}})});
// ================= 2 BUBBLES
const B=(C,o={})=>{view('bubble',C,o);S.field(T,{dx:o.dx||0,z:o.fz||0,n:o.n||70})};
sh('b1',(s,d,k)=>{B([m3(k,[-6,3,24],[-3,2,21]),[1,.2,0],42],{dx:s*2});bis([lerp(-12,-6,k),-1,3],FLY,{f:[.9,.9],pp:{mood:'focus'}});S.putBell(T,[13,2,-14],1.6,.1*sin(T*2))});
sh('b2',s=>{B([[lerp(-2,2,s/5.6),0,22],[lerp(-1,3,s/5.6),0,0],44],{dx:s*2.6});bis([lerp(-13,9,s/5.6),-1+sin(s)*1.2,4],FLY,{f:[.9,.9],pp:{mood:'awe',look:[.3,.8]}});for(let i=0;i<7;i++)S.bub([-14+i*5+sin(i*4),-6+((i*5)%7)*2+s*.5,8-(i%3)],.5+(i%3)*.5,.9)});
sh('b3',(s,d,k)=>{B([m3(k,[-1,.6,13],[0,.4,11]),[0,0,0],38],{size:5,n:50});const w=.05*sin(T*3);S.bub([.4,0,0],2.6,1);S.spoon.visible=false;S.place(S.boxMini,[.4+sin(T)*.3,sin(T*1.3)*.3,0],[T*.3,T*.5,0],.7);S.boxMini.visible=false;S.place(S.lunch,[.4+sin(T)*.35,-.2+sin(T*1.3)*.3,0],[.45,.35*sin(T*.7),.25*sin(T)],1.6)});
sh('b4',s=>{B([[-.4,1.2,10.5],[.3,.9,0],36],{size:5,n:50});bis([-.8,-.6,0],[0,.35,-.15],{pp:{mood:s>1.7?'awe':'happy',arm:'press',look:[.6,.1],r:[0,.5,0]}});const k=clamp((s-.4)/1.3);const q=[lerp(5,1.6,io(k)),1.9+sin(T*2)*.12,1.2];S.bub(q,.7,1)});
sh('b5',(s,d,k)=>{B([m3(k,[-3,1.6,14],[-1.6,1.2,11]),[1,.8,0],38],{});if(s<capT('b5',1)-.1){const q=s/2.6;Q('dash',{p:[8+q*20,4+q*4,-26-q*40],r:[0,.6,.1],f:1})}bis([0,-.8,0],[0,.2,-.2],{f:[.4,.4],pp:{mood:'awe',look:[.5,.7]}})});
sh('b6',s=>{B([[.2,2.1,7.4],[.2,1.8,0],35],{size:4,n:50});bis([0,-1.0,0],[0,.1,-.06],{pp:{arm:'hold',mood:s<3.4?'awe':'joy',look:[sin(s*1.4)*.7,.2]}});for(let i=0;i<8;i++){const a=i*.785+s*.7;S.bub([cos(a)*2.1,2.2+sin(a*2)*.35,sin(a)*1.4+.4],.28+(i%3)*.12,1)}});
sh('b7',(s,d,k)=>{B([m3(k,[2.8,1.6,9.4],[3,1.6,8.6]),[.4,1,0],36],{size:4});bis([0,-.8,0],[0,.25,-.1],{pp:{mood:s>capT('b7',1)?'worry':'awe',look:s>capT('b7',1)?[.9,.1]:[.2,.5],r:[0,s>capT('b7',1)?.7:0,0]}})});
const twB=(C,o={},R0=3.3,w=1)=>{B(C,{size:6,...(o.v||{})});const a=T*1.5*w;Q('twins',{p:[cos(a)*.5,sin(a)*.4,0],s:.86,r:[0,0,sin(a*1)*.5],split:-.5,f:[1,1],mood:'focus',looks:[[.6,0],[-.6,0]],bob:0,...o});if(R0)S.bub([0,.25,0],R0*(1+.015*sin(T*5)),1)};
const tb=(id,m)=>sh(id,()=>{twB([[m?-1.6:1.6,.8,8.6],[0,.3,0],37],{});post.lr=m?'L':'R'});tb('b8',1);tb('b9',0);tb('b10',1);tb('b11',0);
sh('b12',s=>{twB([[2,1.4,17],[1,.2,0],40]);bis([lerp(16,6.4,out3(s/2.6)),-.8,1],[0,-.4,.2*(1-clamp(s/2.6))],{pp:{r:[0,-.5,0],mood:s>2.4?'awe':'ok',look:[-.7,.1]}})});
sh('b13',(s,d,k)=>{twB([m3(k,[-4,3,20],[-1,2,17]),[1,.2,0],40]);bis([6.4,-.8,1],[0,-.4,0],{pp:{r:[0,-.5,0],mood:'worry',look:[-.7,.1]}})});
sh('b14',()=>twB([[-1.4,1.2,7.4],[0,.5,0],36],{split:.2,mood:'joy',looks:[[0,.1],[.2,0]]},3.3,.5));
sh('b15',()=>twB([[1.4,1.2,7.4],[0,.5,0],36],{split:.2,mood:'joy',looks:[[-.2,0],[0,.1]]},3.3,.5));
sh('b16',(s,d,k)=>{B([[0,.4,13],[0,.2,0],38],{size:5,n:50});const g=s-.4;Q('twins',{p:[0,0,0],r:[0,g*1.6,0],f:[1,1],mood:'focus',split:.3,bob:0});post.pull=s});
sh('b17',s=>twB([[0,1.6,10],[0,.2,0],38],{moods:s>2?['worry','worry']:['focus','focus']},3.3,1.6));
sh('b18',(s,d,k)=>{B([m3(k,[4.4,2.1,10.6],[4.6,2.1,9.6]),[6.2,1.5,1],37],{at:[6,0,1],size:4});bis([6.4,-.8,1],[0,-.25,0],{pp:{r:[0,-.2,0],mood:'ok',look:[-.6,0]}});post.place=clamp((s-capT('b18',1)-.4)*2)});
sh('b19',s=>{B([[5.4,2.2,6.6],[6.2,1.7,1],34],{at:[6,0,1],size:4});bis([6.4,-.8,1],[0,-.25,0],{pp:{r:[0,-.3,0],mood:s<2?'ok':'focus',look:s<1?[.6,-.2]:s<2?[-.8,.1]:[-.8,.1],head:[0,s<1?.25:-.3,0]}})});
sh('b20',s=>{B([[6,1.6,9],[5.4,.8,1],36],{at:[6,0,1],size:5});bis([7.2,-.8,1],[0,-.25,0],{top:0,heads:[]});put(pip,T,{p:[5.4-s*.9,1.1,1.6],r:[0,-1.1,.5],arm:'fly',mood:'focus',kick:.4})});
const near=(C,pp,o={},r=3.3)=>{twB(C,{split:.1,mood:'worry',looks:[[.8,0],[.8,0]],...o},r,o.w||.4);put(pip,T,{s:.95,mood:'focus',...pp});bis([8.6,-1.4,-1],[0,-.4,0],{top:0,heads:[]})};
sh('b21',s=>{const k=out3(s/2.4);near([[2.4,1.2,13.5],[1.2,.2,0],38],{p:[lerp(8,3.9,k),.4,1],r:[0,-1.4,s<2.4?.6:0],arm:s<2.4?'fly':'press',float:.1,kick:s<2.4?.4:0,look:[-.3,0]});if(s>2.8)post.wob=1});
sh('b22',s=>{const q=Math.abs(sin(s*4));near([[4.4,1,9],[2.6,.3,0],36],{p:[3.95-q*.25,.3,.8],r:[0,-1.45,.25],arm:'hold',mood:'focus',kick:.7})});
sh('b23',s=>{const k=clamp(s/1.6),b=clamp((s-1.6)/1.8);near([[4,1.2,14],[2.6,.3,0],39],{p:[s<1.6?lerp(9,3.7,in2(k)):lerp(3.7,14,out3(b)),.3+(s>1.6?sin(b*PI)*2.4:0),1],r:[0,s<1.6?-1.4:0,s<1.6?.7:b*-9],arm:s<1.6?'fly':'out',mood:s<1.6?'focus':'scared'},{},s>1.6&&s<2.2?3.3*(1-.12*sin((s-1.6)*20)*(2.2-s)):3.3);if(s>1.6)post.pow=['BOING',s-1.6]});
sh('b24',s=>near([[5,1.2,8.6],[2.8,.4,0],36],{p:[4.1,.3,.8],r:[0,-1.0,0],arm:'press',mood:'happy',look:[-.4,.1]}));
sh('b25',s=>{near([[4.8,1.2,8],[2.8,.4,0],36],{p:[4.1,.3,.8],r:[0,s>2?.3:-1.0,0],arm:s<2?'hold':'idle',mood:s<2?'sad':'flat',look:s<2?[-.4,.3]:[0,0]})});
sh('b26',(s,d,k)=>near([m3(k,[4.6,1.8,6],[4.4,1.9,4.6]),[4.1,1.1,.8],35],{p:[4.1,.3,.8],r:[0,-.1,0],arm:s>1.6?'press':'idle',mood:s>1.6?'awe':'ok',look:[0,s>1.2?1:0]}));
sh('b27',s=>{const pop=s>3.0,x=s<2?lerp(5.2,4.3,io(s/2)):lerp(4.3,4.05,clamp(s-2));near(pop?[[2,1,15],[.6,.2,0],40]:[[4.6,1.4,7.6],[3,.5,0],35],pop?{p:[4.3,.2,.8],r:[0,-.8,0],mood:'scared',arm:'up'}:{p:[x,-.25,.8],r:[0,-1.3,1.05],arm:'idle',mood:'focus',look:[0,.8]},pop?{moods:['awe','awe'],looks:[[0,0],[0,0]],w:.05}:{w:.4},pop?0:3.3);if(pop){const q=s-3.0;post.pow=['POP',q];for(let i=0;i<40;i++){const a=i*2.4,y=-1+(i%20)/10,r=3.2+q*4.5*(1-q*.12);const e=Math.sqrt(1-y*y*.95);puff([cos(a)*e*r,.25+y*r-q*q*.7,sin(a)*e*r],.13*clamp(1.5-q*.8),['#fff','#bff4ff','#ffd0ee'][i%3])}}});
const freeT=(C,o={},pp={})=>{B(C,{size:6});Q('twins',{p:[-1,0,0],r:[0,.1,0],f:[.3,.3],split:.1,mood:'awe',...o});if(pp)put(pip,T,{p:[2.6,.3,.8],s:.95,r:[0,-.8,0],mood:'ok',float:.1,look:[-.5,.1],...pp})};
sh('b28',()=>freeT([[-1.8,1.4,6.4],[-1.4,.6,0],35],{mood:'joy',arm:'up'}));sh('b29',()=>freeT([[0,1.4,6.4],[-.6,.6,0],35],{mood:'joy',arm:'up'}));
sh('b30',(s,d,k)=>freeT([m3(k,[-1,1.5,9.4],[-1,1.4,7.4]),[-1,.4,0],36],{split:-.8,looks:[[.6,0],[-.6,0]],moods:s>1.4?['awe','awe']:['ok','ok']},null));
sh('b31',(s,d,k)=>freeT([[-.2,1.3,8.4],[.5,.5,0],36],{split:.4,mood:'worry',looks:[[.7,0],[.7,0]]}));
sh('b32',s=>freeT([[2.6,1,5.4],[2.6,.8,.8],34],{},{r:[0,-.2,0],head:[0,0,s>1.2?.25:0],look:[0,s>1.2?.3:0]}));
sh('b33',(s,d,k)=>freeT([m3(k,[3.4,1.2,6.4],[3.2,1.1,5.6]),[2.4,.8,.6],35],{},{r:[0,-.2,0],mood:s>1.6?'happy':'ok',head:[0,0,.25],look:[0,.1]}));
sh('b34',s=>{B([[lerp(-3,0,s/4.7),1,17],[lerp(-2,.6,s/4.7),1.1,0],40],{size:9});const h=s>1.7&&s<3.4;S.putBell(T,[1,3.4,0],1.25,s>1.7?.75*Math.exp(-(s-1.7)*.7)*sin((s-1.7)*8):0);bis([kf(s,[[0,-9],[1.7,-1.6],[4.7,-.4]]),-1.9,.6],[0,.2,-.2],{pp:{arm:s>1?'up':'idle',mood:'joy',look:[.4,.7]}});if(s>1.7)post.ding=[1,2.4,0,s-1.7];Q('twins',{p:[lerp(-14,-6.4,s/4.7),-.6,-2],r:[0,.2,-.05],s:.85,f:[.7,.7],mood:'happy'})});
sh('b35',(s,d,k)=>{B([m3(k,[-3,1.2,12],[-4,1.2,13]),[0,.6,0],38],{dx:s*2});bis([1.6,-.8,1],FLY,{f:[.8,.8],pp:{mood:s>2.6?'worry':'happy',look:[s>2.6?-.8:.3,.1],head:[0,s>2.6?-.4:0,0]}});if(s>2)Q('box',{p:[-9,-2.2+.4*sin(s*2),-9],r:[0,.2,0],f:.4,eye:[.9,.2]})});
sh('b36',s=>{B([[-1.5,1,15],[-1.2,.2,0],40],{dx:s*2+8});const lk=s>1.4&&s<2.9;bis([3.6,-.8,1],[0,.2,-.3],{f:[.8,.8],pp:{r:[0,lk?-1.5:.3,0],mood:lk?'worry':'ok',look:[lk?-.5:.3,0]}});if(!lk)Q('box',{p:[-6.2,-1.2,1],r:[0,.3,0],f:.4,eye:[.9,.2]});else S.bub([-6.2,-1.2,1],1.5,1);if(lk)Q('box',{p:[-6.2,-1.2,-.6],r:[0,.3,0],s:.75,f:0,eyes:0})});
// ================= 3 MAGNET MOUNTAIN
const MT=(C,o={})=>{view('rust',C,{size:30,...o});S.place(S.mount,[0,-2,-6]);S.putBell(T,[0,15.6,-6],1.9,o.sw||0)};
sh('m1',(s,d,k)=>MT([m3(k,[16,-6,58],[10,2,50]),[0,5,-4],42]));
sh('m2',s=>{const k=s/5.6;MT([[lerp(-22,-30,k),lerp(8,6,k),46],[lerp(-8,-6,k),6,0],42]);bis([lerp(-34,-21,out3(k)),6.5,18],FLY,{s:1.5,f:[.9,.9],pp:{mood:s>3?'awe':'ok',look:[.5,.7]}})});
sh('m3',(s,d,k)=>{MT([m3(k,[-4,26,62],[4,20,62]),[0,2,0],44]);const a=2.4-s*.42;Q('prof',{p:[cos(a)*27,3,sin(a)*24-6],r:[0,-a+1.57+PI,0],s:1.7,f:1,mood:'worry'});post.orbit=s});
sh('m4',s=>{MT([[4,12,44],[2,8,0],42]);const k=s/3.4;for(let i=0;i<4;i++){const u=clamp(k*1.7-i*.2);S.old[i].visible=false}Q('dash',{p:[lerp(-30,30,k),lerp(16,24,k),14],r:[0,-.1,.2],s:1.4,f:1,mood:'happy',face:.8})});
sh('m5',(s,d,k)=>{view('rust',[m3(k,[-3,1.4,11],[-2,1.4,9]),[.2,.9,0],36],{size:5});bis([0,-.6,0],[0,.2,-.12],{pp:{mood:s>1.6?'flat':'ok',look:[0,-.7]}});streak(10,8,'#ffd9b0')});
const CL=(C,o={})=>{view('rust',C,{size:8,at:[1.5,0,0],ry:2.2,...o});S.place(S.cliff,[0,0,0])};
sh('m6',(s,d,k)=>{const n=s<capT('m6',1)-.1?0:s<capT('m6',2)-.1?1:s<capT('m6',3)-.1?2:3;CL([[m3(k,[13,2,7],[11.6,1.6,6]),[0,0,0],42],[[6.6,2.2,2.4],[0,1.5,.2],38],[[6.6,-1.2,2.2],[0,-1.9,.1],38],[[5.6,3.8,2.2],[0,3.2,-2.0],36]][n]);S.place(S.haul,[0,0,0])});
sh('m7',s=>{CL([[7,2.2,15],[1.4,1,0],40]);bis([lerp(12,5.2,out3(s/2.6)),-.6,2.5],[0,-.6,.18*(1-clamp(s/2.6))],{f:[.6,.6],pp:{r:[0,-.5,0],mood:'awe',look:[-.6,.2]}});tea({})});
const tea=(o={},x=1.65)=>Q('teapot',{p:[x,0,.4],r:[0,0,1.05-1.05],bob:0,f:0,mood:'happy',...o});
sh('m8',(s,d,k)=>{CL([m3(k,[6.4,1.2,8.6],[5.4,1,6.6]),[1.8,.5,.3],36]);tea({p:[1.65,0,.4],r:[0,0,.12]})});
sh('m9',(s,d,k)=>{CL([m3(k,[4.6,1.8,6.6],[4.2,1.7,5.8]),[1.9,.9,.3],35]);tea({r:[0,.1,.12],look:[.3,.1]})});
sh('m10',s=>{CL([[7.4,1.8,11],[3.2,.8,.4],38]);tea({r:[0,.1,.12+.02*sin(s*6)],f:s<1.6?1:0,mood:s<1.6?'focus':'happy',look:[.5,0]});bis([6.4,-1,2],[0,-.5,0],{pp:{r:[0,-.5,0],mood:'worry',look:[-.5,-.1]}});if(s<1.6)for(let i=0;i<5;i++)puff([1.4+sin(i*4+s*9)*.5,-1.8-((s*3+i*.2)%1)*1.6,.4],.2,'#fff1dd')});
sh('m11',(s,d,k)=>{CL([m3(k,[9,3,16],[8,3,15]),[4,1.6,0],40],{size:11});tea({r:[0,.1,.12],look:[.5,.4]});bis([6,-1.8,2],[0,-.2,0],{pp:{r:[0,.2,0],mood:'awe',look:[.4,.7]}});Q('prof',{p:[11-k*3.4,3.4,3],r:[0,-.5,.06],f:.8,mood:'happy',arm:'idle',arm2:'press',ak:.7,looks:[[-.6,-.2]],face:.1,look:[-.6,-.3]})});
sh('m12',s=>{CL([[7.4,2.4,15],[5,1.6,0],40],{size:11});const u=in2(s/2.4);tea({r:[0,.1,.12],look:[.5,.4]});bis([6,-1.8,2],[0,-.2,0],{pp:{r:[0,.3,0],mood:s>1.8?'flat':'worry',look:[.6,.5]}});Q('prof',{p:[7.6+u*26,3.4+u*5,3-u*4],r:[0,0,.1],f:1,mood:'happy',face:.8})});
const tug=(C,{x=1.65,pull=0,px=6.6,pp={},t={},slack=.05,rope:rp=1}={})=>{CL(C);tea({r:[0,.1,.12+pull*.03*sin(T*31)],look:[.5,0],...t},x);put(pip,T,{p:[px,-.2,.8],r:[0,-1.35,-.25*pull],s:.98,arm:'hold',mood:'focus',look:[-.2,0],...pp});if(rp){const a=handPos(pip,'aL'),b=V(x+2.7,1.05,.45);const P=[];for(let i=0;i<=6;i++){const q=b.clone().lerp(a,i/6);q.y-=sin(i/6*PI)*slack;P.push(q)}rope(P,.06,40)}};
sh('m13',()=>tug([[5.4,1.3,8.8],[4.4,.5,.4],36],{slack:.7,pp:{mood:'ok'}}));
sh('m14',s=>{tug([[5.4,1.2,9.4],[4.2,.4,.4],37],{pull:1,px:6.9+.1*sin(s*5),pp:{mood:s<2.8?'focus':'scared',tremble:.03,kick:.8,p:[6.9+.1*sin(s*5),-.2,.8]}})});
sh('m15',s=>tug([[7,1.6,12],[5,.6,.4],39],{slack:1.1,px:5.3,pp:{mood:'focus',sq:.12*clamp(s)}}));
sh('m16',s=>{const go=s<1.5,u=in2(clamp((s-.3)/1.2)),v=s-1.5;const px=go?lerp(5.0,10.2,u):lerp(10.2,2.95,in2(clamp(v/.8)));const st=!go&&v>.8;tug([[6.4,1.6,14],[5,.6,.4],40],{px,slack:go?1.1*(1-u):.1,rope:!st,pp:st?{p:[3.45,1.0-.02*sin(T*20)*clamp(1-v+.8),1.0],r:[0,-1.45,.0],arm:'out',mood:'flat',look:[.9,0]}:{r:[0,go?1.3:-1.3,go?-.4:.8*clamp(v*2)],arm:go?'hold':'out',mood:go?'focus':'scared',kick:1}});if(s>1.35&&s<1.9)quake(.05);if(st)post.pow=['CLANG',v-.8]});
sh('m17',(s,d,k)=>{CL([m3(k,[5.6,1.4,7.6],[5.2,1.3,6.6]),[2.4,.5,.6],36]);tea({r:[0,.1,.12],look:[.6,-.1]});put(pip,T,{p:[3.5,-.4,1.6],r:[0,.35,-.12],s:.95,mood:'flat',arm:'idle',look:[0,0]})});
sh('m18',(s,d,k)=>{CL([m3(k,[4.8,1.4,8.2],[4.6,1.4,7.4]),[2.5,.4,.4],35]);tea({r:[0,.1,.12],look:[.5,-.2]});put(pip,T,{p:[3.6,-.4,1.5],r:[0,-.5,0],s:.95,mood:'ok',look:[-.5,.4]})});
const mag=(C,s,g)=>{view('rust',C,{size:5,ry:2.6});S.place(S.magnet,[-2.6,0,0],[0,.25,0],1.25);const w=Math.max(0,1-g/3.2);S.place(S.spoon,[-.55+g+(w>.15?.02*sin(T*40)*w:0),0,.1],[0,0,g>2.2?.12*sin(T*2):0],1.1);post.pullM=[w,g]};
sh('m19',(s,d,k)=>mag([[0,.4,11.5],[.3,0,0],37],s,s<capT('m19',2)?.02:lerp(.02,3.4,io((s-capT('m19',2)-.4)/3.4))));
sh('m20',s=>mag([[0,.4,11.5],[.3,0,0],37],s,Math.max(.02,1.7+1.7*cos(s*1.25))));
sh('m21',s=>{const n=s<capT('m21',1)-.1?0:s<capT('m21',2)-.1?1:2;CL(n==1?[[7,3,16],[0,2,0],42]:[[4.8,1.4,8],[n==2?2.4:2.9,.3,.8],35]);tea({r:[0,.1,.12]});put(pip,T,{p:[3.7,-.4,1.5],r:[0,n==2?-.7:-.2,0],s:.95,mood:n==2&&s>capT('m21',2)+.7?'awe':'focus',look:n==0?[-.7,.1]:n==1?[-.2,.8]:[-.6,-.5],arm:n==2?'press':'idle'});if(n==2)rope([[2.2,1.2,1.5],[2.5,.6,1.9],[2.2,-.4,2.1],[2.5,-1.6,1.9],[2.9,-3,1.7]],.14,60,S.scarfM)});
sh('m22',(s,d,k)=>{CL([[4.6,1.5,7.6],[2.6,.4,.4],35]);tea({r:[0,.1,.12],mood:'joy',look:[.4,-.1]});put(pip,T,{p:[3.8,-.4,1.4],r:[0,-.7,0],s:.95,mood:'happy',look:[-.4,.2]})});
sh('m23',()=>{CL([[4.4,1.1,6],[3.4,.35,1.4],35]);tea({r:[0,.1,.12]});put(pip,T,{p:[3.7,-.2,1.5],r:[0,-.2,0],s:.95,mood:'flat',arm:'idle',look:[-.3,.2]})});
const spool=(s,n,C,o={})=>{CL(C);const u=clamp(n/4);const x=1.65+u*1.1+(o.x||0);tea({r:[0,.1,.12+(.05+.03*n)*sin(T*(16+n*4))*(o.sh??.4)],mood:o.mood||'awe',look:[.3,0]},x);for(let i=0;i<4;i++){const k=clamp(n-i);if(k>0)S.place(S.pads[i],[lerp(4,.05+i*.29+(u*.0),io(k)),lerp(3,0,io(k)),lerp(3,.4,io(k))],[0,(1-k)*2,0],.4+.6*k)}};
sh('m24',s=>{const k=s/7.7;spool(s,clamp(s-5.6)*1,[[6.6,2,13.5],[3.4,.6,.6],40]);const a=s*2.4;const P=[];const px=3.8+2.6*cos(a),pz=1.2+2.4*sin(a);for(let i=0;i<90;i++){const b=a-i*.16;const q=Math.max(0,1-i/90);P.push([3.8+2.6*cos(b)*(.75+.25*q),-.6+sin(b*.5)*1.1+i*.012,1.2+2.4*sin(b)*(.75+.25*q)])}put(pip,T,{p:[px,sin(a*.5)*1.1-.2,pz],r:[0,-a+PI,-.5],s:.95,arm:'hold',mood:'joy',kick:.5});rope(P,.13,220,S.scarfM)});
sh('m25',(s,d,k)=>{const t=[0,1,2,3].map(i=>capT('m25',i));const n=s<t[1]?.6+clamp(s/.8)*.4:s<t[2]?1+clamp((s-t[1])/.5):s<t[3]?2+clamp((s-t[2])/.5):3+clamp((s-t[3])/.45);spool(s,n,[[5.8,1.5,8.8],[2,.4,.4],37],{sh:n*.35});put(pip,T,{p:[5.2,-.4,1.6],r:[0,-1.1,0],s:.95,arm:'hold',mood:'focus',look:[-.4,0]});post.fold=Math.min(4,Math.ceil(n-.4))});
sh('m26',s=>{const go=s>1.5;const u=go?(s-1.5):0;CL(go?[[lerp(7,12,clamp(u/2)),3,17],[lerp(3,9,clamp(u/2)),1.4,0],42]:[[5,1.4,7],[2.2,.5,.4],36],{size:12});for(let i=0;i<4;i++)S.place(S.pads[i],[.05+i*.29+u*(1+i*.5),-u*u*.7,.4+u*i*.3],[u*i,u,u*.5]);const x=2.75+(go?in2(clamp(u/1.8))*18:0);tea({r:[0,.1,go?-u*5:.12+.06*sin(T*34)],mood:go?'joy':'scared',arm:go?'up':'hold',p:[x,go?u*1.8:0,.4]},x);put(pip,T,{p:[5.6,go?-1.2:-.4,2.4],r:[0,go?.8:-1.0,0],s:.95,mood:go?'joy':'awe',arm:go?'up':'press',look:[go?.7:-.4,.3]});if(go)post.pow=['BOING',u]});
sh('m27',s=>{view('rust',[[0,1.2,12],[0,.4,0],38],{size:6});Q('teapot',{p:[lerp(-3,3,s/1.4),sin(s*3)*.6,0],r:[0,.1,-s*5],mood:'joy',arm:'up',f:.4});streak(24,30,'#ffd9b0')});
sh('m28',(s,d,k)=>{view('rust',[m3(k,[2.4,1.8,9.4],[2.2,1.8,8.4]),[.6,.8,0],37],{size:6});Q('teapot',{p:[-1.6,-.6,0],r:[0,.25,0],mood:'happy',look:[.6,.1],face:.5});const px=2.6;put(pip,T,{p:[px,.3,.6],r:[0,-.4,0],s:.95,arm:'idle',arm2:'press',ak:.5,mood:'happy',look:[-.4,.1]});scarfOn(px,.3,.6,0)});
function scarfOn(x,y,z,len=0,s=.95){const P=[];for(let i=0;i<=26;i++){const a=i*.9;P.push([x+sin(a)*.5*s,y-.05*s+i*.012,z+cos(a)*.44*s])}P.unshift([x+.35,y-.9,z+.5],[x+.3,y-.35,z+.55]);for(let i=0;i<len;i++)P.unshift([x+.5+i*.5,y-1.2+sin(i*.9+T*2)*.25,z+.4+cos(i*.7+T)*.3]);rope(P,.12*s,180,S.scarfM)}
sh('m29',s=>{MT([[8,14,26],[0,14.4,-4],40],{size:14,at:[0,14,-4],sw:s>1.2?.7*Math.exp(-(s-1.2)*.7)*sin((s-1.2)*8):0});bis([lerp(-9,-3.6,out3(s/1.2)),11.6,2],[0,.3,-.1],{s:1.2,pp:{arm:'up',mood:'joy',look:[.4,.5]}});const a=V(0,2.88,0).applyMatrix4(ship.matrixWorld);scarfOn(a.x,a.y,a.z,8,1.15);if(s>1.2)post.ding=[0,14,-6,s-1.2];Q('teapot',{p:[7,11.6,0],r:[0,-.1,0],s:1.1,mood:'joy',arm:'up'})});
sh('m30',(s,d,k)=>{view('rust',[m3(k,[-3,1.4,12],[-3.4,1.4,13]),[-.4,.7,0],38],{size:6});bis([1.8,-.8,1],[0,.15,-.3],{f:[.8,.8],pp:{mood:s>capT('m30',2)?'worry':'happy',look:[s>capT('m30',2)?-.8:.3,0]}});const a=V(0,2.88,0).applyMatrix4(ship.matrixWorld);scarfOn(a.x,a.y,a.z,0);if(s>capT('m30',2)-.4)Q('box',{p:[-8,-1.6,-7],f:.4,eye:[.9,.2]});streak(14,18,'#ffd9b0')});
sh('m31',s=>{view('rust',[[-1.4,1,14],[-1.2,.2,0],40],{size:8});const lk=s>1.2&&s<2.9;bis([3.6,-.8,1],[0,.2,-.25],{f:[.7,.7],pp:{r:[0,lk?-1.4:.3,0],mood:lk?'focus':'ok',look:[lk?-.5:.3,0]}});Q('box',{p:[-5.6,-1.2,1],r:[0,.3,lk?.5:0],f:lk?0:.4,eyes:lk?0:1,eye:[.9,.2]});if(lk){const q=S.magnet;S.place(S.old[4],[-5.6,-9,0]);post.box=1}streak(14,18,'#ffd9b0')});
// ================= 4 MIRRORS
const CH=[[-13,5,-16,4.5],[9,7,-20,5.5],[16,-4,-14,4],[-8,-8,-18,5],[2,-10,-22,5],[-22,-2,-26,7],[24,8,-32,8],[0,13,-34,7],[-4,3,-40,6]];
const mirrors=(C,o={})=>{view('mirror',C,{size:8,...o});CH.forEach(([x,y,z,r],i)=>(!o.few||i==0||i==5||i==6)&&S.place(S.chromes[i],[x,y+sin(T*.4+i)*.3,z],[0,0,0],r))};
sh('r1',(s,d,k)=>{mirrors([m3(k,[-6,3,30],[0,2,27]),[0,.5,0],42]);bis([lerp(-13,-6,k),-2,5],FLY,{f:[.8,.8],pp:{mood:'awe',look:[.4,.6]}})});
sh('r2',s=>{const k=s/5.2;mirrors([[lerp(-3,3,k),0,24],[lerp(-1,3,k),0,0],42]);bis([lerp(-9,8,k),-1+sin(s)*.6,5],FLY,{f:[.8,.8],pp:{mood:'awe',look:[-.2,.6]}})});
const MR=(C,o={})=>{mirrors(C,{few:1,size:7,at:[-2,0,0],...o});S.putMir([0,0,0])};
sh('r3',(s,d,k)=>{MR([m3(k,[-8,1.6,9.4],[-7,1.5,8.4]),[-.6,.8,0],40]);const y=s>capT('r3',1)-.2;bis([-3.4,-1,.8],[0,.5,0],{pp:{r:[0,.8,0],mood:y?'happy':'awe',look:[.4,.1],arm:y?'hipR':'idle'}})});
sh('r4',s=>{MR([[-6.2,1.7,6.4],[-.8,1.2,.4],38]);bis([-3.0,-1.2,.8],[0,.5,sin(s*2)*.14],{pp:{r:[0,1.0,0],mood:'joy',arm:s%1.4<.7?'up':'out',look:[.3,0]}})});
const PM=(C,y=0,o={},v={})=>{MR(C,v);Q('prof',{p:[-3.1,-.6+y,0],r:[0,0,0],face:1.15,f:.2,bob:0,mood:'happy',look:[.2,0],...o})};
sh('r5',(s,d,k)=>{PM([m3(k,[-9,2.4,13],[-7,1.8,11]),[-.8,.2,0],40],0,{z:0});bis([-9.4,-1.4,3],[0,.6,0],{pp:{r:[0,.6,0],look:[.5,0]}})});
const dodge=()=>[0,1.4*sin(T*1.7)];
sh('r6',()=>PM([[-6.6,1.5,7.6],[-.4,.5,0],37],0,{arm:'out',head:[.15,0,0]}));
sh('r7',s=>PM([[-6.6,1.5,7.6],[-.4,.5,0],37],0,{arm:'press',head:[.15*sin(s*5),0,0]}));
sh('r8',()=>PM([[-5.6,1.3,5.8],[-1.2,.6,0],35],0,{arm:'out',mood:'focus'}));
const sway=(z,o={},C)=>{MR(C||[[-8.4,2.4,10.5],[-.6,.2,0],39]);Q('prof',{p:[-3.1,-.6,z],r:[0,0,0],face:1.15,f:.6,bob:0,mood:'worry',look:[.2,0],...o})};
sh('r9',s=>sway(2.1*sin(s*2.6)));
sh('r10',(s,d,k)=>{const a=s-capT('r10',2);sway(s<capT('r10',2)?0:1.8*sin(Math.min(a,5)*2.2),{mood:'happy',arm:'press',face:.7},[m3(k,[-6.8,1.9,8.2],[-6.6,1.8,7.6]),[-1.2,.5,0],37])});
sh('r11',()=>{mirrors([[-7,1.2,9],[-8.8,.9,2],36],{at:[-9,0,2],size:5});bis([-9,-1,2],[0,.4,0],{pp:{r:[0,.4,0],mood:'flat',look:[.5,0]}})});
sh('r12',(s,d,k)=>PM([[-6,1.4,6.2],[-1.4,.6,0],35],0,{face:s<1.2?.4:1.15,mood:s<1.2?'focus':'happy',arm:'idle',arm2:'press',ak:clamp((s-1.8)*2)}));
sh('r13',s=>{PM([[-7.6,1.6,8.6],[-1.4,.6,0],38]);put(pip,T,{p:[-5.4,-.1,2.4],r:[0,s>1.6?.1:1.1,0],s:.95,mood:s>1.6?'flat':'focus',look:[s>1.6?0:.4,0],arm:s>1.6?'press':'idle'})});
sh('r14',(s,d,k)=>{PM([[-5.6,1.2,7],[-4.2,.8,1.4],36]);put(pip,T,{p:[-5.2,-.1,2.4],r:[0,.3,0],s:.95,mood:s>2.2?'happy':'focus',look:[.3,.4],arm:'press'})});
// a mustache drawn on the glass, exactly over the reflected face
const FC=[-5.6,1.3,5.8],RF=[2.45,.55,.42];const stk=(()=>{const k=-FC[0]/(RF[0]-FC[0]);return[-.06,lerp(FC[1],RF[1],k),lerp(FC[2],RF[2],k)]})();const mus=(k=1)=>{S.place(S.stache,stk,[0,-1.5708,0],k);};
sh('r15',s=>{PM([[-6.6,1.8,8.6],[-1,.6,1],38],0,{face:s>1&&s<4.6?.3:1.15,mood:'happy',look:[s>1&&s<4.6?-.8:.2,.3]});const w=clamp((s-1.2)/1.4)*clamp((5.4-s)*2);put(pip,T,{p:[lerp(-5.4,-.95,io(clamp(s/1.4)))-(s>4.6?(s-4.6)*3:0),.0,2.7],r:[0,s<4.6?1.35:-.6,0],s:.95,arm:'hold',mood:s<4.4?'focus':'joy',look:[.1,.2]});if(s>1.6){const h=clamp((s-1.6)/2.4);mus(h);const q=handPos(pip,'aR');}});
sh('r16',(s,d,k)=>{PM([FC,[-1.1,.6,0],35],0,{mood:s>1.2?'awe':'happy',look:[.3,0]});mus()});
sh('r17',(s,d,k)=>{PM([m3(k,[-5.0,1.4,7.4],[-3.4,1.4,7.2]),[-1.0,.6,.6],35],0,{p:[-2.6,-.6,.4],mood:'worry',look:[.3,-.1]});mus()});
sh('r18',()=>{PM([[-4.4,1.1,4.6],[-2.2,.7,0],34],0,{face:.55,mood:'awe',look:[0,0]});mus()});
sh('r19',()=>{PM([[-4.4,1.1,4.6],[-2.2,.7,0],34],0,{face:.35,mood:'sad',look:[0,-.4]});mus()});
sh('r20',(s,d,k)=>{PM([m3(k,[-3.4,1.1,4.8],[-3.4,1.2,6.4]),[-3.1,.6,0],35],0,{face:.1,mood:'flat',look:[0,0],arm:'idle'});mus()});
sh('r21',s=>{PM([[-7.8,1.6,8.6],[-2.6,.6,0],38],0,{face:-.4,mood:s>1.6?'happy':'sad',look:[-.5,0]});mus();put(pip,T,{p:[-5.3,0,1.6],r:[0,.5,0],s:.95,arm:'idle',arm2:'hold',ak:.5+.4*sin(s*7),mood:'happy',look:[.5,.2]})});
sh('r22',(s,d,k)=>{mirrors([m3(k,[-6.4,1.4,10],[-6.8,1.3,9]),[-8.8,.9,2],36],{at:[-9,0,2],size:5});bis([-9,-1,2],[0,.4,0],{pp:{r:[0,.1,0],mood:'happy'}})});
sh('r23',(s,d,k)=>{PM([[-5.2,1.4,6.6],[-3.4,.6,.3],35],0,{face:-.25,mood:'focus',look:[-.5,0],arm:'idle',arm2:'press',ak:.9});mus()});
sh('r24',s=>{PM([[-5.4,.9,6],[-5.2,.6,1.6],34],0,{});put(pip,T,{p:[-5.2,0,1.6],r:[0,.2,0],s:.95,mood:s>1?'joy':'ok',look:[.3,.2],arm:s>1?'press':'idle'})});
sh('r25',()=>{PM([[-4.6,1.2,5],[-3.2,.7,0],34],0,{face:-.2,mood:'worry',look:[-.5,.1],head:[0,0,.18]});mus()});
const BM=(C,o={},b=1,bo={})=>{MR(C,{size:9,at:[-4,0,1]});bis([-3.2,-1.2,.6],[0,.6,0],{pp:{r:[0,.7,0],mood:'ok',look:[.4,0],...o}});if(b)Q('box',{p:[-9.4,-.6,-1.6],r:[0,1.2,0],s:1.1,f:.4,eye:[.3,.1],...bo})};
sh('r26',s=>{const n=[0,1,2,3].filter(i=>s>=capT('r26',i)).length;BM(n<2?[[-7.4,1.6,6.6],[-.6,.6,.4],38]:n<3?[[-7.2,2.0,5.6],[-.8,1.4,.4],33]:[[-7.4,1.8,8],[.6,.6,-.4],38],{mood:n>3?'awe':'happy'},n>3?1:0)});
sh('r27',s=>BM([[lerp(-7.4,-5.8,clamp(s/3)),1.6,lerp(8,6,clamp(s/3))],m3(clamp(s/3.6),[2.4,.3,-1],[7.4,-.1,-1.4]),lerp(36,19,io(s/4))],{mood:'awe'},1,{eye:[0,.1]}));
sh('r28',s=>{mirrors([[-6.6,.8,4.6],[-9.4,-.5,-1.2],35],{at:[-9,0,0],size:5});Q('box',{p:[-9.4,-.6,-1.2],r:[0,.5,0],s:1.1,f:.4,eyes:1.25})});
const BX=(C,o={},p={},b=1)=>{mirrors(C,{at:[-7,0,0],size:7});Q('box',{p:[-9.2,-.7,0],r:[0,.4,0],f:.3,...o});if(p)put(pip,T,{p:[-6.4,-.3,.6],r:[0,-.7,0],s:.95,mood:'ok',look:[-.5,0],...p});if(b)bis([-2.8,-1.2,-1.6],[0,-.4,0],{top:0,heads:[]})};
sh('r29',s=>BX([[-7,1,8],[-7.8,.1,0],36],{eyes:s<.9?1.2:s<2.4?0:clamp((s-2.4)*3)*.7,p:[-9.2,-.7-(s>.9&&s<2.4?.12:0),0],eye:[.7,s>2.4?-.2:0]},{mood:s>1?'worry':'awe',head:[0,0,s>1?-.18:0]}));
sh('r30',(s,d,k)=>{const n=s>capT('r30',1);BX([m3(k,[-7.8,.8,7],[-8.2,.5,5.6]),[-8.4,-.2,0],35],{eyes:.85,eye:[n?-.6:.7,n?-.7:0]},{mood:'sad'})});
sh('r31',s=>{BX([[-7.4,.9,7],[-7.8,.1,.2],36],{eyes:s>2.4?1.3:.9,eye:[.8,0],p:[-9.2,-.7+(s>3?Math.abs(sin((s-3)*7))*.16:0),0]},{arm:'hold',mood:s>2.4?'joy':'happy',p:[lerp(-6.2,-6.9,clamp(s/2)),-.3,.7]});const h=handPos(pip,'aR',[0,-.05,.1]).lerp(handPos(pip,'aL',[0,-.05,.1]),.5);S.place(S.mapM,s<2.4?h.add(V(-.1,.35,.1)):[-8.2,.15,1.15],[-.1,s<2.4?-.3:.2,s<2.4?.05:-.08],s<2.4?.9:.8)});
sh('r32',(s,d,k)=>{mirrors([m3(k,[-3,1.4,11],[-2.6,1.4,10]),[0,.9,0],37],{size:5});bis([0,-.8,0],[0,.2,-.1],{pp:{mood:s>capT('r32',1)?(s>capT('r32',1)+1.4?'worry':'flat'):'happy',look:[0,0]}})});
// ================= 5 THE LONG DARK
const DK=(C,o={})=>{view('dark',C,{size:6,...o});S.dust(T,26,o.dust??.3)};
const WL=[[-9,2.6,-9],[8.6,3.4,-10],[-6.4,-3.4,-5],[7.4,-3.6,-6],[0,4.8,-14]];
sh('l1',(s,d,k)=>{view('mirror',[m3(k,[-4,2,18],[-3,1.6,16]),[1,.6,0],40],{size:8,L:{i:lerp(2.2,1.2,k),env:.2}});const g=clamp(s/d*1.2);for(let i=0;i<34;i++)spr([8+((i*3.7)%16)-g*5,((i*5.3)%20)-10,-3-(i%5)*2],15,['#1a1622','#241d2a','#120f18'][i%3],.75,false);bis([lerp(-6,-2.6,k),-1,1],FLY,{f:[.6,.6],pp:{mood:'worry',look:[.6,.1]}})});
sh('l2',s=>{DK([[lerp(0,2,s/4.3),1,16],[0,.4,0],40],{L:{i:lerp(1.6,.55,clamp(s/3))}});bis([lerp(-6,1,out3(s/4)),-1,0],[0,.2,-.25*(1-s/5)],{f:[.4,.4],pp:{mood:s>2?'scared':'worry',look:[sin(s*2)*.8,.2]}})});
sh('l3',(s,d,k)=>{const n=s>capT('l3',3);DK(n?[[0,1.9,4.8],[0,1.7,0],34]:[m3(k,[0,2,16],[0,3,34]),[0,.4,0],40],{L:{i:n?1.2:.8}});bis([0,-1,0],[0,.1,0],{f:[.2,.2],pp:{mood:n?'focus':'worry',look:n?[0,-1]:[sin(s*1.3)*.7,.2],arm:n&&s>capT('l3',3)+1?'hold':'idle'}})});
const lamps=()=>{for(const k of[-1,1])for(let i=0;i<20;i++)spr([1.2+i*.55,-.7+k*.5-i*.02,1.4+i*.1],1.0+i*.24,'#ffe9b0',.17*(1-i/20))};
sh('l4',(s,d,k)=>{DK([m3(k,[-1,1.4,13],[1,1.2,13]),[2.4,.4,0],38]);bis([-1.6,-1,0],[0,.6,0],{f:[.2,.2],pp:{r:[0,.4,0],mood:s>1.8?'flat':'worry',look:[.6,0]}});if(s>1.0)lamps()});
sh('l5',s=>{DK([[lerp(0,-1,s/4.3),1.4,lerp(12,20,s/4.3)],[0,.6,0],38],{L:{i:.9}});bis([0,-1,0],[0,.1,0],{f:[.2,.2],pp:{mood:'worry',arm:'press',look:[sin(s*1.6)*.9,.3]}})});
sh('l6',(s,d,k)=>{DK([m3(k,[0,1,22],[0,2,52]),[0,0,0],40],{L:{i:1.1}});bis([0,-1,0],[0,.1,0],{f:[.2,.2],pp:{mood:'sad'}})});
const solo=(k,o={},C)=>(s=0,d=1,u=0)=>{DK(C||[m3(u,[1.4,1.4,9.6],[1.1,1.3,8.8]),[0,.5,0],36],{size:5,ry:k.length});Q(k,{p:[0,-.3,0],r:[0,.15,0],f:.1,mood:'worry',...(typeof o=='function'?o(s):o)});post.radio=1};
sh('l7',solo('twins',{split:.7,looks:[[-.6,.1],[.6,.1]]}));sh('l8',solo('twins',{split:-.4,moods:['flat','sad'],looks:[[.5,0],[-.5,-.4]]}));
sh('l9',solo('teapot',s=>({mood:s>2.2?'worry':'ok',look:[s>2.2?.8*sin(T*1.6):0,s>2.2?.1:-.8]})));
sh('l10',solo('prof',s=>({mood:s>capT('l10',1)-.8?'scared':'focus',look:[0,s>capT('l10',1)-.8?.2:-.6],arm:s>capT('l10',1)?'face':'hold'})));
sh('l11',(s,d,k)=>{DK([m3(k,[0,1,24],[0,1,27]),[0,0,-4],44],{size:14,L:{i:.9}});['twins','teapot','prof','dash'].forEach((n,i)=>Q(n,{p:WL[i],r:[sin(T*.5+i)*.1,[.8,-.7,2.2,-2.4][i],0],s:.8,f:.1,mood:'worry'}));bis([0,-1.4,2],[0,.1,0],{f:[.2,.2],pp:{mood:'worry',look:[sin(s)*.8,.2]}})});
sh('l12',s=>{DK([[0,2,6],[0,1.8,0],35]);bis([0,-1,0],[0,.1,0],{f:[.2,.2],pp:{mood:s>1.6?'awe':'worry',look:[s>1.6?.8:-.7,.2],head:[0,0,s>1.6?.2:0]}})});
const DS=(o={},C)=>(s=0,d=1,u=0)=>{DK(C||[m3(u,[2.6,1.4,9],[2.2,1.3,8]),[.4,.4,0],36],{size:6,ry:5});Q('dash',{p:[0,-.4,0],r:[0,-.4,-.14],f:0,face:.6,mood:'flat',...(typeof o=='function'?o(s):o)});post.radio=1};
sh('l13',DS({arm:'hipR',mood:'ok',look:[.3,.1]}));sh('l14',DS({arm:'idle',mood:'sad',look:[0,-.5]},[[1.8,1.2,6],[.3,.6,0],34]));
sh('l15',DS(s=>({arm:'idle',mood:s>3?'flat':'sad',look:[.4,-.3],head:[.1,0,0]})));
sh('l16',s=>{DK([[lerp(4,7,s/3.9),2,lerp(12,18,s/3.9)],[0,.2,0],38],{ry:5});Q('dash',{p:[0,-.4,0],r:[.1*sin(s),-.4+s*.06,-.2],f:s<1.2?.5*(sin(s*40)>0):0,face:.6,mood:'sad',look:[0,-.4]});if(s>1.2)for(let i=0;i<3;i++){const q=s-1.2-i*.3;if(q>0)puff([-3-q*.4,-.2+q*.6,1],.22*clamp(1.4-q),'#6a6478')}});
sh('l17',(s,d,k)=>{DK([[1,1.4,13],[2.4,.4,0],38]);bis([-1.6,-1,0],[0,.6,0],{f:[.2,.2],pp:{r:[0,.4,0],mood:'sad',look:[.6,0]}});const a=clamp(1.2-(s-1.6)*.6);if(a>0)for(const q of[-1,1])for(let i=0;i<20;i++)spr([1.2+i*.55,-.7+q*.5-i*.02,1.4+i*.1],1.0+i*.24,'#ffe9b0',.17*a*(1-i/20))});
sh('l18',(s,d,k)=>{DK([m3(k,[-.8,1.9,8.4],[-.3,2,5.6]),[0,1.6,0],35]);bis([0,-1,0],[0,.1,0],{f:[.2,.2],pp:{mood:s>capT('l18',2)?'awe':'focus',look:[0,s>capT('l18',2)?-.6:.1],head:[0,0,.1]}})});
sh('l19',s=>{DK([[.3,2,5.6],[0,1.4,0],35]);bis([0,-1,0],[0,.1,0],{f:[.2,.2],pp:{mood:s>2.6?'happy':'awe',look:[0,s<2.4?-1:.1],head:[s<2.4?.2:0,0,0],arm:s>.9?'press':'idle'}})});
const NO=(C,f)=>(s,d,k)=>{DK(C);bis([0,-1,0],[0,.1,0],{f:[.2,.2],...f(s,k)})};
sh('l20',NO([[1.4,.2,7],[0,-.2,0],36],s=>({pp:{mood:'happy',look:[0,-.8]}})));
sh('l21',NO([[1.4,.6,7.4],[0,.2,0],36],s=>({pp:{mood:s>2?'sad':'worry',look:[0,-.9]}})));
sh('l22',s=>{DK([[-.4,1.9,lerp(6.4,5,s/5.2)],[0,1.4,0],35]);bis([0,-1,0],[0,.1,0],{f:[.2,.2],pp:{mood:'happy',look:[0,-.9],head:[.22,0,0],arm:'idle',arm2:'press',ak:.35+.3*sin(s*5)*(s>1.4&&s<4)}});if(s>1.4&&s<4)post.pat=s-1.4});
sh('l23',NO([[1.2,.3,8],[0,.1,0],37],s=>({pp:{mood:s>1?'joy':'happy',look:[0,-.6]}})));
const honk=(s,a,b)=>s>a&&s<b;
const HK=(s,C,w,o={})=>{DK(C,{size:9,dust:.24});const h=w.find(([a,b])=>honk(s,a,b));bis([0,-1,0],[0,.1,h?sin(T*50)*.03:0],{f:h?[.8,.8]:[.2,.2],pp:{mood:h?'joy':'focus',arm:h?'up':'press',look:[0,h?.4:-.4]}});if(h){post.honk=[0,-.4,1.4,s-h[0]];quake(.05)}for(const[a]of w){const q=s-a;if(q>0&&q<3.2)post.rings=(post.rings||[]).concat([[0,-.4,1.4,q]])}};
sh('l24',s=>HK(s,[[0,1.4,lerp(12,26,out3((s-1)/3))],[0,.3,0],40],[[1.0,2.9]]));
sh('l25',s=>solo('twins',{split:.1,moods:['joy','awe'],looks:[[.7,.3],[.7,.3]],arm:'up'})(s));sh('l26',s=>solo('twins',{split:.1,moods:['joy','joy'],looks:[[.7,.3],[.7,.3]],arm:'up'})(s));
sh('l27',s=>solo('teapot',{mood:'awe',look:[.7,.2],head:[0,0,.15],knit:0})(s));
sh('l28',NO([[1.2,.6,8],[0,.6,0],37],s=>({pp:{mood:'joy',look:[0,-.4],arm:s>1?'up':'idle'}})));
sh('l29',s=>HK(s,[[lerp(-3,3,s/8.6),lerp(2,5,s/8.6),lerp(20,34,s/8.6)],[0,.4,0],42],[[.4,2.2],[3.0,4.8],[5.6,7.6]]));
const GP=[['twins',[-7,1.6,-1],.4],['teapot',[7,1.4,-1],-.4],['prof',[-6.2,-3.2,2],.4],['box',[5.6,-3.4,2.4],-.3]];
sh('l30',(s,d,k)=>{DK([m3(k,[0,1.4,19],[0,1,17]),[0,0,0],42],{size:12,L:{i:1.5}});const st=[1,2,3,4].map(i=>capT('l30',i));GP.forEach(([n,p,r],i)=>{const u=n=='box'?1:out3((s-st[i]+.5)/1.0);if(u>0)Q(n,{p:[p[0]*(1+(1-u)*2),p[1]*(1+(1-u)),p[2]-(1-u)*8],r:[0,r,0],s:.85,f:.6,mood:'joy',eye:[-.8,.4]})});bis([0,-1,0],[0,.1,0],{f:[.3,.3],pp:{mood:'joy',arm:'up',look:[s<st[1]?-.6:s<st[2]?.6:s<st[3]?-.6:.6,-.1]}})});
const crew=(o={})=>GP.forEach(([n,p,r])=>Q(n,{p,r:[0,r,0],s:.85,f:.4,mood:'happy',eye:[-.6,.3],...(o[n]||{})}));
sh('l31',s=>{DK([[lerp(-3,3,s/4.3),1.6,16],[0,0,0],42],{size:12,L:{i:1.7,h:.5}});crew({teapot:{arm:'up',mood:'joy'},twins:{arm:'up',mood:'joy'}});bis([0,-1,0],[0,.1,0],{f:[.3,.3],pp:{mood:'joy',arm:'out',look:[sin(s*2)*.7,0]}})});
sh('l32',(s,d,k)=>{DK([m3(k,[0,2.2,14],[0,2.8,10]),[0,2.6,0],40],{size:9,L:{i:1.3}});bis([0,-2.4,1],[0,.1,0],{f:[.3,.3],pp:{mood:s>2.6?'awe':'happy',look:[0,.8],arm:s>2.6?'idle':'up'}});const a=clamp((s-2.4)/1);S.putBell(T,[0,5.6,-1.6],1.3,.1*sin(T*3));spr([0,4.4,-2.6],9*a,'#ffd970',.35*a);S.bell.visible=a>.02;S.bell.scale.setScalar(1.3*Math.max(.02,a));});
sh('l33',s=>{DK([[2,3,15],[0,1.6,0],42],{size:12,L:{i:1.7,h:.5}});S.putBell(T,[0,6.4,-1.6],1.3,s>.6?.75*Math.exp(-(s-.6)*.7)*sin((s-.6)*8):0);spr([0,5,-2.8],11,'#ffd970',.35);bis([0,-1.4,.6],[0,.1,0],{f:[.3,.3],pp:{mood:'joy',arm:'up',look:[0,.7]}});crew();if(s>.6)post.ding=[0,5.4,0,s-.6]});
sh('l34',(s,d,k)=>{DK([m3(k,[-2,1.4,12],[-1,1.4,11]),[0,.6,0],38],{size:7});bis([0,-1,0],[0,.3,-.15],{f:[.5,.5],pp:{mood:s>1.6?'focus':'joy',look:[.6,.1]}})});
sh('l35',s=>{DK([[3,2,20],[2,.2,0],42],{size:13,L:{i:1.3}});Q('dash',{p:[7.4,.4,-3],r:[0,-2.6,-.2],s:.95,f:0,mood:'sad',face:2.4,look:[0,-.4]});const u=out3(s/3);bis([lerp(-12,-3,u),-1.4,2],[0,.4,-.2],{f:[.5,.5],pp:{mood:'happy',look:[.6,.1]}});[['twins',-9.5,2],['teapot',-9,-4.4],['prof',-14,-2.4]].forEach(([n,x,y],i)=>Q(n,{p:[x-(1-u)*9,y,-2],s:.7,f:.6,mood:'happy',r:[0,.3,0]}))});
const D2=(C,o={},p={},v={})=>{DK(C,{size:8,L:{i:1.5,h:.45},...v});Q('dash',{p:[2.4,-.2,0],r:[0,-.35,-.06],f:0,face:.1,mood:'sad',look:[-.5,0],...o});bis([-4,-1.2,1],[0,.4,0],{f:[.2,.2],pp:{r:[0,.4,0],mood:'ok',look:[.6,.1],...p}})};
sh('l36',(s,d,k)=>D2([m3(k,[2.8,1.6,8],[2.8,1.5,7]),[2.5,.6,0],36],{look:s>1.6?[0,-.6]:[-.6,.1]}));
sh('l37',s=>D2([[-3.6,2.2,7.6],[-3.8,1.6,1],35],{},{mood:s>1.6?'focus':'worry',head:[0,s>1.6?sin((s-1.6)*7)*.25*clamp(3-s):0,0]}));
sh('l38',(s,d,k)=>D2([m3(k,[-1.6,.6,9],[-2.4,.4,7.4]),[-3.8,.1,1],37],{},{mood:'happy',arm:'hipR'}));
sh('l39',(s,d,k)=>{D2([m3(k,[-3.6,2.4,6],[-3.4,2.6,8.6]),[-3.9,1.7,1],36],{},{mood:'joy',arm:'up'});const a=V(0,2.88,0).applyMatrix4(ship.matrixWorld);scarfOn(a.x,a.y,a.z,12)});
// everyone in one long line, tied with the scarf
const train=(x0,o={})=>{const N=['twins','teapot','prof','box','dash'],P=[];bis([x0,-.6+.3*sin(T*.9),0],[0,.2,-.3],{f:[1.2,1.2],pp:{mood:'focus',arm:'out',...(o.pp||{})}});P.push([x0-1.2,-.4+.3*sin(T*.9),0]);N.forEach((n,i)=>{const gap=[0,4.6,9.6,14.4,18.4,24][i+1],x=x0-gap,y=-.4+.35*sin(T*.9-i*.5);P.push([x+1.9,y-.35,.2]);if(n!='dash')P.push([x,y-1.45,.3],[x-1.7,y-.35,.2]);Q(n,{p:[x,y,0],r:[0,.0,.0],s:.85,f:n=='dash'?0:.7,bob:0,mood:n=='dash'?(o.dm||'awe'):'focus',face:.7,split:0,...(o[n]||{})})});rope(P,.13,240,S.scarfM)};
sh('l40',s=>{const n=s<3?0:s<6.2?1:2;if(n==0){DK([[lerp(-3,-6,s/3),1.4,13],[lerp(-2,-5,s/3),0,0],40],{size:10,L:{i:1.6,h:.45}});train(3);}else if(n==1){DK([[-20,1.4,10],[-21,.2,0],38],{size:7,at:[-21,0,0],L:{i:1.6,h:.45}});train(3+(s-3)*.1,{dash:{mood:s>4.4?'happy':'awe',arm:'press',look:[.5,.1]}})}else{const u=(s-6.2)/3.2;view('dark',[[lerp(-12,-4,u),3,34],[lerp(-11,-4,u),0,0],42],{size:20,L:{i:1.7,h:.55}});S.dust(T,26,.3*(1-u));spr([18,4,-20],50*u,'#8f9cff',.55*u);train(lerp(-1,7,u))}});
// ================= 6 WON BY SIX
const DP=[[-10.5,3.4,8],[10.5,3.4,8],[-11,-3.2,9],[11,-3.2,9],[5.6,-5.6,13]];const DN=['dash','twins','teapot','prof','box'];
const around=(o={})=>DN.forEach((n,i)=>{if(o[n]===null)return;Q(n,{p:DP[i],r:[0,i%2?.35:-.3,0],s:.85,f:.2,face:i%2?-.4:.6,mood:'ok',...(o[n]||{})})});
sh('f1',(s,d,k)=>{view('night',[m3(k,[-6,3,40],[-4,2,36]),[-5,0,0],42],{size:20,at:[-6,0,0]});S.putDoor(T,{p:[22,2,-26]});train(lerp(-8,2,k))});
sh('f2',s=>{DR([[lerp(-10,0,s/6),lerp(-7,-2,s/6),lerp(30,33,s/6)],[0,-.4,0],42],{size:18});const u=out3(s/4);DN.forEach((n,i)=>Q(n,{p:[DP[i][0]*(1+(1-u)*.8),DP[i][1],DP[i][2]+(1-u)*22],r:[0,i%2?.35:-.3,0],s:.85,f:.5,mood:'awe',look:[0,.3]}));bis([-4.4,-6,14+(1-u)*16],[0,.2,0],{s:.9,pp:{r:[0,2.6,0],mood:'awe'}})});
sh('f3',(s,d,k)=>{DR([m3(k,[-6.6,4.6,17],[-7,4.4,15.4]),[-10,3.8,8],36],{at:[-10,3,8],size:6});around({dash:{mood:'sad',look:[0,-.5],face:.8}})});
sh('f4',(s,d,k)=>{const n=s>capT('f4',3)-.1;DR(n?[[6,-4,16],[0,-3.4,0],40]:[m3(k,[-7.4,4.4,14.6],[-7.8,4.2,13.6]),[-10,3.9,8],35],{at:n?[0,0,2]:[-10,3,8],size:n?12:6});around({dash:{mood:'worry',arm:'out',look:[.3,.1],face:.8}})});
sh('f5',(s,d,k)=>{DR(s<2.8?[[0,-1,30],[0,0,0],40]:s<capT('f5',1)-.1?[[20,1,-3],[0,.4,0],40]:[m3(k,[4,3,15],[3,5,11]),[2.6,6,0],38],{});});
sh('f6',s=>{DR([[lerp(6,-6,s/4.3),lerp(7,4,s/4.3),12],[lerp(5,-6,s/4.3),lerp(6,3.6,s/4.3),0],40]);const i=Math.floor(s*1.6)%6;const q=S.slotP(i,1);spr(q,2.6,'#ffd970',.6*Math.abs(sin(s*5)))});
sh('f7',(s,d,k)=>{DR([m3(k,[7.6,-1.6,17],[8,-1.8,15.6]),[10.8,-2.4,9],36],{at:[11,-3,9],size:6});around({prof:{mood:s>4?'flat':'focus',arm:'idle',arm2:'press',ak:.5+.5*sin(T*2.4),face:-.2}})});
sh('f8',(s,d,k)=>{DR([m3(k,[-3.4,-3.6,22],[-3.8,-3.8,20.6]),[-4.4,-4.2,14],36],{at:[-4,-5,14],size:5});bis([-4.4,-6,14],[0,.2,0],{s:.9,pp:{r:[0,.1,0],mood:'focus',look:[.6*sin(T*1.6),.5],arm:'press'}})});
sh('f9',s=>{DR([[-1,-1,34],[0,-.6,0],42],{size:18});const i=Math.min(5,Math.floor(s/.95));const on=[0,0,0,0,0,0].map((_,j)=>j==i&&s<5.7?.6:0);S.putDoor(T,{on});around();bis([-4.4,-6,14],[0,.2,0],{s:.9,pp:{r:[0,2.4,0],arm:'idle',arm2:'up',ak:.5+.4*sin(s*3.3),look:[0,.4]}});post.nums=s});
sh('f10',s=>{const n=Math.min(4,[0,1,2,3,4].filter(i=>s>=capT('f10',i)).length-1);const k=DN[n],p=DP[n];DR([[p[0]*.86,p[1]+1.8,p[2]+8.4],[p[0],p[1]+.5,p[2]],35],{at:p,size:5});around({[k]:{mood:'awe',look:[0,.1],eye:[0,.2]}});post.num=n+1});
sh('f11',s=>{DR([[-3.8,-3.6,20.4],[-4.4,-4.2,14],35],{at:[-4,-5,14],size:5});bis([-4.4,-6,14],[0,.2,0],{s:.9,pp:{r:[0,.1,0],mood:s>.3?'joy':'awe',arm:s>.3?'press':'idle'}});post.num=6});
const face1=(k,o,dz=7)=>{const i=DN.indexOf(k),p=DP[i];DR([[p[0]*.86,p[1]+1.6,p[2]+dz],[p[0],p[1]+.6,p[2]],35],{at:p,size:5});around({[k]:o})};
sh('f12',()=>{face1('prof',{mood:'awe',face:-.2});post.big=['WON BY *SIX*',9]});
sh('f13',()=>face1('teapot',{mood:'happy',look:[.4,.1]}));
sh('f14',()=>face1('dash',{mood:'awe',look:[0,.1],face:.8}));
sh('f15',(s,d,k)=>{const n=s>capT('f15',1)+(-.1);DR(n?[m3(k,[8,-3,30],[12,-2,38]),[0,-1.6,0],40]:[[-14,2,30],[-4,0,8],42],{size:12});if(n){Q('dash',{p:[0,-5,8],r:[0,-.5,0],s:.8,f:0,mood:'sad',face:2.6,look:[0,-.4]})}else for(let i=0;i<3;i++)Q(['dash','prof','twins'][i],{p:[lerp(-30,2,clamp(s*.42-i*.18)),-3+i*2,10-i*2],r:[0,.2,0],s:.8,f:1,mood:'focus',face:.8});});
sh('f16',s=>{DR([[lerp(-9,9,s/4.3),0,lerp(26,28,s/4.3)],[0,-.4,6],42],{size:18});around({dash:{mood:s>2?'happy':'ok',look:[.7,0],face:.9},twins:{mood:'happy'},teapot:{mood:'happy',look:[.6,.1]},prof:{mood:'happy',look:[-.6,.1]}});bis([-4.4,-6,14],[0,.2,0],{s:.9,pp:{r:[0,.1,0],mood:'happy',look:[.4,.2]}})});
sh('f17',()=>face1('twins',{mood:'joy',looks:[[.5,0],[-.2,0]],split:-.3,arm:'up'}));sh('f18',()=>face1('twins',{mood:'joy',looks:[[.4,0],[-.5,0]],split:-.4,arm:'up'}));
const SL=['twins','prof',null,'teapot','box','dash'];// hollow index -> ship (hollow 2 is Biscuit)
SL[2]='BIS';const SO={twins:0,dash:5,prof:1,teapot:3,box:4,BIS:2};SO.box=4;
const docked=(u={},o={})=>{for(const n of['twins','prof','teapot','dash','box','BIS']){const k=u[n]??1;const i=SO[n];const b=S.slotP(i,2.0);const a=n=='BIS'?[-4.4,-6,14]:DP[DN.indexOf(n)];const e=io(k);const p=[lerp(a[0],b.x,e),lerp(a[1],b.y,e),lerp(a[2],b.z,e)];if(n=='BIS')bis([p[0],p[1],p[2]],[0,.1,0],{s:lerp(.9,.72,e),bob:.02,f:[.3,.3],pp:{mood:'happy',r:[0,.05,0],...(o.pp||{})}});else Q(n,{p,r:[0,n=='dash'?-.35:.05,0],s:lerp(.85,.7,e),bob:.02,f:.25,face:n=='dash'?.5:.1,mood:'focus',...(o[n]||{})})}};
sh('f19',s=>{const seq=['twins','teapot','prof','dash','BIS'];const u={box:0};const on=[0,0,0,0,0,0];seq.forEach((n,i)=>{u[n]=clamp((s-.5-i*1.7)/1.7);if(u[n]>=1)on[SO[n]]=1});const z=s>9.6;DR([z?[0,0,32]:[lerp(-3,3,s/9.6),1,33],[0,0,1],43],{size:18},{on});docked(u,{pp:{mood:u.BIS>=1?'joy':'focus'}});for(const n of seq){const q=s-.5-(seq.indexOf(n)+1)*1.7;if(q>0&&q<.5){const p=S.slotP(SO[n],2.4);for(let i=0;i<8;i++)puff([p.x+cos(i*.78)*q*3.4,p.y+sin(i*.78)*q*3.4,p.z],.2*(1-q*2),'#ffe39a')}}post.count=on.reduce((a,b)=>a+b,0)});
const five=[1,1,1,1,0,1];
sh('f20',(s,d,k)=>{DR([m3(k,[2,0,35],[4,-1,31]),m3(k,[0,1,1],[2.4,-.6,1]),42],{size:18},{on:five});docked({box:0},{twins:{mood:'worry'},prof:{mood:'worry',look:[0,-.6]},teapot:{mood:'worry'},dash:{mood:'worry'},pp:{mood:'worry'}});post.count=5});
sh('f21',s=>{DR([[6,-4.4,20.6],[5.6,-5.4,13],35],{at:[5.6,-5.6,13],size:5},{on:five});docked({box:0},{box:{eyes:s<1.2?1.1:.8,eye:[s<1.2?0:s<2.4?-.8:.6,s<1.2?.2:-.5]}})});
sh('f22',(s,d,k)=>{DR([[-9,-1.6,14],[-6.6,-2.4,2],36],{at:[-6,-3,2],size:6},{on:five});docked({box:0},{pp:{mood:'happy',arm:'idle',arm2:'press',ak:.9,look:[.6,-.2],r:[0,.5,0]}})});
sh('f23',s=>{const u=clamp((s-1.2)/4.4);const on=[...five];on[4]=u>=1?1:0;DR([[lerp(6,3,io(s/5)),lerp(-4,-1,io(s/5)),lerp(20,35,io(s/5))],[lerp(5.8,0,io(s/5)),lerp(-5,.8,io(s/5)),2],41],{size:18},{on});docked({box:u},{box:{eye:[-.2,.3],r:[0,.05,sin(s*6)*.05*(u<1)]},pp:{mood:u>=1?'joy':'happy',arm:u>=1?'up':'idle'},twins:{mood:'happy'},teapot:{mood:'happy'},prof:{mood:'happy'},dash:{mood:'happy'}});post.count=u>=1?6:5});
sh('f24',s=>{DR([[0,0,33],[0,.8,0],42],{size:18},{on:[1,1,1,1,1,1],open:clamp((s-.5)*.3)*.1});docked({},{twins:{mood:'awe'},prof:{mood:'awe'},teapot:{mood:'awe'},dash:{mood:'awe'},pp:{mood:'awe'}});if(s<.4)quake(.05);post.pow=['CLICK',s]});
sh('f25',s=>{const o=io((s-.3)/4);DR([[lerp(4,0,io(s/6)),lerp(-2,0,io(s/6)),s<6?34:lerp(34,7,in2((s-6)/3.4))],[0,0,0],42],{size:18},{on:[1,1,1,1,1,1],open:.1*.1+o});docked({},{twins:{mood:'joy',arm:'up'},prof:{mood:'joy',arm:'up'},teapot:{mood:'joy',arm:'up'},dash:{mood:'joy',arm:'up'},pp:{mood:'joy',arm:'up'}});for(let i=0;i<50*(s>2);i++){const q=(s-2)*.5+i*.31;const f=q%3;puff([sin(i*3.1)*9,8-f*6,3+(i%5)],.11,['#ff5d8f','#ffd23f','#5ad1ff','#7ddc8a'][i%4])}if(s>7.6)post.white=clamp((s-7.6)/1.6)});
// ================= 7 LUNCH
const YD=(C,o={})=>{view('garden',C,{size:12,at:[0,2,0],ry:.6,...o});S.putYard(T,{play:talk('F')*4>.15?1:0})};
const SN=['dash','twins','granny','prof','pip','box'];
const party=(o={})=>{[['dash',0,'D'],['bim',1,'M'],['bom',1,'O'],['granny',2,'G'],['prof',3,'P'],['pip',4,'']].forEach(([n,i,v])=>{const q=S.seat(i);const e={p:[q[0]+(n=='bim'?-.42:n=='bom'?.42:0),q[1]+.1,q[2]+.35],s:n=='bim'||n=='bom'?.74:.9,r:[0,(2.5-i)*.1,0],talk:v?talk(v):0,mood:'happy',arm:'hold',...(o.all||{}),...(o[n]||{})};if(n=='pip')put(pip,T,e);else loose(n,T,e)});const b=S.seat(5);if(o.box!==null)Q('box',{p:[b[0],b[1]+.05,b[2]+.5],s:.72,bob:0,f:0,eye:[-.4,0],...(o.box||{})});if(o.ship!==null)putShip(T,{p:[9.8,3.2+sin(T)*.1,-2.4],r:[0,-.45,0],s:1.05,f:[.12,.12],heads:[],talk:talk('B')})};
const olds=(n=1)=>{S.place(S.plate,[-1.0,1.78,.45]);S.old.forEach((q,i)=>S.place(q,[-1.0+(i-2)*.34,1.84+(i%2)*.1,.45],[0,i*.5,0],.62))};
sh('e1',(s,d,k)=>{const n=[0,1,2,3].filter(i=>s>=capT('e1',i)).length;YD(n<2?[[0,3,26],[0,2.6,0],42]:n<3?[m3(k,[4,5,15],[1,4.6,13]),[0,2,0],40]:[[-9,4,9],[0,1.6,-1],40]);olds()});
sh('e2',s=>{YD([[lerp(-7,0,s/6),4,lerp(17,14,s/6)],[0,2.2,0],42]);olds();const u=s<3.4;if(u){[['dash',-9,-3],['prof',-3.6,3],['granny',-6.2,1]].forEach(([n,x,z],i)=>loose(n,T,{p:[x+s*2.0,1.05,4.6+z*.4],r:[0,1.2,0],s:.9,walk:1,mood:'awe',look:[-.2,.2]}));loose('bim',T,{p:[-10+s*2,1.05,4.2],r:[0,1.2,0],s:.8,walk:1,mood:'joy'});loose('bom',T,{p:[-11.4+s*2,1.05,4.2],r:[0,1.2,0],s:.8,walk:1,mood:'joy'});put(pip,T,{p:[-1.6+s*2,1.1,5],r:[0,1.2,0],s:.9,walk:1,mood:'awe'});Q('box',{p:[-12.6+s*2,.75,5.2],s:.7,f:.3,eye:[.6,0]});putShip(T,{p:[9.8,3.2,-2.4],r:[0,-.45,0],s:1.05,f:[.12,.12],heads:[],talk:0})}else party({all:{mood:'awe',look:[0,.1]},bim:{look:[.5,0]},bom:{look:[-.5,0]}})});
const GMc=(k,z=1)=>[m3(k,[1.6,3.4,6.4*z],[1.2,3.2,5.2*z]),[0,2.4,-.4],36];
sh('e3',(s,d,k)=>{YD(GMc(k,1.15),{size:7});olds();party({all:{mood:'awe'},granny:{look:[.4,0]},prof:{look:[-.4,0]}});post.play=1});
sh('e4',s=>{const n=[0,1,2].filter(i=>s>=capT('e4',i)).length;YD(n<2?GMc(s/4,.9):[[-3.4,3.6,6.4],[-4.6,2.7,-1.4],36],{size:7});olds();party({all:{mood:n>2?'sad':'ok'},dash:{mood:n>2?'sad':'awe',look:[0,n>2?-.5:0],r:[0,.1,0],arm:'idle'}});post.play=1});
sh('e5',(s,d,k)=>{YD([m3(k,[4,4,12],[2,3.6,10.5]),[0,2.2,-1],40]);olds();party({all:{mood:'happy'},dash:{look:[.6,.1]},bim:{look:[.4,0]},bom:{look:[-.4,0]}});post.play=1});
sh('e6',()=>{YD([[8.6,3.8,8],[9.6,3.0,-2.4],36],{at:[9,2,-2],size:7});olds();party()});
sh('e7',s=>{YD(GMc(1,.95),{size:7});olds();party({all:{mood:'joy'}});post.play=1});
sh('e8',s=>{YD([[-.8,3.0,4.2],[-1,1.9,.4],36],{size:6});olds();party({all:{mood:s>1?'worry':'awe',look:[0,-.8]}});for(let i=0;i<4;i++){const f=(s*.5+i*.25)%1;spr([-1+sin(i*3+f*4)*.4,2.2+f*1.5,.5],.5,'#a9c48a',.5*(1-f),false)}});
sh('e9',s=>{YD([[0,3.2,7.6],[0,2.7,-1.2],40],{size:8});olds();party({all:{mood:'flat',look:[0,s>1.2?-.6:0]}})});
sh('e10',s=>{YD([[.9,3.2,5],[1,2.7,-1.4],36],{size:6});olds();party({prof:{mood:'focus',look:[-.6,-.6],arm:'press'},granny:{mood:'worry',look:[.2,-.7]}});if(s>1.5){S.old[4].position.y-=.0;post.pow=['CLONK',s-1.5]}const q=s<1.5?.7:Math.max(0,.7-(s-1.5)*9);S.place(S.old[4],[.1,2.0+q,.7],[0,.4,.1],.62)});
const mine=(o={})=>{S.place(S.plate,[3.15,1.78,.35],[0,0,0],.7)};
sh('e11',(s,d,k)=>{YD([m3(k,[3.6,3.4,5],[3.4,3.2,4.2]),[3.2,2.5,-1],35],{at:[3,2,-1],size:5});olds();party({pip:{look:[0,-.7],mood:s>capT('e11',2)?'focus':'happy',arm:'hold',r:[0,0,0]}});mine();S.place(S.lunch,[3.15,1.85,.45],[0,0,0],.85)});
sh('e12',s=>{const cut=s>1.8;YD(cut&&s>3?[[0,4.6,8.6],[0,2.2,-.6],40]:[[3.3,3.6,4],[3.2,2.1,-.2],35],{size:8});olds();party({all:{mood:s>3?'awe':'ok',look:[s>3?0:.4,-.4]},pip:{mood:s>3?'happy':'focus',arm:'hold',look:[0,-.7]}});mine();if(!cut){S.place(S.lunch,[3.15,1.85,.45],[0,0,0],.85)}else{const u=io((s-3.2)/1.6);S.bits.forEach((q,i)=>{const a=[3.15+(i%3-1)*.4,1.86,.25+(i/3|0)*.4],b=[-5.25+i*2.1,1.86,.4];S.place(q,[lerp(a[0],b[0],u),lerp(a[1],b[1],u)+sin(u*PI)*1.1,lerp(a[2],b[2],u)],[0,u*6.28,0],lerp(.55,.95,u))})}if(s>1.6&&s<2.1)post.pow=['SIX!',s-1.6]});
const eat=(o={},n=1)=>{party(o);if(n)S.bits.forEach((q,i)=>S.place(q,[-5.25+i*2.1,1.86,.4],[0,0,0],.95))};
sh('e13',(s,d,k)=>{YD([m3(k,[-6,3.6,8.4],[-2,3.4,8.4]),m3(k,[-4.6,2.5,-1],[-1,2.5,-1]),38],{size:9});eat({all:{mood:'joy',arm:'hold',sq:.05*Math.abs(sin(T*8))},dash:{look:[.7,0]},bim:{look:[.4,0]},bom:{look:[-.4,0]}})});
sh('e14',(s,d,k)=>{YD([[3.6,3.3,9],[4,2.1,-.4],37],{at:[3,2,-1],size:6});eat({granny:{p:[4.0,1.2,2.0],r:[0,1.0,0],s:.9,mood:'happy',look:[.4,0],arm:'press'},box:{eye:[-.6,0]},pip:{look:[.6,0]}})});
sh('e15',s=>{const f=s>2.0?1.9*back((s-2)/.6):.25*Math.abs(sin(s*9))*(s>.8);YD([[5.9,3.6,4.6],[5.2,2.6,-1.2],35],{at:[5,2,-1],size:5});eat({box:{flap:f,eyes:s>1.6?0:1,p:[5.25,2.21+.03*sin(s*22)*(s>.8&&s<2),-1.35]},pip:{mood:'awe',look:[.8,0],r:[0,.5,0]}})});
sh('e16',(s,d,k)=>{YD([[1,3.8,7.4],[1,2.6,-1.4],38],{size:8});eat({all:{mood:'awe',look:[.8,.1]},box:{flap:1.9,eyes:0},bom:{look:[.8,.2]}})});
sh('e17',s=>{YD([[5.6,3.5,lerp(4.6,3.6,s/3.4)],[5.25,2.7,-1.2],35],{at:[5,2,-1],size:5});const u=clamp((s-1.2)/1.6);eat({box:{flap:1.9,eyes:0,small:io(u)*1+.001,eye:[0,.2]},pip:{mood:'awe',look:[.8,0],r:[0,.5,0]}})});
sh('e18',s=>{YD([[5.6,3.5,3.6],[5.25,2.7,-1.2],34],{at:[5,2,-1],size:5});eat({box:{flap:1.9,eyes:0,small:1,eye:[s>1.2?-.8:0,.2]},pip:{mood:'happy',look:[.8,0],r:[0,.5,0]}})});
sh('e19',s=>{YD([[0,3.8,9.4],[0,2.5,-1],40],{size:10});eat({all:{mood:s>1.2?'joy':'flat',look:[s>1.2?.3:.8,0],sq:s>1.2?.06*Math.abs(sin(T*9)):0},box:{flap:1.9,eyes:0,small:1,eye:[-.6,.1]}});if(s>1.2)post.haha=s-1.2});
const bk2=(o={},b={})=>{lineup({dash:{mood:'happy'},twins:{mood:'happy',split:0},teapot:{mood:'happy',look:[0,.1]},prof:{mood:'happy'},box:{flap:1.7,eyes:0,small:1,eye:[-.4,.1]},...o},b)};
sh('e20',(s,d,k)=>{ST([m3(k,[-14,3,11],[-15,2.6,9]),[-18,1.2,1.6],38],{at:[-18,0,2],size:7,cheer:1,hour:8.2});bk2();whistle({arm:s>capT('e20',2)?'press':'up',mood:'joy'})});
sh('e21',s=>{ST([[0,2.6,26],[0,.6,0],42],{size:24,cheer:.1,hour:8.2});bk2({dash:{look:[s>1?.8:0,0],mood:'happy'},twins:{looks:[[.6,0],[-.6,0]]},teapot:{look:[-.6,.1]},prof:{look:[-.6,.1]}},{pp:{look:[-.6,0],mood:'happy'}})});
const BK=(C,pp)=>{ST(C,{hour:8.2,cheer:.6});bk2({},{pp})};
sh('e22',()=>BK([[15.4,1.4,8.6],[14.9,.9,.6],36],{mood:'joy',arm:'press'}));
sh('e23',s=>{ST([[-15.6,2.2,7.6],[-18.6,1.3,2],36],{at:[-18,0,2],size:7,cheer:.2,hour:8.2});bk2();whistle({mood:s>1.4?'worry':'focus',arm:'hold',head:[0,0,s>1.4?.2:0]})});
sh('e24',()=>BK([[14.6,1.3,7.6],[14.9,.8,.6],35],{mood:'happy',look:[0,.1]}));
sh('e25',s=>{ST([[lerp(6,0,s/4.3),4,lerp(26,31,s/4.3)],[0,2,0],42],{size:24,cheer:1.3,hour:8.2});bk2({dash:{arm:'up',mood:'joy'},twins:{arm:'up',mood:'joy',split:0},teapot:{arm:'up',mood:'joy',look:[0,.1]},prof:{arm:'up',mood:'joy'}},{pp:{arm:'up',mood:'joy'}});whistle({arm:'up',mood:'joy'});for(let i=0;i<70;i++){const f=((s*.6+i*.137)%1);puff([-22+((i*17)%44),13-f*15,2+(i%7)],.16,['#ff5d8f','#ffd23f','#5ad1ff','#7ddc8a'][i%4])}});
sh('e26',(s,d,k)=>{view('night',[m3(k,[10,1,34],[3,0,30]),[0,0,0],42],{size:14});S.putDoor(T,{on:[1,1,1,1,1,1]});for(let i=0;i<60;i++){const a=i*.1047*1,r=9.3+(i%3)*1.5;if(s>1.6+i*.035)spr([cos(a)*r,sin(a)*r,1],1.1,'#ffd970',.8)}if(s>capT('e26',2)){}post.sand=s-capT('e26',2)});
sh('e27',(s,d,k)=>{view('night',[m3(k,[-3,1.3,11],[-2,1.3,9.6]),[.2,.9,0],36],{size:5});bis([0,-.8,0],[0,.2,-.12],{pp:{mood:'happy',look:[0,.1],arm:s>1.6?'press':'idle'}});streak(12,8)});
sh('e28',s=>{view('night',[[0,1,lerp(12,24,out3((s-1)/2.6))],[0,.4,0],40],{size:9});const h=s>1&&s<3;bis([0,-1,0],[0,.1,h?sin(T*50)*.03:0],{f:h?[.9,.9]:[.4,.4],pp:{mood:'joy',arm:h?'up':'idle',look:[0,.2]}});if(h){post.honk=[0,-.4,1.4,s-1];quake(.05)}if(s>1)post.rings=[[0,-.4,1.4,s-1]];if(s>3){[['twins',-7,2.4],['teapot',7,2.2],['prof',-6.4,-2.8],['box',6,-3.2]].forEach(([n,x,y],i)=>{const u=out3((s-3-i*.2)/1);if(u>0)Q(n,{p:[x*(1+(1-u)*2),y,-1],s:.85,f:.6,mood:'joy',r:[0,x<0?.4:-.4,0],...(n=='box'?{flap:1.7,eyes:0,small:1,eye:[-.6,0]}:{})})})}});
sh('end',(s,d,k)=>{view('night',[m3(k,[-6,2,36],[-2,2,38]),[-4,.6,0],42],{size:20,at:[-6,0,0]});streak(24,14);train(lerp(2,11,k),{dm:'joy',dash:{f:.9,mood:'joy'},pp:{mood:'joy',arm:'up'},box:{flap:1.7,eyes:0,small:1}});post.end=s});
shots.sort((a,b)=>a.t-b.t);window.SHOTS=shots.map(s=>[s.id,s.t]);{const h=new Set(shots.map(s=>s.id));const m=TL.items.filter(i=>!h.has(i.id)).map(i=>i.id);if(m.length)console.error('MISSING '+m)}
// ================= 2D OVERLAYS
const SPC={B:'#ffffff',W:'#d8ffb8',D:'#ffb3b3',M:'#ffc4a8',O:'#b5d6ff',G:'#e6c8ff',P:'#b8f5d8',F:'#ffe39a'},NAME={W:'MR. WHISTLE',D:'CAPTAIN DASH',M:'BIM',O:'BOM',G:'GRANNY THIMBLE',P:'PROFESSOR ODDS',F:'THE RECORD'};
const wrap=(str,n)=>{const w=str.split(' ');if(str.length<=n)return[str];let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' ');const sc=Math.max(a.length,b.length)+(/[,.]$/.test(a)?-6:0);if(!best||sc<best[0])best=[sc,a,b]}return[best[1],best[2]]};
const CAPS=[];TL.items.forEach(i=>i.caps&&i.caps.forEach(([a,b,s])=>{let P=[s];if(s.length>84){let j=-1,bs=1e9;for(let q=0;q<s.length;q++)if(s[q]==' '){const sc=Math.abs(q-s.length/2)-(s[q-1]==','?16:0);if(sc<bs){bs=sc;j=q}}P=[s.slice(0,j),s.slice(j+1)]}let t=a;P.forEach(p=>{const e=t+(b-a)*p.length/s.length;CAPS.push([t,e,p,i.sp]);t=e})}));for(let i=0;i<CAPS.length;i++)CAPS[i][1]=Math.min(CAPS[i][1]+.25,CAPS[i+1]?CAPS[i+1][0]:1e9);window.CAPS=CAPS;
const pill=(x,y,w,h,col,r=h/2)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const bellI=(x,y,on)=>{c.save();c.translate(x,y);c.globalAlpha=on?1:.3;c.fillStyle=on?'#ffd23f':'#8f8ab0';c.strokeStyle='#14121f';c.lineWidth=7;c.beginPath();c.moveTo(-26,16);c.quadraticCurveTo(-16,8,-15,-8);c.quadraticCurveTo(-13,-28,0,-28);c.quadraticCurveTo(13,-28,15,-8);c.quadraticCurveTo(16,8,26,16);c.closePath();c.stroke();c.fill();c.beginPath();c.arc(0,23,7,0,7);c.stroke();c.fill();c.restore()};
const HT=[['b1','12:30'],['b13','1:40'],['b35','2:10'],['m1','2:40'],['m11','2:50'],['m21','3:30'],['m30','4:00'],['r1','4:30'],['r20','4:40'],['l1','5:00'],['l18','5:20'],['l34','5:40'],['l36','5:50'],['f1','6:20']].map(([i,x])=>[at(i),x]),HB=[at('b34',1.7),at('m29',1.2),at('l33',.6)];
const line2=(a,b,lw,col)=>{c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()};
const arrow=(a,b,col,w=16)=>{const an=Math.atan2(b[1]-a[1],b[0]-a[0]),h=w*2.4;c.save();c.lineCap='round';c.lineJoin='round';for(const[lw,cl]of[[w+12,'#14121f'],[w,col]]){c.lineWidth=lw;c.strokeStyle=cl;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.moveTo(b[0]-cos(an-.65)*h,b[1]-sin(an-.65)*h);c.lineTo(...b);c.lineTo(b[0]-cos(an+.65)*h,b[1]-sin(an+.65)*h);c.stroke()}c.restore()};
function overlays(t){const p=post;const pr=(x,y,z)=>proj(V(x,y,z));
 if(t>=at('b1')&&t<at('f5')&&!p.card){const n=HB.filter(b=>t>=b).length;let tm='';HT.forEach(([a,x])=>{if(t>=a)tm=x});pill(44,40,410,92,'rgba(13,14,40,.72)',30);for(let i=0;i<3;i++){const j=t-HB[i];c.save();c.translate(98+i*66,86);const z=j>0&&j<.6?1+.6*sin(j/.6*PI):1;c.scale(z,z);bellI(0,0,t>=HB[i]);c.restore()}text(tm,352,90,58,{sw:.16,color:'#aef6ff'})}
 if(p.title!=null){const s=p.title;text('THE RACE',W/2,190,190,{a:clamp((s-.4)*3),scale:lerp(.6,1,back((s-.4)/.4))});text('*NOBODY* EVER WON',W/2,385,170,{a:clamp((s-1.0)*3),scale:lerp(.6,1,back((s-1.0)/.4))})}
 if(p.card){const[n,ti,s,d]=p.card;const a=clamp(s*3)*clamp((d-s)*4);const u=out3(s/.5);c.save();c.globalAlpha=a*.86;c.fillStyle='#10122f';c.beginPath();c.moveTo(-40,400);c.lineTo(lerp(-40,W+60,u),370);c.lineTo(lerp(-40,W+60,u),700);c.lineTo(-40,680);c.closePath();c.fill();c.fillStyle='#ffd23f';c.fillRect(-10,392,(W+20)*u,9);c.restore();text('PART '+n,W/2,462,62,{a,color:'#aef6ff'});text(ti,W/2,585,ti.length>24?104:128,{a,scale:lerp(.85,1,back((s-.15)/.4))})}
 if(p.tag){const[x,y,s]=p.tag;const a=clamp(s*4)*clamp((3.6-s)*3);text('*'+x+'*',W/2,118,96,{a,scale:lerp(.7,1,back(s/.3))});text(y,W/2,206,54,{a})}
 if(p.big&&p.big[1]>0)text(p.big[0],W/2,160,140,{scale:lerp(.5,1,back(p.big[1]/.3)),a:clamp(p.big[1]*5)});
 if(p.pow&&p.pow[1]>=0){const[w,s]=p.pow;text(w,W/2+220,240,180,{color:'#ffd23f',scale:lerp(.4,1,back(s/.16)),rot:-.08+sin(T*30)*.012,a:clamp((1.4-s)*4)})}
 if(p.knock!=null)[.0,.5,1.0].forEach((a,i)=>{const g=p.knock-a;if(g>0&&g<.8)text('KNOCK',560+i*190,250-(i%2)*90-g*40,90,{color:'#ffd23f',a:1-g/.8,rot:-.15+i*.14})});
 if(p.lr)text(p.lr=='L'?'*LEFT!*':'*RIGHT!*',p.lr=='L'?520:1400,230,170,{rot:p.lr=='L'?-.1:.1,hi:p.lr=='L'?'#ff8a78':'#7fb4ff'});
 if(p.badge){const q=pr(...p.badge.slice(0,3));const s=p.badge[3];c.save();c.translate(q[0],q[1]);const z=back(s/.35)*1.0;c.scale(z,z);c.fillStyle='#fff';c.strokeStyle='#14121f';c.lineWidth=8;c.beginPath();c.arc(0,0,62,0,7);c.fill();c.stroke();c.restore();text('6',q[0],q[1]+5,84*Math.max(.01,z),{color:'#e23b4e',sw:.001})}
 if(p.plan){const[n,dr]=p.plan;pill(560,60,1180,190,'rgba(13,14,40,.78)',44);for(let i=0;i<3;i++){c.save();c.translate(690+i*230,152);c.scale(2,2);bellI(0,0,i<n);c.restore();if(i<n)text(String(i+1),690+i*230+62,205,46,{})}for(let i=0;i<3;i++)text('>',805+i*230,155,60,{color:'#aef6ff',a:.8});c.save();c.globalAlpha=dr?1:.25;c.fillStyle='#4f8fd0';c.strokeStyle='#ffd23f';c.lineWidth=10;c.beginPath();c.arc(1430,152,62,0,7);c.fill();c.stroke();line2([1430,92],[1430,212],6,'#ffd23f');c.restore();text('DOOR',1610,155,68,{a:dr?1:.25})}
 if(p.honk){const s=p.honk[3];text('HONK',W/2+sin(T*61)*9,250+sin(T*53)*8,270,{color:'#ffd23f',scale:lerp(.5,1.05,back(s/.14)),rot:-.05})}
 if(p.rings)for(const[x,y,z,s]of p.rings){const q=pr(x,y,z);c.save();c.strokeStyle='#ffe39a';for(let i=0;i<4;i++){const u=s-i*.22;if(u>0&&u<2.6){c.globalAlpha=(1-u/2.6)*.8;c.lineWidth=16*(1-u/3)+3;c.beginPath();c.arc(q[0],q[1],80+u*640,0,7);c.stroke()}}c.restore()}
 if(p.haha!=null)for(let i=0;i<6;i++){const g=p.haha-i*.16;if(g>0&&g<1.5)text(i%2?'HA':'HA HA',230+((i*617)%1460),470-g*80-((i*97)%180),74,{a:1-g/1.5,rot:-.15+(i%4)*.1,color:['#ffd23f','#8fe4ff','#ff9fc0'][i%3]})}
 if(p.ding){const[x,y,z,s]=p.ding;const q=pr(x,y,z);c.save();c.strokeStyle='#ffe39a';for(let i=0;i<3;i++){const u=s-i*.25;if(u>0&&u<1.5){c.globalAlpha=(1-u/1.5)*.8;c.lineWidth=12;c.beginPath();c.arc(q[0],q[1],90+u*330,0,7);c.stroke()}}c.restore();if(s<1.8)text('DING!',q[0]+330,q[1]-30,150,{color:'#ffd23f',scale:lerp(.4,1,back(s/.2)),a:clamp((1.8-s)*3),rot:.08})}
 if(p.pull!=null){const s=p.pull,a=clamp((s-.4)*2);c.globalAlpha=1;if(s>.5)arrow([700,300],[330,300],'#ff7a6a',22);if(s>capT('b16',0)+1.8)arrow([1220,300],[1590,300],'#6fa6ff',22);text(s>.5?'LEFT':'',515,215,80,{});text(s>capT('b16',0)+1.8?'RIGHT':'',1405,215,80,{});if(s>capT('b16',1)-.1)text('*ROUND AND ROUND*',W/2,120,96,{scale:lerp(.6,1,back((s-capT('b16',1))/.3))})}
 if(p.place)text('6TH OUT OF *6*',W/2,170,130,{a:p.place});
 if(p.orbit!=null){c.save();c.strokeStyle='#ffe39a';c.setLineDash([26,22]);c.lineDashOffset=-T*60;c.lineWidth=9;c.globalAlpha=.85;c.beginPath();for(let i=0;i<=60;i++){const a=i/60*2*PI,q=pr(cos(a)*27,3,sin(a)*24-6);if(sin(a)<-.15){c.moveTo(q[0],q[1]);continue}i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();c.restore()}
 if(p.pullM){const[w,g]=p.pullM;const A=pr(-1.15,1.9,0),B2=pr(-1.15+g+1,1.9,0);text('PULL',470,205,74,{});pill(600,165,860,80,'rgba(13,14,40,.75)',40);if(w>.02)pill(612,177,Math.max(56,836*w*w),56,w>.6?'#ff5d6c':w>.25?'#ffb347':'#7ddc8a',28)}
 if(p.fold){text(['','ONE FOLD','TWO FOLDS','THREE FOLDS','*FOUR*'][p.fold],W/2+120,170,130,{})}
 if(p.radio){const q=.5+.5*sin(T*6);for(let i=0;i<3;i++){c.save();c.globalAlpha=.25+.6*(q>i*.3);c.strokeStyle='#ffd23f';c.lineWidth=11;c.lineCap='round';c.beginPath();c.arc(1700,170,28+i*32,-.8-PI/2+.2,.8-PI/2-.2);c.stroke();c.restore()}c.fillStyle='#ffd23f';c.beginPath();c.arc(1700,166,11,0,7);c.fill()}
 if(p.pat!=null)for(let i=0;i<3;i++){const g=p.pat-i*.7;if(g>0&&g<1)text('pat',1120+i*90,520-g*70,64,{a:1-g,color:'#ffd9e8',rot:-.1+i*.1})}
 if(p.nums!=null){const s=p.nums;S.door.hol.forEach((h,i)=>{if(s>i*.95){const q=proj(S.slotP(i,1));text(String(i+1),q[0],q[1],lerp(60,120,back((s-i*.95)/.3)),{color:'#ffd23f'})}})}
 if(p.num)text(String(p.num),W/2+480,300,300,{color:'#ffd23f'});
 if(p.count!=null){pill(80,60,360,124,'rgba(13,14,40,.74)',56);text(`*${p.count}* / 6`,260,126,100,{sw:.14})}
 if(p.play){for(let i=0;i<4;i++){const g=(T*.6+i*.25)%1;const q=pr(.4,3.2,.2);text('♪',q[0]+60+sin(g*6+i)*60+i*40,q[1]-40-g*230,86,{a:1-g,sw:.07,color:['#ffd23f','#8fe4ff','#ff9fc0'][i%3]})}}
 if(p.sand>0){const s=p.sand;for(let i=0;i<14;i++){const g=s*1.2-i*.12;if(g>0){const x=170+((i*389)%1580),y=lerp(-80,200+((i*137)%480),out3(g));c.save();c.translate(x,y);c.rotate(sin(i*3)*.4);c.lineJoin='round';for(const[y0,col,h]of[[26,'#f0cd94',20],[12,'#7ddc5a',14],[2,'#ff6a5a',12],[-14,'#f0cd94',20]]){c.fillStyle=col;c.strokeStyle='#14121f';c.lineWidth=5;c.beginPath();c.roundRect(-52,y0-h/2,104,h,8);c.stroke();c.fill()}c.restore()}}}
 if(p.white){c.save();c.globalAlpha=p.white;c.fillStyle='#fffbe8';c.fillRect(0,0,W,H);c.restore()}
 if(p.end!=null){const s=p.end;text('*PIP* IN ORBIT',W/2,190,160,{a:clamp((s-1)*2),scale:lerp(.8,1,back((s-1)/.5))});text('Save us a seat.',W/2,325,66,{a:clamp((s-3)*2),color:'#ffe39a'})}
}
function captions(t){for(const[a,b,s,sp]of CAPS)if(t>=a&&t<b){const L=wrap(s,46);const y=L.length>1?955:985;text(L.join('\n'),W/2,y,58,{color:SPC[sp],sw:.24});if(NAME[sp])text(NAME[sp],W/2,y-(L.length>1?96:62),32,{color:SPC[sp],sw:.28});return}}
const reset=()=>{pip.g.visible=false;for(const o of[ship,sock,hl])o.visible=false;ship.bit.visible=false;hideRacers();S.hideAll();sprReset();puffReset();ropeReset();post={};pl.intensity=0};
window.DUR=TL.dur;
const paint=()=>{S.follow(cam.position);puffEnd();R.render(scene,cam);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(canvas,0,0)};
window.frame=(t,q=.92,clean=false)=>{T=t;cur=0;while(cur<TL.items.length-1&&TL.items[cur+1].t0<=t)cur++;reset();let i=0;while(i<shots.length-1&&shots[i+1].t<=t+1e-6)i++;const a=shots[i],b=shots[i+1]?shots[i+1].t:TL.dur;const d=Math.max(.01,b-a.t),s=Math.max(0,t-a.t);
 a.fn(s,d,clamp(s/d));paint();if(!clean){overlays(t);captions(t)}
 const f=clamp((t-(TL.dur-1.3))/1.1);if(f>0){c.fillStyle=`rgba(5,4,20,${f})`;c.fillRect(0,0,W,H)}
 return outc.toDataURL('image/jpeg',q)};
window.thumb=(v=0)=>{T=700;cur=0;reset();
 DR([[1.5,-1.5,27],[-1.5,.9,0],42],{size:16,L:{i:2.6}});Q('dash',{p:[-7.4,-6.4,11],r:[0,-.35,.12],s:1.35,f:1,mood:'scared',face:.5});put(pip,T,{p:[5.2,-3.0,14.5],r:[0,-.35,0],s:2.6,mood:'awe',arm:'face',look:[-.4,.3]});pip.mouth.position.y=-.15;pip.mouth.scale.set(.75,.75,.3);
 paint();text(v?'40 YEARS.\n*0 WINNERS.*':'NOBODY\n*EVER WON*',v?545:560,v?330:250,v?152:205,{sw:.2,rot:-.03});return outc.toDataURL('image/jpeg',.95)};
