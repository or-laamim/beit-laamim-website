"""Tiñe el arte de la libreta (origen: carpeta con navy-*.webp y navy.json) con los colores de Beit LaAmim.
Uso: python scripts/libretas.py <carpeta de origen> public/libretas      (necesita pillow y numpy)"""
import sys, shutil, os
from pathlib import Path
from multiprocessing import Pool
import numpy as np
from PIL import Image
CUERO={'azul':(17,37,62),'vino':(84,26,34),'olivo':(48,60,42),'cuero':(128,86,52),'negro':(32,32,35)}
LISTON=np.array([178,140,72.])
def paso(x,a,b):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def tenir(rgb,color):
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]; alto=np.maximum(rgb.max(-1),1)
    L=.3*r+.59*g+.11*b
    cuero=paso((b-r)/alto,.06,.24); liston=paso((r-b)/alto,.36,.5)*paso(r-g,14,34)
    papel=paso(L,95,150)*(1-cuero)*(1-liston)
    c=np.array(CUERO[color],float); k=(L/46)[...,None]
    piel=c*np.minimum(k,1)**1.05+np.maximum(k-1,0)*(c*.35+26)
    cinta=LISTON*np.clip(L/74,0,1.22)[...,None]
    marfil=255-(255-rgb)*np.array([.52,.56,.72])
    o=rgb.copy()
    for w,n in((papel,marfil),(cuero,piel),(liston,cinta)): o=o*(1-w[...,None])+n*w[...,None]
    return np.clip(o,0,255).astype('uint8')
def uno(a):
    f,dst,color=a
    im=np.asarray(Image.open(f).convert('RGBA'))
    sale=np.dstack([tenir(im[...,:3].astype(float),color),im[...,3]])
    n=f.stem.replace('navy-','').replace('open-plain','abierta-lisa').replace('open','abierta').replace('cover','tapa').replace('lift-','alza-')
    d=dst/color; d.mkdir(parents=True,exist_ok=True)
    s=Image.fromarray(sale,'RGBA'); s.save(d/(n+'.webp'),quality=80,method=4)
    if n=='alza-00': s.resize((200,200),Image.LANCZOS).save(d/'mini.webp',quality=82)
if __name__=='__main__':
    src,dst=Path(sys.argv[1]),Path(sys.argv[2])
    tareas=[(f,dst,c) for c in CUERO for f in sorted(src.glob('navy-*.webp'))]
    with Pool(min(4,os.cpu_count() or 2)) as p: p.map(uno,tareas)
    shutil.copy(src/'navy.json',dst/'medidas.json')
    print(len(tareas),'imágenes')
