/* =====================================================================
   SKEMA DOKUMEN TIGERSLIDE v1 (Master Directive s.16, Supplementary s.1)
   - Versi skema + migrasi dek lama (v0 → v1), tidak memadam medan sedia ada.
   - ID stabil untuk setiap slaid dan setiap elemen senarai (kad/it/poin).
   - Asal-usul kandungan: s.asal = contoh | pengguna | import | ai | tidak-diketahui.
   - Pengesahan jenis medan; masalah dibetulkan secara selamat dan dilaporkan.
   ===================================================================== */
(function(){
var VERSI=1;
/* medan per susun atur: t = teks, s = senarai objek (kunci teks di dalamnya), b = boolean, n = nombor */
var TEKS_UMUM=['k','t','e','lead','kap','lbl','l1','l2','q','who','pusat','ph','kiri','kanan','img','vid','bentuk'];
var SENARAI={grid:{kad:['t','d','st']},skrin:{poin:['b','t','st']},garis:{it:['tg','t','d','st']},orbit:{it:['t','d','st']},lapisan:{it:['t','d','st']},tangga:{it:['t','d','st']},
  banding:{it:['a','b']},balik:{it:['t','d','st']},akordion:{it:['t','d','st']},o3d:{it:['t','d','st']},angka:{it:['n','u','t','src']}};
var JENIS=['tajuk','grid','skrin','mesej','garis','orbit','lapisan','tangga','banding','balik','akordion','gambar','video','o3d','petikan','angka'];
var ASAL=['contoh','pengguna','import','ai','tidak-diketahui'];
function eid(p){return (p||'e')+Date.now().toString(36).slice(-4)+Math.random().toString(36).slice(2,7);}
function teks(v){return v==null?'':typeof v==='string'?v:(typeof v==='number'||typeof v==='boolean')?String(v):'';}

/* pengesahan + pembetulan selamat satu slaid; pulangkan senarai isu */
function sahSlaid(s,i,isu,ids){
  if(!s||typeof s!=='object'){isu.push({i:i,m:'Slaid bukan objek, dibuang.'});return false;}
  if(!s.id||typeof s.id!=='string'||ids[s.id]){var lama=s.id;s.id=eid('s');if(lama)isu.push({i:i,m:'ID slaid berganda, ID baharu diberi.'});}
  ids[s.id]=1;
  if(JENIS.indexOf(s.j)<0){isu.push({i:i,m:'Jenis susun atur "'+teks(s.j)+'" tidak dikenali, ditukar ke "tajuk".'});s.j='tajuk';}
  TEKS_UMUM.forEach(function(k){if(k in s&&typeof s[k]!=='string'){var v=teks(s[k]);isu.push({i:i,m:'Medan "'+k+'" bukan teks, ditukar.'});s[k]=v;}});
  var L=SENARAI[s.j];
  if(L)Object.keys(L).forEach(function(k){
    if(!(k in s))return;
    if(!Array.isArray(s[k])){isu.push({i:i,m:'Senarai "'+k+'" rosak, dikosongkan.'});s[k]=[];return;}
    s[k]=s[k].filter(function(x){return x&&typeof x==='object';});
    s[k].forEach(function(x){if(!x._id||ids[x._id])x._id=eid('e');ids[x._id]=1;
      L[k].forEach(function(f){if(f in x&&typeof x[f]!=='string')x[f]=teks(x[f]);});});});
  if(ASAL.indexOf(s.asal)<0){var c=/CONTOH/i.test(JSON.stringify(s));s.asal=c?'contoh':(s.imp?'import':'tidak-diketahui');}
  return true;
}
function sahkan(o){var isu=[],ids={};
  if(!o||typeof o!=='object')o={};
  if(!Array.isArray(o.slaid))o.slaid=[];
  o.slaid=o.slaid.filter(function(s,i){return sahSlaid(s,i,isu,ids);});
  if(typeof o.cur!=='number'||o.cur<0||o.cur>=o.slaid.length)o.cur=0;
  if(o.tetapan!=null&&typeof o.tetapan!=='object')o.tetapan={};
  return isu;}
/* migrasi: v0 (tiada meta) → v1 */
function migrasi(o){var v=(o&&o.meta&&o.meta.skema)||0;
  if(v<1){o.meta=Object.assign({id:eid('d'),dicipta:new Date().toISOString()},o.meta||{},{skema:1,dimigrasi:v===0?new Date().toISOString():undefined});}
  if(o.meta.skema>VERSI)o.meta.lebihBaharu=true;/* dek dari versi lebih baharu: jangan buang medan tidak dikenali */
  var isu=sahkan(o);o.meta.dikemaskini=new Date().toISOString();return isu;}

window.TS_SKEMA={versi:VERSI,sahkan:sahkan,migrasi:migrasi,isuMula:[],JENIS:JENIS,SENARAI:SENARAI};
window.TS_SKEMA_PRA=function(o){try{TS_SKEMA.isuMula=migrasi(o);if(TS_SKEMA.isuMula.length)console.info('[TigerSlide skema] '+TS_SKEMA.isuMula.length+' isu dibetulkan semasa dimuat',TS_SKEMA.isuMula);}catch(e){}return o;};
})();
