// Utilidades para copiar selectores: separa por comas de primer nivel (no las que están dentro de paréntesis o corchetes) y aparta los comentarios del inicio
exports.splitTop=t=>{const o=[];let d=0,c='';for(const ch of t){if(ch=='('||ch=='[')d++;else if(ch==')'||ch==']')d--;if(ch==','&&d==0){o.push(c);c=''}else c+=ch}o.push(c);return o};
exports.lead=sel=>{const m=sel.match(/^(\s*(?:\/\*[\s\S]*?\*\/\s*)*)([\s\S]*)$/);return [m[1],m[2]]};
