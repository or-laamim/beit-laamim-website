import {NavLink,useNavigate,useParams,useSearchParams} from 'react-router-dom'
import {useState} from 'react'
import {BookOpen,Images} from 'lucide-react'
import {Folios} from './Folios'
import {muestras,folio,SIDUR_SAMPLE_SPREADS} from '../utils/folios'
import {catalogo} from '../data'
import {SEO} from './SEO'
export function SidurInteriorPreview({ slug }: { slug: string }) {
 const [paginas,verPaginas]=useState(false)
 if(!Object.hasOwn(muestras,slug))return null
 const pliegos=SIDUR_SAMPLE_SPREADS[slug]||[]
 return <section className="por-dentro" aria-labelledby="por-dentro-titulo">
  <h2 id="por-dentro-titulo">Míralo por dentro</h2>
  <p>Hebreo vocalizado, guía de pronunciación y traducción al español. Pásalo hoja por hoja, como el libro impreso.</p>
  <div>
   <NavLink className="principal" to={`/libros/${slug}/muestra`}><BookOpen/>Leer una muestra</NavLink>
   <button type="button" aria-expanded={paginas} aria-controls="por-dentro-paginas" onClick={()=>verPaginas(!paginas)}><Images/>{paginas?'Ocultar páginas':'Ver páginas'}</button>
   <a href={'/muestras/'+slug+'.pdf'} target="_blank" rel="noreferrer">Abrir en PDF</a>
  </div>
  {paginas&&<ul id="por-dentro-paginas">{pliegos.map((p,i)=><li key={p.title}><NavLink to={`/libros/${slug}/muestra?pagina=${i*2+1}`}>
   <span dir="rtl"><img loading="lazy" src={folio(slug,i*2+1)} alt=""/><img loading="lazy" src={folio(slug,i*2+2)} alt=""/></span>
   <strong>{p.title}</strong><small>Páginas {i*2+1} y {i*2+2}</small></NavLink></li>)}</ul>}
  {slug==='menujat-habrit'&&<small>Páginas de la maqueta 5786. La edición publicada puede variar.</small>}
 </section>
}

/**
 * Dedicated full-screen RTL Sidur Sample Viewer route (/libros/:slug/muestra).
 */

export default function SidurSampleViewer(){
 const {slug=''}=useParams()
 const [q]=useSearchParams()
 const navigate=useNavigate()
 const obra=catalogo.find(b=>b.slug===slug)
 if(!obra||!Object.hasOwn(muestras,slug))return <NavLink className="block p-10" to="/libros">Volver a libros</NavLink>
 return <main className="lector-sidur">
   <SEO title={'Muestra · '+obra.title} robots="noindex"/>
   <Folios key={slug} slug={slug} titulo={obra.title} paginaInicial={Number(q.get('pagina'))} cerrar={()=>navigate('/libros/'+slug,{replace:true})}/>
 </main>
}
