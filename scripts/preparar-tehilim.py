"""Descarga el hebreo de los 150 salmos (Miqra according to the Masorah, CC BY-SA, vía Sefaria) para el cotejo.
Uso: python -X utf8 scripts/preparar-tehilim.py"""
import json,re,html,urllib.request
from concurrent.futures import ThreadPoolExecutor
def limpia(t):
    t=re.sub(r'<sup[^>]*>.*?</sup>|<i class="footnote"[^>]*>.*?</i>|<span class="mam-spi-(?:pe|samekh|invnun)">.*?</span>','',t,flags=re.S)
    t=html.unescape(re.sub(r'<[^>]*>','',re.sub(r'<br\s*/?>',' ',t)))
    return re.sub(r'\s+',' ',re.sub(r'\{[פס]\}','',t).replace('\u2009',' ')).strip()
def trae(c):
    v=json.load(urllib.request.urlopen(f'https://www.sefaria.org/api/v3/texts/Psalms.{c}?version=hebrew',timeout=40))['versions'][0]
    assert v['versionTitle'].startswith('Miqra according'),v['versionTitle']
    return str(c),[limpia(x) for x in v['text']]
with ThreadPoolExecutor(5) as P: S=dict(P.map(trae,range(1,151)))
json.dump({"fuente":"Miqra according to the Masorah (CC BY-SA), vía Sefaria","salmos":S},open('traduccion/hebreo/tehilim/tehilim.json','w',encoding='utf8',newline=''),ensure_ascii=False,indent=1)
print(len(S),'salmos,',sum(map(len,S.values())),'versículos')
