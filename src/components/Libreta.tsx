import '@fontsource/mansalva/latin-400.css'
import '../libreta/libreta.css'
import {useCallback,useEffect,useImperativeHandle,useMemo,useRef,useState,type FormEvent,type Ref} from 'react'
import {useNavigate} from 'react-router-dom'
import {BookOpen,ChevronLeft,ChevronRight,List,Palette,PenLine,Plus,Search,X} from 'lucide-react'
import {useStudy} from '../contexts/StudyContext'
import {crearLibro,type Libro,type Situacion} from '../libreta/motor'
import {crearMedidor,letrasListas,pintarPagina,pintarPortadilla} from '../libreta/pintar'
import {armarEstante,componer,CUBIERTAS,HOJAS,idCuaderno,ladoDe,leerGustos,LETRAS,pliegoDe,type Cuaderno,type Cubierta,type Gustos,type Hoja,type Letra,type NotaLibreta} from '../utils/libreta'
import {getNoteTargetUrl,limpiarCuaderno} from '../utils/noteMetadata'
import {normalizeSearchQuery} from '../utils/searchHighlight'
import {borrarFoto} from '../utils/fotosLibreta'
import {leerDato,ponerDato} from '../utils/taller'
import HojaEscritura,{type NotaLista,type Pedido} from './HojaEscritura'

export interface ManejoLibreta{nueva:()=>void;editar:(id:string)=>void}
const N_CUBIERTA:Record<Cubierta,string>={azul:'Azul noche',vino:'Vino',olivo:'Olivo',cuero:'Cuero',negro:'Negro'}
const N_HOJA:Record<Hoja,string>={rayas:'Rayas',puntos:'Puntos',cuadros:'Cuadros',lisa:'Lisa'}
const N_LETRA:Record<Letra,string>={mano:'Manuscrita',editorial:'Clásica',clara:'Clara'}
const dia=new Intl.DateTimeFormat('es-MX',{day:'numeric',month:'long',year:'numeric'})
const corta=new Intl.DateTimeFormat('es-MX',{day:'numeric',month:'short'})
const cuantas=(n:number)=>n===0?'En blanco':n===1?'1 nota':n+' notas'

/** Un papel que se pone sobre la mesa: índice, aspecto o cuaderno nuevo. */
function Papelito({titulo,alCerrar,children}:{titulo:string;alCerrar:()=>void;children:React.ReactNode}){
 const d=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const x=d.current!;if(!x.open)x.showModal();return()=>x.close()},[])
 return <dialog ref={d} className="lb-papelito superficie-clara" aria-label={titulo} onCancel={e=>{e.preventDefault();alCerrar()}} onClick={e=>{if(e.target===d.current)alCerrar()}}>
  <div><header><h2>{titulo}</h2><button type="button" onClick={alCerrar} aria-label="Cerrar"><X/></button></header>{children}</div>
 </dialog>
}
function Cubiertas({valor,elegir}:{valor:Cubierta;elegir:(c:Cubierta)=>void}){
 return <div className="lb-cubiertas" role="group" aria-label="Color de la cubierta">{CUBIERTAS.map(c=><button key={c} type="button" aria-pressed={valor===c} onClick={()=>elegir(c)}><img src={`/libretas/${c}/mini.webp`} alt="" width={64} height={64}/>{N_CUBIERTA[c]}</button>)}</div>
}

export default function Libreta({ref}:{ref?:Ref<ManejoLibreta>}){
 const {notes,saveNote,deleteNote,user}=useStudy(),navegar=useNavigate()
 const uid=user?.uid||'',llave='beit.libretas'+uid
 const [gustos,ponerGustos]=useState<Gustos>(()=>leerGustos(leerDato(llave)))
 const ajustar=useCallback((c:Partial<Gustos>)=>ponerGustos(g=>({...g,...c})),[])
 useEffect(()=>{ponerDato(llave,JSON.stringify(gustos))},[gustos,llave])
 const estante=useMemo(()=>armarEstante(notes,gustos),[notes,gustos])
 const actual=estante.find(c=>c.id===gustos.activo)||estante[0]
 const [letras,tener]=useState(false)
 const [sit,situar]=useState<Situacion>({estado:'cerrado',pliego:0,lado:1,una:false})
 const [fallo,fallar]=useState(false)
 const [papel,sacar]=useState<''|'indice'|'aspecto'|'nuevo'>('')
 const [pedido,pedir]=useState<Pedido|null>(null)
 const escena=useRef<HTMLDivElement>(null),hueco=useRef<HTMLDivElement>(null),libro=useRef<Libro|null>(null)
 const destino=useRef<{id:string;asentar:boolean}|null>(null)

 useEffect(()=>{let v=true;void letrasListas().then(()=>v&&tener(true));return()=>{v=false}},[])
 const notasActuales=actual.notas
 const obra=useMemo(()=>letras?componer(notasActuales,crearMedidor(gustos.letra)):null,[letras,notes,actual.id,gustos.letra])
 const datos=useRef({obra,actual,de:user?.displayName||'',pulsar:(_:Element)=>{}})
 datos.current={obra,actual,de:user?.displayName||'',pulsar}

 function pulsar(e:Element){
  const a=e.closest<HTMLElement>('[data-accion]'),id=e.closest<HTMLElement>('[data-nota]')?.dataset.nota
  const n=id?actual.notas.find(x=>x.note.id===id):undefined
  if(a?.dataset.accion==='ir'&&n)return navegar(getNoteTargetUrl(n.note.shiurSlug,n.parsed.anchor))
  if(n)return pedir({nota:n})
  if(a?.dataset.accion==='escribir')pedir({})
 }
 // El libro se crea una vez; lee lo más reciente a través de `datos`.
 useEffect(()=>{
  const l=crearLibro({escena:escena.current!,hueco:()=>hueco.current,
   margen:()=>{const r=escena.current!;return {arriba:parseFloat(getComputedStyle(r).getPropertyValue('--arriba'))||76,abajo:parseFloat(getComputedStyle(r).getPropertyValue('--abajo'))||72}},
   total:()=>pliegoDe(datos.current.obra?.ultima||1)+3,marcado:()=>pliegoDe(datos.current.obra?.ultima||1),
   pagina:(n,lado)=>{
    const {obra,actual,de}=datos.current,p=n*2+lado,primera=actual.notas[0]
    return p===0?pintarPortadilla({nombre:actual.nombre,personal:actual.id==='personal',de,notas:actual.notas.length,desde:primera&&dia.format(primera.note.createdAtMs)}):pintarPagina(obra?.paginas[p],p,!actual.notas.length)
   },
   alPulsar:e=>datos.current.pulsar(e),alCambiar:situar})
  libro.current=l
  return()=>{l.destruir();libro.current=null}
 },[])
 useEffect(()=>{fallar(false);libro.current?.vestir(actual.cubierta).catch(()=>fallar(true))},[actual.cubierta])
 useEffect(()=>{if(letras)libro.current?.nombrar(actual.nombre)},[actual.nombre,letras])
 const antes=useRef('')
 useEffect(()=>{
  const l=libro.current;if(!l||!obra)return
  l.rehacer()
  const d=destino.current,p=d&&obra.inicios[d.id]
  if(p){
   destino.current=null
   void l.irA(pliegoDe(p),ladoDe(p)).then(()=>l.abrir()).then(()=>{if(d.asentar)l.asentar(d.id)})
  }else if(antes.current!==actual.id)void l.irA(pliegoDe(obra.ultima),ladoDe(obra.ultima))
  antes.current=actual.id
 },[obra,actual.id,actual.nombre,user?.displayName])

 async function ver(id:string,n?:string,asentar=false){
  const l=libro.current;if(!l)return
  if(id!==actual.id){await l.cerrar();destino.current=n?{id:n,asentar}:null;ajustar({activo:id});return}
  const p=n&&obra?.inicios[n];if(p){await l.irA(pliegoDe(p),ladoDe(p));await l.abrir()}
 }
 async function guardar(n:NotaLista){
  const id=n.id||`note_${Date.now()}_${Math.random().toString(36).slice(2,8)}`
  destino.current={id,asentar:true}
  if(n.cuaderno!==actual.id){await libro.current?.cerrar();ajustar({activo:n.cuaderno})}
  pedir(null)
  await saveNote({id,shiurSlug:n.shiurSlug,shiurTitle:n.shiurTitle,content:n.content})
 }
 function arrancar(n:NotaLibreta){pedir(null);if(n.parsed.foto)void borrarFoto(n.parsed.foto.id);void deleteNote(n.note.id)}
 useImperativeHandle(ref,()=>({nueva:()=>pedir({}),editar:id=>{const n=estante.flatMap(c=>c.notas).find(x=>x.note.id===id);if(n)pedir({nota:n})}}),[estante])

 // Pegar un texto o una foto sobre la mesa abre una nota con ello.
 useEffect(()=>{
  const pegar=(e:ClipboardEvent)=>{
   const r=escena.current!.getBoundingClientRect()
   if((e.target as Element).closest?.('input,textarea,[contenteditable]')||document.querySelector('dialog[open]')||r.bottom<innerHeight*.3)return
   traer(e.clipboardData)
  }
  addEventListener('paste',pegar);return()=>removeEventListener('paste',pegar)
 },[])
 function traer(d:DataTransfer|null){
  const f=[...(d?.files||[])].find(x=>x.type.startsWith('image/')),t=f?'':d?.getData('text/plain').trim().slice(0,3400)
  if(f||t)pedir({archivo:f,texto:t||undefined})
 }

 const abierto=sit.estado!=='cerrado',pag=sit.pliego*2+(sit.una?sit.lado:0),ultima=(obra?.ultima||1)
 const donde=sit.una?(pag?'Página '+pag:'Portadilla'):sit.pliego?`Páginas ${pag} y ${pag+1}`:'Página 1'
 const alFinal=sit.pliego>=pliegoDe(ultima)+2&&(!sit.una||sit.lado===1)
 return <section className="lb-mesa no-print" data-abierto={abierto||undefined} data-hoja={gustos.hoja} data-letra={gustos.letra} aria-label="Mi Cuaderno"
   onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();traer(e.dataTransfer)}}>
  <div className="lb-escena" ref={escena}/>
  <div className="lb-mesa-reposo" inert={abierto}>
   <div className="lb-mesa-texto">
    <h1>Mi Cuaderno</h1>
    <p>Escribe con libertad lo que piensas, preguntas o descubres. Cada nota queda en su página, con su fecha y su pasaje.</p>
    <div className="lb-mesa-botones">
     <button type="button" className="abrir" disabled={fallo} onClick={()=>void libro.current?.abrir()}><BookOpen/>Abrir</button>
     <button type="button" onClick={()=>pedir({})}><PenLine/>Escribir</button>
    </div>
    {fallo&&<p role="alert">No se pudo cargar la imagen del cuaderno. Tus notas están completas más abajo.</p>}
   </div>
   <div className="lb-mesa-hueco" ref={hueco}/>
   <div className="lb-estante">
    <h2>Mis cuadernos</h2>
    <ul>{estante.map(c=><li key={c.id}><button type="button" aria-pressed={c.id===actual.id} onClick={()=>c.id===actual.id?void libro.current?.abrir():ajustar({activo:c.id})}>
     <img src={`/libretas/${c.cubierta}/mini.webp`} alt="" width={72} height={72}/><span><b>{c.nombre}</b><small>{cuantas(c.notas.length)}</small></span></button></li>)}
     <li><button type="button" className="nuevo" onClick={()=>sacar('nuevo')}><Plus/><span><b>Nuevo cuaderno</b></span></button></li></ul>
   </div>
  </div>
  <div className="lb-mesa-barra" inert={sit.estado!=='abierto'} role="toolbar" aria-label="Cuaderno abierto">
   <button type="button" onClick={()=>libro.current?.pasar(-1)} aria-label={pag<1&&sit.una?'Cerrar la tapa':'Página anterior'} disabled={!sit.una&&!sit.pliego}><ChevronLeft/></button>
   <span aria-live="polite">{donde}</span>
   <button type="button" onClick={()=>libro.current?.pasar(1)} aria-label="Página siguiente" disabled={alFinal}><ChevronRight/></button>
   <i/>
   <button type="button" className="fuerte" onClick={()=>pedir({})}><PenLine/><span>Escribir</span></button>
   <button type="button" onClick={()=>sacar('indice')} aria-label="Índice y búsqueda"><List/><span>Índice</span></button>
   <button type="button" onClick={()=>sacar('aspecto')} aria-label="Aspecto del cuaderno"><Palette/><span>Aspecto</span></button>
   <button type="button" onClick={()=>void libro.current?.cerrar()} aria-label="Cerrar el cuaderno"><X/><span>Cerrar</span></button>
  </div>
  {papel==='indice'&&<Indice estante={estante} actual={actual} paginas={obra?.inicios||{}} alCerrar={()=>sacar('')} ir={(c,n)=>{sacar('');void ver(c,n)}}/>}
  {papel==='aspecto'&&<Aspecto actual={actual} gustos={gustos} ajustar={ajustar} alCerrar={()=>sacar('')} quitar={async()=>{sacar('');await libro.current?.cerrar();ajustar({activo:'personal',creados:gustos.creados.filter(n=>idCuaderno(n)!==actual.id)})}}/>}
  {papel==='nuevo'&&<Nuevo estante={estante} alCerrar={()=>sacar('')} crear={(n,c)=>{const id=idCuaderno(n);sacar('');ajustar({creados:[...gustos.creados,n],cubiertas:{...gustos.cubiertas,[id]:c},activo:id})}}/>}
  {pedido&&<HojaEscritura pedido={pedido} cuadernos={estante} activo={actual.id} letra={gustos.letra} uid={uid} alGuardar={guardar} alArrancar={arrancar} alCerrar={()=>pedir(null)}/>}
 </section>
}

function Indice({estante,actual,paginas,ir,alCerrar}:{estante:Cuaderno[];actual:Cuaderno;paginas:Record<string,number>;ir:(c:string,n:string)=>void;alCerrar:()=>void}){
 const [q,buscar]=useState(''),n=normalizeSearchQuery(q)
 const lista=(n?estante:[actual]).flatMap(c=>c.notas.map(x=>({c,x}))).filter(({x})=>!n||normalizeSearchQuery([x.note.shiurSlug==='general'?'':x.note.shiurTitle,x.parsed.body,x.parsed.quote,x.parsed.tags.join(' ')].join(' ')).includes(n)).reverse()
 return <Papelito titulo={n?'En todos mis cuadernos':actual.nombre} alCerrar={alCerrar}>
  <label className="lb-buscar"><Search/><input type="search" value={q} onChange={e=>buscar(e.target.value)} placeholder="Buscar en mis notas" aria-label="Buscar en todos mis cuadernos"/></label>
  {lista.length?<ol className="lb-indice">{lista.slice(0,200).map(({c,x})=><li key={x.note.id}><button type="button" onClick={()=>ir(c.id,x.note.id)}>
   <span dir="auto">{(x.parsed.body||x.parsed.quote||'Foto').slice(0,90)}</span><small>{corta.format(x.note.createdAtMs)}{n?', '+c.nombre:''}</small>{c.id===actual.id&&<b>{paginas[x.note.id]}</b>}</button></li>)}</ol>
  :<p>{n?'Ninguna nota tiene esas palabras.':'Este cuaderno todavía está en blanco.'}</p>}
 </Papelito>
}
function Aspecto({actual,gustos,ajustar,quitar,alCerrar}:{actual:Cuaderno;gustos:Gustos;ajustar:(c:Partial<Gustos>)=>void;quitar:()=>void;alCerrar:()=>void}){
 const [nombre,nombrar]=useState(actual.nombre)
 const poner=()=>{const n=limpiarCuaderno(nombre);if(n&&n!==actual.nombre)ajustar({nombres:{...gustos.nombres,[actual.id]:n}});else nombrar(actual.nombre)}
 const fila=<T extends string>(titulo:string,k:'hoja'|'letra',todos:readonly T[],n:Record<T,string>)=><fieldset><legend>{titulo}</legend><div className="lb-opciones">{todos.map(x=><button key={x} type="button" data-ver={x} aria-pressed={gustos[k]===x as string} onClick={()=>ajustar({[k]:x})}>{n[x]}</button>)}</div></fieldset>
 return <Papelito titulo="Aspecto" alCerrar={()=>{poner();alCerrar()}}>
  <label className="lb-campo">Nombre en la tapa<input value={nombre} maxLength={40} onChange={e=>nombrar(e.target.value)} onBlur={poner} onKeyDown={e=>{if(e.key==='Enter')poner()}}/></label>
  <fieldset><legend>Cubierta</legend><Cubiertas valor={actual.cubierta} elegir={c=>ajustar({cubiertas:{...gustos.cubiertas,[actual.id]:c}})}/></fieldset>
  {fila('Hojas','hoja',HOJAS,N_HOJA)}{fila('Letra','letra',LETRAS,N_LETRA)}
  <p className="nota">El aspecto y las fotos se guardan en este dispositivo.</p>
  {actual.propio&&!actual.notas.length&&<button type="button" className="quitar" onClick={quitar}>Quitar este cuaderno del estante</button>}
 </Papelito>
}
function Nuevo({estante,crear,alCerrar}:{estante:Cuaderno[];crear:(n:string,c:Cubierta)=>void;alCerrar:()=>void}){
 const [nombre,nombrar]=useState(''),[c,elegir]=useState<Cubierta>(CUBIERTAS[estante.length%CUBIERTAS.length])
 const n=limpiarCuaderno(nombre),repetido=estante.some(x=>x.id===idCuaderno(n)||x.nombre.toLowerCase()===n.toLowerCase())
 return <Papelito titulo="Nuevo cuaderno" alCerrar={alCerrar}><form onSubmit={(e:FormEvent)=>{e.preventDefault();if(n&&!repetido)crear(n,c)}}>
  <label className="lb-campo">Nombre en la tapa<input autoFocus value={nombre} maxLength={40} placeholder="Tehilim, Parashá, Preguntas…" onChange={e=>nombrar(e.target.value)}/></label>
  {n&&repetido&&<p role="alert">Ya tienes un cuaderno con ese nombre.</p>}
  <fieldset><legend>Cubierta</legend><Cubiertas valor={c} elegir={elegir}/></fieldset>
  <button type="submit" className="crear" disabled={!n||repetido}>Crear cuaderno</button>
 </form></Papelito>
}
