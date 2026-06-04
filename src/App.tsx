import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import AboutOrLaAmim from './pages/AboutOrLaAmim';
import StudyLine from './pages/StudyLine';
import Series from './pages/Series';
import Paths from './pages/Paths';
import Library from './pages/Library';
import Contact from './pages/Contact';
import AvisoEditorial from './pages/AvisoEditorial';
import Privacidad from './pages/Privacidad';
import UsoMateriales from './pages/UsoMateriales';
import Reader from './pages/Reader';
import Shiur from './pages/Shiur';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="nosotros" element={<About />} />
          <Route path="or-laamim" element={<AboutOrLaAmim />} />
          <Route path="linea-de-estudio" element={<StudyLine />} />
          <Route path="series" element={<Series />} />
          <Route path="rutas" element={<Paths />} />
          <Route path="biblioteca" element={<Library />} />
          <Route path="contacto" element={<Contact />} />
          <Route path="aviso-editorial" element={<AvisoEditorial />} />
          <Route path="privacidad" element={<Privacidad />} />
          <Route path="uso-de-materiales" element={<UsoMateriales />} />
        </Route>
        <Route path="/lector/:id" element={<Reader />} />
        <Route path="/shiur/:id" element={<Shiur />} />
      </Routes>
    </BrowserRouter>
  </HelmetProvider>
  );
}
