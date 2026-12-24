import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { conTraduccionPropia, enLinea, estrofa, AVOT, LIBROS, armarPasaje, capitulo, elegirVersion, leerRef, limpiarTexto, porciones, refApi, refEs, rutaTexto, sinNikud, sinTeamim, slugVerso, tramosDeRashi, urlDeSlug } from './sala.ts'
import { getNoteTargetUrl } from './noteMetadata.ts'

test('El Tanaj de la Sala tiene 39 libros y 929 capítulos', () => {
  assert.equal(LIBROS.length, 39)
  assert.equal(LIBROS.reduce((n, l) => n + l.caps, 0), 929)
  assert.equal(new Set(LIBROS.map((l) => l.id)).size, 39)
})
test('Las referencias se validan, se convierten y se muestran en español', () => {
  const casos = [
    ['Genesis 47:28-48:9', 'Genesis.47.28-48.9', 'Génesis 47:28–48:9'],
    ['Genesis 48:10-48:16', 'Genesis.48.10-48.16', 'Génesis 48:10–16'],
    ['I Kings 2:1-12', 'I_Kings.2.1-12', '1 Reyes 2:1–12'],
    ['Song of Songs 1', 'Song_of_Songs.1', 'Cantar de los Cantares 1'],
    ['Psalms.23', 'Psalms.23', 'Salmo 23'],
    ['Pirkei_Avot.3', 'Pirkei_Avot.3', 'Pirkei Avot 3'],
  ]
  for (const [entrada, api, es] of casos) {
    const r = leerRef(entrada)!
    assert.equal(refApi(r), api)
    assert.equal(refEs(r), es)
  }
  for (const malo of ['', 'Temurah 6', '../../x', 'Genesis', 'Genesis 1?x=2']) assert.equal(leerRef(malo), undefined)
})
test('Los capítulos fuera de rango vuelven al inicial', () => {
  assert.equal(capitulo('23', 150), 23)
  for (const malo of [null, '0', '151', '2.5', 'x', '-1']) assert.equal(capitulo(malo, 150, 7), 7)
})
test('El HTML ajeno se reduce a texto plano', () => {
  assert.equal(limpiarTexto('a&nbsp;<b>׀</b>&thinsp;b<br>c <span class="mam-spi-pe">{פ}</span>'), 'a ׀ b c')
  assert.equal(limpiarTexto('x<sup class="footnote-marker">1</sup><i class="footnote">nota</i> y'), 'x y')
  assert.equal(limpiarTexto('<img src=x onerror=alert(1)>hola'), 'hola')
})
test('Teamim y nikud se quitan por separado', () => {
  const t = 'בְּרֵאשִׁ֖ית בָּרָ֣א עַל־פְּנֵ֣י'
  assert.equal(sinTeamim(t), 'בְּרֵאשִׁית בָּרָא עַל־פְּנֵי')
  assert.equal(sinNikud(t), 'בראשית ברא על־פני')
})
const version = (actualLanguage: string, license: string, text: any, versionTitle = license) => ({ actualLanguage, license, text, versionTitle })
test('No se usan traducciones incompletas ni sin licencia', () => {
  const v = [version('es', 'unknown', ['a', 'b', 'c']), version('es', 'CC-BY', ['a', '', '']), version('es', 'CC-BY-NC-ND', ['a', 'b', 'c'])]
  assert.equal(elegirVersion(v, 'es', 3)?.license, 'CC-BY-NC-ND')
  assert.equal(elegirVersion(v.slice(0, 2), 'es', 3), undefined)
})
test('Del Tanaj solo se pide el hebreo; Pirkei Avot conserva su español', () => {
  for (const l of LIBROS) assert.ok(!rutaTexto({ libro: l.id, resto: '1' }).includes('spanish'))
  assert.ok(rutaTexto({ libro: AVOT.id, resto: '1' }).includes('spanish'))
})
test('Un pasaje que cruza capítulos conserva la numeración', () => {
  const p = armarPasaje({ sections: ['47', '30'], isSpanning: true, versions: [version('he', 'CC-BY-SA', [['א', 'ב'], ['ג']]), version('es', 'CC-BY', [['a', 'b'], ['c']])] })
  assert.deepEqual(p.versos.map((x) => `${x.c}:${x.v} ${x.he}${x.es}`), ['47:30 אa', '47:31 בb', '48:1 גc'])
  assert.equal(armarPasaje({ sections: ['1'], versions: [] }).versos.length, 0)
  assert.equal(armarPasaje({ sections: ['23'], versions: [version('he', 'CC-BY-SA', ['א'])] }).versos[0].es, '')
})
test('La semana se divide en siete aliot, maftir y haftará', () => {
  const p = porciones([
    { title: { en: 'Parashat Hashavua' }, ref: 'x', extraDetails: { aliyot: Array.from({ length: 8 }, (_, i) => `Genesis 48:${i + 1}-49:2`) } },
    { title: { en: 'Haftarah' }, ref: 'I Kings 2:1-12' },
    { title: { en: 'Daf Yomi' }, ref: 'Temurah 6' },
  ])
  assert.deepEqual(p.map((x) => x.id), ['1', '2', '3', '4', '5', '6', '7', 'maftir', 'haftara'])
})
// Dónde empiezan las haftarot del año.
const HAFTAROT = 'I_Kings 2:1,Isaiah 27:6,Isaiah 66:1,Jeremiah 46:13,Judges 4:4,Isaiah 6:1,I_Samuel 20:18,I_Kings 5:26,Ezekiel 43:10,I_Kings 18:1,I_Kings 18:46,II_Kings 12:1,II_Kings 11:17,I_Kings 7:51,I_Kings 7:40,I_Kings 7:13,I_Samuel 15:2,Ezekiel 36:16,Ezekiel 45:16,II_Kings 4:42,II_Kings 7:3,Malachi 3:4,Ezekiel 37:1,Ezekiel 22:1,Ezekiel 20:2,Amos 9:7,Ezekiel 44:15,Jeremiah 32:6,Jeremiah 16:19,Habakkuk 3:1,Hosea 2:1,Judges 13:2,Zechariah 2:14,Joshua 2:1,I_Samuel 11:14,Judges 11:1,Micah 5:6,Jeremiah 1:1,Jeremiah 2:4,Isaiah 1:1,Isaiah 40:1,Isaiah 49:14,Isaiah 54:11,Isaiah 51:12,Isaiah 54:1,Isaiah 60:1,Isaiah 61:10,Hosea 14:2,II_Samuel 22:1,Isaiah 42:5,Isaiah 40:27,II_Kings 4:1,I_Kings 1:1,Malachi 1:1,Hosea 12:13,Hosea 11:7,Obadiah 1:1,Amos 2:6,I_Kings 3:15,Ezekiel 37:15,Ezekiel 28:25,Jeremiah 7:21,Jeremiah 34:8,Isaiah 43:21,Joshua 1:1,Zechariah 14:1,I_Kings 8:2,Ezekiel 38:18,I_Kings 8:54,I_Samuel 1:1,Jeremiah 31:2,Isaiah 57:14,Jonah 1:1,Isaiah 55:6,Jeremiah 8:13,II_Kings 23:1,Joshua 3:5,Joshua 5:2,II_Samuel 6:1,Isaiah 10:32,Ezekiel 1:1'.split(',')
test('Una haftará en dos partes conserva su libro', () => {
  const p = porciones([{ title: { en: 'Haftarah' }, ref: 'Isaiah 27:6-28:13, 29:22-23' }, { title: { en: 'Haftarah (A)' }, ref: 'Jeremiah 2:4-28; Jeremiah 3:4' }])
  assert.deepEqual(p.map((x) => refEs(x.ref).replace(/^.* /, '')), ['27:6–28:13', '29:22–23', '2:4–28', '3:4'])
  assert.equal(p[1].ref.libro, 'Isaiah')
})
test('Todas las haftarot reunidas están en español y abren con su tema', () => {
  const d = JSON.parse(readFileSync('traduccion/hebreo/profetas/profetas.json', 'utf8'))
  const abre = (l: string, c: number) => JSON.parse(readFileSync(`public/textos/${l}.${c}.json`, 'utf8'))
  let n = 0
  for (const [libro, versos] of Object.entries(d.versos)) for (const k of Object.keys(versos as object)) {
    const [c, v] = k.split(':').map(Number)
    assert.ok(abre(libro, c).es[v], `${libro} ${k}`)
    n++
  }
  assert.equal(n, 1810)
  for (const r of HAFTAROT) { const [libro, c, v] = r.split(/[ :]/); assert.ok(abre(libro, +c).temas[v], r) }
})
test('Una nota de la Sala regresa a su versículo', () => {
  assert.equal(urlDeSlug(slugVerso('I_Kings', 2, 3)), '/sala?modo=tanaj&libro=I_Kings&cap=2&v=2.3')
  assert.equal(getNoteTargetUrl(slugVerso(AVOT.id, 1, 6), { section: 'x' }), '/sala?modo=avot&cap=1&v=1.6')
  assert.equal(urlDeSlug('sala-Otro-1-1'), undefined)
})

test('la traducción propia no se mezcla con otra dentro de un pasaje', () => {
  const p = { versos: [{ c: 1, v: 1, he: 'א', es: 'a' }, { c: 1, v: 2, he: 'ב', es: 'b' }], es: { titulo: 'otra', licencia: 'CC-BY' } }
  const una = (_: number, v: number) => (v === 1 ? 'uno' : undefined)
  assert.equal(conTraduccionPropia(p, una), p)
  const sola = conTraduccionPropia({ versos: p.versos }, una)
  assert.equal(sola.parcial, true)
  assert.deepEqual(sola.versos.map((x) => x.es), ['uno', ''])
  assert.equal(conTraduccionPropia({ versos: p.versos }, () => undefined).es, undefined)
  assert.deepEqual(conTraduccionPropia(p, (_, v) => 'n' + v).versos.map((x) => x.es), ['n1', 'n2'])
})
test('Rashí se une a las palabras que comenta, sin señalar de más', () => {
  const verso = 'וָאֵרָ֗א אֶל־אַבְרָהָ֛ם אֶל־יִצְחָ֥ק וְאֶֽל־יַעֲקֹ֖ב בְּאֵ֣ל שַׁדָּ֑י'
  const tramos = tramosDeRashi(verso, ['וארא.', 'אל האבות.', 'באל שדי.'])
  assert.equal(tramos.map((t) => t.t).join(''), verso)
  assert.deepEqual(tramos.filter((t) => t.g !== undefined).map((t) => [sinNikud(t.t), t.g]), [['וארא', 0], ['באל שדי', 2]])
  // Cita abreviada, ortografía plena y palabra repetida: la segunda glosa busca después de la primera.
  const g = tramosDeRashi('וַיֹּאמֶר שָׁלֹם לָכֶם וַיֹּאמֶר אֱלֹהִים', ['ויאמר שלום וגו׳', 'ויאמר אלהים'])
  assert.deepEqual(g.map((t) => t.g), [0, undefined, 1])
  assert.deepEqual(tramosDeRashi('', ['א']), [])
})
test('El salmo 119 abre una estrofa cada ocho versículos, de Álef a Tav', () => {
  const abre = Array.from({ length: 176 }, (_, i) => estrofa('Psalms', 119, i + 1)).filter(Boolean)
  assert.equal(abre.length, 22)
  assert.deepEqual(abre[0], { he: 'א', nombre: 'Álef' })
  assert.deepEqual(estrofa('Psalms', 119, 169), { he: 'ת', nombre: 'Tav' })
  assert.equal(estrofa('Psalms', 119, 2), undefined)
  assert.equal(estrofa('Psalms', 118, 1), undefined)
})
test('Los 150 salmos tienen tema y todos los versículos del hebreo', () => {
  const he = JSON.parse(readFileSync('traduccion/hebreo/tehilim/tehilim.json', 'utf8')).salmos as Record<string, string[]>
  assert.equal(Object.keys(he).length, 150)
  for (const [n, versos] of Object.entries(he)) {
    const x = JSON.parse(readFileSync(`public/textos/Psalms.${n}.json`, 'utf8')) as { es: Record<string, string>; tema: string; notas: Record<string, string> }
    assert.deepEqual(Object.keys(x.es), versos.map((_, i) => String(i + 1)), 'Salmo ' + n)
    assert.ok(x.tema)
    assert.ok(!Object.values(x.es).some((t) => t.includes(' / ') || t.includes('*')), 'Salmo ' + n)
  }
})
test('Un versículo en líneas se cita en una sola', () => {
  assert.equal(enLinea('El Eterno es mi pastor;\nnada me falta.'), 'El Eterno es mi pastor; nada me falta.')
  assert.equal(refEs(leerRef('Psalms 119:97-119:176')!), 'Salmo 119:97–176')
})
