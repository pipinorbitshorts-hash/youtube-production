import {W,H,TL,c,L,at,clamp,lerp,io,outq,p,pop,G,rr,circ,line,poly,txt,bg,flash,stamp,captions,tag,expose,rng,PI} from './lib.js';
const B=[.7,1.45,.2],BR=.3,tV=L.j3.t1+.1,tR=L.j4.t0,tC=L.j7.t0,Y='#ffd23f';
const A={e:[4.6,5.2,-11],l:[.5,1.15,.3],f:2350},Z={e:[-9.4,6.6,0],l:[.6,1,0],f:2300},T4={e:[-1.4,6.5,-3.2],l:[.5,0,0],f:1350};
const mix=(a,b,k)=>({e:a.e.map((v,i)=>lerp(v,b.e[i],k)),l:a.l.map((v,i)=>lerp(v,b.l[i],k)),f:lerp(a.f,b.f,k)});
let C;const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nz=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function cam(q){const f=nz(sub(q.l,q.e)),r=nz(cr([0,1,0],f)),u=cr(f,r);C={...q,F:f,R:r,U:u}}
const P=(x,y,z)=>{const d=sub([x,y,z],C.e),w=Math.max(.3,dot(d,C.F));return[540+C.f*dot(d,C.R)/w,790-C.f*dot(d,C.U)/w,C.f/w]};
const pl=(q,f)=>poly(q.map(v=>P(...v).slice(0,2)),f),ln=(q,s,w)=>line(q.map(v=>P(...v).slice(0,2)),s,w);
function world(t,b,o={}){const g=c.createLinearGradient(0,240,0,1330);g.addColorStop(0,'#16321f');g.addColorStop(1,'#1f4a2b');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let i=0;i<14;i++)pl([[-7,0,-8+i],[7,0,-8+i],[7,0,-7+i],[-7,0,-7+i]],i%2?'#2f8a47':'#37994f');
 pl([[-7,.002,-.12],[7,.002,-.12],[7,.002,0],[-7,.002,0]],'#fff');
 if(o.zone){pl([[-3.6,.003,0],[3.6,.003,0],[3.6,.003,2],[-3.6,.003,2]],`rgba(61,220,132,${.45*o.zone})`)}
 for(let i=0;i<=12;i++){const x=-3.66+i*.61;ln([[x,2.44,0],[x,1.9,1.6],[x,0,2]],'rgba(255,255,255,.28)',2)}for(let i=0;i<=6;i++){ln([[-3.66,i*.38,2-i*.06],[3.66,i*.38,2-i*.06]],'rgba(255,255,255,.28)',2)}
 [-3.66,3.66].forEach(x=>{ln([[x,2.44,0],[x,1.9,1.6],[x,0,2]],'#c9d3cc',5)});
 const s=P(b[0],.004,b[2]);G(()=>{c.beginPath();c.ellipse(0,0,BR*s[2]*.95,BR*s[2]*.45,0,0,2*PI);c.fillStyle='rgba(0,0,0,.4)';c.fill()},{x:s[0],y:s[1]});
 const fr=()=>{const w=.12*P(0,1.2,0)[2];[-3.66,3.66].forEach(x=>ln([[x,0,-.06],[x,2.44,-.06]],'#fff',w));G(()=>ln([[-3.66,2.44,-.06],[3.66,2.44,-.06]],'#fff',w),{a:o.bar??1})};
 const q=P(...b),r=BR*q[2];const ball=()=>G(()=>{circ(0,0,r,'#f7f7f2','#15151a',Math.max(3,r*.07));c.beginPath();c.arc(0,0,r*.97,0,2*PI);c.clip();for(let i=0;i<6;i++){const a=i*PI/3+.3;circ(Math.cos(a)*r*.86,Math.sin(a)*r*.86,r*.24,'#23232c')}circ(0,0,r*.3,'#23232c');circ(-r*.4,-r*.45,r*.2,'rgba(255,255,255,.7)')},{x:q[0],y:q[1],r:o.spin||0});
 if(b[2]>0&&!o.top){fr();ball()}else{ball();fr()}
 if(o.top)ball();return q}
function frame(s,col){c.fillStyle='#34190e';c.fillRect(0,0,W,240);c.fillRect(0,1330,W,590);rr(0,1318,W,24,0,'#d9a441');rr(0,232,W,16,0,'#d9a441');c.font='46px Slab';const w=c.measureText(s).width+56;rr(40,276,w,78,14,col);txt(s,40+w/2,316,46,{font:'Slab'})}
expose(t=>{let cm=A,b=B,o={spin:.3},lab='EXHIBIT A: SIDE CAMERA',lc='#c0392b',h='GOAL OR NO GOAL?';
 if(t<1){const k=outq(clamp(t/.75));b=[lerp(-3.5,B[0],k),lerp(.4,B[1],k)+Math.sin(k*PI)*.5,lerp(-7,B[2],k)];o.spin=t*12*(1-k)+.3}
 if(t<L.j2.t0)lab='YOU BE THE JUDGE';
 if(t>=tR){cm=T4;o.bar=0;lab='THE LAW OF THE GAME';lc='#1e8e5a';h='ALL OF IT. OVER THE LINE.';o.top=1;const w=[['cross',-.5],['Not',.05],['All',.75]],a1=at('j4','cross')-.2,a2=at('j4','Not')-.1,a3=at('j4','All')-.1;const z=t<a1?-1.4:t<a2?lerp(-1.4,-.1,p(t,a1,.5)):t<a3?lerp(-.1,.18,p(t,a2,.5)):lerp(.18,.75,p(t,a3,.45));b=[.5,.3,z];o.zone=1;o.lab=t<a1?null:t<a3?['NO','#ff5a5a']:t>a3+.4?['GOAL','#5dff9f']:null}
 if(t>=L.j5.t0){cm=Z;b=B;o={spin:.3,top:1,bar:.25};lab='EXHIBIT B: LINE CAMERA';lc='#1f7fc4';h='SAME MOMENT'}
 if(t>=L.j6.t0){cm=A;o={spin:.3};lab='EXHIBIT A, AGAIN';lc='#c0392b';h='HEIGHT LOOKS LIKE DISTANCE'}
 if(t>=tC){const k=p(t,tC+.1,L.j8.t0-tC-.5);cm=mix(A,Z,k);const a=lerp(0,PI/2,k);cm.e=[lerp(4.6,-9.4,k),lerp(5.2,6.6,k),-11*Math.cos(a)];o={spin:.3,top:k>.6,bar:lerp(1,.25,k)};lab='ONLY THE CAMERA MOVES';lc='#7a4fc9';h='THE BALL NEVER MOVES'}
 const sh=t>.72&&t<.95?Math.sin(t*90)*8:0;c.save();c.translate(sh,0);cam(cm);const q=world(t,b,o);c.restore();
 if(t>=L.j5.t0&&t<L.j6.t0||t>=L.j8.t0-.4){const a=t>=L.j8.t0-.4?0:at('j5','Part')-.2,k=pop(t,a);if(k>0){const e=P(.7,1.45,-.0),r=BR*q[2];G(()=>{line([[0,-r*1.7],[0,r*1.7]],Y,8,[18,14],-t*40)},{x:e[0],y:e[1]});if(t<L.j6.t0){const s=P(.7,1.45,-1)[0]<e[0]?-1:1;G(()=>{rr(-150,-46,300,92,18,'#ff5a5a');txt('STILL OVER',0,2,48,{font:'InterB'})},{x:540+s*300,y:e[1]-r*1.2,s:k});line([[540+s*160,e[1]-r*1.2+30],[e[0]+s*r*.22,e[1]-r*.4]],'#ff5a5a',9)}}}
 if(o.lab){const[s,col]=o.lab;G(()=>{rr(-170,-70,340,140,24,'rgba(0,0,0,.75)',col,8);txt(s,0,4,86,{font:'Slab',color:col})},{x:q[0]>540?250:830,y:1190})}
 if(t>=L.j6.t0&&t<tC){const a=at('j6','air')-.3,k=p(t,a,.6),e=C.e,g=B[1]/(e[1]-B[1]),h1=[B[0]+(B[0]-e[0])*g,0,B[2]+(B[2]-e[2])*g],u=P(B[0],0,B[2]),v=P(...h1);if(k>0){line([[q[0],q[1]+BR*q[2]],[u[0],lerp(q[1]+BR*q[2],u[1],k)]],Y,10,[16,14]);txt('IN THE AIR',u[0]-20,u[1]+58,50,{font:'InterB',color:Y,stroke:'#0c2413',a:k})}}
 if(t>=tV&&t<tR){c.fillStyle='rgba(20,8,4,.5)';c.fillRect(0,248,W,1070);const k=(t-tV)/(tR-tV);[['GOAL','#1e8e5a',-1],['NO GOAL','#c0392b',1]].forEach(([s,col,d],i)=>G(()=>{rr(-210,-95,420,190,26,col,'#ffe3a3',8);txt(s,0,4,i?72:92,{font:'Slab'})},{x:W/2+d*225,y:760,s:pop(t,tV+i*.1,.3)*(1+.03*Math.sin(t*10+i*3))}));rr(120,930,840*(1-k),24,12,Y)}
 frame(lab,lc);const tG=at('j8','no')-.1;if(t>=L.j8.t0)h='THE VERDICT';txt(h,W/2,140,h.length>22?62:h.length>18?76:92,{font:'Slab',color:'#ffe3a3',stroke:'#1a0d07',lw:20,max:980});
 if(t>=tG&&t<at('j8','camera')-.2)stamp('NO GOAL',W/2,620,170,t,tG,'#ff7a7a',-.1,'Slab');if(t>=at('j8','camera')-.2)G(()=>{rr(-330,-90,660,180,24,'#c0392b','#ffe3a3',8);txt('CAMERA: GUILTY',0,4,62,{font:'Slab'})},{x:W/2,y:560,s:pop(t,at('j8','camera')-.2)});
 flash(t,tG,.2,'255,227,163',.6);flash(t,L.j5.t0,.2,'255,255,255',.5);flash(t,L.j6.t0,.2,'255,255,255',.5);
 captions(t,{font:'Slab',size:74,y:1455,hi:Y,stroke:'#1a0d07'});tag('Original animation · Rule: IFAB Laws of the Game, Law 10',{y:1650})});
