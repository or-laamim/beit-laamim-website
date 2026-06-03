import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, X, Play, BookOpen, ChevronRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { SHIURIM_DATA } from '../data';

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
    }
  }, [isOpen]);

  const results = query.trim() === '' 
    ? [] 
    : SHIURIM_DATA.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col bg-warmwhite/95 backdrop-blur-xl"
        >
          <div className="max-w-[1000px] w-full mx-auto px-6 lg:px-12 pt-8 md:pt-16 flex flex-col h-full">
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-serif text-2xl text-navy">Buscar en Beit LaAmim</h2>
              <button 
                onClick={onClose}
                className="p-3 bg-navy/5 text-navy hover:bg-navy/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative mb-12">
              <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-8 h-8 text-navy/40" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Busca shiurim, series, materiales, etiquetas..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-white border border-navy/10 rounded-full py-6 pl-20 pr-8 text-xl md:text-3xl font-light text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/10 transition-all shadow-sm"
              />
            </div>

            <div className="flex-grow overflow-y-auto pb-12 scrollbar-hide">
              {query && results.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {results.map((item, i) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      key={item.id}
                    >
                      {item.format?.includes('video') || item.format?.includes('podcast') ? (
                        <NavLink
                          to={`/shiur/${item.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-navy/5 hover:border-gold/30 hover:shadow-md transition-all group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-ivory flex items-center justify-center text-navy shrink-0 group-hover:bg-navy group-hover:text-warmwhite transition-colors">
                            <Play className="w-5 h-5 ml-0.5" />
                          </div>
                          <div className="flex-grow min-w-0">
                            <h4 className="font-serif text-lg text-navy font-medium truncate group-hover:text-gold transition-colors">{item.title}</h4>
                            <span className="text-xs uppercase tracking-widest text-elegantgray font-bold opacity-70">
                              {item.category} • {item.tags.join(', ')}
                            </span>
                          </div>
                          <ChevronRight className="w-5 h-5 text-navy/20 group-hover:text-gold transition-colors shrink-0" />
                        </NavLink>
                      ) : (
                        <NavLink
                          to={`/shiur/${item.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-navy/5 hover:border-gold/30 hover:shadow-md transition-all group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-ivory flex items-center justify-center text-navy shrink-0 group-hover:bg-navy group-hover:text-warmwhite transition-colors">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div className="flex-grow min-w-0">
                            <h4 className="font-serif text-lg text-navy font-medium truncate group-hover:text-gold transition-colors">{item.title}</h4>
                            <span className="text-xs uppercase tracking-widest text-elegantgray font-bold opacity-70">
                              {item.category} • {item.tags.join(', ')}
                            </span>
                          </div>
                          <ChevronRight className="w-5 h-5 text-navy/20 group-hover:text-gold transition-colors shrink-0" />
                        </NavLink>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {query && results.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-2xl font-serif text-elegantgray mb-2">No encontramos resultados para "{query}"</p>
                  <p className="text-navy/50 font-light">Intenta buscar con otros términos o etiquetas.</p>
                </div>
              )}

              {!query && (
                <div className="py-12">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-navy/40 mb-6">Búsquedas sugeridas</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Shavuot', 'Torá Oral', 'Parashá', 'Tefilá', 'Materiales'].map(tag => (
                      <button 
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="px-5 py-2.5 rounded-full bg-ivory border border-navy/5 text-navy/70 text-sm font-medium hover:bg-navy hover:text-white transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
