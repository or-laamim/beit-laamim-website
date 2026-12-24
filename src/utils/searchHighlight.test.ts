import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countOccurrences,
  extractMatchSnippets,
  findHighlightRanges,
  normalizeSearchQuery,
  splitTextWithHighlights,
} from './searchHighlight.ts';
import {
  FOLIO_CHAPTERS,
  getActiveChapter,
  getSidurChapters,
  originales,
} from './folios.ts';

test('normalizeSearchQuery strips Spanish accents, Hebrew niqqud, and collapses spaces', () => {
  assert.equal(normalizeSearchQuery('  Torá   Oral '), 'tora oral');
  assert.equal(normalizeSearchQuery('Mashíaj'), 'mashiaj');
  assert.equal(normalizeSearchQuery('יְשַׁלֵּם'), 'ישלם');
});

test('findHighlightRanges matches accent-insensitively and preserves exact original character spans', () => {
  const text = 'La Torá Oral sostiene la legitimidad del Mashíaj y de la Torá Escrita.';
  const toraRanges = findHighlightRanges(text, 'tora');
  assert.equal(toraRanges.length, 2);
  assert.equal(text.slice(toraRanges[0].start, toraRanges[0].end), 'Torá');
  assert.equal(text.slice(toraRanges[1].start, toraRanges[1].end), 'Torá');

  const mashiajRanges = findHighlightRanges(text, 'MASHIAJ');
  assert.equal(mashiajRanges.length, 1);
  assert.equal(text.slice(mashiajRanges[0].start, mashiajRanges[0].end), 'Mashíaj');
});

test('findHighlightRanges matches vocalized Hebrew text when searching without niqqud', () => {
  const hebrew = 'לְקַיֵּם אֶת הַתּוֹרָה וְלֹא לְבַטֵּל';
  const ranges = findHighlightRanges(hebrew, 'לקים');
  assert.equal(ranges.length, 1);
  assert.equal(hebrew.slice(ranges[0].start, ranges[0].end), 'לְקַיֵּם');
});

test('splitTextWithHighlights reconstructs exact source string and marks every occurrence', () => {
  const source = 'En Shavuot leemos Meguilat Rut, pues Rut muestra entrega voluntaria.';
  const segments = splitTextWithHighlights(source, 'rut');
  const reconstructed = segments.map((s) => s.text).join('');
  assert.equal(reconstructed, source);
  const matches = segments.filter((s) => s.match);
  assert.equal(matches.length, 2);
  assert.equal(matches[0].matchIndex, 0);
  assert.equal(matches[1].matchIndex, 1);
  assert.equal(countOccurrences(source, 'rut'), 2);
});

test('extractMatchSnippets returns non-redundant focused excerpts around matches', () => {
  const longText =
    'Introducción al estudio de Shavuot. '.repeat(6) +
    'Boaz recibe a Rut en el campo con gran bondad. ' +
    'Luego continúa la explicación halájica del texto. '.repeat(6) +
    'En el portón Boaz convoca a los ancianos de Belén.';
  const snippets = extractMatchSnippets(longText, 'boaz', 3, 40);
  assert.equal(snippets.length, 2);
  assert.ok(snippets[0].includes('Boaz'));
  assert.ok(snippets[1].includes('Boaz'));
});

test('FOLIO_CHAPTERS are sorted ascending within valid page bounds for every indexed cuaderno', () => {
  for (const [docKey, totalPages] of Object.entries(originales)) {
    const chapters = FOLIO_CHAPTERS[docKey];
    assert.ok(chapters && chapters.length >= 10, `${docKey} should define structured chapters`);
    let prevPage = 0;
    for (const ch of chapters) {
      assert.ok(ch.page >= 1 && ch.page <= totalPages, `${docKey} chapter ${ch.id} page in bounds`);
      assert.ok(ch.page > prevPage, `${docKey} chapters must be strictly ascending`);
      prevPage = ch.page;
    }
  }
});

test('getActiveChapter resolves the active chapter accurately for single and double spreads', () => {
  const chapters = FOLIO_CHAPTERS['de-moav-al-mashiaj'];
  assert.equal(getActiveChapter(chapters, [1])?.id, 'portada');
  assert.equal(getActiveChapter(chapters, [6, 7])?.id, 'intro');
  assert.equal(getActiveChapter(chapters, [14, 15])?.id, 'sec-1');
  assert.equal(getActiveChapter(chapters, [34, 35])?.id, 'sec-4');
  assert.equal(getActiveChapter(chapters, [58, 59])?.id, 'glosario');
});

test('getSidurChapters maps every RTL Sidur spread to its odd-numbered Hebrew starting page', () => {
  const btChapters = getSidurChapters('beit-tefila');
  assert.equal(btChapters.length, 6);
  assert.equal(btChapters[0].page, 1);
  assert.equal(btChapters[3].title, 'Mishná Peá');
  assert.equal(btChapters[3].page, 7);

  const mhChapters = getSidurChapters('menujat-habrit');
  assert.equal(mhChapters.length, 5);
  assert.equal(mhChapters[4].page, 9);
});
