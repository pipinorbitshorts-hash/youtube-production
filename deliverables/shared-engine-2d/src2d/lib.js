export const TL=window.TL,W=TL.W||1080,H=TL.H||1920,PI=Math.PI;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;export const c=cv.getContext('2d');
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
export const io=x=>x*x*(3-2*x),outq=x=>1-(1-x)**3,back=x=>1+2.7*(x-1)**3+1.7*(x-1)**2;
export const p=(t,a,d=.4,e=io)=>e(clamp((t-a)/d));               // progress from a over d
export const pop=(t,a,d=.35)=>t<a?0:back(clamp((t-a)/d));
export const L=TL.lines,norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
export const at=(id,w,n=0)=>{const x=L[id].words.filter(q=>norm(q[0])===norm(w))[n];if(!x)throw Error(`no word ${w} in ${id}`);return x[1]};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const G=(fn,o={})=>{c.save();if(o.a!=null)c.globalAlpha*=clamp(o.a);if(o.x||o.y)c.translate(o.x||0,o.y||0);if(o.r)c.rotate(o.r);if(o.s!=null)c.scale(o.s,o.sy??o.s);fn();c.restore()};
export const rr=(x,y,w,h,r,f,s,lw=6)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}};
export const circ=(x,y,r,f,s,lw=6)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,2*PI);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}};
export const line=(pts,s,lw=8,dash,off=0)=>{c.save();c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=s;c.lineWidth=lw;c.lineCap=c.lineJoin='round';if(dash){c.setLineDash(dash);c.lineDashOffset=off}c.stroke();c.restore()};
export const poly=(pts,f)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill()};
export function arrow(x0,y0,x1,y1,s,lw=14,k=1){const X=lerp(x0,x1,k),Y=lerp(y0,y1,k),a=Math.atan2(y1-y0,x1-x0),h=lw*2.4;line([[x0,y0],[X-Math.cos(a)*h*.8,Y-Math.sin(a)*h*.8]],s,lw);poly([[X,Y],[X-h*Math.cos(a-.5),Y-h*Math.sin(a-.5)],[X-h*Math.cos(a+.5),Y-h*Math.sin(a+.5)]],s)}
export function txt(s,x,y,size,o={}){s=String(s);c.save();c.font=`${size}px ${o.font||'InterB'}`;c.textAlign=o.align||'center';c.textBaseline='middle';if(o.ls)c.letterSpacing=o.ls+'px';c.fillStyle=o.color||'#fff';if(o.a!=null)c.globalAlpha*=clamp(o.a);if(o.stroke){c.strokeStyle=o.stroke;c.lineWidth=o.lw||size*.2;c.lineJoin='round'}
 s.split('\n').forEach((l,i,A)=>{const Y=y+(i-(A.length-1)/2)*size*(o.lh||1.15);if(o.stroke)c.strokeText(l,x,Y,o.max);c.fillText(l,x,Y,o.max)});c.restore()}
export const bg=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
export const vig=(k=.6)=>{const g=c.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${k})`);c.fillStyle=g;c.fillRect(0,0,W,H)};
export const flash=(t,a,d=.25,col='255,255,255',m=.8)=>{if(t>=a&&t<a+d){c.fillStyle=`rgba(${col},${m*(1-(t-a)/d)})`;c.fillRect(0,0,W,H)}};
export const stamp=(s,x,y,size,t,a,col,rot=-.1,font='Anton')=>{if(t<a)return;const k=clamp((t-a)/.18);G(()=>{c.font=`${size}px ${font}`;const w=Math.max(...s.split('\n').map(l=>c.measureText(l).width)),n=s.split('\n').length,h=size*1.15*n+size*.45;rr(-w/2-size*.45,-h/2,w+size*.9,h,size*.2,'rgba(10,10,18,.82)',col,size*.09);txt(s,0,size*.04,size,{font,color:col})},{x,y,r:rot,s:lerp(2.2,1,outq(k)),a:k*1.5})};
// word-timed captions
const chunks=[];for(const id in L){const l=L[id];if(!l.cap)continue;let cur=[];const push=()=>{if(cur.length)chunks.push({w:cur,t0:cur[0][1]});cur=[]};
 l.words.forEach((w,i)=>{const len=cur.reduce((a,b)=>a+b[0].length+1,0)+w[0].length;if(cur.length&&(len>(W>H?46:21)||cur.length>=(W>H?9:4)))push();cur.push(w);if(/[.,?!:]$/.test(w[0])&&(cur.length>=2||/[.?!]$/.test(w[0])))push()});push();const last=chunks[chunks.length-1];last.end=l.t1+.25}
chunks.forEach((k,i)=>{const n=chunks[i+1];k.t1=Math.min(k.end??1e9,n?n.t0:TL.dur);if(k.end==null)k.t1=n.t0});
export function captions(t,{y=1420,size=84,font='InterB',color='#fff',hi='#ffd23f',up=false,stroke='#0b0b14'}={}){const k=chunks.find(q=>t>=q.t0-.04&&t<q.t1-.04);if(!k)return;c.save();c.font=`${size}px ${font}`;c.textBaseline='middle';c.textAlign='left';c.lineJoin='round';
 const sp=c.measureText(' ').width*1.05,ws=k.w.map(([s,tt])=>{const S=up?s.toUpperCase():s;return{S,tt,w:c.measureText(S).width}});const lines=[[]];let x=0;for(const w of ws){if(x+w.w>(W>H?1500:900)&&lines[lines.length-1].length){lines.push([]);x=0}lines[lines.length-1].push(w);x+=w.w+sp}
 const e=pop(t,k.t0-.04,.16);c.translate(W/2,y);c.scale(.88+.12*e,.88+.12*e);lines.forEach((ln,i)=>{const tw=ln.reduce((a,b)=>a+b.w,0)+sp*(ln.length-1);let q=-tw/2;const Y=(i-(lines.length-1)/2)*size*1.18;for(const w of ln){w.x=q;c.strokeStyle=stroke;c.lineWidth=size*.24;c.strokeText(w.S,q,Y);q+=w.w+sp}for(const w of ln){const ix=ws.indexOf(w),nx=ws[ix+1];c.fillStyle=t>=w.tt-.05&&(!nx||t<nx.tt-.05)?hi:color;c.fillText(w.S,w.x,Y)}});c.restore()}
export const tag=(s,{col='#fff',bgc='rgba(0,0,0,.45)',y=1640}={})=>{c.font='30px InterM';const w=c.measureText(s).width;rr(W/2-w/2-24,y-28,w+48,56,28,bgc);txt(s,W/2,y+2,30,{font:'InterM',color:col})};
export function expose(draw){window.frame=t=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);draw(t);return cv.toDataURL('image/jpeg',.94)}}
