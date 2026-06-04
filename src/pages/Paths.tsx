import { Compass, Book, Star, Activity, Sparkles, BookOpenCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';

const PATHS = [
  {
    id: 'intro',
    title: 'Si eres nuevo, empieza aquí',
    description: 'Ruta introductoria para quienes recién comienzan a explorar las fuentes judías y el ecosistema de Beit LaAmim.',
    icon: <Compass className="w-8 h-8" />,
    color: 'bg-navy text-warmwhite',
    modules: 3,
    hours: '12 hrs'
  },
  {
    id: 'tora-oral',
    title: 'Ruta: Torá Oral',
    description: 'Comprende la sinergia irremplazable entre el texto escrito y la transmisión rabínica para entender el judaísmo.',
    icon: <Book className="w-8 h-8" />,
    color: 'bg-ivory text-navy border border-navy/5',
    modules: 4,
    hours: '18 hrs'
  },
  {
    id: 'festividades',
    title: 'Ruta: Festividades',
    description: 'Recorre el ciclo del tiempo hebreo, sus leyes, costumbres e increíble fondo espiritual.',
    icon: <Star className="w-8 h-8" />,
    color: 'bg-white border-gold/30 text-navy border',
    modules: 5,
    hours: '25 hrs'
  },
  {
    id: 'parasha',
    title: 'Ruta: Meguilat Rut y Shavuot',
    description: 'Estudio intensivo sobre la redención familiar y la figura de Boaz rumbo a la continuidad mesiánica.',
    icon: <Activity className="w-8 h-8" />,
    color: 'bg-charcoal text-ivory',
    modules: 2,
    hours: '8 hrs'
  },
  {
    id: 'pensamiento',
    title: 'Ruta: Pensamiento Judío',
    description: 'Introducción a la filosofía, emuná y desarrollo del carácter desde las fuentes clásicas.',
    icon: <Sparkles className="w-8 h-8" />,
    color: 'bg-sand/20 text-navy',
    modules: 6,
    hours: '30 hrs'
  },
  {
    id: 'avanzada',
    title: 'Ruta: Yeshúa desde fuentes judías',
    description: 'Una lectura juiciosa, avanzada y cuidadosa de textos y contextos en siglo I, alejada del sincretismo.',
    icon: <BookOpenCheck className="w-8 h-8" />,
    color: 'bg-navy/5 text-navy border border-navy/10',
    modules: 8,
    hours: '40 hrs'
  }
];

export default function Paths() {

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.98, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO 
        title="Rutas de Estudio" 
        description="Rutas guiadas paso a paso para aprender judaísmo."
        canonical="/rutas"
      />
      {/* Hero */}
      <section className="relative pt-40 pb-32 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[50vh]">
        <div className="absolute inset-0 z-0">
          <img src="/vissual-assets/images/water_golden_reflection.png" alt="Water golden" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-8xl md:text-[9rem] lg:text-[11rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Rutas
          </h1>
          <span className="inline-block tracking-[0.4em] text-[0.65rem] lg:text-xs font-light uppercase text-warmwhite/70 pt-8 lg:pt-12">
            por dónde empezar
          </span>
        </div>
      </section>

      <section className="py-24 bg-warmwhite min-h-screen">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full space-y-16 pb-24">
          {/* Grid of Paths */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8"
          >
            {PATHS.map((path) => (
              <motion.div variants={itemVariants} key={path.id} className={`rounded-[2rem] p-10 flex flex-col hover:-translate-y-2 transition-transform duration-500 cursor-pointer shadow-sm hover:shadow-2xl ${path.color}`}>
                <div className="mb-12 opacity-80">
                  {path.icon}
                </div>
                
                <div className="mt-auto space-y-4">
                  <h3 className="font-serif text-3xl font-medium leading-snug">{path.title}</h3>
                  <p className="opacity-80 font-light leading-relaxed">
                    {path.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-12 pt-6 border-t border-current/10">
                  <div className="flex gap-3 text-[0.6rem] font-bold tracking-[0.2em] uppercase opacity-80">
                    <span>{path.modules} Módulos</span>
                    <span>•</span>
                    <span>{path.hours}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-current/5 group-hover:bg-current/10 transition-colors">
                    <ArrowRight className="w-4 h-4 opacity-80" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
