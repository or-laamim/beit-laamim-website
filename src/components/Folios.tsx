import {apuntar} from '../utils/mesaPersonal'
import {useStudy} from '../contexts/StudyContext'
import {desplazamiento,toque} from '../utils/gestos'
import {useLayoutEffect,useMemo} from 'react'
import {ScrollText} from 'lucide-react'
import {FOLIO_CHAPTERS,getSidurChapters,SIDUR_SAMPLE_SPREADS,getActiveChapter} from '../utils/folios'
import {limpiar} from '../utils/taller'
import {extractMatchSnippets} from '../utils/searchHighlight'
import HighlightText from './HighlightText'
import Plana from './Plana'
import {ponerDato} from '../utils/taller'
import {preparar,sitio} from './Papel'
import {Maximize,Minimize,Layers} from 'lucide-react'
import {Link,useLocation,useNavigate,useSearchParams} from 'react-router-dom'

import {SEO} from './SEO'
import {catalogo} from '../data'
import {useEffect,useRef,useState, type CSSProperties} from 'react'
import {ExternalLink,BookOpen,Bookmark,ChevronLeft,ChevronRight,File,LayoutGrid,Minus,Plus,Search,X} from 'lucide-react'
import {folio,pliego,muestras,originales,validarPagina} from '../utils/folios'
import {normalizeText} from '../utils/catalog'

export function Folios({slug,titulo,cerrar,paginaInicial=0,onPagina,compacto=false,salto}:{compacto?:boolean;salto?:{page:number;nonce:number}|null;slug:string,titulo:string,cerrar?:()=>void;paginaInicial?:number;onPagina?:(p:number)=>void}){
 const {user}=useStudy()
 const pares=muestras[slug]
 const rtl=!!pares, total=rtl?pares.length*2:originales[slug]
 const clave='beit.hojas.'+slug
 const leer=(k:string)=>{try{return Number(localStorage.getItem(clave+k))}catch{return 0}}
 const escribir=(k:string,n:number)=>{try{localStorage.setItem(clave+k,String(n))}catch{}}
 const capitulos=rtl?getSidurChapters(slug):FOLIO_CHAPTERS[slug]||[]
 const [vertical,continuar]=useState(()=>leer('.vertical')===1)
 const [ancla,fijar]=useState(0)
 const [tab,mostrar]=useState<'indice'|'hojas'|'buscar'>('indice')
 const [n,ir]=useState(()=>validarPagina(paginaInicial||leer('.pos'),total))
 useEffect(()=>{
   escribir('.pos',n)
   apuntar({slug,page:n,when:Date.now()},user?.uid)
   if(rtl){ponerDato('beit.ultimo',slug);ponerDato('beit.ultima.pagina',String(n))}
   onPagina?.(n)
 },[n,slug,user?.uid])
 const [marca,marcar]=useState(()=>leer('.marca'))
 const [par,cambiar]=useState(()=>!compacto&&matchMedia('(min-width: 740px) and (orientation: landscape)').matches)
 const doble=!vertical&&par
 const [zoom,ampliar]=useState(1)
 const [indice,abrir]=useState(false)
 const [buscar,consulta]=useState('')
 const [textos,cargar]=useState<string[]>([])
 const [fallo,error]=useState(false)
 const [ancho,medir]=useState(0)
 const [intento,recargar]=useState(0)
 const flip=useRef<HTMLCanvasElement>(null)
 const vista=useRef<HTMLDivElement>(null)
 const hojas=pliego(n,doble,rtl,total)
 const inicio=hojas[0],fin=hojas.at(-1)!
 const razon=slug==='beit-tefila'?540/666:rtl?0.7:0.705
 const columnas=doble?2:1
 const [enfoque,enfocar]=useState(false)
 const [animar,animacion]=useState(()=>leer('.plano')!==1)
 const [pendiente,esperar]=useState(false)
 // Solo se gira una hoja por vez. Las pulsaciones siguientes se resuelven
 // contra el pliego que ya está en pantalla, nunca contra el de la pulsación.
 const cola=useRef<boolean[]>([])
 const [reintento,setReintento]=useState(0)
 const turno=useRef<{p:number;avance:number;listo:Promise<boolean>;confirmado?:boolean;cancelar?:()=>void;pintar?:ReturnType<typeof preparar>;raf?:number}|null>(null)
 const dedo=useRef<{id:number;x:number;y:number;hora:number;espera:boolean;propio:boolean;vertical?:boolean}|null>(null)
 const mantener=useRef<number|null>(null)
 const [prueba,prever]=useState<number|null>(null)
 const [scrub,arrastrar]=useState(false)
 const inicioGesto=useRef(false)
 function parar(vaciar=true){
  if(vaciar)cola.current=[]
  turno.current?.cancelar?.()
  if(turno.current?.raf)cancelAnimationFrame(turno.current.raf)
  turno.current=null
  if(vaciar||!dedo.current?.espera)dedo.current=null
  if(flip.current){
    flip.current.style.visibility='hidden'
    const borde=flip.current.nextElementSibling as HTMLElement|null
    if(borde)borde.style.opacity='0'
  }
 }
 useLayoutEffect(()=>{
   esperar(false)
   if(mantener.current){
     const destino=mantener.current;mantener.current=null
     ir(destino)
   }
   return ()=>{
     if(turno.current&&!dedo.current?.propio&&turno.current.avance>=0&&turno.current.confirmado!==false)
       mantener.current=turno.current.p
     parar()
   }
 },[doble,zoom,ancho,indice,animar,vertical,enfoque])
 useLayoutEffect(()=>{
   if(!turno.current?.confirmado)return
   // Ya se reconciliaron los mismos nodos de imagen que se precargaron.
   parar(false)
   while(cola.current.length&&!turno.current)paso(cola.current.shift()!)
 },[n])

 useLayoutEffect(()=>{
  const panel=vista.current!
  if(!panel||vertical)return
  const ajustar=()=>medir(Math.max(1,Math.min(panel.clientWidth*.94,(panel.clientHeight*.94-6)*razon*columnas)))
  ajustar()
  if(!window.ResizeObserver){window.addEventListener('resize',ajustar);return()=>window.removeEventListener('resize',ajustar)}
  const resize=new ResizeObserver(ajustar)
  resize.observe(panel)
  return()=>resize.disconnect()
 },[razon,columnas,vertical])
 useEffect(()=>{
   if(vertical)return

   const t=window.setTimeout(()=>{if(vista.current?.querySelectorAll<HTMLImageElement>('.papel:not([hidden]) img').length&&Array.from(vista.current.querySelectorAll<HTMLImageElement>('.papel:not([hidden]) img')).some(img=>!img.complete))esperar(true)},400)
   return()=>window.clearTimeout(t)
 },[inicio,fin,slug,doble,intento,vertical])
 function mueve(p:number){
   parar()
   if(!Number.isInteger(p)||p<1||p>total)return
   setReintento(0);abrir(false);fijar(x=>x+1);ir(p);error(false);esperar(false);escribir('.pos',p)
   vista.current?.scrollTo({top:0,left:0,behavior:'instant'})
 }
 function comienza(p:number){
   if(!flip.current||p<1||p>total||turno.current)return
   const canvas=flip.current
   const destino=pliego(p,doble,rtl,total)
   const paginas=new Map<number,HTMLImageElement>()
   vista.current?.querySelectorAll<HTMLImageElement>('img[data-n]').forEach(im=>paginas.set(Number(im.dataset.n),im))
   const listo=Promise.all(destino.map(async i=>{
     const img=paginas.get(i)
     if(!img)return false
     if(img.decode){
       try{await img.decode()}catch{return img.complete&&img.naturalWidth>0}
     }else if(!img.complete){
       await new Promise<void>(resolve=>{img.addEventListener('load',()=>resolve(),{once:true});img.addEventListener('error',()=>resolve(),{once:true})})
     }
     return img.naturalWidth>0
   })).then(values=>values.every(Boolean),()=>false)
   const dibuja=zoom===1&&animar&&!matchMedia('(prefers-reduced-motion: reduce)').matches
   let pintar
   try{if(dibuja)pintar=preparar(canvas,slug,sitio(hojas,doble,rtl),sitio(destino,doble,rtl),(p>n)===rtl,paginas)}catch{pintar=undefined}
   turno.current={p,avance:0,pintar,listo}
 }
 async function soltar(acepta:boolean){
   const t=turno.current
   if(!t)return
   if(!acepta)t.confirmado=false
   if(!dedo.current?.espera)dedo.current=null
   if(acepta){
     const spinner=window.setTimeout(()=>{if(t===turno.current)esperar(true)},350)
     let timeout=0
     const vence=new Promise<boolean>(resolve=>{
       timeout=window.setTimeout(()=>resolve(false),8500)
       t.cancelar=()=>{clearTimeout(timeout);clearTimeout(spinner);resolve(false)}
     })
     const ok=await Promise.race([t.listo,vence])
     clearTimeout(timeout);clearTimeout(spinner)
     if(t!==turno.current)return
     esperar(false)
     if(!ok){parar();setReintento(t.p);error(true);return}
   }
   const terminar=()=>{
     if(turno.current!==t)return
     if(!acepta){
       parar(false)
       while(cola.current.length&&!turno.current)paso(cola.current.shift()!)
       return
     }
     t.confirmado=true
     setReintento(0);error(false)
     ir(t.p)
     vista.current?.scrollTo({top:0,left:0,behavior:'instant'})
   }
   if(!t.pintar){terminar();return}
   const desde=t.avance,meta=acepta?1:0
   const duracion=Math.max(95,Math.abs(meta-desde)*(acepta?(cola.current.length?195:doble?390:310):175))
   const inicioAnimacion=performance.now()
   const pasoAnimado=(ms:number)=>{
     if(turno.current!==t)return
     const tiempo=Math.max(0,ms-inicioAnimacion)
     const f=Math.min(1,tiempo/duracion)
     const k=desde===0?f*f*(3-2*f):1-(1-f)**3
     try{t.pintar?.(desde+(meta-desde)*k)}catch{terminar();return}
     if(f>=1)terminar();else t.raf=requestAnimationFrame(pasoAnimado)
   }
   t.raf=requestAnimationFrame(pasoAnimado)
 }
 function cancelarDedo(e:{pointerId:number}){
   const a=dedo.current
   if(a?.id===e.pointerId){dedo.current=null;if(a.propio)parar()}
 }
 function paso(avanza:boolean){
   if(vertical){mueve(avanza?fin+1:inicio-1);return}
   if(turno.current){
     if(!dedo.current?.propio&&cola.current.length<total)cola.current.push(avanza)
     return
   }
   comienza(avanza?fin+1:inicio-1);void soltar(true)
 }
 useEffect(()=>{
   const media=matchMedia('(min-width:740px) and (orientation: landscape)')
   const giro=()=>{cambiar(media.matches&&!compacto);ampliar(1);prever(null);arrastrar(false);inicioGesto.current=false}
   media.addEventListener?.('change',giro)
   return()=>media.removeEventListener?.('change',giro)
 },[rtl,compacto])
 useEffect(()=>{
   if(!indice||rtl||textos.length)return
   const c=new AbortController()
   fetch('/folios/'+slug+'/indice.json',{signal:c.signal}).then(r=>r.json()).then(t=>{if(Array.isArray(t))cargar(t)}).catch(()=>{})
   return()=>c.abort()
 },[indice,slug])
 useEffect(()=>{
  const tecla=(e:KeyboardEvent)=>{
   if(document.querySelector('[role=dialog][aria-modal=true],[data-testid=reader-notes-drawer]'))return
   if(e.key==='Escape'&&indice){e.preventDefault();abrir(false);return}
   if(e.key==='Escape'&&enfoque){enfocar(false);return}
   if(e.key==='Escape'&&cerrar){cerrar();return}
   if(indice||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||(e.target as HTMLElement)?.closest('input,textarea,select,[role=dialog]'))return
   if((e.target as HTMLElement)?.closest('.panel-notas'))return
   if(e.key==='Home'||e.key==='End'){e.preventDefault();mueve(e.key==='Home'?1:total);return}
   if(e.repeat&&cola.current.length>=1)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();paso((e.key==='ArrowLeft')===rtl)}
  }
  window.addEventListener('keydown',tecla)
  return()=>window.removeEventListener('keydown',tecla)
 })
 useEffect(()=>{if(paginaInicial>0)mueve(paginaInicial)},[paginaInicial])
 useEffect(()=>{if(salto?.page)mueve(salto.page)},[salto?.nonce])
 useLayoutEffect(()=>{
  if(!enfoque)return
  const cont=flip.current?.closest('.folios')||document.querySelector('.folios.enfoque')
  const root=cont?.closest('.marco-lectura')
  root?.classList.add('inmersion')
  return()=>root?.classList.remove('inmersion')
 },[enfoque])
 const pantalla=sitio(hojas,doble,rtl)
 const reserva=[inicio-1,fin+1,...(doble?[inicio-2,fin+2]:[])].filter(i=>i>=1&&i<=total)
 const temas=Array.from({length:rtl?total/2:total},(_,i)=>rtl?2*i+1:i+1)
 const textoDe=(i:number)=>rtl?Object.values(SIDUR_SAMPLE_SPREADS[slug][(i-1)/2]||{}).flat().join(' '):textos[i-1]||''
 const visibles=useMemo(()=>indice&&buscar.trim()?temas.filter(i=>limpiar(i+' '+textoDe(i)).includes(limpiar(buscar))):[],[indice,buscar,textos,slug])
 const cap=getActiveChapter(capitulos,[n])
 const flecha=(izq:boolean)=>{
  const sigue=izq===rtl,Icon=izq?ChevronLeft:ChevronRight
  return <button aria-label={sigue?'Página siguiente':'Página anterior'} disabled={sigue?fin===total:inicio===1} onClick={()=>paso(sigue)}><Icon/></button>
 }
 const estilo={'--rel':razon*columnas,'--escala':zoom} as CSSProperties
 const marcado=hojas.includes(marca)
 return <section className={"folios"+(enfoque?" enfoque":"")+(compacto?" compacto":"")} aria-label="Lector de páginas">
  <div className="folio-top" inert={indice}>
    <div><small>{rtl?(slug==='beit-tefila'?'Muestra editorial':'Maqueta anterior · 5786'):'Cuaderno original'}</small><h2>{rtl?titulo:titulo.split(' — ')[0]}</h2></div>
    <button title="Índice, búsqueda y miniaturas" aria-label="Índice de páginas" aria-expanded={indice} onClick={()=>{mostrar('indice');abrir(!indice);consulta('')}}><LayoutGrid/><span>Índice</span></button>
    <button aria-label={vertical?'Hojear libro':'Lectura continua'} title={vertical?'Hojear libro':'Lectura continua'} aria-pressed={vertical} onClick={()=>{parar();ampliar(1);continuar(!vertical);escribir('.vertical',vertical?0:1)}}>{vertical?<BookOpen/>:<ScrollText/>}<span>{vertical?'Hojear':'Continua'}</span></button>
    {!vertical&&<button className="estilo-giro"  aria-label="Animar la vuelta de página" title="Animar la vuelta de página" aria-pressed={animar} onClick={()=>{animacion(!animar);escribir('.plano',animar?1:0)}}><Layers/></button>}
    {!vertical&&<button title={doble?'Una página':'Dos páginas'} aria-label={doble?'Una página':'Dos páginas'} onClick={()=>{cambiar(!doble);ampliar(1)}}>{doble?<File/>:<BookOpen/>}<span>{doble?'Una página':'Dos páginas'}</span></button>}
    <button aria-label={marcado?'Quitar separador de página':'Guardar separador de página'} title={marcado?'Quitar separador':'Guardar separador'} aria-pressed={marcado} onClick={()=>{escribir('.marca',marcado?0:n);marcar(marcado?0:n)}}><Bookmark fill={marcado?'currentColor':'none'}/></button>
    {slug==='beit-tefila'&&<a className="link-kindle" aria-label="Muestra en Amazon Kindle" href={AMAZON} target="_blank" rel="noreferrer"><ExternalLink size={17}/><span>Kindle</span></a>}
    <button aria-label={enfoque?'Salir de lectura sin distracciones':'Leer sin distracciones'} onClick={()=>enfocar(!enfoque)}>{enfoque?<Minimize/>:<Maximize/>}</button>
    {cerrar&&!enfoque&&<button aria-label="Cerrar muestra" onClick={cerrar}><X/></button>}
  </div>
  {vertical?<Plana slug={slug} n={n} total={total} ratio={razon} zoom={zoom} salto={ancla} onChange={ir}/>:<div className="mesa" ref={vista} style={estilo} inert={indice} data-zoom={zoom>1}
   onPointerDown={e=>{
     if(!e.isPrimary){if(dedo.current?.propio)parar();dedo.current=null;return}
     if(zoom!==1||e.button!==0)return
     dedo.current={id:e.pointerId,x:e.clientX,y:e.clientY,hora:performance.now(),espera:!!turno.current,propio:false}
     e.currentTarget.setPointerCapture(e.pointerId)
   }}
   onPointerMove={e=>{
     const a=dedo.current
     if(!a||e.pointerId!==a.id||a.espera||a.vertical)return
     const dx=e.clientX-a.x,dy=e.clientY-a.y
     if(!a.propio&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){a.vertical=true;return}
     const gesto=desplazamiento(dx,dy,performance.now()-a.hora,ancho/columnas,rtl)
     if(!a.propio&&gesto&&!turno.current){
       comienza(gesto.avance?fin+1:inicio-1)
       a.propio=!!turno.current
     }
     const t=turno.current
     if(!a.propio||!t)return
     t.avance=gesto&&gesto.avance===(t.p>n)?gesto.fraccion:0
     if(!t.raf)t.raf=requestAnimationFrame(()=>{t.raf=undefined;if(t===turno.current){try{t.pintar?.(t.avance)}catch{t.pintar=undefined}}})
   }}
   onPointerUp={e=>{
     const a=dedo.current
     if(!a||e.pointerId!==a.id)return
     dedo.current=null
     if(a.vertical)return
     const dx=e.clientX-a.x,dy=e.clientY-a.y
     const gesto=desplazamiento(dx,dy,performance.now()-a.hora,ancho/columnas,rtl)
     const t=turno.current
     if(a.propio&&t){
       if(t.raf)cancelAnimationFrame(t.raf)
       void soltar(!!gesto?.confirmar&&gesto.avance===(t.p>n))
     }else if(gesto?.confirmar)paso(gesto.avance)
     else if(Math.abs(dx)<7&&Math.abs(dy)<8){
       const b=flip.current!.getBoundingClientRect()
       const av=toque((e.clientX-b.left)/b.width,rtl)
       if(av!==null&&e.clientY>=b.top&&e.clientY<=b.bottom)paso(av)
     }
   }}
   onPointerCancel={cancelarDedo} onLostPointerCapture={cancelarDedo}>
   <div className="papeles" style={ancho>0?{width:ancho*zoom,height:ancho*zoom/(razon*columnas)}:undefined} data-par={doble} onDoubleClick={e=>{
     const r=e.currentTarget.getBoundingClientRect()
     if(zoom===1&&toque((e.clientX-r.left)/r.width,rtl)!==null)return
     const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
     ampliar(zoom===1?2:1)
     requestAnimationFrame(()=>{const panel=vista.current;if(panel)panel.scrollTo({left:x*panel.scrollWidth-panel.clientWidth/2,top:y*panel.scrollHeight-panel.clientHeight/2})})
   }}>
    {[...pantalla,...reserva].map(i=>!i?<div key="vacio" className="papel guarda" aria-hidden="true"/>:<div className="papel" key={i} hidden={!pantalla.includes(i)}>
      <img data-n={i} loading="eager" decoding="async" key={intento} src={folio(slug,i)+(intento?'?v='+intento:'')} alt={rtl?pares[Math.floor((i-1)/2)]+(i%2?' · Hebreo':' · Fonética y español'):'Página '+i+' de '+titulo} draggable={false} onLoad={()=>{if(pantalla.includes(i))esperar(false)}} onError={()=>{if(pantalla.includes(i)){error(true);esperar(false)}}}/>
      {marca===i&&<i/>}
    </div>)}
    <canvas className="hoja-viva" aria-hidden="true" ref={flip}/><i className="curvatura" aria-hidden="true"/>
   </div>
  </div>}
  {!vertical&&pendiente&&!fallo&&<span className="espera-papel" role="status">Cargando página…</span>}
  {fallo&&<p className="text-center" role="alert">No se pudo abrir la página. <button onClick={()=>{error(false);recargar(n=>n+1);if(reintento)mueve(reintento)}}>Reintentar</button> <a href={rtl?'/muestras/'+slug+'.pdf':'/pdfs/'+slug+'.pdf'} target="_blank" rel="noreferrer" className="underline">Abrir PDF</a></p>}
  <div className="folio-bottom" inert={indice}>
   <div className="folio-controles">
    {flecha(true)}
    <div aria-live="polite"><strong>{hojas.join('–')} / {total}</strong>
    <small>{rtl?pares[Math.floor((n-1)/2)]+(doble?'':n%2?' · Hebreo':' · Español'):cap?.title||'Cuaderno de estudio'}</small></div>
    {flecha(false)}
    <div className="folio-zoom"><button aria-label="Reducir" disabled={zoom<=1} onClick={()=>ampliar(zoom-.5)}><Minus/></button><button title="Ajustar a la pantalla" onClick={()=>ampliar(1)}>{zoom*100}%</button><button aria-label="Ampliar" disabled={zoom>=3} onClick={()=>ampliar(zoom+.5)}><Plus/></button></div>
   </div>
   {scrub&&prueba&&<output className="preview-salto"><img src={folio(slug,prueba)} alt=""/><b>Pág. {prueba}</b></output>}
   <input aria-label="Ir a la página" type="range" dir={rtl?'rtl':'ltr'} min={1} max={total} value={prueba??n}
     onPointerDown={e=>{inicioGesto.current=true;arrastrar(true);e.currentTarget.setPointerCapture(e.pointerId)}}
     onChange={e=>inicioGesto.current?prever(+e.target.value):mueve(+e.target.value)}
     onPointerUp={e=>{if(inicioGesto.current)mueve(+e.currentTarget.value);inicioGesto.current=false;prever(null);arrastrar(false)}}
     onLostPointerCapture={()=>{inicioGesto.current=false;prever(null);arrastrar(false)}}
     onPointerCancel={()=>{inicioGesto.current=false;prever(null);arrastrar(false)}}/>
   <p>{rtl?<><span>{vertical?'Desplaza para leer':'Desliza a la derecha para avanzar'}</span><a className="underline" target="_blank" rel="noreferrer" href={'/muestras/'+slug+'.pdf'}>Muestra PDF</a></>:vertical?'Desplaza para leer':'Desliza a la izquierda para avanzar'}{marca>0&&<button onClick={()=>mueve(marca)}>Mi marca · pág. {marca}</button>}</p>
  </div>
  {indice&&<div className="indice-folios" role="region" aria-label="Navegación de páginas">
   <div><label><Search size={18}/><input type="search" value={buscar} onChange={e=>{consulta(e.target.value);mostrar('buscar')}} placeholder={rtl?'Buscar una oración o palabra':'Buscar en el cuaderno'} aria-label="Buscar en las páginas"/></label><button onClick={()=>abrir(false)} aria-label="Cerrar índice"><X/></button></div>
   <nav>{(['indice','hojas','buscar'] as const).map((v,i)=><button key={v} aria-pressed={tab===v} onClick={()=>{mostrar(v);consulta('')}}>{['Capítulos','Páginas','Búsqueda'][i]}</button>)}
    <form onSubmit={e=>{e.preventDefault();mueve(Number(new FormData(e.currentTarget).get('pagina')))}}><input required name="pagina" type="number" aria-label="Número de página" min={1} max={total} placeholder={String(n)}/><button>Ir</button></form>
   </nav>
   {tab==='indice'?<section className="lista-capitulos">
     {marca>0&&<button onClick={()=>mueve(marca)}><Bookmark/>Mi separador · Página {marca}</button>}
     {capitulos.map(c=><button key={c.id} onClick={()=>mueve(c.page)} aria-current={c.id===cap?.id}><b>{c.title}</b><span>{c.page}</span></button>)}
     <button onClick={()=>{animacion(!animar);escribir('.plano',animar?1:0)}}><Layers/>Animación {animar?'activada':'desactivada'}</button>
     <a href={rtl?'/muestras/'+slug+'.pdf':'/pdfs/'+slug+'.pdf'} target="_blank" rel="noreferrer">Abrir PDF</a>
   </section>:tab==='hojas'?<section>{Array.from({length:total},(_,i)=>i+1).map(i=><button key={i} onClick={()=>mueve(i)} aria-current={hojas.includes(i)}>
    <img loading="lazy" alt="" src={folio(slug,i)}/>Pág. {i}{i===marca?' · Guardada':''}
   </button>)}</section>:<section className="lista-capitulos">
   {!buscar.trim()?<p>Escribe una palabra para buscar.</p>:<><p role="status">{visibles.length} {rtl?'secciones':'páginas'}</p>
   {visibles.map(i=><button key={i} onClick={()=>mueve(i)}><b><HighlightText text={extractMatchSnippets(textoDe(i),buscar,1,60)[0]||textoDe(i).slice(0,110)} query={buscar}/></b><span>{i}</span></button>)}</>}
   </section>}
  </div>}
 </section>
}

export const AMAZON='https://read.amazon.com/sample/B0HWTXYLQM'
