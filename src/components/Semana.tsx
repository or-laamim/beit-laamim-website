import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {ChevronLeft,ChevronRight,ExternalLink} from 'lucide-react'
import {semana} from '../utils/calendario'
import {leerDato,ponerDato} from '../utils/taller'
import {PARASHA_CYCLE_DATA} from '../data'
import {parashot} from '../utils/audio'
export default function Semana({completa=false,onFicha}:{completa?:boolean;onFicha?:(id:string)=>void}){
 const [israel,cambiar]=useState(()=>leerDato('beit.region')==='il')
 const [offset,mover]=useState(0)
 const [hoy,set]=useState(()=>new Date())
 useEffect(()=>{
   const update=()=>set(new Date())
   const id=setInterval(update,60000)
   document.addEventListener('visibilitychange',update)
   return ()=>{clearInterval(id);document.removeEventListener('visibilitychange',update)}
 },[])
 const s=semana(hoy,offset,israel)
 const ficha=PARASHA_CYCLE_DATA.find(f=>f.id===s.ficha)
 const audio=parashot[s.ids[0]-44]
 return <article className="semana" data-testid="hub-weekly-parasha">
   <div><small>Lectura de Shabat</small>
    <select value={israel?'il':'diaspora'} aria-label="Calendario de lecturas" onChange={e=>{cambiar(e.target.value==='il');ponerDato('beit.region',e.target.value)}}><option value="diaspora">Diáspora</option><option value="il">Israel</option></select></div>
   <section aria-live="polite"><p>{s.fecha} · {s.hebrea}</p>
    <h2>{s.nombre} <span lang="he" dir="rtl">{s.he}</span></h2>
    <strong>{s.texto}</strong>
    {completa&&ficha&&<p className="mt-4 max-w-2xl">{ficha.summary}</p>}
   </section>
   <div><div><button aria-label="Shabat anterior" onClick={()=>mover(offset-1)}><ChevronLeft/></button><button onClick={()=>{set(new Date());mover(0)}}>Esta semana</button><button aria-label="Shabat siguiente" onClick={()=>mover(offset+1)}><ChevronRight/></button></div>
   <a href={s.url} target="_blank" rel="noreferrer">Hebcal <ExternalLink size={14}/></a></div>
   <footer>
    <Link to="/sala">Estudiar el texto →</Link>
    {audio&&<Link to="/sala?oir=1">Leer y escuchar →</Link>}
    {completa?(ficha?<button onClick={()=>onFicha?.(ficha.id)}>Ver ficha de estudio ↓</button>:<Link to="/biblioteca">Biblioteca →</Link>):<Link to="/parasha-y-glosario">Parashá y glosario →</Link>}
   </footer>
 </article>
}
