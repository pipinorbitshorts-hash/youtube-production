// data-driven chess puzzle Short: one JSON describes positions, moves, marks and headings, timed to the narration
import {W,H,c,L,clamp,lerp,io,outq,p,pop,G,rr,circ,line,arrow,txt,bg,flash,stamp,captions,tag,expose,PI} from './lib.js';
const nm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
// time refs: "x5" start of line, "x5$" end, "x5:word" a word, each with an optional +/- offset
export const ref=r=>{if(typeof r==='number')return r;const[,i,e,w,o]=r.match(/^(\w+?)(\$)?(?::([^+-]+))?([+-][\d.]+)?$/);const l=L[i];let t=e?l.t1:l.t0;if(w){const q=l.words.find(x=>nm(x[0])===nm(w));if(!q)throw Error('no word '+r);t=q[1]}return t+(+o||0)};
const COL={g:'#3ddc84',r:'#ff3b4e',y:'#ffd23f',w:'#fff',b:'#4db8ff',p:'#ff8a93'},GL={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
const S=120,X0=60,Y0=290;
export function play(C){
 const sq=s=>{let f=s.charCodeAt(0)-97,r=8-+s[1];if(C.flip){f=7-f;r=7-r}return[X0+(f+.5)*S,Y0+(r+.5)*S]};
 const parse=fen=>{const o=[];fen.split(' ')[0].split('/').forEach((row,r)=>{let f=0;for(const q of row)if(+q)f+=+q;else{o.push({k:q.toLowerCase(),w:q!==q.toLowerCase(),s:'abcdefgh'[f]+(8-r)});f++}});return o};
 const segs=C.segs.map(g=>({t:ref(g.t),rewind:g.rewind,fen:g.fen,moves:(g.moves||[]).map(([t,m,o={}])=>({t:ref(t),a:m.slice(0,2),b:m.slice(2,4),q:m[4],...o}))}));
 const T=a=>a.map(x=>x);const marks=(C.marks||[]).map(([a,b,s,col,al=.75])=>[ref(a),ref(b),s,COL[col],al]),arrows=(C.arrows||[]).map(([a,b,f,t,col])=>[ref(a),ref(b),f,t,COL[col]]),heads=C.heads.map(([t,s,col])=>[ref(t),s,COL[col]]),stamps=(C.stamps||[]).map(([a,b,s,y,col,z=130])=>[ref(a),ref(b),s,y,COL[col],z]),notes=(C.notes||[]).map(([a,b,s,q,col])=>[ref(a),ref(b),s,q,COL[col]]);
 const cd=C.cd?ref(C.cd):1e9,flashes=(C.flash||[]).map(([t,col])=>[ref(t),col]);
 const glyph=(k,w,x,y,s=1,a=1)=>G(()=>{c.font='112px "DejaVu Sans"';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=14;c.shadowOffsetY=8;c.strokeStyle=w?'#1a1d24':'#e9e2cf';c.lineWidth=w?9:7;c.strokeText(GL[k],0,4);c.shadowColor='transparent';c.fillStyle=w?'#fffaf0':'#15171d';c.fillText(GL[k],0,4)},{x,y,s,a});
 const board=()=>{rr(X0-22,Y0-22,S*8+44,S*8+44,18,'#0c1713','#3ddc84',5);for(let r=0;r<8;r++)for(let f=0;f<8;f++){c.fillStyle=(r+f)%2?'#3f7a5b':'#dfe8d3';c.fillRect(X0+f*S,Y0+r*S,S,S)}const F=C.flip?'hgfedcba':'abcdefgh';for(let i=0;i<8;i++){txt(F[i],X0+i*S+104,Y0+8*S-16,24,{font:'Chakra',color:i%2?'#3f7a5b':'#dfe8d3'});txt(''+(C.flip?i+1:8-i),X0+14,Y0+i*S+20,24,{font:'Chakra',color:i%2?'#dfe8d3':'#3f7a5b'})}};
 const mark=(s,col,a)=>{const[x,y]=sq(s);c.save();c.globalAlpha*=a;c.fillStyle=col;c.fillRect(x-S/2,y-S/2,S,S);c.restore()};
 function pieces(t){let g=segs[0];for(const q of segs)if(t>=q.t)g=q;const P=parse(g.fen);let lm=null;
  for(const m of g.moves){if(t<m.t)break;const x=P.find(q=>q.s===m.a&&!q.dead);if(!x)throw Error('no piece '+m.a);const v=P.find(q=>q.s===m.b&&!q.dead);if(v&&t>m.t+.2)v.dead=1;const e=clamp((t-m.t)/.28);x.s=m.b;x.an=e<1?[m.a,m.b,e]:null;if(m.q&&t>m.t+.25){x.k=m.q;x.pr=m.t+.25}lm=m}
  if(lm){mark(lm.a,'#ffd23f',.35);mark(lm.b,'#ffd23f',.5)}return P.filter(q=>!q.dead)}
 expose(t=>{bg('#0a1f18','#06100d');for(let i=0;i<14;i++)line([[0,i*150+(t*20%150)],[W,i*150-300+(t*20%150)]],'rgba(61,220,132,.05)',3);
  const z=t<.5?lerp(1.12,1,outq(t/.5)):1;
  G(()=>{board();const P=pieces(t);
   for(const[a,b,s,col,al]of marks)if(t>=a&&t<b)mark(s,col,al*clamp((t-a)/.18)*(.85+.15*Math.sin(t*9)));
   const an=P.filter(q=>q.an);for(const q of[...P.filter(q=>!q.an),...an]){let[x,y]=sq(q.s),s=1;if(q.an){const[a,b,e0]=q.an,e=io(e0),[u,v]=sq(a);x=lerp(u,x,e);y=lerp(v,y,e);s=1+.18*Math.sin(PI*e)}if(q.pr)s*=.6+.4*pop(t,q.pr,.3);glyph(q.k,q.w,x,y,s)}
   for(const[a,b,f,g,col]of arrows)if(t>=a&&t<b){const[x,y]=sq(f),[u,v]=sq(g),d=Math.hypot(u-x,v-y);arrow(x+(u-x)/d*38,y+(v-y)/d*38,u-(u-x)/d*14,v-(v-y)/d*14,col,16,p(t,a,.3))}
   for(const[a,b,s,q,col]of notes)if(t>=a&&t<b){const[x,y]=sq(q);txt(s,clamp(x,300,780),y>Y0+240?y-104:y+104,60,{font:'Chakra',color:col,stroke:'#06100d'})}
   for(const[a,b,s,y,col,zz]of stamps)if(t>=a&&t<b)stamp(s,W/2,y,zz,t,a,col,-.08,'Chakra');
   for(const g of segs)if(g.rewind&&t>=g.t&&t<g.t+.5){const k=(t-g.t)/.5;c.fillStyle=`rgba(6,16,13,${.75*(1-k)})`;c.fillRect(X0,Y0,S*8,S*8);txt('◀◀',W/2,Y0+S*4,240,{font:'DejaVu Sans',color:'#fff',a:1-k})}
  },{x:W/2*(1-z),y:770*(1-z),s:z});
  let h=heads[0];for(const q of heads)if(t>=q[0])h=q;txt(h[1],W/2,185,92,{font:'Chakra',color:h[2],stroke:'#06100d',max:1000});
  if(t>=cd&&t<cd+3){const n=3-Math.floor(t-cd),f=(t-cd)%1;G(()=>{circ(0,0,120,'rgba(6,16,13,.88)');c.beginPath();c.arc(0,0,120,-PI/2,-PI/2+2*PI*(1-f));c.strokeStyle='#ffd23f';c.lineWidth=16;c.stroke();txt(''+n,0,8,140,{font:'Chakra'})},{x:W/2,y:1440,s:1+.12*Math.max(0,1-f*6)})}
  if(!(t>=cd&&t<cd+3))captions(t,{font:'Chakra',size:84,y:1430,hi:'#3ddc84'});tag('Fan review, not affiliated · Chess.com game, '+C.date,{y:1620});
  for(const[a,col]of flashes)flash(t,a,.3,col==='r'?'255,59,78':'61,220,132',.5)})}
