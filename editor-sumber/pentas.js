/* ===== PENTAS HIDUP: animasi, kesan pecah dan interaktif terus di pentas editor ===== */
(function(){
var box=document.querySelector('.stage .pv');if(!box)return;
function f(){return $('pv');}
function hantar(m){var x=f();if(x&&x.contentWindow)try{x.contentWindow.postMessage(m,'*');}catch(e){}}
/* parallax: gerakan tetikus di atas pentas dihantar ke slaid */
var tP=0;box.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||box.classList.contains('pv-int'))return;var now=Date.now();if(now-tP<30)return;tP=now;var r=box.getBoundingClientRect();hantar({tsPx:[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]});});
box.addEventListener('pointerleave',function(){hantar({tsPx:[.5,.5]});});
/* mod interaktif: ketik menu, kad balik, akordion terus di pentas */
var bar=document.querySelector('.pvbar'),bI=document.createElement('button');bI.type='button';bI.className='btn kecil pv-ib';bI.id='bInteraktif';bI.setAttribute('aria-pressed','false');
bI.title='Ketik dan cuba slaid terus di pentas (menu, kad balik, akordion)';
bI.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.6L4.2 15a1.5 1.5 0 0 1 2.4-1.8L9 15"/></svg><span>Cuba</span>';
var bM=$('bMain');if(bar)bar.insertBefore(bI,bM||null);
bI.addEventListener('click',function(){var on=!box.classList.contains('pv-int');box.classList.toggle('pv-int',on);bI.setAttribute('aria-pressed',String(on));bI.classList.toggle('on',on);
  if(on){pratonton(true);stat('Mod cuba: ketik slaid di pentas seperti semasa tayangan.','ok');}else{pratonton(true);}});
/* kesan pecah dimainkan terus di pentas: slaid sebelum pecah, slaid semasa muncul */
function pentasPecah(j){if(!(window.TS_PC||{})[j]||!window.TS_PASANG)return;var cur=S.cur||0,L=S.slaid,a=L[cur];if(!a)return;var b=L[cur-1]||L[cur+1]||a,h;
  var sL=S.slaid,sT=S.tetapan,sC=S.cur;S.slaid=[JSON.parse(JSON.stringify(b)),JSON.parse(JSON.stringify(a))];S.slaid[1].pc=j;delete S.slaid[0].pc;
  S.tetapan=Object.assign({},sT||{},{muzik:'tiada',pecah:{j:'tiada',bila:'buka'},bebas:false});S.cur=0;
  try{h=dokumen({mula:0,tanpaNav:true,semua:false,auto:false});}finally{S.slaid=sL;S.tetapan=sT;S.cur=sC;}
  TS_PASANG(h,function(x){setTimeout(function(){try{x.contentWindow.postMessage({tsKawal:'last'},'*');}catch(e){}},650);setTimeout(function(){try{x.contentWindow.postMessage({tsPentas:'main'},'*');}catch(e){}},2600);});}
window.TS_PENTAS_PECAH=pentasPecah;
document.addEventListener('click',function(e){var b=e.target.closest('[data-tpc],[data-spc],[data-bbpc]');if(!b||e.target.closest('#mPecah'))return;var j=b.dataset.tpc||b.dataset.spc||b.dataset.bbpc;
  if(!(window.TS_PC||{})[j])return;setTimeout(function(){pentasPecah(j);},420);});
/* animasi masuk bila pentas bertukar */
new MutationObserver(function(L){L.forEach(function(r){[].forEach.call(r.addedNodes,function(n){if(n.tagName==='IFRAME')n.classList.add('pv-masuk');});});}).observe(box,{childList:true});
})();
