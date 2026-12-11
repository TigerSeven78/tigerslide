/* ===== KESAN PECAH (masa jalan tayangan) =====
   Slaid dengan data-pc="kaca|cermin|kertas|piksel|kepingan|debu" dimasuki dengan slaid lama pecah di atasnya.
   Slaid lama diklon (DOM) dan dipotong dengan clip-path; slaid baharu sudah aktif di bawah. Bunyi disintesis. */
var PCJ={kaca:1,cermin:1,kertas:1,piksel:1,kepingan:1,debu:1},pcAkhir=s,pcBox=null,pcPt=null,pcT=[];
document.addEventListener('pointerdown',function(e){pcPt=[e.clientX,e.clientY];},true);
function pcR(a,b){return a+Math.random()*(b-a);}
function pcRingan(){return document.body.classList.contains('ringan')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);}
function pcHabis(){pcT.forEach(clearTimeout);pcT=[];if(pcBox&&pcBox.parentNode)pcBox.parentNode.removeChild(pcBox);pcBox=null;}
function pcKlon(){var vp=G('vp')||st.parentNode,c=vp.cloneNode(true);
  [].forEach.call(c.querySelectorAll('.slaid'),function(e){if(!e.classList.contains('aktif'))e.parentNode.removeChild(e);});
  [].forEach.call(c.querySelectorAll('#nav,#tsPeta,#tsToast,video,iframe,audio,canvas,.kw-b'),function(e){e.parentNode.removeChild(e);});
  c.classList.add('pc-k');return c;}
function pcWarna(){var a=pcBox&&pcBox.querySelector('.slaid h1'),h=a?getComputedStyle(a).color:'#334',e=a&&a.querySelector('em'),k=e?getComputedStyle(e).color:'#c9a35a';
  if(/rgba\(0, 0, 0, 0\)/.test(k))k='#c9a35a';return [h,k,'rgba(255,255,255,.95)'];}
function pcBG(){var b=getComputedStyle(document.body);return b.backgroundColor+' '+(b.backgroundImage!=='none'?b.backgroundImage:'');}
function pcKeping(c,poly,BG){var d=document.createElement('div'),cx=0,cy=0;poly.forEach(function(p){cx+=p[0];cy+=p[1];});cx/=poly.length;cy/=poly.length;
  var cp='polygon('+poly.map(function(p){return p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px';}).join(',')+')';
  d.className='pc-s';d.style.webkitClipPath=cp;d.style.clipPath=cp;d.style.transformOrigin=cx+'px '+cy+'px';d.style.background=BG;
  d.appendChild(c.cloneNode(true));var g=document.createElement('i');g.className='pc-g';d.appendChild(g);d._c=[cx,cy];pcBox.appendChild(d);return d;}
function pcAnim(el,kf,o){if(!el.animate){el.style.opacity=0;return;}return el.animate(kf,o);}
function pcSvg(w,h,isi){var n='http://www.w3.org/2000/svg',v=document.createElementNS(n,'svg');v.setAttribute('viewBox','0 0 '+w+' '+h);v.setAttribute('class','pc-svg');v.innerHTML=isi;return v;}
/* mesh jejari: sinar x cincin, bucu dikongsi supaya kepingan bercantum tepat */
function pcJejari(cx,cy,n,R){var A=[],a0=pcR(0,6.28);for(var i=0;i<n;i++)A.push(a0+(i+pcR(-.28,.28))*6.2832/n);
  var V=R.map(function(r){return A.map(function(a){var q=r*pcR(.82,1.18);return [cx+Math.cos(a)*q,cy+Math.sin(a)*q];});}),P=[];
  for(var k=0;k<R.length-1;k++)for(var i=0;i<n;i++){var j=(i+1)%n;P.push({p:k===0?[[cx,cy],V[1][i],V[1][j]]:[V[k][i],V[k][j],V[k+1][j],V[k+1][i]],k:k,a:(A[i]+A[j])/2+(j===0?Math.PI:0)});}
  return {P:P,V:V,A:A};}
/* ---------- bunyi ---------- */
function pcBunyi(j){if(!snd||SEMUA||AUTO)return;var a=ac();if(a)try{PCB(a,j);}catch(e){}}
/* ---------- kesan ---------- */
var PCV=['--p-bg','--p-card','--p-ink','--p-mut','--p-pri','--p-pri2','--p-ak','--p-ak2','--p-soft','--p-on','--p-hud','--p-hud2','--p-sbg','--p-sak','--navy','--navy2','--gold','--gold2','--gold-tx','--ink','--sub','--mute'];
function pcVars(){var c=getComputedStyle(document.body);return PCV.map(function(v){var x=c.getPropertyValue(v);return x?v+':'+x.trim():'';}).filter(Boolean).join(';');}
function pcMain(j,c,bk,vv){pcHabis();var W=innerWidth,H=innerHeight,BG=pcBG(),L=Math.hypot(W,H);
  pcBox=document.createElement('div');pcBox.className='pc-box pc-'+j;if(bk&&bk!==document.body.className){pcBox.className+=' '+bk.split(/\s+/).filter(function(x){return /^(rbs|tm-|tm2-)/.test(x);}).join(' ');if(vv)pcBox.style.cssText=vv;}document.body.appendChild(pcBox);
  function habis(ms){pcT.push(setTimeout(pcHabis,ms));}
  if(pcRingan()){var e=pcKeping(c,[[0,0],[W,0],[W,H],[0,H]],BG);pcAnim(e,[{opacity:1},{opacity:0}],{duration:450,fill:'forwards'});habis(500);return;}
  var pt=pcPt&&pcPt[0]>0?pcPt:[W*pcR(.42,.58),H*pcR(.4,.55)];pcPt=null;
  if(j==='kaca'||j==='cermin'){
    var cm=j==='cermin',M=pcJejari(pt[0],pt[1],cm?10:9,cm?[0,L*.09,L*.24,L*.5,L*1.4]:[0,L*.13,L*.36,L*1.4]);
    var K=M.P.map(function(q){return pcKeping(c,q.p,BG);});
    var gl='';M.A.forEach(function(a,i){var p=M.V[M.V.length-2][i];gl+='<path d="M'+pt[0]+' '+pt[1]+' L'+p[0].toFixed(0)+' '+p[1].toFixed(0)+'"/>';});
    for(var k=1;k<M.V.length-1;k++)gl+='<path d="M'+M.V[k].map(function(p){return p[0].toFixed(0)+' '+p[1].toFixed(0);}).join(' L')+' Z"/>';
    var sv=pcSvg(W,H,'<g class="pc-retak">'+gl+'</g><circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="10" class="pc-impak"/>');pcBox.appendChild(sv);
    pcBunyi('retak');var tunda=cm?520:460;
    if(cm){var fl=document.createElement('div');fl.className='pc-kilat';pcBox.appendChild(fl);pcT.push(setTimeout(function(){pcAnim(fl,[{opacity:0},{opacity:.92,offset:.18},{opacity:0}],{duration:620,fill:'forwards'});},tunda-60));}
    pcT.push(setTimeout(function(){pcBunyi(cm?'cermin':'kaca');pcAnim(sv,[{opacity:1},{opacity:0}],{duration:240,fill:'forwards'});
      K.forEach(function(e,i){var q=M.P[i],dx=e._c[0]-pt[0],dy=e._c[1]-pt[1],d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,dur,kf;
        if(cm){var z=pcR(120,520),m=pcR(180,560);dur=pcR(1900,2600);
          kf=[{transform:'translate3d(0,0,0) rotate3d(1,1,0,0deg)',opacity:1},{transform:'translate3d('+(ux*m*.25)+'px,'+(uy*m*.25)+'px,'+(z*.3)+'px) rotate3d('+pcR(-1,1).toFixed(2)+','+pcR(-1,1).toFixed(2)+','+pcR(-.4,.4).toFixed(2)+','+pcR(20,60)+'deg)',opacity:1,offset:.3},
              {transform:'translate3d('+(ux*m)+'px,'+(uy*m+pcR(60,220))+'px,'+z+'px) rotate3d('+pcR(-1,1).toFixed(2)+','+pcR(-1,1).toFixed(2)+','+pcR(-.4,.4).toFixed(2)+','+pcR(120,260)+'deg)',opacity:0}];kf.splice(2,0,{opacity:1,offset:.72});
          pcAnim(e,kf,{duration:dur,delay:q.k*40,easing:'cubic-bezier(.16,.7,.3,1)',fill:'forwards'});}
        else{dur=pcR(950,1450);var fx=ux*pcR(30,150),fy=H*pcR(1.05,1.5);
          kf=[{transform:'translate3d(0,0,0) rotate(0deg) rotateX(0deg)',opacity:1},{transform:'translate3d('+(fx*.2)+'px,'+(uy*14-6)+'px,0) rotate('+pcR(-6,6)+'deg)',opacity:1,offset:.14},
              {transform:'translate3d('+fx+'px,'+fy+'px,0) rotate('+pcR(-75,75)+'deg) rotateX('+pcR(-80,80)+'deg)',opacity:.85}];
          pcAnim(e,kf,{duration:dur,delay:q.k*55+pcR(0,90),easing:'cubic-bezier(.5,0,.85,.45)',fill:'forwards'});}
        var g=e.querySelector('.pc-g');if(g)pcAnim(g,[{opacity:0},{opacity:1,offset:.25},{opacity:.4}],{duration:900,fill:'forwards'});});
    },tunda));habis(tunda+2500);return;}
  if(j==='kertas'){var x0=W*pcR(.42,.58),T=[],n=28,x=x0;for(var i=0;i<=n;i++){x+=pcR(-16,16)+(x0-x)*.15;T.push([x,-20+(H+40)*i/n]);}
    var Lp=[[-60,-20]].concat(T).concat([[-60,H+20]]),Rp=T.slice().concat([[W+60,H+20],[W+60,-20]]);
    var tp='M'+T.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L'),fid='pcr'+Date.now();
    var tepi='<defs><filter id="'+fid+'"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="'+Math.floor(pcR(1,99))+'"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs><path d="'+tp+'" class="pc-tb" filter="url(#'+fid+')"/><path d="'+tp+'" class="pc-tt" filter="url(#'+fid+')"/>';
    var A=pcKeping(c,Lp,BG),B=pcKeping(c,Rp,BG);A.appendChild(pcSvg(W,H,tepi));B.appendChild(pcSvg(W,H,tepi.replace(new RegExp(fid,'g'),fid+'b')));
    A.style.transformOrigin='0px '+H+'px';B.style.transformOrigin=W+'px '+H+'px';pcBunyi('kertas');
    pcAnim(A,[{transform:'none'},{transform:'translateX(-16px) rotate(-2.2deg)',offset:.32},{transform:'translate(-42vw,125vh) rotate(-32deg)'}],{duration:1650,easing:'cubic-bezier(.45,0,.75,.6)',fill:'forwards'});
    pcAnim(B,[{transform:'none'},{transform:'translateX(16px) rotate(2deg)',offset:.32},{transform:'translate(40vw,130vh) rotate(26deg)'}],{duration:1750,easing:'cubic-bezier(.45,0,.75,.6)',fill:'forwards'});
    habis(1850);return;}
  if(j==='piksel'){var C=W/H>1.2?8:5,R=Math.max(3,Math.round(C*H/W)),bw=W/C,bh=H/R,list=[];
    for(var r=0;r<R;r++)for(var q=0;q<C;q++){var e=pcKeping(c,[[q*bw,r*bh],[(q+1)*bw,r*bh],[(q+1)*bw,(r+1)*bh],[q*bw,(r+1)*bh]],BG);e.classList.add('pc-px');list.push({e:e,o:q*1.2+r*.5+pcR(0,2.2)});}
    pcBunyi('piksel');list.forEach(function(b){var d=b.o*55;
      pcAnim(b.e,[{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate(0,0) scale(.88)',opacity:1,offset:.25},{transform:'translate(0,'+(-bh*.15)+'px) scale(.7)',opacity:1,offset:.45},{transform:'translate('+pcR(-40,40)+'px,'+(H*1.1)+'px) scale(.5)',opacity:0}],{duration:1100,delay:d*1.25,easing:'steps(10,end)',fill:'forwards'});});
    habis(2000);return;}
  if(j==='kepingan'){var C=5,R=3,P=[];for(var r=0;r<=R;r++){P.push([]);for(var q=0;q<=C;q++){var ex=q>0&&q<C,ey=r>0&&r<R;P[r].push([W*q/C+(ex?pcR(-.3,.3)*W/C:0),H*r/R+(ey?pcR(-.3,.3)*H/R:0)]);}}
    var T=[];for(var r=0;r<R;r++)for(var q=0;q<C;q++){var a=P[r][q],b=P[r][q+1],cc=P[r+1][q+1],d=P[r+1][q];if((q+r)%2){T.push([a,b,cc]);T.push([a,cc,d]);}else{T.push([a,b,d]);T.push([b,cc,d]);}}
    pcBunyi('kepingan');T.forEach(function(t){var e=pcKeping(c,t,BG),dx=e._c[0]-W/2,dy=e._c[1]-H/2,m=pcR(.25,.7);
      pcAnim(e,[{transform:'translate3d(0,0,0) rotate3d(1,0,0,0deg)',opacity:1},
        {transform:'translate3d('+(dx*m*.35)+'px,'+(dy*m*.35-30)+'px,'+pcR(40,200)+'px) rotate3d('+pcR(-1,1).toFixed(2)+','+pcR(-1,1).toFixed(2)+','+pcR(-.5,.5).toFixed(2)+','+pcR(25,70)+'deg)',opacity:1,offset:.4},
        {transform:'translate3d('+(dx*m*1.2)+'px,'+(dy*m*1.1-pcR(80,260))+'px,'+pcR(-200,600)+'px) rotate3d('+pcR(-1,1).toFixed(2)+','+pcR(-1,1).toFixed(2)+','+pcR(-.5,.5).toFixed(2)+','+pcR(110,260)+'deg)',opacity:0}],
        {duration:pcR(1900,2600),delay:pcR(0,260),easing:'cubic-bezier(.22,.6,.3,1)',fill:'forwards'});});
    habis(3000);return;}
  if(j==='debu'){var e=pcKeping(c,[[0,0],[W,0],[W,H],[0,H]],BG);e.classList.add('pc-dbs');var cv=document.createElement('canvas'),dpr=Math.min(2,devicePixelRatio||1);
    cv.width=W*dpr;cv.height=H*dpr;cv.className='pc-cv';pcBox.appendChild(cv);var g=cv.getContext('2d'),wr=pcWarna(),pt2=[],t0=performance.now(),DUR=1500;g.scale(dpr,dpr);pcBunyi('debu');
    function fr(now){var t=(now-t0)/1000,fx=(t/(DUR/1000))*(W*1.25)-W*.1;
      if(t*1000<DUR)for(var i=0;i<46;i++)pt2.push({x:fx+pcR(-60,20),y:pcR(0,H),vx:pcR(30,170),vy:pcR(-90,-5),s:pcR(1,3.2),l:pcR(.9,2),a:0,c:wr[Math.random()<.55?0:(Math.random()<.6?1:2)]});
      g.clearRect(0,0,W,H);var hidup=0;for(var i=0;i<pt2.length;i++){var p=pt2[i];p.a+=1/60;if(p.a>p.l)continue;hidup++;p.x+=p.vx/60;p.y+=p.vy/60;p.vx*=1.01;g.globalAlpha=Math.max(0,1-p.a/p.l);g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s);}
      if((t*1000<DUR||hidup)&&pcBox)requestAnimationFrame(fr);}
    requestAnimationFrame(fr);habis(DUR+2300);return;}
  pcHabis();
}
var p_pc=p;p=function(a){var d=pcAkhir;
  if(a>0&&d!==s&&d>=0&&!SEMUA&&!AUTO&&sl[s]&&PCJ[sl[s].dataset.pc]&&sl[d]){var c=pcKlon(),bk=document.body.className,vv=pcVars();p_pc(a);pcAkhir=s;try{pcMain(sl[s].dataset.pc,c,bk,vv);}catch(x){pcHabis();}return;}
  p_pc(a);pcAkhir=s;};
