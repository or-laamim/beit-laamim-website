/**
 * Sala de estudio: referencias, limpieza y armado de los textos que sirve Sefaria.
 * Sin React ni red, para poder probarlo todo con `npm test`.
 */
export interface Libro { id: string; nombre: string; he: string; caps: number; grupo: 'Torá' | 'Neviim' | 'Ketuvim' }

const lista = (grupo: Libro['grupo'], filas: string): Libro[] =>
  filas.split('|').map((f) => {
    const [id, nombre, he, caps] = f.split(',')
    return { id, nombre, he, caps: Number(caps), grupo }
  })

export const LIBROS: Libro[] = [
  ...lista('Torá', 'Genesis,Génesis,בראשית,50|Exodus,Éxodo,שמות,40|Leviticus,Levítico,ויקרא,27|Numbers,Números,במדבר,36|Deuteronomy,Deuteronomio,דברים,34'),
  ...lista('Neviim', 'Joshua,Josué,יהושע,24|Judges,Jueces,שופטים,21|I_Samuel,1 Samuel,שמואל א,31|II_Samuel,2 Samuel,שמואל ב,24|I_Kings,1 Reyes,מלכים א,22|II_Kings,2 Reyes,מלכים ב,25|Isaiah,Isaías,ישעיהו,66|Jeremiah,Jeremías,ירמיהו,52|Ezekiel,Ezequiel,יחזקאל,48|Hosea,Oseas,הושע,14|Joel,Joel,יואל,4|Amos,Amós,עמוס,9|Obadiah,Abdías,עובדיה,1|Jonah,Jonás,יונה,4|Micah,Miqueas,מיכה,7|Nahum,Nahum,נחום,3|Habakkuk,Habacuc,חבקוק,3|Zephaniah,Sofonías,צפניה,3|Haggai,Hageo,חגי,2|Zechariah,Zacarías,זכריה,14|Malachi,Malaquías,מלאכי,3'),
  ...lista('Ketuvim', 'Psalms,Salmos,תהילים,150|Proverbs,Proverbios,משלי,31|Job,Job,איוב,42|Song_of_Songs,Cantar de los Cantares,שיר השירים,8|Ruth,Rut,רות,4|Lamentations,Lamentaciones,איכה,5|Ecclesiastes,Eclesiastés,קהלת,12|Esther,Ester,אסתר,10|Daniel,Daniel,דניאל,12|Ezra,Esdras,עזרא,10|Nehemiah,Nehemías,נחמיה,13|I_Chronicles,1 Crónicas,דברי הימים א,29|II_Chronicles,2 Crónicas,דברי הימים ב,36'),
]
export const AVOT = { id: 'Pirkei_Avot', nombre: 'Pirkei Avot', he: 'פרקי אבות', caps: 6 }
export const obra = (id: string) => (id === AVOT.id ? AVOT : LIBROS.find((l) => l.id === id))

/** Acota un capítulo escrito por el usuario o recibido en la URL. */
export function capitulo(valor: string | null, caps: number, inicial = 1): number {
  const n = Number(valor)
  return Number.isInteger(n) && n >= 1 && n <= caps ? n : inicial
}

export interface Ref { libro: string; resto: string }
/** Acepta «Genesis 47:28-48:9» o «Genesis.47.28-48.9». Rechaza obras que la Sala no conoce. */
export function leerRef(texto: string): Ref | undefined {
  const m = texto.trim().match(/^([A-Za-z][A-Za-z_ ]*?)[ ._]+(\d[\d:.\-–]*)$/)
  if (!m) return undefined
  const libro = m[1].trim().replace(/ /g, '_')
  if (!obra(libro)) return undefined
  return { libro, resto: m[2].replace(/:/g, '.').replace(/–/g, '-') }
}
export const refApi = (r: Ref) => `${r.libro}.${r.resto}`
/** Del Tanaj solo se pide el hebreo: el español es siempre nuestro. Pirkei Avot conserva su traducción CC BY. */
export const rutaTexto = (r: Ref) => `v3/texts/${encodeURIComponent(refApi(r))}?version=hebrew${r.libro === AVOT.id ? '&version=spanish%7Call' : ''}`
export function refEs(r: Ref): string {
  const [a, b] = r.resto.split('-')
  const [ca, va] = a.split('.')
  let rango = va ? `${ca}:${va}` : ca
  if (b) {
    const partes = b.split('.')
    const [cb, vb] = partes.length > 1 ? partes : [ca, partes[0]]
    rango += cb === ca && va ? `–${vb}` : `–${vb ? `${cb}:${vb}` : cb}`
  }
  // Un salmo se nombra en singular.
  return `${r.libro === 'Psalms' ? 'Salmo' : obra(r.libro)!.nombre} ${rango}`
}

const ENTIDADES: Record<string, string> = { nbsp: ' ', thinsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'" }
/** Convierte el HTML de Sefaria en texto plano: nunca se inserta HTML ajeno en la página. */
export function limpiarTexto(html: string): string {
  return html
    .replace(/<sup[^>]*>.*?<\/sup>/gs, '')
    .replace(/<i class="footnote"[^>]*>.*?<\/i>/gs, '')
    .replace(/<span class="mam-spi-(?:pe|samekh|invnun)">.*?<\/span>/gs, '')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&(#?\w+);/g, (todo, n: string) => ENTIDADES[n] ?? todo)
    .replace(/\{[פס]\}/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
/** Quita los signos de cantilación y conserva las vocales. */
export const sinTeamim = (t: string) => t.replace(/[\u0591-\u05af\u05bd\u05c0]/g, '').replace(/\s+/g, ' ').trim()
/** Quita también las vocales; el maqaf se conserva porque une palabras. */
export const sinNikud = (t: string) => sinTeamim(t).replace(/[\u05b0-\u05bc\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7]/g, '')

const soloLetras = (t: string) => t.replace(/[^\u05d0-\u05ea]/g, '')
/** Rashí cita a veces con otra ortografía: se comparan las palabras sin vav ni yod interiores. */
const sinMadres = (t: string) => t.slice(0, 1) + t.slice(1).replace(/[וי]/g, '')
export interface Tramo { t: string; g?: number }
/**
 * Divide el versículo en tramos y marca con `g` las palabras que comenta cada glosa de Rashí.
 * Si una cita no aparece literal en el versículo, no se marca nada: mejor callar que señalar mal.
 */
export function tramosDeRashi(he: string, lemas: string[]): Tramo[] {
  const piezas: string[] = he.match(/[^\s־]+[\s־]*/g) || []
  const letras = piezas.map(soloLetras)
  const dueno: (number | undefined)[] = piezas.map(() => undefined)
  let desde = 0
  lemas.forEach((lema, g) => {
    const palabras = lema.split(/[\s־]+/).map(soloLetras)
    const corte = palabras.findIndex((p) => /^(וגו|וגומר|וכו)$/.test(p))
    const cita = (corte < 0 ? palabras : palabras.slice(0, corte)).filter(Boolean)
    if (!cita.length) return
    const buscar = (igual: (a: string, b: string) => boolean, inicio: number) => {
      for (let i = inicio; i + cita.length <= letras.length; i++) if (cita.every((p, j) => igual(letras[i + j], p))) return i
      return -1
    }
    const exacta = (a: string, b: string) => a === b || (b === 'ה' && a === 'יהוה'), laxa = (a: string, b: string) => exacta(a, b) || sinMadres(a) === sinMadres(b)
    const i = [() => buscar(exacta, desde), () => buscar(laxa, desde), () => buscar(exacta, 0), () => buscar(laxa, 0)].reduce((r, f) => (r < 0 ? f() : r), -1)
    if (i < 0) return
    // Una glosa más breve sobre palabras ya marcadas se queda con las suyas, si a la otra le queda alguna.
    const lugares = cita.map((_, j) => i + j), previo = dueno[i]
    const dentro = previo !== undefined && lugares.every((k) => dueno[k] === previo) && dueno.some((d, k) => d === previo && !lugares.includes(k))
    lugares.forEach((k) => { if (dentro || dueno[k] === undefined) dueno[k] = g })
    desde = i
  })
  return piezas.reduce<Tramo[]>((a, t, i) => {
    const ultimo = a.at(-1)
    if (ultimo && ultimo.g === dueno[i]) ultimo.t += t
    else a.push(dueno[i] === undefined ? { t } : { t, g: dueno[i] })
    return a
  }, [])
}

type Anidado = string | Anidado[]
export interface VersionApi { versionTitle: string; actualLanguage: string; license?: string; versionSource?: string; text: Anidado }
export interface RespuestaApi { ref?: string; sections?: string[]; isSpanning?: boolean; versions?: VersionApi[]; error?: string }
export interface Credito { titulo: string; licencia: string; url?: string }
/** En poesía, `es` separa sus líneas con saltos. `nota` es una aclaración nuestra, no parte del texto. */
export interface Verso { c: number; v: number; he: string; es: string; nota?: string }
export interface Pasaje { versos: Verso[]; he?: Credito; es?: Credito; tema?: string; parcial?: boolean }
/** El versículo en una sola línea, para citarlo en una nota. */
export const enLinea = (t: string) => t.replace(/\s*\n\s*/g, ' ')
/** Letra que abre cada estrofa de ocho versículos del salmo 119. */
const ESTROFAS = 'א Álef|ב Bet|ג Guímel|ד Dálet|ה He|ו Vav|ז Zayin|ח Jet|ט Tet|י Yod|כ Kaf|ל Lámed|מ Mem|נ Nun|ס Sámej|ע Ayin|פ Pe|צ Tsadi|ק Kuf|ר Resh|ש Shin|ת Tav'.split('|')
export function estrofa(libro: string, c: number, v: number): { he: string; nombre: string } | undefined {
  if (libro !== 'Psalms' || c !== 119 || (v - 1) % 8) return undefined
  const [he, nombre] = ESTROFAS[(v - 1) / 8].split(' ')
  return { he, nombre }
}

const plano = (t: Anidado): string[] => (typeof t === 'string' ? [t] : t.flatMap(plano))
const licenciaClara = (l?: string) => Boolean(l && !/unknown|copyright/i.test(l))
const credito = (v: VersionApi): Credito => ({
  titulo: v.versionTitle.replace(/\s*\[\w+\]$/, ''),
  licencia: v.license || '',
  url: /^https?:\/\//.test(v.versionSource || '') ? v.versionSource : undefined,
})

/** De varias traducciones, la más completa entre las que declaran una licencia. */
export function elegirVersion(versiones: VersionApi[], idioma: 'he' | 'es', total?: number): VersionApi | undefined {
  return versiones
    .filter((v) => v.actualLanguage === idioma && licenciaClara(v.license))
    .map((v) => ({ v, n: plano(v.text).filter((t) => t.trim()).length }))
    .filter(({ n }) => n > 0 && (total === undefined || n >= total * 0.9))
    .sort((a, b) => b.n - a.n)[0]?.v
}

export function armarPasaje(datos: RespuestaApi): Pasaje {
  const he = elegirVersion(datos.versions || [], 'he')
  const base = he ? plano(he.text).length : undefined
  const es = elegirVersion(datos.versions || [], 'es', base)
  const guia = he || es
  if (!guia) return { versos: [] }
  const [cap = 1, inicio = 1] = (datos.sections || []).map(Number)
  const capitulos = (t?: Anidado): string[][] =>
    t === undefined ? [] : typeof t === 'string' ? [[t]] : datos.isSpanning ? t.map(plano) : [plano(t)]
  const textoHe = capitulos(he?.text), textoEs = capitulos(es?.text)
  const versos = capitulos(guia.text).flatMap((lineas, i) =>
    lineas.map((_, j) => ({
      c: cap + i,
      v: (i === 0 ? inicio : 1) + j,
      he: limpiarTexto(textoHe[i]?.[j] || ''),
      es: limpiarTexto(textoEs[i]?.[j] || ''),
    })),
  )
  return { versos, he: he && credito(he), es: es && credito(es) }
}

/** Nunca se mezclan dos traducciones en una lectura. Si no hay otra, lo que falta de la nuestra queda en hebreo. */
export function conTraduccionPropia(p: Pasaje, buscar: (c: number, v: number) => string | undefined): Pasaje {
  const es = p.versos.map((x) => buscar(x.c, x.v))
  const parcial = !es.every(Boolean)
  if (parcial && (p.es || !es.some(Boolean))) return p
  return { ...p, ...(parcial ? { parcial } : {}), versos: p.versos.map((x, i) => ({ ...x, es: es[i] || '' })), es: { titulo: 'Beit LaAmim, traducción de trabajo en revisión', licencia: '' } }
}

export interface ItemCalendario { title?: { en?: string }; ref?: string; extraDetails?: { aliyot?: string[] } }
export interface Porcion { id: string; nombre: string; ref: Ref }
export const NOMBRES_ALIYOT = ['Primera', 'Segunda', 'Tercera', 'Cuarta', 'Quinta', 'Sexta', 'Séptima', 'Maftir']
export function porciones(items: ItemCalendario[]): Porcion[] {
  const aliyot = items.find((i) => i.title?.en === 'Parashat Hashavua')?.extraDetails?.aliyot || []
  const haftarot = items.filter((i) => /^Haftarah/.test(i.title?.en || '')).flatMap((i) => {
    // «Isaiah 27:6-28:13, 29:22-23»: la segunda parte hereda el libro de la primera.
    let libro = ''
    return (i.ref || '').split(/[;,]\s*/).map((t) => {
      const m = t.match(/^([A-Z][A-Za-z ]*?) \d/)
      libro = m ? m[1] : libro
      return m ? t : `${libro} ${t}`
    })
  })
  const salida: Porcion[] = []
  aliyot.slice(0, 8).forEach((texto, i) => {
    const ref = leerRef(texto)
    if (ref) salida.push({ id: i === 7 ? 'maftir' : String(i + 1), nombre: NOMBRES_ALIYOT[i], ref })
  })
  const validas = haftarot.map(leerRef).filter((r): r is Ref => Boolean(r))
  validas.forEach((ref, i) => salida.push({ id: `haftara${i ? i + 1 : ''}`, nombre: validas.length > 1 ? `Haftará ${i + 1}` : 'Haftará', ref }))
  return salida
}

/** Identificador de un versículo en el cuaderno y su regreso a la Sala. */
export const slugVerso = (libro: string, c: number, v: number) => `sala-${libro}-${c}-${v}`
export function urlDeSlug(slug: string): string | undefined {
  const m = slug.match(/^sala-([A-Za-z_]+)-(\d+)-(\d+)$/)
  if (!m || !obra(m[1])) return undefined
  const base = m[1] === AVOT.id ? `modo=avot&cap=${m[2]}` : `modo=tanaj&libro=${m[1]}&cap=${m[2]}`
  return `/sala?${base}&v=${m[2]}.${m[3]}`
}
