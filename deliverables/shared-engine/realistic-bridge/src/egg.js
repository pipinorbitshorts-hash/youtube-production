import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,rng,shake,bursts} from './common.js';import {kitchen} from './set.js';import {makeHand} from './hand.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;const DUR=33.4;
const TS=11.6,TE=12.2;            // the real stop
const RS=18.1,RE=20.2;            // the slow replay stop
const K=setup({dur:DUR,env:.45,exposure:1,captions:[
 {t0:0,t1:2.7,s:'One egg is *raw*.\nWhich one?',size:112},
 {t0:3.0,t1:5.0,s:'*A* spins smooth',size:108},
 {t0:5.2,t1:7.3,s:'*B* is slow and\nwobbly',size:104},
 {t0:7.6,t1:10.7,s:'Lock in your *guess*',size:100},
 {t0:11.1,t1:12.9,s:'Stop both,\n*just for a moment*',size:96},
 {t0:13.4,t1:15.9,s:'*B* starts\n*again!*',size:128},
 {t0:16.6,t1:19.6,s:'You stopped the shell,\nnot the *liquid* inside',size:88},
 {t0:20.3,t1:22.9,s:'So it drags the shell\n*back around*',size:92},
 {t0:23.3,t1:25.5,s:'A boiled egg is\none *solid* piece',size:100},
 {t0:26.2,t1:29.2,s:'*A* boiled, *B* raw',size:112},
 {t0:29.9,t1:DUR,s:'Two more eggs.\nReady?',size:112}]});
const {scene,cam,sun,text}=K;kitchen(scene,{tileA:['#1f6f73','#27807f','#195f66'],grout:'#cfe3df',counter:'#e9e2f2',zWall:-5.5});scene.background=new THREE.Color('#e0782f');sun([-4,10,7],2.8,'#fff3df',7);scene.add(new THREE.HemisphereLight('#fff','#a99cc0',.8));
// egg lying on its side, long axis x, resting on y=0
const prof=(k=1)=>{const p=[];for(let i=0;i<=48;i++){const a=i/48*PI,x=-Math.cos(a);p.push(new THREE.Vector2(Math.max(.0001,Math.sin(a)*.7*(1-.13*x))*k,x*.95*k))}return p};
const eggGeo=new THREE.LatheGeometry(prof(),80);eggGeo.rotateZ(-PI/2);const inGeo=new THREE.LatheGeometry(prof(.93),64);inGeo.rotateZ(-PI/2);
const LET=(ch,base,ink)=>tex(1024,512,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);const R=rng(9);for(let i=0;i<260;i++){c.fillStyle=`rgba(120,80,50,${.04+R()*.08})`;c.beginPath();c.arc(R()*w,R()*h,1+R()*3,0,7);c.fill()}
 c.fillStyle=ink;for(const u of[0,.25,.5,.75]){c.save();c.translate((u+.125)*w,h*.5);c.rotate(PI/2);c.scale(.62,1.25);c.font='170px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,0,0);c.restore()}});
const Y0=.69;
function egg(ch,base,ink,raw){const g=new THREE.Group(),tilt=new THREE.Group(),spin=new THREE.Group();g.add(tilt);tilt.add(spin);tilt.position.y=Y0;scene.add(g);
 const sm=mat('#fff',{map:LET(ch,base,ink),roughness:.42,transparent:true,name:'shell'});const s=mesh(eggGeo,sm,null,spin);s.renderOrder=8;
 const inn=new THREE.Group();tilt.add(inn);const wm=raw?new THREE.MeshStandardMaterial({name:'eggwhiteraw',color:'#ffe9a8',transparent:true,opacity:.42,roughness:.05,depthWrite:false}):mat('#fffdf6',{name:'eggwhitein',transparent:true,opacity:.6,roughness:.5,depthWrite:false});const w=mesh(inGeo,wm,null,inn);w.renderOrder=3;w.castShadow=false;const y=sph(raw?.33:.36,mat(raw?'#ff9f1c':'#ffc93c',{name:raw?'yolkraw':'yolkin',roughness:raw?.12:.8}),[raw?.24:.02,raw?-.08:0,0],inn);y.castShadow=false;
 const ar=[];if(raw)for(let k=0;k<3;k++){const m=new THREE.MeshBasicMaterial({color:'#fff',depthTest:false,transparent:true});const q=new THREE.Group();const t=mesh(new THREE.TorusGeometry(.5,.032,8,30,1.35),m,null,q);const hd=mesh(new THREE.ConeGeometry(.1,.2,14),m,[Math.cos(1.35)*.5,Math.sin(1.35)*.5,0],q);hd.rotation.z=1.35;for(const o of[t,hd]){o.castShadow=false;o.renderOrder=12}q.rotation.x=-PI/2;q.rotation.z=k*PI*2/3;inn.add(q);ar.push(q)}
 return{g,tilt,spin,inn,sm,s,ar,set(op){sm.opacity=op;sm.depthWrite=op>.95;s.castShadow=true;inn.visible=op<.99;for(const q of ar)q.children.forEach(c=>c.material.opacity=clamp((.75-op)*2.2))}}}
const A=egg('A','#fff3e2','#2f6fe0',false),B=egg('B','#e3a273','#c4262e',true);const XA=-1.12,XB=1.12;
// spin model: the shell and the contents are two bodies joined by drag. stop windows hold the shell still.
function sim(T0,T1,shell0,fluid0,stops,o){const dt=1/300,n=Math.ceil((T1-T0)/dt)+1,a=new Float32Array(n),f=new Float32Array(n);let ws=shell0,wf=fluid0,x=0,y=0;for(let i=0;i<n;i++){const t=T0+i*dt;a[i]=x;f[i]=y;const held=stops.some(s=>t>=s[0]&&t<s[1]);const j=o.k*(ws-wf);if(held)ws=0;else ws+=(-j/o.Is-o.fr*Math.sign(ws)*(Math.abs(ws)>.02?1:0))*dt;wf+=j/o.If*dt;x+=ws*dt*(o.rate||1);y+=wf*dt*(o.rate||1)}return t=>{const u=clamp((t-T0)/dt,0,n-1.001),i=Math.floor(u),q=u-i;return[lerp(a[i],a[i+1],q),lerp(f[i],f[i+1],q)]}}
const raw={k:.55,Is:.55,If:.8,fr:.12},sol={k:60,Is:1,If:.2,fr:.35};
const sA=sim(0,16.6,15.5,15.5,[[TS,40]],sol),sB=sim(0,16.6,8.5,6.6,[[TS,TE]],raw);
const rB=sim(16.6,26,5,5,[[RS,RE]],{k:.22,Is:.3,If:1.5,fr:.05});
// reveal props
const rev=new THREE.Group();scene.add(rev);
const half=(x,z,ry)=>{const g=new THREE.Group();const h=mesh(new THREE.LatheGeometry(prof(.93),64,0,PI),mat('#fffdf6',{name:'boiled',roughness:.45,side:2}),null,g);h.rotation.set(0,0,-PI/2);const sh=new THREE.Shape(prof(.93).map(p=>new THREE.Vector2(p.y,p.x)).concat(prof(.93).reverse().map(p=>new THREE.Vector2(p.y,-p.x))));const fc=mesh(new THREE.ShapeGeometry(sh),mat('#fffefa',{name:'boiled',roughness:.5,side:2}),null,g);const yk=mesh(new THREE.CircleGeometry(.37,48),mat('#ffc530',{name:'yolkdry',roughness:.85,side:2}),[.02,0,.012],g);const rm=mesh(new THREE.RingGeometry(.36,.385,48),mat('#c9b65a',{roughness:.9,side:2}),[.02,0,.013],g);g.userData={h,fc};const o=new THREE.Group();o.add(g);o.position.set(x,.66,z);o.rotation.y=ry;return{o,g}};
const h1=half(XA-.02,-.45,.25),h2=half(XA+.05,.75,-.2);rev.add(h1.o,h2.o);
const plate=new THREE.Group();plate.position.set(XB+.05,0,.15);rev.add(plate);{const pl=mesh(new THREE.LatheGeometry([[0,.03],[.55,.03],[.7,.07],[1.02,.2],[1.05,.23],[1.0,.23],[.68,.11],[0,.08]].map(p=>new THREE.Vector2(...p)),64),mat('#4aa3df',{name:'ceramic',roughness:.2,side:2}),null,plate)}
const wh=new THREE.Group();plate.add(wh);{const R=rng(4);const sh=new THREE.Shape();for(let i=0;i<=40;i++){const a=i/40*PI*2,r=.68+.06*Math.sin(a*3+1)+.05*Math.sin(a*5);i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(r+.06*Math.sin(1),0)}const m=mesh(new THREE.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:true,bevelSize:.05,bevelThickness:.03,bevelSegments:5}),new THREE.MeshStandardMaterial({name:'albumen',color:'#fff2c2',transparent:true,opacity:.6,roughness:.05}),[0,.13,0],wh);m.rotation.x=-PI/2}
const yolk=sph(.34,mat('#ff9f1c',{name:'yolkraw',roughness:.1}),[.05,.24,0],plate);
const shellHalf=(sx)=>{const g=mesh(new THREE.LatheGeometry(prof().slice(0,25),64),mat('#e3a273',{name:'shellbit',roughness:.5,side:2}),null,scene);return g};const c1=shellHalf(),c2=shellHalf();
const hR=makeHand(),hL=makeHand('#3aa0ff');const HL=new THREE.Group();HL.add(hL.g);HL.scale.x=-1;scene.add(hR.g,HL);
const burst=bursts(scene,[{t:26.35,p:[XA,.7,0],n:22,v:2,up:1.8,size:.06,life:.6,g:3},{t:26.35,p:[XB,.9,.1],n:22,v:2,up:1.8,size:.06,life:.6,g:3}],'#fff3df');
window.hud=(c,t)=>{c.save();c.globalAlpha=.8;c.font='34px Lilita';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='rgba(60,20,0,.75)';c.strokeText('animated model',540,1690);c.fillStyle='#fff';c.fillText('animated model',540,1690);c.restore();
 const pr=(x,z,s,col)=>{const v=V(x,0,z).project(cam);text(s,(v.x*.5+.5)*1080,(-v.y*.5+.5)*1920,118,col)};
 if(t<16.4||t>=26&&t<29.6){pr(XA,1.75,'A','#7fb6ff');pr(XB,1.75,'B','#ff8b8b')}
 if(t>7.7&&t<10.7){const n=3-Math.floor(t-7.7),k=(t-7.7)%1;text(String(n),540,1420,lerp(250,200,Math.min(1,k*4)),'#ffd23f',Math.min(1,.7+k*3))}
 if(t>17.0&&t<22.9)text('SLOW MOTION',540,1500,54,'#ffd23f')};
window.AUDIO={vo:[[.1,'e1'],[3.05,'e2'],[5.25,'e3'],[7.7,'e4'],[11.1,'e5'],[13.45,'e6'],[16.7,'e7'],[20.35,'e8'],[23.35,'e9'],[26.6,'e10'],[30.0,'e11']],music:[['happy',118,0,7.4,.6],['sneaky',120,7.6,11.0,.6],['happy',118,13.2,16.4,.65],['dreamy',90,16.6,25.8,.55,false],['happy',126,26.3,33.3,.7]],ev:[[.02,'whoosh',.5],[.05,'click',.5],[3.0,'whoosh',.3],[5.2,'creak',.25],[7.7,'click',.8],[8.7,'click',.8],[9.7,'click',.8],[10.7,'bellhi',.4],[TS,'soft',.8],[TS+.02,'click',.6],[TE,'pop',.4],[13.0,'rise',.4],[13.4,'bells',.7],[16.5,'whooshlong',.4],[RS,'soft',.7],[18.8,'pop',.3],[RE,'pop',.4],[20.4,'whoosh',.35],[23.1,'whoosh',.4],[26.0,'drum',.4],[26.35,'crunch',1],[26.45,'splat',.7],[26.7,'bells',.8],[29.6,'whoosh',.5],[30.2,'soft',.6],[30.35,'soft',.6],[32.75,'click',.4],[33.2,'whoosh',.4]]};
K.expose(t=>{burst(t);const main=t<16.6,rep=t>=16.6&&t<23,sol2=t>=23&&t<26,re=t>=26.35&&t<29.7,nw=t>=29.7;
 let a=0,b=0,f=0,wb=0,yA=0,yB=0;
 if(main){a=sA(t)[0];[b,f]=sB(t);const mv=t<TS?1:t<TE?0:clamp((t-TE)/.7)*.8;wb=.1*mv}
 else if(rep){[b,f]=rB(t);wb=.05*(t<RS?1:t<RE?0:1)}
 else if(t<26.35){a=t<26?1.1+7*(t-23):1.1+21;if(t>=26){b=.4;f=.4}}
 else if(nw){const u=t-29.7,d1=clamp(u/.5),d2=clamp((u-.15)/.5);yA=3.2*(1-ease.bounce(d1));yB=3.2*(1-ease.bounce(d2))}
 A.g.visible=main||sol2&&t<26||t>=26&&t<26.35||nw;B.g.visible=main||rep||t>=26&&t<26.35||nw;
 A.g.position.set(XA,yA,0);B.g.position.set(XB,yB,0);const sh=t>=26&&t<26.35?.05*Math.sin(t*90):0;A.g.position.x+=sh;B.g.position.x-=sh;
 if(rep)B.g.position.x=0;if(sol2)A.g.position.x=0;
 A.spin.rotation.y=a+.5;A.inn.rotation.y=a+.5;B.spin.rotation.y=b-.6;B.inn.rotation.y=f-.6;
 A.tilt.rotation.set(0,0,0);B.tilt.rotation.set(wb*Math.sin(t*5.3),0,wb*Math.cos(t*6.1));B.g.position.x+=wb*.5*Math.sin(t*2.3);B.g.position.z=wb*.5*Math.cos(t*1.9);
 A.set(sol2&&t<26?lerp(1,.2,clamp((t-23.3)/.5)):1);B.set(rep?lerp(1,.34,clamp((t-16.9)/.6)):1);
 // reveal
 rev.visible=re;const p=ease.back(clamp((t-26.35)/.35));if(re){for(const[h,s]of[[h1,1],[h2,1]]){h.o.scale.setScalar(Math.max(.01,p));h.g.rotation.x=-.3}plate.scale.setScalar(Math.max(.01,p));wh.scale.setScalar(.6+.4*ease.out(clamp((t-26.45)/.5)));const j=Math.exp(-Math.max(0,t-26.5)*3)*Math.sin((t-26.5)*16);yolk.scale.set(1.08+.1*j,.62-.12*j,1.08+.1*j)}
 c1.visible=c2.visible=re;if(re){const u=clamp((t-26.35)/.55),q=ease.out(u);c1.position.set(lerp(XB,.12,q),.55+1.1*Math.sin(u*PI)*.6,lerp(0,1.75,q));c1.rotation.set(1.9*q,.4,2.4*q+.3);c2.position.set(lerp(XB,XB+.55,q),.55+1.1*Math.sin(u*PI)*.6,lerp(0,1.75,q));c2.rotation.set(1.7*q,-.5,-2.2*q);c1.position.y=Math.max(.36,c1.position.y);c2.position.y=Math.max(.36,c2.position.y);c1.scale.setScalar(.58);c2.scale.setScalar(.58)}
 // hands: L works egg A, R works egg B
 const place=(g,mir,x,y,z,o,h)=>{const px=mir?-x:x;g.position.set(px,y,z);g.rotation.set(0,-.3,0);h.open(o)};let vl=false,vr=false;const TOP=1.42;
 if(t<.6){vl=vr=true;const w=ease.out(t/.6);place(hR.g,0,XB+.35+w*3.6,1.25+w*1.6,.75,1,hR);place(hL.g,1,XA-.35-w*3.6,1.25+w*1.6,.75,1,hL)}
 else if(t>10.9&&t<13.2){vl=vr=true;const q=ease.io(clamp((t-10.9)/(TS-10.9))),w=ease.io(clamp((t-TE)/.9));const e=q*(1-w);place(hR.g,0,lerp(XB+3.4,XB+.05,e),lerp(TOP+1.6,TOP,e),.1,0,hR);place(hL.g,1,lerp(XA-3.4,XA-.05,e),lerp(TOP+1.6,TOP,e),.1,0,hL)}
 else if(t>RS-.8&&t<RE+1){vr=true;const q=ease.io(clamp((t-RS+.8)/.8)),w=ease.io(clamp((t-RE)/.9));const e=q*(1-w);place(hR.g,0,lerp(3.4,.05,e),lerp(TOP+1.6,TOP,e),.1,0,hR)}
 else if(t>31.7){vl=vr=true;const q=ease.io(clamp((t-31.7)/1.0));place(hR.g,0,lerp(XB+3.9,XB+.35,q),lerp(2.85,1.25,q),.75,.6,hR);place(hL.g,1,lerp(XA-3.9,XA-.35,q),lerp(2.85,1.25,q),.75,.6,hL)}
 hR.g.visible=vr;HL.visible=vl;
 const c=t<16.6?kf(t,[[0,[0,4.4,8.3]],[2.8,[0,4.0,8.4]],[3.4,[-.9,3.6,7.4]],[5.0,[-.9,3.6,7.2]],[5.6,[.9,3.6,7.4]],[7.4,[.9,3.6,7.2]],[8.2,[0,4.0,8.4]],[10.7,[0,3.9,8.0]],[13.0,[0,3.9,8.0]],[13.8,[.7,3.6,7.0]],[16.6,[.6,3.6,6.8]]]):t<26?kf(t,[[16.6,[.5,4.2,5.6]],[22.99,[-.5,4.4,5.3]],[23,[.4,4.2,5.6]],[25.99,[-.2,4.2,5.4]]]):kf(t,[[26,[0,4.1,8.0]],[26.8,[0,5.1,7.8]],[29.6,[0,5.2,7.6]],[30.4,[0,4.3,7.8]],[DUR,[0,4.4,8.3]]]);
 const l=t<16.6?kf(t,[[0,[0,.75,0]],[2.8,[0,.75,0]],[3.4,[-.6,.8,0]],[5.0,[-.6,.8,0]],[5.6,[.6,.8,0]],[7.4,[.6,.8,0]],[8.2,[0,.75,0]],[13,[0,.75,0]],[13.8,[.5,.8,0]],[16.6,[.5,.8,0]]]):t<26?[0,.85,0]:kf(t,[[26,[0,.75,0]],[26.8,[0,.55,.2]],[29.6,[0,.55,.2]],[30.4,[0,.75,0]],[DUR,[0,.75,0]]]);
 const[sx,sy]=shake(t,t>26.35&&t<26.55?.05:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(...l)});
