# bl.py escena… — enseña los textos y controles de una escena 3D (lo que va antes de arma, listo, toca y encima)
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import glob,sys
S={f.split('/')[-1]:open(f,encoding='utf8').read() for f in glob.glob(RAIZ+'/src/tres/*.js')}
for n in sys.argv[1:]:
    for f,s in S.items():
        i=s.find('T3.'+n+'=')
        if i<0:continue
        a=max(s.rfind('\n{',0,i),s.rfind('\n(()=>',0,i),i-3200);j=s.find('arma(',i);l=s.find('listo(',i);m=s.find('mueve(',l);e=s.find('encima(',l);t=s.find('toca(',i)
        print('=====',n,f);print(s[a:j][-3600:]);print('--listo');print(s[l:min(m if m>0 else l+2400,l+2400)]);print('--encima');print(s[e:e+420] if 0<e<i+16000 else '-')
