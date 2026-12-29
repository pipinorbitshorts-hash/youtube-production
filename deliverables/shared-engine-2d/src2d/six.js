import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,arrow,txt,bg,flash,stamp,captions,tag,expose,PI} from './lib.js';
const S=120,X0=60,Y0=290,sq=s=>[X0+(s.charCodeAt(0)-96.5)*S,Y0+(8.5-+s[1])*S],GR='#3ddc84',Y='#ffd23f',R='#ff3b4e';
const GL={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};
const b0={};'RNBQKBNR'.split('').forEach((k,i)=>{const f='abcdefgh'[i];b0[f+1]='w'+k;b0[f+2]='wP';b0[f+7]='bP';b0[f+8]='b'+k});
const mv0=['e2e4','e7e5','g1f3','b8c6','d2d4','e5d4','f3d4','f8c5','c2c3','d8f6'],T0=L.x2.t0+.3,dt=(L.x3.t0-.3-T0)/10;
const tN=at('x5','takes'),tM=at('x6','takes')-.1,tR=L.x7.t0-.05,tB=at('x7','Bishop')-.1;
const main=[...mv0.map((m,i)=>[T0+i*dt,m]),[tN,'d4c6'],[tM,'f6f2']],fix=[...mv0.map(m=>[-9,m]),[tB,'c1e3']];
const bi=at('x3','bishop')-.1,qu=at('x3','queen')-.1,sm=at('x3','Same')-.1;
export const EV={main,tR,tB};
function pc(k,x,y,s=1){const w=k[0]==='w';G(()=>{c.font='100px "DejaVu Sans"';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=w?'#1a1d24':'#e9e2cf';c.lineWidth=w?9:7;c.strokeText(GL[k[1]],0,4);c.fillStyle=w?'#fffaf0':'#15171d';c.fillText(GL[k[1]],0,4)},{x,y,s})}
const mark=(s,col,a=1)=>{const[x,y]=sq(s);c.save();c.globalAlpha=a;c.fillStyle=col;c.fillRect(x-S/2,y-S/2,S,S);c.restore()};
expose(t=>{bg('#0a1f18','#06100d');const z=t<.5?lerp(1.1,1,outq(t/.5)):1;
 G(()=>{rr(X0-22,Y0-22,S*8+44,S*8+44,18,'#0c1713',GR,5);for(let r=0;r<8;r++)for(let f=0;f<8;f++){c.fillStyle=(r+f)%2?'#3f7a5b':'#dfe8d3';c.fillRect(X0+f*S,Y0+r*S,S,S)}
 'abcdefgh'.split('').forEach((q,i)=>txt(q,X0+i*S+106,Y0+8*S-14,22,{font:'Chakra',color:i%2?'#3f7a5b':'#dfe8d3'}));
 const b={...b0},M=t<L.x2.t0?[...mv0,'d4c6','f6f2'].map(m=>[-9,m]):t>=tR?fix:main,an=[];let last=0;for(const[a,m]of M){if(t<a)break;const f=m.slice(0,2),q=m.slice(2);if(t<a+.26)an.push([f,q,a,b[f],b[q]]);b[q]=b[f];delete b[f];last=m}
 if(last&&t>L.x2.t0){mark(last.slice(0,2),'rgba(255,210,63,.35)');mark(last.slice(2),'rgba(255,210,63,.5)')}
 const mate=(t>=tM+.2&&t<tR)||t<L.x2.t0;if(mate)mark('e1',R,.6+.3*Math.sin(t*12));
 if(t>=sm&&t<tM)mark('f2',R,.55+.25*Math.sin(t*9));if(t>=tB)mark('e3',GR,.7);
 for(const s in b){if(an.some(q=>q[1]===s))continue;const[x,y]=sq(s);pc(b[s],x,y)}
 for(const[f,q,a,k,cap]of an){const e=io(clamp((t-a)/.26)),[x0,y0]=sq(f),[x,y]=sq(q);if(cap)pc(cap,x,y,1-e);pc(k,lerp(x0,x,e),lerp(y0,y,e),1+.2*Math.sin(PI*e))}
 const ar=(f,q,col,a,d=.45)=>{if(t<a)return;const[x0,y0]=sq(f),[x,y]=sq(q),l=Math.hypot(x-x0,y-y0),ux=(x-x0)/l,uy=(y-y0)/l;arrow(x0+ux*46,y0+uy*46,x-ux*30,y-uy*30,col,16,p(t,a,d))};
 if(t<tM&&t>L.x2.t1){ar('c5','f2',Y,bi);ar('f6','f2',R,qu)}
 const gu=at('x6','bishop')-.1;if(t>=gu&&t<tR)ar('c5','f2',Y,gu);
 const ru=at('x6','run')-.5;if(t>=ru&&t<gu)['d2','e2'].forEach((s,i)=>{const[x,y]=sq(s),k=pop(t,ru+i*.15);G(()=>{line([[-34,-34],[34,34]],R,16);line([[34,-34],[-34,34]],R,16)},{x,y,s:k})});
 if(t>=tB+.3&&t<L.x8.t0){ar('c5','e3',Y,tB+.3,.3)}
 if(t>=tM+.15&&t<ru)stamp('CHECKMATE',W/2,770,130,t,tM+.15,R,-.1,'Chakra');
 if(t<L.x2.t0)stamp('6 MOVES',W/2,770,190,t,at('x1','six')-.15,R,-.1,'Chakra');
 if(t>=tR&&t<tR+.5){const k=(t-tR)/.5;c.fillStyle=`rgba(6,16,13,${.75*(1-k)})`;c.fillRect(X0,Y0,S*8,S*8);txt('◀◀',W/2,Y0+S*4,240,{font:'DejaVu Sans',a:1-k})}
 if(t>=L.x8.t0){const e=p(t,L.x8.t0,.4),o=t>=L.x9.t0;c.fillStyle=`rgba(6,16,13,${.82*e})`;c.fillRect(X0,Y0,S*8,S*8);if(!o){G(()=>{rr(-430,-210,860,420,30,'#10291f',GR,8);txt('PREDICTED',0,-110,110,{font:'Chakra',color:Y});txt("Daniel Naroditsky called\nthe opening before the round",0,60,54,{font:'InterB',lh:1.3})},{x:W/2,y:770,s:pop(t,at('x8','Grandmaster')-.2)});}else{const[x,y]=[W/2,740];[230,160,90].forEach((r,i)=>circ(x,y,r*(1+.03*Math.sin(t*5+i)),null,i%2?'#fff':R,18));txt('f2',x,y+6,110,{font:'Chakra'});txt('WHERE ARE THEY AIMING?',x,1080,72,{font:'Chakra',color:Y})}}
 },{x:W/2*(1-z),y:770*(1-z),s:z});
 let h='xQc, PLAYING WHITE',k='#fff';if(t>=L.x2.t0)h='PogChamps, JUNE 2020';if(t>=L.x3.t0){h='LOOKS CALM?'}if(t>=sm){h='BOTH AIM AT f2';k=R}if(t>=L.x4.t0){h='WHITE TO MOVE';k=Y}if(t>=tN-.1){h='HE TAKES THE KNIGHT';k='#fff'}if(t>=tM){h='QUEEN TAKES f2';k=R}if(t>=tR){h='ONE WAY OUT: Be3';k=GR}if(t>=L.x8.t0){h='IT WAS PREPARED';k=Y}if(t>=L.x9.t0){h='CHECK FIRST';k=GR}
 txt(h,W/2,185,86,{font:'Chakra',color:k,stroke:'#06100d',max:980});
 const cd=L.x4.t1+.05;if(t>=cd&&t<cd+3){const n=3-Math.floor(t-cd),f=(t-cd)%1;G(()=>{circ(0,0,120,'rgba(6,16,13,.88)');c.beginPath();c.arc(0,0,120,-PI/2,-PI/2+2*PI*(1-f));c.strokeStyle=Y;c.lineWidth=16;c.stroke();txt(''+n,0,8,140,{font:'Chakra'})},{x:W/2,y:1440,s:1+.12*Math.max(0,1-f*6)})}
 captions(t,{font:'Chakra',size:80,y:1430,hi:GR});tag('Fan review, not affiliated · Source: Chess.com, Check',{y:1620});flash(t,tM+.2,.3,'255,59,78',.5)});
