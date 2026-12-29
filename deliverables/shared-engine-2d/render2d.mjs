// node render2d.mjs <scene> [t,t,..]  2D canvas Shorts. With times: contact sheet. Without: full video in N parallel browsers.
import {chromium} from 'playwright-core';import {build} from 'esbuild';import fs from 'fs';import {spawn,execSync} from 'child_process';
const [,,name,mode]=process.argv,FPS=30,N=+(process.env.WORKERS||4);
await build({entryPoints:[`src2d/${name}.js`],bundle:true,outfile:`out/${name}.bundle.js`,logLevel:'error'});
const F=[['Anton','anton',400],['Barlow','barlow-condensed',700],['Chakra','chakra-petch',700],['Grotesk','space-grotesk',700],['Archivo','archivo-black',400],['Orbitron','orbitron',900],['Typewriter','special-elite',400],['Slab','alfa-slab-one',400],['Bebas','bebas-neue',400],['InterB','inter',800],['InterM','inter',500]];
const css=F.map(([n,p,w])=>`@font-face{font-family:${n};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${p}/files/${p}-latin-${w}-normal.woff2`).toString('base64')})}`).join('');
const TL=JSON.parse(fs.readFileSync(`out/${name}.tl.json`));
if(process.env.WIDE){TL.W=1920;TL.H=1080}
const dir=`out/${name}_frames`,imgs=fs.existsSync(dir)?fs.readdirSync(dir).sort().map(f=>fs.readFileSync(`${dir}/${f}`).toString('base64')):[];
async function page(){const b=await chromium.launch({executablePath:process.env.CHROME||'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
 await p.setContent(`<style>${css}</style><body></body>`);await p.evaluate(async([f,tl,im])=>{await Promise.all(f.map(n=>document.fonts.load(`50px ${n}`)));window.TL=tl;window.IMGS=await Promise.all(im.map(async b=>{const i=new Image();i.src='data:image/jpeg;base64,'+b;await i.decode();return i}))},[F.map(f=>f[0]),TL,imgs]);
 await p.addScriptTag({path:`out/${name}.bundle.js`});return[b,p]}
const grab=async(p,t)=>Buffer.from((await p.evaluate(t=>window.frame(t),t)).split(',')[1],'base64');
if(mode){const[b,p]=await page();const T=mode.split(',').map(Number),t0=Date.now(),fs_=[];for(const t of T){const f=`out/${name}_${t.toFixed(2)}.jpg`;fs.writeFileSync(f,await grab(p,t));fs_.push(f)}console.log(name,'ms/frame',Math.round((Date.now()-t0)/T.length));await b.close();
 execSync(`ffmpeg -y -loglevel error ${fs_.map(f=>`-i ${f}`).join(' ')} -filter_complex "${fs_.map((_,i)=>`[${i}]scale=400:-1[a${i}]`).join(';')};${fs_.map((_,i)=>`[a${i}]`).join('')}${fs_.length>1?`xstack=inputs=${fs_.length}:layout=${fs_.map((_,i)=>`${i%5*400}_${Math.floor(i/5)*(process.env.WIDE?225:711)}`).join('|')}:fill=black`:'null'}" -frames:v 1 out/${name}_sheet.jpg`)}
else{const segs=[],nF=Math.round(TL.dur*FPS);await Promise.all([...Array(N).keys()].map(async w=>{const[b,p]=await page();const a=Math.floor(nF*w/N),z=Math.floor(nF*(w+1)/N),o=`out/${name}_seg${w}.mp4`;segs[w]=o;
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf',process.env.CRF||'17','-preset','fast','-pix_fmt','yuv420p','-r',FPS,o],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<z;i++){const buf=await grab(p,i/FPS);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()}));
 fs.writeFileSync(`out/${name}.txt`,segs.map(s=>`file '${s.split('/')[1]}'`).join('\n'));execSync(`ffmpeg -y -loglevel error -f concat -i out/${name}.txt -c copy out/${name}_video.mp4`);console.log(name,'rendered',nF)}
