import { SITIO } from '../utils/sitio';
import {Miniatura} from '../components/Miniatura'
import {getPrimaryMediaYouTubeId} from '../utils/catalog'
import { leerDato } from '../utils/taller';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  Columns2,
  History,
  NotebookPen,
  Play,
  ScrollText,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { SEO } from '../components/SEO';
import {
  BRAND_IDENTITY,
  LEARNING_PATHS,
  PARASHA_CYCLE_DATA,
  SERIES_CATALOG,
  SHIURIM_DATA,
  SPOTIFY_SHOW_URL,
  YOUTUBE_CHANNEL_URL,
} from '../data';
import { calculatePathProgress, formatStudyFormats, getShiurThumbnail } from '../utils/catalog';
import HoyEnBeit from '../components/HoyEnBeit';
import Semana from '../components/Semana';
import { useStudy } from '../contexts/StudyContext';
import BookShelf from '../components/BookShelf';

const RECENT_STUDY_SLUGS = [
  'de-moav-al-mashiaj',
  'es-yeshua-el-mesias-david-tora-oral',
  'parasha-bereshit-rashi',
  'fundamentos-que-es-el-judaismo',
];

const LIBRARY_PREVIEW_ITEMS = [
  {
    type: 'Cuaderno PDF',
    title: 'Sin Torá Oral no hay corona',
    tags: 'Torá Oral · Halajá',
    to: '/lector/es-yeshua-el-mesias-david-tora-oral',
  },
  {
    type: 'Cuaderno PDF',
    title: 'De Moav al Mashíaj',
    tags: 'Shavuot · Meguilat Rut',
    to: '/lector/de-moav-al-mashiaj',
  },
  {
    type: 'Lectura en familia',
    title: '¿Quién hace la primera pregunta?',
    tags: 'Pésaj · Sefaria · 5 fichas',
    to: '/biblioteca/preguntas-de-pesaj',
  },
  {
    type: 'Serie de audio · Devarim',
    title: 'Torá con Rashí en Spotify',
    tags: '5 Parashot · 39 audios',
    to: '/rashi',
  },
  {
    type: 'Herramienta interactiva',
    title: 'Parashá y Glosario Hebreo',
    tags: 'Ciclo de Torá · Vocabulario',
    to: '/parasha-y-glosario',
  },
  {
    type: 'Archivo completo',
    title: 'Explorar toda la biblioteca',
    tags: 'Fuentes · Guías · PDFs',
    to: '/biblioteca',
  },
];

export default function Home() {
  const { user, history, bookmarks, notes, checkpoints, pathProgress, rhythm, signInWithGoogle } = useStudy();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
  };

  const scrollContainer = (id: string, direction: 'left' | 'right') => {
    const container = document.getElementById(id);
    if (container) {
      container.scrollBy({ left: direction === 'left' ? -380 : 380, behavior: 'smooth' });
    }
  };

  const recentStudies = RECENT_STUDY_SLUGS.map((slug) =>
    SHIURIM_DATA.find((item) => item.slug === slug)
  ).filter((item): item is (typeof SHIURIM_DATA)[number] => Boolean(item));

  // «Quitar» en Mi Cuaderno también oculta el aviso aquí.
  const oculto = Number(leerDato('beit.retomar.oculto')) || 0;
  const latestHistory = history[0] && history[0].visitedAtMs > oculto ? history[0] : null;
  const bookmarkCount = Object.keys(bookmarks).length;
  const noteCount = notes.length;
  const completedCheckpointsCount = Object.values(checkpoints).filter((c) => c.completed).length;

  const activePath = LEARNING_PATHS.map((path) => {
    const done = pathProgress[path.slug] || [];
    return {
      path,
      doneCount: done.length,
      percent: calculatePathProgress(done, path.modules.length),
    };
  })
    .filter((entry) => entry.doneCount > 0)
    .sort((a, b) => b.percent - a.percent)[0];

  const hasStudyActivity = Boolean(
    latestHistory || bookmarkCount > 0 || noteCount > 0 || completedCheckpointsCount > 0 || activePath
  );

  const organizationSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Beit LaAmim',
    alternateName: 'בית לעמים',
    url: SITIO,
    logo: `${SITIO}/vissual-assets/beit_laamim_logo_azul_transparente_clean.png`,
    description: BRAND_IDENTITY.beitLaAmim.shortDesc,
    slogan: BRAND_IDENTITY.beitLaAmim.tagline,
    email: BRAND_IDENTITY.publicEmail,
    parentOrganization: {
      '@type': 'Organization',
      name: 'Or LaAmim',
      alternateName: 'אור לעמים',
      slogan: BRAND_IDENTITY.orLaAmim.tagline,
    },
    sameAs: [YOUTUBE_CHANNEL_URL, SPOTIFY_SHOW_URL],
  });

  const websiteSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Beit LaAmim — Beit Midrash Digital',
    url: SITIO,
    inLanguage: 'es',
    description: BRAND_IDENTITY.beitLaAmim.tagline,
  });

  return (
    <div className="inicio-capas w-full flex-grow flex flex-col bg-ivory font-sans">
      <SEO
        canonical="/"
        description="Beit LaAmim — La tradición judía estudiada y comprendida. Shiurim, series, rutas de estudio y biblioteca digital de Or LaAmim basados en fuentes clásicas."
        schema={[organizationSchema, websiteSchema]}
      />

      {/* 1. HERO PRINCIPAL ("The Art of Framing") */}
      <section className="superficie-oscura relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/architecture_tree_shadows.webp"
            alt="Arquitectura y luz natural del Beit Midrash"
            fetchPriority="high"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-charcoal/35 to-charcoal/55" />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 w-full flex flex-col items-center text-center pt-24 pb-10 lg:pb-14">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-5xl w-full flex flex-col items-center"
          >
            <div className="w-full flex flex-col items-center justify-center mb-8 md:mb-10 gap-2.5 drop-shadow-sm">
              <span className="inline-block tracking-[0.22em] text-rotulo font-semibold uppercase text-warmwhite">
                El Beit Midrash digital de Or LaAmim
              </span>
              <span className="text-rotulo tracking-rotulo uppercase text-warmwhite/90 font-medium">
                Formación judía con belleza, orden y profundidad
              </span>
            </div>

            <div className="relative w-full flex flex-col items-center">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-[5.75rem] lg:text-[clamp(5.4rem,14.5svh,7.25rem)] leading-[0.96] tracking-tight flex flex-col items-center w-full relative z-10">
                <span className="block text-warmwhite font-normal drop-shadow-md">
                  Estudia judaísmo
                </span>
                <div className="flex items-center justify-center w-full max-w-5xl mt-3 md:mt-5">
                  <div className="h-px bg-warmwhite/30 flex-grow hidden sm:block" />
                  <span className="block italic text-oro/95 font-light px-4 sm:px-8 drop-shadow-lg">
                    desde las fuentes.
                  </span>
                  <div className="h-px bg-warmwhite/30 flex-grow hidden sm:block" />
                </div>
              </h1>
            </div>

            <div className="w-full max-w-md h-px bg-warmwhite/15 my-7 md:my-9" />

            <p className="text-sm sm:text-base lg:text-lg text-warmwhite/90 max-w-2xl mx-auto font-light leading-relaxed tracking-wide">
              Shiurim, series, biblioteca y materiales formativos para profundizar en Torá,
              tradición judía y pensamiento rabínico con una línea sobria, clara y responsable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pt-8 md:pt-10 w-full sm:w-auto">
              <NavLink
                to="/rutas"
                className="inline-flex items-center justify-center bg-warmwhite text-navy px-10 py-4 hover:bg-gold transition-colors font-semibold text-rotulo tracking-rotulo uppercase"
              >
                Comenzar a estudiar
              </NavLink>
              <NavLink
                to="/series"
                className="inline-flex items-center justify-center gap-3 bg-transparent text-warmwhite border border-warmwhite/35 px-10 py-4 hover:bg-warmwhite/10 backdrop-blur-sm transition-colors font-semibold text-rotulo tracking-rotulo uppercase"
              >
                Explorar series
              </NavLink>
            </div>
          </motion.div>
        </div>
      </section>

      <HoyEnBeit />

      {/* 1B. CONTINÚA TU ESTUDIO / ESPACIO DE ESTUDIO DIARIO */}
      <section className="py-12 px-6 lg:px-12 bg-ivory border-b border-navy/10 relative z-20">
        <div className="max-w-[1400px] mx-auto">
          {hasStudyActivity ? (
            <div className="bg-warmwhite border border-navy/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-rotulo font-bold uppercase tracking-rotulo text-oro">
                  <span className="inline-flex items-center gap-1.5">
                    <History className="w-3.5 h-3.5" /> Continúa tu estudio
                  </span>
                  {user && (
                    <>
                      <span className="text-navy/25">·</span>
                      <span className="text-navy/75">Sincronizado con {user.displayName?.split(' ')[0]}</span>
                    </>
                  )}
                </div>

                {latestHistory ? (
                  <>
                    <h2 className="font-serif text-3xl sm:text-4xl text-navy leading-snug">
                      {latestHistory.title}
                    </h2>
                    <p className="text-xs uppercase tracking-rotulo text-elegantgray font-semibold">
                      {latestHistory.category} · Último modo:{' '}
                      {latestHistory.mode === 'split'
                        ? 'Pantalla dividida'
                        : latestHistory.mode === 'lector'
                          ? 'Lector'
                          : 'Shiur'}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <NavLink
                        to={
                          latestHistory.mode === 'split'
                            ? `/lector/${latestHistory.shiurSlug}?vista=dividida`
                            : latestHistory.mode === 'lector'
                              ? `/lector/${latestHistory.shiurSlug}`
                              : `/shiur/${latestHistory.shiurSlug}`
                        }
                        className="inline-flex items-center gap-2 bg-navy text-warmwhite px-6 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
                      >
                        Retomar estudio <ArrowRight className="w-3.5 h-3.5" />
                      </NavLink>
                      <NavLink
                        to={`/lector/${latestHistory.shiurSlug}?vista=dividida`}
                        className="inline-flex items-center gap-1.5 border border-navy/20 text-navy px-5 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:border-gold hover:text-oro transition-colors"
                      >
                        <Columns2 className="w-3.5 h-3.5" /> Pantalla dividida
                      </NavLink>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="font-serif text-3xl text-navy leading-snug">
                      Tu espacio de estudio está activo
                    </h2>
                    <p className="text-sm text-elegantgray font-light">
                      Tienes {bookmarkCount} marcadores, {noteCount} notas y {completedCheckpointsCount}{' '}
                      reflexiones guardadas en tu cuaderno.
                    </p>
                  </>
                )}
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activePath ? (
                  <NavLink
                    to={`/rutas/${activePath.path.slug}`}
                    className="p-5 bg-ivory/80 border border-navy/10 rounded-2xl hover:border-gold/50 transition-colors space-y-2.5"
                  >
                    <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                      Ruta en progreso
                    </span>
                    <p className="font-serif text-xl text-navy leading-snug">
                      {activePath.path.title}
                    </p>
                    <div className="h-1.5 w-full bg-navy/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold transition"
                        style={{ width: `${activePath.percent}%` }}
                      />
                    </div>
                    <p className="text-rotulo text-elegantgray font-medium">
                      {activePath.doneCount} de {activePath.path.modules.length} módulos ({activePath.percent}%)
                    </p>
                  </NavLink>
                ) : (
                  <NavLink
                    to="/parasha-y-glosario"
                    className="p-5 bg-ivory/80 border border-navy/10 rounded-2xl hover:border-gold/50 transition-colors space-y-2"
                  >
                    <ScrollText className="w-4 h-4 text-oro" />
                    <p className="font-serif text-xl text-navy leading-snug">
                      Parashá y Glosario
                    </p>
                    <p className="text-xs text-elegantgray font-light">
                      Consulta el ciclo semanal con Rashí y términos en hebreo.
                    </p>
                  </NavLink>
                )}

                <div className="p-5 bg-navy text-warmwhite rounded-2xl flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                      Mi Cuaderno
                    </span>
                    <p className="text-xs text-warmwhite/80 font-light">
                      {bookmarkCount} marcadores · {noteCount} notas · {completedCheckpointsCount} completados
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <NavLink
                      to="/cuaderno"
                      className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:text-warmwhite transition-colors"
                    >
                      <NotebookPen className="w-3.5 h-3.5" /> Abrir cuaderno
                    </NavLink>
                    {!user && (
                      <button
                        type="button"
                        onClick={() => void signInWithGoogle()}
                        className="inline-flex items-center gap-1 text-rotulo uppercase tracking-rotulo text-warmwhite/75 hover:text-oro transition-colors cursor-pointer"
                      >
                        <Cloud className="w-3 h-3" /> Sincronizar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <NavLink
                to="/parasha-y-glosario"
                className="group p-6 bg-warmwhite border border-navy/10 rounded-2xl hover:border-gold/50 transition flex items-start gap-4"
              >
                <ScrollText className="w-5 h-5 text-oro shrink-0 mt-1" />
                <div className="space-y-1.5">
                  <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                    Estudio semanal
                  </span>
                  <h2 className="font-serif text-2xl text-navy group-hover:text-oro transition-colors">
                    Parashá y Glosario Hebreo
                  </h2>
                  <p className="text-xs text-elegantgray font-light leading-relaxed">
                    Ciclo de la Torá con citas vocalizadas de Rashí y glosario interactivo.
                  </p>
                </div>
              </NavLink>

              <NavLink
                to="/cuaderno"
                className="group p-6 bg-warmwhite border border-navy/10 rounded-2xl hover:border-gold/50 transition flex items-start gap-4"
              >
                <BookmarkCheck className="w-5 h-5 text-oro shrink-0 mt-1" />
                <div className="space-y-1.5">
                  <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                    Espacio personal
                  </span>
                  <h2 className="font-serif text-2xl text-navy group-hover:text-oro transition-colors">
                    Mi Cuaderno de Estudio
                  </h2>
                  <p className="text-xs text-elegantgray font-light leading-relaxed">
                    Guarda marcadores, notas personales, historial y reflexiones por shiur.
                  </p>
                </div>
              </NavLink>

              <div className="p-6 bg-navy text-warmwhite rounded-2xl flex items-start gap-4">
                <Cloud className="w-5 h-5 text-oro shrink-0 mt-1" />
                <div className="space-y-2">
                  <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                    Sincronización en la nube
                  </span>
                  <h2 className="font-serif text-2xl text-warmwhite leading-snug">
                    {user ? `Hola, ${user.displayName?.split(' ')[0]}` : 'Estudia en todos tus dispositivos'}
                  </h2>
                  {user ? (
                    <NavLink
                      to="/cuaderno"
                      className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:text-warmwhite transition-colors"
                    >
                      Ir a Mi Cuaderno <ArrowRight className="w-3.5 h-3.5" />
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void signInWithGoogle()}
                      className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:text-warmwhite transition-colors cursor-pointer"
                    >
                      Iniciar sesión con Google <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Weekly Parashá & Serene Study Rhythm Strip */}
          <div
            data-testid="home-weekly-rhythm"
            className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            <div className="lg:col-span-7 grid"><Semana/></div>
            {/* Ritmo semanal sereno */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-warmwhite border border-navy/10 rounded-2xl flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro inline-flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5" /> Ritmo semanal sereno
                  </span>
                  <span className="text-xs font-mono tabular-nums text-navy/75 font-semibold">
                    {rhythm.studiedThisWeek}/{rhythm.weeklyGoalDays} días
                  </span>
                </div>

                <div
                  className="grid grid-cols-7 gap-1.5"
                  role="list"
                  aria-label="Constancia semanal de estudio"
                >
                  {rhythm.weekDays.map((day) => (
                    <div
                      key={day.isoDate}
                      role="listitem"
                      title={`${day.fullLabel}${day.studied ? ' · Estudiado' : ''}`}
                      className={`flex flex-col items-center justify-center py-2 rounded-xl border text-center ${
                        day.studied
                          ? 'bg-navy text-warmwhite border-navy'
                          : day.isToday
                            ? 'bg-ivory text-navy border-gold'
                            : 'bg-ivory/45 text-navy/75 border-navy/10'
                      }`}
                    >
                      <span
                        className={`text-rotulo font-bold uppercase ${
                          day.isShabat && !day.studied ? 'text-oro' : ''
                        }`}
                      >
                        {day.shortLabel}
                      </span>
                      <span className="mt-1 h-3.5 flex items-center justify-center">
                        {day.studied ? (
                          <Check className="w-3 h-3 text-oro" />
                        ) : (
                          <span className="text-rotulo opacity-35">·</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-elegantgray font-light leading-relaxed">
                  {rhythm.goalMetThisWeek
                    ? 'Meta semanal alcanzada. Que tu estudio siga trayendo serenidad y claridad.'
                    : rhythm.weeklyStreak > 0
                      ? `Constancia: ${rhythm.weeklyStreak} ${rhythm.weeklyStreak === 1 ? 'semana' : 'semanas'} cumpliendo tu ritmo.`
                      : 'Meta suave de estudio semanal sin presión. Ajusta tu ritmo en Mi Cuaderno.'}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-navy/10">
                <div className="flex-1 h-1.5 bg-ivory rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold transition duration-300"
                    style={{ width: `${rhythm.progressPercent}%` }}
                  />
                </div>
                <NavLink
                  to="/cuaderno"
                  className="text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors whitespace-nowrap"
                >
                  Ajustar meta →
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BLOQUE DE PILARES */}
      <section className="py-24 px-6 lg:px-12 bg-warmwhite relative z-20 border-b border-navy/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            <div className="group space-y-5">
              <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors duration-500" />
              <h2 className="font-serif text-3xl text-navy">Fuentes clásicas</h2>
              <p className="text-elegantgray text-sm md:text-base font-light leading-relaxed">
                Estudio basado en Tanaj, literatura rabínica, comentaristas clásicos, halajá,
                liturgia y pensamiento judío.
              </p>
            </div>

            <div className="group space-y-5">
              <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors duration-500" />
              <h2 className="font-serif text-3xl text-navy">Formación ordenada</h2>
              <p className="text-elegantgray text-sm md:text-base font-light leading-relaxed">
                Series, rutas de aprendizaje, shiurim y materiales organizados por tema, nivel y
                propósito formativo.
              </p>
            </div>

            <div className="group space-y-5">
              <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors duration-500" />
              <h2 className="font-serif text-3xl text-navy">Cuidado editorial</h2>
              <p className="text-elegantgray text-sm md:text-base font-light leading-relaxed">
                Lenguaje sobrio, contexto judío y atención responsable a las fuentes, abierto tanto
                a principiantes como a estudiantes avanzados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN DESTACADA TIPO PORTADA EDITORIAL */}
      <section className="superficie-oscura relative py-28 md:py-32 px-6 lg:px-12 bg-charcoal w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/water_golden_reflection.webp"
            alt="Reflejos dorados sobre el agua"
            className="w-full h-full object-cover opacity-100"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-navy/45" />
        </div>
        <div className="max-w-[1000px] mx-auto relative z-10 w-full">
          <div className="bg-[#FFFCF6]/[0.08] backdrop-blur-md border border-white/25 rounded-3xl p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col items-center text-center shadow-2xl">
            <span className="text-sand text-rotulo font-medium tracking-rotulo uppercase mb-6">
              Estudio destacado
            </span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-warmwhite leading-[1.05] tracking-tight">
              De Moav <br />
              <span className="italic text-sand font-light">al Mashíaj</span>
            </h2>
            <p className="text-warmwhite/85 text-base md:text-lg font-light leading-relaxed max-w-2xl mt-7">
              Un estudio sobre Shavuot, Meguilat Rut, la redención familiar y cómo la Torá Oral
              resuelve la paradoja de Moav en el linaje davídico.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-rotulo uppercase tracking-rotulo text-sand/90 mt-8">
              <span>Festividades</span>
              <span>·</span>
              <span>Meguilat Rut</span>
              <span>·</span>
              <span>Intermedio</span>
              <span>·</span>
              <span>20:57</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-10 w-full sm:w-auto">
              <NavLink
                to="/shiur/de-moav-al-mashiaj"
                className="inline-flex items-center justify-center bg-warmwhite text-navy px-10 py-4 font-semibold text-rotulo tracking-rotulo uppercase hover:bg-gold transition-colors"
              >
                Ver shiur
              </NavLink>
              <NavLink
                to="/lector/de-moav-al-mashiaj"
                className="inline-flex items-center justify-center bg-transparent text-warmwhite border border-warmwhite/35 px-10 py-4 font-semibold text-rotulo tracking-rotulo uppercase hover:bg-warmwhite/10 transition-colors"
              >
                Abrir cuaderno PDF
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CARRUSEL DE SERIES ESENCIALES */}
      <section className="py-28 bg-gradient-to-b from-warmwhite to-ivory overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="text-rotulo tracking-rotulo uppercase text-oro font-semibold block">
              Catálogo organizado
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-navy tracking-tight">
              Series esenciales.
            </h2>
            <p className="text-elegantgray font-light leading-relaxed">
              Explora colecciones organizadas para estudiar de forma progresiva, clara y profunda.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollContainer('carousel-series', 'left')}
              aria-label="Desplazar series a la izquierda"
              className="w-11 h-11 rounded-full border border-navy/15 bg-warmwhite text-navy hover:border-gold hover:text-oro transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollContainer('carousel-series', 'right')}
              aria-label="Desplazar series a la derecha"
              className="w-11 h-11 rounded-full border border-navy/15 bg-warmwhite text-navy hover:border-gold hover:text-oro transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <NavLink
              to="/series"
              className="ml-2 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              Ver todas <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>
        </div>

        <div
          id="carousel-series"
          className="flex overflow-x-auto gap-6 md:gap-8 px-6 lg:px-12 pb-10 pt-2 scrollbar-hide snap-x"
        >
          {SERIES_CATALOG.map((serie) => (
            <NavLink
              to={`/series?categoria=${encodeURIComponent(serie.filterKey)}`}
              key={serie.id}
              className="superficie-oscura flex-none w-[290px] sm:w-[320px] md:w-[350px] aspect-[4/5] p-8 md:p-10 flex flex-col cursor-pointer transition duration-500 snap-start group relative border border-white/20 hover:border-gold/50 shadow-sm hover:shadow-2xl overflow-hidden rounded-[2rem]"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={serie.bgImg}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/65 group-hover:bg-navy/75 transition-colors" />
              </div>

              <span className="text-rotulo uppercase tracking-rotulo text-sand/90 font-semibold mb-4 relative z-10">
                {serie.level}
              </span>
              <h3 className="font-serif text-3xl font-medium mb-4 leading-tight relative z-10 text-warmwhite">
                {serie.title}
              </h3>
              <p className="font-light leading-relaxed text-sm relative z-10 text-warmwhite/85">
                {serie.description}
              </p>
              <div className="mt-auto pt-6 flex justify-between items-center text-rotulo uppercase tracking-rotulo relative z-10 font-bold text-oro border-t border-white/15">
                Explorar serie{' '}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </NavLink>
          ))}
        </div>
      </section>

      {/* 4A. ESTANTE DE PUBLICACIONES EDITORIALES */}
      <BookShelf />

      {/* 4B. NUEVOS SHIURIM / ESTUDIOS RECIENTES */}
      <section className="py-24 px-6 lg:px-12 bg-warmwhite border-t border-navy/5">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-rotulo tracking-rotulo uppercase text-oro font-semibold block">
                Estudios recientes
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-navy tracking-tight">
                Nuevos shiurim en el Beit Midrash
              </h2>
            </div>
            <NavLink
              to="/series"
              className="text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors inline-flex items-center gap-2"
            >
              Ir al catálogo completo <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentStudies.map((shiur) => {
              const thumb = getShiurThumbnail(shiur);
              return (
                <article key={shiur.id} className="group flex flex-col">
                  <NavLink
                    to={`/shiur/${shiur.slug}`}
                    className="aspect-[16/10] bg-navy/10 mb-5 overflow-hidden relative block rounded-xl"
                  >
                    <Miniatura video={getPrimaryMediaYouTubeId(shiur)} fondo={thumb.fallback} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/10 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-warmwhite/95 shadow-lg flex items-center justify-center">
                        <Play className="w-5 h-5 text-navy fill-navy ml-0.5" />
                      </div>
                    </div>
                    {shiur.duration && (
                      <span className="absolute bottom-3 right-3 bg-navy/85 text-warmwhite text-rotulo px-2.5 py-1 backdrop-blur-md flex items-center gap-1 font-medium tracking-wider uppercase rounded">
                        <Clock className="w-3 h-3" /> {shiur.duration}
                      </span>
                    )}
                  </NavLink>

                  <div className="flex flex-wrap items-center gap-2 text-rotulo tracking-rotulo uppercase font-semibold mb-2">
                    <span className="text-oro">{shiur.category}</span>
                    <span className="text-navy/25">·</span>
                    <span className="text-elegantgray">{shiur.level}</span>
                  </div>

                  <NavLink to={`/shiur/${shiur.slug}`}>
                    <h3 className="font-serif text-2xl text-navy leading-snug group-hover:text-oro transition-colors">
                      {shiur.title}
                    </h3>
                  </NavLink>

                  <p className="text-elegantgray text-sm font-light leading-relaxed line-clamp-2 mt-2 flex-grow">
                    {shiur.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 mt-5 border-t border-navy/10 text-rotulo uppercase tracking-rotulo font-bold">
                    <span className="text-navy/75 font-medium">
                      {formatStudyFormats(shiur.format)}
                    </span>
                    <NavLink
                      to={`/lector/${shiur.slug}`}
                      className="text-navy hover:text-oro transition-colors inline-flex items-center gap-1.5"
                    >
                      <BookOpen className="w-3 h-3" /> Lector
                    </NavLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. RUTAS DE APRENDIZAJE (preserved image_8v.png aesthetic, now interactive links) */}
      <section className="superficie-oscura relative py-32 md:py-36 px-6 lg:px-12 w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/reflejos.webp"
            alt="Textura editorial dorada"
            loading="lazy"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/45" />
        </div>
        <div className="max-w-[1200px] mx-auto relative z-10 w-full space-y-20">
          <div className="text-center space-y-6 flex flex-col items-center">
            <span className="text-rotulo font-bold tracking-rotulo uppercase text-oro drop-shadow-md">
              Guía de Estudio
            </span>
            <h2 className="font-serif text-5xl md:text-7xl text-warmwhite tracking-tight drop-shadow-lg">
              ¿Por dónde empezar?
            </h2>
            <div className="w-px h-14 bg-gold/50 my-2" />
            <p className="text-warmwhite/90 font-light max-w-2xl text-lg drop-shadow-md">
              Rutas pensadas para avanzar paso a paso, según tu nivel y área de interés.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {LEARNING_PATHS.map((ruta) => (
              <NavLink
                to={`/rutas/${ruta.slug}`}
                key={ruta.id}
                className="group cursor-pointer bg-[#FFFCF6]/[0.08] border border-white/20 p-10 backdrop-blur-md rounded-2xl hover:bg-[#FFFCF6]/[0.14] transition duration-500 shadow-2xl hover:border-gold/50 flex flex-col h-full"
              >
                <span className="text-rotulo uppercase tracking-rotulo text-sand/90 font-semibold mb-3">
                  {ruta.level} · {ruta.modules.length} módulos
                </span>
                <div className="flex-grow">
                  <h3 className="font-serif text-3xl font-medium text-warmwhite mb-4 group-hover:text-oro transition-colors">
                    {ruta.title}
                  </h3>
                  <p className="text-sm text-warmwhite/85 font-light leading-relaxed mb-10">
                    {ruta.description}
                  </p>
                </div>
                <div className="text-rotulo uppercase tracking-rotulo text-sand flex items-center gap-3 font-bold mt-auto">
                  Ver ruta
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-2 transition-transform" />
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BIBLIOTECA BEIT LAAMIM */}
      <section className="relative py-28 px-6 lg:px-12 bg-ivory w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/study_table_books.webp"
            alt="Mesa de estudio con libros clásicos"
            loading="lazy"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-ivory/75" />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10 bg-warmwhite/75 backdrop-blur-xl border border-navy/5 p-8 sm:p-12 lg:p-20 rounded-[2rem] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 shadow-2xl">
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-center">
            <span className="text-rotulo tracking-rotulo uppercase text-oro font-bold">
              Material de consulta
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-navy tracking-tight leading-[1.05]">
              Biblioteca <br />
              <span className="italic font-light text-elegantgray">Beit LaAmim</span>
            </h2>
            <p className="text-elegantgray font-light text-base leading-relaxed">
              Cuadernos en PDF, hojas de fuentes, glosarios y guías de estudio preparados para leer
              en línea o descargar con total claridad.
            </p>
            <div className="pt-4">
              <NavLink
                to="/biblioteca"
                className="inline-flex items-center gap-3 text-navy px-8 py-4 border border-navy hover:bg-navy hover:text-warmwhite transition-colors text-xs tracking-rotulo uppercase font-bold"
              >
                Visitar archivo completo
              </NavLink>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {LIBRARY_PREVIEW_ITEMS.map((doc, i) => (
              <NavLink
                to={doc.to}
                key={i}
                className="flex flex-col p-7 md:p-8 bg-white/75 border border-navy/5 hover:border-gold/40 hover:bg-white transition group cursor-pointer backdrop-blur-sm rounded-xl"
              >
                <span className="text-rotulo font-bold tracking-rotulo text-oro uppercase mb-3">
                  {doc.type}
                </span>
                <h3 className="font-serif text-2xl font-medium text-navy leading-snug group-hover:text-oro transition-colors mb-2">
                  {doc.title}
                </h3>
                <div className="flex items-center justify-between text-rotulo text-elegantgray uppercase tracking-widest mt-auto pt-4 border-t border-navy/5">
                  <span>{doc.tags}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-navy/40 group-hover:text-oro group-hover:translate-x-1 transition" />
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LÍNEA DE ESTUDIO */}
      <section className="superficie-oscura py-28 px-6 lg:px-12 bg-charcoal text-warmwhite relative overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/abstract_light_blur.webp"
            alt="Luz cálida difuminada"
            loading="lazy"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/45" />
        </div>

        <div className="max-w-[900px] mx-auto z-10 relative bg-[#FFFCF6]/[0.08] backdrop-blur-md border border-white/25 p-10 md:p-20 rounded-3xl flex flex-col items-center text-center space-y-8 shadow-2xl">
          <span className="text-sand text-rotulo font-medium tracking-rotulo uppercase">
            Nuestra línea de estudio
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-warmwhite font-normal leading-[1.1] tracking-tight">
            Claridad, contexto <br />
            <span className="italic text-sand font-light">y responsabilidad.</span>
          </h2>
          <p className="text-base md:text-lg font-light text-warmwhite/85 leading-relaxed max-w-2xl">
            Cuidamos el lenguaje, las fuentes y el contexto histórico y rabínico. Nuestro propósito
            es ofrecer un estudio serio, reverente y accesible para toda persona que desea aprender.
          </p>
          <div className="flex flex-wrap gap-3 justify-center text-rotulo uppercase tracking-rotulo text-warmwhite/70">
            <span>Fuentes verificables</span> <span>·</span> <span>Método</span> <span>·</span>{' '}
            <span>Cuidado editorial</span>
          </div>
          <div className="pt-4">
            <NavLink
              to="/linea-de-estudio"
              className="inline-flex items-center gap-3 bg-transparent text-warmwhite border border-sand/50 px-10 py-4 hover:bg-sand/10 hover:border-sand backdrop-blur-sm transition-colors font-semibold text-rotulo tracking-rotulo uppercase"
            >
              Descubrir metodología
            </NavLink>
          </div>
        </div>
      </section>

      {/* 8. SOBRE BEIT LAAMIM & OR LAAMIM */}
      <section className="py-28 px-6 lg:px-12 bg-warmwhite relative border-t border-navy/5 overflow-hidden">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-14 lg:gap-16 relative z-10">
          <div className="w-full lg:w-1/2 aspect-[4/3] relative rounded-[2rem] overflow-hidden shadow-xl">
            <img
              src="/vissual-assets/images/hero_beit_midrash.webp"
              alt="Interior del Beit Midrash"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy/10 mix-blend-overlay" />
          </div>
          <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
            <span className="text-rotulo tracking-rotulo uppercase font-bold text-oro block">
              Ecosistema Or LaAmim
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-navy leading-[1.06] tracking-tight">
              Una casa de estudio <br />
              <span className="italic font-light text-elegantgray">y sello editorial.</span>
            </h2>
            <p className="text-base md:text-lg text-elegantgray font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
              {BRAND_IDENTITY.beitLaAmim.shortDesc} Bajo el lema{' '}
              <em className="text-navy font-normal">«{BRAND_IDENTITY.beitLaAmim.tagline}»</em>,
              organiza shiurim, rutas y publicaciones al servicio de la comunidad de habla hispana.
            </p>
            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-8">
              <NavLink
                to="/nosotros"
                className="inline-block border-b border-navy pb-1 text-xs tracking-rotulo uppercase font-bold text-navy hover:text-oro hover:border-gold transition-colors"
              >
                Conocer Beit LaAmim
              </NavLink>
              <NavLink
                to="/or-laamim"
                className="inline-block border-b border-navy/30 pb-1 text-xs tracking-rotulo uppercase font-bold text-elegantgray hover:text-navy hover:border-navy transition-colors"
              >
                Sobre Or LaAmim
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA FINAL */}
      <section className="superficie-oscura relative py-32 md:py-36 px-6 bg-navy text-center flex flex-col items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/abstract_light_blur.webp"
            alt="Luz dorada"
            loading="lazy"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/45" />
        </div>
        <div className="max-w-[720px] mx-auto z-10 relative bg-[#FFFCF6]/[0.08] backdrop-blur-md border border-white/25 p-10 sm:p-14 md:p-20 rounded-3xl space-y-8 shadow-2xl">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-warmwhite leading-[1.06] tracking-tight">
            Comienza tu <br />
            <span className="italic font-light text-sand">camino de estudio.</span>
          </h2>
          <p className="text-base font-light text-warmwhite/80 leading-relaxed">
            Explora nuestras series, sigue una ruta guiada y consulta los materiales de nuestra
            biblioteca digital.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <NavLink
              to="/rutas"
              className="inline-flex justify-center items-center px-10 py-4 bg-warmwhite text-navy hover:bg-gold transition-colors text-rotulo tracking-rotulo uppercase font-bold"
            >
              Ver rutas guiadas
            </NavLink>
            <NavLink
              to="/biblioteca"
              className="inline-flex justify-center items-center px-10 py-4 border border-warmwhite/35 text-warmwhite hover:bg-warmwhite/10 transition-colors text-rotulo tracking-rotulo uppercase font-bold"
            >
              Visitar biblioteca
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
