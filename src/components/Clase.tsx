import {taller} from '../utils/taller'
import {Miniatura} from '../components/Miniatura'
import {useState,useRef,useEffect} from 'react'
import {BookOpen,ExternalLink,Headphones,Play,NotebookPen,Save,Video,BookmarkPlus,Trash2} from 'lucide-react'
import {Link,useSearchParams} from 'react-router-dom'
import type {ShiurData} from '../data'
import {idSpotify} from '../utils/audio'
import {Spotify} from './Spotify'
import {extractYouTubeId} from '../utils/catalog'

type Player={getCurrentTime:()=>number,seekTo:(n:number,allow:boolean)=>void,destroy:()=>void}
type YT={Player:new(frame:HTMLIFrameElement,options:object)=>Player}
let api:Promise<YT>|undefined
function youtube(){
 const w=window as Window&{YT?:YT,onYouTubeIframeAPIReady?:()=>void}
 if(w.YT?.Player)return Promise.resolve(w.YT)
 return api??=new Promise<YT>((resolve,reject)=>{
  const antes=w.onYouTubeIframeAPIReady
  w.onYouTubeIframeAPIReady=()=>{antes?.();resolve(w.YT!)}
  const script=document.createElement('script')
  script.src='https://www.youtube.com/iframe_api'
  script.onerror=()=>{api=undefined;reject()}
  document.head.appendChild(script)
 })
}
const hora=(s:number)=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
function leer(llave:string){try{return localStorage.getItem(llave)||''}catch{return ''}}
function guardar(llave:string,t:string){try{localStorage.setItem(llave,t);return true}catch{return false}}
export function Medio({id,titulo,audio}:{id:string,titulo:string,audio:boolean}){
 const llave='beit.video.'+id
 const [inicio,set]=useState<number|null>(null)
 const [punto,cambiar]=useState(()=>Math.max(0,Number(leer(llave))||0))
 const [listo,activar]=useState(false)
 const [error,fallo]=useState(false)
 const [demora,avisar]=useState(false)
 const [corre,reproduciendo]=useState(false)
 const [vez,repetir]=useState(0)
 const frame=useRef<HTMLIFrameElement>(null)
 const ref=useRef<Player|null>(null)
 const [aviso,informar]=useState('')
 useEffect(()=>{
   if(inicio===null)return
   let cancelado=false
   const timer=window.setTimeout(()=>{if(!cancelado&&!ref.current?.getCurrentTime?.())avisar(true)},14000)
   youtube().then(yt=>{
     if(!frame.current||cancelado)return
     ref.current=new yt.Player(frame.current,{events:{
       onReady:()=>{if(!cancelado)activar(true)},onError:()=>{if(!cancelado)fallo(true)},
       onStateChange:(e:{data:number})=>{if(!cancelado&&e.data===1){reproduciendo(true);avisar(false);fallo(false);clearTimeout(timer)}}
     }})
   }).catch(()=>{if(!cancelado)informar('Las marcas de tiempo requieren conexión con YouTube.')})
   return()=>{clearTimeout(timer);cancelado=true;ref.current=null}
 },[inicio,vez])
 function marcar(){
  const segundo=Math.floor(ref.current?.getCurrentTime()||0)
  if(!segundo){informar('Inicia la reproducción antes de marcar el minuto.');return}
  cambiar(segundo);informar(guardar(llave,String(segundo))?'Marca guardada en este dispositivo.':'La marca solo se conservará mientras estés aquí.')
 }
 return <>
  <div className="pantalla">
    {inicio===null?<button aria-label={audio?'Reproducir pódcast':'Reproducir video'} onClick={()=>set(0)}>
     <Miniatura video={id} prioritaria/>
     <span>{audio?<Headphones size={25}/>:<Play size={24} fill="currentColor"/>}</span>
    </button>:<iframe key={vez} ref={frame} onError={()=>fallo(true)} src={'https://www.youtube-nocookie.com/embed/'+id+'?enablejsapi=1&playsinline=1&autoplay=1&rel=0&start='+inicio+'&origin='+encodeURIComponent(location.origin)} title={(audio?'Pódcast · ':'Video · ')+titulo} allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}
  </div>
  <div className="barra-medio">
    <a href={'https://www.youtube.com/watch?v='+id} target="_blank" rel="noreferrer">Ver en YouTube <ExternalLink/></a>

    {(error||demora)&&<button onClick={()=>{repetir(x=>x+1);activar(false);fallo(false);avisar(false);reproduciendo(false);informar('')}}>Recargar reproductor</button>}
    {listo&&corre&&<button onClick={marcar}><BookmarkPlus/>Marcar minuto</button>}
    {!!punto&&<button onClick={()=>listo?ref.current?.seekTo(punto,true):set(punto)}>Retomar en {hora(punto)}</button>}
    {!!punto&&<button aria-label="Borrar marca de tiempo" onClick={()=>{cambiar(0);guardar(llave,'');informar('')}}><Trash2/></button>}
  </div>
  {demora&&!error&&!corre&&<p role="status">Si el episodio sigue en pausa, toca ▶ en YouTube o abre el enlace directo.</p>}
  {(error||aviso)&&<p role="status">{error?'El reproductor no está disponible. Abre este episodio en YouTube.':aviso}</p>}
 </>
}
export function Podcast({id,yt,title,alCambiar}:{id:string;yt:string;title:string;alCambiar?:(v:boolean)=>void}){
 const [fuente,elegir]=useState<'spotify'|'youtube'>('spotify')
 useEffect(()=>{alCambiar?.(fuente==='youtube')},[fuente,alCambiar])
 const [aviso,mostrar]=useState(false)
 const seleccionar=(v:'spotify'|'youtube')=>{elegir(v);mostrar(false)}
 return <>
   <div className="fuente-audio" role="group" aria-label="Fuente del pódcast">
    <button aria-pressed={fuente==='spotify'} onClick={()=>seleccionar('spotify')}>Spotify</button>
    <button aria-pressed={fuente==='youtube'} onClick={()=>seleccionar('youtube')}>YouTube</button>
   </div>
   {aviso&&<p role="status">Spotify no se pudo abrir. Puedes escuchar el mismo episodio en YouTube.</p>}
   {fuente==='spotify'?<>
     <Spotify id={id} title={title} onFail={()=>{mostrar(true);elegir('youtube')}}/>
     <button className="cambia-fuente" onClick={()=>seleccionar('youtube')}>¿Solo un adelanto? Escuchar en YouTube</button>
   </>:<Medio id={yt} audio titulo={title}/>}
 </>
}

export function Clase({s,lectura}:{s:ShiurData,lectura:string}){
 const [q,cambia]=useSearchParams()
 const video=extractYouTubeId(s.youtube_url),pod=extractYouTubeId(s.podcast_youtube_url)
 const audio=!video||!!pod&&q.get('medio')==='podcast'
 const sp=idSpotify(s.spotify_url)
 const id=audio?pod:video
 const key='beit.notas.'+s.slug
 const [ver,abrir]=useState(false)
 const [nota,anotar]=useState(()=>leer(key))
 const [aviso,decir]=useState('')
 const elegir=(t:string)=>{const p=new URLSearchParams(q);p.set('medio',t);cambia(p,{replace:true})}
 if(!id)return null
 return <section id="reproductor" className="sala">
  <div className="barra-medio modos">
    {video&&<button aria-pressed={!audio} onClick={()=>elegir('video')}><Video/>Video</button>}
    {pod&&<button aria-pressed={audio} onClick={()=>elegir('podcast')}><Headphones/>Pódcast</button>}
    <button aria-expanded={ver} onClick={()=>abrir(!ver)}><NotebookPen/>Mis notas{nota?' •':''}</button>
  </div>
  {audio&&sp?<Podcast key={sp} id={sp} yt={id} title={s.title}/>:<Medio key={id} id={id} titulo={s.title} audio={audio}/>}
  {ver&&<div className="apuntes">
   <label>Mi cuaderno<textarea rows={5} value={nota} placeholder="¿Qué pregunta te dejó este estudio?" onChange={e=>{const t=e.target.value;anotar(t);decir(guardar(key,t)?'Guardado en este navegador':'No se pudo guardar en este navegador')}}/></label>
   <div className="flex flex-wrap justify-between gap-3"><small role="status">{aviso||'Las notas se guardan en este navegador.'}</small><a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(s.title+'\n\n'+nota)} download={s.slug+'.txt'}><Save size={16}/>Guardar archivo</a><Link to="/cuaderno">Mi cuaderno</Link></div>
  </div>}
  <div className="estudiar-juntos">
   <div><BookOpen size={21}/>Ruta de lectura</div>
   {taller[s.slug]&&<p className="pregunta-clase">{taller[s.slug].pregunta}</p>}
   {s.study_guide?.map((g,i)=><details key={i}><summary>{i+1}. {g.heading}</summary>{g.paragraphs.map(t=><p key={t}>{t}</p>)}</details>)}
   <Link to={lectura} className="enlace-editorial">Abrir la guía completa →</Link>
  </div>
 </section>
}
