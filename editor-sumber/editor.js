/* ===== EDITOR 3 PANEL (prototaip): lakaran slaid, tab pemeriksa, undo/redo, AI bar ===== */
(function(){
/* --- lakaran slaid sebenar dalam rel kiri --- */
var thSig={},thT={};
function thDoc(s){var L=S.slaid,c=S.cur;S.slaid=[s];S.cur=0;var h;try{h=dokumen({mula:0,tanpaNav:true,semua:true,auto:false});}finally{S.slaid=L;S.cur=c;}return h;}
function thSkala(){[].forEach.call(document.querySelectorAll('.thb'),function(b){var f=b.firstChild;if(f)f.style.transform='scale('+(b.clientWidth/1280)+')';});}
function thKemas(row,s,segera){
  var sig=JSON.stringify(s)+'|'+temaKini();if(thSig[s.id]===sig)return;
  clearTimeout(thT[s.id]);
  thT[s.id]=setTimeout(function(){thSig[s.id]=sig;var f=row.querySelector('iframe');f.srcdoc=thDoc(s);},segera?0:700);
}
senarai=function(){
  var L=$('list');if(!S.slaid.length){L.innerHTML='<p style="margin:4px;color:var(--mute);font-size:13px">Belum ada slaid.</p>';return;}
  var p=L.querySelector('p');if(p)p.remove();
  [].slice.call(L.children).forEach(function(r){if(!r.dataset.id)r.remove();});var ada={};[].forEach.call(L.children,function(r){ada[r.dataset.id]=r;});
  S.slaid.forEach(function(s,i){
    var r=ada[s.id];
    if(!r){r=document.createElement('div');r.className='row';r.dataset.id=s.id;r.tabIndex=0;
      r.innerHTML='<div class="thb"><iframe sandbox="allow-scripts" tabindex="-1" aria-hidden="true"></iframe></div><span class="n"></span><div class="t"></div>'+
        '<div class="ic">'+ib('up','Naik','up')+ib('dn','Turun','dn')+ib('cp','Salin slaid','cp')+ib('rm','Padam','rm')+'</div>';}
    delete ada[s.id];
    if(L.children[i]!==r)L.insertBefore(r,L.children[i]||null);
    r.dataset.i=i;r.classList.toggle('on',i===S.cur);r.setAttribute('aria-label','Slaid '+(i+1)+': '+namaSlaid(s));
    r.querySelector('.n').textContent=i+1;r.querySelector('.t').textContent=namaSlaid(s);
    thKemas(r,s,!thSig[s.id]);
  });
  Object.keys(ada).forEach(function(k){ada[k].remove();delete thSig[k];});
  requestAnimationFrame(thSkala);
  var on=L.querySelector('.row.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest',inline:'nearest'});
};
try{new ResizeObserver(thSkala).observe($('list'));}catch(e){}
/* nama slaid & lakaran semasa menaip */
var senariNama0=senariNama;
senariNama=function(){try{senariNama0();}catch(e){}var s=S.slaid[S.cur],r=s&&$('list').querySelector('[data-id="'+s.id+'"]');if(r){r.querySelector('.t').textContent=namaSlaid(s);thKemas(r,s);}};
$('list').addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('row')){e.preventDefault();S.cur=+e.target.dataset.i;semua();}});

/* --- tab pemeriksa --- */
var insp=$('insp');
function tab(t){insp.dataset.tab=t;[].forEach.call(document.querySelectorAll('#tabs [data-tab]'),function(b){b.setAttribute('aria-selected',String(b.dataset.tab===t));});try{localStorage.setItem('ts-ed-tab',t);}catch(e){}}
$('tabs').addEventListener('click',function(e){var b=e.target.closest('[data-tab]');if(b)tab(b.dataset.tab);});
/* satu tempat sahaja: gaya slaid & tetapan dek kini dalam butang Gaya; panel kanan = isi slaid */
tab('isi');$('tabs').hidden=true;
var borang0=borang;
borang=function(){borang0();var f=$('form'),n=0;[].forEach.call(f.children,function(c){if(n<3&&c.classList.contains('fld')&&c.querySelector('.gm')){c.classList.add('g-gaya');n++;}});
  var s=S.slaid[S.cur];$('fTitle').textContent=s?'Slaid '+(S.cur+1)+' · '+JN[s.j]:'Isi slaid';
  var r=$('gsRow');if(!r){r=document.createElement('div');r.id='gsRow';r.className='gs-row';r.innerHTML='<span id="gsTx"></span><button type="button" class="btn kecil" id="gsBtn">Ubah gaya</button>';$('fTitle').parentNode.insertBefore(r,$('fTitle').nextSibling);
    $('gsBtn').addEventListener('click',function(){if(window.TS_KATALOG)TS_KATALOG('sa');});}
  r.hidden=!s;if(s)$('gsTx').textContent='Gerakan: '+(GM[s.gm||'naik']||'')+' · Bunyi: '+(BN[s.bn||'lembut']||'');};

/* --- tambah slaid (modal susun atur) --- */
function bukaTambah(){if(window.TS_KATALOG)TS_KATALOG('sa');else buka('mTambah');}
$('bTambah').addEventListener('click',bukaTambah);
$('add').addEventListener('click',function(e){if(e.target.closest('[data-j]'))tutup('mTambah');});
$('tTutup').addEventListener('click',function(){tutup('mTambah');});

/* --- undo / redo + status simpan --- */
var H=[],hi=-1,hT=null,pulih=false;
function snap(){return JSON.stringify({slaid:S.slaid,cur:S.cur,tetapan:S.tetapan,nama:S.nama});}
function hPush(){var x=snap();if(H[hi]===x)return;H=H.slice(0,hi+1);H.push(x);if(H.length>80)H.shift();hi=H.length-1;hBtn();}
function hBtn(){$('bUndo').disabled=hi<=0;$('bRedo').disabled=hi>=H.length-1;}
function hGo(d){var j=hi+d;if(j<0||j>=H.length)return;clearTimeout(hT);hi=j;var o=JSON.parse(H[hi]);pulih=true;S.slaid=o.slaid;S.cur=Math.min(o.cur||0,S.slaid.length-1);S.tetapan=o.tetapan||S.tetapan;S.nama=o.nama;$('dNama').value=S.nama||'';tetapan();semua(true);pulih=false;hBtn();stat(d<0?'Dibatalkan (Undo)':'Dibuat semula (Redo)','ok');}
var simpan0=simpan;
simpan=function(){simpan0();lencana('Menyimpan…','');if(!pulih){clearTimeout(hT);hT=setTimeout(hPush,450);}};
var stat0=stat;
stat=function(m,c){stat0(m,c);if(/disimpan dalam pelayar/i.test(m))lencana('Disimpan '+new Date().toLocaleTimeString('ms-MY',{hour:'2-digit',minute:'2-digit'}),'ok');else if(c==='bad'&&/simpan/i.test(m))lencana('Gagal simpan','bad');};
function lencana(m,c){var e=$('simSt');e.className='simSt '+(c||'');e.innerHTML=(c==='ok'?'<svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>':'')+esc(m);}
$('bUndo').addEventListener('click',function(){hGo(-1);});
$('bRedo').addEventListener('click',function(){hGo(1);});
document.addEventListener('keydown',function(e){
  var t=e.target,taip=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable;
  if(!$('show').hidden)return;
  var m=e.ctrlKey||e.metaKey;
  if(m&&!taip&&(e.key==='z'||e.key==='Z')){e.preventDefault();hGo(e.shiftKey?1:-1);return;}
  if(m&&!taip&&(e.key==='y'||e.key==='Y')){e.preventDefault();hGo(1);return;}
  if(taip||m||document.querySelector('.mdl:not([hidden])'))return;
  if((e.key==='ArrowDown'||e.key==='ArrowRight')&&S.cur<S.slaid.length-1){e.preventDefault();S.cur++;semua();}
  else if((e.key==='ArrowUp'||e.key==='ArrowLeft')&&S.cur>0){e.preventDefault();S.cur--;semua();}
  else if(e.key==='n'||e.key==='N'){e.preventDefault();bukaTambah();}
  else if(e.key==='/'){e.preventDefault();$('aiQ').focus();}
});

/* --- nama pembentangan --- */
try{var o0=JSON.parse(localStorage.getItem(KEY)||'{}');S.nama=o0.nama||'';}catch(e){}
$('dNama').value=S.nama||'';
$('dNama').addEventListener('input',function(){S.nama=this.value;simpan();});
$('dNama').addEventListener('keydown',function(e){if(e.key==='Enter')this.blur();});

/* --- bar AI: arahan untuk slaid semasa --- */
$('aiF2').addEventListener('submit',async function(e){
  e.preventDefault();var q=$('aiQ').value.trim();if(!q)return;
  aiPasang();
  if(!sampleFn){stat('AI belum disambung. Sambungkan pelayan AI dalam Bahan → Sambungan AI Claude. Arahan anda disimpan dalam kotak.','bad');return;}
  var s=S.slaid[S.cur],btn=$('aiGo');btn.disabled=true;btn.textContent='Menjana…';
  try{
    var o=await sampleFn.json(ARAHAN_NOTA+'ARAHAN PENGGUNA UNTUK SLAID INI: '+q+'\n\nISI SLAID SEMASA (JSON):\n'+JSON.stringify(s,function(k,v){return (k==='img'||k==='vid')?undefined:v;}).slice(0,8000));
    var baru=(o&&o.slaid||[]).slice(0,6).map(function(x,i){x.kicker=x.kicker||s.k||' ';return dariStruktur(x,'AI',i+1);}).filter(Boolean);
    if(!baru.length)throw new Error('AI tidak memulangkan slaid.');
    S.slaid.splice.apply(S.slaid,[S.cur,1].concat(baru));semua(true);$('aiQ').value='';
    stat(baru.length+' slaid dijana oleh AI. Tekan Undo (Ctrl+Z) jika mahu kembali.','ok');
  }catch(err){stat('AI gagal: '+((err&&err.message)||'cuba lagi'),'bad');}
  btn.disabled=false;btn.textContent='Jana';
});

/* --- pembukaan --- */
$('rules').open=false;
document.addEventListener('click',function(e){var r=$('rules');if(r.open&&!r.contains(e.target))r.open=false;});
$('rulesN').textContent=$('rules').querySelectorAll('li').length;
senarai();borang();
H=[snap()];hi=0;hBtn();lencana('Disimpan dalam pelayar ini','ok');
addEventListener('resize',thSkala);
})();
/* kulit lembut & cerah sentiasa untuk editor (diminta bos), walaupun peranti dalam mod gelap */
try{document.documentElement.setAttribute('data-theme','light');}catch(e){}
