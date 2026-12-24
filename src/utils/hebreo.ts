/**
 * Calendario hebreo y ciclo anual de lecturas, sin dependencias.
 * Las fechas se manejan como día absoluto (días desde 1970-01-01, fecha local).
 * Se coteja contra @hebcal/core (solo en pruebas) para dos siglos, en Israel y la diáspora.
 */
export interface FechaHebrea { anio: number; mes: MesHebreo; dia: number }
export type MesHebreo =
  | 'Tishrí' | 'Jeshván' | 'Kislev' | 'Tevet' | 'Shevat' | 'Adar' | 'Adar I' | 'Adar II'
  | 'Nisán' | 'Iyar' | 'Siván' | 'Tamuz' | 'Av' | 'Elul'

const DIA = 86_400_000
/** 1 de Tishrí del año 1, expresado en días absolutos desde 1970. */
const EPOCA = -2092590

export const diaAbsoluto = (f: Date) => Math.round(Date.UTC(f.getFullYear(), f.getMonth(), f.getDate()) / DIA)
export function fechaLocal(abs: number): Date {
  const u = new Date(abs * DIA)
  return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), 12)
}
export const diaSemana = (abs: number) => (((abs + 4) % 7) + 7) % 7
export const bisiesto = (anio: number) => (7 * anio + 1) % 19 < 7

function molad(anio: number): number {
  const meses = Math.floor((235 * anio - 234) / 19)
  const partes = 12084 + 13753 * meses
  const dia = 29 * meses + Math.floor(partes / 25920)
  return (3 * (dia + 1)) % 7 < 3 ? dia + 1 : dia
}
const anioNuevo = new Map<number, number>()
export function roshHashana(anio: number): number {
  let r = anioNuevo.get(anio)
  if (r === undefined) {
    const [a, b, c] = [molad(anio - 1), molad(anio), molad(anio + 1)]
    r = EPOCA + b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0)
    anioNuevo.set(anio, r)
  }
  return r
}
export function meses(anio: number): Array<[MesHebreo, number]> {
  const largo = roshHashana(anio + 1) - roshHashana(anio)
  return [
    ['Tishrí', 30], ['Jeshván', largo % 10 === 5 ? 30 : 29], ['Kislev', largo % 10 === 3 ? 29 : 30],
    ['Tevet', 29], ['Shevat', 30],
    ...(bisiesto(anio) ? ([['Adar I', 30], ['Adar II', 29]] as Array<[MesHebreo, number]>) : ([['Adar', 29]] as Array<[MesHebreo, number]>)),
    ['Nisán', 30], ['Iyar', 29], ['Siván', 30], ['Tamuz', 29], ['Av', 30], ['Elul', 29],
  ]
}
export function aHebreo(abs: number): FechaHebrea {
  let anio = fechaLocal(abs).getFullYear() + 3760
  while (roshHashana(anio + 1) <= abs) anio++
  let resto = abs - roshHashana(anio)
  for (const [mes, largo] of meses(anio)) {
    if (resto < largo) return { anio, mes, dia: resto + 1 }
    resto -= largo
  }
  throw new Error('Fecha fuera de rango')
}
export function deHebreo(anio: number, mes: MesHebreo, dia: number): number {
  let abs = roshHashana(anio)
  for (const [m, largo] of meses(anio)) {
    if (m === mes) return abs + dia - 1
    abs += largo
  }
  throw new Error('Mes inexistente: ' + mes)
}
export const textoHebreo = (f: FechaHebrea) => `${f.dia} de ${f.mes} de ${f.anio}`

/** Festividad cuya lectura reemplaza a la parashá, si ese Shabat cae en ella. */
function festividad(abs: number, israel: boolean): string | undefined {
  const { mes, dia } = aHebreo(abs)
  if (mes === 'Tishrí') {
    if (dia <= 2) return 'Rosh Hashaná'
    if (dia === 10) return 'Yom Kipur'
    if (dia >= 15 && dia <= 21) return 'Sucot'
    if (dia === 22) return israel ? 'Simjat Torá' : 'Sheminí Atzéret'
  }
  if (mes === 'Nisán' && dia >= 15 && dia <= (israel ? 21 : 22)) return 'Pésaj'
  if (mes === 'Siván' && (dia === 6 || (dia === 7 && !israel))) return 'Shavuot'
}

const PRIMERA = 0, SHEMINI = 25, DEVARIM = 43, NITZAVIM = 50, VAYELEJ = 51, HAAZINU = 52
const ciclos = new Map<string, Map<number, number[]>>()

/** Asigna las parashot de `desde` a `hasta`, uniendo pares (en orden) si faltan semanas. */
function repartir(salida: Map<number, number[]>, semanas: number[], desde: number, hasta: number, pares: number[]) {
  const unir = new Set(pares.slice(0, Math.max(0, hasta - desde + 1 - semanas.length)))
  let i = desde
  for (const s of semanas) {
    const doble = unir.has(i)
    salida.set(s, doble ? [i, i + 1] : [i])
    i += doble ? 2 : 1
  }
}
function ciclo(anio: number, israel: boolean) {
  const clave = anio + (israel ? 'i' : 'd')
  const listo = ciclos.get(clave)
  if (listo) return listo
  const salida = new Map<number, number[]>()
  const fin = roshHashana(anio + 1)
  const sabados = (a: number, b: number) => {
    const lista: number[] = []
    for (let s = a + ((6 - diaSemana(a) + 7) % 7); s < b; s += 7) if (!festividad(s, israel)) lista.push(s)
    return lista
  }
  // Tishrí, antes de Sucot
  const tishri = sabados(roshHashana(anio), roshHashana(anio) + 14)
  if (tishri.length > 1) salida.set(tishri[0], [VAYELEJ])
  salida.set(tishri.at(-1)!, [HAAZINU])
  // Bereshit → Pésaj → Shavuot → 9 de Av → Rosh Hashaná
  const pesaj = deHebreo(anio, 'Nisán', 15), shavuot = deHebreo(anio, 'Siván', 6), av9 = deHebreo(anio, 'Av', 9)
  const antes = sabados(roshHashana(anio) + (israel ? 22 : 23), pesaj)
  const omer = sabados(pesaj, shavuot), verano = sabados(shavuot, av9 + 1), final = sabados(av9 + 1, fin)
  let sigue = SHEMINI + 8 // Bamidbar
  if (bisiesto(anio)) {
    repartir(salida, antes, PRIMERA, PRIMERA + antes.length - 1, [])
    sigue = antes.length + omer.length - 1
    repartir(salida, omer, antes.length, sigue, [])
  } else {
    repartir(salida, antes, PRIMERA, SHEMINI - 1, [21])
    repartir(salida, omer, SHEMINI, sigue, [26, 28, 31])
  }
  repartir(salida, verano, sigue + 1, DEVARIM, [41, 38])
  repartir(salida, final, DEVARIM + 1, NITZAVIM, [])
  // Nitzavim y Vayélej se unen cuando el año siguiente tiene un solo Shabat libre antes de Sucot
  const proximo = sabados(fin, fin + 14)
  if (proximo.length === 1) salida.set(final.at(-1)!, [NITZAVIM, VAYELEJ])
  ciclos.set(clave, salida)
  return salida
}
export interface Lectura { sabado: number; ids: number[]; fiesta?: string }
/** Lectura del Shabat de la semana (domingo a sábado) que contiene `abs`. */
export function lecturaDe(abs: number, israel = false): Lectura {
  const sabado = abs + 6 - diaSemana(abs)
  const fiesta = festividad(sabado, israel)
  return fiesta ? { sabado, ids: [], fiesta } : { sabado, ids: ciclo(aHebreo(sabado).anio, israel).get(sabado) || [] }
}

/** División mensual tradicional de Tehilim. Los días 25 y 26 se reparten el salmo 119. */
const TEHILIM = [1, 10, 18, 23, 29, 35, 39, 44, 49, 55, 60, 66, 69, 72, 77, 79, 83, 88, 90, 97, 104, 106, 108, 113, 119, 119, 120, 135, 140, 145, 151]
export function tehilimDelDia(abs: number): { desde: number; hasta: number; versos?: [number, number] } {
  const { anio, mes, dia } = aHebreo(abs)
  if (dia === 25) return { desde: 119, hasta: 119, versos: [1, 96] }
  if (dia === 26) return { desde: 119, hasta: 119, versos: [97, 176] }
  const corto = dia === 29 && meses(anio).find(([m]) => m === mes)![1] === 29
  return { desde: TEHILIM[dia - 1], hasta: corto ? 150 : TEHILIM[dia] - 1 }
}
