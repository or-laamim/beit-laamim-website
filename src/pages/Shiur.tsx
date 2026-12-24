import { SITIO } from '../utils/sitio';
import {Miniatura} from '../components/Miniatura'
import {getPrimaryMediaYouTubeId} from '../utils/catalog'
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useParams, NavLink, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Columns2,
  Download,
  ExternalLink,
  Headphones,
  NotebookPen,
  Play,
  Radio,
  RefreshCw,
  Save,
  ScrollText,
  Trash2,
  Video,
} from 'lucide-react';
import { SHIURIM_DATA } from '../data';
import { SEO } from '../components/SEO';
import SpotifyEmbed from '../components/SpotifyEmbed';
import {
  extractYouTubeId,
  formatStudyFormats,
  getAdjacentShiurim,
  getFallbackArtwork,
  getReflectionQuestions,
  getShiurThumbnail,
} from '../utils/catalog';
import { idSpotify } from '../utils/audio';
import { trayecto } from '../utils/trayecto';
import { useStudy } from '../contexts/StudyContext';
import { useMediaPlayer } from '../contexts/MediaPlayerContext';
import { BLUEPRINT_LIMITS } from '../utils/studyValidation';
import { formatAnchorLabel, parseStructuredNote } from '../utils/noteMetadata';

type YTPlayerInstance = {
  getCurrentTime: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
};

type YTApi = {
  Player: new (frame: HTMLIFrameElement, options: Record<string, unknown>) => YTPlayerInstance;
};

let ytApiPromise: Promise<YTApi> | undefined;

function loadYouTubeApi(): Promise<YTApi> {
  const w = window as Window & { YT?: YTApi; onYouTubeIframeAPIReady?: () => void };
  if (w.YT?.Player) return Promise.resolve(w.YT);
  return (ytApiPromise ??= new Promise<YTApi>((resolve, reject) => {
    const prev = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (w.YT) resolve(w.YT);
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => {
      ytApiPromise = undefined;
      reject(new Error('YouTube API unavailable'));
    };
    document.head.appendChild(script);
  }));
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function readLocal(key: string): string {
  try {
    return localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

function writeLocal(key: string, value: string): boolean {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

function YouTubeStudyPlayer({
  videoId,
  title,
  duration,
  isAudio,
  thumbnailSrc,
  fallbackSrc,
}: {
  videoId: string;
  title: string;
  duration: string;
  isAudio: boolean;
  thumbnailSrc: string;
  fallbackSrc: string;
}) {
  const storageKey = `beit.video.${videoId}`;
  const [startAt, setStartAt] = useState<number | null>(null);
  const [savedMarker, setSavedMarker] = useState<number>(() =>
    Math.max(0, Number(readLocal(storageKey)) || 0)
  );
  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isSlow, setIsSlow] = useState(false);
  const [reloadCount, setReloadCount] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);

  useEffect(() => {
    setStartAt(null);
    setSavedMarker(Math.max(0, Number(readLocal(`beit.video.${videoId}`)) || 0));
    setPlayerReady(false);
    setIsPlaying(false);
    setHasError(false);
    setIsSlow(false);
    setStatusMessage('');
  }, [videoId]);

  useEffect(() => {
    if (startAt === null) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled && !playerRef.current?.getCurrentTime?.()) {
        setIsSlow(true);
      }
    }, 14000);

    loadYouTubeApi()
      .then((yt) => {
        if (!iframeRef.current || cancelled) return;
        playerRef.current = new yt.Player(iframeRef.current, {
          events: {
            onReady: () => {
              if (!cancelled) setPlayerReady(true);
            },
            onError: () => {
              if (!cancelled) setHasError(true);
            },
            onStateChange: (ev: { data: number }) => {
              if (!cancelled && ev.data === 1) {
                setIsPlaying(true);
                setIsSlow(false);
                setHasError(false);
                window.clearTimeout(timer);
              }
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setStatusMessage('Las marcas de tiempo requieren conexión con YouTube.');
        }
      });

    return () => {
      window.clearTimeout(timer);
      cancelled = true;
      playerRef.current = null;
    };
  }, [startAt, reloadCount]);

  const handleMarkTime = () => {
    const sec = Math.floor(playerRef.current?.getCurrentTime?.() || 0);
    if (!sec) {
      setStatusMessage('Inicia la reproducción antes de marcar el minuto.');
      return;
    }
    setSavedMarker(sec);
    setStatusMessage(
      writeLocal(storageKey, String(sec))
        ? `Marca guardada en ${formatSeconds(sec)} en este dispositivo.`
        : 'Marca guardada temporalmente en esta sesión.'
    );
  };

  return (
    <div className="space-y-3">
      <div className="w-full aspect-video rounded-3xl overflow-hidden bg-charcoal shadow-2xl border border-navy/10 relative">
        {startAt !== null ? (
          <iframe
            key={`${videoId}-${reloadCount}`}
            ref={iframeRef}
            onError={() => setHasError(true)}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&playsinline=1&autoplay=1&rel=0&start=${startAt}&origin=${encodeURIComponent(window.location.origin)}`}
            title={`${isAudio ? 'Pódcast · ' : 'Video · '}${title}`}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setStartAt(0)}
            aria-label={
              isAudio
                ? `Reproducir episodio en audio: ${title}`
                : `Reproducir shiur en video: ${title}`
            }
            className="group relative w-full h-full block text-left cursor-pointer"
          >
            <Miniatura video={videoId} fondo={fallbackSrc} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" prioritaria/>
            <div className="absolute inset-0 bg-navy/45 group-hover:bg-navy/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-warmwhite/95 text-navy shadow-2xl flex items-center justify-center group-hover:bg-gold transition-colors">
                {isAudio ? (
                  <Headphones className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 fill-navy ml-1" />
                )}
              </div>
              <span className="text-rotulo uppercase tracking-rotulo font-bold text-warmwhite bg-navy/75 backdrop-blur-md px-5 py-2 rounded-full">
                {isAudio ? 'Reproducir pódcast en YouTube' : 'Reproducir shiur'} · {duration}
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Media Utility Strip: Direct YouTube link + Timestamp Bookmarks */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-1 text-xs text-elegantgray">
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-navy hover:text-oro font-bold uppercase tracking-rotulo text-rotulo transition-colors"
        >
          Ver en YouTube <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <div className="flex flex-wrap items-center gap-2.5">
          {(hasError || isSlow) && (
            <button
              type="button"
              onClick={() => {
                setReloadCount((c) => c + 1);
                setPlayerReady(false);
                setHasError(false);
                setIsSlow(false);
                setIsPlaying(false);
                setStatusMessage('');
              }}
              className="inline-flex items-center gap-1 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Recargar
            </button>
          )}

          {playerReady && isPlaying && (
            <button
              type="button"
              onClick={handleMarkTime}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-ivory border border-navy/15 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:border-gold hover:text-oro transition-colors cursor-pointer"
            >
              <BookmarkPlus className="w-3.5 h-3.5 text-oro" /> Marcar minuto
            </button>
          )}

          {savedMarker > 0 && (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  playerReady
                    ? playerRef.current?.seekTo(savedMarker, true)
                    : setStartAt(savedMarker)
                }
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-navy text-warmwhite text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
              >
                Retomar en {formatSeconds(savedMarker)}
              </button>
              <button
                type="button"
                aria-label="Borrar marca de tiempo"
                onClick={() => {
                  setSavedMarker(0);
                  writeLocal(storageKey, '');
                  setStatusMessage('');
                }}
                className="p-1.5 text-elegantgray hover:text-navy cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {isSlow && !hasError && !isPlaying && (
        <p role="status" className="text-xs text-elegantgray px-2">
          Si el episodio sigue en pausa, pulsa ▶ dentro del reproductor o abre el enlace directo en YouTube.
        </p>
      )}
      {(hasError || statusMessage) && (
        <p role="status" className="text-xs text-navy/80 px-2">
          {hasError
            ? 'El reproductor no está disponible en este momento. Puedes abrir este estudio directamente en YouTube.'
            : statusMessage}
        </p>
      )}
    </div>
  );
}

export default function Shiur() {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const shiur = SHIURIM_DATA.find((s) => s.slug === id || s.id === id);

  const {
    user,
    recordVisit,
    isBookmarked,
    toggleBookmark,
    checkpoints,
    saveCheckpoint,
    notes,
    saveNote,
  } = useStudy();
  const { activeShiur,openMiniPlayer,closeMiniPlayer } = useMediaPlayer()
  useEffect(()=>{closeMiniPlayer()},[id,closeMiniPlayer])

  const [podcastSource, setPodcastSource] = useState<'spotify' | 'youtube'>('spotify');
  const [spotifyFailed, setSpotifyFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const existingCheckpoint = shiur ? checkpoints[shiur.slug] : undefined;
  const [checkedPrompts, setCheckedPrompts] = useState<string[]>([]);
  const [reflectionText, setReflectionText] = useState('');
  const [checkpointSavedMsg, setCheckpointSavedMsg] = useState('');

  const [quickNoteText, setQuickNoteText] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState('');

  useEffect(() => {
    setPodcastSource('spotify');
    setSpotifyFailed(false);
    setOpenFaqIndex(0);
    setCheckpointSavedMsg('');
    setNoteSavedMsg('');
    setQuickNoteText('');
  }, [id]);

  useEffect(() => {
    if (!shiur) return;
    void recordVisit({
      shiurSlug: shiur.slug,
      title: shiur.title,
      category: shiur.category,
      mode: 'shiur',
    });
  }, [shiur?.slug, shiur?.title, shiur?.category, recordVisit]);

  useEffect(() => {
    if (!shiur) return;
    setCheckedPrompts(existingCheckpoint?.completedPrompts || []);
    setReflectionText(existingCheckpoint?.reflection || '');
  }, [shiur?.slug, existingCheckpoint]);

  if (!shiur) {
    return (
      <div className="w-full flex-grow flex flex-col items-center justify-center px-6 py-40 bg-warmwhite min-h-[70vh] text-center">
        <SEO title="Estudio no encontrado" robots="noindex, nofollow" />
        <span className="text-rotulo uppercase tracking-rotulo text-oro font-bold mb-4">
          Catálogo Beit LaAmim
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-navy mb-4">Estudio no encontrado</h1>
        <p className="text-elegantgray font-light max-w-md mb-8">
          No encontramos este shiur en el archivo. Puedes volver al catálogo completo de series.
        </p>
        <NavLink
          to="/series"
          className="bg-navy text-warmwhite px-8 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
        >
          Volver a series
        </NavLink>
      </div>
    );
  }

  const videoId = extractYouTubeId(shiur.youtube_url);
  const podcastYtId = extractYouTubeId(shiur.podcast_youtube_url);
  const spotifyEpisodeId = idSpotify(shiur.spotify_url);

  const hasVideo = Boolean(videoId);
  const hasPodcast = Boolean(podcastYtId || spotifyEpisodeId);
  const isAudioMode =
    !hasVideo || (hasPodcast && searchParams.get('medio') === 'podcast');

  const mainEmbedId = videoId || podcastYtId;
  const activeYtId = isAudioMode ? podcastYtId : videoId;

  const thumbnail = getShiurThumbnail(shiur);
  const bgImage = getFallbackArtwork(shiur);
  const seriesStr = shiur.subseries ? `${shiur.series} · ${shiur.subseries}` : shiur.series;
  const { previous, next, related } = getAdjacentShiurim(SHIURIM_DATA, shiur.slug);
  const routeCtx = trayecto(shiur.slug, searchParams);

  const hasPdfFile = Boolean(shiur.has_pdf_file && shiur.pdf_url);
  const bookmarked = isBookmarked(shiur.slug);
  const reflectionQuestions = getReflectionQuestions(shiur);
  const isStudied = Boolean(existingCheckpoint?.completed);
  const shiurNotes = notes.filter((n) => n.shiurSlug === shiur.slug);

  const switchMediaMode = (mode: 'video' | 'podcast') => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('medio', mode);
    setSearchParams(nextParams, { replace: true });
  };

  const togglePromptCheck = (promptId: string) => {
    setCheckedPrompts((prev) =>
      prev.includes(promptId) ? prev.filter((item) => item !== promptId) : [...prev, promptId]
    );
    setCheckpointSavedMsg('');
  };

  const handleSaveCheckpoint = async (markCompleted: boolean) => {
    await saveCheckpoint({
      shiurSlug: shiur.slug,
      completedPrompts: checkedPrompts,
      reflection: reflectionText,
      completed: markCompleted,
    });
    setCheckpointSavedMsg(
      markCompleted
        ? user
          ? 'Reflexión guardada y marcada como estudiada en la nube.'
          : 'Reflexión guardada y marcada como estudiada en tu cuaderno.'
        : 'Borrador de reflexión guardado.'
    );
  };

  const handleSaveQuickNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!quickNoteText.trim()) return;
    await saveNote({
      shiurSlug: shiur.slug,
      shiurTitle: shiur.title,
      content: quickNoteText,
    });
    setQuickNoteText('');
    setNoteSavedMsg('Nota guardada en Mi Cuaderno.');
  };

  const exportableText = [
    shiur.title,
    `Serie: ${seriesStr}`,
    '',
    reflectionText ? `Síntesis personal:\n${reflectionText}\n` : '',
    shiurNotes.length > 0
      ? `Notas de estudio:\n${shiurNotes
          .map((n, idx) => {
            const parsed = parseStructuredNote(n.content);
            const anchor = formatAnchorLabel(parsed.anchor);
            const prefix = anchor ? `[${anchor}] ` : '';
            const quotePart = parsed.quote ? `«${parsed.quote}»\n   ` : '';
            return `${idx + 1}. ${prefix}${quotePart}${parsed.body}`.trim();
          })
          .join('\n')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  const faqItems = [
    {
      question: `¿De qué trata el estudio «${shiur.title}»?`,
      answer: `${shiur.description} Forma parte de la línea de ${shiur.category} (${seriesStr}) dentro del Beit Midrash digital Beit LaAmim.`,
    },
    {
      question: '¿Qué nivel previo necesito para aprovechar este shiur?',
      answer: `Este estudio está clasificado en nivel ${shiur.level}. Puede estudiarse de manera independiente y también se integra en nuestras rutas guiadas de aprendizaje.`,
    },
    {
      question: '¿Qué fuentes clásicas se consultan en esta clase?',
      answer:
        shiur.sources && shiur.sources.length > 0
          ? `Entre las fuentes principales citadas y analizadas se encuentran: ${shiur.sources.join(', ')}.`
          : 'El estudio se apoya en el Tanaj, la literatura rabínica clásica y comentaristas tradicionales en su contexto histórico.',
    },
    {
      question: '¿Cuenta con material escrito para repasar o estudiar en grupo?',
      answer: hasPdfFile
        ? `Sí. Incluye el documento «${shiur.pdf_title || shiur.title}», disponible tanto en el lector integrado como en descarga directa en PDF.`
        : 'Sí. Incluye una guía de estudio interactiva en nuestro lector con textos de referencia, citas en hebreo y comentarios.',
    },
  ];

  const learningResourceSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: shiur.title,
    description: shiur.description,
    educationalLevel: shiur.level,
    inLanguage: 'es',
    url: `${SITIO}/shiur/${shiur.slug}`,
    provider: {
      '@type': 'Organization',
      name: 'Beit LaAmim',
      url: SITIO,
      logo: {
        '@type': 'ImageObject',
        url: `${SITIO}/vissual-assets/beit_laamim_logo_azul_transparente_clean.png`,
      },
    },
    ...(mainEmbedId
      ? {
          video: {
            '@type': 'VideoObject',
            name: shiur.title,
            description: shiur.description,
            thumbnailUrl: `https://img.youtube.com/vi/${mainEmbedId}/hqdefault.jpg`,
            embedUrl: `https://www.youtube.com/embed/${mainEmbedId}`,
          },
        }
      : {}),
  });

  const breadcrumbSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
      { '@type': 'ListItem', position: 2, name: 'Series', item: `${SITIO}/series` },
      {
        '@type': 'ListItem',
        position: 3,
        name: shiur.title,
        item: `${SITIO}/shiur/${shiur.slug}`,
      },
    ],
  });

  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  });

  return (
    <div className="w-full flex-grow flex flex-col font-sans bg-warmwhite text-navy">
      <SEO
        title={shiur.title}
        description={shiur.description}
        type="article"
        canonical={`/shiur/${shiur.slug}`}
        image={thumbnail.isYouTube ? thumbnail.src : bgImage}
        schema={[learningResourceSchema, breadcrumbSchema, faqSchema]}
      />

      {/* Editorial Hero */}
      <section className="superficie-oscura relative pt-36 pb-20 md:pt-40 md:pb-24 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center">
        <div className="absolute inset-0 z-0">
          <img src={bgImage} alt="" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/70" />
        </div>

        <div className="relative z-10 max-w-[920px] mx-auto px-6 w-full text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center justify-center gap-2 text-rotulo uppercase tracking-rotulo text-warmwhite/65 mb-6"
          >
            <NavLink to="/" className="hover:text-oro transition-colors">
              Inicio
            </NavLink>
            <span>/</span>
            <NavLink
              to={routeCtx.ruta ? `/rutas/${routeCtx.ruta.slug}` : shiur.path === '/biblioteca' ? '/biblioteca' : '/series'}
              className="hover:text-oro transition-colors"
            >
              {routeCtx.ruta ? routeCtx.ruta.title : shiur.path === '/biblioteca' ? 'Biblioteca' : 'Series'}
            </NavLink>
            <span>/</span>
            <NavLink
              to={`/series?categoria=${encodeURIComponent(shiur.category)}`}
              className="hover:text-oro transition-colors"
            >
              {shiur.category}
            </NavLink>
          </nav>

          {/* Unboxed Metadata */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-rotulo font-bold uppercase tracking-rotulo text-oro mb-6">
            <span>{shiur.category}</span>
            <span className="text-warmwhite/30">·</span>
            <span>{shiur.level}</span>
            {shiur.duration && (
              <>
                <span className="text-warmwhite/30">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {shiur.duration}
                </span>
              </>
            )}
            <span className="text-warmwhite/30">·</span>
            <span>{formatStudyFormats(shiur.format)}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warmwhite font-medium leading-[1.08] tracking-tight">
            {shiur.title}
          </h1>

          {shiur.subtitle && (
            <p className="text-base sm:text-lg text-sand/95 font-light mt-4 max-w-2xl">
              {shiur.subtitle}
            </p>
          )}

          <div className="text-rotulo font-bold tracking-rotulo uppercase text-warmwhite/60 pt-6 mt-7 border-t border-white/15">
            Serie: {seriesStr}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="w-full bg-warmwhite pb-28 pt-12 md:pt-16">
        <div className="max-w-[920px] mx-auto px-6 w-full space-y-12">
          {shiur.tags?.includes('Yeshúa') && (
            <p className="perspectiva">
              <strong>Perspectiva de este estudio.</strong> Lectura histórica y textual de Yeshúa
              dentro del judaísmo del Segundo Templo, escrita desde la convicción mesiánica de Or
              LaAmim.
            </p>
          )}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <NavLink
                to={routeCtx.ruta ? routeCtx.volver : shiur.path === '/biblioteca' ? '/biblioteca' : '/series'}
                className="inline-flex items-center gap-2 text-elegantgray hover:text-navy transition-colors font-bold text-rotulo tracking-rotulo uppercase"
              >
                <ArrowLeft className="w-3.5 h-3.5" />{' '}
                {routeCtx.ruta
                  ? `Volver a ${routeCtx.ruta.title}`
                  : `Volver a ${shiur.path === '/biblioteca' ? 'biblioteca' : 'series'}`}
              </NavLink>

              {shiur.material_type !== 'none' && (
                <NavLink
                  to={routeCtx.lectura}
                  className="inline-flex items-center gap-2 text-navy hover:text-oro transition-colors font-bold text-rotulo tracking-rotulo uppercase"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Abrir en el Lector
                </NavLink>
              )}
            </div>

            {/* Study Action Bar: Bookmark, Persistent Mini-Player, Split-Screen, Notebook */}
            <div className="flex flex-wrap items-center gap-2 p-3.5 bg-ivory/75 border border-navy/10 rounded-2xl">
              <button
                type="button"
                onClick={() =>
                  void toggleBookmark({
                    slug: shiur.slug,
                    title: shiur.title,
                    category: shiur.category,
                  })
                }
                aria-pressed={bookmarked}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-rotulo font-bold uppercase tracking-rotulo border transition-colors cursor-pointer whitespace-nowrap ${
                  bookmarked
                    ? 'bg-navy text-warmwhite border-navy'
                    : 'bg-warmwhite text-navy border-navy/15 hover:border-gold'
                }`}
              >
                {bookmarked ? (
                  <BookmarkCheck className="w-3.5 h-3.5 text-oro" />
                ) : (
                  <Bookmark className="w-3.5 h-3.5" />
                )}
                {bookmarked ? 'Guardado' : 'Guardar marcador'}
              </button>

              {mainEmbedId && (
                <button
                  type="button"
                  onClick={() => openMiniPlayer(shiur, isAudioMode ? 'podcast' : 'video')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-rotulo font-bold uppercase tracking-rotulo bg-warmwhite text-navy border border-navy/15 hover:border-gold hover:text-oro transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Radio className="w-3.5 h-3.5 text-oro" /> Minirreproductor
                </button>
              )}

              {shiur.material_type !== 'none' && (
                <NavLink
                  to={`/lector/${shiur.slug}?vista=dividida&desde=clase${isAudioMode?'&medio=podcast':''}${routeCtx.ruta ? `&ruta=${routeCtx.ruta.slug}` : ''}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-rotulo font-bold uppercase tracking-rotulo bg-warmwhite text-navy border border-navy/15 hover:border-gold hover:text-oro transition-colors whitespace-nowrap"
                >
                  <Columns2 className="w-3.5 h-3.5 text-oro" /> Pantalla dividida
                </NavLink>
              )}

              <NavLink
                to="/cuaderno"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-rotulo font-bold uppercase tracking-rotulo text-elegantgray hover:text-navy transition-colors sm:ml-auto whitespace-nowrap"
              >
                <NotebookPen className="w-3.5 h-3.5" /> Mi Cuaderno
              </NavLink>
            </div>
          </div>

          {/* Unified Study Media Stage (Video / Podcast + Spotify Primary & YouTube Fallback) */}
          {activeShiur?.slug===shiur.slug?<button type="button" onClick={closeMiniPlayer} className="rounded-xl border p-4 text-navy">Volver al reproductor de la clase</button>:(hasVideo || hasPodcast) && (
            <section id="reproductor"  className="space-y-5">
              {/* Format Switcher when both Video & Podcast exist */}
              {hasVideo && hasPodcast && (
                <div
                  role="tablist"
                  aria-label="Formato de estudio"
                  className="inline-flex items-center border border-navy/15 rounded-xl overflow-hidden bg-ivory/75 p-1 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isAudioMode}
                    onClick={() => switchMediaMode('video')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${
                      !isAudioMode
                        ? 'bg-navy text-warmwhite'
                        : 'text-navy/75 hover:text-navy'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" /> Video
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isAudioMode}
                    onClick={() => switchMediaMode('podcast')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${
                      isAudioMode
                        ? 'bg-navy text-warmwhite'
                        : 'text-navy/75 hover:text-navy'
                    }`}
                  >
                    <Headphones className="w-3.5 h-3.5" /> Pódcast
                  </button>
                </div>
              )}

              {isAudioMode && spotifyEpisodeId ? (
                <div className="bg-ivory/70 border border-navy/10 rounded-3xl p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                        Audio del estudio · Pódcast
                      </span>
                      <p className="text-xs text-elegantgray font-light">
                        Elige la fuente de reproducción que prefieras para este episodio.
                      </p>
                    </div>

                    {podcastYtId && (
                      <div
                        role="group"
                        aria-label="Fuente del pódcast"
                        className="inline-flex border border-navy/15 rounded-lg overflow-hidden bg-warmwhite"
                      >
                        <button
                          type="button"
                          aria-pressed={podcastSource === 'spotify'}
                          onClick={() => {
                            setPodcastSource('spotify');
                            setSpotifyFailed(false);
                          }}
                          className={`px-4 py-2 text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${
                            podcastSource === 'spotify'
                              ? 'bg-navy text-warmwhite'
                              : 'text-navy/75 hover:text-navy'
                          }`}
                        >
                          Spotify
                        </button>
                        <button
                          type="button"
                          aria-pressed={podcastSource === 'youtube'}
                          onClick={() => {
                            setPodcastSource('youtube');
                            setSpotifyFailed(false);
                          }}
                          className={`px-4 py-2 text-rotulo font-bold uppercase tracking-rotulo transition-colors cursor-pointer ${
                            podcastSource === 'youtube'
                              ? 'bg-navy text-warmwhite'
                              : 'text-navy/75 hover:text-navy'
                          }`}
                        >
                          YouTube
                        </button>
                      </div>
                    )}
                  </div>

                  {spotifyFailed && (
                    <p role="status" className="text-xs text-navy/85 bg-warmwhite border border-gold/40 rounded-xl px-4 py-2.5">
                      Spotify no se pudo abrir. Puedes escuchar el mismo episodio en YouTube aquí abajo.
                    </p>
                  )}

                  {podcastSource === 'spotify' ? (
                    <div className="space-y-3">
                      <SpotifyEmbed
                        id={spotifyEpisodeId}
                        title={shiur.title}
                        onFail={() => {
                          if (podcastYtId) {
                            setSpotifyFailed(true);
                            setPodcastSource('youtube');
                          }
                        }}
                      />
                      {podcastYtId && (
                        <button
                          type="button"
                          onClick={() => {
                            setPodcastSource('youtube');
                            setSpotifyFailed(false);
                          }}
                          className="text-xs font-semibold text-navy/80 hover:text-oro underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          ¿No se escucha? Usar YouTube →
                        </button>
                      )}
                    </div>
                  ) : podcastYtId ? (
                    <YouTubeStudyPlayer
                      videoId={podcastYtId}
                      title={shiur.title}
                      duration={shiur.duration}
                      isAudio
                      thumbnailSrc={thumbnail.src}
                      fallbackSrc={thumbnail.fallback}
                    />
                  ) : null}
                </div>
              ) : activeYtId ? (
                <YouTubeStudyPlayer
                  videoId={activeYtId}
                  title={shiur.title}
                  duration={shiur.duration}
                  isAudio={isAudioMode}
                  thumbnailSrc={thumbnail.src}
                  fallbackSrc={thumbnail.fallback}
                />
              ) : null}
            </section>
          )}

          {/* Resumen AEO + Fuentes Clásicas */}
          <section className="bg-white p-8 md:p-12 rounded-[2rem] border border-navy/10 shadow-sm space-y-6">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              Contexto y fuentes
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">Resumen del estudio</h2>
            <p className="text-navy/85 font-light leading-relaxed text-base md:text-lg">
              {shiur.description}
            </p>
            <p className="text-elegantgray font-light leading-relaxed text-base">
              Este contenido pertenece al área de <strong className="text-navy font-medium">{shiur.category}</strong>{' '}
              ({seriesStr}) en nivel <em className="text-navy">{shiur.level}</em>. Está diseñado
              para estudiarse con serenidad junto a las fuentes clásicas y el material escrito de apoyo.
            </p>

            {shiur.sources && shiur.sources.length > 0 && (
              <div className="pt-5 border-t border-navy/10 space-y-3">
                <h3 className="text-rotulo font-bold uppercase tracking-rotulo text-navy flex items-center gap-2">
                  <ScrollText className="w-4 h-4 text-oro" /> Fuentes de referencia
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-elegantgray font-light">
                  {shiur.sources.map((src, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-oro">·</span>
                      <span>{src}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Interactive Reflection Questions & Study Checkpoint */}
          <section className="bg-ivory/75 p-8 md:p-10 rounded-[2rem] border border-navy/10 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                  Reflexión y checkpoint
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-navy">
                  Preguntas para profundizar
                </h2>
              </div>
              {isStudied && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy text-warmwhite text-rotulo font-bold uppercase tracking-rotulo">
                  <CheckCircle2 className="w-3.5 h-3.5 text-oro" /> Marcado como estudiado
                </span>
              )}
            </div>

            <div className="space-y-3">
              {reflectionQuestions.map((question, idx) => {
                const promptKey = `q${idx + 1}`;
                const checked = checkedPrompts.includes(promptKey);
                return (
                  <button
                    type="button"
                    key={promptKey}
                    onClick={() => togglePromptCheck(promptKey)}
                    aria-pressed={checked}
                    className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer ${
                      checked
                        ? 'bg-warmwhite border-gold/50 text-navy'
                        : 'bg-warmwhite/70 border-navy/10 text-navy/85 hover:border-navy/25'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-oro shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-navy/30 shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm sm:text-base font-light leading-relaxed">{question}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 pt-2">
              <label
                htmlFor="shiur-reflection-textarea"
                className="text-rotulo uppercase tracking-rotulo font-bold text-navy/80 block"
              >
                Tu síntesis personal (guardada en Mi Cuaderno)
              </label>
              <textarea
                id="shiur-reflection-textarea"
                value={reflectionText}
                onChange={(e) => {
                  setReflectionText(e.target.value);
                  setCheckpointSavedMsg('');
                }}
                maxLength={BLUEPRINT_LIMITS.maxReflectionLength}
                rows={3}
                placeholder="Escribe tu respuesta, una idea clave o una pregunta para seguir investigando..."
                className="w-full p-4 bg-warmwhite border border-navy/15 rounded-xl text-sm text-navy placeholder:text-elegantgray/70 focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleSaveCheckpoint(true)}
                  className="inline-flex items-center gap-2 bg-navy text-warmwhite px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" /> Guardar y marcar como estudiado
                </button>
                <button
                  type="button"
                  onClick={() => void handleSaveCheckpoint(isStudied)}
                  className="inline-flex items-center gap-2 border border-navy/20 bg-warmwhite text-navy px-5 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:border-gold hover:text-oro transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Guardar borrador
                </button>
                {(reflectionText.trim() || shiurNotes.length > 0) && (
                  <a
                    href={`data:text/plain;charset=utf-8,${encodeURIComponent(exportableText)}`}
                    download={`${shiur.slug}-notas.txt`}
                    className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-navy/75 hover:text-oro transition-colors px-2 py-2"
                  >
                    <Download className="w-3.5 h-3.5" /> Exportar .txt
                  </a>
                )}
              </div>
              {checkpointSavedMsg && (
                <p className="text-xs font-medium text-navy/80" role="status">
                  {checkpointSavedMsg}
                </p>
              )}
            </div>

            {/* Quick Note Composer */}
            <form
              onSubmit={(e) => void handleSaveQuickNote(e)}
              className="pt-6 border-t border-navy/10 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="shiur-quick-note"
                  className="text-rotulo uppercase tracking-rotulo font-bold text-oro flex items-center gap-1.5"
                >
                  <NotebookPen className="w-3.5 h-3.5" /> Nota rápida a Mi Cuaderno
                </label>
                <NavLink
                  to="/cuaderno"
                  className="text-rotulo uppercase tracking-rotulo font-semibold text-navy/70 hover:text-oro transition-colors"
                >
                  Ver todas mis notas
                </NavLink>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="shiur-quick-note"
                  type="text"
                  value={quickNoteText}
                  onChange={(e) => {
                    setQuickNoteText(e.target.value);
                    setNoteSavedMsg('');
                  }}
                  maxLength={BLUEPRINT_LIMITS.maxNoteContentLength}
                  placeholder="Anota una cita, minuto clave o término hebreo..."
                  className="flex-grow px-4 py-3 bg-warmwhite border border-navy/15 rounded-xl text-sm text-navy placeholder:text-elegantgray/70 focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  disabled={!quickNoteText.trim()}
                  className="px-6 py-3 bg-navy text-warmwhite text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
                >
                  Añadir nota
                </button>
              </div>
              {noteSavedMsg && (
                <p className="text-xs font-medium text-navy/80" role="status">
                  {noteSavedMsg}
                </p>
              )}
            </form>
          </section>

          {/* Material de Consulta Block */}
          {shiur.material_type !== 'none' && (
            <section className="bg-ivory/75 p-8 md:p-12 rounded-[2rem] border border-navy/10 space-y-5">
              <span className="text-rotulo font-bold tracking-rotulo text-oro uppercase block">
                {hasPdfFile
                  ? 'Cuaderno PDF + Guía de lectura'
                  : shiur.material_type === 'shared_series_pdf'
                    ? 'Material base compartido de la serie'
                    : 'Guía interactiva de estudio'}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-navy">
                {shiur.pdf_title || 'Material de consulta del estudio'}
              </h2>
              <p className="text-elegantgray font-light leading-relaxed text-base max-w-2xl">
                {hasPdfFile
                  ? 'Abre el documento PDF original directamente en nuestro lector o alterna a la guía interactiva con notas y fuentes en hebreo.'
                  : 'Consulta las fuentes en hebreo, transliteraciones y claves metodológicas en nuestro lector sin distracciones con ajuste tipográfico y modo sepia.'}
              </p>
              <div className="flex flex-wrap gap-4 pt-3">
                <NavLink
                  to={routeCtx.lectura}
                  className="bg-navy text-warmwhite px-8 py-4 font-bold text-rotulo tracking-rotulo uppercase hover:bg-gold hover:text-navy transition-colors inline-flex items-center gap-2.5"
                >
                  <BookOpen className="w-4 h-4" />{' '}
                  {hasPdfFile ? 'Abrir PDF en el Lector' : 'Abrir Guía en el Lector'}
                </NavLink>
                {hasPdfFile && shiur.pdf_url && (
                  <a
                    href={shiur.pdf_url}
                    download
                    className="bg-warmwhite text-navy hover:border-gold hover:text-oro px-8 py-4 font-bold text-rotulo tracking-rotulo uppercase border border-navy/20 transition-colors inline-flex items-center gap-2.5"
                  >
                    <Download className="w-4 h-4" /> Descargar PDF
                  </a>
                )}
              </div>
            </section>
          )}

          {/* Contextual Next Step in Learning Path */}
          {routeCtx.ruta && routeCtx.siguiente && (
            <section className="p-6 sm:p-8 bg-navy text-warmwhite rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                  Siguiente paso en {routeCtx.ruta.title}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-warmwhite">
                  {routeCtx.siguiente.title}
                </h2>
              </div>
              <NavLink
                to={
                  routeCtx.siguiente.shiurSlug
                    ? `/shiur/${routeCtx.siguiente.shiurSlug}?ruta=${routeCtx.ruta.slug}`
                    : `/lector/${routeCtx.siguiente.readerSlug}?ruta=${routeCtx.ruta.slug}`
                }
                className="inline-flex items-center gap-2 bg-warmwhite text-navy hover:bg-gold px-6 py-3.5 text-rotulo font-bold uppercase tracking-rotulo transition-colors shrink-0 self-start sm:self-center"
              >
                Continuar ruta <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
            </section>
          )}

          {/* Visible AEO FAQ Accordion */}
          <section className="space-y-6">
            <div className="space-y-2">
              <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                Preguntas frecuentes
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-navy">
                Guía rápida sobre este estudio
              </h2>
            </div>

            <div className="divide-y divide-navy/10 border-y border-navy/10">
              {faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-serif text-xl md:text-2xl text-navy group-hover:text-oro transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-oro shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm md:text-base text-elegantgray font-light leading-relaxed pr-8">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Prev / Next Navigation within Series */}
          {(previous || next) && (
            <nav
              aria-label="Navegación entre episodios de la serie"
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-navy/10"
            >
              {previous ? (
                <NavLink
                  to={`/shiur/${previous.slug}`}
                  className="p-6 rounded-2xl border border-navy/10 bg-white hover:border-gold/50 transition-colors group space-y-2"
                >
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-elegantgray inline-flex items-center gap-1.5">
                    <ArrowLeft className="w-3 h-3" /> Episodio anterior
                  </span>
                  <h3 className="font-serif text-2xl text-navy group-hover:text-oro transition-colors leading-snug">
                    {previous.title}
                  </h3>
                </NavLink>
              ) : (
                <div className="hidden sm:block" />
              )}

              {next && (
                <NavLink
                  to={`/shiur/${next.slug}`}
                  className="p-6 rounded-2xl border border-navy/10 bg-white hover:border-gold/50 transition-colors group space-y-2 sm:text-right"
                >
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-elegantgray inline-flex items-center gap-1.5 sm:justify-end">
                    Siguiente episodio <ArrowRight className="w-3 h-3" />
                  </span>
                  <h3 className="font-serif text-2xl text-navy group-hover:text-oro transition-colors leading-snug">
                    {next.title}
                  </h3>
                </NavLink>
              )}
            </nav>
          )}

          {/* Related Studies */}
          {related.length > 0 && (
            <section className="pt-10 border-t border-navy/10 space-y-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block mb-2">
                    Continúa estudiando
                  </span>
                  <h2 className="font-serif text-3xl md:text-4xl text-navy">
                    Contenidos relacionados
                  </h2>
                </div>
                <NavLink
                  to="/series"
                  className="text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors inline-flex items-center gap-1.5"
                >
                  Ver catálogo <ArrowRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => {
                  const relThumb = getShiurThumbnail(item);
                  return (
                    <NavLink
                      key={item.id}
                      to={`/shiur/${item.slug}`}
                      className="group flex flex-col bg-white border border-navy/10 rounded-2xl overflow-hidden hover:border-gold/40 hover:shadow-lg transition"
                    >
                      <div className="aspect-[16/10] bg-navy/10 overflow-hidden relative">
                        <Miniatura video={getPrimaryMediaYouTubeId(item)} fondo={relThumb.fallback} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="p-5 flex flex-col flex-grow space-y-2">
                        <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                          {item.category} · {item.level}
                        </span>
                        <h3 className="font-serif text-xl text-navy group-hover:text-oro transition-colors leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </NavLink>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}