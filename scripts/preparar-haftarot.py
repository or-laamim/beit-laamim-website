"""Descarga el hebreo de las haftarot (Miqra according to the Masorah, CC BY-SA, vía Sefaria) para el cotejo.
Va de un capítulo en uno, con pausa, porque Sefaria limita la frecuencia. Conserva lo ya descargado.
Uso: python -X utf8 scripts/preparar-haftarot.py"""
import json,re,html,os,time,urllib.request,urllib.error
# Rito ashkenazí completo (el que muestra la Sala), Shabatot especiales, fiestas y las variantes sefardíes que añaden versículos.
PASAJES='''Joshua 1:1-18 2:1-24 3:5-7 5:2-6:1 6:27
Judges 4:4-5:31 11:1-33 13:2-25
I_Samuel 1:1-2:10 11:14-12:22 15:1-34 20:18-42
II_Samuel 6:1-7:17 22:1-51
I_Kings 1:1-31 2:1-12 3:15-4:1 5:26-6:13 7:13-26 7:40-8:21 8:54-9:1 18:1-39 18:46-19:21
II_Kings 4:1-37 4:42-5:19 7:3-20 11:17-12:17 23:1-9 23:21-25
Isaiah 1:1-27 6:1-7:6 9:5-6 10:32-12:6 27:6-28:13 29:22-23 40:1-41:16 42:5-44:23 49:14-51:3 51:12-52:12 54:1-56:8 57:14-58:14 60:1-22 61:9-63:9 66:1-24
Jeremiah 1:1-2:28 3:4 4:1-2 7:21-8:3 8:13-9:23 16:19-17:14 31:1-20 32:6-27 33:25-26 34:8-22 46:13-28
Ezekiel 1:1-28 3:12 20:2-20 22:1-19 28:25-29:21 36:16-37:28 38:18-39:16 43:10-27 44:15-31 45:16-46:18
Hosea 2:1-22 11:7-12:12 12:13-14:10
Joel 2:15-27
Amos 2:6-3:8 9:7-15
Obadiah 1:1-21
Jonah 1:1-4:11
Micah 5:6-6:8 7:18-20
Habakkuk 2:20-3:19
Zechariah 2:14-4:7 14:1-21
Malachi 1:1-2:7 3:4-24'''
SALIDA='traduccion/hebreo/profetas/profetas.json'
def limpia(t):
    t=re.sub(r'<sup[^>]*>.*?</sup>|<i class="footnote"[^>]*>.*?</i>|<span class="mam-spi-(?:pe|samekh|invnun)">.*?</span>','',t,flags=re.S)
    t=html.unescape(re.sub(r'<[^>]*>','',re.sub(r'<br\s*/?>',' ',t)))
    return re.sub(r'\s+',' ',re.sub(r'\{[פס]\}','',t).replace('\u2009',' ')).strip()
def capitulo(libro,c):
    for espera in (0,30,60):
        time.sleep(espera or 1)
        try: v=json.load(urllib.request.urlopen(f'https://www.sefaria.org/api/v3/texts/{libro}.{c}?version=hebrew',timeout=40))['versions'][0]
        except urllib.error.HTTPError as e:
            if e.code!=429: raise
            continue
        assert v['versionTitle'].startswith('Miqra according'),v['versionTitle']
        return [limpia(x) for x in v['text']]
    raise SystemExit('Sefaria pide esperar; vuelve a ejecutarlo más tarde.')
D=json.load(open(SALIDA,encoding='utf8')) if os.path.exists(SALIDA) else {"fuente":"Miqra according to the Masorah (CC BY-SA), vía Sefaria","pasajes":{},"versos":{}}
D["pasajes"],D["versos"],caps={},{},D.setdefault("capitulos",{})
for l in PASAJES.split('\n'):
    libro,*rs=l.split()
    D["pasajes"][libro]=rs;V=D["versos"][libro]={}
    for r in rs:
        a,_,b=r.partition('-');c,v=map(int,a.split(':'))
        c2,v2=(map(int,b.split(':')) if ':' in b else (c,int(b or v)))
        for n in range(c,c2+1):
            k=f'{libro}.{n}'
            if k not in caps:
                caps[k]=capitulo(libro,n);json.dump(D,open(SALIDA,'w',encoding='utf8',newline=''),ensure_ascii=False,indent=1)
            for i in range(v if n==c else 1,(v2 if n==c2 else len(caps[k]))+1): V[f'{n}:{i}']=caps[k][i-1]
    D["versos"][libro]=dict(sorted(V.items(),key=lambda x:[*map(int,x[0].split(':'))]))
    print(libro,len(V),flush=True)
json.dump(D,open(SALIDA,'w',encoding='utf8',newline=''),ensure_ascii=False,indent=1)
print('total',sum(map(len,D["versos"].values())))
