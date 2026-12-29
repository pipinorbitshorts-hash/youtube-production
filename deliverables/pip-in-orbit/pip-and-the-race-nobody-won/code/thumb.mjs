import {chromium} from 'playwright-core';import {build} from 'esbuild';import fs from 'fs';
await build({entryPoints:['src/movie.js'],bundle:true,outfile:'out/thumb.bundle.js',logLevel:'error'});
const font=fs.readFileSync('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2').toString('base64');
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.setContent(`<style>@font-face{font-family:Lilita;src:url(data:font/woff2;base64,${font})}</style><body></body>`);await p.evaluate(()=>document.fonts.load('50px Lilita'));await p.addScriptTag({path:'out/thumb.bundle.js'});
for(const v of[0,1])fs.writeFileSync(`out/thumb${v}.jpg`,Buffer.from((await p.evaluate(v=>window.thumb(v),v)).split(',')[1],'base64'));await b.close();
