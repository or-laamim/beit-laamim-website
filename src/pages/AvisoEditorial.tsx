import { SEO } from '../components/SEO';

export default function AvisoEditorial() {
  return (
    <div className="w-full flex-grow flex flex-col pt-36 pb-24 bg-warmwhite min-h-screen">
      <SEO
        title="Aviso Editorial"
        description="Marco educativo, responsabilidad sobre las fuentes y alcance formativo de Beit LaAmim y Or LaAmim."
        canonical="/aviso-editorial"
      />
      <div className="max-w-[820px] mx-auto px-6 lg:px-12 w-full space-y-8">
        <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
          Marco institucional
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-navy font-medium">Aviso Editorial</h1>
        <div className="w-12 h-px bg-gold mb-8" />

        <div className="bg-white p-8 md:p-12 rounded-3xl border border-navy/10 shadow-sm space-y-6 text-elegantgray font-light leading-relaxed">
          <h2 className="text-2xl text-navy font-medium font-serif">
            Fines educativos y formativos
          </h2>
          <p>
            Los contenidos de <strong className="text-navy font-medium">Beit LaAmim</strong> tienen
            propósitos estrictamente educativos, reflexivos y de formación dentro de la visión
            editorial de <strong className="text-navy font-medium">Or LaAmim</strong>.
          </p>
          <p>
            No sustituyen la consulta rabínica autorizada para decisiones halájicas personales, ni
            equivalen a asesoría legal, médica, psicológica o profesional.
          </p>

          <div className="h-px w-full bg-navy/10 my-6" />

          <h2 className="text-2xl text-navy font-medium font-serif">
            Alcance formativo y transparencia
          </h2>
          <p>
            Beit LaAmim es una casa de estudio y sello editorial orientado a acercar el estudio
            judío con claridad y rigor. No funcionamos como un tribunal rabínico ni emitimos
            certificaciones de estatus halájico; nuestra labor es acompañar con seriedad el
            conocimiento de las fuentes y la tradición de Israel.
          </p>

          <div className="h-px w-full bg-navy/10 my-6" />

          <h2 className="text-2xl text-navy font-medium font-serif">
            Responsabilidad sobre las fuentes
          </h2>
          <p>
            Cada estudio, guía y cuaderno de consulta ha sido elaborado con respeto al Tanaj, la
            literatura de los <em>jajamim</em>, los comentaristas clásicos y la historia del pueblo
            judío, indicando claramente sus fuentes de referencia y su nivel temático.
          </p>
        </div>
      </div>
    </div>
  );
}
