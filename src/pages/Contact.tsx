export default function Contact() {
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
            Contacto
          </h1>
          <span className="inline-block tracking-[0.4em] text-[0.65rem] lg:text-xs font-light uppercase text-warmwhite/70 pt-8 lg:pt-12">
            consultas institucionales
          </span>
        </div>
      </section>

      <section className="py-24 bg-warmwhite min-h-screen">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 w-full pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            <div className="space-y-10">
              <div className="prose prose-lg max-w-none text-elegantgray font-light leading-relaxed">
                <p className="text-xl text-navy">
                  Estamos aquí para escuchar tus dudas sobre los materiales y cursos de estudio de Beit LaAmim. Nos pondremos en contacto contigo a la brevedad.
                </p>
                
                <div className="mt-12 p-8 bg-ivory border border-navy/5 rounded-2xl relative overflow-hidden group hover:border-gold/30 transition-colors">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold"></div>
                  <strong className="block text-navy font-medium mb-3 tracking-widest uppercase text-xs">Aviso importante</strong>
                  <p className="text-sm m-0 italic font-medium opacity-80 leading-relaxed">
                    Las consultas personales o dudas halájicas profundas requieren cuidado. Por este medio no sustituimos el acompañamiento rabínico o comunitario que cada persona debe procurarse en su entorno local.
                  </p>
                </div>
              </div>
              
              <div className="space-y-4 pt-4">
                 <h3 className="font-sans text-[0.65rem] tracking-[0.2em] uppercase font-bold text-gold">Correo electrónico</h3>
                 <a href="mailto:orlaamimoficial@gmail.com" className="font-serif text-2xl text-navy hover:text-gold transition-colors block">
                   orlaamimoficial@gmail.com
                 </a>
              </div>
            </div>

            <div className="bg-white p-10 lg:p-12 rounded-[2rem] shadow-sm border border-navy/5 relative overflow-hidden">
              <form className="space-y-8 relative z-10" onSubmit={(e) => {
                e.preventDefault();
                const name = (document.getElementById('name') as HTMLInputElement)?.value || '';
                const subject = (document.getElementById('subject') as HTMLSelectElement)?.value || 'Consulta';
                const message = (document.getElementById('message') as HTMLTextAreaElement)?.value || '';
                window.location.href = `mailto:orlaamimoficial+beitlaamim@gmail.com?subject=Contacto Beit LaAmim - ${encodeURIComponent(name)} - ${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
              }}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs tracking-widest text-navy uppercase font-semibold">Nombre completo</label>
                  <input required type="text" id="name" className="w-full bg-ivory/50 border-b-2 border-navy/10 px-0 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy placeholder:text-transparent" placeholder="Tu nombre" />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs tracking-widest text-navy uppercase font-semibold">Correo electrónico</label>
                  <input required type="email" id="email" className="w-full bg-ivory/50 border-b-2 border-navy/10 px-0 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy placeholder:text-transparent" placeholder="correo@ejemplo.com" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs tracking-widest text-navy uppercase font-semibold">Motivo de contacto</label>
                  <select id="subject" className="w-full bg-ivory/50 border-b-2 border-navy/10 px-0 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy appearance-none">
                    <option value="Consulta sobre materiales">Consulta sobre materiales o cursos</option>
                    <option value="Duda académica">Duda académica o de contenido</option>
                    <option value="Colaboración institucional">Colaboraciones institucionales</option>
                    <option value="Or LaAmim">Información sobre Or LaAmim (Comunidad)</option>
                    <option value="Otro">Otro motivo</option>
                  </select>
                </div>

                <div className="space-y-2 pt-2">
                  <label htmlFor="message" className="text-xs tracking-widest text-navy uppercase font-semibold">Mensaje</label>
                  <textarea required id="message" rows={5} className="w-full bg-ivory/50 border-b-2 border-navy/10 px-0 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy placeholder:text-transparent resize-none" placeholder="Escribe aquí tu consulta..."></textarea>
                </div>

                <button type="submit" className="w-full bg-navy text-warmwhite py-4 rounded-xl font-medium tracking-widest uppercase text-xs hover:bg-gold hover:text-navy transition-all duration-300">
                  Enviar mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
