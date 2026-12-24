import test from 'node:test'
import assert from 'node:assert/strict'
import {desplazamiento,toque,paginaContinua} from './gestos.ts'
import {destinoLectura,concuerda,espacio,colecciones} from './mesaPersonal.ts'
import {EMPTY_STUDY_STATE,type StudyWorkspaceState} from './studyValidation.ts'
import {pares,seccionMesa,urlFuente} from './fuentes.ts'
import {serializeStructuredNote,parseStructuredNote,getNoteTargetUrl} from './noteMetadata.ts'
import {STUDY_GUIDES_BY_SLUG} from '../studyGuides.ts'
import {pliego,originales,muestras} from './folios.ts'

test('Un arrastre incompleto, diagonal o vertical no confirma un paso',()=>{
 for(const ancho of [300,390,590,768]){
  assert.equal(desplazamiento(9,0,20,ancho,false),null)
  assert.equal(desplazamiento(48,80,90,ancho,true),null)
  assert.equal(desplazamiento(22,1,20,ancho,true)?.confirmar,false)
  assert.equal(desplazamiento(-49,12,750,ancho,false)?.confirmar,false)
 }
})
test('Los gestos rápidos y toques de borde respetan el sentido de cada obra',()=>{
 for(const rtl of [true,false]){
  assert.equal(desplazamiento(rtl?54:-54,10,150,600,rtl)?.avance,true)
  assert.equal(desplazamiento(rtl?54:-54,10,150,600,rtl)?.confirmar,true)
  assert.equal(desplazamiento(rtl?-174:174,10,710,600,rtl)?.avance,false)
  assert.equal(toque(.02,rtl),rtl)
  assert.equal(toque(.98,rtl),!rtl)
  for(const x of [-.1,.5,1.1])assert.equal(toque(x,rtl),null)
 }
})
test('Cada folio sigue visible después de rotar. Pasar y regresar recorre exactamente el catálogo',()=>{
 for(const [slug,total] of Object.entries({...originales,...Object.fromEntries(Object.entries(muestras).map(([s,h])=>[s,h.length*2]))})){
  const rtl=!!muestras[slug]
  for(let n=1;n<=total;n++){
    assert.ok(pliego(n,true,rtl,total).includes(n))
    assert.deepEqual(pliego(n,false,rtl,total),[n])
  }
  const orden=Array.from({length:total},(_,i)=>i+1)
  const ida:number[]=[],vuelta:number[]=[]
  for(let i=1;i<=total;){const p=pliego(i,true,rtl,total);ida.push(...p);i=p.at(-1)!+1}
  for(let i=total;i>0;){const p=pliego(i,true,rtl,total);vuelta.unshift(...p);i=p[0]-1}
  assert.deepEqual(ida,orden);assert.deepEqual(vuelta,orden)
 }
})
test('Lectura continua conserva anclas con alturas fraccionarias y la última página',()=>{
 for(const h of [405.75,530.66,970.33])for(let n=1;n<=59;n++)
    assert.equal(paginaContinua(Math.round((n-1)*(h+16)),h,59,844,58*(h+16)),n)
})
test('Cada mesa tiene dos fuentes, una guía existente y un apunte de retorno',()=>{
 assert.equal(pares.length,9)
 assert.equal(new Set(pares.map(p=>p.slug)).size,9)
 const fuentes=new Set<string>()
 for(const p of pares){
  assert.ok(STUDY_GUIDES_BY_SLUG[p.slug],p.slug)
  for(const t of [p.a,p.b]){
    assert.match(t.he,/[א-ת]/);assert.ok(t.nota&&t.es)
    const url=new URL(urlFuente(t));assert.equal(url.hostname,'www.sefaria.org')
    fuentes.add(url.href)
  }
  const note=serializeStructuredNote({body:'Prueba',anchor:{section:seccionMesa,mode:'guide'}})
  const url=getNoteTargetUrl(p.slug,parseStructuredNote(note).anchor)
  assert.equal(url,'/fuentes?estudio='+p.slug)
  assert.equal(url,destinoLectura({slug:p.slug,when:1,fuentes:true}))
 }
 assert.equal(fuentes.size,18)
})
test('El escritorio reconoce muestras, PDF, secciones y perfiles separados',()=>{
 assert.notEqual(espacio(),espacio('local'))
 assert.notEqual(espacio('a'),espacio('b'))
 const slug='de-moav-al-mashiaj',when=1
 assert.equal(destinoLectura({slug,when,page:59}),'/lector/'+slug+'?desde=cuaderno&pagina=59')
 assert.equal(destinoLectura({slug,when,section:'Rut & Boaz'}),'/lector/'+slug+'?desde=cuaderno&vista=guia&seccion=Rut%20%26%20Boaz')
 assert.equal(destinoLectura({slug:'beit-tefila',when,page:3}),'/libros/beit-tefila/muestra?pagina=3')
 assert.equal(destinoLectura({slug:'//invalido',when}),undefined)
})
test('La comprobación de las cinco colecciones detecta datos obsoletos y rechaza otros perfiles',()=>{
 const uid='ejemplo',id='rut',shiurSlug=id,title='Rut',category='Estudio'
 const local:StudyWorkspaceState={
   pathProgress:{rut:['intro']},
   bookmarks:{rut:{shiurSlug,title,category,createdAtMs:1}},
   notes:[{shiurSlug,id,shiurTitle:title,content:'Mi nota',createdAtMs:1,updatedAtMs:2}],
   history:[{shiurSlug,title,category,mode:'lector',visitedAtMs:1}],
   checkpoints:{rut:{shiurSlug,completedPrompts:['1'],reflection:'Reflexión',completed:false,updatedAtMs:1}}
 }
 const servidor={notes:local.notes[0],history:local.history[0],pathProgress:{pathSlug:id,completedModules:['intro']},checkpoints:local.checkpoints.rut,bookmarks:local.bookmarks.rut}
 for(const k of colecciones){
   const datos={uid,...servidor[k]}
   assert.ok(concuerda(k,local,[{id,datos}],uid))
   assert.equal(concuerda(k,local,[{id,datos}],'otra'),false)
   assert.equal(concuerda(k,local,[],uid),false)
   assert.equal(concuerda(k,EMPTY_STUDY_STATE,[{id,datos}],uid),false)
   assert.equal(concuerda(k,local,[{id,datos:{...datos,content:'Otra',title:'Otro',completed:true,completedModules:[]}}],uid),false)
 }
})
