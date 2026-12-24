import { PROPIAS } from './propias.ts'
import { armarPasaje, conTraduccionPropia, limpiarTexto, porciones, rutaTexto, type Credito, type Pasaje, type Porcion, type Ref, type RespuestaApi } from './sala.ts'

/** Único punto del sitio que consulta Sefaria. No envía datos de la persona que estudia. */
const API = 'https://www.sefaria.org/api/'
const LIMITE_MS = 15000
const memoria = new Map<string, unknown>()

async function pedir<T>(ruta: string, señal: AbortSignal): Promise<T> {
  if (memoria.has(ruta)) return memoria.get(ruta) as T
  const control = new AbortController()
  const cancelar = () => control.abort()
  señal.addEventListener('abort', cancelar)
  const reloj = setTimeout(cancelar, LIMITE_MS)
  try {
    const r = await fetch(API + ruta, { signal: control.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
    const datos = (await r.json()) as T & { error?: string }
    // Sefaria responde 404 con `error` cuando no hay texto para esa referencia: es un dato, no una falla.
    if (!r.ok && !datos.error) throw new Error('HTTP ' + r.status)
    if (r.ok) memoria.set(ruta, datos)
    return datos
  } finally {
    clearTimeout(reloj)
    señal.removeEventListener('abort', cancelar)
  }
}

/** Capítulo traducido por Beit LaAmim. Si el archivo no llega, la Sala sigue con Sefaria. */
export interface Glosa { lema: string; es: string; nota?: string; lemaHe: string; he: string }
interface Propio { es: Record<string, string>; rashi?: Record<string, Glosa[]>; tema?: string; temas?: Record<string, string>; notas?: Record<string, string> }
const propios = new Map<string, Promise<Propio | undefined>>()
function traerPropio(libro: string, c: number): Promise<Propio | undefined> {
  if (!PROPIAS[libro]?.includes(c)) return Promise.resolve(undefined)
  const clave = `${libro}.${c}`
  let p = propios.get(clave)
  if (!p) {
    p = fetch(`/textos/${clave}.json`).then((r) => (r.ok ? (r.json() as Promise<Propio>) : undefined)).catch(() => undefined)
    propios.set(clave, p)
    void p.then((x) => { if (!x) propios.delete(clave) })
  }
  return p
}
export async function traerPasaje(ref: Ref, señal: AbortSignal): Promise<Pasaje> {
  const p = armarPasaje(await pedir<RespuestaApi>(rutaTexto(ref), señal))
  if (!p.versos.length) throw new Error('sin texto')
  const caps = [...new Set(p.versos.map((v) => v.c))]
  const nuestros = new Map(await Promise.all(caps.map(async (c) => [c, await traerPropio(ref.libro, c)] as const)))
  const listo = conTraduccionPropia(p, (c, v) => nuestros.get(c)?.es[v])
  if (listo === p) return p
  // El tema de una haftará se guarda en el versículo donde empieza.
  const { c, v } = p.versos[0]
  const tema = nuestros.get(c)?.temas?.[v] ?? (caps.length === 1 ? nuestros.get(c)?.tema : undefined)
  return { ...listo, tema, versos: listo.versos.map((x) => ({ ...x, nota: nuestros.get(x.c)?.notas?.[x.v] })) }
}
export async function traerPorciones(sabado: Date, israel: boolean, señal: AbortSignal): Promise<Porcion[]> {
  const d = await pedir<{ calendar_items?: Parameters<typeof porciones>[0] }>(
    `calendars?diaspora=${israel ? 0 : 1}&year=${sabado.getFullYear()}&month=${sabado.getMonth() + 1}&day=${sabado.getDate()}`, señal)
  const lista = porciones(d.calendar_items || [])
  if (!lista.length) throw new Error('sin calendario')
  return lista
}
export type Comentarios = { porVerso: Record<string, Glosa[]>; credito?: Credito; propio: boolean }
/** Rashí de un capítulo completo: en español donde ya lo tradujimos y en hebreo en lo demás. */
export async function traerRashi(libro: string, c: number, versos: number[], señal: AbortSignal): Promise<Comentarios> {
  const nuestro = await traerPropio(libro, c)
  const suyo = nuestro?.rashi
  if (suyo && versos.every((v) => suyo[v])) return { porVerso: suyo, propio: true }
  const d = await pedir<RespuestaApi>(`v3/texts/${encodeURIComponent(`Rashi_on_${libro}.${c}`)}?version=hebrew`, señal)
  const version = d.versions?.[0]
  const porVerso: Record<string, Glosa[]> = {}
  ;(Array.isArray(version?.text) ? version.text : []).forEach((t, i) => {
    const lineas = ([t].flat(4) as string[]).filter((l) => l.trim())
    if (lineas.length) porVerso[i + 1] = lineas.map(glosaHebrea)
  })
  return {
    porVerso: { ...porVerso, ...suyo },
    credito: version && { titulo: version.versionTitle, licencia: version.license || '' },
    propio: false,
  }
}
function glosaHebrea(l: string): Glosa {
  const m = l.match(/^\s*<b>(.*?)<\/b>(.*)$/s)
  return { lema: '', es: '', lemaHe: m ? limpiarTexto(m[1]) : '', he: limpiarTexto(m ? m[2] : l) }
}
