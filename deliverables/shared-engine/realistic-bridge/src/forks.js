import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,rng,shake,bursts} from './common.js';import {kitchen} from './set.js';import {makeHand} from './hand.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:35,env:.45,exposure:1,captions:[
 {t0:0,t1:2.4,s:'*One* fork on\na toothpick?',size:112},
 {t0:2.8,t1:4.6,s:'Add a *second* fork',size:104},
 {t0:5.6,t1:9.6,s:'*Fall* or *float?*',size:120},
 {t0:10.4,t1:12.6,s:'It just\n*hangs there*',size:112},
 {t0:13.2,t1:15.2,s:'You can even\n*poke it*',size:112},
 {t0:17.4,t1:20.4,s:'Heavy handles\nreach *back*',size:104},
 {t0:21.0,t1:24.6,s:'Balance point hangs\n*below the rim*',size:92},
 {t0:25.2,t1:27.9,s:'Tip it, and gravity\n*swings it back*',size:92},
 {t0:28.4,t1:30.3,s:'The rest of\nthe toothpick?',size:104},
 {t0:30.7,t1:32.3,s:'*Not needed*',size:130},
 {t0:32.7,t1:35,s:'Now try it with\njust *one* fork',size:104}]});
const {scene,cam,sun,text}=K;kitchen(scene,{tileA:['#4f8f7a','#5b9c86','#45836f'],grout:'#dfe8df',counter:'#f0d9b4'});scene.background=new THREE.Color('#1f7a72');sun([-4,10,8],2.8,'#fff3df',7);scene.add(new THREE.HemisphereLight('#fff','#a8906c',.85));
// glass: the wall nearest the camera is where everything rests
const GR=.95,GH=2.35;const RI=GR-.05;const lat=(pts,m)=>mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),96),m,null,scene);
const wallR=y=>lerp(GR*.86,GR,y/GH);const gm=new THREE.MeshStandardMaterial({name:'glass',color:'#eefaff',transparent:true,opacity:.18,roughness:.03,depthWrite:false,side:THREE.DoubleSide});
{const o=[[0,0],[wallR(0)-.05,0],[wallR(0),.05]],i=[];for(let k=1;k<=16;k++)o.push([wallR(GH*k/16),GH*k/16]);o.push([GR+.0,GH+.03],[GR-.025,GH+.045],[RI,GH+.03]);for(let k=16;k>=1;k--)i.push([wallR(.2+(GH-.2)*k/16)-.05,.2+(GH-.2)*k/16]);const g=lat(o.concat(i,[[wallR(.2)-.09,.17],[0,.17]]),gm);g.castShadow=false;g.renderOrder=6;
const lq=new THREE.MeshStandardMaterial({name:'juice',color:'#ff4f93',transparent:true,opacity:.8,roughness:.1,depthWrite:false});const L=1.05;const w=lat([[0,.175],[wallR(.2)-.052,.21],[wallR(L)-.052,L],[0,L]],lq);w.castShadow=false;w.renderOrder=4}
const P=V(0,GH+.045,GR),steel=mat('#d5dce8',{name:'steel',metalness:.8,roughness:.22}),wood=mat('#e8c388',{name:'pick',roughness:.7});
const J=V(0,.13,.82),E=V(1.5,-.78,-.74);
function fork(sd){const g=new THREE.Group();const L=2.55;const m=steel.clone();for(const x of[-.12,-.04,.04,.12])cap(.022,.42,m,[x,L-.2,0],g);const h=box(.32,.2,.05,.025,m,[0,L-.52,0],g);const n=cap(.045,.7,m,[0,L-1.0,0],g);const s=new THREE.Shape();s.moveTo(-.05,1.3);s.quadraticCurveTo(-.17,.35,-.15,.08);s.quadraticCurveTo(0,-.08,.15,.08);s.quadraticCurveTo(.17,.35,.05,1.3);const hd=mesh(new THREE.ExtrudeGeometry(s,{depth:.045,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:3}),m,[0,0,-.022],g);
 const tip=V(-sd*.13,J.y+.02,J.z+.06),end=V(sd*E.x,E.y,E.z);const o=new THREE.Group();o.add(g);g.position.copy(end);g.quaternion.setFromUnitVectors(V(0,1,0),tip.clone().sub(end).normalize());g.rotateY(sd*.75);return{g:o,m}}
const A=new THREE.Group();scene.add(A);const fR=fork(1),fL=fork(-1);A.add(fR.g,fL.g);
// toothpick in two parts, the inner one can be snapped off
const stick=(a,b,par)=>{const d=b.clone().sub(a);const c=cyl(.03,.03,d.length(),wood,a.clone().lerp(b,.5).toArray(),par);c.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return c};
const T0=V(0,.15,.9),T1=V(0,.0,-.07),T2=V(0,-.105,-.72);T1.y=.012;stick(T0,T1,A);const tail=new THREE.Group();A.add(tail);stick(T1,T2,tail);
// balance point and a plumb line
const top=o=>new THREE.MeshBasicMaterial({color:o,depthTest:false,transparent:true});const dot=new THREE.Group();A.add(dot);dot.position.set(0,-.36,0);{const a=sph(.115,top('#14121f'),null,dot),b=sph(.085,top('#ffd23f'),null,dot);a.renderOrder=20;b.renderOrder=21;a.castShadow=b.castShadow=false}
const pl=new THREE.Group();scene.add(pl);for(let i=0;i<5;i++){const q=cap(.013,.035,top('#ffd23f'),[P.x,P.y-.04-i*.07,P.z],pl);q.renderOrder=19;q.castShadow=false}const pv=sph(.05,top('#ff5470'),P.toArray(),scene);pv.renderOrder=22;pv.castShadow=false;
const hd=makeHand(),hd2=makeHand();scene.add(hd.g,hd2.g);
const burst=bursts(scene,[{t:1.55,p:[1.2,.08,1.9],n:16,v:1.5,up:.7,size:.05,life:.5},{t:30.1,p:[0,GH,.35],n:12,v:.9,up:1,size:.03,life:.5,g:2}],'#fff3d0');
window.hud=(c,t)=>{c.save();c.globalAlpha=.8;c.font='34px Lilita';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='rgba(10,30,30,.75)';c.strokeText('animated model',540,1690);c.fillStyle='#fff';c.fillText('animated model',540,1690);c.restore();if(t>6.6&&t<9.6){const n=3-Math.floor(t-6.6),k=(t-6.6)%1;text(String(n),540,1430,lerp(250,200,Math.min(1,k*4)),'#ffd23f',Math.min(1,.7+k*3))}};
window.AUDIO={vo:[[.1,'f1'],[2.9,'f2'],[5.65,'f3'],[10.5,'f4'],[13.25,'f5'],[17.5,'f6'],[21.1,'f7'],[25.3,'f8'],[28.5,'f9'],[32.75,'f10']],music:[['sneaky',104,0,6.4,.55],['sneaky',120,6.6,9.6,.6],['happy',116,9.8,17,.6],['dreamy',92,17.2,28.2,.55,false],['sneaky',104,28.4,30.0,.5],['happy',126,30.4,34.9,.75]],ev:[[.45,'click',.5],[.5,'chirpdown',.5],[1.3,'bellhi',.5],[1.5,'bell',.8],[1.62,'click',.8],[1.75,'bellhi',.4],[3.2,'whoosh',.35],[4.5,'click',.7],[4.6,'bellhi',.3],[6.6,'click',.8],[7.6,'click',.8],[8.6,'click',.8],[9.6,'bell',.6],[9.65,'whoosh',.4],[10.0,'creak',.25],[10.5,'bells',.5],[14.2,'whoosh',.3],[14.45,'pop',.6],[14.6,'creak',.35],[15.5,'creak',.25],[16.4,'bellhi',.4],[17.2,'whoosh',.35],[18.3,'pop',.4],[18.7,'pop',.4],[21.8,'pop',.5],[22.6,'click',.4],[25.9,'whoosh',.35],[26.0,'creak',.35],[26.9,'creak',.25],[30.05,'snap',.9],[30.1,'click',.7],[30.6,'click',.5],[30.72,'poplow',.6],[31.1,'bells',.7]]};
const damp=(t,t0,a,w=5.2,d=.75)=>t>t0?a*Math.exp(-(t-t0)*d)*Math.sin((t-t0)*w):0;
K.expose(t=>{burst(t);const one=t<2.7;
 // how the assembly sits on the rim: rx nods in and out, ry turns, rz tips side to side
 let rx=damp(t,9.65,.2)+damp(t,14.42,.34,5.2,.8)+damp(t,30.05,.05,6,1.2),rz=damp(t,9.65,.05,4,.8)+damp(t,14.42,-.16,4.1,.7),ry=damp(t,14.42,.22,2.3,.5),off=V(0,0,0);
 if(t>25.6&&t<28.2){const u=t-25.75;rx=u<.55?-.42*ease.io(clamp(u/.55)):-.42*Math.exp(-(u-.55)*1.1)*Math.cos((u-.55)*5.2);rz=ry=0}
 if(one){ // a single fork pulls the toothpick straight off
  const u=Math.max(0,t-.45);rx=.9*Math.min(1,u*1.9)**2;off.set(.55*Math.min(u,1.1),-2.2*Math.min(1,(u/1.05)**2),.75*Math.min(u,1.1));rz=.25*Math.min(1,u);if(t>1.5){const s=clamp((t-1.5)/.35);off.y+=.3*Math.sin(s*PI);rx=lerp(.9,.3,s)}}
 else if(t<4.55){const q=ease.io(clamp((t-2.85)/1.65));off.set(lerp(1.6,0,q),lerp(1.2,.0,q)+.06*(1-q),lerp(1.0,0,q))}
 fL.g.visible=!one;A.position.copy(P).add(off);A.rotation.set(rx,ry,rz);
 // snap
 tail.visible=true;if(t>30.05){const u=t-30.05;tail.position.set(.1*u,Math.max(-2.02,.9*u-4.2*u*u),-.05*Math.min(u,.8));tail.rotation.set(Math.min(u*5,1.2),0,Math.min(u*2.5,.5));tail.position.y=Math.max(-2.0,tail.position.y)}else{tail.position.set(0,0,0);tail.rotation.set(0,0,0)}
 // hands
 A.updateMatrixWorld(true);const jw=A.localToWorld(J.clone().add(V(.02,.08,.02)));hd.g.rotation.set(0,-.35,0);hd2.g.rotation.set(0,-.35,0);hd.open(0);
 {let on=t<.75||t>2.75&&t<10.5;let o=t<.45?0:t<2?1:t<9.62?0:1;const p=jw.clone();if(t>.45&&t<1){const w=(t-.45);p.copy(P).add(J).add(V(w*4,w*3.2+.1,w))}if(t>9.62){const w=(t-9.62);p.copy(P).add(J).add(V(ease.in(clamp(w/.8))*4.2+.12*clamp(w*8),.1+w*1.4,w))}hd.g.visible=on;hd.g.position.copy(p);hd.open(o)}
 {// poke, then tip, then snap
  let on=false;const p=V();if(t>13.6&&t<15.4){on=true;const e=A.localToWorld(V(E.x+.02,E.y+.35,E.z+.45));const q=t<14.42?ease.io(clamp((t-13.6)/.8)):1-ease.io(clamp((t-14.5)/.7));p.set(lerp(4.4,1.2,q),lerp(P.y+1.0,P.y-.28,q),lerp(1.6,.72,q))}
  else if(t>29.0&&t<31.2){on=true;const q=t<30.05?ease.io(clamp((t-29.0)/.75)):1;const w=clamp((t-30.12)/.8);p.set(lerp(3.6,.03,q)+ease.in(w)*4.5,P.y+lerp(1.5,-.07,q)+w*1.3,P.z-.58)}
  hd2.g.visible=on;hd2.g.position.copy(p);hd2.open(t>30.12?.6:0)}
 // explanation marks
 const hl=(t>17.8&&t<20.8)?.5+.5*Math.sin((t-17.8)*7):0;for(const f of[fR,fL]){f.m.emissive.set('#ffb000');f.m.emissiveIntensity=hl*.55}
 const s=ease.back(clamp((t-21.7)/.35));dot.visible=t>21.7&&t<28.2;dot.scale.setScalar(Math.max(.01,s)*(1+.08*Math.sin(t*6)));pl.visible=pv.visible=t>22.4&&t<28.2;
 let c,l;if(t<17.1){c=kf(t,[[0,[1.4,3.5,6.6]],[2.6,[1.3,3.2,7.6]],[4.6,[.9,3.6,7.2]],[9.6,[.6,3.5,6.6]],[12.6,[-1.4,3.3,6.6]],[14.3,[0,3.5,7.9]],[17.1,[1.2,3.4,6.8]]]);l=kf(t,[[0,[.25,2.35,.8]],[1.6,[.3,1.7,.8]],[2.7,[.2,2.4,.8]],[17.1,[0,2.25,.6]]])}
 else if(t<28.2){const a=kf(t,[[17.1,.25],[19.0,.95],[20.8,1.2],[21.6,1.5],[28.2,1.46]]),r=kf(t,[[17.1,7.0],[21.6,5.6],[28.2,5.3]]);c=[Math.sin(a)*r,lerp(3.8,2.75,clamp((t-19.5)/2)),Math.cos(a)*r+.6];l=[0,2.3,.8]}
 else{c=kf(t,[[28.2,[1.6,4.0,5.8]],[30.0,[1.2,3.9,5.2]],[31.0,[.9,3.7,6.2]],[35,[1.4,3.5,6.6]]]);l=[0,2.35,.6]}
 const[sx,sy]=shake(t,t>1.5&&t<1.7||t>30.05&&t<30.2?.03:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(...l)});
