import { BookOpen, Map, Users, Lightbulb, Compass, Heart, ShieldCheck, CheckCircle2, Bookmark } from 'lucide-react';
import { SEO } from '../components/SEO';

export default function About() {
  const values = [
    "Reverencia", "Claridad", "Responsabilidad", "Belleza", "Profundidad", "Fidelidad a fuentes", "Cuidado comunitario"
  ];

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO 
        title="Sobre Beit LaAmim" 
        description="Conoce qué es Beit LaAmim, su misión, visión y por qué nace."
        canonical="/nosotros"
      />
      
      {/* Hero */}
      <section className="relative pt-40 pb-32 bg-navy text-warmwhite overflow-hidden flex justify-center items-center min-h-[50vh]">
        <div className="absolute inset-0 z-0">
          <img src="/vissual-assets/images/hero_beit_midrash.png" alt="Hero Beit Midrash" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Sobre <br/> <span className="italic font-light text-warmwhite/80">Beit LaAmim.</span>
          </h1>
        </div>
      </section>

      {/* Main Philosophy Block & Text content */}
      <section className="py-24 bg-warmwhite">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-24">
          
          <div className="space-y-6">
            <h2 className="font-serif text-4xl text-navy">Qué es y por qué nace</h2>
            <div className="w-12 h-px bg-gold mb-8"></div>
            <p className="text-elegantgray font-light leading-relaxed text-lg">
              Beit LaAmim es el espacio formativo y el Beit Midrash digital de Or LaAmim. Nace ante la necesidad de ofrecer una estructura clara y un archivo organizado donde los contenidos no se pierdan en el flujo de las redes sociales, sino que sirvan como material de consulta permanente.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-12 py-20 px-8 bg-ivory rounded-[3rem] border border-navy/5 shadow-sm relative overflow-hidden">
            <div className="relative z-10 w-full flex flex-col items-center">
              <span className="text-[0.6rem] font-bold tracking-[0.25em] text-gold uppercase mb-10">
                El Nombre
              </span>
              
              <div className="space-y-14 max-w-2xl flex flex-col items-center">
                <div className="relative inline-block mb-4">
                  <h2 className="font-serif text-5xl md:text-6xl text-navy">
                    Beit LaAmim
                  </h2>
                  <svg className="absolute w-[115%] h-5 -bottom-1 -left-[7%] text-gold/80" viewBox="0 0 100 15" preserveAspectRatio="none">
                    <path d="M 2,8 C 20,12 40,6 60,10 C 75,13 90,6 98,9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="space-y-6 pt-6 flex flex-col items-center">
                  <p className="font-serif text-3xl md:text-[2.2rem] text-navy/90 leading-loose tracking-wide" dir="rtl">
                    כִּי בֵיתִי בֵּית־תְּפִלָּה יִקָּרֵא לְכָל־הָעַמִּים
                  </p>
                  <p className="text-[0.75rem] md:text-sm font-medium tracking-[0.15em] text-navy/60 pb-2">
                    Ki beití beit tefilá yikaré lejol haamim
                  </p>
                  <div className="w-8 h-px bg-gold/40 my-4"></div>
                  <p className="text-xl md:text-2xl font-serif italic text-navy/90 font-light pt-2">
                    “Porque Mi casa será llamada casa de oración para todos los pueblos.”
                  </p>
                  <p className="text-[0.6rem] font-bold tracking-[0.2em] text-gold uppercase pt-4">
                    Yeshayahu 56:7
                  </p>
                </div>

                <div className="w-16 h-px bg-navy/10 mx-auto my-8"></div>

                <p className="text-elegantgray font-light leading-relaxed text-base md:text-lg">
                  Beit LaAmim toma inspiración de este pasuk de Yeshayahu. Desde esa raíz, el nombre expresa la visión de una casa orientada al estudio, la formación y el acercamiento responsable a las fuentes, dentro de un marco sobrio, cuidadoso y profundamente enraizado en la tradición judía.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            <div className="bg-ivory border border-navy/5 p-12 md:p-16 space-y-8 group hover:border-gold/30 transition-colors rounded-[2.5rem] flex flex-col">
              <Compass className="w-10 h-10 text-gold" />
              <h3 className="font-serif text-4xl text-navy">Misión</h3>
              <p className="text-navy/70 font-light leading-relaxed text-lg flex-grow">
                Ofrecer un espacio formativo de estudio judío que organice shiurim, materiales y rutas de aprendizaje con profundidad, belleza, claridad y responsabilidad.
              </p>
            </div>
            
            <div className="bg-navy border border-transparent p-12 md:p-16 space-y-8 group rounded-[2.5rem] flex flex-col">
              <Lightbulb className="w-10 h-10 text-sand" />
              <h3 className="font-serif text-4xl text-warmwhite">Visión</h3>
              <p className="text-warmwhite/80 font-light leading-relaxed text-lg flex-grow">
                Construir una plataforma de estudio que ayude a acercarse a la Torá, las fuentes clásicas y el pensamiento judío de manera ordenada, seria y accesible.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="font-serif text-4xl text-navy">Nuestros Valores</h2>
            <div className="w-12 h-px bg-gold mb-8"></div>
            <div className="flex flex-wrap gap-4">
              {values.map((v, i) => (
                 <span key={i} className="px-6 py-3 border border-navy/10 text-navy font-medium text-sm tracking-widest uppercase hover:bg-gold hover:text-navy hover:border-gold transition-colors">
                   {v}
                 </span>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-12 border-t border-navy/10">
            <h2 className="font-serif text-4xl text-navy">Relación con Or LaAmim</h2>
            <p className="text-elegantgray font-light leading-relaxed text-lg pb-12">
              <strong className="text-navy font-medium">Beit LaAmim forma las raíces; Or LaAmim construye la casa. </strong>
              Or LaAmim es el proyecto comunitario más amplio. Beit LaAmim funciona exclusivamente como su espacio formativo y educativo, dedicado al estudio riguroso, a la organización de materiales y al desarrollo de contenidos bajo un cuidado editorial.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
