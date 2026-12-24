import {useState} from 'react'
import {ChevronDown,ChevronUp,Headphones,X} from 'lucide-react'
import {SHIURIM_DATA} from '../data'
import {RASHI_ALIYAH_NAMES,idSpotify,parashot} from '../utils/audio'
import SpotifyEmbed from './SpotifyEmbed'

const PODCAST=SHIURIM_DATA.flatMap(s=>{const id=idSpotify(s.spotify_url);return id?[{id,titulo:s.title}]:[]})
/** El episodio de un estudio, si está en Spotify. */
export const episodioDe=(slug?:string)=>idSpotify(SHIURIM_DATA.find(s=>s.slug===slug)?.spotify_url)

/**
 * Reproductor que acompaña la lectura. No cambia de episodio por su cuenta:
 * al pasar de aliá el audio sigue, y se ofrece ponerse al día.
 */
export default function AudioSala({id,elegir,cerrar,parasha,aliya,relacionado}:{id:string;elegir:(id:string)=>void;cerrar:()=>void;parasha?:number;aliya?:number;relacionado?:string}){
 const [plegado,plegar]=useState(false)
 const suya=parasha===undefined?undefined:parashot[parasha-44]
 const enCurso=parashot.find(p=>p.ids.includes(id))
 const ajena=enCurso&&enCurso!==suya?enCurso:undefined
 const deEstaAliya=suya&&aliya?suya.ids[aliya-1]:undefined
 const nombre=enCurso?`${enCurso.titulo} · ${RASHI_ALIYAH_NAMES[enCurso.ids.indexOf(id)]}`:PODCAST.find(p=>p.id===id)?.titulo||''
 const aliot=(p:typeof parashot[number])=><optgroup key={p.titulo} label={p.titulo+' con Rashí'}>{p.ids.map((x,i)=><option key={x} value={x}>{RASHI_ALIYAH_NAMES[i]}</option>)}</optgroup>
 return <section className="sala-oir" data-plegado={plegado||undefined} aria-label="Audio para acompañar la lectura">
  <div className="sala-oir-cab">
   <Headphones aria-hidden="true"/>
   <label><span className="sr-only">Qué escuchar</span><select value={id} onChange={e=>elegir(e.target.value)}>
    {!id&&<option value="">Elige un episodio</option>}
    {suya&&aliot(suya)}
    {ajena&&aliot(ajena)}
    {relacionado&&<optgroup label="Estudio relacionado">{PODCAST.filter(p=>p.id===relacionado).map(p=><option key={p.id} value={p.id}>{p.titulo}</option>)}</optgroup>}
    <optgroup label="Podcast de Beit LaAmim">{PODCAST.filter(p=>p.id!==relacionado).map(p=><option key={p.id} value={p.id}>{p.titulo}</option>)}</optgroup>
   </select></label>
   {id&&<button type="button" aria-expanded={!plegado} aria-label={plegado?'Mostrar el reproductor':'Plegar el reproductor'} onClick={()=>plegar(!plegado)}>{plegado?<ChevronDown/>:<ChevronUp/>}</button>}
   <button type="button" aria-label="Cerrar el audio" onClick={cerrar}><X/></button>
  </div>
  {!suya&&!id&&<p>Esta lectura todavía no tiene audio propio. Mientras, puedes acompañarla con un episodio del podcast.</p>}
  {id&&<div className="sala-oir-marco"><SpotifyEmbed id={id} title={nombre} compacto/></div>}
  {id&&enCurso&&deEstaAliya&&deEstaAliya!==id&&enCurso.ids.indexOf(id)!==7&&<button type="button" className="sala-oir-pasar" onClick={()=>elegir(deEstaAliya)}>Pasar el audio a la {RASHI_ALIYAH_NAMES[aliya!-1].toLowerCase()}</button>}
 </section>
}
