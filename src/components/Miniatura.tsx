import {useState} from 'react'
import {fuentesMiniatura} from '../utils/catalog'
type Props={video:string;fondo?:string;className?:string;prioritaria?:boolean}
function Imagen({video,fondo='/vissual-assets/images/hebrew_text_macro.webp',className,prioritaria}:Props){
 const [i,cambiar]=useState(0)
 const opciones=fuentesMiniatura(video,fondo)
 const siguiente=()=>{if(i<opciones.length-1)cambiar(i+1)}
 return <img key={i} src={opciones[i]} alt="" loading={prioritaria?'eager':'lazy'} decoding="async"
   className={className} referrerPolicy="no-referrer"
   onError={siguiente} onLoad={e=>{if(e.currentTarget.naturalWidth<300)siguiente()}}/>
}
export function Miniatura(props:Props){return <Imagen key={props.video} {...props}/>}
