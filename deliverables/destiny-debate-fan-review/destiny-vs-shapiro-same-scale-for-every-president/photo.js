import {c,clamp,lerp,p,pop,G,rr,line,circ,txt,flash,captions,tag,expose} from './lib.js';
export function run(C){const I={};
 window.ready=Promise.all(Object.entries(window.ASSETS).map(async([k,u])=>{const i=new Image();i.src=u;await i.decode();I[k]=i}));
 const cover=(im,x,y,w,h,f,z,dim)=>{const s=Math.max(w/im.width,h/im.height)*z,sw=w/s,sh=h/s,sx=clamp(f[0]*im.width-sw/2,0,im.width-sw),sy=clamp(f[1]*im.height-sh*.4,0,im.height-sh);
  c.save();c.filter=dim?`brightness(${dim}) blur(8px)`:'none';c.drawImage(im,sx,sy,sw,sh,x,y,w,h);c.restore()};
 expose(t=>{const S=C.segs;let i=S.findIndex(s=>t<s.t1);if(i<0)i=S.length-1;const s=S[i],u=t-s.t0,z=1.04+.08*clamp(u/(s.t1-s.t0));
  c.fillStyle='#0b0b12';c.fillRect(0,0,1080,1920);
  if(s.photos.length==2){s.photos.forEach((n,k)=>cover(I[n],0,k*960,1080,960,C.focus[n],z,s.dim));c.fillStyle='#ffd23f';c.fillRect(0,952,1080,16)}
  else cover(I[s.photos[0]],0,0,1080,1920,C.focus[s.photos[0]],z,s.dim);
  const g=c.createLinearGradient(0,0,0,1920);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.85)');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  if(s.head)G(()=>txt(s.head,0,0,s.hs??104,{font:'Anton',color:s.col||'#fff',stroke:'#000',max:1000,lh:1.08}),{x:540,y:230,s:t<.4?1:.7+.3*pop(u,0,.25)});
  if(s.big)G(()=>{txt(s.big,0,0,s.bs??260,{font:'Anton',color:'#ffd23f',stroke:'#000',max:1000,lw:36});if(s.sub)txt(s.sub,0,(s.bs??260)*.72,70,{font:'Archivo',stroke:'#000',max:980})},{x:540,y:s.by??760,s:.6+.4*pop(u,0,.3)});
  if(s.card)G(()=>{const L=s.card.split('\n'),h=L.length*92+90;rr(-490,-h/2,980,h,30,'rgba(10,10,18,.9)','#ffd23f',7);txt(s.card,0,0,70,{font:'Slab',lh:1.32,max:900});if(s.by_)txt(s.by_,0,h/2+52,50,{font:'Archivo',color:'#ffd23f',stroke:'#000'})},{x:540,y:s.cy??1000,s:.85+.15*pop(u,0,.25),a:p(u,0,.15)});
  (s.items||[]).forEach((m,k)=>{const q=t-m.t;if(q<0)return;G(()=>{const col=m.no?'#ff4d4d':'#35d07f';rr(-430,-72,860,144,30,'rgba(10,10,18,.92)',col,7);circ(-350,0,42,col);
    if(m.no){line([[-368,-18],[-332,18]],'#fff',11);line([[-332,-18],[-368,18]],'#fff',11)}else line([[-370,0],[-355,17],[-328,-16]],'#fff',11);
    txt(m.text,45,3,70,{font:'Archivo',max:660})},{x:540,y:(s.iy??620)+k*180,s:.7+.3*pop(q,0,.25)})});
  if(i>0)flash(t,s.t0,.12,'255,255,255',.35);
  captions(t,{y:1480,size:76,font:'Archivo'});tag(s.photos.map(n=>C.credit[n]).join(' · '),{y:1625});});}
