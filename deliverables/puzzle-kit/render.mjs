// node render.mjs <scene> [stills t,t,..]  | full render uses N browser workers writing segments
import {chromium} from 'playwright-core';import {build} from 'esbuild';import fs from 'fs';import {spawn,execSync} from 'child_process';
const [,,name,mode]=process.argv;const FPS=30,N=4;
await build({entryPoints:[`src/${name}.js`],bundle:true,outfile:`out/${name}.bundle.js`,logLevel:'error'});
const font=fs.readFileSync('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2').toString('base64');
async function page(){const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>(m.type()=='error'||m.text().startsWith('normal'))&&console.log(m.text()));
 await p.setContent(`<style>@font-face{font-family:Lilita;src:url(data:font/woff2;base64,${font})}</style><body></body>`);await p.evaluate(()=>document.fonts.load('50px Lilita'));await p.addScriptTag({path:`out/${name}.bundle.js`});return[b,p]}
const grab=async(p,t)=>Buffer.from((await p.evaluate(t=>window.frame(t),t)).split(',')[1],'base64');
if(mode){const[b,p]=await page();const T=mode.split(',').map(Number);const t0=Date.now();const fs_=[];for(const t of T){const f=`out/${name}_${t.toFixed(2)}.jpg`;fs.writeFileSync(f,await grab(p,t));fs_.push(f)}console.log('ms/frame',(Date.now()-t0)/T.length);
 
 fs.writeFileSync(`out/${name}.sfx.json`,JSON.stringify(await p.evaluate(()=>({sfx:window.SFX||[],music:window.MUSIC||[],dur:window.DUR}))));await b.close();execSync(`ffmpeg -y -loglevel error ${fs_.map(f=>`-i ${f}`).join(' ')} -filter_complex "${fs_.map((_,i)=>`[${i}]scale=360:-1[a${i}]`).join(';')};${fs_.map((_,i)=>`[a${i}]`).join('')}${fs_.length>1?`xstack=inputs=${fs_.length}:layout=${fs_.map((_,i)=>`${i%5*360}_${Math.floor(i/5)*640}`).join('|')}:fill=black`:'null'}" -frames:v 1 out/${name}_sheet.jpg`)}
else{const segs=[];await Promise.all([...Array(N).keys()].map(async w=>{const[b,p]=await page();const D=await p.evaluate(()=>window.DUR);const F=Math.round(D*FPS),a=Math.floor(F*w/N),z=Math.floor(F*(w+1)/N);const o=`out/${name}_seg${w}.mp4`;segs[w]=o;
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-r',FPS,o],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<z;i++){const buf=await grab(p,i/FPS);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('seg',w,'done')}));
 fs.writeFileSync(`out/${name}.txt`,segs.map(s=>`file '${s.split('/')[1]}'`).join('\n'));execSync(`ffmpeg -y -loglevel error -f concat -i out/${name}.txt -c copy out/${name}_video.mp4`)}
