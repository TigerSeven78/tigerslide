// Ujian regresi editor TigerSlide (Fasa 1). Jalankan: node tests/ujian-editor.cjs editor-dev/index.html
// Perlukan pakej 'playwright' (Chromium). Keputusan: LULUS/GAGAL setiap ujian, kod keluar 1 jika ada gagal.
const {chromium}=require('playwright');const path=require('path');
const FAIL=path.resolve(process.argv[2]||'editor-dev/index.html'),URL='file://'+FAIL;
const tunggu=ms=>new Promise(r=>setTimeout(r,ms));const hasil=[];
async function ujian(nama,fn){try{await fn();hasil.push(['LULUS',nama]);}catch(e){hasil.push(['GAGAL',nama+' — '+(e&&e.message||e)]);}}
function pasti(c,m){if(!c)throw new Error(m);}
async function halaman(b,sedia){const c=await b.newContext({viewport:{width:1440,height:900}});const pg=await c.newPage();const er=[];pg.on('pageerror',e=>er.push(e.message));
  await pg.addInitScript(s=>{try{if(localStorage.getItem('uji-sedia'))return;localStorage.clear();localStorage.setItem('uji-sedia','1');localStorage.setItem('ts-mula','1');localStorage.setItem('ts-pembuka','0');if(s)localStorage.setItem('tigerslide-editor3-v1',s);}catch(e){}},sedia||null);
  await pg.goto(URL);await tunggu(2500);return {pg,er,c};}
(async()=>{const b=await chromium.launch();
await ujian('Editor dimuat tanpa ralat JS',async()=>{const {pg,er,c}=await halaman(b);pasti(await pg.evaluate(()=>TS_UJI.S().slaid.length>0),'tiada slaid');pasti(!er.length,er.join('; '));await c.close();});
await ujian('Skema: dek lama rosak dimigrasi tanpa ranap',async()=>{const rosak=JSON.stringify({cur:9,slaid:[{id:'a',j:'tajuk',t:'Satu',k:5},{id:'a',j:'grid',kad:[{t:'x',d:3},null]},{id:'c',j:'zzz'},{id:'d',j:'angka',it:'rosak'}]});
  const {pg,er,c}=await halaman(b,rosak);const r=await pg.evaluate(()=>{const S=TS_UJI.S();return {v:S.meta&&S.meta.skema,ids:new Set(S.slaid.map(s=>s.id)).size,n:S.slaid.length,j:S.slaid[2].j,it:Array.isArray(S.slaid[3].it)};});
  pasti(r.v===1,'versi skema');pasti(r.ids===r.n,'ID berganda');pasti(r.j==='tajuk','jenis tidak sah tidak dibetulkan');pasti(r.it,'senarai rosak');pasti(!er.length,er.join('; '));await c.close();});
await ujian('Semakan kualiti: kesan limpahan & kapasiti, tiada positif palsu pada dek contoh',async()=>{const {pg,c}=await halaman(b);
  await pg.click('#bKualiti');await pg.waitForFunction(()=>!/Menyemak/.test(document.getElementById('kqRingkas').textContent),null,{timeout:60000});
  pasti(await pg.evaluate(()=>TS_KUALITI_KINI.paparan.length===0),'positif palsu paparan');
  await pg.evaluate(()=>{const S=TS_UJI.S();S.slaid[0].lead='Ayat panjang '.repeat(250);S.slaid[1].kad=S.slaid[1].kad.concat([{t:'a'},{t:'b'},{t:'c'},{t:'d'}]);});
  await pg.click('#kqUlang');await tunggu(300);await pg.waitForFunction(()=>!/Menyemak/.test(document.getElementById('kqRingkas').textContent),null,{timeout:60000});
  const r=await pg.evaluate(()=>({p:TS_KUALITI_KINI.paparan.some(x=>x.t==='fail'&&x.i===0),k:TS_KUALITI_KINI.reka.some(x=>x.t==='fail'&&x.i===1)}));pasti(r.p,'limpahan tidak dikesan');pasti(r.k,'kapasiti tidak dikesan');await c.close();});
await ujian('9 tema profesional dipakai pada dek',async()=>{const {pg,c}=await halaman(b);for(const t of ['korporat','keynote','inovasi','rasmi','data','komando','editorial','bisnes','akademik']){
  await pg.evaluate(t=>TS_PAKAI(t,'bento'),t);await tunggu(150);pasti(await pg.evaluate(t=>TS_UJI.S().tetapan.reka===t,t),'tema '+t);}await c.close();});
await ujian('Mod gelap antara muka bertukar dan diingati',async()=>{const {pg,c}=await halaman(b);await pg.click('#bGelap');pasti(await pg.evaluate(()=>document.documentElement.classList.contains('ds-gelap')&&localStorage.getItem('ts-gelap')==='1'),'mod gelap');await c.close();});
await ujian('IndexedDB memulihkan draf bila localStorage hilang + sejarah versi',async()=>{const {pg,c}=await halaman(b);await pg.focus('#form input[type=text]');await pg.keyboard.type('IDBUJI');await tunggu(2000);
  await pg.evaluate(()=>localStorage.removeItem('tigerslide-editor3-v1'));await pg.reload();await tunggu(3000);
  pasti(await pg.evaluate(()=>JSON.stringify(TS_UJI.S().slaid[0]).includes('IDBUJI')),'draf tidak dipulihkan');await pg.click('#bVersi');await tunggu(800);
  pasti(await pg.evaluate(()=>document.querySelectorAll('#vsIsi .vs-r').length>=1),'tiada versi');await c.close();});
await ujian('Skrin pembuka dibuka & ditutup (Esc)',async()=>{const c=await b.newContext();const pg=await c.newPage();await pg.goto(URL+'?pembuka=1');await tunggu(2600);
  pasti(await pg.evaluate(()=>!document.getElementById('pembuka').hidden),'tidak dibuka');await pg.keyboard.press('Escape');await tunggu(800);pasti(await pg.evaluate(()=>document.getElementById('pembuka').hidden),'tidak ditutup');await c.close();});
await ujian('Satu fungsi satu tempat: bar atas ringkas, Gaya, Tambah slaid, Bahan',async()=>{const {pg,er,c}=await halaman(b);
  const top=await pg.evaluate(()=>[...document.querySelectorAll('.top button,.top summary')].filter(e=>e.offsetWidth>0).map(e=>e.id));
  pasti(!['bBuka','bReka','bGambar'].some(x=>top.includes(x)),'butang bertindih masih ada: '+top.join(','));pasti(top.includes('bMula')&&top.includes('bKatalog'),'Bahan/Gaya tiada');
  pasti(await pg.evaluate(()=>document.getElementById('tabs').hidden&&document.getElementById('rules').hidden&&document.getElementById('bMain').hidden),'tab/peraturan/main lama masih kelihatan');
  const n=await pg.evaluate(()=>TS_UJI.S().slaid.length);await pg.click('#bTambah');await tunggu(1500);
  pasti(await pg.evaluate(()=>!document.getElementById('mKatalog').hidden&&document.querySelector('[data-kt=sa]').getAttribute('aria-selected')==='true'),'Tambah slaid tidak buka Gaya → Susun atur');
  await pg.click('#ktG .kt-k[data-k=grid] [data-ktg="3"]');await tunggu(500);pasti(await pg.evaluate(n=>TS_UJI.S().slaid.length===n+1,n),'slaid tidak ditambah');
  await pg.click('#bKatalog');await tunggu(800);for(const [t,x] of [['rb','rb'],['bn','bn'],['jn','jn']]){await pg.click('[data-kt='+t+']');await tunggu(300);
    pasti(await pg.evaluate(x=>{const w=document.querySelector('#ktExt [data-ext='+x+']');return w&&!w.hidden&&!document.getElementById('ktExt').hidden;},x),'tetapan '+x+' tiada dalam Gaya');}
  await pg.keyboard.press('Escape');await pg.click('#ktG').catch(()=>{});await pg.evaluate(()=>document.querySelectorAll('.mdl:not([hidden]) [data-tutup]').forEach(x=>x.click()));await tunggu(300);
  await pg.click('#bMula');await tunggu(600);pasti(await pg.evaluate(()=>!document.getElementById('mAjaib').hidden&&!!document.getElementById('ajBukaFail')),'Bahan tidak buka');
  pasti(!er.length,er.join('; '));await c.close();});
await ujian('TigerScan Kaca 3D: babak dipilih automatik ikut isi + pemilih babak',async()=>{
  const dek=JSON.stringify({nama:'Uji',tetapan:{rbs:'tsk3d',reka:'korporat',sfx:false},cur:0,slaid:[{id:'a',j:'tajuk',t:'Uji'},{id:'b',j:'grid',t:'Kesan',kad:[{t:'Satu menyebabkan dua'},{t:'Dua'},{t:'Tiga'}]},{id:'c',j:'orbit',t:'Ekosistem',it:[{t:'A'},{t:'B'},{t:'C'}]},{id:'d',j:'mesej',l1:'Akhir',l2:'Tamat'}]});
  const {pg,er,c}=await halaman(b,dek);const bk=await pg.evaluate(()=>TS_UJI.S().slaid.map((s,i)=>TS_BABAK(s,i+1)).join(','));
  pasti(bk==='depan,domino,orbit,tutup','babak salah: '+bk);
  await pg.click('#bTayang');await tunggu(1500);const f=pg.frameLocator('#show iframe');
  pasti(await f.locator('section[data-babak=orbit]').count()===1,'tiada babak orbit dalam tayangan');
  pasti(await pg.evaluate(()=>!!document.getElementById('bkSel')),'pemilih babak tiada');pasti(!er.length,er.join('; '));await c.close();});
await b.close();
hasil.forEach(h=>console.log(h[0].padEnd(6),h[1]));const g=hasil.filter(h=>h[0]==='GAGAL').length;console.log('\n'+(hasil.length-g)+' lulus, '+g+' gagal');process.exit(g?1:0);})();
