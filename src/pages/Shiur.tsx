import { useParams, NavLink } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Download, PlayCircle, Headphones } from 'lucide-react';
import { SHIURIM_DATA } from '../data';
import { SEO } from '../components/SEO';

export default function Shiur() {
  const { id } = useParams<{ id: string }>();
  const shiur = SHIURIM_DATA.find(s => s.id === id || s.slug === id);

  if (!shiur) {
    return (
      <div className="w-full flex-grow flex flex-col pt-32 bg-warmwhite min-h-screen text-center">
        <SEO title="Estudio no encontrado" robots="noindex, nofollow" />
        <h1 className="font-serif text-3xl text-navy">Estudio no encontrado</h1>
        <NavLink to="/series" className="text-gold mt-4 font-medium hover:underline">Volver a series</NavLink>
      </div>
    );
  }

  const youtubeId = shiur.youtube_url ? shiur.youtube_url.match(/(?:v=|\/)([0-9A-Za-z_-]{11}).*/)?.[1] : '';
  const seriesStr = shiur.subseries ? `${shiur.series} / ${shiur.subseries}` : shiur.series;

  let bgImage = '/vissual-assets/images/abstract_light_blur.png';
  if (shiur.category === 'El Rabino Galileo' || shiur.category === 'Yeshúa en lectura judía seria') bgImage = '/vissual-assets/images/hebrew_text_macro.png';
  if (shiur.category === 'Festividades' || shiur.series === 'De Moav al Mashíaj') bgImage = '/vissual-assets/images/water_golden_reflection.png';
  if (shiur.category === 'Torá Oral') bgImage = '/vissual-assets/images/study_table_books.png';
  if (shiur.path === '/biblioteca') bgImage = '/vissual-assets/images/warm_library_interior.png';

  const schemaStr = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": shiur.title,
    "description": shiur.description || `Estudio sobre ${shiur.title} en Beit LaAmim`,
    "provider": {
      "@type": "Organization",
      "name": "Beit LaAmim",
      "logo": {
        "@type": "ImageObject",
        "url": "https://beitlaamim.org/vissual-assets/beit_laamim_logo_azul_transparente_clean.png"
      }
    },
    ... (shiur.youtube_url ? {
      "video": {
        "@type": "VideoObject",
        "name": shiur.title,
        "description": shiur.description || `Clase sobre ${shiur.title}`,
        "embedUrl": `https://www.youtube.com/embed/${youtubeId}`
      }
    } : {})
  });

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO 
        title={shiur.title} 
        description={shiur.description || `Estudio sobre ${shiur.title} en Beit LaAmim`}
        type="article"
        canonical={`/shiur/${shiur.slug}`}
        schema={schemaStr}
      />
      <section className="relative pt-40 pb-24 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[40vh]">
        <div className="absolute inset-0 z-0">
          <img src={bgImage} alt="Background" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/60"></div>
        </div>

        <div className="relative z-10 max-w-[900px] mx-auto px-6 w-full text-center flex flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[0.6rem] font-bold uppercase tracking-[0.25em] text-[#C8A85A] mb-8">
            <span>{shiur.category}</span>
            <span className="text-warmwhite/30">•</span>
            <span>{shiur.level}</span>
            {shiur.duration && (
              <>
                <span className="text-warmwhite/30">•</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {shiur.duration}</span>
              </>
            )}
            <span className="text-warmwhite/30">•</span>
            <span>{shiur.format.join(' + ')}</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-warmwhite font-medium leading-[1.1] tracking-tight text-balance">{shiur.title}</h1>
          {shiur.description && <h2 className="text-lg md:text-xl text-warmwhite/80 font-light leading-relaxed mt-6 max-w-2xl">{shiur.description}</h2>}
          <div className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-warmwhite/50 pt-8 mt-8 border-t border-white/10">
            Serie: {seriesStr}
          </div>
        </div>
      </section>

      <div className="w-full bg-warmwhite pb-32 pt-16">
        <div className="max-w-[900px] mx-auto px-6 w-full space-y-12">
          <NavLink to={shiur.path || "/series"} className="inline-flex items-center gap-2 text-elegantgray hover:text-navy transition-colors font-bold text-[0.65rem] tracking-[0.2em] uppercase mb-4">
            <ArrowLeft className="w-3 h-3" /> Volver a {shiur.path === '/biblioteca' ? 'biblioteca' : 'series'}
          </NavLink>

        {shiur.format.includes('video') && (
          <div className="w-full aspect-video rounded-3xl overflow-hidden bg-charcoal shadow-2xl border border-navy/5 relative">
            {youtubeId ? (
              <iframe 
                src={`https://www.youtube.com/embed/${youtubeId}`} 
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-warmwhite/50 space-y-4">
                <PlayCircle className="w-12 h-12 opacity-50" />
                <span className="font-light tracking-wide">Video no disponible</span>
              </div>
            )}
          </div>
        )}

        {shiur.format.includes('podcast') && (
           <div className="w-full bg-ivory rounded-3xl p-12 border border-navy/5 flex flex-col items-center justify-center text-center space-y-6 shadow-sm mt-8">
              <Headphones className="w-12 h-12 text-gold opacity-80" />
              <div className="space-y-2">
                <h3 className="font-serif text-3xl text-navy">Audio del estudio</h3>
                 {shiur.spotify_url ? (
                   <a href={shiur.spotify_url} target="_blank" rel="noreferrer" className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-gold hover:text-navy transition-colors inline-block mt-4 border-b border-gold hover:border-navy pb-1">Escuchar en YouTube/Spotify</a>
                 ) : (
                   <p className="text-elegantgray font-light text-lg pt-2">Audio disponible próximamente</p>
                 )}
              </div>
           </div>
        )}

        {/* Resumen AEO */}
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-navy/5 shadow-sm space-y-6 flex flex-col mt-8">
           <h3 className="font-serif text-3xl text-navy">Resumen del estudio</h3>
           <p className="text-elegantgray font-light leading-relaxed text-lg max-w-3xl">
             Este shiur aborda <strong>{shiur.title}</strong> desde una lectura judía y formativa, integrando análisis de fuentes clásicas bajo el nivel <em>{shiur.level}</em>. Está ubicado dentro de nuestra línea de estudio de <em>{shiur.category}</em> {shiur.subseries && `(específicamente en la serie ${shiur.subseries})`}. 
           </p>
           {shiur.description && (
             <p className="text-elegantgray font-light leading-relaxed text-lg max-w-3xl">
               <strong>Temas principales:</strong> {shiur.description}
             </p>
           )}
           <p className="text-elegantgray font-light leading-relaxed text-lg max-w-3xl">
             Incluye {shiur.format.join(' y ')} y material referencial preparado para estudio de profundidad. Si eres nuevo, puedes continuar explorando la categoría de {shiur.category} o dirigiéndote a nuestras rutas recomendadas.
           </p>
        </div>

        {(shiur.material_type === 'own_pdf' || shiur.material_type === 'shared_series_pdf') && (
          <div className="bg-ivory/50 p-8 md:p-12 rounded-[2.5rem] border border-navy/5 shadow-sm space-y-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/vissual-assets/images/abstract_light_blur.png')] bg-cover bg-center mix-blend-overlay opacity-10"></div>
            <div className="relative z-10 space-y-6">
               <h3 className="font-serif text-3xl text-navy">
                 {shiur.material_type === 'shared_series_pdf' ? 'Material de consulta de la serie' : 'Material de consulta del estudio'}
               </h3>
               {shiur.pdf_title && (
                 <p className="text-[0.65rem] font-bold tracking-[0.2em] text-gold uppercase">{shiur.pdf_title}</p>
               )}
               <p className="text-elegantgray font-light leading-relaxed text-lg max-w-2xl">
                 Este contenido incluye referencias de textos, análisis y fuentes clásicas. Puedes abrir el material interactivo en el lector o descargarlo en PDF.
               </p>
               <div className="flex flex-wrap gap-4 pt-6">
                  <NavLink to={`/lector/${shiur.slug}`} className="bg-navy text-warmwhite px-8 py-4 rounded-full font-bold text-[0.7rem] tracking-[0.15em] uppercase hover:bg-navy/90 transition-all flex items-center gap-3 shadow-md">
                    <BookOpen className="w-4 h-4" /> Abrir Lector
                  </NavLink>
                  {shiur.pdf_url && (
                    <a href={shiur.pdf_url} download className="bg-white text-navy hover:bg-white/90 shadow-sm px-8 py-4 rounded-full font-bold text-[0.7rem] tracking-[0.15em] uppercase border border-navy/5 transition-all flex items-center gap-3">
                      <Download className="w-4 h-4" /> Descargar PDF
                    </a>
                  )}
               </div>
            </div>
          </div>
        )}
        
        {shiur.material_type === 'none' && (
           <div className="bg-ivory/30 p-10 rounded-[2rem] border border-navy/5 space-y-2 text-center relative overflow-hidden flex flex-col items-center">
              <div className="w-8 h-px bg-gold/50 mb-6"></div>
              <h3 className="font-serif text-2xl text-navy/70">Material en preparación</h3>
              <p className="text-elegantgray/80 font-light max-w-sm">Próximamente estará disponible el material de consulta para este estudio.</p>
           </div>
        )}
        </div>
      </div>
    </div>
  );
}