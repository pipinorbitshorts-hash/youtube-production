// narration with big captions synced to it, a hard cut every couple of seconds
export function narrate(S,lines){const v={voice:'am_michael',speed:1.05};
 lines.forEach(([t,text,cap],i)=>{S.vo(t,text,v);const d=(window.VO&&window.VO[text])||text.length/15;
  const words=(cap||text).split(' '),g=[];for(const w of words){const l=g.at(-1);if(l&&(l+' '+w).replaceAll('*','').length<=16&&!/[.,?!]$/.test(l))g[g.length-1]=l+' '+w;else g.push(w)}
  const len=x=>x.replaceAll('*','').length+4,tot=g.reduce((a,x)=>a+len(x),0);let at=t;const end=lines[i+1]?Math.min(lines[i+1][0],t+d+.35):Math.min(S.dur,t+d+.35);
  g.forEach(x=>{const k=(end-t)*len(x)/tot;S.cap(at,at+k-.001,x.replace(/[.,]$/,''),{size:112});at+=k})});}
