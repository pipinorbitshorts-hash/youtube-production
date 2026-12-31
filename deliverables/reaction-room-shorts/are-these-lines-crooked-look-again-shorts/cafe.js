import VO from './cafe.vo.json';
import {optic} from './optic.js';
optic(VO,{speed:0.98,title:"Are These Lines Crooked? Look Again 👀 #Shorts",channel:'Reaction Room Shorts',description:"The lines look tilted. Slide the tiles and see what they really are. What did you see first?",tags:['opticalillusion','illusion','brainteaser','shorts'],thumbAt:.5,thumbText:'*CROOKED?*'},'show',(c,k)=>{
  const W=136,H=115,G=8,off=[0,1,2,1,0,1,2,1];c.fillStyle='#fff';c.fillRect(62,257,956,926);
  for(let r=0;r<8;r++){const y=259+r*(H+G),x0=62-2*W+off[r]*W/2*(1-k);c.fillStyle='#000';for(let n=0;n<12;n+=2)c.fillRect(x0+n*W,y,W,H);
    c.fillStyle='#808080';c.fillRect(62,y+H,956,G)}
});
