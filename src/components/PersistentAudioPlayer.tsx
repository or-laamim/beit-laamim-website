import {useState,useEffect} from 'react'
import {idSpotify} from '../utils/audio'
import {
  ChevronDown,
  ChevronUp,
  Columns2,
  ExternalLink,
  Headphones,
  Play,
  X,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useMediaPlayer } from '../contexts/MediaPlayerContext';
import { extractYouTubeId } from '../utils/catalog';

export default function PersistentAudioPlayer() {
  const {
    activeShiur,
    sourceMode,
    isExpanded,
    closeMiniPlayer,
    toggleExpanded,
    setSourceMode,
  } = useMediaPlayer();

  const location = useLocation();

  const [alt,cambiar]=useState(false)
  useEffect(()=>{cambiar(false)},[activeShiur?.slug,sourceMode])
  if (!activeShiur) return null;

  // Avoid double audio when viewing the exact same shiur inside Split-Screen Reader
  const params = new URLSearchParams(location.search);
  const isSameInSplitScreen =
    location.pathname === `/lector/${activeShiur.slug}` && params.get('vista') === 'dividida';
  if (isSameInSplitScreen||location.pathname==='/rashi') return null;

  const podcastId = extractYouTubeId(activeShiur.podcast_youtube_url);
  const videoId = extractYouTubeId(activeShiur.youtube_url);
  const embedId = sourceMode === 'podcast' ? podcastId || videoId : videoId || podcastId;

  const spotify=sourceMode==='podcast'&&idSpotify(activeShiur.spotify_url)
  if (!embedId) return null;

  return (
    <aside
      data-expanded={isExpanded} aria-label="Minirreproductor de estudio persistente" data-audio="beit"
      className="fixed bottom-0 inset-x-0 z-50 bg-navy/98 text-warmwhite border-t border-gold/30 backdrop-blur-md shadow-2xl"
    >
      {/* Keep iframe mounted while toggling drawer height so playback never drops */}
      <div
        inert={!isExpanded} className={`max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 transition duration-300 overflow-hidden ${
          isExpanded ? 'max-h-[260px] pt-3 pb-2 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-full max-w-[370px] sm:w-[320px] aspect-video rounded-xl overflow-hidden bg-charcoal border border-white/15 shrink-0">
            {spotify&&!alt?<iframe key={spotify} title={'Spotify · '+activeShiur.title}
              src={'https://open.spotify.com/embed/episode/'+spotify+'?theme=0'}
              width="100%" height="152" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" onError={()=>cambiar(true)}/>:
             <iframe
              key={embedId}
              src={`https://www.youtube-nocookie.com/embed/${embedId}?rel=0&playsinline=1`}
              title={`${activeShiur.title} — Minirreproductor`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />}
          </div>

          <div className="hidden sm:flex flex-col gap-2 min-w-0">
            <span className="text-rotulo uppercase tracking-rotulo text-oro font-bold">
              {spotify&&!alt?"Spotify":"YouTube"} · {activeShiur.category}
            </span>
            <p className="font-serif text-xl text-warmwhite leading-snug line-clamp-2">
              {activeShiur.title}
            </p>
            <p className="text-xs text-warmwhite/70 font-light line-clamp-2 max-w-xl">
              Puedes navegar por la Biblioteca, el Glosario, tu Cuaderno o el Lector sin interrumpir
              el audio del estudio.
            </p>
            {podcastId && videoId && (
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSourceMode('podcast')}
                  className={`px-3 py-1 text-rotulo font-bold uppercase tracking-rotulo rounded border cursor-pointer transition-colors ${
                    sourceMode === 'podcast'
                      ? 'bg-gold text-navy border-gold'
                      : 'border-white/20 text-warmwhite/80 hover:border-gold'
                  }`}
                >
                  Audio Podcast
                </button>
                <button
                  type="button"
                  onClick={() => setSourceMode('video')}
                  className={`px-3 py-1 text-rotulo font-bold uppercase tracking-rotulo rounded border cursor-pointer transition-colors ${
                    sourceMode === 'video'
                      ? 'bg-gold text-navy border-gold'
                      : 'border-white/20 text-warmwhite/80 hover:border-gold'
                  }`}
                >
                  Video Shiur
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact Control Strip */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-gold/20 text-oro flex items-center justify-center shrink-0">
            {sourceMode === 'podcast' ? (
              <Headphones className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 fill-gold" />
            )}
          </div>
          <div className="min-w-0">
            <NavLink
              to={`/shiur/${activeShiur.slug}`}
              className="font-serif text-base sm:text-lg text-warmwhite hover:text-oro transition-colors truncate block"
            >
              {activeShiur.title}
            </NavLink>
            <span className="text-rotulo uppercase tracking-rotulo text-sand/85 block truncate">
              {sourceMode === 'podcast' ? 'Podcast activo' : 'Video activo'} · {activeShiur.duration}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <NavLink
            to={`/lector/${activeShiur.slug}?vista=dividida&medio=${sourceMode}`}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-warmwhite/10 hover:bg-gold hover:text-navy text-warmwhite rounded text-rotulo font-bold uppercase tracking-rotulo transition-colors"
          >
            <Columns2 className="w-3.5 h-3.5" /> Pantalla dividida
          </NavLink>

          {spotify&&<button className="text-xs px-2 min-h-10 border border-white/30 rounded-lg" onClick={()=>cambiar(!alt)}>{alt?'Spotify':'YouTube'}</button>}
          {activeShiur.spotify_url && (
            <a
              href={activeShiur.spotify_url}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 border border-white/20 text-warmwhite/85 hover:border-gold hover:text-oro rounded text-rotulo font-bold uppercase tracking-rotulo transition-colors"
            >
              Spotify <ExternalLink className="w-3 h-3" />
            </a>
          )}

          <button
            type="button"
            onClick={toggleExpanded}
            aria-label={isExpanded ? 'Minimizar reproductor' : 'Expandir reproductor'}
            className="p-2 rounded hover:bg-white/10 text-warmwhite/85 hover:text-oro transition-colors cursor-pointer"
          >
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={closeMiniPlayer}
            aria-label="Cerrar reproductor"
            className="p-2 rounded hover:bg-white/10 text-warmwhite/85 hover:text-oro transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
