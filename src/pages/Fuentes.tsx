import {apuntar} from '../utils/mesaPersonal'
import {useState,useEffect} from 'react'
import {NavLink, useSearchParams} from 'react-router-dom'
import {BookOpen, ExternalLink, ArrowLeftRight, NotebookPen, Printer, Check, ChevronDown, Bookmark} from 'lucide-react'
import {SHIURIM_DATA} from '../data'
import {useStudy} from '../contexts/StudyContext'
import {pares, seccionMesa,urlFuente} from '../utils/fuentes'
import {parseStructuredNote,serializeStructuredNote} from '../utils/noteMetadata'
import {SEO} from '../components/SEO'

export default function Fuentes(){
 const [q,set]=useSearchParams()
 const grupo=pares.find(p=>p.slug===q.get('estudio'))||pares[0]
 const [invertir,girar]=useState(false)
 const [idioma,elegir]=useState('Ambos')
 const [texto,escribir]=useState<Record<string,string>>({})
 const {notes,saveNote,logStudyToday,isBookmarked,toggleBookmark,user,authError}=useStudy()
 const [aviso,mensaje]=useState('')
 const [enCurso,procesa]=useState(false)
 const {slug}=grupo
 useEffect(()=>{apuntar({slug,fuentes:true,when:Date.now()},user?.uid)},[slug,user?.uid])
 const doc=SHIURIM_DATA.find(s=>s.slug===slug)!
 const anteriores=notes.filter(n=>n.shiurSlug===slug).map(n=>parseStructuredNote(n.content)).filter(n=>n.anchor?.section===seccionMesa)
 const guardado=isBookmarked(slug)
 async function guardar(){
   const body=texto[slug]?.trim()
   if(!body||enCurso)return
   procesa(true)
   try{
    const guardada=await saveNote({shiurSlug:slug,shiurTitle:doc.title,content:serializeStructuredNote({body,tags:['Fuentes'],anchor:{section:seccionMesa,mode:'guide'},quote:grupo.pregunta})})
    if(!guardada){
      mensaje('No se confirmó el guardado. Conservamos tu respuesta para que puedas copiarla.')
      return
    }
    logStudyToday()
    escribir(prev=>({...prev,[slug]:''}))
    mensaje(user?.emailVerified?'Apunte añadido al cuaderno de tu cuenta.':'Apunte guardado en este navegador.')
   }catch{mensaje('No se pudo guardar. Conserva tu respuesta e intenta de nuevo.')}
   finally{procesa(false)}
 }
 return <div className="mesa-fuentes">
   <SEO title={'Lectura en paralelo · '+grupo.titulo} canonical="/fuentes" description={grupo.pregunta}/>
   <div className="cab-fuentes">
    <div className="ancho7">
     <div className="linea7"><NavLink to="/biblioteca">Biblioteca</NavLink><span>/</span> Lectura en paralelo</div>
     <h1>{grupo.titulo}</h1>
     <p>{grupo.pregunta}</p>
    </div>
   </div>
   <main className="ancho7">
    <div className="config7">
     <label className="elegir7"><select aria-label="Elegir pareja de textos" value={slug} disabled={enCurso} onChange={e=>{set({estudio:e.target.value});mensaje('');girar(false)}}>
      {pares.map(p=><option key={p.slug} value={p.slug}>{p.tema} · {p.titulo}</option>)}
     </select><ChevronDown size={17}/></label>
     <div className="pestanas7">{['Ambos','Hebreo','Español'].map(i=><button key={i} aria-pressed={idioma===i} onClick={()=>elegir(i)}>{i}</button>)}</div>
     <button aria-label="Intercambiar los dos textos" title="Intercambiar los textos" onClick={()=>girar(!invertir)}><ArrowLeftRight/></button>
     <button aria-label="Imprimir hoja de fuentes" title="Imprimir" onClick={()=>window.print()}><Printer/></button>
    </div>
    <div className="paralelo7">
     {(invertir?[grupo.b,grupo.a]:[grupo.a,grupo.b]).map(t=><article key={t.ref}>
       <h2>{t.obra}</h2>
       {idioma!=='Español'&&<p className="he7" lang="he" dir="rtl">{t.he}</p>}
       {idioma!=='Hebreo'&&<p className="glosa7">{t.es}</p>}
       <div className="nota7"><p>{t.nota}</p>
       <a href={urlFuente(t)} target="_blank" rel="noreferrer">Texto completo en Sefaria <ExternalLink size={15}/></a></div>
     </article>)}
    </div>
    <p className="credito7">Fragmentos en hebreo sin vocalización. Las traducciones breves y las notas de lectura son de esta edición. Consulta cada pasaje completo para ver su contexto.</p>
    <div className="tarea7">
     <article><h2>Para estudiar en pareja</h2>
      {grupo.pasos.map((p,i)=><p key={p}><b>{i+1}</b>{p}</p>)}
      <div className="botones7">
        <NavLink to={'/lector/'+slug+'?vista=guia'}><BookOpen/>Leer guía</NavLink>
        <button onClick={()=>void toggleBookmark({title:doc.title,slug,category:doc.category})} aria-pressed={guardado}>{guardado?<Check/>:<Bookmark/>}{guardado?'En mi escritorio':'Guardar estudio'}</button>
      </div>
     </article>
     <form onSubmit={e=>{e.preventDefault();void guardar()}}>
       <label htmlFor="apunte7"><NotebookPen/>Mi respuesta</label>
       <textarea id="apunte7" disabled={enCurso} placeholder="¿Qué cambia al leer ambos textos juntos?" maxLength={2600} value={texto[slug]||''} onChange={e=>{mensaje('');escribir({...texto,[slug]:e.target.value});mensaje('')}}/>
       <div className="botones7"><button className="principal7" disabled={enCurso||!texto[slug]?.trim()}>Guardar en mi cuaderno</button><NavLink to="/cuaderno">Ver apuntes</NavLink></div>
       <p role="status">{authError||aviso}</p>
       {!!anteriores.length&&<details><summary>Mis respuestas ({anteriores.length})</summary>{anteriores.map((n,i)=><p key={i}>{n.body}</p>)}</details>}
     </form>
    </div>
   </main>
 </div>
}
