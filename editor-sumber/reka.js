/* ===== REKA BENTUK SIAP PAKAI + ALIRAN AJAIB ===== */
(function(){
var RB={
 korporat:{n:'Korporat Eksekutif',g:'pro',d:'Putih, navy dan biru. Untuk pengurusan tertinggi dan mesyuarat rasmi.',tema:'kaca',muzik:'tiada',sfx:true,
   gm:{tajuk:'kabur',mesej:'kabur'},seq:['naik','kabur'],lt0:'perak',bn:{},bn0:'lembut',c:['#FFFFFF','#172438','#2563EB']},
 keynote:{n:'Keynote Sinematik',g:'pro',d:'Visual besar, teks minimum, kontras tinggi dan gerakan terkawal.',tema:'spatial',muzik:'tenang',sfx:true,
   gm:{tajuk:'zum',mesej:'kabur'},seq:['kabur','zum','naik'],lt0:'malam',bn:{tajuk:'dramatik'},bn0:'lembut',c:['#0B0F19','#F5F7FB','#7AA7FF']},
 inovasi:{n:'Teknologi & Inovasi',g:'pro',d:'Gelap dan tepat. Untuk seni bina sistem dan demonstrasi produk.',tema:'spatial',muzik:'teknologi',sfx:true,
   gm:{tajuk:'imbas',mesej:'imbas'},seq:['luncur','naik','imbas'],lt0:'malam',bn:{tajuk:'imbas'},bn0:'imbas',c:['#0E1525','#EAF1FB','#38BDF8']},
 rasmi:{n:'Kerajaan & Rasmi',g:'pro',d:'Formal, jelas dan berstruktur. Tanpa bunyi. Untuk pembentangan rasmi.',tema:'kaca',muzik:'tiada',sfx:false,
   gm:{},seq:['naik','kabur'],lt0:'perak',bn:{},bn0:'senyap',c:['#FFFFFF','#1E3A5F','#9A6B1F']},
 data:{n:'Kecerdasan Data',g:'pro',d:'Fokus statistik, analisis dan perbandingan. Angka sejajar dan mudah dibaca.',tema:'kaca',muzik:'tiada',sfx:true,
   gm:{angka:'naik'},seq:['naik','luncur'],lt0:'perak',bn:{},bn0:'lembut',c:['#FFFFFF','#0F172A','#0284C7']},
 komando:{n:'Komando Strategik',g:'pro',d:'Pengurusan operasi, status dan maklumat strategik. Gelap dengan aksen amber.',tema:'spatial',muzik:'teknologi',sfx:true,
   gm:{tajuk:'imbas'},seq:['luncur','imbas','naik'],lt0:'malam',bn:{tajuk:'imbas'},bn0:'imbas',c:['#0D141F','#E8EDF3','#F59E0B']},
 editorial:{n:'Editorial Mewah',g:'pro',d:'Tipografi serif elegan, ruang putih luas dan susunan editorial.',tema:'aurora',muzik:'tenang',sfx:true,
   gm:{tajuk:'kabur',petikan:'kabur'},seq:['kabur','naik'],lt0:'perak',bn:{},bn0:'lembut',c:['#FBF8F3','#1C1917','#8C6A3F']},
 bisnes:{n:'Bisnes & Pelaburan',g:'pro',d:'Yakin dan bersih. Untuk strategi perniagaan, cadangan projek dan pelaburan.',tema:'kaca',muzik:'tiada',sfx:true,
   gm:{tajuk:'naik'},seq:['naik','luncur','kabur'],lt0:'perak',bn:{},bn0:'lembut',c:['#FFFFFF','#0B3B2E','#0F8A5F']},
 akademik:{n:'Akademik & Penyelidikan',g:'pro',d:'Untuk kajian, metodologi dan dapatan. Tajuk serif, isi jelas.',tema:'kaca',muzik:'tiada',sfx:false,
   gm:{},seq:['naik','kabur'],lt0:'perak',bn:{},bn0:'senyap',c:['#FDFDFB','#1F2A44','#4338CA']},
 eksekutif:{g:'eks',n:'Eksekutif Kaca',d:'Tenang dan berwibawa. Untuk taklimat pengurusan.',tema:'kaca',muzik:'tenang',sfx:true,
   gm:{tajuk:'kabur',mesej:'imbas',grid:'naik',orbit:'zum',o3d:'zum',banding:'luncur',petikan:'kabur'},seq:['naik','luncur','kabur','zum'],
   lt:{mesej:'malam',orbit:'malam',o3d:'malam'},lt0:'perak',bn:{tajuk:'loceng',mesej:'loceng'},bn0:'lembut',c:['#eef2f8','#0B2463','#C9A35A']},
 sinematik:{g:'eks',n:'Sinematik Malam',d:'Gelap dan dramatik. Hebat di skrin besar dan dewan.',tema:'spatial',muzik:'teknologi',sfx:true,
   gm:{tajuk:'zum',mesej:'imbas',o3d:'zum',angka:'pantul'},seq:['zum','imbas','putar','kabur','luncur'],lt0:'malam',bn:{tajuk:'dramatik',mesej:'dramatik'},bn0:'imbas',c:['#0a1433','#3d6fe0','#9fc0ff']},
 cerah:{g:'eks',n:'Cerah Lembut',d:'Latar putih susu, biru langit dan pic lembut. Terang dan tenang, sesuai untuk semua reka bentuk.',tema:'aurora',muzik:'tenang',sfx:true,
   gm:{tajuk:'kabur',petikan:'kabur'},seq:['naik','kabur','zum','luncur'],lt0:'perak',bn:{tajuk:'loceng'},bn0:'lembut',c:['#fbfaf6','#bfdcf5','#f6c9b4']},
 aurora:{g:'eks',n:'Aurora Lembut',d:'Cerah, pastel dan mesra. Untuk latihan dan sekolah.',tema:'aurora',muzik:'tenang',sfx:true,
   gm:{tajuk:'naik',petikan:'kabur'},seq:['naik','pantul','kabur','luncur'],lt0:'perak',bn:{tajuk:'loceng'},bn0:'lembut',c:['#fbf3ea','#f2a97e','#8fb2f0']},
 teknologi:{g:'eks',n:'Imbasan Teknologi',d:'Garis imbasan dan grid. Untuk sistem, produk digital dan data.',tema:'kaca',muzik:'teknologi',sfx:true,
   gm:{tajuk:'imbas',mesej:'imbas'},seq:['imbas','luncur','putar','zum'],lt0:'teknologi',lt:{mesej:'malam'},bn:{tajuk:'dramatik'},bn0:'imbas',c:['#e8f0fb','#0b3a7a','#2bb3e0']},
 emas:{g:'eks',n:'Pentas Emas',d:'Meriah dan bertenaga. Untuk majlis, anugerah dan pelancaran.',tema:'kaca',muzik:'tenang',sfx:true,
   gm:{tajuk:'jatuh',angka:'pantul',mesej:'zum'},seq:['jatuh','pusing','pantul','zum'],lt0:'fajar',lt:{mesej:'malam'},bn:{mesej:'dramatik',tajuk:'dramatik'},bn0:'loceng',c:['#fbf2de','#0B2463','#d9a440']},
 formal:{g:'eks',n:'Formal Senyap',d:'Gerakan halus, tanpa bunyi. Untuk mesyuarat rasmi.',tema:'kaca',muzik:'tiada',sfx:false,
   gm:{},seq:['naik','kabur'],lt0:'perak',bn:{},bn0:'senyap',c:['#f6f7f9','#1d2a44','#8a95ab']}
};
var RBK=Object.keys(RB);window.TS_RB=RB;
function gayakan(D,L,mula){var prev=mula>0&&L[mula-1]?L[mula-1].gm:null,k=0;
  for(var i=mula||0;i<L.length;i++){var s=L[i],g=D.gm[s.j];
    if(!g||g===prev){g=D.seq[k%D.seq.length];k++;if(g===prev){g=D.seq[k%D.seq.length];k++;}}
    s.gm=g;prev=g;s.lt=(D.lt&&D.lt[s.j])||D.lt0;s.bn=D.bn[s.j]||D.bn0;}
}
function tetapanRB(D,id,rbs){var o={tema:D.tema,muzik:D.muzik,sfx:D.sfx,reka:id};if(rbs)o.rbs=rbs;return o;}
function pakai(id,rbs){var D=RB[id];S.tetapan=Object.assign({},S.tetapan||{},tetapanRB(D,id,rbs||(S.tetapan&&S.tetapan.rbs)||'klasik'));gayakan(D,S.slaid,0);tetapan();semua(true);rbLabel();}
/* slaid baharu ikut tema semasa */
var baru0=baru;
baru=function(j){var o=baru0(j),id=S.tetapan&&S.tetapan.reka;if(id&&RB[id]){var D=RB[id];o.gm=D.gm[j]||D.seq[Math.floor(Math.random()*D.seq.length)];o.lt=(D.lt&&D.lt[j])||D.lt0;o.bn=D.bn[j]||D.bn0;}return o;};

/* --- pratonton hidup: dek pengguna dalam reka bentuk + tema --- */
function docPilih(rbs,id,L,i,auto){var D=RB[id],c=JSON.parse(JSON.stringify(L.slice(0,6)));gayakan(D,c,0);
  var sL=S.slaid,sT=S.tetapan,sC=S.cur,h;S.slaid=c;S.tetapan=Object.assign({},sT||{},tetapanRB(D,id,rbs),{sfx:false,muzik:'tiada',bebas:false});S.cur=0;
  try{h=dokumen({mula:Math.min(i,c.length-1),tanpaNav:true,semua:!auto,auto:auto});}finally{S.slaid=sL;S.tetapan=sT;S.cur=sC;}return h;}
var kitar={};
function kad(jenis,id,on){var x,ch;if(jenis==='rbs'){x=RBX[id];ch='<em>Susun atur, menu &amp; peralihan sendiri</em>';}
  else{x=RB[id];ch='<div class="rb-sw">'+x.c.map(function(c){return '<i style="background:'+c+'"></i>';}).join('')+'</div>';ch='<em>'+[GM[x.gm.tajuk||x.seq[0]],x.bn0==='senyap'?'Tanpa bunyi':BN[x.bn.tajuk||x.bn0],x.muzik==='tiada'?'Tiada muzik':(x.muzik==='tenang'?'Muzik tenang':'Muzik teknologi')].join(' · ')+'</em>'+ch;}
  return '<button type="button" class="rb-c" data-k="'+id+'" aria-pressed="'+on+'"><div class="rb-v"><iframe sandbox="allow-scripts" tabindex="-1" aria-hidden="true"></iframe><span class="rb-t">'+(on?'Dipilih':'')+'</span></div>'+
    '<div class="rb-x"><b>'+x.n+(jenis!=='rbs'&&x.g?' <small class="rb-g rb-g-'+x.g+'">'+(x.g==='pro'?'Profesional':'Ekspresif')+'</small>':'')+'</b><span>'+x.d+'</span>'+ch+'</div></button>';}
/* P = {rbs, tema}; jenis = 'rbs' atau 'tema' */
function galeri(el,L,jenis,P,onPilih){
  var K=jenis==='rbs'?RBXK:RBK;
  el.innerHTML=K.map(function(id){return kad(jenis,id,(jenis==='rbs'?P.rbs:P.tema)===id);}).join('');
  [].forEach.call(el.querySelectorAll('.rb-c'),function(b,n){var f=b.querySelector('iframe'),id=b.dataset.k,kk=jenis+id;
    function d(i){return jenis==='rbs'?docPilih(id,P.tema,L,i,true):docPilih(P.rbs,id,L,i,true);}
    setTimeout(function(){f.srcdoc=d(0);},n*160);
    function main(){clearInterval(kitar[kk]);var i=0;f.srcdoc=d(0);kitar[kk]=setInterval(function(){i=(i+1)%Math.min(L.length,4);f.srcdoc=d(i);},2800);}
    function henti(){clearInterval(kitar[kk]);}
    b.addEventListener('mouseenter',main);b.addEventListener('mouseleave',henti);b.addEventListener('focus',main);b.addEventListener('blur',henti);});
  el.onclick=function(e){var b=e.target.closest('[data-k]');if(!b)return;var id=b.dataset.k;[].forEach.call(el.children,function(x){x.setAttribute('aria-pressed',String(x===b));x.querySelector('.rb-t').textContent=x===b?'Dipilih':'';});
    if(jenis==='tema'){var D=RB[id];if(D.bn0!=='senyap')dengar(D.bn.tajuk||D.bn0);}onPilih(id);};
  requestAnimationFrame(skala);
}
function skala(){[].forEach.call(document.querySelectorAll('.rb-v'),function(v){var f=v.firstChild;f.style.transform='scale('+(v.clientWidth/1280)+')';});}
addEventListener('resize',skala);
function hentiSemua(){Object.keys(kitar).forEach(function(k){clearInterval(kitar[k]);});}
function duaGaleri2(elR,elT,L,P){
  function pR(id){P.rbs=id;hentiSemua();galeri(elT,L,'tema',P,pT);}
  function pT(id){P.tema=id;hentiSemua();galeri(elR,L,'rbs',P,pR);}
  galeri(elR,L,'rbs',P,pR);galeri(elT,L,'tema',P,pT);
}

/* --- modal Reka bentuk & Tema (untuk dek semasa) --- */
var PIL={rbs:'klasik',tema:'korporat'};
function bukaRB(){PIL={rbs:(S.tetapan&&S.tetapan.rbs)||'klasik',tema:(S.tetapan&&S.tetapan.reka)||'korporat'};buka('mReka');duaGaleri2($('rbG'),$('rbT'),S.slaid.length?S.slaid:contoh(),PIL);}
$('bReka').addEventListener('click',bukaRB);
$('rbGuna').addEventListener('click',function(){hentiSemua();tutup('mReka');pakai(PIL.tema,PIL.rbs);stat('Reka bentuk '+RBX[PIL.rbs].n+' + tema '+RB[PIL.tema].n+' dipakai pada '+S.slaid.length+' slaid. Tekan Tayang untuk lihat penuh.','ok');setTimeout(function(){pratonton(true);},300);});
$('rbBatal').addEventListener('click',function(){hentiSemua();tutup('mReka');});
function rbLabel(){var t=S.tetapan||{},r=RBX[t.rbs||'klasik'];$('rbKini').textContent=r.n+(t.reka&&RB[t.reka]?' · '+RB[t.reka].n:'');}
$('rbTukar').addEventListener('click',bukaRB);

/* --- ALIRAN AJAIB: bahan → jana → pilih reka bentuk → siap --- */
var AJ={fail:[],hasil:[],P:{rbs:'klasik',tema:'korporat'}};
function ajL(l){[].forEach.call(document.querySelectorAll('#mAjaib [data-al]'),function(p){p.hidden=+p.dataset.al!==l;});
  [].forEach.call(document.querySelectorAll('#mAjaib [data-ls]'),function(x){x.classList.toggle('on',+x.dataset.ls<=l);});
  $('ajTeruskan').hidden=l!==1;$('ajSiap').hidden=l!==3;$('ajUndur').hidden=l!==3;AJ.l=l;}
function ajSenarai(){var ul=$('ajFail');ul.innerHTML=AJ.fail.map(function(f,i){return '<li><span>'+esc(f.name)+'</span><button type="button" class="ib" data-rm="'+i+'" aria-label="Buang"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>';}).join('');$('ajZon').classList.toggle('ada',AJ.fail.length>0);}
function bukaAjaib(){AJ={fail:[],hasil:[],P:{rbs:(S.tetapan&&S.tetapan.rbs)||'tsk3d',tema:(S.tetapan&&S.tetapan.reka)||'korporat'}};$('ajTeks').value='';if($('ajTajuk'))$('ajTajuk').value='';ajSenarai();ajL(1);
  if($('aiF')&&$('aiF').parentNode!==$('ajAi'))$('ajAi').appendChild($('aiF'));try{aiStatus();}catch(e){}
  $('ajGanti').checked=!S.slaid.length||S.slaid.every(function(x){return /CONTOH/i.test(JSON.stringify(x));});buka('mAjaib');}
bukaMula=bukaAjaib;
$('fAj').addEventListener('change',function(){AJ.fail=AJ.fail.concat([].slice.call(this.files||[]));ajSenarai();this.value='';});
$('ajFail').addEventListener('click',function(e){var b=e.target.closest('[data-rm]');if(b){e.preventDefault();AJ.fail.splice(+b.dataset.rm,1);ajSenarai();}});
['dragover','dragenter'].forEach(function(ev){$('ajZon').addEventListener(ev,function(e){e.preventDefault();this.classList.add('seret');});});
['dragleave','drop'].forEach(function(ev){$('ajZon').addEventListener(ev,function(e){e.preventDefault();this.classList.remove('seret');if(ev==='drop'){AJ.fail=AJ.fail.concat([].slice.call(e.dataTransfer.files||[]));ajSenarai();}});});
$('ajContoh').addEventListener('click',function(){if($('ajTajuk'))$('ajTajuk').value='Taklimat Projek Bilik Darjah Pintar';$('ajTeks').value='Objektif: meningkatkan penglibatan murid melalui teknologi.\n## Masalah semasa\n- Murid cepat hilang fokus\n- Bahan mengajar tidak interaktif\n- Guru sukar memantau kemajuan\n## Penyelesaian\n- Paparan interaktif di setiap kelas\n- Kuiz digital masa nyata\n- Laporan kemajuan automatik\n## Langkah pelaksanaan\n1. Kajian keperluan\n2. Projek rintis 3 kelas\n3. Latihan guru\n4. Perluasan ke semua kelas\n## Mesej utama\nTeknologi yang betul menjadikan setiap murid lebih bersedia.';});
function jenisNota(f){var e=(f.name.split('.').pop()||'').toLowerCase();return /^(docx|txt|md)$/.test(e);}
$('ajTeruskan').addEventListener('click',async function(){
  if(AJ.l!==1)return;
  var t=$('ajTeks').value.trim(),tj=($('ajTajuk')&&$('ajTajuk').value.trim())||'',senarai_=AJ.fail.slice();aiPasang();
  if(!t&&tj&&!senarai_.length){if(sampleFn)t='Tajuk pembentangan: '+tj+'\nSediakan isi pembentangan yang tersusun untuk tajuk ini. Jangan reka angka, statistik atau nama; tulis [ANGKA] jika perlu.';
    else{$('ajMsg').textContent='Tanpa sambungan AI, TigerSlide perlukan isi. Tampal nota atau senarai perkara di bawah tajuk.';return;}}
  if(t)senarai_.unshift(new File([(tj&&!/^\s*#/.test(t)?'# '+tj+'\n':'')+t],'nota-ditampal.txt',{type:'text/plain'}));
  if(!senarai_.length){$('ajMsg').textContent='Tulis tajuk dan isi dahulu. Tekan "Cuba contoh" jika mahu lihat cara ia berfungsi.';return;}
  AJ.tajuk=tj;
  $('ajMsg').textContent='';ajL(2);aiPasang();salahLuar=[];caraBaca='';var hasil=[],salah=[];
  for(var i=0;i<senarai_.length;i++){var f=senarai_[i];$('ajProg').textContent='Membaca '+(i+1)+' / '+senarai_.length+': '+f.name;$('ajBar').style.width=Math.round((i+.3)/senarai_.length*100)+'%';
    try{CARA='tukar';var r=jenisNota(f)?await notaKeSlaid(f):await importSatu(f);if(r&&r.length)hasil=hasil.concat(r);else salah.push('Tiada isi dalam "'+f.name+'".');}
    catch(e){if(e&&e.code==='batal')continue;salah.push((e&&e.message)||('"'+f.name+'" tidak dapat dibaca.'));}}
  CARA='';$('ajBar').style.width='100%';
  if(!hasil.length){ajL(1);$('ajMsg').textContent='Tiada slaid dapat dijana. '+salah.join(' ');return;}
  if(AJ.tajuk&&hasil[0]&&!(hasil[0].j==='tajuk'&&hasil[0].t&&hasil[0].t.indexOf(AJ.tajuk.split(' ')[0])>=0)){var tj0={id:uid(),j:'tajuk',k:'',t:AJ.tajuk,e:'',lead:'',gm:'naik',bn:'loceng'};hasil.unshift(tj0);}
  AJ.hasil=hasil;AJ.salah=salah.concat(salahLuar);
  /* proaktif: terus siap dengan reka bentuk lalai (tukar kemudian dalam Gaya) */
  $('ajSiap').click();
});
$('ajUndur').addEventListener('click',function(){hentiSemua();ajL(1);});
$('ajSiap').addEventListener('click',function(){hentiSemua();var D=RB[AJ.P.tema];gayakan(D,AJ.hasil,0);
  if($('ajGanti').checked){S.slaid=AJ.hasil;S.cur=0;}else{var at=S.slaid.length;S.slaid=S.slaid.concat(AJ.hasil);S.cur=at;}
  S.tetapan=Object.assign({},S.tetapan||{},tetapanRB(D,AJ.P.tema,AJ.P.rbs));if(AJ.tajuk&&$('ajGanti').checked){S.nama=AJ.tajuk;if($('dNama'))$('dNama').value=AJ.tajuk;}tetapan();tutup('mAjaib');semua(true);rbLabel();
  setTimeout(function(){pratonton(true);},250);
  stat('Siap! '+AJ.hasil.length+' slaid dengan reka bentuk '+RBX[AJ.P.rbs].n+'. Babak 3D dan ilustrasi dipilih automatik. Semak fakta, kemudian tekan Tayang. Tukar rupa dalam Gaya.'+(AJ.salah.length?' '+AJ.salah.join(' '):''),AJ.salah.length?'':'ok');});
$('ajBatal').addEventListener('click',function(){hentiSemua();tutup('mAjaib');});
rbLabel();
/* --- teks/nota tanpa AI: pecah ikut tajuk #, senarai bernombor = tangga, 'mesej' = mesej utama --- */
var dariTeks0=dariTeks;
dariTeks=function(t,nama){
  var L=t.replace(/\r/g,'').split('\n');
  if(!L.some(function(x){return /^\s*#/.test(x);}))return dariTeks0(t,nama).map(function(o,i){o.k='BAHAGIAN '+String(i+1).padStart(2,'0');return o;});
  var blok=[],cur=null;
  L.forEach(function(x){if(/^\s*#/.test(x)){cur={h:x.replace(/^\s*#+\s*/,'').trim(),aras:(x.match(/#+/)||['#'])[0].length,b:[],nom:0};blok.push(cur);}
    else if(x.trim()){if(!cur){cur={h:'',aras:2,b:[],nom:0};blok.push(cur);}if(/^\s*\d+[.)]\s/.test(x))cur.nom++;cur.b.push(x.replace(/^[\s>*\-•]+|^\s*\d+[.)]\s*/g,'').trim());}});
  var out=[],n=0;
  blok.slice(0,40).forEach(function(k,i){
    if(!k.h&&!k.b.length)return;n++;var o;
    if(k.aras===1&&k.b.length<=1){o=jadiSlaid(nama,n,k.h||k.b[0],k.b.slice(0,1),null);o.j='tajuk';o.lead=k.b[0]||'';}
    else if(/mesej|kesimpulan|penutup|rumusan/i.test(k.h)&&k.b.length<=2){var a=(k.b.join(' ')).split(/\s+/),c=Math.ceil(a.length/2);o={id:uid(),j:'mesej',lbl:k.h.toUpperCase(),l1:a.slice(0,c).join(' '),l2:a.slice(c).join(' '),gm:'imbas'};}
    else{o=jadiSlaid(nama,n,k.h||k.b[0],k.h?k.b:k.b.slice(1),null);
      if(k.nom>=3&&k.b.length<=6){o.j='tangga';o.it=k.b.map(function(x){var m=x.match(/^(.{2,60}?)\s*[:–—-]\s+(.+)$/);return {t:m?m[1]:x,d:m?m[2]:'',st:''};});delete o.kad;}}
    if(o.j==='mesej')delete o.k;else o.k=(n===1&&o.j==='tajuk')?'':'BAHAGIAN '+String(n).padStart(2,'0');
    out.push(o);});
  return out;
};
/* --- keluaran = pautan sahaja; eksport HTML hanya untuk pentadbir (?admin=1) --- */
$('bKongsi').addEventListener('click',function(){buka('mKongsi');});
$('kgTutup').addEventListener('click',function(){tutup('mKongsi');});
if(/[?&]admin=1/.test(location.search))$('bSimpan').hidden=false;
document.addEventListener('keydown',function(e){if(e.key==='Escape'){hentiSemua();['mReka','mAjaib','mKongsi','mTambah'].forEach(function(id){if(!$(id).hidden&&!(id==='mAjaib'&&AJ.l===2))tutup(id);});}});
window.TS_PAKAI=pakai;window.TS_TRB=tetapanRB;window.TS_GAYA=gayakan;window.TS_RBLABEL=rbLabel;window.TS_DOCPILIH=docPilih;
})();
