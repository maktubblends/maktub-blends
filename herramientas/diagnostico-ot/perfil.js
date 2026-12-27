// Perfil de CPU (CDP Profiler) por función. uso: node perfil.js URL [filtro]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const url=process.argv[2],flt=process.argv[3]||'maktub-';
(async()=>{const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const ctx=await br.newContext({viewport:{width:412,height:823},deviceScaleFactor:1.75,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'});
const pg=await ctx.newPage();const c=await ctx.newCDPSession(pg);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:200});
await c.send('Emulation.setCPUThrottlingRate',{rate:4});await c.send('Network.enable');await c.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});
await c.send('Profiler.start');await pg.goto(url,{waitUntil:'load',timeout:120000}).catch(()=>{});await pg.waitForTimeout(6000);
const {profile}=await c.send('Profiler.stop');const dt=profile.timeDeltas;const self={};const byId={};profile.nodes.forEach(n=>byId[n.id]=n);
profile.samples.forEach((id,i)=>{self[id]=(self[id]||0)+(dt[i]||0)});
const agg={};let tot=0,own=0;for(const [id,t] of Object.entries(self)){const n=byId[id];const f=n.callFrame;tot+=t;const u=(f.url||'').split('/').pop().split('?')[0]||'(nativo/otros)';const k=u+' '+(f.functionName||'(anon)')+':'+(f.lineNumber+1)+':'+(f.columnNumber+1);if(u.includes('maktub-'))own+=t;agg[k]=(agg[k]||0)+t}
console.log('total ms',Math.round(tot/1000),'propio(maktub-*) ms',Math.round(own/1000));
const byFile={};for(const [k,t] of Object.entries(agg)){const f=k.split(' ')[0];byFile[f]=(byFile[f]||0)+t}
console.log(Object.entries(byFile).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,t])=>Math.round(t/1000)+' ms '+k).join('\n'));
console.log('--- top funciones '+flt);Object.entries(agg).filter(([k])=>k.includes(flt)).sort((a,b)=>b[1]-a[1]).slice(0,22).forEach(([k,t])=>console.log(String(Math.round(t/1000)).padStart(5),'ms',k));
await br.close()})();
