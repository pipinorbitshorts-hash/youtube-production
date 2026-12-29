import {story,CAST} from '../src/story.js';
const L=Object.keys(CAST);const S=story({dur:3,set:'plain'});
L.forEach((k,i)=>{const a=S.add(k,{at:[(i%5-2)*1.75,0,-Math.floor(i/5)*3.1]});a.pose(1,'wave').feel(1,'joy');a.pose(2,'sit').feel(2,'scared')});
S.cam(0,'wide',[0,2.2,-5],0,{d:17,h:11}).play();
