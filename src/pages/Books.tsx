import { SITIO } from '../utils/sitio';
import { useState } from 'react';
import { NavLink, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Search, X } from 'lucide-react';
import { catalogo, fichas, type BookPublication } from '../data';
import { SEO } from '../components/SEO';
import BookCover from '../components/BookCover';
import { SidurInteriorPreview } from '../components/SidurSampleViewer';
import { KINDLE_SAMPLE_URL } from '../utils/folios';
import { normalizeText } from '../utils/catalog';

const BOOK_HERO_IMAGES: Record<string, string> = {
  'beit-tefila': '/vissual-assets/images/hebrew_text_macro.webp',
  'menujat-habrit': '/vissual-assets/images/study_table_books.webp',
  pesaj: '/vissual-assets/images/water_golden_reflection.webp',
  'kol-shofar': '/vissual-assets/images/abstract_light_blur.webp',
  sukkot: '/vissual-assets/images/architecture_tree_shadows.webp',
  'de-har-sinai-a-ierushalaim': '/vissual-assets/images/clouds_golden_sky.webp',
  'la-corona-de-shabuot': '/vissual-assets/images/warm_library_interior.webp',
  'seis-consejos': '/vissual-assets/images/hero_beit_midrash.webp',
};

const SECTIONS = ['Todos', 'Liturgia', 'Festividades', 'Estudio'] as const;

const EDITORIAL_NOTES: Record<string, string> = {
  'beit-tefila':
    'La edición integral acompaña los días de semana, Shabat y las festividades. Para elegir por partes, el primer tomo reúne los días de semana y Shabat; el segundo cubre las festividades, el ciclo de la vida y las lecturas.',
  'menujat-habrit':
    'Desde el recibimiento de Shabat hasta la Havdalá, las indicaciones distinguen los momentos de oración en casa y en comunidad. El texto hebreo se presenta junto con una guía de pronunciación y la traducción al español.',
};

const PESAJ_SEFARIA_LINKS: Record<number, string> = {
  1: 'https://www.sefaria.org/Exodus.12.26-27',
  2: 'https://www.sefaria.org/Mishnah_Pesachim.10.4',
  3: 'https://www.sefaria.org/Mishneh_Torah%2C_Leavened_and_Unleavened_Bread.7.3',
};

export function getBookType(obra: BookPublication): string {
  if (obra.group !== 'Festividades') return obra.group;
  return ['kol-shofar', 'sukkot'].includes(obra.slug) ? 'Folleto' : 'Libro';
}

function BookCard({ obra }: { obra: BookPublication }) {
  const isLiturgia = obra.group === 'Liturgia';
  const kind = getBookType(obra);

  return (
    <article className="group flex flex-col space-y-4">
      <NavLink to={`/libros/${obra.slug}`} className="block space-y-4 flex-grow">
        <div className="transition-transform duration-500 group-hover:-translate-y-1.5">
          <BookCover obra={obra} compact />
        </div>
        <div className="space-y-2">
          <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
            {obra.group}
            {obra.group === 'Festividades' ? ` · ${kind}` : ''}
          </span>
          <h2 className="font-serif text-2xl sm:text-[1.65rem] text-navy leading-snug group-hover:text-oro transition-colors">
            {obra.title}
          </h2>
          <p className="text-sm text-elegantgray font-light leading-relaxed line-clamp-2">
            {obra.subtitle}
          </p>
        </div>
      </NavLink>

      <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-navy/10 text-rotulo font-bold uppercase tracking-rotulo">
        {isLiturgia && (
          <NavLink
            to={`/libros/${obra.slug}/muestra`}
            className="text-oro hover:text-navy transition-colors inline-flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" /> Hojear
          </NavLink>
        )}
        <NavLink
          to={`/libros/${obra.slug}`}
          className="text-navy hover:text-oro transition-colors inline-flex items-center gap-1"
        >
          Ver ediciones <ArrowRight className="w-3 h-3" />
        </NavLink>
      </div>
    </article>
  );
}

function EditionComparator({ obra }: { obra: BookPublication }) {
  const [indices, setIndices] = useState<[number, number]>([
    0,
    obra.editions.length > 1 ? 1 : 0,
  ]);
  const [onlyDiffs, setOnlyDiffs] = useState(false);

  const options = obra.editions.map((ed, i) => {
    const parts = ed.label.split(' · ');
    const tomo = parts[0].startsWith('Tomo') ? parts[0] : '';
    const enc = parts.find((p) => /Tapa|Kindle/.test(p)) || ed.format;
    const color = parts.find((p) => /Color|Blanco/.test(p)) || '';
    const apertura =
      parts.find((p) => p.startsWith('Apertura'))?.replace('Apertura de ', '') || '';
    const shortLabel =
      tomo ||
      (obra.slug === 'beit-tefila'
        ? `${enc === 'Kindle' ? 'Kindle' : 'Integral'} · ${color.includes('Blanco') ? 'B/N' : 'Color'}`
        : enc);
    const uso = tomo
      ? ed.detail || ''
      : enc === 'Kindle'
        ? 'Lectura digital en Kindle o en la app'
        : enc === 'Tapa dura'
          ? 'Encuadernación rígida'
          : obra.slug === 'beit-tefila'
            ? 'Todo el año en un volumen'
            : obra.slug === 'menujat-habrit'
              ? 'Shabat en casa y en comunidad'
              : 'Edición impresa de cubierta flexible';

    return {
      ed,
      i,
      shortLabel,
      rows: [uso, enc, color, apertura, ed.isbn || '', ed.asin || '', ed.status],
    };
  });

  const pair = indices.map((idx) => options[idx] || options[0]);

  const selectColumn = (optionIndex: number, columnIndex: number) => {
    setIndices(([first, second]) => {
      if (columnIndex === 0) {
        return optionIndex === second ? [second, first] : [optionIndex, second];
      }
      return optionIndex === first ? [second, first] : [first, optionIndex];
    });
  };

  const rowLabels = ['Contenido y uso', 'Formato', 'Interior', 'Apertura', 'ISBN', 'ASIN', 'Estado'];

  return (
    <section
      id="ediciones"
      className="scroll-mt-28 bg-white border border-navy/10 rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-navy/10 pb-6">
        <div className="space-y-2">
          <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
            Una obra, varias ediciones
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy">Comparar ediciones</h2>
          <p className="text-sm text-elegantgray font-light">
            {options.length > 2
              ? 'Selecciona una edición en cada columna para comparar sus características.'
              : 'Consulta las diferencias entre ambos formatos disponibles.'}
          </p>
        </div>

        <label className="inline-flex items-center gap-2.5 text-xs uppercase tracking-rotulo font-semibold text-navy cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyDiffs}
            onChange={(e) => setOnlyDiffs(e.target.checked)}
            className="w-4 h-4 accent-navy cursor-pointer"
          />
          Solo diferencias
        </label>
      </div>

      {/* Two Column Visual Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {pair.map((selected, colIdx) => (
          <div
            key={colIdx}
            className="bg-ivory/65 border border-navy/10 rounded-2xl p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-start gap-5">
              <div className="w-24 sm:w-28 shrink-0">
                <BookCover obra={obra} indice={selected.i} ampliable compact />
              </div>
              <div className="space-y-2 min-w-0">
                <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                  Edición 0{colIdx + 1}
                </span>
                <h3 className="font-serif text-2xl text-navy leading-snug">
                  {selected.shortLabel}
                </h3>
                <p className="text-xs text-elegantgray font-light leading-relaxed">
                  {selected.ed.label}
                </p>
              </div>
            </div>

            {options.length > 2 && (
              <div
                role="group"
                aria-label={`Elegir edición ${colIdx + 1}`}
                className="flex flex-wrap gap-2 pt-2 border-t border-navy/10"
              >
                {options.map((op) => (
                  <button
                    type="button"
                    key={op.i}
                    aria-pressed={op.i === selected.i}
                    onClick={() => selectColumn(op.i, colIdx)}
                    className={`px-3 py-1.5 text-rotulo uppercase tracking-rotulo font-bold border transition-colors cursor-pointer ${
                      op.i === selected.i
                        ? 'bg-navy text-warmwhite border-navy'
                        : 'bg-warmwhite text-navy/75 border-navy/15 hover:border-gold hover:text-navy'
                    }`}
                  >
                    {op.shortLabel}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Comparison Rows */}
      <dl aria-live="polite" className="divide-y divide-navy/10 border-y border-navy/10">
        {rowLabels.map((label, rIdx) => {
          const values = pair.map((item) => item.rows[rIdx]);
          if (!values.some(Boolean) || (onlyDiffs && values[0] === values[1])) {
            return null;
          }
          const isCode = label === 'ISBN' || label === 'ASIN';
          return (
            <div
              key={label}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-4 items-baseline"
            >
              <dt className="sm:col-span-3 text-rotulo uppercase tracking-rotulo font-bold text-oro">
                {label}
              </dt>
              {values.map((val, cIdx) => (
                <dd
                  key={cIdx}
                  className={`sm:col-span-4 text-sm text-navy/90 ${
                    isCode ? 'font-mono tabular-nums text-xs' : 'font-light'
                  }`}
                >
                  {val || (isCode ? '—' : 'Sin especificar')}
                </dd>
              ))}
            </div>
          );
        })}
      </dl>

      {/* Store Actions — strict rule: only render Amazon button if ASIN exists AND status is En línea */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {pair.map(({ ed }, colIdx) =>
          ed.asin && ed.status === 'En línea' ? (
            <a
              key={colIdx}
              href={`https://www.amazon.com.mx/dp/${ed.asin}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-navy text-warmwhite px-6 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
            >
              Ver en Amazon <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <div
              key={colIdx}
              className="inline-flex items-center justify-center px-6 py-4 border border-navy/15 bg-ivory/70 text-xs text-elegantgray font-light text-center"
            >
              Disponibilidad por confirmar ({ed.status})
            </div>
          )
        )}
      </div>

      {pair.some((p) => p.ed.asin === 'B0HWTXYLQM') && (
        <div className="text-center pt-1">
          <a
            href={KINDLE_SAMPLE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-navy underline underline-offset-4 hover:text-oro transition-colors"
          >
            Leer la muestra Kindle en blanco y negro <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      <p className="text-xs text-center text-elegantgray font-light">
        Consulta el precio y la disponibilidad de cada edición en Amazon México.
      </p>
    </section>
  );
}

function PesajFamilyReading() {
  return (
    <article className="max-w-3xl mx-auto space-y-10">
      <NavLink
        to="/biblioteca"
        className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-elegantgray hover:text-navy transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Volver a Biblioteca
      </NavLink>

      <div className="divide-y divide-navy/15 border-t border-navy/15">
        {fichas.map(([title, body, question], idx) => (
          <section key={title} className="py-10 sm:py-12 space-y-5">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro font-mono tabular-nums block">
              0{idx + 1} / 05
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy leading-tight">{title}</h2>
            <p className="text-base sm:text-lg leading-[1.85] text-navy/85 font-light">{body}</p>
            {PESAJ_SEFARIA_LINKS[idx] && (
              <a
                href={PESAJ_SEFARIA_LINKS[idx]}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-rotulo text-navy hover:text-oro underline underline-offset-4 transition-colors"
              >
                Consultar la fuente en Sefaria <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <blockquote className="mt-6 border-l-2 border-gold pl-6 py-1 font-serif text-2xl sm:text-3xl italic text-navy leading-snug">
              {question}
            </blockquote>
          </section>
        ))}
      </div>

      <div className="bg-ivory/80 border border-navy/10 rounded-2xl p-6 sm:p-8 space-y-5">
        <p className="text-sm text-elegantgray font-light leading-relaxed">
          Las fichas 2 a 4 presentan paráfrasis de las fuentes clásicas. La escena inicial y la conversación final son actividades editoriales de Beit LaAmim para preparar el Séder en familia.
        </p>
        <NavLink
          to="/libros/pesaj"
          className="inline-flex items-center gap-2.5 bg-navy text-warmwhite px-7 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
        >
          Conocer el libro de Pésaj <ArrowRight className="w-4 h-4" />
        </NavLink>
      </div>
    </article>
  );
}

function BooksCatalogGrid({ isGuide }: { isGuide: boolean }) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const themeParam = params.get('tema') || '';
  const activeFilter = (SECTIONS as readonly string[]).includes(themeParam)
    ? themeParam
    : 'Todos';
  const subType = params.get('tipo') || 'Todos';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === 'tema' && value !== 'Festividades') {
      next.delete('tipo');
    }
    setParams(next, { replace: true });
  };

  const filteredBooks = catalogo.filter((obra) => {
    if (isGuide) return obra.group === 'Liturgia';
    if (activeFilter !== 'Todos' && obra.group !== activeFilter) return false;
    if (
      activeFilter === 'Festividades' &&
      ['Folleto', 'Libro'].includes(subType) &&
      subType !== getBookType(obra)
    ) {
      return false;
    }

    const qNorm = normalizeText(query);
    if (!qNorm) return true;

    const haystack = normalizeText(
      [
        obra.title,
        obra.subtitle,
        obra.author,
        obra.group,
        getBookType(obra),
        obra.slug === 'la-corona-de-shabuot' ? 'Keter Shavuot Shabuot' : '',
        ...obra.editions.map((e) => [e.isbn || '', e.asin || '', e.label].join(' ')),
      ].join(' ')
    );
    return qNorm.split(/\s+/).every((token) => haystack.includes(token));
  });

  return (
    <div className="space-y-10">
      {isGuide ? (
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <NavLink
            to="/libros"
            className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:text-navy transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Todos los libros
          </NavLink>
          <p className="font-serif text-2xl sm:text-3xl leading-snug text-navy">
            Para la oración de todo el año, consulta <em>Sidur Beit Tefilá</em>. Si buscas un sidur dedicado a Shabat, revisa el enfoque de <em>Sidur Menujat Habrit</em> y compáralo con el de tu comunidad.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-navy/15 pb-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2" role="tablist" aria-label="Filtrar libros por área">
              {SECTIONS.map((sec) => (
                <button
                  type="button"
                  key={sec}
                  role="tab"
                  aria-selected={sec === activeFilter}
                  onClick={() => updateParam('tema', sec === 'Todos' ? '' : sec)}
                  className={`py-2.5 text-rotulo uppercase font-bold tracking-rotulo border-b-2 transition-colors cursor-pointer ${
                    sec === activeFilter
                      ? 'text-navy border-gold'
                      : 'border-transparent text-elegantgray hover:text-navy'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-elegantgray absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Buscar libros por título, tema o ISBN"
                placeholder="Título, tema o ISBN..."
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-navy/15 rounded-xl text-sm text-navy placeholder:text-elegantgray/70 focus:outline-none focus:border-gold"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-elegantgray hover:text-navy cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {activeFilter === 'Festividades' && (
            <div className="flex items-center gap-2.5 flex-wrap" role="group" aria-label="Tipo de publicación de Festividades">
              <span className="text-rotulo uppercase tracking-rotulo text-elegantgray font-semibold mr-1">
                Formato:
              </span>
              {(['Todos', 'Libro', 'Folleto'] as const).map((t) => (
                <button
                  type="button"
                  key={t}
                  aria-pressed={subType === t}
                  onClick={() => updateParam('tipo', t === 'Todos' ? '' : t)}
                  className={`px-4 py-1.5 text-rotulo uppercase tracking-rotulo font-bold border transition-colors cursor-pointer ${
                    subType === t
                      ? 'bg-navy text-warmwhite border-navy'
                      : 'bg-white text-navy/75 border-navy/15 hover:border-gold'
                  }`}
                >
                  {t === 'Todos' ? 'Todos' : `${t}s`}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {filteredBooks.length > 0 ? (
        <div
          className={`grid gap-x-6 md:gap-x-9 gap-y-12 ${
            isGuide
              ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
              : 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {filteredBooks.map((obra) => (
            <div key={obra.slug}>
              <BookCard obra={obra} />
            </div>
          ))}
        </div>
      ) : (
        <div role="status" className="py-16 px-6 text-center bg-ivory/70 border border-navy/10 rounded-2xl space-y-4">
          <p className="font-serif text-2xl text-navy">No encontramos obras con esos filtros.</p>
          <button
            type="button"
            onClick={() => setParams({}, { replace: true })}
            className="bg-navy text-warmwhite px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
          >
            Ver todo el catálogo
          </button>
        </div>
      )}

      {!isGuide && (
        <div className="pt-8 border-t border-navy/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
              Guía de liturgia
            </span>
            <NavLink
              to="/libros/guia"
              className="font-serif text-3xl sm:text-4xl text-navy hover:text-oro transition-colors inline-flex items-center gap-3"
            >
              ¿Qué sidur me conviene? <ArrowRight className="w-5 h-5 text-oro" />
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Books() {
  const { slug } = useParams<{ slug?: string }>();
  const { pathname } = useLocation();

  const isPesajReading = pathname.replace(/\/+$/, '') === '/biblioteca/preguntas-de-pesaj';
  const isGuide = slug === 'guia';
  const book = slug ? catalogo.find((b) => b.slug === slug) : undefined;

  const pageTitle = isPesajReading
    ? '¿Quién hace la primera pregunta?'
    : isGuide
      ? '¿Qué sidur me conviene?'
      : book?.title || (slug ? 'Obra no encontrada' : 'Libros');

  const pageDesc = isPesajReading
    ? 'Cinco fichas para conversar antes del Séder. Lean una por turno.'
    : isGuide
      ? 'Una guía para elegir sidur según la ocasión y la tradición de tu comunidad.'
      : book?.subtitle ||
        (slug
          ? 'Regresa al catálogo para explorar nuestras publicaciones.'
          : 'Liturgia, festividades y pensamiento judío en español.');

  const heroImage = isPesajReading
    ? '/vissual-assets/images/water_golden_reflection.webp'
    : isGuide
      ? '/vissual-assets/images/study_table_books.webp'
      : book
        ? BOOK_HERO_IMAGES[book.slug] || '/vissual-assets/images/warm_library_interior.webp'
        : '/vissual-assets/images/warm_library_interior.webp';

  const bookSchema = book
    ? JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Book',
        name: book.title,
        author: { '@type': 'Organization', name: book.author },
        description: book.subtitle,
        inLanguage: 'es',
        url: `${SITIO}/libros/${book.slug}`,
      })
    : undefined;

  return (
    <div className="w-full flex-grow flex flex-col bg-warmwhite text-navy font-sans">
      <SEO
        title={pageTitle}
        description={pageDesc}
        canonical={pathname}
        image={heroImage}
        robots={slug && !book && !isGuide ? 'noindex, nofollow' : undefined}
        schema={bookSchema}
      />

      {/* Hero Header */}
      {book ? (
        <section className="superficie-oscura relative pt-36 pb-20 md:pt-40 md:pb-24 bg-charcoal text-warmwhite overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src={heroImage} alt="" className="w-full h-full object-cover opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/75 to-navy/90" />
          </div>

          <div className="relative z-10 max-w-[1100px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-4 max-w-[260px] mx-auto md:mx-0 w-full">
              <BookCover obra={book} ampliable />
            </div>

            <div className="md:col-span-8 space-y-5 text-center md:text-left">
              <NavLink
                to="/libros"
                className="inline-block text-rotulo font-bold uppercase tracking-rotulo text-oro hover:underline"
              >
                Libros / {book.group}
                {book.group === 'Festividades' ? ` · ${getBookType(book)}` : ''}
              </NavLink>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-warmwhite">
                {book.title}
              </h1>

              <p className="text-base sm:text-lg text-warmwhite/85 font-light leading-relaxed max-w-2xl">
                {book.subtitle}
              </p>

              <p className="text-xs uppercase tracking-rotulo text-sand/85">
                Sello editorial: {book.author} · {book.editions.length}{' '}
                {book.editions.length === 1 ? 'edición' : 'ediciones'}
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 pt-3">
                {book.group === 'Liturgia' && (
                  <NavLink
                    to={`/libros/${book.slug}/muestra`}
                    className="inline-flex items-center gap-2 bg-warmwhite text-navy px-7 py-3.5 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold transition-colors"
                  >
                    <BookOpen className="w-4 h-4" /> Hojear muestra
                  </NavLink>
                )}
                <a
                  href="#ediciones"
                  className="inline-flex items-center gap-2 border border-warmwhite/35 text-warmwhite px-7 py-3.5 text-rotulo font-bold uppercase tracking-rotulo hover:bg-warmwhite/10 transition-colors"
                >
                  Comparar ediciones
                </a>
              </div>

              {book.slug === 'beit-tefila' && (
                <div className="pt-1">
                  <a
                    href={KINDLE_SAMPLE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-sand hover:text-oro underline underline-offset-4 transition-colors"
                  >
                    Muestra oficial en Kindle · Blanco y negro <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="relative pt-40 pb-24 bg-charcoal text-warmwhite overflow-hidden flex items-center justify-center min-h-[46vh] px-6 text-center">
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-charcoal/50 to-navy/75" />
          <div className="relative z-10 max-w-4xl space-y-5">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              {isPesajReading
                ? 'Pésaj · Lectura en familia · 6 minutos'
                : 'Beit LaAmim · Catálogo editorial'}
            </span>
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight text-warmwhite drop-shadow-md">
              {pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-warmwhite/85 font-light max-w-2xl mx-auto leading-relaxed">
              {pageDesc}
            </p>
          </div>
        </section>
      )}

      {/* Main Content Body */}
      <div className="max-w-[1320px] w-full mx-auto px-6 lg:px-12 py-14 md:py-20 space-y-14">
        {isPesajReading ? (
          <PesajFamilyReading />
        ) : book ? (
          <div key={book.slug} className="max-w-5xl mx-auto space-y-12">
            <NavLink
              to="/libros"
              className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:text-navy transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Volver al catálogo
            </NavLink>

            {EDITORIAL_NOTES[book.slug] && (
              <p className="font-serif text-2xl sm:text-3xl md:text-[2.1rem] leading-snug text-navy max-w-4xl">
                {EDITORIAL_NOTES[book.slug]}
              </p>
            )}

            {book.group === 'Liturgia' && (
              <div>
                <NavLink
                  to="/libros/guia"
                  className="inline-flex items-center text-sm font-medium text-navy hover:text-oro underline underline-offset-4 transition-colors"
                >
                  ¿Qué sidur me conviene? →
                </NavLink>
              </div>
            )}

            {book.group === 'Liturgia' && <SidurInteriorPreview slug={book.slug} />}

            <EditionComparator obra={book} />

            <div className="pt-8 border-t border-navy/15 flex flex-wrap gap-6 justify-between text-sm">
              <NavLink
                to="/libros"
                className="inline-flex items-center text-navy hover:text-oro underline underline-offset-4 transition-colors"
              >
                Ver todas las publicaciones
              </NavLink>
              <NavLink
                to="/contacto"
                className="inline-flex items-center text-navy hover:text-oro underline underline-offset-4 transition-colors"
              >
                Consultar una edición o reportar una errata
              </NavLink>
            </div>
          </div>
        ) : !slug || isGuide ? (
          <BooksCatalogGrid isGuide={isGuide} />
        ) : (
          <div className="text-center py-12 space-y-5">
            <p className="text-elegantgray font-light">
              No encontramos esa obra en nuestro catálogo editorial.
            </p>
            <NavLink
              to="/libros"
              className="inline-flex items-center gap-2 bg-navy text-warmwhite px-8 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
            >
              Ver el catálogo
            </NavLink>
          </div>
        )}

        {/* Pesaj Open Family Study Callout */}
        {!isPesajReading && (!slug || slug === 'pesaj') && (
          <NavLink
            to="/biblioteca/preguntas-de-pesaj"
            className="block border-t border-navy/15 pt-10 group"
          >
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              Lectura abierta · Pésaj
            </span>
            <p className="font-serif text-3xl sm:text-4xl text-navy mt-3 group-hover:text-oro transition-colors inline-flex items-center gap-3">
              ¿Quién hace la primera pregunta? <ArrowRight className="w-5 h-5 text-oro" />
            </p>
            <p className="text-sm text-elegantgray font-light mt-2 max-w-2xl">
              Cinco fichas breves con fuentes en Sefaria para despertar preguntas antes de la noche del Séder.
            </p>
          </NavLink>
        )}
      </div>
    </div>
  );
}
