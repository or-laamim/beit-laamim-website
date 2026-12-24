import { SITIO } from '../utils/sitio';
import { NavLink, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Cloud,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { LEARNING_PATHS } from '../data';
import { SEO } from '../components/SEO';
import { calculatePathProgress } from '../utils/catalog';
import { useStudy } from '../contexts/StudyContext';

export default function PathDetail() {
  const { slug } = useParams<{ slug: string }>();
  const path = LEARNING_PATHS.find((item) => item.slug === slug || item.id === slug);
  const { pathProgress, togglePathModule, resetPathProgress, user, signInWithGoogle } = useStudy();
  const completedIds = path ? pathProgress[path.slug] || [] : [];

  const toggleModule = (moduleId: string) => {
    if (!path) return;
    void togglePathModule(path.slug, moduleId);
  };

  if (!path) {
    return (
      <div className="w-full flex-grow flex flex-col items-center justify-center bg-warmwhite text-navy px-6 py-40 text-center">
        <SEO title="Ruta no encontrada" robots="noindex, nofollow" />
        <h1 className="font-serif text-4xl text-navy mb-4">Ruta de estudio no encontrada</h1>
        <p className="text-elegantgray font-light mb-8">
          Explora todas nuestras rutas guiadas disponibles en el Beit Midrash.
        </p>
        <NavLink
          to="/rutas"
          className="bg-navy text-warmwhite px-8 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
        >
          Ver todas las rutas
        </NavLink>
      </div>
    );
  }

  const percent = calculatePathProgress(completedIds, path.modules.length);

  const courseSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: path.title,
    description: path.description,
    provider: {
      '@type': 'Organization',
      name: 'Beit LaAmim',
      sameAs: SITIO,
    },
  });

  const breadcrumbSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
      { '@type': 'ListItem', position: 2, name: 'Rutas', item: `${SITIO}/rutas` },
      {
        '@type': 'ListItem',
        position: 3,
        name: path.title,
        item: `${SITIO}/rutas/${path.slug}`,
      },
    ],
  });

  return (
    <div className="w-full flex-grow flex flex-col bg-warmwhite font-sans text-navy">
      <SEO
        title={path.title}
        description={path.description}
        canonical={`/rutas/${path.slug}`}
        image={path.heroImage}
        schema={[courseSchema, breadcrumbSchema]}
      />

      {/* Hero */}
      <section className="superficie-oscura relative pt-40 pb-24 bg-charcoal text-warmwhite overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={path.heroImage}
            alt={path.title}
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/65" />
        </div>

        <div className="relative z-10 max-w-[1000px] mx-auto px-6 text-center space-y-6">
          <nav
            aria-label="Ruta de navegación"
            className="flex items-center justify-center gap-2 text-rotulo uppercase tracking-rotulo text-warmwhite/70"
          >
            <NavLink to="/" className="hover:text-oro transition-colors">
              Inicio
            </NavLink>
            <span>/</span>
            <NavLink to="/rutas" className="hover:text-oro transition-colors">
              Rutas
            </NavLink>
            <span>/</span>
            <span className="text-sand">{path.title}</span>
          </nav>

          <div className="flex flex-wrap justify-center items-center gap-3 text-rotulo font-bold uppercase tracking-rotulo text-oro">
            <span>{path.level}</span>
            <span className="text-warmwhite/30">·</span>
            <span>{path.modules.length} módulos</span>
            <span className="text-warmwhite/30">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {path.estimatedTime}
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-warmwhite">
            {path.title}
          </h1>
          <p className="text-lg md:text-xl text-warmwhite/85 font-light max-w-2xl mx-auto leading-relaxed">
            {path.description}
          </p>
        </div>
      </section>

      <div className="max-w-[1000px] mx-auto px-6 py-16 w-full space-y-14">
        <NavLink
          to="/rutas"
          className="inline-flex items-center gap-2 text-elegantgray hover:text-navy transition-colors text-rotulo font-bold uppercase tracking-rotulo"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Volver a todas las rutas
        </NavLink>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-ivory/70 border border-navy/10 rounded-2xl space-y-3">
            <h2 className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
              Para quién es esta ruta
            </h2>
            <p className="text-navy/85 font-light leading-relaxed">{path.audience}</p>
          </div>

          <div className="p-8 bg-ivory/70 border border-navy/10 rounded-2xl space-y-3">
            <h2 className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
              Qué aprenderás
            </h2>
            <ul className="space-y-2.5 text-sm text-navy/85 font-light">
              {path.outcomes.map((outcome, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="text-oro mt-1">·</span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="p-8 bg-white border border-navy/10 rounded-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl text-navy">Tu progreso en esta ruta</h2>
              <p className="text-sm text-elegantgray font-light mt-1">
                {completedIds.length} de {path.modules.length} módulos completados ({percent}%)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {user ? (
                <span className="inline-flex items-center gap-1.5 text-rotulo font-semibold uppercase tracking-rotulo text-oro">
                  <Cloud className="w-3.5 h-3.5" /> Sincronizado en la nube
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors cursor-pointer"
                >
                  <Cloud className="w-3.5 h-3.5 text-oro" /> Sincronizar con Google
                </button>
              )}
              {completedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => void resetPathProgress(path.slug)}
                  className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-elegantgray hover:text-navy transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reiniciar progreso
                </button>
              )}
            </div>
          </div>
          <div className="h-2 w-full bg-ivory rounded-full overflow-hidden">
            <div
              className="h-full bg-gold transition duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Ordered Modules List */}
        <section className="space-y-5">
          <h2 className="font-serif text-3xl md:text-4xl text-navy">Módulos recomendados</h2>
          <div className="space-y-4">
            {path.modules.map((mod, idx) => {
              const isDone = completedIds.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  id={mod.id}
                  className={`scroll-mt-28 p-6 md:p-8 rounded-2xl border transition flex flex-col md:flex-row md:items-center gap-6 ${
                    isDone
                      ? 'bg-ivory/70 border-gold/40'
                      : 'bg-white border-navy/10 hover:border-navy/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    aria-label={isDone ? `Marcar "${mod.title}" como pendiente` : `Marcar "${mod.title}" como completado`}
                    aria-pressed={isDone}
                    className="flex items-center gap-3 md:flex-col md:justify-center shrink-0 text-navy hover:text-oro transition-colors cursor-pointer"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-7 h-7 text-oro" />
                    ) : (
                      <Circle className="w-7 h-7 text-navy/30" />
                    )}
                    <span className="text-rotulo font-bold uppercase tracking-rotulo text-elegantgray">
                      Paso 0{idx + 1}
                    </span>
                  </button>

                  <div className="flex-grow space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-rotulo uppercase tracking-rotulo font-semibold text-elegantgray">
                      <span className="text-oro">{mod.formatLabel}</span>
                      <span>·</span>
                      <span>{mod.duration}</span>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl text-navy leading-snug">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-elegantgray font-light leading-relaxed">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap md:flex-col gap-3 shrink-0">
                    {mod.shiurSlug && (
                      <NavLink
                        to={`/shiur/${mod.shiurSlug}?ruta=${path.slug}`}
                        className="inline-flex items-center justify-center gap-2 bg-navy text-warmwhite px-5 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
                      >
                        <PlayCircle className="w-3.5 h-3.5" /> Ir al estudio
                      </NavLink>
                    )}
                    {mod.readerSlug && (
                      <NavLink
                        to={`/lector/${mod.readerSlug}?ruta=${path.slug}`}
                        className="inline-flex items-center justify-center gap-2 border border-navy/20 text-navy px-5 py-3 text-rotulo font-bold uppercase tracking-rotulo hover:border-gold hover:text-oro transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" /> Abrir material
                      </NavLink>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Next Step CTA */}
        <div className="pt-8 border-t border-navy/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-elegantgray font-light">
            ¿Deseas explorar más clases relacionadas o consultar la biblioteca?
          </p>
          <div className="flex gap-4">
            <NavLink
              to="/series"
              className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors"
            >
              Explorar series <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
