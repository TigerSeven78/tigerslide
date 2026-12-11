/* ===== GAMBAR: ruang gambar setiap susun atur, seret & lepas, pustaka gambar, AI letak gambar ===== */
(function(){
var POS={kanan:'Kanan',kiri:'Kiri',latar:'Latar',sudut:'Sudut'};
var POSD={kanan:'Slaid di kiri, gambar besar di kanan',kiri:'Gambar besar di kiri, slaid di kanan',latar:'Gambar jadi latar lembut di belakang isi',sudut:'Gambar kecil gaya polaroid di sudut'};
var NATIF={skrin:1,gambar:1};
window.TS_GBPOS=POS;
function e(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function gbOf(s){return s&&s.gb&&s.gb.img?s.gb:null;}
function gaya(fit,fx,fy){return 'object-fit:'+(fit==='contain'?'contain':'cover')+';object-position:'+(fx==null?50:fx)+'% '+(fy==null?50:fy)+'%';}
function pustaka(){return S.pustaka=S.pustaka||[];}
/* ---------- render ---------- */
var sh0=slaidHtml;
slaidHtml=function(s,i){var h=sh0(s,i);if(!s)return h;
  if(NATIF[s.j]&&s.img&&(s.ifx!=null||s.ifit))h=h.split('<img src="'+s.img+'"').join('<img style="'+gaya(s.ifit,s.ifx,s.ify)+'" src="'+s.img+'"');
  var g=gbOf(s);if(!g||NATIF[s.j]||s.j==='_papan')return h;
  var pos=POS[g.pos]?g.pos:'kanan',rb=(S.tetapan&&S.tetapan.rbs)||'klasik';if(rb==='kanvas'&&pos!=='latar')pos='latar';
  var img='<img src="'+g.img+'" alt="" style="'+gaya(g.fit,g.fx,g.fy)+'">',kap=g.kap?'<figcaption>'+e(g.kap)+'</figcaption>':'';
  var a=h.indexOf('<section');if(a<0)return h;var b=h.indexOf('>',a)+1;
  if(pos==='latar'){h=h.slice(0,b)+'<div class="gbl'+(g.fit==='contain'?' muat':'')+'">'+img+'</div>'+h.slice(b);return h.replace('class="slaid','class="slaid ada-gbl');}
  h=h.replace('class="slaid','class="slaid gbp gbp-'+pos);
  var z=h.lastIndexOf('</section>');if(z<0)return h;z+=10;
  return h.slice(0,z)+'<figure class="gbx gbx-'+pos+(g.fit==='contain'?' muat':'')+'">'+img+kap+'</figure>'+h.slice(z);};
/* ---------- muat gambar ---------- */
function bacaFail(f){return new Promise(function(ok,no){if(!f||!/^image\//.test(f.type)){no(new Error('Bukan fail gambar'));return;}
  var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var M=1600,k=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));var x=c.getContext('2d');x.fillStyle='#fff';
    var png=/png|webp|svg/.test(f.type);if(!png)x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
    var d=png?c.toDataURL('image/webp',.86):c.toDataURL('image/jpeg',.82);if(d.indexOf('data:image/webp')!==0&&png)d=c.toDataURL('image/png');
    ok({id:'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),img:d,iw:c.width,ih:c.height,nama:(f.name||'gambar').replace(/\.[a-z0-9]+$/i,'').slice(0,40)});};
  im.onerror=function(){URL.revokeObjectURL(u);no(new Error('Gambar tidak dapat dibaca'));};im.src=u;});}
function kePustaka(o){var P=pustaka();for(var i=0;i<P.length;i++)if(P[i].img===o.img)return i;P.push(o);return P.length-1;}
function pasang(s,o,pos){if(!s)return;if(NATIF[s.j]){s.img=o.img;s.iw=o.iw;s.ih=o.ih;delete s.ifx;delete s.ify;delete s.ifit;return;}
  var g=s.gb||{};s.gb={img:o.img,iw:o.iw,ih:o.ih,pos:pos||g.pos||'kanan',fit:g.fit||'cover',fx:50,fy:50,kap:g.kap||''};}
function slaidGambar(o,kap){var s=baru('gambar');s.img=o.img;s.iw=o.iw;s.ih=o.ih;s.t='';s.e='';s.k='';s.kap=kap||'';return s;}
/* ---------- borang: medan gambar di tab Isi ---------- */
var bor0=borang;
borang=function(){bor0.apply(this,arguments);var s=S.slaid[S.cur],f=$('form');if(!s||!f||s.j==='_papan')return;
  var d=document.createElement('div');d.className='fld gb-fld';var P=pustaka();
  if(NATIF[s.j]){if(!s.img){return;}
    d.innerHTML='<span>Potongan gambar</span><div class="gb-ed">'+fokus(s.img,s.ifx,s.ify)+'<div class="gb-ctl"><div class="gm" role="radiogroup" aria-label="Cara muat">'+chip('gbn-fit','cover','Potong penuh',s.ifit!=='contain')+chip('gbn-fit','contain','Muat seluruh',s.ifit==='contain')+'</div><small>Ketik pada gambar untuk pilih titik fokus. Bahagian itu kekal kelihatan bila gambar dipotong.</small></div></div>';
    sisip(f,d);return;}
  var g=gbOf(s);
  if(!g){d.innerHTML='<span>Gambar pada slaid ini</span><div class="gb-kosong"><button type="button" class="btn kecil" data-gb="naik">'+'+ Tambah gambar</button>'+(P.length?'<button type="button" class="btn kecil" data-gb="pustaka">Dari pustaka ('+P.length+')</button>':'')+'<small>Atau seret gambar terus ke slaid. Setiap susun atur boleh ada satu gambar.</small></div>';}
  else{d.innerHTML='<span>Gambar pada slaid ini</span><div class="gb-ed">'+fokus(g.img,g.fx,g.fy)+'<div class="gb-ctl">'+
    '<div class="gm" role="radiogroup" aria-label="Kedudukan gambar">'+Object.keys(POS).map(function(k){return chip('gb-pos',k,POS[k],(g.pos||'kanan')===k,POSD[k]);}).join('')+'</div>'+
    '<div class="gm" role="radiogroup" aria-label="Cara muat">'+chip('gb-fit','cover','Potong penuh',g.fit!=='contain')+chip('gb-fit','contain','Muat seluruh',g.fit==='contain')+'</div>'+
    '<div class="gb-btn"><button type="button" class="btn kecil" data-gb="kabur">Kaburkan</button><button type="button" class="btn kecil" data-gb="naik">Tukar</button>'+(P.length>1?'<button type="button" class="btn kecil" data-gb="pustaka">Pustaka</button>':'')+'<button type="button" class="btn kecil" data-gb="buang">Buang</button></div></div></div>'+
    '<label class="fld gb-kap"><span>Kapsyen gambar (pilihan)</span><input type="text" data-gbk="kap" maxlength="140" value="'+e(g.kap||'')+'" placeholder="cth: Pegawai sedang membuat pemeriksaan di lapangan"></label>'+
    '<small>Ketik pada gambar untuk pilih titik fokus. Kedudukan '+(POS[g.pos]||'Kanan')+': '+POSD[g.pos||'kanan']+'.</small>';}
  sisip(f,d);};
function sisip(f,d){var L=[].filter.call(f.children,function(x){return !x.classList.contains('g-gaya');});f.insertBefore(d,L[3]||null);}
function chip(a,v,t,on,tt){return '<button type="button" role="radio" aria-checked="'+!!on+'" class="'+(on?'on':'')+'" data-'+a+'="'+v+'"'+(tt?' title="'+e(tt)+'"':'')+'>'+t+'</button>';}
function fokus(src,fx,fy){return '<div class="gb-fok" data-gb="fokus"><img src="'+src+'" alt=""><i style="left:'+(fx==null?50:fx)+'%;top:'+(fy==null?50:fy)+'%"></i></div>';}
var fGb=document.createElement('input');fGb.type='file';fGb.id='fGb';fGb.accept='image/*';fGb.multiple=true;fGb.hidden=true;document.body.appendChild(fGb);var fGbMod='slaid';
fGb.addEventListener('change',function(){var L=[].slice.call(fGb.files||[]);fGb.value='';if(!L.length)return;terima(L,fGbMod==='pustaka'?'pustaka':'slaid');});
$('form').addEventListener('click',function(ev){var b=ev.target.closest('[data-gb],[data-gb-pos],[data-gb-fit],[data-gbn-fit]');if(!b)return;var s=S.slaid[S.cur];if(!s)return;ev.preventDefault();
  if(b.dataset.gbPos){s.gb.pos=b.dataset.gbPos;}
  else if(b.dataset.gbFit){s.gb.fit=b.dataset.gbFit;}
  else if(b.dataset.gbnFit){s.ifit=b.dataset.gbnFit;}
  else{var a=b.dataset.gb;
    if(a==='naik'){fGbMod='slaid';fGb.multiple=false;fGb.click();return;}
    if(a==='pustaka'){bukaPustaka();return;}
    if(a==='buang'){delete s.gb;}
    if(a==='kabur'){kaburGb();return;}
    if(a==='fokus'){var r=b.getBoundingClientRect(),x=Math.round((ev.clientX-r.left)/r.width*100),y=Math.round((ev.clientY-r.top)/r.height*100);x=Math.max(0,Math.min(100,x));y=Math.max(0,Math.min(100,y));
      if(NATIF[s.j]){s.ifx=x;s.ify=y;}else{s.gb.fx=x;s.gb.fy=y;}var i=b.querySelector('i');if(i){i.style.left=x+'%';i.style.top=y+'%';}pratonton();simpan();return;}}
  semua(true);});
var tK;$('form').addEventListener('input',function(ev){var t=ev.target;if(!t.dataset||t.dataset.gbk!=='kap')return;var s=S.slaid[S.cur];if(!s||!s.gb)return;s.gb.kap=t.value;clearTimeout(tK);tK=setTimeout(function(){pratonton();simpan();},250);});
/* kabur untuk gambar tambahan: guna alat kabur sedia ada */
var kaburMod=false;
function kaburGb(){var s=S.slaid[S.cur];if(!s||!s.gb)return;var im=new Image();im.onload=function(){cv.width=im.width;cv.height=im.height;cx.drawImage(im,0,0);sejarah=[];kaburMod=true;buka('mKabur');};im.src=s.gb.img;}
$('kSiap').addEventListener('click',function(ev){if(!kaburMod)return;kaburMod=false;ev.stopImmediatePropagation();var s=S.slaid[S.cur];if(s&&s.gb){s.gb.img=cv.toDataURL('image/jpeg',.85);s.gb.kabur=true;}tutup('mKabur');semua(true);stat('Gambar dikaburkan.','ok');},true);
document.addEventListener('click',function(ev){if(kaburMod&&ev.target.closest('#mKabur [data-tutup]'))kaburMod=false;});
/* ---------- terima fail (butang / seret) ---------- */
function terima(L,mod){var s=S.slaid[S.cur];stat('Memproses '+L.length+' gambar…','');
  Promise.all(L.map(function(f){return bacaFail(f).catch(function(){return null;});})).then(function(A){A=A.filter(Boolean);if(!A.length){stat('Tiada gambar yang boleh dibaca.','bad');return;}
    A.forEach(kePustaka);
    if(mod==='pustaka'){simpan();lukisPustaka();stat(A.length+' gambar ditambah ke pustaka.','ok');return;}
    if(mod==='baharu'||(mod==='slaid'&&A.length>1&&!s)){var at=S.cur+1;A.forEach(function(o,k){S.slaid.splice(at+k,0,slaidGambar(o));});S.cur=at;semua(true);stat(A.length+' slaid gambar baharu ditambah.','ok');return;}
    if(!s){S.slaid.push(slaidGambar(A[0]));S.cur=S.slaid.length-1;semua(true);return;}
    pasang(s,A[0],cadangPos(s,A[0]));
    if(A.length>1){A.slice(1).forEach(function(o,k){S.slaid.splice(S.cur+1+k,0,slaidGambar(o));});}
    semua(true);stat(NATIF[s.j]?'Gambar dimasukkan ke slaid ini.':'Gambar diletak '+POS[s.gb.pos].toLowerCase()+'. Tukar kedudukan dalam tab Isi.'+(A.length>1?' '+(A.length-1)+' gambar lain jadi slaid baharu.':''),'ok');});}
/* pilih kedudukan ikut bentuk gambar & isi slaid */
function cadangPos(s,o){var r=o.iw/Math.max(1,o.ih);var banyak=['grid','garis','tangga','banding','angka','akordion','lapisan','orbit'].indexOf(s.j)>=0;
  if(s.j==='tajuk'||s.j==='mesej'||s.j==='petikan')return r>1.25?'latar':'kanan';if(banyak&&r>1.5)return 'sudut';return 'kanan';}
/* ---------- seret & lepas ---------- */
var ov=document.createElement('div');ov.id='gbDrop';ov.hidden=true;
ov.innerHTML='<div class="gbd-z" data-z="slaid"><b>Letak pada slaid ini</b><small>Gambar diletak dalam susun atur slaid semasa</small></div><div class="gbd-z" data-z="baharu"><b>Jadikan slaid baharu</b><small>Setiap gambar jadi satu slaid gambar penuh</small></div><div class="gbd-z" data-z="pustaka"><b>Simpan ke pustaka</b><small>Letak kemudian, atau minta AI susunkan</small></div>';
document.body.appendChild(ov);
function adaFail(ev){var t=ev.dataTransfer&&ev.dataTransfer.types;return t&&[].indexOf.call(t,'Files')>=0;}
var dT;window.addEventListener('dragenter',function(ev){if(!adaFail(ev))return;ov.hidden=false;});
ov.addEventListener('dragover',function(ev){ev.preventDefault();var z=ev.target.closest('.gbd-z');[].forEach.call(ov.children,function(c){c.classList.toggle('on',c===z);});clearTimeout(dT);});
ov.addEventListener('dragleave',function(ev){clearTimeout(dT);dT=setTimeout(function(){ov.hidden=true;},120);});
ov.addEventListener('drop',function(ev){ev.preventDefault();ov.hidden=true;var z=ev.target.closest('.gbd-z'),L=[].slice.call(ev.dataTransfer.files||[]).filter(function(f){return /^image\//.test(f.type);});
  if(!L.length){stat('Seret fail gambar (JPG, PNG, WEBP).','bad');return;}terima(L,z?z.dataset.z:'slaid');});
window.addEventListener('dragover',function(ev){if(adaFail(ev))ev.preventDefault();});
window.addEventListener('drop',function(ev){if(adaFail(ev)){ev.preventDefault();ov.hidden=true;}});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape')ov.hidden=true;});
/* ---------- pustaka gambar ---------- */
var M=document.createElement('div');M.className='mdl';M.id='mPustaka';M.hidden=true;
M.innerHTML='<div class="box lebar" role="dialog" aria-modal="true" aria-labelledby="mPusT" style="width:min(980px,100%)"><h3 id="mPusT">Pustaka gambar</h3>'+
 '<p>Muat naik semua gambar sekali. Setiap gambar diberi nombor. Ketik gambar untuk letak pada slaid semasa, atau tulis arahan supaya AI susunkan.</p>'+
 '<div class="pus-bar"><button type="button" class="btn kecil" id="pusNaik">+ Muat naik gambar</button><span class="pus-n" id="pusN"></span></div>'+
 '<div class="pus-g" id="pusG"></div>'+
 '<div class="pus-ai"><label for="pusQ"><b>Arahan penempatan</b><small>cth: gambar 1 di slaid 2 sebelah kanan; gambar 3 jadi latar slaid 5; gambar 2 penuh selepas slaid 4</small></label>'+
 '<textarea id="pusQ" rows="3" placeholder="Tulis di mana setiap gambar patut diletak. AI akan susun dan tulis kapsyen."></textarea>'+
 '<div class="pus-ac"><label class="chk"><input type="checkbox" id="pusKap" checked> AI tulis kapsyen (jika AI disambung)</label><button type="button" class="btn emas" id="pusGo">Susun gambar</button></div><p class="pus-msg" id="pusMsg"></p></div>'+
 '<div class="acts"><button class="btn" type="button" data-tutup>Tutup</button></div></div>';
document.body.appendChild(M);
function bukaPustaka(){lukisPustaka();buka('mPustaka');}
window.TS_PUSTAKA=bukaPustaka;
function guna(i){var P=pustaka();var n=0;S.slaid.forEach(function(s){if((s.gb&&s.gb.img===P[i].img)||s.img===P[i].img)n++;});return n;}
function lukisPustaka(){var P=pustaka();$('pusN').textContent=P.length?P.length+' gambar':'Belum ada gambar';
  $('pusG').innerHTML=P.length?P.map(function(o,i){var n=guna(i);return '<div class="pus-k"><button type="button" class="pus-im" data-pus="'+i+'" title="Letak pada slaid '+(S.cur+1)+'"><img src="'+o.img+'" alt=""><b>'+(i+1)+'</b>'+(n?'<em>Dipakai '+n+'</em>':'')+'</button><div class="pus-nm">'+e(o.nama)+'</div><div class="pus-a"><button type="button" data-pusb="'+i+'" title="Slaid gambar baharu">Slaid baharu</button><button type="button" data-pusx="'+i+'" title="Buang dari pustaka">Buang</button></div></div>';}).join('')
    :'<label class="pus-kos" for="">Seret gambar ke sini atau tekan Muat naik. Gambar tidak dihantar ke mana-mana; disimpan dalam pelayar ini.</label>';}
$('pusNaik').addEventListener('click',function(){fGbMod='pustaka';fGb.multiple=true;fGb.click();});
$('pusG').addEventListener('click',function(ev){var b=ev.target.closest('[data-pus],[data-pusb],[data-pusx]');if(!b)return;var P=pustaka();
  if(b.dataset.pus!=null){var s=S.slaid[S.cur],o=P[+b.dataset.pus];if(!s)return;pasang(s,o,cadangPos(s,o));semua(true);lukisPustaka();stat('Gambar '+(+b.dataset.pus+1)+' diletak pada slaid '+(S.cur+1)+'.','ok');tutup('mPustaka');}
  else if(b.dataset.pusb!=null){var at=S.cur+1;S.slaid.splice(at,0,slaidGambar(P[+b.dataset.pusb]));S.cur=at;semua(true);lukisPustaka();}
  else{P.splice(+b.dataset.pusx,1);simpan();lukisPustaka();}});
M.addEventListener('dragover',function(ev){ev.preventDefault();});
/* butang Gambar di bar atas */
var bk=$('bImport')||document.querySelector('.top .in .btn');
var bG=document.createElement('button');bG.type='button';bG.className='btn';bG.id='bGambar';bG.title='Pustaka gambar';
bG.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5.2-5.2L6 20"/></svg><span class="tx">Gambar</span>';
var bImp=[].filter.call(document.querySelectorAll('.top .btn'),function(x){return /Import/.test(x.textContent);})[0];
if(bImp)bImp.parentNode.insertBefore(bG,bImp.nextSibling);
bG.addEventListener('click',bukaPustaka);
/* ---------- penempatan: pengurai arahan + AI ---------- */
var KP={kanan:'kanan',kiri:'kiri',latar:'latar',belakang:'latar',sudut:'sudut',kecil:'sudut',polaroid:'sudut',penuh:'penuh',seluruh:'penuh',right:'kanan',left:'kiri',background:'latar',corner:'sudut',full:'penuh'};
function urai(q){var out=[],bad=[];String(q).split(/[;\n]+|\.\s+|,\s*(?=gambar|foto|imej|image|picture)/i).forEach(function(c){c=c.trim();if(!c)return;
  var g=c.match(/(?:gambar|foto|imej|image|picture)\s*(?:no\.?|nombor|#)?\s*(\d+)/i),sl=c.match(/(?:slaid|slide)\s*(?:no\.?|nombor|#)?\s*(\d+|ini|semasa)/i);
  var p='kanan';Object.keys(KP).some(function(k){if(new RegExp('\\b'+k).test(c.toLowerCase())){p=KP[k];return true;}});
  var kap=(c.match(/kapsyen\s*[:"“]\s*["“]?([^"”]+)["”]?/i)||[])[1]||'';
  if(!g||!sl){bad.push(c);return;}var n=/^\d+$/.test(sl[1])?+sl[1]:S.cur+1;
  out.push({gambar:+g[1],slaid:n,pos:p,kapsyen:kap.trim(),baharu:/selepas|baharu|after|new/i.test(c)&&p==='penuh'});});return {L:out,bad:bad};}
function laksana(L){var P=pustaka(),n=0,ins=[],err=[];
  L.forEach(function(x){var o=P[x.gambar-1],s=S.slaid[x.slaid-1];if(!o){err.push('Gambar '+x.gambar+' tiada dalam pustaka');return;}if(!s&&!(x.pos==='penuh')){err.push('Slaid '+x.slaid+' tiada');return;}
    if(x.pos==='penuh'){ins.push({at:Math.min(x.slaid,S.slaid.length),s:slaidGambar(o,x.kapsyen)});n++;return;}
    pasang(s,o,POS[x.pos]?x.pos:'kanan');if(x.kapsyen){if(NATIF[s.j])s.kap=x.kapsyen;else s.gb.kap=x.kapsyen;}
    if(!NATIF[s.j]&&x.fx!=null){s.gb.fx=x.fx;s.gb.fy=x.fy;}if(!NATIF[s.j]&&(x.fit==='contain'||x.fit==='cover'))s.gb.fit=x.fit;n++;});
  ins.sort(function(a,b){return b.at-a.at;}).forEach(function(x){S.slaid.splice(x.at,0,x.s);});
  semua(true);return {n:n,err:err};}
var ARAHAN_GB='Anda membantu meletak gambar ke dalam slaid pembentangan (Bahasa Melayu). Pengguna beri arahan di mana gambar patut diletak. Gambar yang dilampirkan mengikut turutan ialah gambar bernombor dalam senarai PUSTAKA.\n'+
 'Pulangkan JSON sahaja: {"letak":[{"gambar":1,"slaid":2,"pos":"kanan|kiri|latar|sudut|penuh","fit":"cover|contain","fx":50,"fy":50,"kapsyen":""}],"nota":""}\n'+
 'Peraturan: ikut arahan pengguna dengan tepat. "penuh" = slaid gambar baharu selepas slaid itu. fx/fy = titik fokus (0-100) pada subjek utama gambar supaya tidak terpotong. Kapsyen: pendek (maks 12 patah perkataan), Bahasa Melayu, huraikan HANYA apa yang jelas kelihatan dalam gambar dan berkait dengan tajuk slaid; JANGAN reka nama orang, tempat, angka atau fakta. Jika tidak pasti, kapsyen kosong. Jika arahan tidak jelas untuk sesuatu gambar, jangan letakkan dan terangkan dalam "nota".\n';
function ringkas(){return S.slaid.map(function(s,i){return (i+1)+'. ['+(JN[s.j]||s.j)+'] '+[s.k,s.t,s.e].filter(Boolean).join(' ').slice(0,90)+(gbOf(s)||s.img?' (sudah ada gambar)':'');}).join('\n');}
function kecilBlob(src){return new Promise(function(ok){var im=new Image();im.onload=function(){var k=Math.min(1,512/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){ok(b);},'image/jpeg',.8);};im.onerror=function(){ok(null);};im.src=src;});}
async function susun(q,msg){var P=pustaka();if(!P.length){msg('Pustaka gambar kosong. Muat naik gambar dahulu.','bad');return false;}
  var r=urai(q),kapAI=!$('pusKap')||$('pusKap').checked;try{if(typeof aiPasang==='function')aiPasang();}catch(x){}
  if(sampleFn){msg('AI sedang menyusun gambar…','');
    try{var nos=[];(q.match(/(?:gambar|foto|imej|image|picture)\s*(?:no\.?|nombor|#)?\s*(\d+)/gi)||[]).forEach(function(m){var n=+m.match(/\d+/)[0];if(P[n-1]&&nos.indexOf(n)<0)nos.push(n);});
      if(!nos.length)nos=P.map(function(_,i){return i+1;});nos=nos.slice(0,6);
      var imgs=(await Promise.all(nos.map(function(n){return kecilBlob(P[n-1].img);}))).filter(Boolean);
      var o=await sampleFn.json(ARAHAN_GB+(kapAI?'':'Jangan tulis kapsyen (biar kosong).\n')+'GAMBAR DILAMPIRKAN (turutan): '+nos.map(function(n){return 'gambar '+n+' ('+P[n-1].nama+')';}).join(', ')+'\nPUSTAKA: '+P.length+' gambar.\n\nSLAID:\n'+ringkas()+'\n\nARAHAN PENGGUNA: '+q,{images:imgs});
      var L=(o&&o.letak||[]).filter(function(x){return x&&x.gambar&&x.slaid;});
      if(L.length){var h=laksana(L);msg(h.n+' gambar disusun oleh AI.'+(o.nota?' '+o.nota:'')+(h.err.length?' Tidak dapat: '+h.err.join('; ')+'.':'')+' Tekan Undo jika mahu kembali.',h.n?'ok':'bad');return h.n>0;}
      if(o&&o.nota){msg(o.nota,'bad');return false;}}
    catch(x){/* jatuh ke pengurai tempatan */}}
  if(!r.L.length){msg('Arahan tidak difahami. Contoh: "gambar 2 di slaid 4 sebelah kanan".'+(sampleFn?'':' (AI belum disambung, jadi hanya arahan ringkas difahami.)'),'bad');return false;}
  var h=laksana(r.L);msg(h.n+' gambar diletak.'+(h.err.length?' Tidak dapat: '+h.err.join('; ')+'.':'')+(r.bad.length?' Tidak difahami: "'+r.bad.join('", "')+'".':'')+(sampleFn?'':' Kapsyen tidak ditulis kerana AI belum disambung; isi sendiri dalam tab Isi.')+' Tekan Undo jika mahu kembali.',h.n?'ok':'bad');return h.n>0;}
window.TS_SUSUNGB=susun;window.TS_URAI=urai;
$('pusGo').addEventListener('click',async function(){var q=$('pusQ').value.trim();if(!q)return;var b=this;b.disabled=true;
  var ok=await susun(q,function(m,c){$('pusMsg').textContent=m;$('pusMsg').className='pus-msg '+(c||'');stat(m,c);});b.disabled=false;lukisPustaka();});
/* bar AI: arahan tentang gambar dihala ke penyusun gambar */
var aiF=$('aiF2');if(aiF)aiF.addEventListener('submit',async function(ev){var q=$('aiQ').value.trim();if(!/(gambar|foto|imej|image|picture)\s*(no\.?|nombor|#)?\s*\d+/i.test(q)||!pustaka().length)return;
  ev.preventDefault();ev.stopImmediatePropagation();var ok=await susun(q,stat);if(ok)$('aiQ').value='';},true);
})();
