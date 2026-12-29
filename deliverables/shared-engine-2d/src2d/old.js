// silent-film look shared by the Worth a Watch films
import {W,H,c,G,rr,circ,line,poly,txt,rng,PI} from './lib.js';
const R=rng(4),fl=[...Array(60)].map(()=>[R(),R(),R()]);export {fl};export const INK='#12131a',PA='#e8e6dc',F='Slab';
export const inter=(s,z=88,col=PA)=>{rr(70,420,940,560,10,'#101118',PA,8);rr(96,446,888,508,6,null,PA,3);txt(s,540,700,z,{font:F,color:col,lh:1.25,max:860})};
export function film(t,draw){const j=Math.sin(t*37)*1.6;c.fillStyle=INK;c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(0,230,W,1100);c.clip();c.translate(0,j);draw();c.restore();
 fl.slice(0,7).forEach(([a],i)=>{if(Math.sin(t*(9+i)+i*5)>.72)line([[a*W+j*9,230],[a*W+j*9,1330]],'rgba(255,255,255,.22)',3)});if((t*7|0)%5===0)circ(fl[(t*7|0)%60][0]*W,260+fl[(t*7|0)%60][1]*1050,9,'rgba(10,10,14,.5)');
 const v=c.createRadialGradient(540,780,480,540,780,900);v.addColorStop(0,'rgba(8,9,14,0)');v.addColorStop(1,'rgba(8,9,14,.75)');c.fillStyle=v;c.fillRect(0,230,W,1100);txt('WORTH A WATCH',540,160,62,{font:F,color:PA})}
