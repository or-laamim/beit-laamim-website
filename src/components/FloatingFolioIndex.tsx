import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Hash,
  List,
  Search,
  X,
} from 'lucide-react';
import { getActiveChapter, type FolioChapter } from '../utils/folios';
import { normalizeSearchQuery } from '../utils/searchHighlight';
import HighlightText from './HighlightText';

export interface FloatingFolioIndexProps {
  /** Title of the document or Sidur */
  title: string;
  /** Structured chapter/section list */
  chapters: FolioChapter[];
  /** Currently visible pages (1 or 2 folio numbers) */
  visiblePages: number[];
  /** Total folio count */
  total: number;
  /** Optional saved bookmark page (0 if unset) */
  bookmark?: number;
  /** Controlled open state (optional; falls back to internal state) */
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
  /** Jump callback when the reader picks a chapter or folio number */
  onJumpToPage: (page: number) => void;
  /** True for RTL Hebrew books (Sidurim) */
  rtl?: boolean;
  /** Compact split-screen layout */
  compact?: boolean;
}

/**
 * Floating museum-editorial chapter & folio index anchored cleanly in the
 * bottom corner of the PDF/Sidur stage. Displays the active chapter at a glance
 * when collapsed and opens an interactive chapter directory + direct folio
 * page jump grid without obscuring reading controls.
 */
export default function FloatingFolioIndex({
  title,
  chapters,
  visiblePages,
  total,
  bookmark = 0,
  open: controlledOpen,
  onOpenChange,
  onJumpToPage,
  rtl = false,
  compact = false,
}: FloatingFolioIndexProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  const [tab, setTab] = useState<'chapters' | 'pages'>(
    chapters.length > 0 ? 'chapters' : 'pages'
  );
  const [filter, setFilter] = useState('');
  const [directPage, setDirectPage] = useState('');

  useEffect(() => {
    if (chapters.length === 0 && tab === 'chapters') {
      setTab('pages');
    }
  }, [chapters.length, tab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const activeChapter = useMemo(
    () => getActiveChapter(chapters, visiblePages),
    [chapters, visiblePages]
  );

  const filteredChapters = useMemo(() => {
    const clean = normalizeSearchQuery(filter);
    if (!clean) return chapters;
    return chapters.filter((ch) => {
      const hay = normalizeSearchQuery(
        `${ch.code} ${ch.title} ${ch.subtitle || ''} p.${ch.page} ${ch.page}`
      );
      return hay.includes(clean);
    });
  }, [chapters, filter]);

  const allPages = useMemo(
    () => Array.from({ length: total }, (_, idx) => idx + 1),
    [total]
  );

  const handleDirectJump = (e: FormEvent) => {
    e.preventDefault();
    const parsed = Number(directPage.trim());
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= total) {
      onJumpToPage(parsed);
      setDirectPage('');
      setOpen(false);
    }
  };

  const currentRangeLabel =
    visiblePages.length === 2
      ? `pp. ${visiblePages[0]}–${visiblePages[1]}`
      : `p. ${visiblePages[0] || 1}`;

  return (
    <div
      data-testid="floating-folio-index"
      className={`fixed sm:absolute z-30 bottom-4 ${
        rtl ? 'left-4 sm:left-5' : 'right-4 sm:right-5'
      } flex flex-col ${rtl ? 'items-start' : 'items-end'} pointer-events-none max-w-[calc(100vw-2rem)]`}
    >
      {/* Expanded Floating Chapter & Page Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label={`Índice flotante de ${title}`}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-auto mb-2.5 w-[min(370px,calc(100vw-2rem))] ${
              compact ? 'max-h-[54vh]' : 'max-h-[62vh]'
            } bg-warmwhite text-navy border border-navy/18 rounded-2xl shadow-[0_22px_50px_-14px_rgba(16,36,58,0.42)] flex flex-col overflow-hidden`}
          >
            {/* Panel Header */}
            <div className="flex items-start justify-between gap-3 px-4 pt-3.5 pb-3 bg-navy text-warmwhite border-b border-white/10">
              <div className="min-w-0">
                <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                  Índice del Beit Midrash
                </span>
                <p className="font-serif text-base sm:text-lg leading-snug truncate mt-0.5">
                  {title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar índice flotante"
                className="p-1.5 rounded-lg text-warmwhite/75 hover:text-oro hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Panel Tabs: Capítulos / Ir a página */}
            <div
              role="tablist"
              aria-label="Modo de navegación del índice flotante"
              className="flex items-center gap-1 p-2 bg-ivory/75 border-b border-navy/10"
            >
              {chapters.length > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'chapters'}
                  onClick={() => setTab('chapters')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${
                    tab === 'chapters'
                      ? 'bg-navy text-warmwhite'
                      : 'text-navy/70 hover:text-navy'
                  }`}
                >
                  <List className="w-3.5 h-3.5" /> Capítulos ({chapters.length})
                </button>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'pages'}
                onClick={() => setTab('pages')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${
                  tab === 'pages'
                    ? 'bg-navy text-warmwhite'
                    : 'text-navy/70 hover:text-navy'
                }`}
              >
                <Hash className="w-3.5 h-3.5" /> Páginas ({total})
              </button>
            </div>

            {/* Bookmark Quick Shortcut */}
            {bookmark > 0 && (
              <div className="px-3 pt-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onJumpToPage(bookmark);
                    setOpen(false);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-ivory border border-gold/45 hover:border-gold text-xs font-semibold text-navy transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-oro fill-gold" />
                    Volver a mi separador
                  </span>
                  <span className="font-mono text-oro tabular-nums">p. {bookmark}</span>
                </button>
              </div>
            )}

            {/* Tab Content */}
            {tab === 'chapters' && chapters.length > 0 ? (
              <div className="flex flex-col min-h-0 flex-1">
                {chapters.length >= 6 && (
                  <div className="px-3 pt-2.5 pb-1.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-elegantgray absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        placeholder="Filtrar capítulos o temas..."
                        aria-label="Filtrar capítulos del índice flotante"
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-navy/15 rounded-lg text-xs text-navy focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                )}

                <nav
                  aria-label="Lista de capítulos"
                  className="overflow-y-auto px-3 py-2 space-y-1.5 flex-1"
                >
                  {filteredChapters.length === 0 ? (
                    <p className="text-xs text-elegantgray text-center py-6">
                      Sin capítulos que coincidan con «{filter}».
                    </p>
                  ) : (
                    filteredChapters.map((ch) => {
                      const isCurrent = activeChapter?.id === ch.id;
                      return (
                        <button
                          type="button"
                          key={ch.id}
                          onClick={() => {
                            onJumpToPage(ch.page);
                            setOpen(false);
                          }}
                          aria-current={isCurrent ? 'location' : undefined}
                          className={`w-full text-left px-3 py-2.5 rounded-xl border transition cursor-pointer flex items-start justify-between gap-2.5 ${
                            isCurrent
                              ? 'bg-navy text-warmwhite border-navy shadow-sm'
                              : 'bg-white border-navy/10 text-navy hover:border-gold/60 hover:bg-ivory/50'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`font-mono text-rotulo font-bold pt-0.5 tabular-nums shrink-0 w-5 ${
                                isCurrent ? 'text-oro' : 'text-oro/90'
                              }`}
                            >
                              {ch.code}
                            </span>
                            <div className="min-w-0">
                              <p className="font-serif text-[0.98rem] leading-snug">
                                <HighlightText text={ch.title} query={filter} />
                              </p>
                              {ch.subtitle && (
                                <p
                                  className={`text-rotulo leading-snug mt-0.5 truncate ${
                                    isCurrent ? 'text-sand/85' : 'text-elegantgray'
                                  }`}
                                >
                                  <HighlightText text={ch.subtitle} query={filter} />
                                </p>
                              )}
                            </div>
                          </div>
                          <span
                            className={`font-mono text-rotulo font-semibold tabular-nums shrink-0 pt-0.5 ${
                              isCurrent ? 'text-oro' : 'text-navy/75'
                            }`}
                          >
                            p. {ch.page}
                          </span>
                        </button>
                      );
                    })
                  )}
                </nav>
              </div>
            ) : (
              <div className="flex flex-col min-h-0 flex-1 p-3 space-y-3 overflow-y-auto">
                <form onSubmit={handleDirectJump} className="flex items-center gap-2">
                  <label htmlFor={`floating-jump-${title}`} className="sr-only">
                    Saltar a número de página específico
                  </label>
                  <input
                    id={`floating-jump-${title}`}
                    type="number"
                    min={1}
                    max={total}
                    value={directPage}
                    onChange={(e) => setDirectPage(e.target.value)}
                    placeholder={`Ir a página (1–${total})...`}
                    className="flex-1 px-3 py-1.5 bg-white border border-navy/20 rounded-lg text-xs text-navy font-mono focus:outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-navy text-warmwhite text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                  >
                    Ir
                  </button>
                </form>

                <div
                  aria-label="Cuadrícula de páginas del folio"
                  className="grid grid-cols-6 gap-1.5"
                >
                  {allPages.map((pNum) => {
                    const isVisible = visiblePages.includes(pNum);
                    const isMarked = bookmark === pNum;
                    const chapterStart = chapters.find((ch) => ch.page === pNum);
                    return (
                      <button
                        type="button"
                        key={pNum}
                        onClick={() => {
                          onJumpToPage(pNum);
                          setOpen(false);
                        }}
                        title={
                          chapterStart
                            ? `Página ${pNum} · ${chapterStart.title}`
                            : `Ir a página ${pNum}`
                        }
                        aria-current={isVisible ? 'page' : undefined}
                        className={`relative py-2 rounded-lg border text-xs font-mono tabular-nums transition cursor-pointer ${
                          isVisible
                            ? 'bg-navy text-oro border-navy font-bold shadow-xs'
                            : chapterStart
                              ? 'bg-ivory border-gold/55 text-navy font-semibold hover:border-gold'
                              : 'bg-white border-navy/12 text-navy/80 hover:border-gold hover:text-navy'
                        }`}
                      >
                        {pNum}
                        {isMarked && (
                          <span
                            aria-hidden="true"
                            className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-gold"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="text-rotulo text-elegantgray text-center">
                  Las páginas con borde dorado marcan el inicio de un capítulo.
                </p>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Collapsed Floating Anchor Button */}
      <button
        type="button"
        onClick={() => setOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Ocultar índice flotante de capítulos' : 'Abrir índice flotante de capítulos'}
        className={`pointer-events-auto group inline-flex items-center gap-2.5 pl-3.5 pr-3 py-2.5 rounded-xl border shadow-[0_14px_34px_-10px_rgba(16,36,58,0.45)] transition cursor-pointer max-w-[min(320px,calc(100vw-2rem))] ${
          isOpen
            ? 'bg-gold text-navy border-gold'
            : 'bg-navy/95 text-warmwhite border-gold/40 hover:border-gold backdrop-blur-md'
        }`}
      >
        <BookOpen
          className={`w-4 h-4 shrink-0 ${isOpen ? 'text-navy' : 'text-oro'}`}
        />
        <div className="min-w-0 text-left">
          <span
            className={`block text-rotulo font-bold uppercase tracking-rotulo leading-none ${
              isOpen ? 'text-navy/75' : 'text-oro'
            }`}
          >
            Índice · {currentRangeLabel} / {total}
          </span>
          <span className="block text-xs font-serif truncate max-w-[180px] sm:max-w-[215px] mt-0.5 leading-tight">
            {activeChapter ? `${activeChapter.code}. ${activeChapter.title}` : `Ir a página`}
          </span>
        </div>
        {isOpen ? (
          <ChevronDown className="w-4 h-4 shrink-0 text-navy" />
        ) : (
          <ChevronUp className="w-4 h-4 shrink-0 text-oro group-hover:-translate-y-0.5 transition-transform" />
        )}
      </button>
    </div>
  );
}
