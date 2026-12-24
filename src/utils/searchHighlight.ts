export interface HighlightRange {
  start: number;
  end: number;
}

export interface HighlightSegment {
  text: string;
  match: boolean;
  matchIndex: number;
}

/**
 * Strips combining diacritical marks (Spanish accents, Hebrew niqqud) while
 * building a 1:1 mapping from each normalized character back to its original
 * UTF-16 code unit index in the source string.
 */
function normalizeWithIndexMap(input: string): { normalized: string; indexMap: number[] } {
  const chars: string[] = [];
  const indexMap: number[] = [];

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const decomposed = ch.normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7]/g, '');
    if (!decomposed) continue;
    const lowered = decomposed.toLowerCase();
    for (let j = 0; j < lowered.length; j += 1) {
      chars.push(lowered[j]);
      indexMap.push(i);
    }
  }

  return { normalized: chars.join(''), indexMap };
}

/**
 * Normalizes a search query consistently with normalizeWithIndexMap so accents,
 * Hebrew vocalization marks, case, and extra whitespace do not block matches.
 */
export function normalizeSearchQuery(query: string): string {
  return query
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0591-\u05c7]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

/**
 * Finds all non-overlapping accent- and case-insensitive character ranges of
 * `query` inside `text`, returning exact UTF-16 [start, end) offsets in `text`.
 */
export function findHighlightRanges(text: string, query: string): HighlightRange[] {
  const cleanQuery = normalizeSearchQuery(query);
  if (!cleanQuery || !text) return [];

  const { normalized, indexMap } = normalizeWithIndexMap(text);
  if (!normalized) return [];

  const ranges: HighlightRange[] = [];
  let searchFrom = 0;

  while (searchFrom <= normalized.length - cleanQuery.length) {
    const foundAt = normalized.indexOf(cleanQuery, searchFrom);
    if (foundAt === -1) break;

    const origStart = indexMap[foundAt];
    const lastNormIdx = foundAt + cleanQuery.length - 1;
    let origEnd = indexMap[lastNormIdx] + 1;

    // Include any trailing combining marks attached to the last matched character
    while (
      origEnd < text.length &&
      /[\u0300-\u036f\u0591-\u05c7]/.test(text[origEnd])
    ) {
      origEnd += 1;
    }

    ranges.push({ start: origStart, end: origEnd });
    searchFrom = foundAt + cleanQuery.length;
  }

  return ranges;
}

/**
 * Splits `text` into ordered plain and matched segments for safe React rendering
 * with `<mark>` elements (zero raw HTML injection).
 */
export function splitTextWithHighlights(text: string, query: string): HighlightSegment[] {
  if (!text) return [];
  const ranges = findHighlightRanges(text, query);
  if (ranges.length === 0) {
    return [{ text, match: false, matchIndex: -1 }];
  }

  const segments: HighlightSegment[] = [];
  let cursor = 0;

  ranges.forEach((range, idx) => {
    if (range.start > cursor) {
      segments.push({
        text: text.slice(cursor, range.start),
        match: false,
        matchIndex: -1,
      });
    }
    segments.push({
      text: text.slice(range.start, range.end),
      match: true,
      matchIndex: idx,
    });
    cursor = range.end;
  });

  if (cursor < text.length) {
    segments.push({
      text: text.slice(cursor),
      match: false,
      matchIndex: -1,
    });
  }

  return segments;
}

/**
 * Counts accent- and case-insensitive occurrences of `query` inside `text`.
 */
export function countOccurrences(text: string, query: string): number {
  return findHighlightRanges(text, query).length;
}

/**
 * Extracts up to `maxSnippets` clean context excerpts around occurrences of
 * `query` inside a longer text block (such as an indexed PDF folio page).
 */
export function extractMatchSnippets(
  rawText: string,
  query: string,
  maxSnippets = 3,
  radius = 64
): string[] {
  const cleanText = rawText.replace(/\s+/g, ' ').trim();
  if (!cleanText) return [];
  const ranges = findHighlightRanges(cleanText, query);
  if (ranges.length === 0) return [];

  const snippets: string[] = [];
  let lastWindowEnd = -1;

  for (const range of ranges) {
    if (snippets.length >= maxSnippets) break;
    // Skip matches already visible inside the previous snippet window
    if (range.start < lastWindowEnd) continue;

    let start = Math.max(0, range.start - radius);
    let end = Math.min(cleanText.length, range.end + radius + 24);

    // Snap boundaries gently to word edges when possible
    if (start > 0) {
      const spaceForward = cleanText.indexOf(' ', start);
      if (spaceForward !== -1 && spaceForward < range.start - 4) {
        start = spaceForward + 1;
      }
    }
    if (end < cleanText.length) {
      const spaceBack = cleanText.lastIndexOf(' ', end);
      if (spaceBack > range.end + 4) {
        end = spaceBack;
      }
    }

    const prefix = start > 0 ? '…' : '';
    const suffix = end < cleanText.length ? '…' : '';
    snippets.push(`${prefix}${cleanText.slice(start, end).trim()}${suffix}`);
    lastWindowEnd = end;
  }

  return snippets;
}
