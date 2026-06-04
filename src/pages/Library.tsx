import { FileText, Download, Library as LibraryIcon, BookOpen, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { SHIURIM_DATA } from '../data';
import { SEO } from '../components/SEO';

const LIBRARY_CATEGORIES = [
  'Torá',
  'Torá Oral',
  'Festividades',
  'Parashá',
  'Pensamiento judío',
  'Liturgia',
  'Metodología de estudio',
  'Comunidad e identidad',
  'Recursos introductorios'
];

export default function Library() {
  const documents = SHIURIM_DATA
    .filter(shiur => shiur.material_type !== 'none' && shiur.pdf_url)
    .filter((v, i, a) => a.findIndex(t => (t.pdf_url === v.pdf_url)) === i);

  const schemaStr = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Biblioteca Beit LaAmim",
    "description": "Documentos, hojas de fuentes, glosarios y materiales preparados para estudiar con profundidad y claridad.",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": documents.map((doc, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "LearningResource",
          "name": doc.pdf_title || doc.title,
          "url": `https://beitlaamim.org/lector/${doc.slug}`
        }
      }))
    }
  });

  return (
    <div className="w-full flex-grow flex flex-col bg-ivory font-sans text-navy">
      <SEO 
        title="Biblioteca" 
        description="Explora la biblioteca de documentos, hojas de fuentes, glosarios y materiales de estudio de Beit LaAmim."
        canonical="/biblioteca"
        schema={schemaStr}
      />
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[50vh]">
        <div className="absolute inset-0 z-0">
          <img src="/vissual-assets/images/study_table_books.png" alt="Library Books" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Biblioteca
          </h1>
          <span className="inline-block tracking-[0.4em] text-[0.65rem] lg:text-xs font-light uppercase text-warmwhite/70 pt-8 lg:pt-12">
            fuentes y materiales de estudio
          </span>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full pb-32 bg-ivory relative z-10 -mt-8 rounded-t-[3rem] shadow-2xl pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Categories */}
          <div className="hidden lg:block space-y-4 pt-4">
            <h3 className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-gold font-bold mb-8 flex items-center gap-3 border-b border-navy/10 pb-4">
              <LibraryIcon className="w-4 h-4" /> Categorías
            </h3>
            {LIBRARY_CATEGORIES.map(cat => (
              <div key={cat} className="text-sm font-light text-elegantgray hover:text-navy cursor-pointer py-2 transition-colors border-l border-transparent hover:border-gold pl-4">
                {cat}
              </div>
            ))}
          </div>

          {/* Core Content */}
          <div className="lg:col-span-3 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {documents.map((doc, index) => (
                <div key={doc.id} className="flex flex-col p-10 bg-warmwhite/50 border border-navy/5 hover:bg-white hover:border-gold/30 hover:shadow-xl transition-all duration-500 group justify-between min-h-[320px] rounded-[1.5rem] relative overflow-hidden">
                  
                  <div className="space-y-6 relative z-10">
                    <span className="text-[0.55rem] font-bold tracking-[0.2em] text-gold uppercase mb-2 block">
                      {doc.pdf_title || 'DOCUMENTO DOCENTE'}
                    </span>
                    
                    <div className="space-y-3">
                       <h3 className="font-serif text-3xl font-medium text-navy leading-snug group-hover:text-gold transition-colors">{doc.title}</h3>
                    </div>
                    
                    <p className="text-sm font-light text-elegantgray leading-relaxed pt-2">
                       {doc.description || `Material de estudio para la serie ${doc.series}.`}
                    </p>
                  </div>
                  
                  <div className="flex justify-between items-center pt-8 mt-auto border-t border-navy/5 relative z-10">
                    <p className="text-[0.6rem] font-bold text-navy/40 uppercase tracking-widest">{doc.category}</p>
                    <div className="flex items-center gap-6">
                      <NavLink to={`/lector/${doc.slug}`} className="text-navy hover:text-gold transition-colors flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.2em]" aria-label="Leer online">
                        Leer <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </NavLink>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
