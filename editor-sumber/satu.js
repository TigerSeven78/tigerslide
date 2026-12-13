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
/* ===== Gambar AI (Cloudflare Workers AI) selepas Jana dek; senyap jika tiada — ilustrasi terbina kekal ===== */
(function(){
  function perlu(s,i){if(!s||s.img||(s.gb&&s.gb.img)||s.ilusImg||s.ilus)return false;
    if(s.j==='tajuk'&&i>0)return true;var n=(s.it||s.kad||s.poin||[]).length;return n>0&&n<=3&&s.j!=='mesej'&&s.j!=='petikan';}
  function prompt(s){var tx=[s.t,s.lead,(s.it||s.kad||s.poin||[]).map(function(c){return c.t||c.b||'';}).join(', ')].filter(Boolean).join('. ').replace(/<[^>]+>/g,'').slice(0,400);
    return 'Clean professional 3D illustration for a government briefing slide, frosted glass and soft clay style, navy blue and gold accents, bright soft white background, isometric, no text, no letters, no logos, no flags, no real people faces. Topic: '+tx;}
  function kecil(u){return new Promise(function(ok){var im=new Image();im.onload=function(){var w=640,h=Math.round(im.height*w/im.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);var o=c.toDataURL('image/webp',.78);ok(o.length>20?o:u);};im.onerror=function(){ok('');};im.src=u;});}
  async function satu(c,s){var r=await fetch(c.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kod:c.kod,jenis:'gambar',prompt:prompt(s)})});
    var d={};try{d=await r.json();}catch(e){}if(!r.ok||!d.gambar)throw new Error(d.ralat||('ralat '+r.status));return kecil(d.gambar);}
  async function jana(){var c=aiCfg();if(!c.url||!c.kod||!S||!S.tetapan||S.tetapan.rbs!=='tsk3d')return;
    var L=[];S.slaid.forEach(function(s,i){if(L.length<6&&perlu(s,i))L.push(s);});if(!L.length)return;
    stat('Menjana '+L.length+' gambar AI… (ilustrasi terbina dipakai sementara)','');var n=0;
    for(var k=0;k<L.length;k++){try{var g=await satu(c,L[k]);if(g){L[k].ilusImg=g;n++;semua(true);}}catch(e){if(k===0){stat('Gambar AI belum tersedia ('+(e.message||e)+'). Ilustrasi terbina digunakan.','');return;}}}
    stat(n?n+' gambar AI ditambah. Tukar dalam Isi → Ilustrasi jika tidak sesuai.':'Gambar AI tidak dapat dijana. Ilustrasi terbina digunakan.',n?'ok':'');}
  window.TS_JANA_GAMBAR=jana;
  var b=document.getElementById('ajSiap');if(b)b.addEventListener('click',function(){setTimeout(jana,600);});
})();
