import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { SEO } from '../components/SEO';

function NombreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="nombre-titulo"
      className="py-24 md:py-32 px-6 lg:px-12 bg-ivory border-y border-navy/10"
    >
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
          El nombre
        </span>

        <div className={revealed ? 'beit-signature-active space-y-8' : 'space-y-8'}>
          <div className="inline-block relative pb-3">
            <h2
              id="nombre-titulo"
              className="font-serif text-5xl sm:text-6xl md:text-7xl text-navy tracking-tight leading-none"
            >
              Beit LaAmim
            </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 410 28"
              preserveAspectRatio="none"
              className="w-full h-5 sm:h-6 mt-1 overflow-visible"
            >
              <path
                pathLength={1}
                d="M4 19 Q19 11 88 10 C170 6 304 1 398 15 Q408 17 397 17 C320 13 258 12 219 16"
                fill="none"
                stroke="#C8A85A"
                strokeWidth="3.2"
                strokeLinecap="round"
                className="beit-signature-path"
              />
            </svg>
          </div>

          <blockquote className="space-y-4 max-w-3xl mx-auto pt-2">
            <p
              dir="rtl"
              lang="he"
              className="font-hebrew text-2xl sm:text-4xl md:text-[2.6rem] text-navy leading-relaxed"
            >
              כִּי בֵיתִי בֵּית־תְּפִלָּה יִקָּרֵא לְכָל־הָעַמִּים
            </p>
            <p className="text-sm sm:text-base italic text-elegantgray tracking-wide">
              Ki beití beit tefilá yikaré lejol haamim.
            </p>
            <p className="font-serif text-2xl sm:text-3xl italic text-navy/90 leading-snug">
              «Porque mi casa será llamada casa de oración para todos los pueblos».
            </p>
          </blockquote>
        </div>

        <div>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.sefaria.org/Isaiah.56.7"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-rotulo text-navy hover:text-oro border-b border-navy/25 hover:border-gold pb-1 transition-colors"
          >
            Yeshayahu · Isaías 56,7 <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <p className="text-base sm:text-lg text-elegantgray font-light leading-relaxed max-w-2xl mx-auto pt-2">
          La imagen de una casa de oración para todos los pueblos inspiró el nombre de nuestra casa
          de estudio. <em className="text-navy font-normal">Beit</em> significa «casa de» y{' '}
          <em className="text-navy font-normal">laamim</em>, «para los pueblos». En español, ese
          nombre expresa una invitación a sentarnos juntos ante un texto y escuchar las preguntas de
          los demás.
        </p>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="w-full flex-grow flex flex-col bg-warmwhite text-navy font-sans">
      <SEO
        title="Sobre Beit LaAmim"
        canonical="/nosotros"
        description="La casa de estudio y el sello editorial de Or LaAmim. Conoce el origen del nombre y nuestra forma de estudiar y editar en español."
      />

      {/* Presentation Hero */}
      <section className="relative pt-40 pb-28 bg-charcoal text-warmwhite overflow-hidden flex items-center justify-center min-h-[52vh] px-6 text-center">
        <img
          src="/vissual-assets/images/hero_beit_midrash.webp"
          alt="Interior del Beit Midrash"
          className="absolute inset-0 w-full h-full object-cover opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy/60 to-navy/80" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-5">
          <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
            Nuestra casa de estudio
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl leading-[0.95] text-warmwhite tracking-tight drop-shadow-md">
            Sobre Beit LaAmim
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-sand/95 font-light">
            La tradición judía estudiada y comprendida.
          </p>
        </div>
      </section>

      {/* Por qué nació Beit LaAmim */}
      <section className="py-20 md:py-28 px-6 lg:px-12 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              Quiénes somos
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.06]">
              Por qué nació Beit LaAmim
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-navy/85 font-light leading-[1.85]">
            <p>
              Beit LaAmim (<bdi lang="he" className="font-hebrew text-navy font-normal">בית לעמים</bdi>)
              es la casa de estudio y el sello editorial de Or LaAmim. Preparamos libros, clases y
              guías para estudiar la Torá, el Tanaj, la literatura rabínica y la historia judía.
            </p>
            <p>
              Nacimos de una pregunta que surge al abrir un libro en hebreo. ¿Cómo seguir el texto,
              comprender lo que dice y descubrir la conversación que lo rodea? En una casa de
              estudio se aprende con otros. Queremos que esa experiencia esté al alcance de quien
              estudia en español, incluso desde casa.
            </p>
            <div className="pt-2">
              <NavLink
                to="/biblioteca/preguntas-de-pesaj"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-rotulo text-navy hover:text-oro border-b border-navy/30 hover:border-gold pb-1 transition-colors"
              >
                Leer un ejemplo de estudio <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* El nombre + Isaiah 56:7 animated golden stroke */}
      <NombreSection />

      {/* Misión y Visión */}
      <section className="py-20 md:py-28 px-6 lg:px-12 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div className="p-8 sm:p-12 bg-ivory/65 border border-navy/10 rounded-3xl space-y-4">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              Misión
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">Acercar las fuentes</h2>
            <p className="text-base text-elegantgray font-light leading-[1.8]">
              Que quien abre un sidur por primera vez pueda seguir la tefilá y que quien vuelve a
              una página del Tanaj encuentre nuevas preguntas al leer a sus comentaristas.
            </p>
          </div>

          <div className="p-8 sm:p-12 bg-ivory/65 border border-navy/10 rounded-3xl space-y-4">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              Visión
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">Estudiar juntos</h2>
            <p className="text-base text-elegantgray font-light leading-[1.8]">
              Construir una casa de estudio en español donde las familias, los grupos de lectura y
              los estudiantes independientes puedan compartir una misma mesa de libros, clases y
              conversaciones.
            </p>
          </div>
        </div>
      </section>

      {/* Criterios editoriales */}
      <section className="py-16 md:py-24 px-6 lg:px-12 max-w-[1280px] mx-auto w-full border-t border-navy/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-3xl shadow-lg border border-navy/10 aspect-[4/3]">
            <img
              src="/vissual-assets/images/study_table_books.webp"
              alt="Libros abiertos sobre una mesa de estudio"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
              Nuestro trabajo editorial
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.06]">
              Nuestros criterios editoriales
            </h2>
            <p className="text-base text-navy/85 font-light leading-[1.8]">
              En los sidurim distinguimos el hebreo vocalizado, la guía de pronunciación y la
              traducción al español. Antes de elegir un libro de oración, consulta el{' '}
              <em className="text-navy font-normal">nusaj</em>, la tradición litúrgica que sigue la
              edición.
            </p>
            <p className="text-base text-navy/85 font-light leading-[1.8]">
              En los estudios separamos el texto de la fuente, sus interpretaciones y nuestro
              comentario. Cuando una obra incluye una adaptación o una lectura particular, lo
              indicamos en su ficha.
            </p>
            <div className="pt-2 flex flex-wrap gap-6">
              <NavLink
                to="/linea-de-estudio"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-rotulo text-navy hover:text-oro border-b border-navy/30 hover:border-gold pb-1 transition-colors"
              >
                Nuestra línea de estudio <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
              <NavLink
                to="/libros"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-rotulo text-elegantgray hover:text-navy border-b border-navy/20 pb-1 transition-colors"
              >
                Ver publicaciones <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Or LaAmim Footer CTA */}
      <section className="bg-navy text-warmwhite text-center py-24 px-6 mt-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-rotulo font-bold uppercase tracking-rotulo text-sand block">
            Or LaAmim
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.06] text-warmwhite">
            La tradición judía vivida y transmitida.
          </h2>
          <p className="text-base sm:text-lg text-warmwhite/80 font-light leading-relaxed max-w-2xl mx-auto">
            Or LaAmim reúne a personas y familias en torno a la Torá, la tefilá, Shabat y las
            festividades. Desde Beit LaAmim acompañamos esa vida en comunidad con el estudio y las
            publicaciones.
          </p>
          <div className="pt-4">
            <NavLink
              to="/or-laamim"
              className="inline-flex items-center gap-2 border border-warmwhite/35 text-warmwhite px-9 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-warmwhite hover:text-navy transition-colors"
            >
              Conocer Or LaAmim <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
