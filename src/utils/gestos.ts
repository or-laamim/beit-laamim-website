// Las distancias se calculan sobre una sola hoja incluso si hay dos abiertas.
export function desplazamiento(dx:number,dy:number,ms:number,ancho:number,rtl:boolean){
  const distancia=Math.abs(dx)
  if(distancia<10||distancia<Math.abs(dy)*1.35)return null
  const avance=(dx>0)===rtl
  const fraccion=Math.min(.999,distancia/Math.max(1,ancho*.89))
  const confirmar=distancia>=Math.max(28,Math.min(122,ancho*.21))||
    (distancia>=34&&ms<340&&distancia/Math.max(1,ms)>.27)
  return {avance,fraccion,confirmar}
}
export function toque(pos:number,rtl:boolean){
 if(pos<0||pos>1||!Number.isFinite(pos))return null
 if(pos<=.145)return rtl
 if(pos>=.855)return !rtl
 return null
}
export function paginaContinua(top:number,alto:number,total:number,viewport:number,limite:number){
 if(top<=2||alto<=0)return 1
 if(top>=limite-2)return total
 const sonda=top+Math.min(viewport*.45,alto*.74)
 return Math.min(total,Math.max(1,1+Math.floor(sonda/(alto+16))))
}
