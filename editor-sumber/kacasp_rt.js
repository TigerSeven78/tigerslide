/* parallax Kaca Spatial: --px/--py pada <html> ikut penuding / giroskop */
(function(){var H=document.documentElement,tx=0,ty=0,x=0,y=0,raf=0;
function on(){return document.body.classList.contains('rbs-kacasp');}
function lp(){x+=(tx-x)*.07;y+=(ty-y)*.07;H.style.setProperty('--px',x.toFixed(3));H.style.setProperty('--py',y.toFixed(3));raf=(Math.abs(tx-x)>.002||Math.abs(ty-y)>.002)?requestAnimationFrame(lp):0;}
function set(a,b){if(!on())return;tx=Math.max(-1,Math.min(1,a));ty=Math.max(-1,Math.min(1,b));if(!raf)raf=requestAnimationFrame(lp);}
addEventListener('pointermove',function(e){if(e.pointerType==='mouse')set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);},{passive:true});
addEventListener('deviceorientation',function(e){if(e.gamma==null)return;set(e.gamma/28,(e.beta-50)/28);},{passive:true});
addEventListener('message',function(e){var d=e.data;if(d&&d.tsPad&&d.tsPad.length===2)set(d.tsPad[0]*2-1,d.tsPad[1]*2-1);});
})();
