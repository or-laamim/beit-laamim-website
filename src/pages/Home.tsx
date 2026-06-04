import { motion } from 'motion/react';
import { Play, Download, ChevronRight, BookOpen, Clock, ChevronLeft, ArrowRight, Library, Layers, Book, CheckCircle2, ShieldCheck, Milestone } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { SEO } from '../components/SEO';

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const scrollContainer = (id: string, direction: 'left' | 'right') => {
    const container = document.getElementById(id);
    if (container) {
      container.scrollBy({ left: direction === 'left' ? -400 : 400, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full flex-grow flex flex-col bg-ivory font-sans">
      <SEO />
      
      {/* 1. HERO PRINCIPAL */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
           <img 
             src="/vissual-assets/images/architecture_tree_shadows.png" 
             alt="Arquitectura con sombras" 
             className="w-full h-full object-cover opacity-100" 
           />
           <div className="absolute inset-0 bg-charcoal/30"></div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 w-full flex flex-col items-center text-center pt-32 pb-24">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-5xl w-full flex flex-col items-center">
            
            <div className="w-full flex items-center justify-center mb-20 opacity-90">
              <span className="inline-block tracking-[0.4em] text-[0.6rem] font-medium uppercase text-warmwhite">
                El Beit Midrash digital de Or LaAmim
              </span>
            </div>
            
            <div className="relative w-full flex flex-col items-center">
              <h1 className="font-serif text-5xl md:text-[6rem] lg:text-[7.5rem] leading-[0.95] tracking-tight flex flex-col items-center w-full relative z-10">
                <span className="block text-warmwhite font-normal drop-shadow-md">Estudia judaísmo</span>
                <div className="flex items-center w-full max-w-5xl mt-8">
                  <div className="h-px bg-warmwhite/30 flex-grow"></div>
                  <span className="block italic text-gold/90 font-light px-8 drop-shadow-lg">desde las fuentes.</span>
                  <div className="h-px bg-warmwhite/30 flex-grow"></div>
                </div>
              </h1>
            </div>

            <div className="w-full max-w-md h-px bg-warmwhite/10 my-16"></div>

            <p className="text-sm md:text-base lg:text-lg text-warmwhite/90 max-w-2xl mx-auto font-light leading-relaxed tracking-wide">
              Shiurim, series, biblioteca y materiales formativos para profundizar en Torá, tradición judía y pensamiento rabínico con una línea sobria, clara y responsable.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-20">
              <NavLink to="/rutas" className="inline-flex items-center justify-center bg-warmwhite text-navy px-10 py-5 rounded-none hover:bg-gold transition-colors font-medium text-[0.65rem] tracking-[0.2em] uppercase">
                Comenzar a estudiar
              </NavLink>
              <NavLink to="/series" className="inline-flex items-center justify-center gap-3 bg-transparent text-warmwhite border border-warmwhite/30 px-10 py-5 rounded-none hover:bg-warmwhite/10 backdrop-blur-sm transition-colors font-medium text-[0.65rem] tracking-[0.2em] uppercase group">
                Explorar series
              </NavLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. BLOQUE DE PILARES */}
      <section className="py-24 px-6 lg:px-12 bg-warmwhite relative z-20 border-b border-navy/5">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            
            <div className="group space-y-6">
              <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors duration-500"></div>
              <h3 className="font-serif text-3xl text-navy">Fuentes clásicas</h3>
              <p className="text-elegantgray text-sm md:text-base font-light leading-relaxed">
                Estudio basado en Tanaj, literatura rabínica, comentaristas clásicos, halajá, liturgia y pensamiento judío.
              </p>
            </div>
            
            <div className="group space-y-6">
              <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors duration-500"></div>
              <h3 className="font-serif text-3xl text-navy">Formación ordenada</h3>
              <p className="text-elegantgray text-sm md:text-base font-light leading-relaxed">
                Series, rutas de aprendizaje, shiurim y materiales organizados por tema, nivel y propósito formativo.
              </p>
            </div>
            
            <div className="group space-y-6">
              <div className="w-full h-px bg-navy/10 group-hover:bg-gold transition-colors duration-500"></div>
              <h3 className="font-serif text-3xl text-navy">Cuidado editorial</h3>
              <p className="text-elegantgray text-sm md:text-base font-light leading-relaxed">
                Lenguaje sobrio, contexto judío y atención responsable a las fuentes, evitando superficialidad.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SECCIÓN DESTACADA TIPO PORTADA EDITORIAL */}
      <section className="relative py-32 px-6 lg:px-12 bg-charcoal w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src="/vissual-assets/images/water_golden_reflection.png" alt="Ramas y reflejos oscuros" className="w-full h-full object-cover opacity-100" />
           <div className="absolute inset-0 bg-navy/40"></div>
        </div>
        <div className="max-w-[1000px] mx-auto relative z-10 w-full">
          <div className="bg-[#FFFCF6]/[0.08] backdrop-blur-md border border-white/25 rounded-3xl p-10 md:p-16 lg:p-24 flex flex-col items-center text-center shadow-2xl">
            <span className="text-sand text-[0.65rem] font-medium tracking-[0.25em] uppercase mb-8">
              Serie Destacada
            </span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-warmwhite leading-[1.05] tracking-tight">De Moav <br/><span className="italic text-sand font-light">al Mashíaj</span></h2>
            <p className="text-warmwhite/80 text-base md:text-lg font-light leading-relaxed max-w-2xl mt-8">
              Un estudio sobre Shavuot, Meguilat Rut, redención y continuidad mesiánica desde una lectura judía seria y formativa.
            </p>
            <div className="flex gap-4 text-[0.6rem] uppercase tracking-[0.2em] text-sand opacity-80 mt-10">
              <span>Festividades</span>
              <span>•</span>
              <span>Meguilat Rut</span>
              <span>•</span>
              <span>Intermedio</span>
            </div>
            <div className="flex gap-5 pt-12">
              <NavLink to="/series" className="bg-warmwhite text-navy px-10 py-4 font-medium text-[0.65rem] tracking-[0.2em] uppercase hover:bg-gold transition-colors">
                Ver shiur
              </NavLink>
              <NavLink to="/biblioteca" className="bg-transparent text-warmwhite border border-warmwhite/30 px-10 py-4 font-medium text-[0.65rem] tracking-[0.2em] uppercase hover:bg-warmwhite/10 transition-colors">
                Material
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CARRUSEL DE SERIES ESENCIALES */}
      <section className="py-32 bg-ivory overflow-hidden bg-gradient-to-b from-warmwhite to-ivory">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-16 flex flex-col items-center text-center space-y-6">
          <span className="text-[0.65rem] tracking-[0.2em] uppercase text-elegantgray font-medium">Catálogo organizado</span>
          <h3 className="font-serif text-5xl md:text-6xl text-navy tracking-tight">Series esenciales.</h3>
          <p className="text-elegantgray font-light max-w-2xl">Explora contenidos organizados para estudiar de forma progresiva, clara y profunda.</p>
        </div>
        
        <div id="carousel-series" className="flex overflow-x-auto gap-8 px-6 lg:px-12 pb-16 pt-4 scrollbar-hide snap-x" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {[
            { title: 'Fundamentos del Judaísmo', desc: 'Conceptos esenciales para comenzar a estudiar con orden.', bgImg: '/vissual-assets/images/hebrew_text_macro.png' },
            { title: 'Torá Oral y Tradición', desc: 'La transmisión, autoridad y estructura viva del judaísmo rabínico.', bgImg: '/vissual-assets/images/study_table_books.png' },
            { title: 'Festividades Judías', desc: 'El calendario como camino de memoria, formación y santidad.', bgImg: '/vissual-assets/images/abstract_light_blur.png' },
            { title: 'Parashá', desc: 'Estudio semanal de la Torá desde una lectura judía y pedagógica.', bgImg: '/vissual-assets/images/clouds_golden_sky.png' },
            { title: 'Pensamiento Judío', desc: 'Emuná, ética, teshuvá, desarrollo espiritual y vida interior.', bgImg: '/vissual-assets/images/warm_library_interior.png' },
            { title: 'Liturgia y Vida Judía', desc: 'Sidur, berajot, Shabat, tefilá y práctica comunitaria.', bgImg: '/vissual-assets/images/hebrew_text_macro.png' },
            { title: 'Meguilot y Bíblicos', desc: 'Lecturas profundas de los textos que acompañan el calendario.', bgImg: '/vissual-assets/images/study_table_books.png' },
            { title: 'Estudios Especiales', desc: 'Shiurim temáticos sobre identidad, comunidad y tradición.', bgImg: '/vissual-assets/images/abstract_light_blur.png' },
            { title: 'Yeshúa en lectura judía seria', desc: 'Una ruta cuidadosa y avanzada dentro de la línea editorial.', bgImg: '/vissual-assets/images/clouds_golden_sky.png' },
          ].map((serie, i) => (
            <NavLink to="/series" key={i} className={`flex-none w-[300px] md:w-[350px] aspect-[4/5] p-10 flex flex-col cursor-pointer transition-all duration-500 snap-start group relative border border-white/20 hover:border-gold/40 shadow-sm hover:shadow-2xl overflow-hidden rounded-[2rem]`}>
              <div className="absolute inset-0 z-0">
                <img src={serie.bgImg} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-navy/60 group-hover:bg-navy/70 transition-colors"></div>
              </div>
              <h4 className={`font-serif text-3xl font-medium mb-6 leading-tight relative z-10 text-warmwhite`}>{serie.title}</h4>
              <p className={`font-light leading-relaxed text-sm relative z-10 text-warmwhite/80`}>{serie.desc}</p>
              <div className={`mt-auto pt-6 flex justify-between items-center text-[0.65rem] uppercase tracking-[0.2em] relative z-10 font-bold text-gold border-t border-white/10`}>
                Explorar <ArrowRight className="w-3 h-3 group-hover:translate-x-2 transition-transform" />
              </div>
            </NavLink>
          ))}
        </div>
      </section>

      {/* 5. RUTAS DE APRENDIZAJE */}
      <section className="relative py-40 px-6 lg:px-12 w-full flex items-center justify-center overflow-hidden min-h-[90vh]">
        <div className="absolute inset-0 z-0">
           <img src="/vissual-assets/image_8v.png" alt="Reflejos dorados" className="w-full h-full object-cover opacity-100" />
           <div className="absolute inset-0 bg-navy/40"></div>
        </div>
        <div className="max-w-[1200px] mx-auto relative z-10 w-full space-y-24">
          <div className="text-center space-y-8 flex flex-col items-center">
             <span className="text-[0.65rem] font-bold tracking-[0.25em] uppercase text-gold/90 drop-shadow-md">Guía de Estudio</span>
            <h2 className="font-serif text-5xl md:text-7xl text-warmwhite tracking-tight drop-shadow-lg">
              ¿Por dónde empezar?
            </h2>
            <div className="w-px h-16 bg-gold/50 my-6"></div>
            <p className="text-warmwhite/90 font-light max-w-2xl text-lg drop-shadow-md">Rutas pensadas para avanzar paso a paso, según tu nivel y área de interés.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-12 pt-8">
            {[
              { title: 'Ruta introductoria', desc: 'Para quienes comienzan a acercarse al estudio judío y desean una base ordenada.' },
              { title: 'Ruta de Torá Oral', desc: 'Para comprender la centralidad de la tradición oral en la vida judía.' },
              { title: 'Ruta de Festividades', desc: 'Para estudiar el calendario judío desde sus fuentes, símbolos y enseñanzas.' },
              { title: 'Ruta de Parashá', desc: 'Para acompañar el ciclo semanal de la Torá con estudio y reflexión.' },
              { title: 'Ruta de Pensamiento Judío', desc: 'Para profundizar en ética, emuná, teshuvá y vida espiritual.' },
              { title: 'Ruta avanzada de fuentes', desc: 'Para estudiantes que desean mayor profundidad textual y metodológica.' }
            ].map((ruta, i) => (
              <div key={i} className="group cursor-pointer bg-[#FFFCF6]/[0.08] border border-white/20 p-12 backdrop-blur-md rounded-2xl hover:bg-[#FFFCF6]/[0.12] transition-all duration-500 shadow-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-gold/40 flex flex-col h-full">
                <div className="flex-grow">
                  <h4 className="font-serif text-3xl font-medium text-warmwhite mb-6 group-hover:text-gold transition-colors">{ruta.title}</h4>
                  <p className="text-sm text-warmwhite/80 font-light leading-relaxed mb-12">{ruta.desc}</p>
                </div>
                <div className="text-[0.65rem] uppercase tracking-[0.2em] text-sand flex items-center gap-3 font-bold mt-auto">
                  Ver ruta 
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BIBLIOTECA BEIT LAAMIM */}
      <section className="relative py-32 px-6 lg:px-12 bg-ivory w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src="/vissual-assets/images/study_table_books.png" alt="Biblioteca cálida" className="w-full h-full object-cover opacity-30" />
           <div className="absolute inset-0 bg-ivory/70"></div>
        </div>
        
        <div className="max-w-[1400px] mx-auto relative z-10 bg-warmwhite/60 backdrop-blur-xl border border-navy/5 p-12 lg:p-20 rounded-[2rem] grid grid-cols-1 lg:grid-cols-12 gap-16 shadow-2xl">
          <div className="lg:col-span-4 space-y-8 flex flex-col justify-center">
            <span className="text-[0.65rem] tracking-[0.2em] uppercase text-elegantgray font-medium">Material de consulta</span>
            <h3 className="font-serif text-5xl md:text-6xl text-navy tracking-tight leading-[1.05]">Biblioteca <br/><span className="italic font-light text-elegantgray">Beit LaAmim</span></h3>
            <p className="text-elegantgray font-light text-base leading-relaxed">Documentos, hojas de fuentes, glosarios y materiales preparados para estudiar con profundidad y claridad.</p>
            <div className="pt-8">
              <NavLink to="/biblioteca" className="inline-flex items-center gap-3 text-navy px-8 py-4 border border-navy hover:bg-navy hover:text-warmwhite transition-colors text-xs tracking-[0.2em] uppercase font-bold">
                Visitar archivo completo
              </NavLink>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { type: 'Documento', title: 'Sin Torá Oral no hay corona', tags: 'Torá Oral' },
              { type: 'Documento', title: 'De Moav al Mashíaj', tags: 'Shavuot' },
              { type: 'Recurso', title: 'Hojas de fuentes', tags: 'Estudio' },
              { type: 'Recurso', title: 'Glosarios', tags: 'Vocabulario' },
              { type: 'Recurso', title: 'Shiurim de festividades', tags: 'Calendario' },
              { type: 'Recurso', title: 'Materiales de estudio', tags: 'Guías' }
            ].map((doc, i) => (
              <div key={i} className="flex flex-col p-8 bg-white/60 border border-navy/5 hover:border-gold/30 hover:bg-white transition-all group cursor-pointer backdrop-blur-sm rounded-xl">
                <span className="text-[0.6rem] font-bold tracking-[0.2em] text-elegantgray uppercase mb-4">
                  {doc.type}
                </span>
                <h4 className="font-serif text-2xl font-medium text-navy leading-snug group-hover:text-gold transition-colors mb-2">{doc.title}</h4>
                <p className="text-[0.65rem] text-navy/40 uppercase tracking-widest mt-auto pt-4 border-t border-navy/5">{doc.tags}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LÍNEA DE ESTUDIO (CINEMATIC) */}
      <section className="py-32 px-6 lg:px-12 bg-charcoal text-warmwhite relative overflow-hidden flex items-center min-h-[60vh]">
        <div className="absolute inset-0 z-0">
          <img src="/vissual-assets/images/abstract_light_blur.png" alt="Light blur" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/40"></div>
        </div>
        
        <div className="max-w-[900px] mx-auto z-10 relative bg-[#FFFCF6]/[0.08] backdrop-blur-md border border-white/25 p-12 md:p-20 rounded-3xl flex flex-col items-center text-center space-y-10 shadow-2xl">
          <span className="text-sand text-[0.65rem] font-medium tracking-[0.25em] uppercase">
            Nuestra línea de estudio
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-warmwhite font-normal leading-[1.1] tracking-tight">
            Claridad, contexto <br/><span className="italic text-sand font-light">y responsabilidad.</span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl font-light text-warmwhite/80 leading-relaxed max-w-2xl">
            Cuidamos el lenguaje, las fuentes y el contexto. Nuestro propósito es estudiar con reverencia, claridad, profundidad y responsabilidad.
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-[0.6rem] uppercase tracking-[0.2em] text-warmwhite/60">
            <span>Fuentes</span> <span>•</span> <span>Método</span> <span>•</span> <span>Cuidado Editorial</span>
          </div>
          <div className="pt-6">
            <NavLink to="/linea-de-estudio" className="inline-flex items-center gap-3 bg-transparent text-warmwhite border border-sand/50 px-10 py-4 hover:bg-sand/10 hover:border-sand backdrop-blur-sm transition-colors font-medium text-[0.65rem] tracking-[0.2em] uppercase">
              Descubrir metodología
            </NavLink>
          </div>
        </div>
      </section>

      {/* 9. SOBRE BEIT LAAMIM & CTA */}
      <section className="py-32 px-6 bg-warmwhite relative border-t border-navy/5 overflow-hidden">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="w-full lg:w-1/2 aspect-[4/3] relative rounded-[2rem] overflow-hidden drop-shadow-xl">
             <img src="/vissual-assets/images/hero_beit_midrash.png" alt="Beit Midrash interior" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-navy/10 mix-blend-overlay"></div>
          </div>
          <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
            <span className="text-[0.65rem] tracking-[0.2em] uppercase font-bold text-gold">Or LaAmim</span>
            <h2 className="font-serif text-5xl md:text-6xl text-navy leading-[1.05] tracking-tight">
              Una casa de estudio <br/><span className="italic font-light text-elegantgray">en la comunidad.</span>
            </h2>
            <p className="text-lg text-elegantgray font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
              Beit LaAmim es el espacio formativo de Or LaAmim. Nace para organizar shiurim, materiales, rutas de aprendizaje y recursos centrados en la Torá y la tradición judía con una línea sobria y pedagógica.
            </p>
            <div className="pt-6">
              <NavLink to="/nosotros" className="inline-block border-b border-navy pb-1 text-xs tracking-[0.2em] uppercase font-bold text-navy hover:text-gold hover:border-gold transition-colors">
                Conocer Beit LaAmim
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA FINAL */}
      <section className="relative py-40 px-6 bg-navy text-center flex flex-col items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src="/vissual-assets/images/abstract_light_blur.png" alt="Light blur" className="w-full h-full object-cover opacity-100" />
           <div className="absolute inset-0 bg-navy/40"></div>
        </div>
        <div className="max-w-[700px] mx-auto z-10 relative bg-[#FFFCF6]/[0.08] backdrop-blur-md border border-white/25 p-16 md:p-20 rounded-3xl space-y-10 shadow-2xl">
          <h2 className="font-serif text-5xl md:text-6xl text-warmwhite leading-[1.05] tracking-tight">
            Comienza tu <br/><span className="italic font-light text-sand">camino de estudio.</span>
          </h2>
          <p className="text-base font-light text-warmwhite/70 leading-relaxed">
            Explora nuestras series, descarga materiales y acompaña el crecimiento de una plataforma dedicada al aprendizaje judío con orden, profundidad y belleza.
          </p>
          <div className="pt-6 flex flex-col sm:flex-row justify-center gap-6">
            <NavLink to="/series" className="inline-flex justify-center items-center px-10 py-4 bg-warmwhite text-navy hover:bg-gold transition-colors text-[0.65rem] tracking-[0.2em] uppercase font-bold">
              Explorar series
            </NavLink>
            <NavLink to="/biblioteca" className="inline-flex justify-center items-center px-10 py-4 border border-warmwhite/30 text-warmwhite hover:bg-warmwhite/10 transition-colors text-[0.65rem] tracking-[0.2em] uppercase font-bold">
              Visitar biblioteca
            </NavLink>
          </div>
        </div>
      </section>

    </div>
  );
}
