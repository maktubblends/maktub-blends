// Arma maktub-estilos.css: los bloques que hoy inyectan los scripts, en el mismo orden,
// con los propios de una página acotados con :where() (sin cambiar la especificidad).
const fs = require('fs');
const postcss = require('postcss');
const sp = require('postcss-selector-parser');
const all = {};
for (const f of ['home', 'prod', 'prep', 'venta', 'club']) for (const s of require('./' + f + '.json').st) all[s.h] = s;
all['1m44jwo'] = { id: '', text: fs.readFileSync('fmap.css', 'utf8').replace(/\n$/, '') };

const canon = p => `link[rel=canonical][href$="${p}"]`;
// Ámbitos: cond para body (clase) o para html (:has canonical)
const S = {
  home: { body: '.template-home' },
  product: { body: '.template-product' },
  infoPolish: { html: `:is(${['/preparacion/', '/club-maktub/', '/nosotros/'].map(p => ':has(' + canon(p) + ')').join(',')})` },
  prep: { html: `:has(${canon('/preparacion/')})` },
  venta: { html: `:has(${canon('/venta-mayorista/')})` },
  noVenta: { html: `:not(:has(${canon('/venta-mayorista/')}))` },
  clubBtn: { html: `:not(:has(${canon('/club-maktub/')})):not(:has(>body.template-cart))` },
};
const ORDER = [
  ['1csrcos', 'clubBtn'],
  '1c7947y', '13wfy1q', ['85upr8', 'home'], '13broro', '1islx81', '61j5o1', '1dp56b0', '1841yzf', 'yrcl3l', '8ch8r2', '1q6975u',
  ['3qjgz6', 'infoPolish'],
  '1sipahy', '11dvcsb', '1y2iflq', '1u9qgwa', '1kwtj8s', 'qgdl82', '5j6xd', 'm771pt', 'zoh2cf', 'emcuu9', '1m8b93a', '1odlbun', 'kcqpgl',
  '12tv3fb', '1fvwnbs', 'l9ttwm', '1rx2ypf', '1n6imx9', '1gpwczr', 'y5s8t0', ['1kqf6f9', 'home'], '13h0fq4', '1au7bv5',
  ['12nfd2w', 'noVenta'], ['cdjb0o', 'venta'], '1n3s9cc', ['m29m9q', 'venta'], ['1ih0psb', 'venta'], '14wqbla', ['qxq7nt', 'prep'],
  '1m44jwo', '1i0kzw9', 'vknjwy', '1g0msjb', ['evgow8', 'product'], '1q5xt09', '1uy3z5z', '10sgx24',
];

function scopeSel(sel, sc) {
  return sp(root => {
    root.each(complex => {
      const nodes = complex.nodes;
      // compuestos: separar por combinadores
      const tagIdx = t => nodes.findIndex(n => n.type === 'tag' && n.value.toLowerCase() === t);
      const pseudoRoot = nodes.findIndex(n => n.type === 'pseudo' && n.value === ':root');
      if (sc.body) {
        const bi = tagIdx('body');
        if (bi >= 0) { complex.insertAfter(nodes[bi], sp.pseudo({ value: ':where', nodes: [sp.selector({ nodes: [sp.className({ value: sc.body.slice(1) })] })] })); return; }
        const hi = tagIdx('html') >= 0 ? tagIdx('html') : pseudoRoot;
        if (hi >= 0) { complex.insertAfter(nodes[hi], sp.pseudo({ value: ':where', nodes: [sp.selector({ nodes: [sp.pseudo({ value: ':has', nodes: [sp.selector({ nodes: [sp.combinator({ value: '>' }), sp.tag({ value: 'body' }), sp.className({ value: sc.body.slice(1) })] })] })] })] })); return; }
        complex.prepend(sp.combinator({ value: ' ' }));
        complex.prepend(sp().astSync(':where(html:has(>body' + sc.body + '))').first.first);
      } else {
        const hi = tagIdx('html') >= 0 ? tagIdx('html') : pseudoRoot;
        const cond = sp().astSync(':where(html' + sc.html + ')').first.first;
        if (hi >= 0) { const c2 = sp().astSync(':where(' + sc.html + ')').first.first; complex.insertAfter(nodes[hi], c2); return; }
        complex.prepend(sp.combinator({ value: ' ' }));
        complex.prepend(cond);
      }
    });
  }).processSync(sel);
}

let out = '/* Maktub Blends: estilos de la tienda cargados desde la cabecera. Generado por cssbuild/build.js */\n/*css-avanzado*/' + fs.readFileSync('csscode.css', 'utf8') + '\n';
const used = [];
for (const e of ORDER) {
  const [h, sc] = Array.isArray(e) ? e : [e, null];
  const b = all[h];
  if (!b) throw new Error('falta ' + h);
  used.push(h);
  let css = b.text;
  if (sc) {
    const ast = postcss.parse(css);
    ast.walkRules(r => {
      if (r.parent && r.parent.type === 'atrule' && /keyframes$/i.test(r.parent.name)) return;
      r.selector = scopeSel(r.selector, S[sc]);
    });
    css = ast.toString();
  }
  out += `/*${b.id || h}${sc ? ' [' + sc + ']' : ''}*/` + css + '\n';
}
out += fs.readFileSync('anti-salto.css', 'utf8');
out += ':root{--mk-css:1}\n';
fs.writeFileSync('maktub-estilos.css', out);
fs.writeFileSync('hashes.json', JSON.stringify(used));
console.log('bytes', out.length, 'bloques', used.length);
