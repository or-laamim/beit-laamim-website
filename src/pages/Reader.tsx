import { NavLink, useParams } from 'react-router-dom';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { SHIURIM_DATA } from '../data';
import { useState, useEffect, useRef } from 'react';

export default function Reader() {
  const { id } = useParams<{ id: string }>();
  const docData = SHIURIM_DATA.find(s => s.id === id || s.slug === id);
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (contentRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
      const windowHeight = scrollHeight - clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((scrollTop / windowHeight) * 100);
      }
    }
  };

  if (!docData) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center bg-warmwhite text-navy p-12">
        <FileText className="w-16 h-16 opacity-20 mb-4" />
        <h2 className="text-2xl font-serif mb-2">Documento no encontrado</h2>
        <NavLink to="/biblioteca" className="text-gold font-medium hover:underline">Volver a la biblioteca</NavLink>
      </div>
    );
  }

  // Determine if it's a PDF or text based viewer. We'll simulate a text source sheet here.
  const isDocumentText = true; // Simulating text mode for demonstration of the progress bar
  const pdfUrl = docData.pdf_url || '/pdfs/documento.pdf';

  return (
    <div className="w-full h-screen flex flex-col bg-warmwhite text-navy overflow-hidden">
      {/* Top Bar */}
      <header className="flex-none flex flex-col relative bg-white shadow-sm z-40 border-b border-navy/10">
        <div className="flex items-center justify-between px-6 lg:px-12 py-4">
          <div className="flex items-center gap-6">
            <NavLink to="/biblioteca" className="flex items-center gap-2 font-medium hover:text-gold transition-colors text-elegantgray">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Biblioteca</span>
            </NavLink>
            <div className="w-px h-6 bg-navy/10"></div>
            <h1 className="font-serif text-xl text-navy tracking-wide truncate max-w-sm md:max-w-xl">
              {docData.title}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href={pdfUrl}
              download
              className="flex items-center gap-2 px-5 py-2 bg-navy text-warmwhite rounded font-medium hover:bg-gold hover:text-navy transition-colors text-xs tracking-widest uppercase"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Descargar</span>
            </a>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-1 bg-navy/5 w-full">
          <div 
            className="h-full bg-gold transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Reader Content */}
      <main 
        ref={contentRef}
        onScroll={handleScroll}
        className="flex-grow w-full overflow-y-auto"
      >
        <div className="max-w-3xl mx-auto py-16 px-6 lg:px-0">
          <div className="space-y-6 text-center mb-16">
            <span className="text-gold tracking-[0.2em] font-medium text-xs uppercase block">{docData.category}</span>
            <h1 className="text-5xl md:text-6xl font-serif text-navy leading-[1.1]">{docData.title}</h1>
            <p className="text-elegantgray text-lg font-light max-w-2xl mx-auto">
              {docData.description || "Un estudio sobre las fuentes tradicionales y su interpretación a lo largo de la historia."}
            </p>
          </div>
          
          <div className="prose prose-stone prose-lg max-w-none text-navy font-light leading-relaxed">
            <p>
              El estudio de los textos clásicos no puede separarse del contexto social, histórico y teológico en el que fueron redactados. A través de este documento, proponemos una lectura guiada por los principios interpretativos de nuestra tradición. 
            </p>
            <p>
              Cuando observamos las fuentes con detenimiento, encontramos que detrás de cada narrativa, de cada disputa legal, subyace un principio ético, una interrogante humana fundamental que resuena hasta nuestros días.
            </p>
            <h2 className="font-serif text-3xl text-navy mt-12 mb-6">La perspectiva rabínica</h2>
            <p>
              La literatura rabínica no es monolítica. Es un vasto paisaje de opiniones, a menudo contradictorias, que se entrelazan para formar una red de significados. En esta sección analizaremos cómo los distintos sabios abordaron el tema central de nuestro estudio, destacando la pluralidad de voces dentro de la unidad de la tradición.
            </p>
            <p>
              Se dice frecuentemente que "hay setenta caras para la Torá". Esta multiplicidad de interpretaciones nos invita a participar en un diálogo milenario, donde nuestra propia comprensión también tiene cabida.
            </p>
            <h2 className="font-serif text-3xl text-navy mt-12 mb-6">Textos de referencia</h2>
            <div className="bg-ivory border-l-4 border-gold p-6 my-8 rounded-r-xl">
              <strong className="block mb-2 font-serif text-xl">Mishná, Avot 1:1</strong>
              <p className="opacity-80 italic">
                "Moshé recibió la Torá en el Sinaí, y la transmitió a Yehoshúa, y Yehoshúa a los ancianos, y los ancianos a los profetas, y los profetas la transmitieron a los hombres de la Gran Asamblea."
              </p>
            </div>
            <p>
              Este pasaje fundamental establece la cadena de transmisión de la Torá oral, garantizando la continuidad de la enseñanza y la autoridad de los sabios a lo largo de las generaciones.
            </p>
            <h2 className="font-serif text-3xl text-navy mt-12 mb-6">Aplicación práctica</h2>
            <p>
              El conocimiento sin acción es como un árbol sin frutos. Nuestra intención no es meramente adquirir información, sino transformar nuestra forma de vivir y de relacionarnos con los demás y con nuestro entorno.
            </p>
            <p>
              Las enseñanzas aquí presentadas nos desafían a reflexionar sobre nuestras propias actitudes y a buscar la mejora continua en nuestro camino espiritual.
            </p>
            <div className="h-64"></div>
            <p className="text-center italic opacity-60">
              — Fin del documento —
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
