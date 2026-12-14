/* Ajustes 13/12/2026: medios de pago fuera de FAQ (van al pie) y marco del buscador de FAQ */
(function(){try{
var d=document;
var css=""
+"html body .mk-faq-search input[type=search],html body .mk-faq-search input{border:2px solid #004899!important;outline:none!important;box-shadow:none!important}"
+"html body .mk-faq-search input[type=search]:focus{border-color:#004899!important;outline:2px solid #66B2E4!important;outline-offset:2px!important}";
var st=d.createElement("style");st.id="mk-ajustes-1213";st.textContent=css;(d.head||d.documentElement).appendChild(st);

var PAY=/mercado ?pago|cabal|rapi ?pago|pago ?f[aá]cil|visa|mastercard|american|naranja|ual[aá]|cuenta ?dni|pronto ?pago|maestro|bbva|bna/i;
function isPayImg(i){return PAY.test((i.getAttribute("alt")||"")+" "+(i.getAttribute("src")||"")+" "+(i.getAttribute("title")||""))}

function moveLogos(){return true;
  if(!/^\/preguntasfrecuentes\/?$/.test(location.pathname))return true;
  if(d.getElementById("mk-medios-pie"))return true;
  var imgs=[].filter.call(d.querySelectorAll(".mk-content-body img, .mk-content-body picture"),function(i){return i.tagName==="IMG"&&isPayImg(i)});
  if(imgs.length<8)return false;
  // contenedor más chico que agrupe todas las imágenes de pago
  var box=imgs[0];
  while(box&&box!==d.body){
    var n=box.querySelectorAll("img").length;
    var all=[].every.call(imgs,function(i){return box.contains(i)});
    if(all&&!box.querySelector("h2,h3"))break;
    box=box.parentElement;
  }
  if(!box||box===d.body)return false;
  var wrap=box;
  // el bloque puede tener un padre de fila: subimos hasta el hijo directo de .mk-content-body
  var body=d.querySelector(".mk-content-body");
  while(wrap.parentElement&&wrap.parentElement!==body)wrap=wrap.parentElement;
  if(wrap===body)return false;
  var target=d.querySelector("footer .element-footer")||d.querySelector("footer .container-fluid")||d.querySelector("footer");
  if(!target)return false;
  var holder=d.createElement("div");holder.id="mk-medios-pie";
  holder.style.cssText="width:100%;padding:16px 0;text-align:center;";
  var t=d.createElement("p");t.textContent="Medios de pago";
  t.style.cssText="font-weight:700;margin:0 0 10px;color:#fff;";
  holder.appendChild(t);
  holder.appendChild(wrap);
  target.appendChild(holder);
  return true}

function start(){moveLogos();var t=0;try{var mo=new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=0;moveLogos()},200)});mo.observe(d.body,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000)}catch(e){}}
d.readyState==="loading"?d.addEventListener("DOMContentLoaded",start,{once:true}):start();
}catch(e){window.console&&console.warn("mk-ajustes-1213",e)}})();
