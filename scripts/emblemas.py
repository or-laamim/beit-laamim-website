"""Emblema de la cabecera y el pie en blanco, azul y dorado, a partir de los tres logos originales.
Recorta el nombre, que ahí ya va escrito al lado, y engruesa el trazo para que se vea a 48 px. No toca los originales.
Uso: python -X utf8 scripts/emblemas.py (necesita Pillow)"""
from PIL import Image, ImageFilter
D='public/vissual-assets/'
for tono in ('blanco','azul','dorado'):
    i=Image.open(f'{D}beit_laamim_logo_{tono}_transparente_clean.png').convert('RGBA').crop((76,133,436,493))
    color=max((n,c) for n,c in i.getcolors(200000) if c[3]>60)[1][:3]
    a=i.getchannel('A').resize((1080,1080),Image.LANCZOS).point(lambda v:min(255,int(v*1.6)))
    a=a.filter(ImageFilter.MaxFilter(9)).resize((216,216),Image.LANCZOS)
    s=Image.new('RGBA',a.size,color+(0,));s.putalpha(a)
    s.save(f'{D}emblema_{tono}.webp',lossless=True,exact=True);print(tono,color)
