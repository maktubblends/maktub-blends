/* Anti-parpadeo 13/12/2026: oculta la página mientras los widgets terminan de armar el DOM. Tope de 1,5 s. */
(function(){try{
var h=document.documentElement;
var st=document.createElement("style");st.id="mk-boot-1213";
st.textContent="html.mk-wait body{opacity:0!important}html body{transition:opacity .2s ease}";
(document.head||h).appendChild(st);
h.classList.add("mk-wait");
var done=false,quiet=null,max=null,mo=null;
function finish(){if(done)return;done=true;h.classList.remove("mk-wait");clearTimeout(quiet);clearTimeout(max);if(mo)mo.disconnect()}
function arm(){if(done)return;clearTimeout(quiet);quiet=setTimeout(finish,400)}
max=setTimeout(finish,1500);
try{mo=new MutationObserver(arm);mo.observe(h,{childList:true,subtree:true})}catch(e){}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",arm,{once:true});
else arm();
}catch(e){}})();
