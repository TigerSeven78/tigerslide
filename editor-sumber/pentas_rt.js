/* pentas editor: parallax dari editor + main langkah slaid semasa */
addEventListener('message',function(e){var d=e.data;if(!d)return;
  if(d.tsPx&&d.tsPx.length===2){try{dispatchEvent(new PointerEvent('pointermove',{clientX:d.tsPx[0]*innerWidth,clientY:d.tsPx[1]*innerHeight,pointerType:'mouse',bubbles:true}));}catch(x){}}
  if(d.tsPentas==='main'){var m=mx(sl[s]),t=setInterval(function(){if(l>=m){clearInterval(t);return;}l++;p(0);},600);}
});
