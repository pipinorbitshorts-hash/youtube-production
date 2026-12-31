import {c,clamp,lerp,p,pop,G,rr,circ,line,txt,flash,captions,tag,expose,outq} from './lib.js';
export function run(C){expose(t=>{const S=C.segs,i=S.findIndex(s=>t<s.t1),s=S[i<0?S.length-1:i],u=Math.max(0,t-s.t0),
 im=window.IMGS[s.off+Math.min(s.n-1,Math.floor(u*(s.rate??1)*24))];
 c.fillStyle='#000';c.fillRect(0,0,1080,1920);
 c.save();c.filter='blur(34px) brightness(.38)';const W0=im.width,H0=im.height;c.drawImage(im,W0*.22,0,H0*.75,H0,-80,-80,1240,2080);c.restore();
 const z=(s.z??1)*(1+.05*clamp(u/(s.t1-s.t0))),bh=s.wide?810:1000,by=s.wide?430:340,asp=1080/bh,ch=Math.min(H0,W0/asp)/z,cw=ch*asp,
  sx=clamp((s.cx??.5)*W0-cw/2,0,W0-cw),sy=clamp((s.cy??.5)*H0-ch/2,0,H0-ch),P=(x,y)=>[(x*W0-sx)*1080/cw,by+(y*H0-sy)*bh/ch];
 c.drawImage(im,sx,sy,cw,ch,0,by,1080,bh);
 for(const m of s.marks||[]){const k=p(u,m.a??0,.35);if(k<=0)continue;const[x,y]=P(m.x,m.y);
  if(m.r)circ(x,y,m.r*lerp(1.8,1,k),null,m.col||'#ffd23f',9);
  if(m.to){const[a,b]=P(...m.to);line([[a,b],[lerp(a,x,k),lerp(b,y,k)]],m.col||'#ffd23f',12);circ(lerp(a,x,k),lerp(b,y,k),14,m.col||'#ffd23f')}
  if(m.text){const[a,b]=m.to?P(...m.to):[x,y-(m.r||0)-50];txt(m.text,a,b-(m.to?44:0),54,{font:'Anton',color:m.col||'#ffd23f',stroke:'#000'})}}
 if(s.strike){const k=p(u,s.strike,.3);if(k>0)line([[140,by+bh/2],[140+800*k,by+bh/2]],'#ff4747',20)}
 if(s.card)G(()=>{const L=s.card.split('\n');rr(-500,-L.length*44-40,1000,L.length*88+80,26,'rgba(8,8,12,.88)','#ffd23f',6);txt(s.card,0,0,66,{font:'Slab',color:'#fff',lh:1.3,max:920})},{x:540,y:by+bh*(s.cardY??.5),s:.85+.15*pop(u,0,.25),a:p(u,0,.15)});
 if(s.head)G(()=>txt(s.head,0,0,s.hs??96,{font:'Anton',color:s.col||'#fff',stroke:'#000',max:1010,lh:1.05}),{x:540,y:220,s:t<.5?1:.7+.3*pop(u,0,.25)});
 if(i>0)flash(t,s.t0,.12,'255,255,255',.35);
 captions(t,{y:1460,size:76,font:'Archivo'});tag(C.credit,{y:1615});})}
