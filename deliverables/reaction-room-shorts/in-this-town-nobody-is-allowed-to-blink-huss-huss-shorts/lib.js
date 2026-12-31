// Original blocky characters and world for "In this town" stories.
import {THREE,setup,mat,mesh,box,sph,cyl,tex,clamp,lerp,ease,rng,W,H} from '../src/common.js';
export {THREE,mat,mesh,box,sph,cyl,tex,clamp,lerp,ease,rng,W,H};
const PI=Math.PI,s=Math.sin;
export function makeWorld(VO,{gap=.14}={}){
  const starts=[],durs=[];let t=.05;for(const[,d]of VO){starts.push(t);durs.push(d);t+=d+gap}
  const dur=Math.round((t+.15)*30)/30;
  const sfx=[],caps=[];
  VO.forEach(([text],i)=>{ // one to three words at a time
    const words=text.split(' '),groups=[];for(const w of words){const g=groups.at(-1);if(g&&(g+' '+w).length<=13&&!/[.,?]$/.test(g))groups[groups.length-1]=g+' '+w;else groups.push(w)}
    const total=groups.reduce((a,g)=>a+g.length+3,0);let at=starts[i];groups.forEach(g=>{const d=durs[i]*(g.length+3)/total;caps.push({t0:at,t1:at+d,s:g.replace(/[.,]$/,'').toUpperCase().replace(/\b(HUSS, HUSS, HUSS|HUSS, HUSS|HUSS|NOBODY|SKIP|ZERO|FELL|BROKE|NOTHING|LAVA|STELLA|GRACE|NORA|JUNE|WRAPPING PAPER|PRESENTS|CATCH|TRASH|FRIEND|DIFFERENT|MAKEUP|SANTA|BRUSH|WORLD|FACES|BODIES|GRUMPY|GERTIE|FOREVER|SQUISHIES|SQUISHY|CRUNCHY|HUMAN|HERMIT|AVA|LILY|MIA|ZOE|CANDY|BROCCOLI|SHORTCUT|STAIRS|LAUGH|OPPOSITE|BACKWARDS|FORWARDS|SIDEWAYS|GRAVITY|FLOATS|THREE|FIFTY|NINETY|NINE|SIX|COLLAPSED|ALL|BUTTON|POOPED|POOP|SMELLY|TOILET|FRUITS|ONION|LEMON|LIME|OIL|CRIES|CRY|LOVES|LOVED|EVEN|HAPPY|ENERGY|POWER|GROUNDED|UNGROUNDED|SEVENTEENTH|HUNDRED|FLYING|TOOT|JAIL|BEANS|POLICE|LAW|MAYOR|TENT|HISTORY|EVERYWHERE|PIXELS|PIXEL|BABY|THROWN|WHAT|BIN|PARENTS|BOOM|PAJAMAS|TOYS|SKY|ROOM|DAD|BLINK|BLINKED|WHISPER|LOUD|BALLOON|UPSIDE|CROOKED|FLAT|GRAY|ONE|SAME|NAP)\b/,'*$1*'),y:1330,size:112});at+=d})});
  const K=setup({dur,captions:caps,env:.28,exposure:.9,lod:false});
  const S=K.scene;
  S.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3d8ee8');g.addColorStop(.75,'#bfe4ff');g.addColorStop(1,'#e9f6ff');c.fillStyle=g;c.fillRect(0,0,w,h)});
  S.add(new THREE.HemisphereLight('#dff0ff','#4a6a3a',.55));
  const sun=K.sun([8,16,10],2.1,'#fff0d0',16);
  const look=(p,at,fov=45)=>{K.cam.position.set(...p);if(K.cam.fov!==fov){K.cam.fov=fov;K.cam.updateProjectionMatrix()}K.cam.lookAt(...at);sun.position.set(at[0]+8,at[1]+16,at[2]+10);sun.target.position.set(...at);sun.target.updateMatrixWorld()};
  return{K,S,starts,durs,dur,sfx,caps,look,snd:(t,name,g=.5,d)=>sfx.push({t:+t.toFixed(3),name,g,pan:0,d})};
}
const M={};export const m=(c,o)=>o?mat(c,o):(M[c]??=mat(c,{roughness:.5}));
const faces={};function faceTex(k){return faces[k]??=tex(256,256,(c)=>{c.strokeStyle=c.fillStyle='#17131f';c.lineCap='round';c.lineWidth=13;
  const eye=(x,r=17,ry=24)=>{c.beginPath();c.ellipse(x,104,r,ry,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+5,95,6,0,7);c.fill();c.fillStyle='#17131f'};
  const line=(a,b,d,e)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};
  if(k==='happy'){eye(82);eye(174);c.beginPath();c.arc(128,150,48,.2,PI-.2);c.stroke()}
  else if(k==='flat'){eye(82,14,18);eye(174,14,18);line(95,180,161,180)}
  else if(k==='shock'){eye(82,22,30);eye(174,22,30);c.beginPath();c.ellipse(128,184,24,32,0,0,7);c.fill()}
  else if(k==='sad'){eye(82);eye(174);c.beginPath();c.arc(128,215,45,PI+.35,2*PI-.35);c.stroke();line(58,70,100,54);line(198,70,156,54)}
  else if(k==='grit'){eye(82,15,19);eye(174,15,19);line(56,58,108,78);line(200,58,148,78);c.lineWidth=10;c.strokeRect(92,166,72,28);line(128,166,128,194)}
  else if(k==='smug'){line(62,108,104,108);line(152,108,194,108);c.beginPath();c.arc(146,152,38,.15,PI*.7);c.stroke()}})}
export function avatar(S,{skin='#f2c58f',shirt='#e2483d',pants='#2b3a67',hair='#3a2618',style='flat',scale=1}={}){
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);S.add(g);
  const hip=new THREE.Group();hip.position.y=.9;body.add(hip);
  const limb=(x,y,w,h,c,parent,tip)=>{const p=new THREE.Group();p.position.set(x,y,0);parent.add(p);box(w,h,w*1.05,.05,m(c),[0,-h/2,0],p);if(tip)box(w*1.03,h*.3,w*1.09,.04,m(tip),[0,-h*.86,0],p);return p};
  const lL=limb(-.23,0,.42,.9,pants,hip,'#22222a'),lR=limb(.23,0,.42,.9,pants,hip,'#22222a');
  box(.96,.98,.5,.07,m(shirt),[0,.49,0],hip);
  const aL=limb(-.68,.95,.36,.92,shirt,hip,skin),aR=limb(.68,.95,.36,.92,shirt,hip,skin);
  const head=new THREE.Group();head.position.y=.98;hip.add(head);
  box(.72,.68,.68,.17,m(skin),[0,.36,0],head);
  const fm=new THREE.MeshBasicMaterial({map:faceTex('happy'),transparent:true,toneMapped:false});const f=mesh(new THREE.PlaneGeometry(.6,.6),fm,[0,.34,.345],head);f.castShadow=f.receiveShadow=false;
  const hm=m(hair);if(style!=='bald'){box(.8,.24,.76,.09,hm,[0,.72,-.01],head);box(.8,.5,.18,.07,hm,[0,.45,-.34],head)}
  if(style==='cap'){box(.82,.2,.78,.08,m(shirt),[0,.8,0],head);box(.5,.07,.34,.03,m(shirt),[0,.72,.47],head)}
  if(style==='long')box(.86,.9,.22,.09,hm,[0,.2,-.36],head);
  if(style==='spike')for(let i=-2;i<=2;i++)box(.13,.3,.3,.03,hm,[i*.15,.9,0],head).rotation.z=-i*.2;
  if(style==='tophat'){cyl(.3,.3,.55,m('#1d1d24'),[0,1.08,0],head);cyl(.52,.52,.07,m('#1d1d24'),[0,.83,0],head)}
  if(style==='bow'){box(.86,.95,.22,.09,hm,[0,.18,-.36],head);for(const k of[-.17,.17])box(.3,.2,.12,.05,m('#ff4fa0'),[k,.9,.12],head).rotation.z=k*2;box(.12,.12,.14,.04,m('#d92e7f'),[0,.88,.13],head)}
  g.scale.setScalar(scale);g.visible=false;
  return{g,face:'happy',
    set(x,y,z,{ry=0,pose='idle',t=0,face='happy',rx=0,rz=0}={}){g.visible=true;g.position.set(x,y,z);g.rotation.set(rx,ry,rz,'YXZ');
      if(fm.map!==faceTex(face))fm.map=faceTex(face);
      let L=0,R=0,aLx=0,aRx=0,aLz=-.04,aRz=.04,by=0,hx=0,hy=0,tilt=0;
      if(pose==='idle'){by=s(t*3)*.015;aLx=s(t*2)*.05;aRx=-aLx}
      if(pose==='walk'){L=s(t*11)*.75;R=-L;aLx=-L;aRx=L;by=Math.abs(s(t*11))*.06}
      if(pose==='jump'){aLx=aRx=-2.9;L=.55;R=-.3}
      if(pose==='fall'){aLx=-2.7+s(t*25)*.5;aRx=-2.7-s(t*25)*.5;aLz=-.5;aRz=.5;L=s(t*22)*.6;R=-L}
      if(pose==='cheer'){aLz=-2.6-s(t*15)*.2;aRz=2.6+s(t*15)*.2;by=Math.abs(s(t*8))*.28}
      if(pose==='dance'){aLz=-1.6-s(t*9)*1.1;aRz=1.6-s(t*9)*1.1;by=Math.abs(s(t*9))*.14;tilt=s(t*9)*.16;L=s(t*9)*.25;R=-L}
      if(pose==='press'){aRx=-1.5+Math.abs(s(t*9))*.5;hx=.1}
      if(pose==='sad'){hx=.45;tilt=0;by=-.03}
      if(pose==='think'){aRx=-2.35;aRz=-.45}
      if(pose==='teach'){aRz=1.7+s(t*5)*.25;aLx=-.4}
      if(pose==='tired'){hx=.3;aLx=aRx=-.35+s(t*9)*.12;by=s(t*9)*.05;hip.rotation.x=.22}else hip.rotation.x=0;
      lL.rotation.x=L;lR.rotation.x=R;aL.rotation.set(aLx,0,aLz);aR.rotation.set(aRx,0,aRz);body.position.y=by;body.rotation.z=tilt;head.rotation.set(hx,hy,0)}};
}
// studded ground tile
export function ground(S,x,z,w,d,color='#5bb852',top=0){const g=new THREE.Group();S.add(g);box(w,.8,d,.06,m(color),[x,top-.4,z],g);
  const nx=Math.floor(w/1.1),nz=Math.floor(d/1.1),im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.26,.26,.1,16),m(color),nx*nz),o=new THREE.Object3D();let i=0;for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){o.position.set(x-w/2+(a+.5)*w/nx,top+.04,z-d/2+(b+.5)*d/nz);o.updateMatrix();im.setMatrixAt(i++,o.matrix)}im.receiveShadow=true;g.add(im);return g}
export function house(S,x,z,c,roof,h=3){const g=new THREE.Group();S.add(g);box(3,h,2.6,.08,m(c),[x,h/2,z],g);box(3.4,.5,3,.08,m(roof),[x,h+.25,z],g);box(2.4,.45,2.2,.08,m(roof),[x,h+.72,z],g);box(.8,1.4,.1,.03,m('#6b4226'),[x,.7,z+1.32],g);for(const k of[-.95,.95])box(.6,.6,.08,.03,m('#bfe9ff'),[x+k,h*.65,z+1.32],g);return g}
export function tree(S,x,z){const g=new THREE.Group();S.add(g);box(.45,1.6,.45,.05,m('#7a4f2b'),[x,.8,z],g);box(1.8,1.3,1.8,.15,m('#2f8f3e'),[x,2.1,z],g);box(1.1,.9,1.1,.15,m('#3aa54a'),[x,3,z],g);return g}
export function skyline(S,x0,z){const R=rng(x0*7+3);const C=['#f2b441','#e76f51','#5aa9e6','#9b6bdf','#ef8fb0','#f4f1de'];for(let i=-3;i<=3;i++){house(S,x0+i*4.2,z-R()*2,C[(i+9)%6],C[(i+11)%6],2.4+R()*2.4)}}
export function pedestalButton(S,x,y,z,label='SKIP'){const g=new THREE.Group();g.position.set(x,y,z);S.add(g);box(1.1,.8,1.1,.08,m('#3b3f52'),[0,.4,0],g);const top=cyl(.45,.48,.28,m('#f0342c'),[0,.93,0],g);
  const sign=mesh(new THREE.PlaneGeometry(.95,.42),new THREE.MeshBasicMaterial({map:tex(256,112,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#1b1b26';c.font='80px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(label,w/2,h/2+4)}),toneMapped:false}),[0,.42,.56],g);
  return{g,press(k){top.position.y=.93-.13*k}}}
export function poop(S,size=1,eyes=true){const g=new THREE.Group();S.add(g);const c=m('#7a4a1e',{color:'#7a4a1e',roughness:.35});const hi=m('#8d5a28',{roughness:.3});
  [[.62,.26,.22],[.45,.23,.54],[.29,.2,.83]].forEach(([r,h,y],i)=>{const a=sph(r,i%2?hi:c,[0,y,0],g);a.scale.y=h/r*1.05});const tip=mesh(new THREE.ConeGeometry(.17,.34,24),hi,[.05,1.08,0],g);tip.rotation.z=-.35;
  if(eyes)for(const k of[-.16,.16]){sph(.11,m('#ffffff'),[k,.6,.4],g);sph(.055,m('#17131f'),[k,.6,.5],g)}g.scale.setScalar(size);return g}
export const confetti=(S,n=220,seed=4)=>{const R=rng(seed),C=['#ff4d6d','#ffd23f','#3ec1d3','#7ae582','#b388ff'],P=[];const g=new THREE.Group();S.add(g);for(let i=0;i<n;i++){const p=box(.14,.02,.09,.005,m(C[i%5]),[0,0,0],g);p.castShadow=false;P.push([p,R()*10-5,R()*9,R()*6-3,R()*6,1+R()*2])}
  return{g,at(x,y,z,t){g.visible=true;for(const[p,a,b,c,ph,v]of P){p.position.set(x+a+s(t*2+ph)*.3,y+((b-t*v)%9+9)%9,z+c);p.rotation.set(t*v*3+ph,ph,t*4)}}}};
export function finish(W0,VO,meta,music,draw,hud){const{K,starts,durs,dur,sfx,caps}=W0;window.SFX=sfx;window.LINES=VO.map(([text],i)=>({t:starts[i],text,voice:'am_michael',speed:meta.speed||1.18}));window.MUSIC=music;window.CAPS=caps;window.META=meta;
  K.expose(t=>{let i=0;while(i<starts.length-1&&t>=starts[i+1])i++;const end=i<starts.length-1?starts[i+1]:dur,lt=t-starts[i];window.__shot={i,u:clamp(lt/(end-starts[i])),lt,t};draw(window.__shot)});
  if(hud)window.hud=(c,t,text)=>hud(c,t,text,window.__shot)}
export function tag(K,c,text,a,str,color='#fff',size=84){if(!a.g.visible)return;const p=a.g.position.clone();p.y+=3.15*a.g.scale.x;p.project(K.cam);if(p.z<1)text(str,(p.x+1)*W/2,(1-p.y)*H/2,size,color)}
