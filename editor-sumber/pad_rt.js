/* --- penunjuk TV: pad sentuh telefon + tetikus/air mouse --- */
(function(){
var CUR="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44"><path d="M5 3l30 17-13 3-6 13z" fill="#fff" stroke="#0B2463" stroke-width="3" stroke-linejoin="round"/></svg>');
var st=document.createElement('style');st.textContent='html.tv-tetikus,html.tv-tetikus *{cursor:url("'+CUR+'") 5 3,auto!important}'+
 '#tvPtr{position:fixed;left:0;top:0;width:44px;height:44px;margin:-3px 0 0 -5px;z-index:2147483646;pointer-events:none;opacity:0;transition:opacity .3s;filter:drop-shadow(0 4px 10px rgba(0,0,0,.45))}'+
 '#tvPtr.on{opacity:1}#tvPtr i{position:absolute;left:-18px;top:-20px;width:44px;height:44px;border-radius:50%;border:3px solid #C9A35A;opacity:0;transform:scale(.4)}'+
 '#tvPtr.klik i{animation:tvK .45s ease-out}@keyframes tvK{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:scale(1.6)}}'+
 '.tv-hover{outline:3px solid #C9A35A!important;outline-offset:3px}';
document.head.appendChild(st);
var P=document.createElement('div');P.id='tvPtr';P.innerHTML='<img alt="" width="44" height="44" src="'+CUR+'"><i></i>';document.body.appendChild(P);
var x=innerWidth/2,y=innerHeight/2,tHide=null,hv=null;
function boleh(el){return el&&el.closest&&el.closest('button,a,.kaca,[data-tog],[data-ke],[data-f],.kad,.card,[role=button],[onclick],summary,.ts-3d,[tabindex]');}
function letak(){P.style.transform='translate('+x+'px,'+y+'px)';P.classList.add('on');clearTimeout(tHide);tHide=setTimeout(function(){P.classList.remove('on');if(hv){hv.classList.remove('tv-hover');hv=null;}},5000);
  var el=document.elementFromPoint(x,y),b=boleh(el);if(b!==hv){if(hv)hv.classList.remove('tv-hover');hv=b;if(hv)hv.classList.add('tv-hover');}}
function klik(){var el=document.elementFromPoint(x,y);if(!el)return;P.classList.remove('klik');void P.offsetWidth;P.classList.add('klik');
  var o={bubbles:true,cancelable:true,clientX:x,clientY:y,view:window,pointerId:77,pointerType:'mouse',isPrimary:true,button:0};
  try{el.dispatchEvent(new PointerEvent('pointerdown',o));}catch(e){}el.dispatchEvent(new MouseEvent('mousedown',o));
  try{el.dispatchEvent(new PointerEvent('pointerup',o));}catch(e){}el.dispatchEvent(new MouseEvent('mouseup',o));el.dispatchEvent(new MouseEvent('click',o));
  letak();}
addEventListener('message',function(e){var d=e.data;if(!d)return;
  if(d.tsPad){x=Math.max(0,Math.min(innerWidth-2,x+d.tsPad[0]));y=Math.max(0,Math.min(innerHeight-2,y+d.tsPad[1]));letak();}
  else if(d.tsKlik)klik();
  else if(d.tsTengah){x=innerWidth/2;y=innerHeight/2;letak();}});
/* tetikus / air mouse: penunjuk besar, sorot benda boleh klik, sembunyi bila diam */
var tM=null;addEventListener('mousemove',function(e){if(e.pointerId===77)return;document.documentElement.classList.add('tv-tetikus');clearTimeout(tM);tM=setTimeout(function(){document.documentElement.classList.remove('tv-tetikus');},4000);
  var b=boleh(e.target);if(b!==hv){if(hv)hv.classList.remove('tv-hover');hv=b;if(hv)hv.classList.add('tv-hover');}},{passive:true});
})();
