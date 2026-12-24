import test from 'node:test';
import assert from 'node:assert/strict';
import { HEBREW_GLOSSARY_DATA } from '../data.ts';
import { buildGlossaryIndex, segmentTextWithGlossary } from './glossaryMatcher.ts';

test('buildGlossaryIndex and segmentTextWithGlossary match Hebrew terms with accent tolerance', () => {
  const index = buildGlossaryIndex(HEBREW_GLOSSARY_DATA);
  const text = 'En el Beit Midrash estudiamos la Tora y la Mishna con kavana y respeto por la halaja.';
  const segments = segmentTextWithGlossary(text, index);

  const matchedIds = segments.filter((s) => s.term).map((s) => s.term?.id);
  assert.ok(matchedIds.includes('beit-midrash'));
  assert.ok(matchedIds.includes('tora'));
  assert.ok(matchedIds.includes('mishna'));
  assert.ok(matchedIds.includes('kavana'));
  // Ensure reconstructed string equals original text byte-for-byte
  assert.equal(segments.map((s) => s.text).join(''), text);
});

test('segmentTextWithGlossary avoids partial-word false positives and prefers multi-word matches', () => {
  const index = buildGlossaryIndex(HEBREW_GLOSSARY_DATA);
  const text = 'La historia de la Torá Oral es distinta a la oratoria o la restauración.';
  const segments = segmentTextWithGlossary(text, index);

  const matched = segments.filter((s) => s.term);
  assert.equal(matched.length, 1);
  assert.equal(matched[0].text, 'Torá Oral');
  assert.equal(segments.map((s) => s.text).join(''), text);
});

test('segmentTextWithGlossary links each glossary term at most once per paragraph by default', () => {
  const index = buildGlossaryIndex(HEBREW_GLOSSARY_DATA);
  const text = 'El Talmud dialoga con la Mishná; así el Talmud desarrolla cada argumento.';
  const segments = segmentTextWithGlossary(text, index);

  const talmudMatches = segments.filter((s) => s.term?.id === 'talmud');
  assert.equal(talmudMatches.length, 1);
});
