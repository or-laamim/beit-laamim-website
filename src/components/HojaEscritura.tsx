import {useEffect,useMemo,useRef,useState,type CSSProperties,type FormEvent} from 'react'
import {ImagePlus,Trash2,X} from 'lucide-react'
import {SHIURIM_DATA} from '../data'
import {formatAnchorLabel,normalizeTag,PRESET_NOTE_TAGS,serializeStructuredNote,type FotoDeNota} from '../utils/noteMetadata'
import {cuadernoDeNota,cuadernoNatural,fechaHebrea,marcaDeCuaderno,type Cuaderno,type Letra,type NotaLibreta} from '../utils/libreta'
import {borrarFoto,guardarFoto,verFoto} from '../utils/fotosLibreta'
import {leerDato,ponerDato} from '../utils/taller'
import {TIPOS} from '../libreta/pintar'

export interface Pedido{nota?:NotaLibreta;texto?:string;archivo?:File}
export interface NotaLista{id?:string;shiurSlug:string;shiurTitle:string;content:string;cuaderno:string}
interface Props{pedido:Pedido;cuadernos:Cuaderno[];activo:string;letra:Letra;uid:string;alGuardar:(n:NotaLista)=>Promise<void>;alArrancar:(n:NotaLibreta)=>void;alCerrar:()=>void}
const larga=new Intl.DateTimeFormat('es-MX',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
const LIMITE=4000

export default function HojaEscritura({pedido,cuadernos,activo,letra,uid,alGuardar,alArrancar,alCerrar}:Props){
 const {nota}=pedido,p=nota?.parsed,llave='beit.libretas.borrador'+uid
 const borrador=useMemo(()=>{try{const b=JSON.parse(leerDato(llave));return b&&b.id===(nota?.note.id||'')&&typeof b.texto==='string'?b.texto as string:''}catch{return ''}},[])
 const [texto,escribir]=useState(pedido.texto||borrador||p?.body||'')
 const [recuperado,recuperar]=useState(!pedido.texto&&!!borrador&&borrador!==p?.body)
 const [estudio,ligar]=useState(nota?.note.shiurSlug||'general')
 const [cuaderno,mover]=useState(nota?cuadernoDeNota(nota):activo)
 const [marcas,marcar]=useState<string[]>(p?.tags||[])
 const [propia,ponerPropia]=useState('')
 const [foto,ponerFoto]=useState<FotoDeNota|undefined>(p?.foto)
 const [archivo,adjuntar]=useState<File|undefined>()
 const [vista,ver]=useState('')
 const [error,decir]=useState('')
 const [ocupado,ocupar]=useState(false)
 const [seguro,preguntar]=useState(false)
 const caja=useRef<HTMLDialogElement>(null),campo=useRef<HTMLTextAreaElement>(null),elegir=useRef<HTMLInputElement>(null)
 const cuando=nota?.note.createdAtMs||Date.now()

 useEffect(()=>{
  const d=caja.current!;if(!d.open)d.showModal()
  const c=campo.current!;c.focus({preventScroll:true});c.setSelectionRange(c.value.length,c.value.length)
  if(pedido.archivo)sumar(pedido.archivo)
  return()=>d.close()
 },[])
 useEffect(()=>{
  let vivo=true,url=''
  if(archivo){url=URL.createObjectURL(archivo);ver(url)}
  else if(foto)void verFoto(foto.id).then(u=>vivo&&ver(u))
  else ver('')
  return()=>{vivo=false;if(url)URL.revokeObjectURL(url)}
 },[archivo,foto])
 function sumar(f:File){
  if(!f.type.startsWith('image/'))return decir('Ese archivo no es una imagen.')
  decir('');adjuntar(f)
 }
 const cambiar=(t:string)=>{escribir(t);recuperar(false);ponerDato(llave,t.trim()&&t!==p?.body?JSON.stringify({id:nota?.note.id||'',texto:t}):'')}
 const todas=propia.trim()?[...marcas,normalizeTag(propia)]:marcas
 const armar=(body:string,f?:FotoDeNota)=>serializeStructuredNote({body,quote:p?.quote,tags:todas,anchor:p?.anchor,cuaderno:marcaDeCuaderno(cuaderno,estudio),foto:f})
 // Lo que ocupan la cita y las etiquetas se descuenta, para que nada se corte al guardar.
 const tope=Math.min(3500,LIMITE-armar('x',foto||(archivo?{id:'f_'+'x'.repeat(24),w:1600,h:1600}:undefined)).length+1)
 const vacia=!texto.trim()&&!p?.quote&&!archivo&&!foto
 const ligarA=(slug:string)=>{if(cuaderno===cuadernoNatural(estudio)&&cuaderno===cuadernoNatural('general')&&slug!=='general')mover('estudio');ligar(slug)}
 async function guardar(e?:FormEvent){
  e?.preventDefault()
  if(vacia||ocupado||texto.trim().length>tope)return
  ocupar(true)
  try{
   let f=foto
   if(archivo)try{f=await guardarFoto(archivo)}catch{ocupar(false);return decir('No se pudo guardar esa foto en este dispositivo. Prueba con una imagen JPG o PNG, o quítala para guardar el texto.')}
   if(p?.foto&&p.foto.id!==f?.id)void borrarFoto(p.foto.id)
   const s=SHIURIM_DATA.find(x=>x.slug===estudio)
   await alGuardar({id:nota?.note.id,shiurSlug:estudio,shiurTitle:nota?.note.shiurTitle&&estudio===nota.note.shiurSlug?nota.note.shiurTitle:s?.title||'Mi cuaderno personal',content:armar(texto.trim(),f),cuaderno})
   ponerDato(llave,'')
  }finally{ocupar(false)}
 }
 const cerrar=()=>alCerrar()
 const l=TIPOS[letra]
 return <dialog ref={caja} className="lb-hoja-escribir superficie-clara" aria-labelledby="he-titulo" onCancel={e=>{e.preventDefault();cerrar()}}
   onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();e.stopPropagation();const f=e.dataTransfer.files[0];if(f)sumar(f)}}>
  <form onSubmit={guardar} style={{'--letra':l.familia,'--cuerpo':l.tam/1.78,'--peso':l.peso} as CSSProperties}>
   <header>
    <div><h2 id="he-titulo">{nota?'Tu nota':'Nueva nota'}</h2><p>{larga.format(cuando)}, {fechaHebrea(cuando)}</p></div>
    <button type="button" className="icono" onClick={cerrar} aria-label="Cerrar sin guardar"><X/></button>
   </header>
   {p?.quote&&<blockquote dir="auto">«{p.quote}»{formatAnchorLabel(p.anchor)&&<small>{formatAnchorLabel(p.anchor)}</small>}</blockquote>}
   {vista&&<figure><i className="lb-cinta"/><img src={vista} alt="Foto de esta nota"/><button type="button" onClick={()=>{adjuntar(undefined);ponerFoto(undefined)}}>Quitar foto</button></figure>}
   {foto&&!archivo&&!vista&&<p className="aviso">La foto de esta nota está guardada en otro dispositivo.</p>}
   <textarea ref={campo} aria-label="Tu nota" dir="auto" value={texto} maxLength={Math.max(tope,texto.length)} rows={7}
    placeholder="Lo que pienso, pregunto o descubro…" onChange={e=>cambiar(e.target.value)}
    onPaste={e=>{const f=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();sumar(f)}}}
    onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))void guardar()}}/>
   <p className="aviso" role="status">{error||(recuperado?'Recuperamos lo que estabas escribiendo.':tope-texto.length<400?`Quedan ${Math.max(0,tope-texto.length)} caracteres`:'')}</p>
   <div className="marcas" role="group" aria-label="Etiquetas">
    {[...new Set([...PRESET_NOTE_TAGS,...marcas])].map(m=><button key={m} type="button" aria-pressed={marcas.includes(m)} onClick={()=>marcar(v=>v.includes(m)?v.filter(x=>x!==m):[...v,m].slice(0,6))}>{m}</button>)}
    <input value={propia} onChange={e=>ponerPropia(e.target.value)} maxLength={28} placeholder="Otra etiqueta" aria-label="Añadir otra etiqueta"
     onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();const n=normalizeTag(propia);if(n)marcar(v=>v.some(x=>x.toLowerCase()===n.toLowerCase())?v:[...v,n].slice(0,6));ponerPropia('')}}}/>
   </div>
   <div className="lb-destinos">
    <label>Cuaderno<select value={cuaderno} onChange={e=>mover(e.target.value)}>{cuadernos.map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select></label>
    <label>Estudio<select value={estudio} disabled={!!nota} onChange={e=>ligarA(e.target.value)}><option value="general">Sin ligar a un estudio</option>
     {nota&&estudio!=='general'&&!SHIURIM_DATA.some(s=>s.slug===estudio)&&<option value={estudio}>{nota.note.shiurTitle}</option>}
     {SHIURIM_DATA.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}</select></label>
   </div>
   <footer>
    {seguro?<div className="lb-seguro"><span>¿Arrancar esta hoja? No se puede deshacer.</span><button type="button" onClick={()=>alArrancar(nota!)}>Sí, arrancar</button><button type="button" onClick={()=>preguntar(false)}>No</button></div>:<>
     <button type="button" className="icono" onClick={()=>elegir.current?.click()}><ImagePlus/>{foto||archivo?'Cambiar foto':'Foto'}</button>
     {nota&&<button type="button" className="icono" onClick={()=>preguntar(true)}><Trash2/>Arrancar</button>}
     <button type="submit" className="guardar" disabled={vacia||ocupado}>{ocupado?'Guardando…':'Guardar nota'}</button></>}
   </footer>
   <input ref={elegir} type="file" accept="image/*" hidden onChange={e=>{const f=e.target.files?.[0];if(f)sumar(f);e.target.value=''}}/>
  </form>
 </dialog>
}
