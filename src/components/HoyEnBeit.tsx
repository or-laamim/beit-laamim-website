import {Link} from 'react-router-dom'
import {useMemo} from 'react'
import {ArrowRight} from 'lucide-react'
import {semana} from '../utils/calendario'
import {aHebreo,diaAbsoluto,diaSemana,tehilimDelDia,textoHebreo} from '../utils/hebreo'
import {NOMBRES_ALIYOT} from '../utils/sala'
import {leerDato} from '../utils/taller'

const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','Shabat']
function ultimo():{titulo:string;url:string}|undefined{
 try{
  const u=JSON.parse(leerDato('beit.sala.lugar')||'null')
  return typeof u?.titulo==='string'&&/^\/sala(\?|$)/.test(u?.url)?u:undefined
 }catch{return undefined}
}
/** Lo que toca estudiar hoy: entrada directa a la Sala desde la portada. */
export default function HoyEnBeit(){
 const {abs,s,dia,sigue}=useMemo(()=>{
  const ahora=new Date(),abs=diaAbsoluto(ahora)
  return {abs,s:semana(ahora,0,leerDato('beit.region')==='il'),dia:tehilimDelDia(abs),sigue:ultimo()}
 },[])
 const n=diaSemana(abs)
 const tehilim=dia.versos?`Salmo 119:${dia.versos[0]}–${dia.versos[1]}`:dia.desde===dia.hasta?`Salmo ${dia.desde}`:`Salmos ${dia.desde}–${dia.hasta}`
 const filas=[
  {a:'Parashá',b:s.nombre,c:s.chag?'Lectura de la festividad':`${NOMBRES_ALIYOT[n]} aliá`,to:`/sala?modo=parasha&aliya=${n+1}`},
  {a:'Tehilim',b:tehilim,c:`Día ${aHebreo(abs).dia} del mes`,to:`/sala?modo=tehilim&cap=${dia.desde}`},
  sigue?{a:'Continúa',b:sigue.titulo,c:'Donde te quedaste',to:sigue.url}:{a:'Pirkei Avot',b:'Capítulo 1',c:'La ética de los Sabios',to:'/sala?modo=avot'},
 ]
 return <section className="hoy" aria-labelledby="hoy-titulo">
  <div className="hoy-marco">
   <div className="hoy-fecha">
    <h2 id="hoy-titulo">Hoy en el Beit Midrash</h2>
    <p>{DIAS[n]}, {textoHebreo(aHebreo(abs))}</p>
   </div>
   <ul>{filas.map(f=><li key={f.a}><Link to={f.to}><span>{f.a}</span><strong>{f.b}</strong><small>{f.c}</small><ArrowRight aria-hidden="true"/></Link></li>)}</ul>
  </div>
 </section>
}
