import {story} from '../src/story.js';
const n=(window.SETN||0);const L=[['moon'],['orbit'],['ship'],['kitchen','day'],['kitchen','night'],['living','day'],['living','night'],['park','day'],['snow','day'],['reef'],['street','night'],['stage']];
const [set,time]=L[n];const S=story({dur:3,set,time});const w=S.add(set==='reef'?'fish':'pip',{at:[-.7,0,0]}),c=S.add(set==='reef'?'octopus':'cat',{at:[.8,0,.2]});c.feel(0,'happy').look(0,w);w.pose(0,'wave').feel(0,'joy');
S.cam(0,'wide',[0,1.1,0]).play();
