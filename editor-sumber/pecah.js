/* ===== KESAN PECAH: tetapan editor + contoh ===== */
(function(){
var PC={kaca:'Kaca berderai',cermin:'Cermin sinematik',kertas:'Kertas koyak',piksel:'Piksel hancur',kepingan:'Kepingan 3D melayang',debu:'Debu zarah'};
var PCD={kaca:'Retak dari titik ketikan, kemudian berderai jatuh',cermin:'Kilat putih, serpihan terbang ke arah penonton',kertas:'Slaid terkoyak dua dan jatuh',piksel:'Slaid hancur jadi blok piksel gaya 8-bit',kepingan:'Kepingan segi tiga terapung perlahan dalam 3D',debu:'Slaid larut menjadi debu yang ditiup angin'};
var BILA={buka:'Pembukaan sahaja',bahagian:'Setiap bahagian baharu',semua:'Setiap slaid'};
window.TS_PC=PC;
function pcDek(){var t=S.tetapan||{};return t.pecah||{j:'tiada',bila:'buka'};}
function pcUntuk(s,i){if(!s||s.j==='_papan'||i<1)return '';if(s.pc==='tiada')return '';if(s.pc&&PC[s.pc])return s.pc;
  var t=pcDek();if(!PC[t.j])return '';if(t.bila==='semua')return t.j;if(t.bila==='bahagian')return s.j==='tajuk'?t.j:'';return i===1?t.j:'';}
var sh0=slaidHtml;slaidHtml=function(s,i){var h=sh0(s,i),k=pcUntuk(s,i);return k?h.replace('<section','<section data-pc="'+k+'"'):h;};
/* bunyi dalam editor */
var pAC=null;function pcAC(){if(!pAC){try{pAC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(pAC&&pAC.state==='suspended')pAC.resume();return pAC;}
function pcDengar(j){var a=pcAC();if(!a||!PC[j])return;if(j==='kaca'||j==='cermin'){PCB(a,'retak');setTimeout(function(){PCB(a,j);},j==='cermin'?520:460);}else PCB(a,j);}
/* modal contoh */
var M=document.createElement('div');M.className='mdl';M.id='mPecah';M.hidden=true;
M.innerHTML='<div class="box lebar pc-mbox"><button class="btn kecil x0" type="button" data-tutup>Tutup</button><h3 style="margin:0 0 4px">Kesan pecah</h3><p class="pc-sub">Ketik satu kesan untuk lihat slaid anda pecah ke slaid seterusnya.</p>'+
  '<div class="pc-pv"><iframe id="pcF" sandbox="allow-scripts" tabindex="-1" title="Contoh kesan pecah"></iframe></div><div class="gm pc-pil" id="pcPil"></div><p class="pc-d" id="pcD"></p>'+
  '<div class="acts"><button class="btn" type="button" id="pcUlang">Main semula</button><button class="btn emas" type="button" id="pcGuna">Guna untuk dek</button></div></div>';
document.body.appendChild(M);
var pcJ='kaca',pcTm=null;
function pcSkala(){var v=M.querySelector('.pc-pv'),f=$('pcF');f.style.transform='scale('+(v.clientWidth/1280)+')';}
function pcMain(j){pcJ=j;$('pcPil').innerHTML=Object.keys(PC).map(function(k){return '<button type="button" data-pcj="'+k+'" class="'+(k===j?'on':'')+'">'+PC[k]+'</button>';}).join('');$('pcD').textContent=PCD[j];
  var cur=S.cur||0,L=S.slaid,a=L[cur]||L[0],b=L[cur+1]||L[cur-1]||a,sL=S.slaid,sT=S.tetapan,sC=S.cur,h;
  S.slaid=[JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b))];S.slaid[1].pc=j;S.tetapan=Object.assign({},sT||{},{sfx:false,muzik:'tiada',pecah:{j:'tiada',bila:'buka'}});S.cur=0;
  try{h=dokumen({mula:0,tanpaNav:true});}finally{S.slaid=sL;S.tetapan=sT;S.cur=sC;}
  var f=$('pcF');clearTimeout(pcTm);f.onload=function(){pcTm=setTimeout(function(){try{f.contentWindow.postMessage({tsKawal:'last'},'*');}catch(e){}pcDengar(j);},1100);};f.srcdoc=h;requestAnimationFrame(pcSkala);}
function bukaPc(j){buka('mPecah');pcMain(PC[j]?j:(PC[pcDek().j]?pcDek().j:'kaca'));}
M.addEventListener('click',function(e){var b=e.target.closest('[data-pcj]');if(b)pcMain(b.dataset.pcj);});
$('pcUlang').addEventListener('click',function(){pcMain(pcJ);});
$('pcGuna').addEventListener('click',function(){var t=S.tetapan=S.tetapan||{};t.pecah={j:pcJ,bila:(t.pecah&&t.pecah.bila)||'buka'};tutup('mPecah');tetapan();simpan();stat('Kesan '+PC[pcJ]+' dipakai: '+BILA[t.pecah.bila].toLowerCase()+'.','ok');});
addEventListener('resize',function(){if(!M.hidden)pcSkala();});
/* tab Templat: tetapan dek */
var tS=$('tSfx'),lab=tS&&tS.closest('label');
if(lab){var d=document.createElement('div');d.className='pc-set';d.innerHTML='<div class="fld"><span>Kesan pecah</span><div class="gm" id="tPc"></div></div><div class="fld"><span>Bila berlaku</span><div class="gm" id="tPcB"></div><small>Slaid sebelumnya pecah dan mendedahkan slaid baharu, dengan bunyi.</small></div><button class="btn kecil" type="button" id="bPcLihat">Lihat contoh kesan</button>';lab.parentNode.insertBefore(d,lab.nextSibling);}
var tet0=tetapan;tetapan=function(){tet0.apply(this,arguments);if(!$('tPc'))return;var t=pcDek();
  $('tPc').innerHTML='<button type="button" data-tpc="tiada" class="'+(PC[t.j]?'':'on')+'">Tiada</button>'+Object.keys(PC).map(function(k){return '<button type="button" data-tpc="'+k+'" class="'+(t.j===k?'on':'')+'">'+PC[k]+'</button>';}).join('');
  $('tPcB').innerHTML=Object.keys(BILA).map(function(k){return '<button type="button" data-tpcb="'+k+'" class="'+((t.bila||'buka')===k?'on':'')+'">'+BILA[k]+'</button>';}).join('');
  $('tPcB').closest('.fld').hidden=!PC[t.j];};
document.addEventListener('click',function(e){var b=e.target.closest('[data-tpc],[data-tpcb],#bPcLihat');if(!b)return;var t=S.tetapan=S.tetapan||{},p=t.pecah=Object.assign({j:'tiada',bila:'buka'},t.pecah||{});
  if(b.id==='bPcLihat'){bukaPc(p.j);return;}
  if(b.dataset.tpc){p.j=b.dataset.tpc;if(PC[p.j])pcDengar(p.j);}else p.bila=b.dataset.tpcb;tetapan();simpan();});
/* tab Gaya slaid: tetapan setiap slaid */
var bo0=borang;borang=function(){bo0.apply(this,arguments);var f=$('form'),s=S.slaid[S.cur];if(!f||!s||f.querySelector('.pc-fld'))return;
  var v=s.pc||'',d=document.createElement('div');d.className='fld g-gaya pc-fld';
  d.innerHTML='<span>Kesan pecah semasa masuk slaid ini</span><div class="gm" role="radiogroup"><button type="button" data-spc="" class="'+(v?'':'on')+'">Ikut tetapan dek</button><button type="button" data-spc="tiada" class="'+(v==='tiada'?'on':'')+'">Tiada</button>'+Object.keys(PC).map(function(k){return '<button type="button" data-spc="'+k+'" class="'+(v===k?'on':'')+'">'+PC[k]+'</button>';}).join('')+'</div><small>Slaid sebelumnya akan pecah apabila anda masuk ke slaid ini. <a href="#" data-pclihat>Lihat contoh</a></small>';
  var g=f.querySelectorAll('.g-gaya');var last=g[g.length-1];if(last)last.parentNode.insertBefore(d,last.nextSibling);else f.appendChild(d);};
$('form').addEventListener('click',function(e){var b=e.target.closest('[data-spc]');if(b){var s=S.slaid[S.cur];if(b.dataset.spc)s.pc=b.dataset.spc;else delete s.pc;borang();simpan();if(PC[b.dataset.spc])pcDengar(b.dataset.spc);return;}
  var l=e.target.closest('[data-pclihat]');if(l){e.preventDefault();bukaPc(S.slaid[S.cur].pc);}});
try{tetapan();}catch(e){}try{borang();}catch(e){}
window.TS_PCBUKA=bukaPc;window.TS_PCD=typeof PCD!=="undefined"?PCD:{};
})();
