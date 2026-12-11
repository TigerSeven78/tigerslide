/* ===== SENTUH + ALAT KAWALAN TELEFON (PeerJS) ===== */
(function(){
LIB.peer='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';
LIB.qr='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';
var URL_KAWAL='https://tigerseven78.github.io/tigerslide/editor/';
function pautan(kod){var b=/^https?:$/.test(location.protocol)?location.origin+location.pathname:URL_KAWAL;return b+'?kawal='+kod;}
/* --- leret pada pentas editor (telefon / iPad) --- */
var sx=null,pvBox=$('pv').parentNode;
pvBox.addEventListener('touchstart',function(e){var t=e.touches[0];sx=[t.clientX,t.clientY];},{passive:true});
pvBox.addEventListener('touchend',function(e){if(!sx)return;var t=e.changedTouches[0],dx=t.clientX-sx[0],dy=t.clientY-sx[1];sx=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){var j=S.cur+(dx<0?1:-1);if(j>=0&&j<S.slaid.length){S.cur=j;semua();try{navigator.vibrate&&navigator.vibrate(8);}catch(x){}}}},{passive:true});

/* --- skrin tayangan: butang Kawal dengan telefon --- */
var KW={peer:null,conns:[],kini:null};
var bK=document.createElement('button');bK.type='button';bK.className='btn kw-b';bK.id='bKawal';
bK.innerHTML='<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg><span>Kawal dengan telefon</span>';
var pn=document.createElement('div');pn.className='kw-p';pn.id='kwPanel';pn.hidden=true;
pn.innerHTML='<div class="kw-h"><b>Kawal dengan telefon</b><button type="button" class="ib" id="kwX" aria-label="Sembunyi"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
 '<div class="kw-qr" id="kwQr"></div><div class="kw-kod" id="kwKod">······</div><p class="kw-st" id="kwSt">Menyediakan…</p>'+
 '<p class="kw-n">Imbas kod QR dengan kamera telefon, atau buka pautan di bawah dan taip kod. Sesuai untuk TV tanpa skrin sentuh.</p><p class="kw-u" id="kwU"></p>';
$('show').appendChild(bK);$('show').appendChild(pn);
function kwSt(m,c){var e=$('kwSt');e.textContent=m;e.className='kw-st '+(c||'');}
function kwHantar(){KW.conns.forEach(function(c){try{if(c.open)c.send({kini:KW.kini});}catch(e){}});}
function kwTamat(){try{KW.peer&&KW.peer.destroy();}catch(e){}KW.peer=null;KW.conns=[];pn.hidden=true;}
async function kwMula(){
  pn.hidden=false;
  if(KW.peer&&!KW.peer.destroyed)return;
  if(typeof RTCPeerConnection==='undefined'){kwSt('Pelayar ini tidak menyokong sambungan terus. Buka TigerSlide di Chrome, Safari atau Edge.','bad');return;}
  kwSt('Menyediakan…','');
  try{var P=await pustaka('peer','Peer');var Q=await pustaka('qr','qrcode');}catch(e){kwSt('Perlukan internet untuk alat kawalan telefon.','bad');return;}
  var kod=String(Math.floor(100000+Math.random()*900000));
  try{KW.peer=new P('tslide-'+kod);}catch(e){kwSt('Tidak dapat bermula: '+e.message,'bad');return;}
  KW.peer.on('open',function(){
    var u=pautan(kod),q=Q(0,'M');q.addData(u);q.make();
    $('kwQr').innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true});
    $('kwKod').textContent=kod.slice(0,3)+' '+kod.slice(3);$('kwU').textContent=u.split('?')[0];
    kwSt('Menunggu telefon…','');
  });
  KW.peer.on('connection',function(c){
    KW.conns.push(c);
    c.on('open',function(){kwSt(KW.conns.filter(function(x){return x.open;}).length+' telefon disambung. Panel ini boleh disembunyikan.','ok');c.send({kini:KW.kini});setTimeout(function(){if(KW.conns.some(function(x){return x.open;}))pn.hidden=true;},2500);});
    c.on('data',function(d){if(!d)return;var w=$('showF').contentWindow;try{if(d.cmd!=null)w.postMessage({tsKawal:d.cmd},'*');else if(d.pad)w.postMessage({tsPad:d.pad},'*');else if(d.klik)w.postMessage({tsKlik:1},'*');else if(d.tengah)w.postMessage({tsTengah:1},'*');}catch(e){}});
    c.on('close',function(){KW.conns=KW.conns.filter(function(x){return x!==c;});pn.hidden=false;kwSt('Telefon terputus. Imbas semula untuk sambung.','bad');});
  });
  KW.peer.on('error',function(e){var t=e&&e.type;kwSt(t==='network'||t==='server-error'||t==='socket-error'?'Tiada sambungan ke pelayan perantara. Semak internet.':(t==='browser-incompatible'?'Sambungan terus disekat di sini. Buka TigerSlide dari laman GitHub.':'Ralat: '+(t||e)),'bad');});
}
bK.addEventListener('click',function(){pn.hidden&&KW.peer?pn.hidden=false:kwMula();});
$('kwX').addEventListener('click',function(){pn.hidden=true;try{$('showF').focus();}catch(e){}});
$('bTutupTayang').addEventListener('click',kwTamat);
var tt0=tutupTayang;tutupTayang=function(){tt0();kwTamat();};
addEventListener('message',function(e){var d=e.data;if(d&&d.tsKini!=null&&e.source===$('showF').contentWindow){KW.kini={i:d.tsKini,n:d.tsJum,t:d.tsTajuk||''};kwHantar();}});

/* --- mod alat kawalan (telefon) : ?kawal=123456 --- */
var m=location.search.match(/[?&]kawal=?(\d{6})?/);
if(!m)return;
document.documentElement.classList.add('mod-kawal');
var R=document.createElement('div');R.id='remote';
R.innerHTML='<header><i class="lg"></i><div><b>TigerSlide</b><span>Alat kawalan</span></div><em id="rSt">Menyambung…</em></header>'+
 '<form id="rForm" hidden><label for="rKod">Kod pada skrin TV</label><input id="rKod" inputmode="numeric" maxlength="7" placeholder="123 456" autocomplete="off"><button class="btn emas" type="submit">Sambung</button></form>'+
 '<section id="rKini"><div class="rn"><b id="rI">–</b><span id="rN"></span></div><p id="rT">Menunggu tayangan…</p></section>'+
 '<div class="rmod" role="tablist"><button type="button" data-m="btn" aria-selected="true">Butang</button><button type="button" data-m="pad" aria-selected="false">Pad sentuh</button></div>'+
 '<div class="rtp" id="rTp" hidden><div class="tp" id="tp"><span>Gerakkan jari untuk gerak penunjuk di TV.<br>Ketik sekali untuk klik.</span></div>'+
 '<div class="tpb"><button type="button" id="tpPrev" aria-label="Slaid sebelum">‹</button><button type="button" id="tpKlik" class="ut">Klik</button><button type="button" id="tpTengah">Tengah</button><button type="button" id="tpNext" aria-label="Seterusnya">›</button></div></div>'+
 '<div class="rpad" id="rPad"><button type="button" data-c="prev" aria-label="Slaid sebelum"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><span>Undur</span></button>'+
 '<button type="button" data-c="next" class="ut" aria-label="Seterusnya"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg><span>Seterusnya</span></button></div>'+
 '<nav class="rx"><button type="button" data-c="first">Mula</button><button type="button" data-c="peta">Peta slaid</button><button type="button" data-c="last">Akhir</button></nav>'+
 '<p class="rnote">Leret kiri atau kanan di mana-mana untuk tukar slaid.</p>';
document.body.appendChild(R);
var conn=null,peer=null;
function rSt(t,c){var e=$('rSt');e.textContent=t;e.className=c||'';}
function hantar(c){if(conn&&conn.open){conn.send({cmd:c});try{navigator.vibrate&&navigator.vibrate(12);}catch(e){}}else rSt('Belum disambung','bad');}
R.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(b)hantar(b.dataset.c);});
function hantarX(o){if(conn&&conn.open)conn.send(o);}
function mod(m){R.dataset.mod=m;[].forEach.call(R.querySelectorAll('[data-m]'),function(b){b.setAttribute('aria-selected',String(b.dataset.m===m));});$('rTp').hidden=m!=='pad';$('rPad').hidden=m==='pad';R.querySelector('.rx').hidden=m==='pad';R.querySelector('.rnote').hidden=m==='pad';try{localStorage.setItem('ts-kawal-mod',m);}catch(e){}}
R.querySelector('.rmod').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(b)mod(b.dataset.m);});
var tp=$('tp'),tl=null,t0=0,jj=0,qx=0,qy=0,raf=0;
function hantarPad(){raf=0;if(qx||qy){hantarX({pad:[Math.round(qx),Math.round(qy)]});qx=qy=0;}}
tp.addEventListener('touchstart',function(e){e.preventDefault();var t=e.touches[0];tl=[t.clientX,t.clientY];t0=Date.now();jj=0;},{passive:false});
tp.addEventListener('touchmove',function(e){e.preventDefault();if(!tl)return;var t=e.touches[0],dx=t.clientX-tl[0],dy=t.clientY-tl[1];tl=[t.clientX,t.clientY];jj+=Math.abs(dx)+Math.abs(dy);
  var v=Math.hypot(dx,dy),k=v>12?4.2:(v>5?2.8:1.8);qx+=dx*k;qy+=dy*k;if(!raf)raf=requestAnimationFrame(hantarPad);},{passive:false});
tp.addEventListener('touchend',function(e){e.preventDefault();if(tl&&jj<10&&Date.now()-t0<300){hantarX({klik:1});try{navigator.vibrate&&navigator.vibrate(15);}catch(x){}}tl=null;},{passive:false});
/* tetikus di komputer/tablet (untuk uji) */
var md=null;tp.addEventListener('mousedown',function(e){md=[e.clientX,e.clientY];jj=0;});addEventListener('mouseup',function(){md=null;});
tp.addEventListener('mousemove',function(e){if(!md)return;var dx=e.clientX-md[0],dy=e.clientY-md[1];md=[e.clientX,e.clientY];jj+=Math.abs(dx)+Math.abs(dy);qx+=dx*2.5;qy+=dy*2.5;if(!raf)raf=requestAnimationFrame(hantarPad);});
tp.addEventListener('click',function(){if(jj<6)hantarX({klik:1});});
$('tpKlik').addEventListener('click',function(){hantarX({klik:1});try{navigator.vibrate&&navigator.vibrate(15);}catch(x){}});
$('tpTengah').addEventListener('click',function(){hantarX({tengah:1});});
$('tpPrev').addEventListener('click',function(){hantar('prev');});$('tpNext').addEventListener('click',function(){hantar('next');});
try{mod(localStorage.getItem('ts-kawal-mod')||'btn');}catch(e){mod('btn');}
var rx=null;R.addEventListener('touchstart',function(e){var t=e.touches[0];rx=[t.clientX,t.clientY];},{passive:true});
R.addEventListener('touchend',function(e){if(!rx||e.target.closest('button,input,#tp'))return;var t=e.changedTouches[0],dx=t.clientX-rx[0];if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(t.clientY-rx[1]))hantar(dx<0?'next':'prev');rx=null;},{passive:true});
async function sambung(kod){
  $('rForm').hidden=true;rSt('Menyambung…','');
  try{var P=await pustaka('peer','Peer');}catch(e){rSt('Perlukan internet','bad');$('rForm').hidden=false;return;}
  try{peer&&peer.destroy();}catch(e){}
  peer=new P();
  peer.on('open',function(){conn=peer.connect('tslide-'+kod,{reliable:true});
    conn.on('open',function(){rSt('Disambung','ok');try{navigator.wakeLock&&navigator.wakeLock.request('screen');}catch(e){}});
    conn.on('data',function(d){if(d&&d.kini){$('rI').textContent=d.kini.i+1;$('rN').textContent='/ '+d.kini.n;$('rT').textContent=d.kini.t||'Slaid '+(d.kini.i+1);}});
    conn.on('close',function(){rSt('Terputus','bad');$('rForm').hidden=false;});
  });
  peer.on('error',function(e){rSt(e&&e.type==='peer-unavailable'?'Kod tidak dijumpai. Semak skrin TV.':'Gagal menyambung','bad');$('rForm').hidden=false;});
}
$('rForm').addEventListener('submit',function(e){e.preventDefault();var k=$('rKod').value.replace(/\D/g,'');if(k.length===6)sambung(k);else rSt('Kod mesti 6 digit','bad');});
if(m[1])sambung(m[1]);else{$('rForm').hidden=false;rSt('Masukkan kod','');}
})();
