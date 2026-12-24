import { SITIO } from '../utils/sitio';
import Buscador from '../components/Buscador'
import {Miniatura} from '../components/Miniatura'
import {getPrimaryMediaYouTubeId,extractYouTubeId,explorar} from '../utils/catalog'
import { Play, BookOpen, Clock, ArrowRight, Headphones } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { NavLink, useSearchParams } from 'react-router-dom';
import { SHIURIM_DATA } from '../data';
import { SEO } from '../components/SEO';
import { filterShiurim, formatStudyFormats, getShiurThumbnail } from '../utils/catalog';
import { RashiResumeBanner } from './Rashi';

const CATEGORIES = [
  'Todos',
  'Fundamentos',
  'Parashá',
  'Torá Oral',
  'Festividades',
  'Liturgia',
  'Pensamiento judío',
  'El Rabino Galileo',
];

const LEVELS = ['Todos', 'Introductorio', 'Intermedio', 'Avanzado'];

const FORMAT_FILTERS = [
  { id: 'todos', label: 'Todos los formatos' },
  { id: 'video', label: 'Video' },
  { id: 'podcast', label: 'Pódcast' },
  { id: 'pdf', label: 'Lectura / PDF' },
] as const;

export default function Series() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('categoria') || 'Todos';
  const initialLevel = searchParams.get('nivel') || 'Todos';

  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'Todos'
  );
  const [activeLevel, setActiveLevel] = useState(
    LEVELS.includes(initialLevel) ? initialLevel : 'Todos'
  );

  useEffect(() => {
    const paramCat = searchParams.get('categoria');
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('Todos');
    }

    const paramLevel = searchParams.get('nivel');
    if (paramLevel && LEVELS.includes(paramLevel)) {
      setActiveLevel(paramLevel);
    } else if (!paramLevel) {
      setActiveLevel('Todos');
    }
  }, [searchParams]);

  const [activeFormat, setActiveFormat] = useState<'todos' | 'video' | 'podcast' | 'pdf'>('todos');

  const updateFilters = (nextCategory: string, nextLevel: string) => {
    setActiveCategory(nextCategory);
    setActiveLevel(nextLevel);
    const params = new URLSearchParams();
    if (nextCategory !== 'Todos') params.set('categoria', nextCategory);
    if (nextLevel !== 'Todos') params.set('nivel', nextLevel);
    setSearchParams(params, { replace: true });
  };

  const [busca, escribir]=useState('')
  const filteredShiurim = filterShiurim(explorar(SHIURIM_DATA,busca), {
    category: activeCategory,
    level: activeLevel,
  }).filter((item) =>
    activeFormat === 'todos' ? true : item.format.includes(activeFormat)
  );

  const schemaStr = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Series y Shiurim de Beit LaAmim',
    description: 'Catálogo completo de clases, estudios y series organizadas de Beit LaAmim.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: filteredShiurim.map((shiur, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'LearningResource',
          name: shiur.title,
          url: `${SITIO}/shiur/${shiur.slug}`,
        },
      })),
    },
  });

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO
        title="Series y Shiurim"
        description="Explora todos los shiurim, series en video, podcast y guías de estudio de Beit LaAmim filtrados por tema y nivel."
        canonical="/series"
        schema={schemaStr}
      />

      {/* Hero */}
      <section className="superficie-oscura relative pt-40 pb-28 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[46vh]">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/clouds_golden_sky.webp"
            alt="Cielo dorado al atardecer"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-7xl md:text-[8.5rem] lg:text-[10rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Series
          </h1>
          <span className="inline-block tracking-[0.22em] text-rotulo lg:text-xs font-light uppercase text-warmwhite/80 pt-6 lg:pt-10">
            Contenidos organizados para profundizar
          </span>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-warmwhite min-h-screen border-t border-navy/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full space-y-10 pb-20">
          {/* Torá con Rashí Featured Audio Banner */}
          <RashiResumeBanner />

          <Buscador valor={busca} onChange={escribir} total={filteredShiurim.length}/>
          {/* Categories & Level Filter Bar */}
          <div className="space-y-6">
            <div
              role="tablist"
              aria-label="Filtrar por categoría"
              className="flex overflow-x-auto gap-5 pb-3 scrollbar-hide border-b border-navy/10"
            >
              {CATEGORIES.map((category) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  key={category}
                  onClick={() => updateFilters(category, activeLevel)}
                  className={`py-2.5 px-1 font-semibold text-rotulo tracking-rotulo uppercase whitespace-nowrap transition-colors border-b-2 cursor-pointer ${
                    activeCategory === category
                      ? 'text-navy border-navy'
                      : 'text-elegantgray border-transparent hover:text-navy hover:border-navy/30'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Filtrar por nivel">
                <span className="text-rotulo uppercase tracking-rotulo text-elegantgray font-semibold mr-1">
                  Nivel:
                </span>
                {LEVELS.map((level) => (
                  <button
                    type="button"
                    key={level}
                    onClick={() => updateFilters(activeCategory, level)}
                    aria-pressed={activeLevel === level}
                    className={`px-3.5 py-1.5 text-rotulo uppercase tracking-rotulo font-semibold transition-colors border cursor-pointer ${
                      activeLevel === level
                        ? 'bg-navy text-warmwhite border-navy'
                        : 'bg-transparent text-navy/70 border-navy/15 hover:border-gold hover:text-navy'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filtrar por formato">
                {FORMAT_FILTERS.map((fmt) => (
                  <button
                    type="button"
                    key={fmt.id}
                    onClick={() => setActiveFormat(fmt.id)}
                    aria-pressed={activeFormat === fmt.id}
                    className={`px-3 py-1.5 text-rotulo uppercase tracking-rotulo font-semibold transition-colors border cursor-pointer ${
                      activeFormat === fmt.id
                        ? 'bg-gold/20 text-navy border-gold'
                        : 'bg-ivory/60 text-navy/70 border-navy/10 hover:border-gold'
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
                <p className="text-xs text-elegantgray font-light ml-2">
                  <strong className="font-semibold text-navy">{filteredShiurim.length}</strong>{' '}
                  {filteredShiurim.length === 1 ? 'estudio' : 'estudios'}
                </p>
              </div>
            </div>
          </div>

          {/* Grid of Results */}
          <motion.div
            key={`${activeCategory}-${activeLevel}-${activeFormat}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12 pt-2"
          >
            {filteredShiurim.map((shiur) => {
              const thumbnail = getShiurThumbnail(shiur);
              const isAudioPrimary = !shiur.format.includes('video') && shiur.format.includes('podcast');

              return (
                <article key={shiur.id} className="group flex flex-col">
                  <NavLink
                    to={`/shiur/${shiur.slug}`}
                    className="aspect-[16/10] bg-navy/10 mb-5 overflow-hidden relative group-hover:shadow-xl transition duration-500 block rounded-xl"
                  >
                    <Miniatura video={(activeFormat==='podcast'?extractYouTubeId(shiur.podcast_youtube_url):'')||getPrimaryMediaYouTubeId(shiur)} fondo={thumbnail.fallback} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/5 transition-colors z-10" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      <div className="w-14 h-14 rounded-full bg-warmwhite/95 shadow-lg flex items-center justify-center">
                        {isAudioPrimary ? (
                          <Headphones className="w-5 h-5 text-navy" />
                        ) : (
                          <Play className="w-5 h-5 text-navy fill-navy ml-0.5" />
                        )}
                      </div>
                    </div>
                    {shiur.duration && (
                      <span className="absolute bottom-3 right-3 bg-navy/85 text-warmwhite text-rotulo px-2.5 py-1 backdrop-blur-md z-20 flex items-center gap-1 font-medium tracking-wider uppercase rounded">
                        <Clock className="w-3 h-3" /> {shiur.duration}
                      </span>
                    )}
                  </NavLink>

                  <div className="flex flex-col flex-grow space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-rotulo tracking-rotulo uppercase font-bold">
                      <span className="text-oro">{shiur.category}</span>
                      <span className="text-navy/25">·</span>
                      <span className="text-elegantgray">{shiur.level}</span>
                    </div>
                    <NavLink to={`/shiur/${shiur.slug}`}>
                      <h2 className="font-serif text-2xl sm:text-[1.7rem] text-navy leading-snug group-hover:text-oro transition-colors">
                        {shiur.title}
                      </h2>
                    </NavLink>
                    {shiur.subtitle && (
                      <p className="text-xs font-medium text-navy/75 tracking-wide">
                        {shiur.subtitle}
                      </p>
                    )}
                    {shiur.description && (
                      <p className="text-elegantgray text-sm font-light leading-relaxed line-clamp-2 pt-1 flex-grow">
                        {shiur.description}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between items-center mt-5 pt-4 border-t border-navy/10">
                    <NavLink
                      to={`/shiur/${shiur.slug}`}
                      className="text-rotulo font-bold text-navy uppercase tracking-rotulo flex items-center gap-1.5 hover:text-oro transition-colors"
                    >
                      {formatStudyFormats(shiur.format)} <ArrowRight className="w-3 h-3" />
                    </NavLink>
                    {shiur.material_type !== 'none' && (
                      <NavLink
                        to={`/lector/${shiur.slug}`}
                        className="text-rotulo font-bold text-navy uppercase tracking-rotulo flex items-center gap-1.5 hover:text-oro transition-colors"
                      >
                        <BookOpen className="w-3 h-3" /> Material
                      </NavLink>
                    )}
                  </div>
                </article>
              );
            })}

            {filteredShiurim.length === 0 && (
              <div className="col-span-full py-20 px-6 text-center border border-navy/10 bg-ivory/60 rounded-2xl">
                <BookOpen className="w-10 h-10 text-navy/25 mx-auto mb-5" />
                <h2 className="text-2xl font-serif text-navy mb-2">
                  No hay estudios con esta combinación
                </h2>
                <p className="text-elegantgray font-light mb-6">
                  Prueba cambiando el nivel o explorando todas las categorías del catálogo.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    escribir('');setActiveFormat('todos');
                    updateFilters('Todos', 'Todos');
                  }}
                  className="bg-navy text-warmwhite px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                >
                  Restablecer filtros
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
