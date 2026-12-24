import { SEO } from '../components/SEO';

export default function Privacidad() {
  return (
    <div className="w-full flex-grow flex flex-col pt-36 pb-24 bg-warmwhite min-h-screen">
      <SEO
        title="Política de Privacidad"
        description="Política de privacidad y respeto a los datos de los usuarios en el Beit Midrash digital Beit LaAmim."
        canonical="/privacidad"
      />
      <div className="max-w-[820px] mx-auto px-6 lg:px-12 w-full space-y-8">
        <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
          Confianza y resguardo
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-navy font-medium">
          Política de Privacidad
        </h1>
        <div className="w-12 h-px bg-gold mb-8" />

        <div className="bg-white p-8 md:p-12 rounded-3xl border border-navy/10 shadow-sm space-y-6 text-elegantgray font-light leading-relaxed">
          <p>
            En <strong className="text-navy font-medium">Beit LaAmim</strong> valoramos la
            privacidad y la confianza de nuestra comunidad de estudio. Esta plataforma funciona de
            manera abierta y no requiere registro ni recolección invasiva de datos personales para
            acceder a los shiurim o a la biblioteca.
          </p>
          <p>
            Sin cuenta, el cuaderno, los marcadores y los avances se guardan en este navegador. En un equipo compartido, otras personas con el mismo perfil de navegador podrían leerlos. Puedes exportar tus notas desde Mi cuaderno antes de borrar los datos del sitio.
          </p><p>
            Al iniciar sesión con Google se abre un cuaderno independiente. Firebase Authentication gestiona la sesión y Firestore almacena tu perfil, notas, reflexiones, marcadores de estudios, historial y progreso de rutas para consultarlos desde otros dispositivos. El cuaderno local no se sube al iniciar sesión. Los separadores de página, las metas y las preferencias de lectura permanecen en el navegador. Cierra sesión al terminar en un equipo compartido.
          </p><p>
            Las miniaturas de YouTube y los reproductores externos de YouTube y Spotify pueden enviar solicitudes a esos servicios. Cada proveedor aplica su propia política de privacidad.
          </p><p>
            La Sala de estudio solicita los textos a Sefaria. La solicitud indica solo el pasaje que abres; tus notas y tu avance no se envían a ese servicio. El sitio se aloja en Vercel, que recibe los datos técnicos de cada visita, como la dirección IP.
          </p>
          <p>
            Cuando decides escribirnos por correo electrónico a través de nuestra página de
            contacto, la información que compartes se utiliza exclusivamente para atender tu
            consulta. No vendemos, intercambiamos ni transferimos datos a terceros.
          </p>
        </div>
      </div>
    </div>
  );
}
