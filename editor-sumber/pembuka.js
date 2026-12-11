/* ===== FASA 2: SKRIN PEMBUKA WOW + DEMO 30 SAAT ===== */
(function(){
var RB=window.TS_RB,docPilih=window.TS_DOCPILIH,gayakan=window.TS_GAYA,tetapanRB=window.TS_TRB,rbLabel=window.TS_RBLABEL;
var EN_=function(){try{return window.TS_BAHASA&&TS_BAHASA.kini()==='en';}catch(e){return false;}};
function T(ms,en){return EN_()?en:ms;}
var LOGO=(document.querySelector('.brand-lg')||{}).src||'';
var NOTA='# Taklimat Projek Bilik Darjah Pintar\nObjektif: meningkatkan penglibatan murid melalui teknologi.\n## Masalah semasa\n- Murid cepat hilang fokus\n- Bahan mengajar tidak interaktif\n- Guru sukar memantau kemajuan\n## Penyelesaian\n- Paparan interaktif di setiap kelas\n- Kuiz digital masa nyata\n- Laporan kemajuan automatik\n## Langkah pelaksanaan\n1. Kajian keperluan\n2. Projek rintis 3 kelas\n3. Latihan guru\n4. Perluasan ke semua kelas\n## Mesej utama\nTeknologi yang betul menjadikan setiap murid lebih bersedia.';
/* gabungan reka bentuk + tema yang dipamerkan (hanya yang wujud) */
function ada(r,t){return RBX[r]&&RB[t];}
var GAL=[['bento','korporat',1],['kacasp','keynote',0],['majalah','editorial',2],['pemuka','data',3],['taktikal','komando',1],['spatial','inovasi',0],['klasik','rasmi',2],['lipat','akademik',1]].filter(function(x){return ada(x[0],x[1]);});
var DEMO=[['bento','korporat',0,'Papan Bento'],['kacasp','keynote',1,'Kaca Spatial'],['majalah','editorial',3,'Majalah'],['pemuka','data',4,'Pemuka']].filter(function(x){return ada(x[0],x[1]);});
var LD=null;function L(){if(!LD){try{LD=dariTeks(NOTA,'Demo');}catch(e){LD=[];}}return LD;}
function doc(rbs,tema,i){try{return docPilih(rbs,tema,L(),i,true);}catch(e){return '';}}

/* ---------- markup ---------- */
var el=document.createElement('div');el.id='pembuka';el.className='pb';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','TigerSlide');
function lamaHtml(){return '<div class="pb-ppt"><h2>Taklimat Projek Bilik Darjah Pintar</h2><ul>'+
  '<li data-i="1">Objektif: meningkatkan penglibatan murid melalui teknologi</li><li data-i="2">Masalah semasa: murid cepat hilang fokus, bahan tidak interaktif</li>'+
  '<li data-i="3">Penyelesaian: paparan interaktif, kuiz digital masa nyata</li><li data-i="4">Langkah: kajian, projek rintis 3 kelas, latihan guru, perluasan</li></ul><small>1</small></div>';}
function bina(){
  var nR=Object.keys(RBX).length,nT=Object.keys(RB).length;
  el.innerHTML='<div class="pb-bg" aria-hidden="true"><i></i><i></i><i></i><b></b></div>'+
  '<div class="pb-intro" aria-hidden="true"><div class="pb-cahaya"></div><img class="pb-lg" src="'+LOGO+'" alt=""><div class="pb-garis"><i></i></div></div>'+
  '<section class="pb-hero">'+
    '<header class="pb-atas"><img class="pb-lg2" src="'+LOGO+'" alt="TigerSlide"><label class="pb-sb"><input type="checkbox" id="pbJangan"> '+T('Jangan tunjuk semasa dibuka','Don\'t show on open')+'</label><button type="button" class="pb-langkau" data-pb="tutup">'+T('Langkau','Skip')+' <kbd>Esc</kbd></button></header>'+
    '<div class="pb-kiri">'+
      '<span class="pb-kick">AI PRESENTATION CREATOR</span>'+
      '<h1>'+T('Bahan biasa masuk.<br><em>Pembentangan luar biasa</em> keluar.','Plain notes in.<br><em>Remarkable presentations</em> out.')+'</h1>'+
      '<p>'+T('Muat naik nota atau slaid lama, pilih reka bentuk, dan TigerSlide susun semula lengkap dengan gerakan, bunyi dan kesan peralihan.','Upload notes or old slides, pick a design, and TigerSlide rebuilds them with motion, sound and transitions.')+'</p>'+
      '<div class="pb-btn"><button type="button" class="pb-utama" data-pb="demo"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'+T('Cuba dalam 30 saat','Try it in 30 seconds')+'</button>'+
      '<button type="button" class="pb-dua" data-pb="mula">'+T('Mula dengan bahan saya','Start with my material')+'</button>'+
      '<button type="button" class="pb-tiga" data-pb="tutup" id="pbTeruskan">'+T('Teruskan dek saya','Continue my deck')+' →</button></div>'+
      '<ul class="pb-ciri"><li><b>'+nR+'</b>'+T('reka bentuk','designs')+'</li><li><b>'+nT+'</b>'+T('tema','themes')+'</li><li><b>6</b>'+T('kesan pecah','shatter effects')+'</li><li><b>BM · EN</b>'+T('dwibahasa','bilingual')+'</li></ul>'+
    '</div>'+
    '<div class="pb-kanan" aria-hidden="true"><div class="pb-tumpuk">'+[0,1,2].map(function(k){return '<div class="pb-kad" data-p="'+k+'"><div class="pb-sk"><iframe sandbox="allow-scripts" tabindex="-1"></iframe></div><span></span></div>';}).join('')+'</div></div>'+
  '</section>'+
  '<section class="pb-demo" hidden>'+
    '<header class="pb-d-atas"><img class="pb-lg3" src="'+LOGO+'" alt=""><div><b>'+T('Demo 30 saat','30-second demo')+'</b><span id="pbCap"></span></div><button type="button" class="pb-langkau" data-pb="tutup">'+T('Tutup','Close')+'</button></header>'+
    '<div class="pb-d-pentas"><div class="pb-sk2"><div class="pb-lama">'+lamaHtml()+'</div><div class="pb-imbas"></div><div class="pb-label" id="pbLbl"></div></div></div>'+
    '<div class="pb-d-bawah"><ol class="pb-langkah">'+
      ['Slaid lama|Old slide','TigerSlide membaca|TigerSlide reads','Reka bentuk baharu|New designs','Pilih & guna|Pick & use'].map(function(x,i){x=x.split('|');return '<li data-l="'+i+'"><i>'+(i+1)+'</i>'+T(x[0],x[1])+'</li>';}).join('')+
    '</ol><div class="pb-bar"><i id="pbBar"></i></div></div>'+
    '<div class="pb-akhir" hidden><h2>'+T('Itu sahaja. <em>Bahan anda, reka bentuk siap.</em>','That\'s it. <em>Your material, ready-made design.</em>')+'</h2>'+
      '<div class="pb-btn"><button type="button" class="pb-utama" data-pb="guna">'+T('Buka contoh ini dalam editor','Open this sample in the editor')+'</button><button type="button" class="pb-dua" data-pb="mula">'+T('Mula dengan bahan saya','Start with my material')+'</button><button type="button" class="pb-tiga" data-pb="ulang">↺ '+T('Tonton semula','Watch again')+'</button></div></div>'+
  '</section>';
  try{$('pbJangan').checked=localStorage.getItem('ts-pembuka')==='0';}catch(e){}
}
document.body.appendChild(el);

/* ---------- penskala 1280x720 ---------- */
function skala(){[].forEach.call(el.querySelectorAll('.pb-sk,.pb-sk2'),function(b){var w=b.clientWidth;if(w)b.style.setProperty('--k',(w/1280).toFixed(4));});}
addEventListener('resize',skala);

/* ---------- kad bertindan berputar di hero ---------- */
var gi=0,tGal=null;
function isiKad(k,c){var f=k.querySelector('iframe');f.classList.remove('on');f.onload=function(){f.classList.add('on');};f.srcdoc=doc(c[0],c[1],c[2]);
  k.querySelector('span').textContent=RBX[c[0]].n+' · '+RB[c[1]].n;}
function galeriMula(){var K=el.querySelectorAll('.pb-kad');if(!GAL.length)return;
  for(var n=0;n<3;n++)isiKad(K[n],GAL[(gi+n)%GAL.length]);gi=3;
  clearInterval(tGal);tGal=setInterval(function(){
    var K2=[].slice.call(el.querySelectorAll('.pb-kad'));
    K2.forEach(function(k){var p=+k.dataset.p;k.dataset.p=(p+2)%3;});/* depan → belakang */
    var bel=K2.filter(function(k){return k.dataset.p==='2';})[0];
    setTimeout(function(){isiKad(bel,GAL[gi%GAL.length]);gi++;},700);
  },4800);}
/* parallax tetikus */
el.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;el.style.setProperty('--mx',x.toFixed(3));el.style.setProperty('--my',y.toFixed(3));});

/* ---------- buka / tutup ---------- */
var PB={on:false};
function bukaPb(segera){bina();el.hidden=false;PB.on=true;document.documentElement.classList.add('pb-kunci');
  var adaDek=S.slaid.length&&!S.slaid.every(function(x){return /CONTOH/i.test(JSON.stringify(x));});
  el.classList.toggle('pb-ada-dek',!!adaDek);
  el.classList.remove('pb-sedia','pb-mod-demo');void el.offsetWidth;
  el.classList.add(segera?'pb-segera':'pb-mula');
  setTimeout(function(){el.classList.add('pb-sedia');skala();galeriMula();var b=el.querySelector(adaDek?'#pbTeruskan':'.pb-utama');if(b)b.focus({preventScroll:true});},segera?60:1900);}
function tutupPb(lepas){if(!PB.on)return;hentiDemo();clearInterval(tGal);el.classList.add('pb-keluar');
  setTimeout(function(){el.hidden=true;el.className='pb';el.innerHTML='';PB.on=false;document.documentElement.classList.remove('pb-kunci');if(lepas)lepas();},560);}
window.TS_PEMBUKA={buka:bukaPb,tutup:tutupPb,demo:function(){mulaDemo();}};

/* bukaMula asal (aliran Ajaib) tidak dibuka di atas skrin pembuka */
var bm0=bukaMula;bukaMula=function(){if(PB.on)return;bm0();};

/* ---------- DEMO 30 SAAT ---------- */
var D={t:[],fr:null};
function cap(t){var c=$('pbCap');if(c){c.classList.remove('on');void c.offsetWidth;c.textContent=t;c.classList.add('on');}}
function langkah(n){[].forEach.call(el.querySelectorAll('.pb-langkah li'),function(x){var l=+x.dataset.l;x.classList.toggle('on',l===n);x.classList.toggle('siap',l<n);});}
function jadual(ms,fn){D.t.push(setTimeout(fn,ms));}
function hentiDemo(){D.t.forEach(clearTimeout);D.t=[];}
function pecahLama(){var sk=el.querySelector('.pb-sk2'),lm=el.querySelector('.pb-lama');if(!lm)return;
  var C=6,R=4,html=lm.innerHTML,box=document.createElement('div');box.className='pb-serpih';
  for(var r=0;r<R;r++)for(var c=0;c<C;c++){var p=document.createElement('div'),x0=c/C*100,y0=r/R*100,x1=(c+1)/C*100,y1=(r+1)/R*100,j=function(){return (Math.random()*6-3).toFixed(1);};
    p.className='pb-kp';p.innerHTML=html;
    p.style.clipPath='polygon('+(x0+ +j())+'% '+(y0+ +j())+'%,'+(x1+ +j())+'% '+(y0+ +j())+'%,'+(x1+ +j())+'% '+(y1+ +j())+'%,'+(x0+ +j())+'% '+(y1+ +j())+'%)';
    var dx=(c-C/2+.5)*(60+Math.random()*90),dy=(r-R/2+.5)*(60+Math.random()*80)+120;
    p.style.setProperty('--dx',dx.toFixed(0)+'px');p.style.setProperty('--dy',dy.toFixed(0)+'px');p.style.setProperty('--dz',(200+Math.random()*500).toFixed(0)+'px');
    p.style.setProperty('--rx',(Math.random()*120-60).toFixed(0)+'deg');p.style.setProperty('--ry',(Math.random()*120-60).toFixed(0)+'deg');p.style.setProperty('--d',(Math.random()*.25).toFixed(2)+'s');
    box.appendChild(p);}
  lm.style.visibility='hidden';sk.appendChild(box);setTimeout(function(){box.classList.add('jalan');},30);setTimeout(function(){if(box.parentNode)box.remove();},2200);
  try{if(window.PCB)PCB('kaca',0);}catch(e){}}
function tunjuk(c){var sk=el.querySelector('.pb-sk2');if(!sk)return;var f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts');f.tabIndex=-1;f.className='pb-df';
  f.onload=function(){setTimeout(function(){f.classList.add('on');var lama=sk.querySelectorAll('.pb-df');[].forEach.call(lama,function(x){if(x!==f){x.classList.add('pergi');setTimeout(function(){x.remove();},700);}});},80);};
  f.srcdoc=doc(c[0],c[1],c[2]);sk.insertBefore(f,sk.querySelector('.pb-label'));
  var lb=$('pbLbl');if(lb){lb.classList.remove('on');void lb.offsetWidth;lb.innerHTML='<b>'+RBX[c[0]].n+'</b> · '+RB[c[1]].n;lb.classList.add('on');}}
function mulaDemo(){hentiDemo();clearInterval(tGal);el.classList.add('pb-mod-demo');
  var dm=el.querySelector('.pb-demo'),ak=el.querySelector('.pb-akhir');dm.hidden=false;ak.hidden=true;dm.classList.remove('tamat');
  var sk=el.querySelector('.pb-sk2');[].forEach.call(sk.querySelectorAll('.pb-df,.pb-serpih'),function(x){x.remove();});
  var lm=el.querySelector('.pb-lama');lm.style.visibility='';lm.className='pb-lama';[].forEach.call(lm.querySelectorAll('li'),function(x){x.classList.remove('baca');});
  var bar=$('pbBar');bar.style.transition='none';bar.style.width='0';void bar.offsetWidth;bar.style.transition='width 30s linear';bar.style.width='100%';
  setTimeout(skala,30);L();
  langkah(0);cap(T('Ini slaid biasa: tajuk dan poin bertitik.','A typical slide: a title and bullet points.'));
  jadual(2800,function(){langkah(1);cap(T('TigerSlide membaca tajuk, masalah, penyelesaian dan langkah…','TigerSlide reads the title, problems, solutions and steps…'));lm.classList.add('imbas');
    [].forEach.call(lm.querySelectorAll('li'),function(x,i){jadual(500+i*520,function(){x.classList.add('baca');});});});
  jadual(6200,function(){langkah(2);cap(T('…lalu menyusunnya semula dalam reka bentuk siap.','…then rebuilds it in a ready-made design.'));pecahLama();jadual(450,function(){tunjuk(DEMO[0]);});});
  var tt=[12000,17500,23000];
  DEMO.slice(1).forEach(function(c,i){jadual(tt[i],function(){
    cap([T('Tukar reka bentuk, isi kekal sama.','Switch design, same content.'),T('Setiap reka bentuk ada susun atur, gerakan dan bunyi sendiri.','Each design has its own layout, motion and sound.'),T('Semua ini dijana dari nota yang sama.','All of this from the same notes.')][i]);tunjuk(c);});});
  jadual(29600,function(){langkah(3);cap(T('Pilih reka bentuk, kemudian tayang atau kongsi pautan.','Pick a design, then present or share a link.'));dm.classList.add('tamat');ak.hidden=false;
    var b=ak.querySelector('.pb-utama');if(b)b.focus({preventScroll:true});});
}
function gunaContoh(){var c=DEMO[DEMO.length-1]||['bento','eksekutif'],sl=JSON.parse(JSON.stringify(L())),Dz=RB[c[1]];
  tutupPb(function(){try{gayakan(Dz,sl,0);
    var ganti=!S.slaid.length||S.slaid.every(function(x){return /CONTOH/i.test(JSON.stringify(x));});
    if(ganti){S.slaid=sl;S.cur=0;}else{var at=S.slaid.length;S.slaid=S.slaid.concat(sl);S.cur=at;}
    S.tetapan=Object.assign({},S.tetapan||{},tetapanRB(Dz,c[1],c[0]));tetapan();semua(true);try{rbLabel();}catch(e){}
    stat(T('Contoh dibuka dalam reka bentuk ','Sample opened in design ')+RBX[c[0]].n+(ganti?'.':T(' (ditambah di hujung dek anda).',' (added at the end of your deck).'))+T(' Cuba tukar reka bentuk atau tekan Tayang.',' Try another design or press Present.'),'ok');}catch(e){stat(String(e&&e.message||e),'bad');}});}

/* ---------- tindakan ---------- */
el.addEventListener('click',function(e){var b=e.target.closest('[data-pb]');if(!b)return;var a=b.dataset.pb;
  if(a==='tutup')tutupPb();else if(a==='demo'||a==='ulang')mulaDemo();else if(a==='mula')tutupPb(function(){bm0();});else if(a==='guna')gunaContoh();});
el.addEventListener('change',function(e){if(e.target.id==='pbJangan'){try{localStorage.setItem('ts-pembuka',e.target.checked?'0':'1');}catch(x){}}});
document.addEventListener('keydown',function(e){if(!PB.on)return;if(e.key==='Escape'){e.stopPropagation();tutupPb();}},true);

/* butang logo di bar atas = buka semula pembuka */
var br=document.querySelector('.brand');if(br){br.classList.add('pb-pencetus');br.setAttribute('role','button');br.tabIndex=0;br.title=T('Skrin pembuka & demo 30 saat','Welcome screen & 30-second demo');
  br.addEventListener('click',function(){bukaPb(true);});br.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();bukaPb(true);}});}

/* ---------- bila dibuka ---------- */
var q=location.search;
var tunjukPb=!/[?&](mula=1|kawal=|admin=1|tanpa-pembuka)/.test(q);
try{if(localStorage.getItem('ts-pembuka')==='0')tunjukPb=false;}catch(e){}
if(/[?&]pembuka=1/.test(q))tunjukPb=true;
if(tunjukPb)bukaPb(false);
})();
