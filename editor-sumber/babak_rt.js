/* ===== BABAK TigerScan Kaca 3D: interaktif semasa tayangan =====
   ketik kad = fokus 3D (yang lain kabur), ketik entiti orbit = orbit berhenti & fokus,
   ketik / seret lapisan = lapisan terangkat & tumpukan berputar, parallax 3D ikut penuding / giroskop / pad TV */
(function(){
function on(){return document.body.classList.contains('rbs-tsk3d');}
var H=document.documentElement,tx=0,ty=0,x=0,y=0,raf=0;
function lp(){x+=(tx-x)*.08;y+=(ty-y)*.08;H.style.setProperty('--px',x.toFixed(3));H.style.setProperty('--py',y.toFixed(3));raf=(Math.abs(tx-x)>.002||Math.abs(ty-y)>.002)?requestAnimationFrame(lp):0;}
function set(a,b){if(!on())return;tx=Math.max(-1,Math.min(1,a));ty=Math.max(-1,Math.min(1,b));if(!raf)raf=requestAnimationFrame(lp);}
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&!drag)set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);},{passive:true});
addEventListener('deviceorientation',function(e){if(e.gamma==null)return;set(e.gamma/28,(e.beta-50)/28);},{passive:true});
addEventListener('message',function(e){var d=e.data;if(d&&d.tsPad&&d.tsPad.length===2)set(d.tsPad[0]*2-1,d.tsPad[1]*2-1);});
/* iPad: minta izin giroskop pada ketikan pertama */
var izin=false;addEventListener('pointerdown',function(){if(izin||!on())return;izin=true;try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().catch(function(){});}catch(e){}},{passive:true});
function aktif(){return document.querySelector('.slaid.aktif');}
function bunyi(n){try{if(typeof SFX!=='undefined'&&SFX[n])SFX[n]();}catch(e){}}
function lepasTk(a){a=a||aktif();if(!a)return false;var f=a.querySelector('.tz-on');if(!f&&!a.classList.contains('tz-fokus'))return false;
  a.classList.remove('tz-fokus');[].forEach.call(a.querySelectorAll('.tz-on'),function(z){z.classList.remove('tz-on');});
  [].forEach.call(a.querySelectorAll('.tz-putar.henti'),function(z){z.classList.remove('henti');});return true;}
var drag=null;
document.addEventListener('click',function(e){
  if(!on()||(typeof SEMUA!=='undefined'&&SEMUA))return;var a=aktif();if(!a||!a.contains(e.target))return;
  if(drag&&drag.mv>8){e.stopPropagation();e.preventDefault();return;}
  if(e.target.closest('[data-rbke]'))return;
  /* lapisan: ketik tumpukan atau baris teks */
  var ly=e.target.closest('.tz-ly,.tz-lt');
  if(ly){e.stopPropagation();var i=ly.style.getPropertyValue('--i'),same=ly.classList.contains('tz-on')||(a.querySelector('.tz-lt.tz-on')&&a.querySelector('.tz-lt.tz-on').style.getPropertyValue('--i')===i);
    lepasTk(a);if(!same){a.classList.add('tz-fokus');[].forEach.call(a.querySelectorAll('.tz-ly,.tz-lt'),function(z){if(z.style.getPropertyValue('--i')===i)z.classList.add('tz-on');});bunyi('buka');}else bunyi('tutup');return;}
  /* orbit: entiti berhenti & fokus */
  var ob=e.target.closest('.tz-ob');
  if(ob&&ob.classList.contains('nampak')){e.stopPropagation();var was=ob.classList.contains('tz-on');lepasTk(a);if(!was){a.classList.add('tz-fokus');ob.classList.add('tz-on');var p=ob.closest('.tz-putar');if(p)p.classList.add('henti');bunyi('buka');}else bunyi('tutup');return;}
  /* kad kaca: fokus 3D */
  var k=e.target.closest('.tz-f');
  if(k&&(!k.hasAttribute('data-langkah')||k.classList.contains('nampak'))){e.stopPropagation();var w=k.classList.contains('tz-on');lepasTk(a);if(!w){a.classList.add('tz-fokus');k.classList.add('tz-on');bunyi('buka');}else bunyi('tutup');return;}
  if(lepasTk(a)){e.stopPropagation();bunyi('tutup');}
},true);
/* seret tumpukan lapisan / orbit untuk putar dalam 3D */
document.addEventListener('pointerdown',function(e){if(!on())return;var t=e.target.closest&&e.target.closest('.tz-tump,.tz-orb');if(!t)return;
  drag={el:t,x:e.clientX,y:e.clientY,mv:0,rz:parseFloat(t.style.getPropertyValue('--rz'))||0,rx:parseFloat(t.style.getPropertyValue('--rx'))||0};},true);
addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.mv=Math.abs(dx)+Math.abs(dy);
  drag.el.style.setProperty('--rz',(drag.rz+dx*.35).toFixed(1)+'deg');drag.el.style.setProperty('--rx',Math.max(-25,Math.min(25,drag.rx-dy*.12)).toFixed(1)+'deg');},{passive:true});
addEventListener('pointerup',function(){if(drag)setTimeout(function(){drag=null;},0);});
/* tukar slaid: lepaskan fokus */
var lastA=null;setInterval(function(){var a=aktif();if(a!==lastA){if(lastA)lepasTk(lastA);lastA=a;}},400);
})();
