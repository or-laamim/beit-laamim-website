import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search as SearchIcon,
  X,
  Play,
  BookOpen,
  Headphones,
  ChevronRight,
  BookMarked,
  Compass,
  Sparkles,
  ScrollText,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import {
  catalogo,
  fichas,
  HEBREW_GLOSSARY_DATA,
  LEARNING_PATHS,
  SHIURIM_DATA,
} from '../data';
import { parashot } from '../utils/audio';
import { AVOT, LIBROS, capitulo } from '../utils/sala';
import { formatStudyFormats, normalizeText, searchCatalog, searchGlossary } from '../utils/catalog';

const SUGGESTED_QUERIES = [
  'Sidur',
  'Pésaj',
  'Rashí',
  'Shavuot',
  'Torá Oral',
  'Teshuvá',
];

type SearchResultKind = 'sala' | 'libro' | 'lectura' | 'rashi' | 'ruta' | 'shiur' | 'glosario';

interface UnifiedSearchResult {
  id: string;
  kind: SearchResultKind;
  badge: string;
  title: string;
  meta: string;
  to: string;
}

const GUIDE_KEYWORDS = [
  'que sidur',
  'cual sidur',
  'elegir sidur',
  'guia',
  'sidur',
  'tefila',
  'shabat',
  'liturgia',
  'comparar',
  'ediciones',
];

const PESAJ_KEYWORDS = [
  'pesaj',
  'seder',
  'hagada',
  'haggada',
  'primera pregunta',
  'cuatro hijos',
  'matza',
  'ma nishtana',
  'familia',
  'preguntas',
];

export default function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      setQuery('');
      return;
    }

    const focusTimer = setTimeout(() => inputRef.current?.focus(), 80);
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const results = useMemo<UnifiedSearchResult[]>(() => {
    const clean = normalizeText(query);
    if (!clean) return [];
    const digitsOnly = query.replace(/[^0-9a-zA-Z]/g, '').toLowerCase();

    const items: UnifiedSearchResult[] = [];

    // 0. Sala de estudio: libros del Tanaj, Avot y parashá, con capítulo opcional («salmo 23»)
    const [, nombreObra, numero] = clean.match(/^(.*?)\s*(\d*)$/) || [];
    if (nombreObra.length >= 3) {
      const alias = nombreObra.replace(/^(salmos?|tehilim)$/, 'salmos');
      for (const libro of [...LIBROS, AVOT].filter((l) => normalizeText(l.nombre).includes(alias)).slice(0, 3)) {
        const cap = capitulo(numero || null, libro.caps);
        items.push({
          id: `sala-${libro.id}`,
          kind: 'sala',
          badge: 'Sala de estudio',
          title: `${libro.nombre} ${cap}`,
          meta: 'Hebreo y español, con Rashí y notas',
          to: libro.id === AVOT.id ? `/sala?modo=avot&cap=${cap}` : `/sala?modo=tanaj&libro=${libro.id}&cap=${cap}`,
        });
      }
      if ('parasha de la semana aliot'.includes(nombreObra)) {
        items.push({ id: 'sala-parasha', kind: 'sala', badge: 'Sala de estudio', title: 'Parashá de la semana', meta: 'Texto completo por aliot', to: '/sala' });
      }
    }

    // 1. Books & Editions (including ISBN & ASIN lookup)
    for (const obra of catalogo) {
      const haystack = normalizeText(
        [
          obra.title,
          obra.subtitle,
          obra.hebrewTitle || '',
          obra.group,
          obra.author,
          ...obra.editions.flatMap((ed) => [ed.label, ed.format, ed.isbn || '', ed.asin || '']),
        ].join(' ')
      );
      const compactIds = obra.editions
        .flatMap((ed) => [ed.isbn || '', ed.asin || ''])
        .map((val) => val.replace(/[^0-9a-zA-Z]/g, '').toLowerCase());

      if (
        haystack.includes(clean) ||
        (digitsOnly.length >= 4 && compactIds.some((id) => id.includes(digitsOnly)))
      ) {
        items.push({
          id: `libro-${obra.slug}`,
          kind: 'libro',
          badge: `Libro · ${obra.group}`,
          title: obra.title,
          meta: `${obra.editions.length} ${obra.editions.length === 1 ? 'edición' : 'ediciones'} · ${obra.subtitle}`,
          to: `/libros/${obra.slug}`,
        });
      }
    }

    // 2. Sidur Guide quick match
    if (GUIDE_KEYWORDS.some((kw) => clean.includes(kw) || kw.includes(clean))) {
      items.push({
        id: 'guia-sidur',
        kind: 'libro',
        badge: 'Guía editorial',
        title: '¿Qué sidur me conviene?',
        meta: 'Compara Beit Tefilá, Menujat HaBrit y elige la edición adecuada',
        to: '/libros/guia',
      });
    }

    // 3. Pesaj Open Reading
    const pesajText = normalizeText(
      fichas.map(([title, body, question]) => `${title} ${body} ${question}`).join(' ')
    );
    if (
      PESAJ_KEYWORDS.some((kw) => clean.includes(kw) || kw.includes(clean)) ||
      pesajText.includes(clean)
    ) {
      items.push({
        id: 'lectura-pesaj',
        kind: 'lectura',
        badge: 'Lectura abierta · Pésaj',
        title: '¿Quién hace la primera pregunta?',
        meta: '5 fichas familiares con fuentes en Sefaria para la noche del Séder',
        to: '/biblioteca/preguntas-de-pesaj',
      });
    }

    // 4. Torá con Rashí (5 Devarim Parashot)
    const rashiGenericMatch = ['rashi', 'devarim', 'deuteronomio', 'alia', 'aliot', 'parasha', 'spotify'].some(
      (kw) => clean.includes(kw) || kw.includes(clean)
    );
    for (const parasha of parashot) {
      const pHaystack = normalizeText(`${parasha.titulo} ${parasha.hebreo} ${parasha.referencia} devarim rashi`);
      if (pHaystack.includes(clean) || (rashiGenericMatch && items.filter((i) => i.kind === 'rashi').length < 5)) {
        items.push({
          id: `rashi-${parasha.titulo}`,
          kind: 'rashi',
          badge: 'Torá con Rashí · Audio',
          title: `Parashat ${parasha.titulo}`,
          meta: `${parasha.referencia} · ${parasha.ids.length} grabaciones en Spotify`,
          to: `/rashi?episodio=${parasha.ids[0]}`,
        });
      }
    }

    // 5. Learning Paths
    for (const path of LEARNING_PATHS) {
      const haystack = normalizeText(
        `${path.title} ${path.subtitle} ${path.description} ${path.audience}`
      );
      if (haystack.includes(clean)) {
        items.push({
          id: `ruta-${path.slug}`,
          kind: 'ruta',
          badge: 'Ruta de estudio',
          title: path.title,
          meta: `${path.level} · ${path.modules.length} módulos · ${path.estimatedTime}`,
          to: `/rutas/${path.slug}`,
        });
      }
    }

    // 6. Shiurim & Library Documents
    for (const shiur of searchCatalog(SHIURIM_DATA, query)) {
      items.push({
        id: `shiur-${shiur.id}`,
        kind: 'shiur',
        badge: shiur.category,
        title: shiur.title,
        meta: `${shiur.level} · ${formatStudyFormats(shiur.format)}`,
        to: `/shiur/${shiur.slug}`,
      });
    }

    // 7. Hebrew Glossary Terms
    for (const term of searchGlossary(HEBREW_GLOSSARY_DATA, query).slice(0, 6)) {
      items.push({
        id: `glosario-${term.id}`,
        kind: 'glosario',
        badge: `Glosario · ${term.category}`,
        title: `${term.transliteration} (${term.hebrew})`,
        meta: term.shortMeaning,
        to: `/parasha-y-glosario?tab=glosario&q=${encodeURIComponent(term.transliteration)}`,
      });
    }

    return items;
  }, [query]);

  const renderIcon = (result: UnifiedSearchResult) => {
    switch (result.kind) {
      case 'sala':
        return <ScrollText className="w-5 h-5" />;
      case 'libro':
        return <BookMarked className="w-5 h-5" />;
      case 'lectura':
        return <ScrollText className="w-5 h-5" />;
      case 'rashi':
        return <Headphones className="w-5 h-5" />;
      case 'ruta':
        return <Compass className="w-5 h-5" />;
      case 'glosario':
        return <Sparkles className="w-5 h-5" />;
      case 'shiur':
      default: {
        const shiur = SHIURIM_DATA.find((s) => `shiur-${s.id}` === result.id);
        if (shiur?.format.includes('video')) return <Play className="w-5 h-5 ml-0.5" />;
        if (shiur?.format.includes('podcast')) return <Headphones className="w-5 h-5" />;
        return <BookOpen className="w-5 h-5" />;
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Buscar en Beit LaAmim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-warmwhite/95 backdrop-blur-xl"
        >
          <div className="max-w-[1000px] w-full mx-auto px-6 lg:px-12 pt-8 md:pt-16 flex flex-col h-full">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="font-serif text-3xl text-navy">Buscar en Beit LaAmim</h2>
                <p className="text-xs text-elegantgray mt-1">
                  Libros, ISBN, sidurim, shiurim, Torá con Rashí, rutas y glosario hebreo
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar buscador"
                className="p-3 bg-navy/5 text-navy hover:bg-navy/10 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative mb-10">
              <label htmlFor="global-search-input" className="sr-only">
                Buscar libros, shiurim, series, Rashí y glosario
              </label>
              <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-navy/40 pointer-events-none" />
              <input
                id="global-search-input"
                ref={inputRef}
                type="search"
                placeholder="Busca sidur, ISBN, Pésaj, Rashí, shiurim o términos hebreos..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-white border border-navy/10 rounded-2xl py-5 pl-16 pr-6 text-lg md:text-2xl font-light text-navy placeholder:text-navy/35 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/10 transition shadow-sm"
              />
            </div>

            <div className="flex-grow overflow-y-auto pb-12 scrollbar-hide">
              {query.trim() !== '' && results.length > 0 && (
                <div className="space-y-4">
                  <p className="text-xs text-elegantgray tabular-nums">
                    {results.length}{' '}
                    {results.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.map((item, i) => (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(i * 0.025, 0.25) }}
                        key={item.id}
                      >
                        <NavLink
                          to={item.to}
                          onClick={onClose}
                          className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-navy/10 hover:border-gold/50 hover:shadow-md transition group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-ivory flex items-center justify-center text-navy shrink-0 group-hover:bg-navy group-hover:text-warmwhite transition-colors">
                            {renderIcon(item)}
                          </div>
                          <div className="flex-grow min-w-0">
                            <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                              {item.badge}
                            </span>
                            <h4 className="font-serif text-xl text-navy font-medium truncate group-hover:text-oro transition-colors">
                              {item.title}
                            </h4>
                            <p className="text-xs text-elegantgray truncate mt-0.5">
                              {item.meta}
                            </p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-navy/25 group-hover:text-oro transition-colors shrink-0" />
                        </NavLink>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {query.trim() !== '' && results.length === 0 && (
                <div className="py-16 text-center space-y-3">
                  <p className="text-2xl font-serif text-navy">
                    No encontramos resultados para «{query}»
                  </p>
                  <p className="text-sm text-elegantgray font-light">
                    Prueba con términos como Sidur, Pésaj, Rashí, Shavuot, Torá Oral o un ISBN.
                  </p>
                </div>
              )}

              {query.trim() === '' && (
                <div className="py-6 space-y-10">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-rotulo text-navy/75 mb-5">
                      Búsquedas sugeridas
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {SUGGESTED_QUERIES.map((term) => (
                        <button
                          type="button"
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-5 py-2.5 rounded-lg bg-ivory border border-navy/10 text-navy text-sm font-medium hover:bg-navy hover:text-warmwhite transition-colors cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-rotulo text-navy/75 mb-5">
                      Accesos rápidos
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <NavLink
                        to="/libros/beit-tefila"
                        onClick={onClose}
                        className="p-4 bg-white rounded-xl border border-navy/10 hover:border-gold/50 transition flex items-center justify-between gap-4 group"
                      >
                        <div className="min-w-0">
                          <p className="text-rotulo uppercase tracking-rotulo font-bold text-oro">
                            Editorial · Liturgia
                          </p>
                          <p className="font-serif text-lg text-navy truncate group-hover:text-oro transition-colors">
                            Sidur Beit Tefilá
                          </p>
                          <p className="text-xs text-elegantgray mt-0.5">
                            Catálogo de ediciones y muestra interior RTL
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-navy/30 group-hover:text-oro shrink-0" />
                      </NavLink>

                      <NavLink
                        to="/rashi"
                        onClick={onClose}
                        className="p-4 bg-white rounded-xl border border-navy/10 hover:border-gold/50 transition flex items-center justify-between gap-4 group"
                      >
                        <div className="min-w-0">
                          <p className="text-rotulo uppercase tracking-rotulo font-bold text-oro">
                            Audio en Spotify
                          </p>
                          <p className="font-serif text-lg text-navy truncate group-hover:text-oro transition-colors">
                            Torá con Rashí · Devarim
                          </p>
                          <p className="text-xs text-elegantgray mt-0.5">
                            5 parashot y 39 aliot comentadas paso a paso
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-navy/30 group-hover:text-oro shrink-0" />
                      </NavLink>

                      <NavLink
                        to="/biblioteca/preguntas-de-pesaj"
                        onClick={onClose}
                        className="p-4 bg-white rounded-xl border border-navy/10 hover:border-gold/50 transition flex items-center justify-between gap-4 group"
                      >
                        <div className="min-w-0">
                          <p className="text-rotulo uppercase tracking-rotulo font-bold text-oro">
                            Lectura abierta · Pésaj
                          </p>
                          <p className="font-serif text-lg text-navy truncate group-hover:text-oro transition-colors">
                            ¿Quién hace la primera pregunta?
                          </p>
                          <p className="text-xs text-elegantgray mt-0.5">
                            Cinco fichas familiares con fuentes en Sefaria
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-navy/30 group-hover:text-oro shrink-0" />
                      </NavLink>

                      <NavLink
                        to={`/shiur/${SHIURIM_DATA[0].slug}`}
                        onClick={onClose}
                        className="p-4 bg-white rounded-xl border border-navy/10 hover:border-gold/50 transition flex items-center justify-between gap-4 group"
                      >
                        <div className="min-w-0">
                          <p className="text-rotulo uppercase tracking-rotulo font-bold text-oro">
                            Shiur destacado
                          </p>
                          <p className="font-serif text-lg text-navy truncate group-hover:text-oro transition-colors">
                            {SHIURIM_DATA[0].title}
                          </p>
                          <p className="text-xs text-elegantgray mt-0.5">
                            {SHIURIM_DATA[0].category} · {SHIURIM_DATA[0].duration}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-navy/30 group-hover:text-oro shrink-0" />
                      </NavLink>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
