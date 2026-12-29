import {THREE,setup,mat,mesh,sph,kf,clamp,lerp,ease,blink,W} from './common.js';import {V} from './animals.js';import {seg,shots,puffs,glow} from './kit.js';
import {water,sand,brain,branch,tubes,fan,kelp,bubbles,school,pearl,cup,octopus} from './reef.js';
const K=setup({dur:36.5,env:.42,exposure:.92,captions:[{t0:0,t1:2.2,s:'Keep your eye\non the *pearl*'},{t0:2.4,t1:3.9,s:'Round *one*'},{t0:7.8,t1:11.4,s:'*Left, middle\nor right?*'},{t0:11.5,t1:13.6,s:'*RIGHT!*',size:140},{t0:14.1,t1:16.6,s:'Round *two*\n11 moves'},{t0:22.4,t1:26.0,s:'*Where* is it now?'},{t0:26.1,t1:27.3,s:'Not the middle'},{t0:27.5,t1:29.1,s:'*LEFT!*',size:140},{t0:29.4,t1:34.1,s:'The path it took'},{t0:34.3,t1:36.6,s:'How many did\nyou get? *0, 1 or 2*',size:92}]});
const{scene,cam,sun,c:ctx}=K;sun([-3,9,5],1.55,'#e8fbff',7);scene.add(new THREE.HemisphereLight('#bff2ff','#c9a56a',.45));const w=water(scene,{caust:.42});sand(scene).material.color.set('#e6c48e');
brain(scene,[-2.6,0,-2.1],.75,'#ff7f9d');branch(scene,[2.55,0,-2.4],2.0,'#ff6148');tubes(scene,[1.55,0,-3.4],'#a56bff',1.4);fan(scene,[-1.5,0,-3.6],'#ffb347',1.5);branch(scene,[-3.1,0,-3.2],1.6,'#ffcf4a',5);brain(scene,[3.1,0,-1.2],.45,'#6fd3a8');
const kp=kelp(scene,[[-3.4,0,-4.4,5],[-2.8,0,-5,6],[3.2,0,-4.6,5.5],[3.8,0,-4,4]]),bb=bubbles(scene,24,[-3,3,-5,-1]),sc=school(scene,11,'#ffd23f'),sc2=school(scene,8,'#ff8fc0',7);
const oct=octopus(scene,{s:1.12});const cups=[0,1,2].map(()=>cup(scene,'#ff9a7a',.5)),P=pearl(scene,.19);P.gl.scale.setScalar(.62);
const X=[-1.13,0,1.13],Z=1.15;const R1=[[1,2],[0,1],[1,2],[0,2],[0,1],[0,2]],R2=[[1,2],[0,1],[0,2],[0,1],[1,2],[0,2],[0,1],[1,2],[0,2],[1,2],[0,1]];
const order=(st,L,n)=>{const s=st.slice();for(let i=0;i<n;i++){const[a,b]=L[i];[s[a],s[b]]=[s[b],s[a]]}return s};// s[slot]=cup id
const S0=[0,1,2],S1=order(S0,R1,6),S2=order(S1,R2,11);// pearl is under cup 1
window.CHECK=[S1.indexOf(1),S2.indexOf(1)];
function place(st,L,t0,d,t){const q=(t-t0)/d,n=clamp(Math.floor(q),0,L.length),u=t<t0?0:n>=L.length?0:clamp((q-n-.12)/.86);const s=order(st,L,n);const pos=[];s.forEach((id,sl)=>pos[id]=[X[sl],0,Z]);let act=null;if(t>=t0&&n<L.length){const[a,b]=L[n];const k=ease.io(u);const c=(X[a]+X[b])/2,r=(X[b]-X[a])/2,A=Math.PI*k;pos[s[a]]=[c-r*Math.cos(A),0,Z+Math.sin(A)*.62*(n%2?-1:1)];pos[s[b]]=[c+r*Math.cos(A),0,Z-Math.sin(A)*.62*(n%2?-1:1)];act=[s[a],s[b]]}return{pos,act,n,s}}
const lift=(t,L)=>Math.max(...L.map(([a,b,h=.85])=>seg(t,a,a+.28,'back')*(1-seg(t,b,b+.3,'in'))*h),0);
const trailM=new THREE.MeshBasicMaterial({color:'#ffe14d',transparent:true,opacity:.95,fog:false,toneMapped:false});const TN=150,trail=[...Array(TN)].map(()=>{const m=mesh(new THREE.SphereGeometry(.06,8,6),trailM,null,scene);m.castShadow=false;return m});const RT0=29.6,RD=.385;
const pf=puffs(scene,[{t:11.5,p:[X[2],.3,Z+.2],n:14,v:1,up:1.6,g:2},{t:27.5,p:[X[0],.3,Z+.2],n:16,v:1,up:1.7,g:2}],'#fff0b0',{r:.045});
let tipL=null;window.hud=(c,t,text)=>{const cd=(a)=>{const u=t-a;if(u<0||u>=2.4)return;const n=3-Math.floor(u/.8),f=u%.8/.8;c.save();c.translate(W/2,1585);c.fillStyle='rgba(14,20,50,.55)';c.beginPath();c.arc(0,0,122,0,7);c.fill();c.lineWidth=20;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(0,0,122,0,7);c.stroke();c.strokeStyle='#ffd23f';c.beginPath();c.arc(0,0,122,-Math.PI/2,-Math.PI/2+6.283*(1-u/2.4));c.stroke();c.restore();text(''+n,W/2,1592,150,'#fff',1+.25*(1-ease.out(clamp(f*3))))};cd(9.0);cd(23.6);
  if((t>7.9&&t<11.4)||(t>22.4&&t<26))['L','M','R'].forEach((s,i)=>{const p=V(X[i],.22,Z+.5).project(cam);text(s,(p.x+1)*540,(1-p.y)*960,92,'#fff')})};
K.expose(t=>{w(t);kp(t);bb(t);sc(t,[-5,3.6,-4]);sc2(t,[4.5,2.8,-3.4],-1,.4);
  let st,rp=false;if(t<14.4)st=place(S0,R1,3.7,.64,t);else if(t<29.5)st=place(S1,R2,16.6,.5,t);else{st=place(S1,R2,RT0,RD,t);rp=true}
  const pos=st.pos;const L=[[],[[0,1.1,1.0],[11.5,14.0],[27.4,29.3]],[]];const idM=S2[1],idA=S1[0],idB=S1[1];if(idM!==1)L[idM].push([26.0,27.0]);const l=[0,1,2].map(i=>t<.3&&i===1?1.0*(1-seg(t,1.1,1.4,'in')):lift(t,L[i].length?L[i]:[[99,99]]));
  l[1]=t<1.5?1.0*(1-seg(t,1.05,1.4,'in')):lift(t,[[11.5,14.0],[27.4,29.3]]);if(t>12.4&&t<14)[0,2].forEach(i=>l[i]=lift(t,[[12.4,13.7,.6]]));if(t>34.2){}
  cups.forEach((c,i)=>{const p=pos[i];c.position.set(p[0],.01+l[i],p[2]-l[i]*.25);const h=clamp(l[i]);c.rotation.x=-h*.35;const pre=(t>3.3&&t<3.7)||(t>16.2&&t<16.6);c.rotation.z=pre?Math.sin(t*40)*.03:0;c.material.emissive.set(rp&&i===1&&t<34.3?'#ff9d00':'#000');c.material.emissiveIntensity=rp?.55:0;const j=(t>9&&t<11.4||t>23.6&&t<26)?Math.max(0,Math.sin(t*3.9+i*2))**8*.04:0;c.position.y+=j});
  const pp=pos[1];P.visible=l[1]>.02;P.position.set(pp[0],.19,pp[2]);P.gl.material.opacity=.5+.2*Math.sin(t*5);
  if(rp&&t>34.2){P.visible=true;const k=seg(t,34.2,34.8);const h=[0,2.62+Math.sin(t*2)*.045,-.9];P.position.set(lerp(pp[0],h[0],k),lerp(.19,h[1],k)+Math.sin(k*Math.PI)*.6,lerp(pp[2],h[2],k));l[1]=.6*(1-seg(t,34.7,35))*seg(t,34.1,34.25);cups[1].position.y=.01+l[1]}
  // trail
  trail.forEach((m,i)=>{const tt=RT0+i/TN*RD*11;m.visible=rp&&t>tt&&t<34.9;if(m.visible){const q=place(S1,R2,RT0,RD,tt).pos[1];m.position.set(q[0],.72,q[2]);const age=(t-tt);m.scale.setScalar(clamp(1.4-age*.35,.35,1.4)*(1-seg(t,34.4,34.9)))}});
  // arms: tips ride on the two moving cups
  const top=i=>[cups[i].position.x,cups[i].position.y+.6,cups[i].position.z-.03];const list=t<29.5&&t>14.4?R2:t>=29.5?R2:R1,t0=t<14.4?3.7:t<29.5?16.6:RT0,d=t<14.4?.64:t<29.5?.5:RD,base=t<14.4?S0:S1;
  const who=n=>{if(n<0)return[base[0],base[2]];const s=order(base,list,n);const[a,b]=list[Math.min(n,list.length-1)];return n>=list.length?null:[s[a],s[b]]};let A7,A0;const n=Math.floor((t-t0)/d);
  if(t>t0&&n<list.length){const cur=who(n),pr=n>0?who(n-1):[base[0],base[2]];const k=ease.io(clamp(((t-t0)/d-n)/.16));const mix=(a,b)=>{const x=top(a),y=top(b);return x.map((v,i)=>lerp(v,y[i],k)+(i===1?Math.sin(k*Math.PI)*.12:0))};A7=mix(pr[0],cur[0]);A0=mix(pr[1],cur[1])}
  else if(t<1.6){A7=top(1)}else if((t>11.3&&t<14.1)){A0=top(S1[2]);if(t>12.3)A7=top(S1[0])}else if(t>25.8&&t<27.2){A0=top(S2[1])}else if(t>27.2&&t<29.5){A7=top(S2[0]);}else if((t>=1.6&&t<3.7)||(t>14.1&&t<16.6)){const k=seg(t,t<4?3.1:15.9,t<4?3.6:16.4);const s=t<4?S0:S1;const up=[[-1.5,1.9+Math.sin(t*5)*.12,.2],[1.5,1.9+Math.cos(t*5)*.12,.2]];A7=up[0].map((v,i)=>lerp(v,top(s[0])[i],k));A0=up[1].map((v,i)=>lerp(v,top(s[2])[i],k))}
  else if(t>34.6){A7=[-1.4,2.2+Math.sin(t*9)*.2,.2];A0=[1.4,2.2+Math.cos(t*9)*.2,.2]}
  const busy=n>=0&&n<list.length&&t>t0;const lk=busy?[clamp((A7[0]+A0[0])*.5,-.8,.8),-.6]:t>7.8&&t<11.4||t>22.4&&t<26?[Math.sin(t*1.7)*.8,.15]:[0,-.3];
  oct.pose({pos:[0,0,-.75],t,open:busy?1:blink(t,.7),look:lk,tilt:t>7.8&&t<11.4||t>22.4&&t<26?-.22:0,squint:t>22.4&&t<26?.3:0,arms:[A0||[1.7,.1,.15],0,0,0,0,0,0,A7||[-1.7,.1,.15]],hr:busy?Math.sin(t*9)*.03:0});
  pf(t);
  shots(cam,t,t<2.3?[[0,2.3,[0,2.2,7.2],[0,.95,.5],[0,2.6,8.2],[0,1.1,.3],40]]:t<14.4?[[2.3,3.4,[0,2.6,8.2],[0,1.1,.3],[0,3.2,9.1],[0,1.05,.3],40]]:t<29.4?[[16.6,22.1,[0,3.2,9.1],[0,1.05,.3],[0,3.4,8.8],[0,1.0,.4],40]]:t<34.2?[[29.4,30,[0,3.4,8.8],[0,1.0,.4],[0,4.9,8.0],[0,.7,.5],40]]:[[34.2,35.2,[0,4.9,8.0],[0,.7,.5],[0,2.4,9.0],[0,1.45,0],40]])});
