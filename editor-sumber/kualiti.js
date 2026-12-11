/* =====================================================================
   PENDAFTARAN SUSUN ATUR + GERBANG KUALITI (Master s.8, s.15; Supplementary s.2, s.8)
   Status hanya PASS / WARNING / FAIL bagi pemeriksaan yang benar-benar dijalankan.
   Gerbang yang belum ada pemeriksaannya dipapar "Belum disemak", bukan PASS.
   ===================================================================== */
(function(){
/* ---------- pendaftaran susun atur ---------- */
/* zon: medan teks utama; had: aksara maksimum yang masih boleh dibaca; it: [min,maks] item; sen: kunci senarai */
var SUSUN={
  tajuk:{n:'Tajuk bab',zon:{t:28,e:32,lead:170,k:48}},
  grid:{n:'Grid kad',zon:{t:28,e:32,lead:150,kap:110},sen:'kad',it:[2,6],izon:{t:34,d:120},kad:true},
  skrin:{n:'Skrin + poin',zon:{t:28,e:32,ph:60},sen:'poin',it:[1,5],izon:{b:60,t:130},media:'img'},
  mesej:{n:'Mesej utama',zon:{l1:60,l2:70,lbl:40}},
  garis:{n:'Garis masa',zon:{t:28,e:32},sen:'it',it:[2,6],izon:{tg:16,t:34,d:110}},
  orbit:{n:'Ekosistem orbit',zon:{t:28,e:32,pusat:16},sen:'it',it:[3,7],izon:{t:26,d:60}},
  lapisan:{n:'Lapisan',zon:{t:28,e:32},sen:'it',it:[2,5],izon:{t:34,d:110}},
  tangga:{n:'Tangga proses',zon:{t:28,e:32},sen:'it',it:[2,6],izon:{t:34,d:100}},
  banding:{n:'Perbandingan',zon:{t:28,e:32,kiri:26,kanan:26},sen:'it',it:[2,6],izon:{a:80,b:80}},
  balik:{n:'Kad balik',zon:{t:28,e:32},sen:'it',it:[2,6],izon:{t:34,d:140},kad:true},
  akordion:{n:'Akordion',zon:{t:28,e:32},sen:'it',it:[2,6],izon:{t:70,d:260}},
  gambar:{n:'Gambar penuh',zon:{t:40,kap:140},media:'img'},
  video:{n:'Video',zon:{t:40,kap:140},media:'vid'},
  o3d:{n:'Objek 3D',zon:{t:28,e:32,lead:150,pusat:16},sen:'it',it:[3,6],izon:{t:26,d:90}},
  petikan:{n:'Petikan',zon:{q:220,who:60}},
  angka:{n:'Kad angka',zon:{t:28,e:32},sen:'it',it:[1,4],izon:{t:40,src:120},kad:true,data:true}
};
window.TS_SUSUN=SUSUN;

/* ---------- pemeriksaan statik (pada data) ---------- */
function teks(v){return String(v==null?'':v).replace(/<[^>]+>/g,'').trim();}
function semakStatik(){
  var G={integriti:[],reka:[],media:[],nav:[]},L=S.slaid,kadBerturut=0;
  L.forEach(function(s,i){var R=SUSUN[s.j],n=i+1;if(!R)return;
    /* integriti kandungan */
    if(s.j==='angka')(s.it||[]).forEach(function(c,ci){if(teks(c.n)&&!teks(c.src))G.integriti.push({t:'fail',i:i,m:'Kad angka '+(ci+1)+' ada nombor tanpa sumber.'});
      if(!teks(c.n))G.integriti.push({t:'warn',i:i,m:'Kad angka '+(ci+1)+' tiada nombor (maklumat tiada).'});});
    if(s.asal==='contoh'||/\bCONTOH\b/.test(JSON.stringify(s)))G.integriti.push({t:'warn',i:i,m:'Masih kandungan CONTOH.'});
    if(s.imp||s.asal==='import')G.integriti.push({t:'warn',i:i,m:'Diimport. Semak teks dan fakta dengan sumber asal.'});
    if(s.asal==='ai')G.integriti.push({t:'warn',i:i,m:'Disusun oleh AI. Bandingkan dengan sumber asal.'});
    /* reka bentuk: kapasiti zon + bilangan item */
    Object.keys(R.zon||{}).forEach(function(k){var x=teks(s[k]);if(x.length>R.zon[k])G.reka.push({t:'warn',i:i,m:'Teks "'+k+'" '+x.length+' aksara (cadangan maks '+R.zon[k]+'). Ringkaskan.'});});
    if(R.sen){var a=s[R.sen]||[];
      if(a.length>R.it[1])G.reka.push({t:'fail',i:i,m:a.length+' item melebihi kapasiti '+R.n+' ('+R.it[1]+'). Pecahkan kepada 2 slaid.'});
      else if(a.length<R.it[0])G.reka.push({t:'warn',i:i,m:'Hanya '+a.length+' item; '+R.n+' sesuai untuk sekurang-kurangnya '+R.it[0]+'.'});
      a.forEach(function(x,xi){Object.keys(R.izon||{}).forEach(function(k){var v=teks(x[k]);if(v.length>R.izon[k])G.reka.push({t:'warn',i:i,m:'Item '+(xi+1)+' "'+k+'" '+v.length+' aksara (maks '+R.izon[k]+').'});});});}
    /* anti-generik: ulangan susun atur & kad berlebihan */
    var p1=L[i-1],p2=L[i-2];
    if(p1&&p2&&p1.j===s.j&&p2.j===s.j)G.reka.push({t:'warn',i:i,m:'Susun atur "'+R.n+'" 3 kali berturut-turut. Pelbagaikan.'});
    kadBerturut=R.kad?kadBerturut+1:0;if(kadBerturut===4)G.reka.push({t:'warn',i:i,m:'4 slaid kad berturut-turut. Pertimbangkan mesej utama, petikan atau gambar.'});
    /* media */
    if(R.media==='img'&&!s.img)G.media.push({t:'warn',i:i,m:'Ruang gambar masih kosong.'});
    if(R.media==='vid'&&!s.vid)G.media.push({t:'fail',i:i,m:'Video belum dimuat naik.'});
    [s.img,s.gb&&s.gb.img].forEach(function(u){if(u&&!/^(data:|https:|blob:)/.test(u))G.media.push({t:'fail',i:i,m:'Gambar dari sumber tidak selamat atau tidak sah.'});});
  });
  if(!L.length)G.reka.push({t:'fail',i:-1,m:'Dek kosong.'});
  return G;
}

/* ---------- pemeriksaan paparan sebenar (dalam pelayar) ---------- */
function semakPaparan(prog){return new Promise(function(selesai){
  var html;try{html=dokumen({mula:0,tanpaNav:true,semua:true,auto:false});}catch(e){selesai({ralat:String(e&&e.message||e)});return;}
  var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.tabIndex=-1;
  f.style.cssText='position:fixed;left:-20000px;top:0;width:1280px;height:720px;border:0;visibility:hidden;pointer-events:none';
  var G={paparan:[],media:[],nav:[]},n=S.slaid.length,i=0,habis=false;
  function tamat(){if(habis)return;habis=true;try{f.remove();}catch(e){}selesai(G);}
  setTimeout(tamat,Math.max(15000,n*900));
  f.onload=function(){var w=f.contentWindow,d=f.contentDocument;if(!d){G.ralat='Dokumen tidak dapat diperiksa.';tamat();return;}
    try{w.AudioContext=w.webkitAudioContext=undefined;}catch(e){}
    var sl=[].slice.call(d.querySelectorAll('.slaid'));
    /* navigasi: sasaran menu wujud */
    [].forEach.call(d.querySelectorAll('[data-rbke]'),function(a){var k=+a.dataset.rbke;if(!(k>=0&&k<sl.length))G.nav.push({t:'fail',i:-1,m:'Pautan menu menuju slaid yang tiada ('+(k+1)+').'});});
    function aktif(){var a=d.querySelector('.slaid.aktif');return a?sl.indexOf(a):-1;}
    function ke(k,cb){var cuba=0;(function t(){var x=aktif();if(x===k||cuba>40){cb(x===k);return;}cuba++;
      try{w.postMessage({tsKawal:(x<0||x>k)?'first':'next'},'*');}catch(e){}setTimeout(t,140);})();}
    function langkah(){if(i>=sl.length){tamat();return;}if(prog)prog(i,sl.length);
      ke(i,function(ok){setTimeout(function(){if(ok)periksa(i);else G.paparan.push({t:'warn',i:Math.min(i,n-1),m:'Slaid tidak dapat dibuka untuk diperiksa.'});i++;langkah();},380);});}
    function periksa(k){var a=d.querySelector('.slaid.aktif')||sl[k];if(!a)return;var W=w.innerWidth,H=w.innerHeight,lebih=0,potong=0,contoh='';
      [].forEach.call(a.querySelectorAll('h1,h2,h3,h4,p,li,span,b,em,small,figcaption,blockquote,.kad,.card'),function(e){
        var cs=w.getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return;
        var r=e.getBoundingClientRect();if(!r.width||!r.height)return;
        if(r.right>W+4||r.bottom>H+4||r.left<-4||r.top<-4){lebih++;if(!contoh)contoh=(e.textContent||'').trim().slice(0,40);}
        if((cs.overflow==='hidden'||cs.textOverflow==='ellipsis'||cs.webkitLineClamp!=='none')&&(e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3)&&e.clientHeight>0){potong++;if(!contoh)contoh=(e.textContent||'').trim().slice(0,40);}});
      var idx=k;
      if(lebih)G.paparan.push({t:'fail',i:Math.min(idx,n-1),m:lebih+' elemen terkeluar dari skrin'+(contoh?' (cth: "'+contoh+'")':'')+'.'});
      if(potong)G.paparan.push({t:'warn',i:Math.min(idx,n-1),m:potong+' teks terpotong'+(contoh&&!lebih?' (cth: "'+contoh+'")':'')+'.'});
      [].forEach.call(a.querySelectorAll('img'),function(im){if(im.complete&&im.naturalWidth===0&&im.getAttribute('src'))G.media.push({t:'fail',i:Math.min(idx,n-1),m:'Gambar gagal dimuat.'});});}
    setTimeout(langkah,300);};
  f.srcdoc=html;document.body.appendChild(f);});}

/* ---------- himpun gerbang ---------- */
var GERBANG=[['integriti','Integriti kandungan','Content integrity'],['reka','Konsistensi reka bentuk','Design consistency'],['paparan','Susun atur & paparan','Layout and rendering'],
  ['interaksi','Fungsi interaktif','Interaction functionality'],['nav','Navigasi','Navigation'],['media','Media','Media availability'],['data','Ketepatan data','Data accuracy'],['akses','Kawalan akses','Access control']];
var BELUM={interaksi:'Belum disemak: ujian automatik interaksi dibina dalam Fasa 3.',data:'Belum disemak: carta dan data berstruktur belum wujud (Fasa 3).',akses:'Tidak berkenaan lagi: belum ada penerbitan atau akaun (Fasa 4).'};
function status(a){if(!a)return 'belum';if(a.some(function(x){return x.t==='fail';}))return 'fail';if(a.some(function(x){return x.t==='warn';}))return 'warn';return 'pass';}
var LBL={pass:'PASS',warn:'WARNING',fail:'FAIL',belum:'BELUM DISEMAK'};
function lukis(G,sedang){var el=$('kqIsi');if(!el)return;
  el.innerHTML=GERBANG.map(function(g){var a=G[g[0]],st=BELUM[g[0]]?'belum':(sedang&&g[0]==='paparan'&&!a?'sedang':status(a||[]));
    var isi=BELUM[g[0]]?'<p class="kq-n">'+BELUM[g[0]]+'</p>':(st==='sedang'?'<p class="kq-n">Sedang menyemak setiap slaid dalam pelayar…</p>':
      (a&&a.length?'<ul>'+a.map(function(x){return '<li class="kq-'+x.t+'">'+(x.i>=0?'<button type="button" class="kq-ke" data-kq="'+x.i+'">Slaid '+(x.i+1)+'</button>':'')+'<span>'+esc(x.m)+'</span></li>';}).join('')+'</ul>':'<p class="kq-n">Tiada isu ditemui oleh pemeriksaan ini.</p>'));
    return '<details class="kq-g kq-s-'+st+'"'+(st==='fail'||st==='warn'?' open':'')+'><summary><b>'+g[1]+'</b><i>'+(st==='sedang'?'…':LBL[st])+'</i>'+(a&&a.length?'<em>'+a.length+'</em>':'')+'</summary>'+isi+'</details>';}).join('');
  var semua=GERBANG.filter(function(g){return !BELUM[g[0]];}).map(function(g){return status(G[g[0]]||[]);}),r=$('kqRingkas');
  if(r&&!sedang){var f=semua.filter(function(x){return x==='fail';}).length,w=semua.filter(function(x){return x==='warn';}).length;
    r.className='kq-r '+(f?'fail':w?'warn':'pass');r.textContent=f?f+' gerbang FAIL. Betulkan sebelum diterbitkan.':w?'Tiada FAIL. '+w+' gerbang ada amaran untuk disemak.':'Semua gerbang yang disemak lulus. 3 gerbang belum ada pemeriksaan.';}
  window.TS_KUALITI_KINI=G;}
var md=document.createElement('div');md.className='mdl';md.id='mKualiti';md.hidden=true;md.setAttribute('role','dialog');md.setAttribute('aria-modal','true');md.setAttribute('aria-labelledby','kqT');
md.innerHTML='<div class="box lebar"><h3 id="kqT">Semakan kualiti</h3><p>Pemeriksaan sebenar pada data dek dan pada paparan dalam pelayar ini. Status hanya diberi untuk pemeriksaan yang dijalankan.</p><div id="kqRingkas" class="kq-r">Menyemak…</div><div id="kqIsi" class="kq"></div><div class="acts"><button type="button" class="btn" id="kqUlang">Semak semula</button><button type="button" class="btn emas" id="kqTutup">Tutup</button></div></div>';
document.body.appendChild(md);
var jalan=0;
function semakSemua(){var id=++jalan,G=semakStatik();lukis(G,true);$('kqRingkas').className='kq-r';$('kqRingkas').textContent='Menyemak paparan slaid…';
  return semakPaparan(function(i,n){if(id===jalan)$('kqRingkas').textContent='Menyemak paparan slaid '+(i+1)+' / '+n+'…';}).then(function(P){if(id!==jalan)return G;
    G.paparan=(P.paparan||[]);if(P.ralat)G.paparan.push({t:'fail',i:-1,m:'Paparan tidak dapat diperiksa: '+P.ralat});
    G.media=G.media.concat(P.media||[]);G.nav=G.nav.concat(P.nav||[]);lukis(G,false);return G;});}
window.TS_KUALITI=semakSemua;
function bukaKq(){buka('mKualiti');semakSemua();}
$('kqTutup').addEventListener('click',function(){jalan++;tutup('mKualiti');});
$('kqUlang').addEventListener('click',semakSemua);
md.addEventListener('click',function(e){var b=e.target.closest('[data-kq]');if(!b)return;var i=+b.dataset.kq;if(i>=0&&i<S.slaid.length){S.cur=i;jalan++;tutup('mKualiti');semua(true);}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!md.hidden){jalan++;tutup('mKualiti');}});
/* butang di bar pentas */
var bar=document.querySelector('.stage .pvbar');
if(bar){var b=document.createElement('button');b.type='button';b.className='btn kecil';b.id='bKualiti';
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/></svg>Semak kualiti';
  b.addEventListener('click',bukaKq);var ref=$('bInteraktif')||$('bMain');if(ref)bar.insertBefore(b,ref);else bar.appendChild(b);}
})();
