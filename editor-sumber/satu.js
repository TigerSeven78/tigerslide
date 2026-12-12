/* ===== SATU FUNGSI, SATU TEMPAT: buang pertindihan butang (diminta bos 12 Dis) =====
   Bahan  = Mula Baharu + Import          Gaya = Reka bentuk & Tema + Katalog + tab Gaya slaid + tab Templat + Tambah slaid
   Gambar = panel "Gambar pada slaid ini" Peraturan = Brand Kit (tab Jenama dalam Gaya)   Main & cuba = Cuba + Main animasi */
(function(){
function sv(d){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';}
/* 1. Bahan: satu pintu untuk muat naik nota, slaid lama, gambar atau fail TigerSlide */
var bM=$('bMula'),bB=$('bBuka');
if(bM){bM.innerHTML=sv('<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>')+'<span class="tx">Bahan</span>';bM.title='Bahan: muat naik nota, slaid lama (PowerPoint/PDF), gambar atau fail TigerSlide';}
if(bB)bB.hidden=true;
var row=$('ajContoh')&&$('ajContoh').parentNode;
if(row&&!$('ajBukaFail')){var a=document.createElement('button');a.type='button';a.className='btn kecil';a.id='ajBukaFail';a.textContent='Buka fail TigerSlide (.html)';a.title='Buka pembentangan TigerSlide yang pernah disimpan, terus tanpa langkah susun';
  row.appendChild(a);a.addEventListener('click',function(){tutup('mAjaib');$('fBuka').value='';$('fBuka').click();});}
/* 2. Peraturan: diurus dalam Gaya → Jenama (Brand Kit); popover bar atas dibuang */
var r=$('rules');if(r){r.hidden=true;r.open=false;}
/* 3. Gambar: dalam panel Isi ("Gambar pada slaid ini" → Pustaka gambar) */
var bG=$('bGambar');if(bG)bG.hidden=true;
/* 4. Pentas: "Cuba" + "Main animasi" = satu butang "Main & cuba" */
var bMain=$('bMain'),bI=$('bInteraktif');
if(bMain&&bI){bMain.hidden=true;var t=bI.querySelector('span');if(t)t.textContent='Main & cuba';bI.title='Main animasi dan cuba slaid terus di pentas (menu, kad balik, akordion). Tekan lagi untuk berhenti.';}
/* 5. Tetapan dek lama (tab Templat) disembunyikan; semuanya kini dalam Gaya */
var bT=$('rbTukar');if(bT)bT.hidden=true;
/* susunan bar atas: Bahan · Gaya · Kongsi */
var bK=$('bKatalog');if(bM&&bK&&bM.parentNode===bK.parentNode)bM.parentNode.insertBefore(bK,bM.nextSibling);
})();
