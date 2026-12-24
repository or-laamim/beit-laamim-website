import {Search,NotebookPen} from 'lucide-react'
import {Link} from 'react-router-dom'
export default function Buscador({valor,onChange,total,biblioteca=false}:{valor:string;onChange:(v:string)=>void;total:number;biblioteca?:boolean}){
 return <div className="buscar-estudio">
   <label><Search size={20}/><input value={valor} type="search" aria-label={biblioteca?'Buscar en Biblioteca':'Buscar en Estudiar'} onChange={e=>onChange(e.target.value)} placeholder={biblioteca?'Buscar guías y cuadernos':'Buscar por título, serie o tema'}/></label>
   <span role="status">{total} {total===1?'resultado':'resultados'}</span>
   <Link to="/cuaderno"><NotebookPen size={17}/>Mi cuaderno</Link>
   {valor&&total===0&&<button onClick={()=>onChange('')}>Borrar búsqueda</button>}
 </div>
}
