import {THREE,V,scene7,sfx,music,seg,countdown,ticks,mat,mesh,sph,box,cyl,kf,clamp,lerp,ease,rng,shake,tex,confetti,Poly} from './kit7.js';
import TL from '../tl/doors.json';
const K=scene7(TL,{env:.34,exposure:.98}),{scene,cam,sun,T,E}=K;
scene.background=new THREE.Color('#1d3a5f');const key=sun([-4,7,12],2.1,'#fff2dc',7);scene.add(new THREE.HemisphereLight('#e6f3ff','#3c4d7a',.42));
const tile=tex(1024,2048,(c,w,h)=>{c.fillStyle='#2b5480';c.fillRect(0,0,w,h);const R=rng(4);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){const v=R();c.fillStyle=`hsl(${206+v*8},${44+v*6}%,${37+v*5}%)`;c.beginPath();c.roundRect((x+(y%2)/2)*136+4,y*128+4,128,120,10);c.fill()}});
mesh(new THREE.PlaneGeometry(9,18),mat('#fff',{map:tile,roughness:.8}),[0,0,-.75],scene);
const FL=-4.05;box(9,.5,3,.05,mat('#c98f56',{roughness:.6}),[0,FL-.25,.4],scene);box(9,2,.3,.05,mat('#8d5d33'),[0,FL-1.4,1.8],scene);
const COL=['#ff4b4b','#ffc61a','#35c759'],X=[-2,0,2],WL=1.62;
const water=mat('#0a8cf5',{roughness:.12,emissive:'#0560d8',emissiveIntensity:.5});
const glassM=(c,o=.3)=>new THREE.MeshPhysicalMaterial({color:c,transparent:true,opacity:o,roughness:.05,metalness:0,depthWrite:false,side:THREE.DoubleSide});
// source tank
const src=new THREE.Group();scene.add(src);const g0=box(2.5,1.25,.8,.06,glassM('#dff3ff',.22),[-.3,1.3,0],scene);g0.castShadow=false;const met=mat('#dfe6f2',{metalness:.6,roughness:.3});
box(2.62,.1,.92,.03,met,[-.3,.68,0],scene);box(2.62,.08,.92,.03,met,[-.3,1.96,0],scene);for(const k of[-1,1])box(.08,1.3,.08,.02,met,[-.3+k*1.27,1.3,.4],scene);
const srcW=box(2.42,1,.7,.03,water,[-.3,1.2,0],scene);srcW.castShadow=false;
// pipes: every route starts at the same tap under the tank
const r=.115,S=[-.3,.62,0],J=[-.3,.36,0];
const serp=[S,J,[-1.25,.36,0],[-1.25,.1,0]];{const xs=[1.0,-1.25];let y=.1;for(let i=0;i<4;i++){serp.push([xs[i%2],y,0]);y-=.27;if(i<3)serp.push([xs[i%2],y,0])}}
const last=serp[serp.length-1];serp.push([-1.25,-1.1,0],[0,-1.1,0],[0,-1.42,0]);
const PATH=[new Poly([S,J,[X[0],.36,0],[X[0],-1.42,0]]),new Poly(serp,.13),new Poly([S,J,[1.45,.36,0],[1.45,2.35,0],[2.45,2.35,0],[2.45,-.95,0],[X[2],-.95,0],[X[2],-1.42,0]])];
const P=PATH.map((p,i)=>{const z=[.06,.16,.0][i],g=new THREE.Group();g.position.z=z;scene.add(g);const n=Math.round(p.len*26);
 const o=mesh(new THREE.TubeGeometry(p,n,r,16),glassM(COL[i],.42),null,g);o.castShadow=true;o.receiveShadow=false;o.renderOrder=2;
 const w=mesh(new THREE.TubeGeometry(p,n,r*.72,12),water,null,g);w.castShadow=false;const tip=sph(r*.72,water,null,g);tip.castShadow=false;
 for(let s=.35;s<p.len;s+=1.05){const c=mesh(new THREE.TorusGeometry(r*1.02,.022,8,24),mat(COL[i],{roughness:.3}),p.getPoint(s/p.len).toArray(),g);const d=p.getPoint(Math.min(1,(s+.01)/p.len)).sub(p.getPoint(s/p.len));c.quaternion.setFromUnitVectors(V(0,0,1),d.normalize())}
 return{p,n,w,tip,g,set(l){l=clamp(l,0,p.len);w.visible=tip.visible=l>.02;w.geometry.setDrawRange(0,Math.floor(l/p.len*n)*12*6);tip.position.copy(p.getPoint(Math.floor(l/p.len*n)/n))}}});
// valves: a handle in line with the pipe is open, crossways is shut
const VP=[[X[0],-.25],[-1.25,-.905],[1.45,1.0]];
VP.forEach(([x,y],i)=>{const g=new THREE.Group();g.position.set(x,y,[.06,.16,0][i]);scene.add(g);const b=cyl(.17,.17,.3,met,null,g);cyl(.075,.075,.2,met,[0,0,.2],g).rotation.x=Math.PI/2;const h=box(.13,.62,.07,.03,mat('#ff7b1c',{roughness:.3}),null,g);const pv=new THREE.Group();pv.position.set(0,0,.31);g.add(pv);pv.add(h);h.position.y=.2;if(i===0)pv.rotation.z=-Math.PI/2;if(i===1){b.scale.y=.8;h.scale.y=.75}});
// doors with a measuring tank above each
const DOOR=X.map((x,i)=>{const g=new THREE.Group();g.position.set(x,0,0);scene.add(g);const tk=box(1.25,.72,.62,.05,glassM('#e8f6ff',.24),[0,-1.72,.2],g);tk.castShadow=false;box(1.33,.07,.7,.02,met,[0,-2.1,.2],g);
 const w=box(1.17,.62,.54,.03,water,[0,-1.75,.2],g);w.castShadow=false;
 const fr=mat('#f5efe2',{roughness:.5});for(const k of[-1,1])box(.14,1.95,.3,.03,fr,[k*.64,FL+.93,.1],g);box(1.42,.14,.3,.03,fr,[0,FL+1.86,.1],g);
 const ins=mesh(new THREE.PlaneGeometry(1.16,1.8),new THREE.MeshBasicMaterial({color:i===1?'#fff0a8':'#10203a'}),[0,FL+.9,-.05],g);
 const hin=new THREE.Group();hin.position.set(-.56,FL+.9,.14);g.add(hin);const dm=mat(COL[i],{roughness:.4});box(1.12,1.78,.1,.03,dm,[.56,0,0],hin);const dk=mat(new THREE.Color(COL[i]).multiplyScalar(.72),{roughness:.5});for(const y of[-.42,.42])box(.8,.62,.05,.03,dk,[.56,y,.05],hin);sph(.075,mat('#ffe9a8',{metalness:.8,roughness:.25}),[1.0,0,.12],hin);
 return{g,w,hin}});
const fl=mesh(new THREE.PlaneGeometry(1.3,.05),new THREE.MeshBasicMaterial({color:'#fff'}),null,scene);fl.visible=false;
// duck
const duck=new THREE.Group();scene.add(duck);{const y=mat('#ffd21f',{roughness:.25});const b=sph(.34,y,[0,.27,0],duck);b.scale.set(1,.78,1.2);sph(.24,y,[0,.66,.18],duck);const k=sph(.11,mat('#ff7a1c'),[0,.62,.42],duck);k.scale.set(1.2,.5,1);for(const q of[-1,1]){sph(.045,mat('#15151d',{roughness:.1}),[q*.11,.73,.37],duck);const w=sph(.2,y,[q*.31,.3,-.05],duck);w.scale.set(.35,.6,1)}const tl=mesh(new THREE.ConeGeometry(.12,.25,16),y,[0,.4,-.4],duck);tl.rotation.x=-.9}
const light=new THREE.PointLight('#ffe58a',0,6,1.4);light.position.set(0,FL+1,.9);scene.add(light);
const conf=confetti(scene);
// flow timing
const on=T.on+.35,full=T.win-.05,arr=full-1.55,blueL=PATH[2],topS=(()=>{for(let s=0;s<blueL.len;s+=.01)if(blueL.getPoint(s/blueL.len).y>WL-.06&&s>2)return s})(),redS=(()=>{for(let s=0;s<PATH[0].len;s+=.01){const q=PATH[0].getPoint(s/PATH[0].len);if(q.y<-.14)return s}})();
const flow=t=>[Math.min(redS,(t-on)*2.0),kf(t,[[on,0],[arr,PATH[1].len,'lin']]),t<on?0:topS*(1-Math.exp(-(t-on)*1.25))/(1-Math.exp(-(T.bs+.9-on)*1.25))];
music('think',0,T.lock,.8);music('tense',T.lock,T.on,.9);music('run',T.on,T.win,.9);music('win',T.win,T.win+1.9,1);music('think',T.why,TL.dur,.8);
['red','yel','blu'].forEach((k,i)=>sfx(T[k],'pop',.45,[-.5,0,.5][i],i));sfx(T.rule+.7,'bell',.25,0,880);sfx(T.lock,'thud',.5);ticks(E.lock+.1,3);
sfx(T.on+.3,'squeak',.4);sfx(on,'pour',.5,0,arr-on);sfx(on+redS/2,'clunk',.7,-.5);sfx(T.bs+.8,'droop',.4,.5);sfx(arr,'fill',.6,0,1.5);sfx(full,'bell',.5,0,1318);sfx(full+.1,'creak',.35);sfx(full+.15,'bell',.4,0,1568);sfx(full+.75,'quack',.6);sfx(T.why-.35,'whoosh',.5);sfx(T.why2-.05,'whoosh',.35,.4);sfx(T.why3-.1,'whoosh',.35,-.4);sfx(T.why3+1.1,'clunk',.6,-.4);sfx(T.end-.1,'whoosh',.35);sfx(E.end+.25,'quack',.6);
window.hud=(c,t,text)=>{const D=K.project;
 countdown(c,t,E.lock+.1,3,540,1610,text,100);
 const box2=(x0,y0,x1,y1,a,col='#ffd23f')=>{const[p,q]=D(V(x0,y1,.2)),[r2,s]=D(V(x1,y0,.2));c.save();c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=11;c.setLineDash([34,18]);c.lineDashOffset=-t*60;c.beginPath();c.roundRect(p,q,r2-p,s-q,26);c.stroke();c.restore()};
 if(t>T.red&&t<T.rule){const i=t<T.yel?0:t<T.blu?1:2,b=[[-2.32,-1.45,-1.6,.6],[-1.5,-1.4,1.25,.55],[1.2,-1.45,2.75,2.6]][i],a=clamp((t-[T.red,T.yel,T.blu][i])/.15);box2(...b,a,COL[i])}
 if(t>T.rule&&t<T.lock){const a=clamp((t-T.rule-.5)/.2);if(a>0)DOOR.forEach((d,i)=>{const[x,y]=D(V(X[i],-1.42,.5));c.save();c.globalAlpha=a;c.strokeStyle='#fff';c.lineWidth=7;c.setLineDash([16,10]);c.beginPath();c.moveTo(x-92,y);c.lineTo(x+92,y);c.stroke();c.restore();if(i===1)text('FULL',x,y+58,46,'#fff',a)})}
 if(t>T.why){const a=ease.io(seg(t,T.why+1.2,T.why+2));if(a>0&&t<T.why3-.1){const[x0,y]=D(V(-1.6,WL,.4)),[x1]=D(V(2.95,WL,.4));c.save();c.strokeStyle='#fff';c.lineWidth=9;c.setLineDash([26,16]);c.beginPath();c.moveTo(x0,y);c.lineTo(lerp(x0,x1,a),y);c.stroke();c.restore();if(a>.9)text('WATER LEVEL',...D(V(.05,WL-.42,.4)),44,'#fff',ease.back(clamp((t-T.why-2)/.25)))}
  if(t>T.why2&&t<T.why3-.1)box2(1.2,WL+.1,2.75,2.62,clamp((t-T.why2)/.2));if(t>T.why3+.7&&t<T.end-.1){box2(-2.35,-.55,-1.1,.05,clamp((t-T.why3-.7)/.2),'#ff5a5a');text('SHUT',...D(V(-1.7,-.85,.4)),66,'#ff7a7a',ease.back(clamp((t-T.why3-1.1)/.2)))}}
};
K.expose(t=>{
 const f=t<on?[0,0,0]:flow(t);P.forEach((p,i)=>p.set(f[i]));const used=clamp((t-on)/(full-on));srcW.scale.y=lerp(.96,.93,used);srcW.position.y=.72+srcW.scale.y/2;srcW.position.x=-.3;
 DOOR.forEach((d,i)=>{const k=i===1?seg(t,arr,full):0;d.w.visible=k>0;d.w.scale.y=Math.max(.02,k);d.w.position.y=-2.06+.31*k});
 const op=ease.back(seg(t,full+.05,full+.7));DOOR[1].hin.rotation.y=-op*1.9;light.intensity=op*9;
 const dz=ease.out(seg(t,full+.35,full+1.0));duck.visible=t>full+.2;duck.position.set(.12,FL+Math.abs(Math.sin(dz*9))*.12*(1-dz)+(t>E.end+.2?Math.abs(Math.sin((t-E.end-.2)*9))*.13*Math.max(0,1-(t-E.end-.2)):0),lerp(-.3,1.05,dz));duck.rotation.y=Math.sin(t*2.2)*.25;
 conf(t-full-.1,[0,-2.4,1.2]);
 const pos=kf(t,[[0,[0,-.1,13.2]],[1.1,[0,-.25,15]],[T.on,[0,0,15]],[T.win-.9,[0,0,14.6]],[T.win+.4,[0,-1.7,10.4]],[T.why-.4,[0,-1.7,10.2]],[T.why+.2,[.75,.75,10.6]],[T.why2,[.95,.9,10.2]],[T.why3-.1,[1.05,1,9.9]],[T.why3+.5,[-1.2,-.3,7.6]],[T.end-.1,[-1.2,-.3,7.3]],[T.end+.5,[0,-.25,14.6]],[TL.dur,[0,-.25,14.2]]]);
 const[sx,sy]=t>full&&t<full+.35?shake(t,.05,60):[0,0];cam.position.set(pos[0]*.8+sx,pos[1]+.25+sy,pos[2]);cam.lookAt(pos[0],pos[1],0);cam.fov=40;cam.updateProjectionMatrix();cam.updateMatrixWorld();
});
