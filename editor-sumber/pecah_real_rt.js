/* ===== KESAN PECAH REALISTIK: kaca, cermin, kertas koyak =====
   Menggantikan cabang kaca/cermin/kertas dalam pcMain. Kesan lain kekal. */
var pcMain0=pcMain;
pcMain=function(j,c,bk,vv){if(j!=='kaca'&&j!=='cermin'&&j!=='kertas')return pcMain0(j,c,bk,vv);
  pcHabis();var W=innerWidth,H=innerHeight,BG=pcBG(),L=Math.hypot(W,H);
  pcBox=document.createElement('div');pcBox.className='pc-box pc-'+j+' pc-real';
  if(bk&&bk!==document.body.className){pcBox.className+=' '+bk.split(/\s+/).filter(function(x){return /^(rbs|tm-|tm2-)/.test(x);}).join(' ');if(vv)pcBox.style.cssText=vv;}
  document.body.appendChild(pcBox);
  function habis(ms){pcT.push(setTimeout(pcHabis,ms));}
  if(pcRingan()){var e0=pcKeping(c,[[0,0],[W,0],[W,H],[0,H]],BG);pcAnim(e0,[{opacity:1},{opacity:0}],{duration:450,fill:'forwards'});habis(500);return;}
  var pt=pcPt&&pcPt[0]>0?pcPt:[W*pcR(.4,.6),H*pcR(.38,.56)];pcPt=null;
  if(j==='kertas')return pcKoyak(c,BG,W,H,habis);
  pcKacaReal(j==='cermin',c,BG,W,H,L,pt,habis);
};
function pcF(n){return n.toFixed(1);}
/* garis bergerigi antara dua titik (hanya untuk lukisan retakan) */
function pcJag(a,b,amp){var dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,m=Math.max(2,Math.round(d/28)),s='';
  for(var i=1;i<m;i++){var t=i/m,o=pcR(-amp,amp);s+=' L'+pcF(a[0]+dx*t+nx*o)+' '+pcF(a[1]+dy*t+ny*o);}return s+' L'+pcF(b[0])+' '+pcF(b[1]);}
/* ---------- KACA / CERMIN ---------- */
function pcKacaReal(cm,c,BG,W,H,L,pt,habis){
  var R=cm?[0,L*.035,L*.085,L*.17,L*.31,L*1.4]:[0,L*.045,L*.12,L*.27,L*1.4],n=cm?13:11,M=pcJejari(pt[0],pt[1],n,R),NS='http://www.w3.org/2000/svg';
  /* serpihan: klon slaid + kilauan berlainan sudut + tepi kaca */
  var K=M.P.map(function(q){var e=pcKeping(c,q.p,BG),g=e.querySelector('.pc-g');
    if(g){var a=pcR(0,360);g.style.background='linear-gradient('+a.toFixed(0)+'deg,rgba(255,255,255,0) 30%,rgba(255,255,255,'+pcR(.18,.5).toFixed(2)+') 48%,rgba(255,255,255,0) 62%),linear-gradient('+(a+90).toFixed(0)+'deg,rgba(160,205,255,.10),rgba(255,255,255,.04))';}
    var sv=document.createElementNS(NS,'svg');sv.setAttribute('class','pc-svg pc-tepi');sv.setAttribute('viewBox','0 0 '+W+' '+H);
    var pts=q.p.map(function(p){return pcF(p[0])+','+pcF(p[1]);}).join(' ');
    sv.innerHTML='<polygon points="'+pts+'" class="pc-tg"/><polygon points="'+pts+'" class="pc-tc"/>';e.appendChild(sv);return e;});
  /* retakan merebak dari titik hentaman */
  var gl='',nr=M.V.length-1;
  M.A.forEach(function(a,i){var d='M'+pcF(pt[0])+' '+pcF(pt[1]),prev=pt;for(var k=1;k<nr;k++){d+=pcJag(prev,M.V[k][i],k===1?1.2:2.4);prev=M.V[k][i];}
    var ujung=M.V[nr][i],ext=[prev[0]+(ujung[0]-prev[0])*.35,prev[1]+(ujung[1]-prev[1])*.35];d+=pcJag(prev,ext,3);
    gl+='<path pathLength="1" d="'+d+'" style="animation-delay:0s"/>';
    /* cabang kecil */
    if(Math.random()<.75){var k2=1+Math.floor(pcR(0,nr-1)),b0=M.V[k2][i],ang=a+pcR(-.9,.9),len=pcR(20,70)*(1+k2*.6),b1=[b0[0]+Math.cos(ang)*len,b0[1]+Math.sin(ang)*len];
      gl+='<path pathLength="1" class="pc-cb" d="M'+pcF(b0[0])+' '+pcF(b0[1])+pcJag(b0,b1,2)+'" style="animation-delay:'+(k2*.06+.08).toFixed(2)+'s"/>';}});
  for(var k=1;k<nr;k++){var d='M'+pcF(M.V[k][0][0])+' '+pcF(M.V[k][0][1]);for(var i=1;i<=n;i++)d+=pcJag(M.V[k][i-1],M.V[k][i%n],1.6+k*.4);
    gl+='<path pathLength="1" class="pc-cin" d="'+d+'" style="animation-delay:'+(.05+k*.07).toFixed(2)+'s"/>';}
  /* hentaman: bintang retak halus */
  var hb='';for(var i=0;i<18;i++){var a=pcR(0,6.283),r=pcR(6,cm?34:26);hb+='<path d="M'+pcF(pt[0])+' '+pcF(pt[1])+' L'+pcF(pt[0]+Math.cos(a)*r)+' '+pcF(pt[1]+Math.sin(a)*r)+'"/>';}
  var sv=pcSvg(W,H,'<defs><radialGradient id="pcHg"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#eaf3ff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
    '<g class="pc-retak2 bayang">'+gl+'</g><g class="pc-retak2">'+gl+'</g><g class="pc-hancur">'+hb+'</g><circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(cm?26:20)+'" fill="url(#pcHg)" class="pc-impak2"/>');
  pcBox.appendChild(sv);pcBunyi('retak');
  /* serpihan halus berkilau (kanvas) */
  var cv=document.createElement('canvas'),dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.className='pc-cv pc-cvk';pcBox.appendChild(cv);
  var g=cv.getContext('2d');g.scale(dpr,dpr);
  /* sedikit "mendap": serpihan teranjak 1–3px selepas retak (pembiasan) */
  pcT.push(setTimeout(function(){K.forEach(function(e,i){var q=M.P[i],dx=e._c[0]-pt[0],dy=e._c[1]-pt[1],d=Math.hypot(dx,dy)||1,s=pcR(.6,2.6)/(1+q.k*.3);
    e.style.transform='translate('+pcF(dx/d*s)+'px,'+pcF(dy/d*s+pcR(0,1.2))+'px) rotate('+pcR(-.35,.35).toFixed(2)+'deg)';
    var gg=e.querySelector('.pc-g');if(gg)gg.style.opacity=pcR(.35,.85).toFixed(2);});},140));
  var tunda=cm?720:620;
  if(cm){var fl=document.createElement('div');fl.className='pc-kilat';pcBox.appendChild(fl);pcT.push(setTimeout(function(){pcAnim(fl,[{opacity:0},{opacity:.85,offset:.15},{opacity:0}],{duration:560,fill:'forwards'});},tunda-50));}
  pcT.push(setTimeout(function(){pcBunyi(cm?'cermin':'kaca');pcAnim(sv,[{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});
    var Gv=cm?2300:2700;/* graviti px/s² */
    K.forEach(function(e,i){var q=M.P[i],dx=e._c[0]-pt[0],dy=e._c[1]-pt[1],d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,lk=q.k,
      kuat=(cm?1.25:1)*Math.max(.25,1-lk*.2),vx=ux*pcR(60,260)*kuat,vy=uy*pcR(40,180)*kuat-pcR(40,160)*kuat,vz=pcR(120,520)*kuat*(lk<2?1.6:.8),
      wx=pcR(-420,420),wy=pcR(-420,420),wz=pcR(-160,160),T=pcR(1.15,1.6),st=e.style.transform||'',
      lambat=lk*55+(lk>=nr-2?pcR(60,320):pcR(0,90)),kf=[];
      for(var s=0;s<=8;s++){var t=T*s/8,x=vx*t,y=vy*t+.5*Gv*t*t,z=vz*t-.5*vz*t*t/T;
        kf.push({transform:st+' translate3d('+pcF(x)+'px,'+pcF(y)+'px,'+pcF(z)+'px) rotateX('+pcF(wx*t)+'deg) rotateY('+pcF(wy*t)+'deg) rotateZ('+pcF(wz*t)+'deg)',opacity:s<7?1:(s===7?.9:0)});}
      pcAnim(e,kf,{duration:T*1000,delay:lambat,easing:'linear',fill:'forwards'});
      var gg=e.querySelector('.pc-g');if(gg)pcAnim(gg,[{opacity:+gg.style.opacity||.5},{opacity:1,offset:.3},{opacity:.3,offset:.6},{opacity:.9}],{duration:T*1000,delay:lambat,fill:'forwards'});});
    /* kanvas: serpihan kecil + kilauan */
    var P=[],N=cm?110:80;for(var i=0;i<N;i++){var a=pcR(0,6.283),sp=pcR(80,620);P.push({x:pt[0]+pcR(-18,18),y:pt[1]+pcR(-18,18),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-pcR(80,300),r:pcR(2,9),a:pcR(0,6.28),w:pcR(-14,14),
      s:[pcR(.5,1),pcR(.5,1),pcR(.5,1)],l:pcR(.9,1.8)});}
    var t0=performance.now(),last=t0;
    function fr(now){if(!pcBox)return;var dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;last=now;g.clearRect(0,0,W,H);var hidup=0;
      for(var i=0;i<P.length;i++){var p=P[i];if(t>p.l)continue;hidup++;p.vy+=Gv*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;
        var al=Math.max(0,1-t/p.l),kil=.5+.5*Math.sin(p.a*3);g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=al;
        g.beginPath();g.moveTo(-p.r*p.s[0],-p.r*.4);g.lineTo(p.r*p.s[1],-p.r*.2*p.s[2]);g.lineTo(0,p.r*p.s[2]);g.closePath();
        g.fillStyle='rgba('+(200+55*kil|0)+','+(225+30*kil|0)+',255,'+(.25+.5*kil).toFixed(2)+')';g.fill();g.lineWidth=.8;g.strokeStyle='rgba(255,255,255,'+(.4+.6*kil).toFixed(2)+')';g.stroke();g.restore();
        if(kil>.96){g.globalAlpha=al;g.fillStyle='#fff';g.fillRect(p.x-1,p.y-4,2,8);g.fillRect(p.x-4,p.y-1,8,2);}}
      g.globalAlpha=1;if(hidup)requestAnimationFrame(fr);}
    requestAnimationFrame(fr);
  },tunda));
  habis(tunda+2400);}
/* ---------- KERTAS KOYAK ---------- */
function pcKoyak(c,BG,W,H,habis){var NS='http://www.w3.org/2000/svg',x0=W*pcR(.4,.6),T=[],n=70,x=x0,arah=0;
  for(var i=0;i<=n;i++){arah+=pcR(-.9,.9);arah*=.82;x+=arah*4+pcR(-3.2,3.2)+(x0-x)*.04;T.push([x,-30+(H+60)*i/n]);}
  var Lp=[[-80,-30]].concat(T).concat([[-80,H+30]]),Rp=T.slice().concat([[W+80,H+30],[W+80,-30]]);
  var tp='M'+T.map(function(p){return pcF(p[0])+' '+pcF(p[1]);}).join(' L');
  function serat(sisi){var s='';for(var i=0;i<T.length-1;i++){if(Math.random()<.55)continue;var p=T[i],m=pcR(0,1),y=p[1]+(T[i+1][1]-p[1])*m,xx=p[0]+(T[i+1][0]-p[0])*m,l=pcR(3,9);
      s+='<path d="M'+pcF(xx)+' '+pcF(y)+' q'+pcF(sisi*l*.5)+' '+pcF(pcR(-3,3))+' '+pcF(sisi*l)+' '+pcF(pcR(-4,4))+'"/>';}return s;}
  function tepi(id,sisi,tebal){var off=sisi*tebal*.45;
    return '<defs><filter id="'+id+'" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.2 .35" numOctaves="3" seed="'+Math.floor(pcR(1,99))+'"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></defs>'+
      '<g transform="translate('+pcF(off)+' 0)"><path d="'+tp+'" class="pc-kb" filter="url(#'+id+')"/><path d="'+tp+'" class="pc-kt" style="stroke-width:'+tebal+'px" filter="url(#'+id+')"/></g><g class="pc-serat">'+serat(sisi)+'</g>';}
  function sebelah(poly,sisi,tebal){var w=document.createElement('div');w.className='pc-kw';pcBox.appendChild(w);var e=pcKeping(c,poly,BG);w.appendChild(e);
    var sv=document.createElementNS(NS,'svg');sv.setAttribute('class','pc-svg');sv.setAttribute('viewBox','0 0 '+W+' '+H);sv.innerHTML=tepi('pck'+sisi+Date.now(),sisi,tebal);e.appendChild(sv);
    var sh=document.createElement('i');sh.className='pc-lipat '+(sisi<0?'kiri':'kanan');e.appendChild(sh);return {w:w,e:e,sh:sh};}
  var A=sebelah(Lp,-1,4),B=sebelah(Rp,1,9);
  /* garis koyakan merebak dari atas ke bawah */
  var gk=pcSvg(W,H,'<path d="'+tp+'" pathLength="1" class="pc-garis-koyak"/>');pcBox.appendChild(gk);
  var bt=T[0],bb=T[T.length-1];
  A.w.style.transformOrigin=pcF(bb[0])+'px '+pcF(H+40)+'px';B.w.style.transformOrigin=pcF(bb[0])+'px '+pcF(H+40)+'px';
  pcBunyi('kertas');
  /* fasa 1 (0–650ms): koyakan terbuka dari atas, kertas tegang & sedikit terangkat */
  var D1=650;
  pcAnim(A.w,[{transform:'none'},{transform:'rotate(-.6deg) translateX(-3px)',offset:.45},{transform:'rotate(-1.6deg) translate(-8px,-4px)'}],{duration:D1,easing:'cubic-bezier(.3,.1,.5,1)',fill:'forwards'});
  pcAnim(B.w,[{transform:'none'},{transform:'rotate(.6deg) translateX(3px)',offset:.45},{transform:'rotate(1.6deg) translate(8px,-4px)'}],{duration:D1,easing:'cubic-bezier(.3,.1,.5,1)',fill:'forwards'});
  pcAnim(gk,[{opacity:1},{opacity:1,offset:.85},{opacity:0}],{duration:D1+100,fill:'forwards'});
  /* fasa 2: kertas melengkung, berpusing dan jatuh */
  pcT.push(setTimeout(function(){
    A.w.style.transformOrigin='0px '+pcF(H*.5)+'px';B.w.style.transformOrigin=W+'px '+pcF(H*.5)+'px';
    var kA=[],kB=[],T2=1.6,Gv=1050;
    for(var s=0;s<=8;s++){var t=T2*s/8,y=.5*Gv*t*t-60*t,lk=Math.min(1,t/.55);
      kA.push({transform:'translate('+pcF(-8-W*.22*t)+'px,'+pcF(y-4)+'px) rotate('+pcF(-1.6-26*t)+'deg) rotateY('+pcF(-62*lk)+'deg) rotateX('+pcF(10*t)+'deg)'});
      kB.push({transform:'translate('+pcF(8+W*.2*t)+'px,'+pcF(y*1.05-4)+'px) rotate('+pcF(1.6+22*t)+'deg) rotateY('+pcF(58*lk)+'deg) rotateX('+pcF(12*t)+'deg)'});}
    pcAnim(A.w,kA,{duration:T2*1000,easing:'linear',fill:'forwards'});pcAnim(B.w,kB,{duration:T2*1000,delay:70,easing:'linear',fill:'forwards'});
    [A,B].forEach(function(X,i){pcAnim(X.sh,[{opacity:0},{opacity:.85,offset:.35},{opacity:.6}],{duration:T2*1000,delay:i*70,fill:'forwards'});});
  },D1));
  habis(D1+1800);}
