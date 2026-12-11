/* ===== MOD BEBAS: reka bentuk berbeza ikut bahagian ===== */
(function(){
var MAKS=3,TAK={kanvas:1};
function RBm(){return window.TS_RB||{};}
function bebas(){return !!(S.tetapan&&S.tetapan.bebas);}
function dek(){return (S.tetapan&&S.tetapan.rbs)||'klasik';}
/* bahagian: mula pada slaid Tajuk bab; slaid pertama sentiasa mula bahagian 1 */
function bahagian(L){L=(L||S.slaid).filter(function(x){return x&&x.j!=='_papan';});var B=[];
  L.forEach(function(x,i){if(i===0||x.j==='tajuk'||x.bab)B.push({n:B.length,mula:x,ah:[]});B[B.length-1].ah.push(x);});
  B.forEach(function(b){b.rbs=b.n===0?dek():(b.mula.rbs&&RBX[b.mula.rbs]&&!TAK[b.mula.rbs]?b.mula.rbs:dek());b.tm=b.mula.tm&&RBm()[b.mula.tm]?b.mula.tm:'';});return B;}
function sekOf(s,B){for(var k=0;k<B.length;k++)if(B[k].ah.indexOf(s)>=0&&B.length>1)return B[k];if(s._bb)return {n:s._bb.n,rbs:RBX[s._bb.r]?s._bb.r:dek(),tm:s._bb.t||'',mula:null,ah:[s]};return B[0];}
function anotasi(){var on=bebas(),B=on?bahagian():[];S.slaid.forEach(function(x){delete x._bb;});B.forEach(function(b){b.ah.forEach(function(x){x._bb={n:b.n,r:b.rbs,t:b.tm};});});}
window.TS_BAHAGIAN=bahagian;
/* render setiap slaid dengan reka bentuk + tema bahagiannya */
var sh1=slaidHtml;
slaidHtml=function(s,i){if(!bebas()||!s)return sh1(s,i);var B=bahagian(),x=s.j==='_papan'?B[0]:sekOf(s,B);if(!x)return sh1(s,i);
  var T=S.tetapan,r0=T.rbs,t0=T.reka,m0=T.tema,h,bk,t=x.tm||t0;T.rbs=x.rbs;T.reka=t;if(t&&RBm()[t])T.tema=RBm()[t].tema;
  try{h=sh1(s,i);bk=temaKelas();}finally{T.rbs=r0;T.reka=t0;T.tema=m0;}
  var at=' data-bk="'+bk+'" data-sek="'+x.n+'"',pv=B[x.n-1];
  if(s.j!=='_papan'&&x.mula===s&&pv&&(pv.rbs!==x.rbs||pv.tm!==x.tm)&&h.indexOf('data-pc=')<0&&s.pc!=='tiada'&&T.bebasPc!=='tiada')at+=' data-pc="'+(T.bebasPc||'cermin')+'"';
  return h.replace('<section','<section'+at);};
/* padankan: pilih reka bentuk ikut jenis kandungan setiap bahagian */
var SK={angka:{pemuka:3,bento:2,neon:1},banding:{majalah:2,taktikal:2,lipat:1},garis:{masa:3,filem:1},tangga:{masa:2,lipat:1},gambar:{filem:3,poster:2},video:{filem:3,poster:1},
  orbit:{spatial:3,kacasp:3,galaksi:2,kubus:1},lapisan:{spatial:2,kacasp:2,kubus:2},o3d:{kubus:3,spatial:2,galaksi:1},grid:{bento:2,kacasp:2,lipat:1,taktikal:1},balik:{bento:2,lipat:1},akordion:{lipat:2,majalah:1},
  petikan:{poster:2,majalah:2,filem:1},mesej:{poster:2,filem:2,neon:1}};
function padankan(){var B=bahagian();if(B.length<2)return [];var pilih=[B[0].rbs],hasil=[B[0].rbs];
  for(var k=1;k<B.length;k++){var sc={};RBXK.forEach(function(r){if(!TAK[r])sc[r]=0;});
    B[k].ah.forEach(function(x){var m=SK[x.j];if(m)Object.keys(m).forEach(function(r){if(sc[r]!=null)sc[r]+=m[r];});});
    Object.keys(sc).forEach(function(r){if(r!==hasil[k-1])sc[r]+=1.5;if(pilih.indexOf(r)>=0)sc[r]+=.5;if(pilih.length>=MAKS&&pilih.indexOf(r)<0)sc[r]=-99;});
    var best=Object.keys(sc).sort(function(a,b){return sc[b]-sc[a];})[0];if(pilih.indexOf(best)<0)pilih.push(best);hasil.push(best);B[k].mula.rbs=best;}
  return hasil;}
/* UI dalam tab Templat */
var kini=document.querySelector('.p-templat .rbkini');
var W=document.createElement('div');W.className='bb-w';
W.innerHTML='<h2>Mod reka bentuk</h2><div class="bb-mod" role="radiogroup" aria-label="Mod reka bentuk">'+
  '<button type="button" data-bbm="satu"><b>Satu reka bentuk</b><small>Semua slaid guna reka bentuk yang sama</small></button>'+
  '<button type="button" data-bbm="bebas"><b>Bebas ikut bahagian</b><small>Setiap bahagian boleh guna reka bentuk berbeza</small></button></div><div id="bbIsi"></div>';
if(kini)kini.parentNode.insertBefore(W,kini.nextSibling);
function pilihan(v,guna,n){return Object.keys(RBX).map(function(r){var tak=TAK[r]||(guna.length>=MAKS&&guna.indexOf(r)<0&&r!==v);return '<option value="'+r+'"'+(r===v?' selected':'')+(tak?' disabled':'')+'>'+RBX[r].n+(TAK[r]?' (mod Satu sahaja)':'')+'</option>';}).join('');}
function lukis(){var on=bebas();[].forEach.call(W.querySelectorAll('[data-bbm]'),function(b){var y=(b.dataset.bbm==='bebas')===on;b.setAttribute('aria-checked',String(y));b.classList.toggle('on',y);});
  var I=$('bbIsi');if(!on){I.innerHTML='';return;}
  var B=bahagian(),guna=[];B.forEach(function(b){if(guna.indexOf(b.rbs)<0)guna.push(b.rbs);});var T=S.tetapan,pc=T.bebasPc||'cermin',PC=window.TS_PC||{};
  var h='<div class="bb-top"><span>'+B.length+' bahagian · '+guna.length+' / '+MAKS+' reka bentuk</span><button class="btn kecil bb-ajaib" type="button" id="bbPadan"><svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>Padankan untuk saya</button></div>';
  if(B.length<2)h+='<p class="hint">Dek ini baru ada 1 bahagian. Pilih slaid di mana bahagian baharu bermula (slaid Tajuk bab juga memulakan bahagian secara automatik).</p>';
  var L0=S.slaid.filter(function(x){return x&&x.j!=='_papan';});
  h+='<details class="bb-mula"'+(B.length<2?' open':'')+'><summary>Tetapkan permulaan bahagian</summary><ol class="bb-ms">'+L0.map(function(x,i){var auto=i===0||x.j==='tajuk';return '<li><span class="bb-no">'+(i+1)+'</span><span class="bb-nm">'+esc(namaSlaid(x)||'Slaid '+(i+1))+'</span>'+(auto?'<em>'+(i===0?'Bahagian 1':'Tajuk bab')+'</em>':'<button type="button" class="btn kecil'+(x.bab?' on':'')+'" data-bbmula="'+i+'">'+(x.bab?'✓ Mula bahagian':'Mula bahagian di sini')+'</button>')+'</li>';}).join('')+'</ol></details>';
  h+='<ol class="bb-l">'+B.map(function(b){var nm=namaSlaid(b.mula)||('Bahagian '+(b.n+1));return '<li><div class="bb-h"><i>'+(b.n+1)+'</i><div><b>'+esc(nm)+'</b><small>'+b.ah.length+' slaid</small></div></div><select data-bbr="'+b.n+'" aria-label="Reka bentuk bahagian '+(b.n+1)+'">'+pilihan(b.rbs,guna,b.n)+'</select></li>';}).join('')+'</ol>';
  h+='<div class="fld"><span>Peralihan bila reka bentuk bertukar</span><div class="gm" id="bbPc"><button type="button" data-bbpc="tiada" class="'+(pc==='tiada'?'on':'')+'">Tiada</button>'+Object.keys(PC).map(function(k){return '<button type="button" data-bbpc="'+k+'" class="'+(pc===k?'on':'')+'">'+PC[k]+'</button>';}).join('')+'</div></div>';
  var RB=RBm();h+='<details class="bb-lanjut"'+(B.some(function(b){return b.tm;})?' open':'')+'><summary>Pilihan lanjutan: tema setiap bahagian</summary><p class="bb-n">Lalai: semua bahagian guna tema dek supaya warna seragam.</p><ol class="bb-l">'+B.map(function(b){return '<li><div class="bb-h"><i>'+(b.n+1)+'</i><div><b>'+esc(namaSlaid(b.mula)||'')+'</b></div></div><select data-bbt="'+b.n+'"><option value="">Sama seperti dek</option>'+Object.keys(RB).map(function(t){return '<option value="'+t+'"'+(b.tm===t?' selected':'')+'>'+RB[t].n+'</option>';}).join('')+'</select></li>';}).join('')+'</ol></details>';
  h+='<p class="bb-n">Maksimum '+MAKS+' reka bentuk dalam satu dek supaya pembentangan kekal kemas. Kanvas Tanpa Had hanya untuk mod Satu reka bentuk.</p>';
  I.innerHTML=h;var g=[];B.forEach(function(b){var n=RBX[b.rbs].n;if(g.indexOf(n)<0)g.push(n);});if($('rbKini'))$('rbKini').textContent='Bebas: '+g.join(' + ');}
function ubah(){semua(true);lukis();}
W.addEventListener('click',function(e){var m=e.target.closest('[data-bbm]');
  if(m){var T=S.tetapan=S.tetapan||{};T.bebas=m.dataset.bbm==='bebas';if(T.bebas&&TAK[dek()]){T.rbs='bento';stat('Kanvas Tanpa Had hanya untuk mod Satu reka bentuk. Bahagian 1 ditukar ke Papan Bento.','ok');}ubah();return;}
  var mb=e.target.closest('[data-bbmula]');if(mb){var L0=S.slaid.filter(function(x){return x&&x.j!=='_papan';}),x=L0[+mb.dataset.bbmula];if(x){if(x.bab){delete x.bab;delete x.rbs;delete x.tm;}else x.bab=true;ubah();var n=bahagian().length;stat(x.bab?'Bahagian baharu bermula pada slaid '+(+mb.dataset.bbmula+1)+'. Kini '+n+' bahagian; pilih reka bentuk untuknya di atas.':'Permulaan bahagian dibuang.','ok');}return;}
  var p=e.target.closest('[data-bbpc]');if(p){S.tetapan.bebasPc=p.dataset.bbpc;lukis();simpan();return;}
  if(e.target.closest('#bbPadan')){var r=padankan();if(!r.length){stat('Tambah slaid Tajuk bab untuk mula bahagian baharu dahulu.','bad');return;}ubah();stat('Dipadankan: '+r.map(function(x,i){return 'B'+(i+1)+' '+RBX[x].n;}).join(' · '),'ok');}});
W.addEventListener('change',function(e){var r=e.target.closest('[data-bbr]'),t=e.target.closest('[data-bbt]'),B=bahagian();
  if(r){var b=B[+r.dataset.bbr];if(b.n===0)S.tetapan.rbs=r.value;else b.mula.rbs=r.value;ubah();}
  if(t){var b2=B[+t.dataset.bbt];if(t.value)b2.mula.tm=t.value;else delete b2.mula.tm;if(b2.n===0&&!t.value)delete b2.mula.tm;ubah();}});
/* label rail: tanda bahagian */
var sen0=senarai;senarai=function(){anotasi();sen0.apply(this,arguments);[].forEach.call($('list').querySelectorAll('.bb-tag'),function(t){t.remove();});if(!bebas())return;var B=bahagian(),rows=$('list').querySelectorAll('.row');
  B.forEach(function(b){var i=S.slaid.indexOf(b.mula),r=rows[i];if(!r)return;var t=document.createElement('span');t.className='bb-tag';t.textContent='B'+(b.n+1)+' · '+RBX[b.rbs].n;r.appendChild(t);});};
var tet1=tetapan;tetapan=function(){tet1.apply(this,arguments);try{lukis();}catch(e){}};
try{lukis();}catch(e){}
})();
