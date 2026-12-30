// Channel pictures (1000x1000, shown as a circle) and banners (2560x1440).
// A banner is seen whole on a TV, as a 2560x423 strip on a computer and as its middle 1546x423 on a phone.
import {sprite,NAMES} from './sprites.js';
const cache={},sp=n=>cache[n]??=sprite(n);
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const rnd=s=>()=>{s=s*16807%2147483647;return s/2147483647};
// bg: [top, bottom], glow, pattern colour
const P={
 rays(x,w,h,c){x.fillStyle=c;const R=Math.hypot(w,h);for(let i=0;i<18;i++){const a=i*Math.PI/9;x.beginPath();x.moveTo(w/2,h/2);x.arc(w/2,h/2,R,a,a+Math.PI/18);x.fill()}},
 check(x,w,h,c){const z=h/8;x.fillStyle=c;for(let j=0;j<8;j++)for(let i=0;i<w/z;i++)if((i+j)%2)x.fillRect(i*z,j*z,z,z)},
 dots(x,w,h,c){x.fillStyle=c;const z=h/13;for(let j=0;j<=13;j++)for(let i=0;i<=w/z;i++){x.beginPath();x.arc((i+(j%2)/2)*z,j*z,z*.17,0,7);x.fill()}},
 grid(x,w,h,c){x.strokeStyle=c;const z=h/16;for(let i=0;i<=w/z;i++){x.lineWidth=i%4?h/700:h/250;x.beginPath();x.moveTo(i*z,0);x.lineTo(i*z,h);x.stroke()}for(let j=0;j<=16;j++){x.lineWidth=j%4?h/700:h/250;x.beginPath();x.moveTo(0,j*z);x.lineTo(w,j*z);x.stroke()}},
 tiles(x,w,h,c){x.strokeStyle=c;x.lineWidth=h/110;const z=h/7;for(let i=0;i<=w/z;i++){x.beginPath();x.moveTo(i*z,0);x.lineTo(i*z,h);x.stroke()}for(let j=0;j<=7;j++){x.beginPath();x.moveTo(0,j*z);x.lineTo(w,j*z);x.stroke()}},
 stripes(x,w,h,c){x.fillStyle=c;const z=h/9;for(let i=-9;i<w/z+1;i+=2){x.beginPath();x.moveTo(i*z,h);x.lineTo(i*z+z,h);x.lineTo(i*z+z+h*.6,0);x.lineTo(i*z+h*.6,0);x.fill()}},
 curtain(x,w,h,c){const z=h/8;for(let i=0;i<w/z;i++){const g=x.createLinearGradient(i*z,0,(i+1)*z,0);g.addColorStop(0,c);g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,c);x.fillStyle=g;x.fillRect(i*z,0,z,h)}},
 bubbles(x,w,h,c){const R=rnd(77);for(let i=0;i<w/28;i++){const r=h*(.006+R()**3*.045),a=R()*w,b=R()*h;x.strokeStyle=c;x.lineWidth=h/350;x.beginPath();x.arc(a,b,r,0,7);x.stroke();x.fillStyle=c;x.beginPath();x.arc(a-r*.35,b-r*.35,r*.22,0,7);x.fill()}},
 stars(x,w,h,c){const R=rnd(31);x.fillStyle=c;for(let i=0;i<w/6;i++){x.globalAlpha=.3+R()*.7;x.beginPath();x.arc(R()*w,R()*h,h*(.0009+R()**4*.004),0,7);x.fill()}x.globalAlpha=1},
 split(x,w,h,c){x.fillStyle=c;x.beginPath();x.moveTo(w/2+h*.12,0);x.lineTo(w,0);x.lineTo(w,h);x.lineTo(w/2-h*.12,h);x.fill()},
 clouds(x,w,h,c){const R=rnd(12);x.fillStyle=c;for(let i=0;i<w/170;i++){const a=R()*w,b=R()*h,r=h*(.03+R()*.03);x.beginPath();for(const[k,q,s]of[[-1.2,.2,.8],[0,0,1.15],[1.2,.15,.85],[.5,.3,.9],[-.5,.3,.9]]){x.moveTo(a+k*r+r*s,b+q*r);x.arc(a+k*r,b+q*r,r*s,0,2*Math.PI)}x.fill()}},
 road(x,w,h,c){x.strokeStyle=c;x.lineWidth=h/60;x.setLineDash([h/11,h/14]);for(const y of[h*.2,h*.8]){x.beginPath();for(let i=0;i<=w;i+=20)x[i?'lineTo':'moveTo'](i,y+Math.sin(i/h*3)*h*.06);x.stroke()}x.setLineDash([])},
 film(x,w,h,c){x.fillStyle=c;const z=h/15;for(const y of[h*.045,h*.89])for(let i=0;i<w/z;i+=1.6){x.beginPath();x.roundRect(i*z+z*.3,y,z*.85,z,z*.18);x.fill()}},
 wall(x,w,h,c){x.strokeStyle=c;x.lineWidth=h/260;const z=h/6;for(let j=0;j<=7;j++)for(let i=0;i<=w/z+1;i++){const a=(i+(j%2)/2)*z,b=j*z*.95;x.beginPath();x.moveTo(a,b-z*.42);x.bezierCurveTo(a+z*.45,b-z*.1,a+z*.2,b+z*.25,a,b+z*.42);x.bezierCurveTo(a-z*.2,b+z*.25,a-z*.45,b-z*.1,a,b-z*.42);x.stroke()}},
 maps(x,w,h,c){x.strokeStyle=c;x.lineWidth=h/300;for(let i=0;i<9;i++){x.beginPath();x.ellipse(w/2,h*1.4,w*(.2+i*.09),h*(.5+i*.16),0,0,7);x.stroke()}},
};
const C={
 'pocket-paws-cinema':{n:'Pocket Paws Cinema',t:'Tiny animal movies, big feelings',bg:['#ffd65a','#ff9d3c'],p:['rays','rgba(255,255,255,.2)'],a:'catdog',ak:1.22,ay:.2,l:'dog',r:'cat',ol:'penguin',or:'bunny',x:['popcorn','bear','hamster','penguin','bunny','popcorn'],ink:'#7a2f12'},
 'xqc-game-tape-fan-review':{n:'Game Tape Replay',t:'Chess moments, replayed move by move',s:'Independent fan review. Not affiliated with any player.',f:'Chakra',up:1,bg:['#0f3d2c','#04150f'],p:['check','rgba(93,214,146,.1)'],a:'knightReplay',ak:.86,l:'knight',r:'knightB',ol:'pawn',or:'pawnB',x:['rewind','pawn','knightB','knight','pawnB','rewind'],ink:'#04150f',tc:'#6fe3a2'},
 'reef-riddles':{n:'Reef Riddles',t:'Can you beat the octopus?',bg:['#37d3ea','#0b4fa0'],p:['bubbles','rgba(255,255,255,.4)'],a:'octo',ak:.94,ay:.03,l:'octoWave',r:'q',ol:'fishO',or:'fishB',x:['shell','fishO','q','fishB','octoWave','shell'],ink:'#07305f'},
 'reaction-room-shorts':{n:'Reaction Room',t:'Two people. One strange thing. What do you see?',bg:['#7a3df0','#3a1391'],p:['curtain','rgba(20,0,70,.4)'],a:'bea',ak:1.75,ay:.42,l:'max',r:'bea',ol:'q',or:'star3',x:['star3','q','bea','max','star3','q'],ink:'#250a63'},
 'vertical-replay':{n:'Vertical Replay',t:'Puzzles worth a second look',bg:['#2456c9','#122a78'],p:['tiles','rgba(255,255,255,.09)'],a:'gearFace',ak:.86,l:'gearFace',r:'heart',ol:'gearA',or:'gearB',x:['startile','gearB','heart','gearA','startile','gearB'],ink:'#0c1c54'},
 'checkpoint-chaos':{n:'Checkpoint Chaos',t:'One jump away from disaster',bg:['#4cc3ff','#1b7de0'],p:['clouds','rgba(255,255,255,.33)'],a:'runnerOnly',ak:1.12,ay:.16,l:'runnerOnly',r:'flag',ol:'tileA',or:'tileB',x:['tileC','tileB','flag','tileA','tileC','tileB'],ink:'#0b3b78'},
 'bend-review':{n:'Bend Review',t:'Spot the danger before the driver does',bg:['#4a5675','#232a40'],p:['road','rgba(255,214,64,.5)'],a:'roadsign',ak:.9,l:'roadsign',r:'car',ol:'cone',or:'ball',x:['ball','cone','car','roadsign','cone','ball'],ink:'#141a2b'},
 'argument-clinic':{n:'The Argument Clinic',t:'Bad arguments, taken apart',bg:['#fff0cf','#ffd79a'],p:['dots','rgba(255,120,80,.17)'],a:'bubbles',ak:.92,l:'bubL',r:'bubR',ol:'bubY',or:'bubY',x:['bubR','bubY','bubL','bubR','bubY','bubL'],ink:'#5a2410'},
 'clip-court':{n:'Clip Court',t:'You watch the clip. You make the call.',f:'Slab',bg:['#8a3b20','#3c150b'],p:['curtain','rgba(20,4,0,.4)'],a:'gavel',ak:.86,l:'gavel',r:'playC',ol:'playG',or:'gavel',x:['playC','gavel','playG','playC','gavel','playG'],ink:'#2a0d05',tc:'#ffd56b'},
 'odd-scene-studio':{n:'Odd Scene Studio',t:'Something here isn’t right',bg:['#1f5a63','#0b242c'],p:['wall','rgba(255,214,130,.17)'],a:'frame',ak:.88,l:'frame',r:'door',ol:'door',or:'frame2',x:['frame2','door','frame','frame2','door','frame'],ink:'#06171c',tc:'#ffd58a'},
 'orbit-repair-live':{n:'Orbit Repair Live',t:'Fixing space, one bolt at a time',bg:['#27306e','#0a0d29'],p:['stars','#fff'],a:'robot',ak:.93,l:'robot',r:'wrench',ol:'globe',or:'bolt',x:['bolt','globe','wrench','bolt','robot','globe'],ink:'#070a20',tc:'#ffb35c'},
 'kitchen-physics':{n:'Kitchen Physics',t:'Guess the winner, then see why',bg:['#7fe0cd','#2fa99b'],p:['tiles','rgba(255,255,255,.35)'],a:'atom',ak:.93,l:'atom',r:'ice',ol:'lemon',or:'toast',x:['toast','eggS','lemon','ice','toast','eggS'],ink:'#0c4a44'},
 'stream-after-hours':{n:'Stream After Hours',t:'The biggest moments in streaming',s:'Independent recaps. Not affiliated with any streamer.',f:'Archivo',bg:['#3a1f78','#120a33'],p:['stars','#ffe9b0'],a:'moon',ak:.86,l:'moon',r:'playC',ol:'star3',or:'hp',x:['star3','hp','playC','star3','moon','hp'],ink:'#0c0626',tc:'#ffcf6b'},
 'destiny-debate-fan-review':{n:'Destiny Debate|Fan Review',t:'Both sides, side by side',s:'Made by a fan. Not affiliated with Destiny.',f:'Archivo',bg:['#1b2f66','#101c42'],p:['split','#6b3a12'],a:'mics',ak:.86,l:'micB',r:'micO',ol:'bubR',or:'bubL',x:['micO','bubR','micB','micO','bubL','micB'],ink:'#080e24',tc:'#ffd56b'},
 'the-context-cut':{n:'The Context Cut',t:'What the short clip left out',s:'Independent fan review. Not affiliated with any streamer.',f:'Archivo',bg:['#ff6b8f','#a51f5e'],p:['film','rgba(255,255,255,.2)'],a:'mag',ak:.88,l:'mag',r:'clipB',ol:'clipB',or:'clipP',x:['clipP','mag','clipB','clipP','mag','clipB'],ink:'#4d0a2b',tc:'#fff0a8'},
 'the-minute-brief':{n:'The Minute Brief',t:'The news in under a minute',f:'Barlow',up:1,bg:['#1d4c94','#08204a'],p:['maps','rgba(255,255,255,.13)'],a:'watch',ak:.86,l:'watch',r:'globe',ol:'globe',or:'watch',x:['watch','globe','watch','globe','watch','globe'],ink:'#051530',tc:'#ffd56b'},
 'worth-a-watch':{n:'Worth a Watch',t:'Great old films, told in a minute',f:'Slab',bg:['#4a3a28','#17100a'],p:['film','rgba(240,223,184,.16)'],a:'reelBig',ak:.8,l:'reel',r:'popcorn',ol:'ticket',or:'ticket',x:['popcorn','ticket','reel','popcorn','ticket','reel'],ink:'#0d0804',tc:'#f2c052'},
 'game-show-blueprint':{n:'Game Show|Blueprint',t:'How game shows really work',s:'Independent. Not affiliated with any show or streamer.',f:'Bungee',up:1,bg:['#2b7de0','#0f3f9a'],p:['grid','rgba(255,255,255,.2)'],a:'buzzer',ak:.86,l:'buzzer',r:'wheel',ol:'wheel2',or:'buzzer',x:['star3','wheel','buzzer','wheel2','star3','buzzer'],ink:'#07265f',tc:'#ffe14d'},
};
function back(x,w,h,o){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,o.bg[0]);g.addColorStop(1,o.bg[1]);x.fillStyle=g;x.fillRect(0,0,w,h);x.save();P[o.p[0]](x,w,h,o.p[1]);x.restore();const q=x.createRadialGradient(w/2,h/2,0,w/2,h/2,h*.75);q.addColorStop(0,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,w,h)}
// puts a picture in a box: centre x,y, largest width and height
function pic(x,n,cx,cy,mw,mh,rot=0){const s=sp(n),k=Math.min(mw/s.width,mh/s.height);x.save();x.translate(cx,cy);x.rotate(rot);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=mh*.06;x.shadowOffsetY=mh*.03;x.filter='saturate(1.22) contrast(1.06)';x.drawImage(s,-s.width*k/2,-s.height*k/2,s.width*k,s.height*k);x.restore()}
function make(slug){const o=C[slug],font=o.f||'Lilita';let warn='';
 const[pc,p]=mk(1000,1000);back(p,1000,1000,o);{const s=sp(o.a),k=1000*o.ak/Math.max(s.width,s.height);p.save();p.shadowColor='rgba(0,0,0,.4)';p.shadowBlur=40;p.shadowOffsetY=18;p.filter='saturate(1.22) contrast(1.06)';p.drawImage(s,500-s.width*k/2,500+(o.ay||0)*1000-s.height*k/2,s.width*k,s.height*k);p.restore()}
 const[bc,b]=mk(2560,1440);back(b,2560,1440,o);
 // seen on TVs only
 const X=[330,1280,2230];o.x.forEach((n,i)=>pic(b,n,X[i%3]+(i<3?0:[60,0,-60][i%3]),i<3?245:1195,330,300,[-.14,.05,.12,.1,-.06,-.12][i]));
 // computers and TVs
 pic(b,o.ol,300,720,340,330,-.08);pic(b,o.or,2260,720,340,330,.08);
 // phones too: x 507 to 2053, y 509 to 931
 const L=o.n.split('|').map(s=>o.up?s.toUpperCase():s),max=930;let z=L.length>1?125:190;b.textAlign='center';b.textBaseline='alphabetic';b.lineJoin='round';b.font=`${z}px ${font}`;const w=Math.max(...L.map(s=>b.measureText(s).width));z=Math.min(z,z*max/w);
 let tz=52;b.font=`${tz}px ${font==='Lilita'?'Lilita':'Fredoka'}`;tz=Math.min(tz,tz*max/b.measureText(o.t).width);const sz=27,lh=z*.98,H=L.length*lh+tz*1.45+(o.s?sz*1.9:0);let y=720-H/2+z*.8;
 pic(b,o.l,645,720,265,350);pic(b,o.r,1915,720,265,350);
 const put=(s,y,z,f,c,k)=>{b.font=`${z}px ${f}`;b.strokeStyle=o.ink;b.lineWidth=z*k;b.shadowColor='rgba(0,0,0,.3)';b.shadowBlur=z*.12;b.shadowOffsetY=z*.05;b.strokeText(s,1280,y);b.shadowColor='transparent';b.fillStyle=c;b.fillText(s,1280,y);const m=b.measureText(s).width;if(m>max+2)warn+=` too wide: ${s} ${m|0}`};
 for(const s of L){put(s,y,z,font,'#fff',.17);y+=lh}y+=tz*1.12-z*.8+z*.06;put(o.t,y,tz,font==='Lilita'?'Lilita':'Fredoka',o.tc||'#fff3b8',.2);if(o.s){y+=sz*1.85;put(o.s,y,sz,'Fredoka','#ffffff',.22)}
 return{profile:pc.toDataURL('image/png'),banner:bc.toDataURL('image/jpeg',.92),warn}}
window.ART={slugs:()=>Object.keys(C),make,sheet(L){const n=L.length?L:NAMES,W=8,z=230;const c=document.createElement('canvas');c.width=W*z;c.height=Math.ceil(n.length/W)*z;const x=c.getContext('2d');x.fillStyle='#8fb6c9';x.fillRect(0,0,c.width,c.height);n.forEach((s,i)=>{const p=sprite(s),k=Math.min(200/p.width,195/p.height),X=i%W*z+z/2,Y=Math.floor(i/W)*z+z/2+8;x.drawImage(p,X-p.width*k/2,Y-p.height*k/2,p.width*k,p.height*k);x.fillStyle='#000';x.font='15px sans-serif';x.fillText(s,X-z/2+5,Y-z/2+8)});return c.toDataURL('image/jpeg',.9)}};
