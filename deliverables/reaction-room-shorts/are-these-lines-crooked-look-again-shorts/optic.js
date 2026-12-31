import {makeWorld,finish,clamp,lerp,ease} from './lib.js';
import {cast,street} from './kit.js';
export function optic(VO,meta,style,panel){
  const Wd=makeWorld(VO,{gap:.62}),{S,look,starts:T,durs:D,snd,dur}=Wd;
  street(S,0);const{me,town,all}=cast(S,{shirt:'#ffb703',hair:'#111118'});
  snd(.1,'pop',.6);for(let k=0;k<3;k++)snd(T[3]+D[3]*k/3,'tick',.8);snd(T[4]+.3,'whoosh',.6);snd(T[5]+.1,'ding',.6);snd(T[8]+.3,'whoosh',.6);
  finish(Wd,VO,meta,[{style,t0:0,t1:dur,g:.3}],({i,u,t})=>{
    all.forEach(a=>a.g.visible=false);const reveal=i===5;
    me.set(0,0,1,{pose:i===1?'teach':'idle',t,face:i>=5&&i<=6?'shock':'flat'});town[0].set(-1.9,0,0,{ry:.4,pose:'idle',t:t+1,face:i>=5?'happy':'flat'});town[2].set(1.9,0,0,{ry:-.4,pose:'idle',t:t+2,face:'flat'});
    look([0,5.2,13],[0,6,0])
  },(c,t,text,sh)=>{const{i,u}=sh;
    // k: 0 = the illusion, 1 = the proof
    const k=i<4?0:i===4?ease.io(clamp((u-.1)/.85)):i<8?1:i===8?1-ease.io(clamp((u-.3)/.6)):0;
    c.save();c.fillStyle='#14121f';c.beginPath();c.roundRect(40,235,1000,970,30);c.fill();c.beginPath();c.roundRect(62,257,956,926,14);c.clip();panel(c,k,t,sh);c.restore();
    if(i===3)text(String(3-Math.min(2,Math.floor(u*3))),540,160,170,'#ffd23f');
  });
}
