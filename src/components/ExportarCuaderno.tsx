import {useEffect,useRef,useState} from 'react'
import {ChevronDown,Download,FileText,Image,FileCode,FileType} from 'lucide-react'
import {descargar,prepararExportacion,type Formato} from '../utils/exportar'
const OPCIONES:[Formato,string,string,typeof FileText][]=[
 ['pdf','PDF','Para leer, imprimir o compartir',FileText],
 ['imagen','Imagen','Una imagen por página',Image],
 ['txt','Texto','Se abre y se edita en cualquier equipo',FileType],
 ['md','Markdown','Para Notion, Obsidian y similares',FileCode],
]
export default function ExportarCuaderno({markdown}:{markdown:()=>string}){
 const [abierto,abrir]=useState(false),[estado,decir]=useState(''),[ocupado,ocupar]=useState(false)
 const caja=useRef<HTMLDivElement>(null),boton=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  if(!abierto)return
  const fuera=(e:PointerEvent)=>{if(!caja.current?.contains(e.target as Node))abrir(false)}
  document.addEventListener('pointerdown',fuera)
  return()=>document.removeEventListener('pointerdown',fuera)
 },[abierto])
 async function exportar(f:Formato,nombre:string){
  abrir(false);ocupar(true);decir('Preparando tu cuaderno…');boton.current?.focus()
  try{
   const a=await prepararExportacion(markdown(),f)
   await descargar(a)
   decir(a.length>1?`Listo: ${a.length} imágenes en tus descargas.`:`Listo: ${nombre} en tus descargas.`)
  }catch{decir('No se pudo crear el archivo. Prueba con otro formato.')}
  finally{ocupar(false)}
 }
 return <div className="exportar" ref={caja} onKeyDown={e=>{if(e.key==='Escape'&&abierto){abrir(false);boton.current?.focus()}}}>
  <button ref={boton} type="button" aria-expanded={abierto} aria-controls="exportar-formatos" disabled={ocupado} onClick={()=>abrir(!abierto)}><Download/>Exportar cuaderno<ChevronDown/></button>
  {abierto&&<div id="exportar-formatos" className="superficie-clara" role="group" aria-label="Formato de exportación">
   {OPCIONES.map(([f,n,d,I])=><button key={f} type="button" onClick={()=>void exportar(f,n)}><I/><span><strong>{n}</strong><small>{d}</small></span></button>)}
  </div>}
  <p role="status">{estado}</p>
 </div>
}
