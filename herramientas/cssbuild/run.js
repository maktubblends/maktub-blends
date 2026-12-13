// Ejecuta maktub-tema y maktub-diferido en jsdom y vuelca los <style> que inyectan.
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('jsdom');
const W = '/home/claude/maktub-blends/tienda-widgets/';
const [, , url, bodyClass, out] = process.argv;
const fh = s => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) } return (x >>> 0).toString(36) };
const html = `<!DOCTYPE html><html><head><style>/*theme*/</style><style>/*css_code*/</style></head><body class="${bodyClass}">
<header class="js-head-main head-main" data-store="head"><div class="js-topbar"><div class="adbar-message">x</div></div><nav><ul class="nav-desktop-list"><li class="nav-item-desktop"><a class="nav-list-link" href="/">INICIO</a></li></ul></nav><form><input class="js-search-input"></form><a data-toggle="#nav-search" href="#">s</a></header>
<div class="js-home-sections-container"><section data-store="home-slider"><div class="js-home-main-slider-container"><div class="container"><img class="slider-image" width="1580" height="450"></div></div></section><section data-store="home-brands" class="section-brands-home"><div class="swiper-slide"><a href="/te/"><img class="brand-image" alt="Té en hebras"></a></div></section><section data-store="home-products-new"></section><section data-store="banner-services"></section></div>
<div class="mk-content-body"><p>t</p></div>
<div data-store="product-detail"><h1 class="js-product-name">P</h1><div class="js-price-display">$1</div><form class="js-product-form"><input class="js-addtocart" type="submit"></form></div>
<footer class="js-footer"><div class="footer-logo custom-seal"></div></footer></body></html>`;
const vc = new VirtualConsole();
const errs = [];
vc.on('jsdomError', e => errs.push(String(e.message || e).slice(0, 160)));
const dom = new JSDOM(html, { url, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window;
w.IntersectionObserver = class { observe() { } unobserve() { } disconnect() { } };
w.ResizeObserver = class { observe() { } unobserve() { } disconnect() { } };
w.matchMedia = q => ({ matches: /max-width:\s*(767|991)/.test(q) ? false : /min-width/.test(q), media: q, addListener() { }, removeListener() { }, addEventListener() { }, removeEventListener() { } });
w.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({}), text: () => Promise.resolve('') });
w.scrollTo = () => { };
w.HTMLElement.prototype.scrollIntoView = () => { };
w.LS = w.localStorage;
for (const f of ['maktub-tema.min.js', 'maktub-diferido.min.js']) {
  try { w.eval(fs.readFileSync(W + f, 'utf8')) } catch (e) { errs.push(f + ': ' + e.message.slice(0, 160)) }
}
try { w.document.dispatchEvent(new w.Event('DOMContentLoaded')) } catch (e) { }
setTimeout(() => { try { w.dispatchEvent(new w.Event('load')) } catch (e) { } }, 300);
setTimeout(() => {
  const st = [...w.document.querySelectorAll('style')].slice(2).map((s, i) => ({ i, id: s.id || '', par: s.parentElement.tagName, h: fh(s.textContent), len: s.textContent.length, text: s.textContent }));
  fs.writeFileSync(out, JSON.stringify({ url, st, errs: errs.slice(0, 30) }));
  console.log(url, st.length, 'styles', errs.length, 'errs');
  process.exit(0);
}, 15000);
