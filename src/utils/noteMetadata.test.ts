import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNotebookMarkdownExport,
  formatAnchorLabel,
  getNoteTargetUrl,
  parseStructuredNote,
  serializeStructuredNote,
} from './noteMetadata.ts';

test('serializeStructuredNote & parseStructuredNote round-trip page anchor, tags, and quote', () => {
  const raw = serializeStructuredNote({
    body: 'Comparar con la fuente del Midrash Rut Rabá.',
    quote: 'No me pidas que te deje ni que me aparte de ti.',
    tags: ['Fuente', 'Destacado', ' fuente ', '#Parashá'],
    anchor: {
      page: 14,
      chapter: 'I. Los pilpulim del pago completo',
      mode: 'pdf',
    },
  });

  const parsed = parseStructuredNote(raw);
  assert.equal(parsed.body, 'Comparar con la fuente del Midrash Rut Rabá.');
  assert.equal(parsed.quote, 'No me pidas que te deje ni que me aparte de ti.');
  assert.deepEqual(parsed.tags, ['Fuente', 'Destacado', 'Parashá']);
  assert.equal(parsed.anchor?.page, 14);
  assert.equal(parsed.anchor?.chapter, 'I. Los pilpulim del pago completo');
  assert.equal(parsed.isHighlight, true);
  assert.equal(formatAnchorLabel(parsed.anchor), 'p. 14 · I. Los pilpulim del pago completo');
  assert.equal(getNoteTargetUrl('de-moav-al-mashiaj', parsed.anchor), '/lector/de-moav-al-mashiaj?pagina=14');
});

test('parseStructuredNote preserves plain legacy notes seamlessly', () => {
  const parsed = parseStructuredNote('Una nota sencilla escrita anteriormente.');
  assert.equal(parsed.body, 'Una nota sencilla escrita anteriormente.');
  assert.deepEqual(parsed.tags, []);
  assert.equal(parsed.anchor, undefined);
  assert.equal(parsed.isHighlight, false);
});

test('serializeStructuredNote enforces maxNoteContentLength (4000 chars)', () => {
  const hugeBody = 'a'.repeat(5000);
  const raw = serializeStructuredNote({
    body: hugeBody,
    tags: ['Reflexión'],
    anchor: { page: 5 },
  });
  assert.ok(raw.length <= 4000);
  const parsed = parseStructuredNote(raw);
  assert.equal(parsed.anchor?.page, 5);
  assert.deepEqual(parsed.tags, ['Reflexión']);
});

test('buildNotebookMarkdownExport produces structured Spanish Markdown with highlights and bookmarks', () => {
  const content = serializeStructuredNote({
    body: 'Clave sobre la Torá Oral.',
    quote: 'La Torá no está en los cielos.',
    tags: ['Destacado', 'Fuente'],
    anchor: { section: '01. Autoridad del Beit Midrash', mode: 'guide' },
  });
  const md = buildNotebookMarkdownExport({
    studentName: 'Ana',
    notes: [
      {
        id: 'n1',
        shiurSlug: 'es-yeshua-el-mesias-david-tora-oral',
        shiurTitle: 'Sin Torá Oral no hay corona',
        content,
        createdAtMs: 1700000000000,
        updatedAtMs: 1700000000000,
      },
    ],
    bookmarks: [
      {
        shiurSlug: 'de-moav-al-mashiaj',
        title: 'De Moav al Mashíaj',
        category: 'Festividades',
        createdAtMs: 1700000000000,
      },
    ],
    checkpoints: [],
    exportedAt: new Date(2026, 11, 21),
  });

  assert.ok(md.includes('# Mi Cuaderno de Estudio — Beit LaAmim'));
  assert.ok(md.includes('**Estudiante:** Ana'));
  assert.ok(md.includes('> «La Torá no está en los cielos.»'));
  assert.ok(md.includes('#Destacado #Fuente'));
  assert.ok(md.includes('01. Autoridad del Beit Midrash'));
  assert.ok(md.includes('De Moav al Mashíaj'));
});
