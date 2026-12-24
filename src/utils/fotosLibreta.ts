/** Fotos del cuaderno: viven en IndexedDB, en este dispositivo. Nunca se suben. */
import type {FotoDeNota} from './noteMetadata'
const abrir=()=>new Promise<IDBDatabase>((ok,mal)=>{
 const r=indexedDB.open('beit-libreta',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('fotos')
 r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)
})
async function con<T>(modo:IDBTransactionMode,f:(s:IDBObjectStore)=>IDBRequest):Promise<T>{
 const db=await abrir()
 try{return await new Promise<T>((ok,mal)=>{
  const t=db.transaction('fotos',modo),r=f(t.objectStore('fotos'))
  t.oncomplete=()=>ok(r.result as T);t.onerror=t.onabort=()=>mal(t.error)
 })}finally{db.close()}
}
const direcciones=new Map<string,Promise<string>>()
/** Dirección temporal de la foto, o '' si está en otro dispositivo. */
export function verFoto(id:string){
 if(!direcciones.has(id))direcciones.set(id,con<Blob|undefined>('readonly',s=>s.get(id)).then(b=>b?URL.createObjectURL(b):'').catch(()=>''))
 return direcciones.get(id)!
}
export async function borrarFoto(id:string){
 const u=direcciones.get(id);direcciones.delete(id)
 await con('readwrite',s=>s.delete(id)).catch(()=>undefined)
 const url=await u;if(url)URL.revokeObjectURL(url)
}
/** Reduce la foto a un tamaño cómodo y la guarda. */
export async function guardarFoto(archivo:Blob):Promise<FotoDeNota>{
 const im=await createImageBitmap(archivo),k=Math.min(1,1600/Math.max(im.width,im.height))
 const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k))
 const g=c.getContext('2d')!;g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);im.close()
 const b=await new Promise<Blob>((ok,mal)=>c.toBlob(x=>x?ok(x):mal(new Error('imagen')),'image/jpeg',.86))
 const id='f_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,8)
 await con('readwrite',s=>s.put(b,id))
 return {id,w:c.width,h:c.height}
}
