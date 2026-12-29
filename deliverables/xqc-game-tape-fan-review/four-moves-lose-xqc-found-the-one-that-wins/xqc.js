import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,arrow,txt,bg,vig,flash,stamp,captions,tag,expose,PI} from './lib.js';
const S=120,X0=60,Y0=290,sq=s=>[X0+(s.charCodeAt(0)-97+.5)*S,Y0+(8-+s[1]+.5)*S];
const Y={x4:at('x4','run',1)+.45,x7:L.x7.t0,x8:L.x8.t0};
// each segment: start position, plies [time,from,to,promotes]
const start={wK:'e1',wP:'a4',bK:'g3',bP:'h4'};
const alt=[['wP','a5'],['bP','h3'],['wP','a6'],['bP','h2'],['wP','a7'],['bP','h1','Q']].map((m,i)=>[Y.x4+i*.5,...m]);
const tK=at('x6','stepped');
const real=[[tK,'wK','f1'],...[['bK','h2'],['wP','a5'],['bP','h3'],['wP','a6'],['bK','g3'],['wK','g1'],['bP','h2'],['wK','h1']].map((m,i)=>[Y.x7+i*.56,...m]),...[['bK','h3'],['wP','a7'],['bK','g3'],['wP','a8','Q']].map((m,i)=>[Y.x8+i*.6,...m])];
const tR=L.x6.t0,tM=at('x9','checkmate')-.15;
export const EV={alt,real,tR,tM};
const GL={K:'♚',Q:'♛',P:'♟'};
function piece(k,x,y,type,s=1){const w=k[0]==='w';G(()=>{c.font='112px "DejaVu Sans"';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=14;c.shadowOffsetY=8;c.strokeStyle=w?'#1a1d24':'#e9e2cf';c.lineWidth=w?9:7;c.strokeText(GL[type],0,4);c.shadowColor='transparent';c.fillStyle=w?'#fffaf0':'#15171d';c.fillText(GL[type],0,4)},{x,y,s})}
function pos(t){let st=start,mv=[];if(t>=tM)return{f:{wK:'g6',wP:'f8',bK:'h8'},pr:{wP:1},an:{}};if(t<tR)mv=t>=L.x4.t0?alt:[];else mv=real;const f={...st},pr={},an={};let last=null;for(const[tt,k,to,q]of mv){if(t<tt)break;an[k]=[f[k],to,tt];f[k]=to;last=k;if(q&&t>tt+.25)pr[k]=tt+.25}for(const k in an)if(t>an[k][2]+.3)delete an[k];return{f,pr,an,last}}
function board(t){rr(X0-22,Y0-22,S*8+44,S*8+44,18,'#0c1713','#3ddc84',5);for(let r=0;r<8;r++)for(let f=0;f<8;f++){c.fillStyle=(r+f)%2?'#3f7a5b':'#dfe8d3';c.fillRect(X0+f*S,Y0+r*S,S,S)}
 'abcdefgh'.split('').forEach((q,i)=>txt(q,X0+i*S+104,Y0+8*S-16,24,{font:'Chakra',color:i%2?'#3f7a5b':'#dfe8d3'}))}
const mark=(s,col,a=1)=>{const[x,y]=sq(s);c.save();c.globalAlpha=a;c.fillStyle=col;c.fillRect(x-S/2,y-S/2,S,S);c.restore()};
expose(t=>{bg('#0a1f18','#06100d');for(let i=0;i<14;i++)line([[0,i*150+(t*20%150)],[W,i*150-300+(t*20%150)]],'rgba(61,220,132,.05)',3);
 const z=t<.5?lerp(1.12,1,outq(t/.5)):1;
 G(()=>{board(t);const P=pos(t);
  // highlights
  if(t<L.x2.t0){const k=L.x1.t0;['d1','d2','e2','f1','a5'].forEach((s,i)=>{const a=pop(t,k+.05+i*.09);const fr=s==='a5'?'a4':'e1';if(a>0){const[x,y]=sq(fr),[u,v]=sq(s);mark(s,'rgba(255,210,63,.55)',clamp(a));arrow(x,y,u,v,'#ffd23f',16,a)}})}
  if(t>=L.x2.t0&&t<L.x4.t0){const a=p(t,at('x2','racing'),.6);if(a>0){const[ax,ay]=sq('a4'),[bx,by]=sq('h4');arrow(ax,ay-50,ax,sq('a8')[1],'rgba(255,255,255,.85)',12,a);arrow(bx,by+50,bx,sq('h1')[1],'rgba(20,20,26,.8)',12,a)}}
  const ch=at('x5','check');if(t>=ch-.1&&t<tR){const b=.5+.3*Math.sin(t*14);mark('e1','#ff3b4e',b);const[a1,b1]=sq('h1'),[a2,b2]=sq('e1');if(t<at('x5','covers'))arrow(a1-40,b1,a2+40,b2,'#ff3b4e',14,p(t,ch,.3))}
  const cv=at('x5','covers');if(t>=cv&&t<tR){const[a1,b1]=sq('h1'),[a2,b2]=sq('a8');mark('a8','#ff3b4e',.75);arrow(a1-35,b1-35,a2+20,b2+20,'#ff3b4e',18,p(t,cv,.55))}
  if(t>=tK&&t<L.x7.t0){mark('e1','rgba(61,220,132,.45)');mark('f1','rgba(61,220,132,.85)')}
  if(t>=L.x7.t0&&t<tM&&t>Y.x7+7*.56){mark('h1','rgba(61,220,132,.8)')}
  if(t>=tM)mark('h8','#ff3b4e',.8);
  for(const k of['wP','bP','bK','wK']){if(!P.f[k])continue;let[x,y]=sq(P.f[k]),s=1;if(P.an[k]){const[a,b,tt]=P.an[k],e=io(clamp((t-tt)/.28)),[x0,y0]=sq(a);x=lerp(x0,x,e);y=lerp(y0,y,e);s=1+.18*Math.sin(PI*e)}const q=P.pr[k];if(q)s*=.6+.4*pop(t,q===1?tM:q,.3);piece(k,x,y,k[1]==='K'?'K':q?'Q':'P',s)}
  if(t>=tK+.3&&t<L.x7.t0){const[x,y]=sq('f1');txt('KING TO F1',x+60,y-105,60,{font:'Chakra',color:'#3ddc84',stroke:'#06100d'})}
  if(t>=at('x5','Race')&&t<tR)stamp('RACE LOST',W/2,770,130,t,at('x5','Race'),'#ff3b4e',-.12,'Chakra');
  if(t>=tM)stamp('CHECKMATE',W/2,830,130,t,tM+.15,'#3ddc84',-.08,'Chakra');
  if(t>=tR&&t<tR+.55){const k=(t-tR)/.55;c.fillStyle=`rgba(6,16,13,${.75*(1-k)})`;c.fillRect(X0,Y0,S*8,S*8);txt('◀◀',W/2,Y0+S*4,240,{font:'DejaVu Sans',color:'#fff',a:1-k})}
 },{x:W/2*(1-z),y:770*(1-z),s:z});
 // header
 let h='5 LEGAL MOVES',hc='#fff';if(t>=at('x1','Four'))h='4 LOSE. 1 WINS.',hc='#ffd23f';if(t>=L.x2.t0){h='WHITE TO MOVE';hc='#fff'}if(t>=L.x4.t0){h='WHAT IF HE RUNS?';hc='#ff8a93'}if(t>=tR){h='WHAT xQc PLAYED';hc='#3ddc84'}if(t>=L.x10.t0){h='BLOCK, THEN RUN';hc='#ffd23f'}
 txt(h,W/2,185,92,{font:'Chakra',color:hc,stroke:'#06100d'});
 // countdown
 const cd=L.x3.t1+.05;if(t>=cd&&t<cd+3){const n=3-Math.floor(t-cd),f=(t-cd)%1;G(()=>{circ(0,0,120,'rgba(6,16,13,.88)');c.beginPath();c.arc(0,0,120,-PI/2,-PI/2+2*PI*(1-f));c.strokeStyle='#ffd23f';c.lineWidth=16;c.stroke();txt(''+n,0,8,140,{font:'Chakra'})},{x:W/2,y:1440,s:1+.12*Math.max(0,1-f*6)})}
 captions(t,{font:'Chakra',size:84,y:1430,hi:'#3ddc84'});tag('Fan review, not affiliated · Chess.com game, May 27, 2026',{y:1620});flash(t,alt[5][0]+.25,.25,'255,59,78',.5);flash(t,real[12][0]+.25,.3,'61,220,132',.5)});
