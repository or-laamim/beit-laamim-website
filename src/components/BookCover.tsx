import { useEffect, useRef, useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import type { BookPublication } from '../data';

export const portadaUrl = (asin: string): string => `/portadas/${asin}.jpg`;

interface JacketTheme {
  bg: string;
  accent: string;
  text: string;
  subtext: string;
  rule: string;
}

const JACKET_THEMES: Record<string, JacketTheme> = {
  'beit-tefila': {
    bg: 'from-[#10243A] via-[#152E4A] to-[#0B1929]',
    accent: '#C8A85A',
    text: '#FFFCF6',
    subtext: '#D8C7A3',
    rule: 'border-[#C8A85A]/45',
  },
  'menujat-habrit': {
    bg: 'from-[#1E2B3A] via-[#283B4E] to-[#141E29]',
    accent: '#D8C7A3',
    text: '#FFFCF6',
    subtext: '#E6DBC3',
    rule: 'border-[#D8C7A3]/40',
  },
  pesaj: {
    bg: 'from-[#3B1D24] via-[#4D242E] to-[#271117]',
    accent: '#E0C078',
    text: '#FFFCF6',
    subtext: '#E9D9B8',
    rule: 'border-[#E0C078]/40',
  },
  'kol-shofar': {
    bg: 'from-[#2A2319] via-[#3B3022] to-[#1C1610]',
    accent: '#D9B664',
    text: '#FFFCF6',
    subtext: '#DFCFA9',
    rule: 'border-[#D9B664]/40',
  },
  sukkot: {
    bg: 'from-[#1D3228] via-[#264234] to-[#13221B]',
    accent: '#D5B870',
    text: '#FFFCF6',
    subtext: '#D8CEB3',
    rule: 'border-[#D5B870]/40',
  },
  'de-har-sinai-a-ierushalaim': {
    bg: 'from-[#1B2B42] via-[#253A57] to-[#101C2D]',
    accent: '#D6B668',
    text: '#FFFCF6',
    subtext: '#D8C7A3',
    rule: 'border-[#D6B668]/40',
  },
  'la-corona-de-shabuot': {
    bg: 'from-[#232036] via-[#2F2A47] to-[#161424]',
    accent: '#DFC072',
    text: '#FFFCF6',
    subtext: '#E2D6B8',
    rule: 'border-[#DFC072]/45',
  },
  'seis-consejos': {
    bg: 'from-[#F4EFE4] via-[#EFE7D6] to-[#E5DAC2]',
    accent: '#8C6B28',
    text: '#10243A',
    subtext: '#5B5347',
    rule: 'border-[#10243A]/25',
  },
};

const DEFAULT_THEME = JACKET_THEMES['beit-tefila'];

function TypographicJacket({
  obra,
  editionLabel,
  isDraft,
  compact,
}: {
  obra: BookPublication;
  editionLabel?: string;
  isDraft?: boolean;
  compact?: boolean;
}) {
  const theme = JACKET_THEMES[obra.slug] || DEFAULT_THEME;
  const isLight = obra.slug === 'seis-consejos';

  return (
    <div
      className={`relative w-full h-full aspect-[2/3] bg-gradient-to-br ${theme.bg} select-none overflow-hidden flex flex-col justify-between ${
        compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'
      }`}
    >
      {/* Realistic subtle book spine highlight */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-3.5 pointer-events-none ${
          isLight
            ? 'bg-gradient-to-r from-navy/15 via-navy/5 to-transparent'
            : 'bg-gradient-to-r from-black/40 via-white/10 to-transparent'
        }`}
      />

      {/* Inner framed hairline */}
      <div
        aria-hidden="true"
        className={`absolute inset-2.5 sm:inset-3.5 border ${theme.rule} pointer-events-none`}
      />

      {/* Top Imprint */}
      <div className="relative z-10 text-center space-y-1.5 pt-1">
        <span
          className="block text-rotulo sm:text-rotulo uppercase tracking-rotulo font-semibold"
          style={{ color: theme.accent }}
        >
          {obra.author}
        </span>
        <div
          className="w-8 h-px mx-auto opacity-60"
          style={{ backgroundColor: theme.accent }}
        />
      </div>

      {/* Center Hebrew + Serif Title */}
      <div className="relative z-10 text-center space-y-2.5 px-1.5 my-auto">
        <p
          dir="rtl"
          lang="he"
          className={`font-hebrew leading-tight ${
            compact ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'
          }`}
          style={{ color: theme.accent }}
        >
          {obra.hebrewTitle}
        </p>
        <p
          className={`font-serif font-medium leading-[1.12] tracking-tight ${
            compact
              ? 'text-base sm:text-lg line-clamp-4'
              : 'text-xl sm:text-2xl md:text-[1.65rem]'
          }`}
          style={{ color: theme.text }}
        >
          {obra.title}
        </p>
        {!compact && (
          <p
            className="text-rotulo font-light leading-relaxed line-clamp-3 pt-1"
            style={{ color: theme.subtext }}
          >
            {obra.subtitle}
          </p>
        )}
      </div>

      {/* Bottom Format / Status */}
      <div className="relative z-10 text-center space-y-1.5 pb-1">
        <div
          className="w-10 h-px mx-auto opacity-45"
          style={{ backgroundColor: theme.accent }}
        />
        <span
          className="block text-rotulo sm:text-rotulo uppercase tracking-rotulo font-medium truncate px-1"
          style={{ color: theme.subtext }}
        >
          {isDraft ? 'Edición en preparación' : editionLabel || obra.group}
        </span>
      </div>
    </div>
  );
}

export default function BookCover({
  obra,
  indice = 0,
  ampliable = false,
  compact = false,
}: {
  obra: BookPublication;
  indice?: number;
  ampliable?: boolean;
  compact?: boolean;
}) {
  const modalRef = useRef<HTMLDialogElement>(null);
  const ed = obra.editions[indice] || obra.editions[0];
  const asin = ed?.asin;
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setImgLoaded(false);
  }, [asin, obra.slug]);

  const shortEditionLabel = ed
    ? ed.label
        .split(' · ')
        .slice(0, 2)
        .join(' · ')
    : obra.group;

  const alt = `Portada de ${obra.title}${ed ? ` · ${ed.label}` : ''}`;
  const hasRealCover = Boolean(asin && !imgFailed);

  const renderFallback = () => (
    <div className="w-full aspect-[2/3] overflow-hidden rounded-sm shadow-[0_14px_30px_-10px_rgba(16,36,58,0.32)] border border-navy/10">
      <TypographicJacket
        obra={obra}
        editionLabel={shortEditionLabel}
        isDraft={!asin}
        compact={compact}
      />
    </div>
  );

  if (!ampliable) {
    if (!hasRealCover || !asin) {
      return renderFallback();
    }
    return (
      <div className="w-full aspect-[3/4] flex items-end justify-center">
        <img
          loading="lazy"
          referrerPolicy="no-referrer"
          src={portadaUrl(asin)}
          alt={alt}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`max-w-full max-h-full w-auto h-auto object-contain rounded-[3px] shadow-[0_14px_30px_-10px_rgba(16,36,58,0.36)] border border-navy/10 block transition-opacity duration-300 ${
            imgLoaded ? 'opacity-100' : 'opacity-90'
          }`}
        />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Ampliar portada de ${obra.title}`}
        onClick={() => modalRef.current?.showModal()}
        className="group relative inline-flex items-center justify-center w-full cursor-pointer text-left"
      >
        {hasRealCover && asin ? (
          <img
            loading="lazy"
            referrerPolicy="no-referrer"
            src={portadaUrl(asin)}
            alt={alt}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`w-full h-auto max-h-[380px] object-contain rounded-[3px] shadow-[0_18px_36px_-12px_rgba(16,36,58,0.45)] border border-white/15 block transition-opacity duration-300 ${
              imgLoaded ? 'opacity-100' : 'opacity-90'
            }`}
          />
        ) : (
          renderFallback()
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-navy/85 text-warmwhite flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-gold group-hover:text-navy transition-colors shadow-md"
        >
          <ZoomIn className="w-4 h-4" />
        </span>
      </button>

      <dialog
        ref={modalRef}
        aria-label={alt}
        onClick={(e) => {
          if (e.target === modalRef.current) {
            modalRef.current.close();
          }
        }}
        className="m-auto p-0 bg-transparent backdrop:bg-navy/80 backdrop:backdrop-blur-sm max-w-md w-[92vw] overflow-visible"
      >
        <div className="bg-warmwhite border border-navy/15 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4 relative">
          <button
            type="button"
            autoFocus
            aria-label="Cerrar portada"
            onClick={() => modalRef.current?.close()}
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-ivory text-navy hover:bg-navy hover:text-warmwhite flex items-center justify-center transition-colors cursor-pointer z-20"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="max-w-[320px] mx-auto pt-2 flex justify-center">
            {hasRealCover && asin ? (
              <img
                src={portadaUrl(asin)}
                alt={alt}
                onError={() => setImgFailed(true)}
                className="max-w-full max-h-[62vh] w-auto h-auto object-contain rounded-sm shadow-xl border border-navy/10 block"
              />
            ) : (
              renderFallback()
            )}
          </div>

          <div className="text-center space-y-1 pt-1">
            <p className="font-serif text-xl text-navy font-medium">{obra.title}</p>
            {ed && (
              <p className="text-xs text-elegantgray font-light leading-relaxed">{ed.label}</p>
            )}
            {ed?.isbn && (
              <p className="text-rotulo font-mono text-navy/75 tabular-nums">
                ISBN {ed.isbn}
              </p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
