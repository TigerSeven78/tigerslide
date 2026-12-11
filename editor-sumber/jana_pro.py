"""Jana pro.css: skala tipografi yang lebih profesional untuk semua reka bentuk (tajuk besar dikecilkan, teks kad kecil dibesarkan sedikit)."""
import re,sys,os
D=os.path.dirname(os.path.abspath(__file__))
FILES=['rbx.css','rbx2.css','rbx3.css','rbx4.css','poles.css']
def faktor(n):
    if n>=140:return .70
    if n>=100:return .76
    if n>=72:return .84
    if n>=56:return .90
    if 23<=n<=55:return 1.0
    if n>=20:return 1.08
    if n>=15:return 1.18
    if n>=12:return 1.12
    return 1.0
def rules(css):
    # buang komen, langkau @keyframes dan @media (kekal peraturan atas sahaja)
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
    i=0;out=[]
    while i<len(css):
        j=css.find('{',i)
        if j<0:break
        sel=css[i:j].strip()
        if sel.startswith('@'):
            # langkau blok bersarang
            d=1;k=j+1
            while d and k<len(css):
                if css[k]=='{':d+=1
                elif css[k]=='}':d-=1
                k+=1
            i=k;continue
        k=css.find('}',j);out.append((sel,css[j+1:k]));i=k+1
    return out
o=['/* ===== PRO: tipografi profesional (dijana oleh jana_pro.py; jangan sunting tangan) ===== */']
n=0
for f in FILES:
    for sel,body in rules(open(os.path.join(D,f),encoding='utf-8').read()):
        m=re.search(r'font-size:\s*(\d+(?:\.\d+)?)px',body) or re.search(r'font:[^;]*?\s(\d+(?:\.\d+)?)px',body)
        if not m:continue
        v=float(m.group(1));k=faktor(v)
        if k==1.0:continue
        nv=round(v*k)
        if nv==round(v):continue
        ss=','.join('html '+s.strip() for s in sel.split(',') if s.strip())
        o.append(ss+'{font-size:'+str(nv)+'px}');n+=1
o.append(open(os.path.join(D,'pro-tangan.css'),encoding='utf-8').read() if os.path.exists(os.path.join(D,'pro-tangan.css')) else '')
open(os.path.join(D,'pro.css'),'w',encoding='utf-8').write('\n'.join(o))
print('peraturan',n)
