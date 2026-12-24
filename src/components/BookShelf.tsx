import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { catalogo } from '../data';
import BookCover from './BookCover';

const SHELF_ORDER = [
  'beit-tefila',
  'pesaj',
  'menujat-habrit',
  'kol-shofar',
  'la-corona-de-shabuot',
  'sukkot',
  'de-har-sinai-a-ierushalaim',
  'seis-consejos',
];

export default function BookShelf() {
  const listRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState<[boolean, boolean]>([true, false]);

  const books = SHELF_ORDER.map((slug) => catalogo.find((b) => b.slug === slug)).filter(
    (b): b is (typeof catalogo)[number] => Boolean(b)
  );

  const move = (direction: -1 | 1) => {
    const el = listRef.current;
    if (!el || el.children.length < 2) return;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement;
    const step = Math.max(240, second.offsetLeft - first.offsetLeft);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: step * direction, behavior: reduced ? 'instant' : 'smooth' });
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const update = () => {
      setEdges([el.scrollLeft < 3, el.scrollLeft + el.clientWidth >= el.scrollWidth - 3]);
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  return (
    <section
      aria-labelledby="publicaciones-estante"
      className="py-24 md:py-28 bg-ivory border-t border-navy/10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-rotulo tracking-rotulo uppercase text-oro font-bold block">
              Nuestras publicaciones
            </span>
            <h2
              id="publicaciones-estante"
              className="font-serif text-4xl sm:text-5xl md:text-6xl text-navy tracking-tight leading-[1.04]"
            >
              Libros para estudiar y vivir la tradición.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={edges[0]}
              onClick={() => move(-1)}
              aria-label="Libros anteriores"
              className="w-11 h-11 rounded-full border border-navy/15 bg-warmwhite text-navy hover:border-gold hover:text-oro disabled:opacity-35 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={edges[1]}
              onClick={() => move(1)}
              aria-label="Libros siguientes"
              className="w-11 h-11 rounded-full border border-navy/15 bg-warmwhite text-navy hover:border-gold hover:text-oro disabled:opacity-35 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={listRef}
          className="flex overflow-x-auto gap-6 md:gap-8 pb-6 pt-2 scrollbar-hide snap-x"
        >
          {books.map((obra) => (
            <NavLink
              key={obra.slug}
              to={`/libros/${obra.slug}`}
              className="group flex-none w-[190px] sm:w-[215px] md:w-[235px] snap-start flex flex-col space-y-4"
            >
              <div className="transition-transform duration-500 group-hover:-translate-y-1.5">
                <BookCover obra={obra} compact />
              </div>
              <div className="space-y-1">
                <span className="text-rotulo uppercase tracking-rotulo text-oro font-bold block">
                  {obra.group}
                </span>
                <h3 className="font-serif text-xl text-navy leading-snug group-hover:text-oro transition-colors">
                  {obra.title}
                </h3>
              </div>
            </NavLink>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-8">
          <p className="text-sm text-elegantgray font-light max-w-xl">
            Sidurim bilingües, estudios de festividades y publicaciones editoriales de Beit LaAmim y Or LaAmim.
          </p>
          <NavLink
            to="/libros"
            className="inline-flex items-center gap-2.5 bg-navy text-warmwhite px-8 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
          >
            Explorar el catálogo <ArrowRight className="w-3.5 h-3.5" />
          </NavLink>
        </div>
      </div>
    </section>
  );
}
