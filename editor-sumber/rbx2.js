/* ===== REKA BENTUK SEBENAR GELOMBANG 2: Filem / Majalah / Garis Masa 3D / Papan Pemuka / Kertas Lipat / Kanvas ===== */
RBX.filem={n:'Sinematik Filem',d:'Bingkai layar lebar, butiran filem dan tajuk gaya kredit. Setiap slaid dibuka seperti babak baharu.'};
RBX.majalah={n:'Majalah Editorial',d:'Kertas majalah, tajuk serif besar, lajur dan petikan tarik. Slaid berselak seperti halaman.'};
RBX.masa={n:'Garis Masa 3D',d:'Landasan 3D menuju ufuk. Setiap slaid ialah stesen dan kamera bergerak ke hadapan.'};
RBX.pemuka={n:'Papan Pemuka Langsung',d:'Skrin pemantauan gelap dengan menu sisi tetap, widget dan isyarat langsung.'};
RBX.lipat={n:'Kertas Lipat 3D',d:'Panel kertas berlipat seperti risalah. Setiap slaid terbuka dari lipatan.'};
RBX.kanvas={n:'Kanvas Tak Terhingga',d:'Semua slaid di atas satu kanvas besar. Kamera terbang, zum dan berpusing dari slaid ke slaid.'};
RBXK.push('filem','majalah','masa','pemuka','lipat','kanvas');
(function(){
function E(x){return esc(x==null?'':x);}
function TT(s){return E(s.t)+(s.e?' <em>'+E(s.e)+'</em>':'');}
function N2(i){return (i<9?'0':'')+(i+1);}
function items(s){if(s.kad)return s.kad.map(function(c){return {t:c.t,d:c.d,st:c.st,sorot:c.sorot,tg:c.tg};});if(s.poin)return s.poin.map(function(p){return {t:p.b||p.t,d:p.b?p.t:'',st:p.st};});return (s.it||[]).map(function(x){return x;});}
function nama(){return S.nama||'';}
function ada(){return S.slaid[0]&&S.slaid[0].j==='_papan';}
function jum(){return S.slaid.length-(ada()?1:0);}
function nom(i){return i-(ada()?1:0);}
function menuL(){return S.slaid.filter(function(x){return x.j!=='_papan';});}
function num(c){var v=(c.n||'').trim();return v?'<span class="ts-num" data-n="'+E(v)+'">'+E(v)+'</span>':'[ANGKA]';}
function stw(c){return c.st?'<div class="stw">'+stHtml(c.st)+'</div>':'';}
var SENARAI=['grid','tangga','garis','lapisan','akordion','balik','o3d','orbit'];
function daftar(id,R){SENARAI.forEach(function(j){if(!R[j])R[j]=R.senarai;});if(!R.skrin)R.skrin=R.senarai;RBX[id].r=R;}

/* ================= SINEMATIK FILEM ================= */
var F={};
function fw(s,inner,bg){return '<div class="fm-bg">'+(bg?'<img src="'+bg+'" alt="">':'')+'</div><div class="fm-vig"></div><div class="fm-w">'+inner+'</div><div class="fm-grain"></div><div class="fm-bar t"></div><div class="fm-bar b"></div>';}
function fbab(s,i){return '<span class="fm-bab">BABAK '+N2(nom(i))+(s.k?' · '+E(s.k):'')+'</span>';}
F.tajuk=function(s,i,lk){return fw(s,'<div class="fm-cov">'+fbab(s,i)+'<h1>'+TT(s)+'</h1><i class="fm-ln"></i>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div>',s.img);};
F.senarai=function(s,i,lk){var it=items(s).slice(0,6),h='<div class="fm-hd">'+fbab(s,i)+'<h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div><div class="fm-cr" style="--n:'+it.length+'">';
  it.forEach(function(c,k){h+='<div class="fm-c'+(c.sorot?' hot':'')+'"'+lk()+'><span>'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div>';});
  return fw(s,h+'</div>'+(s.kap?'<div class="fm-kap">'+kapHtml(s.kap)+'</div>':''),s.img);};
F.banding=function(s,i,lk){var it=s.it||[],A='',B='';it.forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';B+='<li'+L+'>'+E(r.b)+'</li>';});
  return fw(s,'<div class="fm-hd sm">'+fbab(s,i)+'<h1>'+TT(s)+'</h1></div><div class="fm-bd"><div class="fm-sh a"><span>'+E(s.kiri||'Sebelum')+'</span><ul>'+A+'</ul></div><i class="fm-cut"></i><div class="fm-sh b"><span>'+E(s.kanan||'Selepas')+'</span><ul>'+B+'</ul></div></div>');};
F.angka=function(s,i,lk){var it=s.it||[],h='<div class="fm-hd sm">'+fbab(s,i)+'<h1>'+TT(s)+'</h1></div><div class="fm-nm">';
  it.forEach(function(c){h+='<div class="fm-n'+(c.sorot?' hot':'')+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><span>'+E(c.t)+'</span>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});return fw(s,h+'</div>');};
F.petikan=function(s,i,lk){return fw(s,'<div class="fm-q"><p>“'+E(s.q)+'”</p><span'+lk()+'>'+E(s.who||'')+'</span></div>',s.img);};
F.mesej=function(s,i,lk){return fw(s,'<div class="fm-msg"><span class="fm-bab">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2></div>');};
F.gambar=function(s,i,lk){return fw(s,'<div class="fm-low">'+((s.t||s.e)?'<h1>'+TT(s)+'</h1>':'')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>',s.img);};
F._papan=function(s,i,lk){var L=menuL(),h='<div class="fm-hd ctr"><span class="fm-bab">PILIH BABAK</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Klik bingkai untuk terus ke babak itu. Kekunci Home kembali ke sini.</p></div><div class="fm-strip"><div class="fm-rl">';
  L.forEach(function(x,k){h+='<button class="fm-fr" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b><em>'+E(JN[x.j]||'')+'</em></button>';});
  return fw(s,h+'</div></div>');};
daftar('filem',F);

/* ================= MAJALAH EDITORIAL ================= */
var M={};
function mw(s,i,inner){var n=nom(i);return '<div class="mj-pg"><div class="mj-top"><span>'+E(nama()||'TigerSlide')+'</span><i></i><span>'+E(s.k||s.lbl||'Edisi khas')+'</span></div>'+inner+'<div class="mj-ft"><span>'+(n>=0?'— '+(n+1)+' —':'Kandungan')+'</span></div></div>';}
function mhd(s,lk){return '<div class="mj-hd"><span class="mj-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p class="dc">'+E(s.lead)+'</p>':'')+'</div>';}
M.tajuk=function(s,i,lk){var t=(s.t||'T').trim();return mw(s,i,'<div class="mj-cov"><span class="mj-big">'+E(t[0].toUpperCase())+'</span><div class="mj-ct"><span class="mj-k">'+E(s.k||'Laporan utama')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p class="dc"'+lk()+'>'+E(s.lead)+'</p>':'')+'</div></div>');};
M.senarai=function(s,i,lk){var it=items(s).slice(0,6),h=mhd(s)+'<div class="mj-cols" style="--c:'+(it.length>4?3:Math.max(1,Math.min(it.length,2)))+'">';
  it.forEach(function(c,k){h+='<div class="mj-it'+(c.sorot?' hot':'')+'"'+lk()+'><span class="no">'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div>';});
  return mw(s,i,'<div class="mj-sp">'+h+'</div>'+(s.kap?'<p class="mj-kap">'+kapHtml(s.kap)+'</p>':'')+'</div>');};
M.skrin=function(s,i,lk){var it=items(s).slice(0,6),h='';it.forEach(function(c,k){h+='<div class="mj-it"'+lk()+'><span class="no">'+N2(k)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div>';});
  return mw(s,i,'<div class="mj-ph"><figure>'+(s.img?'<img src="'+s.img+'" alt="">':'')+'<figcaption>Foto</figcaption></figure><div>'+mhd(s)+'<div class="mj-cols" style="--c:1">'+h+'</div></div></div>');};
M.banding=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(r){h+='<tr'+lk()+'><td>'+E(r.a)+'</td><td>'+E(r.b)+'</td></tr>';});
  return mw(s,i,mhd(s)+'<table class="mj-tb"><thead><tr><th>'+E(s.kiri||'Sebelum')+'</th><th>'+E(s.kanan||'Selepas')+'</th></tr></thead><tbody>'+h+'</tbody></table>');};
M.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c){h+='<div class="mj-n'+(c.sorot?' hot':'')+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return mw(s,i,mhd(s)+'<div class="mj-nm">'+h+'</div>');};
M.petikan=function(s,i,lk){return mw(s,i,'<blockquote class="mj-q"><span>“</span><p>'+E(s.q)+'</p><cite'+lk()+'>'+E(s.who||'')+'</cite></blockquote>');};
M.mesej=function(s,i,lk){return mw(s,i,'<div class="mj-msg"><span class="mj-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'><mark>'+E(s.l2)+'</mark></h2></div>');};
M.gambar=function(s,i,lk){return mw(s,i,'<div class="mj-ph full"><figure>'+(s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?'<figcaption>'+kapHtml(s.kap)+'</figcaption>':'')+'</figure>'+((s.t||s.e)?'<div class="mj-hd"><h1>'+TT(s)+'</h1></div>':'')+'</div>');};
M._papan=function(s,i,lk){var L=menuL(),h='';L.forEach(function(x,k){h+='<button class="mj-ki" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b><i></i><em>'+(k+1)+'</em></button>';});
  return mw(s,i,'<div class="mj-kd"><div><span class="mj-k">Dalam edisi ini</span><h1>Kandungan</h1><p>Pilih tajuk untuk terus ke halaman itu. Kekunci Home kembali ke sini.</p></div><div class="mj-kl">'+h+'</div></div>');};
daftar('majalah',M);

/* ================= GARIS MASA 3D ================= */
var T={};
function tw(s,i,inner){var n=jum(),k=nom(i),d='';for(var q=0;q<n;q++)d+='<i class="'+(q<k?'dn':(q===k?'on':''))+'"></i>';
  return '<div class="gm3-sky"></div><div class="gm3-flw"><div class="gm3-fl"><div class="gm3-grid"></div><i class="gm3-road"></i></div></div><div class="gm3-top"><span>'+(k>=0?'STESEN '+N2(k)+' / '+(n<10?'0':'')+n:'PETA LALUAN')+'</span><div class="gm3-dots">'+d+'</div></div><div class="gm3-w">'+inner+'</div>';}
function thd(s){return '<div class="gm3-hd"><span class="gm3-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
T.tajuk=function(s,i,lk){var k=nom(i);return tw(s,i,'<div class="gm3-cov"><b class="gm3-big">'+N2(Math.max(0,k))+'</b><span class="gm3-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div>');};
T.senarai=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){var P=1600,sx=n===1?0:-640+k*1280/(n-1),z=-k*(n>4?170:220),x=Math.round(sx*(P-z)/P);
    h+='<div class="gm3-m'+(c.sorot?' hot':'')+'" style="--x:'+x+'px;--z:'+z+'px;--w:'+(n>4?320:n>3?360:420)+'px;z-index:'+(9-k)+'"'+lk()+'><i class="pole"></i><div class="gm3-c"><span class="no">'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div></div>';});
  return tw(s,i,thd(s)+'<div class="gm3-3d">'+h+'</div>');};
T.banding=function(s,i,lk){var it=s.it||[],A='',B='';it.forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';B+='<li'+L+'>'+E(r.b)+'</li>';});
  return tw(s,i,thd(s)+'<div class="gm3-bd"><div class="gm3-c a"><span class="no">'+E(s.kiri||'Sebelum')+'</span><ul>'+A+'</ul></div><div class="gm3-c b"><span class="no">'+E(s.kanan||'Selepas')+'</span><ul>'+B+'</ul></div></div>');};
T.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c){h+='<div class="gm3-c num'+(c.sorot?' hot':'')+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return tw(s,i,thd(s)+'<div class="gm3-row">'+h+'</div>');};
T.petikan=function(s,i,lk){return tw(s,i,'<div class="gm3-q"><p>“'+E(s.q)+'”</p><span'+lk()+'>'+E(s.who||'')+'</span></div>');};
T.mesej=function(s,i,lk){return tw(s,i,'<div class="gm3-msg"><span class="gm3-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2></div>');};
T.gambar=function(s,i,lk){return tw(s,i,((s.t||s.e)?thd(s):'')+'<div class="gm3-bb">'+(s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
T._papan=function(s,i,lk){var L=menuL(),n=L.length,h='';
  L.forEach(function(x,k){var px=n===1?50:6+k*88/(n-1);h+='<button class="gm3-st'+(k%2?' dn':'')+'" data-rbke="'+(k+1)+'" style="left:'+px+'%;--i:'+k+'"><i></i><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b></button>';});
  return tw(s,i,'<div class="gm3-hd ctr"><span class="gm3-k">Peta laluan</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Pilih stesen untuk terus ke sana. Kekunci Home kembali ke peta.</p></div><div class="gm3-map"><i class="gm3-line"></i>'+h+'</div>');};
daftar('masa',T);

/* ================= PAPAN PEMUKA LANGSUNG ================= */
var D={};
function dw(s,i,inner){var L=menuL(),k=nom(i),nv='';
  L.forEach(function(x,q){nv+='<button class="db-nv'+(q===k?' on':'')+'" data-rbke="'+(q+(ada()?1:0))+'"><span>'+N2(q)+'</span><b>'+E(namaSlaid(x))+'</b></button>';});
  return '<aside class="db-sd"><div class="db-lg"><i></i><b>'+E(nama()||'Papan Pemuka')+'</b></div><nav>'+(ada()?'<button class="db-nv'+(k<0?' on':'')+'" data-rbke="0"><span>▦</span><b>Gambaran keseluruhan</b></button>':'')+nv+'</nav></aside>'+
  '<div class="db-tp"><h3>'+E(s.k||s.lbl||(k<0?'Gambaran keseluruhan':namaSlaid(s)))+'</h3><span class="db-live"><i></i>LANGSUNG</span><span class="db-pg">'+(k>=0?'Panel '+N2(k)+' / '+(L.length<10?'0':'')+L.length:'Semua panel')+'</span><svg class="db-sig" viewBox="0 0 220 40"><path d="M0 20h60l8-14 10 28 8-20 6 6h128"/></svg></div><div class="db-ct">'+inner+'</div>';}
function dhd(s){return '<div class="db-w hd"><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
D.tajuk=function(s,i,lk){return dw(s,i,'<div class="db-g c-hero"><div class="db-w hero"><span class="db-chip">'+E(s.k||'Ringkasan')+'</span><h1>'+TT(s)+'</h1></div><div class="db-w"'+lk()+'><span class="db-wt">Ringkasan</span><p class="big">'+E(s.lead||'')+'</p></div><div class="db-w st"><span class="db-wt">Status</span><b class="ok"><i></i>Sedia dibentang</b></div></div>');};
D.senarai=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="db-w it'+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><div class="db-wh"><span class="db-wt">'+(c.tg?E(c.tg):'Widget '+N2(k))+'</span><i class="db-dot"></i></div><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'<i class="db-bar"></i></div>';});
  return dw(s,i,dhd(s)+'<div class="db-g" style="--c:'+(n>4?3:Math.max(1,n))+'">'+h+'</div>'+(s.kap?'<p class="db-kap">'+kapHtml(s.kap)+'</p>':''));};
D.banding=function(s,i,lk){var it=s.it||[],A='',B='';it.forEach(function(r){var L=lk();A+='<li'+L+'><i></i>'+E(r.a)+'</li>';B+='<li'+L+'><i></i>'+E(r.b)+'</li>';});
  return dw(s,i,dhd(s)+'<div class="db-g" style="--c:2"><div class="db-w lst x"><span class="db-wt">'+E(s.kiri||'Sebelum')+'</span><ul>'+A+'</ul></div><div class="db-w lst ok"><span class="db-wt">'+E(s.kanan||'Selepas')+'</span><ul>'+B+'</ul></div></div>');};
D.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c){h+='<div class="db-w kpi'+(c.sorot?' hot':'')+'"'+lk()+'><span class="db-wt">'+E(c.t)+'</span><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return dw(s,i,dhd(s)+'<div class="db-g" style="--c:'+Math.max(1,Math.min(4,it.length))+'">'+h+'</div>');};
D.petikan=function(s,i,lk){return dw(s,i,'<div class="db-w feed"><span class="db-wt">Mesej masuk</span><div class="db-msgb"><p>'+E(s.q)+'</p><span'+lk()+'>'+E(s.who||'')+'</span></div></div>');};
D.mesej=function(s,i,lk){return dw(s,i,'<div class="db-w alert"><span class="db-chip">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2></div>');};
D.gambar=function(s,i,lk){return dw(s,i,((s.t||s.e)?dhd(s):'')+'<div class="db-w media">'+(s.img?'<img src="'+s.img+'" alt="">':'<span class="db-wt">Media</span>')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
D._papan=function(s,i,lk){var L=menuL(),h='';L.forEach(function(x,k){h+='<button class="db-w tile" data-rbke="'+(k+1)+'" style="--i:'+k+'"><div class="db-wh"><span class="db-wt">Panel '+N2(k)+'</span><i class="db-dot"></i></div><b>'+E(namaSlaid(x))+'</b><p>'+E(JN[x.j]||'')+'</p></button>';});
  return dw(s,i,'<div class="db-w hd"><h1>'+E(nama()||'Papan Pemuka')+'</h1><p>Pilih panel untuk dibuka. Menu sisi sentiasa ada di setiap slaid.</p></div><div class="db-g" style="--c:'+(L.length>8?4:3)+'">'+h+'</div>');};
daftar('pemuka',D);

/* ================= KERTAS LIPAT 3D ================= */
var O={};
function ow(inner){return '<div class="lp-bg"></div><div class="lp-w">'+inner+'</div>';}
function ohd(s){return '<div class="lp-hd"><span class="lp-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
O.tajuk=function(s,i,lk){return ow('<div class="lp-sheet cov"><i class="lp-ear"></i><span class="lp-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div>');};
O.senarai=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="lp-pn '+(k%2?'g':'h')+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><span class="no">'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div>';});
  return ow(ohd(s)+'<div class="lp-acc" style="--n:'+n+'">'+h+'</div>'+(s.kap?'<p class="lp-kap">'+kapHtml(s.kap)+'</p>':''));};
O.banding=function(s,i,lk){var it=s.it||[],A='',B='';it.forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';B+='<li'+L+'>'+E(r.b)+'</li>';});
  return ow(ohd(s)+'<div class="lp-bi"><div class="lp-pn h a"><span class="no">'+E(s.kiri||'Sebelum')+'</span><ul>'+A+'</ul></div><div class="lp-pn g b"><span class="no">'+E(s.kanan||'Selepas')+'</span><ul>'+B+'</ul></div></div>');};
O.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c,k){h+='<div class="lp-pn '+(k%2?'g':'h')+' num'+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return ow(ohd(s)+'<div class="lp-acc" style="--n:'+it.length+'">'+h+'</div>');};
O.petikan=function(s,i,lk){return ow('<div class="lp-note"><i class="pin"></i><p>“'+E(s.q)+'”</p><span'+lk()+'>'+E(s.who||'')+'</span></div>');};
O.mesej=function(s,i,lk){return ow('<div class="lp-vf"><div class="lp-hf a"><span class="lp-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2></div><div class="lp-hf b"'+lk()+'><h2 class="b2">'+E(s.l2)+'</h2></div></div>');};
O.gambar=function(s,i,lk){return ow(((s.t||s.e)?ohd(s):'')+'<div class="lp-ph'+((s.t||s.e)?'':' full')+'"><div class="lp-hh a">'+(s.img?'<img src="'+s.img+'" alt="">':'')+'</div><div class="lp-hh b">'+(s.img?'<img src="'+s.img+'" alt="">':'')+'</div>'+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
O._papan=function(s,i,lk){var L=menuL(),h='';L.forEach(function(x,k){h+='<button class="lp-pn '+(k%2?'g':'h')+' mn" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b><p>'+E(JN[x.j]||'')+'</p></button>';});
  return ow('<div class="lp-hd ctr"><span class="lp-k">Risalah</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Pilih lipatan untuk dibuka. Kekunci Home kembali ke sini.</p></div><div class="lp-acc mnu" style="--n:'+Math.min(L.length,8)+'">'+h+'</div>');};
daftar('lipat',O);

/* ================= KANVAS TAK TERHINGGA ================= */
var C={},FS=[1,.62,1,.8,1.2,.72],RR=[0,-5,4,0,6,-3];
function kvPos(i){var n=jum(),cols=Math.max(1,Math.ceil(Math.sqrt(n*1.5))),rows=Math.ceil(n/cols),GX=2500,GY=1750;
  var cx=(cols-1)*GX/2,cy=((rows-1)*GY+260)/2,Wb=(cols-1)*GX+2600,Hb=(rows-1)*GY+260+1500;
  if(ada()&&i===0){var z=Math.min(1920*.92/Wb,1080*.74/Hb);return {x:cx,y:cy-90/z,fs:1/z,r:0,z:z};}
  var k=nom(i),row=Math.floor(k/cols),col=k%cols;if(row%2)col=cols-1-col;
  var fs=FS[k%6];return {x:col*GX,y:row*GY+(col%2?260:0),fs:fs,r:RR[k%6],z:.84/fs};}
RBX.kanvas.sec=function(s,i){var P=kvPos(i);return ' style="--x:'+P.x.toFixed(0)+';--y:'+P.y.toFixed(0)+';--fs:'+P.fs.toFixed(4)+';--r:'+P.r+'" data-kx="'+P.x.toFixed(0)+'" data-ky="'+P.y.toFixed(0)+'" data-kz="'+P.z.toFixed(4)+'" data-kr="'+P.r+'"';};
function cw(s,i,inner,cls){return '<div class="kv-fr '+(cls||'')+'">'+inner+'</div>'+(s.j==='_papan'?'':'<button class="kv-hit" data-rbke="'+i+'" aria-label="'+E(namaSlaid(s))+'" tabindex="-1"></button>');}
function chd(s){return '<div class="kv-hd"><span class="kv-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
var TIL=[-2.5,1.8,-1,2.6,-1.8,1.2];
C.tajuk=function(s,i,lk){return cw(s,i,'<div class="kv-cov"><span class="kv-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'<svg class="kv-sw" viewBox="0 0 600 40"><path d="M5 30C120 6 260 6 595 22"/></svg></div>','hero');};
C.senarai=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="kv-nt c'+(k%4)+(c.sorot?' hot':'')+'" style="--t:'+TIL[k%6]+'deg"'+lk()+'><span class="no">'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div>';});
  return cw(s,i,chd(s)+'<div class="kv-g" style="--c:'+(n>4?3:Math.max(1,n))+'">'+h+'</div>'+(s.kap?'<p class="kv-kap">'+kapHtml(s.kap)+'</p>':''));};
C.banding=function(s,i,lk){var it=s.it||[],A='',B='';it.forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';B+='<li'+L+'>'+E(r.b)+'</li>';});
  return cw(s,i,chd(s)+'<div class="kv-g" style="--c:2"><div class="kv-nt c3 lst" style="--t:-1.2deg"><span class="no">'+E(s.kiri||'Sebelum')+'</span><ul>'+A+'</ul></div><div class="kv-nt c1 lst" style="--t:1.4deg"><span class="no">'+E(s.kanan||'Selepas')+'</span><ul>'+B+'</ul></div></div>');};
C.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c,k){h+='<div class="kv-nt c'+(k%4)+' num'+(c.sorot?' hot':'')+'" style="--t:'+TIL[k%6]+'deg"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return cw(s,i,chd(s)+'<div class="kv-g" style="--c:'+Math.max(1,Math.min(4,it.length))+'">'+h+'</div>');};
C.petikan=function(s,i,lk){return cw(s,i,'<div class="kv-q"><span>“</span><p>'+E(s.q)+'</p><cite'+lk()+'>'+E(s.who||'')+'</cite></div>','hero');};
C.mesej=function(s,i,lk){return cw(s,i,'<div class="kv-msg"><span class="kv-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2><svg class="kv-sw" viewBox="0 0 600 40"><path d="M5 30C120 6 260 6 595 22"/></svg></div>','hero');};
C.gambar=function(s,i,lk){return cw(s,i,((s.t||s.e)?chd(s):'')+'<div class="kv-ph">'+(s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
C._papan=function(s,i,lk){return '<div class="kv-mn"><span class="kv-k">Kanvas</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Klik mana-mana bingkai untuk terbang ke sana. Kekunci Home kembali ke pandangan penuh.</p></div>';};
daftar('kanvas',C);
})();
