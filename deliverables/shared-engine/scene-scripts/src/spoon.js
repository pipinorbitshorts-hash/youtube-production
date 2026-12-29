import {THREE,setup,mat,mesh,sph,box,cyl,cap,tex,kf,clamp,lerp,ease,shake,blink,bursts} from './common.js';
import {donut,gummy,cookie,soda} from './cast.js';import {kitchen} from './set.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
const K=setup({dur:33.5,env:.45,exposure:1.02,captions:[
 {t0:0,t1:2.4,s:'Spoon Gummy is\n*upside down*',size:104},
 {t0:2.9,t1:5.0,s:'Wave.',size:112},{t0:5.2,t1:7.0,s:'*Dance.*',size:120},
 {t0:7.6,t1:9.8,s:'It copies\n*everything*',size:108},
 {t0:11.2,t1:13.2,s:'…almost\n*everything*',size:108},
 {t0:14.6,t1:16.4,s:'*UH-OH*',size:150},
 {t0:18.0,t1:20.4,s:'It got *out*',size:128},
 {t0:21.4,t1:23.4,s:'Which one\nis *Gummy?*',size:112},
 {t0:25.0,t1:27.0,s:'*That* one goes back',size:100},
 {t0:29.2,t1:33.5,s:'Wrong *Gummy*',size:124}]});
const {scene,cam,sun,r}=K;const KS=kitchen(scene,{tileA:['#c9566b','#d3647a','#b94b60'],grout:'#f3c9d0',counter:'#f3e4cf'});scene.background=new THREE.Color('#c9566b');sun([-4,12,9],2.6,'#fff1d8',9);scene.add(new THREE.HemisphereLight('#fff4f0','#a9764d',.8));
// two gummies: G is the real one, M lives in the spoon
const G=gummy(),M=gummy(),D=donut(),C=cookie(),S=soda();[G,M,D,C,S].forEach(s=>scene.add(s.g));
// spoon leaning on a jar
const SP=new THREE.Group();scene.add(SP);const st=mat('#d5dbe8',{metalness:.85,roughness:.18});const BW=1.12,BH=1.5,BY=2.35;
{const rim=mesh(new THREE.TorusGeometry(1,.075,16,90),st,[0,BY,0],SP);rim.scale.set(BW,BH,1.3);const bk=mesh(new THREE.SphereGeometry(1,50,30),st,[0,BY,-.16],SP);bk.scale.set(BW*1.02,BH*1.02,.16);const h=cap(.11,4.2,st,[0,BY+BH+2.0,-.05],SP);h.scale.set(1.1,1,.55);const nk=mesh(new THREE.ConeGeometry(.42,.9,24),st,[0,BY+BH+.12,-.03],SP);nk.scale.z=.4}
{const jar=cyl(1.05,.95,2.2,mat('#7fc7d9',{roughness:.35}),[.95,1.1,-2.3],scene);const u=mesh(new THREE.TorusGeometry(1.05,.07,12,50),mat('#a7dfea',{roughness:.3}),[.95,2.2,-2.3],scene);u.rotation.x=PI/2}
// the reflection: its own little world, rendered into the spoon bowl
const rt=new THREE.WebGLRenderTarget(560,750,{samples:4});rt.texture.colorSpace=THREE.NoColorSpace;const RS=new THREE.Scene();RS.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f6ead8');g.addColorStop(.42,'#e6d3bd');g.addColorStop(.46,'#a8475a');g.addColorStop(1,'#d9798a');c.fillStyle=g;c.fillRect(0,0,w,h)});RS.environment=scene.environment;RS.environmentIntensity=.55;{const l=new THREE.DirectionalLight('#fff4e6',2.4);l.position.set(3,4,6);RS.add(l,new THREE.HemisphereLight('#fff4f0','#a9764d',.8))}const RG=gummy();RS.add(RG.g);const RC=new THREE.PerspectiveCamera(32,560/750,.1,30);RC.position.set(0,0,4.4);
const uni={map:{value:rt.texture},on:{value:1},rip:{value:0},tm:{value:0}};const glass=new THREE.Mesh(new THREE.CircleGeometry(1,80),new THREE.ShaderMaterial({uniforms:uni,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D map;uniform float rip,tm;varying vec2 u;void main(){vec2 p=u*2.-1.;float d=dot(p,p);vec2 q=p*(1.+.22*d)*.86;q+=normalize(p+1e-4)*rip*.06*sin(sqrt(d)*26.-tm*18.);vec3 c=texture2D(map,q*.5+.5).rgb;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,vec3(dot(c,vec3(.3,.6,.1))),.22);c=mix(c,vec3(.80,.84,.92),.16+.30*smoothstep(.45,1.,d));c+=.33*smoothstep(.10,.0,abs(length(p-vec2(-.25,.25))-.98))*step(p.x,-.15)*step(0.,p.y);gl_FragColor=vec4(c,1.);}`}));glass.position.set(0,BY,.03);glass.scale.set(BW,BH,1);SP.add(glass);
SP.rotation.set(-.08,0,.03);const SPX=.45;SP.position.set(SPX,-.72,-.95);const bowlC=()=>V(SPX,BY-.72,-.7);
const GX=-.98,GZ=1.25,SC=1.15;
const pop=bursts(scene,[{t:16.55,p:[.45,1.7,-.3],n:34,v:2.2,up:1.6,size:.07,life:.8},{t:27.25,p:[.45,1.7,-.3],n:34,v:2.0,up:1.5,size:.07,life:.8}],'#dfe8ff',{metalness:.5});const jam=bursts(scene,[{t:16.6,p:[.45,1.7,-.2],n:16,v:2,up:1.6,size:.08,life:.8}],'#4fdc5a');
window.AUDIO={music:[['sneaky',100,0,5.0,.7],['happy',122,5.1,9.9,.85],['sneaky',80,11.0,14.4,.7],['chase',138,16.6,21.2,.85],['sneaky',96,21.4,24.8,.75],['happy',118,27.6,29.0,.7],['sneaky',84,29.3,33.5,.75]],ev:[[.1,'squeak',.5],[.7,'chirp',.4],[2.9,'chirp',.4],[3.3,'squeak',.3],[3.8,'squeak',.3],[4.3,'squeak',.3],...Array.from({length:7},(_,i)=>[5.25+i*.246*2/2*1,'foot',.4]),[7.6,'boing',.5],[8.3,'boing',.5],[9.0,'boing',.5],[10.4,'hum',.35],[11.2,'poplow',.6],[11.6,'chirpdown',.4],[13.3,'giggle',.5],[14.5,'zap',.35],[14.6,'thud',.5],[15.1,'creak',.6],[15.6,'creak',.7],[16.1,'creak',.8],[16.5,'pop',1],[16.55,'splat',.6],[17.35,'thud',.7],[17.5,'giggle',.5],[18.6,'boing',.5],[19.2,'boing',.5],[19.8,'boing',.5],[20.4,'whoosh',.5],[20.7,'whoosh',.5],[21.0,'whoosh',.5],[21.5,'poplow',.4],[23.7,'chirp',.4],[24.2,'chirp',.4],[25.0,'snap',.5],[26.4,'whoosh',.7],[26.6,'boing',.7],[27.2,'pop',.9],[27.25,'bells',.6],[28.6,'soft',.4],[29.2,'chirpdown',.6],[29.9,'thud',.4],[30.4,'thud',.4],[30.9,'thud',.4],[32.1,'giggle',.5],[33.0,'boing',.35]]};
const pose=(s,o)=>{s.g.position.set(o.x,o.y,o.z);s.g.scale.set(o.sc*(o.sx||1),o.sc*(o.sy||1),o.sc*(o.sx||1));s.g.rotation.set(o.rx||0,o.ry||0,o.rz||0);s.f.set(o.f)};
K.expose(t=>{pop(t);jam(t);const hh=.64*SC;
 // shared act while mirroring: a = lean, h = hop, f = face
 let a=0,h=0,f={open:blink(t+.7),look:[0,0],mw:1,mh:.35},sq=1;
 if(t<2.6){a=Math.sin(t*2.2)*.12;f={open:t<.9?1.2:1,look:[0,0],mw:.8,mh:t<1.4?1.3:.5}}else if(t<5.1){a=Math.sin((t-2.9)*6.4)*.28*clamp((t-2.7)*4);f={open:1,look:[0,0],mw:1.8,mh:1}}else if(t<7.4){a=Math.sin((t-5.1)*12.8)*.3;h=Math.abs(Math.sin((t-5.1)*12.8/1))*.22;f={open:1,look:[0,0],mw:2.4,mh:1.5}}else if(t<9.9){const u=(t-7.6)%.7/.7;h=t<9.7&&t>7.6?Math.sin(u*PI)*.55:0;sq=1+.12*Math.sin(u*PI*2);f={open:1.1,look:[0,0],mw:2,mh:1.4}}else if(t<14.4)f={open:t<11?blink(t):t<11.7?1:1.15,look:[t>10.2&&t<10.9?-.8:0,0],mw:.9,mh:t>11.4?1:.35};
 const inS=t<16.5||t>27.2;
 // real Gummy, seen from a three-quarter back view, then reacting
 let g={x:GX,y:hh+h,z:GZ,sc:SC,rz:a,ry:t<10?2.45:2.45,sy:sq,f};if(t>=11.0&&t<14.4){g.ry=2.45;g.rz=0}
 if(t<2.6)g.ry=kf(t,[[0,.5],[.9,.5],[1.5,2.3],[2.6,2.45]]);
 if(t>=7.4&&t<9.9)g.ry=2.45;if(t>=9.9&&t<11.1)g.ry=kf(t,[[9.9,2.45],[10.2,.4],[10.9,.4],[11.1,2.3]]);if(t>13.2&&t<16.6){g.ry=lerp(2.3,1.9,clamp((t-13.2)*3));g.rz=t>14.5?Math.sin(t*42)*.04:0;g.x=GX-ease.out(clamp((t-14.5)/.5))*.25;g.f={open:1.25,look:[.8,.2],mw:.8,mh:1.5}}
 if(t>=16.6){g.x=GX-.25;g.ry=.5;g.f={open:1.25,look:[.8,.4],mw:.8,mh:1.5};g.y=hh+Math.sin(clamp((t-16.6)/.35)*PI)*.4}
 // escaped twin (walks on its head, of course)
 let m={x:9,y:0,z:0,sc:SC,rz:PI,f:{open:1,look:[0,0],mw:2,mh:1}};M.g.visible=t>=16.5&&t<27.2;const swap=t>=20.3&&t<21.3;
 if(t>=16.5){const k=clamp((t-16.5)/.85);m={x:lerp(.45,.55,k),y:lerp(1.65,hh,k)+Math.sin(k*PI)*1.1,z:lerp(-.6,1.35,k),sc:SC*lerp(.8,1,k),rz:PI,rx:(1-k)*-1.2,f:{open:1.1,look:[0,0],mw:2.4,mh:1.4}};if(t>18.3&&t<20.3){m.y=hh+Math.abs(Math.sin((t-18.3)*5.2))*.5;m.rz=PI+Math.sin((t-18.3)*5.2)*.25;m.x=.55+Math.sin((t-18.3)*2.6)*.35}
  // shell game: three quick swaps, and the twin learns to stand up
  if(t>=20.3){const q=clamp((t-20.3)/1.0)*3;const ph=q*PI;const cx=-.35,rr=.9;const ax=cx-Math.cos(ph)*rr,az=1.3+Math.sin(ph)*.7;g.x=ax-.0;g.z=az;g.ry=0;m.x=cx+Math.cos(ph)*rr;m.z=1.3-Math.sin(ph)*.7;m.rz=PI*(1-ease.io(clamp((t-20.4)/.7)));m.y=hh+(q<3?Math.abs(Math.sin(ph*2))*.12:0);g.y=m.y;
   const L=Math.sin(t*1.6)>0;const base={open:blink(t+.7),look:[0,0],mw:1,mh:.35};if(t>21.3){g.f={...base};m.f={...base};if(t<25){g.f.look=[-.8,0];m.f.look=[.8,0];if(t>23.6){g.f=m.f={open:1,look:[0,.3],mw:2,mh:1}}g.rz=Math.sin(t*3)*.05;m.rz=-Math.sin(t*3)*.05}}}}
 // after the swaps: real Gummy is at +x side, twin at -x
 if(t>=25){g.f={open:1.25,look:[-.7,.3],mw:.9,mh:1.5};m.f={open:1,look:[.6,.2],mw:1.8,mh:.8}}
 let gOut=false;if(t>=26.3){const k=clamp((t-26.3)/.9);const x0=g.x,z0=g.z;g.x=lerp(x0,.45,k);g.y=lerp(hh,1.7,k)+Math.sin(k*PI)*1.1;g.z=lerp(z0,-.6,k);g.rx=-k*PI*2;g.sc=SC*lerp(1,.75,k);if(k>=1)gOut=true}
 G.g.visible=!gOut;pose(G,g);
 if(t>=26.3){M.g.visible=true;const u=t-27.3;m.f=t<29?{open:1,look:[.7,.3],mw:2.2,mh:1.3}:{open:t>31.9?.55:1,look:t<31?[.8,.2]:[0,0],mw:2.4,mh:t>31.9?.6:1.3};m.x=lerp(m.x,-1.15,ease.io(clamp((t-27.4)/.6)));if(t>27.4&&t<29)m.y=hh+Math.abs(Math.sin((t-27.4)*7))*.25;if(t>31.6){const k=ease.back(clamp((t-31.6)/.5));m.rz=PI*k}}
 pose(M,m);
 // reflection
 {let x=0,y=0,rz=PI,ff=f,s=1.0,rx=0,hr=h,ar=a;if(t>=11.0&&t<16.5){ar=0;hr=0;ff={open:1,look:[0,0],mw:1,mh:.35};if(t>11.2)ff={open:t<13.2?.75:1.1,look:[0,0],mw:t<13.2?2.2:2.6,mh:t<13.2?.5:1.4};if(t>14.4){const k=ease.io(clamp((t-14.4)/1.9));s=1+k*.75;y=.12*k;ar=Math.sin(t*30)*.03;ff={open:1.1,look:[0,0],mw:2.6,mh:1.5}}}
  if(t>=27.2){ff={open:1.25,look:[0,0],mw:.9,mh:1.5};const k=clamp((t-27.2)/.4);s=lerp(1.7,1,k);if(t>29.6&&t<31.3){const q=Math.abs(Math.sin((t-29.6)*6.3));s=1+q*.32;ar=Math.sin(t*20)*.05}if(t>31.3)ff={open:blink(t),look:[0,0],mw:.9,mh:.25}}
  RG.g.visible=inS;RG.g.position.set(x+(t>14.4&&t<16.5?0:0),.05+y-hr*.8,0);RG.g.scale.set(s,s/(t<9.9?sq:1),s);RG.g.rotation.set(rx,0,rz+ar);RG.f.set(ff);uni.rip.value=t>14.4&&t<16.5?clamp((t-14.4)/2)*1.2:t>=16.5&&t<17.6?1.4*(1-(t-16.5)/1.1):t>27.2&&t<28.2?1.2*(1-(t-27.2)):0;uni.tm.value=t;r.setRenderTarget(rt);r.render(RS,RC);r.setRenderTarget(null)}
 SP.rotation.z=.03+(t>14.5&&t<16.5?Math.sin(t*38)*.012*clamp((t-14.5)):0)+(t>=16.5&&t<17.5?Math.sin((t-16.5)*22)*.05*Math.exp(-(t-16.5)*4):0)+(t>27.2&&t<28.2?Math.sin((t-27.2)*22)*.05*Math.exp(-(t-27.2)*4):0)+(t>29.6&&t<31.3?Math.abs(Math.sin((t-29.6)*6.3))*.012:0);
 // jury
 const jr=t>21.0;[[C,-2.0,-.5,1.05,.52],[D,1.72,.1,.95,.6],[S,1.3,-.3,.85,.58]].forEach(([s,x,z,sc,q],i)=>{const k=ease.out(clamp((t-20.9-i*.12)/.5));s.g.visible=t>20.9;const xx=lerp(x+(x<0?-3:3),x,k);const pt=t>25&&t<26.3;pose(s,{x:xx,y:q*sc+(pt?Math.abs(Math.sin((t-25)*9+i))*.12:0),z,sc,f:{open:blink(t+i),look:t<25?[Math.sin(t*3+i)*.8,0]:t<27.4?[x<0?.8:-.8,.1]:t>29.2&&t<31.4?[x<0?.8:-.8,.5]:[x<0?.6:-.9,0],mw:t>27.5&&t<29?1.8:1,mh:t>29.2?1.1:.5}})});
 const c=kf(t,[[0,[-0.07,2.10,7.15]],[2.4,[-0.12,2.10,7.55]],[5,[-0.17,2.20,8.15]],[9.8,[-0.17,2.20,8.15]],[10.9,[-0.12,2.10,7.75]],[13.2,[0.08,2.00,6.55]],[14.4,[0.08,2.00,6.75]],[16.4,[-0.02,2.10,7.75]],[17.4,[-0.12,2.40,9.75]],[20.3,[-0.12,2.40,9.75]],[21.2,[-0.17,2.40,10.05]],[25,[-0.17,2.40,9.75]],[27.2,[-0.12,2.40,9.75]],[29.2,[-0.12,2.30,8.95]],[33.5,[-0.22,2.20,8.15]]]);const l=kf(t,[[0,[-0.27,1.45,0]],[5,[-0.27,1.5,0]],[10.9,[-0.22,1.5,0]],[13.2,[0.08,1.55,0]],[14.4,[0.08,1.55,0]],[16.4,[-0.17,1.5,0]],[17.4,[-0.12,1.6,0]],[27.2,[-0.12,1.6,0]],[33.5,[-0.22,1.45,0]]]);
 const[sx,sy]=shake(t,(t>16.5&&t<16.75)||(t>27.2&&t<27.4)?.05:t>15&&t<16.5?.012:0,50);cam.position.set(c[0]+sx,c[1]+sy,c[2]);cam.lookAt(l[0]+sx,l[1]+sy,l[2])});
