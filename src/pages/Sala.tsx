import '../sala.css'
import {Fragment, useCallback, useEffect, useMemo, useRef, useState, type FormEvent} from 'react'
import {Link, useSearchParams} from 'react-router-dom'
import {ALargeSmall, ArrowLeft, ArrowRight, Check, Copy, Headphones, Moon, NotebookPen, Sun, X} from 'lucide-react'
import {SEO} from '../components/SEO'
import {useStudy} from '../contexts/StudyContext'
import {parashot} from '../utils/audio'
import {semana} from '../utils/calendario'
import {toLocalIsoDate as iso} from '../utils/studyRhythm'
import {aHebreo, diaAbsoluto, diaSemana, tehilimDelDia, textoHebreo} from '../utils/hebreo'
import {parseStructuredNote, serializeStructuredNote} from '../utils/noteMetadata'
import {AVOT, LIBROS, NOMBRES_ALIYOT, capitulo, enLinea, estrofa, leerRef, obra, refEs, sinNikud, sinTeamim, slugVerso, tramosDeRashi, type Credito, type Pasaje, type Porcion, type Ref, type Verso} from '../utils/sala'
import {traerPasaje, traerPorciones, traerRashi, type Comentarios, type Glosa} from '../utils/sefaria'
import AudioSala, {episodioDe} from '../components/AudioSala'
import {useMediaPlayer} from '../contexts/MediaPlayerContext'
import {PARASHA_CYCLE_DATA} from '../data'
import {leerDato, ponerDato} from '../utils/taller'

type Modo='parasha'|'tehilim'|'avot'|'tanaj'
const MODOS:[Modo,string][]=[['parasha','Parashá'],['tehilim','Tehilim'],['avot','Pirkei Avot'],['tanaj','Tanaj']]
interface Prefs{idioma:'ambos'|'he'|'es';signos:'teamim'|'nikud'|'letras';letra:number;noche:boolean;rashi?:boolean}
const BASE:Prefs={idioma:'ambos',signos:'teamim',letra:1,noche:false}
function leerPrefs():Prefs{
 try{
  const p=JSON.parse(leerDato('beit.sala.v1')||'{}')
  return {
   idioma:['ambos','he','es'].includes(p.idioma)?p.idioma:BASE.idioma,
   signos:['teamim','nikud','letras'].includes(p.signos)?p.signos:BASE.signos,
   letra:[0,1,2,3].includes(p.letra)?p.letra:BASE.letra,
   noche:p.noche===true,
   rashi:typeof p.rashi==='boolean'?p.rashi:undefined,
  }
 }catch{return BASE}
}

type Estado<T>={fase:'cargando'}|{fase:'error'}|{fase:'listo';dato:T}
/** Carga cancelable: una respuesta tardía nunca pisa el texto que ya se eligió después. */
function useCarga<T>(clave:string|null,cargar:(s:AbortSignal)=>Promise<T>){
 const [r,poner]=useState<{clave:string|null;estado:Estado<T>}>({clave:null,estado:{fase:'cargando'}})
 const [intento,otra]=useState(0)
 const fn=useRef(cargar);fn.current=cargar
 useEffect(()=>{
  if(!clave)return
  const c=new AbortController()
  poner({clave,estado:{fase:'cargando'}})
  fn.current(c.signal).then(
   dato=>{if(!c.signal.aborted)poner({clave,estado:{fase:'listo',dato}})},
   ()=>{if(!c.signal.aborted)poner({clave,estado:{fase:'error'}})})
  return()=>c.abort()
 },[clave,intento])
 const estado:Estado<T>=r.clave===clave?r.estado:{fase:'cargando'}
 return [estado,useCallback(()=>otra(n=>n+1),[])] as const
}

export default function Sala(){
 const [q,set]=useSearchParams()
 const modo=(MODOS.find(([m])=>m===q.get('modo'))?.[0]||'parasha') as Modo
 const [prefs,guardarPrefs]=useState(leerPrefs)
 const cambiar=(p:Partial<Prefs>)=>guardarPrefs(a=>{const n={...a,...p};ponerDato('beit.sala.v1',JSON.stringify(n));return n})
 const {pathProgress,togglePathModule,logStudyToday}=useStudy()
 const [aviso,avisar]=useState('')
 const texto=useRef<HTMLDivElement>(null)
 const ahora=useMemo(()=>new Date(),[])
 const abs=diaAbsoluto(ahora)
 const israel=leerDato('beit.region')==='il'

 // Semana elegida. `shabat` en la URL permite compartir una parashá concreta.
 const offset=useMemo(()=>{
  const m=q.get('shabat')?.match(/^(\d{4})-(\d\d)-(\d\d)$/)
  if(!m)return 0
  const n=Math.floor((diaAbsoluto(new Date(+m[1],+m[2]-1,+m[3]))-(abs-diaSemana(abs)))/7)
  return Math.abs(n)<=520?n:0
 },[q,abs])
 const s=semana(ahora,offset,israel)
 const claveSemana=iso(s.sabado)
 const [calendario,otraVez]=useCarga<Porcion[]>(modo==='parasha'?claveSemana+israel:null,c=>traerPorciones(s.sabado,israel,c))
 const lista=calendario.fase==='listo'?calendario.dato:[]
 const hoy=String(diaSemana(abs)+1)
 const porcion=lista.find(p=>p.id===q.get('aliya'))||lista.find(p=>p.id===(offset===0?hoy:'1'))||lista[0]

 // Obra y capítulo para los demás modos.
 const dia=tehilimDelDia(abs)
 const libro=modo==='tehilim'?obra('Psalms')!:modo==='avot'?AVOT:LIBROS.find(l=>l.id===q.get('libro'))||LIBROS[0]
 const cap=capitulo(q.get('cap'),libro.caps,modo==='tehilim'?dia.desde:1)
 // Los días 25 y 26 se reparten el salmo 119: se abre la mitad del día y el salmo entero queda a un toque.
 const mitad=modo==='tehilim'&&cap===119?dia.versos:undefined
 const vPedido=Number(q.get('v')?.split('.')[1])
 const entero=!mitad||q.get('todo')==='1'||vPedido<mitad[0]||vPedido>mitad[1]
 const ref:Ref|undefined=modo==='parasha'?porcion?.ref:leerRef(entero?libro.id+' '+cap:`Psalms 119:${mitad![0]}-119:${mitad![1]}`)
 const claveRef=ref?ref.libro+'.'+ref.resto:null
 const [pasaje,reintentar]=useCarga<Pasaje>(claveRef,c=>traerPasaje(ref!,c))
 const titulo=ref?refEs(ref):''
 const libroRef=ref?.libro||''

 // Rashí acompaña a la parashá desde el inicio; en los demás textos se enciende con su botón.
 const tieneRashi=modo!=='avot'
 const conRashi=tieneRashi&&(prefs.rashi??modo==='parasha')
 const caps=pasaje.fase==='listo'?[...new Set(pasaje.dato.versos.map(x=>x.c))]:[]
 const [rashi,otroRashi]=useCarga<Record<string,Comentarios>>(tieneRashi&&caps.length?claveRef+'|rashi':null,async c=>{
  const versos=pasaje.fase==='listo'?pasaje.dato.versos:[]
  return Object.fromEntries(await Promise.all(caps.map(async n=>[n,await traerRashi(ref!.libro,n,versos.filter(x=>x.c===n).map(x=>x.v),c)])))
 })
 const glosas=(x:Verso)=>rashi.fase==='listo'?rashi.dato[x.c]?.porVerso[x.v]||[]:[]
 const avanzo=useRef(false)
 function recordar(){
  if(!titulo||pasaje.fase!=='listo')return
  ponerDato('beit.sala.lugar',JSON.stringify({titulo,url:location.pathname+location.search}))
 }
 const v=q.get('v')
 const elegido=pasaje.fase==='listo'?pasaje.dato.versos.find(x=>`${x.c}.${x.v}`===v):undefined
 const elegir=(x?:Verso)=>{
  if(x)recordar()
  const n=new URLSearchParams(q)
  if(x)n.set('v',`${x.c}.${x.v}`);else n.delete('v')
  set(n,{replace:true,preventScrollReset:true})
 }
 const ir=(p:Record<string,string>)=>{
  avisar('')
  set(p)
  requestAnimationFrame(()=>{
   const y=texto.current?.getBoundingClientRect().top
   if(y!==undefined&&y<0)window.scrollTo({top:window.scrollY+y-88,behavior:'instant'})
  })
 }
 const irAliya=(id:string)=>ir({modo:'parasha',...(offset?{shabat:claveSemana}:{}),aliya:id})
 const irSemana=(n:number)=>{const d=semana(ahora,n,israel).sabado;ir(n?{modo:'parasha',shabat:iso(d)}:{modo:'parasha'})}
 const irCap=(c:number)=>ir({modo,...(modo==='tanaj'?{libro:libro.id}:{}),cap:String(c)})

 const llegada=useRef(v)
 // Un enlace con versículo abre la página en ese versículo, una sola vez.
 // En teléfono la ficha sube desde abajo: el versículo elegido queda visible por encima de ella.
 useEffect(()=>{
  if(!v||llegada.current||!matchMedia('(max-width:1080px)').matches)return
  const el=document.getElementById('v-'+v)
  if(el&&el.getBoundingClientRect().bottom>innerHeight*.42)el.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 },[v])
 useEffect(()=>{
  if(pasaje.fase!=='listo'||!llegada.current)return
  const el=document.getElementById('v-'+llegada.current)
  llegada.current=null
  el?.scrollIntoView({block:matchMedia('(max-width:1080px)').matches?'start':'center',behavior:'instant'})
 },[pasaje.fase])
 // «Continúa» solo aparece cuando de verdad se estudió: por elegir un versículo, avanzar, marcar o leer un minuto.
 useEffect(()=>{
  if(pasaje.fase!=='listo')return
  if(avanzo.current){avanzo.current=false;recordar();return}
  const t=setTimeout(()=>{if(document.visibilityState==='visible')recordar()},60000)
  return()=>clearTimeout(t)
 },[pasaje.fase,claveRef])

 // Avance semanal: usa el mismo registro que las rutas, así que se sincroniza con la cuenta.
 const claveAvance='aliyot-'+claveSemana
 const hechas=pathProgress[claveAvance]||[]
 const cuenta=hechas.filter(x=>/^[1-7]$/.test(x)).length
 const hecha=porcion?hechas.includes(porcion.id):false
 function marcar(){
  recordar()
  if(modo==='parasha'&&porcion){
   if(!hecha){logStudyToday();avisar(`${porcion.nombre} estudiada. Quedó en tu cuaderno.`)}else avisar('')
   void togglePathModule(claveAvance,porcion.id)
  }else{logStudyToday();avisar('Tu estudio de hoy quedó registrado.')}
 }
 const indice=lista.findIndex(p=>p.id===porcion?.id)
 const anterior=modo==='parasha'?(indice>0?()=>irAliya(lista[indice-1].id):undefined):cap>1?()=>irCap(cap-1):undefined
 const siguiente=modo==='parasha'?(indice>=0&&indice<lista.length-1?()=>irAliya(lista[indice+1].id):undefined):cap<libro.caps?()=>irCap(cap+1):undefined
 // Sefaria puede tardar varios segundos: el pasaje siguiente se adelanta mientras se lee este.
 const refSiguiente=modo==='parasha'?lista[indice+1]?.ref:cap<libro.caps?leerRef(libro.id+' '+(cap+1)):undefined
 const claveSiguiente=refSiguiente?refSiguiente.libro+'.'+refSiguiente.resto:null
 const proxima=useRef(refSiguiente);proxima.current=refSiguiente
 useEffect(()=>{
  const ahorro=(navigator as {connection?:{saveData?:boolean}}).connection?.saveData
  if(pasaje.fase!=='listo'||!claveSiguiente||ahorro)return
  const c=new AbortController()
  const t=setTimeout(()=>{if(proxima.current)traerPasaje(proxima.current,c.signal).catch(()=>{})},900)
  return()=>{clearTimeout(t);c.abort()}
 },[pasaje.fase,claveSiguiente])
 // Audio junto al texto: null está cerrado y '' está abierto sin episodio elegido.
 const conAudio=modo==='parasha'&&s.ids.length===1?parashot[s.ids[0]-44]:undefined
 const aliya=Number(porcion?.id)||undefined
 const relacionado=modo==='parasha'?episodioDe(PARASHA_CYCLE_DATA.find(f=>f.id===s.ficha)?.relatedShiurSlug):undefined
 const [oir,ponerOir]=useState<string|null>(null)
 const {closeMiniPlayer}=useMediaPlayer()
 const abrirAudio=(completa=false)=>{closeMiniPlayer();ponerOir(conAudio?.ids[completa?7:(aliya||1)-1]||conAudio?.ids[0]||relacionado||'')}
 const pedido=useRef(q.get('oir'))
 useEffect(()=>{
  if(!pedido.current||!porcion)return
  abrirAudio(pedido.current==='completa');pedido.current=null
 },[porcion?.id])
 // Palabra del versículo y glosa de Rashí que se están mirando juntas: «capítulo.versículo-glosa».
 const [foco,enfocar]=useState('')
 const [ajustes,abrirAjustes]=useState(false)
 function verGlosa(id:string,j:number){
  enfocar(id+'-'+j)
  document.getElementById(`g-${id}-${j}`)?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 const ver=(t:string)=>prefs.signos==='teamim'?t:prefs.signos==='nikud'?sinTeamim(t):sinNikud(t)
 const sinEs=pasaje.fase==='listo'&&!pasaje.dato.es
 const idioma=sinEs?'he':prefs.idioma

 return <div className={'sala-estudio'+(prefs.noche?' noche superficie-oscura':'')}>
  <SEO title="Sala de estudio" canonical="/sala" description="Estudia la parashá por aliot, con la Torá y Rashí en español, las haftarot y los 150 salmos traducidos desde el hebreo, Pirkei Avot y tus propias notas."/>
  <header className="sala-cab superficie-oscura">
   <div className="sala-ancho">
    <p>{textoHebreo(aHebreo(abs))}</p>
    <h1>Sala de estudio</h1>
    <p>Abre el texto, elige un versículo y quédate con él.</p>
   </div>
  </header>

  <div className="sala-ancho">
   <nav className="sala-modos" aria-label="Qué estudiar">
    {MODOS.map(([m,n])=><button key={m} type="button" aria-current={modo===m?'page':undefined} onClick={()=>ir({modo:m})}>{n}</button>)}
   </nav>

   <section className="sala-elegir" aria-label="Elegir pasaje">
    {modo==='parasha'&&<>
     <div className="sala-titulo">
      <div>
       <h2>{s.nombre} <span lang="he" dir="rtl">{s.he}</span></h2>
       <p>{s.fecha} · {s.texto} · {israel?'Israel':'Diáspora'}</p>
      </div>
      <div className="sala-flechas">
       <button type="button" aria-label="Parashá anterior" onClick={()=>irSemana(offset-1)}><ArrowLeft/></button>
       {offset!==0&&<button type="button" onClick={()=>irSemana(0)}>Esta semana</button>}
       <Link to="/parasha-y-glosario#ciclo">Las 54 parashot</Link>
       <button type="button" aria-label="Parashá siguiente" onClick={()=>irSemana(offset+1)}><ArrowRight/></button>
      </div>
     </div>
     {calendario.fase==='error'
      ?<Falla texto="No se pudo cargar la división en aliot." reintentar={otraVez}/>
      :<div className="sala-fichas" role="group" aria-label="Aliot de la semana" aria-busy={calendario.fase==='cargando'}>
       {(lista.length?lista:NOMBRES_ALIYOT.map((nombre,i)=>({id:String(i),nombre}))).map(p=><button key={p.id} type="button" disabled={!lista.length} aria-pressed={porcion?.id===p.id} onClick={()=>irAliya(p.id)}>
        {hechas.includes(p.id)&&<Check aria-label="Estudiada"/>}{p.nombre}{offset===0&&p.id===hoy&&lista.length>0&&<small>hoy</small>}
       </button>)}
      </div>}
     <p className="sala-avance"><span aria-hidden="true"><i style={{transform:`scaleX(${cuenta/7})`}}/></span>{cuenta} de 7 aliot estudiadas</p>
    </>}
    {modo==='tehilim'&&<>
     <div className="sala-titulo"><div><h2>Tehilim <span lang="he" dir="rtl">תְּהִלִּים</span></h2>
      <p>Hoy, día {aHebreo(abs).dia} del mes: {dia.versos?`salmo 119, versículos ${dia.versos[0]} a ${dia.versos[1]}`:dia.desde===dia.hasta?`salmo ${dia.desde}`:`salmos ${dia.desde} a ${dia.hasta}`}</p></div>
      <IrA etiqueta="Salmo" max={150} ir={irCap}/></div>
     <div className="sala-fichas" role="group" aria-label="Tehilim del día">
      {mitad?<>
       <button type="button" aria-pressed={!entero} onClick={()=>irCap(119)}>Versículos {mitad[0]} a {mitad[1]}</button>
       <button type="button" aria-pressed={entero} onClick={()=>ir({modo,cap:'119',todo:'1'})}>Salmo completo</button>
      </>:Array.from({length:dia.hasta-dia.desde+1},(_,i)=>dia.desde+i).map(n=><button key={n} type="button" aria-pressed={cap===n} onClick={()=>irCap(n)}>Salmo {n}</button>)}
     </div>
    </>}
    {modo==='avot'&&<>
     <div className="sala-titulo"><div><h2>Pirkei Avot <span lang="he" dir="rtl">פִּרְקֵי אָבוֹת</span></h2><p>La ética de los Sabios, en seis capítulos</p></div></div>
     <div className="sala-fichas" role="group" aria-label="Capítulos">
      {[1,2,3,4,5,6].map(n=><button key={n} type="button" aria-pressed={cap===n} onClick={()=>irCap(n)}>Capítulo {n}</button>)}
     </div>
    </>}
    {modo==='tanaj'&&<>
     <div className="sala-titulo"><div><h2>{libro.nombre} <span lang="he" dir="rtl">{libro.he}</span></h2><p>{libro.caps} {libro.caps===1?'capítulo':'capítulos'}</p></div>
     <div className="sala-campos">
      <label>Libro<select value={libro.id} onChange={e=>ir({modo:'tanaj',libro:e.target.value,cap:'1'})}>
       {(['Torá','Neviim','Ketuvim'] as const).map(g=><optgroup key={g} label={g}>{LIBROS.filter(l=>l.grupo===g).map(l=><option key={l.id} value={l.id}>{l.nombre}</option>)}</optgroup>)}
      </select></label>
      <label>Capítulo<select value={cap} onChange={e=>irCap(+e.target.value)}>{Array.from({length:libro.caps},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}</select></label>
     </div></div>
    </>}
   </section>

   <div className="sala-mesa" data-oir={oir!==null||undefined} ref={texto}>
    <article className="sala-hoja" aria-busy={pasaje.fase==='cargando'}>
     <div className="sala-barra">
      <h3>{titulo||'Abriendo el texto…'}</h3>
      <div role="group" aria-label="Idioma">
       {([['ambos','Ambos'],['he','Hebreo'],['es','Español']] as const).map(([i,n])=><button key={i} type="button" aria-pressed={idioma===i} disabled={sinEs&&i!=='he'} onClick={()=>cambiar({idioma:i})}>{n}</button>)}
      </div>
      <button type="button" aria-pressed={oir!==null} onClick={()=>oir===null?abrirAudio():ponerOir(null)}><Headphones/>Escuchar</button>
      {tieneRashi&&<button type="button" aria-pressed={conRashi} onClick={()=>cambiar({rashi:!conRashi})}>Con Rashí</button>}
      <button type="button" aria-expanded={ajustes} aria-controls="sala-ajustes" aria-label="Ajustar texto" onClick={()=>abrirAjustes(!ajustes)}><ALargeSmall/><span><i>Ajustar </i>texto</span></button>
      {ajustes&&<div id="sala-ajustes" className="sala-ajustes" role="group" aria-label="Ajustar texto">
      <label className="sala-signos"><span>Signos del hebreo</span><select value={prefs.signos} disabled={idioma==='es'} onChange={e=>cambiar({signos:e.target.value as Prefs['signos']})}><option value="teamim">Teamim</option><option value="nikud">Nikud</option><option value="letras">Letras</option></select></label>
      <div role="group" aria-label="Tamaño del texto"><span>Tamaño</span>
       <button type="button" aria-label="Reducir texto" disabled={prefs.letra===0} onClick={()=>cambiar({letra:prefs.letra-1})}>A−</button>
       <button type="button" aria-label="Aumentar texto" disabled={prefs.letra===3} onClick={()=>cambiar({letra:prefs.letra+1})}>A+</button>
      </div>
      <button type="button" onClick={()=>cambiar({noche:!prefs.noche})}>{prefs.noche?<><Sun/>Tema claro</>:<><Moon/>Tema nocturno</>}</button>
      </div>}
     </div>

     {pasaje.fase==='cargando'&&calendario.fase!=='error'&&<div className="sala-espera" role="status"><span className="sr-only">Abriendo el texto</span>{[82,64,91,55,76].map(n=><i key={n} style={{width:n+'%'}}/>)}</div>}
     {pasaje.fase==='error'&&<Falla texto={navigator.onLine?'Sefaria no respondió a tiempo.':'Estás sin conexión y este pasaje no se ha abierto antes en este dispositivo.'} reintentar={reintentar}/>}
     {pasaje.fase==='listo'&&<>
      {sinEs&&<p className="sala-nota">{LIBROS.find(l=>l.id===libroRef)?.grupo==='Torá'?'No se pudo cargar nuestra traducción de este pasaje. Mientras tanto puedes leerlo en hebreo.':'Nuestra traducción al español de este capítulo todavía está en camino. Por ahora puedes leerlo en hebreo.'}</p>}
      {pasaje.dato.parcial&&idioma!=='he'&&<p className="sala-nota">{LIBROS.find(l=>l.id===libroRef)?.grupo==='Torá'?'Faltó cargar una parte de nuestra traducción. Esos versículos aparecen en hebreo.':'De este capítulo tradujimos los versículos que se leen como haftará. Los demás están en hebreo por ahora.'}</p>}
      {pasaje.dato.tema&&<p className="sala-tema">{pasaje.dato.tema}</p>}
      <div className={'sala-versos en-'+idioma} data-letra={prefs.letra}>
       {pasaje.dato.versos.map((x,i)=>{
        const id=`${x.c}.${x.v}`,activo=x===elegido
        const grupo=estrofa(libroRef,x.c,x.v)
        const nuevo=i>0&&pasaje.dato.versos[i-1].c!==x.c
        return <div key={id} id={'v-'+id} className="verso" data-activo={activo||undefined} onClick={()=>{if(!getSelection()?.toString())elegir(activo?undefined:x)}}>
         {(nuevo||(i===0&&modo==='parasha'))&&<p className="sala-cap">Capítulo {x.c}</p>}
         {grupo&&<p className="sala-cap">{grupo.nombre} <span lang="he">{grupo.he}</span></p>}
         <button type="button" aria-expanded={activo} aria-label={`Estudiar versículo ${x.c}:${x.v}`} onClick={e=>{e.stopPropagation();elegir(activo?undefined:x)}}>{x.v}</button>
         {idioma!=='he'&&(x.es||!pasaje.dato.parcial)&&<p className="es">{x.es.includes('\n')?x.es.split('\n').map((l,j)=><span key={j}>{l} </span>):x.es||'—'}</p>}
         {(idioma!=='es'||!x.es)&&<p className="he" lang="he" dir="rtl">{conRashi&&glosas(x).length?tramosDeRashi(ver(x.he),glosas(x).map(g=>g.lemaHe)).map((t,j)=>t.g===undefined?t.t
          :<Fragment key={j}><mark data-foco={foco===id+'-'+t.g||undefined} onClick={e=>{e.stopPropagation();verGlosa(id,t.g!)}}>{t.t.trimEnd()}</mark>{/\s$/.test(t.t)&&' '}</Fragment>):ver(x.he)}</p>}
         {x.nota&&idioma!=='he'&&<details className="glosa-nota" onClick={e=>e.stopPropagation()}><summary>Para entenderlo</summary><p>{x.nota}</p></details>}
         {conRashi&&glosas(x).length>0&&<div className="glosas"><span className="sr-only">Comentario de Rashí</span>{glosas(x).map((g,j)=><Comentario key={j} id={`g-${id}-${j}`} foco={foco===id+'-'+j} enfocar={()=>enfocar(foco===id+'-'+j?'':id+'-'+j)} g={g} idioma={idioma}/>)}</div>}
        </div>})}
      </div>
      {conRashi&&rashi.fase==='cargando'&&<p className="sala-nota" role="status">Buscando a Rashí…</p>}
      {conRashi&&rashi.fase==='error'&&<Falla texto="No se pudo cargar a Rashí." reintentar={otroRashi}/>}
      {conRashi&&rashi.fase==='listo'&&idioma!=='he'&&caps.some(c=>!rashi.dato[c]?.propio)&&<p className="sala-nota">Rashí todavía está solo en hebreo en este pasaje. La traducción avanza libro por libro.</p>}
      <div className="sala-fin">
       <button type="button" className="principal" aria-pressed={modo==='parasha'?hecha:undefined} onClick={marcar}><Check/>{modo==='parasha'?(hecha?'Estudiada':'Marcar como estudiada'):'Registrar estudio de hoy'}</button>
       <span/>
       <button type="button" disabled={!anterior} onClick={()=>{avanzo.current=true;anterior?.()}}><ArrowLeft/>Anterior</button>
       <button type="button" disabled={!siguiente} onClick={()=>{avanzo.current=true;siguiente?.()}}>Siguiente<ArrowRight/></button>
      </div>
      <p role="status" className="sala-aviso">{aviso}</p>
      <Creditos he={pasaje.dato.he} es={pasaje.dato.es} refer={claveRef!}/>
     </>}
    </article>
    <div className="sala-columna">
    {oir!==null&&<AudioSala id={oir} elegir={ponerOir} cerrar={()=>ponerOir(null)} parasha={modo==='parasha'&&s.ids.length===1?s.ids[0]:undefined} aliya={aliya} relacionado={relacionado}/>}
    <aside className="sala-lado" data-abierto={elegido?true:undefined} aria-label="Estudio del versículo">
     {elegido?<Panel key={libroRef+v} rashi={tieneRashi?rashi:undefined} glosas={glosas(elegido)} otroRashi={otroRashi} libro={libroRef} x={elegido} creditoEs={pasaje.fase==='listo'?pasaje.dato.es:undefined} cerrar={()=>{elegir();document.querySelector<HTMLElement>(`[id="v-${v}"] button`)?.focus({preventScroll:true})}}/>
     :<div className="sala-guia"><h3>Elige un versículo</h3><p>Aquí verás el comentario de Rashí y podrás escribir una nota que queda en Mi Cuaderno, unida a ese pasaje.</p><Link to="/cuaderno">Abrir Mi Cuaderno</Link></div>}
    </aside>
    </div>
   </div>
  </div>
 </div>
}

function Falla({texto,reintentar}:{texto:string;reintentar:()=>void}){
 return <div className="sala-falla" role="alert"><p>{texto}</p><button type="button" onClick={reintentar}>Intentar de nuevo</button></div>
}
function IrA({etiqueta,max,ir}:{etiqueta:string;max:number;ir:(n:number)=>void}){
 const [n,poner]=useState('')
 const valido=capitulo(n,max,0)
 return <form className="sala-campos" onSubmit={(e:FormEvent)=>{e.preventDefault();if(valido){ir(valido);poner('')}}}>
  <label>{etiqueta} (1 a {max})<input inputMode="numeric" value={n} onChange={e=>poner(e.target.value.replace(/\D/g,'').slice(0,3))} aria-invalid={n!==''&&!valido}/></label>
  <button type="submit" disabled={!valido}>Abrir</button>
 </form>
}
function Creditos({he,es,refer}:{he?:Credito;es?:Credito;refer:string}){
 return <p className="sala-credito">
  {he&&<>Hebreo: {he.titulo} ({he.licencia}). </>}
  {es&&<>Español: {es.url?<a href={es.url} target="_blank" rel="noreferrer">{es.titulo}</a>:es.titulo} {es.licencia&&` (${es.licencia})`}. </>}
  {es&&!es.licencia?'Texto hebreo servido':'Textos servidos'} por <a href={'https://www.sefaria.org/'+refer+'?lang=bi'} target="_blank" rel="noreferrer">Sefaria</a>, sin modificar su contenido.
 </p>
}
function Comentario({g,idioma,id,foco,enfocar}:{g:Glosa;idioma:'ambos'|'he'|'es';id?:string;foco?:boolean;enfocar?:()=>void}){
 const es=g.es&&idioma!=='he',he=!g.es||idioma!=='es'
 // Junto al texto, un comentario largo muestra su comienzo; en la ficha del versículo va siempre completo.
 const [abierta,abrir]=useState(false),largo=Boolean(enfocar)&&(es?g.es:g.he).length>420
 return <div className="glosa" id={id} data-foco={foco||undefined} data-doble={es&&he||undefined} data-corta={largo&&!abierta||undefined} onClick={enfocar&&(e=>{e.stopPropagation();if(!getSelection()?.toString()&&!(e.target as Element).closest('details'))enfocar()})}>
  {es&&<p><b>{g.lema}</b> {g.es}</p>}
  {he&&<p lang="he" dir="rtl">{g.lemaHe&&<b>{g.lemaHe}</b>} {g.he}</p>}
  {largo&&<button type="button" className="glosa-mas" aria-expanded={abierta} onClick={e=>{e.stopPropagation();abrir(!abierta)}}>{abierta?'Mostrar menos':'Leer completo'}</button>}
  {es&&g.nota&&<details className="glosa-nota"><summary>Para entenderlo</summary><p>{g.nota}</p></details>}
 </div>
}
function Panel({libro,x,creditoEs,cerrar,rashi,glosas,otroRashi}:{libro:string;x:Verso;creditoEs?:Credito;cerrar:()=>void;rashi?:Estado<Record<string,Comentarios>>;glosas:Glosa[];otroRashi:()=>void}){
 const slug=slugVerso(libro,x.c,x.v)
 const nombre=refEs({libro,resto:`${x.c}.${x.v}`})
 const traducido=glosas.some(g=>g.es),[enHebreo,verHebreo]=useState(false)
 const {notes,saveNote,logStudyToday,user}=useStudy()
 const previas=notes.filter(n=>n.shiurSlug===slug)
 const [nota,escribir]=useState('')
 const [estado,decir]=useState('')
 const [ocupado,ocupar]=useState(false)
 const cabeza=useRef<HTMLHeadingElement>(null)
 useEffect(()=>{cabeza.current?.focus({preventScroll:true})},[])
 async function guardar(e:FormEvent){
  e.preventDefault()
  if(!nota.trim()||ocupado)return
  ocupar(true)
  try{
   const bien=await saveNote({shiurSlug:slug,shiurTitle:nombre,content:serializeStructuredNote({body:nota,quote:enLinea(x.es)||x.he,tags:['Fuente'],anchor:{section:nombre}})})
   if(!bien){decir('No se confirmó el guardado en tu cuenta. Tu texto sigue aquí.');return}
   logStudyToday();escribir('');decir(user?'Nota guardada en tu cuenta.':'Nota guardada en este dispositivo.')
  }catch{decir('No se pudo guardar. Tu texto sigue aquí.')}
  finally{ocupar(false)}
 }
 async function copiar(){
  const cita=[x.he,x.es,`${nombre}${x.es&&creditoEs?` · ${creditoEs.titulo}`:''}`].filter(Boolean).join('\n')
  try{await navigator.clipboard.writeText(cita);decir('Versículo copiado.')}catch{decir('Tu navegador no permitió copiar.')}
 }
 return <div className="sala-panel" onKeyDown={e=>{if(e.key==='Escape')cerrar()}}>
  <div className="sala-panel-cab"><h3 ref={cabeza} tabIndex={-1}>{nombre}</h3>
   <button type="button" aria-label="Copiar versículo" onClick={()=>void copiar()}><Copy/></button>
   <button type="button" aria-label="Cerrar" onClick={cerrar}><X/></button></div>
  {rashi&&<section><h4>Rashí{traducido&&<button type="button" aria-pressed={enHebreo} onClick={()=>verHebreo(!enHebreo)}>{enHebreo?'Ver en español':'Ver en hebreo'}</button>}</h4>
   {rashi.fase==='cargando'&&<p role="status">Buscando el comentario…</p>}
   {rashi.fase==='error'&&<Falla texto="No se pudo cargar a Rashí." reintentar={otroRashi}/>}
   {rashi.fase==='listo'&&(glosas.length
    ?<><div className="sala-rashi">{glosas.map((g,i)=><Comentario key={i} g={g} idioma={enHebreo?'he':'es'}/>)}</div>
     <p className="sala-credito">{traducido?'Traducción de trabajo de Beit LaAmim desde el hebreo, en revisión. Hebreo: ed. Rosenbaum y Silbermann, 1929–1934 (dominio público).':<>En hebreo; la traducción de este pasaje está pendiente. {rashi.dato[x.c]?.credito?.titulo} ({rashi.dato[x.c]?.credito?.licencia}).</>}</p></>
    :<p>Rashí no comentó este versículo.</p>)}
  </section>}
  <form onSubmit={e=>void guardar(e)}>
   <label htmlFor="nota-sala"><NotebookPen/>Mi nota</label>
   {previas.map(n=><blockquote key={n.id}>{parseStructuredNote(n.content).body}</blockquote>)}
   <textarea id="nota-sala" rows={3} maxLength={2600} value={nota} onChange={e=>{escribir(e.target.value);decir('')}} placeholder="¿Qué te pregunta este versículo?"/>
   <button type="submit" className="principal" disabled={!nota.trim()||ocupado}>Guardar nota</button>
   <p role="status">{estado}</p>
  </form>
 </div>
}
