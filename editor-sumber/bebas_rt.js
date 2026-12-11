/* ===== MOD BEBAS (masa jalan): tukar kelas reka bentuk/tema body ikut slaid ===== */
function bbPakai(){var e=sl[s];if(!e||!e.dataset.bk)return;var k=document.body.className.split(/\s+/).filter(function(c){return c&&!/^(rbs|tm-|tm2-)/.test(c);}),nb=k.concat(e.dataset.bk.split(/\s+/)).join(' ');if(document.body.className!==nb)document.body.className=nb;}
var p_bb=p;p=function(a){bbPakai();p_bb(a);};bbPakai();
