/* ===== PEMBAIKAN PANTAS: maklum balas segera, pentas tanpa kelip, butang lama dibuang ===== */
(function(){
/* 1. butang Templat lama (Spatial Glass / Aurora / Kaca Spatial) tiada kesan pada reka bentuk: sembunyikan */
var tt=$('tTema');if(tt){var f=tt.closest('.fld')||tt.parentNode;f.style.display='none';f.setAttribute('aria-hidden','true');}
/* 2. pentas tanpa kelip: dokumen baharu dimuat dalam iframe tersembunyi, kemudian ditukar */
var tPv3,giliran=0;
function pasang(html,cb){var lama=$('pv');if(!lama)return;var box=lama.parentNode,n=++giliran,f=document.createElement('iframe');
  f.title=lama.title;f.setAttribute('sandbox',lama.getAttribute('sandbox')||'allow-scripts');f.className='pv-baru';
  f.onload=function(){if(n!==giliran){f.remove();return;}setTimeout(function(){if(n!==giliran){f.remove();return;}
      var lama2=[].filter.call(box.querySelectorAll('iframe'),function(x){return x!==f;});lama2.forEach(function(x){x.removeAttribute('id');});f.id='pv';f.classList.add('pv-on');box.classList.remove('pv-sibuk');setTimeout(function(){lama2.forEach(function(x){x.remove();});},320);if(cb)try{cb(f);}catch(x){}},90);};
window.TS_PASANG=pasang;
  box.classList.add('pv-sibuk');box.appendChild(f);f.srcdoc=html;}
pratonton=function(main){clearTimeout(tPv3);
  tPv3=setTimeout(function(){pasang(dokumen({mula:S.cur,tanpaNav:true,semua:!main,auto:!!main}));},main?0:200);
  var s=S.slaid[S.cur];if($('pvLbl'))$('pvLbl').textContent='Slaid '+(S.cur+1)+' / '+S.slaid.length+(s?' · '+JN[s.j]+' · '+(GM[s.gm]||GM.naik):'');};
/* 3. maklum balas segera: mesej kecil di pentas untuk setiap tindakan berjaya */
var box=document.querySelector('.stage .pv'),T=document.createElement('div');T.className='pt-toast';T.setAttribute('role','status');if(box)box.appendChild(T);
var tT,ABAI=/^(Draf disimpan|Menyimpan|Memproses|Disimpan)/;
var st0=stat;stat=function(m,c){st0.apply(this,arguments);if(c!=='ok'&&c!=='bad')return;if(!m||ABAI.test(m))return;
  var m1=String(m).split(/\.\s/)[0];T.textContent=m1;T.className='pt-toast on '+c;clearTimeout(tT);tT=setTimeout(function(){T.className='pt-toast';},2600);};
/* sorotan ringkas pada pentas bila slaid ditukar oleh pilihan */
var sem0=semua;semua=function(sv){sem0.apply(this,arguments);if(sv)pratonton(true);if(box&&sv){box.classList.remove('pt-nyala');void box.offsetWidth;box.classList.add('pt-nyala');}};
/* 4. modal Reka bentuk & Tema: selepas pilih reka bentuk, tunjuk bahagian Tema (iPad: tema tidak tersorok) */
var mR=$('mReka');if(mR)mR.addEventListener('click',function(e){var g=e.target.closest('.rbg');if(!g)return;var hs=mR.querySelectorAll('.rbsc h4');if(hs.length<2)return;
  var grid=hs[0].nextElementSibling;if(!grid||!grid.contains(e.target))return;var h=hs[1],sc=h.closest('.rbsc')||mR.querySelector('.box');
  setTimeout(function(){var r=h.getBoundingClientRect(),rs=sc.getBoundingClientRect();if(r.top>rs.bottom-140)h.scrollIntoView({behavior:'smooth',block:'start'});},350);});
})();
