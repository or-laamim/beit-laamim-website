import test from 'node:test'
import assert from 'node:assert/strict'
import {HDate,Sedra,parshiot} from '@hebcal/core'
import {aHebreo,deHebreo,diaAbsoluto,diaSemana,lecturaDe,roshHashana,tehilimDelDia} from './hebreo.ts'

const base=diaAbsoluto(new Date(1970,0,1))
const RD=719163 // R.D. del 1 de enero de 1970
test('Las fechas hebreas coinciden con Hebcal en dos siglos',()=>{
 assert.equal(base,0)
 for(let abs=diaAbsoluto(new Date(1930,0,1));abs<diaAbsoluto(new Date(2130,0,1));abs+=3){
  const h=new HDate(abs+RD),n=aHebreo(abs)
  assert.deepEqual([n.anio,n.dia,diaSemana(abs)],[h.getFullYear(),h.getDate(),h.getDay()])
  assert.equal(deHebreo(n.anio,n.mes,n.dia),abs)
 }
})
for(const israel of [false,true])test('El ciclo de lecturas coincide con Hebcal · '+(israel?'Israel':'Diáspora'),()=>{
 for(let anio=5690;anio<5890;anio++){
  const sedra=new Sedra(anio,israel)
  for(let abs=roshHashana(anio);abs<roshHashana(anio+1);abs+=7){
   const l=lecturaDe(abs,israel);if(l.sabado>=roshHashana(anio+1))continue
   const r=sedra.lookup(new HDate(l.sabado+RD))
   assert.equal(!!l.fiesta,r.chag,'festividad '+anio+' '+l.sabado)
   if(!r.chag)assert.deepEqual(l.ids,r.parsha.map(p=>parshiot.indexOf(p)),anio+' '+r.parsha)
  }
 }
})
test('Tehilim se completa cada mes, también en los de 29 días',()=>{
 for(const [mes,dias] of [['Tevet',29],['Shevat',30]] as const){
  const leidos=new Set<number>()
  for(let d=1;d<=dias;d++){const t=tehilimDelDia(deHebreo(5787,mes,d));for(let n=t.desde;n<=t.hasta;n++)leidos.add(n)}
  assert.equal(leidos.size,150)
 }
})
