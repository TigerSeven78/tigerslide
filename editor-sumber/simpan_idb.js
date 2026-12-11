/* =====================================================================
   SIMPANAN BESAR (IndexedDB) + SEJARAH VERSI TEMPATAN (Master s.5C)
   - Setiap simpanan turut ditulis ke IndexedDB (had jauh lebih besar dari localStorage).
   - Jika localStorage penuh/gagal, draf masih selamat dalam IndexedDB dan dipulihkan semasa dibuka.
   - Sejarah versi: gambaran dek disimpan setiap 3 minit perubahan + sebelum pulih; 25 terakhir.
   ===================================================================== */
(function(){
if(!window.indexedDB)return;
var DBN='tigerslide',DBV=1,db=null,tunggu=[];
function buka_(cb){if(db)return cb(db);tunggu.push(cb);if(tunggu.length>1)return;
  var r;try{r=indexedDB.open(DBN,DBV);}catch(e){return;}
  r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains('dek'))d.createObjectStore('dek');if(!d.objectStoreNames.contains('versi'))d.createObjectStore('versi',{keyPath:'id',autoIncrement:true});};
  r.onsuccess=function(){db=r.result;var t=tunggu;tunggu=[];t.forEach(function(f){f(db);});};
  r.onerror=function(){tunggu=[];};}
function tulis(st,val,key,cb){buka_(function(d){try{var tx=d.transaction(st,'readwrite'),os=tx.objectStore(st);key!=null?os.put(val,key):os.put(val);tx.oncomplete=function(){cb&&cb(true);};tx.onerror=function(){cb&&cb(false);};}catch(e){cb&&cb(false);}});}
function baca(st,key,cb){buka_(function(d){try{var q=d.transaction(st).objectStore(st).get(key);q.onsuccess=function(){cb(q.result);};q.onerror=function(){cb(null);};}catch(e){cb(null);}});}
function semuaVersi(cb){buka_(function(d){try{var q=d.transaction('versi').objectStore('versi').getAll();q.onsuccess=function(){cb((q.result||[]).sort(function(a,b){return b.id-a.id;}));};q.onerror=function(){cb([]);};}catch(e){cb([]);}});}
function buangLama(){semuaVersi(function(L){if(L.length<=25)return;buka_(function(d){var os=d.transaction('versi','readwrite').objectStore('versi');L.slice(25).forEach(function(v){os.delete(v.id);});});});}
function gambar(){return JSON.stringify({slaid:S.slaid,cur:S.cur,tetapan:S.tetapan,nama:S.nama,meta:S.meta});}
function namaDek(){var i=document.querySelector('.dek input');return (i&&i.value)||S.nama||'Pembentangan tanpa nama';}

/* simpan biasa → juga ke IndexedDB */
var tI,akhirVersi=Date.now(),ubah=false;
var simpanI=simpan;simpan=function(){var r=simpanI.apply(this,arguments);ubah=true;clearTimeout(tI);
  tI=setTimeout(function(){var g=gambar();tulis('dek',{json:g,masa:Date.now()},'semasa');
    if(Date.now()-akhirVersi>180000){akhirVersi=Date.now();simpanVersi('Autosimpan');}},700);return r;};
function simpanVersi(sebab,cb){if(!S.slaid.length)return cb&&cb();tulis('versi',{masa:Date.now(),sebab:sebab,nama:namaDek(),bil:S.slaid.length,json:gambar()},null,function(){buangLama();cb&&cb();});}
window.TS_VERSI={simpan:simpanVersi,senarai:semuaVersi};

/* semasa dibuka: pulihkan dari IndexedDB jika lebih baharu daripada localStorage */
baca('dek','semasa',function(o){if(!o||!o.json)return;try{var d=JSON.parse(o.json),tL=S.meta&&Date.parse(S.meta.dikemaskini)||0,tI2=d.meta&&Date.parse(d.meta.dikemaskini)||0;
  var lsAda=false;try{lsAda=!!localStorage.getItem(KEY);}catch(e){}
  if(d.slaid&&d.slaid.length&&(!lsAda||tI2>tL+1500)){if(window.TS_SKEMA_PRA)TS_SKEMA_PRA(d);S.slaid=d.slaid;S.cur=Math.min(d.cur||0,d.slaid.length-1);S.tetapan=d.tetapan||S.tetapan;S.meta=d.meta;if(d.nama)S.nama=d.nama;
    try{tetapan();}catch(e){}semua(true);stat('Draf terkini dipulihkan dari storan peranti.','ok');}}catch(e){}});
/* versi permulaan sesi */
setTimeout(function(){simpanVersi('Dibuka');},1500);

/* ---------- UI sejarah versi ---------- */
var md=document.createElement('div');md.className='mdl';md.id='mVersi';md.hidden=true;md.setAttribute('role','dialog');md.setAttribute('aria-modal','true');md.setAttribute('aria-labelledby','vsT');
md.innerHTML='<div class="box"><h3 id="vsT">Sejarah versi</h3><p>Disimpan dalam peranti ini sahaja. Memulihkan versi lama akan menyimpan keadaan sekarang sebagai versi dahulu.</p><div id="vsIsi" class="vs"></div><div class="acts"><button type="button" class="btn" id="vsSimpan">Simpan versi sekarang</button><button type="button" class="btn emas" id="vsTutup">Tutup</button></div></div>';
document.body.appendChild(md);
function masa(t){try{return new Date(t).toLocaleString((window.TS_BAHASA&&TS_BAHASA.kini()==='en')?'en-GB':'ms-MY',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});}catch(e){return new Date(t).toISOString();}}
function lukis(){semuaVersi(function(L){$('vsIsi').innerHTML=L.length?L.map(function(v){return '<div class="vs-r"><div><b>'+esc(v.nama||'')+'</b><span>'+masa(v.masa)+' · '+v.bil+' slaid · '+esc(v.sebab||'')+'</span></div><button type="button" class="btn" data-vs="'+v.id+'">Pulihkan</button></div>';}).join(''):'<p class="kq-n">Belum ada versi tersimpan.</p>';});}
function bukaVs(){buka('mVersi');lukis();}
$('vsTutup').addEventListener('click',function(){tutup('mVersi');});
$('vsSimpan').addEventListener('click',function(){simpanVersi('Disimpan manual',lukis);});
md.addEventListener('click',function(e){var b=e.target.closest('[data-vs]');if(!b)return;var id=+b.dataset.vs;
  semuaVersi(function(L){var v=L.filter(function(x){return x.id===id;})[0];if(!v)return;
    simpanVersi('Sebelum pulih',function(){try{var d=JSON.parse(v.json);if(window.TS_SKEMA_PRA)TS_SKEMA_PRA(d);S.slaid=d.slaid;S.cur=Math.min(d.cur||0,d.slaid.length-1);S.tetapan=d.tetapan||S.tetapan;S.meta=d.meta||S.meta;
      try{tetapan();}catch(x){}tutup('mVersi');semua(true);simpan();stat('Versi '+masa(v.masa)+' dipulihkan. Keadaan sebelum ini disimpan dalam sejarah.','ok');}catch(x){stat('Versi tidak dapat dipulihkan.','bad');}});});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!md.hidden)tutup('mVersi');});
var redo=document.getElementById('bRedo')||document.querySelector('[aria-label*="Buat semula"],[title*="Buat semula"]');
var b=document.createElement('button');b.type='button';b.className='ibt';b.id='bVersi';b.title='Sejarah versi';b.setAttribute('aria-label','Sejarah versi');
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>';
b.addEventListener('click',bukaVs);
if(redo&&redo.parentNode)redo.parentNode.insertBefore(b,redo.nextSibling);else{var t=document.querySelector('.top .in');if(t)t.appendChild(b);}
})();
