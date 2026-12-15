// Copia las reglas de .mk-info-row para que valgan desde el primer pintado (antes de que el script ponga la clase)
const fs=require('fs');const U=require('./selutil.js');const f=process.argv[2];let css=fs.readFileSync(f,'utf8');
const R='.form-row:where(:has(>.col-1>.product-banner-service-image))';
const FIRST='.form-row:where(:not(.form-row:has(>.col-1>.product-banner-service-image)~.form-row))';
const LAST='.form-row:where(:not(:has(~.form-row>.col-1>.product-banner-service-image)))';
let n=0;
css=css.replace(/(^|[{};])([^{};@]*mk-info-(?:row|first|last)[^{};]*)\{/g,(m,pre,sel0)=>{const [cm,sel]=U.lead(sel0);
  const parts=U.splitTop(sel);const add=[];
  for(const p of parts){if(!/mk-info-(row|first|last)/.test(p))continue;
    let q=p.replace(/\.mk-info-row/g,R).replace(/\.mk-info-first/g,FIRST).replace(/\.mk-info-last/g,LAST);
    if(/mk-info-(row|first|last)/.test(q))continue; add.push(q)}
  if(!add.length)return m; n+=add.length; return pre+cm+sel+','+add.join(',')+'{'});
fs.writeFileSync(f,css);console.log('info-rows selectores agregados',n);
