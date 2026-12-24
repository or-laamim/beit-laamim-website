import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { enlaceSpotify } from '../utils/audio'

/** Se monta una sola fuente por vez. Un iframe de otro dominio puede mostrar un
 * error interno sin notificar a la página, así que el selector siempre está visible. */
export function Spotify({id, title, onFail}:{id:string; title:string; onFail?:()=>void}){
 const [estado,set]=useState<'inicio'|'lento'|'listo'|'error'>('inicio')
 const [intento,reintentar]=useState(0)
 useEffect(()=>{
  if(estado!=='inicio')return
  const t=window.setTimeout(()=>set('lento'),10000)
  return()=>clearTimeout(t)
 },[estado,intento])
 const error=()=>{set('error');onFail?.()}
 return <section className="spotify" aria-label={'Spotify · '+title}>
   <iframe key={intento} src={'https://open.spotify.com/embed/episode/'+id+'?utm_source=generator&theme=0'}
     title={'Spotify · '+title} width="100%" height="232" allowFullScreen
     allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
     referrerPolicy="strict-origin-when-cross-origin"
     onLoad={()=>set('listo')} onError={error}/>
   <div className="barra-medio">
    <a href={enlaceSpotify(id)} target="_blank" rel="noreferrer">Abrir episodio en Spotify <ExternalLink/></a>
    {estado==='inicio'&&<small role="status">Cargando…</small>}
    {(estado==='lento'||estado==='error')&&<button onClick={()=>{set('inicio');reintentar(x=>x+1)}}>Reintentar</button>}
   </div>
 </section>
}
