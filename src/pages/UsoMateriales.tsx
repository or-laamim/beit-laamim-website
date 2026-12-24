import { SEO } from '../components/SEO';

export default function UsoMateriales() {
  return (
    <div className="w-full flex-grow flex flex-col pt-36 pb-24 bg-warmwhite min-h-screen">
      <SEO
        title="Uso de Materiales"
        description="Lineamientos para el uso personal, educativo y compartido de los cuadernos PDF y guías de estudio de Beit LaAmim."
        canonical="/uso-de-materiales"
      />
      <div className="max-w-[820px] mx-auto px-6 lg:px-12 w-full space-y-8">
        <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
          Sello editorial
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-navy font-medium">Uso de Materiales</h1>
        <div className="w-12 h-px bg-gold mb-8" />

        <div className="bg-white p-8 md:p-12 rounded-3xl border border-navy/10 shadow-sm space-y-6 text-elegantgray font-light leading-relaxed">
          <p>
            Los cuadernos PDF, hojas de fuentes, glosarios y guías de{' '}
            <strong className="text-navy font-medium">Beit LaAmim</strong> pueden utilizarse
            libremente para el estudio personal, familiar o en grupos de aprendizaje sin fines de
            lucro.
          </p>
          <p>
            Reconociendo el trabajo de investigación y edición detrás de cada recurso, los
            materiales no deben alterarse, comercializarse ni republicarse en plataformas de pago
            sin autorización previa por escrito del equipo editorial de Beit LaAmim y Or LaAmim.
          </p>
          <p>
            Te invitamos a compartir el enlace directo de los estudios y materiales respetando su
            formato original y citando la fuente.
          </p>
          <p>
            En la Sala de estudio, la traducción al español de la Torá, Rashí, Tehilim y las haftarot es de Beit LaAmim y está en revisión. El hebreo y Pirkei Avot proceden de ediciones publicadas en Sefaria, y cada pasaje muestra su edición y su licencia. Algunas licencias no permiten usos
            comerciales ni versiones modificadas; consúltalas antes de reproducirlos.
          </p>
        </div>
      </div>
    </div>
  );
}
