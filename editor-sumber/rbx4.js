/* ===== REKA BENTUK 15: KACA SPATIAL (glassmorphism gelap, biru ais, parallax) ===== */
RBX.kacasp={n:'Kaca Spatial',d:'Panel kaca terapung dalam ruang biru malam. Aksen biru ais, lantai grid bercahaya dan parallax ikut gerakan. Menu tiga panel kaca.'};
RBXK.push('kacasp');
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
var BG='<div class="ks-bg"><i class="o1"></i><i class="o2"></i><i class="o3"></i><div class="ks-fl"></div><div class="ks-hz"></div><div class="ks-pt"></div><div class="ks-vg"></div></div>';
function hud(i){var n=nom(i);return '<div class="ks-hud"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><span class="l">'+E((nama()||'TigerSlide').toUpperCase())+' &nbsp;//&nbsp; KACA SPATIAL</span><span class="r">'+(n>=0?N2(n)+' / '+(jum()<10?'0':'')+jum():'MENU')+'</span></div>';}
function w(s,i,inner,cls){return BG+hud(i)+'<div class="ks-in"><div class="ks-sc'+(cls?' '+cls:'')+'">'+inner+'</div></div>';}
function hd(s,ctr){return '<div class="ks-hd'+(ctr===false?' kiri':'')+'"><span class="ks-k"><i></i>'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
function kad(c,k,lk,cls){return '<div class="ks-g ks-c'+(c.sorot?' hot':'')+(cls?' '+cls:'')+'" style="--i:'+k+'"'+lk()+'><span class="ks-no">'+(c.tg?E(c.tg):N2(k))+'</span><div><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+stw(c)+'</div></div>';}
var R={};
R.tajuk=function(s,i,lk){return w(s,i,'<div class="ks-cov"><span class="ks-k"><i></i>'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div><div class="ks-pod"><i class="r1"></i><i class="r2"></i><i class="r3"></i><span class="ks-core"></span></div>');};
R.senarai=function(s,i,lk){var it=items(s).slice(0,8),n=it.length,h='';
  if(n>=2&&n<=6){var L=Math.ceil(n/2),a='',b='';it.forEach(function(c,k){if(k<L)a+=kad(c,k,lk);else b+=kad(c,k,lk);});
    return w(s,i,hd(s)+'<div class="ks-dua"><div class="ks-col">'+a+'</div><div class="ks-hub"><i class="r1"></i><i class="r2"></i><b>'+n+'</b><span>'+E(s.pusat||'PERKARA')+'</span></div><div class="ks-col">'+b+'</div></div>'+(s.kap?'<p class="ks-kap">'+kapHtml(s.kap)+'</p>':''));}
  it.forEach(function(c,k){h+=kad(c,k,lk);});
  return w(s,i,hd(s)+'<div class="ks-grid" style="--c:'+(n>4?(n>6?4:3):Math.max(1,n))+'">'+h+'</div>'+(s.kap?'<p class="ks-kap">'+kapHtml(s.kap)+'</p>':''));};
R.banding=function(s,i,lk){var A='',B='';(s.it||[]).forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';B+='<li'+L+'>'+E(r.b)+'</li>';});
  return w(s,i,hd(s)+'<div class="ks-vs"><div class="ks-g ks-p x"><span class="ks-k"><i></i>'+E(s.kiri||'Sebelum')+'</span><ul>'+A+'</ul></div><div class="ks-ar"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div><div class="ks-g ks-p ok hot"><span class="ks-k"><i></i>'+E(s.kanan||'Selepas')+'</span><ul>'+B+'</ul></div></div>');};
R.angka=function(s,i,lk){var it=s.it||[],h='';it.forEach(function(c,k){h+='<div class="ks-g ks-n'+(c.sorot?' hot':'')+'" style="--i:'+k+'"'+lk()+'><b>'+num(c)+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<em>SUMBER: '+E(c.src)+'</em>':'')+'</div>';});
  return w(s,i,hd(s)+'<div class="ks-grid" style="--c:'+Math.max(1,Math.min(4,it.length))+'">'+h+'</div>');};
R.petikan=function(s,i,lk){return w(s,i,'<div class="ks-g ks-q"><span class="qm">“</span><p>'+E(s.q)+'</p><cite'+lk()+'>'+E(s.who||'')+'</cite></div>');};
R.mesej=function(s,i,lk){return w(s,i,'<div class="ks-msg"><span class="ks-k"><i></i>'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2><span class="ks-ln"></span></div>');};
R.gambar=function(s,i,lk){return w(s,i,((s.t||s.e)?hd(s):'')+'<div class="ks-g ks-ph">'+(s.img?'<img src="'+s.img+'" alt="">':'<span class="ks-kos">Gambar</span>')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
R._papan=function(s,i,lk){var L=menuL(),hf=Math.ceil(L.length/2),A='',B='';
  L.forEach(function(x,k){var b='<button class="ks-mi" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span class="ks-mn">'+N2(k)+'</span><span class="ks-mt"><b>'+E(namaSlaid(x))+'</b><small>'+E((typeof JN!=='undefined'&&JN[x.j])||'')+'</small></span></button>';if(k<hf)A+=b;else B+=b;});
  return w(s,i,'<div class="ks-menu"><div class="ks-g ks-mp"><span class="ks-mh">BAHAGIAN 01 – '+N2(hf-1)+'</span>'+A+'</div><div class="ks-g ks-mc"><span class="ks-k"><i></i>Menu</span><h1>'+E(nama()||'Pembentangan')+'</h1><div class="ks-pod sm"><i class="r1"></i><i class="r2"></i><i class="r3"></i><span class="ks-core"></span></div><p>Pilih panel untuk masuk. Kekunci Home kembali ke menu.</p></div><div class="ks-g ks-mp"><span class="ks-mh">BAHAGIAN '+N2(hf)+' – '+N2(L.length-1)+'</span>'+B+'</div></div>');};
daftar('kacasp',R);
})();
