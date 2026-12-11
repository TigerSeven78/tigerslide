/* ===== REKA BENTUK SEBENAR: Bento / Taktikal / Spatial (susun atur + menu + peralihan sendiri) ===== */
var RBX={
 klasik:{n:'Klasik Kaca',d:'Susun atur asal TigerSlide: panel kaca perak, navy dan emas.'},
 bento:{n:'Papan Bento',d:'Jubin bersaiz berbeza seperti papan pemuka. Menu papan jubin, jubin muncul satu demi satu.'},
 taktikal:{n:'Bilik Operasi Taktikal',d:'Skrin HUD radar, laluan titik misi dan bacaan sasaran. Kamera bergerak merentas peta.'},
 spatial:{n:'Spatial 3D',d:'Panel kaca terapung dalam ruang 3D. Kamera bergerak menembusi lapisan kaca.'}
};
var RBXK=Object.keys(RBX);
(function(){
function E(x){return esc(x==null?'':x);}
function TT(s){return E(s.t)+(s.e?' <em>'+E(s.e)+'</em>':'');}
function N2(i){return (i<9?'0':'')+(i+1);}
function items(s){if(s.kad)return s.kad.map(function(c){return {t:c.t,d:c.d,st:c.st,sorot:c.sorot};});if(s.poin)return s.poin.map(function(p){return {t:p.b||p.t,d:p.b?p.t:'',st:p.st};});return (s.it||[]).map(function(x){return x;});}
function rbs(){return (S.tetapan&&S.tetapan.rbs)||'klasik';}
function nama(){return S.nama||'';}

/* ---------------- BENTO ---------------- */
var B={};
function bt(area,cls,inner,L){return '<div class="bt '+(cls||'card')+'" style="grid-area:'+area+'"'+(L||'')+'>'+inner+'</div>';}
function bhd(s,area,lk){return bt(area,'card hd','<span class="pill">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p class="ld">'+E(s.lead)+'</p>':''));}
function bitem(c,i,cls,lk,extra){return '<div class="bt '+cls+'" style="--i:'+i+'"'+lk+'><span class="no">'+N2(i)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+(c.st?'<div class="stw">'+stHtml(c.st)+'</div>':'')+(extra||'')+'</div>';}
B.tajuk=function(s,i,lk){var t=(s.t||'').trim();return '<div class="bx">'+
  bt('1/1/5/8','pri hero','<span class="pill">'+E(s.k||'Pembentangan')+'</span><h1>'+TT(s)+'</h1>')+
  bt('1/8/4/13','soft','<span class="k">Ringkasan</span><p class="big">'+E(s.lead||'')+'</p>',lk())+
  bt('4/8/7/11','ak glyph','<span>'+E((t[0]||'T').toUpperCase())+'</span>')+
  bt('4/11/7/13','card go','<span class="k">Mula</span><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>')+
  bt('5/1/7/8','card nm','<span class="k">Dibentangkan</span><b>'+E(nama()||'TigerSlide')+'</b>')+'</div>';};
B.grid=function(s,i,lk){var it=items(s),n=it.length,w=Math.floor(12/n),h='<div class="bx">'+bhd(s,'1/1/3/'+(s.kap?9:13));
  if(s.kap)h+=bt('1/9/3/13','ak kap','<p>'+kapHtml(s.kap)+'</p>');
  it.forEach(function(c,ci){var a=ci*w+1,b2=ci===n-1?13:a+w;h+=bitem(c,ci,(c.sorot?'pri':(ci%2?'soft':'card'))+'" style="grid-area:3/'+a+'/7/'+b2+';--i:'+ci,lk());});
  return h+'</div>';};
function bsenarai(s,i,lk,label){var it=items(s).slice(0,6),n=it.length,h='<div class="bx">'+bhd(s,'1/1/3/9')+bt('1/9/3/13','ak cnt','<b>'+n+'</b><span>'+label+'</span>');
  var rows=n>4?2:1,per=Math.ceil(n/rows),w=Math.floor(12/per);
  it.forEach(function(c,ci){var r=Math.floor(ci/per),col=ci%per,a=col*w+1,b2=col===per-1?13:a+w,top=rows===1?3:(r?5:3),bot=rows===1?7:(r?7:5);
    var cls=(s.j==='tangga'?'card tg':(ci%3===1?'soft':'card'))+(c.sorot?' pri':'');
    var tag=c.tg?'<span class="pill sm">'+E(c.tg)+'</span>':'';
    h+='<div class="bt '+cls+'" style="grid-area:'+top+'/'+a+'/'+bot+'/'+b2+';--i:'+ci+(s.j==='tangga'?';--tg:'+ci:'')+'"'+lk()+'>'+tag+'<span class="no">'+N2(ci)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+(c.st?'<div class="stw">'+stHtml(c.st)+'</div>':'')+'</div>';});
  return h+'</div>';}
B.tangga=function(s,i,lk){return bsenarai(s,i,lk,'langkah');};
B.garis=function(s,i,lk){return bsenarai(s,i,lk,'fasa');};
B.lapisan=function(s,i,lk){return bsenarai(s,i,lk,'lapisan');};
B.akordion=function(s,i,lk){return bsenarai(s,i,lk,'perkara');};
B.balik=function(s,i,lk){return bsenarai(s,i,lk,'perkara');};
B.o3d=function(s,i,lk){return bsenarai(s,i,lk,'sisi');};
B.orbit=function(s,i,lk){var it=items(s).slice(0,6),P=['1/5/3/9','1/9/3/13','3/1/5/5','3/9/5/13','5/1/7/5','5/9/7/13'];
  var h='<div class="bx">'+bt('1/1/3/5','card hd','<span class="pill">'+E(s.k||'')+'</span><h1 class="sm">'+TT(s)+'</h1>')+bt('3/5/7/9','pri core','<span class="k">Pusat</span><b>'+E(s.pusat||'')+'</b>');
  it.forEach(function(c,ci){h+='<div class="bt '+(ci%2?'soft':'card')+'" style="grid-area:'+P[ci]+';--i:'+ci+'"'+lk()+'><span class="no">'+N2(ci)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div>';});return h+'</div>';};
B.banding=function(s,i,lk){var it=s.it||[],h='<div class="bx">'+bhd(s,'1/1/3/13')+bt('3/1/4/6','soft colh','<b>'+E(s.kiri||'Sebelum')+'</b>')+bt('3/8/4/13','pri colh','<b>'+E(s.kanan||'Selepas')+'</b>')+bt('3/6/7/8','ak vs','<span>VS</span>');
  var A='',Bq='';it.forEach(function(r,ri){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';Bq+='<li'+L+'>'+E(r.b)+'</li>';});
  return h+bt('4/1/7/6','card lst x','<ul>'+A+'</ul>')+bt('4/8/7/13','card lst ok','<ul>'+Bq+'</ul>')+'</div>';};
B.angka=function(s,i,lk){var it=s.it||[],n=it.length,w=Math.floor(12/n),h='<div class="bx">'+bhd(s,'1/1/3/13');
  it.forEach(function(c,ci){var a=ci*w+1,b2=ci===n-1?13:a+w,v=(c.n||'').trim();h+='<div class="bt num '+(c.sorot?'pri':'card')+'" style="grid-area:3/'+a+'/7/'+b2+';--i:'+ci+'"'+lk()+'><b>'+(v?'<span class="ts-num" data-n="'+E(v)+'">'+E(v)+'</span>':'[ANGKA]')+'<small>'+E(c.u||'')+'</small></b><span class="lb">'+E(c.t)+'</span>'+(c.src?'<span class="src">Sumber: '+E(c.src)+'</span>':'')+'</div>';});return h+'</div>';};
B.petikan=function(s,i,lk){return '<div class="bx">'+bt('1/1/7/9','gelap qt','<span class="pill">'+E(s.k||'Petikan')+'</span><p>'+E(s.q)+'</p>')+bt('1/9/5/13','ak glyph','<span>“</span>')+bt('5/9/7/13','card nm','<span class="k">Sumber</span><b>'+E(s.who||'')+'</b>',lk())+'</div>';};
B.mesej=function(s,i,lk){return '<div class="bx">'+bt('1/1/7/13','ak msg','<span class="pill">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2>')+'</div>';};
B.skrin=function(s,i,lk){var it=items(s),h='<div class="bx">'+bt('1/1/7/6','gelap img',s.img?'<img src="'+s.img+'" alt="">':'<span class="k">Gambar</span>')+bhd(s,'1/6/3/13');
  var per=it.length,rh=Math.max(1,Math.floor(4/Math.max(1,Math.ceil(per/2))));
  it.slice(0,6).forEach(function(c,ci){var col=ci%2,r=Math.floor(ci/2),rows=Math.ceil(Math.min(6,per)/2),top=3+Math.floor(r*4/rows),bot=r===rows-1?7:3+Math.floor((r+1)*4/rows);
    h+='<div class="bt '+(ci%3===1?'soft':'card')+'" style="grid-area:'+top+'/'+(col?10:6)+'/'+bot+'/'+(col?13:10)+';--i:'+ci+'"'+lk()+'><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div>';});return h+'</div>';};
B.gambar=function(s,i,lk){var ada=s.t||s.e;return '<div class="bx">'+(ada?bt('1/1/2/13','card hd sm','<h1 class="sm">'+TT(s)+'</h1>'):'')+bt((ada?'2':'1')+'/1/7/13','gelap img full',s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?bt('6/9/7/13','ak kap','<p>'+kapHtml(s.kap)+'</p>'):'')+'</div>';};
B._papan=function(s,i,lk){var L=S.slaid.slice(1),n=L.length,c=n<=6?3:(n<=12?4:5);
  var h='<div class="bxp" style="--c:'+c+'">'+'<div class="bt pri phd"><span class="pill">Menu</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Pilih jubin untuk terus ke bahagian itu. Kekunci Home kembali ke papan ini.</p></div>';
  L.forEach(function(x,k){h+='<button class="bt '+(['card','soft','card','ak'][k%4])+' pt" data-rbke="'+(k+1)+'" style="--i:'+k+'"><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b><span class="k">'+E(JN[x.j]||'')+'</span></button>';});
  return h+'</div>';};

/* ---------------- TAKTIKAL ---------------- */
var K={};
function khud(s,i){var n=S.slaid.length,ix=i+1;return '<div class="tk-map" style="--mx:'+((i%3)-1)*-260+'px;--my:'+((Math.floor(i/3)%2)?-180:180)+'px"></div><div class="tk-hud"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>'+
  '<div class="tk-top"><span class="dot"></span><span>'+E(s.k||s.lbl||'OPERASI')+'</span><span class="sp"></span><span>SEKTOR '+N2(i)+' / '+(n<10?'0':'')+n+'</span></div><div class="tk-scan"></div></div>';}
function khd(s){return '<div class="tk-hd"><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
function kp(inner,cls,L,st){return '<div class="tk-p '+(cls||'')+'"'+(st?' style="'+st+'"':'')+(L||'')+'><i class="b1"></i><i class="b2"></i>'+inner+'</div>';}
K.tajuk=function(s,i,lk){return khud(s,i)+'<div class="tk-cover"><div class="tk-radar"><i></i><b></b><span class="r1"></span><span class="r2"></span><span class="r3"></span></div><div class="tk-ct"><span class="tk-k">'+E(s.k||'TAKLIMAT')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div></div>';};
function kgrid(s,i,lk,kod){var it=items(s).slice(0,6),n=it.length,cols=n>4?3:n;
  var h=khud(s,i)+khd(s)+'<div class="tk-g" style="--c:'+cols+'">';
  it.forEach(function(c,ci){h+=kp('<span class="tk-id">'+kod+'-'+N2(ci)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+(c.st?'<div class="stw">'+stHtml(c.st)+'</div>':''),'lock'+(c.sorot?' hot':''),lk(),'--i:'+ci);});
  return h+'</div>'+(s.kap?'<div class="tk-kap">'+kapHtml(s.kap)+'</div>':'');}
K.grid=function(s,i,lk){return kgrid(s,i,lk,'SSRN');};
K.akordion=function(s,i,lk){return kgrid(s,i,lk,'INTEL');};
K.balik=function(s,i,lk){return kgrid(s,i,lk,'INTEL');};
K.lapisan=function(s,i,lk){return kgrid(s,i,lk,'LAPIS');};
K.o3d=function(s,i,lk){return kgrid(s,i,lk,'OBJ');};
K.skrin=function(s,i,lk){var it=items(s).slice(0,6),h=khud(s,i)+khd(s)+'<div class="tk-sk">'+kp(s.img?'<img src="'+s.img+'" alt=""><i class="cross"></i>':'<span class="tk-id">IMEJ</span>','img')+'<div class="tk-ls">';
  it.forEach(function(c,ci){h+=kp('<span class="tk-id">'+N2(ci)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':''),'row',lk());});return h+'</div></div>';};
function kroute(s,i,lk){var it=items(s).slice(0,6),n=it.length,W=1640,x0=140,h=khud(s,i)+khd(s),pts=[];
  for(var k=0;k<n;k++){pts.push([x0+(n===1?W/2:k*W/(n-1)),640+(k%2?-110:110)]);}
  h+='<svg class="tk-route" viewBox="0 0 1920 1080"><polyline points="'+pts.map(function(p){return p.join(',');}).join(' ')+'"/></svg>';
  it.forEach(function(c,k){var p=pts[k],up=k%2===0;h+='<div class="tk-wp'+(up?' up':' dn')+'" style="left:'+p[0]+'px;top:'+p[1]+'px"'+lk()+'><i class="pin"></i>'+kp('<span class="tk-id">'+(c.tg?E(c.tg):'TITIK '+N2(k))+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':''),'wp')+'</div>';});
  return h;}
K.tangga=kroute;K.garis=kroute;
K.orbit=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h=khud(s,i)+khd(s)+'<div class="tk-orb"><span class="r1"></span><span class="r2"></span><span class="r3"></span><i class="sw"></i><b class="core">'+E(s.pusat||'')+'</b>';
  it.forEach(function(c,k){var a=-90+k*360/n,r=k%2?300:380,x=Math.cos(a*Math.PI/180)*r,y=Math.sin(a*Math.PI/180)*r*.72;h+='<div class="blip" style="transform:translate('+x.toFixed(0)+'px,'+y.toFixed(0)+'px)"'+lk()+'><i></i><span><b>'+E(c.t)+'</b>'+(c.d?'<em>'+E(c.d)+'</em>':'')+'</span></div>';});
  return h+'</div>';};
K.banding=function(s,i,lk){var it=s.it||[],A='',Bq='';it.forEach(function(r){var L=lk();A+='<li'+L+'><i></i>'+E(r.a)+'</li>';Bq+='<li'+L+'><i></i>'+E(r.b)+'</li>';});
  return khud(s,i)+khd(s)+'<div class="tk-bd">'+kp('<span class="tk-id">'+E(s.kiri||'SEBELUM')+'</span><ul class="x">'+A+'</ul>','merah')+kp('<span class="tk-id">'+E(s.kanan||'SELEPAS')+'</span><ul class="ok">'+Bq+'</ul>','hijau')+'</div>';};
K.angka=function(s,i,lk){var it=s.it||[],h=khud(s,i)+khd(s)+'<div class="tk-g" style="--c:'+it.length+'">';
  it.forEach(function(c,ci){var v=(c.n||'').trim();h+=kp('<span class="tk-id">BACAAN '+N2(ci)+'</span><b class="rd">'+(v?'<span class="ts-num" data-n="'+E(v)+'">'+E(v)+'</span>':'[ANGKA]')+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<p class="src">SUMBER: '+E(c.src)+'</p>':''),'read'+(c.sorot?' hot':''),lk(),'--i:'+ci);});return h+'</div>';};
K.petikan=function(s,i,lk){return khud(s,i)+'<div class="tk-tx">'+kp('<span class="tk-id">TRANSMISI MASUK</span><p class="q">'+E(s.q)+'</p><p class="who"'+lk()+'>— '+E(s.who||'')+'</p>','tx')+'</div>';};
K.mesej=function(s,i,lk){return khud(s,i)+'<div class="tk-msg"><span class="tk-k">'+E(s.lbl||'MESEJ UTAMA')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'<i class="cur"></i></h2></div>';};
K.gambar=function(s,i,lk){return khud(s,i)+((s.t||s.e)?khd(s):'')+'<div class="tk-img'+((s.t||s.e)?'':' full')+'">'+kp((s.img?'<img src="'+s.img+'" alt="">':'')+'<i class="cross"></i>'+(s.kap?'<p class="kp">'+kapHtml(s.kap)+'</p>':''),'img')+'</div>';};
K._papan=function(s,i,lk){var L=S.slaid.slice(1),n=L.length,c=n<=6?3:(n<=12?4:5),h=khud({k:'PETA OPERASI'},i)+'<div class="tk-hd"><h1>'+E(nama()||'Peta Operasi')+'</h1><p>Pilih sektor untuk mula. Kekunci Home kembali ke peta.</p></div><div class="tk-g pt" style="--c:'+c+'">';
  L.forEach(function(x,k){h+='<button class="tk-p sec" data-rbke="'+(k+1)+'" style="--i:'+k+'"><i class="b1"></i><i class="b2"></i><span class="tk-id">SEKTOR '+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b><p>'+E(JN[x.j]||'')+'</p></button>';});return h+'</div>';};

/* ---------------- SPATIAL ---------------- */
var P={};
function shd(s){return '<div class="sp-hd"><span class="sp-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p>'+E(s.lead)+'</p>':'')+'</div>';}
function sw(inner){return '<div class="sp-bg"><i class="o1"></i><i class="o2"></i><i class="fl"></i></div><div class="sp-w">'+inner+'</div>';}
function sg(inner,tf,cls,L){return '<div class="sp-g '+(cls||'')+'" style="--tf:'+tf+'"'+(L||'')+'><div class="sp-gi">'+inner+'</div></div>';}
P.tajuk=function(s,i,lk){return sw('<div class="sp-slab s3"></div><div class="sp-slab s2"></div><div class="sp-slab s1"></div><div class="sp-cov"><span class="sp-k">'+E(s.k||'')+'</span><h1>'+TT(s)+'</h1>'+(s.lead?'<p'+lk()+'>'+E(s.lead)+'</p>':'')+'</div>');};
function sarc(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){var m=(k-(n-1)/2),ry=(-m*(n>4?8:12)).toFixed(1),tz=(-Math.abs(m)*(n>4?60:100)).toFixed(0),w=n>4?300:(n>3?380:460);
    h+=sg('<span class="no">'+N2(k)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+(c.st?'<div class="stw">'+stHtml(c.st)+'</div>':''),'translate(-50%,-50%) translateX('+(m*(w+28))+'px) translateZ('+tz+'px) rotateY('+ry+'deg)',(c.sorot?'hot ':'')+'arc" data-w="'+w,lk());});
  return sw(shd(s)+'<div class="sp-arc" style="--w:'+(n>4?300:(n>3?380:460))+'px">'+h+'</div>'+(s.kap?'<div class="sp-kap">'+kapHtml(s.kap)+'</div>':''));}
P.grid=sarc;P.akordion=sarc;P.balik=sarc;P.lapisan=sarc;P.o3d=sarc;
P.tangga=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){var x=(k-(n-1)/2)*290,y=(n-1-k)*55-80,z=k*90;h+=sg('<span class="no">'+N2(k)+'</span><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':''),'translate(-50%,-50%) translate3d('+x+'px,'+y+'px,'+z+'px) rotateX(8deg)','step',lk());});
  return sw(shd(s)+'<div class="sp-stair">'+h+'</div>');};
P.garis=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='<i class="sp-line"></i>';
  it.forEach(function(c,k){var x=-700+k*(1400/Math.max(1,n-1)),z=-(n-1-k)*160;h+=sg((c.tg?'<span class="tg">'+E(c.tg)+'</span>':'<span class="no">'+N2(k)+'</span>')+'<b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':''),'translate(-50%,-50%) translate3d('+x+'px,0,'+z+'px) rotateY(-14deg)','tl',lk());});
  return sw(shd(s)+'<div class="sp-tl">'+h+'</div>');};
P.orbit=function(s,i,lk){var it=items(s).slice(0,6),n=it.length,h='';
  it.forEach(function(c,k){var a=k*360/n;h+='<div class="sp-o" style="--a:'+a+'deg"'+lk()+'><div class="sp-oc"><div class="sp-g sm" style="--tf:none"><div class="sp-gi"><b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':'')+'</div></div></div></div>';});
  return sw(shd(s)+'<div class="sp-ring"><div class="sp-plane"><i class="rg r1"></i><i class="rg r2"></i>'+h+'</div><div class="sp-core">'+E(s.pusat||'')+'</div></div>');};
P.banding=function(s,i,lk){var it=s.it||[],A='',Bq='';it.forEach(function(r){var L=lk();A+='<li'+L+'>'+E(r.a)+'</li>';Bq+='<li'+L+'>'+E(r.b)+'</li>';});
  return sw(shd(s)+'<div class="sp-bd">'+sg('<b class="ch">'+E(s.kiri||'Sebelum')+'</b><ul class="x">'+A+'</ul>','translate(-50%,-50%) translateX(-330px) rotateY(22deg)','bd')+'<div class="sp-vs">VS</div>'+sg('<b class="ch">'+E(s.kanan||'Selepas')+'</b><ul class="ok">'+Bq+'</ul>','translate(-50%,-50%) translateX(330px) rotateY(-22deg)','bd hot')+'</div>');};
P.angka=function(s,i,lk){var it=s.it||[],n=it.length,h='';
  it.forEach(function(c,k){var m=k-(n-1)/2,v=(c.n||'').trim();h+=sg('<b class="rd">'+(v?'<span class="ts-num" data-n="'+E(v)+'">'+E(v)+'</span>':'[ANGKA]')+'<small>'+E(c.u||'')+'</small></b><p>'+E(c.t)+'</p>'+(c.src?'<p class="src">Sumber: '+E(c.src)+'</p>':''),'translate(-50%,-50%) translateX('+m*420+'px) translateZ('+(-Math.abs(m)*120)+'px) rotateY('+(-m*12)+'deg)',(c.sorot?'hot ':'')+'num',lk());});
  return sw(shd(s)+'<div class="sp-arc">'+h+'</div>');};
P.petikan=function(s,i,lk){return sw(sg('<span class="qm">“</span><p class="q">'+E(s.q)+'</p><p class="who"'+lk()+'>'+E(s.who||'')+'</p>','translate(-50%,-50%) rotateY(-10deg) rotateX(4deg)','slab'));};
P.mesej=function(s,i,lk){return sw('<div class="sp-msg"><span class="sp-k">'+E(s.lbl||'Mesej utama')+'</span><h2>'+E(s.l1)+'</h2><h2 class="b2"'+lk()+'>'+E(s.l2)+'</h2></div>');};
P.skrin=function(s,i,lk){var it=items(s).slice(0,6),h='';it.forEach(function(c,k){h+=sg('<b>'+E(c.t)+'</b>'+(c.d?'<p>'+E(c.d)+'</p>':''),'translate(0,-50%) translate3d(0,'+((k-(it.length-1)/2)*130)+'px,'+(-k*30)+'px) rotateY(-16deg)','row',lk());});
  return sw(shd(s)+'<div class="sp-sk"><div class="sp-img">'+(s.img?'<img src="'+s.img+'" alt="">':'')+'</div><div class="sp-rows">'+h+'</div></div>');};
P.gambar=function(s,i,lk){return sw(((s.t||s.e)?shd(s):'')+'<div class="sp-pic'+((s.t||s.e)?'':' full')+'">'+(s.img?'<img src="'+s.img+'" alt="">':'')+(s.kap?'<p>'+kapHtml(s.kap)+'</p>':'')+'</div>');};
P._papan=function(s,i,lk){var L=S.slaid.slice(1),n=L.length,h='',per=Math.min(n,7);
  L.forEach(function(x,k){var a=(k-(n-1)/2)*(n>7?16:22);h+='<button class="sp-g mn" data-rbke="'+(k+1)+'" style="--tf:translate(-50%,-50%) rotateY('+a+'deg) translateZ(-1100px) rotateY(0deg);--a:'+a+'deg"><div class="sp-gi"><span class="no">'+N2(k)+'</span><b>'+E(namaSlaid(x))+'</b><p>'+E(JN[x.j]||'')+'</p></div></button>';});
  return sw('<div class="sp-hd ctr"><span class="sp-k">Menu</span><h1>'+E(nama()||'Pembentangan')+'</h1><p>Pilih panel untuk masuk. Kekunci Home kembali ke menu.</p></div><div class="sp-car">'+h+'</div>');};

RBX.bento.r=B;RBX.taktikal.r=K;RBX.spatial.r=P;

/* --- sambung ke enjin --- */
var slaidHtml0=slaidHtml;
slaidHtml=function(s,i){var d=RBX[rbs()];if(!d||!d.r||!d.r[s.j])return slaidHtml0(s,i);
  var L=0;function lk(){L++;return ' data-langkah="'+L+'"';}
  var body=d.r[s.j](s,i,lk);
  return '<section class="slaid rb-s rb-'+s.j+' gm-'+(GM[s.gm]?s.gm:'naik')+'" data-lt="" data-bunyi="'+(BN[s.bn]?s.bn:'lembut')+'" data-jenis="'+s.j+'"'+(d.sec?d.sec(s,i):'')+' data-tajuk="'+esc(s.j==='_papan'?'MENU':N2(i))+'">'+body+'</section>';};
var temaKelas0=temaKelas;
temaKelas=function(){var r=rbs(),t=S.tetapan&&S.tetapan.reka;return (r!=='klasik'?'rbs rbs-'+r:temaKelas0())+(t?' tm2-'+t:'');};
var dokumen0=dokumen;
dokumen=function(o){o=o||{};var r=rbs();if(r==='klasik'||o.tanpaNav||!S.slaid.length)return dokumen0(o);
  var L=S.slaid;S.slaid=[{id:'_papan',j:'_papan',gm:'naik',bn:'loceng'}].concat(L);var h;
  try{h=dokumen0(Object.assign({},o,{mula:o.mula?o.mula+1:0}));}finally{S.slaid=L;}return h;};
var namaSlaid0=namaSlaid;
namaSlaid=function(s){return s&&s.j==='_papan'?'Menu':namaSlaid0(s);};
})();
