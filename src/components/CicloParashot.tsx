import '../ciclo.css'
import {useMemo} from 'react'
import {Link} from 'react-router-dom'
import {Check} from 'lucide-react'
import {useStudy} from '../contexts/StudyContext'
import {parashot} from '../utils/audio'
import {CICLO,semana,semanasDelCiclo} from '../utils/calendario'
import {PARASHOT_PROPIAS} from '../utils/propias'
import {toLocalIsoDate} from '../utils/studyRhythm'
import {leerDato} from '../utils/taller'

const SEFER=[['Génesis','Bereshit','בְּרֵאשִׁית'],['Éxodo','Shemot','שְׁמוֹת'],['Levítico','Vayikrá','וַיִּקְרָא'],['Números','Bamidbar','בְּמִדְבַּר'],['Deuteronomio','Devarim','דְּבָרִים']] as const

/** El ciclo completo: cada parashá abre su lectura en la Sala. */
export default function CicloParashot({libro,onFicha}:{libro:string;onFicha:(id:string)=>void}){
 const {pathProgress}=useStudy()
 const israel=leerDato('beit.region')==='il'
 const ahora=useMemo(()=>new Date(),[])
 const semanas=useMemo(()=>semanasDelCiclo(ahora,israel),[ahora,israel])
 const actuales=semana(ahora,0,israel).ids
 return <div className="ciclo">
  {SEFER.filter(([,s])=>libro==='Todos'||libro===s).map(([es,sefer,he])=><section key={sefer} aria-labelledby={'sefer-'+sefer}>
   <h3 id={'sefer-'+sefer}>{sefer} <span lang="he" dir="rtl">{he}</span></h3>
   <ul>
    {CICLO.filter(p=>p.libro===es).map(p=>{
     const n=semanas[p.i],sabado=n===undefined?'':toLocalIsoDate(semana(ahora,n,israel).sabado)
     const hechas=(pathProgress['aliyot-'+sabado]||[]).filter(x=>/^[1-7]$/.test(x)).length
     const audio=!!parashot[p.i-44],propia=PARASHOT_PROPIAS.includes(p.i),actual=actuales.includes(p.i)
     return <li key={p.i} data-actual={actual||undefined}>
      <Link to={sabado?`/sala?modo=parasha&shabat=${sabado}`:'/sala?modo=tanaj&libro=Deuteronomy&cap=33'}>
       <span className="ciclo-nombre">{p.nombre}</span>
       <span className="ciclo-he" lang="he" dir="rtl">{p.he}</span>
       <span className="ciclo-rango">{es} {p.rango}</span>
       {(actual||propia||audio||hechas>0)&&<span className="ciclo-marcas">
        {actual&&<b>Esta semana</b>}
        {propia&&<i>Rashí en español</i>}
        {audio&&<i>Con audio</i>}
        {hechas>0&&<i><Check aria-hidden="true"/>{hechas} de 7 aliot</i>}
       </span>}
      </Link>
      {p.ficha&&<button type="button" onClick={()=>onFicha(p.ficha!)} aria-label={'Ver la ficha de estudio de '+p.nombre}>Ficha</button>}
     </li>})}
   </ul>
  </section>)}
 </div>
}
