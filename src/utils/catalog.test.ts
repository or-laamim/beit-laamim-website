import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HEBREW_GLOSSARY_DATA,
  SERIES_CATALOG,
  SHIURIM_DATA,
  catalogo,
  fichas,
  disponible,
  parecePDF,
} from '../data.ts';
import {
  extractYouTubeId,
  getPrimaryMediaYouTubeId,
  searchCatalog,
  filterShiurim,
  getUniqueLibraryDocuments,
  getAdjacentShiurim,
  formatStudyFormats,
  calculatePathProgress,
  getReflectionQuestions,
  searchGlossary,
} from './catalog.ts';
import { episodios, parashot, enlaceSpotify, idSpotify } from './audio.ts';
import {
  folio,
  pliego,
  validarPagina,
  muestras,
  SIDUR_SAMPLE_SPREADS,
  getFolioDocKey,
  originalFolio,
  indiceFolio,
  siguientePliego,
  anteriorPliego,
  progresoLectura,
  visualSpreadSlots,
  planificarVueltaDoble,
} from './folios.ts';
import { trayecto } from './trayecto.ts';
import {
  STUDY_GUIDES_BY_SLUG,
  getStudyGuideForShiur,
  estimateGuideReadingMinutes,
} from '../studyGuides.ts';

test('extractYouTubeId handles standard, short, embed, and empty URLs', () => {
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=VCDQh3JIhP4'), 'VCDQh3JIhP4');
  assert.equal(extractYouTubeId('https://youtu.be/EC9rpUD_nFY'), 'EC9rpUD_nFY');
  assert.equal(extractYouTubeId('https://www.youtube.com/embed/zk60Q7sS8wY'), 'zk60Q7sS8wY');
  assert.equal(extractYouTubeId(''), '');
  assert.equal(extractYouTubeId(undefined), '');
});

test('getPrimaryMediaYouTubeId falls back to podcast YouTube URL for podcast-only episodes', () => {
  const ep9 = SHIURIM_DATA.find((s) => s.slug === 'galileo-ep9-mafia-del-templo');
  assert.ok(ep9);
  assert.equal(getPrimaryMediaYouTubeId(ep9), 'xHJgw3AWSH4');
});

test('searchCatalog is accent-insensitive and matches titles, tags, and categories', () => {
  const toraResults = searchCatalog(SHIURIM_DATA, 'Tora Oral');
  assert.ok(toraResults.some((item) => item.slug === 'es-yeshua-el-mesias-david-tora-oral'));

  const rutResults = searchCatalog(SHIURIM_DATA, 'Shavuot');
  assert.equal(rutResults.length, 1);
  assert.equal(rutResults[0].slug, 'de-moav-al-mashiaj');

  assert.equal(searchCatalog(SHIURIM_DATA, '   ').length, 0);
});

test('getUniqueLibraryDocuments collapses all 16 Galileo episodes into one shared material entry', () => {
  const docs = getUniqueLibraryDocuments(SHIURIM_DATA);
  const galileoDocs = docs.filter((d) => d.subseries === 'El Rabino Galileo');
  assert.equal(galileoDocs.length, 1);
  assert.equal(docs.length, 9);

  const festDocs = getUniqueLibraryDocuments(SHIURIM_DATA, 'Festividades');
  assert.equal(festDocs.length, 1);
  assert.equal(festDocs[0].slug, 'de-moav-al-mashiaj');

  const parashaDocs = getUniqueLibraryDocuments(SHIURIM_DATA, 'Parashá');
  assert.equal(parashaDocs.length, 2);
});

test('every SERIES_CATALOG card filterKey maps to at least one real study item', () => {
  for (const series of SERIES_CATALOG) {
    const matches = filterShiurim(SHIURIM_DATA, { category: series.filterKey });
    assert.ok(matches.length >= 1, `Expected at least 1 study for series ${series.title} (${series.filterKey})`);
  }
});

test('filterShiurim filters by category and difficulty level simultaneously', () => {
  const advancedGalileo = filterShiurim(SHIURIM_DATA, {
    category: 'El Rabino Galileo',
    level: 'Avanzado',
  });
  assert.equal(advancedGalileo.length, 3);
  assert.ok(advancedGalileo.every((item) => item.level === 'Avanzado'));
});

test('getAdjacentShiurim resolves prev/next episodes in El Rabino Galileo cleanly', () => {
  const ep2Nav = getAdjacentShiurim(SHIURIM_DATA, 'galileo-ep2-era-jesus-fariseo');
  assert.equal(ep2Nav.previous?.slug, 'galileo-ep1-quien-es-yeshua');
  assert.equal(ep2Nav.next?.slug, 'galileo-ep3-hasidim-de-galilea');
  assert.equal(ep2Nav.related.length, 3);
});

test('getReflectionQuestions returns custom or tailored fallback questions for every shiur', () => {
  const rut = SHIURIM_DATA.find((s) => s.slug === 'de-moav-al-mashiaj');
  const ep1 = SHIURIM_DATA.find((s) => s.slug === 'galileo-ep1-quien-es-yeshua');
  assert.ok(rut && ep1);
  assert.equal(getReflectionQuestions(rut).length, 3);
  assert.equal(getReflectionQuestions(ep1).length, 3);
  assert.ok(getReflectionQuestions(ep1)[0].includes('Galilea'));
});

test('searchGlossary supports accent-insensitive Spanish queries, category filtering, and Hebrew terms', () => {
  const teshuva = searchGlossary(HEBREW_GLOSSARY_DATA, 'Teshuva');
  assert.ok(teshuva.some((t) => t.id === 'teshuva'));

  const liturgia = searchGlossary(HEBREW_GLOSSARY_DATA, '', 'Liturgia y Sidur');
  assert.ok(liturgia.length >= 4);
  assert.ok(liturgia.every((t) => t.category === 'Liturgia y Sidur'));

  const hebrewMatch = searchGlossary(HEBREW_GLOSSARY_DATA, 'שַׁבָּת');
  assert.ok(hebrewMatch.some((t) => t.id === 'shabat'));
});

test('formatStudyFormats and calculatePathProgress format values deterministically', () => {
  assert.equal(formatStudyFormats(['video', 'podcast', 'pdf']), 'Video + Podcast + Material');
  assert.equal(calculatePathProgress(['a', 'b'], 4), 50);
  assert.equal(calculatePathProgress([], 4), 0);
  assert.equal(calculatePathProgress(['a', 'b', 'c', 'd', 'e'], 4), 100);
  assert.equal(calculatePathProgress(['a'], 0), 0);
});

test('editorial books catalog maintains 8 books, 20 editions, 17 ASINs, and strict En línea rules', () => {
  assert.equal(catalogo.length, 8);
  const allEditions = catalogo.flatMap((book) => book.editions);
  assert.equal(allEditions.length, 20);
  assert.equal(allEditions.filter((ed) => Boolean(ed.asin)).length, 17);
  assert.equal(allEditions.filter((ed) => Boolean(ed.isbn)).length, 13);

  for (const ed of allEditions) {
    if (ed.status === 'En línea') {
      assert.ok(ed.asin, `Edition ${ed.label} is En línea and must have an ASIN`);
    }
  }

  assert.equal(fichas.length, 5);
  assert.ok(fichas.every(([title, body, question]) => Boolean(title && body && question)));
});

test('Spotify audio IDs are valid, unique (57 total), and mapped to all 18 podcast shiurim and 5 Rashi parashot', () => {
  assert.equal(episodios.length, 18);
  assert.equal(parashot.length, 5);

  const rashiIds = parashot.flatMap((p) => p.ids);
  assert.equal(rashiIds.length, 39);

  const allIds = [...episodios, ...rashiIds];
  assert.equal(allIds.length, 57);
  assert.equal(new Set(allIds).size, 57);

  for (const id of allIds) {
    assert.equal(idSpotify(enlaceSpotify(id)), id);
  }

  const podcastShiurim = SHIURIM_DATA.filter((s) => s.format.includes('podcast'));
  assert.equal(podcastShiurim.length, 18);
  for (const shiur of podcastShiurim) {
    const parsedId = idSpotify(shiur.spotify_url);
    assert.ok(parsedId, `Expected valid individual Spotify episode URL for ${shiur.slug}`);
    assert.ok(episodios.includes(parsedId), `Expected ${parsedId} to be in verified episodios list`);
  }
});

test('folio, pliego, and validarPagina compute RTL and LTR spreads accurately', () => {
  assert.equal(folio('beit-tefila', 1), '/folios/beit-tefila/2.webp');
  assert.equal(folio('beit-tefila', 2), '/folios/beit-tefila/1.webp');
  assert.equal(folio('menujat-habrit', 1), '/folios/menujat-habrit/1.webp');
  assert.equal(folio('menujat-habrit', 2), '/folios/menujat-habrit/2.webp');

  assert.deepEqual(pliego(1, true, true, 12), [1, 2]);
  assert.deepEqual(pliego(2, true, true, 12), [1, 2]);
  assert.deepEqual(pliego(3, true, true, 12), [3, 4]);
  assert.deepEqual(pliego(3, false, true, 12), [3]);
  assert.deepEqual(pliego(1, true, false, 12), [1]);
  assert.deepEqual(pliego(2, true, false, 12), [2, 3]);

  assert.equal(validarPagina(5, 12), 5);
  assert.equal(validarPagina(0, 12), 1);
  assert.equal(validarPagina(99, 12), 1);
  assert.equal(validarPagina(Number.NaN, 12), 1);

  assert.equal(muestras['beit-tefila'].length, 6);
  assert.equal(muestras['menujat-habrit'].length, 5);
  assert.equal(SIDUR_SAMPLE_SPREADS['beit-tefila'].length, 6);
  assert.equal(SIDUR_SAMPLE_SPREADS['menujat-habrit'].length, 5);

  assert.equal(getFolioDocKey('/pdfs/de-moav-al-mashiaj.pdf'), 'de-moav-al-mashiaj');
  assert.equal(
    getFolioDocKey('/pdfs/sin-torah-oral-no-hay-corona.pdf'),
    'sin-torah-oral-no-hay-corona'
  );
  assert.equal(getFolioDocKey('/pdfs/inexistente.pdf'), null);
  assert.equal(originalFolio('de-moav-al-mashiaj', 59), '/folios/de-moav-al-mashiaj/59.webp');
  assert.equal(
    indiceFolio('sin-torah-oral-no-hay-corona'),
    '/folios/sin-torah-oral-no-hay-corona/indice.json'
  );

  assert.equal(siguientePliego([1], 59), 2);
  assert.equal(siguientePliego([2, 3], 59), 4);
  assert.equal(siguientePliego([58, 59], 59), 59);
  assert.equal(anteriorPliego([2, 3], 59), 1);
  assert.equal(anteriorPliego([8, 9], 59), 7);
  assert.equal(anteriorPliego([1], 59), 1);
  assert.equal(progresoLectura([1], 59), 2);
  assert.equal(progresoLectura([58, 59], 59), 100);
});

test('trayecto builds contextual path, shiur, and reader navigation links', () => {
  const fromPath = trayecto('de-moav-al-mashiaj', new URLSearchParams('ruta=festividades'));
  assert.equal(fromPath.ruta?.slug, 'festividades');
  assert.equal(fromPath.volver, '/rutas/festividades#fest-m1');
  assert.equal(fromPath.lectura, '/lector/de-moav-al-mashiaj?desde=clase&ruta=festividades');
  assert.equal(fromPath.retorno, '/rutas/festividades#fest-m1');
  assert.equal(fromPath.etiqueta, 'Volver a la ruta');

  const fromShiurPodcast = trayecto(
    'galileo-ep5-lekayem',
    new URLSearchParams('desde=clase&ruta=tora-oral&medio=podcast')
  );
  assert.equal(fromShiurPodcast.retorno, '/shiur/galileo-ep5-lekayem?ruta=tora-oral&medio=podcast');
  assert.equal(fromShiurPodcast.etiqueta, 'Volver al estudio');

  const defaultReader = trayecto('de-moav-al-mashiaj', new URLSearchParams(''));
  assert.equal(defaultReader.retorno, '/biblioteca');
  assert.equal(defaultReader.etiqueta, 'Biblioteca');
});

test('disponible and parecePDF validate PDF paths and content headers', () => {
  assert.equal(disponible('/pdfs/de-moav-al-mashiaj.pdf'), true);
  assert.equal(disponible(''), false);
  assert.equal(disponible('#'), false);
  assert.equal(parecePDF('application/pdf', new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])), true);
  assert.equal(parecePDF('text/html', new Uint8Array([0x3c, 0x21, 0x64, 0x6f, 0x63])), false);
});

test('visualSpreadSlots and planificarVueltaDoble compute physical 2-sided leaf geometry for LTR and RTL spreads', () => {
  assert.deepEqual(visualSpreadSlots([1], false), { left: null, right: 1 });
  assert.deepEqual(visualSpreadSlots([2, 3], false), { left: 2, right: 3 });
  assert.deepEqual(visualSpreadSlots([1, 2], true), { left: 2, right: 1 });

  // LTR cover open [1] -> [2, 3]
  const coverOpen = planificarVueltaDoble([1], [2, 3], false);
  assert.deepEqual(coverOpen, {
    leafSide: 'right',
    rotateTo: -180,
    staticLeft: null,
    staticRight: 3,
    leafFront: 1,
    leafBack: 2,
  });

  // LTR forward [2, 3] -> [4, 5]
  const ltrForward = planificarVueltaDoble([2, 3], [4, 5], false);
  assert.deepEqual(ltrForward, {
    leafSide: 'right',
    rotateTo: -180,
    staticLeft: 2,
    staticRight: 5,
    leafFront: 3,
    leafBack: 4,
  });

  // LTR backward [4, 5] -> [2, 3]
  const ltrBack = planificarVueltaDoble([4, 5], [2, 3], false);
  assert.deepEqual(ltrBack, {
    leafSide: 'left',
    rotateTo: 180,
    staticLeft: 2,
    staticRight: 5,
    leafFront: 4,
    leafBack: 3,
  });

  // RTL Hebrew Sidur forward [1, 2] -> [3, 4] (left leaf turns left-to-right +180deg)
  const rtlForward = planificarVueltaDoble([1, 2], [3, 4], true);
  assert.deepEqual(rtlForward, {
    leafSide: 'left',
    rotateTo: 180,
    staticLeft: 4,
    staticRight: 1,
    leafFront: 2,
    leafBack: 3,
  });

  // RTL Hebrew Sidur backward [3, 4] -> [1, 2] (right leaf turns right-to-left -180deg)
  const rtlBack = planificarVueltaDoble([3, 4], [1, 2], true);
  assert.deepEqual(rtlBack, {
    leafSide: 'right',
    rotateTo: -180,
    staticLeft: 4,
    staticRight: 1,
    leafFront: 3,
    leafBack: 2,
  });

  assert.equal(planificarVueltaDoble([2, 3], [2, 3], false), null);
});

test('every canonical study in SHIURIM_DATA has a unique, deeply structured enriched study guide', () => {
  const canonical = SHIURIM_DATA.filter((s) => s.canonical_page);
  assert.equal(canonical.length, 24);
  const theses = new Set<string>();

  for (const shiur of canonical) {
    assert.ok(
      STUDY_GUIDES_BY_SLUG[shiur.slug],
      `Expected dedicated enriched study guide for ${shiur.slug}`
    );
    const guide = getStudyGuideForShiur(shiur);
    assert.ok(guide.thesis.length > 40, `Expected substantial thesis for ${shiur.slug}`);
    assert.equal(guide.objectives.length, 3, `Expected 3 objectives for ${shiur.slug}`);
    assert.ok(guide.keyTerms.length >= 3, `Expected >= 3 Hebrew key terms for ${shiur.slug}`);
    assert.ok(guide.sections.length >= 3, `Expected >= 3 sections for ${shiur.slug}`);
    const quotesCount = guide.sections.filter((s) => Boolean(s.quote)).length;
    assert.ok(quotesCount >= 2, `Expected >= 2 primary source quotes for ${shiur.slug}`);
    assert.equal(guide.reflectionQuestions.length, 3, `Expected 3 reflection questions for ${shiur.slug}`);
    assert.ok(estimateGuideReadingMinutes(guide) >= 4);
    theses.add(guide.thesis);
  }

  assert.equal(theses.size, canonical.length, 'Every study guide must have its own unique thesis');
});
