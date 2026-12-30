// node export.mjs <scene> <outdir> [t,t,..]  : geometry, materials, per-frame matrices and overlays for bridge.py (24 fps)
import {chromium} from 'playwright-core';import {build} from 'esbuild';import fs from 'fs';import {execSync} from 'child_process';
const [,,name,dir,ts]=process.argv,FPS=24;fs.mkdirSync(dir+'/ov',{recursive:true});fs.mkdirSync(dir+'/geo',{recursive:true});
await build({entryPoints:[`src/${name}.js`],bundle:true,outfile:`out/${name}.x.js`,logLevel:'error'});
const font=fs.readFileSync('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2').toString('base64');
const exe=execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome | head -1').toString().trim();
const b=await chromium.launch({executablePath:exe,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));
await p.setContent(`<style>@font-face{font-family:Lilita;src:url(data:font/woff2;base64,${font})}</style><body></body>`);await p.evaluate(()=>document.fonts.load('50px Lilita'));await p.addScriptTag({path:`out/${name}.x.js`});
const D=await p.evaluate(()=>window.DUR),au=await p.evaluate(()=>window.AUDIO||null);if(au)fs.writeFileSync(`out/${name}.audio.json`,JSON.stringify({dur:D,...au}));
await p.evaluate(()=>{const{scene,THREE}=CTX;window.pose(0);window.LIST=[];window.GV={};
 window.b64=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
 scene.traverse(o=>{if(o.isMesh&&o.material.depthTest!==false)LIST.push(o)});
 window.gdata=o=>{const g=o.geometry;const n=g.attributes.position.count;const ix=g.index?new Uint32Array(g.index.array):new Uint32Array(n).map((_,i)=>i);return{pos:b64(new Float32Array(g.attributes.position.array)),nor:b64(new Float32Array(g.attributes.normal.array)),uv:g.attributes.uv?b64(new Float32Array(g.attributes.uv.array)):null,idx:b64(ix)}};
 window.mdata=m=>{const h=c=>'#'+c.getHexString();return{name:m.name||'',color:h(m.color),rough:m.roughness??.5,metal:m.metalness??0,op:m.opacity,transp:m.transparent,basic:!!m.isMeshBasicMaterial,em:m.emissive?h(m.emissive):null,ei:m.emissiveIntensity||0,map:m.map&&m.map.image?.toDataURL?m.map.image.toDataURL('image/png'):null,rep:m.map?[m.map.repeat.x,m.map.repeat.y]:null}}});
const meta=await p.evaluate(()=>{const mats=[],gs=[];return{objs:LIST.map(o=>{let m=mats.indexOf(o.material);if(m<0){m=mats.length;mats.push(o.material)}let g=gs.indexOf(o.geometry);if(g<0){g=gs.length;gs.push(o.geometry)}return{m,g,inst:o.isInstancedMesh?o.count:0,name:o.name,side:o.material.side,par:o.parent?LISTP(o.parent):0}}),mats:mats.map(mdata),geos:(window.GS=gs,window.MS=mats,gs.length)};function LISTP(q){return q.id}});
for(let i=0;i<meta.geos;i++)fs.writeFileSync(`${dir}/geo/${i}.json`,JSON.stringify(await p.evaluate(i=>gdata({geometry:GS[i]}),i)));
const T=ts?ts.split(',').map(Number):[...Array(Math.round(D*FPS)).keys()].map(i=>i/FPS);meta.times=T;meta.dur=D;const frames=[];
await p.evaluate(()=>{window.V0=GS.map(g=>g.attributes.position.version)});
for(const[i,t]of T.entries()){const ov=await p.evaluate(t=>overlay(t),t);fs.writeFileSync(`${dir}/ov/${String(i).padStart(5,'0')}.png`,Buffer.from(ov.split(',')[1],'base64'));
 frames.push(await p.evaluate(()=>{const f=a=>a.map(x=>+x.toFixed(5));const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};const cam=CTX.cam;
  const r={cam:f(cam.matrixWorld.elements),fov:cam.fov,o:LIST.map(o=>!vis(o)?0:o.isInstancedMesh?{i:b64(new Float32Array(o.instanceMatrix.array))}:f(o.matrixWorld.elements)),op:MS.map(m=>+m.opacity.toFixed(3)),ei:MS.map(m=>m.emissiveIntensity||0),dyn:{}};
  GS.forEach((g,i)=>{if(g.attributes.position.version!==V0[i]){V0[i]=g.attributes.position.version;r.dyn[i]=gdata({geometry:g})}});return r}))}
fs.writeFileSync(`${dir}/meta.json`,JSON.stringify(meta));fs.writeFileSync(`${dir}/frames.jsonl`,frames.map(f=>JSON.stringify(f)).join('\n'));await b.close();console.log('exported',T.length,'objects',meta.objs.length,meta.mats.map(m=>m.name||m.color).join(' '));
