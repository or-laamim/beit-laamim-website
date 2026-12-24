import {NavLink,useLocation} from 'react-router-dom'
import {BookMarked,BookOpenText,House,NotebookPen,PlayCircle} from 'lucide-react'
const PESTANAS=[
 {to:'/',n:'Inicio',I:House,en:/^\/$/},
 {to:'/sala',n:'Sala',I:BookOpenText,en:/^\/(sala|parasha-y-glosario|fuentes)/},
 {to:'/series',n:'Estudiar',I:PlayCircle,en:/^\/(series|shiur|rutas|rashi)/},
 {to:'/biblioteca',n:'Biblioteca',I:BookMarked,en:/^\/(biblioteca|libros)/},
 {to:'/cuaderno',n:'Cuaderno',I:NotebookPen,en:/^\/cuaderno/},
]
/** Navegación al alcance del pulgar en teléfono y tableta vertical. */
export default function BarraInferior(){
 const {pathname}=useLocation()
 return <nav className="barra-inferior no-print" aria-label="Secciones principales">
  {PESTANAS.map(({to,n,I,en})=><NavLink key={to} to={to} end={to==='/'} aria-current={en.test(pathname)?'page':undefined} className={en.test(pathname)?'activa':undefined}><I aria-hidden="true"/>{n}</NavLink>)}
 </nav>
}
