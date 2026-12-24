import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {explorar,fuentesMiniatura,getUniqueLibraryDocuments} from './catalog.ts'
import {SHIURIM_DATA as estudios} from '../data.ts'
import {STUDY_GUIDES_BY_SLUG as guias} from '../studyGuides.ts'
import {originales,muestras,folio,pliego,FOLIO_CHAPTERS} from './folios.ts'
import {getNoteTargetUrl} from './noteMetadata.ts'
import {parashot} from './audio.ts'
import {sitio} from '../components/Papel.ts'

test('Explorar sin consulta no vacía la biblioteca ni los estudios',()=>{
 for(const q of ['','  ']){
  assert.equal(explorar(estudios,q).length,24)
  assert.equal(getUniqueLibraryDocuments(explorar(estudios,q)).length,9)
 }
 assert.ok(explorar(estudios,'lekayem').some(e=>e.slug==='galileo-ep5-lekayem'))
 assert.ok(estudios.every(e=>guias[e.slug]?.sections.length))
})
test('Se solicita la mejor miniatura y se conserva una alternativa local',()=>{
 const opciones=fuentesMiniatura('12345678901','fondo.webp')
 assert.ok(opciones[0].endsWith('/maxresdefault.jpg'))
 assert.equal(opciones.at(-1),'fondo.webp')
})
test('Los apuntes conservan la sección o el audio al que pertenecen',()=>{
 const episodio=parashot[2].ids[1]
 assert.equal(getNoteTargetUrl('rashi-'+episodio),'/rashi?episodio='+episodio)
 assert.equal(getNoteTargetUrl('tema',{section:'Torá oral'}),'/lector/tema?vista=guia&seccion=Tor%C3%A1%20oral')
})
for(const slug of [...Object.keys(originales),...Object.keys(muestras)]){
 const rtl=!!muestras[slug],total=originales[slug]||muestras[slug].length*2
 test('Cada folio existe y el recorrido no duplica ni omite hojas · '+slug,()=>{
  const todos=Array.from({length:total},(_,i)=>i+1)
  const rutas=todos.map(n=>'public'+folio(slug,n))
  assert.ok(rutas.every(r=>existsSync(r)))
  assert.equal(new Set(rutas).size,total)
  if(!rtl){
   const textos=JSON.parse(readFileSync('public/folios/'+slug+'/indice.json','utf8'))
   assert.equal(textos.length,total)
   for(const c of FOLIO_CHAPTERS[slug])assert.ok(textos[c.page-1]?.trim())
  }
  for(const doble of [true,false]){
   let lista:number[]=[]
   for(let i=1;i<=total;){
     const hojas=pliego(i,doble,rtl,total)
     const fisico=sitio(hojas,doble,rtl).filter(Boolean)
     lista.push(...(rtl?fisico.reverse():fisico))
     i=hojas.at(-1)!+1
   }
   assert.deepEqual(lista,todos)
   const retro:number[]=[]
   for(let i=total;i>=1;){
     const hojas=pliego(i,doble,rtl,total)
     retro.unshift(...hojas)
     i=hojas[0]-1
   }
   assert.deepEqual(retro,todos)
  }
 })
}
