import { useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'footer' | 'mobile';
}

export function PWAInstallButton({ variant = 'footer' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const baseClass =
    variant === 'mobile'
      ? 'w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border border-navy/15 text-navy hover:border-gold hover:text-oro transition-colors'
      : 'inline-flex items-center gap-2 px-4 py-2.5 border border-ivory/20 text-ivory/80 hover:border-gold hover:text-oro transition-colors text-rotulo tracking-rotulo uppercase font-medium';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={baseClass}>
        <Download className="w-3.5 h-3.5" />
        <span>Instalar aplicación</span>
      </button>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setShowIOSGuide(true)} className={baseClass}>
        <Download className="w-3.5 h-3.5" />
        <span>Instalar en iPhone / iPad</span>
      </button>

      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-navy/60 backdrop-blur-sm p-6"
        >
          <div className="w-full max-w-md rounded-3xl bg-warmwhite text-navy p-8 shadow-2xl border border-navy/10 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <h3 id="ios-install-title" className="font-serif text-3xl text-navy">
                Instalar Beit LaAmim
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Cerrar instrucciones"
                className="p-2 rounded-full hover:bg-navy/5 text-navy/75 hover:text-navy transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-elegantgray leading-relaxed">
              Para abrir Beit LaAmim como aplicación en tu dispositivo iOS:
            </p>
            <ol className="space-y-3 text-sm text-navy/90 list-decimal list-inside">
              <li>Toca el botón <strong>Compartir</strong> en la barra inferior de Safari.</li>
              <li>Desliza hacia abajo y selecciona <strong>Agregar a inicio</strong>.</li>
              <li>Confirma tocando <strong>Agregar</strong> en la esquina superior derecha.</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-3 bg-navy text-warmwhite text-xs tracking-rotulo uppercase font-medium hover:bg-gold hover:text-navy transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(var(--barra-inferior)+1rem)] left-4 z-[110] flex items-center gap-2.5 bg-navy text-warmwhite border border-gold/40 px-4 py-2.5 rounded-xl text-xs font-medium shadow-xl"
    >
      <WifiOff className="w-4 h-4 text-oro" />
      <span>Modo sin conexión — Navegando contenido en caché</span>
    </div>
  );
}
