import Escritorio,{Comprobar} from '../components/Escritorio'
import Separadores from '../components/Separadores'
import Libreta,{type ManejoLibreta} from '../components/Libreta'
import {borrarFoto} from '../utils/fotosLibreta'
import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Cloud,
  Columns2,
  Edit3,
  FileText,
  Highlighter,
  LogIn,
  LogOut,
  NotebookPen,
  PlayCircle,
  Printer,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { SEO } from '../components/SEO';
import ExportarCuaderno from '../components/ExportarCuaderno';
import HighlightText from '../components/HighlightText';
import { LEARNING_PATHS, SHIURIM_DATA } from '../data';
import { useStudy } from '../contexts/StudyContext';
import { calculatePathProgress } from '../utils/catalog';
import {
  buildNotebookMarkdownExport,
  formatAnchorLabel,
  getNoteTargetUrl,
  parseStructuredNote,
  PRESET_NOTE_TAGS,
} from '../utils/noteMetadata';
import { normalizeSearchQuery } from '../utils/searchHighlight';
import { WEEKLY_GOAL_OPTIONS } from '../utils/studyRhythm';

/** Las notas sin estudio usan la clave «general», que ya aceptan las reglas de Firebase. */
const PERSONAL = 'general';
const TITULO_PERSONAL = 'Mi cuaderno personal';
const tituloDeNota = (n: { shiurSlug: string; shiurTitle: string }) =>
  n.shiurSlug === PERSONAL ? TITULO_PERSONAL : n.shiurTitle || n.shiurSlug;

type NotebookTab = 'history' | 'bookmarks' | 'notes' | 'progress';

function formatRelativeDate(ms: number): string {
  try {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

export default function Notebook() {
  const {
    user,
    authReady,
    isSyncing,
    authError,
    signInWithGoogle,
    signOutUser,
    history,
    bookmarks,
    toggleBookmark,
    notes,

    deleteNote,
    pathProgress,
    checkpoints,
    rhythm,
    setWeeklyGoalDays,
    logStudyToday,
  } = useStudy();

  const [activeTab, setActiveTab] = useState<NotebookTab>('notes');
  const libreta = useRef<ManejoLibreta>(null);
  const [noteFilterSlug, setNoteFilterSlug] = useState<string>('all');
  const [noteFilterTag, setNoteFilterTag] = useState<string>('all');
  const [noteSearchQuery, setNoteSearchQuery] = useState<string>('');

  const bookmarkList = Object.values(bookmarks).sort((a, b) => b.createdAtMs - a.createdAtMs);
  const completedCheckpoints = Object.values(checkpoints).filter((c) => c.completed);

  const parsedNotes = useMemo(
    () =>
      notes.map((note) => ({
        note,
        parsed: parseStructuredNote(note.content),
      })),
    [notes]
  );

  const highlightCount = useMemo(
    () => parsedNotes.filter((item) => item.parsed.isHighlight).length,
    [parsedNotes]
  );

  const availableTags = useMemo(() => {
    const map = new Map<string, string>();
    for (const preset of PRESET_NOTE_TAGS) {
      map.set(preset.toLowerCase(), preset);
    }
    for (const item of parsedNotes) {
      for (const tag of item.parsed.tags) {
        if (!map.has(tag.toLowerCase())) {
          map.set(tag.toLowerCase(), tag);
        }
      }
    }
    return Array.from(map.values());
  }, [parsedNotes]);

  const filteredNotes = useMemo(() => {
    const normalizedQ = normalizeSearchQuery(noteSearchQuery);
    return parsedNotes.filter(({ note, parsed }) => {
      if (noteFilterSlug !== 'all' && note.shiurSlug !== noteFilterSlug) {
        return false;
      }
      if (noteFilterTag === 'destacados' && !parsed.isHighlight) {
        return false;
      }
      if (
        noteFilterTag !== 'all' &&
        noteFilterTag !== 'destacados' &&
        !parsed.tags.some((t) => t.toLowerCase() === noteFilterTag.toLowerCase())
      ) {
        return false;
      }
      if (normalizedQ) {
        const hay = normalizeSearchQuery(
          `${tituloDeNota(note)} ${parsed.body} ${parsed.quote || ''} ${parsed.tags.join(' ')} ${formatAnchorLabel(parsed.anchor)}`
        );
        if (!hay.includes(normalizedQ)) return false;
      }
      return true;
    });
  }, [parsedNotes, noteFilterSlug, noteFilterTag, noteSearchQuery]);

  const escribir = () => libreta.current?.nueva();

  const markdownDelCuaderno = () =>
    buildNotebookMarkdownExport({
      studentName: user?.displayName || undefined,
      notes,
      bookmarks: bookmarkList,
      checkpoints: Object.values(checkpoints),
      shiurTitlesBySlug: Object.fromEntries(SHIURIM_DATA.map((s) => [s.slug, s.title])),
    });

  return (
    <div className="w-full flex-grow flex flex-col bg-warmwhite text-navy font-sans">
      <SEO
        title="Mi Cuaderno de Estudio"
        description="Tu espacio personal de estudio en Beit LaAmim: notas con etiquetas, párrafos destacados, ritmo semanal sereno, marcadores y exportación de estudio."
        canonical="/cuaderno"
        robots="noindex, follow"
      />

      <Libreta key={user?.uid || 'invitado'} ref={libreta} />

      {/* Cuenta, exportación e impresión */}
      <section className="superficie-oscura relative z-10 py-12 bg-navy text-warmwhite no-print">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <h2 className="font-serif text-4xl leading-tight text-warmwhite">Tu cuaderno es tuyo</h2>
            <p className="text-warmwhite/85 text-base leading-relaxed">
              Guárdalo como PDF, imagen, texto o Markdown cuando quieras. Las fotos que pegas se quedan
              en este dispositivo y no se incluyen al exportar.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ExportarCuaderno markdown={markdownDelCuaderno} />
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border border-white/25 text-warmwhite px-5 py-2.5 text-rotulo font-bold uppercase tracking-rotulo hover:border-gold hover:text-oro transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" /> Imprimir resumen
              </button>
            </div>
          </div>

          {/* Account & Cloud Sync Card */}
          <div className="bg-warmwhite/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 min-w-[290px] max-w-md space-y-4">
            {!authReady ? (
              <p className="text-xs uppercase tracking-rotulo text-sand">
                Verificando sesión...
              </p>
            ) : user ? (
              <>
                <div className="flex items-center gap-3.5">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Estudiante'}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-gold/50"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-gold text-navy font-serif text-xl flex items-center justify-center font-semibold">
                      {(user.displayName || 'B').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-serif text-xl text-warmwhite truncate">
                      {user.displayName || 'Estudiante'}
                    </p>
                    <p className="text-rotulo uppercase tracking-rotulo text-sand inline-flex items-center gap-1.5">
                      <Cloud className="w-3.5 h-3.5" />
                      {authError?'Revisa la conexión':isSyncing?'Sincronizando…':'Cuenta conectada'}
                    </p>
                  </div>
                </div>
                <Comprobar/>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="w-full inline-flex items-center justify-center gap-2 border border-white/25 px-4 py-2.5 text-rotulo font-bold uppercase tracking-rotulo text-warmwhite hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <div className="space-y-1.5">
                  <p className="text-rotulo uppercase tracking-rotulo text-oro font-bold inline-flex items-center gap-1.5">
                    <Cloud className="w-3.5 h-3.5" /> Modo local activo
                  </p>
                  <p className="text-xs text-warmwhite/85 font-light leading-relaxed">
                    Tus apuntes locales se quedan en este navegador. Con Google tendrás un cuaderno independiente para trabajar en varios dispositivos.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-warmwhite text-navy px-5 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" /> Continuar con Google
                </button>
                {authError && (
                  <p className="text-xs text-sand bg-navy/60 border border-sand/30 p-3 rounded-lg">
                    {authError}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </section>

              {user && authError && <p role="alert" className="bg-amber-100 text-navy text-sm p-4 text-center">{authError}</p>}
      <Escritorio abrir={tab=>{
        setActiveTab(tab)
        requestAnimationFrame(()=>document.querySelector('[aria-label="Secciones de Mi Cuaderno"]')?.scrollIntoView({block:'start'}))
      }}/>
      <Separadores/>
      {/* Main Workspace */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-12 py-12 w-full space-y-10 pb-28">
        <NavLink to="/parasha-y-glosario?tab=glosario" className="inline-flex items-center text-sm font-medium underline underline-offset-4 no-print">Consultar el glosario hebreo →</NavLink>
        {/* Print-Only Header */}
        <div className="hidden print:block border-b border-navy/20 pb-4 mb-6">
          <p className="font-serif text-4xl text-navy">Mi Cuaderno de Estudio — Beit LaAmim</p>
          <p className="text-xs text-elegantgray mt-1">
            Resumen personal de notas, párrafos destacados y progreso de lectura.
          </p>
        </div>

        {/* Serene Weekly Study Rhythm & Gentle Goal Card */}
        <div
          data-testid="notebook-rhythm-card"
          className="p-6 sm:p-8 bg-ivory/70 border border-navy/10 rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center no-print"
        >
          <div className="lg:col-span-5 space-y-2">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" /> Ritmo semanal sereno
            </span>
            <h2 className="font-serif text-3xl text-navy leading-snug">
              {rhythm.goalMetThisWeek
                ? 'Meta semanal cumplida con constancia'
                : `${rhythm.studiedThisWeek} de ${rhythm.weeklyGoalDays} días esta semana`}
            </h2>
            <p className="text-xs text-elegantgray font-light leading-relaxed">
              {rhythm.weeklyStreak > 0
                ? `Constancia acumulada: ${rhythm.weeklyStreak} ${rhythm.weeklyStreak === 1 ? 'semana consecutiva' : 'semanas consecutivas'} cumpliendo tu meta suave.`
                : 'Cada encuentro con la Torá cuenta. Ajusta una meta realista y estudia sin prisa.'}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div
              className="grid grid-cols-7 gap-1.5 sm:gap-2"
              role="list"
              aria-label="Días de estudio de domingo a Shabat"
            >
              {rhythm.weekDays.map((day) => (
                <div
                  key={day.isoDate}
                  role="listitem"
                  title={`${day.fullLabel}${day.studied ? ' · Estudiado' : ''}`}
                  className={`flex flex-col items-center justify-center py-2.5 rounded-xl border text-center transition-colors ${
                    day.studied
                      ? 'bg-navy text-warmwhite border-navy'
                      : day.isToday
                        ? 'bg-white text-navy border-gold ring-1 ring-gold/40'
                        : 'bg-white/75 text-navy/75 border-navy/10'
                  }`}
                >
                  <span
                    className={`text-rotulo font-bold uppercase tracking-wider ${
                      day.isShabat && !day.studied ? 'text-oro' : ''
                    }`}
                  >
                    {day.shortLabel}
                  </span>
                  <span className="mt-1 h-4 flex items-center justify-center">
                    {day.studied ? (
                      <Check className="w-3.5 h-3.5 text-oro" />
                    ) : (
                      <span className="text-rotulo opacity-35">·</span>
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-1.5 bg-navy/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gold transition duration-300"
                style={{ width: `${rhythm.progressPercent}%` }}
              />
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2.5">
            <label
              htmlFor="notebook-weekly-goal"
              className="text-rotulo font-bold uppercase tracking-rotulo text-navy/70"
            >
              Meta semanal suave
            </label>
            <select
              id="notebook-weekly-goal"
              value={rhythm.weeklyGoalDays}
              onChange={(e) => setWeeklyGoalDays(Number(e.target.value))}
              className="w-full bg-white border border-navy/15 rounded-lg px-3 py-2 text-xs font-medium text-navy focus:outline-none focus:border-gold cursor-pointer"
            >
              {WEEKLY_GOAL_OPTIONS.map((opt) => (
                <option key={opt.days} value={opt.days}>
                  {opt.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={logStudyToday}
              disabled={rhythm.studiedToday}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-rotulo font-bold uppercase tracking-rotulo transition-colors ${
                rhythm.studiedToday
                  ? 'bg-gold/20 text-navy border border-gold/40 cursor-default'
                  : 'bg-navy text-warmwhite hover:bg-gold hover:text-navy cursor-pointer'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              {rhythm.studiedToday ? 'Estudio de hoy registrado' : 'Registrar estudio de hoy'}
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 no-print">
          <div className="p-6 bg-ivory/70 border border-navy/10 rounded-2xl">
            <span className="text-rotulo uppercase tracking-rotulo text-elegantgray font-bold block">
              Notas personales
            </span>
            <p className="font-sans font-light tabular-nums text-3xl text-navy mt-2">
              {notes.length}
            </p>
          </div>
          <div className="p-6 bg-ivory/70 border border-navy/10 rounded-2xl">
            <span className="text-rotulo uppercase tracking-rotulo text-elegantgray font-bold block">
              Párrafos destacados
            </span>
            <p className="font-sans font-light tabular-nums text-3xl text-navy mt-2">
              {highlightCount}
            </p>
          </div>
          <div className="p-6 bg-ivory/70 border border-navy/10 rounded-2xl">
            <span className="text-rotulo uppercase tracking-rotulo text-elegantgray font-bold block">
              Marcadores
            </span>
            <p className="font-sans font-light tabular-nums text-3xl text-navy mt-2">
              {bookmarkList.length}
            </p>
          </div>
          <div className="p-6 bg-ivory/70 border border-navy/10 rounded-2xl">
            <span className="text-rotulo uppercase tracking-rotulo text-elegantgray font-bold block">
              Estudios visitados
            </span>
            <p className="font-sans font-light tabular-nums text-3xl text-navy mt-2">
              {history.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Secciones de Mi Cuaderno"
          className="flex overflow-x-auto gap-6 border-b border-navy/10 pb-3 scrollbar-hide no-print"
        >
          {(
            [
              { id: 'notes', label: `Mis notas (${notes.length})`, icon: NotebookPen },
              { id: 'history', label: 'Historial reciente', icon: Clock },
              { id: 'bookmarks', label: `Marcadores (${bookmarkList.length})`, icon: Bookmark },
              { id: 'progress', label: 'Progreso y reflexiones', icon: CheckCircle2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 py-2.5 text-rotulo font-bold uppercase tracking-rotulo whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-navy border-navy'
                    : 'text-elegantgray border-transparent hover:text-navy'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-oro" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: HISTORY */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            {history.length === 0 ? (
              <div className="p-12 bg-ivory/50 border border-navy/10 rounded-2xl text-center space-y-4">
                <Clock className="w-9 h-9 text-navy/25 mx-auto" />
                <h2 className="font-serif text-3xl text-navy">Aún no hay historial registrado</h2>
                <p className="text-sm text-elegantgray font-light max-w-md mx-auto">
                  Cuando abras un shiur o una guía en el lector, aparecerá aquí automáticamente para
                  retomar donde lo dejaste.
                </p>
                <NavLink
                  to="/series"
                  className="inline-flex items-center gap-2 bg-navy text-warmwhite px-7 py-3.5 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
                >
                  Explorar series <ArrowRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>
            ) : (
              history.map((item) => {
                const targetUrl =
                  item.mode === 'split'
                    ? `/lector/${item.shiurSlug}?vista=dividida`
                    : item.mode === 'lector'
                      ? `/lector/${item.shiurSlug}`
                      : `/shiur/${item.shiurSlug}`;

                return (
                  <div
                    key={item.shiurSlug}
                    className="p-6 bg-white border border-navy/10 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gold/40 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-rotulo uppercase tracking-rotulo font-bold text-elegantgray">
                        <span className="text-oro">{item.category}</span>
                        <span>·</span>
                        <span>
                          {item.mode === 'split'
                            ? 'Pantalla dividida'
                            : item.mode === 'lector'
                              ? 'Lector'
                              : 'Shiur'}
                        </span>
                        <span>·</span>
                        <span>{formatRelativeDate(item.visitedAtMs)}</span>
                      </div>
                      <h3 className="font-serif text-2xl text-navy">{item.title}</h3>
                    </div>

                    <div className="flex flex-wrap gap-3 shrink-0">
                      <NavLink
                        to={targetUrl}
                        className="inline-flex items-center gap-2 bg-navy text-warmwhite px-5 py-2.5 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
                      >
                        <PlayCircle className="w-3.5 h-3.5" /> Retomar
                      </NavLink>
                      <NavLink
                        to={`/lector/${item.shiurSlug}?vista=dividida`}
                        className="inline-flex items-center gap-2 border border-navy/15 text-navy px-4 py-2.5 text-rotulo font-bold uppercase tracking-rotulo hover:border-gold hover:text-oro transition-colors"
                      >
                        <Columns2 className="w-3.5 h-3.5" /> Dividida
                      </NavLink>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: BOOKMARKS */}
        {activeTab === 'bookmarks' && (
          <div className="space-y-4">
            {bookmarkList.length === 0 ? (
              <div className="p-12 bg-ivory/50 border border-navy/10 rounded-2xl text-center space-y-4">
                <Bookmark className="w-9 h-9 text-navy/25 mx-auto" />
                <h2 className="font-serif text-3xl text-navy">Todavía no guardas marcadores</h2>
                <p className="text-sm text-elegantgray font-light max-w-md mx-auto">
                  Usa el botón «Guardar» en cualquier shiur o guía del lector para tenerlo siempre a
                  la mano en tu cuaderno.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bookmarkList.map((bm) => (
                  <div
                    key={bm.shiurSlug}
                    className="p-7 bg-white border border-navy/10 rounded-2xl flex flex-col justify-between gap-6 hover:border-gold/40 transition-colors"
                  >
                    <div className="space-y-2">
                      <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                        {bm.category}
                      </span>
                      <h3 className="font-serif text-2xl text-navy leading-snug">{bm.title}</h3>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-navy/10">
                      <div className="flex items-center gap-4">
                        <NavLink
                          to={`/shiur/${bm.shiurSlug}`}
                          className="text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro inline-flex items-center gap-1.5"
                        >
                          <PlayCircle className="w-3.5 h-3.5" /> Ver shiur
                        </NavLink>
                        <NavLink
                          to={`/lector/${bm.shiurSlug}`}
                          className="text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro inline-flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" /> Lector
                        </NavLink>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          void toggleBookmark({
                            slug: bm.shiurSlug,
                            title: bm.title,
                            category: bm.category,
                          })
                        }
                        aria-label={`Quitar marcador ${bm.title}`}
                        className="text-elegantgray hover:text-navy transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PERSONAL NOTES, HIGHLIGHTS, TAGS & SEARCH */}
        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-12 space-y-5">
              {/* Search & Filter Toolbar */}
              <div className="space-y-3.5 no-print">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-serif text-3xl text-navy">
                    Mis apuntes y destacados ({filteredNotes.length})
                  </h3>
                  <button type="button" onClick={escribir} className="inline-flex items-center gap-2 min-h-11 px-5 bg-navy text-warmwhite text-sm font-semibold hover:bg-gold hover:text-navy transition-colors sm:ml-auto">
                    <Edit3 className="w-4 h-4" /> Escribir
                  </button>
                  <select
                    aria-label="Filtrar notas por estudio"
                    value={noteFilterSlug}
                    onChange={(e) => setNoteFilterSlug(e.target.value)}
                    className="bg-white border border-navy/15 rounded-lg px-3 py-2 text-xs text-navy"
                  >
                    <option value="all">Todos mis apuntes ({notes.length})</option>
                    {Array.from(new Set(notes.map((n) => n.shiurSlug))).map((slug) => {
                      const match = notes.find((n) => n.shiurSlug === slug);
                      return (
                        <option key={slug} value={slug}>
                          {match ? tituloDeNota(match) : slug}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Keyword Search Input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-oro absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={noteSearchQuery}
                    onChange={(e) => setNoteSearchQuery(e.target.value)}
                    placeholder="Buscar por palabra clave en tus notas, citas o etiquetas..."
                    aria-label="Buscar dentro de Mi Cuaderno"
                    className="w-full pl-10 pr-10 py-2.5 bg-white border border-navy/15 rounded-xl text-sm text-navy placeholder:text-elegantgray/70 focus:outline-none focus:border-gold transition-colors"
                  />
                  {noteSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setNoteSearchQuery('')}
                      aria-label="Limpiar búsqueda en Mi Cuaderno"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-elegantgray hover:text-navy cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Interactive Tag Filter Controls */}
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label="Filtrar notas por etiqueta"
                >
                  <button
                    type="button"
                    onClick={() => setNoteFilterTag('all')}
                    aria-pressed={noteFilterTag === 'all'}
                    className={`px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo rounded-lg border transition-colors cursor-pointer ${
                      noteFilterTag === 'all'
                        ? 'bg-navy text-warmwhite border-navy'
                        : 'bg-ivory/70 text-navy/75 border-navy/15 hover:border-gold hover:text-navy'
                    }`}
                  >
                    Todas
                  </button>
                  <button
                    type="button"
                    onClick={() => setNoteFilterTag('destacados')}
                    aria-pressed={noteFilterTag === 'destacados'}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo rounded-lg border transition-colors cursor-pointer ${
                      noteFilterTag === 'destacados'
                        ? 'bg-navy text-warmwhite border-navy'
                        : 'bg-ivory/70 text-navy/75 border-navy/15 hover:border-gold hover:text-navy'
                    }`}
                  >
                    <Highlighter className="w-3 h-3 text-oro" /> Destacados ({highlightCount})
                  </button>
                  {availableTags
                    .filter((t) => t.toLowerCase() !== 'destacado')
                    .map((tag) => {
                      const active = noteFilterTag.toLowerCase() === tag.toLowerCase();
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setNoteFilterTag(tag)}
                          aria-pressed={active}
                          className={`px-3 py-1.5 text-rotulo font-bold uppercase tracking-rotulo rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-navy text-warmwhite border-navy'
                              : 'bg-white text-navy/75 border-navy/15 hover:border-gold hover:text-navy'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                </div>
              </div>

              {filteredNotes.length === 0 ? (
                <div className="p-10 bg-ivory/40 border border-navy/10 rounded-2xl text-center space-y-3">
                  <NotebookPen className="w-8 h-8 text-navy/25 mx-auto" />
                  <p className="text-sm text-elegantgray font-light">
                    {notes.length === 0
                      ? 'Aún no tienes notas guardadas. Escribe la primera aquí mismo, o toma notas mientras lees.'
                      : 'Ninguna nota coincide con los filtros actuales.'}
                  </p>
                  {notes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setNoteSearchQuery('');
                        setNoteFilterTag('all');
                        setNoteFilterSlug('all');
                      }}
                      className="text-xs font-bold uppercase tracking-rotulo text-oro hover:underline cursor-pointer"
                    >
                      Restablecer filtros
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredNotes.map(({ note, parsed }) => {
                    const anchorLabel = formatAnchorLabel(parsed.anchor);
                    const destino=getNoteTargetUrl(note.shiurSlug, parsed.anchor);
                    const targetUrl=destino.startsWith('/lector/')?destino+'&desde=cuaderno':destino;
                    return (
                      <article
                        key={note.id}
                        className="p-6 bg-white border border-navy/10 rounded-2xl space-y-4 hover:border-gold/35 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1 min-w-0">
                            {note.shiurSlug === PERSONAL ? (
                              <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro inline-block">
                                <HighlightText text={TITULO_PERSONAL} query={noteSearchQuery} />
                              </span>
                            ) : (
                              <NavLink
                                to={targetUrl}
                                className="text-rotulo font-bold uppercase tracking-rotulo text-oro hover:underline inline-block"
                              >
                                <HighlightText text={note.shiurTitle} query={noteSearchQuery} />
                              </NavLink>
                            )}

                            {/* Clean typographic metadata (anchor · tags · timestamp) */}
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-rotulo text-elegantgray">
                              {anchorLabel && (
                                <>
                                  <NavLink
                                    to={targetUrl}
                                    className="font-medium text-navy/80 hover:text-oro transition-colors inline-flex items-center gap-1"
                                  >
                                    <FileText className="w-3 h-3 text-oro shrink-0" />
                                    <HighlightText text={anchorLabel} query={noteSearchQuery} />
                                  </NavLink>
                                  <span aria-hidden="true">·</span>
                                </>
                              )}
                              {parsed.tags.length > 0 && (
                                <>
                                  <span className="font-medium text-navy/70">
                                    <HighlightText
                                      text={parsed.tags.join(' · ')}
                                      query={noteSearchQuery}
                                    />
                                  </span>
                                  <span aria-hidden="true">·</span>
                                </>
                              )}
                              <span>{formatRelativeDate(note.updatedAtMs)}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0 no-print">
                            <button
                              type="button"
                              onClick={() => libreta.current?.editar(note.id)}
                              aria-label={`Editar nota de ${tituloDeNota(note)}`}
                              className="p-2 text-elegantgray hover:text-navy cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => { if (parsed.foto) void borrarFoto(parsed.foto.id); void deleteNote(note.id); }}
                              aria-label={`Eliminar nota de ${tituloDeNota(note)}`}
                              className="p-2 text-elegantgray hover:text-navy cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {parsed.quote && (
                          <blockquote className="p-4 rounded-xl bg-ivory/75 border border-gold/30 font-serif italic text-base text-navy/90 leading-relaxed">
                            «<HighlightText text={parsed.quote} query={noteSearchQuery} />»
                          </blockquote>
                        )}

                        {parsed.foto && <p className="text-sm text-elegantgray">Con una foto pegada en el cuaderno.</p>}

                        {parsed.body && (
                          <p className="text-sm md:text-base text-navy/85 font-light leading-relaxed whitespace-pre-wrap">
                            <HighlightText text={parsed.body} query={noteSearchQuery} />
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: PROGRESS & REFLECTIONS */}
        {activeTab === 'progress' && (
          <div className="space-y-10">
            <div className="space-y-5">
              <h2 className="font-serif text-3xl text-navy">Avance en rutas de estudio</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {LEARNING_PATHS.map((path) => {
                  const completed = pathProgress[path.slug] || [];
                  const pct = calculatePathProgress(completed, path.modules.length);
                  return (
                    <NavLink
                      key={path.slug}
                      to={`/rutas/${path.slug}`}
                      className="p-6 bg-white border border-navy/10 rounded-2xl hover:border-gold/50 transition-colors space-y-4"
                    >
                      <div className="flex items-center justify-between text-rotulo uppercase tracking-rotulo font-bold">
                        <span className="text-oro">{path.level}</span>
                        <span className="text-navy tabular-nums">{pct}%</span>
                      </div>
                      <h3 className="font-serif text-2xl text-navy">{path.title}</h3>
                      <div className="h-1.5 bg-ivory rounded-full overflow-hidden">
                        <div className="h-full bg-gold" style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-xs text-elegantgray font-light tabular-nums">
                        {completed.length} de {path.modules.length} módulos completados
                      </p>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            {completedCheckpoints.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-serif text-3xl text-navy">Reflexiones completadas por shiur</h2>
                <div className="space-y-4">
                  {completedCheckpoints.map((cp) => {
                    const shiur = SHIURIM_DATA.find((s) => s.slug === cp.shiurSlug);
                    return (
                      <div
                        key={cp.shiurSlug}
                        className="p-6 bg-ivory/60 border border-navy/10 rounded-2xl space-y-3"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <NavLink
                            to={`/shiur/${cp.shiurSlug}`}
                            className="font-serif text-2xl text-navy hover:text-oro transition-colors"
                          >
                            {shiur?.title || cp.shiurSlug}
                          </NavLink>
                          <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Completado
                          </span>
                        </div>
                        {cp.reflection && (
                          <p className="text-sm text-navy/80 font-light leading-relaxed">
                            {cp.reflection}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
