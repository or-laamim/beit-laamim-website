import { Play, BookOpen, Clock, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { SHIURIM_DATA } from '../data';
import { SEO } from '../components/SEO';

const CATEGORIES = [
  'Todos',
  'El Rabino Galileo',
  'Fundamentos',
  'Torá Oral',
  'Parashá',
  'Festividades',
  'Pensamiento',
  'Historia'
];

export default function Series() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const canonicalShiurim = SHIURIM_DATA.filter(s => s.canonical_page);
  const filteredShiurim = activeCategory === 'Todos' 
    ? canonicalShiurim 
    : canonicalShiurim.filter(s => s.category === activeCategory || s.series === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  const schemaStr = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Series y Shiurim de Beit LaAmim",
    "description": "Catálogo completo de clases, estudios y series organizadas.",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": filteredShiurim.map((shiur, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "LearningResource",
          "name": shiur.title,
          "url": `https://beitlaamim.org/shiur/${shiur.slug}`
        }
      }))
    }
  });

  return (
    <div className="w-full flex-grow flex flex-col font-sans">
      <SEO 
        title="Series" 
        description="Explora todos los shiurim y series de estudio de Beit LaAmim."
        canonical="/series"
        schema={schemaStr}
      />
      
      {/* Hero */}
      <section className="relative pt-40 pb-32 bg-charcoal text-warmwhite overflow-hidden flex justify-center items-center min-h-[50vh]">
        <div className="absolute inset-0 z-0">
          <img src="/vissual-assets/images/clouds_golden_sky.png" alt="Nubes" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-navy/50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <h1 className="font-serif text-8xl md:text-[9rem] lg:text-[11rem] leading-[0.9] tracking-tighter text-warmwhite drop-shadow-md">
            Series
          </h1>
          <span className="inline-block tracking-[0.4em] text-[0.65rem] lg:text-xs font-light uppercase text-warmwhite/70 pt-8 lg:pt-12">
            contenidos para profundizar
          </span>
        </div>
      </section>

      <section className="py-24 bg-warmwhite min-h-screen border-t border-navy/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full space-y-12 pb-24">
          
          {/* Categories Bar */}
          <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide border-b border-navy/10">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`py-3 px-2 font-medium text-[0.65rem] tracking-[0.2em] uppercase whitespace-nowrap transition-colors border-b-2 ${
                  activeCategory === category 
                    ? 'text-navy border-navy' 
                    : 'text-elegantgray border-transparent hover:text-navy hover:border-navy/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid of Results */}
          <motion.div 
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12 pt-4"
          >
            {filteredShiurim.map((shiur) => {
              const youtubeId = shiur.youtube_url?.match(/(?:v=|\/)([0-9A-Za-z_-]{11}).*/)?.[1];
              const thumbnailUrl = youtubeId ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg` : '';

              return (
              <motion.div variants={itemVariants} key={shiur.id} className="group cursor-pointer flex flex-col">
                <NavLink to={`/shiur/${shiur.slug}`} className="aspect-[16/10] bg-ivory mb-5 overflow-hidden relative group-hover:shadow-2xl transition-all duration-500 block">
                  {thumbnailUrl && (
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${thumbnailUrl})` }}></div>
                  )}
                  <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <div className="w-16 h-16 rounded-full bg-warmwhite/95 shadow-lg flex items-center justify-center">
                      <Play className="w-6 h-6 text-navy fill-navy ml-1" />
                    </div>
                  </div>
                  <span className="absolute bottom-4 right-4 bg-navy/80 text-white text-[0.6rem] px-3 py-1.5 backdrop-blur-md z-20 flex items-center gap-1.5 font-medium tracking-widest uppercase">
                    <Clock className="w-3 h-3" /> {shiur.duration}
                  </span>
                </NavLink>
                
                <div className="flex flex-col flex-grow space-y-3">
                  <div className="flex justify-between items-center text-[0.65rem] tracking-[0.2em] uppercase font-bold">
                    <span className="text-gold">{shiur.category}</span>
                    <span className="text-elegantgray">{shiur.level}</span>
                  </div>
                  <NavLink to={`/shiur/${shiur.slug}`}>
                    <h3 className="font-serif text-3xl text-navy leading-tight group-hover:text-gold transition-colors">{shiur.title}</h3>
                  </NavLink>
                  {shiur.subtitle && (
                     <h4 className="text-sm font-medium text-navy/70 uppercase tracking-widest">{shiur.subtitle}</h4>
                  )}
                  {shiur.description && (
                    <p className="text-elegantgray text-sm leading-relaxed line-clamp-2 pt-2 flex-grow">
                      {shiur.description}
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center mt-6 pt-5 border-t border-navy/10">
                  <NavLink to={`/shiur/${shiur.slug}`} className="text-[0.65rem] font-bold text-navy uppercase tracking-[0.2em] flex items-center gap-2 hover:text-gold transition-colors">
                    Ver Shiur <ArrowRight className="w-3 h-3" />
                  </NavLink>
                  {shiur.pdf_url && (
                    <NavLink to={`/lector/${shiur.slug}`} className="text-[0.65rem] font-bold text-navy uppercase tracking-[0.2em] flex items-center gap-2 hover:text-gold transition-colors">
                      <BookOpen className="w-3 h-3" /> Material
                    </NavLink>
                  )}
                </div>
              </motion.div>
            )})}

            {filteredShiurim.length === 0 && (
              <motion.div variants={itemVariants} className="col-span-full py-24 text-center border border-navy/5 bg-ivory/50">
                <BookOpen className="w-12 h-12 text-navy/20 mx-auto mb-6" />
                <h3 className="text-2xl font-serif text-navy mb-2">Aún no hay contenidos</h3>
                <p className="text-elegantgray font-light">Estamos preparando nuevas series para esta categoría.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
