const fs=require('fs');const postcss=require('postcss');const sp=require('postcss-selector-parser');
const R='/home/claude/maktub-blends/tienda-widgets/';
const corpus=[fs.readFileSync('pagetoks.txt','utf8'),fs.readFileSync(R+'maktub-tema.min.js','utf8'),fs.readFileSync(R+'maktub-diferido.min.js','utf8'),fs.readFileSync('corpus/maktub-ajustes-1213.js','utf8'),fs.readFileSync('corpus/maktub-ajustes-1112.js','utf8'),fs.readFileSync('corpus/sello.html','utf8')].join('\n');
const present=new Set(corpus.match(/mk-[\w-]+/g)||[]);
// prefijos dinamicos: "mk-xxx-"+ o `mk-xxx-${
const dyn=[...corpus.matchAll(/["'`](mk-[\w-]*-)["'`]\s*\+|`(mk-[\w-]*-)\$\{/g)].map(m=>m[1]||m[2]);
const has=t=>present.has(t)||dyn.some(p=>t.startsWith(p));
const css=fs.readFileSync(process.argv[2],'utf8');
const root=postcss.parse(css);
let removed=0,kept=0,bytesRemoved=0;const removedList=[];
function deadSel(sel){let dead=false;try{sp(s=>{s.walkClasses(c=>{if(c.value.startsWith('mk-')&&!has(c.value))dead=true});s.walkIds(c=>{if(c.value.startsWith('mk-')&&!has(c.value))dead=true})}).processSync(sel)}catch(e){return false}return dead}
// una regla es muerta solo si TODOS sus selectores son muertos, y el token muerto esta en un compuesto que no esta dentro de :not()
function deadSelStrict(sel){let dead=false;try{const ast=sp().astSync(sel);ast.each(s=>{s.walk(n=>{if((n.type==='class'||n.type==='id')&&n.value.startsWith('mk-')&&!has(n.value)){let p=n.parent,inNot=false;while(p){if(p.type==='pseudo'&&/^:(not|is|where|has)$/.test(p.value)){inNot=true}p=p.parent}if(!inNot)dead=true}})})}catch(e){return false}return dead}
root.walkRules(r=>{if(r.parent&&r.parent.type==='atrule'&&/keyframes/i.test(r.parent.name))return;const sels=r.selectors;const allDead=sels.every(s=>deadSelStrict(s));if(allDead){bytesRemoved+=r.toString().length;removed++;removedList.push(r.selector.slice(0,120));r.remove()}else kept++});
root.walkAtRules(a=>{if(a.nodes&&a.nodes.length===0&&/media|supports|layer/.test(a.name))a.remove()});
fs.writeFileSync(process.argv[3],root.toString());
fs.writeFileSync('removed-rules.txt',removedList.join('\n'));
console.log({removed,kept,bytesRemoved,tokensPresent:present.size,dyn});
