// Copia las reglas de .mk-editorial / .mk-content-body para que valgan desde el primer pintado (antes de que el script ponga las clases)
const fs=require('fs');const U=require('./selutil.js');const f=process.argv[2];let css=fs.readFileSync(f,'utf8');let n=0;
const ED='.user-content:where(section)', CB='.col-md-10:where(section.user-content .col-md-10)';
css=css.replace(/(^|[{};])([^{};@]*mk-(?:editorial|content-body)[^{};]*)\{/g,(m,pre,sel0)=>{const [cm,sel]=U.lead(sel0);
  const add=[];for(const p of U.splitTop(sel)){if(!/\.mk-(editorial|content-body)\b/.test(p))continue;
    const q=p.replace(/\.mk-editorial\b/g,ED).replace(/\.mk-content-body\b/g,CB);if(q!==p)add.push(q)}
  if(!add.length)return m;n+=add.length;return pre+cm+sel+','+add.join(',')+'{'});
fs.writeFileSync(f,css);console.log('editorial selectores agregados',n);
