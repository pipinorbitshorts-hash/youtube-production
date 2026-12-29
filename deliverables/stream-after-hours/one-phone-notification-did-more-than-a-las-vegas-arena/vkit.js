// vertical runner and props for streamer Shorts
import {W,H,TL,c,L,at,clamp,lerp,outq,p,pop,G,rr,circ,line,poly,txt,captions,tag,PI} from './lib.js';import * as q from './subkit.js';
const {O,M,N,U,K,D,S,P,T,pan,fmt}=q;export const X=540;
export const w=(i,s,o=-.12)=>at(i,s)+o;
export const say=(t,a,s,x,y,z,col='#fff',o={})=>{const k=p(t,a,.25,outq);if(k>0)T(s,x,y+(1-k)*36,z,{color:col,a:k,max:1000,...o})};
export const strike=(t,a,x,y,w0,h=20)=>{const k=p(t,a,.25);if(k>0)line([[x-w0/2,y],[x-w0/2+w0*k,y]],U,h)};
export const cnt=(x,y,z,v,col,lab,t)=>{const s=fmt(v),b=Math.min(1010,z*(.74*s.length+1.1));pan(x,y,b,z*1.8,col);txt(s,x+z*.22,y+z*.06,z,{font:O,color:col,max:b-z*1.1});circ(x-b/2+z*.38,y,z*.12,(t*2|0)%2?U:'#5a1a24');if(lab)T(lab,x,y-z*1.3,46,{color:S})};
export const door=(x,y,s,open,col)=>G(()=>{rr(-170,-270,340,540,12,'#241a48',col,12);rr(-150,-250,300,500,6,'#ffe9b0');const e=300*(1-open*.85);poly([[-150,-250],[-150+e,-250+open*40],[-150+e,250+open*40],[-150,250]],'#5a3f9c');circ(-150+e-36*(1-open*.7),14,14*(1-open*.4),N)},{x,y,s});
export const phone=(x,y,s,r,fn)=>G(()=>{rr(-160,-300,320,600,44,D,'#fff',10);c.save();c.beginPath();c.roundRect(-144,-270,288,540,28);c.clip();c.fillStyle='#1a1238';c.fillRect(-144,-270,288,540);fn&&fn();c.restore()},{x,y,s,r});
export const cup=(x,y,s,col=N)=>G(()=>{rr(-16,50,32,50,6,col);rr(-66,96,132,28,8,col);c.beginPath();c.moveTo(-84,-90);c.lineTo(84,-90);c.quadraticCurveTo(78,50,0,56);c.quadraticCurveTo(-78,50,-84,-90);c.fillStyle=col;c.fill();c.strokeStyle=col;c.lineWidth=14;[-1,1].forEach(d=>{c.beginPath();c.arc(d*84,-46,34,d>0?-PI/2:PI/2,d>0?PI/2:PI*1.5);c.stroke()})},{x,y,s});
export const nin=(x,y,s,t,o)=>{q.person(x,y,s,N,{t,...o});rr(x-66*s,y-98*s,132*s,18*s,6,K)};
export const doc=(x,y,s,t,o)=>{q.person(x,y,s,'#ff9a3d',{t,...o});rr(x-58*s,y-72*s,116*s,24*s,8,'#111')};
export function run(V,col,src){const ids=Object.keys(L);return t=>{q.back0(t,col);let i=0;while(i<ids.length-1&&t>=L[ids[i+1]].t0-.15)i++;const a=i?L[ids[i]].t0-.15:0,e=i?p(t,a,.22,outq):1;G(()=>V[ids[i]](t,t-a),{a:e,y:(1-e)*60});
 rr(0,H-10,W*t/TL.dur,10,0,col);captions(t,{size:76,y:1450,hi:col,font:'InterB'});tag('Fan review, not affiliated · '+src,{y:1630})}}
