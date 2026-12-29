// Story toolkit: say who is there, what they do and when. Everything is a pure function of time.
// Movements add their own matching sound effects. See STORY.md.
import {THREE,setup,mat,mesh,sph,kf,clamp,lerp,ease,rng,shake,W,H,LONG} from './common.js';
import {CAST} from './cast.js';import {PROPS} from './props.js';import {buildSet} from './sets.js';
const V=a=>new THREE.Vector3(...a);
const BASE={aLx:0,aLz:.18,aRx:0,aRz:.18,lLx:0,lRx:0,leg:0,hx:0,hy:0,hz:0,bx:0,bz:0,y:0,crouch:0,pitch:0,roll:0,fl:0,fr:0,bl:0,br:0,ear:0,wag:.35,tailUp:.55,go:0};
const s=Math.sin,PI=Math.PI;
// pose name -> (t since start, actor) => overrides
const POSES={
 idle:(t)=>({}),
 wave:t=>({aRz:2.5+s(t*13)*.35,hz:-.08,fr:1.5+s(t*13)*.35,wag:1}),
 cheer:t=>({aLz:2.6+s(t*16)*.2,aRz:2.6-s(t*16)*.2,y:Math.abs(s(t*8))*.14,wag:1.6,hx:-.15,ear:-.2}),
 reach:t=>({aRx:1.6,aRz:0,bx:.12,fr:1.5,hx:.1}),
 hold:t=>({aLx:1.25,aRx:1.25,aLz:-.15,aRz:-.15}),
 push:t=>({aLx:1.5,aRx:1.5,aLz:0,aRz:0,bx:.25,lLx:s(t*9)*.4,lRx:-s(t*9)*.4,crouch:.2,fl:.5+s(t*9)*.3,fr:.5-s(t*9)*.3,bl:-.4+s(t*9)*.3,br:-.4-s(t*9)*.3}),
 think:t=>({aRx:2.1,aRz:-.35,hz:.14,hx:-.08,hy:s(t*1.3)*.15}),
 shrug:t=>({aLz:1.15,aRz:1.15,aLx:.3,aRx:.3,hz:.16}),
 point:t=>({aRx:.2,aRz:1.5}),
 panic:t=>({aLz:2.2+s(t*24)*.6,aRz:2.2-s(t*24+1)*.6,lLx:s(t*22)*.6,lRx:-s(t*22)*.6,hy:s(t*17)*.3,bz:s(t*22)*.05,fl:s(t*24)*.5,fr:-s(t*24)*.5,ear:.7,wag:.2,tailUp:1.7}),
 scared:t=>({aLx:1.7,aRx:1.7,aLz:-.35,aRz:-.35,bx:-.12,bz:s(t*48)*.018,hx:.08,crouch:.55,ear:1.3,tailUp:-.9,wag:0}),
 sad:t=>({hx:.42,aLz:.05,aRz:.05,bx:.08,ear:1,tailUp:-.8,wag:0}),
 sit:t=>({lLx:1.5,lRx:1.5,y:-.17,pitch:.62,crouch:.12,bl:.9,br:.9,tailUp:.1}),
 sleep:t=>({hx:.45,hz:.2,crouch:1,y:s(t*2)*.008,bx:.1+s(t*2)*.02,wag:.05,tailUp:-.2,ear:.5}),
 sneak:t=>({crouch:.75,hx:-.1,aLx:.8,aRx:.8,bx:.3,wag:.6,tailUp:.2,ear:-.3}),
 pounce:t=>({crouch:.9,pitch:-.28,roll:s(t*20)*.05,wag:1.5,ear:-.4,bx:.3}),
 tap:t=>({fr:1.15+.45*s(t*11),aRx:1.2+.45*s(t*11),aRz:.05,hx:.2}),
 dig:t=>({fl:.7+s(t*20)*.7,fr:.7-s(t*20)*.7,pitch:-.3,hx:.3,aLx:1+s(t*20)*.6,aRx:1-s(t*20)*.6,bx:.4}),
 sniff:t=>({hx:.4+s(t*12)*.05,pitch:-.1,bx:.25}),
 stretch:t=>({pitch:-.45,fl:.9,fr:.9,hx:-.3,tailUp:1.4,aLz:2.9,aRz:2.9}),
 dance:t=>({aLz:1.4+s(t*9)*.9,aRz:1.4-s(t*9)*.9,bz:s(t*9)*.13,y:Math.abs(s(t*9))*.07,hz:-s(t*9)*.15,roll:s(t*9)*.14,fl:Math.max(0,s(t*9))*.6,fr:Math.max(0,-s(t*9))*.6,wag:1.6}),
 tremble:t=>({bz:s(t*60)*.03,hz:s(t*55)*.03,crouch:.3}),
 lean:t=>({bz:.25}),
 fly:t=>({aLz:1.5,aRz:1.5,bx:.9,hx:-.7,lLx:-.3,lRx:-.3,fl:1.4,fr:1.4,bl:-1.2,br:-1.2}),
 float:t=>({aLz:.9+s(t*1.6)*.25,aRz:.9-s(t*1.3)*.25,lLx:s(t*1.1)*.3,lRx:-s(t*1.4)*.3,bz:s(t*.9)*.12,y:s(t*1.4)*.05}),
};
const MOODS={sour:{brow:-1.1,open:.07,mw:.5,mh:.9},strain:{brow:-.9,open:.3,mw:2.2,mh:.25},neutral:{open:1,mw:1,mh:.35},happy:{open:1.05,mw:2.1,mh:.55},joy:{open:1.2,mw:2.2,mh:1.5},shock:{brow:0.4,open:1.45,mw:1.2,mh:1.9},scared:{brow:1,open:1.4,mw:1.8,mh:.7},sad:{brow:1,open:.7,mw:1,mh:.25,look:[0,-.5]},angry:{brow:-1,open:.55,mw:1.8,mh:.3},smug:{brow:-0.35,open:.5,mw:1.9,mh:.3},sleepy:{open:.35,mw:.8,mh:.3},asleep:{brow:0.2,open:.07,mw:.7,mh:.3},focus:{brow:-0.6,open:.75,mw:.8,mh:.3},love:{brow:0.4,open:1.25,mw:1.9,mh:.8}};
const STEP={quad:.72,biped:.62,blob:.55,swim:1e9,prop:1e9};
class Actor{
 constructor(S,name,rig,o){Object.assign(this,{S,name,rig,at:V(o.at||[0,0,0]),face0:o.face??0,seg:[],P:[],M:[],L:[],T:[],R:[],SC:[],vis:[[0,!o.hidden]],Hd:[],Sp:[],E:[]});this.kind=rig.kind||'prop';this.h=rig.h}
 _end(){return this.seg.length?this.seg[this.seg.length-1].to.clone():this.at.clone()}
 _move(kind,t0,t1,to,o={}){if(!(t1>t0))throw Error(`${this.name}.${kind}: end ${t1} must be after start ${t0}`);const L=this.seg[this.seg.length-1];if(L&&t0<L.t1-1e-6)throw Error(`${this.name}.${kind} at ${t0}s starts before its last move ends (${L.t1}s)`);const from=this._end(),d=V(to);this.seg.push({kind,t0,t1,from,to:d,...o});return this}
 walk(t0,t1,to,o={}){this._move('walk',t0,t1,to,o);if(o.sfx!==false&&this.kind!=='prop'&&this.kind!=='swim'){const L=this.seg.at(-1),d=L.from.distanceTo(L.to),n=Math.max(1,Math.round(d/STEP[this.kind]));for(let i=0;i<n;i++)this.S.sfx(t0+(i+.5)/n*(t1-t0),o.run?'step2':'step',.22)}return this}
 run(t0,t1,to,o={}){return this.walk(t0,t1,to,{run:1,...o})}
 slide(t0,t1,to,o={}){this._move('slide',t0,t1,to,{e:'io',...o});if(o.sfx)this.S.sfx(t0,o.sfx,.4);return this}
 hop(t0,t1,to,o={}){this._move('hop',t0,t1,to||this._end().toArray(),{ht:o.h??.8,...o});if(o.sfx!==false){this.S.sfx(t0,this.kind==='prop'?'whoosh':'boing',.32);this.S.sfx(t1,o.land||'thud',.45)}return this}
 toss(t0,t1,to,o={}){return this.hop(t0,t1,to,{h:1.4,spin:1,...o})}
 fall(t0,t1,to,o={}){this._move('slide',t0,t1,to,{e:'in',...o});if(o.sfx!==false){this.S.sfx(t0,'fall',.25);this.S.sfx(t1,o.land||'thud',.7);this.squash(t1,.3)}return this}
 roll(t0,t1,to,o={}){this._move('roll',t0,t1,to,{e:o.e||'io',...o});if(o.sfx!==false)this.S.sfx(t0,'roll',.4,0,t1-t0);return this}
 place(t,to){this.seg.push({kind:'cut',t0:t,t1:t+1e-4,from:this._end(),to:V(to)});return this}
 pose(t,n){if(!POSES[n])throw Error('unknown pose '+n+'. Use: '+Object.keys(POSES));this.P.push([t,n]);return this}
 feel(t,m){if(!MOODS[m])throw Error('unknown mood '+m+'. Use: '+Object.keys(MOODS));this.M.push([t,m]);return this}
 look(t,w){this.L.push([t,w]);return this} // actor, [x,y,z], 'cam' or null
 turn(t,a,d=.3){this.T.push([t,a,d]);return this} // radians, 0 faces camera; null gives control back to walking
 spin(t0,t1,turns=1,axis='y'){this.R.push([t0,t1,turns,axis]);return this}
 scale(t,k,d=.3){this.SC.push([t,k,d]);return this}
 squash(t,k=.3){this.Sp.push([t,k]);return this}
 show(t,pop=true){this.vis.push([t,true]);if(pop){this.E.push(t);this.S.sfx(t,'pop',.35)}return this}
 hide(t){this.vis.push([t,false]);return this}
 heldBy(a,t0,t1=1e9,o={}){this.Hd.push({a,t0,t1,off:V(o.off||[0,0,0]),hand:o.hand||'R'});return this}
 set(t,v,d=0){(this.Sv??=[]).push([t,v,d]);return this} // open a door, press a button, change a podium
 emote(t,str,d=.9){this.S.emotes.push({a:this,t,str,d});this.S.sfx(t,str.includes('!')?'alert':'pop',.35);return this}
 posAt(t){const p=this.at.clone();for(const q of this.seg){if(t>=q.t1)p.copy(q.to);else if(t>=q.t0){const u=(t-q.t0)/(q.t1-q.t0);p.lerpVectors(q.from,q.to,ease[q.e||(q.kind==='walk'?'lin':q.kind==='hop'?'lin':'io')](u));if(q.kind==='hop')p.y+=4*q.ht*u*(1-u);return p}else break}return p}
 _track(tr,t,d0,init){let v=init;for(const[t0,x,d=d0]of tr)if(t>=t0)v=lerp(v,x,ease.io(clamp((t-t0)/Math.max(d,1e-6))));return v}
 _poseAt(t){let cur=BASE,a=[0,'idle'],b=null;for(const q of this.P)if(t>=q[0]){b=a;a=q}const f=q=>({...BASE,...POSES[q[1]](t-q[0])});let p=f(a);const k=clamp((t-a[0])/.2);if(b&&k<1){const o=f(b);for(const i in p)p[i]=lerp(o[i],p[i],ease.io(k))}return p}
 update(t,S){const g=this.rig.g;let on=false;for(const[t0,v]of this.vis)if(t>=t0)on=v;g.visible=on;if(!on)return;
  const p=this.posAt(t),seg=this.seg.find(q=>t>=q.t0&&t<q.t1&&q.kind!=='cut');g.position.copy(p);g.rotation.set(0,0,0);
  // heading: turns toward travel, then back to where it was told to face
  let yaw=this.face0;for(const q of this.seg){if(q.kind!=='walk'&&!(q.kind==='hop'&&this.kind!=='prop'&&!q.spin)&&!(q.kind==='slide'&&this.kind==='swim'))continue;const dx=q.to.x-q.from.x,dz=q.to.z-q.from.z;if(Math.hypot(dx,dz)<.05)continue;if(q.back)continue;let a=Math.atan2(dx,dz);if(this.kind==='biped'||this.kind==='blob')a=clamp(a,-1.15,1.15);yaw=lerp(yaw,a,ease.io(clamp((t-q.t0)/.18)));if(!q.stay)yaw=lerp(yaw,this.face0+(this.kind==='quad'||this.kind==='swim'?clamp(a,-.75,.75):0),ease.io(clamp((t-q.t1)/.25)))}
  if(this.T.length&&t>=this.T[0][0]){let v=yaw;for(const[t0,a,d]of this.T)if(t>=t0)v=lerp(v,a===null?yaw:a,ease.io(clamp((t-t0)/d)));yaw=v}
  let rz=0,rx=0;for(const[a,b,n,ax]of this.R){const k=ease.io(clamp((t-a)/(b-a)))*n*2*PI;if(ax==='y')yaw+=k;else if(ax==='x')rx+=k;else rz+=k}
  for(const q of this.seg){if(q.kind==='roll'){const u=ease[q.e](clamp((t-q.t0)/(q.t1-q.t0))),d=q.from.distanceTo(q.to)*u*Math.sign(q.to.x-q.from.x||1);rz-=d/(this.rig.r||this.h/2)}else if(q.spin&&q.kind==='hop')rz-=clamp((t-q.t0)/(q.t1-q.t0))*q.spin*2*PI*Math.sign(q.to.x-q.from.x||1)}
  if(rz||rx){const c=new THREE.Vector3(0,this.h/2,0),e=new THREE.Euler(rx,yaw,rz,'YXZ');g.rotation.copy(e);g.position.add(c).sub(c.clone().applyEuler(e))}else g.rotation.y=yaw;
  let k=this._track(this.SC,t,.3,1);for(const e of this.E)if(t<e+.28)k*=ease.back(clamp((t-e)/.25))||.001;let sy=1;for(const[q,a]of this.Sp){const u=t-q;if(u>=0&&u<.9)sy-=a*Math.exp(-u*7)*Math.cos(u*19)}
  if(seg?.kind==='hop'&&!seg.spin){const u=(t-seg.t0)/(seg.t1-seg.t0);sy+=.12*Math.sin(u*PI)}
  g.scale.set(k*(2-sy)**.6,k*sy,k*(2-sy)**.6);
  if(this.kind!=='prop'){const P=this._poseAt(t),id=S.t+this.name.length*1.7;P.phase=id*(4+P.wag*5);P.hz+=s(id*1.3)*.02;if(this.kind==='biped'){P.aLz+=s(id*2)*.04;P.aRz+=s(id*2+.6)*.04;P.y+=0}
   if(seg&&(seg.kind==='walk')){const d=seg.from.distanceTo(p),f=d/STEP[this.kind]*PI,A=seg.run?1:.62;P.go=1;
     if(this.kind==='biped'){P.lLx+=s(f)*A;P.lRx-=s(f)*A;if(P.aLz<1&&P.aLx<1){P.aLx-=s(f)*A*.8;P.aRx+=s(f)*A*.8}P.y+=Math.abs(Math.cos(f))*.035*(1+A);P.bx+=seg.run?.2:.05;P.bz+=s(f)*.03}
     else if(this.kind==='quad'){if(seg.run){P.fl=s(f)*.95;P.fr=s(f+.5)*.95;P.bl=s(f+PI)*.9;P.br=s(f+PI+.5)*.9;P.pitch+=s(f+.8)*.13;P.y+=Math.max(0,s(f-.6))*.13;P.ear+=.5}else{P.fl=s(f)*A*.8;P.br=s(f+.35)*A*.8;P.fr=-P.fl;P.bl=-P.br;P.y+=Math.abs(Math.cos(f))*.018;P.hx+=s(f*2)*.03}P.tailUp+=.3}
     else if(this.kind==='blob'){P.y+=Math.abs(s(f))*.32;P.bz+=s(f)*.13}}
   else if(seg?.kind==='slide')P.go=1;else if(seg?.kind==='hop'){const u=(t-seg.t0)/(seg.t1-seg.t0);if(this.kind==='biped'){P.aLz=Math.max(P.aLz,1.5);P.aRz=Math.max(P.aRz,1.5);P.lLx+=.5;P.lRx-=.25}else if(this.kind==='quad'){P.fl=P.fr=lerp(1.2,.4,u);P.bl=P.br=lerp(-1.1,.2,u);P.pitch=lerp(.4,-.3,u);P.crouch=0}}
   // look
   let tgt=null,since=0;for(const[t0,w]of this.L)if(t>=t0){tgt=w;since=t0}let lx=0,ly=0;if(tgt){let q=tgt==='cam'?S.K.cam.position.clone():Array.isArray(tgt)?V(tgt):tgt.posAt(t).add(new THREE.Vector3(0,tgt.h*.65,0));q.sub(p).sub(new THREE.Vector3(0,this.h*.75,0));q.applyAxisAngle(new THREE.Vector3(0,1,0),-yaw);const z=Math.max(q.z,.35);const kk=ease.io(clamp((t-since)/.22));lx=clamp(Math.atan2(q.x,z),-1.1,1.1)*kk;ly=clamp(Math.atan2(q.y,Math.hypot(q.x,z)),-.8,.8)*kk;P.hy+=lx*.55;P.hx-=ly*.45}
   this.rig.pose(P);let m=MOODS.neutral;let mt=0;for(const[t0,n]of this.M)if(t>=t0){m=MOODS[n];mt=t0}const bt=(t+this.name.length*.83+this.name.charCodeAt(0)*.37)%3.3,bl=bt<.12||(t-mt>0&&t-mt<.07)?.12:1;
   const talk=S.talk.find(q=>q.a===this&&t>=q.t&&t<q.t+q.d);this.rig.face({brow:m.brow||0,open:m.open*bl,look:[clamp((m.look?.[0]||0)+lx*1.3,-1,1),clamp((m.look?.[1]||0)+ly*1.3,-1,1)],mw:m.mw,mh:talk?.4+Math.abs(s(t*17)*s(t*7.3))*1.5:m.mh})}
  if(this.Sv&&this.rig.set){if(this.rig.text!==undefined){let v=this.rig.text;for(const q of this.Sv)if(t>=q[0])v=q[1];this.rig.set(String(v))}else this.rig.set(this._track(this.Sv,t,0,this.rig.init||0))}
  g.updateMatrixWorld(true)}
 held(t){const q=this.Hd.find(q=>t>=q.t0&&t<q.t1);if(!q)return;const h=q.a.rig[q.hand==='mouth'?'mouth':q.hand==='L'?'handL':'hand'];const g=this.rig.g;g.rotation.set(0,q.a.rig.g.rotation.y,0);if(h)h.getWorldPosition(g.position);else g.position.copy(q.a.posAt(t)).add(new THREE.Vector3(0,q.a.h,0));g.position.add(q.off).y-=q.hand==='mouth'?this.h/2:.12;if(q.hand==='head')g.position.copy(q.a.posAt(t)).add(new THREE.Vector3(0,q.a.h,0)).add(q.off);g.updateMatrixWorld(true)}
}
const SHOT={wide:{d:LONG?9:10,h:2.4,at:.55},mid:{d:LONG?6:7,h:1.9,at:.55},close:{d:LONG?3.7:4.3,h:1.6,at:.68},face:{d:2.9,h:1.4,at:.78},low:{d:LONG?5:6.4,h:.5,at:.6},top:{d:LONG?6:7.5,h:6.5,at:.4}};
export function story(o){const caps=o.captions||[];const K=setup({env:.4,exposure:1.05,...o,captions:caps});const lights=buildSet(K,o.set||'plain',{...o.look,time:o.time});
 const S={K,scene:K.scene,lights,THREE,dur:o.dur,t:0,actors:[],emotes:[],talk:[],events:[],cams:[],FX:[],shakes:[],huds:[],lines:[],music:[],
  add(kind,a={}){const mk=CAST[kind]||PROPS[kind];if(!mk)throw Error('unknown character or prop '+kind+'. Use: '+Object.keys({...CAST,...PROPS}));const rig=mk(a);K.scene.add(rig.g);const A=new Actor(S,a.name||kind,rig,a);S.actors.push(A);return A},
  sfx(t,name,g=.5,pan=0,d){S.events.push({t:+t.toFixed(3),name,g,pan,d});return S},
  cap(t0,t1,str,x={}){S.caps.push({t0,t1,s:str,...x});return S},
  vo(t,text,x={}){S.lines.push({t,text,...x});return S}, // narration; {actor} moves that mouth
  song(style,t0=0,t1=o.dur,g=1){S.music.push({style,t0,t1,g});return S},
  cam(t,shot,on,d=0,x={}){S.cams.push({t,...SHOT[shot],on,dur:d,...x});return S},
  shake(t,a=.1,d=.4){S.shakes.push([t,a,d]);return S},
  fx(t,kind,at,n){S.FX.push(mkFX(K.scene,t,kind,at,n,S.FX.length));const m={confetti:'tada',sparkle:'sparkle',splash:'splash',smoke:'puff',dust:'puff',stars:'sparkle'}[kind];if(m)S.sfx(t,m,.4);return S},
  hud(f){S.huds.push(f);return S},each(f){(S.fns??=[]).push(f);return S},
  play(){S.cams.sort((a,b)=>a.t-b.t);window.SFX=S.events;window.LINES=S.lines.map(({actor,...l})=>l);window.MUSIC=S.music;window.CAPS=S.caps;window.META=o.meta||{};
   for(const l of S.lines)if(l.actor)S.talk.push({a:l.actor,t:l.t,d:l.d||(window.VO&&window.VO[l.text])||l.text.length/15});
   const eye=(c,t)=>{const on=c.on,p=Array.isArray(on)?V(on):on?on.posAt(c.follow===false?c.t:t):V([0,0,0]);const hy=on&&!Array.isArray(on)?on.h*c.at:0;p.y=p.y*(on&&!Array.isArray(on)?.6:1)+hy;const a=(c.side||0);const e=new THREE.Vector3(p.x+Math.sin(a)*c.d,Math.max(.25,p.y-hy*.35+c.h*.62),p.z+Math.cos(a)*c.d);if(LONG||c.y)p.y+=c.y||0;else p.y+=c.d*.045;return[e,p]};
   window.hud=(c,t,text)=>{for(const f of S.huds)f(c,t,text,S);for(const e of S.emotes){const u=t-e.t;if(u<0||u>e.d||!e.a.rig.g.visible)continue;const q=e.a.posAt(t);q.y+=e.a.h*1.13;q.project(K.cam);text(e.str,(q.x+1)*W/2,(1-q.y)*H/2-20-u*14,LONG?88:120,e.color||'#ffd23f',ease.back(clamp(u/.18))*(u>e.d-.12?clamp((e.d-u)/.12):1))}};
   window.DBG={K,S,THREE};K.expose(t=>{S.t=t;for(const a of S.actors)if(!a.Hd.length)a.update(t,S);for(const a of S.actors)if(a.Hd.length){a.update(t,S);a.held(t)}(S.fns||[]).forEach(f=>f(t,S));
    let c0=S.cams[0]||{...SHOT.mid,on:null,t:0,dur:0},pose=eye(c0,t);for(const c of S.cams.slice(1))if(t>=c.t){const n=eye(c,t);const k=c.dur?ease.io(clamp((t-c.t)/c.dur)):1;pose=[pose[0].lerp(n[0],k),pose[1].lerp(n[1],k)];c0=c}
    let sx=0,sy=0;for(const[q,a,d]of S.shakes)if(t>=q&&t<q+d){const z=shake(t,a*(1-(t-q)/d),58);sx+=z[0];sy+=z[1]}
    const push=1-.02*clamp((t-c0.t)/4);const e=pose[1].clone().add(pose[0].clone().sub(pose[1]).multiplyScalar(push));K.cam.position.set(e.x+sx,e.y+sy,e.z);K.cam.lookAt(pose[1].x+sx,pose[1].y+sy,pose[1].z);K.cam.updateMatrixWorld();lights.key.target.position.set(pose[1].x,0,pose[1].z);lights.key.position.set(pose[1].x-4.5,8.5,pose[1].z+7.5);
    for(const f of S.FX)f(t)})}};
 S.caps=caps;return S}
const FXK={confetti:{n:90,c:['#ffd23f','#ff6b5a','#5ff0a0','#6ab8ff','#ffffff'],v:5,up:5,g:7,life:2.4,s:.07,box:1},sparkle:{n:26,c:['#fff3a8','#ffffff'],v:2.4,up:1,g:.6,life:.8,s:.06,glow:1},stars:{n:14,c:['#ffd23f'],v:3,up:1.5,g:2,life:.8,s:.09,glow:1},splash:{n:46,c:['#8fdcff','#ffffff'],v:2.6,up:4,g:10,life:.9,s:.08},smoke:{n:30,c:['#f4f1ff','#dcd8ee'],v:1.4,up:.9,g:-.4,life:1.1,s:.2},dust:{n:18,c:['#e6dcc8','#f7f0e2'],v:1.7,up:.5,g:.3,life:.6,s:.12},bubbles:{n:18,c:['#e6fbff'],v:.5,up:1.6,g:-.3,life:2.2,s:.07}};
function mkFX(scene,t0,kind,at,n,seed){const F=FXK[kind];if(!F)throw Error('unknown effect '+kind+'. Use: '+Object.keys(FXK));n=n||F.n;const m=new THREE.InstancedMesh(F.box?new THREE.BoxGeometry(1.5,2,.2):new THREE.SphereGeometry(1,12,9),F.glow?new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}):mat('#fff',{roughness:.8}),n);m.frustumCulled=false;m.castShadow=false;scene.add(m);const R=rng(seed*77+5),P=[...Array(n)].map((_,i)=>{m.setColorAt(i,new THREE.Color(F.c[i%F.c.length]));const a=R()*6.28;return[Math.cos(a)*(.3+R()),.3+R(),Math.sin(a)*(.3+R())*.7,.5+R(),R()*6]});const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();
 return t=>{const k=t-t0;m.visible=k>0&&k<F.life;if(!m.visible)return;const o=Array.isArray(at)?V(at):at.posAt(t0).add(new THREE.Vector3(0,at.h*.5,0));P.forEach((p,i)=>{const dr=(1-Math.exp(-k*2.2))/2.2;const s=F.s*p[3]*Math.min(1,k*14)*(1-(k/F.life)**2);Q.setFromEuler(E.set(k*7*p[0]+i,k*6*p[2],k*5+p[4]));M.compose(new THREE.Vector3(o.x+p[0]*F.v*dr,Math.max(.03,o.y+p[1]*F.up*k*(F.g>0?1:.7)-F.g*k*k/2*(F.box?.45:1)),o.z+p[2]*F.v*dr),Q,new THREE.Vector3(s,s,s));m.setMatrixAt(i,M)});m.instanceMatrix.needsUpdate=true}}
export {CAST,PROPS,kf,clamp,lerp,ease,rng,THREE,mat,mesh,sph,W,H,LONG};
