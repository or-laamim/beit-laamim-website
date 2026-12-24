import test from 'node:test'
import assert from 'node:assert/strict'
import { bloquesDe, pdfDeImagenes, renglones, textoPlano } from './exportar.ts'

test('el cuaderno se separa en bloques', () => {
  assert.deepEqual(bloquesDe('# A\n\n### Rut 1:16\n_hoy_\n> «cita»\nmi nota\n---').map((b) => b.tipo), ['titulo', 'nota', 'meta', 'cita', 'texto', 'raya'])
  assert.match(textoPlano('# Mi cuaderno\n**Fecha:** hoy'), /^MI CUADERNO\r\n\r\nFecha: hoy/)
})
test('ningún renglón pasa del ancho y no se pierde texto', () => {
  const t = 'una palabra ' + 'x'.repeat(50) + ' fin', r = renglones(t, 12, (s) => s.length)
  assert.ok(r.every((l) => l.length <= 12))
  assert.equal(r.join('').replace(/ /g, ''), t.replace(/ /g, ''))
})
test('el PDF declara bien la posición de cada objeto', () => {
  const pdf = new TextDecoder('latin1').decode(pdfDeImagenes([{ jpeg: new Uint8Array([255, 216, 255, 217]), w: 1, h: 1 }, { jpeg: new Uint8Array([1, 2]), w: 1, h: 1 }]))
  const inicio = Number(pdf.match(/startxref\n(\d+)/)![1])
  assert.equal(pdf.slice(inicio, inicio + 4), 'xref')
  const filas = pdf.slice(inicio).match(/\d{10} 00000 n/g)!
  filas.forEach((f, i) => assert.ok(pdf.slice(Number(f.slice(0, 10))).startsWith(`${i + 1} 0 obj`)))
  assert.equal(filas.length, 8)
})
