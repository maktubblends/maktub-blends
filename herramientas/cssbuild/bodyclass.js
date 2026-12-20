// Las clases de página que ponen los scripts del pie (mk-club-page, mk-prep-page, mk-about-page, mk-oe-page-*) también valen desde el primer pintado, por la URL canónica
const fs=require('fs');const U=require('./selutil.js');const f=process.argv[2];let css=fs.readFileSync(f,'utf8');let n=0;
const c=p=>':has(link[rel=canonical][href$="/'+p+'/"])';
const MAP={'mk-club-page':['club-maktub','experiencia-maktub','nosotros','venta-mayorista','preguntasfrecuentes'],'mk-prep-page':['preparacion'],'mk-about-page':['nosotros','venta-mayorista'],'mk-oe-page-prep':['preparacion'],'mk-oe-page-about':['nosotros'],'mk-oe-page-club':['club-maktub']};
css=css.replace(/(^|[{};])([^{};@]*body\.mk-(?:club|prep|about|oe-page-prep|oe-page-about|oe-page-club)(?:-page)?\b[^{};]*)\{/g,(m,pre,sel0)=>{const [cm,sel]=U.lead(sel0);
  const add=[];for(const p of U.splitTop(sel)){let q=p,ch=false;for(const k in MAP){const re=new RegExp('body\\.'+k+'(?![\\w-])','g');if(re.test(q)){q=q.replace(re,'body.template-page:where(html:is('+MAP[k].map(c).join(',')+') body)');ch=true}}if(ch)add.push(q.replace(/>\[role=main\]/g,'>:is([role=main],.mt-4:has(>.page-header))'))}
  if(!add.length)return m;n+=add.length;return pre+cm+sel+','+add.join(',')+'{'});
fs.writeFileSync(f,css);console.log('clases de pagina agregadas',n);
// Preparación: clases que ponen los scripts (".mk-prep-page" sin "body." y ".mk-prep" en la columna de contenido) también por la URL canónica, para el contenido nativo (sin esperar al sello)
{let css2=fs.readFileSync(f,'utf8'),n2=0;const P=':has(link[rel=canonical][href$="/preparacion/"])';
css2=css2.replace(/(^|[{};])([^{};@]*\.mk-prep(?:-page)?(?![\w-])[^{};]*)\{/g,(m,pre,sel0)=>{const [cm,sel]=U.lead(sel0);const add=[];
 for(const p of U.splitTop(sel)){if(/:where\(html:is\(/.test(p))continue;let q=p,ch=false;
  if(/(^|[\s>+~])\.mk-prep-page(?![\w-])/.test(q)){q=q.replace(/(^|[\s>+~])\.mk-prep-page(?![\w-])/g,'$1body.template-page:where(html:is('+P+') body)');ch=true}
  if(/\.mk-prep(?![\w-])/.test(q)){q=q.replace(/\.mk-prep(?![\w-])/g,'.col-md-10:where(html:is('+P+') section.user-content .col-md-10)');ch=true}
  if(ch&&!sel.includes(q))add.push(q)}
 if(!add.length)return m;n2+=add.length;return pre+cm+sel+','+add.join(',')+'{'});
fs.writeFileSync(f,css2);console.log('preparacion: selectores agregados',n2)}
