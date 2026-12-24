import { motion } from 'motion/react';

/**
 * Custom Beit Midrash editorial loading & folio previewer panel.
 * Uses only compositor-safe properties (transform, opacity) and respects
 * reduced-motion via MotionConfig in App.tsx.
 */
export function BeitMidrashFolioLoader({
  pageNumber,
  totalPages,
  label,
  rtl = false,
  compact = false,
}: {
  pageNumber?: number;
  totalPages?: number;
  label?: string;
  rtl?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={
        pageNumber
          ? `Preparando página ${pageNumber}${totalPages ? ` de ${totalPages}` : ''}`
          : label || 'Preparando material del Beit Midrash'
      }
      className={`w-full h-full flex flex-col items-center justify-between bg-[#FFFCF6] text-navy border border-navy/15 rounded-[2px] relative overflow-hidden select-none ${
        compact ? 'min-h-[260px] p-6' : 'aspect-[1283/1820] p-7 sm:p-10'
      }`}
    >
      {/* Subtle parchment inner double frame */}
      <div
        aria-hidden="true"
        className="absolute inset-3 sm:inset-4 border border-gold/30 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-4 sm:inset-5 border border-navy/8 pointer-events-none"
      />

      {/* Top running header */}
      <div className="relative z-10 w-full flex items-center justify-between gap-2 text-rotulo uppercase tracking-rotulo text-elegantgray font-semibold pt-2 px-1">
        <span>Beit LaAmim</span>
        {pageNumber && (
          <span className="font-mono tabular-nums text-navy/75">
            p. {pageNumber}
            {totalPages ? ` / ${totalPages}` : ''}
          </span>
        )}
      </div>

      {/* Center Beit Midrash Crest & Calligraphy Sweep */}
      <div className="relative z-10 flex flex-col items-center text-center gap-3.5 my-auto px-2">
        <motion.div
          animate={{ opacity: [0.82, 1, 0.82], scale: [0.97, 1.02, 0.97] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-navy border border-gold/60 flex items-center justify-center shadow-md"
        >
          <img
            src="/vissual-assets/beit_laamim_logo_dorado_transparente_clean.png"
            alt=""
            aria-hidden="true"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
          />
        </motion.div>

        <div className="space-y-1">
          <p
            dir="rtl"
            lang="he"
            className="font-hebrew text-lg sm:text-xl text-navy/85 tracking-wide"
          >
            בֵּית לָעַמִּים
          </p>
          <p className="font-serif italic text-sm sm:text-base text-elegantgray">
            {label || (rtl ? 'Abriendo pliego hebreo–español…' : 'Preparando folio de estudio…')}
          </p>
        </div>

        {/* Fine animated golden ink hairline (transform-only) */}
        <div
          aria-hidden="true"
          className="w-32 sm:w-40 h-[2px] bg-navy/10 rounded-full overflow-hidden mt-1"
        >
          <motion.div
            animate={{ x: rtl ? ['100%', '-100%'] : ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }}
            className="w-1/2 h-full bg-gradient-to-r from-transparent via-gold to-transparent"
          />
        </div>
      </div>

      {/* Subtle parchment text-line preview cues */}
      <div aria-hidden="true" className="relative z-10 w-full max-w-[220px] space-y-2 pb-2 opacity-40">
        <div className="h-1.5 bg-navy/15 rounded-full w-full" />
        <div className="h-1.5 bg-navy/12 rounded-full w-4/5 mx-auto" />
        <div className="h-1.5 bg-navy/10 rounded-full w-3/5 mx-auto" />
      </div>
    </div>
  );
}

/**
 * Compact inline Beit Midrash loader for search indices or panel fetches.
 */
export function BeitMidrashInlineLoader({ message }: { message: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 py-2 text-xs text-navy/80"
    >
      <motion.img
        src="/vissual-assets/beit_laamim_logo_dorado_transparente_clean.png"
        alt=""
        aria-hidden="true"
        animate={{ opacity: [0.45, 1, 0.45], scale: [0.94, 1.04, 0.94] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="w-5 h-5 object-contain shrink-0"
      />
      <div className="space-y-1 min-w-0">
        <p className="font-serif italic text-sm text-navy">{message}</p>
        <div
          aria-hidden="true"
          className="w-36 h-[1.5px] bg-navy/10 rounded-full overflow-hidden"
        >
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-gold"
          />
        </div>
      </div>
    </div>
  );
}
