import type { HebrewGlossaryTerm } from '../data.ts';

export interface GlossaryTextSegment {
  text: string;
  term?: HebrewGlossaryTerm;
}

interface CompiledGlossaryEntry {
  normalized: string;
  term: HebrewGlossaryTerm;
}

const COMBINING_MARKS = /[\u0300-\u036f\u0591-\u05c7]/g;
const WORD_CHAR_RE = /[\p{L}\p{N}]/u;

function normalizeFoldedWithMap(text: string): { folded: string; map: number[] } {
  let folded = '';
  const map: number[] = [];

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const decomp = ch.normalize('NFD').replace(COMBINING_MARKS, '').toLowerCase();
    for (let k = 0; k < decomp.length; k += 1) {
      folded += decomp[k];
      map.push(i);
    }
  }
  return { folded, map };
}

function normalizeTermKey(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts searchable aliases for each Hebrew glossary entry (main transliteration,
 * parenthetical alternate forms, and plural/common Spanish variants where clear).
 */
export function buildGlossaryIndex(terms: HebrewGlossaryTerm[]): CompiledGlossaryEntry[] {
  const seen = new Map<string, HebrewGlossaryTerm>();

  for (const term of terms) {
    const base = term.transliteration;
    const candidates: string[] = [];

    // Strip parenthetical note, e.g. "Parashá (Parashat HaShavúa)" -> ["Parashá", "Parashat HaShavúa"]
    const parenMatch = base.match(/^([^(]+?)\s*\(([^)]+)\)$/);
    if (parenMatch) {
      candidates.push(parenMatch[1].trim(), parenMatch[2].trim());
    } else {
      candidates.push(base.trim());
    }

    // Add natural Hebrew/Spanish plural forms for common terms
    const idVariants: Record<string, string[]> = {
      tora: ['Torá Oral', 'Torá Escrita'],
      'tora-shebeal-pe': ['Torá Oral'],
      parasha: ['Parashot', 'Parashat'],
      mitzva: ['Mitzvot'],
      beraja: ['Berajot'],
      tefila: ['Tefilot'],
      mida: ['Midot'],
      halaja: ['Halajot'],
      midrash: ['Midrashim'],
      shabat: ['Shabbat'],
      meguila: ['Meguilat', 'Meguilot'],
      kedusha: ['Kedoshim'],
      tana: ['Tanaím'],
    };

    if (idVariants[term.id]) {
      candidates.push(...idVariants[term.id]);
    }

    for (const candidate of candidates) {
      const normalized = normalizeTermKey(candidate);
      if (normalized.length < 4) continue;
      if (!seen.has(normalized)) {
        seen.set(normalized, term);
      }
    }
  }

  // Sort longest first so multi-word phrases like "Beit Midrash" or "Torá Oral" win over shorter terms
  return Array.from(seen.entries())
    .map(([normalized, term]) => ({ normalized, term }))
    .sort((a, b) => b.normalized.length - a.normalized.length);
}

function isWordBoundary(folded: string, start: number, end: number): boolean {
  const before = start > 0 ? folded[start - 1] : '';
  const after = end < folded.length ? folded[end] : '';
  const leftOk = !before || !WORD_CHAR_RE.test(before);
  const rightOk = !after || !WORD_CHAR_RE.test(after);
  return leftOk && rightOk;
}

/**
 * Splits a Spanish/Hebrew study guide paragraph into plain segments and interactive
 * glossary term matches. Each term is linked at most once per paragraph by default
 * (keeping reading serene and avoiding visual clutter).
 */
export function segmentTextWithGlossary(
  text: string,
  index: CompiledGlossaryEntry[],
  options?: { maxPerTerm?: number }
): GlossaryTextSegment[] {
  if (!text || index.length === 0) return [{ text }];

  const maxPerTerm = options?.maxPerTerm ?? 1;
  const { folded, map } = normalizeFoldedWithMap(text);
  const rawMatches: Array<{ start: number; end: number; term: HebrewGlossaryTerm }> = [];

  for (const entry of index) {
    let from = 0;
    while (from <= folded.length - entry.normalized.length) {
      const idx = folded.indexOf(entry.normalized, from);
      if (idx === -1) break;
      const end = idx + entry.normalized.length;
      if (isWordBoundary(folded, idx, end)) {
        const origStart = map[idx];
        const origEnd = end < map.length ? map[end] : text.length;
        rawMatches.push({ start: origStart, end: origEnd, term: entry.term });
      }
      from = idx + entry.normalized.length;
    }
  }

  if (rawMatches.length === 0) return [{ text }];

  // Sort by start offset asc, then longer match first
  rawMatches.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));

  const accepted: Array<{ start: number; end: number; term: HebrewGlossaryTerm }> = [];
  const counts = new Map<string, number>();
  let cursor = 0;

  for (const match of rawMatches) {
    if (match.start < cursor) continue;
    const used = counts.get(match.term.id) || 0;
    if (used >= maxPerTerm) continue;
    accepted.push(match);
    counts.set(match.term.id, used + 1);
    cursor = match.end;
  }

  if (accepted.length === 0) return [{ text }];

  const segments: GlossaryTextSegment[] = [];
  let pos = 0;
  for (const m of accepted) {
    if (m.start > pos) {
      segments.push({ text: text.slice(pos, m.start) });
    }
    segments.push({ text: text.slice(m.start, m.end), term: m.term });
    pos = m.end;
  }
  if (pos < text.length) {
    segments.push({ text: text.slice(pos) });
  }

  return segments;
}
