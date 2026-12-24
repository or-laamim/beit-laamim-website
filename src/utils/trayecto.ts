import { LEARNING_PATHS } from '../data.ts';

export function trayecto(slug: string, q: URLSearchParams) {
  const ruta = LEARNING_PATHS.find(
    (p) =>
      p.slug === q.get('ruta') &&
      p.modules.some((m) => m.readerSlug === slug || m.shiurSlug === slug)
  );
  const i = ruta?.modules.findIndex((m) => m.readerSlug === slug || m.shiurSlug === slug) ?? -1;
  const origen = ruta ? `?ruta=${ruta.slug}` : '';
  const medio = q.get('medio') === 'podcast' ? 'medio=podcast' : '';
  const acceso = `/shiur/${slug}${origen}${medio ? (origen ? '&' : '?') + medio : ''}`;
  const siguiente = ruta && i >= 0 ? ruta.modules[i + 1] : undefined;
  const lectura = `/lector/${slug}?desde=clase${ruta ? `&ruta=${ruta.slug}` : ''}${medio ? `&${medio}` : ''}`;
  const volver = ruta && i >= 0 ? `/rutas/${ruta.slug}#${ruta.modules[i].id}` : '/series';
  const clase = q.get('desde') === 'clase';

  return {
    ruta,
    i,
    acceso,
    lectura,
    volver,
    siguiente,
    retorno: q.get('desde')==='cuaderno'?'/cuaderno':clase
      ? acceso
      : ruta
        ? volver
        : q.get('desde') === 'series'
          ? '/series'
          : '/biblioteca',
    etiqueta: q.get('desde')==='cuaderno'?'Mi cuaderno':clase
      ? 'Volver al estudio'
      : ruta
        ? 'Volver a la ruta'
        : q.get('desde') === 'series'
          ? 'Estudiar'
          : 'Biblioteca',
  };
}
