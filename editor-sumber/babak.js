/* ===== REKA BENTUK MENDALAM: TIGERSCAN KACA 3D + ENJIN BABAK =====
   Satu reka bentuk = pakej siap (rupa + babak gerakan + bunyi). Setiap slaid dipadankan secara
   automatik kepada satu babak ikut bentuk isinya (s.bk = pilihan manual pengguna, jika ada). */
RBX.tsk3d={n:'TigerScan Kaca 3D',d:'Gaya dek TigerScan: panel kaca perak, navy dan emas, podium. Setiap slaid jadi babak gerakan sendiri (gunung ais, domino, orbit, aliran, garis masa) dipilih automatik ikut isi.',sec:function(s,i){return ' data-babak="'+pilih(s,i)+'"';}};
RBXK.unshift('tsk3d');
var BABAK={depan:'Muka hadapan podium',menu:'Menu 3 panel',bab:'Tajuk bab',ais:'Gunung ais',domino:'Domino',aliran:'Aliran langkah',masa:'Garis masa',orbit:'Orbit ekosistem',lapis:'Lapisan kaca',banding:'Sebelum / selepas',tutup:'Penutup sinematik',kaca:'Kad kaca'};
var BABAK_D={depan:'Slaid pertama: panel kaca besar atas podium, panel sisi berputar masuk',menu:'Menu agenda tiga panel kaca',bab:'Panel muncul dari kedalaman dengan nombor bab',ais:'Puncak kelihatan, kamera menyelam untuk dedah yang tersembunyi',domino:'Setiap ketikan menjatuhkan satu domino: rantaian sebab-akibat',aliran:'Langkah demi langkah atas platform kaca dengan rel kemajuan',masa:'Landasan masa dilukis, titik muncul satu demi satu',orbit:'Pihak berkaitan mengorbit pusat',lapis:'Lapisan kaca bertingkat jatuh dan bertindan',banding:'Cara lama retak dan pudar, cara baharu bersinar',tutup:'Latar gelap sinematik, mesej muncul perkataan demi perkataan',kaca:'Kad kaca terapung'};
window.TS_BABAK_N=BABAK;window.TS_BABAK_D=BABAK_D;
function senaraiItem(s){if(s.kad)return s.kad.map(function(c){return {t:c.t,d:c.d,st:c.st,sorot:c.sorot,tg:c.tg};});if(s.poin)return s.poin.map(function(p){return {t:p.b||p.t,d:p.b?p.t:'',st:p.st};});return (s.it||[]).map(function(x){return x;});}
var BBLIST=['grid','skrin','garis','orbit','lapisan','tangga','angka','akordion','balik'];
/* babak yang boleh dipilih untuk sesuatu slaid */
function babakBoleh(s){if(!s)return [];if(s.j==='tajuk')return ['depan','bab'];if(s.j==='mesej'||s.j==='petikan')return ['tutup'];if(s.j==='banding')return ['banding'];
  if(BBLIST.indexOf(s.j)>=0)return ['kaca','ais','domino','aliran','masa','orbit','lapis'];return [];}
window.TS_BABAK_BOLEH=babakBoleh;
function teksOf(s){var a=[s.k,s.t,s.e,s.lead,s.pusat];senaraiItem(s).forEach(function(x){a.push(x.tg,x.t,x.d);});return a.filter(Boolean).join(' ');}
function pilihAuto(s,i){
  if(s.j==='_papan')return 'menu';
  var L=S.slaid,pert=L[0]&&L[0].j==='_papan'?1:0;
  if(s.j==='tajuk')return (i===pert||L.indexOf(s)===0)?'depan':'bab';
  if(s.j==='mesej'||s.j==='petikan')return 'tutup';
  if(s.j==='banding')return 'banding';
  if(BBLIST.indexOf(s.j)<0)return '';
  var it=senaraiItem(s),n=it.length,T=teksOf(s);
  if(n>=3&&n<=8&&/menyebab|mengakibat|akibat|membawa kepada|rantaian|berantai|seterusnya menjejas|kesan domino/i.test(T))return 'domino';
  if(n>=4&&/tersembunyi|kelihatan|gunung ais|di bawah permukaan|punca sebenar/i.test(T))return 'ais';
  if(s.j==='garis'||(n>=2&&it.filter(function(x){return /\b(19|20)\d\d\b|^fasa|^tahun|^suku/i.test((x.tg||'')+' '+(x.t||''));}).length>=2))return 'masa';
  if(s.j==='tangga'||/\blangkah\b|aliran proses|prosedur|tatacara|proses kerja/i.test(T))return n>=2&&n<=6?'aliran':'kaca';
  if(s.j==='orbit'||/ekosistem|pihak berkepentingan|agensi|bersepadu|integrasi/i.test(T))return n>=3&&n<=8?'orbit':'kaca';
  if(s.j==='lapisan'||/lapisan|seni bina|hierarki|peringkat/i.test(T))return n>=2&&n<=6?'lapis':'kaca';
  if(n>=5&&/masalah|cabaran|isu|kelemahan|kesan/i.test(T))return 'ais';
  return 'kaca';}
function pilih(s,i){if(i==null)i=S.slaid.indexOf(s);var b=s.bk;if(b&&babakBoleh(s).indexOf(b)>=0)return b;return pilihAuto(s,i);}
window.TS_BABAK=pilih;window.TS_BABAK_AUTO=pilihAuto;
(function(){
function E(x){return esc(x==null?'':x);}
function TT(s){return E(s.t)+(s.e?' <em>'+E(s.e)+'</em>':'');}
function N2(i){return (i<9?'0':'')+(i+1);}
function nama(){return S.nama||'';}
function ada(){return S.slaid[0]&&S.slaid[0].j==='_papan';}
function jum(){return S.slaid.length-(ada()?1:0);}
function nom(i){return i-(ada()?1:0);}
function menuL(){return S.slaid.filter(function(x){return x.j!=='_papan';});}
function jn(){return (S.tetapan&&S.tetapan.jenama)||{};}
function org(){var J=jn();return J.nama||nama()||'TigerSlide';}
var RIB='<svg class="tz-rib" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="tzN" x1="0" x2="1"><stop offset="0" stop-color="#0e2a6c" stop-opacity="0"/><stop offset=".35" stop-color="#1d3f8f"/><stop offset="1" stop-color="#0e2a6c" stop-opacity=".1"/></linearGradient><linearGradient id="tzG" x1="0" x2="1"><stop offset="0" stop-color="#d4af67" stop-opacity="0"/><stop offset=".5" stop-color="#e9c983"/><stop offset="1" stop-color="#d4af67" stop-opacity="0"/></linearGradient></defs>'+
  '<path class="n1" d="M-80 860 C 380 640, 760 980, 1180 760 S 1760 560, 2000 640"/><path class="g1" d="M-80 900 C 420 700, 780 1010, 1200 800 S 1780 600, 2000 690"/><path class="g2" d="M-80 230 C 360 120, 820 300, 1240 170 S 1760 90, 2000 150"/></svg>';
function bg(gelap){return '<div class="tz-bg'+(gelap?' gelap':'')+'"><div class="tz-sky"></div>'+RIB+'<div class="tz-floor"></div><div class="tz-dot"></div></div>';}
function hud(s,i){var n=nom(i);return '<div class="tz-hud"><span class="l"><i></i>'+E(org().toUpperCase())+(s&&s.k?' &nbsp;·&nbsp; '+E(s.k):'')+'</span><span class="r">'+(n>=0?N2(n)+' / '+(jum()<10?'0':'')+jum():'MENU')+'</span></div>';}
function W(s,i,inner,cls,gelap){return bg(gelap)+hud(s,i)+'<div class="tz-in'+(cls?' '+cls:'')+'">'+inner+'</div>';}
function hd(s,c){return '<div class="tz-hd'+(c?' c':'')+'"><span class="tz-k"><i></i>'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
function stw(c){return c.st&&typeof stHtml==='function'?'<div class="stw">'+stHtml(c.st)+'</div>':'';}
function num(c){var v=(c.n||'').trim();return v?'<span class="ts-num" data-n="'+E(v)+'">'+E(v)+'</span>':'[ANGKA]';}
function pod(cls){return '<div class="tz-pod'+(cls?' '+cls:'')+'"><i class="p1"></i><i class="p2"></i><i class="p3"></i><i class="p4"></i><span class="gl"></span></div>';}
var B={};
/* 1. muka hadapan */
B.depan=function(s,i,lk){var J=jn();
  return W(s,i,'<div class="tz-side l"><div class="tz-g"><span class="tz-sh">'+E((s.k||'Taklimat').toUpperCase())+'</span><div class="tz-rad"><i></i><i></i><i></i><b></b></div><div class="tz-bars"><i style="--h:.42"></i><i style="--h:.7"></i><i style="--h:.55"></i><i style="--h:.9"></i><i style="--h:.64"></i></div></div></div>'+
   '<div class="tz-side r"><div class="tz-g"><span class="tz-sh">'+E(org().toUpperCase())+'</span><div class="tz-ring"><i></i><i></i><b></b></div><div class="tz-ln"><i></i><i></i><i></i></div></div></div>'+
   '<div class="tz-main"><div class="tz-g big"><div class="tz-brand">'+(J.logo?'<img src="'+J.logo+'" alt="">':'')+'<b>'+E(org())+'</b>'+(J.sub?'<small>'+E(J.sub)+'</small>':'')+'</div>'+
   '<div class="tz-badge"><span>'+E(s.t)+'</span></div>'+(s.e?'<h2>'+E(s.e)+'</h2>':'')+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'<div class="tz-gold"></div></div></div>'+pod(),'b-depan');};
/* 2. menu */
B.menu=function(s,i,lk){var L=menuL(),hf=Math.ceil(L.length/2),A='',C='';
  L.forEach(function(x,k){var b='<button class="tz-mi" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span>'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b><small>'+E(BABAK[pilih(x,k+1)]||'')+'</small></button>';if(k<hf)A+=b;else C+=b;});
  return W(null,i,'<div class="tz-menu"><div class="tz-g tz-mp l">'+A+'</div><div class="tz-g tz-mc"><span class="tz-k"><i></i>Agenda</span><h1>'+E(nama()||'Pembentangan')+'</h1>'+pod('kecil')+'<p>Pilih panel untuk masuk · Home kembali ke menu</p></div><div class="tz-g tz-mp r">'+C+'</div></div>','b-menu');};
/* 3. tajuk bab */
B.bab=function(s,i,lk){var n=nom(i);return W(s,i,ilusApa(s,'bab')+'<div class="tz-bnum">'+N2(Math.max(0,n))+'</div><div class="tz-bab"><div class="tz-g"><span class="tz-k"><i></i>'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1><div class="tz-gold"></div>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div></div>','b-bab');};
/* 4. gunung ais */
B.ais=function(s,i,lk){var it=senaraiItem(s).slice(0,10),n=it.length,a=Math.max(1,Math.round(n/3)),A='',C='';
  it.forEach(function(c,k){var h='<div class="tz-g tz-ic tz-f" style="--i:'+(k<a?k:k-a)+'"'+lk()+'><span>'+N2(k)+'</span><div><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div></div>';if(k<a)A+=h;else C+=h;});
  return W(s,i,'<div class="tz-ais"><div class="tz-kam"><div class="tz-atas">'+hd(s)+'<div class="tz-icl a"><span class="tz-lb">YANG KELIHATAN</span>'+A+'</div></div>'+
   '<svg class="tz-berg" viewBox="0 0 900 1500" aria-hidden="true"><defs><linearGradient id="tzI1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".26" stop-color="#d9e6f6"/><stop offset=".27" stop-color="#7fa6d6" stop-opacity=".75"/><stop offset="1" stop-color="#173a7a" stop-opacity=".55"/></linearGradient></defs><path d="M450 40 L540 210 L610 250 L700 330 L330 330 L380 230 Z" fill="url(#tzI1)" stroke="#fff" stroke-width="3"/><path d="M300 360 L760 360 L860 640 L800 980 L620 1300 L430 1420 L210 1230 L80 900 L120 600 Z" fill="url(#tzI1)" opacity=".85"/><path d="M450 40 L470 330 M540 210 L520 330" stroke="#fff" stroke-opacity=".7" stroke-width="2"/></svg>'+
   '<div class="tz-air"><i></i></div><div class="tz-bawah"'+lk()+'><span class="tz-lb">YANG TERSEMBUNYI</span><div class="tz-icl b">'+C+'</div></div></div></div>','b-ais');};
/* 5. domino */
B.domino=function(s,i,lk){var it=senaraiItem(s).slice(0,8),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="tz-dm" style="--i:'+k+';--n:'+n+'"'+lk()+'><div class="tz-blok"><span>'+N2(k)+'</span></div><div class="tz-g tz-dl tz-f"><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div></div>';});
  return W(s,i,hd(s)+'<div class="tz-dom" style="--n:'+n+'">'+h+'<div class="tz-dfl"></div></div>','b-domino');};
/* 6. aliran langkah */
B.aliran=function(s,i,lk){var it=senaraiItem(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="tz-st" style="--i:'+k+'"'+lk()+'><div class="tz-g tz-ph tz-f"><span class="no">'+N2(k)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div><i class="tz-seg"></i><i class="tz-nod"></i></div>';});
  return W(s,i,hd(s)+'<div class="tz-alir" style="--n:'+n+'"><div class="tz-plat"></div><div class="tz-rel"></div>'+h+'</div>','b-aliran');};
/* 7. garis masa */
B.masa=function(s,i,lk){var it=senaraiItem(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="tz-tm'+(k%2?' bwh':'')+'" style="--i:'+k+';--x:'+((k+.5)/n*100)+'%"'+lk()+'><span class="tz-tg">'+E(c.tg||N2(k))+'</span><i class="tz-pin"></i><div class="tz-g tz-f"><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div></div>';});
  return W(s,i,hd(s)+'<div class="tz-masa"><svg class="tz-lan" viewBox="0 0 1600 200" preserveAspectRatio="none"><path d="M0 120 C 300 60, 520 170, 800 110 S 1300 50, 1600 100"/></svg>'+h+'</div>','b-masa');};
/* 8. orbit ekosistem */
B.orbit=function(s,i,lk){var it=senaraiItem(s).slice(0,8),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="tz-ob" style="--a:'+(k/n*360)+'deg;--i:'+k+'"'+lk()+'><div class="tz-g"><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div></div>';});
  return W(s,i,hd(s)+'<div class="tz-orb"><div class="tz-cin c1"></div><div class="tz-cin c2"></div><div class="tz-hub"><b>'+E(s.pusat||org())+'</b></div><div class="tz-putar">'+h+'</div></div>','b-orbit');};
/* 9. lapisan kaca */
B.lapis=function(s,i,lk){var it=senaraiItem(s).slice(0,6),n=it.length,h='',l='';
  it.forEach(function(c,k){var j=n-1-k;h+='<div class="tz-ly" style="--i:'+k+';--z:'+j+'"'+lk()+'><span>'+N2(k)+'</span></div>';l+='<div class="tz-lt" style="--i:'+k+'"><i>'+N2(k)+'</i><div><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div></div>';});
  return W(s,i,'<div class="tz-lap"><div class="tz-lkiri">'+hd(s)+'<div class="tz-lts">'+l+'</div></div><div class="tz-tump" style="--n:'+n+'">'+h+'</div></div>','b-lapis');};
/* 10. sebelum / selepas */
B.banding=function(s,i,lk){var A='',C='';(s.it||[]).forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';C+='<li'+L+'>'+E(r.b)+'</li>';});
  return W(s,i,hd(s,1)+'<div class="tz-vs"><div class="tz-g tz-lama tz-f"><span class="tz-k"><i></i>'+E(s.kiri||'Cara lama')+'</span><ul>'+A+'</ul><svg class="tz-crk" viewBox="0 0 400 400" aria-hidden="true"><path d="M210 0 L190 90 L240 150 L180 230 L230 300 L200 400 M190 90 L110 130 L60 110 M240 150 L330 170 L400 140 M180 230 L90 260 M230 300 L320 330"/></svg></div><div class="tz-arr"><i></i><i></i><i></i></div><div class="tz-g tz-baru tz-f"><span class="tz-k"><i></i>'+E(s.kanan||'Cara baharu')+'</span><ul>'+C+'</ul></div></div>','b-banding');};
/* 11. penutup sinematik */
B.tutup=function(s,i,lk){var t1=s.j==='petikan'?(s.q||''):(s.l1||''),t2=s.j==='petikan'?(s.who||''):(s.l2||''),k=0;
  function kata(t){return String(t).split(/\s+/).filter(Boolean).map(function(w){return '<span style="--w:'+(k++)+'">'+E(w)+'</span>';}).join(' ');}
  return W(s,i,'<div class="tz-sweep"></div><div class="tz-tut"><span class="tz-k"><i></i>'+E(s.lbl||(s.j==='petikan'?'Petikan':'Mesej utama'))+'</span><h2>'+kata(t1)+'</h2>'+(t2?'<h3'+lk()+'>'+E(t2)+'</h3>':'')+'<div class="tz-gold"></div><b class="tz-org">'+E(org().toUpperCase())+'</b></div>','b-tutup',true);};
/* 12. kad kaca (lalai) */
B.kaca=function(s,i,lk){var it=senaraiItem(s).slice(0,8),n=it.length,h='',ang=s.j==='angka';
  it.forEach(function(c,k){h+='<div class="tz-g tz-f tz-kd'+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'>'+(ang?'<b class="tz-nm">'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>SUMBER: '+E(c.src)+'</em>':''):'<span class="no">'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c))+'</div>';});
  var img=s.j==='skrin'&&s.img?'<div class="tz-g tz-shot tz-f"><img src="'+s.img+'" alt=""></div>':'';
  if(!img&&n<=3&&!(s.gb&&s.gb.img)){var ik=(s.ilusImg&&!s.ilus)||ilusPilih(s);if(ik)img='<div class="tz-g tz-shot tz-ilw">'+ilusApa(s)+'</div>';}
  return W(s,i,hd(s)+'<div class="tz-kad'+(img?' ada-img':'')+'">'+img+'<div class="tz-kg" style="--c:'+(img?1:(n>4?(n>6?4:3):Math.max(1,n)))+'">'+h+'</div></div>'+(s.kap?'<p class="tz-kap">'+kapHtml(s.kap)+'</p>':''),'b-kaca');};
B.gambar=function(s,i,lk){return W(s,i,((s.t||s.e)?hd(s):'')+'<div class="tz-g tz-pic">'+(s.img?'<img src="'+s.img+'" alt="">':'<span>Gambar</span>')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>','b-kaca');};
var R={};
function lalu(s,i,lk){var b=pilih(s,i);return (B[b]||B.kaca)(s,i,lk);}
['tajuk','mesej','petikan','banding','_papan'].concat(BBLIST).forEach(function(j){R[j]=lalu;});
R.gambar=B.gambar;
RBX.tsk3d.r=R;
})();
/* ---- editor: tunjuk babak semasa + pilihan tukar dalam panel Isi ---- */
(function(){
if(typeof borang!=='function')return;
var b0=borang;
borang=function(){b0.apply(this,arguments);var r=$('gsRow'),s=S.slaid[S.cur];if(!r)return;var w=$('bkW');
  if(!w){w=document.createElement('label');w.id='bkW';w.className='bk-w';w.innerHTML='<span>Babak</span><select id="bkSel" aria-label="Babak gerakan"></select>';r.appendChild(w);
    w.querySelector('select').addEventListener('change',function(){var s=S.slaid[S.cur];if(!s)return;if(this.value)s.bk=this.value;else delete s.bk;semua(true);stat('Babak slaid '+(S.cur+1)+': '+BABAK[pilih(s,S.cur)]+'.','ok');});}
  var on=(S.tetapan&&S.tetapan.rbs)==='tsk3d',L=on&&s?babakBoleh(s):[];w.hidden=!L.length;
  var v=$('ilW');if(!v){v=document.createElement('label');v.id='ilW';v.className='bk-w';v.innerHTML='<span>Ilustrasi</span><select id="ilSel" aria-label="Ilustrasi"></select>';r.appendChild(v);
    v.querySelector('select').addEventListener('change',function(){var s=S.slaid[S.cur];if(!s)return;if(this.value)s.ilus=this.value;else delete s.ilus;semua(true);});}
  var bolehIl=on&&s&&(s.j==='tajuk'||((s.j==='grid'||s.j==='skrin')&&!s.img));v.hidden=!bolehIl;
  if(bolehIl){var a0=s.ilus;delete s.ilus;var au=ilusPilih(s);if(a0)s.ilus=a0;$('ilSel').innerHTML='<option value="">Automatik: '+esc(au)+'</option>'+Object.keys(ILUS).map(function(k){return '<option value="'+k+'"'+(s.ilus===k?' selected':'')+'>'+k+'</option>';}).join('')+'<option value="tiada"'+(s.ilus==='tiada'?' selected':'')+'>Tiada ilustrasi</option>';}
  if(!L.length)return;
  var auto=pilihAuto(s,S.cur);
  $('bkSel').innerHTML='<option value="">Automatik: '+esc(BABAK[auto]||'')+'</option>'+L.map(function(k){return '<option value="'+k+'"'+(s.bk===k?' selected':'')+'>'+esc(BABAK[k])+'</option>';}).join('');};
})();
