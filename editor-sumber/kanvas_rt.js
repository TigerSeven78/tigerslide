/* kamera Kanvas Tak Terhingga: kemas kini --cx/--cy/--cz/--cr pada <html> bila slaid bertukar */
(function(){if(!document.body.classList.contains('rbs-kanvas'))return;
var R=document.documentElement,akhir=-1,mula=true;
function kv(){var A=sl[s];if(!A)return;var d=A.dataset;
  R.style.setProperty('--cx',d.kx||0);R.style.setProperty('--cy',d.ky||0);R.style.setProperty('--cz',d.kz||1);R.style.setProperty('--cr',d.kr||0);
  R.classList.toggle('kv-menu',d.jenis==='_papan');
  if(!mula){R.classList.remove('kv-fly');void R.offsetWidth;R.classList.add('kv-fly');}mula=false;}
var p_k=p;p=function(a){p_k(a);if(s!==akhir){akhir=s;kv();}};
R.classList.add('kv-diam');kv();akhir=s;setTimeout(function(){R.classList.remove('kv-diam');},60);
})();
