# Jana tema9.css: 9 tema profesional (Master Directive s.9). Jalankan semula selepas ubah T.
import os
D=os.path.dirname(os.path.abspath(__file__))
INTER='"Inter",system-ui,sans-serif'
T={
 'korporat':dict(gelap=0,pri='#172438',pri2='#0F1A2B',ak='#2563EB',ak2='#93B4F5',soft='#EEF3FD',ink='#172438',mut='#5B6B82',hud='#2563EB',H=INTER,B=INTER,em='#2563EB',vp='#FFFFFF,#F4F6F9'),
 'keynote':dict(gelap=1,bg='#0B0F19',card='#141A28',ink='#F5F7FB',mut='#A1AABB',pri='#2A3B5E',pri2='#1B2740',ak='#7AA7FF',ak2='#C7D8FF',soft='#1B2333',hud='#7AA7FF',sbg='#05070D',H=INTER,B=INTER,em='#7AA7FF',vig=1),
 'inovasi':dict(gelap=1,bg='#0E1525',card='#162036',ink='#EAF1FB',mut='#9DB0C9',pri='#38BDF8',pri2='#0EA5E9',ak='#38BDF8',ak2='#A5E3FB',soft='#13233B',hud='#38BDF8',sbg='#070C17',H=INTER,B=INTER,K='"JetBrains Mono",ui-monospace,monospace',em='#38BDF8'),
 'rasmi':dict(gelap=0,pri='#1E3A5F',pri2='#14294A',ak='#9A6B1F',ak2='#D9B77A',soft='#F3F0E8',ink='#1B2533',mut='#5A6575',hud='#1E3A5F',H=INTER,B=INTER,em='#9A6B1F',vp='#FFFFFF,#F5F5F2',senyap=1),
 'data':dict(gelap=0,pri='#0F172A',pri2='#1E293B',ak='#0284C7',ak2='#7DD3FC',soft='#EEF6FB',ink='#0F172A',mut='#55657A',hud='#0284C7',H=INTER,B=INTER,em='#0284C7',vp='#FFFFFF,#F3F6F9',angka=1),
 'komando':dict(gelap=1,bg='#0D141F',card='#152131',ink='#E8EDF3',mut='#9AA8B8',pri='#F59E0B',pri2='#D97706',ak='#F59E0B',ak2='#FCD38A',soft='#1A2638',hud='#F59E0B',sbg='#060A11',H='"Chakra Petch",'+INTER,B=INTER,em='#F59E0B'),
 'editorial':dict(gelap=0,pri='#1C1917',pri2='#292524',ak='#8C6A3F',ak2='#CDB48C',soft='#F4EFE6',ink='#1C1917',mut='#6B625A',hud='#8C6A3F',H='"Playfair Display",Georgia,serif',B=INTER,em='#8C6A3F',vp='#FBF8F3,#F3EEE5',hw=600),
 'bisnes':dict(gelap=0,pri='#0B3B2E',pri2='#062A20',ak='#0F8A5F',ak2='#86D3B4',soft='#ECF6F1',ink='#13241E',mut='#55685F',hud='#0F8A5F',H=INTER,B=INTER,em='#0F8A5F',vp='#FFFFFF,#F4F7F5'),
 'akademik':dict(gelap=0,pri='#1F2A44',pri2='#151D31',ak='#4338CA',ak2='#A5B4FC',soft='#EEF0FB',ink='#1F2937',mut='#5B6474',hud='#4338CA',H='"Fraunces",Georgia,serif',B=INTER,em='#4338CA',vp='#FDFDFB,#F4F4F0',hw=700),
}
KERTAS=['lipat','majalah','kubus','poster']
o=['/* ===== 9 TEMA PROFESIONAL (dijana oleh jana_tema9.py) =====\n   Warna padu, tiada gradien/neon, fon berpasangan, gerakan terkawal. */']
for k,t in T.items():
  b='body.tm2-'+k
  v=['--p-pri:'+t['pri'],'--p-pri2:'+t['pri2'],'--p-ak:'+t['ak'],'--p-ak2:'+t['ak2'],'--p-soft:'+t['soft'],'--p-hud:'+t['hud'],'--p-hud2:'+t['ak'],'--p-sak:'+t['ak'],'--p-ink:'+t['ink'],'--p-mut:'+t['mut']]
  if t['gelap']:v+=['--p-bg:'+t['bg'],'--p-card:'+t['card'],'--p-sbg:'+t['sbg']]
  o.append(b+'{'+';'.join(v)+'}')
  o.append(b+':not(.rbs){--navy:'+t['pri']+';--navy2:'+t['pri2']+';--gold:'+t['ak']+';--gold2:'+t['ak2']+';--gold-tx:'+t['ak']+'}')
  o.append(b+'::before,'+b+'::after{display:none}')
  if t.get('vig'):o.append(b+'::after{display:block;background:radial-gradient(130% 100% at 50% 45%,transparent 62%,rgba(0,0,0,.35) 100%)}')
  o.append(b+' .slaid{font-family:'+t['B']+'}')
  o.append(b+' .slaid h1,'+b+' .slaid h2,'+b+' .slaid h3{font-family:'+t['H']+'!important;letter-spacing:-.01em'+(';font-weight:%d'%t['hw'] if t.get('hw') else '')+'}')
  o.append(b+' .slaid h1 em{background:none!important;-webkit-text-fill-color:currentColor!important;color:'+t['em']+'!important}')
  if t.get('K'):o.append(b+' .slaid .k,'+b+' .slaid .kicker,'+b+' .slaid .rb-k{font-family:'+t['K']+'!important;letter-spacing:.08em}')
  if t.get('vp'):
    a,c=t['vp'].split(',');o.append(b+':not(.rbs) #vp{background:linear-gradient(180deg,'+a+','+c+')}')
  if t.get('angka'):o.append(b+' .slaid{font-variant-numeric:tabular-nums}')
  if t['gelap']:
    kk=','.join(b+'.rbs-'+x for x in KERTAS)
    o.append(kk+'{--p-ink:'+t['bg']+';--p-mut:#4b5567;--p-card:#ffffff;--p-bg:#eef1f5;--p-soft:#e9eef7}')
for k,t in T.items():
  b='body.tm2-'+k
  o.append(b+' .slaid .sorot{box-shadow:0 0 0 2px '+t['ak']+',0 18px 40px -22px rgba(0,0,0,.35)!important}')
  o.append(b+' .slaid .sorot .v{background-image:none!important;background-color:'+t['ak']+'!important}')
  o.append(b+' .slaid .kap em{color:'+t['em']+'!important}')
  if t['gelap']:o.append(b+':not(.rbs) #vp{background:radial-gradient(120% 90% at 50% 0%,'+t['card']+' 0%,'+t['bg']+' 60%,'+t['sbg']+' 100%)!important}'+b+':not(.rbs){background:'+t['sbg']+'}')
o.append('/* kad lebih kemas pada tema profesional: bucu 8px, bayang minimum */')
sel=','.join('body.tm2-'+k for k in T)
o.append(':is('+sel+') .slaid :is(.kad,.card,.bt-j,.ts-kad){border-radius:8px}')
open(os.path.join(D,'tema9.css'),'w').write('\n'.join(o)+'\n')
print('tema9.css',sum(len(x) for x in o))
