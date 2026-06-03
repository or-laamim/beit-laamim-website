import { ReactNode, useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Book, Menu, X, Youtube, Instagram, Music, Mail, Search } from 'lucide-react';
import SearchModal from './SearchModal';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Series', path: '/series' },
    { name: 'Biblioteca', path: '/biblioteca' },
    { name: 'Rutas', path: '/rutas' },
    { name: 'Línea de estudio', path: '/linea-de-estudio' },
    { name: 'Sobre', path: '/nosotros' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-warmwhite text-charcoal">
      {/* Navigation */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-ivory/95 backdrop-blur-md border-b border-navy/5 py-2 shadow-sm text-navy' 
            : 'bg-transparent py-4 text-warmwhite'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-16">
            <NavLink to="/" className="flex items-center gap-3 group">
              <div className="relative h-10 w-10 flex-shrink-0">
                <img 
                  src={scrolled ? "/vissual-assets/beit_laamim_logo_azul_transparente_clean.png" : "/vissual-assets/beit_laamim_logo_blanco_transparente_clean.png"} 
                  alt="Beit LaAmim" 
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300 group-hover:opacity-0"
                />
                <img 
                  src="/vissual-assets/beit_laamim_logo_dorado_transparente_clean.png" 
                  alt="Beit LaAmim Gold" 
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                />
              </div>
              <div className="flex flex-col">
                <span className={`font-serif text-2xl font-medium tracking-tight transition-colors ${scrolled ? 'text-navy group-hover:text-gold' : 'text-[#FFFCF6] group-hover:text-gold'}`}>
                  Beit LaAmim
                </span>
                <span className={`text-[10px] uppercase tracking-widest font-semibold -mt-1 hidden sm:block transition-colors ${scrolled ? 'text-[#C8A85A]' : 'text-[#C8A85A]'}`}>
                  Beit Midrash Digital
                </span>
              </div>
            </NavLink>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex gap-6 xl:gap-8 items-center">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-[0.8rem] font-medium tracking-wide transition-colors hover:text-[#C8A85A] ${
                      isActive 
                        ? 'text-[#C8A85A] border-b border-[#C8A85A] pb-1' 
                        : (scrolled ? 'text-navy' : 'text-[#FFFCF6]')
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              
              <button 
                onClick={() => setIsSearchOpen(true)}
                className={`ml-2 p-2.5 rounded-full transition-colors border border-transparent ${scrolled ? 'text-navy hover:text-[#C8A85A]' : 'text-[#FFFCF6] hover:text-[#C8A85A]'}`}
                aria-label="Buscar"
              >
                <Search className="w-5 h-5" />
              </button>

              <NavLink to="/rutas" className={`ml-2 px-6 py-3 rounded-none transition-all text-[0.65rem] tracking-[0.15em] uppercase font-bold
                bg-[#10243A] text-warmwhite hover:bg-[#C8A85A] hover:text-navy
              `}>
                Comenzar a estudiar
              </NavLink>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className={`p-2 rounded-full transition-colors ${scrolled ? 'text-navy hover:text-gold' : 'text-warmwhite hover:text-gold'}`}
                aria-label="Buscar"
              >
                <Search className="w-6 h-6" />
              </button>
              <button 
                className={`p-2 rounded-full transition-colors ${scrolled ? 'text-navy hover:text-gold' : 'text-warmwhite hover:text-gold'}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Menú principal"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden bg-warmwhite border-t border-navy/10 absolute w-full left-0 top-full shadow-lg">
            <div className="px-6 py-6 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive ? 'bg-navy/5 text-navy' : 'text-elegantgray hover:bg-black/5 hover:text-navy'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-4 mt-4 border-t border-navy/5">
                <NavLink
                  to="/rutas"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center px-4 py-3 rounded-lg text-base font-medium bg-navy text-warmwhite"
                >
                  Comenzar a estudiar
                </NavLink>
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Main Content */}
      <main className="flex-grow flex flex-col pt-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-navy text-ivory/80 pt-20 pb-8 mt-auto rounded-tr-[2.5rem] md:rounded-tr-[3.5rem] relative z-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            {/* Col 1 */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ivory/10 flex items-center justify-center">
                  <Book className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-serif text-3xl font-medium text-ivory">Beit LaAmim</h3>
              </div>
              <p className="text-base max-w-sm font-light leading-relaxed text-ivory/70">
                El Beit Midrash digital de Or LaAmim.
              </p>
            </div>
            
            {/* Cols 2, 3, 4 */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h4 className="font-sans text-xs tracking-widest uppercase text-gold font-semibold">Estudiar</h4>
                <ul className="space-y-3 text-sm font-light">
                  <li><NavLink to="/series" className="hover:text-gold transition-colors">Series</NavLink></li>
                  <li><NavLink to="/biblioteca" className="hover:text-gold transition-colors">Biblioteca</NavLink></li>
                  <li><NavLink to="/rutas" className="hover:text-gold transition-colors">Rutas</NavLink></li>
                  <li><NavLink to="/series" className="hover:text-gold transition-colors">Nuevos shiurim</NavLink></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-sans text-xs tracking-widest uppercase text-gold font-semibold">Institucional</h4>
                <ul className="space-y-3 text-sm font-light">
                  <li><NavLink to="/nosotros" className="hover:text-gold transition-colors">Sobre Beit LaAmim</NavLink></li>
                  <li><NavLink to="/or-laamim" className="hover:text-gold transition-colors">Sobre Or LaAmim</NavLink></li>
                  <li><NavLink to="/linea-de-estudio" className="hover:text-gold transition-colors">Línea de estudio</NavLink></li>
                  <li><NavLink to="/contacto" className="hover:text-gold transition-colors">Contacto</NavLink></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-sans text-xs tracking-widest uppercase text-gold font-semibold">Legal / Editorial</h4>
                <ul className="space-y-3 text-sm font-light">
                  <li><NavLink to="/aviso-editorial" className="hover:text-gold transition-colors">Aviso editorial</NavLink></li>
                  <li><NavLink to="/privacidad" className="hover:text-gold transition-colors">Política de privacidad</NavLink></li>
                  <li><NavLink to="/uso-de-materiales" className="hover:text-gold transition-colors">Uso de materiales</NavLink></li>
                </ul>
              </div>
            </div>

            {/* Col 5 */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-sans text-xs tracking-widest uppercase text-gold font-semibold">Redes</h4>
              <div className="flex gap-4">
                <a href="https://www.youtube.com/@beitlaamim" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-ivory/5 text-ivory hover:text-gold hover:bg-gold/10 transition-colors" aria-label="YouTube">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="https://open.spotify.com/show/1mQhZOAPwMojT5o3MrHs6i" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-ivory/5 text-ivory hover:text-gold hover:bg-gold/10 transition-colors" aria-label="Spotify">
                  <Music className="w-5 h-5" />
                </a>
                <a href="mailto:orlaamimoficial+beitlaamim@gmail.com" className="p-2 rounded-full bg-ivory/5 text-ivory hover:text-gold hover:bg-gold/10 transition-colors" aria-label="Mail">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-ivory/10 pt-8 text-xs font-light text-ivory/50 flex flex-col items-center text-center max-w-3xl mx-auto gap-4 leading-relaxed">
            <p>
              Los contenidos de Beit LaAmim tienen fines educativos y formativos. 
              No sustituyen consulta rabínica, asesoría profesional ni acompañamiento especializado 
              cuando corresponda.
            </p>
            <p className="opacity-70 mt-2">© {new Date().getFullYear()} Beit LaAmim. Todos los derechos reservados.</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
