/* bunyi kesan pecah (disintesis) — dikongsi runtime & editor */
function PCB(a,j){function pcR(x,y){return x+Math.random()*(y-x);}var t=a.currentTime+.02,D=a.destination;
  function hg(d){var b=a.createBuffer(1,Math.ceil(a.sampleRate*d),a.sampleRate),x=b.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=Math.random()*2-1;var n=a.createBufferSource();n.buffer=b;return n;}
  function nd(f,ty,t0,dur,v,f2){var o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(g);g.connect(D);o.start(t0);o.stop(t0+dur+.05);}
  function bh(t0,dur,ty,fq,v,q){var n=hg(dur),f=a.createBiquadFilter(),g=a.createGain();f.type=ty;f.frequency.value=fq;if(q)f.Q.value=q;g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);n.connect(f);f.connect(g);g.connect(D);n.start(t0);return {f:f,g:g};}
  function kaca(t0,v){bh(t0,1,'highpass',2800,.42*v);nd(75,'sine',t0,.45,.45*v,40);for(var i=0;i<16;i++)nd(pcR(2200,7000),'sine',t0+pcR(0,.7),pcR(.08,.35),pcR(.03,.09)*v);}
  if(j==='retak'){bh(t,.09,'highpass',2400,.38);nd(160,'triangle',t,.14,.22,90);}
  else if(j==='kaca')kaca(t,1);
  else if(j==='cermin'){nd(52,'sine',t,1.8,.75,28);bh(t,.25,'lowpass',900,.5);kaca(t+.04,1.1);for(var i=0;i<6;i++)nd(pcR(3000,5200),'triangle',t+.5+i*.12,.6,.035);}
  else if(j==='kertas'){var n=hg(1.1),f=a.createBiquadFilter(),g=a.createGain();f.type='bandpass';f.frequency.value=1700;f.Q.value=.6;g.gain.setValueAtTime(.0001,t);
    for(var k=0;k<44;k++){var tk=t+k*.0145+pcR(0,.006);g.gain.setValueAtTime(pcR(.08,.6)*(k<6?k/6:1),tk);g.gain.setValueAtTime(pcR(.01,.08),tk+.006);}g.gain.exponentialRampToValueAtTime(.0001,t+.75);n.connect(f);f.connect(g);g.connect(D);n.start(t);
    for(var k=0;k<14;k++)bh(t+pcR(0,.62),pcR(.01,.03),'highpass',pcR(3500,6500),pcR(.05,.16));
    bh(t+.66,.55,'lowpass',700,.18);bh(t+.7,.35,'bandpass',300,.12,.8);}
  else if(j==='piksel'){for(var k=0;k<12;k++)nd(880*Math.pow(.86,k),'square',t+k*.05,.06,.06);nd(110,'square',t+.62,.25,.05,55);}
  else if(j==='kepingan'){var w=bh(t,2,'bandpass',300,.0001,.9);w.f.frequency.exponentialRampToValueAtTime(1900,t+.7);w.f.frequency.exponentialRampToValueAtTime(350,t+2);w.g.gain.cancelScheduledValues(t);w.g.gain.setValueAtTime(.0001,t);w.g.gain.exponentialRampToValueAtTime(.3,t+.5);w.g.gain.exponentialRampToValueAtTime(.0001,t+2);
    nd(1318.5,'triangle',t+.15,1.4,.07);nd(1975.5,'sine',t+.35,1.2,.05);nd(2637,'sine',t+.55,1,.03);}
  else if(j==='debu'){var w=bh(t,1.8,'bandpass',5200,.0001,.6);w.g.gain.cancelScheduledValues(t);w.g.gain.setValueAtTime(.0001,t);w.g.gain.exponentialRampToValueAtTime(.2,t+.5);w.g.gain.exponentialRampToValueAtTime(.0001,t+1.8);nd(220,'sine',t,1.4,.05,180);}
}
