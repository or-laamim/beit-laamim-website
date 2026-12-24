import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLUEPRINT_LIMITS,
  EMPTY_STUDY_STATE,
  isValidFirestoreId,
  mergeStudyStates,
  sanitizeNoteContent,
  sanitizeSlug,
  sanitizeStringList,
} from './studyValidation.ts';

test('isValidFirestoreId enforces blueprint regex and max length', () => {
  assert.equal(isValidFirestoreId('de-moav-al-mashiaj'), true);
  assert.equal(isValidFirestoreId('note_123-abc'), true);
  assert.equal(isValidFirestoreId('bad id with spaces'), false);
  assert.equal(isValidFirestoreId('bad/slash'), false);
  assert.equal(isValidFirestoreId('a'.repeat(129)), false);
});

test('sanitizeSlug and sanitizeNoteContent enforce blueprint limits', () => {
  assert.equal(sanitizeSlug('tora oral/1!'), 'tora-oral-1-');
  const longText = 'x'.repeat(5000);
  assert.equal(sanitizeNoteContent(longText).length, BLUEPRINT_LIMITS.maxNoteContentLength);
});

test('sanitizeStringList deduplicates and caps array size', () => {
  const many = Array.from({ length: 45 }, (_, i) => `mod-${i}`);
  const result = sanitizeStringList(['mod-0', ...many], BLUEPRINT_LIMITS.maxCompletedModules);
  assert.equal(result.length, BLUEPRINT_LIMITS.maxCompletedModules);
  assert.equal(result[0], 'mod-0');
});

test('mergeStudyStates unions local and cloud progress, bookmarks, notes, checkpoints, and history', () => {
  const local = {
    ...EMPTY_STUDY_STATE,
    pathProgress: { 'tora-oral': ['to-m1'] },
    bookmarks: {
      'de-moav-al-mashiaj': {
        shiurSlug: 'de-moav-al-mashiaj',
        title: 'De Moav',
        category: 'Festividades',
        createdAtMs: 1000,
      },
    },
    notes: [
      {
        id: 'n1',
        shiurSlug: 'de-moav-al-mashiaj',
        shiurTitle: 'De Moav',
        content: 'Nota local',
        createdAtMs: 1000,
        updatedAtMs: 2000,
      },
    ],
    history: [
      {
        shiurSlug: 'de-moav-al-mashiaj',
        title: 'De Moav',
        category: 'Festividades',
        mode: 'shiur' as const,
        visitedAtMs: 3000,
      },
    ],
  };

  const cloud = {
    ...EMPTY_STUDY_STATE,
    pathProgress: { 'tora-oral': ['to-m2'] },
    notes: [
      {
        id: 'n2',
        shiurSlug: 'galileo-ep1-quien-es-yeshua',
        shiurTitle: 'Ep 01',
        content: 'Nota en la nube',
        createdAtMs: 1500,
        updatedAtMs: 4000,
      },
    ],
    history: [
      {
        shiurSlug: 'de-moav-al-mashiaj',
        title: 'De Moav',
        category: 'Festividades',
        mode: 'split' as const,
        visitedAtMs: 5000,
      },
    ],
  };

  const merged = mergeStudyStates(local, cloud);
  assert.deepEqual(merged.pathProgress['tora-oral'], ['to-m2', 'to-m1']);
  assert.ok(merged.bookmarks['de-moav-al-mashiaj']);
  assert.equal(merged.notes.length, 2);
  assert.equal(merged.notes[0].id, 'n2');
  assert.equal(merged.history[0].mode, 'split');
});
