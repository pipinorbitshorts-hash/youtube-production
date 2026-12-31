import VO from './bar.vo.json';
import {optic} from './optic.js';
optic(VO,{speed:0.98,title:"One Gray or Two? Trust Your Eyes 👀 #Shorts",channel:'Reaction Room Shorts',description:"One side of the bar looks lighter. Take the background away and check. Which did you pick?",tags:['opticalillusion','illusion','colorillusion','shorts'],thumbAt:.5,thumbText:'*1 COLOR*\nOR 2?'},'show',(c,k)=>{
  const g=c.createLinearGradient(62,0,1018,0);g.addColorStop(0,'#101010');g.addColorStop(1,'#f4f4f4');c.fillStyle=g;c.fillRect(62,257,956,926);
  c.globalAlpha=k;c.fillStyle='#3f7fd0';c.fillRect(62,257,956,926);c.globalAlpha=1;c.fillStyle='#808080';c.fillRect(150,620,780,200);
});
