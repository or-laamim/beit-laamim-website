import { Book, Heart, Shield, Users, Landmark, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { BRAND_IDENTITY } from '../data';

export default function AboutOrLaAmim() {
  const values = [
    {
      icon: <Book className="w-6 h-6" />,
      title: 'Torá',
      desc: 'Centro de nuestra vida comunitaria, orientación ética, memoria histórica y propósito compartido.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Familia',
      desc: 'Un hogar comunitario cálido donde se acompaña, se cuida y se forma con respeto al camino de cada persona.',
    },
    {
      icon: <Landmark className="w-6 h-6" />,
      title: 'Tradición',
      desc: 'Aprecio profundo por la tefilá, el calendario de Israel, las festividades y la enseñanza de los sabios.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Kavod (Dignidad)',
      desc: 'Respeto, belleza y responsabilidad hacia la Torá, los espacios de encuentro, las familias y el estudio.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Comunidad',
      desc: 'Construir vínculos estables y duraderos donde la tradición judía se viva y se transmita de generación en generación.',
    },
  ];

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO
        title="Or LaAmim — Identidad y Proyecto Comunitario"
        description="Conoce Or LaAmim: la tradición judía vivida y transmitida. Proyecto comunitario, cultural y editorial del que nace Beit LaAmim."
        canonical="/or-laamim"
      />

      {/* Hero */}
      <section className="superficie-oscura relative pt-40 pb-28 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[48vh]">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/abstract_light_blur.webp"
            alt="Luz cálida editorial"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <span
            dir="rtl"
            lang="he"
            className="font-hebrew text-xl md:text-2xl text-sand/90 mb-4 tracking-wide"
          >
            {BRAND_IDENTITY.orLaAmim.hebrew}
          </span>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[9.5rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Or LaAmim
          </h1>
          <span className="inline-block tracking-rotulo text-rotulo lg:text-xs font-light uppercase text-warmwhite/85 pt-6 lg:pt-10">
            {BRAND_IDENTITY.orLaAmim.tagline}
          </span>
        </div>
      </section>

      <section className="py-24 bg-warmwhite min-h-screen">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12 w-full space-y-20 pb-20">
          {/* Intro Card */}
          <div className="bg-ivory p-8 sm:p-12 md:p-16 rounded-[2rem] border border-navy/5 space-y-6 text-elegantgray font-light leading-relaxed text-base md:text-lg">
            <p>
              <strong className="text-navy font-medium">Or LaAmim</strong> es un proyecto
              comunitario, cultural y editorial orientado a cultivar un espacio donde personas y
              familias de habla hispana puedan vivir una identidad seria, cálida y responsable, con
              belleza, profundidad y sentido de pertenencia.
            </p>
            <p>
              Edificamos una vida comunitaria arraigada en la Torá, la tefilá, el calendario judío,
              la tradición de Israel y la esperanza de redención, formando un entorno donde el
              aprendizaje y la espiritualidad se convierten en una forma de vida compartida.
            </p>
          </div>

          {/* Pilares de Or LaAmim */}
          <div className="space-y-10">
            <div className="text-center space-y-3">
              <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                {BRAND_IDENTITY.orLaAmim.pillarsLabel}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-navy">Nuestros pilares</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((val, i) => (
                <div
                  key={i}
                  className="bg-white p-9 rounded-3xl border border-navy/10 flex flex-col space-y-4 hover:border-gold/40 hover:shadow-xl transition"
                >
                  <div className="w-12 h-12 rounded-full bg-navy/5 text-navy flex items-center justify-center">
                    {val.icon}
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-navy">{val.title}</h3>
                  <p className="text-sm text-elegantgray font-light leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ecosistema Or LaAmim & Beit LaAmim */}
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                {BRAND_IDENTITY.principle}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-navy">
                Un mismo ecosistema, dos vocaciones complementarias
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-navy p-10 md:p-12 rounded-[2rem] text-warmwhite space-y-6">
                <div className="space-y-2">
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-sand">
                    Proyecto madre · {BRAND_IDENTITY.orLaAmim.hebrew}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl text-warmwhite">Or LaAmim</h3>
                  <p className="text-sm italic text-sand/90">{BRAND_IDENTITY.orLaAmim.tagline}</p>
                </div>
                <ul className="space-y-4 text-sm font-light text-ivory/85">
                  <li className="flex items-start gap-3">
                    <span className="text-oro">·</span> Vida comunitaria, encuentro familiar y
                    celebración de festividades.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-oro">·</span> Transmisión cultural, tefilá y acompañamiento
                    cálido en el camino de aprendizaje.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-oro">·</span> Visión cultural y editorial de largo plazo
                    para el mundo hispanohablante.
                  </li>
                </ul>
              </div>

              <div className="bg-ivory p-10 md:p-12 rounded-[2rem] border border-navy/10 text-navy space-y-6">
                <div className="space-y-2">
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                    Casa de estudio y sello editorial · {BRAND_IDENTITY.beitLaAmim.hebrew}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl text-navy">Beit LaAmim</h3>
                  <p className="text-sm italic text-elegantgray">
                    {BRAND_IDENTITY.beitLaAmim.tagline}
                  </p>
                </div>
                <ul className="space-y-4 text-sm font-light text-navy/80">
                  <li className="flex items-start gap-3">
                    <span className="text-oro">·</span> Beit Midrash digital organizado en series,
                    shiurim, podcast y rutas guiadas.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-oro">·</span> Investigación de fuentes clásicas, hojas de
                    estudio, glosarios y publicaciones editoriales.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-oro">·</span> Rigor metodológico y lenguaje sobrio abierto
                    a todo buscador serio.
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center pt-4">
              <NavLink
                to="/rutas"
                className="inline-flex items-center gap-2 bg-navy text-warmwhite px-8 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors"
              >
                Explorar rutas de estudio <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
