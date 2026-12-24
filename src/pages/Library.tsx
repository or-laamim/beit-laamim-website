import { SITIO } from '../utils/sitio';
import {GuardarEstudio} from '../components/Escritorio'
import {pares} from '../utils/fuentes'
import {useStudy} from '../contexts/StudyContext'
import {Columns2, Bookmark, Files, Layers, BookMarked, LibraryBig} from 'lucide-react'
import {estimateGuideReadingMinutes,getStudyGuideForShiur} from '../studyGuides'
import Buscador from '../components/Buscador'
import {normalizeText,explorar} from '../utils/catalog'
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Download, Library as LibraryIcon, BookOpen, ArrowRight, FileText } from 'lucide-react';
import { NavLink, useSearchParams } from 'react-router-dom';
import { SHIURIM_DATA } from '../data';
import { SEO } from '../components/SEO';
import { getUniqueLibraryDocuments } from '../utils/catalog';

const LIBRARY_CATEGORIES = [
  'Todos',
  'Fundamentos',
  'Parashá',
  'Torá Oral',
  'Festividades',
  'Liturgia',
  'Pensamiento judío',
  'Historia y Segundo Templo',
];

export default function Library() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('categoria') || 'Todos';
  const [activeCategory, setActiveCategory] = useState(
    LIBRARY_CATEGORIES.includes(initialCat) ? initialCat : 'Todos'
  );

  useEffect(() => {
    const paramCat = searchParams.get('categoria');
    if (paramCat && LIBRARY_CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('Todos');
    }
  }, [searchParams]);

  const {isBookmarked}=useStudy()
  const colecciones=[
    {id:'todo',label:'Explorar',icon:LibraryBig},
    {id:'papel',label:'Cuadernos',icon:Files},
    {id:'guias',label:'Todas las guías',icon:BookMarked},
    {id:'fuentes',label:'En paralelo',icon:Columns2},
    {id:'serie',label:'El Rabino Galileo',icon:Layers},
    {id:'guardados',label:'Guardados',icon:Bookmark}
  ]
  const coleccion=colecciones.find(c=>c.id===searchParams.get('vista'))?.id||'todo'
  const busca=searchParams.get('q')||''
  function actualizar(k:string,v:string,restablece=false){
    const params=new URLSearchParams(searchParams)
    if(restablece){params.delete('categoria');params.delete('q')}
    if(!v||v==='Todos'||v==='todo')params.delete(k);else params.set(k,v)
    setSearchParams(params,{replace:k!=='vista'})
  }
  const escribir=(s:string)=>actualizar('q',s)
  const handleSelectCategory=(cat:string)=>actualizar('categoria',cat)
  const resultado=explorar(SHIURIM_DATA,busca)
  const coincide=(slug:string)=>pares.some(p=>p.slug===slug&&normalizeText([p.tema,p.titulo,p.a.obra,p.b.obra,p.a.he,p.b.he].join(' ')).includes(normalizeText(busca)))
  const porTema=SHIURIM_DATA.filter(d=>(resultado.includes(d)||coincide(d.slug))&&getUniqueLibraryDocuments([d],activeCategory).length>0)
  const documents=coleccion==='todo'?getUniqueLibraryDocuments(porTema):porTema.filter(d=>{
    if(coleccion==='papel')return d.has_pdf_file&&d.pdf_url
    if(coleccion==='serie')return d.material_type==='shared_series_pdf'
    if(coleccion==='fuentes')return pares.some(p=>p.slug===d.slug)
    if(coleccion==='guardados')return isBookmarked(d.slug)
    return true
  })
  const showPesajCard = coleccion==='todo'&&(activeCategory === 'Todos' || activeCategory === 'Festividades') && normalizeText('¿Quién hace la primera pregunta? preguntas de pesaj festividades hagada seder').includes(normalizeText(busca))
  const totalVisible = documents.length + (showPesajCard ? 1 : 0);

  const schemaStr = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Biblioteca Beit LaAmim',
    description:
      'Documentos en PDF, hojas de fuentes, glosarios y guías interactivas preparados para estudiar con profundidad y claridad.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: documents.map((doc, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'LearningResource',
          name: doc.pdf_title || doc.title,
          url: `${SITIO}/lector/${doc.slug}`,
        },
      })),
    },
  });

  return (
    <div className="w-full flex-grow flex flex-col bg-ivory font-sans text-navy">
      <SEO
        title="Biblioteca"
        description="Explora la biblioteca de cuadernos PDF, hojas de fuentes, glosarios y guías de estudio de Beit LaAmim."
        canonical="/biblioteca"
        schema={schemaStr}
      />

      {/* Hero Section */}
      <section className="superficie-oscura relative pt-40 pb-28 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[46vh]">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/study_table_books.webp"
            alt="Libros de estudio sobre mesa de madera"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[9.5rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Biblioteca
          </h1>
          <span className="inline-block tracking-[0.22em] text-rotulo lg:text-xs font-light uppercase text-warmwhite/80 pt-6 lg:pt-10">
            Fuentes, cuadernos PDF y guías de estudio
          </span>
        </div>
      </section>

      <div className="archivo7 max-w-[1400px] mx-auto px-6 lg:px-12 w-full pb-28 bg-ivory relative z-10 -mt-8 rounded-t-[2.5rem] md:rounded-t-[3rem] shadow-2xl pt-12 md:pt-16">
        <nav className="colecciones7" aria-label="Colecciones de la biblioteca">
          {colecciones.map(c=><button type="button" key={c.id} aria-pressed={coleccion===c.id} onClick={()=>actualizar('vista',c.id,true)}><c.icon/>{c.label}</button>)}
        </nav>
        <Buscador valor={busca} onChange={escribir} total={totalVisible} biblioteca/>
        {(!busca&&activeCategory==='Todos'&&(coleccion==='todo'||coleccion==='fuentes'))&&<NavLink to="/fuentes" className="destacado7">
          <section><div className="etiqueta7"><Columns2/>Lectura en paralelo</div>
           <h2>Dos textos, una pregunta</h2>
           <p>Compara la promesa de Rut con la forma en que Boaz cuenta su historia.</p>
           <span>Estudiar Rut 1, 16 y 2, 11</span>
          </section>
          <aside aria-hidden="true"><p dir="rtl" lang="he">עמך עמי</p><p>Tu pueblo es mi pueblo</p></aside>
        </NavLink>}
        {/* Mobile Category Filter */}
        <div className="lg:hidden mb-8">
          <div className="flex items-center gap-2 text-rotulo uppercase tracking-rotulo text-oro font-bold mb-3">
            <LibraryIcon className="w-3.5 h-3.5" /> Filtrar por tema
          </div>
          <div className="flex overflow-x-auto gap-3 pb-3 scrollbar-hide border-b border-navy/10">
            {LIBRARY_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => handleSelectCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`px-4 py-2 text-rotulo uppercase tracking-rotulo font-semibold whitespace-nowrap transition-colors border cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-navy text-warmwhite border-navy'
                    : 'bg-warmwhite text-navy/75 border-navy/15 hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Desktop Sidebar Categories */}
          <aside className="hidden lg:block space-y-2 pt-2">
            <h2 className="font-sans text-rotulo uppercase tracking-rotulo text-oro font-bold mb-6 flex items-center gap-3 border-b border-navy/10 pb-4">
              <LibraryIcon className="w-4 h-4" /> Categorías
            </h2>
            <nav aria-label="Categorías de la biblioteca" className="flex flex-col space-y-1">
              {LIBRARY_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => handleSelectCategory(cat)}
                    aria-pressed={isActive}
                    className={`w-full text-left text-sm py-2.5 px-4 transition-colors cursor-pointer rounded-lg ${
                      isActive
                        ? 'bg-navy text-warmwhite font-medium'
                        : 'text-elegantgray font-light hover:text-navy hover:bg-warmwhite/70'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </nav>
            <div className="pt-8 space-y-5">
              <div className="p-6 bg-navy text-warmwhite rounded-2xl space-y-3">
                <span className="text-rotulo uppercase tracking-rotulo text-oro font-bold block">
                  Herramienta de estudio
                </span>
                <h3 className="font-serif text-2xl leading-snug">
                  Parashá con Rashí y Glosario Hebreo
                </h3>
                <p className="text-xs text-warmwhite/75 font-light leading-relaxed">
                  Consulta el ciclo de la Torá con fuentes vocalizadas y un glosario interactivo en español.
                </p>
                <NavLink
                  to="/parasha-y-glosario"
                  className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:text-warmwhite transition-colors pt-1"
                >
                  Abrir módulo <ArrowRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>

              <div className="p-6 bg-warmwhite border border-navy/10 rounded-2xl space-y-3">
                <span className="text-rotulo uppercase tracking-rotulo text-oro font-bold block">
                  Sello editorial
                </span>
                <h3 className="font-serif text-2xl text-navy leading-snug">
                  Libros y Sidurim
                </h3>
                <p className="text-xs text-elegantgray font-light leading-relaxed">
                  Sidur Beit Tefilá, Menujat Habrit y estudios impresos y Kindle en español.
                </p>
                <NavLink
                  to="/libros"
                  className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors pt-1"
                >
                  Ver catálogo editorial <ArrowRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>
            </div>
          </aside>

          {/* Core Content */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between border-b border-navy/10 pb-4">
              <p className="text-xs text-elegantgray uppercase tracking-rotulo">
                {busca ? 'Resultados de búsqueda' : activeCategory === 'Todos' ? 'Archivo completo' : activeCategory}
              </p>
              <span className="text-xs text-elegantgray tabular-nums">
                <strong className="text-navy font-semibold">{totalVisible}</strong>{' '}
                {totalVisible === 1 ? 'material' : 'materiales'}
              </span>
            </div>

            {totalVisible > 0 ? (
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {showPesajCard && (
                  <article className="flex flex-col p-8 md:p-10 bg-warmwhite/95 border border-gold/35 hover:bg-white hover:border-gold hover:shadow-xl transition duration-500 group justify-between min-h-[320px] rounded-[1.5rem]">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-rotulo font-bold tracking-rotulo uppercase">
                        <span className="text-oro">Lectura abierta · 5 fichas</span>
                        <span className="text-navy/25">·</span>
                        <span className="text-elegantgray">Pésaj · En familia</span>
                      </div>

                      <NavLink to="/biblioteca/preguntas-de-pesaj">
                        <h3 className="font-serif text-3xl font-medium text-navy leading-snug group-hover:text-oro transition-colors">
                          ¿Quién hace la primera pregunta?
                        </h3>
                      </NavLink>

                      <p className="text-sm font-light text-elegantgray leading-relaxed pt-1">
                        Cinco fichas breves para conversar antes del Séder de Pésaj con fuentes directas en Sefaria (Éxodo 12, Mishná Pesajim 10:4 y Rambam).
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-between items-center gap-4 pt-6 mt-8 border-t border-navy/10">
                      <span className="text-rotulo font-bold text-navy/75 uppercase tracking-widest">
                        Festividades
                      </span>
                      <NavLink
                        to="/biblioteca/preguntas-de-pesaj"
                        className="text-navy hover:text-oro transition-colors flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo"
                      >
                        <BookOpen className="w-3.5 h-3.5" /> Abrir lectura
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </NavLink>
                    </div>
                  </article>
                )}
                {documents.map((doc) => {
                  const mesa=pares.find(p=>p.slug===doc.slug)
                  const enParalelo=coleccion==='fuentes'&&mesa
                  const isShared = coleccion==='todo'&&doc.material_type === 'shared_series_pdf';
                  const hasPdf = Boolean(doc.has_pdf_file && doc.pdf_url);

                  return (
                    <article
                      key={doc.id}
                      className="ficha7 flex flex-col p-8 md:p-10 bg-warmwhite/80 border border-navy/10 hover:bg-white hover:border-gold/40 hover:shadow-xl transition duration-500 group justify-between min-h-[320px] rounded-[1.5rem]"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-rotulo font-bold tracking-rotulo uppercase">
                          <span className="text-oro">
                            {hasPdf
                              ? 'Cuaderno PDF + Guía'
                              : isShared
                                ? 'Material base de serie'
                                : 'Guía interactiva'}
                          </span>
                          <span className="text-navy/25">·</span>
                          <span className="text-elegantgray">{doc.level}</span>
                        </div>

                        <div className="acciones-ficha7"><span>{estimateGuideReadingMinutes(getStudyGuideForShiur(doc))} min de lectura</span><GuardarEstudio doc={doc}/></div>
                        <NavLink to={enParalelo?'/fuentes?estudio='+doc.slug:`/lector/${doc.slug}`}>
                          <h3 className="font-serif text-3xl font-medium text-navy leading-snug group-hover:text-oro transition-colors">
                            {enParalelo?mesa.titulo:isShared ? doc.pdf_title || doc.series : doc.title}
                          </h3>
                        </NavLink>

                        <p className="text-sm font-light text-elegantgray leading-relaxed pt-1">
                          {enParalelo?mesa.pregunta:isShared
                            ? 'Documento base compartido para los 16 episodios de la serie El Rabino Galileo: marco histórico del Segundo Templo, claves filológicas y fuentes rabínicas.'
                            : doc.description}
                        </p>

                        {isShared&&<NavLink className="enlace7" to="/biblioteca?vista=serie">Consultar las 16 guías de la serie</NavLink>}
                        {mesa&&<NavLink className="enlace7" to={'/fuentes?estudio='+doc.slug}><Columns2 size={17}/> {mesa.a.obra} y {mesa.b.obra}</NavLink>}
                        {doc.sources && doc.sources.length > 0 && (
                          <p className="text-xs text-navy/75 font-light pt-2">
                            <span className="font-semibold text-navy/80">Fuentes:</span>{' '}
                            {doc.sources.slice(0, 3).join(' · ')}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap justify-between items-center gap-4 pt-6 mt-8 border-t border-navy/10">
                        <span className="text-rotulo font-bold text-navy/75 uppercase tracking-widest">
                          {doc.libraryCategory || doc.category}
                        </span>
                        <div className="flex items-center gap-4 flex-wrap">
                          {hasPdf && (
                            <NavLink
                              to={`/lector/${doc.slug}?vista=guia`}
                              className="text-elegantgray hover:text-oro transition-colors flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo"
                            >
                              <BookOpen className="w-3.5 h-3.5" /> Guía
                            </NavLink>
                          )}
                          {hasPdf && doc.pdf_url && (
                            <a
                              href={doc.pdf_url}
                              download
                              className="text-elegantgray hover:text-navy transition-colors flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo"
                            >
                              <Download className="w-3.5 h-3.5" /> PDF
                            </a>
                          )}
                          <NavLink
                            to={`/lector/${doc.slug}`}
                            className="text-navy hover:text-oro transition-colors flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo"
                          >
                            {hasPdf ? (
                              <>
                                <FileText className="w-3.5 h-3.5" /> Abrir PDF
                              </>
                            ) : (
                              <>
                                <BookOpen className="w-3.5 h-3.5" /> Leer guía
                              </>
                            )}
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </NavLink>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            ) : (
              <div className="py-16 px-8 text-center bg-warmwhite border border-navy/10 rounded-2xl space-y-4">
                <BookOpen className="w-10 h-10 text-navy/25 mx-auto" />
                <h3 className="font-serif text-2xl text-navy">
                  {coleccion==='guardados'&&!busca?'Todavía no hay estudios guardados con estos filtros':'No encontramos materiales con estos filtros'}
                </h3>
                <p className="text-sm text-elegantgray font-light">
                  {coleccion==='guardados'?'Pulsa Guardar en una guía para tenerla a mano en tu escritorio.':'Elige otra categoría o borra la búsqueda.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchParams({})}
                  className="bg-navy text-warmwhite px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                >
                  Ver todos los materiales
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
