/** Exportación del cuaderno: las páginas se dibujan en el dispositivo, así el hebreo sale bien y nada se envía a la red. */
export type Bloque = { tipo: 'titulo' | 'seccion' | 'nota' | 'meta' | 'cita' | 'texto' | 'raya'; texto: string }
/** Convierte el Markdown del cuaderno (formato conocido) en bloques de maquetación. */
export function bloquesDe(md: string): Bloque[] {
  return md.split(/\r?\n/).filter((l) => l.trim()).map((l): Bloque => {
    const t = l.replace(/\*\*(.+?)\*\*/g, '$1')
    if (/^-{3,}$/.test(t.trim())) return { tipo: 'raya', texto: '' }
    if (t.startsWith('### ')) return { tipo: 'nota', texto: t.slice(4) }
    if (t.startsWith('## ')) return { tipo: 'seccion', texto: t.slice(3) }
    if (t.startsWith('# ')) return { tipo: 'titulo', texto: t.slice(2) }
    if (t.startsWith('> ')) return { tipo: 'cita', texto: t.slice(2) }
    if (/^_.+_$/.test(t.trim())) return { tipo: 'meta', texto: t.trim().slice(1, -1) }
    return { tipo: 'texto', texto: t.replace(/^[-*] /, '• ') }
  })
}
export const textoPlano = (md: string) =>
  bloquesDe(md).map((b) => (b.tipo === 'raya' ? '————————' : b.tipo === 'titulo' || b.tipo === 'seccion' ? b.texto.toUpperCase() : b.texto)).join('\r\n\r\n') + '\r\n'

/** Divide un texto en renglones que caben en `ancho`. Parte también palabras más largas que el renglón. */
export function renglones(texto: string, ancho: number, medir: (t: string) => number): string[] {
  const salida: string[] = []
  let actual = ''
  for (let palabra of texto.split(/\s+/).filter(Boolean)) {
    if (actual && medir(actual + ' ' + palabra) <= ancho) { actual += ' ' + palabra; continue }
    if (actual) salida.push(actual)
    while (medir(palabra) > ancho && palabra.length > 1) {
      let n = palabra.length - 1
      while (n > 1 && medir(palabra.slice(0, n)) > ancho) n--
      salida.push(palabra.slice(0, n)); palabra = palabra.slice(n)
    }
    actual = palabra
  }
  if (actual) salida.push(actual)
  return salida
}
/** PDF mínimo: una imagen JPEG por página, tamaño carta. */
export function pdfDeImagenes(paginas: { jpeg: Uint8Array; w: number; h: number }[]): Uint8Array {
  const enc = new TextEncoder(), partes: Uint8Array[] = [], pos: number[] = []
  let largo = 0
  const pon = (x: string | Uint8Array) => { const b = typeof x === 'string' ? enc.encode(x) : x; partes.push(b); largo += b.length }
  const objeto = (n: number, cuerpo: () => void) => { pos[n] = largo; pon(`${n} 0 obj\n`); cuerpo(); pon('\nendobj\n') }
  pon('%PDF-1.4\n')
  objeto(1, () => pon('<</Type/Catalog/Pages 2 0 R>>'))
  objeto(2, () => pon(`<</Type/Pages/Count ${paginas.length}/Kids[${paginas.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`))
  paginas.forEach((p, i) => {
    const n = 3 + i * 3, dibujo = 'q 612 0 0 792 0 0 cm /I Do Q'
    objeto(n, () => pon(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</XObject<</I ${n + 1} 0 R>>>>/Contents ${n + 2} 0 R>>`))
    objeto(n + 1, () => { pon(`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpeg.length}>>stream\n`); pon(p.jpeg); pon('\nendstream') })
    objeto(n + 2, () => pon(`<</Length ${dibujo.length}>>stream\n${dibujo}\nendstream`))
  })
  const xref = largo, total = 3 + paginas.length * 3
  pon(`xref\n0 ${total}\n0000000000 65535 f \n` + Array.from({ length: total - 1 }, (_, i) => String(pos[i + 1]).padStart(10, '0') + ' 00000 n \n').join(''))
  pon(`trailer<</Size ${total}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`)
  const todo = new Uint8Array(largo)
  let o = 0
  for (const p of partes) { todo.set(p, o); o += p.length }
  return todo
}

const W = 1275, H = 1650, M = 130
const SERIF = '"Cormorant Garamond Variable","Noto Serif Hebrew Variable",Georgia,serif'
const SANS = '"Inter Variable","Noto Serif Hebrew Variable",Arial,sans-serif'
const FORMA: Record<Bloque['tipo'], { f: string; alto: number; antes: number; color: string; sangria: number }> = {
  titulo: { f: `600 62px ${SERIF}`, alto: 72, antes: 0, color: '#10243A', sangria: 0 },
  seccion: { f: `600 42px ${SERIF}`, alto: 54, antes: 44, color: '#7D5C1F', sangria: 0 },
  nota: { f: `600 35px ${SERIF}`, alto: 44, antes: 34, color: '#10243A', sangria: 0 },
  meta: { f: `400 20px ${SANS}`, alto: 30, antes: 6, color: '#5E5A52', sangria: 0 },
  cita: { f: `italic 400 30px ${SERIF}`, alto: 45, antes: 18, color: '#10243A', sangria: 34 },
  texto: { f: `400 24px ${SANS}`, alto: 39, antes: 16, color: '#1B1B1B', sangria: 0 },
  raya: { f: `400 20px ${SANS}`, alto: 2, antes: 26, color: '#C8A85A', sangria: 0 },
}
export async function paginasDe(md: string): Promise<HTMLCanvasElement[]> {
  const bloques = bloquesDe(md)
  await Promise.all(Object.values(FORMA).map((x) => document.fonts.load(x.f, 'Aá א').catch(() => [])))
  const hojas: HTMLCanvasElement[] = []
  let ctx!: CanvasRenderingContext2D, y = 0
  const nueva = () => {
    const c = document.createElement('canvas')
    c.width = W; c.height = H
    const x = c.getContext('2d')
    if (!x) throw new Error('sin lienzo')
    ctx = x; ctx.fillStyle = '#FFFCF6'; ctx.fillRect(0, 0, W, H); ctx.textBaseline = 'top'
    hojas.push(c); y = M
  }
  nueva()
  bloques.forEach((b, k) => {
    const s = FORMA[b.tipo]
    if (y > M) y += s.antes
    if (b.tipo === 'raya') {
      if (k < bloques.length - 1 && y < H - M) { ctx.fillStyle = s.color; ctx.fillRect(M, y, 90, 2); y += 4 }
      return
    }
    ctx.font = s.f
    const lineas = renglones(b.texto, W - 2 * M - s.sangria, (t) => ctx.measureText(t).width)
    // Un encabezado nunca queda solo al pie de la hoja.
    if ((b.tipo === 'nota' || b.tipo === 'seccion') && y + s.alto * lineas.length + 130 > H - M) nueva()
    const rtl = /^[^A-Za-zÀ-ÿ]*[\u0590-\u05ff]/.test(b.texto)
    for (const l of lineas) {
      if (y + s.alto > H - M) nueva()
      ctx.font = s.f; ctx.fillStyle = s.color; ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textAlign = rtl ? 'right' : 'left'
      ctx.fillText(l, rtl ? W - M : M + s.sangria, y)
      if (b.tipo === 'cita') { ctx.fillStyle = '#C8A85A'; ctx.fillRect(rtl ? W - M + 16 : M, y, 3, s.alto) }
      y += s.alto
    }
  })
  hojas.forEach((c, i) => {
    const x = c.getContext('2d')!
    x.direction = 'ltr'; x.font = `400 19px ${SANS}`; x.fillStyle = '#5E5A52'
    x.textAlign = 'left'; x.fillText('Beit LaAmim', M, H - 84)
    x.textAlign = 'right'; x.fillText(`${i + 1} de ${hojas.length}`, W - M, H - 84)
  })
  return hojas
}
const blobDe = (c: HTMLCanvasElement, tipo: string, q?: number) =>
  new Promise<Blob>((si, no) => c.toBlob((b) => (b ? si(b) : no(new Error('sin imagen'))), tipo, q))
export type Formato = 'pdf' | 'imagen' | 'txt' | 'md'
/** Prepara los archivos del formato elegido; quien llama los descarga. */
export async function prepararExportacion(md: string, formato: Formato): Promise<File[]> {
  const base = 'mi-cuaderno-beit-laamim'
  if (formato === 'md') return [new File([md], base + '.md', { type: 'text/markdown;charset=utf-8' })]
  if (formato === 'txt') return [new File(['\ufeff' + textoPlano(md)], base + '.txt', { type: 'text/plain;charset=utf-8' })]
  const hojas = await paginasDe(md)
  if (formato === 'imagen') return Promise.all(hojas.map(async (c, i) => new File([await blobDe(c, 'image/png')], `${base}${hojas.length > 1 ? '-' + (i + 1) : ''}.png`, { type: 'image/png' })))
  const jpegs: { jpeg: Uint8Array; w: number; h: number }[] = []
  for (const c of hojas) jpegs.push({ jpeg: new Uint8Array(await (await blobDe(c, 'image/jpeg', 0.92)).arrayBuffer()), w: c.width, h: c.height })
  return [new File([pdfDeImagenes(jpegs) as BlobPart], base + '.pdf', { type: 'application/pdf' })]
}
export async function descargar(archivos: File[]) {
  for (const f of archivos) {
    const url = URL.createObjectURL(f), a = document.createElement('a')
    a.href = url; a.download = f.name
    document.body.append(a); a.click(); a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
    if (archivos.length > 1) await new Promise((r) => setTimeout(r, 350))
  }
}
