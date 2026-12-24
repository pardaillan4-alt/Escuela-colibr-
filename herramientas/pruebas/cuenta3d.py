# cuenta3d.py [lista] — lecciones que abren algo en 3D, por grado y materia (contando los simuladores que ya son 3D y los botones «Míralo en 3D»)
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import re,glob,os,sys,collections,json
B=RAIZ+'/src/'
su=set(re.findall(r't3sube\("(\w+)"',''.join(open(f,encoding='utf8').read() for f in glob.glob(B+'tres/*.js'))))
for m in re.finditer(r'\[([^\]]*)\]\.forEach\([^)]*=>\s*t3sube',''.join(open(f,encoding='utf8').read() for f in glob.glob(B+'tres/*.js'))):su|=set(re.findall(r'"(\w+)"',m.group(1)))
eq=set(re.findall(r'(\w+):"',re.search(r'const T3EQ=\{(.*?)\};',open(B+'tres/boton-3d.js',encoding='utf8').read(),re.S).group(1)))
R=collections.OrderedDict()
for f in sorted(glob.glob(B+'fondo/*.txt')):
    b=os.path.basename(f)[:-4];cur=None
    if b.startswith('dibujos'):continue
    for l in open(f,encoding='utf8'):
        if l.startswith('#'):cur=l[1:].strip();R.setdefault(b,{})[cur]=[0,0];continue
        if not cur:continue
        m=re.search(r'>sim (\w+)',l)
        if m and (m.group(1)=='tres' or m.group(1) in su):R[b][cur][0]+=1
        m=re.search(r'>esquema (\w+)',l)
        if (m and m.group(1) in eq) or '>escena belen|' in l:R[b][cur][1]+=1
G=collections.defaultdict(lambda:[0,0,0])
for b,D in R.items():
    g=b[0] if b[0].isdigit() else ('1' if b in('cie','civ','esp','his','mat','rel') else 'otras')
    n=len(D);a=sum(1 for v in D.values() if v[0]);c=sum(1 for v in D.values() if v[0] or v[1])
    G[g][0]+=n;G[g][1]+=a;G[g][2]+=c
    if len(sys.argv)>1:print(f'{b:6} {n:3} lecciones · {a:3} con 3D dentro · {c:3} contando botones')
print('simuladores que ya son 3D:',' '.join(sorted(su)))
for g,(n,a,c) in sorted(G.items()):print(f'{g}: {n} lecciones · {a} con 3D dentro ({a/n:.0%}) · {c} contando botones ({c/n:.0%})')
