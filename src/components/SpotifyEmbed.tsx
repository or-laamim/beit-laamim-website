import { useEffect, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { enlaceSpotify } from '../utils/audio';

/**
 * Embedded Spotify episode player with slow-load detection, retry control, and external fallback link.
 */
export default function SpotifyEmbed({
  id,
  title,
  onFail,
  compacto = false,
}: {
  id: string;
  title: string;
  onFail?: () => void;
  /** Reproductor bajo, para tenerlo a la vista mientras se lee. */
  compacto?: boolean;
}) {
  const [status, setStatus] = useState<'loading' | 'slow' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setStatus('loading');
  }, [id]);

  useEffect(() => {
    if (status !== 'loading') return;
    const timer = window.setTimeout(() => setStatus('slow'), 10000);
    return () => window.clearTimeout(timer);
  }, [status, attempt]);

  const handleError = () => {
    setStatus('error');
    onFail?.();
  };

  return (
    <div className="space-y-3" aria-label={`Spotify · ${title}`}>
      <div className="w-full rounded-2xl overflow-hidden bg-charcoal border border-navy/15 shadow-lg">
        <iframe
          key={`${id}-${attempt}`}
          src={`https://open.spotify.com/embed/episode/${id}?utm_source=generator&theme=0`}
          title={`Spotify · ${title}`}
          width="100%"
          height={compacto ? 152 : 232}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setStatus('ready')}
          onError={handleError}
          className="block w-full border-0"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-elegantgray px-1">
        <a
          href={enlaceSpotify(id)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-navy hover:text-oro font-bold uppercase tracking-rotulo text-rotulo transition-colors"
        >
          Abrir episodio en Spotify <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <div className="flex items-center gap-3">
          {status === 'loading' && (
            <span role="status" className="text-rotulo text-elegantgray">
              Cargando reproductor…
            </span>
          )}
          {(status === 'slow' || status === 'error') && (
            <button
              type="button"
              onClick={() => {
                setStatus('loading');
                setAttempt((prev) => prev + 1);
              }}
              className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-navy hover:text-oro transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Reintentar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
