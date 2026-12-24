import type { HebrewGlossaryTerm, ShiurData } from '../data.ts';
import { STUDY_GUIDES_BY_SLUG } from '../studyGuides.ts';

/**
 * Strips Spanish diacritics and lowercases text for accent-insensitive search.
 */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Extracts an 11-character YouTube video ID from standard watch, embed, or youtu.be URLs.
 */
export function extractYouTubeId(url?: string): string {
  if (!url) return '';
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([0-9A-Za-z_-]{11})/);
  return match ? match[1] : '';
}

/**
 * Resolves the best available YouTube ID for a Shiur (primary video first, then YouTube podcast URL).
 */
export function getPrimaryMediaYouTubeId(shiur: Pick<ShiurData, 'youtube_url' | 'podcast_youtube_url'>): string {
  return extractYouTubeId(shiur.youtube_url) || extractYouTubeId(shiur.podcast_youtube_url);
}

/**
 * Resolves a fallback editorial artwork image based on category/series.
 */
export function getFallbackArtwork(shiur: Pick<ShiurData, 'category' | 'series' | 'path'>): string {
  if (shiur.category === 'El Rabino Galileo' || shiur.series === 'Yeshúa en lectura judía seria') {
    return '/vissual-assets/images/hebrew_text_macro.webp';
  }
  if (shiur.category === 'Festividades') {
    return '/vissual-assets/images/water_golden_reflection.webp';
  }
  if (shiur.category === 'Parashá') {
    return '/vissual-assets/images/clouds_golden_sky.webp';
  }
  if (shiur.category === 'Torá Oral' || shiur.category === 'Fundamentos') {
    return '/vissual-assets/images/study_table_books.webp';
  }
  if (shiur.path === '/biblioteca' || shiur.category === 'Liturgia' || shiur.category === 'Pensamiento judío') {
    return '/vissual-assets/images/warm_library_interior.webp';
  }
  return '/vissual-assets/images/abstract_light_blur.webp';
}

export function fuentesMiniatura(id:string,fondo:string) {
  if(!/^[a-zA-Z0-9_-]{11}$/.test(id))return [fondo]
  return [...['maxresdefault','sddefault','hqdefault','mqdefault'].map(t=>'https://i.ytimg.com/vi/'+id+'/'+t+'.jpg'),fondo]
}

export function getShiurThumbnail(shiur: Pick<ShiurData, 'youtube_url' | 'podcast_youtube_url' | 'category' | 'series' | 'path'>): {
  src: string;
  isYouTube: boolean;
  fallback: string;
} {
  const fallback = getFallbackArtwork(shiur);
  const ytId = getPrimaryMediaYouTubeId(shiur);
  if (ytId) {
    return {
      src: fuentesMiniatura(ytId,fallback)[0],
      isYouTube: true,
      fallback,
    };
  }
  return {
    src: fallback,
    isYouTube: false,
    fallback,
  };
}

export function formatStudyFormats(formats: string[]): string {
  const labelMap: Record<string, string> = {
    video: 'Video',
    podcast: 'Podcast',
    pdf: 'Material',
  };
  return formats.map((f) => labelMap[f] || f).join(' + ');
}

/**
 * Searches canonical catalog items across title, subtitle, description, series, subseries, category, and tags.
 */
export function explorar(items:ShiurData[],query:string){
  return normalizeText(query)?searchCatalog(items,query):items
}
export function searchCatalog(items: ShiurData[], query: string): ShiurData[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return [];

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    if (!item.canonical_page) return false;
    const haystack = normalizeText(
      [
        item.title,
        item.pdf_title||'',
        ...(item.sources||[]),
        item.subtitle || '',
        item.description,
        item.series,
        item.subseries || '',
        item.category,
        item.libraryCategory || '',
        item.level,
        ...(item.tags || []),
      ].join(' ')
    );
    return tokens.every((token) => haystack.includes(token));
  });
}

/**
 * Filters canonical shiurim by category/series and optional difficulty level.
 */
export function filterShiurim(
  items: ShiurData[],
  options: { category?: string; level?: string }
): ShiurData[] {
  const { category = 'Todos', level = 'Todos' } = options;
  const normCategory = normalizeText(category);
  const normLevel = normalizeText(level);

  return items.filter((item) => {
    if (!item.canonical_page) return false;

    const categoryMatch =
      !category ||
      normCategory === 'todos' ||
      normalizeText(item.category) === normCategory ||
      normalizeText(item.series) === normCategory ||
      normalizeText(item.subseries || '') === normCategory ||
      (item.tags || []).some((t) => normalizeText(t) === normCategory);

    const levelMatch = !level || normLevel === 'todos' || normalizeText(item.level) === normLevel;

    return categoryMatch && levelMatch;
  });
}

/**
 * Returns deduplicated library materials. Shared series PDFs (e.g. all 16 episodes of El Rabino Galileo)
 * collapse into a single canonical library document card.
 */
export function getUniqueLibraryDocuments(items: ShiurData[], category = 'Todos'): ShiurData[] {
  const seenKeys = new Set<string>();
  const normCat = normalizeText(category);

  const uniqueDocs: ShiurData[] = [];
  for (const item of items) {
    if (!item.canonical_page || item.material_type === 'none') continue;

    const dedupeKey =
      item.material_group_id ||
      item.pdf_url ||
      (item.material_type === 'shared_series_pdf' ? `shared:${item.series}:${item.subseries || ''}` : item.slug);

    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);
    uniqueDocs.push(item);
  }

  if (!category || normCat === 'todos') {
    return uniqueDocs;
  }

  return uniqueDocs.filter((doc) => {
    return (
      normalizeText(doc.libraryCategory || '') === normCat ||
      normalizeText(doc.category) === normCat ||
      normalizeText(doc.series) === normCat ||
      (doc.tags || []).some((t) => normalizeText(t) === normCat)
    );
  });
}

/**
 * Finds previous/next studies within the same series and up to 3 related studies.
 */
export function getAdjacentShiurim(
  items: ShiurData[],
  currentSlug: string
): {
  previous: ShiurData | null;
  next: ShiurData | null;
  related: ShiurData[];
} {
  const canonical = items.filter((s) => s.canonical_page);
  const current = canonical.find((s) => s.slug === currentSlug || s.id === currentSlug);
  if (!current) {
    return { previous: null, next: null, related: [] };
  }

  const sameSeries = canonical.filter(
    (s) => s.series === current.series && (s.subseries || '') === (current.subseries || '')
  );
  const idx = sameSeries.findIndex((s) => s.slug === current.slug);

  const previous = idx > 0 ? sameSeries[idx - 1] : null;
  const next = idx >= 0 && idx < sameSeries.length - 1 ? sameSeries[idx + 1] : null;

  const relatedCandidates = canonical.filter(
    (s) => s.slug !== current.slug && s.slug !== previous?.slug && s.slug !== next?.slug
  );

  const scored = relatedCandidates
    .map((candidate) => {
      let score = 0;
      if (candidate.series === current.series) score += 3;
      if (candidate.category === current.category) score += 2;
      const sharedTags = (candidate.tags || []).filter((t) => (current.tags || []).includes(t)).length;
      score += sharedTags;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.candidate);

  return { previous, next, related: scored };
}

/**
 * Calculates learning path completion percentage safely.
 */
export function calculatePathProgress(completedModuleIds: string[], totalModules: number): number {
  if (totalModules <= 0) return 0;
  const clamped = Math.min(Math.max(completedModuleIds.length, 0), totalModules);
  return Math.round((clamped / totalModules) * 100);
}

/**
 * Returns tailored reflection questions for any Shiur or study guide.
 */
export function getReflectionQuestions(shiur: ShiurData): string[] {
  const dedicated = STUDY_GUIDES_BY_SLUG[shiur.slug]?.reflectionQuestions;
  if (dedicated && dedicated.length > 0) {
    return dedicated;
  }
  if (shiur.reflection_questions && shiur.reflection_questions.length > 0) {
    return shiur.reflection_questions;
  }

  const primarySource = shiur.sources?.[0];
  if (shiur.category === 'El Rabino Galileo') {
    return [
      `¿Qué aspecto del contexto histórico del Segundo Templo en «${shiur.title}» transforma la lectura habitual del texto?`,
      primarySource
        ? `¿Qué luz aporta la fuente citada (${primarySource}) para comprender el lenguaje hebreo o rabínico del siglo I?`
        : '¿Qué concepto hebreo o rabínico conviene anotar en tu cuaderno para seguir investigando?',
      '¿Qué idea clave te llevas de este episodio para conectar con el resto de la serie?',
    ];
  }

  return [
    `¿Cuál es la idea central que desarrolla «${shiur.title}» y cómo se fundamenta en las fuentes?`,
    primarySource
      ? `¿Qué aporta la referencia a ${primarySource} frente a una lectura superficial del tema?`
      : '¿Qué término hebreo o principio ético de este estudio resulta más relevante para tu práctica diaria?',
    '¿Qué pregunta abierta deseas profundizar en tu cuaderno de estudio?',
  ];
}

/**
 * Accent-insensitive filter for the interactive Hebrew Glossary.
 */
export function searchGlossary(
  terms: HebrewGlossaryTerm[],
  query: string,
  category = 'Todos'
): HebrewGlossaryTerm[] {
  const normCat = normalizeText(category);
  const normQuery = normalizeText(query);
  const tokens = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];

  return terms.filter((term) => {
    const catMatch = !category || normCat === 'todos' || normalizeText(term.category) === normCat;
    if (!catMatch) return false;
    if (tokens.length === 0) return true;

    const haystack = normalizeText(
      [
        term.transliteration,
        term.hebrew,
        term.root || '',
        term.shortMeaning,
        term.definition,
        term.category,
      ].join(' ')
    );

    return tokens.every((token) => haystack.includes(token) || term.hebrew.includes(query.trim()));
  });
}
