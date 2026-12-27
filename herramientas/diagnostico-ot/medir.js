const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const arg=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:(A[i+1]&&!A[i+1].startsWith('--')?A[i+1]:true)};
const url=arg('url'),N=+arg('runs',5),dev=arg('device','mobile'),tag=arg('tag','x'),probe=!!arg('probe',false),cpu=+arg('cpu',4),net=arg('net','slow4g'),warm=!!arg('warm',false);
const off=(arg('off','')||'').split(',').filter(Boolean);
const over={};A.forEach((v,i)=>{if(v==='--override'){const[k,p]=A[i+1].split('=');over[k]=p}});
if(!url){console.log('uso: node medir.js --url URL [--runs 5] [--device mobile|desktop] [--tag t] [--probe] [--off k1,k2] [--override f=ruta] [--cpu 4] [--net slow4g|none] [--warm]');process.exit(1)}
const init=`(()=>{
const P=window.__P={mo:{},iv:{},to:{},lt:[],lcp:0,cls:0,fcp:0};const OFF=new Set(${JSON.stringify(off)});
function site(){const s=(new Error().stack||'').split('\\n');for(const l of s){const m=l.match(/(maktub-[a-z]+\\.min\\.js):(\\d+):(\\d+)/);if(m)return m[1]+':'+m[2]+':'+m[3]}return 'otros'}
try{new PerformanceObserver(l=>{for(const e of l.getEntries())P.lt.push([e.startTime,e.duration])}).observe({type:'longtask',buffered:true});
new PerformanceObserver(l=>{for(const e of l.getEntries())P.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)P.cls+=e.value}).observe({type:'layout-shift',buffered:true});
new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.name==='first-contentful-paint')P.fcp=e.startTime}).observe({type:'paint',buffered:true})}catch(e){}
${probe||off.length?`
const NM=window.MutationObserver;
window.MutationObserver=function(cb){const k='mo:'+site();if(OFF.has(k))return{observe(){},disconnect(){},takeRecords(){return[]}};
const r=P.mo[k]||(P.mo[k]={n:0,calls:0,ms:0,recs:0,t:{}});r.n++;
const o=new NM(function(rs,ob){const t=performance.now();try{return cb.call(this,rs,ob)}finally{r.calls++;r.ms+=performance.now()-t;r.recs+=rs.length}});
const ob=o.observe.bind(o);o.observe=function(t,op){r.t[(t.nodeName||'?')+(op&&op.subtree?'+sub':'')]=1;return ob(t,op)};return o};
window.MutationObserver.prototype=NM.prototype;
for(const [nm,key] of [['setInterval','iv'],['setTimeout','to']]){const N0=window[nm];
window[nm]=function(f,d,...a){if(typeof f!=='function')return N0.call(this,f,d,...a);const k=key+':'+site();if(OFF.has(k))return 0;
const r=P[key][k]||(P[key][k]={n:0,fires:0,ms:0,delay:d});r.n++;
return N0.call(this,function(...x){const t=performance.now();try{return f.apply(this,x)}finally{r.fires++;r.ms+=performance.now()-t}},d,...a)}}
`:''}
})();`;
const med=a=>{a=a.slice().sort((x,y)=>x-y);const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
(async()=>{
const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const out=[];
for(let i=0;i<N;i++){
 const ctx=await br.newContext(dev==='mobile'?{viewport:{width:412,height:823},deviceScaleFactor:1.75,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'}:{viewport:{width:1350,height:940}});
 await ctx.addInitScript(init);
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=(over.DOC&&r.request().url()===url&&r.request().resourceType()==='document')?'DOC.html':Object.keys(over).find(k=>u.pathname.endsWith('/'+k));
  if(f){const b=fs.readFileSync(over[f]);return r.fulfill({status:200,body:b,contentType:f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.css')?'text/css; charset=utf-8':'application/javascript; charset=utf-8',headers:{'access-control-allow-origin':'*'}})}
  return r.continue()});
 const pg=await ctx.newPage();const cdp=await ctx.newCDPSession(pg);
 await cdp.send('Performance.enable');
 if(cpu>1)await cdp.send('Emulation.setCPUThrottlingRate',{rate:cpu});
 if(net==='slow4g'){await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8})}
 let reqs=0,bytes=0;await cdp.send('Network.enable');cdp.on('Network.requestWillBeSent',()=>reqs++);cdp.on('Network.loadingFinished',e=>bytes+=e.encodedDataLength);
 const trace=[];const tf=process.env.TRACE&&i===0;
 if(tf){await br.startTracing(pg,{categories:['devtools.timeline','disabled-by-default-devtools.timeline','disabled-by-default-devtools.timeline.stack','v8.execute'],screenshots:false})}
 const t0=Date.now();
 await pg.goto(url,{waitUntil:'load',timeout:120000}).catch(e=>console.error('goto',e.message));
 await pg.waitForTimeout(5000);
 const m=await cdp.send('Performance.getMetrics');const M=Object.fromEntries(m.metrics.map(x=>[x.name,x.value]));
 const d=await pg.evaluate(()=>({P:window.__P,TK:window.__TK||[],dom:document.querySelectorAll('*').length,tt:performance.timing.loadEventEnd-performance.timing.navigationStart}));
 let forced=null;
 if(tf){const buf=await br.stopTracing();const ev=JSON.parse(buf.toString()).traceEvents;const agg={};
  for(const e of ev){if((e.name==='Layout'||e.name==='UpdateLayoutTree'||e.name==='RecalculateStyles')&&e.ph==='X'){const st=(e.args&&((e.args.beginData&&e.args.beginData.stackTrace)||(e.args.data&&e.args.data.stackTrace)))||null;if(st&&st.length){const f=st[0];const k=e.name+' '+(f.url||'').split('/').pop()+':'+(f.lineNumber+1)+':'+(f.columnNumber+1)+' '+(f.functionName||'');const a=agg[k]||(agg[k]={n:0,ms:0});a.n++;a.ms+=e.dur/1000}}}
  forced=Object.entries(agg).sort((x,y)=>y[1].ms-x[1].ms).slice(0,25).map(([k,v])=>({k,n:v.n,ms:+v.ms.toFixed(1)}))}
 const fcp=d.P.fcp,end=d.tt+5000;let tbt=0,nlt=0;for(const [s,du] of d.P.lt){if(s>=fcp&&s<=end){tbt+=Math.max(0,du-50);nlt++}}
 out.push({fcp:fcp,lcp:d.P.lcp,cls:+d.P.cls.toFixed(4),tbt:Math.round(tbt),longtasks:nlt,layouts:M.LayoutCount,layoutMs:Math.round(M.LayoutDuration*1000),styles:M.RecalcStyleCount,styleMs:Math.round(M.RecalcStyleDuration*1000),scriptMs:Math.round(M.ScriptDuration*1000),taskMs:Math.round(M.TaskDuration*1000),reqs,kb:Math.round(bytes/1024),dom:d.dom,probe:probe?{mo:d.P.mo,iv:d.P.iv,to:d.P.to,TK:d.TK}:undefined,forced});
 await ctx.close();
}
await br.close();
const keys=['fcp','lcp','cls','tbt','longtasks','layouts','layoutMs','styles','styleMs','scriptMs','taskMs','reqs','kb','dom'];
const sum={};for(const k of keys){const v=out.map(o=>o[k]);sum[k]={med:+med(v).toFixed(4),min:Math.min(...v),max:Math.max(...v)}}
const dir=path.join(__dirname,'resultados');fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,`${tag}-${dev}.json`),JSON.stringify({tag,url,dev,N,cpu,net,off,over,sum,runs:out},null,1));
console.log(`${tag} ${dev} N=${N}`);for(const k of keys)console.log(k.padEnd(10),String(sum[k].med).padStart(9),'  ['+sum[k].min+' – '+sum[k].max+']');
if(probe){const agg={mo:{},iv:{},to:{}};for(const o of out)for(const t of ['mo','iv','to'])for(const [k,v] of Object.entries(o.probe[t])){const a=agg[t][k]||(agg[t][k]={n:[],ms:[],calls:[],fires:[],recs:[],delay:v.delay,t:v.t});a.n.push(v.n);a.ms.push(v.ms);a.calls.push(v.calls||0);a.fires.push(v.fires||0);a.recs.push(v.recs||0)}
 for(const t of ['mo','iv','to']){console.log('\n== '+t.toUpperCase()+' (mediana por carga)');const rows=Object.entries(agg[t]).map(([k,a])=>({k,n:med(a.n),ms:+med(a.ms).toFixed(2),c:med(t==='mo'?a.calls:a.fires),r:med(a.recs),d:a.delay,tg:a.t?Object.keys(a.t).join('|'):''})).sort((x,y)=>y.ms-x.ms).slice(0,t==='to'?12:30);
  for(const r of rows)console.log(`${String(r.ms).padStart(8)} ms  n=${r.n} ${t==='mo'?'cb='+r.c+' rec='+r.r+' '+r.tg:'disp='+r.c+' d='+r.d}  ${r.k}`)}}
if(probe&&out[0].probe.TK&&out[0].probe.TK.length){const g={};for(const o of out)for(const [tg,ms,src] of o.probe.TK){const k=tg+' '+src.replace(/\s+/g,' ');(g[k]=g[k]||[]).push(ms)}
 console.log('\n== TAREAS DEL PLANIFICADOR (ms por tarea, mediana; presupuesto 8/12)');for(const [k,v] of Object.entries(g).map(([k,v])=>[k,v]).sort((x,y)=>med(y[1])-med(x[1])).slice(0,22))console.log(String(med(v).toFixed(1)).padStart(8),'ms  x'+v.length+'  '+k)}
if(out[0].forced){console.log('\n== LAYOUT/ESTILOS FORZADOS (traza, corrida 1)');for(const f of out[0].forced)console.log(`${String(f.ms).padStart(8)} ms  n=${f.n}  ${f.k}`)}
})();
