import {chromium} from 'playwright-core';import {build} from 'esbuild';import fs from 'fs';
const what=process.argv[2]||'all';await build({entryPoints:['bake.js'],bundle:true,outfile:'out/bake.props.js',logLevel:'error'});
const font=fs.readFileSync('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2').toString('base64');
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.setDefaultTimeout(0);p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.setContent(`<style>@font-face{font-family:Lilita;src:url(data:font/woff2;base64,${font})}</style><body></body>`);await p.evaluate(()=>document.fonts.load('50px Lilita'));await p.addScriptTag({path:'out/bake.props.js'});
const sv=(f,d)=>fs.writeFileSync('out/spr/'+f+'.png',Buffer.from(d.split(',')[1],'base64'));
if(what=='chars'||what=='all'){const M={};for(const n of await p.evaluate(()=>chars()))for(let y=-60;y<=60;y+=15){const o=await p.evaluate(([n,y])=>char(n,y),[n,y]);sv(`c_${n}_${y}`,o.img);M[n]={f:o.f,hh:o.hh,R:o.R}}fs.writeFileSync('out/spr/chars.json',JSON.stringify(M))}
if(what=='onechar'){const M=JSON.parse(fs.readFileSync('out/spr/chars.json'));for(const n of process.argv[3].split(',')){for(let y=-60;y<=60;y+=15){const o=await p.evaluate(([n,y])=>char(n,y),[n,y]);sv(`c_${n}_${y}`,o.img);M[n]={f:o.f,hh:o.hh,R:o.R}}}fs.writeFileSync('out/spr/chars.json',JSON.stringify(M))}
if(what=='only'){const M=JSON.parse(fs.readFileSync('out/spr/props.json'));for(const n of process.argv[3].split(',')){const o=await p.evaluate(n=>prop(n),n);sv('p_'+n,o.img);M[n]=[o.w,o.h]}fs.writeFileSync('out/spr/props.json',JSON.stringify(M))}
if(what=='props'||what=='all'){const M={};for(const n of await p.evaluate(()=>props())){const o=await p.evaluate(n=>prop(n),n);sv('p_'+n,o.img);M[n]=[o.w,o.h]}fs.writeFileSync('out/spr/props.json',JSON.stringify(M))}
if(what=='fridge'||what=='all'){sv('fridge_ext',await p.evaluate(()=>fridge(0,1.5)));sv('fridge_cut',await p.evaluate(()=>fridge(1,1.5)));for(const a of [0,2,4,6,8,10,13,16,20,25,30,36,42,50,58,66,74,82,90])sv('door_'+a,await p.evaluate(a=>door(a,1.2),a))}
if(what=='bg'||what=='all'){for(const d of [0,1]){const k=1.4;let i=0;for(const X of [-800,2000]){for(const Y of [-2700,-1100]){sv(`bg${d}_${X}_${Y}`,await p.evaluate(a=>bg(...a),[d,X,Y,2800,1600,k]))}}}}
await b.close();
