import {apuntar} from '../utils/mesaPersonal'
import {pares} from '../utils/fuentes'
import {useLocation} from 'react-router-dom'
import {taller} from '../utils/taller'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Columns2,
  Copy,
  FileText,
  Highlighter,
  NotebookPen,
  Printer,
  Search,
  Send,
  X,
} from 'lucide-react';
import { SHIURIM_DATA, type HebrewGlossaryTerm, type ShiurData, type StudySourceQuote } from '../data';
import {
  estimateGuideReadingMinutes,
  getStudyGuideForShiur,
} from '../studyGuides';
import { getAdjacentShiurim } from '../utils/catalog';
import { parseStructuredNote, serializeStructuredNote } from '../utils/noteMetadata';
import { useStudy } from '../contexts/StudyContext';
import HighlightText from './HighlightText';
import InteractiveGlossaryText, { GlossaryTermPopover } from './InteractiveGlossaryText';

export type GuideTheme = 'light' | 'sepia' | 'dark';

export interface GuideThemeStyles {
  shell: string;
  header: string;
  text: string;
  muted: string;
  card: string;
  border: string;
  subtleSurface: string;
}

interface StudyGuideViewProps {
  docData: ShiurData;
  displayTitle: string;
  bodySizeClass: string;
  theme: GuideTheme;
  activeTheme: GuideThemeStyles;
  compact?: boolean;
  hasPdfFile?: boolean;
  hasMedia?: boolean;
  onSelectTheme?: (next: GuideTheme) => void;
  onOpenPdf?: () => void;
  onOpenSplit?: () => void;
  onAnnotatePassage?: (payload: { section: string; quote?: string }) => void;
}

export default function StudyGuideView({
  docData,
  displayTitle,
  bodySizeClass,
  theme,
  activeTheme,
  compact = false,
  hasPdfFile = false,
  hasMedia = false,
  onSelectTheme,
  onOpenPdf,
  onOpenSplit,
  onAnnotatePassage,
}: StudyGuideViewProps) {
  const { checkpoints, saveCheckpoint, saveNote, notes } = useStudy();
  const guide = getStudyGuideForShiur(docData);
  const ficha=taller[docData.slug]
  const {search}=useLocation()
  useEffect(()=>{
    const name=new URLSearchParams(search).get('seccion')
    if(!name)return
    const idx=guide.sections.findIndex(sec=>sec.heading===name)
    if(idx<0)return
    const id=requestAnimationFrame(()=>guideRootRef.current?.querySelector('#guia-seccion-'+(idx+1))?.scrollIntoView({block:'start',behavior:'instant'}))
    return ()=>cancelAnimationFrame(id)
  },[search,docData.slug])
  const readingMinutes = estimateGuideReadingMinutes(guide);
  const adjacent = getAdjacentShiurim(SHIURIM_DATA, docData.slug);

  const [showHebrew, setShowHebrew] = useState(true);
  const [showTranslit, setShowTranslit] = useState(true);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [savedQuoteIdx, setSavedQuoteIdx] = useState<number | null>(null);
  const [savedParagraphKey, setSavedParagraphKey] = useState<string | null>(null);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<HebrewGlossaryTerm | null>(null);
  const [savedTermId, setSavedTermId] = useState<string | null>(null);
  const [reflectionOpen, setReflectionOpen] = useState(false);
  const [reflectionDraft, setReflectionDraft] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  // Track which guide paragraphs are already highlighted & saved in Mi Cuaderno
  const savedQuotesForGuide = new Set(
    notes
      .filter((n) => n.shiurSlug === docData.slug)
      .map((n) => parseStructuredNote(n.content).quote)
      .filter((q): q is string => Boolean(q))
  );

  // In-guide keyword search with automatic <mark> highlighting & occurrence stepping
  const [searchQuery, setSearchQuery] = useState('');
  const [matchCount, setMatchCount] = useState(0);
  const [activeMatchIdx, setActiveMatchIdx] = useState(0);
  const guideRootRef = useRef<HTMLDivElement>(null);
  const perfil=useStudy().user?.uid
  useEffect(()=>{
    if(!compact)apuntar({slug:docData.slug,when:Date.now()},perfil)
    if(!window.IntersectionObserver||!guideRootRef.current)return
    const panel=guideRootRef.current.parentElement
    if(!panel)return
    const secciones=Array.from(guideRootRef.current.querySelectorAll('[id^="guia-seccion-"]'))
    let observer:IntersectionObserver|undefined
    const seguir=()=>{
      observer?.disconnect()
      const recorte=Math.round(panel.clientHeight*.65)
      observer=new IntersectionObserver(entries=>{
        const foco=entries.filter(e=>e.isIntersecting).at(-1)
        if(!foco)return
        const section=guide.sections[Number(foco.target.id.split('-').at(-1))-1]?.heading
        if(section)apuntar({slug:docData.slug,section,when:Date.now()},perfil)
      },{root:panel,rootMargin:'0px 0px -'+recorte+'px 0px'})
      secciones.forEach(e=>observer?.observe(e))
    }
    seguir()
    const resize=window.ResizeObserver?new ResizeObserver(seguir):null
    resize?.observe(panel)
    return()=>{observer?.disconnect();resize?.disconnect()}
  },[docData.slug,perfil,compact])
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSearchQuery('');
    setMatchCount(0);
    setActiveMatchIdx(0);
  }, [docData.slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        setSearchQuery('');
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const syncActiveMark = useCallback((targetIdx: number, shouldScroll: boolean) => {
    const root = guideRootRef.current;
    if (!root) return;
    const marks = Array.from(
      root.querySelectorAll('mark[data-search-hit="true"]')
    ) as HTMLElement[];
    marks.forEach((el) => el.removeAttribute('data-search-active'));
    setMatchCount(marks.length);
    if (marks.length === 0) {
      setActiveMatchIdx(0);
      return;
    }
    const safeIdx = ((targetIdx % marks.length) + marks.length) % marks.length;
    setActiveMatchIdx(safeIdx);
    const activeEl = marks[safeIdx];
    activeEl.setAttribute('data-search-active', 'true');
    if (shouldScroll) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  useEffect(() => {
    const clean = searchQuery.trim();
    if (!clean) {
      const root = guideRootRef.current;
      if (root) {
        const activeMarks = Array.from(
          root.querySelectorAll('mark[data-search-active="true"]')
        ) as HTMLElement[];
        activeMarks.forEach((el) => el.removeAttribute('data-search-active'));
      }
      setMatchCount(0);
      setActiveMatchIdx(0);
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      syncActiveMark(0, false);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [searchQuery, showHebrew, showTranslit, docData.slug, syncActiveMark]);

  const stepMatch = (delta: number) => {
    if (matchCount === 0) return;
    syncActiveMark(activeMatchIdx + delta, true);
  };

  const quoteCount = guide.sections.filter((s) => Boolean(s.quote)).length;
  const existingCheckpoint = checkpoints[docData.slug];
  const completedPrompts = existingCheckpoint?.completedPrompts || [];
  const completedCheckpoints = guide.reflectionQuestions.filter((_, idx) =>
    completedPrompts.includes(`q${idx + 1}`)
  ).length;

  const handleToggleQuestion = async (idx: number) => {
    const promptKey = `q${idx + 1}`;
    const nextPrompts = completedPrompts.includes(promptKey)
      ? completedPrompts.filter((k) => k !== promptKey)
      : [...completedPrompts, promptKey];
    await saveCheckpoint({
      shiurSlug: docData.slug,
      completedPrompts: nextPrompts,
      reflection: existingCheckpoint?.reflection || '',
      completed:
        existingCheckpoint?.completed ||
        nextPrompts.length >= guide.reflectionQuestions.length,
    });
  };

  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const formatQuotePlainText = (quote: StudySourceQuote) => {
    const parts = [`Fuente: ${quote.source}`];
    if (quote.hebrew) parts.push(quote.hebrew);
    if (quote.transliteration) parts.push(quote.transliteration);
    parts.push(quote.translation);
    parts.push(`Comentario: ${quote.commentary}`);
    return parts.join('\n');
  };

  const handleCopyQuote = async (quote: StudySourceQuote, idx: number) => {
    try {
      await navigator.clipboard.writeText(formatQuotePlainText(quote));
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx((cur) => (cur === idx ? null : cur)), 2200);
    } catch {
      // Ignore clipboard denial in restricted iframe contexts
    }
  };

  const handleSaveQuoteToNotebook = async (
    quote: StudySourceQuote,
    idx: number,
    sectionHeading: string
  ) => {
    await saveNote({
      shiurSlug: docData.slug,
      shiurTitle: docData.title,
      content: serializeStructuredNote({
        body: `Fuente: ${quote.source}\n${quote.commentary}`,
        quote: quote.translation,
        tags: ['Fuente', 'Destacado'],
        anchor: { section: sectionHeading, mode: 'guide' },
      }),
    });
    setSavedQuoteIdx(idx);
    window.setTimeout(() => setSavedQuoteIdx((cur) => (cur === idx ? null : cur)), 2500);
  };

  const handleHighlightParagraph = async (
    paragraph: string,
    sectionHeading: string,
    key: string
  ) => {
    await saveNote({
      shiurSlug: docData.slug,
      shiurTitle: docData.title,
      content: serializeStructuredNote({
        body: '',
        quote: paragraph,
        tags: ['Destacado'],
        anchor: { section: sectionHeading, mode: 'guide' },
      }),
    });
    setSavedParagraphKey(key);
    window.setTimeout(() => setSavedParagraphKey((cur) => (cur === key ? null : cur)), 2400);
  };

  const handleSaveGlossaryTerm = async (term: HebrewGlossaryTerm) => {
    await saveNote({
      shiurSlug: docData.slug,
      shiurTitle: docData.title,
      content: serializeStructuredNote({
        body: `${term.transliteration} (${term.hebrew}) — ${term.shortMeaning}.\n${term.definition}`,
        tags: ['Fuente', 'Glosario'],
        anchor: { section: 'Vocabulario hebreo', mode: 'guide' },
      }),
    });
    setSavedTermId(term.id);
    window.setTimeout(() => setSavedTermId((cur) => (cur === term.id ? null : cur)), 2400);
  };

  const handleSaveReflection = async (e: FormEvent) => {
    e.preventDefault();
    if (!reflectionDraft.trim()) return;
    await saveNote({
      shiurSlug: docData.slug,
      shiurTitle: docData.title,
      content: serializeStructuredNote({
        body: reflectionDraft.trim(),
        tags: ['Reflexión'],
        anchor: { section: 'Preguntas de reflexión', mode: 'guide' },
      }),
    });
    setReflectionDraft('');
    setReflectionSaved(true);
    window.setTimeout(() => setReflectionSaved(false), 2600);
  };

  const isDark = theme === 'dark';

  return (
    <div
      ref={guideRootRef}
      className={`mx-auto w-full ${
        compact ? 'max-w-3xl px-5 sm:px-7 py-8' : 'max-w-[1160px] px-5 sm:px-8 lg:px-10 py-10 md:py-14'
      }`}
    >
      {/* Mobile Theme Switcher */}
      {onSelectTheme && (
        <div className="sm:hidden flex items-center justify-center gap-2 pb-6">
          {(
            [
              { id: 'light', label: 'Claro' },
              { id: 'sepia', label: 'Sepia' },
              { id: 'dark', label: 'Oscuro' },
            ] as const
          ).map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => onSelectTheme(item.id)}
              aria-pressed={theme === item.id}
              className={`px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo rounded border cursor-pointer transition-colors ${
                theme === item.id
                  ? 'bg-gold text-navy border-gold'
                  : `${activeTheme.border} opacity-75`
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Sticky In-Guide Keyword Search Bar */}
      <div className="sticky top-2 z-20 max-w-2xl mx-auto mb-7">
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-xl border backdrop-blur-md shadow-sm transition focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/35 ${
            searchQuery.trim()
              ? 'border-gold/65'
              : activeTheme.border
          } ${
            isDark
              ? 'bg-[#162130]/95 text-[#F2EFE8]'
              : theme === 'sepia'
                ? 'bg-[#EFE5CC]/95 text-[#2C2416]'
                : 'bg-white/95 text-navy'
          }`}
        >
          <Search className="w-4 h-4 text-oro shrink-0" />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && matchCount > 0) {
                e.preventDefault();
                stepMatch(e.shiftKey ? -1 : 1);
              }
            }}
            placeholder="Buscar palabra clave o término hebreo en esta guía..."
            aria-label="Buscar palabra clave en la guía de estudio"
            className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm focus:outline-none focus-visible:outline-none placeholder:opacity-55"
          />

          {searchQuery.trim() !== '' && (
            <div className="flex items-center gap-1 shrink-0">
              <span
                data-testid="guide-search-count"
                className={`text-rotulo font-mono tabular-nums px-2 py-0.5 rounded ${
                  matchCount > 0
                    ? 'bg-gold/20 text-oro font-bold'
                    : `${activeTheme.muted}`
                }`}
              >
                {matchCount > 0 ? `${activeMatchIdx + 1} / ${matchCount}` : '0'}
              </span>
              {matchCount > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepMatch(-1)}
                    aria-label="Ocurrencia anterior en la guía"
                    className="p-1 rounded hover:text-oro transition-colors cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepMatch(1)}
                    aria-label="Siguiente ocurrencia en la guía"
                    className="p-1 rounded hover:text-oro transition-colors cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda en la guía"
                className="p-1 rounded hover:text-oro transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Editorial Title Header */}
      <header className={`max-w-3xl mx-auto text-center space-y-5 pb-9 border-b ${activeTheme.border}`}>
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-rotulo font-bold tracking-rotulo uppercase text-oro">
          <span>Guía de estudio</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>{docData.libraryCategory || docData.category}</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>{docData.level}</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span className="tabular-nums">{readingMinutes} min de lectura</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span className="tabular-nums">
            {quoteCount} {quoteCount === 1 ? 'pasaje comentado' : 'pasajes comentados'}
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif leading-[1.08] tracking-tight">
          <HighlightText text={displayTitle} query={searchQuery} />
        </h2>

        {docData.subtitle && (
          <p className={`text-sm sm:text-base font-medium tracking-wide ${activeTheme.muted}`}>
            <HighlightText text={docData.subtitle} query={searchQuery} />
          </p>
        )}

        <p className={`text-base sm:text-lg font-serif italic max-w-2xl mx-auto leading-relaxed ${activeTheme.text}`}>
          <HighlightText text={guide.thesis} query={searchQuery} />
        </p>

        <p className="text-xs opacity-80">Guía en revisión editorial · Contrasta las citas y las interpretaciones con las fuentes.</p>
        {pares.some(p=>p.slug===docData.slug)&&<NavLink className="abrir-fuentes7" to={'/fuentes?estudio='+docData.slug}>Leer dos fuentes en paralelo</NavLink>}
        {ficha&&<details className="taller-guia">
          <summary>Pregunta de apertura · {ficha.voz}</summary>
          <p><span lang="he" dir="rtl">{ficha.hebreo}</span> {ficha.sentido}</p>
          <p>{ficha.pregunta}</p>
          {onAnnotatePassage&&<button onClick={()=>onAnnotatePassage({section:'Pregunta de apertura',quote:ficha.pregunta})}>Responder en mi cuaderno →</button>}
        </details>}
        {docData.slug==='de-moav-al-mashiaj'&&<details className="taller-guia">
          <summary>Mesa de fuentes · Rut y el linaje de David</summary>
          <p><a href="https://www.sefaria.org/Ruth.2.12?lang=bi" target="_blank" rel="noreferrer">Rut 2, 12</a> · Lee las palabras de Boaz junto con el versículo anterior. ¿Qué actos de Rut motivan su bendición?</p>
          <p><a href="https://www.sefaria.org/Ruth.4.17?lang=bi" target="_blank" rel="noreferrer">Rut 4, 17–22</a> · Traza la genealogía de Oved a David. ¿Qué papel tienen las vecinas en el relato?</p>
          <p><a href="https://www.sefaria.org/Mishnah_Yevamot.8.3?lang=bi" target="_blank" rel="noreferrer">Mishná, Yevamot 8, 3</a> · Localiza la distinción entre varones y mujeres en la norma sobre Amón y Moav.</p>
          <p><a href="https://www.sefaria.org/Yevamot.76b?lang=bi" target="_blank" rel="noreferrer">Bavlí, Yevamot 76b</a> · ¿Cómo aparece la cuestión del linaje de David en la discusión rabínica?</p>
          <p>En tu cuaderno, distingue lo que relata el texto bíblico, lo que establece la Mishná y lo que discute la Guemará. Anota aparte cualquier lectura mesiánica posterior.</p>
        </details>}
        {/* Interactive Study Aid Controls */}
        <div className="pt-3 flex flex-wrap items-center justify-center gap-2.5">
          <div
            role="group"
            aria-label="Opciones de texto hebreo en la guía"
            className={`inline-flex items-center gap-1 p-1 rounded-lg border ${activeTheme.border} ${activeTheme.subtleSurface}`}
          >
            <button
              type="button"
              onClick={() => setShowHebrew((v) => !v)}
              aria-pressed={showHebrew}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                showHebrew
                  ? theme === 'dark'
                    ? 'bg-gold text-navy'
                    : 'bg-navy text-warmwhite'
                  : `${activeTheme.muted} hover:text-oro`
              }`}
            >
              {showHebrew && <Check className="w-3 h-3 shrink-0" />}
              Hebreo
            </button>
            <button
              type="button"
              onClick={() => setShowTranslit((v) => !v)}
              aria-pressed={showTranslit}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                showTranslit
                  ? theme === 'dark'
                    ? 'bg-gold text-navy'
                    : 'bg-navy text-warmwhite'
                  : `${activeTheme.muted} hover:text-oro`
              }`}
            >
              {showTranslit && <Check className="w-3 h-3 shrink-0" />}
              Fonética
            </button>
          </div>

          {hasPdfFile && onOpenPdf && (
            <button
              type="button"
              onClick={onOpenPdf}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-rotulo font-bold uppercase tracking-rotulo rounded-lg border transition-colors cursor-pointer whitespace-nowrap hover:border-gold hover:text-oro ${activeTheme.border}`}
            >
              <FileText className="w-3.5 h-3.5" /> Cuaderno PDF
            </button>
          )}

          {hasMedia && onOpenSplit && !compact && (
            <button
              type="button"
              onClick={onOpenSplit}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-rotulo font-bold uppercase tracking-rotulo rounded-lg border transition-colors cursor-pointer whitespace-nowrap hover:border-gold hover:text-oro ${activeTheme.border}`}
            >
              <Columns2 className="w-3.5 h-3.5" /> Estudiar con el shiur
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-rotulo font-bold uppercase tracking-rotulo rounded-lg border transition-colors cursor-pointer whitespace-nowrap hover:border-gold hover:text-oro ${activeTheme.border}`}
          >
            <Printer className="w-3.5 h-3.5" /> Imprimir
          </button>
        </div>
      </header>

      {/* Main Layout: Asymmetric Sticky Index Sidebar on Desktop + Editorial Column */}
      <div
        className={`pt-10 ${
          compact
            ? 'space-y-10'
            : 'grid grid-cols-1 xl:grid-cols-[235px_minmax(0,1fr)] gap-10 xl:gap-12 items-start'
        }`}
      >
        {/* Desktop Sticky Study Outline */}
        {!compact && (
          <aside className="hidden xl:block sticky top-6 space-y-6">
            <nav aria-label="Índice de secciones de la guía" className="space-y-3">
              <p className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                Índice de estudio
              </p>
              <ol className={`space-y-2 border-t pt-3 ${activeTheme.border}`}>
                {guide.keyTerms.length > 0 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToAnchor('guia-vocabulario')}
                      className={`text-left text-xs leading-snug hover:text-oro transition-colors cursor-pointer ${activeTheme.muted}`}
                    >
                      00. Vocabulario clave
                    </button>
                  </li>
                )}
                {guide.sections.map((section, idx) => (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => scrollToAnchor(`guia-seccion-${idx + 1}`)}
                      className={`text-left text-xs leading-snug hover:text-oro transition-colors cursor-pointer ${activeTheme.muted}`}
                    >
                      {section.heading}
                    </button>
                  </li>
                ))}
                {guide.reflectionQuestions.length > 0 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToAnchor('guia-reflexion')}
                      className={`text-left text-xs leading-snug hover:text-oro transition-colors cursor-pointer ${activeTheme.muted}`}
                    >
                      Preguntas de reflexión
                    </button>
                  </li>
                )}
                {docData.sources && docData.sources.length > 0 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToAnchor('guia-fuentes')}
                      className={`text-left text-xs leading-snug hover:text-oro transition-colors cursor-pointer ${activeTheme.muted}`}
                    >
                      Fuentes y bibliografía
                    </button>
                  </li>
                )}
              </ol>
            </nav>

            {/* Checkpoint Progress Summary */}
            {guide.reflectionQuestions.length > 0 && (
              <div className={`p-4 rounded-xl border space-y-2 ${activeTheme.card}`}>
                <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                  Progreso de lectura
                </span>
                <p className="text-xs font-medium tabular-nums">
                  {completedCheckpoints} de {guide.reflectionQuestions.length} puntos reflexionados
                </p>
                <div className="h-1 w-full bg-current/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold transition duration-300"
                    style={{
                      width: `${Math.round(
                        (completedCheckpoints / guide.reflectionQuestions.length) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </aside>
        )}

        {/* Primary Long-Form Editorial Column */}
        <article className="max-w-3xl w-full mx-auto xl:mx-0 space-y-11">
          {/* Compact Inline Jump Strip (mobile & split mode) */}
          <nav
            aria-label="Acceso rápido a secciones"
            className={`${compact ? 'flex' : 'flex xl:hidden'} flex-wrap items-center gap-x-4 gap-y-2 pb-4 border-b text-xs ${activeTheme.border} ${activeTheme.muted}`}
          >
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
              Ir a:
            </span>
            {guide.keyTerms.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToAnchor('guia-vocabulario')}
                className="hover:text-oro transition-colors cursor-pointer"
              >
                Vocabulario
              </button>
            )}
            {guide.sections.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => scrollToAnchor(`guia-seccion-${idx + 1}`)}
                className="hover:text-oro transition-colors cursor-pointer tabular-nums"
              >
                Sección {idx + 1}
              </button>
            ))}
            {guide.reflectionQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToAnchor('guia-reflexion')}
                className="hover:text-oro transition-colors cursor-pointer"
              >
                Reflexión
              </button>
            )}
          </nav>

          {/* Learning Objectives Box */}
          {guide.objectives.length > 0 && (
            <section className={`p-6 sm:p-7 rounded-2xl border space-y-4 ${activeTheme.card}`}>
              <h3 className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                Qué comprenderás en esta guía
              </h3>
              <ol className="space-y-3">
                {guide.objectives.map((objective, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-sm sm:text-base font-light leading-relaxed">
                    <span className="font-mono text-xs font-bold text-oro pt-1 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className={activeTheme.text}>
                      <HighlightText text={objective} query={searchQuery} />
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Key Hebrew Terms Strip */}
          {guide.keyTerms.length > 0 && (
            <section id="guia-vocabulario" className="scroll-mt-16 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                  Vocabulario hebreo clave
                </h3>
                <NavLink
                  to="/parasha-y-glosario?tab=glosario"
                  className={`text-rotulo font-semibold uppercase tracking-rotulo hover:text-oro transition-colors ${activeTheme.muted}`}
                >
                  Glosario completo →
                </NavLink>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {guide.keyTerms.map((term) => (
                  <div
                    key={term.transliteration}
                    className={`p-5 rounded-xl border space-y-2 ${activeTheme.card}`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-xl font-medium">
                        <HighlightText text={term.transliteration} query={searchQuery} />
                      </span>
                      {showHebrew && (
                        <span
                          dir="rtl"
                          lang="he"
                          className="font-hebrew text-xl text-oro shrink-0"
                        >
                          <HighlightText text={term.hebrew} query={searchQuery} />
                        </span>
                      )}
                    </div>
                    <p className={`text-xs sm:text-sm font-light leading-relaxed ${activeTheme.muted}`}>
                      <HighlightText text={term.meaning} query={searchQuery} />
                    </p>
                    {term.glossaryQuery && (
                      <NavLink
                        to={`/parasha-y-glosario?tab=glosario&q=${encodeURIComponent(term.glossaryQuery)}`}
                        className="inline-block text-rotulo font-bold uppercase tracking-rotulo text-oro hover:underline pt-1"
                      >
                        Profundizar en glosario →
                      </NavLink>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Editorial Sections & Primary Hebrew Sources */}
          <div className={`space-y-12 font-light ${bodySizeClass} ${activeTheme.text}`}>
            {guide.sections.map((section, index) => (
              <section
                key={index}
                id={`guia-seccion-${index + 1}`}
                className="scroll-mt-16 space-y-5"
              >
                <h3 className="font-serif text-2xl sm:text-4xl font-medium leading-snug">
                  <HighlightText text={section.heading} query={searchQuery} />
                </h3>

                {section.paragraphs.map((paragraph, pIdx) => {
                  const pKey = `${index}-${pIdx}`;
                  const isSaved = savedQuotesForGuide.has(paragraph) || savedParagraphKey === pKey;
                  return (
                    <div
                      key={pIdx}
                      className={`group/para relative transition-colors ${
                        isSaved
                          ? isDark
                            ? 'bg-gold/10 border border-gold/30 rounded-xl px-4 py-3.5'
                            : 'bg-gold/10 border border-gold/35 rounded-xl px-4 py-3.5'
                          : ''
                      }`}
                    >
                      <p
                        className={
                          index === 0 && pIdx === 0 && !searchQuery.trim() && !isSaved
                            ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.86] first-letter:text-oro'
                            : ''
                        }
                      >
                        <InteractiveGlossaryText
                          text={paragraph}
                          query={searchQuery}
                          activeTermId={activeGlossaryTerm?.id}
                          onSelectTerm={(term) => setActiveGlossaryTerm(term)}
                        />
                      </p>

                      <div
                        className={`mt-2 flex flex-wrap items-center gap-3 text-rotulo font-bold uppercase tracking-rotulo transition-opacity ${
                          isSaved
                            ? 'opacity-100'
                            : 'opacity-65 sm:opacity-0 sm:group-hover/para:opacity-100 sm:focus-within:opacity-100'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => void handleHighlightParagraph(paragraph, section.heading, pKey)}
                          aria-label={
                            isSaved
                              ? `Párrafo guardado de ${section.heading}`
                              : `Destacar párrafo de ${section.heading} en Mi Cuaderno`
                          }
                          className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${
                            isSaved ? 'text-oro' : `${activeTheme.muted} hover:text-oro`
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3 h-3 text-oro" /> Destacado en Cuaderno
                            </>
                          ) : (
                            <>
                              <Highlighter className="w-3 h-3" /> Destacar párrafo
                            </>
                          )}
                        </button>

                        {onAnnotatePassage && (
                          <button
                            type="button"
                            onClick={() =>
                              onAnnotatePassage({ section: section.heading, quote: paragraph })
                            }
                            className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${activeTheme.muted} hover:text-oro`}
                          >
                            <NotebookPen className="w-3 h-3" /> Anotar
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {section.quote && (
                  <figure
                    className={`p-6 sm:p-8 rounded-2xl border space-y-4 my-7 ${activeTheme.card}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-current/10">
                      <figcaption className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                        Fuente primaria · <HighlightText text={section.quote.source} query={searchQuery} />
                      </figcaption>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleCopyQuote(section.quote!, index)}
                          aria-label={`Copiar cita de ${section.quote.source}`}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${activeTheme.border} hover:border-gold hover:text-oro`}
                        >
                          {copiedIdx === index ? (
                            <>
                              <Check className="w-3 h-3 text-oro" /> Copiada
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copiar
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void handleSaveQuoteToNotebook(section.quote!, index, section.heading)
                          }
                          aria-label={`Guardar cita de ${section.quote.source} en Mi Cuaderno`}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${activeTheme.border} hover:border-gold hover:text-oro`}
                        >
                          {savedQuoteIdx === index ? (
                            <>
                              <Check className="w-3 h-3 text-oro" /> Guardada
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3 h-3" /> Cuaderno
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {showHebrew && section.quote.hebrew && (
                      <p
                        dir="rtl"
                        lang="he"
                        className="font-hebrew text-2xl sm:text-3xl leading-relaxed tracking-wide pt-1"
                      >
                        <HighlightText text={section.quote.hebrew} query={searchQuery} />
                      </p>
                    )}

                    {showTranslit && section.quote.transliteration && (
                      <p className={`text-sm italic leading-relaxed ${activeTheme.muted}`}>
                        <HighlightText text={section.quote.transliteration} query={searchQuery} />
                      </p>
                    )}

                    <blockquote className="font-serif text-xl sm:text-2xl italic leading-snug">
                      <HighlightText text={section.quote.translation} query={searchQuery} />
                    </blockquote>

                    <p
                      className={`text-sm leading-relaxed pt-3 border-t ${activeTheme.border} ${activeTheme.muted}`}
                    >
                      <HighlightText text={section.quote.commentary} query={searchQuery} />
                    </p>
                  </figure>
                )}
              </section>
            ))}
          </div>

          {/* Practical Takeaway */}
          {guide.practicalTakeaway && (
            <section className={`p-6 sm:p-8 rounded-2xl border space-y-2.5 ${activeTheme.card}`}>
              <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                Clave para llevar al estudio
              </span>
              <p className="font-serif text-xl sm:text-2xl italic leading-relaxed">
                <HighlightText text={guide.practicalTakeaway} query={searchQuery} />
              </p>
            </section>
          )}

          {/* Interactive Reflection Checkpoints + Inline Notebook Entry */}
          {guide.reflectionQuestions.length > 0 && (
            <section
              id="guia-reflexion"
              className={`scroll-mt-8 p-6 sm:p-8 rounded-2xl border space-y-5 ${activeTheme.card}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                    Comprobación y diálogo interior
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl mt-1">
                    Preguntas de reflexión
                  </h3>
                </div>
                <span className={`text-xs font-mono tabular-nums ${activeTheme.muted}`}>
                  {completedCheckpoints}/{guide.reflectionQuestions.length} completadas
                </span>
              </div>

              <div className="space-y-3">
                {guide.reflectionQuestions.map((question, idx) => {
                  const done = completedPrompts.includes(`q${idx + 1}`);
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => void handleToggleQuestion(idx)}
                      aria-pressed={done}
                      className={`w-full text-left p-4 rounded-xl border transition cursor-pointer flex items-start gap-3.5 ${
                        done
                          ? isDark
                            ? 'bg-gold/12 border-gold/50'
                            : 'bg-gold/10 border-gold/55'
                          : `${activeTheme.border} hover:border-gold/60`
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-oro shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 opacity-45 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm sm:text-base font-light leading-relaxed ${
                          done ? 'opacity-80' : ''
                        }`}
                      >
                        <HighlightText text={question} query={searchQuery} />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className={`pt-3 border-t ${activeTheme.border}`}>
                {!reflectionOpen ? (
                  <button
                    type="button"
                    onClick={() => setReflectionOpen(true)}
                    className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:underline cursor-pointer"
                  >
                    <NotebookPen className="w-3.5 h-3.5" /> Escribir mi respuesta en Mi Cuaderno
                  </button>
                ) : (
                  <form onSubmit={handleSaveReflection} className="space-y-3">
                    <label
                      htmlFor={`guide-reflection-${docData.slug}`}
                      className="text-rotulo font-bold uppercase tracking-rotulo text-oro block"
                    >
                      Anotación personal en Mi Cuaderno
                    </label>
                    <textarea
                      id={`guide-reflection-${docData.slug}`}
                      rows={3}
                      maxLength={4000}
                      value={reflectionDraft}
                      onChange={(e) => setReflectionDraft(e.target.value)}
                      placeholder="Escribe tu respuesta, una duda o una cita que desees conservar..."
                      className={`w-full rounded-xl border p-3.5 text-sm font-light focus:outline-none focus:border-gold bg-transparent ${activeTheme.border}`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 bg-navy text-warmwhite px-5 py-2 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" /> Guardar nota
                        </button>
                        <button
                          type="button"
                          onClick={() => setReflectionOpen(false)}
                          className={`text-xs hover:text-oro cursor-pointer ${activeTheme.muted}`}
                        >
                          Cerrar
                        </button>
                      </div>
                      {reflectionSaved && (
                        <span className="text-xs text-oro font-medium">
                          Guardada en Mi Cuaderno
                        </span>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </section>
          )}

          {/* Classical Bibliography */}
          {docData.sources && docData.sources.length > 0 && (
            <section
              id="guia-fuentes"
              className={`scroll-mt-16 p-6 sm:p-8 rounded-2xl border space-y-3 ${activeTheme.card}`}
            >
              <h3 className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                Fuentes y bibliografía de referencia
              </h3>
              <ul className="space-y-2 text-sm sm:text-base font-light">
                {docData.sources.map((src, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-oro pt-1 tabular-nums">
                      0{i + 1}.
                    </span>
                    <span>
                      <HighlightText text={src} query={searchQuery} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Series Continuation + Footer */}
          <footer className={`pt-8 border-t space-y-7 ${activeTheme.border}`}>
            {(adjacent.previous || adjacent.next) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {adjacent.previous ? (
                  <NavLink
                    to={`/lector/${adjacent.previous.slug}?vista=guia`}
                    className={`group p-5 rounded-xl border transition-colors hover:border-gold ${activeTheme.card}`}
                  >
                    <span className={`text-rotulo font-bold uppercase tracking-rotulo inline-flex items-center gap-1.5 ${activeTheme.muted}`}>
                      <ArrowLeft className="w-3 h-3" /> Guía anterior
                    </span>
                    <p className="font-serif text-lg mt-1.5 leading-snug group-hover:text-oro transition-colors">
                      {adjacent.previous.title}
                    </p>
                  </NavLink>
                ) : (
                  <div />
                )}

                {adjacent.next && (
                  <NavLink
                    to={`/lector/${adjacent.next.slug}?vista=guia`}
                    className={`group p-5 rounded-xl border transition-colors hover:border-gold text-right ${activeTheme.card}`}
                  >
                    <span className={`text-rotulo font-bold uppercase tracking-rotulo inline-flex items-center gap-1.5 justify-end ${activeTheme.muted}`}>
                      Siguiente guía <ArrowRight className="w-3 h-3" />
                    </span>
                    <p className="font-serif text-lg mt-1.5 leading-snug group-hover:text-oro transition-colors">
                      {adjacent.next.title}
                    </p>
                  </NavLink>
                )}
              </div>
            )}

            <div className="text-center space-y-5">
              <p className={`italic text-sm ${activeTheme.muted}`}>
                — Beit LaAmim · La tradición judía estudiada y comprendida —
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <NavLink
                  to={`/shiur/${docData.slug}`}
                  className="bg-navy text-warmwhite px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors inline-flex items-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Abrir shiur independiente
                </NavLink>
                <NavLink
                  to="/cuaderno"
                  className={`px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo border transition-colors hover:border-gold hover:text-oro ${activeTheme.border}`}
                >
                  Ir a Mi Cuaderno
                </NavLink>
              </div>
            </div>
          </footer>
        </article>
      </div>

      {/* Interactive Hebrew Glossary Definition Popover */}
      <GlossaryTermPopover
        term={activeGlossaryTerm}
        isDark={isDark}
        isSepia={theme === 'sepia'}
        saved={Boolean(activeGlossaryTerm && savedTermId === activeGlossaryTerm.id)}
        onClose={() => setActiveGlossaryTerm(null)}
        onSaveToNotebook={(term) => void handleSaveGlossaryTerm(term)}
      />
    </div>
  );
}
