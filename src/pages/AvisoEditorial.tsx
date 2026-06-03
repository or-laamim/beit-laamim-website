export default function AvisoEditorial() {
  return (
    <div className="w-full flex-grow flex flex-col pt-32 pb-24 bg-warmwhite min-h-screen">
      <div className="max-w-[800px] mx-auto px-6 lg:px-12 w-full space-y-8">
        <h1 className="font-serif text-4xl md:text-5xl text-navy font-medium">Aviso Editorial</h1>
        <div className="w-12 h-px bg-gold mb-8"></div>
        
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-navy/5 shadow-sm space-y-6 text-elegantgray font-light leading-relaxed">
          <p className="text-xl text-navy font-medium font-serif">
            Fines Educativos y Formativos
          </p>
          <p>
            Los contenidos de <strong>Beit LaAmim</strong> tienen propósitos estrictamente educativos, reflexivos y de formación comunitaria interna dentro de la visión de <strong>Or LaAmim</strong>.
          </p>
          <p>
            No sustituyen de ninguna manera la consulta rabínica autorizada, ni son equiparables a asesoría legal, médica, psicológica o profesional.
          </p>
          
          <div className="h-px w-full bg-navy/10 my-6"></div>
          
          <p className="text-xl text-navy font-medium font-serif mt-6">
            Estatus, Reconocimiento y Formación
          </p>
          <p>
            Beit LaAmim es un espacio de estudio diseñado para quienes desean aprender, formarse y vivir la vida comunitaria con orden. No prometemos reconocimiento halájico externo, ni funcionamos como un tribunal rabínico de conversiones. Nuestra labor es formativa, acompañando a las personas en su conocimiento de las raíces judías tradicionales de forma honesta y seria.
          </p>

          <div className="h-px w-full bg-navy/10 my-6"></div>

          <p className="text-xl text-navy font-medium font-serif mt-6">
            Responsabilidad sobre las Fuentes
          </p>
          <p>
            Todo nuestro material ha sido diseñado con respeto a la Torá, al Tanaj, a la literatura de los <em>jajamim</em> (sabios), la halajá comunitaria y la transmisión de Israel. Mantenemos una línea de interpretación sobria evitando el sincretismo o la polémica infructuosa, operando siempre bajo los límites y códigos descritos en nuestros manifiestos comunitarios.
          </p>
        </div>
      </div>
    </div>
  );
}
