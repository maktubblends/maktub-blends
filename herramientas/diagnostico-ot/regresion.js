// Regresión visual/funcional ligera: CLS, desbordes horizontales y errores JS en 8 anchos. Uso:
// node regresion.js --pages "/,/te/" --runs 3 [--override archivo=ruta ...] --tag x
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const arg=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A[i+1]};
const pages=(arg('pages','/')).split(','),N=+arg('runs',3),tag=arg('tag','reg');const over={};A.forEach((v,i)=>{if(v==='--override'){const[k,p]=A[i+1].split('=');over[k]=p}});
const W=[320,360,390,430,768,1024,1440,1920];
(async()=>{const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});const res=[];
for(const p of pages)for(const w of W){const row={p,w,cls:[],ovf:0,err:new Set(),dom:0,h:[]};
 for(let i=0;i<N;i++){const mob=w<=768;const ctx=await br.newContext({viewport:{width:w,height:mob?800:900},deviceScaleFactor:mob?2:1,isMobile:mob});
  await ctx.addInitScript(`window.__c=0;new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__c+=e.value}).observe({type:'layout-shift',buffered:true});window.__e=[];window.addEventListener('error',e=>window.__e.push(String(e.message).slice(0,120)))`);
  await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=Object.keys(over).find(k=>u.pathname.endsWith('/'+k));if(f)return r.fulfill({status:200,body:fs.readFileSync(over[f]),contentType:f.endsWith('.css')?'text/css; charset=utf-8':'application/javascript; charset=utf-8',headers:{'access-control-allow-origin':'*'}});return r.continue()});
  const pg=await ctx.newPage();const cdp=await ctx.newCDPSession(pg);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  await pg.goto('https://www.maktubblends.com.ar'+p,{waitUntil:'load',timeout:90000}).catch(()=>{});await pg.waitForTimeout(4500);
  const d=await pg.evaluate(()=>({c:window.__c,ovf:document.documentElement.scrollWidth>document.documentElement.clientWidth+1,e:window.__e,dom:document.querySelectorAll('*').length,h:document.documentElement.scrollHeight}));
  row.cls.push(+d.c.toFixed(4));if(d.ovf)row.ovf++;d.e.forEach(x=>row.err.add(x));row.dom=d.dom;row.h.push(d.h);await ctx.close()}
 row.err=[...row.err];res.push(row);console.log(`${p.padEnd(24)} ${String(w).padStart(4)}px  CLS max ${Math.max(...row.cls).toFixed(4)}  desborde ${row.ovf}/${N}  alto ${Math.min(...row.h)}-${Math.max(...row.h)}  errores ${row.err.length?row.err.join(';'):'0'}`)}
await br.close();fs.mkdirSync(path.join(__dirname,'resultados'),{recursive:true});fs.writeFileSync(path.join(__dirname,'resultados',`${tag}-regresion.json`),JSON.stringify(res,null,1))})();
