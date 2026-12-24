import { useMemo, useState, type FormEvent } from 'react';
import { NavLink, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Headphones,
  NotebookPen,
  ScrollText,
} from 'lucide-react';
import SpotifyEmbed from '../components/SpotifyEmbed';
import { SEO } from '../components/SEO';
import { parashot, RASHI_ALIYAH_NAMES } from '../utils/audio';
import { nombres, semana, semanasDelCiclo } from '../utils/calendario';
import { toLocalIsoDate } from '../utils/studyRhythm';
import { leerDato } from '../utils/taller';
import { useStudy } from '../contexts/StudyContext';
import { BLUEPRINT_LIMITS } from '../utils/studyValidation';

const RASHI_STORAGE_KEY = 'beit.rashi';

function getStoredRashiId(): string {
  try {
    return localStorage.getItem(RASHI_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function RashiResumeBanner() {
  const lastId = getStoredRashiId();
  const parasha = parashot.find((x) => x.ids.includes(lastId));
  const aliyahIdx = parasha ? parasha.ids.indexOf(lastId) : -1;

  return (
    <NavLink
      to={parasha ? `/rashi?episodio=${lastId}` : '/rashi'}
      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7 sm:p-9 bg-navy text-warmwhite rounded-3xl border border-gold/25 hover:border-gold transition shadow-lg"
    >
      <div className="space-y-2">
        <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
          Serie de audio · Devarim · 39 grabaciones en Spotify
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-warmwhite group-hover:text-oro transition-colors">
          Torá con Rashí
        </h2>
        <p className="text-sm text-warmwhite/80 font-light">
          {parasha && aliyahIdx >= 0
            ? `Retomar ${parasha.titulo} · ${RASHI_ALIYAH_NAMES[aliyahIdx]}`
            : 'Cinco parashot de Devarim para escuchar por aliá, de Vaetjanán a Ki Tetzé.'}
        </p>
      </div>

      <span className="inline-flex items-center gap-2.5 bg-warmwhite text-navy group-hover:bg-gold px-6 py-3.5 text-rotulo font-bold uppercase tracking-rotulo transition-colors shrink-0 self-start sm:self-center">
        <Headphones className="w-4 h-4" />
        {parasha ? 'Retomar audio' : 'Escuchar serie'}
        <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </NavLink>
  );
}

export default function Rashi() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { saveNote } = useStudy();
  const [quickNote, setQuickNote] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);

  const requestedId = searchParams.get('episodio') || getStoredRashiId();
  const currentParasha =
    parashot.find((p) => p.ids.includes(requestedId)) || parashot[0];
  const currentIdx = Math.max(0, currentParasha.ids.indexOf(requestedId));
  const activeEpisodeId = currentParasha.ids[currentIdx];

  // La misma parashá en la Sala, con el texto, Rashí y este audio a la vista.
  const israel = leerDato('beit.region') === 'il';
  const semanas = useMemo(() => semanasDelCiclo(new Date(), israel), [israel]);
  const shabat = semanas[nombres.indexOf(currentParasha.titulo)];
  const lectura = shabat === undefined
    ? '/sala?modo=parasha'
    : `/sala?modo=parasha&shabat=${toLocalIsoDate(semana(new Date(), shabat, israel).sabado)}&aliya=${currentIdx === 7 ? 1 : currentIdx + 1}&oir=${currentIdx === 7 ? 'completa' : '1'}`;

  // Sequential list of individual aliyot across all 5 Devarim parashot (first 7 of each)
  const allAliyotIds = parashot.flatMap((p) => p.ids.slice(0, 7));
  const seqIndex = allAliyotIds.indexOf(activeEpisodeId);

  const selectEpisode = (episodeId: string, scrollOnMobile = false) => {
    setSearchParams({ episodio: episodeId }, { replace: true });
    try {
      localStorage.setItem(RASHI_STORAGE_KEY, episodeId);
    } catch {
      // Ignore storage failures
    }
    if (scrollOnMobile && window.matchMedia('(max-width: 760px)').matches) {
      const target = document.getElementById('rashi-player-stage');
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
      }
    }
  };

  const activeTitle = `${currentParasha.titulo} · ${RASHI_ALIYAH_NAMES[currentIdx]}`;

  const handleSaveNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!quickNote.trim()) return;
    await saveNote({
      shiurSlug: `rashi-${activeEpisodeId}`,
      shiurTitle: `Torá con Rashí: ${activeTitle}`,
      content: quickNote,
    });
    setQuickNote('');
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 3000);
  };

  return (
    <div className="w-full flex-grow flex flex-col bg-warmwhite text-navy font-sans">
      <SEO
        title={`${activeTitle} | Torá con Rashí`}
        description="Escucha el libro de Devarim con el comentario de Rashí en español, organizado por parashá y por aliá en Spotify."
        canonical="/rashi"
      />

      {/* Hero */}
      <section className="superficie-oscura relative pt-36 pb-20 md:pt-40 md:pb-24 bg-charcoal text-warmwhite overflow-hidden flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0">
          <img
            src="/vissual-assets/images/clouds_golden_sky.webp"
            alt="Cielo dorado sobre la lectura de Devarim"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy/65 to-navy/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="inline-block text-rotulo font-bold uppercase tracking-rotulo text-oro">
            Devarim · Serie de audio en Spotify
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.98] text-warmwhite">
            Torá con Rashí
          </h1>
          <p className="text-sm sm:text-base text-warmwhite/85 font-light max-w-2xl mx-auto leading-relaxed">
            Escucha el texto de la Torá junto al comentario clásico de Rabí Shlomó Itzjaki, por parashá y por aliá.
          </p>
        </div>
      </section>

      {/* Main Audio Study Layout */}
      <section className="max-w-[1320px] w-full mx-auto px-6 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Stage: Player + Prev/Next + Quick Note */}
          <div id="rashi-player-stage" className="lg:col-span-7 space-y-8 scroll-mt-28">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <NavLink
                to="/series"
                className="inline-flex items-center gap-2 text-rotulo font-bold uppercase tracking-rotulo text-elegantgray hover:text-navy transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Volver a Series
              </NavLink>
              <NavLink
                to="/parasha-y-glosario"
                className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors"
              >
                <ScrollText className="w-3.5 h-3.5 text-oro" /> Ciclo de Parashá y Glosario
              </NavLink>
            </div>

            <NavLink to={lectura} className="enlace-editorial">Leer {currentParasha.titulo} mientras escuchas</NavLink>

            <div className="bg-white border border-navy/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-navy/10 pb-5">
                <div className="space-y-1">
                  <span className="text-rotulo uppercase tracking-rotulo font-bold text-oro block">
                    {currentParasha.referencia}
                  </span>
                  <h2 aria-live="polite" className="font-serif text-3xl sm:text-4xl text-navy leading-tight">
                    {activeTitle}
                  </h2>
                </div>
                <span
                  dir="rtl"
                  lang="he"
                  className="font-hebrew text-3xl text-navy/85 shrink-0 pt-1"
                >
                  {currentParasha.hebreo}
                </span>
              </div>

              <SpotifyEmbed id={activeEpisodeId} title={activeTitle} />

              {/* Prev / Next Aliyá Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-navy/10">
                {seqIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => selectEpisode(allAliyotIds[seqIndex - 1])}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-navy/20 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:border-gold hover:text-oro transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Aliá anterior
                  </button>
                ) : (
                  <span />
                )}

                {seqIndex >= 0 && seqIndex < allAliyotIds.length - 1 && (
                  <button
                    type="button"
                    onClick={() => selectEpisode(allAliyotIds[seqIndex + 1])}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy text-warmwhite text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                  >
                    Siguiente aliá <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Note to Cloud-Synced Mi Cuaderno */}
            <form
              onSubmit={(e) => void handleSaveNote(e)}
              className="bg-ivory/75 border border-navy/10 rounded-3xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="rashi-quick-note"
                  className="text-rotulo uppercase tracking-rotulo font-bold text-oro flex items-center gap-1.5"
                >
                  <NotebookPen className="w-3.5 h-3.5" /> Anotar comentario de Rashí en Mi Cuaderno
                </label>
                <NavLink
                  to="/cuaderno"
                  className="text-rotulo uppercase tracking-rotulo font-semibold text-navy/70 hover:text-oro transition-colors"
                >
                  Abrir cuaderno
                </NavLink>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="rashi-quick-note"
                  type="text"
                  value={quickNote}
                  onChange={(e) => setQuickNote(e.target.value)}
                  maxLength={BLUEPRINT_LIMITS.maxNoteContentLength}
                  placeholder={`Escribe un apunte sobre ${currentParasha.titulo}...`}
                  className="flex-grow px-4 py-3 bg-warmwhite border border-navy/15 rounded-xl text-sm text-navy placeholder:text-elegantgray/70 focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  disabled={!quickNote.trim()}
                  className="px-6 py-3 bg-navy text-warmwhite text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
                >
                  Guardar apunte
                </button>
              </div>
              {noteSaved && (
                <p role="status" className="text-xs font-medium text-navy/80">
                  Apunte guardado en Mi Cuaderno.
                </p>
              )}
            </form>
          </div>

          {/* Right Rail: Parashá Selector + Aliyot List */}
          <aside className="lg:col-span-5 bg-ivory/75 border border-navy/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2.5">
              <label
                htmlFor="parasha-select"
                className="text-rotulo uppercase tracking-rotulo font-bold text-oro block"
              >
                Elegir parashá de Devarim
              </label>
              <select
                id="parasha-select"
                value={currentParasha.titulo}
                onChange={(e) => {
                  const next = parashot[e.target.selectedIndex];
                  if (next) selectEpisode(next.ids[0], true);
                }}
                className="w-full px-4 py-3 bg-warmwhite border border-navy/20 rounded-xl font-serif text-xl text-navy focus:outline-none focus:border-gold cursor-pointer"
              >
                {parashot.map((p) => (
                  <option key={p.titulo} value={p.titulo}>
                    {p.titulo} ({p.referencia})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              {parashot.map((p) => {
                const active = p.titulo === currentParasha.titulo;
                return (
                  <button
                    type="button"
                    key={p.titulo}
                    onClick={() => selectEpisode(p.ids[0], true)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-rotulo uppercase tracking-rotulo font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-navy text-warmwhite border-navy'
                        : 'bg-warmwhite text-navy/75 border-navy/15 hover:border-gold'
                    }`}
                  >
                    {p.titulo}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-2 border-t border-navy/10">
              <span className="text-rotulo uppercase tracking-rotulo font-bold text-elegantgray block mb-3">
                Aliyot disponibles ({currentParasha.ids.length})
              </span>
              {currentParasha.ids.map((epId, idx) => {
                const isSelected = epId === activeEpisodeId;
                const isComplete = idx === 7;
                return (
                  <button
                    type="button"
                    key={epId}
                    aria-pressed={isSelected}
                    onClick={() => selectEpisode(epId, true)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-navy text-warmwhite border-navy shadow-md'
                        : 'bg-warmwhite border-navy/10 text-navy hover:border-gold/50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono tabular-nums shrink-0 ${
                          isSelected
                            ? 'bg-gold/20 text-oro font-bold'
                            : 'bg-ivory text-navy/75'
                        }`}
                      >
                        {isComplete ? <Headphones className="w-3.5 h-3.5" /> : `0${idx + 1}`}
                      </span>
                      <span className="font-medium text-sm truncate">
                        {RASHI_ALIYAH_NAMES[idx]}
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-oro shrink-0" />}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
