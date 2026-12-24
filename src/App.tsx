import {lazy,Suspense} from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate, useSearchParams } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import PersistentAudioPlayer from './components/PersistentAudioPlayer';
import SidurSampleViewer from './components/SidurSampleViewer';
import { StudyProvider } from './contexts/StudyContext';
import { MediaPlayerProvider } from './contexts/MediaPlayerContext';
import Home from './pages/Home';
const About=lazy(()=>import('./pages/About'))
const AboutOrLaAmim=lazy(()=>import('./pages/AboutOrLaAmim'))
const StudyLine=lazy(()=>import('./pages/StudyLine'))
const Series=lazy(()=>import('./pages/Series'))
const Paths=lazy(()=>import('./pages/Paths'))
const PathDetail=lazy(()=>import('./pages/PathDetail'))
const Library=lazy(()=>import('./pages/Library'))
const Books=lazy(()=>import('./pages/Books'))
const Rashi=lazy(()=>import('./pages/Rashi'))
const Contact=lazy(()=>import('./pages/Contact'))
const AvisoEditorial=lazy(()=>import('./pages/AvisoEditorial'))
const Privacidad=lazy(()=>import('./pages/Privacidad'))
const UsoMateriales=lazy(()=>import('./pages/UsoMateriales'))
const Reader=lazy(()=>import('./pages/Reader'))
const Shiur=lazy(()=>import('./pages/Shiur'))
const Sala=lazy(()=>import('./pages/Sala'))
const Fuentes=lazy(()=>import('./pages/Fuentes'))
const Notebook=lazy(()=>import('./pages/Notebook'))
const ParashaGlossaryHub=lazy(()=>import('./pages/ParashaGlossaryHub'))
import { SEO } from './components/SEO';
import { muestras } from './utils/folios';

function NotebookRoute(){
  const [q]=useSearchParams()
  return q.get('vista')==='glosario'?<Navigate to="/parasha-y-glosario?tab=glosario" replace/>:<Notebook/>
}
function HomeRoute() {
  const [searchParams] = useSearchParams();
  const muestra = searchParams.get('muestra');
  if (muestra && Object.hasOwn(muestras,muestra)) {
    return <Navigate to={`/libros/${muestra}/muestra${searchParams.get("pagina")?"?pagina="+Number(searchParams.get("pagina")):""}`} replace />;
  }
  return <Home />;
}

function NotFoundPage() {
  return (
    <div className="w-full flex-grow flex flex-col items-center justify-center bg-warmwhite text-navy px-6 py-40 text-center">
      <SEO title="Página no encontrada" robots="noindex, nofollow" />
      <span className="text-rotulo tracking-rotulo uppercase text-oro font-bold mb-6">404</span>
      <h1 className="font-serif text-5xl md:text-6xl text-navy mb-6">Página no encontrada</h1>
      <p className="text-elegantgray font-light max-w-md leading-relaxed mb-10">
        El recurso que buscas no se encuentra en esta dirección. Puedes regresar al inicio o explorar nuestras series, libros y biblioteca.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <NavLink
          to="/"
          className="bg-navy text-warmwhite px-8 py-4 text-rotulo tracking-rotulo uppercase font-bold hover:bg-gold hover:text-navy transition-colors"
        >
          Volver al inicio
        </NavLink>
        <NavLink
          to="/libros"
          className="border border-navy/20 text-navy px-8 py-4 text-rotulo tracking-rotulo uppercase font-bold hover:border-gold hover:text-oro transition-colors"
        >
          Explorar libros
        </NavLink>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <MotionConfig reducedMotion="user">
          <StudyProvider>
            <MediaPlayerProvider>
              <BrowserRouter>
                <Suspense fallback={<p role="status" className="min-h-screen grid place-items-center bg-ivory text-navy font-serif text-3xl">Abriendo la página…</p>}><Routes>
                  <Route path="/" element={<Layout />}>
                    <Route index element={<HomeRoute />} />
                    <Route path="libros" element={<Books />} />
                    <Route path="libros/:slug" element={<Books />} />
                    <Route path="biblioteca/preguntas-de-pesaj" element={<Books />} />
                    <Route path="rashi" element={<Rashi />} />
                    <Route path="nosotros" element={<About />} />
                    <Route path="or-laamim" element={<AboutOrLaAmim />} />
                    <Route path="linea-de-estudio" element={<StudyLine />} />
                    <Route path="series" element={<Series />} />
                    <Route path="rutas" element={<Paths />} />
                    <Route path="rutas/:slug" element={<PathDetail />} />
                    <Route path="sala" element={<Sala/>}/>
                    <Route path="fuentes" element={<Fuentes/>}/>
                    <Route path="biblioteca" element={<Library />} />
                    <Route path="parasha-y-glosario" element={<ParashaGlossaryHub />} />
                    <Route path="cuaderno" element={<NotebookRoute />} />
                    <Route path="contacto" element={<Contact />} />
                    <Route path="aviso-editorial" element={<AvisoEditorial />} />
                    <Route path="privacidad" element={<Privacidad />} />
                    <Route path="uso-de-materiales" element={<UsoMateriales />} />
                    <Route path="shiur/:id" element={<Shiur />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                  <Route path="/lector/:id" element={<Reader />} />
                  <Route path="/libros/:slug/muestra" element={<SidurSampleViewer />} />
                </Routes></Suspense>
                <PersistentAudioPlayer />
              </BrowserRouter>
            </MediaPlayerProvider>
          </StudyProvider>
        </MotionConfig>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
