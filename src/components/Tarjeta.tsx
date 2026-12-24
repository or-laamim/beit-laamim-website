import {Miniatura} from '../components/Miniatura'
import {BookOpen,Headphones,Play} from 'lucide-react'
import {Link} from 'react-router-dom'
import type {ShiurData} from '../data'
import {getShiurThumbnail,extractYouTubeId} from '../utils/catalog'

export function Tarjeta({s,podcast=false}:{s:ShiurData,podcast?:boolean}){
 const audio=!!s.podcast_youtube_url&&(podcast||!s.youtube_url)
 const id=extractYouTubeId(audio?s.podcast_youtube_url:s.youtube_url)
 const lectura='/lector/'+s.slug+'?desde=series'
 const principal=audio?'/shiur/'+s.slug+'?medio=podcast':s.youtube_url?'/shiur/'+s.slug:lectura
 const Icon=audio?Headphones:s.youtube_url?Play:BookOpen
 return <article className="tarjeta">
  <Link to={principal}>
    <div className="poster"><Miniatura video={id} fondo={getShiurThumbnail(s).fallback}/><span><Icon/></span>{!podcast&&<small>{s.duration}</small>}</div>
    <div className="linea-tema"><span>{s.category}{s.episodeNumber?' · '+String(s.episodeNumber).padStart(2,'0'):''}</span><span>{s.level}</span></div>
    <h2>{s.title.replace(/^Ep \d+: /,'')}</h2>
  </Link>
  <p>{s.description}</p>
  <div className="acciones">
    {s.youtube_url&&<Link to={'/shiur/'+s.slug}><Play/>Video</Link>}
    {s.podcast_youtube_url&&<Link to={'/shiur/'+s.slug+'?medio=podcast'}><Headphones/>Pódcast</Link>}
    <Link to={lectura}><BookOpen/>Guía</Link>
  </div>
 </article>
}
