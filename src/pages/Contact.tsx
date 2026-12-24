import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { SEO } from '../components/SEO';
import { BRAND_IDENTITY, SPOTIFY_SHOW_URL, YOUTUBE_CHANNEL_URL } from '../data';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Consulta sobre materiales');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const bodyText = `Nombre: ${name}\nCorreo: ${email}\nMotivo: ${subject}\n\nMensaje:\n${message}`;
    const mailtoUrl = `mailto:${BRAND_IDENTITY.formEmail}?subject=${encodeURIComponent(
      `Contacto Beit LaAmim - ${name} - ${subject}`
    )}&body=${encodeURIComponent(bodyText)}`;
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_IDENTITY.publicEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO
        title="Contacto"
        description="Ponte en contacto con Beit LaAmim y Or LaAmim para consultas académicas, materiales de estudio o colaboraciones institucionales."
        canonical="/contacto"
      />

      {/* Hero */}
      <section className="superficie-oscura relative pt-40 pb-28 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[46vh]">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/abstract_light_blur.webp"
            alt="Luz editorial cálida"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-navy/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[9.5rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Contacto
          </h1>
          <span className="inline-block tracking-[0.22em] text-rotulo lg:text-xs font-light uppercase text-warmwhite/80 pt-6 lg:pt-10">
            Consultas académicas e institucionales
          </span>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-warmwhite min-h-screen">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 w-full pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-20">
            <div className="space-y-10">
              <div className="space-y-6 text-elegantgray font-light leading-relaxed">
                <p className="text-xl text-navy font-serif leading-relaxed">
                  Estamos aquí para escuchar tus dudas sobre los materiales, series y rutas de
                  estudio de Beit LaAmim, así como consultas institucionales sobre Or LaAmim.
                </p>

                <div className="p-8 bg-ivory border border-navy/10 rounded-2xl space-y-3">
                  <strong className="block text-navy font-bold tracking-rotulo uppercase text-rotulo">
                    Orientación editorial
                  </strong>
                  <p className="text-sm text-navy/80 font-light leading-relaxed">
                    Las consultas personales o decisiones halájicas prácticas requieren cuidado
                    directo. Por este medio ofrecemos orientación sobre nuestros materiales y
                    estudios, sin sustituir el acompañamiento rabínico o comunitario local.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-navy/10">
                <h2 className="font-sans text-rotulo tracking-rotulo uppercase font-bold text-oro">
                  Correo institucional
                </h2>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${BRAND_IDENTITY.publicEmail}`}
                    className="font-serif text-2xl text-navy hover:text-oro transition-colors inline-flex items-center gap-2.5"
                  >
                    <Mail className="w-5 h-5 text-oro" />
                    {BRAND_IDENTITY.publicEmail}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo px-3.5 py-2 border border-navy/15 text-navy hover:border-gold hover:text-oro transition-colors cursor-pointer rounded"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-oro" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-navy/10">
                <h2 className="font-sans text-rotulo tracking-rotulo uppercase font-bold text-oro">
                  Canales oficiales
                </h2>
                <div className="flex flex-wrap gap-6 text-xs uppercase tracking-rotulo font-semibold text-navy">
                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-oro transition-colors"
                  >
                    YouTube <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SPOTIFY_SHOW_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-oro transition-colors"
                  >
                    Spotify Podcast <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 sm:p-10 lg:p-12 rounded-[2rem] shadow-sm border border-navy/10">
              <form className="space-y-7" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-xs tracking-widest text-navy uppercase font-semibold block"
                  >
                    Nombre completo
                  </label>
                  <input
                    required
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-ivory/60 border-b border-navy/20 px-3 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy"
                    placeholder="Tu nombre"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-xs tracking-widest text-navy uppercase font-semibold block"
                  >
                    Correo electrónico
                  </label>
                  <input
                    required
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-ivory/60 border-b border-navy/20 px-3 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy"
                    placeholder="correo@ejemplo.com"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-xs tracking-widest text-navy uppercase font-semibold block"
                  >
                    Motivo de contacto
                  </label>
                  <select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-ivory/60 border-b border-navy/20 px-3 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy"
                  >
                    <option value="Consulta sobre materiales">
                      Consulta sobre materiales o cursos
                    </option>
                    <option value="Duda académica">Duda académica o de contenido</option>
                    <option value="Colaboración institucional">Colaboraciones institucionales</option>
                    <option value="Or LaAmim">Información sobre Or LaAmim (Comunidad)</option>
                    <option value="Otro">Otro motivo</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-xs tracking-widest text-navy uppercase font-semibold block"
                  >
                    Mensaje
                  </label>
                  <textarea
                    required
                    id="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-ivory/60 border-b border-navy/20 px-3 py-3 focus:outline-none focus:border-gold transition-colors font-light text-navy resize-none"
                    placeholder="Escribe aquí tu consulta..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy text-warmwhite py-4 font-bold tracking-rotulo uppercase text-xs hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                >
                  Preparar correo de contacto
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="text-xs text-navy/80 bg-ivory border border-gold/40 p-4 rounded-xl leading-relaxed"
                  >
                    Hemos preparado tu mensaje para enviarse a{' '}
                    <strong>{BRAND_IDENTITY.publicEmail}</strong> desde tu aplicación de correo. Si
                    tu navegador no abrió automáticamente el cliente de correo, puedes copiar nuestra
                    dirección en el panel izquierdo.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
