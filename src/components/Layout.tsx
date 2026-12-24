import { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Youtube, Music, Mail, Search, NotebookPen } from 'lucide-react';
import SearchModal from './SearchModal';
import BarraInferior from './BarraInferior';
import { PWAInstallButton, OfflineIndicator } from './PWAControls';
import { BRAND_IDENTITY, SPOTIFY_SHOW_URL, YOUTUBE_CHANNEL_URL } from '../data';
import { useStudy } from '../contexts/StudyContext';
import { useMediaPlayer } from '../contexts/MediaPlayerContext';

const LIGHT_HEADER_ROUTES = ['/cuaderno', '/aviso-editorial', '/privacidad', '/uso-de-materiales'];

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { user } = useStudy();
  const { activeShiur } = useMediaPlayer();

  const isLightPage = LIGHT_HEADER_ROUTES.includes(location.pathname);
  const useSolidNavbar = scrolled || isLightPage || isMenuOpen;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Sala', path: '/sala' },
    { name: 'Libros', path: '/libros' },
    { name: 'Estudiar', path: '/series' },
    { name: 'Biblioteca', path: '/biblioteca' },
    { name: 'Parashá', path: '/parasha-y-glosario' },
    { name: 'Nosotros', path: '/nosotros' },
  ];

  const mobileLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Sala de estudio', path: '/sala' },
    { name: 'Libros y Sidurim', path: '/libros' },
    { name: 'Estudiar', path: '/series' },
    { name: 'Torá con Rashí', path: '/rashi' },
    { name: 'Biblioteca', path: '/biblioteca' },
    { name: 'Lectura en paralelo', path: '/fuentes' },
    { name: 'Parashá y Glosario', path: '/parasha-y-glosario' },
    { name: 'Rutas de estudio', path: '/rutas' },
    { name: 'Mi Cuaderno', path: '/cuaderno' },
    { name: 'Línea de estudio', path: '/linea-de-estudio' },
    { name: 'Sobre Beit LaAmim', path: '/nosotros' },
    { name: 'Contacto', path: '/contacto' },
  ];

  return (
    <div className="con-barra min-h-screen flex flex-col font-sans bg-warmwhite text-charcoal">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition duration-300 ${
          useSolidNavbar
            ? 'bg-ivory/95 backdrop-blur-md border-b border-navy/10 py-2 shadow-sm text-navy'
            : 'superficie-oscura bg-navy/10 backdrop-blur-[2px] py-3.5 text-warmwhite'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="flex justify-between items-center h-14 gap-4">
            <NavLink to="/" className="flex items-center gap-3 group shrink-0">
              {/* Los tres tonos están siempre cargados: el emblema cambia junto con el texto. */}
              <span className="emblema h-12 w-12" data-tono={useSolidNavbar ? 'azul' : 'blanco'}>
                {['blanco', 'azul', 'dorado'].map((tono) => (
                  <img key={tono} data-de={tono} src={`/vissual-assets/emblema_${tono}.webp`} alt="" width={48} height={48} />
                ))}
              </span>
              <div className="flex flex-col leading-none">
                <span
                  className={`font-serif text-xl sm:text-2xl font-medium tracking-tight whitespace-nowrap transition-colors ${
                    useSolidNavbar
                      ? 'text-navy group-hover:text-oro'
                      : 'text-[#FFFCF6] group-hover:text-oro'
                  }`}
                >
                  Beit LaAmim
                </span>
                <span className="text-rotulo uppercase tracking-rotulo font-semibold mt-0.5 hidden sm:block text-oro whitespace-nowrap">
                  Beit Midrash Digital
                </span>
              </div>
            </NavLink>

            {/* Desktop Nav */}
            <nav aria-label="Navegación principal" className="hidden lg:flex gap-3.5 xl:gap-6 items-center">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `text-[0.8rem] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors hover:text-oro ${link.path === '/' ? 'hidden xl:block' : ''} ${
                      isActive
                        ? 'text-oro border-b border-[#C8A85A] pb-0.5'
                        : useSolidNavbar
                        ? 'text-navy'
                        : 'text-[#FFFCF6]'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className={`p-2 rounded-full transition-colors shrink-0 cursor-pointer ${
                  useSolidNavbar
                    ? 'text-navy hover:text-oro'
                    : 'text-[#FFFCF6] hover:text-oro'
                }`}
                aria-label="Abrir buscador"
              >
                <Search className="w-4 h-4" />
              </button>

              <NavLink
                to="/cuaderno"
                aria-label={user ? `Mi Cuaderno (${user.displayName || 'Cuenta'})` : 'Mi Cuaderno de estudio'}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-rotulo font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'border-[#C8A85A] text-oro'
                      : useSolidNavbar
                        ? 'border-navy/20 text-navy hover:border-[#C8A85A] hover:text-oro'
                        : 'border-warmwhite/30 text-[#FFFCF6] hover:border-[#C8A85A] hover:text-oro'
                  }`
                }
              >
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 rounded-full object-cover border border-gold/60"
                  />
                ) : (
                  <NotebookPen className="w-3.5 h-3.5 text-oro" />
                )}
                <span className="hidden xl:inline">Cuaderno</span>
              </NavLink>

              <NavLink
                to="/rutas"
                className="px-4 xl:px-5 py-2.5 transition-colors text-rotulo tracking-rotulo uppercase font-semibold whitespace-nowrap shrink-0 bg-[#10243A] text-warmwhite border border-warmwhite/15 hover:bg-[#C8A85A] hover:text-navy"
              >
                Comenzar a estudiar
              </NavLink>
            </nav>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center gap-1 shrink-0">
              <NavLink
                to="/cuaderno"
                className={`p-2.5 rounded-full transition-colors ${
                  useSolidNavbar ? 'text-navy hover:text-oro' : 'text-warmwhite hover:text-oro'
                }`}
                aria-label="Mi Cuaderno de estudio"
              >
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 rounded-full object-cover border border-gold/70"
                  />
                ) : (
                  <NotebookPen className="w-5 h-5" />
                )}
              </NavLink>
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className={`p-2.5 rounded-full transition-colors ${
                  useSolidNavbar ? 'text-navy hover:text-oro' : 'text-warmwhite hover:text-oro'
                }`}
                aria-label="Abrir buscador"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                className={`p-2.5 rounded-full transition-colors ${
                  useSolidNavbar ? 'text-navy hover:text-oro' : 'text-warmwhite hover:text-oro'
                }`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? 'Cerrar menú principal' : 'Abrir menú principal'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              aria-label="Menú móvil"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-warmwhite border-t border-navy/10 absolute w-full left-0 top-full shadow-xl max-h-[82vh] overflow-y-auto"
            >
              <div className="px-6 py-6 space-y-1.5">
                {mobileLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === '/'}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-navy/5 text-navy border-r-2 border-gold'
                          : 'text-elegantgray hover:bg-navy/5 hover:text-navy'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                <div className="pt-4 mt-4 border-t border-navy/10 space-y-3">
                  <NavLink
                    to="/rutas"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center px-4 py-3.5 rounded-lg text-sm font-medium uppercase tracking-rotulo bg-navy text-warmwhite"
                  >
                    Comenzar a estudiar
                  </NavLink>
                  <PWAInstallButton variant="mobile" />
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <OfflineIndicator />
      <BarraInferior />


      {/* Main Content with Subtle Editorial Entrance Transition */}
      <main className="flex-grow flex flex-col pt-0">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="flex-grow flex flex-col"
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Footer */}
      <footer
        className={`bg-navy text-ivory/80 pt-20 mt-auto rounded-tr-[2.5rem] md:rounded-tr-[3.5rem] relative z-20 ${
          activeShiur ? 'pb-32' : 'pb-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <NavLink to="/" className="inline-flex items-center gap-3.5 group">
                <span className="emblema h-14 w-14">
                  <img src="/vissual-assets/emblema_blanco.webp" alt="" width={56} height={56} loading="lazy" />
                </span>
                <div>
                  <span className="font-serif text-3xl font-medium text-ivory block leading-none group-hover:text-oro transition-colors">
                    Beit LaAmim
                  </span>
                  <span className="font-hebrew text-xs text-oro/80 tracking-wider block mt-1" dir="rtl">
                    {BRAND_IDENTITY.beitLaAmim.hebrew}
                  </span>
                </div>
              </NavLink>
              <p className="text-base max-w-sm font-serif italic text-sand/90">
                {BRAND_IDENTITY.beitLaAmim.tagline}
              </p>
              <p className="text-sm max-w-sm font-light leading-relaxed text-ivory/70">
                Casa de estudio y sello editorial de Or LaAmim. Un Beit Midrash digital para acercarse a la Torá y las fuentes clásicas en español.
              </p>
              <div className="pt-2">
                <PWAInstallButton variant="footer" />
              </div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h4 className="font-sans text-xs tracking-widest uppercase text-oro font-semibold">
                  Estudiar
                </h4>
                <ul className="space-y-3 text-sm font-light">
                  <li>
                    <NavLink to="/sala" className="hover:text-oro transition-colors">
                      Sala de estudio
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/libros" className="hover:text-oro transition-colors">
                      Libros y Sidurim
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/series" className="hover:text-oro transition-colors">
                      Series
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/rashi" className="hover:text-oro transition-colors">
                      Torá con Rashí
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/biblioteca" className="hover:text-oro transition-colors">
                      Biblioteca
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/parasha-y-glosario" className="hover:text-oro transition-colors">
                      Parashá y Glosario
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/rutas" className="hover:text-oro transition-colors">
                      Rutas de estudio
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/cuaderno" className="hover:text-oro transition-colors">
                      Mi Cuaderno
                    </NavLink>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-sans text-xs tracking-widest uppercase text-oro font-semibold">
                  Institucional
                </h4>
                <ul className="space-y-3 text-sm font-light">
                  <li>
                    <NavLink to="/nosotros" className="hover:text-oro transition-colors">
                      Sobre Beit LaAmim
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/or-laamim" className="hover:text-oro transition-colors">
                      Sobre Or LaAmim
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/linea-de-estudio" className="hover:text-oro transition-colors">
                      Línea de estudio
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/contacto" className="hover:text-oro transition-colors">
                      Contacto
                    </NavLink>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-sans text-xs tracking-widest uppercase text-oro font-semibold">
                  Legal / Editorial
                </h4>
                <ul className="space-y-3 text-sm font-light">
                  <li>
                    <NavLink to="/aviso-editorial" className="hover:text-oro transition-colors">
                      Aviso editorial
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/privacidad" className="hover:text-oro transition-colors">
                      Política de privacidad
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/uso-de-materiales" className="hover:text-oro transition-colors">
                      Uso de materiales
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Column */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-sans text-xs tracking-widest uppercase text-oro font-semibold">
                Canales
              </h4>
              <div className="flex gap-3">
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-ivory/10 text-ivory hover:text-oro hover:bg-gold/15 transition-colors"
                  aria-label="Canal de YouTube de Beit LaAmim"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href={SPOTIFY_SHOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-ivory/10 text-ivory hover:text-oro hover:bg-gold/15 transition-colors"
                  aria-label="Podcast de Beit LaAmim en Spotify"
                >
                  <Music className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${BRAND_IDENTITY.formEmail}`}
                  className="p-2.5 rounded-full bg-ivory/10 text-ivory hover:text-oro hover:bg-gold/15 transition-colors"
                  aria-label="Enviar correo a Beit LaAmim"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <p className="text-xs text-ivory/50 font-light pt-2">
                {BRAND_IDENTITY.publicEmail}
              </p>
            </div>
          </div>

          <div className="border-t border-ivory/10 pt-8 text-xs font-light text-ivory/60 flex flex-col items-center text-center max-w-3xl mx-auto gap-3 leading-relaxed">
            <p>
              Los contenidos de Beit LaAmim tienen fines educativos y formativos. No sustituyen consulta rabínica, asesoría profesional ni acompañamiento especializado cuando corresponda.
            </p>
            <p className="opacity-75">
              © {new Date().getFullYear()} Beit LaAmim · {BRAND_IDENTITY.principle}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
