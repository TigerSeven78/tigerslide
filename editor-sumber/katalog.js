/* ===== KATALOG: semua pilihan TigerSlide dalam satu tempat, berkod, dengan pratonton hidup ===== */
(function(){
function e(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function RBm(){return window.TS_RB||{};}
function T(){return S.tetapan=S.tetapan||{};}
function cur(){return S.slaid[S.cur];}
var PCL=window.TS_PC||{},PCD=window.TS_PCD||{},POS=window.TS_GBPOS||{kanan:'Kanan',kiri:'Kiri',latar:'Latar',sudut:'Sudut'};
var LTD={perak:'Perak-putih lembut, asal templat',malam:'Navy gelap, sesuai mesej utama',fajar:'Hangat keemasan',teknologi:'Biru teknologi dengan grid'};
var BND={lembut:'Desir halus, tidak mengganggu',loceng:'Loceng emas untuk tajuk penting',dramatik:'Dentuman sinematik',imbas:'Bunyi imbasan digital',senyap:'Tiada bunyi'};
var GMD={naik:'Isi naik perlahan dari bawah',zum:'Zum masuk dari jauh',luncur:'Meluncur dari kiri',jatuh:'Jatuh lembut dari atas',pusing:'Kad berpusing masuk',kabur:'Kabur ke fokus',imbas:'Cahaya mengimbas isi',pantul:'Melantun masuk',putar:'Putar condong 3D'};
var MZD={tiada:'Tiada muzik latar',tenang:'Ambien lembut dan tenang',teknologi:'Ambien teknologi berdenyut'};
var GBD={kanan:'Slaid di kiri, gambar besar di kanan',kiri:'Gambar besar di kiri, slaid di kanan',latar:'Gambar jadi latar lembut di belakang isi',sudut:'Gambar kecil gaya polaroid di sudut'};
/* kategori: [id, label, huruf kod, senarai kunci, nama, huraian, jenis pratonton, skop] */
function KAT(){var RB=RBm();return [
 {id:'rb',n:'Reka bentuk',h:'R',k:RBXK.slice(),nm:function(k){return RBX[k].n;},d:function(k){return RBX[k].d||'';},pv:'doc',sk:'dek',kini:function(){return T().rbs||'klasik';}},
 {id:'tm',n:'Tema',h:'T',k:Object.keys(RB),nm:function(k){return RB[k].n;},d:function(k){return RB[k].d||'';},pv:'doc',sk:'dek',kini:function(){return T().reka;}},
 {id:'sa',n:'Susun atur',h:'S',k:Object.keys(JN),nm:function(k){return JN[k];},d:function(k){return SAD[k]||'';},pv:'doc',sk:'slaid',kini:function(){return cur()&&cur().j;}},
 {id:'gm',n:'Gerakan',h:'G',k:Object.keys(GM),nm:function(k){return GM[k];},d:function(k){return GMD[k]||'';},pv:'doc',sk:'slaid2',kini:function(){return cur()&&(cur().gm||'naik');}},
 {id:'lt',n:'Latar',h:'L',k:Object.keys(LT),nm:function(k){return LT[k];},d:function(k){return LTD[k]||'';},pv:'doc',sk:'slaid2',kini:function(){return cur()&&(cur().lt||'perak');},nota:'Latar dipakai pada reka bentuk Klasik. Reka bentuk lain ada latar sendiri.'},
 {id:'bn',n:'Bunyi slaid',h:'B',k:Object.keys(BN),nm:function(k){return BN[k];},d:function(k){return BND[k]||'';},pv:'bunyi',sk:'slaid2',kini:function(){return cur()&&(cur().bn||'lembut');}},
 {id:'mz',n:'Muzik latar',h:'M',k:Object.keys(MZ),z:0,nm:function(k){return MZ[k];},d:function(k){return MZD[k]||'';},pv:'muzik',sk:'dek',kini:function(){return T().muzik||'tiada';}},
 {id:'pc',n:'Kesan pecah',h:'P',k:['tiada'].concat(Object.keys(PCL)),z:0,nm:function(k){return k==='tiada'?'Tiada':PCL[k];},d:function(k){return k==='tiada'?'Peralihan biasa ikut reka bentuk':(PCD[k]||'');},pv:'pecah',sk:'dek2',kini:function(){var s=cur();return (s&&s.pc)||((T().pecah||{}).j)||'tiada';}},
 {id:'jn',n:'Jenama',h:'',k:[],pv:'ext',sk:'dek',nm:function(){return '';},d:function(){return '';},kini:function(){return '';}}];}
var SAD={tajuk:'Pembuka bab dengan tajuk besar',grid:'2 hingga 4 kad setara',skrin:'Tangkapan skrin + poin',mesej:'Satu mesej utama yang kuat',garis:'Fasa atau garis masa',orbit:'Hab di tengah dan pihak berkaitan',lapisan:'Hierarki berlapis',tangga:'Langkah proses berurutan',banding:'Sebelum lwn selepas',angka:'Statistik dengan sumber',gambar:'Gambar penuh dengan kapsyen',balik:'Kad yang dibalik semasa tayangan',akordion:'Soalan / perkara yang dibuka satu-satu',petikan:'Petikan dengan nama sumber',o3d:'Objek 3D yang berputar',video:'Klip video'};
function kod(c,i){if(!c.h)return '';return c.h+((c.z===0)?i:i+1);}
/* ---------- dokumen pratonton ---------- */
var gbUji=null;function gambarUji(){if(gbUji)return gbUji;var c=document.createElement('canvas');c.width=640;c.height=480;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,640,480);
  g.addColorStop(0,'#86b7e8');g.addColorStop(.55,'#f2c79a');g.addColorStop(1,'#e98a6b');x.fillStyle=g;x.fillRect(0,0,640,480);x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(470,140,58,0,7);x.fill();
  x.fillStyle='#2f4a6e';x.beginPath();x.moveTo(0,480);x.lineTo(0,330);x.lineTo(170,210);x.lineTo(300,330);x.lineTo(420,250);x.lineTo(640,400);x.lineTo(640,480);x.fill();return gbUji=c.toDataURL('image/jpeg',.8);}
function docUji(fs,ft){var sL=S.slaid,sT=S.tetapan,sC=S.cur,h,a=JSON.parse(JSON.stringify(cur()||baru('tajuk')));delete a._bb;
  S.slaid=[a];S.tetapan=Object.assign({},sT||{},{sfx:false,muzik:'tiada',pecah:{j:'tiada',bila:'buka'},bebas:false});S.cur=0;
  try{var r=fs&&fs(a);if(r)S.slaid=[r];if(ft)ft(S.tetapan);if(S.slaid[0])delete S.slaid[0].pc;h=dokumen({mula:0,tanpaNav:true,semua:true,auto:false});}finally{S.slaid=sL;S.tetapan=sT;S.cur=sC;}return h;}
function docFor(c,k){var RB=RBm();
  if(c.id==='rb')return docUji(null,function(t){t.rbs=k;});
  if(c.id==='tm')return docUji(function(a){if(window.TS_GAYA)TS_GAYA(RB[k],[a],0);},function(t){Object.assign(t,window.TS_TRB?TS_TRB(RB[k],k,t.rbs||'klasik'):{reka:k,tema:RB[k].tema});});
  if(c.id==='sa')return docUji(function(){var b=baru(k);if(k==='gambar'||k==='skrin'){b.img=b.img||gambarUji();b.iw=640;b.ih=480;}return b;});
  if(c.id==='gm')return docUji(function(a){a.gm=k;});
  if(c.id==='lt')return docUji(function(a){a.lt=k;},function(t){t.rbs='klasik';});
  if(c.id==='gb')return docUji(function(a){if(a.j==='gambar'||a.j==='skrin'){var b=baru('grid');a=b;}a.gb=Object.assign({img:gambarUji(),iw:640,ih:480,fit:'cover',fx:50,fy:50,kap:''},a.gb&&a.gb.img?a.gb:{},{pos:k});return a;});
  return '';}
/* ---------- guna ---------- */
function tukarSusun(s,j){if(!s||s.j===j)return s;var it=[];
  (s.it||[]).forEach(function(x){it.push({tg:x.tg||'',t:x.t||x.a||'',d:x.d||x.b||'',n:x.n||'',u:x.u||''});});
  (s.kad||[]).forEach(function(x){it.push({t:x.t||'',d:x.d||''});});
  (s.poin||[]).forEach(function(x){it.push({t:x.b||x.t||'',d:x.b?x.t:''});});
  var n,o={jenis:j,tajuk:s.t||'',emas:s.e||'',kicker:s.k||' ',lead:s.lead||'',item:it,kiri:s.kiri,kanan:s.kanan,petikan:s.q||s.lead||[s.t,s.e].join(' '),sumber:s.who||''};
  if(j==='gambar'||j==='balik'||j==='video'||j==='o3d'&&!it.length){n=baru(j);n.t=s.t||n.t;n.e=s.e||'';n.k=s.k||n.k;}
  else{try{n=dariStruktur(o,'',S.cur+1);}catch(x){n=null;}if(!n||n.j!==j){n=baru(j);n.t=s.t||n.t;n.e=s.e||'';n.k=s.k||n.k;}}
  delete n.imp;['id','gm','lt','bn','pc','rbs','tm','nota'].forEach(function(f){if(s[f]!=null)n[f]=s[f];});
  var im=s.gb&&s.gb.img?s.gb:(s.img?{img:s.img,iw:s.iw,ih:s.ih}:null);
  if(im){if(j==='gambar'||j==='skrin'){n.img=im.img;n.iw=im.iw;n.ih=im.ih;}else n.gb=Object.assign({pos:'kanan',fit:'cover',fx:50,fy:50,kap:''},s.gb||{},{img:im.img,iw:im.iw,ih:im.ih});}
  if(j==='gambar'&&s.gb&&s.gb.kap)n.kap=s.gb.kap;return n;}
window.TS_TUKARSUSUN=tukarSusun;
function guna(c,k,semuaSlaid,tambah){var t=T(),s=cur(),RB=RBm(),m='';
  if(c.id==='sa'&&(tambah||!s)){S.slaid.splice(S.cur+1,0,baru(k));S.cur=S.slaid.length===1?0:S.cur+1;semua(true);stat('Slaid '+(S.cur+1)+' ('+JN[k]+') ditambah. Isi teks dalam panel kanan.','ok');return 'Slaid '+JN[k]+' ditambah sebagai slaid '+(S.cur+1)+'.';}
  if(c.id==='rb'){t.rbs=k;if(k==='kanvas'&&t.bebas)t.bebas=false;tetapan();semua(true);if(window.TS_RBLABEL)try{TS_RBLABEL();}catch(x){}m='Reka bentuk '+RBX[k].n+' dipakai.';}
  else if(c.id==='tm'){if(window.TS_PAKAI)TS_PAKAI(k,t.rbs||'klasik');m='Tema '+RB[k].n+' dipakai.';}
  else if(c.id==='sa'){if(!s)return;S.slaid[S.cur]=tukarSusun(s,k);semua(true);m='Slaid '+(S.cur+1)+' kini '+JN[k]+'. Semak isi dalam tab Isi.';}
  else if(c.id==='gm'||c.id==='lt'||c.id==='bn'){var L=semuaSlaid?S.slaid:[s];L.forEach(function(x){if(x)x[c.id]=k;});semua(true);m=c.n+' '+c.nm(k)+' dipakai pada '+(semuaSlaid?'semua slaid':'slaid '+(S.cur+1))+'.';}
  else if(c.id==='mz'){t.muzik=k;tetapan();simpan();m='Muzik latar: '+MZ[k]+'.';}
  else if(c.id==='pc'){if(semuaSlaid){t.pecah={j:k,bila:(t.pecah&&t.pecah.bila)||'buka'};}else if(s){s.pc=k;}tetapan();semua(true);m='Kesan pecah '+c.nm(k)+(semuaSlaid?' untuk dek.':' pada slaid '+(S.cur+1)+'.');}
  else if(c.id==='gb'){if(!s)return;if(!(s.gb&&s.gb.img)){if(window.TS_PUSTAKA)TS_PUSTAKA();m='Pilih gambar dahulu, kemudian pilih kedudukan.';}else{s.gb.pos=k;semua(true);m='Gambar kini '+POS[k].toLowerCase()+'.';}}
  if(m)stat(m,'ok');return m;}
/* ---------- modal ---------- */
var M=document.createElement('div');M.className='mdl';M.id='mKatalog';M.hidden=true;
M.innerHTML='<div class="box lebar kt-box" role="dialog" aria-modal="true" aria-labelledby="ktT">'+
 '<div class="kt-hd"><div><h3 id="ktT">Gaya</h3><p>Satu tempat untuk semua rupa pembentangan: reka bentuk, tema, susun atur, gerakan, bunyi, kesan dan jenama. Ketik kad untuk pratonton, tekan Guna untuk pakai.</p></div>'+
 '<form class="kt-kod" id="ktKodF" autocomplete="off"><input id="ktKod" type="text" placeholder="Kod pantas, cth: R3 T2 G4" aria-label="Kod pantas"><button class="btn pri kecil" type="submit">Guna kod</button></form></div>'+
 '<div class="kt-tab" id="ktTab" role="tablist"></div><p class="kt-nota" id="ktNota"></p><div class="kt-ext" id="ktExt"></div><div class="kt-g" id="ktG"></div>'+
 '<div class="acts"><span class="kt-st" id="ktSt"></span><button class="btn" type="button" data-tutup>Tutup</button></div></div>';
document.body.appendChild(M);
var tabKini='rb',antri=[],tA;
function lukisTab(){$('ktTab').innerHTML=KAT().map(function(c){return '<button type="button" role="tab" data-kt="'+c.id+'" aria-selected="'+(c.id===tabKini)+'">'+(c.h?'<b>'+c.h+'</b>':'')+c.n+(c.k.length?'<i>'+c.k.length+'</i>':'')+'</button>';}).join('');}
var EXT={rb:function(){return document.querySelector('.bb-w');},bn:function(){var x=$('tSfx');return x&&x.closest('label');},pc:function(){var x=$('tPcB');return x&&x.closest('.fld');},jn:function(){return $('jnW');}};
function ext(id){var box=$('ktExt');Object.keys(EXT).forEach(function(k){var n=EXT[k]();if(!n)return;var w=box.querySelector('[data-ext="'+k+'"]');if(!w){w=document.createElement('div');w.dataset.ext=k;box.appendChild(w);}if(n.parentNode!==w)w.appendChild(n);w.hidden=k!==id;});
  var n=EXT[id]&&EXT[id]();box.hidden=!n||n.hidden;}
function lukis(){var c=KAT().filter(function(x){return x.id===tabKini;})[0],kn=c.kini(),s=cur();lukisTab();
  var nota=c.nota||'';if(c.id==='gb'&&!(s&&s.gb&&s.gb.img))nota='Slaid ini belum ada gambar. Pratonton guna gambar contoh. Tambah gambar dahulu melalui butang Gambar atau seret gambar ke slaid.';
  if(c.id==='gb'&&s&&(s.j==='gambar'||s.j==='skrin'))nota='Susun atur '+JN[s.j]+' sudah ada ruang gambar sendiri. Kedudukan ini untuk susun atur lain.';
  if(c.sk==='slaid'||c.sk==='slaid2')nota=(nota?nota+' ':'')+'Dipakai pada slaid '+(S.cur+1)+(c.sk==='slaid2'?', atau semua slaid sekali gus.':'.');
  $('ktNota').textContent=nota;ext(c.id);
  $('ktG').className='kt-g kt-'+c.pv;$('ktG').hidden=c.pv==='ext';
  $('ktG').innerHTML=c.k.map(function(k,i){var on=k===kn,pv='';
    if(c.pv==='doc')pv='<div class="kt-pv"><iframe tabindex="-1" title="" loading="lazy" sandbox="allow-scripts allow-same-origin"></iframe><span class="kt-ld"></span></div>';
    else if(c.pv==='bunyi'||c.pv==='muzik')pv='<div class="kt-pv kt-snd"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>';
    else if(c.pv==='pecah')pv='<div class="kt-pv kt-pc kt-pc-'+k+'"><span></span></div>';
    var btn=c.id==='sa'?'<button type="button" class="btn kecil pri" data-ktg="3">Tambah slaid baharu</button>'+(s?'<button type="button" class="btn kecil" data-ktg="1">Tukar slaid ini</button>':''):c.sk==='slaid2'?'<button type="button" class="btn kecil pri" data-ktg="1">Slaid ini</button><button type="button" class="btn kecil" data-ktg="2">Semua slaid</button>':
      c.sk==='dek2'?'<button type="button" class="btn kecil pri" data-ktg="2">Untuk dek</button><button type="button" class="btn kecil" data-ktg="1">Slaid ini</button>':
      '<button type="button" class="btn kecil pri" data-ktg="1">Guna</button>';
    if(c.pv==='bunyi'||c.pv==='muzik')btn='<button type="button" class="btn kecil" data-ktd="1">Dengar</button>'+btn;
    if(c.pv==='pecah'&&k!=='tiada')btn='<button type="button" class="btn kecil" data-ktd="1">Main contoh</button>'+btn;
    return '<div class="kt-k'+(on?' on':'')+'" data-k="'+k+'">'+pv+'<div class="kt-tx"><div class="kt-n"><b class="kt-c">'+kod(c,i)+'</b><span>'+e(c.nm(k))+'</span>'+(on?'<em>Dipakai</em>':'')+'</div><p>'+e(c.d(k))+'</p><div class="kt-b">'+btn+'</div></div></div>';}).join('');
  antri=[];clearTimeout(tA);if(c.pv==='doc'){[].forEach.call($('ktG').querySelectorAll('.kt-k'),function(el){antri.push(el);});isi();}}
function isi(){var c=KAT().filter(function(x){return x.id===tabKini;})[0];var el=antri.shift();if(!el||M.hidden)return;var f=el.querySelector('iframe');
  try{f.srcdoc=docFor(c,el.dataset.k);}catch(x){}skala(el);f.onload=function(){el.classList.add('siap');};tA=setTimeout(isi,140);}
function skala(el){var p=el.querySelector('.kt-pv'),f=p&&p.querySelector('iframe');if(f)f.style.transform='scale('+(p.clientWidth/1280)+')';}
addEventListener('resize',function(){if(!M.hidden)[].forEach.call($('ktG').querySelectorAll('.kt-k'),skala);});
function bukaKatalog(t){if(t)tabKini=t;buka('mKatalog');lukis();$('ktSt').textContent='';}
window.TS_KATALOG=bukaKatalog;
$('ktTab').addEventListener('click',function(ev){var b=ev.target.closest('[data-kt]');if(!b)return;tabKini=b.dataset.kt;lukis();$('ktG').scrollTop=0;});
/* tuding = main semula pratonton */
var tH;$('ktG').addEventListener('mouseover',function(ev){var el=ev.target.closest('.kt-k');if(!el||el._h)return;el._h=1;var f=el.querySelector('iframe');if(f&&el.classList.contains('siap')){clearTimeout(tH);tH=setTimeout(function(){var c=KAT().filter(function(x){return x.id===tabKini;})[0];try{f.srcdoc=docFor(c,el.dataset.k);}catch(x){}},120);}});
$('ktG').addEventListener('mouseout',function(ev){var el=ev.target.closest('.kt-k');if(el&&!el.contains(ev.relatedTarget))el._h=0;});
$('ktG').addEventListener('click',function(ev){var el=ev.target.closest('.kt-k');if(!el)return;var c=KAT().filter(function(x){return x.id===tabKini;})[0],k=el.dataset.k,b=ev.target.closest('[data-ktg],[data-ktd]');
  if(b&&b.dataset.ktd){if(c.pv==='bunyi')dengar(k);else if(c.pv==='muzik'){if(typeof dengarMz==='function')dengarMz(k);}else if(c.pv==='pecah'&&window.TS_PCBUKA)TS_PCBUKA(k);return;}
  if(b&&b.dataset.ktg){var m=guna(c,k,b.dataset.ktg==='2',b.dataset.ktg==='3');if(b.dataset.ktg==='3'){tutup('mKatalog');return;}$('ktSt').textContent=m||'';lukis();return;}
  if(c.pv==='bunyi'&&k!=='senyap')dengar(k);
  else if(c.pv==='doc'&&el.classList.contains('siap')){var f=el.querySelector('iframe');if(f)try{f.srcdoc=docFor(c,k);}catch(x){}}});
$('ktKodF').addEventListener('submit',function(ev){ev.preventDefault();var q=$('ktKod').value.toUpperCase(),C=KAT(),hasil=[],bad=[];
  (q.match(/[A-Z]\d+(\*)?/g)||[]).forEach(function(tk){var c=C.filter(function(x){return x.h===tk[0];})[0],n=parseInt(tk.slice(1),10);if(!c){bad.push(tk);return;}
    var i=c.z===0?n:n-1,k=c.k[i];if(!k){bad.push(tk);return;}var m=guna(c,k,/\*$/.test(tk)||c.sk==='dek2');if(m)hasil.push(tk+' '+c.nm(k));});
  $('ktSt').textContent=(hasil.length?'Dipakai: '+hasil.join(', ')+'. ':'')+(bad.length?'Kod tidak dikenali: '+bad.join(', '):'');lukis();});
/* butang di bar atas */
var bR=$('bReka'),bK=document.createElement('button');bK.type='button';bK.className='btn';bK.id='bKatalog';bK.title='Gaya: reka bentuk, tema, susun atur, gerakan, bunyi, kesan dan jenama (Ctrl+K)';
bK.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14z"/><path d="M7 8h0M17 8h0M7 12h0M17 12h0"/></svg><span class="tx">Gaya</span>';
if(bR){bR.parentNode.insertBefore(bK,bR.nextSibling);bR.hidden=true;}
bK.addEventListener('click',function(){bukaKatalog();});
document.addEventListener('keydown',function(ev){if(ev.key==='k'&&(ev.metaKey||ev.ctrlKey)&&!ev.shiftKey){ev.preventDefault();bukaKatalog();}});
})();
