import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { BRAND_IDENTITY } from '../data';

export default function StudyLine() {
  const pillars = [
    {
      title: 'Cómo estudiamos',
      description:
        'Acercamos los textos con reverencia y estructura, atendiendo al nivel literal, contextual y tradicional de la hermenéutica judía (Pardés), respetando el entorno histórico y literario de cada fuente.',
    },
    {
      title: 'Fuentes verificables',
      description:
        'Nuestra base de estudio descansa en el Tanaj, la Mishná, el Talmud, los comentaristas clásicos (Rashí, Rambam, entre otros), el Sidur y el pensamiento judío en toda su riqueza histórica.',
    },
    {
      title: 'Precisión del lenguaje',
      description:
        'Cuidamos el vocabulario hebreo y español con fidelidad a sus raíces originales, ofreciendo transliteraciones claras y explicaciones accesibles para que cada concepto se comprenda en su contexto propio.',
    },
    {
      title: 'Formación progresiva',
      description:
        'Entendemos el aprendizaje como un camino continuo. Nuestras rutas acompañan tanto a quien abre un texto judío por primera vez como al estudiante avanzado que busca análisis documental.',
    },
    {
      title: 'Transparencia por contenido',
      description:
        'Cada serie y shiur indica su nivel, fuentes citadas y enfoque temático —incluyendo las colecciones históricas del Segundo Templo— para que el lector estudie con claridad y criterio propio.',
    },
    {
      title: 'Vocación editorial',
      description: `${BRAND_IDENTITY.principle} Beit LaAmim concentra el esfuerzo formativo e investigativo de Or LaAmim en un archivo duradero de acceso abierto.`,
    },
  ];

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO
        title="Línea de Estudio"
        description="Conoce la metodología, fuentes clásicas, criterios editoriales y enfoque pedagógico de Beit LaAmim."
        canonical="/linea-de-estudio"
      />

      {/* Hero */}
      <section className="superficie-oscura relative pt-40 pb-28 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[48vh]">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/clouds_golden_sky.webp"
            alt="Cielo dorado al atardecer"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-7xl md:text-[8.5rem] lg:text-[10rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Fuentes
          </h1>
          <span className="inline-block tracking-[0.22em] text-rotulo lg:text-xs font-light uppercase text-warmwhite/80 pt-6 lg:pt-10">
            Claridad, contexto y responsabilidad
          </span>
        </div>
      </section>

      {/* Main Philosophy Block */}
      <section className="py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center space-y-8">
          <p className="text-2xl md:text-3xl text-navy font-serif leading-[1.45]">
            «Recibimos con calidez, enseñamos con rigor y cuidamos las fuentes con responsabilidad
            editorial.»
          </p>
          <div className="w-px h-14 bg-navy/20 mx-auto" />
          <p className="text-elegantgray font-light leading-relaxed max-w-2xl mx-auto text-base md:text-lg">
            En Beit LaAmim estudiamos la Torá, la historia y el pensamiento judío desde las fuentes
            clásicas, integrando el diálogo vivo de los comentaristas con una pedagogía clara,
            serena y respetuosa de la tradición de Israel.
          </p>
        </div>
      </section>

      {/* Grid Pillars */}
      <section className="py-24 bg-warmwhite border-t border-navy/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-14 gap-x-12">
            {pillars.map((pillar, index) => (
              <div key={index} className="flex flex-col space-y-5 group">
                <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors" />
                <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                  0{index + 1}
                </span>
                <h2 className="font-serif text-3xl text-navy">{pillar.title}</h2>
                <p className="font-light text-elegantgray leading-relaxed text-sm md:text-base pr-2">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-navy/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-elegantgray font-light">
              Conoce cómo esta metodología cobra vida en nuestras series y cuadernos de estudio.
            </p>
            <div className="flex flex-wrap gap-4">
              <NavLink
                to="/series"
                className="inline-flex items-center gap-2 bg-navy text-warmwhite px-7 py-3.5 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
              >
                Explorar series <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
              <NavLink
                to="/biblioteca"
                className="inline-flex items-center gap-2 border border-navy/20 text-navy px-7 py-3.5 text-rotulo font-bold uppercase tracking-rotulo hover:border-gold hover:text-oro transition-colors"
              >
                Ver biblioteca
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
