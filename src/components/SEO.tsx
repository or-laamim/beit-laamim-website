import { SITIO } from '../utils/sitio';
import { Helmet } from 'react-helmet-async';

export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  type?: string;
  image?: string;
  robots?: string;
  schema?: string | string[];
}

export function SEO({
  title,
  description = 'La tradición judía estudiada y comprendida. Shiurim, series, rutas de aprendizaje y biblioteca digital de Or LaAmim basados en fuentes clásicas.',
  canonical,
  type = 'website',
  image = '/vissual-assets/images/architecture_tree_shadows.webp',
  robots = 'index, follow',
  schema,
}: SEOProps) {
  const fullTitle = title ? `${title} | Beit LaAmim` : 'Beit LaAmim — Beit Midrash Digital';
  const baseOrigin = SITIO;
  const url = canonical ? `${baseOrigin}${canonical}` : baseOrigin;
  const absoluteImage = image.startsWith('http') ? image : `${baseOrigin}${image}`;
  const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [];

  return (
    <Helmet>
      <html lang="es" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />

      {canonical && <link rel="canonical" href={url} />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Beit LaAmim" />
      <meta property="og:locale" content="es_MX" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      {/* Structured Data (JSON-LD) */}
      {schemas.map((item, index) => (
        <script key={index} type="application/ld+json">
          {item}
        </script>
      ))}
    </Helmet>
  );
}
