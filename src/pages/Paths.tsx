import { SITIO } from '../utils/sitio';
import { Compass, Book, Star, ScrollText, Sparkles, BookOpenCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { LEARNING_PATHS, type LearningPathData } from '../data';
import { calculatePathProgress } from '../utils/catalog';
import { useStudy } from '../contexts/StudyContext';

function getPathIcon(id: string) {
  switch (id) {
    case 'intro':
      return <Compass className="w-7 h-7" />;
    case 'tora-oral':
      return <Book className="w-7 h-7" />;
    case 'festividades':
      return <Star className="w-7 h-7" />;
    case 'parasha':
      return <ScrollText className="w-7 h-7" />;
    case 'pensamiento':
      return <Sparkles className="w-7 h-7" />;
    default:
      return <BookOpenCheck className="w-7 h-7" />;
  }
}

function getCardClasses(tone: LearningPathData['cardTone']): string {
  switch (tone) {
    case 'navy':
      return 'bg-navy text-warmwhite border border-navy';
    case 'ivory':
      return 'bg-ivory text-navy border border-navy/10';
    case 'white':
      return 'bg-white text-navy border border-gold/35';
    case 'charcoal':
      return 'bg-charcoal text-ivory border border-charcoal';
    case 'sand':
      return 'bg-sand/25 text-navy border border-sand/40';
    default:
      return 'bg-navy/[0.04] text-navy border border-navy/10';
  }
}

export default function Paths() {
  const { pathProgress: progressMap, user } = useStudy();

  const schemaStr = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Rutas de estudio de Beit LaAmim',
    itemListElement: LEARNING_PATHS.map((path, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course',
        name: path.title,
        description: path.description,
        url: `${SITIO}/rutas/${path.slug}`,
      },
    })),
  });

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO
        title="Rutas de Estudio"
        description="Rutas guiadas paso a paso para estudiar judaísmo, Torá Oral, festividades, pensamiento judío y fuentes clásicas en Beit LaAmim."
        canonical="/rutas"
        schema={schemaStr}
      />

      {/* Hero */}
      <section className="superficie-oscura relative pt-40 pb-28 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[46vh]">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/water_golden_reflection.webp"
            alt="Reflejos dorados sobre el agua"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-7xl md:text-[8.5rem] lg:text-[10rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Rutas
          </h1>
          <span className="inline-block tracking-[0.22em] text-rotulo lg:text-xs font-light uppercase text-warmwhite/80 pt-6 lg:pt-10">
            Caminos guiados paso a paso
          </span>
        </div>
      </section>

      <section className="py-20 bg-warmwhite min-h-screen">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full space-y-12 pb-20">
          <div className="max-w-2xl space-y-3">
            <span className="text-rotulo tracking-rotulo uppercase text-oro font-bold block">
              Elige tu recorrido
            </span>
            <p className="text-elegantgray font-light leading-relaxed text-base md:text-lg">
              Cada ruta reúne shiurim y materiales en un orden pedagógico sugerido.{' '}
              {user
                ? 'Tu progreso se sincroniza automáticamente con tu cuenta en todos tus dispositivos.'
                : 'Puedes marcar tu avance en cada módulo y sincronizarlo con Google desde Mi Cuaderno cuando quieras.'}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {LEARNING_PATHS.map((path) => {
              const completed = progressMap[path.slug] || [];
              const percent = calculatePathProgress(completed, path.modules.length);

              return (
                <NavLink
                  to={`/rutas/${path.slug}`}
                  key={path.id}
                  className={`group rounded-[2rem] p-9 md:p-10 flex flex-col hover:-translate-y-1.5 transition duration-500 cursor-pointer shadow-sm hover:shadow-2xl ${getCardClasses(path.cardTone)}`}
                >
                  <div className="flex items-center justify-between mb-10">
                    <div className="opacity-85">{getPathIcon(path.id)}</div>
                    <span className="text-rotulo uppercase tracking-rotulo font-bold opacity-75">
                      {path.level}
                    </span>
                  </div>

                  <div className="space-y-3 flex-grow">
                    <h2 className="font-serif text-3xl font-medium leading-snug group-hover:text-oro transition-colors">
                      {path.shortTitle}
                    </h2>
                    <p className="opacity-80 font-light leading-relaxed text-sm md:text-base">
                      {path.description}
                    </p>
                  </div>

                  {percent > 0 && (
                    <div className="mt-6 space-y-2">
                      <div className="flex items-center justify-between text-rotulo uppercase tracking-rotulo font-semibold opacity-80">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-oro" /> Progreso guardado
                        </span>
                        <span>{percent}%</span>
                      </div>
                      <div className="h-1 w-full bg-current/15 overflow-hidden rounded-full">
                        <div className="h-full bg-gold transition" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-10 pt-6 border-t border-current/15">
                    <div className="flex gap-2.5 text-rotulo font-bold tracking-rotulo uppercase opacity-80">
                      <span>{path.modules.length} módulos</span>
                      <span>·</span>
                      <span>{path.estimatedTime}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-current/10 group-hover:bg-gold group-hover:text-navy transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
