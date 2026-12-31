import {c,TL,L,clamp,lerp,p,pop,G,rr,circ,txt,bg,vig,flash,captions,tag,expose,rng,PI,io} from './lib.js';
const X=[230,540,850],Y=1010,R=rng(7);
function round(n,a,b){const s=[];let last=-1;for(let i=0;i<n;i++){let k;do k=Math.floor(R()*3);while(k==last);last=k;s.push({a:k==2?0:k,b:k==2?2:k+1,t0:a+(b-a)*i/n,t1:a+(b-a)*(i+1)/n,dir:R()<.5?1:-1})}return s}
const gapAfter=(id,next)=>[L[id].t1+.05,L[next].t0-.1];
const rounds=[[3,'k2','k3'],[7,'k4','k5'],[11,'k6','k7']].map(([n,a,b])=>({s:round(n,...gapAfter(a,b)),show:L[a].t0,ask:L[b].t0,rev:L[b=='k3'?'k4':b=='k5'?'k6':'k8'].t0}));
// cup ids 0..2; slot of each cup over time
let slot=[0,1,2],ball=1;const ev=[];
for(const r of rounds){r.ball=ball;for(const s of r.s){const before=[...slot],i=slot.indexOf(s.a),j=slot.indexOf(s.b);slot[i]=s.b;slot[j]=s.a;ev.push({...s,before,i,j})}r.end=slot[r.ball]}
function state(t){let pos=[0,1,2].map(k=>({x:X[k],y:Y})),cur=[0,1,2];for(const e of ev){if(t<e.t0)break;const k=clamp((t-e.t0)/(e.t1-e.t0)),q=io(k),h=Math.sin(PI*k)*170*e.dir;
  cur=[...e.before];cur[e.i]=e.b;cur[e.j]=e.a;e.before.forEach((s,c_)=>pos[c_]={x:X[s],y:Y});pos[e.i]={x:lerp(X[e.a],X[e.b],q),y:Y-h};pos[e.j]={x:lerp(X[e.b],X[e.a],q),y:Y+h};if(k>=1){pos=cur.map(s=>({x:X[s],y:Y}))}}return pos}
const cup=(x,y,lift)=>{const Y_=y-lift;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+150,130*(1-lift/600),30,0,0,2*PI);c.fill();
 const g=c.createLinearGradient(x-130,0,x+130,0);g.addColorStop(0,'#7a0d12');g.addColorStop(.35,'#ff4b4b');g.addColorStop(.6,'#d21f26');g.addColorStop(1,'#5c070b');
 c.fillStyle=g;c.beginPath();c.moveTo(x-92,Y_-150);c.lineTo(x+92,Y_-150);c.lineTo(x+132,Y_+145);c.quadraticCurveTo(x,Y_+185,x-132,Y_+145);c.closePath();c.fill();
 c.fillStyle='#ff7a70';c.beginPath();c.ellipse(x,Y_-150,92,24,0,0,2*PI);c.fill();for(const d of[95,115])c.fillStyle='rgba(255,255,255,.18)',c.fillRect(x-125,Y_+d,250,7)};
const ballAt=(x,y)=>{const g=c.createRadialGradient(x-18,y-22,8,x,y,62);g.addColorStop(0,'#fff6c0');g.addColorStop(.5,'#ffd23f');g.addColorStop(1,'#b97a00');circ(x,y,58,g)};
expose(t=>{bg('#10233f','#060b16');c.fillStyle='#1d6b45';c.beginPath();c.ellipse(540,1140,620,330,0,0,2*PI);c.fill();vig();
 const pos=state(t),r=[...rounds].reverse().find(r=>t>=r.show-.05);let n=r?rounds.indexOf(r):0,bid=1,lift=[0,0,0];
 // the ball always starts in cup 1
 const open=t<L.k1.t1-.4?p(t,0,.2)*1-p(t,L.k1.t1-.9,.4):0;lift[bid]=190*open;
 for(const q of rounds)if(t>=q.rev&&t<q.rev+1.5)lift[bid]=190*(p(t,q.rev,.25)-p(t,q.rev+1.15,.3));
 if(t>=L.k8.t0+1.2)lift[bid]=190*p(t,L.k8.t0+1.2,.3);
 if(t<.4)lift[bid]=190*(1-0);
 const bp=pos[bid];if(lift[bid]>5)ballAt(bp.x,bp.y+95);
 [0,1,2].sort((a,b)=>pos[a].y-pos[b].y).forEach(i=>cup(pos[i].x,pos[i].y,lift[i]));
 const asking=r&&t>=r.ask&&t<r.rev;['LEFT','MIDDLE','RIGHT'].forEach((s,i)=>{if(asking){rr(X[i]-135,1250,270,90,45,'#fff');txt(s,X[i],1298,46,{font:'Archivo',color:'#10233f'})}});
 if(asking){const left=Math.ceil(Math.max(0,r.rev-t));txt(left>3?'':String(left),540,600,190,{font:'Anton',color:'#ffd23f',stroke:'#000'})}
 const head=t<L.k2.t0?'FOLLOW THE BALL':t<L.k4.t0?'ROUND 1':t<L.k6.t0?'ROUND 2':t<L.k8.t0?'ROUND 3':'GOT ALL 3?';
 G(()=>txt(head,0,0,120,{font:'Anton',stroke:'#000',color:t>=L.k6.t0?'#ff6b6b':'#fff'}),{x:540,y:300,s:t<.4?1:.8+.2*pop(t,[L.k8.t0,L.k6.t0,L.k4.t0,L.k2.t0,0].find(a=>t>=a),.25)});
 captions(t,{y:1470,size:72,font:'Archivo'});tag('Vertical Replay',{y:1620})});
