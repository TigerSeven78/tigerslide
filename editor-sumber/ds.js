/* ===== SISTEM REKA BENTUK: mod gelap antara muka + fon Inter ===== */
(function(){
var H=document.documentElement;
try{if(localStorage.getItem('ts-gelap')==='1')H.classList.add('ds-gelap');}catch(e){}
if(!document.getElementById('dsFon')){var l=document.createElement('link');l.id='dsFon';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';document.head.appendChild(l);}
var ref=document.getElementById('bBahasa')||document.getElementById('bTayang');
if(ref&&!document.getElementById('bGelap')){var b=document.createElement('button');b.type='button';b.id='bGelap';b.className='ibt';
  b.innerHTML='<svg class="ik-bulan" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg><svg class="ik-mentari" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  function lbl(){var g=H.classList.contains('ds-gelap');b.title=g?'Mod terang':'Mod gelap';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',g?'true':'false');}
  lbl();b.addEventListener('click',function(){var g=H.classList.toggle('ds-gelap');try{localStorage.setItem('ts-gelap',g?'1':'0');}catch(e){}lbl();});
  ref.parentNode.insertBefore(b,ref);}
})();
