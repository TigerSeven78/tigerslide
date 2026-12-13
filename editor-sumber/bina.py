"""Bina prototaip editor 3 panel daripada tigerslide.html (fail asal TIDAK diubah).
python3 bina.py <tigerslide.html> <keluaran.html>"""
import sys,os,re
D=os.path.dirname(os.path.abspath(__file__))
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
def ganti(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a))
    s=s.replace(a,b)
I={
 'undo':'<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
 'redo':'<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
 'spark':'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',
 'shield':'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 'plus':'<path d="M12 5v14M5 12h14"/>',
 'play':'<path d="M7 5l12 7-12 7z"/>',
 'up':'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
 'dl':'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
 'grid':'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 'link':'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 'wand':'<path d="M4 20L15 9M14 4v3M19 9h-3M17.5 5.5l-2 2"/>',
}
def sv(k):return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>'
# 1. bar atas baharu
a=s.index('<div class="top">');b=s.index('<div class="wrap">',a)
rules_a=s.index('<details class="rules" id="rules" open>');rules_b=s.index('</details>',rules_a)+len('</details>')
ul=s[s.index('<ul>',rules_a):s.index('</ul>',rules_a)+5]
top=('<div class="top"><div class="in wrap">\n'
 '<div class="brand"><img class="brand-lg" src="%LOGOAPP%" alt="TigerSlide"></div>\n'
 '<div class="dek"><input id="dNama" type="text" aria-label="Nama pembentangan" placeholder="Pembentangan tanpa nama" maxlength="80"><span class="simSt" id="simSt" aria-live="polite"></span></div>\n'
 '<div class="grp"><button class="ibt" id="bUndo" type="button" title="Undo (Ctrl+Z)" aria-label="Undo">'+sv('undo')+'</button><button class="ibt" id="bRedo" type="button" title="Redo (Ctrl+Shift+Z)" aria-label="Redo">'+sv('redo')+'</button></div>\n'
 '<span class="tsp"></span>\n'
 '<details class="rules" id="rules"><summary title="Peraturan kandungan organisasi">'+sv('shield')+'<span class="tx">Peraturan</span><i id="rulesN"></i></summary><div class="pop"><h4>Peraturan kandungan</h4><p>Ditetapkan oleh organisasi anda. Disemak semasa Eksport.</p>'+ul+'</div></details>\n'
 '<button class="btn" id="bMula" type="button" title="Mula Baharu: pilih templat, muat naik nota dan slaid">'+sv('wand')+'<span class="tx">Mula Baharu</span></button>\n'
 '<button class="btn" id="bBuka" type="button" title="Buka / import PPTX, PDF, DOCX, gambar">'+sv('up')+'<span class="tx">Import</span></button>\n'
 '<button class="btn" id="bReka" type="button" title="Pilih reka bentuk siap: templat, gerakan, bunyi">'+sv('grid')+'<span class="tx">Reka bentuk &amp; Tema</span></button>\n'
 '<a id="bGaleri" hidden></a>\n'
 '<button class="btn" id="bKongsi" type="button" title="Kongsi pautan tayangan">'+sv('link')+'<span class="tx">Kongsi</span></button>\n'
 '<button class="btn" id="bPasang" type="button" hidden><span class="tx">Pasang app</span></button>\n'
 '<button class="btn" id="bSimpan" type="button" title="Eksport fail (pentadbir)" hidden>'+sv('dl')+'<span class="tx">Eksport</span></button>\n'
 '<button class="btn emas" id="bTayang" type="button" title="Tayang skrin penuh">'+sv('play')+'<span class="tx">Tayang</span></button>\n'
 '<input type="file" id="fBuka" accept=".html,.htm,.pptx,.pdf,.docx,.txt,.md,.json,image/*,text/html" multiple hidden>\n'
 '</div></div>\n')
s=s[:a]+top+s[b:]
# 2. buang banner peraturan lama
ra=s.index('<details class="rules" id="rules" open>');rb=s.index('</details>',ra)+len('</details>')
s=s[:ra]+s[rb:]
# 3. susun atur utama → 3 panel
ma=s.index('<div class="main">');mb=s.index('<div class="mdl" id="mSimpan"')
main=s[ma:mb]
addb=main[main.index('<div class="add" id="add">'):]
addb=addb[:addb.index('</div>')+6]
tpl=main[main.index('<div class="f">'):]
tpl=tpl[:tpl.index('</label>')+8]+'\n</div>'
pv=main[main.index('<div class="pvcol">'):]
pv=pv[:pv.index('</div>\n  </div>')]+'</div>'
baru=('<div class="ed">\n'
 '<aside class="rail" aria-label="Senarai slaid"><h2>Slaid</h2><div class="list" id="list"></div>'
 '<button class="tambah" id="bTambah" type="button" title="Tambah slaid (N)">'+sv('plus')+'Tambah slaid</button></aside>\n'
 '<main class="stage">\n'+pv+'\n'
 '<form class="aibar" id="aiF2" autocomplete="off"><svg class="sp" viewBox="0 0 24 24" aria-hidden="true">'+I['spark']+'</svg>'
 '<input id="aiQ" type="text" placeholder="Arahan AI untuk slaid ini, cth: pecahkan jadi perbandingan sebelum dan selepas" aria-label="Arahan AI"><span class="beta">BETA</span>'
 '<button class="btn emas kecil" id="aiGo" type="submit" style="height:36px">Jana</button></form>\n'
 '<div class="kbd"><b>↑</b><b>↓</b> tukar slaid · <b>N</b> slaid baharu · <b>/</b> AI · <b>Ctrl</b>+<b>Z</b> undo</div>\n'
 '</main>\n'
 '<aside class="insp" id="insp" data-tab="isi" aria-label="Pemeriksa slaid">\n'
 '<div class="tabs" id="tabs" role="tablist"><button type="button" role="tab" data-tab="isi">Isi</button><button type="button" role="tab" data-tab="gaya">Gaya slaid</button><button type="button" role="tab" data-tab="templat">Templat</button></div>\n'
 '<div class="sec p-form"><h2 id="fTitle">Isi slaid</h2><form class="f" id="form" autocomplete="off"></form></div>\n'
 '<div class="sec p-templat"><h2>Reka bentuk</h2><div class="rbkini"><div><span>Reka bentuk · tema</span><b id="rbKini">Belum dipilih</b></div><button class="btn kecil" type="button" id="rbTukar">Tukar</button></div><h2>Laraskan sendiri</h2>'+tpl+'</div>\n'
 '</aside>\n</div>\n'
 '<div class="mdl" id="mReka" hidden><div class="box lebar" style="width:min(1100px,100%)" role="dialog" aria-modal="true" aria-labelledby="mRekaT"><h3 id="mRekaT">Reka bentuk &amp; tema</h3><p>Reka bentuk = susun atur, menu dan peralihan. Tema = warna, gerakan, bunyi dan muzik. Tuding atau ketik kad untuk lihat slaid anda bergerak.</p><div class="rbsc"><h4>1 · Reka bentuk</h4><div class="rbg r4" id="rbG"></div><h4>2 · Tema</h4><div class="rbg" id="rbT"></div></div>'
 '<div class="acts"><button class="btn" type="button" id="rbBatal">Batal</button><button class="btn emas" type="button" id="rbGuna">Guna reka bentuk ini</button></div></div></div>\n'
 '<div class="mdl" id="mAjaib" hidden><div class="box" role="dialog" aria-modal="true" aria-labelledby="mAjaibT">'
 '<div class="lng2"><span data-ls="1">1 · Tajuk &amp; isi</span><span data-ls="2">2 · TigerSlide menyusun</span><span data-ls="3">3 · Siap ditayang</span></div>'
 '<div data-al="1"><img class="aj-lg" src="%LOGOAPP%" alt="TigerSlide"><h3 id="mAjaibT">Apa yang mahu dibentangkan?</h3><p>Beri tajuk dan isi. TigerSlide terus susun slaid, pilih babak 3D, letak ilustrasi dan siapkan dek interaktif.</p>'
 '<input id="ajTajuk" class="ajtajuk" type="text" maxlength="120" placeholder="Tajuk pembentangan, cth: Taklimat Sistem Pemeriksaan Lapangan" aria-label="Tajuk pembentangan">'
 '<textarea id="ajTeks" placeholder="Isi atau nota anda. Boleh tampal terus dari Word atau WhatsApp. Baris bermula # jadi tajuk slaid, senarai bernombor jadi langkah."></textarea>'
 '<details class="ajlain"><summary>Atau guna fail (PowerPoint, PDF, Word, gambar)</summary>'
 '<label class="ajzon" id="ajZon">'+sv('up')+'<b>Seret fail ke sini atau ketik untuk pilih</b><small>PowerPoint (.pptx), PDF, Word (.docx), teks (.txt/.md) atau gambar slaid</small><input type="file" id="fAj" multiple hidden accept=".pptx,.pdf,.docx,.txt,.md,image/*"></label><ul id="ajFail"></ul></details>'
 '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px"><button class="btn kecil" type="button" id="ajContoh">Cuba contoh</button><label class="chk"><input type="checkbox" id="ajGanti" checked> Ganti slaid sedia ada</label></div>'
 '<div id="ajAi"></div><p class="ajmsg" id="ajMsg"></p></div>'
 '<div data-al="2" hidden><h3>Membaca dan menyusun slaid…</h3><div class="ajprog"><i id="ajBar"></i></div><p id="ajProg">Sila tunggu.</p></div>'
 '<div data-al="3" hidden><h3 id="ajJum">Pilih reka bentuk</h3><p>Pilih reka bentuk, kemudian tema. Tuding atau ketik kad untuk lihat slaid anda bergerak.</p><div class="rbsc"><h4>1 · Reka bentuk</h4><div class="rbg r4" id="ajG"></div><h4>2 · Tema</h4><div class="rbg" id="ajT"></div></div></div>'
 '<div class="acts"><button class="btn" type="button" id="ajBatal">Tutup</button><button class="btn" type="button" id="ajUndur" hidden>Kembali</button><button class="btn pri" type="button" id="ajTeruskan">Jana dek</button><button class="btn emas" type="button" id="ajSiap" hidden>Siap, guna reka bentuk ini</button></div></div></div>\n'
 '<div class="mdl" id="mKongsi" hidden><div class="box" role="dialog" aria-modal="true" aria-labelledby="mKongsiT"><h3 id="mKongsiT">Kongsi pautan tayangan</h3><p>Pembentangan anda akan dikongsi sebagai <b>pautan</b> (contoh: tigerslide.app/p/abc12) yang boleh dibuka di TV, iPad atau telefon, lengkap dengan gerakan dan bunyi. Reka bentuk kekal dilindungi kerana tiada fail reka bentuk diberi.</p><p class="hint">Pautan perlukan akaun dan pelayan TigerSlide (fasa seterusnya). Buat masa ini, tekan <b>Tayang</b> untuk membentang terus dari peranti ini, dan guna <b>Kawal dengan telefon</b> untuk TV.</p><div class="acts"><button class="btn pri" type="button" id="kgTutup">Faham</button></div></div></div>\n'
 '<div class="mdl" id="mTambah" hidden><div class="box lebar" role="dialog" aria-modal="true" aria-labelledby="mTambahT">'
 '<button class="btn kecil x0" type="button" id="tTutup">Tutup</button><h3 id="mTambahT">Tambah slaid</h3><p>Pilih susun atur. Slaid baharu dimasukkan selepas slaid semasa.</p>'+addb+'</div></div>\n')
# buang pembalut .wrap luar yang tinggal
s=s[:ma]+baru+s[mb:]
s,nw=re.subn(r'<div class="wrap">\s*<div class="ed">','<div class="ed">',s);assert nw==1,nw
# 4. istilah produk
ganti('<h3 id="mSimpanT">Muat turun untuk bos</h3>','<h3 id="mSimpanT">Eksport pembentangan</h3>')
ganti("var KEY='studio-slaid-tigerscan-v1';","var KEY='tigerslide-editor3-v1';")
ganti("var r=localStorage.getItem(KEY);","var r=localStorage.getItem(KEY)||localStorage.getItem('studio-slaid-tigerscan-v1');")
ganti('<body><title>TigerSlide</title>','<body><title>TigerSlide Editor</title>')
# rujukan lewat supaya aliran Ajaib menggantikan Mula Baharu lama
ganti("setTimeout(bukaMula,400)","setTimeout(function(){bukaMula();},400)",2)
ganti("$('bMula').addEventListener('click',bukaMula);","$('bMula').addEventListener('click',function(){bukaMula();});")
# CSS reka bentuk sebenar dibenam ke setiap dokumen tayangan
RBCSS=open(os.path.join(D,'rbx.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'rbx2.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'rbx3.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'rbx4.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'babak.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'poles.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'tema.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'tema9.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pecah.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'jenama.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'gambar.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pro.css'),encoding='utf-8').read()
i=s.index('<script type="text/plain" id="tplCss2">')
s=s[:i]+'<script type="text/plain" id="tplCss3">'+RBCSS+'</script>\n'+s[i:]
ganti("var css=$('tplCss').textContent+$('tplCss2').textContent;","var css=$('tplCss').textContent+$('tplCss2').textContent+$('tplCss3').textContent;")
ganti("family=Inter:wght@400;600;800&display=swap","family=Inter:wght@300;400;600;800&family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@500&family=Playfair+Display:ital,wght@0,600;0,800;1,500&display=swap")
# 5. CSS + JS
css=open(os.path.join(D,'editor.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'editor-lux.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'jenama-ui.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'gambar-ui.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'katalog-ui.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pembuka.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'tokens.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'kualiti-ui.css'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'satu.css'),encoding='utf-8').read()
i=s.rindex('</style>',0,s.index('<div class="top">'));s=s[:i]+css+s[i:]
js=open(os.path.join(D,'editor.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'kawal.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'rbx.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'rbx2.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'rbx3.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'rbx4.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'ilus.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'babak.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'reka.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'i18n.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pecah_bunyi.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pecah.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'bebas.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'jenama.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'gambar.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'katalog.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pantas.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pentas.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pembuka.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'ds.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'skema_kait.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'kualiti.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'simpan_idb.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'satu.js'),encoding='utf-8').read()
# runtime tayangan: terima arahan alat kawalan + lapor slaid semasa
RT="addEventListener('resize',sk);sk();p(1);"
PADRT=open(os.path.join(D,'pad_rt.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'kanvas_rt.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'kacasp_rt.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pentas_rt.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'babak_rt.js'),encoding='utf-8').read()
ganti(RT,RT+'\n'+PADRT+"\ndocument.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-rbke]');if(t){e.stopPropagation();e.preventDefault();ke(+t.dataset.rbke);}},true);\nvar p_0=p;p=function(a){p_0(a);sl.forEach(function(e,i){e.classList.toggle('lalu',i<s);});};"+"\naddEventListener('message',function(e){var d=e.data;if(!d||d.tsKawal==null)return;var c=d.tsKawal;if(c==='next'){if(!lepas())f();}else if(c==='prev')b();else if(c==='first')ke(0);else if(c==='last')ke(sl.length-1);else if(c==='peta')peta();});\nvar tsK=-1,tsL=-1;if(parent!==window)setInterval(function(){if(s!==tsK||l!==tsL){tsK=s;tsL=l;var h=sl[s]&&sl[s].querySelector('h1,h2,h3');try{parent.postMessage({tsKini:s,tsJum:sl.length,tsTajuk:h?h.textContent.replace(/\\s+/g,' ').trim():''},'*');}catch(x){}}},400);"+'\n'+open(os.path.join(D,'bebas_rt.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pecah_bunyi.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pecah_rt.js'),encoding='utf-8').read()+'\n'+open(os.path.join(D,'pecah_real_rt.js'),encoding='utf-8').read())
k=s.rindex('})();\n</script>')
s=s[:k]+js+'\n'+s[k:]
import base64
LG='data:image/webp;base64,'+base64.b64encode(open(os.path.join(D,'logo-tigerslide.webp'),'rb').read()).decode()
IK='data:image/png;base64,'+base64.b64encode(open(os.path.join(D,'logo-ikon.png'),'rb').read()).decode()
s=s.replace('%LOGOAPP%',LG)
s=s.replace('<header><i class="lg"></i><div><b>TigerSlide</b><span>Alat kawalan</span></div>','<header><img class="lg-app" src="'+LG+'" alt="TigerSlide"><div><span>Alat kawalan</span></div>')
s=s.replace('<title>TigerSlide Editor</title>','<title>TigerSlide Editor</title>\n<link rel="icon" type="image/png" href="'+IK+'">',1)
SKT=open(os.path.join(D,'skema.js'),encoding='utf-8').read()
assert s.count('var o=muat();S.slaid=o.slaid;')==1
s=s.replace('var o=muat();S.slaid=o.slaid;','var o=muat();try{if(window.TS_SKEMA_PRA)TS_SKEMA_PRA(o);}catch(e){}S.meta=o.meta;S.slaid=o.slaid;',1)
i=s.index('<script>')
s=s[:i]+'<script>'+SKT+'</script>\n'+s[i:]
open(out,'w',encoding='utf-8').write(s)
print('siap',out,len(s))
