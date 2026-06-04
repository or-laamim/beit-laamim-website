import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  type?: string;
  image?: string;
  schema?: string;
}

export function SEO({
  title,
  description = "Shiurim, series, biblioteca y materiales formativos para profundizar en Torá, tradición judía y pensamiento rabínico con una línea sobria, clara y responsable.",
  canonical,
  type = "website",
  image = "/vissual-assets/beit_laamim_logo_azul_transparente_clean.png",
  schema
}: SEOProps) {
  const fullTitle = title ? `${title} | Beit LaAmim` : 'Beit LaAmim — Beit Midrash Digital';
  const url = canonical ? `https://beitlaamim.org${canonical}` : 'https://beitlaamim.org';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      
      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={url} />}
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Beit LaAmim" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {schema}
        </script>
      )}
    </Helmet>
  );
}
