"""Crea traduccion/hebreo/NN-nombre.json con el Rashí hebreo de dominio público (ed. Rosenbaum y Silbermann, vía Sefaria).
Uso: python -X utf8 scripts/preparar-hebreo.py 15-bo Bo Exodus 10:1 13:16"""
import json,sys,urllib.request
arch,nombre,libro,a,b=sys.argv[1:6]
(c0,v0),(c1,v1)=[tuple(map(int,x.split(':'))) for x in (a,b)]
def trae(u): return json.load(urllib.request.urlopen('https://www.sefaria.org/api/v3/texts/'+u,timeout=40))['versions']
R={}
for c in range(c0,c1+1):
    t=next(v for v in trae(f'Rashi_on_{libro}.{c}?version=hebrew%7Call') if 'Rosenbaum' in v['versionTitle'])['text']
    n=len(trae(f'{libro}.{c}?version=hebrew')[0]['text'])
    for i in range(1,n+1):
        if (c0,v0)<=(c,i)<=(c1,v1): R[f'{c}:{i}']=[r for r in (t[i-1] if i<=len(t) else []) if r.strip()]
json.dump({"libro":libro,"parasha":nombre,"fuente":"Rashí en hebreo: ed. M. Rosenbaum y A. M. Silbermann, 1929-1934 (dominio público), vía Sefaria","rashi":R},open(f'traduccion/hebreo/{arch}.json','w',encoding='utf8',newline=''),ensure_ascii=False,indent=1)
print(len(R),'versículos,',sum(map(len,R.values())),'comentarios')
