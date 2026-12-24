import {Link} from 'react-router-dom'
import {Bookmark} from 'lucide-react'
import {catalogo,SHIURIM_DATA} from '../data'
import {originales,muestras,getFolioDocKey} from '../utils/folios'
import {leerDato} from '../utils/taller'

export default function Separadores(){
 const libros=[...Object.keys(originales),...Object.keys(muestras)].flatMap(slug=>{
  const page=Number(leerDato('beit.hojas.'+slug+'.marca'))
  const doc=SHIURIM_DATA.find(d=>getFolioDocKey(d.pdf_url)===slug)
  const item=doc||catalogo.find(d=>d.slug===slug)
  if(!item||!Number.isInteger(page)||page<1||page>(originales[slug]||muestras[slug].length*2))return []
  return [{url:(doc?'/lector/'+doc.slug:'/libros/'+slug+'/muestra')+'?pagina='+page,title:item.title,page}]
 })
 if(!libros.length)return null
 return <section className="w-full max-w-[1200px] mx-auto px-6 lg:px-12 mt-9"><h2 className="font-serif text-3xl">Separadores de este dispositivo</h2>
 <div className="grid sm:grid-cols-2 gap-3 mt-4">{libros.map(l=><Link key={l.url} to={l.url} className="flex gap-3 items-center border border-navy/15 p-4 hover:border-gold rounded-xl text-sm"><Bookmark className="shrink-0 text-oro"/>{l.title}<span className="ml-auto whitespace-nowrap">Pág. {l.page} →</span></Link>)}</div></section>
}
