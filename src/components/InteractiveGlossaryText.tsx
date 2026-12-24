import { Fragment, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, BookmarkPlus, Check, X } from 'lucide-react';
import { HEBREW_GLOSSARY_DATA, type HebrewGlossaryTerm } from '../data';
import { buildGlossaryIndex, segmentTextWithGlossary } from '../utils/glossaryMatcher';
import HighlightText from './HighlightText';

const COMPILED_GLOSSARY_INDEX = buildGlossaryIndex(HEBREW_GLOSSARY_DATA);

interface InteractiveGlossaryTextProps {
  text: string;
  query?: string;
  activeTermId?: string | null;
  onSelectTerm: (term: HebrewGlossaryTerm) => void;
}

export default function InteractiveGlossaryText({
  text,
  query = '',
  activeTermId,
  onSelectTerm,
}: InteractiveGlossaryTextProps) {
  const segments = segmentTextWithGlossary(text, COMPILED_GLOSSARY_INDEX, { maxPerTerm: 1 });

  return (
    <>
      {segments.map((segment, idx) => {
        if (!segment.term) {
          return (
            <Fragment key={idx}>
              <HighlightText text={segment.text} query={query} />
            </Fragment>
          );
        }
        const term = segment.term;
        const isActive = activeTermId === term.id;
        return (
          <button
            key={`${term.id}-${idx}`}
            type="button"
            onClick={() => onSelectTerm(term)}
            aria-expanded={isActive}
            aria-label={`Ver definición de ${term.transliteration} en el glosario`}
            data-glossary-term={term.id}
            className={`inline font-inherit text-inherit underline decoration-dotted decoration-gold/75 underline-offset-4 hover:decoration-solid hover:text-oro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 rounded-xs transition-colors cursor-pointer ${
              isActive ? 'bg-gold/18 decoration-solid' : ''
            }`}
          >
            <HighlightText text={segment.text} query={query} />
          </button>
        );
      })}
    </>
  );
}

interface GlossaryTermDialogProps {
  term: HebrewGlossaryTerm | null;
  isDark: boolean;
  isSepia: boolean;
  saved: boolean;
  onClose: () => void;
  onSaveToNotebook: (term: HebrewGlossaryTerm) => void;
}

export function GlossaryTermPopover({
  term,
  isDark,
  isSepia,
  saved,
  onClose,
  onSaveToNotebook,
}: GlossaryTermDialogProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!term) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [term, onClose]);

  if (!term) return null;

  const surfaceClass = isDark
    ? 'bg-[#162130] text-[#F2EFE8] border-white/15'
    : isSepia
      ? 'bg-[#F7F0DE] text-[#2C2416] border-[#2C2416]/20'
      : 'bg-warmwhite text-navy border-navy/15';

  const mutedClass = isDark
    ? 'text-[#B3BDC9]'
    : isSepia
      ? 'text-[#6A5A42]'
      : 'text-elegantgray';

  const borderClass = isDark
    ? 'border-white/10'
    : isSepia
      ? 'border-[#2C2416]/15'
      : 'border-navy/10';

  return (
    <div
      role="dialog"
      aria-label={`Definición de ${term.transliteration}`}
      data-testid="glossary-term-popover"
      className="fixed inset-x-4 bottom-5 sm:inset-x-auto sm:right-6 sm:bottom-6 z-50 flex justify-center sm:justify-end pointer-events-none"
    >
      <div
        ref={cardRef}
        className={`pointer-events-auto w-full max-w-md rounded-2xl border shadow-2xl p-5 sm:p-6 space-y-3.5 ${surfaceClass}`}
      >
        <div className={`flex items-start justify-between gap-3 pb-3 border-b ${borderClass}`}>
          <div className="min-w-0">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              Glosario Hebreo · {term.category}
            </span>
            <div className="flex items-baseline gap-3 flex-wrap mt-1">
              <h4 className="font-serif text-2xl leading-tight">{term.transliteration}</h4>
              <span dir="rtl" lang="he" className="font-hebrew text-2xl text-oro leading-none">
                {term.hebrew}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar definición del glosario"
            className="p-1.5 rounded-full hover:bg-current/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-xs sm:text-sm font-medium">{term.shortMeaning}</p>
          {term.root && (
            <p className={`text-xs font-light ${mutedClass}`}>
              <span className="font-semibold">Raíz (Shóresh):</span> {term.root}
            </p>
          )}
          <p className={`text-xs sm:text-sm font-light leading-relaxed ${mutedClass}`}>
            {term.definition}
          </p>
        </div>

        <div className={`flex flex-wrap items-center justify-between gap-3 pt-3 border-t ${borderClass}`}>
          <button
            type="button"
            onClick={() => onSaveToNotebook(term)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer hover:border-gold hover:text-oro ${borderClass}`}
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5 text-oro" /> Guardado
              </>
            ) : (
              <>
                <BookmarkPlus className="w-3.5 h-3.5" /> Guardar término
              </>
            )}
          </button>

          <NavLink
            to={`/parasha-y-glosario?tab=glosario&q=${encodeURIComponent(term.transliteration)}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:underline"
          >
            Ver en Glosario <ArrowRight className="w-3.5 h-3.5" />
          </NavLink>
        </div>
      </div>
    </div>
  );
}
