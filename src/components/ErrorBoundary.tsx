import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public declare props: Readonly<Props>;
  public state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Ha ocurrido un error inesperado.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Beit LaAmim ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage =
        'Ocurrió un inconveniente al cargar tu espacio de estudio. Puedes recargar la página para continuar.';
      if (this.state.message.includes('permission-denied') || this.state.message.includes('Missing or insufficient permissions')) {
        friendlyMessage =
          'No fue posible sincronizar tus datos con tu cuenta en este momento. Verifica tu sesión e intenta nuevamente.';
      } else if (this.state.message.includes('Quota exceeded')) {
        friendlyMessage =
          'Se alcanzó temporalmente el límite diario de sincronización en la nube. Tu estudio sigue disponible en este dispositivo.';
      }

      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-warmwhite text-navy px-6 py-24 text-center">
          <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro mb-4">
            Beit LaAmim
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-navy mb-4">
            Pausa técnica en el Beit Midrash
          </h1>
          <p className="text-elegantgray font-light max-w-md leading-relaxed mb-8">
            {friendlyMessage}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-navy text-warmwhite px-8 py-4 text-rotulo font-bold uppercase tracking-rotulo hover:bg-gold hover:text-navy transition-colors cursor-pointer"
          >
            Recargar plataforma
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
