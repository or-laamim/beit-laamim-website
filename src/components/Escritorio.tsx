import {leerDato,ponerDato} from '../utils/taller'
import {useEffect,useState} from 'react'
import {NavLink} from 'react-router-dom'
import {BookMarked, ListChecks, RefreshCcw, NotebookPen, Clock, Bookmark, BookOpen, Check, Columns2} from 'lucide-react'
import {SHIURIM_DATA,catalogo} from '../data'
import {useStudy} from '../contexts/StudyContext'
import {getNoteTargetUrl,parseStructuredNote} from '../utils/noteMetadata'
import {pares} from '../utils/fuentes'
import {destinoLectura,ultima,colecciones,concuerda} from '../utils/mesaPersonal'
import {getStudyGuideForShiur,estimateGuideReadingMinutes} from '../studyGuides'
import type {ShiurData} from '../data'

export function GuardarEstudio({doc}:{doc:ShiurData}){
 const {isBookmarked,toggleBookmark}=useStudy()
 const marcado=isBookmarked(doc.slug)
 return <button className="guardar7" aria-pressed={marcado} aria-label={(marcado?'Quitar de guardados · ':'Guardar para después · ')+doc.title}
   onClick={()=>void toggleBookmark({title:doc.title,slug:doc.slug,category:doc.category})}>{marcado?<Check/>:<Bookmark/>}{marcado?'Guardado':'Guardar'}</button>
}

export function Comprobar(){
 const {user,isSyncing,notes,history,bookmarks,checkpoints,pathProgress}=useStudy()
 const [enCurso,operar]=useState(false)
 const [mensaje,decir]=useState('')
 useEffect(()=>decir(''),[user,notes,history,bookmarks,checkpoints,pathProgress,isSyncing])
 if(!user?.emailVerified)return null
 const uid=user.uid
 async function validar(){
   operar(true);decir('Consultando tu cuenta…')
   try{
    const {auth,db,collection,query,where,getDocsFromServer}=await import('../nube')
    const checks=await Promise.all(colecciones.map(async k=>{
      const snap=await getDocsFromServer(query(collection(db,'users',uid,k),where('uid','==',uid)))
      return !snap.metadata.hasPendingWrites&&!snap.metadata.fromCache&&concuerda(k,{notes,history,bookmarks,checkpoints,pathProgress},snap.docs.map(x=>({id:x.id,datos:x.data()})),uid)
    }))
    if(auth.currentUser?.uid!==uid)return
    decir(checks.every(Boolean)?'Los apuntes, guardados, rutas, historial y reflexiones coinciden con el servidor.':'Hay diferencias o cambios pendientes. Vuelve a comprobar cuando termine la sincronización.')
   }catch{decir('No se pudo consultar Firestore. Revisa la conexión y los permisos antes de cerrar sesión.')}
   finally{operar(false)}
 }
 return <div className="validar7"><button type="button" disabled={enCurso||isSyncing} onClick={validar}><RefreshCcw size={16}/>Comprobar sincronización</button><p role="status">{mensaje}</p></div>
}
const minutos=(doc:ShiurData)=>estimateGuideReadingMinutes(getStudyGuideForShiur(doc))
export default function Escritorio({abrir}:{abrir:(t:'notes'|'history'|'bookmarks'|'progress')=>void}){
 const {history,notes,user,bookmarks,checkpoints,rhythm}=useStudy()
 // «Quitar» solo oculta el aviso: el historial y los apuntes no se borran.
 const [quitado,quitar]=useState(()=>Number(leerDato('beit.retomar.oculto'))||0)
 const pos0=ultima(user?.uid),pos=pos0&&pos0.when>quitado?pos0:undefined,h=history[0]&&history[0].visitedAtMs>quitado?history[0]:undefined
 const exacta=pos&&(!h||pos.when+1500>=h.visitedAtMs)?destinoLectura(pos):undefined
 const slug=exacta?pos?.slug:h?.shiurSlug
 const obra=catalogo.find(o=>o.slug===slug)
 const doc=SHIURIM_DATA.find(d=>d.slug===slug||d.pdf_url==='/pdfs/'+slug+'.pdf')
 const pendientes=Object.values(bookmarks).sort((a,b)=>b.createdAtMs-a.createdAtMs).map(b=>SHIURIM_DATA.find(s=>s.slug===b.shiurSlug)).filter((s):s is ShiurData=>!!s&&!checkpoints[s.slug]?.completed)
 const seleccion=doc||pendientes[0]||SHIURIM_DATA[0]
 const titulo=obra?.title||seleccion.title
 const url=exacta||(h&&doc?(h.mode==='shiur'?'/shiur/'+doc.slug:'/lector/'+doc.slug+'?desde=cuaderno'+(h.mode==='split'?'&vista=dividida':'')):'/lector/'+seleccion.slug+'?vista=guia&desde=cuaderno')
 const nota=notes[0],meta=nota&&parseStructuredNote(nota.content)
 const [filtro,filtrar]=useState<'todos'|'breve'|'guardados'>('todos')
 const sugeridas=SHIURIM_DATA.filter(s=>!bookmarks[s.slug]&&!checkpoints[s.slug]?.completed&&s.slug!==seleccion.slug).sort((a,b)=>Number(b.category===seleccion.category)-Number(a.category===seleccion.category))
 const lista=(filtro==='guardados'?pendientes:[...pendientes,...sugeridas]).filter(s=>filtro!=='breve'||minutos(s)<=5).slice(0,3)
 return <section className="escritorio7 ancho7 no-print">
   <div className="titulo7"><h2>Mi escritorio</h2><span><ListChecks/> {rhythm.studiedThisWeek} de {rhythm.weeklyGoalDays} días esta semana</span></div>
   <div className="mesas7">
    <article className="retomar7">
     <div className="etiqueta7"><BookMarked/>{exacta||doc?'Continuar estudiando':pendientes.length?'De tus guardados':'Para comenzar'}</div>
     <h3>{titulo}</h3>
     <p>{exacta&&pos?.page?'Página '+pos.page+' · En este navegador':exacta&&pos?.fuentes?'Lectura en paralelo':exacta&&pos?.section?pos.section:seleccion.category}</p>
     <div className="botones7"><NavLink className="principal7" to={url}>{doc||obra?'Retomar':'Empezar'}</NavLink>
      {!obra&&pares.some(p=>p.slug===seleccion.slug)&&!pos?.fuentes&&<NavLink to={'/fuentes?estudio='+seleccion.slug}><Columns2/>Comparar fuentes</NavLink>}
      <button onClick={()=>abrir('history')}><Clock/>Historial</button>
      {(exacta||h)&&<button onClick={()=>{const t=Date.now();ponerDato('beit.retomar.oculto',String(t));quitar(t)}}>Quitar</button>}</div>
    </article>
    <article className="siguiente7">
     <h3>Próximas lecturas</h3>
     <div className="pestanas7">{(['todos','breve','guardados'] as const).map((k,i)=><button key={k} aria-pressed={k===filtro} onClick={()=>filtrar(k)}>{['Para mí','Hasta 5 min','Guardados'][i]}</button>)}</div>
     {lista.map(item=><div className="fila7" key={item.slug}><NavLink to={'/lector/'+item.slug+'?desde=cuaderno&vista=guia'}>{item.title}<small>{minutos(item)} min · {item.libraryCategory||item.category}</small></NavLink><GuardarEstudio doc={item}/></div>)}
     {!lista.length&&<p>No hay lecturas pendientes con este filtro. <NavLink to="/biblioteca">Explorar Biblioteca</NavLink></p>}
    </article>
   </div>
   <section className="apunte7">
    <NotebookPen/><div><b>{nota?'Último apunte':'Mis apuntes'}</b><p>{meta?.body||meta?.quote||'Escribe una idea o destaca un pasaje desde cualquier guía.'}</p></div>
    {nota&&nota.shiurSlug&&nota.shiurSlug!=='general'&&<NavLink to={getNoteTargetUrl(nota.shiurSlug,meta.anchor)}>Ir al pasaje</NavLink>}
    <button onClick={()=>abrir('notes')}>{nota?'Ver notas':'Escribir'}</button>
   </section>
 </section>
}
