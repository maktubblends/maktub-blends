// Las clases de página que ponen los scripts del pie (mk-club-page, mk-prep-page, mk-about-page, mk-oe-page-*) también valen desde el primer pintado, por la URL canónica
const fs=require('fs');const U=require('./selutil.js');const f=process.argv[2];let css=fs.readFileSync(f,'utf8');let n=0;
const c=p=>':has(link[rel=canonical][href$="/'+p+'/"])';
const MAP={'mk-club-page':['club-maktub','experiencia-maktub','nosotros','venta-mayorista','preguntasfrecuentes'],'mk-prep-page':['preparacion'],'mk-about-page':['nosotros','venta-mayorista'],'mk-oe-page-prep':['preparacion'],'mk-oe-page-about':['nosotros'],'mk-oe-page-club':['club-maktub']};
css=css.replace(/(^|[{};])([^{};@]*body\.mk-(?:club|prep|about|oe-page-prep|oe-page-about|oe-page-club)(?:-page)?\b[^{};]*)\{/g,(m,pre,sel0)=>{const [cm,sel]=U.lead(sel0);
  const add=[];for(const p of U.splitTop(sel)){let q=p,ch=false;for(const k in MAP){const re=new RegExp('body\\.'+k+'(?![\\w-])','g');if(re.test(q)){q=q.replace(re,'body.template-page:where(html:is('+MAP[k].map(c).join(',')+') body)');ch=true}}if(ch)add.push(q.replace(/>\[role=main\]/g,'>:is([role=main],.mt-4:has(>.page-header))'))}
  if(!add.length)return m;n+=add.length;return pre+cm+sel+','+add.join(',')+'{'});
fs.writeFileSync(f,css);console.log('clases de pagina agregadas',n);
