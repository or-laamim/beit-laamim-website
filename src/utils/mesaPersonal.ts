import type { StudyWorkspaceState } from './studyValidation.ts'
import {originales,muestras} from './folios.ts'
import {SHIURIM_DATA} from '../data.ts'

export type Posicion={slug:string;page?:number;section?:string;when:number;fuentes?:boolean}
export function espacio(uid?:string){return 'beit.lectura.07.'+(uid?'u.'+uid:'local')}
export function apuntar(p:Posicion,uid?:string){
 try{localStorage.setItem(espacio(uid),JSON.stringify(p))}catch{}
}
export function ultima(uid?:string):Posicion|undefined{
 try{return JSON.parse(localStorage.getItem(espacio(uid))||'null')||undefined}catch{return undefined}
}
export function destinoLectura(p?:Posicion){
 if(!p||typeof p.slug!=='string')return
 const {slug,page}=p
 if(Object.hasOwn(muestras,slug)&&page&&Number.isInteger(page)&&page>0&&page<=2*muestras[slug].length)
   return '/libros/'+slug+'/muestra?pagina='+page
 const doc=SHIURIM_DATA.find(d=>d.slug===slug||d.pdf_url==='/pdfs/'+slug+'.pdf')
 if(!doc)return
 if(p.fuentes)return '/fuentes?estudio='+doc.slug
 const base='/lector/'+doc.slug+'?desde=cuaderno'
 if(page&&Number.isInteger(page)&&page>0&&page<=originales[slug])return base+'&pagina='+page
 return base+'&vista=guia'+(p.section?'&seccion='+encodeURIComponent(p.section):'')
}
export type Coleccion=keyof StudyWorkspaceState
export const colecciones:Coleccion[]=['notes','bookmarks','pathProgress','history','checkpoints']
type Fila={id:string;datos:Record<string,unknown>}
export function concuerda(k:Coleccion,actual:StudyWorkspaceState,filas:Fila[],uid:string){
 const esperados=new Map<string,unknown[]>()
 if(k==='notes')actual.notes.forEach(n=>esperados.set(n.id,[n.shiurSlug,n.shiurTitle,n.content]))
 if(k==='bookmarks')Object.values(actual.bookmarks).forEach(b=>esperados.set(b.shiurSlug,[b.shiurSlug,b.title,b.category]))
 if(k==='pathProgress')Object.entries(actual.pathProgress).forEach(([s,v])=>esperados.set(s,[s,v]))
 if(k==='history')actual.history.forEach(h=>esperados.set(h.shiurSlug,[h.shiurSlug,h.title,h.category,h.mode]))
 if(k==='checkpoints')Object.values(actual.checkpoints).forEach(c=>esperados.set(c.shiurSlug,[c.shiurSlug,c.completedPrompts,c.reflection,c.completed]))
 if(filas.length!==esperados.size)return false
 return filas.every(({id,datos:d})=>{
  if(d.uid!==uid||!esperados.has(id))return false
  const campos={
   notes:[d.shiurSlug,d.shiurTitle,d.content],bookmarks:[d.shiurSlug,d.title,d.category],
   pathProgress:[d.pathSlug,d.completedModules],history:[d.shiurSlug,d.title,d.category,d.mode],
   checkpoints:[d.shiurSlug,d.completedPrompts,d.reflection,d.completed]
  }
  const ok=JSON.stringify(campos[k])===JSON.stringify(esperados.get(id))
  esperados.delete(id)
  return ok
 })
}
