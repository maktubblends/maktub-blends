/* Ajustes 11/12/2026: reseñas, mapa, escala de descuentos, stevia, preparación, FAQ */
(function(){try{
var d=document,P=location.pathname.replace(/\/?$/,"/");
var css=""
/* 1. Inicio: sin la frase debajo de "Lo que dicen quienes nos eligen" */
+"#mk-home-reviews #mk-review-intro>p{display:none!important}"
/* 2. Pie: sin la frase de la dirección encima del mapa */
+"footer #mk-fmap>p{display:none!important}"
/* 3. Celular: mapa igual que en PC */
+"@media(max-width:767px){html body:not(#mk):not(#mk31):not(#mk31b):not(#mk31c):not(#mk31d):not(#mk1112) footer #mk-fmap .mk-fmap{position:relative!important;display:block!important;height:150px!important;min-height:150px!important;max-height:150px!important;padding:0!important;border-radius:12px!important;overflow:hidden!important;background:#cfe2f3!important}"
+"html body:not(#mk):not(#mk31):not(#mk31b):not(#mk31c):not(#mk31d):not(#mk1112) footer #mk-fmap .mk-fmap .mk-fmap-tiles{display:flex!important;position:absolute!important;width:768px;height:256px;left:calc(50% - 399px);top:calc(50% - 162px)}"
+"html body:not(#mk):not(#mk31):not(#mk31b):not(#mk31c):not(#mk31d):not(#mk1112) footer #mk-fmap .mk-fmap .mk-fmap-attr{display:block!important;position:absolute!important;right:4px;bottom:3px}"
+"html body:not(#mk):not(#mk31):not(#mk31b):not(#mk31c):not(#mk31d):not(#mk1112) footer #mk-fmap .mk-fmap .mk-fmap-pin{position:absolute!important;display:block!important;left:50%;top:50%;margin:-28px 0 0 -14px!important;transform:rotate(-45deg)!important}"
+"html body:not(#mk):not(#mk31):not(#mk31b):not(#mk31c):not(#mk31d):not(#mk1112) footer #mk-fmap .mk-fmap .mk-fmap-label{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,8px)!important}"
+"html body:not(#mk):not(#mk31):not(#mk31b):not(#mk31c):not(#mk31d):not(#mk1112) footer #mk-fmap .mk-fmap .mk-fmap-open{position:absolute!important;right:8px!important;top:8px!important;left:auto!important}}"
/* 4 y 5. Ficha: sin "Reseñas de nuestros clientes" (Revie); las estrellas de los listados quedan */
+"body.template-product #product-description [id$='-reviewsproduct']{display:none!important}"
/* Reseñas de Google */
+"body.template-product .mk-g-rev,body.template-product .mk-g-copy{display:none!important}.mk-gpr{max-width:1200px;margin:24px auto 8px;padding:0 16px}.mk-g-rev-t{text-align:center;color:#000;margin:0 0 6px}.mk-g-rev-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin:0 0 14px;font-size:15px;color:#1b3a6b}.mk-g-rev-head b{font-weight:700}.mk-g-rev-g{font-weight:800;font-size:17px;letter-spacing:-.5px}.mk-g-rev-g span:nth-child(1){color:#4285F4}.mk-g-rev-g span:nth-child(2){color:#EA4335}.mk-g-rev-g span:nth-child(3){color:#FBBC05}.mk-g-rev-g span:nth-child(4){color:#4285F4}.mk-g-rev-g span:nth-child(5){color:#34A853}.mk-g-rev-g span:nth-child(6){color:#EA4335}.mk-g-rev-st{color:#f5b301;letter-spacing:1px}.mk-g-rev-row{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 12px;-webkit-overflow-scrolling:touch}.mk-g-rev-c{flex:0 0 280px;scroll-snap-align:start;background:#fff;border:1px solid #e6e9ef;border-radius:16px;padding:16px;box-shadow:0 2px 8px rgba(0,0,0,.04);display:flex;flex-direction:column;gap:8px}.mk-g-rev-c p{margin:0;font-size:14px;line-height:1.5;color:#333}.mk-g-rev-ft{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#666}.mk-g-rev-ft b{color:#111}.mk-g-rev-src{font-size:11px;color:#888}.mk-g-rev-more{display:block;text-align:center;font-size:14px;margin-top:4px;color:#0a4aa8;text-decoration:underline}@media(max-width:767px){.mk-g-rev-c{flex-basis:82%}}"
/* 6 y 7. Escala de descuentos */
+".mk-esc-tab{margin:14px 0 6px;border:1px solid #d6e6f5;border-radius:14px;overflow:hidden;background:#fff;font-size:14px}.mk-esc-tab-h{background:#eef6fd;padding:10px 14px;font-weight:700;color:#003d81}.mk-esc-tab table{width:100%;border-collapse:collapse;margin:0}.mk-esc-tab td{padding:8px 14px;border-top:1px solid #edf2f7;color:#222}.mk-esc-tab td:last-child{text-align:right;font-weight:700;color:#003d81}.mk-esc-tab-n{margin:0;padding:9px 14px 11px;font-size:12.5px;line-height:1.45;color:#4a5866;border-top:1px solid #edf2f7}"
/* 8. Stevia: quienes compraron también llevaron */
+"#mk-stevia-rel .mk-sr-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;max-width:1200px;margin:0 auto;padding:0 16px}#mk-stevia-rel .js-item-product{width:auto!important;max-width:none!important;flex:none!important;padding:0!important}@media(max-width:767px){#mk-stevia-rel .mk-sr-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}"
/* 10. FAQ: marco del buscador y título de los botones */
+"html body .mk-faq-search input[type=search]{border:2px solid #004899!important}html body .mk-faq-search input[type=search]:focus{border-color:#004899!important;outline:2px solid #66B2E4!important;outline-offset:2px}html body .mk-faq-search .mk-faq-chips-t{display:block!important;margin:8px 0 4px!important;font-size:22px!important;line-height:1.25!important;font-weight:800!important;color:#000!important;text-align:center!important}html body .mk-faq-search .mk-faq-chips-d{display:block!important;margin:0 auto 14px!important;max-width:560px;font-size:15px!important;line-height:1.45!important;color:#4a5866!important;text-align:center!important}";
var st=d.createElement("style");st.id="mk-ajustes-1112";st.textContent=css;(d.head||d.documentElement).appendChild(st);

function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var isProd=function(){return d.body&&d.body.classList.contains("template-product")};
function cat(){var a=d.querySelectorAll(".breadcrumbs a, .breadcrumb a");for(var i=0;i<a.length;i++){var m=(a[i].getAttribute("href")||"").match(/^(?:https?:\/\/[^\/]+)?\/([^\/?#]+)\/?$/);if(m)return m[1]}return""}

/* Reseñas de Google */
var G=[["Marco M.","Muy buenos los sabores, la presentación y la variedad de productos a un muy buen precio! Hice una compra online y fue todo rapidísimo, llegó en muy poco tiempo y todo perfecto! Super recomendable!"],["Florencia M.","Excelentes productos, no los conocía y los probé hace poquito. Me cambiaron la forma de sentarme a tomar mate, ahora lo disfruto más, con otro sabor y como si fuera un hermoso ritual. Gracias!!!!"],["Camila F.","Siempre vuelvo a comprar porque el servicio es de calidad, rapidez y excelencia! Gracias por su amabilidad 🫶🏻 100/100 ✨"],["Bárbara F.","Yo la verdad que nunca fui de meterle cositas al mate, hasta que un día una amiga me dió un mate con una mezcliya de Maktub sin decirme, y fue un camino de ida. 10/10, suuuper recomendado"],["Mariela C.","Un placer de sabores, que te trasladan a un lugar de paz y contacto con la naturaleza. Sabores intensos."],["Gastón P.","Excelentes blends de te y topings para mates. Se nota la calidad de la materia prima y la intensidad de los sabores. Ademas muy buena presentación. Muy recomndables!!"],["Silvia A.","Los productos muy buenos ! Recién estoy comenzando ...la atención, excelente y les deseo como empresa lo mejor ! La calidez humana no dejo de calificar como excelente también!"],["Ruth L.","Excelente atención. Envío a tiempo y muy confiable. Exquisitas las infusiones"],["Ivana A.","Excelente...soy de los yuyos y mezclas pero me sorprendieron y mis clientes chochos...."],["Valeria D.","Excelente cada uno de los blends! Tienen que probar, regalar y regalarse!"],["Nerina C.","Riquísimo! Exelente atención, Calidad y envio a tiempo!!"]];
function gRev(){
  if(d.getElementById("mk-g-rev-prod"))return true;
  var sp=d.getElementById("single-product");if(!sp)return false;
  var w=el("section","mk-gpr");w.id="mk-g-rev-prod";
  w.appendChild(el("h2","mk-g-rev-t products-section-title","Lo que dicen de Maktub en Google"));
  w.appendChild(el("div","mk-g-rev-head",'<span class="mk-g-rev-g"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span><span class="mk-g-rev-st">★★★★★</span><b>5,0</b><span>· 47 reseñas en Google</span>'));
  var row=el("div","mk-g-rev-row");
  G.forEach(function(r){var c=el("article","mk-g-rev-c");c.appendChild(el("div","mk-g-rev-st","★★★★★"));var p=el("p");p.textContent="“"+r[1]+"”";c.appendChild(p);var f=el("div","mk-g-rev-ft");var n=el("b");n.textContent=r[0];f.appendChild(n);f.appendChild(el("span","mk-g-rev-src","Reseña de Google"));c.appendChild(f);row.appendChild(c)});
  w.appendChild(row);
  var a=el("a","mk-g-rev-more","Ver todas las reseñas en Google");a.href="https://www.google.com/maps/search/?api=1&query=Maktub%20Blends%20Belgrano%20172%20Jun%C3%ADn";a.target="_blank";a.rel="noopener";w.appendChild(a);
  var rel=d.getElementById("related-products");
  if(rel)rel.parentNode.insertBefore(w,rel);else sp.parentNode.insertBefore(w,sp.nextSibling);
  return true}
function relTitle(){var h=d.querySelector("#related-products .products-section-title");if(h&&h.textContent.trim()!=="Quienes compraron esto también llevaron")h.textContent="Quienes compraron esto también llevaron"}
function placeRev(){var w=d.getElementById("mk-g-rev-prod"),rel=d.getElementById("related-products")||d.getElementById("mk-stevia-rel");if(w&&rel&&w.nextElementSibling!==rel)rel.parentNode.insertBefore(w,rel)}

/* Escala de descuentos */
var ESC={g:{t:"Descuento por cantidad",r:[["6 a 9 unidades","3% OFF"],["10 a 14 unidades","5% OFF"],["15 a 19 unidades","8% OFF"],["20 unidades o más","10% OFF"]],n:"Las unidades se pueden combinar entre blends de té, toppings para mate, botánicos para gin tonic y stevia: no hace falta que sean del mismo producto. El descuento se aplica solo en el carrito."},
 i:{t:"Descuento por cantidad",r:[["5 a 9 unidades","5% OFF"],["10 a 24 unidades","8% OFF"],["25 a 49 unidades","10% OFF"],["50 a 99 unidades","15% OFF"],["100 unidades o más","20% OFF"]],n:"El descuento se aplica solo en el carrito."}};
function escala(){
  var k=null,c=cat();
  if(/^(te|mate|tragos|endulzantes)$/.test(c))k="g";
  else if(P==="/productos/infusor-descartable/")k="i";
  if(!k)return true;
  var h1=d.querySelector("h1");if(h1&&/^(combo|kit)\b/i.test(h1.textContent.trim()))return true;
  var pts=d.querySelector("#product_form .mk-w-ptsf")||d.querySelector("#product_form .mk-w-pts");
  var box=d.getElementById("mk-esc-tab");
  if(!box){var e=ESC[k];box=el("div","mk-esc-tab");box.id="mk-esc-tab";box.appendChild(el("div","mk-esc-tab-h",e.t));var tb=el("table");e.r.forEach(function(r){var tr=el("tr");var a=el("td");a.textContent=r[0];var b=el("td");b.textContent=r[1];tr.appendChild(a);tr.appendChild(b);tb.appendChild(tr)});box.appendChild(tb);box.appendChild(el("p","mk-esc-tab-n",e.n))}
  if(pts){if(pts.nextElementSibling!==box)pts.parentNode.insertBefore(box,pts.nextSibling);return true}
  return false}

/* Stevia: 4 toppings para mate */
var SR=["amate","refugio-zen","rafaga-tropical","renomate"],srBusy=false;
function stevia(){
  if(P!=="/productos/stevia-hoja/")return true;
  if(d.getElementById("mk-stevia-rel"))return true;
  var sp=d.getElementById("single-product");if(!sp||srBusy)return false;srBusy=true;
  fetch("/mate/",{credentials:"same-origin"}).then(function(r){return r.ok?r.text():""}).then(function(h){
    if(!h||d.getElementById("mk-stevia-rel"))return;
    var doc=new DOMParser().parseFromString(h,"text/html"),cards={};
    [].forEach.call(doc.querySelectorAll(".js-item-product"),function(it){var a=it.querySelector('a[href*="/productos/"]'),m=a&&a.getAttribute("href").match(/\/productos\/([^\/?#]+)/);if(m&&!cards[m[1]])cards[m[1]]=it});
    var s=el("section","products-section section-products-related");s.id="mk-stevia-rel";
    s.appendChild(el("div","products-section-title-container text-center px-3",'<h2 class="products-section-title h1text-primary">Quienes compraron esto también llevaron</h2>'));
    var g=el("div","mk-sr-grid");
    SR.forEach(function(sl){var it=cards[sl];if(!it)return;var n=d.importNode(it,true);
      [].forEach.call(n.querySelectorAll("img"),function(im){var ds=im.getAttribute("data-srcset"),dsrc=im.getAttribute("data-src");if(ds)im.setAttribute("srcset",ds);if(dsrc)im.setAttribute("src",dsrc);im.setAttribute("sizes","300px");im.classList.remove("lazyload");im.classList.add("lazyloaded");im.loading="lazy"});
      [].forEach.call(n.querySelectorAll("form"),function(f){var a=el("a","btn btn-primary btn-small w-100 mt-2","Ver producto");a.href="/productos/"+sl+"/";f.parentNode.replaceChild(a,f)});
      [].forEach.call(n.querySelectorAll(".js-item-buy-open,.js-quickshop-modal-open"),function(b){var a=el("a",b.className.replace(/js-[\w-]+/g,""),"Ver producto");a.href="/productos/"+sl+"/";b.parentNode.replaceChild(a,b)});
      g.appendChild(n)});
    if(!g.children.length)return;
    s.appendChild(g);
    var w=d.getElementById("mk-g-rev-prod"),after=w||sp;
    after.parentNode.insertBefore(s,after.nextSibling);
  }).catch(function(){}).then(function(){srBusy=false});
  return false}

/* 9. Preparación: foto de la mujer debajo del título "Té caliente" */
function prep(){
  if(P!=="/preparacion/")return true;
  var ph=d.querySelector(".mk-prep-photo-second"),h=d.getElementById("mk-preparar-0");
  if(!ph||!h)return false;
  if(h.nextElementSibling!==ph)h.parentNode.insertBefore(ph,h.nextSibling);
  ph.style.setProperty("order","0","important");ph.style.setProperty("margin","12px auto 16px","important");
  return true}

/* 10. FAQ: título y descripción de los botones */
function faq(){
  if(P!=="/preguntasfrecuentes/")return true;
  var ch=d.querySelector(".mk-faq-search .mk-faq-chips");if(!ch)return false;
  if(!d.querySelector(".mk-faq-chips-t")){
    [].forEach.call(d.querySelectorAll(".mk-content-body p"),function(p){if(!p.closest(".mk-faq-search")&&/^Eleg[ií] un tema para ver las preguntas/.test(p.textContent.trim()))p.style.setProperty("display","none","important")});
    ch.parentNode.insertBefore(el("h2","mk-faq-chips-t","¿Sobre qué tenés dudas?"),ch);
    ch.parentNode.insertBefore(el("p","mk-faq-chips-d","Elegí un tema para ver solo esas preguntas, o tocá «Todas las opciones» para verlas completas."),ch)}
  return true}

function run(){
  var ok=prep()&faq();
  if(isProd()){gRev();relTitle();ok&=escala();ok&=stevia();placeRev()}
  return ok}
function start(){run();var n=0,t=0;try{var mo=new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=0;run()},150)});mo.observe(d.body,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000)}catch(e){}}
d.readyState==="loading"?d.addEventListener("DOMContentLoaded",start,{once:true}):start();
}catch(e){window.console&&console.warn("mk-ajustes-1112",e)}})();
