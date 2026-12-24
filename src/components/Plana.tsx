import {paginaContinua} from '../utils/gestos'
import {useLayoutEffect,useRef} from 'react'
import {folio} from '../utils/folios'

// Una caja con relación de aspecto estable por folio. Ni la carga de la
// imagen ni su sustitución por un aviso cambian el ancla del desplazamiento.
export default function Plana({slug,n,total,ratio,zoom,salto,onChange}:{slug:string;n:number;total:number;ratio:number;zoom:number;salto:number;onChange:(p:number)=>void}){
 const panel=useRef<HTMLDivElement>(null)
 const actual=useRef(n)
 actual.current=n
 useLayoutEffect(()=>{
   const el=panel.current!
   const centrar=()=>{
    const espacio=el.lastElementChild as HTMLElement
    const alto=(el.firstElementChild as HTMLElement).offsetHeight
    espacio.style.height=Math.max(0,el.clientHeight-alto-32)+'px'
    const hijo=el.children[actual.current-1] as HTMLElement
    if(hijo)el.scrollTo({top:hijo.offsetTop-12,left:0,behavior:'instant'})
   }
   centrar()
   if(!window.ResizeObserver)return
   const observer=new ResizeObserver(centrar)
   observer.observe(el)
   return()=>observer.disconnect()
 },[zoom,salto,slug])
 return <div className="lectura-corrida" ref={panel} onScroll={e=>{
   const el=e.currentTarget
   const alto=(el.firstElementChild as HTMLElement)?.offsetHeight
   if(!alto)return
   const i=paginaContinua(el.scrollTop,el.firstElementChild!.getBoundingClientRect().height,total,el.clientHeight,el.scrollHeight-el.clientHeight)
   if(i!==actual.current)onChange(i)
 }}>
 {Array.from({length:total},(_,i)=><section key={i} style={{width:'min('+zoom*96+'%, '+zoom*920+'px)',aspectRatio:ratio}}>
    <img alt={'Página '+(i+1)} loading={Math.abs(i+1-n)<2?'eager':'lazy'} src={folio(slug,i+1)} draggable={false} onError={e=>{e.currentTarget.hidden=true;e.currentTarget.nextElementSibling?.removeAttribute('hidden')}}/>
    <span hidden>Esta página no cargó. <a href={(slug==='beit-tefila'||slug==='menujat-habrit'?'/muestras/':'/pdfs/')+slug+'.pdf#page='+(i+1)} target="_blank" rel="noreferrer">Abrir PDF</a></span>
 </section>)}<div aria-hidden="true"/>
 </div>
}
