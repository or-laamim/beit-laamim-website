import { useEffect, useMemo, useState } from 'react';
import { NavLink, useSearchParams } from 'react-router-dom';
import { BookOpen, CalendarDays, Search, ArrowRight, Columns2, ScrollText, Languages, X } from 'lucide-react';
import {
  HEBREW_GLOSSARY_DATA,
  PARASHA_CYCLE_DATA,
  type GlossaryCategory,
  type TorahBook,
} from '../data';
import { SEO } from '../components/SEO';
import { searchGlossary } from '../utils/catalog';
import Semana from '../components/Semana';
import CicloParashot from '../components/CicloParashot';
import { CICLO } from '../utils/calendario';
import { RashiResumeBanner } from './Rashi';

const TORAH_BOOKS: Array<'Todos' | TorahBook> = [
  'Todos',
  'Bereshit',
  'Shemot',
  'Vayikrá',
  'Bamidbar',
  'Devarim',
];

const GLOSSARY_CATEGORIES: Array<'Todos' | GlossaryCategory> = [
  'Todos',
  'Torá y Fuentes',
  'Liturgia y Sidur',
  'Halajá y Vida',
  'Pensamiento',
  'Segundo Templo',
];

export default function ParashaGlossaryHub() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'glosario' ? 'glosario' : 'parasha';

  const [activeTab, setActiveTab] = useState<'parasha' | 'glosario'>(initialTab);
  const [fichaActiva,seleccionarFicha]=useState('')
  const [selectedBook, setSelectedBook] = useState<'Todos' | TorahBook>('Todos');
  const [glossaryQuery, setGlossaryQuery] = useState(() => searchParams.get('q') || '');
  const [glossaryCategory, setGlossaryCategory] = useState<'Todos' | GlossaryCategory>('Todos');

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    const paramQ = searchParams.get('q');
    if (paramTab === 'glosario') setActiveTab('glosario');
    if (paramTab === 'parasha') setActiveTab('parasha');
    if (paramQ !== null) setGlossaryQuery(paramQ);
  }, [searchParams]);

  const handleTabChange = (nextTab: 'parasha' | 'glosario') => {
    setActiveTab(nextTab);
    setSearchParams({ tab: nextTab }, { replace: true });
  };


  // La Sala enlaza aquí con #ciclo.
  useEffect(() => {
    if (location.hash === '#ciclo') requestAnimationFrame(() => document.getElementById('ciclo')?.scrollIntoView());
  }, []);

  const abrirFicha = (id: string) => {
    seleccionarFicha(id);
    setSelectedBook('Todos');
    requestAnimationFrame(() => document.getElementById('ficha-' + id)?.scrollIntoView({ block: 'start' }));
  };

  const filteredParashot = useMemo(() => {
    if (selectedBook === 'Todos') return PARASHA_CYCLE_DATA;
    return PARASHA_CYCLE_DATA.filter((item) => item.book === selectedBook);
  }, [selectedBook]);

  const filteredGlossary = useMemo(
    () => searchGlossary(HEBREW_GLOSSARY_DATA, glossaryQuery, glossaryCategory),
    [glossaryQuery, glossaryCategory]
  );

  const schemaStr = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Parashá con Rashí y Glosario Hebreo — Beit LaAmim',
    description:
      'Estudio estructurado del ciclo de la Parashá semanal junto a Rashí y glosario interactivo de conceptos hebreos de Torá, liturgia y halajá.',
  });

  return (
    <div className="w-full flex-grow flex flex-col bg-warmwhite font-sans text-navy">
      <SEO
        title="Parashá y Glosario Hebreo"
        description="Explora el ciclo de la Parashá semanal con comentarios de Rashí y consulta el glosario interactivo de términos hebreos en Beit LaAmim."
        canonical="/parasha-y-glosario"
        schema={schemaStr}
      />

      {/* Editorial Hero */}
      <section className="superficie-oscura relative pt-36 pb-24 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[44vh]">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/hebrew_text_macro.webp"
            alt="Detalle editorial de texto hebreo en estudio"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center space-y-5">
          <span className="inline-block tracking-[0.22em] text-rotulo lg:text-xs font-medium uppercase text-oro">
            Herramientas del Beit Midrash
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-warmwhite drop-shadow-md">
            Parashá y Glosario
          </h1>
          <p className="text-sm sm:text-base text-warmwhite/80 font-light max-w-2xl mx-auto leading-relaxed">
            Lectura ordenada de la Torá con citas vocalizadas de Rashí y vocabulario esencial en hebreo para estudiar con precisión.
          </p>
        </div>
      </section>

      {/* Main Hub Surface */}
      <section className="max-w-[1360px] mx-auto px-6 lg:px-12 w-full py-12 md:py-16 space-y-10">
        {/* Top Mode Switcher */}
        <div
          role="tablist"
          aria-label="Secciones de Parashá y Glosario"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 pb-4"
        >
          <div className="flex items-center gap-6 sm:gap-8">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'parasha'}
              onClick={() => handleTabChange('parasha')}
              className={`pb-3 -mb-[17px] border-b-2 text-xs uppercase tracking-rotulo font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === 'parasha'
                  ? 'border-navy text-navy'
                  : 'border-transparent text-elegantgray hover:text-navy'
              }`}
            >
              <ScrollText className="w-4 h-4 text-oro" />
              Las {CICLO.length} parashot
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'glosario'}
              onClick={() => handleTabChange('glosario')}
              className={`pb-3 -mb-[17px] border-b-2 text-xs uppercase tracking-rotulo font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === 'glosario'
                  ? 'border-navy text-navy'
                  : 'border-transparent text-elegantgray hover:text-navy'
              }`}
            >
              <Languages className="w-4 h-4 text-oro" />
              Glosario Hebreo ({HEBREW_GLOSSARY_DATA.length})
            </button>
          </div>

          <NavLink
            to="/series?categoria=Parash%C3%A1"
            className="text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors inline-flex items-center gap-1.5"
          >
            Ver guías de Parashá <ArrowRight className="w-3.5 h-3.5" />
          </NavLink>
        </div>

        {/* TAB 1: PARASHA CYCLE WITH RASHI */}
        {activeTab === 'parasha' && (
          <div className="space-y-8">
            <Semana completa onFicha={abrirFicha}/>
            <RashiResumeBanner />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filtrar por libro de la Torá">
                <span className="text-rotulo uppercase tracking-rotulo text-elegantgray font-semibold mr-1">
                  Séfer:
                </span>
                {TORAH_BOOKS.map((book) => (
                  <button
                    type="button"
                    key={book}
                    onClick={() => setSelectedBook(book)}
                    aria-pressed={selectedBook === book}
                    className={`px-3.5 py-2 text-rotulo uppercase tracking-rotulo font-semibold border transition-colors cursor-pointer ${
                      selectedBook === book
                        ? 'bg-navy text-warmwhite border-navy'
                        : 'bg-ivory/60 text-navy/75 border-navy/15 hover:border-gold hover:text-navy'
                    }`}
                  >
                    {book}
                  </button>
                ))}
              </div>
              <p className="text-xs text-elegantgray font-light">
                Elige una parashá para leerla por aliot, con Rashí.
              </p>
            </div>

            <div id="ciclo" className="scroll-mt-28" />
            <CicloParashot libro={selectedBook} onFicha={abrirFicha} />

            <div className="pt-6 space-y-2">
              <h2 className="font-serif text-4xl text-navy">Fichas de estudio</h2>
              <p className="text-elegantgray">
                {filteredParashot.length
                  ? 'Una idea de Rashí para entrar en la parashá. Por ahora hay ' + filteredParashot.length + (selectedBook === 'Todos' ? '.' : ' de ' + selectedBook + '.')
                  : 'Todavía no hay fichas de ' + selectedBook + '.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredParashot.map((item) => {
                const isCurrentWeek = fichaActiva===item.id;
                return (
                <article
                  id={'ficha-'+item.id} key={item.id}
                  className={`scroll-mt-28 border rounded-2xl p-7 sm:p-9 flex flex-col justify-between space-y-6 hover:border-gold/45 hover:bg-warmwhite hover:shadow-lg transition duration-300 ${
                    isCurrentWeek ? 'bg-warmwhite border-gold/55' : 'bg-ivory/55 border-navy/10'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4 border-b border-navy/10 pb-4">
                      <div>
                        <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                          Séfer {item.book}
                          {isCurrentWeek ? ' · Seleccionada' : ''}
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl text-navy leading-tight mt-1">
                          Parashat {item.name}
                        </h2>
                        <p className="text-xs text-elegantgray mt-1.5 font-light">
                          <strong className="font-medium text-navy/80">Torá:</strong> {item.torahReading}{' '}
                          <span className="mx-1.5 text-navy/25">·</span>
                          <strong className="font-medium text-navy/80">Haftará:</strong> {item.haftarah}
                        </p>
                      </div>
                      <p
                        dir="rtl"
                        lang="he"
                        className="font-hebrew text-3xl sm:text-4xl text-navy/90 shrink-0 leading-none pt-1"
                      >
                        {item.hebrew}
                      </p>
                    </div>

                    <p className="text-xs uppercase tracking-rotulo font-semibold text-navy/70">
                      {item.theme}
                    </p>
                    <p className="text-sm text-elegantgray font-light leading-relaxed">{item.summary}</p>

                    {/* Rashí Study Box */}
                    <div className="bg-warmwhite border border-gold/30 rounded-xl p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro">
                          Foco con Rashí · {item.rashiFocus.verse}
                        </span>
                      </div>
                      <p
                        dir="rtl"
                        lang="he"
                        className="font-hebrew text-lg sm:text-xl text-navy leading-relaxed text-right"
                      >
                        {item.rashiFocus.hebrew}
                      </p>
                      <p className="text-xs italic text-navy/75">{item.rashiFocus.transliteration}</p>
                      <p className="text-xs sm:text-sm text-navy/85 font-light leading-relaxed pt-1 border-t border-navy/10">
                        {item.rashiFocus.insight}
                      </p>
                    </div>
                  </div>

                  {item.relatedShiurSlug && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-navy/10">
                      <NavLink
                        to={`/shiur/${item.relatedShiurSlug}`}
                        className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" /> Abrir estudio relacionado
                        <ArrowRight className="w-3 h-3" />
                      </NavLink>
                      <NavLink
                        to={`/lector/${item.relatedShiurSlug}?vista=dividida`}
                        className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-elegantgray hover:text-navy transition-colors"
                      >
                        <Columns2 className="w-3.5 h-3.5" /> Pantalla dividida
                      </NavLink>
                    </div>
                  )}
                </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE HEBREW GLOSSARY */}
        {activeTab === 'glosario' && (
          <div className="space-y-8">
            {/* Search & Category Bar */}
            <div className="bg-ivory/75 border border-navy/10 rounded-2xl p-6 space-y-5">
              <div className="relative">
                <Search className="w-4 h-4 text-elegantgray absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="Buscar término en español, transliteración o hebreo (ej. Teshuvá, Halajá, שבת)..."
                  aria-label="Buscar término en el glosario hebreo"
                  className="w-full pl-11 pr-10 py-3.5 bg-warmwhite border border-navy/15 rounded-xl text-sm text-navy placeholder:text-elegantgray/70 focus:outline-none focus:border-gold transition-colors"
                />
                {glossaryQuery && (
                  <button
                    type="button"
                    onClick={() => setGlossaryQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-elegantgray hover:text-navy cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar glosario por tema">
                  {GLOSSARY_CATEGORIES.map((category) => (
                    <button
                      type="button"
                      key={category}
                      onClick={() => setGlossaryCategory(category)}
                      aria-pressed={glossaryCategory === category}
                      className={`px-3.5 py-1.5 text-rotulo uppercase tracking-rotulo font-semibold border transition-colors cursor-pointer ${
                        glossaryCategory === category
                          ? 'bg-navy text-warmwhite border-navy'
                          : 'bg-warmwhite text-navy/75 border-navy/15 hover:border-gold hover:text-navy'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-elegantgray font-light shrink-0">
                  <strong className="text-navy font-semibold">{filteredGlossary.length}</strong>{' '}
                  {filteredGlossary.length === 1 ? 'término' : 'términos'}
                </p>
              </div>
            </div>

            {/* Glossary Cards Grid */}
            {filteredGlossary.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGlossary.map((term) => (
                  <article
                    key={term.id}
                    className="bg-warmwhite border border-navy/10 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-gold/45 hover:shadow-md transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3 border-b border-navy/10 pb-3">
                        <div>
                          <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                            {term.category}
                          </span>
                          <h2 className="font-serif text-2xl sm:text-[1.7rem] text-navy leading-snug mt-0.5">
                            {term.transliteration}
                          </h2>
                        </div>
                        <span
                          dir="rtl"
                          lang="he"
                          className="font-hebrew text-2xl sm:text-3xl text-navy min-w-0 leading-none pt-1"
                        >
                          {term.hebrew}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-navy/85">{term.shortMeaning}</p>

                      {term.root && (
                        <p className="text-rotulo text-navy/75 font-light">
                          <span className="font-medium text-navy/80">Raíz (Shóresh):</span> {term.root}
                        </p>
                      )}

                      <p className="text-sm text-elegantgray font-light leading-relaxed">
                        {term.definition}
                      </p>
                    </div>

                    {term.relatedSlug && (
                      <div className="pt-3 border-t border-navy/10">
                        <NavLink
                          to={`/shiur/${term.relatedSlug}`}
                          className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors"
                        >
                          Estudiar en contexto <ArrowRight className="w-3 h-3" />
                        </NavLink>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="py-16 px-6 text-center bg-ivory/60 border border-navy/10 rounded-2xl space-y-4">
                <Languages className="w-9 h-9 text-navy/25 mx-auto" />
                <h2 className="font-serif text-2xl text-navy">No se encontraron términos con ese filtro</h2>
                <p className="text-sm text-elegantgray font-light">
                  Prueba buscando otra palabra o restablece las categorías del glosario.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGlossaryQuery('');
                    setGlossaryCategory('Todos');
                  }}
                  className="bg-navy text-warmwhite px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                >
                  Restablecer glosario
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
