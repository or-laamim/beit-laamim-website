import {Podcast,Medio} from '../components/Clase'
import {idSpotify} from '../utils/audio'
import {serializeStructuredNote} from '../utils/noteMetadata'
import { NavLink, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Columns2,
  Download,
  ExternalLink,
  FileText,
  Headphones,
  Minus,
  NotebookPen,
  Play,
  PlayCircle,
  Plus,
  Printer,
  Send,
} from 'lucide-react';
import { SHIURIM_DATA } from '../data';
import { SEO } from '../components/SEO';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useStudy } from '../contexts/StudyContext';
import { useMediaPlayer } from '../contexts/MediaPlayerContext';
import { extractYouTubeId, getShiurThumbnail } from '../utils/catalog';
import { trayecto } from '../utils/trayecto';
import { getFolioDocKey } from '../utils/folios';
import DocumentFolioViewer from '../components/DocumentFolioViewer';
import StudyGuideView, { type GuideTheme, type GuideThemeStyles } from '../components/StudyGuideView';
import ReaderNotesDrawer from '../components/ReaderNotesDrawer';
import { formatAnchorLabel, parseStructuredNote, type NoteAnchor } from '../utils/noteMetadata';

type ReaderTheme = GuideTheme;
type ReaderMode = 'pdf' | 'guide' | 'split';

const FONT_SIZES = [
  { label: 'Compacto', bodyClass: 'text-base leading-relaxed' },
  { label: 'Estándar', bodyClass: 'text-lg leading-[1.85]' },
  { label: 'Amplio', bodyClass: 'text-xl leading-[1.9]' },
  { label: 'Grande', bodyClass: 'text-2xl leading-[1.9]' },
];

export default function Reader() {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const docData = SHIURIM_DATA.find((s) => s.slug === id || s.id === id);

  const { isBookmarked, toggleBookmark, recordVisit, notes, saveNote } = useStudy();
  const { openMiniPlayer,closeMiniPlayer } = useMediaPlayer();

  const hasPdfFile = Boolean(docData?.has_pdf_file && docData?.pdf_url);
  const folioDocKey = getFolioDocKey(docData?.pdf_url);
  const videoId = extractYouTubeId(docData?.youtube_url);
  const podcastId = extractYouTubeId(docData?.podcast_youtube_url);
  const primaryMediaId = videoId || podcastId;
  const hasMedia = Boolean(primaryMediaId);

  const requestedView = searchParams.get('vista')||searchParams.get('modo');
  const requestedInitialPage = (() => {
    const raw = Number(searchParams.get('pagina'));
    return Number.isInteger(raw) && raw >= 1 ? raw : undefined;
  })();

  const resolveInitialMode = (): ReaderMode => {
    if (requestedView === 'dividida' && hasMedia) return 'split';
    if (requestedView === 'guia') return 'guide';
    if (requestedInitialPage && hasPdfFile) return 'pdf';
    if (hasPdfFile) return 'pdf';
    return 'guide';
  };

  const [mode, setMode] = useState<ReaderMode>(resolveInitialMode);
  const [splitTextTab, setSplitTextTab] = useState<'guide' | 'pdf' | 'notes'>(hasPdfFile?'pdf':'guide');
  const [pista,cambiarPista]=useState<'video'|'audio'>(()=>!videoId||(searchParams.get('medio')||searchParams.get('formato'))==='podcast'?'audio':'video')
  useEffect(()=>{if(mode==='split')closeMiniPlayer()},[mode,closeMiniPlayer])
  const [theme, setTheme] = useState<ReaderTheme>('light');
  const [fontStep, setFontStep] = useState<number>(1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [quickNote, setQuickNote] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const [notesDrawerOpen, setNotesDrawerOpen] = useState(false);
  const [activeFolioCtx, setActiveFolioCtx] = useState<{
    page: number;
    chapter?: string;
  } | null>(requestedInitialPage ? { page: requestedInitialPage } : null);
  const [requestedFolioJump, setRequestedFolioJump] = useState<{
    page: number;
    nonce: number;
  } | null>(null);
  const [drawerDraftPassage, setDrawerDraftPassage] = useState<{
    section: string;
    quote?: string;
  } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMode(resolveInitialMode());

    setScrollProgress(0);
    setDrawerDraftPassage(null);
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, requestedView, requestedInitialPage, hasPdfFile, hasMedia]);

  useEffect(() => {
    if (!docData) return;
    void recordVisit({
      shiurSlug: docData.slug,
      title: docData.title,
      category: docData.category,
      mode: mode === 'split' ? 'split' : 'lector',
    });
  }, [docData, mode, recordVisit]);

  const handleModeChange = (nextMode: ReaderMode) => {
    setMode(nextMode);
    if(nextMode==='split')setSplitTextTab(mode==='pdf'?'pdf':'guide');
    setRequestedFolioJump(null)
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('modo')
    nextParams.delete('seccion')
    nextParams.delete('pagina')
    if (nextMode === 'split') {
      nextParams.set('vista', 'dividida');
      nextParams.delete('pagina');
    } else if (nextMode === 'guide' && hasPdfFile) {
      nextParams.set('vista', 'guia');
      nextParams.delete('pagina');
    } else {
      nextParams.delete('vista');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleScroll = () => {
    if (contentRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
      const scrollable = scrollHeight - clientHeight;
      if (scrollable > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / scrollable) * 100)));
      }
    }
  };

  const handleActiveFolioChange = useCallback(
    (info: { page: number; chapter?: string }) => {
      setActiveFolioCtx((prev) =>
        prev && prev.page === info.page && prev.chapter === info.chapter
          ? prev
          : { page: info.page, chapter: info.chapter }
      );
    },
    []
  );

  const handleQuickNoteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!docData || !quickNote.trim()) return;
    await saveNote({
      shiurSlug: docData.slug,
      shiurTitle: docData.title,
      content: serializeStructuredNote({body:quickNote,anchor:activeFolioCtx&&hasPdfFile?{page:activeFolioCtx.page,mode:'pdf'}:{mode:'guide'}}),
    });
    setQuickNote('');
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 2500);
  };

  if (!docData) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center bg-warmwhite text-navy p-12 text-center">
        <SEO title="Documento no encontrado" robots="noindex, nofollow" />
        <FileText className="w-14 h-14 opacity-20 mb-4" />
        <h1 className="text-3xl font-serif mb-3">Documento no encontrado</h1>
        <p className="text-elegantgray font-light mb-8">
          Este material no está disponible en la dirección solicitada.
        </p>
        <NavLink
          to="/biblioteca"
          className="bg-navy text-warmwhite px-8 py-3.5 text-xs uppercase tracking-rotulo font-bold hover:bg-gold hover:text-navy transition-colors"
        >
          Volver a la biblioteca
        </NavLink>
      </div>
    );
  }

  const themeClasses: Record<ReaderTheme, GuideThemeStyles> = {
    light: {
      shell: 'bg-warmwhite text-navy',
      header: 'bg-white border-navy/10 text-navy',
      text: 'text-navy/90',
      muted: 'text-elegantgray',
      card: 'bg-ivory/75 border-navy/10',
      border: 'border-navy/10',
      subtleSurface: 'bg-ivory/60',
    },
    sepia: {
      shell: 'bg-[#F4ECD8] text-[#2C2416]',
      header: 'bg-[#EFE5CC] border-[#2C2416]/15 text-[#2C2416]',
      text: 'text-[#2C2416]/90',
      muted: 'text-[#6A5A42]',
      card: 'bg-[#EAE0C5] border-[#2C2416]/15',
      border: 'border-[#2C2416]/15',
      subtleSurface: 'bg-[#E6DAC0]',
    },
    dark: {
      shell: 'bg-[#121A24] text-[#F2EFE8]',
      header: 'bg-[#0E1620] border-white/10 text-[#F2EFE8]',
      text: 'text-[#F2EFE8]/90',
      muted: 'text-[#B3BDC9]',
      card: 'bg-[#182332] border-white/10',
      border: 'border-white/10',
      subtleSurface: 'bg-[#1A2636]',
    },
  };

  const useTextTheme = mode === 'guide' || (mode === 'split' && splitTextTab !== 'pdf');
  const activeTheme = useTextTheme ? themeClasses[theme] : themeClasses.light;
  const displayTitle =
    mode === 'pdf' && docData.pdf_title ? docData.pdf_title : docData.title;
  const saved = isBookmarked(docData.slug);
  const shiurNotes = notes.filter((n) => n.shiurSlug === docData.slug);
  const thumb = getShiurThumbnail(docData);
  const routeCtx = trayecto(docData.slug, searchParams);

  const defaultDrawerAnchor: NoteAnchor | undefined = (() => {
    if (drawerDraftPassage?.section) {
      return { section: drawerDraftPassage.section, mode: mode === 'split' ? 'split' : 'guide' };
    }
    if ((mode === 'pdf' || (mode === 'split' && splitTextTab === 'pdf')) && activeFolioCtx) {
      return {
        page: activeFolioCtx.page,
        chapter: activeFolioCtx.chapter,
        mode: 'pdf',
      };
    }
    return { section: 'Guía de estudio', mode: mode === 'split' ? 'split' : 'guide' };
  })();

  const handleJumpToFolioPage = (targetPage: number) => {
    if (!hasPdfFile) return;
    if (mode !== 'pdf') {
      handleModeChange('pdf');
    }
    setNotesDrawerOpen(false)
    setRequestedFolioJump({ page: targetPage, nonce: Date.now() });
  };

  const renderGuideContent = (isCompact = false) => (
    <StudyGuideView
      docData={docData}
      displayTitle={displayTitle}
      bodySizeClass={FONT_SIZES[fontStep].bodyClass}
      theme={theme}
      activeTheme={activeTheme}
      compact={isCompact}
      hasPdfFile={hasPdfFile}
      hasMedia={hasMedia}
      onSelectTheme={setTheme}
      onOpenPdf={hasPdfFile ? () => handleModeChange('pdf') : undefined}
      onOpenSplit={hasMedia ? () => handleModeChange('split') : undefined}
      onAnnotatePassage={(payload) => {
        setDrawerDraftPassage(payload);
        setNotesDrawerOpen(true);
      }}
    />
  );

  return (
    <div
      className={`marco-lectura w-full h-dvh flex flex-col overflow-hidden transition-colors duration-300 ${activeTheme.shell}`}
    >
      <SEO
        title={`Lector: ${displayTitle}`}
        description={docData.description}
        canonical={`/lector/${docData.slug}`}
      />

      {/* Top Distraction-Free Toolbar */}
      <header className={`flex-none flex flex-col relative z-40 border-b transition-colors ${activeTheme.header}`}>
        <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap sm:items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          {/* Left: Back Navigation + Title */}
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0 w-full sm:w-auto sm:flex-1">
            <NavLink
              to={routeCtx.retorno}
              aria-label={'Volver a ' + routeCtx.etiqueta}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-rotulo font-semibold hover:text-oro transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{routeCtx.etiqueta}</span>
            </NavLink>

            <div
              className={`w-px h-4 sm:h-5 shrink-0 ${
                theme === 'dark' && useTextTheme ? 'bg-white/15' : 'bg-navy/15'
              }`}
            />

            <NavLink
              to={routeCtx.acceso}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-rotulo font-semibold text-oro hover:underline shrink-0"
              aria-label="Abrir shiur aparte"
            >
              <PlayCircle className="w-4 h-4" />
              <span className="hidden xl:inline">Shiur aparte</span>
            </NavLink>

            <h1 className="font-serif text-base sm:text-xl tracking-wide truncate min-w-0 flex-1">
              {displayTitle}
            </h1>
          </div>

          {/* Right: Mode Switcher + Reading Controls + Bookmark + Download/Print */}
          <div className="acciones-lector flex items-center gap-2 flex-wrap lg:flex-nowrap justify-between sm:justify-end shrink-0 w-full sm:w-auto">
            {/* Mode Switcher: PDF / Guía / Pantalla Dividida */}
            {(hasPdfFile || hasMedia) && (
              <div
                role="tablist"
                aria-label="Modo de estudio en el lector"
                className={`inline-flex rounded-lg overflow-hidden border ${
                  theme === 'dark' && useTextTheme
                    ? 'border-white/15 bg-white/10'
                    : 'border-navy/15 bg-ivory/60'
                }`}
              >
                {hasPdfFile && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'pdf'}
                    onClick={() => handleModeChange('pdf')}
                    className={`px-2.5 sm:px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      mode === 'pdf'
                        ? theme === 'dark' && useTextTheme
                          ? 'bg-gold text-navy'
                          : 'bg-navy text-warmwhite'
                        : theme === 'dark' && useTextTheme
                          ? 'text-[#F2EFE8]/75 hover:text-[#F2EFE8]'
                          : 'text-navy/75 hover:text-navy'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" /> PDF
                  </button>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'guide'}
                  onClick={() => handleModeChange('guide')}
                  className={`px-2.5 sm:px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    mode === 'guide'
                      ? theme === 'dark' && useTextTheme
                        ? 'bg-gold text-navy'
                        : 'bg-navy text-warmwhite'
                      : theme === 'dark' && useTextTheme
                        ? 'text-[#F2EFE8]/75 hover:text-[#F2EFE8]'
                        : 'text-navy/75 hover:text-navy'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" /> Guía
                </button>
                {hasMedia && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'split'}
                    onClick={() => handleModeChange('split')}
                    className={`px-2.5 sm:px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      mode === 'split'
                        ? theme === 'dark' && useTextTheme
                          ? 'bg-gold text-navy'
                          : 'bg-navy text-warmwhite'
                        : theme === 'dark' && useTextTheme
                          ? 'text-[#F2EFE8]/75 hover:text-[#F2EFE8]'
                          : 'text-navy/75 hover:text-navy'
                    }`}
                  >
                    <Columns2 className="w-3.5 h-3.5" /> Dividida
                  </button>
                )}
              </div>
            )}

            {useTextTheme && (
              <div className="flex items-center gap-1.5">
                <div
                  className={`inline-flex items-center border rounded-lg overflow-hidden ${activeTheme.border}`}
                  aria-label="Tamaño de letra"
                >
                  <button
                    type="button"
                    onClick={() => setFontStep((s) => Math.max(0, s - 1))}
                    disabled={fontStep === 0}
                    aria-label="Disminuir tamaño de texto"
                    className="px-2 py-1.5 hover:text-oro disabled:opacity-30 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-1.5 text-rotulo font-bold uppercase select-none">Aa</span>
                  <button
                    type="button"
                    onClick={() => setFontStep((s) => Math.min(FONT_SIZES.length - 1, s + 1))}
                    disabled={fontStep === FONT_SIZES.length - 1}
                    aria-label="Aumentar tamaño de texto"
                    className="px-2 py-1.5 hover:text-oro disabled:opacity-30 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div
                  className={`hidden md:inline-flex items-center border rounded-lg p-0.5 gap-0.5 ${activeTheme.border}`}
                  role="group"
                  aria-label="Tema de lectura"
                >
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
                      onClick={() => setTheme(item.id)}
                      aria-pressed={theme === item.id}
                      className={`px-2 py-1 text-rotulo font-bold uppercase tracking-[0.12em] rounded cursor-pointer transition-colors ${
                        theme === item.id ? 'bg-gold text-navy' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setDrawerDraftPassage(null);
                setNotesDrawerOpen(true);
              }}
              aria-label={`Abrir panel lateral de notas (${shiurNotes.length})`}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 border rounded-lg text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer whitespace-nowrap ${
                notesDrawerOpen
                  ? 'bg-gold text-navy border-gold'
                  : `${activeTheme.border} hover:border-gold hover:text-oro`
              }`}
            >
              <NotebookPen className="w-3.5 h-3.5" />
              <span className="rotulo-notas">Notas</span>
              {shiurNotes.length > 0 && (
                <span className="font-mono tabular-nums text-rotulo opacity-80">
                  ({shiurNotes.length})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                void toggleBookmark({
                  slug: docData.slug,
                  title: docData.title,
                  category: docData.category,
                })
              }
              aria-label={saved ? 'Quitar estudio guardado' : 'Guardar estudio'}
              aria-pressed={saved}
              className={`p-2 border rounded-lg transition-colors cursor-pointer ${
                saved
                  ? 'bg-gold/20 border-gold text-oro'
                  : `${activeTheme.border} hover:border-gold hover:text-oro`
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-gold' : ''}`} />
            </button>

            {hasPdfFile && docData.pdf_url ? (
              <a
                href={docData.pdf_url}
                aria-label="Descargar PDF" download
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy text-warmwhite hover:bg-gold hover:text-navy transition-colors text-rotulo font-bold tracking-rotulo uppercase rounded-lg"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">PDF</span>
              </a>
            ) : (
              <button
                type="button"
                aria-label="Imprimir guía" onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy text-warmwhite hover:bg-gold hover:text-navy transition-colors text-rotulo font-bold tracking-rotulo uppercase rounded-lg cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Imprimir</span>
              </button>
            )}
          </div>
        </div>

        {/* Reading Progress Bar */}
        {mode === 'guide' && (
          <div className="h-1 bg-current/10 w-full">
            <div
              className="h-full bg-gold transition duration-150 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        )}
      </header>

      {/* Fluid Mode Transition Surface */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${docData.slug}-${mode}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-0 flex-1 flex flex-col overflow-hidden"
        >
          {/* MODE 1: PDF / FOLIO ORIGINAL */}
          {mode === 'pdf' && hasPdfFile && docData.pdf_url ? (
            folioDocKey ? (
              <main className="min-h-0 flex-1 flex flex-col overflow-hidden">
                <DocumentFolioViewer
                  docKey={folioDocKey}
                  title={docData.pdf_title || docData.title}
                  pdfUrl={docData.pdf_url}
                  initialPage={requestedInitialPage}
                  requestedPage={requestedFolioJump}
                  onOpenSplit={hasMedia ? () => handleModeChange('split') : undefined}
                  onActivePageChange={handleActiveFolioChange}
                />
          </main>
        ) : (
          <main className="flex-grow flex flex-col bg-[#222831] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-2.5 bg-navy text-warmwhite/85 text-xs border-b border-white/10">
              <span>
                Cuaderno PDF original · <strong>{docData.pdf_title || docData.title}</strong>
              </span>
              <div className="flex items-center gap-4">
                {hasMedia && (
                  <button
                    type="button"
                    onClick={() => handleModeChange('split')}
                    className="inline-flex items-center gap-1.5 text-sand hover:text-oro font-semibold uppercase tracking-rotulo text-rotulo cursor-pointer"
                  >
                    <Columns2 className="w-3.5 h-3.5" /> Abrir junto al shiur
                  </button>
                )}
                <a
                  href={docData.pdf_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-oro hover:underline font-semibold uppercase tracking-rotulo text-rotulo"
                >
                  Pestaña aparte <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <iframe
              src={`${docData.pdf_url}#view=FitH`}
              title={docData.pdf_title || docData.title}
              className="w-full flex-grow border-0 bg-white"
            />
          </main>
        )
      ) : mode === 'split' && primaryMediaId ? (
        /* MODE 2: SPLIT-SCREEN (SHIUR MEDIA + READER + NOTES) */
        <main className="split-lector">
          <section className="bg-navy text-warmwhite overflow-auto">
            {videoId&&podcastId&&<div className="fuente-audio"><button aria-pressed={pista==='video'} onClick={()=>cambiarPista('video')}>Video</button><button aria-pressed={pista==='audio'} onClick={()=>cambiarPista('audio')}>Pódcast</button></div>}
            {podcastId&&(pista==='audio'||!videoId)?(idSpotify(docData.spotify_url)?
              <Podcast id={idSpotify(docData.spotify_url)!} yt={podcastId} title={docData.title}/>:<Medio audio id={podcastId} titulo={docData.title}/>):
              <Medio key={videoId} audio={false} id={videoId} titulo={docData.title}/>}
          </section>
          {/* Right Pane: Tabs (Guía / PDF / Notas rápidas) */}
          <section className="min-h-0 min-w-0 flex flex-col overflow-hidden">
            <div className={`flex items-center gap-5 px-6 py-2.5 border-b ${activeTheme.border}`}>
              <button
                type="button"
                onClick={() => setSplitTextTab('guide')}
                className={`text-rotulo font-bold uppercase tracking-rotulo py-1 border-b-2 cursor-pointer transition-colors ${
                  splitTextTab === 'guide'
                    ? 'border-gold text-oro'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                Guía de fuentes
              </button>
              {hasPdfFile && (
                <button
                  type="button"
                  onClick={() => setSplitTextTab('pdf')}
                  className={`text-rotulo font-bold uppercase tracking-rotulo py-1 border-b-2 cursor-pointer transition-colors ${
                    splitTextTab === 'pdf'
                      ? 'border-gold text-oro'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  PDF original
                </button>
              )}
              <button
                type="button"
                onClick={() => setSplitTextTab('notes')}
                className={`text-rotulo font-bold uppercase tracking-rotulo py-1 border-b-2 cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                  splitTextTab === 'notes'
                    ? 'border-gold text-oro'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <NotebookPen className="w-3.5 h-3.5" /> Mis notas ({shiurNotes.length})
              </button>
            </div>

            {splitTextTab === 'pdf' && hasPdfFile && docData.pdf_url ? (
              folioDocKey ? (
                <DocumentFolioViewer
                  docKey={folioDocKey}
                  title={docData.pdf_title || docData.title}
                  pdfUrl={docData.pdf_url}
                  initialPage={requestedInitialPage}
                  requestedPage={requestedFolioJump}
                  compact
                  onActivePageChange={handleActiveFolioChange}
                />
              ) : (
                <iframe
                  src={`${docData.pdf_url}#view=FitH`}
                  title={docData.pdf_title || docData.title}
                  className="w-full flex-grow border-0 bg-white"
                />
              )
            ) : splitTextTab === 'notes' ? (
              <div className="flex-grow overflow-y-auto p-6 sm:p-8 space-y-6">
                <form onSubmit={handleQuickNoteSubmit} className="space-y-3">
                  <label
                    htmlFor="split-quick-note"
                    className="text-rotulo font-bold uppercase tracking-rotulo text-oro block"
                  >
                    Apunte rápido mientras estudias
                  </label>
                  <textarea
                    id="split-quick-note"
                    rows={4}
                    maxLength={4000}
                    value={quickNote}
                    onChange={(e) => setQuickNote(e.target.value)}
                    placeholder="Anota citas, preguntas o conclusiones clave..."
                    className={`w-full rounded-xl border p-4 text-sm font-light focus:outline-none focus:border-gold bg-transparent ${activeTheme.border}`}
                  />
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-navy text-warmwhite px-6 py-2.5 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Guardar en Mi Cuaderno
                    </button>
                    {noteSavedFeedback && (
                      <span className="text-xs text-oro font-medium">Nota guardada</span>
                    )}
                  </div>
                </form>

                <div className="space-y-3 pt-4 border-t border-current/10">
                  {shiurNotes.length === 0 ? (
                    <p className={`text-sm font-light ${activeTheme.muted}`}>
                      Todavía no has tomado notas para este estudio.
                    </p>
                  ) : (
                    shiurNotes.map((n) => {
                      const parsed = parseStructuredNote(n.content);
                      const anchorText = formatAnchorLabel(parsed.anchor);
                      return (
                        <div key={n.id} className={`p-5 rounded-xl border space-y-2.5 ${activeTheme.card}`}>
                          {(anchorText || parsed.tags.length > 0) && (
                            <div className="flex flex-wrap items-center gap-2 text-rotulo uppercase tracking-rotulo font-bold">
                              {anchorText && <span className="text-oro">{anchorText}</span>}
                              {anchorText && parsed.tags.length > 0 && (
                                <span aria-hidden="true" className="opacity-40">·</span>
                              )}
                              {parsed.tags.length > 0 && (
                                <span className={activeTheme.muted}>{parsed.tags.join(' · ')}</span>
                              )}
                            </div>
                          )}
                          {parsed.quote && (
                            <blockquote className={`text-xs italic leading-relaxed px-3 py-2 rounded-lg border ${activeTheme.border}`}>
                              «{parsed.quote}»
                            </blockquote>
                          )}
                          {parsed.body && (
                            <p className="text-sm font-light leading-relaxed whitespace-pre-wrap">
                              {parsed.body}
                            </p>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-grow overflow-y-auto">{renderGuideContent(true)}</div>
            )}
          </section>
        </main>
      ) : (
        /* MODE 3: SOLO DISTRACTION-FREE READING GUIDE */
        <main ref={contentRef} onScroll={handleScroll} className="min-h-0 flex-1 w-full overflow-y-auto">
          {renderGuideContent(false)}
        </main>
      )}
        </motion.div>
      </AnimatePresence>

      {/* Slide-over Active Study Notes Drawer */}
      <ReaderNotesDrawer
        open={notesDrawerOpen}
        onAudio={podcastId&&mode!=='split'?()=>{setNotesDrawerOpen(false);openMiniPlayer(docData,'podcast')}:undefined}
        onClose={() => {
          setNotesDrawerOpen(false);
          setDrawerDraftPassage(null);
        }}
        shiurSlug={docData.slug}
        shiurTitle={docData.title}
        defaultAnchor={defaultDrawerAnchor}
        prefilledQuote={drawerDraftPassage?.quote}
        onClearPrefilledQuote={() => setDrawerDraftPassage(null)}
        onJumpToPage={folioDocKey ? handleJumpToFolioPage : undefined}
        theme={useTextTheme ? theme : 'light'}
      />
    </div>
  );
}
