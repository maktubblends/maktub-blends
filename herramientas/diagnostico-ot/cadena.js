// Cadena de carga: inicio/fin de cada solicitud (ms desde navegación) bajo móvil lento. uso: node cadena.js URL [--override f=ruta]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const A=process.argv.slice(2);const url=A[0];const over={};A.forEach((v,i)=>{if(v==='--override'){const[k,p]=A[i+1].split('=');over[k]=p}});
(async()=>{const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const ctx=await br.newContext({viewport:{width:412,height:823},deviceScaleFactor:1.75,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'});
await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=Object.keys(over).find(k=>u.pathname.endsWith('/'+k));if(f)return r.fulfill({status:200,body:fs.readFileSync(over[f]),contentType:f.endsWith('.css')?'text/css; charset=utf-8':'application/javascript; charset=utf-8',headers:{'access-control-allow-origin':'*'}});return r.continue()});
const pg=await ctx.newPage();const cdp=await ctx.newCDPSession(pg);await cdp.send('Network.enable');await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});
const rows={};let t0=null;cdp.on('Network.requestWillBeSent',e=>{if(t0===null)t0=e.timestamp;rows[e.requestId]={u:e.request.url,s:e.timestamp-t0,type:e.type,prio:e.request.initialPriority}});
cdp.on('Network.loadingFinished',e=>{if(rows[e.requestId]){rows[e.requestId].e=e.timestamp-t0;rows[e.requestId].b=e.encodedDataLength}});
await pg.goto(url,{waitUntil:'load',timeout:120000}).catch(()=>{});await pg.waitForTimeout(3000);
const fcp=await pg.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0]?.startTime);
console.log('FCP',Math.round(fcp));
Object.values(rows).filter(r=>/maktubblends|jsdelivr/.test(r.u)).sort((a,b)=>a.s-b.s).slice(0,26).forEach(r=>console.log(String(Math.round(r.s*1000)).padStart(6),String(Math.round((r.e||0)*1000)).padStart(6),String(Math.round((r.b||0)/1024)).padStart(5)+'KB',r.type.padEnd(10),r.prio.padEnd(8),r.u.replace(/https:\/\/(www\.)?/,'').slice(0,100)));
await br.close()})();
