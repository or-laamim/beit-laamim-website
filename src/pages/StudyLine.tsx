import { BookOpen, Glasses, Edit3, Landmark, ShieldCheck, Check } from 'lucide-react';
import { SEO } from '../components/SEO';

export default function StudyLine() {
  const pillars = [
    {
      title: 'Cómo estudiamos',
      description: 'Acercamos los textos con reverencia y estructura, priorizando el nivel interpretativo judío (Pardes), respetando el contexto histórico, literario y tradicional sin forzar conclusiones anacrónicas.'
    },
    {
      title: 'Fuentes principales',
      description: 'Nuestra base literaria descansa en el Tanaj, la Mishná, el Talmud, los comentarios clásicos (Rashi, Rambam, etc.), el Sidur y el pensamiento judío normativo.'
    },
    {
      title: 'Cuidado del lenguaje',
      description: 'Cuidamos nuestra forma de hablar. Favorecemos un lenguaje judío formal y preciso, evitando modismos evangélicos, términos sincretistas y vocabulario ajeno a nuestra identidad.'
    },
    {
      title: 'Formación gradual',
      description: 'Entendemos el estudio como un proceso, no como un evento. Nuestras rutas acompañan al estudiante desde los fundamentos hasta el encuentro directo con las fuentes en su profundidad.'
    },
    {
      title: 'Qué evitamos',
      description: 'Rechazamos la superficialidad intelectual, las teorías de conspiración histórica, la apropiación inadecuada de prácticas cerradas y la banalización del estudio.'
    },
    {
      title: 'Relación con Or LaAmim',
      description: 'Mientras Or LaAmim es el proyecto comunitario, Beit LaAmim funciona exclusivamente como su espacio de formación intelectual y editorial dedicada al estudio.'
    }
  ];

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO 
        title="Línea de Estudio" 
        description="Conoce la metodología, fuentes y enfoque de estudio de Beit LaAmim."
        canonical="/linea-de-estudio"
      />
      {/* Hero */}
      <section className="relative pt-40 pb-32 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[50vh]">
        <div className="absolute inset-0 z-0">
          <img src="/vissual-assets/images/clouds_golden_sky.png" alt="Clouds golden sky" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-8xl md:text-[9rem] lg:text-[11rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Fuentes
          </h1>
          <span className="inline-block tracking-[0.4em] text-[0.65rem] lg:text-xs font-light uppercase text-warmwhite/70 pt-8 lg:pt-12">
            claridad, contexto y responsabilidad
          </span>
        </div>
      </section>

      {/* Main Philosophy Block */}
      <section className="py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center space-y-10">
          <p className="text-2xl md:text-3xl text-navy font-serif leading-[1.5] text-balance">
            "Recibimos con calidez, caminamos con formación y cuidamos la casa con responsabilidad editorial."
          </p>
          <div className="w-px h-16 bg-navy/20 mx-auto"></div>
          <p className="text-elegantgray font-light leading-relaxed max-w-2xl mx-auto">
            En Beit LaAmim buscamos estudiar la Torá, el judaísmo y las fuentes con reverencia, contexto y responsabilidad. Nuestro enfoque procura fidelidad a las fuentes clásicas, atención a la tradición rabínica, claridad pedagógica y un lenguaje libre de superficialidad o sincretismo.
          </p>
        </div>
      </section>

      {/* Grid Iterations */}
      <section className="py-24 bg-warmwhite border-t border-navy/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
          {pillars.map((pillar, index) => (
            <div key={index} className="flex flex-col space-y-6 group">
              <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors"></div>
              <h3 className="font-serif text-3xl text-navy">{pillar.title}</h3>
              <p className="font-light text-elegantgray leading-relaxed text-sm md:text-base pr-4">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
