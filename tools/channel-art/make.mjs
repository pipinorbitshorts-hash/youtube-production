// node make.mjs sheet         every 3D picture on one sheet
// node make.mjs art [slug..]  <out>/<slug>/profile.png + banner.jpg + the phone and small-size checks
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const here=import.meta.dirname,eng=path.join(here,'../../deliverables/shared-engine/node_modules'),mods=process.env.MODS||path.join(here,'node_modules');const req=createRequire(path.join(mods,'x.js'));
const {build}=req('esbuild'),{chromium}=req('playwright-core');const out=process.env.OUT||path.join(here,'out');fs.mkdirSync(out,{recursive:true});
const [,,cmd,...A]=process.argv;await build({entryPoints:[path.join(here,'art.js')],bundle:true,outfile:path.join(out,'b.js'),logLevel:'error',nodePaths:[eng],alias:{three:path.join(eng,'three')}});
const F=[['Lilita','lilita-one','lilita-one-latin-400-normal'],['Slab','alfa-slab-one','alfa-slab-one-latin-400-normal'],['Barlow','barlow-condensed','barlow-condensed-latin-700-normal'],['Chakra','chakra-petch','chakra-petch-latin-700-normal'],['Archivo','archivo-black','archivo-black-latin-400-normal'],['Bungee','bungee','bungee-latin-400-normal'],['Fredoka','fredoka','fredoka-latin-600-normal']];
const css=F.map(([n,d,f])=>`@font-face{font-family:${n};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(mods,'@fontsource',d,'files',f+'.woff2')).toString('base64')})}`).join('');
const b=await chromium.launch({executablePath:['/opt/pw-browsers/chromium_headless_shell','/usr/bin/google-chrome'].find(f=>fs.existsSync(f)),args:['--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
async function page(){const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(`<style>${css}</style>`);await p.evaluate(f=>Promise.all(f.map(n=>document.fonts.load('50px '+n))),F.map(f=>f[0]));await p.addScriptTag({path:path.join(out,'b.js')});return p}
const save=(f,u)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'))};
if(cmd==='sheet'){const p=await page();save(path.join(out,'sprites.jpg'),await p.evaluate(a=>ART.sheet(a),A))}
else{const p0=await page();let L=await p0.evaluate(()=>ART.slugs());if(A.length)L=L.filter(s=>A.includes(s));await p0.close();await Promise.all([0,1,2,3].map(async()=>{const p=await page();while(L.length){const s=L.shift();const r=await p.evaluate(s=>ART.make(s),s);save(`${out}/${s}/profile.png`,r.profile);save(`${out}/${s}/banner.jpg`,r.banner);console.log(s,(r.banner.length*.75/1e6).toFixed(1)+' MB',r.warn||'')}}))}
await b.close();
