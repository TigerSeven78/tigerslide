/* ===== REKA BENTUK SEBENAR GELOMBANG 3: Kubus 3D / Neon Siber / Poster Swiss / Galaksi ===== */
RBX.kubus={n:'Kubus 3D',d:'Setiap slaid ialah muka kubus. Kubus berpusing untuk ke slaid seterusnya. Menu kotak 3D.'};
RBX.neon={n:'Neon Siber',d:'Garisan neon bercahaya, garis imbasan dan peralihan glitch. Menu papan tanda neon.'};
RBX.poster={n:'Poster Swiss',d:'Tipografi gergasi, blok warna tegas dan grid ketat. Slaid disapu blok warna.'};
RBX.galaksi={n:'Galaksi',d:'Angkasa berbintang dengan planet bercahaya. Peralihan lompat hiperangkasa. Menu sistem suria.'};
RBXK.push('kubus','neon','poster','galaksi');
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
function lst(s,lk){var A='',B='';(s.it||[]).forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';B+='<li'+L+'>'+E(r.b)+'</li>';});return [A,B];}
var SENARAI=['grid','tangga','garis','lapisan','akordion','balik','o3d','orbit'];
function daftar(id,R){SENARAI.forEach(function(j){if(!R[j])R[j]=R.senarai;});if(!R.skrin)R.skrin=R.senarai;RBX[id].r=R;}

/* ================= KUBUS 3D ================= */
var Q={};
function qw(s,i,inner){return '<div class="kb-face"><div class="kb-iso"><i></i><i></i><i></i></div><div class="kb-w">'+inner+'</div><span class="kb-pg">'+(nom(i)>=0?N2(nom(i))+' / '+(jum()<10?'0':'')+jum():'MENU')+'</span></div>';}
function qhd(s){return '<div class="kb-hd"><span class="kb-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
Q.tajuk=function(s,i,lk){return qw(s,i,'<div class="kb-cov"><div class="kb-cube"><i class="f1"></i><i class="f2"></i><i class="f3"></i><i class="f4"></i><i class="f5"></i><i class="f6"></i></div><div><span class="kb-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div></div>');};
Q.senarai=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="kb-t'+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><span class="no">'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div>';});
  return qw(s,i,qhd(s)+'<div class="kb-g" style="--c:'+(n>4?3:Math.max(1,n))+'">'+h+'</div>'+(s.kap?'<p class="kb-kap">'+kapHtml(s.kap)+'</p>':''));};
Q.banding=function(s,i,lk){var L=lst(s,lk);return qw(s,i,qhd(s)+'<div class="kb-g" style="--c:2"><div class="kb-t lst x"><span class="no">'+E(s.kiri||'Sebelum')+'</span><ul>'+L[0]+'</ul></div><div class="kb-t lst ok hot"><span class="no">'+E(s.kanan||'Selepas')+'</span><ul>'+L[1]+'</ul></div></div>');};
Q.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c,k){h+='<div class="kb-t num'+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return qw(s,i,qhd(s)+'<div class="kb-g" style="--c:'+Math.max(1,Math.min(4,it.length))+'">'+h+'</div>');};
Q.petikan=function(s,i,lk){return qw(s,i,'<div class="kb-q"><span>“</span><p>'+E(s.q)+'</p><cite'+lk()+'>'+E(s.who||'')+'</cite></div>');};
Q.mesej=function(s,i,lk){return qw(s,i,'<div class="kb-msg"><span class="kb-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2></div>');};
Q.gambar=function(s,i,lk){return qw(s,i,((s.t||s.e)?qhd(s):'')+'<div class="kb-ph">'+(s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
Q._papan=function(s,i,lk){var L=menuL(),h='';L.forEach(function(x,k){h+='<button class="kb-box" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span class="tp"></span><span class="sd"></span><span class="fr"><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b></span></button>';});
  return qw(s,i,'<div class="kb-hd ctr"><span class="kb-k">Menu</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Pilih kotak untuk berpusing ke slaid itu. Kekunci Home kembali ke sini.</p></div><div class="kb-boxes" style="--c:'+(L.length>8?5:(L.length>4?4:L.length))+'">'+h+'</div>');};
daftar('kubus',Q);

/* ================= NEON SIBER ================= */
var G={};
function gw(s,i,inner){return '<div class="nn-bg"><i class="g"></i></div><div class="nn-w">'+inner+'</div><div class="nn-scan"></div><div class="nn-hud"><span>'+(nom(i)>=0?'SLAID_'+N2(nom(i)):'MENU')+'</span><span class="bl">● REC</span></div>';}
function ghd(s){return '<div class="nn-hd"><span class="nn-k">'+E(s.k||'')+'</span><h1 data-t="'+E((s.t||'')+(s.e?' '+s.e:''))+'">'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
G.tajuk=function(s,i,lk){return gw(s,i,'<div class="nn-cov"><span class="nn-k">'+E(s.k||'')+'</span><h1 class="gl" data-t="'+E((s.t||'')+(s.e?' '+s.e:''))+'">'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div>');};
G.senarai=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){h+='<div class="nn-c c'+(k%2)+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><span class="no">&gt; '+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div>';});
  return gw(s,i,ghd(s)+'<div class="nn-g" style="--c:'+(n>4?3:Math.max(1,n))+'">'+h+'</div>'+(s.kap?'<p class="nn-kap">'+kapHtml(s.kap)+'</p>':''));};
G.banding=function(s,i,lk){var L=lst(s,lk);return gw(s,i,ghd(s)+'<div class="nn-g" style="--c:2"><div class="nn-c c1 lst x"><span class="no">&gt; '+E(s.kiri||'Sebelum')+'</span><ul>'+L[0]+'</ul></div><div class="nn-c c0 lst ok"><span class="no">&gt; '+E(s.kanan||'Selepas')+'</span><ul>'+L[1]+'</ul></div></div>');};
G.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c,k){h+='<div class="nn-c c'+(k%2)+' num'+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return gw(s,i,ghd(s)+'<div class="nn-g" style="--c:'+Math.max(1,Math.min(4,it.length))+'">'+h+'</div>');};
G.petikan=function(s,i,lk){return gw(s,i,'<div class="nn-q"><p>“'+E(s.q)+'”</p><span'+lk()+'>// '+E(s.who||'')+'</span></div>');};
G.mesej=function(s,i,lk){return gw(s,i,'<div class="nn-msg"><span class="nn-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2 gl" data-t="'+E(s.l2)+'"'+lk()+'>'+E(s.l2)+'</h2></div>');};
G.gambar=function(s,i,lk){return gw(s,i,((s.t||s.e)?ghd(s):'')+'<div class="nn-ph">'+(s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
G._papan=function(s,i,lk){var L=menuL(),h='';L.forEach(function(x,k){h+='<button class="nn-sg c'+(k%2)+'" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b></button>';});
  return gw(s,i,'<div class="nn-hd ctr"><span class="nn-k">Menu</span><h1 class="gl" data-t="'+E(nama()||'Pembentangan')+'">'+E(nama()||'Pembentangan')+'</h1><p>Pilih papan tanda untuk masuk. Kekunci Home kembali ke sini.</p></div><div class="nn-sgs" style="--c:'+(L.length>6?3:2)+'">'+h+'</div>');};
daftar('neon',G);

/* ================= POSTER SWISS ================= */
var W={};
function ww(s,i,inner){var k=nom(i);return '<div class="ps-blk"></div><div class="ps-w">'+inner+'</div><div class="ps-ft"><span>'+E(nama()||'TigerSlide')+'</span><b>'+(k>=0?N2(k):'00')+'</b></div>';}
function whd(s){return '<div class="ps-hd"><span class="ps-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
W.tajuk=function(s,i,lk){var k=nom(i);return ww(s,i,'<div class="ps-cov"><b class="ps-big">'+N2(Math.max(0,k))+'</b><div><span class="ps-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div></div>');};
W.senarai=function(s,i,lk){var it=items(s).slice(0,6),h='';
  it.forEach(function(c,k){h+='<div class="ps-r'+(c.sorot?' hot':'')+'"'+lk()+'><b class="n">'+(c.tg?E(c.tg):N2(k))+'</b><b class="t">'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'<p></p>')+'</div>';});
  return ww(s,i,'<div class="ps-two">'+whd(s)+'<div class="ps-rows">'+h+'</div></div>'+(s.kap?'<p class="ps-kap">'+kapHtml(s.kap)+'</p>':''));};
W.banding=function(s,i,lk){var L=lst(s,lk);return ww(s,i,whd(s)+'<div class="ps-bd"><div class="a"><b>'+E(s.kiri||'Sebelum')+'</b><ul>'+L[0]+'</ul></div><div class="b"><b>'+E(s.kanan||'Selepas')+'</b><ul>'+L[1]+'</ul></div></div>');};
W.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c){h+='<div class="ps-n'+(c.sorot?' hot':'')+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return ww(s,i,whd(s)+'<div class="ps-nm">'+h+'</div>');};
W.petikan=function(s,i,lk){return ww(s,i,'<div class="ps-q"><span>“</span><p>'+E(s.q)+'</p><cite'+lk()+'>'+E(s.who||'')+'</cite></div>');};
W.mesej=function(s,i,lk){return ww(s,i,'<div class="ps-msg"><span class="ps-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2></div>');};
W.gambar=function(s,i,lk){return ww(s,i,'<div class="ps-ph">'+(s.img?'<img src="'+s.img+'" alt="">':'')+'</div>'+((s.t||s.e)?'<div class="ps-hd ov"><h1>'+TT(s)+'</h1>'+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>':''));};
W._papan=function(s,i,lk){var L=menuL(),h='';L.forEach(function(x,k){h+='<button class="ps-ix" data-rbke="'+(k+1)+'" style="--i:'+k+'"><b class="n">'+N2(k)+'</b><b class="t">'+E(namaSlaid(x))+'</b><span>'+E(JN[x.j]||'')+'</span></button>';});
  return ww(s,i,'<div class="ps-two"><div class="ps-hd"><span class="ps-k">Indeks</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Pilih nombor untuk terus ke bahagian itu. Kekunci Home kembali ke sini.</p></div><div class="ps-rows">'+h+'</div></div>');};
daftar('poster',W);

/* ================= GALAKSI ================= */
var X={};
function xw(s,i,inner){return '<div class="gx-sky"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="neb"></i></div><div class="gx-warp"></div><div class="gx-w">'+inner+'</div>';}
function xhd(s){return '<div class="gx-hd"><span class="gx-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
var PL=['p0','p1','p2','p3','p4','p5'];
X.tajuk=function(s,i,lk){return xw(s,i,'<div class="gx-big p0"></div><div class="gx-ring"></div><div class="gx-cov"><span class="gx-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div>');};
X.senarai=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){var a=(n===1?0:(-70+k*140/(n-1)))*Math.PI/180,x=Math.sin(a)*720,y=-Math.cos(a)*250+250,sz=n>4?110:140;
    h+='<div class="gx-pl'+(c.sorot?' hot':'')+'" style="left:calc(50% + '+x.toFixed(0)+'px);top:'+y.toFixed(0)+'px;--sz:'+sz+'px;--i:'+k+'"'+lk()+'><i class="'+PL[k%6]+'"></i><div class="gx-lb"><span class="no">'+(c.tg?E(c.tg):N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div></div>';});
  return xw(s,i,xhd(s)+'<div class="gx-orb"><i class="arc"></i>'+h+'</div>'+(s.kap?'<p class="gx-kap">'+kapHtml(s.kap)+'</p>':''));};
X.banding=function(s,i,lk){var L=lst(s,lk);return xw(s,i,xhd(s)+'<div class="gx-bd"><div class="gx-pn"><i class="p3"></i><b>'+E(s.kiri||'Sebelum')+'</b><ul>'+L[0]+'</ul></div><div class="gx-pn ok"><i class="p1"></i><b>'+E(s.kanan||'Selepas')+'</b><ul>'+L[1]+'</ul></div></div>');};
X.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c,k){h+='<div class="gx-n'+(c.sorot?' hot':'')+'"'+lk()+'><i class="'+PL[k%6]+'"></i><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>Sumber: '+E(c.src)+'</em>':'')+'</div>';});
  return xw(s,i,xhd(s)+'<div class="gx-nm">'+h+'</div>');};
X.petikan=function(s,i,lk){return xw(s,i,'<div class="gx-big p2 sm"></div><div class="gx-q"><p>“'+E(s.q)+'”</p><span'+lk()+'>'+E(s.who||'')+'</span></div>');};
X.mesej=function(s,i,lk){return xw(s,i,'<div class="gx-msg"><span class="gx-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2></div>');};
X.gambar=function(s,i,lk){return xw(s,i,((s.t||s.e)?xhd(s):'')+'<div class="gx-ph">'+(s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
X._papan=function(s,i,lk){var L=menuL(),n=L.length,h='';
  L.forEach(function(x,k){var r=230+k*(n>6?70:95),a=(k*137.5)%360,rad=a*Math.PI/180,px=Math.cos(rad)*r,py=Math.sin(rad)*r*.42;
    h+='<i class="gx-o" style="width:'+(2*r)+'px;height:'+(2*r*.42)+'px"></i><button class="gx-mp" data-rbke="'+(k+1)+'" style="left:calc(50% + '+px.toFixed(0)+'px);top:calc(56% + '+py.toFixed(0)+'px);--i:'+k+'"><i class="'+PL[k%6]+'"></i><span><b>'+E(namaSlaid(x))+'</b><em>'+N2(k)+'</em></span></button>';});
  return xw(s,i,'<div class="gx-hd ctr"><span class="gx-k">Sistem suria</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Pilih planet untuk melompat ke sana. Kekunci Home kembali ke sini.</p></div><div class="gx-sun"></div>'+h);};
daftar('galaksi',X);
})();
