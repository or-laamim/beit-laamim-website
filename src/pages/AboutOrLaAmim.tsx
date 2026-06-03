import { Book, Heart, Shield, Users, Landmark, CheckCircle2, XCircle } from 'lucide-react';

export default function AboutOrLaAmim() {
  const values = [
    { icon: <Book className="w-6 h-6" />, title: 'Torá', desc: 'Centro de nuestra vida comunitaria, a nivel orientación, ética, práctica, memoria y propósito.' },
    { icon: <Heart className="w-6 h-6" />, title: 'Familia', desc: 'Una comunidad familiar donde se acompaña, se cuida y se forma sin juzgar el punto de partida.' },
    { icon: <Landmark className="w-6 h-6" />, title: 'Tradición', desc: 'Respeto profundo por la tefilá, el calendario judío, las costumbres y la enseñanza de los sabios.' },
    { icon: <Shield className="w-6 h-6" />, title: 'Dignidad', desc: 'Kavod: respeto, belleza y responsabilidad hacia la Torá, los espacios, las familias y las personas.' },
    { icon: <Users className="w-6 h-6" />, title: 'Unidad', desc: 'Caminar bajo una cultura compartida, con respeto por la identidad, los procesos y la visión.' }
  ];

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      
      {/* Hero */}
      <section className="relative pt-40 pb-32 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[50vh]">
        <div className="absolute inset-0 z-0">
          <img src="/vissual-assets/images/abstract_light_blur.png" alt="Light blur" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Identidad
          </h1>
          <span className="inline-block tracking-[0.4em] text-[0.65rem] lg:text-xs font-light uppercase text-warmwhite/70 pt-8 lg:pt-12">
            una casa de torá y tradición
          </span>
        </div>
      </section>

      <section className="py-24 bg-warmwhite min-h-screen">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12 w-full space-y-20 pb-24">
          <div className="prose prose-lg max-w-none text-elegantgray font-light leading-relaxed">
            <div className="bg-ivory p-10 md:p-16 rounded-[2rem] shadow-sm border border-navy/5 mb-16">
              <p className="mb-6">
                <strong className="text-navy font-medium">Or LaAmim</strong> nace como un proyecto comunitario judío orientado a formar una casa donde personas y familias puedan vivir una identidad seria, cálida y responsable, con belleza, profundidad y sentido de pertenencia.
              </p>
              <p>
                No buscamos construir una comunidad desde la reacción, la ruptura o la improvisación. Buscamos edificar una vida comunitaria arraigada en la Torá, en la tefilá, en la tradición de Israel y en el respeto a los jajamim, formando un entorno donde la espiritualidad no sea una experiencia aislada, sino una forma de vida compartida.
              </p>
            </div>

            <h2 className="font-serif text-4xl text-navy mb-12 text-center">Nuestros Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
              {values.map((val, i) => (
                <div key={i} className="bg-white p-10 rounded-3xl border border-navy/5 flex flex-col space-y-5 hover:border-gold/30 hover:shadow-xl transition-all">
                  <div className="w-12 h-12 rounded-full bg-navy/5 text-navy flex items-center justify-center">
                    {val.icon}
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-navy">{val.title}</h3>
                  <p className="text-sm font-light leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div className="bg-navy p-10 md:p-14 rounded-[2rem] text-white">
                  <h3 className="font-serif text-3xl font-medium text-gold mb-8 flex items-center gap-4">
                    <CheckCircle2 className="w-8 h-8" /> Lo que somos
                  </h3>
                  <ul className="space-y-6 text-sm font-light text-ivory/80">
                    <li className="flex items-start gap-4"><span className="text-gold mt-1">•</span> Una comunidad judía en formación.</li>
                    <li className="flex items-start gap-4"><span className="text-gold mt-1">•</span> Una casa de Torá, oración, familia y tradición.</li>
                    <li className="flex items-start gap-4"><span className="text-gold mt-1">•</span> Un proyecto que respeta la tefilá, los jaguim y la tradición de Israel.</li>
                    <li className="flex items-start gap-4"><span className="text-gold mt-1">•</span> Una comunidad con una esperanza mesiánica sobria, expresada desde categorías judías.</li>
                  </ul>
               </div>
               <div className="bg-white p-10 md:p-14 rounded-[2rem] border border-navy/10">
                  <h3 className="font-serif text-3xl font-medium text-navy mb-8 flex items-center gap-4">
                    <XCircle className="w-8 h-8 text-elegantgray" /> Lo que evitamos
                  </h3>
                  <ul className="space-y-6 text-sm font-light text-elegantgray">
                    <li className="flex items-start gap-4"><span className="text-navy/30 mt-1">•</span> Un movimiento anti-rabínico o de ataque a la tradición judía.</li>
                    <li className="flex items-start gap-4"><span className="text-navy/30 mt-1">•</span> Una iglesia con estética judía ni un ministerio evangélico.</li>
                    <li className="flex items-start gap-4"><span className="text-navy/30 mt-1">•</span> Un grupo basado en teorías, conspiraciones o doctrinas improvisadas.</li>
                    <li className="flex items-start gap-4"><span className="text-navy/30 mt-1">•</span> Un proyecto de mesianismo comercial o sensacionalismo religioso.</li>
                  </ul>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
