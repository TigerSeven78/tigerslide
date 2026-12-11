/* ===== BRAND KIT: logo, nama organisasi, warna jenama, peraturan kandungan ===== */
(function(){
function $q(s,r){return (r||document).querySelector(s);}
function e(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
/* peraturan asal (contoh TigerScan) dibaca dari popover sebelum diganti */
var RUL0=[].map.call(document.querySelectorAll('#rules li'),function(li){return li.textContent.replace(/\s+/g,' ').trim();});
var TB0='<div class="tb"><i class="lg"></i><div><b>TIGERSCAN</b><span>SMART INSPECTION</span></div></div>';
function contoh(){return {lalai:true,logo:'',nama:'TIGERSCAN',sub:'SMART INSPECTION',tunjuk:true,warna:false,pri:'#0B2463',ak:'#C9A35A',peraturan:RUL0.slice()};}
function kosong(){return {lalai:false,logo:'',nama:'',sub:'',tunjuk:true,warna:false,pri:'#1d3f8f',ak:'#e0a43a',peraturan:[]};}
function jn(){var t=S.tetapan||{};return t.jenama||contoh();}
function setJ(o){var t=S.tetapan=S.tetapan||{};t.jenama=Object.assign({},jn(),o);}
window.TS_JENAMA=jn;
/* ---- warna ---- */
function rgb(h){h=String(h||'').replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var n=parseInt(h,16);if(isNaN(n)||h.length!==6)return null;return [n>>16&255,n>>8&255,n&255];}
function hex(c){return '#'+c.map(function(v){v=Math.max(0,Math.min(255,Math.round(v)));return (v<16?'0':'')+v.toString(16);}).join('');}
function mix(a,b,k){var x=rgb(a),y=rgb(b);return hex(x.map(function(v,i){return v*(1-k)+y[i]*k;}));}
function hsl(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,h=0,s=0,d=M-m;
  if(d){s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h/=6;}return [h,s,l];}
function dariHsl(h,s,l){function f(p,q,t){if(t<0)t+=1;if(t>1)t-=1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;}
  if(!s)return [l*255,l*255,l*255];var q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return [f(p,q,h+1/3)*255,f(p,q,h)*255,f(p,q,h-1/3)*255];}
/* invert(1) hue-rotate(180deg) lebih kurang = kekalkan hue, terbalikkan kecerahan */
function terbalik(h){var x=hsl(rgb(h));return hex(dariHsl(x[0],x[1],1-x[2]));}
function cssWarna(J){if(!J.warna||!rgb(J.pri)||!rgb(J.ak))return '';
  var P=J.pri,A=J.ak,P2=mix(P,'#000000',.22),A2=mix(A,'#ffffff',.42),At=mix(A,'#000000',.32),Ps=mix(P,'#ffffff',.9);
  function blok(P,P2,A,A2,At){return '--navy:'+P+'!important;--navy2:'+P2+'!important;--gold:'+A+'!important;--gold2:'+A2+'!important;--gold-tx:'+At+'!important;--p-pri:'+P+'!important;--p-pri2:'+P2+'!important;--p-ak:'+A+'!important;--p-ak2:'+A2+'!important;--p-sak:'+A2+'!important;';}
  var inv='.rbs-taktikal,.rbs-spatial,.rbs-filem,.rbs-masa,.rbs-pemuka,.rbs-kacasp,.rbs-neon,.rbs-galaksi';
  var H=mix(A,'#ffffff',.18),H2=mix(P,'#ffffff',.55),I1=mix(A,'#ffffff',.55);
  function hud(H,H2,I1,I2,I3){return '--p-hud:'+H+'!important;--p-hud2:'+H2+'!important;--ice:'+I1+'!important;--ice2:'+I2+'!important;--ice3:'+I3+'!important;';}
  return '<style id="jnWarna">body.jn.jn-w{'+blok(P,P2,A,A2,At)+'--p-soft:'+Ps+'!important}body.jn.jn-w,body.jn.jn-w #stage{'+hud(H,H2,I1,H,A)+'}'+
    'body.jn.jn-w.tm2-cerah:is('+inv+'){'+blok(terbalik(P),terbalik(P2),terbalik(A),terbalik(A2),terbalik(At))+'}'+
    'body.jn.jn-w.tm2-cerah:is('+inv+'),body.jn.jn-w.tm2-cerah:is('+inv+') #stage{'+hud(terbalik(H),terbalik(H2),terbalik(I1),terbalik(H),terbalik(A))+'}'+
    'body.jn.jn-w:not(.rbs-neon) .slaid h1 em{background:linear-gradient(180deg,'+mix(A,'#ffffff',.3)+' 0%,'+A+' 55%,'+mix(A,'#000000',.25)+' 100%);-webkit-background-clip:text;background-clip:text;color:transparent}'+
    'body.jn.jn-w.tm2-cerah:is('+inv+') .slaid h1 em{background:linear-gradient(180deg,'+terbalik(mix(A,'#ffffff',.3))+','+terbalik(A)+' 55%,'+terbalik(mix(A,'#000000',.25))+');-webkit-background-clip:text;background-clip:text;color:transparent}</style>';}
function inisial(n){var w=String(n||'').trim().split(/\s+/).filter(Boolean);return (w.length>1?w[0][0]+w[1][0]:(w[0]||'?').slice(0,2)).toUpperCase();}
function tbHtml(J){if(J.tunjuk===false)return '';
  var lg=J.logo?'<img class="lg-u" src="'+J.logo+'" alt="">':J.lalai?'<i class="lg"></i>':(J.nama?'<i class="lg-m">'+e(inisial(J.nama))+'</i>':'');
  var tx=(J.nama||J.sub)?'<div>'+(J.nama?'<b>'+e(J.nama)+'</b>':'')+(J.sub?'<span>'+e(J.sub)+'</span>':'')+'</div>':'';
  if(!lg&&!tx)return '';return '<div class="tb'+(J.logo?' tb-u':'')+'">'+lg+tx+'</div>';}
/* ---- dokumen tayangan ---- */
var dk0=dokumen;
dokumen=function(o){var h=dk0.apply(this,arguments),J=jn();
  var k0=h.lastIndexOf(TB0);if(k0>=0)h=h.slice(0,k0)+tbHtml(J)+h.slice(k0+TB0.length);
  h=h.replace('<body class="','<body class="jn'+(J.warna?' jn-w':'')+' ');
  var w=cssWarna(J);if(w){var k=h.indexOf('</head>');if(k>0)h=h.slice(0,k)+w+h.slice(k);}
  return h;};
/* ---- lakaran: tanda supaya lakaran dikemas bila jenama berubah ---- */
function tanda(){var J=jn(),k=[J.lalai?1:0,(J.logo||'').length,J.logo?J.logo.slice(-24):'',J.nama,J.sub,J.tunjuk,J.warna,J.pri,J.ak].join('|'),hs=0;
  for(var i=0;i<k.length;i++)hs=(hs*31+k.charCodeAt(i))|0;S.slaid.forEach(function(x){x._jn=hs;});}
/* ---- popover peraturan ---- */
function peraturan(){var J=jn(),L=(J.peraturan||[]).filter(function(x){return String(x).trim();}),r=$('rules');if(!r)return;
  var ul=r.querySelector('.pop ul');if(!ul){ul=document.createElement('ul');r.querySelector('.pop').appendChild(ul);}
  ul.innerHTML=L.length?L.map(function(x){x=String(x).trim();var m=x.match(/^([^.:]{3,70}[.:])\s+(.+)$/);return '<li>'+(m?'<b>'+e(m[1])+'</b> '+e(m[2]):e(x))+'</li>';}).join(''):'<li class="jn-kos">Belum ada peraturan. Tambah dalam Brand Kit.</li>';
  $('rulesN').textContent=L.length;$('rulesN').hidden=!L.length;
  var a=r.querySelector('.jn-sunting');if(!a){a=document.createElement('button');a.type='button';a.className='btn kecil jn-sunting';a.textContent='Sunting dalam Brand Kit';r.querySelector('.pop').appendChild(a);
    a.addEventListener('click',function(){r.open=false;var t=document.querySelector('#tabs [data-tab="templat"]');if(t)t.click();setTimeout(function(){var w=$('jnW');if(w){w.scrollIntoView({behavior:'smooth',block:'start'});w.classList.add('jn-sinar');setTimeout(function(){w.classList.remove('jn-sinar');},1400);}},80);});}
  var p=r.querySelector('.pop p');if(p)p.textContent='Ditetapkan dalam Brand Kit organisasi anda. Dipaparkan kepada semua yang menyunting dek ini.';}
/* ---- panel Brand Kit dalam tab Templat ---- */
var host=$q('.p-templat');var W=document.createElement('div');W.className='jn-w';W.id='jnW';
W.innerHTML='<h2>Brand Kit</h2><p class="jn-p">Logo, nama dan warna organisasi anda dipakai pada slaid dalam semua reka bentuk.</p>'+
 '<div class="jn-kad"><div class="jn-lg" id="jnLg"></div><div class="jn-lgb"><label class="btn kecil" for="jnFail">Muat naik logo</label><input type="file" id="jnFail" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden><button type="button" class="btn kecil" id="jnBuang">Buang logo</button><small>PNG lutsinar paling cantik. Dikecilkan secara automatik.</small></div></div>'+
 '<label class="jn-f"><span>Nama organisasi</span><input type="text" id="jnNama" maxlength="40" placeholder="cth: Syarikat Anda Sdn Bhd"></label>'+
 '<label class="jn-f"><span>Baris kedua (slogan / jabatan)</span><input type="text" id="jnSub" maxlength="48" placeholder="cth: BAHAGIAN INOVASI"></label>'+
 '<label class="chk jn-c"><input type="checkbox" id="jnTunjuk"> Papar logo dan nama pada slaid</label>'+
 '<label class="chk jn-c"><input type="checkbox" id="jnWarnaOn"> Guna warna jenama (ganti warna tema)</label>'+
 '<div class="jn-wr" id="jnWr"><label><input type="color" id="jnPri"><span>Utama</span></label><label><input type="color" id="jnAk"><span>Aksen</span></label><button type="button" class="btn kecil" id="jnAmbil">Ambil dari logo</button></div>'+
 '<label class="jn-f"><span>Peraturan kandungan organisasi (satu baris satu peraturan)</span><textarea id="jnRul" rows="5" placeholder="cth: Jangan reka angka. Semua statistik mesti ada sumber."></textarea></label>'+
 '<div class="jn-pre"><button type="button" class="btn kecil" id="jnContoh">Guna contoh TigerScan</button><button type="button" class="btn kecil" id="jnKosong">Kosongkan Brand Kit</button></div>';
if(host)host.appendChild(W);
function lukis(){var J=jn();
  $('jnLg').innerHTML=J.logo?'<img src="'+J.logo+'" alt="Logo">':J.lalai?'<i class="jn-def" style="background-image:var(--logo)"></i>':'<i class="jn-mono">'+e(inisial(J.nama||'?'))+'</i>';
  $('jnBuang').disabled=!J.logo&&!J.lalai;
  if(document.activeElement!==$('jnNama'))$('jnNama').value=J.nama||'';
  if(document.activeElement!==$('jnSub'))$('jnSub').value=J.sub||'';
  if(document.activeElement!==$('jnRul'))$('jnRul').value=(J.peraturan||[]).join('\n');
  $('jnTunjuk').checked=J.tunjuk!==false;$('jnWarnaOn').checked=!!J.warna;
  $('jnPri').value=rgb(J.pri)?J.pri:'#1d3f8f';$('jnAk').value=rgb(J.ak)?J.ak:'#e0a43a';
  $('jnWr').classList.toggle('mati',!J.warna);$('jnAmbil').disabled=!J.logo;peraturan();}
var tT;function ubah(o,segera){setJ(o);tanda();lukis();clearTimeout(tT);tT=setTimeout(function(){semua(true);},segera?0:350);}
$('jnNama').addEventListener('input',function(){ubah({nama:this.value});});
$('jnSub').addEventListener('input',function(){ubah({sub:this.value});});
$('jnRul').addEventListener('input',function(){var v=this.value.split('\n');setJ({peraturan:v});peraturan();simpan();});
$('jnTunjuk').addEventListener('change',function(){ubah({tunjuk:this.checked},1);});
$('jnWarnaOn').addEventListener('change',function(){ubah({warna:this.checked},1);});
$('jnPri').addEventListener('input',function(){ubah({pri:this.value,warna:true});});
$('jnAk').addEventListener('input',function(){ubah({ak:this.value,warna:true});});
$('jnBuang').addEventListener('click',function(){ubah({logo:'',lalai:false},1);});
$('jnContoh').addEventListener('click',function(){S.tetapan=S.tetapan||{};S.tetapan.jenama=contoh();tanda();lukis();semua(true);stat('Brand Kit contoh TigerScan dipakai.','ok');});
$('jnKosong').addEventListener('click',function(){S.tetapan=S.tetapan||{};S.tetapan.jenama=kosong();tanda();lukis();semua(true);stat('Brand Kit dikosongkan. Masukkan logo dan nama organisasi anda.','ok');});
/* logo: kecilkan ke 360px, kekalkan lutsinar */
function muat(f){if(!f)return;if(f.size>8e6){stat('Logo terlalu besar (maks 8 MB).','bad');return;}
  var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var M=360,w=im.naturalWidth||M,h=im.naturalHeight||M,k=Math.min(1,M/Math.max(w,h));
      var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      var u=c.toDataURL('image/webp',.92);if(u.indexOf('data:image/webp')!==0)u=c.toDataURL('image/png');
      var w0=jn();ubah({logo:u,lalai:false},1);
      if(!w0.warna){var cl=warnaLogo(c);if(cl){setJ({pri:cl[0],ak:cl[1]});lukis();}}
      stat('Logo dimuat naik. Tekan "Guna warna jenama" untuk padankan warna slaid dengan logo.','ok');};
    im.onerror=function(){stat('Gambar logo tidak dapat dibaca.','bad');};im.src=rd.result;};rd.readAsDataURL(f);}
$('jnFail').addEventListener('change',function(){muat(this.files[0]);this.value='';});
$('jnLg').addEventListener('dragover',function(ev){ev.preventDefault();});
$('jnLg').addEventListener('drop',function(ev){ev.preventDefault();muat(ev.dataTransfer.files[0]);});
/* ambil 2 warna utama dari logo */
function warnaLogo(src){var c=document.createElement('canvas');c.width=c.height=48;var g=c.getContext('2d');g.drawImage(src,0,0,48,48);var d;try{d=g.getImageData(0,0,48,48).data;}catch(x){return null;}
  var B=[];for(var i=0;i<24;i++)B.push({w:0,r:0,g:0,b:0});var gelap={w:0,r:0,g:0,b:0};
  for(var p=0;p<d.length;p+=4){if(d[p+3]<200)continue;var x=hsl([d[p],d[p+1],d[p+2]]);if(x[2]>.93)continue;
    if(x[1]<.22){if(x[2]<.35){gelap.w++;gelap.r+=d[p];gelap.g+=d[p+1];gelap.b+=d[p+2];}continue;}
    var k=Math.floor(x[0]*24)%24,wt=x[1]*(1-Math.abs(x[2]-.5));B[k].w+=wt;B[k].r+=d[p]*wt;B[k].g+=d[p+1]*wt;B[k].b+=d[p+2]*wt;}
  var I=B.map(function(b,i){return i;}).filter(function(i){return B[i].w>.5;}).sort(function(a,b){return B[b].w-B[a].w;});
  function av(b){return hex([b.r/b.w,b.g/b.w,b.b/b.w]);}
  if(!I.length){if(gelap.w>20)return [av(gelap),'#e0a43a'];return null;}
  var a=av(B[I[0]]),j=I.filter(function(i){var dd=Math.abs(i-I[0]);return Math.min(dd,24-dd)>=3;})[0],b=j!=null?av(B[j]):null;
  /* utama mesti cukup gelap untuk teks; aksen lebih terang */
  var la=hsl(rgb(a))[2],lb=b?hsl(rgb(b))[2]:1;
  if(gelap.w>B[I[0]].w*1.2&&!b){b=a;a=av(gelap);}
  else if(b&&lb<la){var t=a;a=b;b=t;}
  if(!b){var h=hsl(rgb(a));b=hex(dariHsl((h[0]+.5)%1,Math.max(.55,h[1]),.55));}
  var ha=hsl(rgb(a));if(ha[2]>.42)a=hex(dariHsl(ha[0],ha[1],.32));
  return [a,b];}
$('jnAmbil').addEventListener('click',function(){var J=jn();if(!J.logo)return;var im=new Image();im.onload=function(){var cl=warnaLogo(im);if(!cl){stat('Tiada warna jelas dalam logo. Pilih warna sendiri.','bad');return;}ubah({pri:cl[0],ak:cl[1],warna:true},1);stat('Warna diambil dari logo.','ok');};im.src=J.logo;});
/* kemas bila draf/dek lain dibuka */
var tet0=tetapan;tetapan=function(){tet0.apply(this,arguments);try{tanda();lukis();}catch(x){}};
try{tanda();lukis();}catch(x){}
})();
