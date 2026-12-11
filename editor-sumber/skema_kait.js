/* SKEMA: cangkuk dalam editor (teras dalam skema.js dimuat lebih awal) */
(function(){
var migrasi=TS_SKEMA.migrasi;
if(!S.meta)TS_SKEMA_PRA(S);
/* ---- pasang pada keadaan semasa ---- */
/* slaid baharu: ID stabil + asal pengguna */
var baruS=baru;baru=function(j){var o=baruS.apply(this,arguments);if(o&&!o.asal)o.asal='pengguna';return o;};
/* import: tanda asal 'import' (Fasa 2 akan bezakan 'ai') */
try{if(typeof importSatu==='function'){var imS=importSatu;importSatu=async function(){var r=await imS.apply(this,arguments);(r||[]).forEach(function(x){if(x&&!x.asal)x.asal='import';});return r;};}}catch(e){}
try{if(typeof notaKeSlaid==='function'){var nkS=notaKeSlaid;notaKeSlaid=async function(){var r=await nkS.apply(this,arguments);(r||[]).forEach(function(x){if(x&&!x.asal)x.asal='import';});return r;};}}catch(e){}
/* sebelum disimpan: sahkan (murah) supaya setiap elemen baharu dapat ID */
var simpanS=simpan;simpan=function(){try{migrasi(S);}catch(e){}return simpanS.apply(this,arguments);};
})();
