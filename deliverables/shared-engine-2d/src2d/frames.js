import {W,H,TL,c,txt,rr,circ,captions,tag,pop,p,G} from './lib.js';
export const RED='#ff4b55',BLU='#4db8ff',GRN='#48e0a0',AMB='#ffc247';
export function briefBar(t,src,asof='AS OF DEC 28, 2026'){rr(60,110,960,110,18,'#0f2347');circ(116,165,16,(t*2|0)%2?RED:'#8a2830');txt('THE MINUTE BRIEF',156,168,60,{font:'Barlow',align:'left'});txt(asof,994,168,42,{font:'Barlow',align:'right',color:AMB});rr(60,214,960*t/TL.dur,8,4,RED);captions(t,{font:'Barlow',size:92,y:1425,hi:AMB,stroke:'#050a18'});tag(src,{y:1630})}
export const head=(s,col='#fff')=>txt(s,W/2,320,94,{font:'Barlow',color:col,stroke:'#050a18',max:980});
export const paper='#f6efe0',ink='#1c2b2a',G1='#1f8f6b',R1='#d6483b',Y1='#f0b429';
export function deskBg(t){c.fillStyle=paper;c.fillRect(0,0,W,H);c.strokeStyle='rgba(31,143,107,.10)';c.lineWidth=2;for(let i=0;i<=18;i++){c.beginPath();c.moveTo(i*60,0);c.lineTo(i*60,H);c.stroke()}for(let i=0;i<=32;i++){c.beginPath();c.moveTo(0,i*60);c.lineTo(W,i*60);c.stroke()}}
export function deskBar(t,src){rr(60,100,960,100,20,ink);txt('FINANCE STREAM DESK',96,153,50,{font:'Archivo',align:'left',color:paper});rr(60,196,960*t/TL.dur,8,4,Y1);captions(t,{font:'Archivo',size:72,y:1430,color:'#fff',hi:Y1,stroke:ink});rr(W/2-430,1600,860,56,28,'rgba(28,43,42,.9)');txt(src,W/2,1630,30,{font:'InterM',color:paper})}
export const dhead=(s,col=ink)=>txt(s,W/2,290,76,{font:'Archivo',color:col,max:980});
export function coin(x,y,r,s=1){G(()=>{circ(0,0,r,'#f0b429','#b97f10',r*.12);circ(0,0,r*.68,null,'#b97f10',r*.06);txt('$',0,r*.06,r*1.05,{font:'Archivo',color:'#8a5c06'})},{x,y,sy:1,s})}
export function bill(x,y,w,rot=0){G(()=>{rr(-w/2,-w*.22,w,w*.44,8,'#6fbf8f','#2f7a54',5);circ(0,0,w*.13,'#cfeedd','#2f7a54',4);txt('$',0,3,w*.18,{font:'Archivo',color:'#2f7a54'})},{x,y,r:rot})}
